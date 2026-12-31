/*
 * Nota Akışı — practising by ear with a YouTube video ("Dinleyerek çalış").
 *
 * The video plays in YouTube's own embedded player and stays there: nothing is downloaded, recorded or
 * transcribed. Around it this file adds what a learner needs: a slower speed (YouTube keeps the pitch), a
 * section that repeats, an optional pause after each round in which the learner plays the same bars, and
 * the note the microphone hears from the recorder together with its fingering.
 *
 *   parseLink     finds the video in whatever text was pasted
 *   YouTubeVideo  the embedded player behind a small interface (the tests use a simulated one)
 *   Section       the rules of the repeated section; knows neither YouTube nor the page
 *   NoteLog       turns the stream of detected pitches into notes
 *   Practice      the dialog
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const API = 'https://www.youtube.com/iframe_api';
  // YouTube's "privacy-enhanced" host: no tracking cookies before the video is played.
  const EMBED = 'https://www.youtube-nocookie.com/embed/';

  // ------------------------------------------------------------------ links and times

  /** Seconds in a link's t= value: "75", "75s", "1m15s", "1h2m3s". */
  function parseStart(text) {
    const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(text || '');
    return m ? Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0) : 0;
  }

  /**
   * The video a YouTube link points to as { id, start }, or null. The link may be surrounded by other
   * text, because phones share "title + link".
   */
  function parseLink(text) {
    const m = /(?:https?:\/\/)?(?:[\w-]+\.)*(?:youtube(?:-nocookie)?\.com|youtu\.be)\/[^\s<>"']+/i.exec(String(text || ''));
    if (!m) return null;
    let url;
    try { url = new URL(/^https?:/i.test(m[0]) ? m[0] : 'https://' + m[0]); } catch (e) { return null; }
    const path = url.pathname.split('/').filter(Boolean);
    let id = url.searchParams.get('v');
    if (/youtu\.be$/i.test(url.hostname)) id = path[0];
    else if (['shorts', 'embed', 'live', 'v'].includes(path[0])) id = path[1];
    if (!/^[\w-]{11}$/.test(id || '')) return null;
    return { id, start: parseStart(url.searchParams.get('t') || url.searchParams.get('start')) };
  }

  /** 83.46 → "1:23", or "1:23,4" with tenths. */
  function formatTime(seconds, tenths) {
    const t = Math.max(0, tenths ? Math.round(seconds * 10) / 10 : Math.floor(seconds + 1e-6));
    const s = t % 60;
    return Math.floor(t / 60) + ':' + (s < 10 ? '0' : '') + (tenths ? s.toFixed(1).replace('.', ',') : s);
  }

  // ------------------------------------------------------------------ YouTube's player

  let apiPromise = null;
  /** Loads YouTube's script on first use only, so the app itself never depends on it. */
  function loadApi() {
    if (root.YT && root.YT.Player) return Promise.resolve(root.YT);
    if (!apiPromise) {
      apiPromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        const fail = () => {
          clearTimeout(timer);
          script.remove();
          apiPromise = null;
          reject(new Error('YouTube API not reachable'));
        };
        const timer = setTimeout(fail, 15000);
        root.onYouTubeIframeAPIReady = () => { clearTimeout(timer); resolve(root.YT); };
        script.src = API;
        script.onerror = fail;
        document.head.appendChild(script);
      });
    }
    return apiPromise;
  }

  // YouTube also answers 150 for videos that were removed.
  const ERRORS = { 2: 'missing', 100: 'missing', 101: 'refused', 150: 'refused', 153: 'unknown-page' };

  /**
   * One video in the embedded player. `on` is told ready(), state(ended), rate(value) and error(kind) with
   * kind 'offline', 'missing', 'refused' (no embedding), 'unknown-page' or 'broken'.
   */
  class YouTubeVideo {
    constructor(box, on) {
      this.box = box;
      this.on = on;
      this.player = null;
      this.ready = false;
      this.closed = false;
      this.wanted = 1;
      this.eager = false;
      this.adClock = null;
    }

    open(id, start) {
      loadApi().then((YT) => { if (!this.closed) this._create(YT, id, start); }, () => { if (!this.closed) this.on.error('offline'); });
    }

    _create(YT, id, start) {
      const q = new URLSearchParams({ enablejsapi: '1', playsinline: '1', rel: '0', hl: 'tr', origin: location.origin });
      if (start >= 1) q.set('start', String(Math.floor(start)));
      const frame = document.createElement('iframe');
      frame.title = 'YouTube videosu';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      // YouTube refuses to play on pages that hide where they are (error 153).
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = EMBED + id + '?' + q;
      this.box.appendChild(frame);
      this.player = new YT.Player(frame, {
        events: {
          onReady: () => {
            if (this.closed) return;
            this.ready = true;
            this.on.ready();
            if (this.eager) this.player.playVideo();
          },
          onStateChange: (e) => {
            if (this.closed) return;
            // A freshly loaded video always starts at normal speed.
            if (e.data === 1 && this.player.getPlaybackRate() !== this.wanted) this.player.setPlaybackRate(this.wanted);
            this.on.state(e.data === 0);
          },
          onPlaybackRateChange: (e) => { if (!this.closed) { this.wanted = e.data; this.on.rate(e.data); } },
          onError: (e) => { if (!this.closed) this.on.error(ERRORS[e.data] || 'broken'); }
        }
      });
    }

    close() {
      this.closed = true;
      try { if (this.player) this.player.destroy(); } catch (e) { /* the frame is removed below either way */ }
      this.player = null;
      this.ready = false;
      this.box.textContent = '';
    }

    _state() { return this.ready ? this.player.getPlayerState() : -1; }
    title() { return this.ready && this.player.getVideoData ? this.player.getVideoData().title || '' : ''; }
    playing() { return this._state() === 1; }
    /** True from the moment a start was accepted, also while the player is still loading. */
    started() { const s = this._state(); return s === 1 || s === 3; }
    /**
     * True while an advertisement runs before the video. The player calls itself "unstarted" then and its
     * clock is the advertisement's, so times mean nothing until it is over.
     */
    advertising() {
      if (this._state() !== -1 || !this.ready) { this.adClock = null; return false; }
      const t = this.player.getCurrentTime() || 0;
      const now = performance.now();
      if (!this.adClock) this.adClock = { t, moved: -Infinity };
      else if (t !== this.adClock.t) this.adClock = { t, moved: now };
      return now - this.adClock.moved < 1000;
    }
    time() { return this.ready ? this.player.getCurrentTime() || 0 : 0; }
    duration() { return this.ready ? this.player.getDuration() || 0 : 0; }
    rate() { return this.ready ? this.player.getPlaybackRate() || 1 : this.wanted; }
    setRate(r) { this.wanted = r; if (this.ready) this.player.setPlaybackRate(r); }
    /** A start asked for while the player still loads is kept until it is ready. */
    play() { this.eager = true; if (this.ready) this.player.playVideo(); }
    pause() { this.eager = false; if (this.ready) this.player.pauseVideo(); }
    seek(t) { if (this.ready) this.player.seekTo(t, true); }
  }

  // ------------------------------------------------------------------ the repeated section

  // A jump back costs the player about 0.3 s of silence; anything shorter than this would be mostly gap.
  const MIN_LENGTH = 0.6;
  const END_LEAD = 0.03;
  const TURN_EXTRA_MS = 600;

  /**
   * Repeats the stretch [a, b] (seconds) of a video. b = 0 means there is no section; `pending` means that
   * its start has been chosen and its end has not. With `turn` on, the video pauses after each round for as
   * long as the section takes, so the learner can answer it. tick() has to be called about every 50 ms while
   * the video is open.
   */
  class Section {
    constructor(video, now) {
      this.video = video;
      this.now = now || (() => performance.now());
      this.a = 0;
      this.b = 0;
      this.pending = false;
      this.on = false;
      this.turn = false;
      this.waiting = null;
      this.rounds = 0;
      this.inside = false;
      this.last = 0;
      this.hold = 0;
    }

    get complete() { return this.b > this.a; }
    get length() { return this.complete ? this.b - this.a : 0; }

    setRange(a, b) {
      const end = this.video.duration() || Infinity;
      const round = (t) => Math.round(t * 100) / 100;
      this.a = round(clamp(a, 0, Math.max(0, end - MIN_LENGTH)));
      this.b = round(clamp(b, this.a + MIN_LENGTH, Math.max(this.a + MIN_LENGTH, end)));
      this.pending = false;
      this.rounds = 0;
      this.inside = false;
    }

    /** The seconds just heard; at the very beginning there are none yet, so the first ones. */
    _setLast(seconds) {
      const t = this.video.time();
      if (t < 1) this.setRange(0, seconds);
      else this.setRange(Math.max(0, t - seconds), t);
    }

    /** Moves the video without this counting as having played through the end of the section. */
    jump(t) {
      this.waiting = null;
      this.inside = false;
      this.hold = this.now() + 250;
      this.video.seek(clamp(t, 0, this.video.duration() || Infinity));
    }

    /** Plays the section from its beginning, again and again. */
    repeat() {
      this.on = true;
      this.jump(this.a);
      this.video.play();
    }

    toggle() {
      if (this.waiting) { this.waiting = null; return; }
      if (this.video.playing()) { this.video.pause(); return; }
      const t = this.video.time();
      if (this.on && this.complete && (t < this.a - 0.3 || t >= this.b - 0.1)) this.jump(this.a);
      this.video.play();
    }

    /** Switches repeating on or off; without a section it takes the one being chosen or the last seconds heard. */
    setOn(on, seconds = 5) {
      this.on = on;
      this.waiting = null;
      if (!on || this.complete) return;
      if (this.pending) this.setRange(this.a, this.video.time());
      else this._setLast(seconds);
    }

    /** Takes the seconds just heard as the section and repeats them. */
    takeLast(seconds) {
      this._setLast(seconds);
      this.repeat();
    }

    startHere() {
      const t = this.video.time();
      if (this.b >= t + MIN_LENGTH) { this.setRange(t, this.b); return; }
      // No end after this start yet: play on until one is chosen.
      this.waiting = null;
      this.on = false;
      this.pending = true;
      this.a = t;
      this.b = 0;
    }

    endHere() {
      const t = this.video.time();
      if ((this.pending || this.complete) && t >= this.a + MIN_LENGTH) this.setRange(this.a, t);
      else this._setLast(5);
      this.repeat();
    }

    /** Moves one edge and lets the learner hear the result: the new start, or the last moments before the new end. */
    nudge(edge, delta) {
      if (!this.complete) return;
      if (edge === 'a') this.setRange(Math.min(this.a + delta, this.b - MIN_LENGTH), this.b);
      else this.setRange(this.a, this.b + delta);
      this.audition(edge);
    }

    audition(edge) {
      this.jump(edge === 'a' ? this.a : Math.max(this.a, this.b - 2));
    }

    /** The stretch of the same length right after (1) or before (-1) this one. */
    shift(dir) {
      if (!this.complete) return;
      const len = this.length;
      const end = this.video.duration() || Infinity;
      const a = clamp(this.a + dir * len, 0, Math.max(0, end - len));
      this.setRange(a, a + len);
      this.repeat();
    }

    tick() {
      const v = this.video;
      const now = this.now();
      if (this.waiting) {
        // Pausing takes a moment; only a video that stopped and runs again was started by hand.
        if (!v.playing()) this.waiting.stopped = true;
        else if (this.waiting.stopped) { this.waiting = null; return; }
        if (now >= this.waiting.until) this._again();
        return;
      }
      if (now < this.hold || !v.playing()) return;
      const t = v.time();
      const was = this.inside;
      const step = t - this.last;
      this.last = t;
      const end = this.b - END_LEAD;
      this.inside = this.complete && t >= this.a - 0.3 && t < end;
      // A long step is a jump on YouTube's own time bar: let the learner look around outside the section.
      if (this.on && was && t >= end && step < 1.5) this._roundDone();
    }

    /** The video ran out; this ends the round when the section reaches to the end of the video. */
    ended() {
      if (this.on && this.complete && this.video.duration() - this.b < 1) this._roundDone();
    }

    _roundDone() {
      if (!this.turn) { this._again(); return; }
      const total = this.length / this.video.rate() * 1000 + TURN_EXTRA_MS;
      this.video.pause();
      this.waiting = { until: this.now() + total, total, stopped: false };
    }

    _again() {
      this.rounds++;
      this.jump(this.a);
      this.video.play();
    }
  }

  // ------------------------------------------------------------------ notes heard by the microphone

  /**
   * Turns pitch readings (one every 45 ms) into notes: a pitch counts once it has held for three readings,
   * and the same pitch counts again only after silence or a clear dip in loudness, which is what a tongued
   * repetition looks like. feed() returns the MIDI number when a note begins, otherwise null.
   */
  class NoteLog {
    constructor() { this.reset(); }

    reset() {
      this.midi = null;
      this.hits = 0;
      this.misses = 0;
      this.current = null;
      this.peak = 0;
    }

    feed(pitch, rms) {
      this.peak = Math.max(rms || 0, this.peak * 0.88);
      const quiet = (rms || 0) < this.peak * 0.55;
      this.misses = pitch ? 0 : this.misses + 1;
      if (quiet || this.misses >= 3) this.current = null;
      if (quiet || !pitch) { this.hits = 0; return null; }
      this.hits = pitch.midi === this.midi ? this.hits + 1 : 1;
      this.midi = pitch.midi;
      if (this.hits < 3 || this.current === this.midi) return null;
      this.current = this.midi;
      return this.midi;
    }
  }

  /** Without a key signature to go by: the names recorder players use (Si♭ and Mi♭, otherwise sharps). */
  function heardName(midi) {
    const pc = midi % 12;
    return BF.notes.noteName(midi, null, pc === 10 || pc === 3);
  }

  // ------------------------------------------------------------------ the dialog

  const MESSAGES = {
    offline: 'YouTube\'a ulaşılamadı. İnternet bağlantını kontrol edip yeniden dene.',
    missing: 'Bu video bulunamadı: silinmiş, gizli ya da bağlantı eksik olabilir.',
    refused: 'Bu video burada oynatılamıyor: sahibi başka sitelere izin vermiyor ya da video kaldırılmış. Aynı eserin başka bir kaydını dene.',
    'unknown-page': 'YouTube bu sayfayı tanıyamadı. Bir gizlilik eklentisi engelliyor olabilir.',
    broken: 'Video oynatılamadı. Yeniden dene ya da başka bir kayıt seç.'
  };
  const MAX_VIDEOS = 40;
  const MAX_NOTES = 24;
  const SKIP_SEC = 2;
  const NUDGE_SEC = 0.2;

  /**
   * deps: load() / save(list) for the saved videos, changed() after that list changed, audio() returning the
   * sound engine (the microphone needs its context), keepAwake(on), and opened() when the dialog appears.
   */
  class Practice {
    constructor(deps) {
      this.deps = deps;
      this.video = null;
      this.section = null;
      this.item = null;
      this.mic = null;
      this.log = new NoteLog();
      this.notes = [];
      this.deafUntil = 0;
      this.timer = 0;
      this.saveTimer = 0;
      this.startTimer = 0;
      this.drag = null;
      this.awake = false;
      this.live = false;
      this.ad = false;
      const $ = (id) => document.getElementById(id);
      this.el = {
        dialog: $('dlgVideo'), title: $('vidTitle'), back: $('vidBack'), home: $('vidHome'), main: $('vidMain'),
        form: $('vidForm'), link: $('vidLink'), error: $('vidError'), list: $('vidList'),
        frame: $('vidFrame'), message: $('vidMessage'), bar: $('vidBar'), range: $('vidRange'), head: $('vidHead'),
        now: $('vidNow'), length: $('vidLength'), status: $('vidStatus'), turnBar: $('vidTurnBar'),
        play: $('vidPlay'), speed: $('vidSpeed'), speedOut: $('vidSpeedOut'), loop: $('vidLoop'), turn: $('vidTurn'),
        a: $('vidA'), b: $('vidB'), flute: $('vidFlute'), mic: $('vidMic'), heardLabel: $('vidHeardLabel'),
        heard: $('vidHeard'), heardSub: $('vidHeardSub'), needle: $('vidNeedle'), notes: $('vidNotes'), clear: $('vidClear')
      };
      this.sectionButtons = Array.from(this.el.main.querySelectorAll('[data-needs-section]'));
      const narrow = matchMedia('(max-width: 760px), (max-height: 500px)');
      this.orientation = () => (narrow.matches ? 'horizontal' : 'vertical');
      this.setInstrument(BF.instruments.get('alto'));
      narrow.addEventListener('change', () => this.panel.setOrientation(this.orientation()));
      this._bind();
    }

    /** The instrument that is played along: its drawing shows the notes that are heard. */
    setInstrument(inst) {
      this.inst = inst;
      this.el.flute.textContent = '';
      this.panel = BF.views[inst.family].panel(this.el.flute, inst, { orientation: this.orientation() });
      // The notes heard so far were another instrument's.
      this.notes = [];
      this._renderNotes();
    }

    // ---------------------------------------------------------------- opening and closing

    /** Shows the dialog: target { id } opens that video, 'home' the list and the link field; without one it is as it was left. */
    show(target) {
      const e = this.el;
      if (!e.dialog.open) {
        this.deps.opened();
        e.dialog.showModal();
        this.timer = setInterval(() => this._tick(), 50);
      }
      if (target && target.id) this.openVideo(target.id, target.start || 0);
      else if (target === 'home' || !this.item) this._showHome();
      else this.el.play.focus();
    }

    openLink(text) {
      const found = parseLink(text);
      this.el.error.textContent = found ? '' : 'Bu bir YouTube bağlantısına benzemiyor. Videonun adresini ya da “Paylaş” bağlantısını yapıştır.';
      if (found) this.openVideo(found.id, found.start);
      return !!found;
    }

    openVideo(id, start) {
      if (this.item && this.item.id === id && this.video && !start) return;
      this._closeVideo();
      this.live = false;
      const saved = this.deps.load().find((v) => v.id === id);
      const item = this.item = Object.assign({ id, title: '', a: 0, b: 0, on: false, turn: false, rate: 1 }, saved);
      const e = this.el;
      e.home.hidden = true;
      e.main.hidden = false;
      e.back.hidden = false;
      e.title.textContent = item.title || 'Video açılıyor…';
      e.message.textContent = '';
      this.video = BF.video.create(e.frame, {
        ready: () => this._ready(),
        state: (ended) => this._state(ended),
        rate: (r) => { item.rate = r; this._showRate(); this._save(); },
        error: (kind) => this._fail(kind)
      });
      this.section = new Section(this.video);
      this.section.a = item.a;
      this.section.b = item.b;
      this.section.on = !!(item.on && item.b);
      this.section.turn = !!item.turn;
      this.video.setRate(item.rate);
      this.video.open(id, start || (this.section.on ? item.a : 0));
      this._showRate();
      this._render();
      // The dialog would otherwise leave the focus on "close", where Space means something else.
      e.play.focus();
    }

    _closeVideo() {
      clearTimeout(this.startTimer);
      if (!this.video) return;
      this._save(true);
      this.video.close();
      this.video = null;
      this.section = null;
      this.item = null;
      this._keepAwake();
    }

    /** The screen stays on while the video plays and while it is the learner's turn. */
    _keepAwake() {
      const on = this.el.dialog.open && !!this.video && (this.video.playing() || !!this.section.waiting);
      if (on === this.awake) return;
      this.awake = on;
      this.deps.keepAwake(on);
    }

    _showHome() {
      const e = this.el;
      this._closeVideo();
      this._stopMic();
      e.main.hidden = true;
      e.home.hidden = false;
      e.back.hidden = true;
      e.title.textContent = 'Dinleyerek çalış';
      e.error.textContent = '';
      e.link.value = '';
      this._renderList();
      if (matchMedia('(pointer: fine)').matches) e.link.focus();
    }

    _renderList() {
      const box = this.el.list;
      box.textContent = '';
      for (const v of this.deps.load()) {
        const li = document.createElement('li');
        const open = document.createElement('button');
        open.type = 'button';
        open.className = 'vid-item';
        const name = document.createElement('b');
        name.textContent = v.title || 'YouTube videosu';
        const info = document.createElement('small');
        info.textContent = ['%' + Math.round(v.rate * 100) + ' hız'].concat(v.b ? 'bölüm ' + formatTime(v.a) + '–' + formatTime(v.b) : []).join(' · ');
        open.append(name, info);
        open.addEventListener('click', () => this.openVideo(v.id, 0));
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'icon-btn small';
        del.title = 'Listeden çıkar';
        del.setAttribute('aria-label', 'Listeden çıkar: ' + name.textContent);
        del.innerHTML = '<svg><use href="#i-trash"/></svg>';
        del.addEventListener('click', () => {
          this.deps.save(this.deps.load().filter((x) => x.id !== v.id));
          this.deps.changed();
          this._renderList();
        });
        li.append(open, del);
        box.appendChild(li);
      }
    }

    // ---------------------------------------------------------------- the video reports

    _ready() {
      const item = this.item;
      item.title = this.video.title() || item.title;
      this.el.title.textContent = item.title || 'YouTube videosu';
      this._render();
    }

    _state(ended) {
      if (ended) this.section.ended();
      if (this.video.playing()) {
        clearTimeout(this.startTimer);
        this.live = true;
        this.el.message.textContent = '';
        // Only a video that really plays is worth keeping in the list.
        if (!this.item.played) {
          this.item.played = true;
          this.item.title = this.video.title() || this.item.title;
          this._save(true);
        }
      }
      this._keepAwake();
      this._render();
    }

    _fail(kind) {
      clearTimeout(this.startTimer);
      const box = this.el.message;
      box.textContent = MESSAGES[kind] || MESSAGES.broken;
      if (kind !== 'offline' && this.item) {
        const a = document.createElement('a');
        a.href = 'https://www.youtube.com/watch?v=' + this.item.id;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = 'YouTube\'da aç';
        box.append(' ', a);
      }
      if (!this.item.title) this.el.title.textContent = 'Video açılamadı';
    }

    _save(now) {
      clearTimeout(this.saveTimer);
      const item = this.item;
      const s = this.section;
      if (!item || !item.played) return;
      if (!now) { this.saveTimer = setTimeout(() => this._save(true), 400); return; }
      Object.assign(item, { a: s.a, b: s.b, on: s.on, turn: s.turn });
      const list = this.deps.load();
      const known = list.some((v) => v.id === item.id);
      this.deps.save([Object.assign({}, item)].concat(list.filter((v) => v.id !== item.id)).slice(0, MAX_VIDEOS));
      if (!known) this.deps.changed();
    }

    // ---------------------------------------------------------------- actions

    /** Runs an action on the section, then shows and stores the result. */
    _do(fn) {
      if (!this.section || this.ad) return;
      fn(this.section);
      this._watchStart();
      this._keepAwake();
      this._render();
      this._save();
    }

    /**
     * Phones let a page start a video only after the viewer has tapped the video itself once. When nothing
     * happens after a start, say so.
     */
    _watchStart() {
      clearTimeout(this.startTimer);
      const video = this.video;
      if (this.live || !video.ready) return;
      this.startTimer = setTimeout(() => {
        if (this.video !== video || video.started() || video.advertising()) return;
        this.el.message.textContent = 'Videonun üstündeki oynat düğmesine bir kez dokun; sonra buradaki düğmeler de çalışır.';
      }, 2500);
    }

    toggle() { this._do((s) => s.toggle()); }

    setRate(pct) {
      if (!this.video) return;
      this.item.rate = clamp(Math.round(pct / 5) * 5, 25, 100) / 100;
      this.video.setRate(this.item.rate);
      this._showRate();
      this._save();
    }

    _showRate() {
      const pct = Math.round((this.item ? this.item.rate : 1) * 100);
      this.el.speed.value = pct;
      this.el.speedOut.textContent = '%' + pct;
    }

    setTurn(on) {
      this._do((s) => {
        s.turn = on;
        s.waiting = null;
        if (on && !s.on) s.setOn(true);
      });
    }

    // ---------------------------------------------------------------- display

    _tick() {
      if (!this.section) return;
      const waited = !!this.section.waiting;
      this.section.tick();
      if (!waited && this.section.waiting) this._newAttempt();
      this._render();
    }

    _render() {
      const s = this.section;
      if (!s) return;
      const e = this.el;
      const v = this.video;
      const set = (el, text) => { if (el.textContent !== text) el.textContent = text; };
      const ad = this.ad = v.advertising();
      const total = v.duration();
      const pos = ad ? 0 : this.drag && this.drag.edge === 'head' ? this.drag.t : v.time();
      const left = (t) => (total ? clamp(t / total, 0, 1) * 100 : 0) + '%';
      const running = v.playing() || !!s.waiting;
      e.play.querySelector('use').setAttribute('href', running ? '#i-pause' : '#i-play');
      e.play.setAttribute('aria-label', running ? 'Durdur' : 'Çal');
      e.head.style.left = left(pos);
      e.bar.setAttribute('aria-valuemax', String(Math.round(total)));
      e.bar.setAttribute('aria-valuenow', String(Math.round(pos)));
      e.bar.setAttribute('aria-valuetext', formatTime(pos));
      set(e.now, formatTime(pos));
      set(e.length, formatTime(total));
      // While only the start is chosen, the section reaches to where the video is now.
      e.range.hidden = !s.complete && !s.pending;
      e.range.classList.toggle('off', !s.on);
      e.range.classList.toggle('open', s.pending);
      e.range.style.left = left(s.a);
      e.range.style.right = 'calc(100% - ' + left(s.complete ? s.b : Math.max(s.a, pos)) + ')';
      set(e.a, s.complete || s.pending ? formatTime(s.a, true) : '—');
      set(e.b, s.complete ? formatTime(s.b, true) : '—');
      for (const b of this.sectionButtons) b.disabled = !s.complete;
      e.loop.setAttribute('aria-pressed', String(s.on));
      e.turn.setAttribute('aria-pressed', String(s.on && s.turn));
      e.main.classList.toggle('is-turn', !!s.waiting);
      e.main.classList.toggle('is-ad', ad);
      let status = 'Hoşuna giden yer geçince “Son 5 saniye”ye bas: orası tekrar eder.';
      if (ad) status = 'Önce YouTube reklamı: bitince ya da atlayınca video başlar.';
      else if (s.waiting) status = 'Sıra sende!';
      else if (s.pending) status = 'Şimdi bölümün bittiği yerde “Burada bitir”e bas.';
      else if (s.on && s.complete) status = s.rounds ? s.rounds + 1 + '. tur' : 'Bölüm tekrar edecek.';
      else if (s.complete) status = 'Döngü kapalı: video durmadan devam eder.';
      set(e.status, status);
      e.turnBar.style.width = s.waiting ? clamp((s.waiting.until - s.now()) / s.waiting.total, 0, 1) * 100 + '%' : '0';
    }

    // ---------------------------------------------------------------- microphone

    async toggleMic() {
      if (this.mic) { this._stopMic(); return; }
      const engine = this.deps.audio();
      const I = this.inst;
      const mic = new BF.pitch.Listener((p, rms) => this._onPitch(p, rms), I.id === 'alto' ? undefined
        : { minFreq: BF.notes.midiToFreq(Math.max(I.min, 40) + I.concert), maxFreq: BF.notes.midiToFreq(Math.min(I.max, 90) + I.concert) });
      try {
        if (!engine) throw new Error('no audio');
        await mic.start(engine.ctx);
      } catch (err) {
        this.el.heardSub.textContent = 'Mikrofon açılamadı. Tarayıcıda mikrofon iznini ver ve yeniden dene.';
        return;
      }
      if (!this.el.dialog.open) { mic.stop(); return; }
      this.mic = mic;
      this.log.reset();
      this._showMic();
    }

    _stopMic() {
      if (this.mic) this.mic.stop();
      this.mic = null;
      this._showMic();
    }

    _showMic() {
      const e = this.el;
      e.mic.setAttribute('aria-pressed', String(!!this.mic));
      e.mic.querySelector('span').textContent = this.mic ? 'Mikrofon açık' : 'Mikrofonu aç';
      e.heardLabel.textContent = 'Çaldığın nota';
      e.heardSub.textContent = this.mic ? 'Bir nota çal' : 'Mikrofonu açınca çaldığın nota burada görünür.';
      e.heard.textContent = '—';
      e.needle.style.left = '50%';
      this.panel.show(null);
    }

    /** The microphone also hears the loudspeaker, so it only counts while the video is silent. */
    _onPitch(p, rms) {
      const e = this.el;
      const now = performance.now();
      const playing = !!this.video && this.video.playing();
      if (playing) this.deafUntil = now + 350;
      e.heardLabel.textContent = playing ? 'Video susunca dinlerim' : 'Çaldığın nota';
      if (now < this.deafUntil) { this.log.reset(); return; }
      if (p) e.needle.style.left = clamp(50 + p.cents * 0.9, 3, 97) + '%';
      const midi = this.log.feed(p, rms);
      if (midi != null) this._noteHeard(midi);
    }

    _noteHeard(midi) {
      this._showNote(midi);
      this.notes.push(midi);
      if (this.notes.length > MAX_NOTES) this.notes.splice(0, this.notes.length - MAX_NOTES);
      this._renderNotes();
    }

    _showNote(midi) {
      const e = this.el;
      // Shown as it is written for the instrument.
      const written = midi - this.inst.concert;
      const f = this.inst.fingering(written);
      if (f) this.panel.setRange(written, written);
      this.panel.show(f ? { midi: written } : null);
      e.heard.textContent = heardName(written);
      e.heardSub.textContent = f ? this.inst.where(written) : this.inst.outText;
    }

    /** A bar between the notes of two attempts. */
    _newAttempt() {
      if (!this.notes.length || this.notes[this.notes.length - 1] === null) return;
      this.notes.push(null);
      this._renderNotes();
    }

    _renderNotes() {
      const box = this.el.notes;
      box.textContent = '';
      for (const midi of this.notes) {
        if (midi === null) {
          const bar = document.createElement('i');
          bar.setAttribute('aria-hidden', 'true');
          box.appendChild(bar);
          continue;
        }
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = heardName(midi - this.inst.concert);
        b.title = 'Parmağını göster, sesini duy';
        b.addEventListener('click', () => {
          this._showNote(midi);
          const engine = this.deps.audio();
          if (engine && !(this.video && this.video.playing())) engine.playNote(midi, engine.now() + 0.02, 0.9);
          // The microphone would otherwise write this sound down as a note of the learner's.
          this.deafUntil = performance.now() + 1300;
        });
        box.appendChild(b);
      }
      box.scrollTop = box.scrollHeight;
      box.scrollLeft = box.scrollWidth;
      this.el.clear.hidden = !this.notes.length;
    }

    // ---------------------------------------------------------------- wiring

    _bind() {
      const e = this.el;
      const on = (id, fn) => document.getElementById(id).addEventListener('click', fn);
      e.form.addEventListener('submit', (ev) => { ev.preventDefault(); this.openLink(e.link.value); });
      // Pasting a link is enough; nobody has to find the button afterwards.
      e.link.addEventListener('paste', () => setTimeout(() => { if (parseLink(e.link.value)) this.openLink(e.link.value); }, 0));
      e.back.addEventListener('click', () => this._showHome());
      e.dialog.addEventListener('close', () => {
        clearInterval(this.timer);
        this._stopMic();
        if (this.section) { this.section.waiting = null; this._save(true); }
        if (this.video) this.video.pause();
        this._keepAwake();
      });
      e.play.addEventListener('click', () => this.toggle());
      on('vidRewind', () => this.skip(-SKIP_SEC));
      on('vidForward', () => this.skip(SKIP_SEC));
      on('vidLast', () => this._do((s) => s.takeLast(5)));
      on('vidStart', () => this._do((s) => s.startHere()));
      on('vidEnd', () => this._do((s) => s.endHere()));
      on('vidPrevPart', () => this._do((s) => s.shift(-1)));
      on('vidNextPart', () => this._do((s) => s.shift(1)));
      e.loop.addEventListener('click', () => this._do((s) => s.setOn(!s.on)));
      e.turn.addEventListener('click', () => this.setTurn(!(this.section && this.section.on && this.section.turn)));
      for (const b of e.main.querySelectorAll('[data-nudge]')) {
        const [edge, dir] = b.dataset.nudge.split(' ');
        b.addEventListener('click', () => this._do((s) => s.nudge(edge, Number(dir) * NUDGE_SEC)));
      }
      e.speed.addEventListener('input', () => this.setRate(Number(e.speed.value)));
      on('vidSlower', () => this.setRate(this.item.rate * 100 - 5));
      on('vidFaster', () => this.setRate(this.item.rate * 100 + 5));
      e.mic.addEventListener('click', () => this.toggleMic());
      e.clear.addEventListener('click', () => { this.notes = []; this._renderNotes(); });
      // As in the main window: a click must not leave the focus on a button, or Space would press it again.
      for (const b of e.main.querySelectorAll('button')) b.addEventListener('mousedown', (ev) => ev.preventDefault());
      e.dialog.addEventListener('keydown', (ev) => this._onKey(ev));
      this._bindBar();
    }

    skip(seconds) {
      this._do((s) => s.jump(this.video.time() + seconds));
    }

    _bindBar() {
      const bar = this.el.bar;
      const timeAt = (ev) => {
        const r = bar.getBoundingClientRect();
        return clamp((ev.clientX - r.left) / r.width, 0, 1) * this.video.duration();
      };
      bar.addEventListener('pointerdown', (ev) => {
        if (!this.section || ev.button || this.ad || !this.video.duration()) return;
        ev.preventDefault();
        const edge = ev.target.dataset.edge || 'head';
        this.drag = { id: ev.pointerId, edge, t: timeAt(ev) };
        try { bar.setPointerCapture(ev.pointerId); } catch (err) { /* a synthetic pointer has nothing to capture */ }
        this._render();
      });
      bar.addEventListener('pointermove', (ev) => {
        const d = this.drag;
        const s = this.section;
        if (!d || d.id !== ev.pointerId || !s) return;
        d.t = timeAt(ev);
        if (d.edge === 'a') s.setRange(Math.min(d.t, s.b - MIN_LENGTH), s.b);
        else if (d.edge === 'b') s.setRange(s.a, d.t);
        this._render();
      });
      const done = (ev) => {
        const d = this.drag;
        if (!d || d.id !== ev.pointerId) return;
        this.drag = null;
        if (ev.type !== 'pointerup') return;
        this._do((s) => { if (d.edge === 'head') s.jump(d.t); else s.audition(d.edge); });
      };
      bar.addEventListener('pointerup', done);
      bar.addEventListener('pointercancel', done);
    }

    _onKey(ev) {
      if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey || !this.section) return;
      const t = ev.target;
      if (t.tagName === 'INPUT' && t.type !== 'range') return;
      const onRange = t.tagName === 'INPUT';
      const run = (fn) => { ev.preventDefault(); fn(); };
      switch (ev.key.toLowerCase()) {
        case ' ': if (t.tagName !== 'BUTTON') run(() => this.toggle()); break;
        case 'arrowleft': if (!onRange) run(() => this.skip(-SKIP_SEC)); break;
        case 'arrowright': if (!onRange) run(() => this.skip(SKIP_SEC)); break;
        case 't': run(() => this._do((s) => s.takeLast(5))); break;
        case 'b': run(() => this._do((s) => s.startHere())); break;
        case 's': run(() => this._do((s) => s.endHere())); break;
        case 'l': run(() => this._do((s) => s.setOn(!s.on))); break;
        case '+':
        case '=': run(() => this.setRate(this.item.rate * 100 + 5)); break;
        case '-': run(() => this.setRate(this.item.rate * 100 - 5)); break;
        default:
      }
    }
  }

  BF.video = {
    parseLink, formatTime, heardName, Section, NoteLog, YouTubeVideo, Practice,
    create: (box, on) => new YouTubeVideo(box, on)
  };
})(typeof window !== 'undefined' ? window : globalThis);
