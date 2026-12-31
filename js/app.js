/*
 * Nota Akışı — application: wires the score, the instrument's drawing, the player and the dialogs together,
 * keeps settings in localStorage and makes the app installable and self-updating (service worker).
 *
 * URL parameters: #/<song id>/<note number> opens a song at a note; ?theme=light|dark forces a theme;
 * ?view=score|flow opens that view; ?inst=<instrument id> (see instruments.js) opens with that instrument, and
 * ?hand=left with the one for left-handed players, where there is one;
 * ?nosw skips the service worker; ?test keeps settings in memory and skips the service worker (tests).
 */
(function () {
  'use strict';
  const BF = window.BF;
  const N = BF.notes;
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const TEST = params.has('test');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 760px)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  window.__bfErrors = window.__bfErrors || [];
  window.addEventListener('error', (e) => window.__bfErrors.push(String(e.message)));
  window.addEventListener('unhandledrejection', (e) => window.__bfErrors.push(String(e.reason && e.reason.message || e.reason)));

  // ------------------------------------------------------------------ settings and storage

  const SETTINGS_KEY = 'blokflut.settings.v1';
  const SONGS_KEY = 'blokflut.songs.v1';
  const VIDEOS_KEY = 'blokflut.videos.v1';
  const DEFAULTS = {
    theme: 'auto', speed: 0.7, metronome: false, countIn: true, accel: false,
    names: true, autoOctave: true, melody: 0.8, click: 0.6, view: 'score', sparks: true, lastSong: 'izmir-marsi', songs: {},
    // The instrument's id ('' until one is chosen), and what belongs to each one: { lastSong, songs } and the player's
    // choices. The alto recorder's stay where they always were (lastSong and songs above).
    instrument: '', byInstrument: {}
  };
  const memoryStore = {};

  function readJson(key, fallback) {
    try {
      const raw = TEST ? memoryStore[key] : localStorage.getItem(key);
      const v = raw ? JSON.parse(raw) : null;
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    const raw = JSON.stringify(value);
    if (TEST) { memoryStore[key] = raw; return; }
    try { localStorage.setItem(key, raw); } catch (e) { /* storage full or blocked: keep working for this visit */ }
  }

  const settings = Object.assign({}, DEFAULTS, readJson(SETTINGS_KEY, {}));
  if (!settings.songs || typeof settings.songs !== 'object') settings.songs = {};
  if (!settings.byInstrument || typeof settings.byInstrument !== 'object') settings.byInstrument = {};
  let saveTimer = 0;
  function saveSettings() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => writeJson(SETTINGS_KEY, settings), 200);
  }

  // The instrument the app is used with, and how it is drawn (BF.views).
  let inst = BF.instruments.get('alto');
  let view = BF.views[inst.family];

  /** What is kept for an instrument: { lastSong, songs }, and what was chosen for it (BF.instruments.CHOICES). */
  function settingsOf(id) {
    if (id === 'alto') return settings;
    const own = settings.byInstrument;
    if (!own[id]) own[id] = { lastSong: '', songs: {} };
    return own[id];
  }
  function ownSettings() { return settingsOf(inst.id); }
  function prefs(id) {
    const songs = ownSettings().songs;
    if (!songs[id]) songs[id] = { transpose: 0, loop: false, from: 0, to: 0 };
    return songs[id];
  }

  function userSongs() { return readJson(SONGS_KEY, []).filter((s) => s && s.id && s.abc); }
  function setUserSongs(list) { writeJson(SONGS_KEY, list); }
  /** The songs for the instrument: its own lessons and pieces, those of the others that suit it, and the user's. */
  function allSongs() {
    // What a song's title and advice say may differ with the clef, a recorder's fingers and the player's hand.
    const own = BF.library.songsFor(inst.id).map((s) => {
      const other = s[inst.clef] || s[inst.system];
      const tip = inst.advice((other || s).tip || '');
      return other || tip !== (s.tip || '') ? Object.assign({}, s, other, { tip }) : s;
    });
    return own.concat(userSongs().map((s) => Object.assign({}, s, { group: 'Benim notalarım', user: true })));
  }
  function findSong(id) { return allSongs().find((s) => s.id === id) || null; }
  /** Whose song a link means where the instrument in use does not have it: its own one's, or the recorder's. */
  function homeOf(id) {
    const song = BF.library.songs.find((s) => s.id === id);
    return song ? song.instrument || 'alto' : null;
  }

  // ------------------------------------------------------------------ state

  const state = {
    // tl is what is played and shown, full the whole song: they differ while one hand is practised (see takeTimeline).
    song: null, prep: null, tl: null, full: null, cursor: -1, lit: [], lastLine: null, nowEv: null, panelStale: false,
    needsRender: false, renderedWidth: 0, listen: null, installEvt: null, updateReady: null,
    preview: null, resizeTimer: 0, hashTimer: 0
  };
  let panel = null;
  let flow = null;
  let practice = null;
  const player = new BF.Player({ onEvent: showEvent, onCount: showCount, onState: onPlayerState, onLoop: onLoopWrap });

  function ensureAudio() {
    const eng = BF.audio.get();
    if (eng && player.engine !== eng) {
      player.setEngine(eng);
      eng.setMelodyLevel(settings.melody);
      eng.setClickLevel(settings.click);
    }
    if (eng) eng.sound = inst.sound;
    return eng;
  }

  // ------------------------------------------------------------------ helpers

  const solOct = (m, letter) => N.noteName(m, letter) + N.spell(m, letter).octave;
  /** The notes that start with an event: one, or as many as the instrument can play at once. */
  const notesOf = (e) => (e.kind !== 'note' ? [] : e.notes || [e]);
  /** Lowest–highest note as the score spells them, so a B♭ in a flat key is not shown as A♯. */
  function rangeText(tl) {
    const name = (m) => {
      let n = null;
      for (const e of tl.events) if (!n) n = notesOf(e).find((x) => x.midi === m) || null;
      return solOct(m, n ? n.letter : undefined);
    };
    return name(tl.range.min) + '–' + name(tl.range.max);
  }
  function niceName(m, letter) {
    const word = inst.inRange(m) ? inst.word(m) : '';
    return (word ? word + ' ' : '') + N.noteName(m, letter);
  }
  const FRACTIONS = { '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾', '1/6': '⅙', '5/6': '⅚', '1/8': '⅛', '3/8': '⅜', '5/8': '⅝', '7/8': '⅞' };
  /**
   * A length in beats, in words. The smallest denominator that says it exactly: a quaver of 6/8 is a third of the
   * beat, and the notes of a quick triplet are not nothing, as they would be if all were rounded to quarters.
   */
  function beats(w, beatW) {
    const b = w / beatW;
    const den = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 24, 32, 48].find((d) => Math.round(b * d) > 0 && Math.abs(b * d - Math.round(b * d)) < 0.02) || 4;
    const n = Math.max(1, Math.round(b * den));
    const whole = Math.floor(n / den);
    const part = n % den ? n % den + '/' + den : '';
    return (whole || '') + (FRACTIONS[part] || (whole && part ? ' ' : '') + part);
  }
  function keyName(k) {
    const m = /^([A-G])([#b]?)\s*([A-Za-z]*)/.exec(k || '');
    if (!m) return '';
    const acc = m[2] === '#' ? '♯' : m[2] === 'b' ? '♭' : '';
    const mode = m[3].toLowerCase();
    let modeName = 'majör';
    if (/^(maj|ion)/.test(mode) || mode === '') modeName = 'majör';
    else if (/^mix/.test(mode)) modeName = 'miksolidyen';
    else if (/^dor/.test(mode)) modeName = 'dorian';
    else if (/^phr/.test(mode)) modeName = 'frigyen';
    else if (/^lyd/.test(mode)) modeName = 'lidyen';
    else if (/^loc/.test(mode)) modeName = 'lokriyen';
    else if (/^(m|min|aeo)/.test(mode)) modeName = 'minör';
    return N.SOLFEGE['CDEFGAB'.indexOf(m[1])] + acc + ' ' + modeName;
  }
  function tempoText(speed) {
    const info = state.prep && state.prep.info;
    if (!info) return '';
    const sym = { 0.375: '♩.', 0.25: '♩', 0.125: '♪' }[info.beatW];
    if (sym) return sym + ' ' + Math.round(info.bpm * speed);
    return '♩ ' + Math.round(info.bpm * info.beatW / 0.25 * speed);
  }
  function el(tag, cls, text) {
    const x = document.createElement(tag);
    if (cls) x.className = cls;
    if (text != null) x.textContent = text;
    return x;
  }
  function iconButton(icon, label, onClick) {
    const b = el('button', 'icon-btn small');
    b.type = 'button';
    b.title = label;
    b.setAttribute('aria-label', label);
    b.innerHTML = `<svg><use href="${icon}"/></svg>`;
    b.addEventListener('click', onClick);
    return b;
  }

  let toastTimer = 0;
  function toast(message) {
    const t = $('toast');
    t.textContent = '';
    t.appendChild(el('span', '', message));
    // In the flow view beside the recorder's head where there is room, else where app.css puts it, over the top bar.
    const room = flow && flow.messageRoom();
    t.style.left = room ? room.x + 'px' : '';
    t.style.top = room ? room.y + 'px' : '';
    t.style.bottom = room ? 'auto' : '';
    t.style.maxWidth = room ? room.width + 'px' : '';
    t.hidden = false;
    requestAnimationFrame(() => t.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3200);
  }
  function hideToast() {
    const t = $('toast');
    t.classList.remove('show');
    setTimeout(() => { if (!t.classList.contains('show')) t.hidden = true; }, 220);
  }

  // ------------------------------------------------------------------ theme

  const mqDark = matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const t = params.get('theme') || settings.theme;
    const theme = t === 'light' || t === 'dark' ? t : 'auto';
    document.documentElement.dataset.theme = theme;
    const dark = theme === 'dark' || (theme === 'auto' && mqDark.matches);
    for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.setAttribute('content', dark ? '#1b1f24' : '#f3eee4');
    for (const r of document.querySelectorAll('input[name="theme"]')) r.checked = r.value === settings.theme;
    if (flow) flow.refreshTheme();
  }

  // ------------------------------------------------------------------ songs

  // Videos are listed with the songs, because that is where a piece without notes is looked for.
  const VIDEO_PREFIX = 'video:';
  // The song list's last entry opens the dialog for new songs: a phone's top bar has no room for its button.
  const ADD_SONG = 'add:';
  function videos() { return readJson(VIDEOS_KEY, []).filter((v) => v && v.id); }

  function fillSongSelect() {
    const sel = $('songSelect');
    sel.textContent = '';
    const groups = new Map();
    for (const s of allSongs()) {
      if (!groups.has(s.group)) groups.set(s.group, []);
      groups.get(s.group).push(s);
    }
    for (const [name, list] of groups) {
      const og = document.createElement('optgroup');
      og.label = name;
      for (const s of list) og.appendChild(new Option(s.title, s.id));
      sel.appendChild(og);
    }
    const og = document.createElement('optgroup');
    og.label = 'Dinleyerek çalış';
    for (const v of videos()) og.appendChild(new Option(v.title || 'YouTube videosu', VIDEO_PREFIX + v.id));
    og.appendChild(new Option('YouTube bağlantısı ekle…', VIDEO_PREFIX));
    sel.appendChild(og);
    const mine = document.createElement('optgroup');
    mine.label = 'Yeni nota';
    mine.appendChild(new Option('Nota ekle…', ADD_SONG));
    sel.appendChild(mine);
    if (state.song) sel.value = state.song.id;
  }

  function onSongPicked(value) {
    if (!value.startsWith(VIDEO_PREFIX) && value !== ADD_SONG) { openSong(value); return; }
    $('songSelect').value = state.song.id; // the score underneath stays where it was
    if (value === ADD_SONG) { openAdd(); return; }
    const id = value.slice(VIDEO_PREFIX.length);
    practice.show(id ? { id } : 'home');
  }

  function openSong(id, options) {
    const o = options || {};
    const song = findSong(id) || findSong(inst.firstSong) || allSongs()[0];
    if (player.playing) player.pause();
    state.song = song;
    state.lastLine = null;
    ownSettings().lastSong = song.id;
    saveSettings();
    $('songSelect').value = song.id;
    $('scoreScroll').scrollTop = 0;
    rebuild({ resetPos: true });
    if (o.noteNo) gotoNoteNo(o.noteNo);
    updateHash();
  }

  /** Re-prepares the current song (after a transposition or name setting changed) and redraws it. */
  function rebuild(options) {
    const p = prefs(state.song.id);
    try {
      state.prep = BF.score.prepare(state.song.abc, {
        transpose: p.transpose, autoOctave: settings.autoOctave, names: settings.names,
        instrument: inst, written: state.song.instrument === inst.id || state.song.placed != null, placed: state.song.placed || 0
      });
    } catch (err) {
      state.prep = null;
      state.tl = state.full = null;
      $('score').innerHTML = '';
      $('score').appendChild(el('div', 'score-error', 'Bu nota okunamadı: ' + err.message));
      return;
    }
    if (state.prep.warning) toast(state.prep.warning);
    renderScore(options);
  }

  /** Draws the prepared song; keeps the current note unless options.resetPos. */
  function renderScore(options) {
    const o = options || {};
    if (!state.prep) return;
    const keepCursor = o.resetPos ? -1 : player.cursor;
    const width = $('scoreScroll').clientWidth;
    state.renderedWidth = width;
    state.needsRender = false;
    state.lit = [];
    state.full = BF.score.render($('score'), state.prep.text, { width, poly: state.prep.poly, hints: state.prep.hints });
    inst.prepare(state.full.events);
    $('score').classList.toggle('is-split', !!state.full.split);
    takeTimeline(keepCursor);
    updateHeader();
    updateSpeedUi();
    updateToneUi();
  }

  /** Puts the drawn song, or the one part of it that is practised, into the player and the views. */
  function takeTimeline(keepCursor) {
    const part = partChoice();
    const tl = state.tl = part ? BF.score.forHand(state.full, part - 1) : state.full;
    $('score').dataset.part = PART_NAMES[part];
    updatePartUi();
    // The whole song's range, so that the keyboard stays where it is when the hand changes.
    if (state.full.range) panel.setRange(state.full.range.min, state.full.range.max, state.full.events);
    player.load(tl, state.prep.info.msPerWhole);
    flow.load(tl, state.prep.info.msPerWhole, settings.names);
    applyLoop();
    buildSongNotes();
    if (keepCursor >= 0 && keepCursor < tl.events.length) {
      player.cursor = keepCursor;
      player.pos = tl.events[keepCursor].startW;
      showEvent(keepCursor);
    } else {
      showEvent(-1);
    }
  }

  // ------------------------------------------------------------------ one hand at a time

  const PART_NAMES = ['', 'right', 'left'];
  /*
   * What can be practised of a piece for two hands, or of one with a melody and a bass: both, the right hand or the
   * melody, the left hand or the bass. For each its short name and what the toast says.
   */
  const PARTS = {
    hands: [['İki el', 'İki el birlikte.'], ['Sağ el', 'Yalnız sağ el: sol el soluk görünür, çalınmaz.'], ['Sol el', 'Yalnız sol el: sağ el soluk görünür, çalınmaz.']],
    voices: [['Melodi + bas', 'Melodi ve bas birlikte.'], ['Melodi', 'Yalnız melodi: bas soluk görünür, çalınmaz.'], ['Bas', 'Yalnız bas: melodi soluk görünür, çalınmaz.']]
  };

  /** 0 for both parts, 1 for the right hand or the melody, 2 for the left hand or the bass. */
  function partChoice() {
    return state.full && state.full.split ? prefs(state.song.id).part || 0 : 0;
  }

  function choosePart(k, message) {
    const p = prefs(state.song.id);
    p.part = k;
    saveSettings();
    const was = player.playing;
    const at = player.cursor;
    if (was) player.pause();
    for (const x of state.lit) x.classList.remove('bf-on');
    state.lit = [];
    takeTimeline(at);
    if (was) player.play({ countIn: false });
    toast(message || PARTS[state.full.split][k][1]);
  }

  function nextPart() {
    if (!state.full || !state.full.split) return;
    if (state.listen && state.full.split === 'hands') {
      // The microphone tells one line of notes from another, not two hands at once.
      choosePart(partChoice() === 1 ? 2 : 1);
      return;
    }
    choosePart((partChoice() + 1) % 3);
  }

  function updatePartUi() {
    const b = $('btnPart');
    const split = state.full && state.full.split;
    b.hidden = !split;
    if (!split) return;
    const k = partChoice();
    const name = PARTS[split][k][0];
    b.dataset.part = PART_NAMES[k];
    b.querySelector('use').setAttribute('href', split === 'hands' ? '#i-hands' : '#i-parts');
    b.querySelector('span').textContent = name;
    b.setAttribute('aria-label', 'Çalışılan: ' + name);
    b.title = 'Çalışılan: ' + name + ' (değiştirmek için bas, E)';
  }

  function updateHeader() {
    const s = state.song;
    const p = state.prep;
    const tl = state.tl;
    const title = s.title || p.info.title || 'Adsız';
    $('songTitle').textContent = title;
    document.title = title + ' · Nota Akışı';
    const bits = [];
    if (p.info.composer) bits.push(p.info.composer);
    const k = keyName(p.info.key);
    // A lesson's line may end with its key already.
    if (k && !bits.join('').endsWith(k)) bits.push(k);
    bits.push(p.info.meter.num + '/' + p.info.meter.den);
    bits.push(tl.measures.length + ' ölçü');
    if (tl.range) bits.push(rangeText(tl));
    $('songMeta').textContent = bits.join(' · ');
    const tip = $('songTip');
    tip.textContent = s.tip || '';
    tip.hidden = !s.tip;
  }

  function buildSongNotes() {
    const box = $('songNotes');
    box.textContent = '';
    const seen = new Map();
    for (const e of state.tl.events) for (const n of notesOf(e)) if (!seen.has(n.midi)) seen.set(n.midi, n);
    for (const e of Array.from(seen.values()).sort((a, b) => a.midi - b.midi)) {
      const f = inst.fingering(e.midi, e);
      const b = el('button', 'sn' + (f ? '' : ' out'));
      b.type = 'button';
      b.dataset.midi = e.midi;
      b.title = solOct(e.midi, e.letter) + ' · ' + (f ? inst.where(e.midi, e) : inst.outText) + ' — dokun, dinle';
      b.innerHTML = view.mini(inst, e.midi, e);
      b.appendChild(el('span', '', niceName(e.midi, e.letter)));
      b.addEventListener('click', () => previewNote(e.midi, e.letter));
      box.appendChild(b);
    }
  }

  // ------------------------------------------------------------------ current note view

  function showEvent(i) {
    const tl = state.tl;
    if (!tl) return;
    state.cursor = i;
    const e = i >= 0 ? tl.events[i] : null;
    // The flow view hides the side panel and the score: they are brought up to date when they show again
    // (applyView), rather than on every note while nobody sees them.
    const shown = !(flow && flow.visible);
    state.panelStale = !shown;
    if (shown) {
      for (const x of state.lit) x.classList.remove('bf-on');
      state.lit = [];
    }
    if (e) {
      if (shown) {
        const part = partChoice();
        for (const x of e.els) {
          // Of a hand that is not practised nothing lights up.
          if (part && x.classList.contains('bf-left') !== (part === 2)) continue;
          x.classList.add('bf-on');
          state.lit.push(x);
        }
        followLine(e);
      }
      if (player.playing) hideCount();
    }
    let nowEv = null;
    let label;
    let ghost = false;
    if (!e) {
      nowEv = tl.events.find((x) => x.kind === 'note') || null;
      label = 'İlk nota';
      ghost = true;
    } else if (e.kind === 'rest') {
      nowEv = tl.events.slice(i + 1).find((x) => x.kind === 'note') || null;
      label = nowEv ? 'Sus · sonra bu' : 'Sus';
      ghost = true;
    } else {
      nowEv = e;
      label = state.listen ? 'Şimdi bunu çal' : e.kind === 'tie' ? 'Uzat' : player.playing || (e.notes && e.notes.length + e.held.length > 1) ? 'Şimdi' : 'Bu nota';
    }
    state.nowEv = nowEv;
    if (shown) {
      renderNow(nowEv, { label, ghost, dur: e && e.kind === 'note' ? e.durW : null, beatW: e && ((tl.measures[e.measure - 1] || {}).beatW || tl.beatW) });
      renderNext(nowEv ? nowEv.index : i);
    }
    updatePos(e);
    if (player.playing && e && e.kind === 'note') flow.strike(i);
    flow.kick();
    if (!player.playing) scheduleHash();
  }

  function renderNow(ev, o) {
    $('nowLabel').textContent = o.label || '';
    const tips = $('nowTips');
    tips.textContent = '';
    if (!ev) {
      panel.show(null);
      $('nowName').textContent = '—';
      $('nowName').classList.remove('out');
      $('nowSub').textContent = '';
      $('nowName').classList.remove('many');
      markSongNote([]);
      return;
    }
    panel.show(ev, { ghost: o.ghost });
    const split = ev.notes && state.full.split;
    const many = !!ev.notes && (!!split || ev.notes.length + ev.held.length > 1);
    $('nowName').classList.toggle('many', many);
    if (many) {
      showNames($('nowName'), ev, split);
      $('nowName').classList.toggle('out', ev.notes.some((n) => !inst.fingering(n.midi, n)));
      $('nowSub').textContent = inst.whereAll(ev.notes.length ? ev.notes : ev.held);
      for (const t of inst.tipsAll(ev)) tips.appendChild(el('li', '', t));
      markSongNote(ev.notes.concat(ev.held).map((n) => n.midi));
      return;
    }
    const f = inst.fingering(ev.midi, ev);
    $('nowName').textContent = N.noteName(ev.midi, ev.letter);
    $('nowName').classList.toggle('out', !f);
    const sub = [solOct(ev.midi, ev.letter), f ? inst.where(ev.midi, ev) : inst.outText];
    if (o.dur) sub.push(beats(o.dur, o.beatW) + ' vuruş');
    $('nowSub').textContent = sub.join(' · ');
    for (const t of inst.tips(ev.midi, ev)) tips.appendChild(el('li', '', t));
    markSongNote([ev.midi]);
  }

  /**
   * The names of what sounds at once, from the lowest up: a line for each hand (or the melody and the bass) that is
   * practised, and those that are only held on softer.
   */
  function showNames(box, ev, split) {
    box.textContent = '';
    const part = partChoice();
    const words = { hands: ['Sağ el', 'Sol el'], voices: ['Melodi', 'Bas'] }[split] || [];
    for (const k of split ? [0, 1] : [0]) {
      if (part && k !== part - 1) continue;
      const line = el('span', 'part' + (split ? ' ' + PART_NAMES[k + 1] : ''));
      if (split) line.appendChild(el('i', '', words[k]));
      const all = ev.notes.concat(ev.held).filter((n) => !split || n.part === k).sort((a, b) => a.midi - b.midi);
      const names = el('span', 'names');
      for (const n of all) names.appendChild(el('b', ev.notes.includes(n) ? '' : 'held', N.noteName(n.midi, n.letter)));
      if (!all.length) names.appendChild(el('b', 'held', '–'));
      line.appendChild(names);
      box.appendChild(line);
    }
  }

  function renderNext(fromIndex) {
    const box = $('nextNotes');
    box.textContent = '';
    const evs = state.tl.events;
    let n = 0;
    for (let j = fromIndex + 1; j < evs.length && n < 3; j++) {
      const e = evs[j];
      if (e.kind !== 'note') continue;
      const d = el('div', 'nn');
      const notes = notesOf(e);
      d.title = notes.map((x) => solOct(x.midi, x.letter)).reverse().join(' · ');
      d.innerHTML = view.mini(inst, e.midi, e);
      if (e.notes && (state.full.split || notes.length > 1)) {
        d.classList.add('many');
        for (const k of [0, 1]) {
          const mine = notes.filter((x) => x.part === k).reverse();
          if (mine.length) d.appendChild(el('b', state.full.split ? PART_NAMES[k + 1] : '', mine.map((x) => N.noteName(x.midi, x.letter)).join(' ')));
        }
      } else {
        const name = el('b', '', N.noteName(e.midi, e.letter));
        const word = inst.alike && inst.inRange(e.midi) ? inst.word(e.midi) : '';
        if (word) name.prepend(el('i', '', word + ' '));
        d.appendChild(name);
      }
      box.appendChild(d);
      n++;
    }
    if (!n) box.appendChild(el('span', 'muted small', 'Son nota'));
  }

  function markSongNote(midis) {
    for (const b of $('songNotes').children) b.classList.toggle('active', midis.includes(Number(b.dataset.midi)));
  }

  function updatePos(e) {
    const total = state.tl.measures.length;
    const m = e ? e.measure : 1;
    const text = 'Ölçü ' + m + '/' + total;
    // A loop's round goes after the bar (app.css: beside it, in the flow view under it, so that it never makes the
    // transport wrap to another row, which would rescale the flow while it plays).
    const round = player.playing && player.loop.on ? 'tur ' + (player.loopCount + 1) : '';
    // Per note, so only when it changes: Chrome replaces the text node and lays out the whole page even for
    // the same text (and setting hidden again, as hideCount would, restyles).
    const o = $('posOut');
    if (o.textContent !== text) o.textContent = text;
    if ((o.dataset.round || '') !== round) o.dataset.round = round;
  }

  function followLine(e) {
    if (!e.els.length) return;
    const box = $('scoreScroll');
    // Both staves of a line for two hands.
    const staves = e.line != null ? [...$('score').querySelectorAll('.abcjs-staff.abcjs-l' + e.line)] : [];
    const rects = (staves.length ? staves : [e.els[0]]).map((x) => x.getBoundingClientRect());
    const b = box.getBoundingClientRect();
    const top = Math.min(...rects.map((r) => r.top)) - b.top;
    const bottom = Math.max(...rects.map((r) => r.bottom)) - b.top;
    if (e.line === state.lastLine && top >= 0 && bottom <= b.height) return;
    state.lastLine = e.line;
    if (top < b.height * 0.12 || bottom > b.height * 0.82) {
      box.scrollTo({ top: box.scrollTop + top - b.height * 0.25, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }

  function showCount(n) {
    const o = $('countOverlay');
    o.textContent = String(n);
    o.hidden = false;
  }
  function hideCount() {
    const o = $('countOverlay');
    if (!o.hidden) o.hidden = true;
  }

  /** Shows a note on the instrument and plays it without moving the position. */
  function previewNote(midi, letter) {
    const eng = ensureAudio();
    renderNow({ midi, letter, index: -1 }, { label: 'Deneme', ghost: false });
    if (eng) eng.playNote(midi + inst.concert, eng.now() + 0.02, 0.9);
  }

  // ------------------------------------------------------------------ instrument

  // The hand that the address asks for, until the player picks one.
  let askedHand = params.get('hand');
  /** An instrument as it is set for the player. */
  function instrumentFor(id) {
    const own = settings.byInstrument[id];
    return BF.instruments.as(id, askedHand ? Object.assign({}, own, { hand: askedHand }) : own);
  }

  /** Puts another instrument in place: its drawing, its flow, its sound, its songs. The caller opens a song next. */
  function setInstrument(id) {
    const shownFlow = !!(flow && flow.visible);
    if (player.playing) player.pause();
    stopListen();
    inst = instrumentFor(id);
    view = BF.views[inst.family];
    const app = document.querySelector('.app');
    app.dataset.instrument = inst.id;
    app.dataset.family = inst.family;
    if (flow) flow.destroy();
    $('flute').textContent = '';
    panel = view.panel($('flute'), inst, { orientation: narrow.matches ? 'horizontal' : 'vertical' });
    flow = new view.Flow($('flow'), player, { onPick: goTo, onScrub: scrubTo }, inst);
    flow.effects = settings.sparks;
    player.concert = inst.concert;
    player.articulation = inst.articulation;
    const eng = BF.audio.peek();
    if (eng) eng.sound = inst.sound;
    // Fetched now rather than at the first note, which should already sound like the instrument.
    if (inst.sound !== 'recorder' && BF.voices) BF.voices.load(inst.sound);
    $('btnInstrument').title = 'Enstrüman: ' + inst.full + ' (değiştirmek için bas)';
    $('btnInstrument').setAttribute('aria-label', 'Enstrüman: ' + inst.full);
    $('instName').textContent = inst.name;
    $('instIcon').querySelector('use').setAttribute('href', '#inst-' + inst.id);
    $('instIcon').classList.toggle('is-left', inst.left);
    $('chartTitle').textContent = inst.chart;
    $('btnChart').querySelector('span').textContent = inst.chartShort;
    $('btnChart').title = inst.chart;
    $('autoOctText').textContent = inst.family === 'holes' ? inst.name.split(' ')[0] + ' flüt aralığına otomatik oktav uydur' : 'Şarkıyı ' + inst.to + ' otomatik uydur';
    for (const x of document.querySelectorAll('[data-for]')) x.hidden = !x.dataset.for.split(' ').some((f) => f === inst.id || f === inst.family);
    for (const x of document.querySelectorAll('[data-hand-text]')) x.hidden = x.dataset.handText !== (inst.left ? 'left' : 'right');
    for (const r of document.querySelectorAll('input[data-choice]')) r.checked = r.value === inst[r.dataset.choice];
    if (practice) practice.setInstrument(inst);
    if (shownFlow) flow.show(true);
  }

  /** The user picked an instrument: it is kept, and its last song (at first its first lesson) opens. */
  function useInstrument(id, options) {
    const o = options || {};
    const change = id !== inst.id;
    settings.instrument = id;
    saveSettings();
    if (!change && !o.song) return;
    if (change) setInstrument(id);
    fillSongSelect();
    openSong(o.song || ownSettings().lastSong || inst.firstSong, { noteNo: o.noteNo });
  }

  /**
   * The player's choice for an instrument that has one (`key` of BF.instruments.CHOICES: the clef, the recorder's system
   * of fingers, the hand): the same music at the same place, read or played differently.
   */
  function setChoice(key, value) {
    if (!inst[key]) return;
    const same = value === inst[key];
    ownSettings()[key] = value;
    if (key === 'hand') askedHand = null;
    saveSettings();
    if (same) return;
    setInstrument(inst.id);
    state.song = findSong(state.song.id) || state.song;
    fillSongSelect();
    rebuild();
    if ($('dlgChart').open) buildChart();
  }

  /** What can be picked: the instruments, and the guitar for left-handed players beside the other one, { inst, hand }. */
  function instrumentCards() {
    return BF.instruments.list.filter((x) => !x.soon)
      .flatMap((x) => (x.id === 'guitar' ? ['right', 'left'].map((hand) => ({ inst: BF.instruments.as(x.id, { hand }), hand })) : [{ inst: x }]));
  }

  /** The instrument and the hand that a card stands for. */
  function pickInstrument(id, hand) {
    if (hand && id === inst.id) setChoice('hand', hand);
    else if (hand) {
      settingsOf(id).hand = hand;
      askedHand = null;
    }
    useInstrument(id);
  }

  function openInstruments() {
    const grid = $('instGrid');
    grid.textContent = '';
    for (const { inst: x, hand } of instrumentCards()) {
      const b = el('button', 'inst-card');
      b.type = 'button';
      b.dataset.id = x.id;
      if (hand) b.dataset.hand = hand;
      b.setAttribute('aria-pressed', String(x.id === (settings.instrument || inst.id) && (!hand || hand === instrumentFor(x.id).hand)));
      b.innerHTML = `<svg${x.left ? ' class="is-left"' : ''} aria-hidden="true"><use href="#inst-${x.id}"/></svg>`;
      b.appendChild(el('b', '', x.name));
      b.appendChild(el('small', '', x.about));
      b.addEventListener('click', () => { $('dlgInstrument').close(); pickInstrument(x.id, hand); });
      grid.appendChild(b);
    }
    $('dlgInstrument').showModal();
  }

  // ------------------------------------------------------------------ transport

  let raf = 0;
  function startFrames() {
    if (raf) return;
    const loop = () => {
      player.frame();
      raf = player.playing ? requestAnimationFrame(loop) : 0;
    };
    raf = requestAnimationFrame(loop);
  }

  function onPlayerState(s) {
    const playing = s === 'playing';
    const btn = $('btnPlay');
    btn.querySelector('use').setAttribute('href', playing ? '#i-pause' : '#i-play');
    btn.setAttribute('aria-label', playing ? 'Durdur' : 'Çal');
    document.body.classList.toggle('is-playing', playing);
    keepAwake(playing);
    // The flow draws the count-in itself and lets the first note approach during it, so it must move from the start.
    if (playing) { startFrames(); if (flow) flow.kick(); return; }
    hideCount();
    if (s === 'ended') {
      showEvent(-1);
      toast('Bitti! Yeniden çalmak için Boşluk tuşuna bas.');
    }
    if (state.needsRender) renderScore();
    if (state.updateReady) showUpdate();
    updateHash();
  }

  function onLoopWrap(speed) {
    settings.speed = speed;
    updateSpeedUi();
    saveSettings();
  }

  function togglePlay() {
    if (!state.tl) return;
    if (!ensureAudio()) { toast('Bu tarayıcı ses çalamıyor.'); return; }
    if (state.listen) stopListen();
    player.toggle();
  }

  function stepNote(dir) {
    if (!state.tl) return;
    ensureAudio();
    const i = player.step(dir, { silent: !!state.listen });
    if (!state.listen) flow.strike(i);
  }

  function rewind() {
    if (!state.tl) return;
    ensureAudio();
    player.rewind();
    $('scoreScroll').scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }

  function setSpeedPct(pct) {
    const v = clamp(Math.round(pct / 5) * 5, 30, 150);
    settings.speed = v / 100;
    player.setSpeed(settings.speed);
    updateSpeedUi();
    saveSettings();
  }

  function updateSpeedUi() {
    const pct = Math.round(settings.speed * 100);
    $('speed').value = pct;
    const out = $('speedOut');
    out.textContent = '%' + pct;
    // The tempo part is hidden on phones (CSS .tp-bpm), where the percentage alone has to fit.
    if (state.prep) out.appendChild(el('span', 'tp-bpm', ' · ' + tempoText(settings.speed)));
  }

  function toggleMetro() {
    settings.metronome = !settings.metronome;
    player.setMetronome(settings.metronome);
    $('btnMetro').setAttribute('aria-pressed', String(settings.metronome));
    saveSettings();
  }

  function currentMeasure() {
    const e = state.cursor >= 0 ? state.tl.events[state.cursor] : null;
    return e ? e.measure : player.measureAt(player.pos);
  }

  function toggleLoop() {
    if (!state.tl) return;
    const p = prefs(state.song.id);
    p.loop = !p.loop;
    const total = state.tl.measures.length;
    if (p.loop && (!p.from || !p.to || p.to > total)) {
      p.from = currentMeasure();
      p.to = Math.min(total, p.from + 1);
    }
    applyLoop();
    saveSettings();
    toast(p.loop ? `Döngü: ${p.from}–${p.to}. ölçüler tekrar edecek.` : 'Döngü kapandı.');
  }

  function applyLoop() {
    if (!state.tl) return;
    const p = prefs(state.song.id);
    const total = state.tl.measures.length;
    flow.kick();
    if (p.from) p.from = clamp(p.from, 1, total);
    if (p.to) p.to = clamp(p.to, p.from || 1, total);
    $('loopFrom').max = String(total);
    $('loopTo').max = String(total);
    $('loopFrom').value = p.from || 1;
    $('loopTo').value = p.to || 1;
    $('loopRange').hidden = !p.loop;
    $('btnLoop').setAttribute('aria-pressed', String(!!p.loop));
    player.setLoop({ on: !!p.loop, from: p.from || 1, to: p.to || 1, accel: settings.accel });
  }

  function onLoopInput() {
    const p = prefs(state.song.id);
    const total = state.tl.measures.length;
    let from = parseInt($('loopFrom').value, 10) || 1;
    let to = parseInt($('loopTo').value, 10) || from;
    from = clamp(from, 1, total);
    to = clamp(to, 1, total);
    if (to < from) [from, to] = [to, from];
    p.from = from;
    p.to = to;
    applyLoop();
    saveSettings();
  }

  // ------------------------------------------------------------------ microphone ("listen and advance")

  async function toggleListen() {
    if (state.listen) { stopListen(); return; }
    const eng = ensureAudio();
    if (!eng || !state.tl) return;
    const listener = new BF.pitch.Listener(onPitch, pitchRange());
    try {
      await listener.start(eng.ctx);
    } catch (err) {
      toast('Mikrofon açılamadı. Tarayıcıda mikrofon iznini ver ve yeniden dene.');
      return;
    }
    if (player.playing) player.pause();
    const both = state.full.split === 'hands' && !partChoice();
    if (both) choosePart(1);
    state.listen = { listener, hits: 0, needOnset: false, peak: 0 };
    $('btnListen').setAttribute('aria-pressed', 'true');
    $('heard').hidden = false;
    flow.listen(true);
    const cur = state.cursor >= 0 ? state.tl.events[state.cursor] : null;
    if (!cur || cur.kind !== 'note') player.step(1, { silent: true });
    else showEvent(state.cursor);
    toast(both ? 'Dinliyorum: mikrofon iki eli birden ayıramaz, önce sağ eli çal. Sol el için el düğmesine bas.' :
      'Dinliyorum: gösterilen notayı çal; doğru çalınca sıradakine geçerim.');
  }

  /** Where to look for the note played: the song's range and a fifth around it. The recorder keeps the usual search. */
  function pitchRange() {
    const r = state.full && state.full.range;
    if (inst.id === 'alto' || !r) return undefined;
    return { minFreq: N.midiToFreq(r.min + inst.concert - 7), maxFreq: N.midiToFreq(r.max + inst.concert + 7) };
  }

  function stopListen() {
    if (!state.listen) return;
    state.listen.listener.stop();
    state.listen = null;
    $('btnListen').setAttribute('aria-pressed', 'false');
    $('heard').hidden = true;
    flow.listen(false);
    if (state.cursor >= -1) showEvent(state.cursor);
  }

  function onPitch(p, rms) {
    const st = state.listen;
    if (!st) return;
    const note = $('heardNote');
    const needle = $('tunerNeedle');
    const target = state.cursor >= 0 ? state.tl.events[state.cursor] : null;
    // Named and compared as it is written for the instrument.
    const midi = p ? p.midi - inst.concert : null;
    const text = p ? N.noteName(midi) + ' ' + (p.cents > 0 ? '+' : '') + p.cents + ' sent' : '—';
    const left = p ? clamp(50 + p.cents * 0.9, 3, 97) : 50;
    note.textContent = text;
    needle.style.left = left + '%';
    // Of a chord the microphone hears one note: any of them will do.
    const meant = !!target && (target.kind === 'note' ? notesOf(target) : [target]).some((n) => n.midi === midi);
    const right = !!p && meant && Math.abs(p.cents) <= 45;
    note.classList.toggle('ok', right);
    // The flow view hides the side panel and shows the same in a small chip of its own.
    flow.hear(text, right, left);
    if (!target || target.kind !== 'note') return;
    // A repeated note needs a fresh attack: wait for silence, a dip in loudness or another pitch first.
    st.peak = Math.max(rms || 0, st.peak * 0.88);
    // A string or a hammer fades by itself, which is no new note: there the attack is a sudden rise in loudness.
    const rings = inst.family === 'keys' || inst.family === 'strings';
    const rise = rings && (rms || 0) > (st.low || Infinity) * 1.5;
    st.low = Math.min(rms || 0, (st.low || Infinity) * 1.04) || 1e-4;
    if (st.needOnset) {
      if (!p || !meant || rise || (!rings && (rms || 0) < st.peak * 0.55)) st.needOnset = false;
      st.hits = 0;
      return;
    }
    st.hits = right ? st.hits + 1 : 0;
    if (st.hits >= 3) advanceListen(target);
  }

  function advanceListen(target) {
    const st = state.listen;
    st.hits = 0;
    const notes = player.notes;
    const now = $('nowName').parentElement;
    now.classList.add('flash');
    setTimeout(() => now.classList.remove('flash'), 260);
    flow.strike(target.index, 'ok');
    if (target.index === notes[notes.length - 1]) {
      toast('Tebrikler, şarkının sonuna geldin! Baştan başlıyorum.');
      player.seek(notes[0]);
      st.needOnset = true;
      return;
    }
    const idx = player.step(1, { silent: true });
    const next = state.tl.events[idx];
    const played = notesOf(target).map((n) => n.midi);
    st.needOnset = !!next && notesOf(next).some((n) => played.includes(n.midi));
  }

  // ------------------------------------------------------------------ settings popover

  function updateToneUi() {
    const p = prefs(state.song.id);
    $('toneOut').textContent = (p.transpose > 0 ? '+' : '') + p.transpose;
    $('optAutoOct').checked = settings.autoOctave;
    const prep = state.prep;
    const parts = [];
    if (prep) {
      const k = keyName(prep.info.key);
      if (k) parts.push('Çalınan ton: ' + k + '.');
      // A transposing instrument reads another key than the one that sounds.
      if (k && inst.concert % 12) parts.push('Duyulan ton: ' + keyName(BF.instruments.movedKey(prep.info.key, inst.concert)) + '.');
      if (prep.autoOctave) parts.push(`${inst.name.split(' ')[0]} aralığına sığsın diye ${prep.autoOctave > 0 ? 'bir oktav yukarı' : 'bir oktav aşağı'} alındı.`);
      if (prep.move) {
        const n = Math.abs(prep.move);
        const far = n % 12 ? n + ' yarım ses' : n === 12 ? 'bir oktav' : n / 12 + ' oktav';
        parts.push(`Şarkı ${inst.to} uysun diye ${far} ${prep.move > 0 ? 'yukarı' : 'aşağı'} alındı.`);
      }
      if (prep.range && (!inst.inRange(prep.range.min) || !inst.inRange(prep.range.max))) parts.push(`Bazı notalar ${inst.of} aralığı dışında kalıyor.`);
    }
    $('toneInfo').textContent = parts.join(' ');
    const badge = $('toneBadge');
    const bits = [];
    if (p.transpose) bits.push('Ton ' + (p.transpose > 0 ? '+' : '') + p.transpose);
    if (prep && prep.autoOctave) bits.push((prep.autoOctave > 0 ? '+' : '−') + '1 oktav');
    badge.hidden = !bits.length;
    badge.textContent = bits.join(' · ');
  }

  function shiftTone(semitones, manualOctave) {
    const p = prefs(state.song.id);
    p.transpose = clamp(p.transpose + semitones, -24, 24);
    if (manualOctave && settings.autoOctave) {
      settings.autoOctave = false;
      toast('Oktavı elle değiştirdiğin için otomatik oktav kapandı.');
    }
    saveSettings();
    rebuild();
  }

  // ------------------------------------------------------------------ score or flow view

  // The view switch in the song heading, and its copy in the top bar, which app.css shows instead in the flow
  // view, where the heading steps aside. Two groups: radios sharing a name share one choice.
  const VIEW_RADIOS = 'input[name="view"], input[name="viewTop"]';

  function applyView(view) {
    const on = view === 'flow';
    $('flow').hidden = !on;
    document.querySelector('.score-panel').classList.toggle('is-flow', on);
    document.querySelector('.stage').classList.toggle('flow-on', on);
    // The top bar lies outside the stage: what app.css changes there in the flow view keys on the app.
    document.querySelector('.app').classList.toggle('flow-on', on);
    for (const r of document.querySelectorAll(VIEW_RADIOS)) r.checked = r.value === (on ? 'flow' : 'score');
    flow.show(on);
    if (!on && state.panelStale) showEvent(state.cursor);
  }

  function setView(view) {
    settings.view = view === 'flow' ? 'flow' : 'score';
    applyView(settings.view);
    saveSettings();
  }

  function openSettings(open) {
    const pop = $('settings');
    const show = open == null ? pop.hidden : open;
    pop.hidden = !show;
    $('btnSettings').setAttribute('aria-expanded', String(show));
    if (show) updateToneUi();
  }

  // ------------------------------------------------------------------ add-notes dialog

  let previewTimer = 0;
  function openAdd(tab) {
    $('addText').value = '';
    $('addName').value = '';
    $('addFile').value = '';
    $('addDetect').textContent = '';
    setPreview(null);
    showTab(tab || 'paste');
    $('dlgAdd').showModal();
  }

  function showTab(name) {
    for (const b of document.querySelectorAll('#dlgAdd [role="tab"]')) b.setAttribute('aria-selected', String(b.dataset.tab === name));
    for (const p of document.querySelectorAll('#dlgAdd .tab-panel')) p.hidden = p.dataset.panel !== name;
    const mine = name === 'mine';
    $('addFoot').hidden = mine;
    document.querySelector('#dlgAdd .add-name').hidden = mine;
    $('addPreview').hidden = mine;
    $('addError').hidden = mine;
    if (mine) renderMine();
  }

  function convertText() {
    const text = $('addText').value;
    if (!text.trim()) { $('addDetect').textContent = ''; setPreview(null); return; }
    try {
      const r = BF.importers.fromText(text, {
        title: $('addName').value.trim() || 'Benim notam',
        meter: $('addMeter').value,
        bpm: Number($('addBpm').value) || 90
      });
      let d = r.kind === 'abc' ? 'ABC notası olarak okundu' : 'Do-Re-Mi olarak okundu';
      if (r.skipped && r.skipped.length) d += ' · anlaşılmayan: ' + r.skipped.slice(0, 4).join(', ') + (r.skipped.length > 4 ? '…' : '');
      $('addDetect').textContent = d;
      setPreview(r);
    } catch (err) {
      $('addDetect').textContent = '';
      setPreview(null, err.message);
    }
  }

  function setPreview(r, error) {
    state.preview = null;
    $('addError').textContent = error || '';
    const box = $('addPreview');
    box.textContent = '';
    $('addSave').disabled = true;
    if (!r) return;
    try {
      const tl = BF.score.parse(r.abc);
      const count = tl.events.filter((e) => e.kind === 'note').length;
      if (!count) throw new Error('Bu notada çalınacak nota bulunamadı.');
      const info = [count + ' nota', tl.measures.length + ' ölçü'];
      if (tl.range) info.push(rangeText(tl));
      box.appendChild(el('div', 'preview-info', 'Önizleme: ' + info.join(' · ')));
      const holder = el('div');
      box.appendChild(holder);
      // Wrapped to the box width: a single scaled-down line is unreadable on a phone.
      const width = Math.max(280, box.clientWidth ? box.clientWidth - 8 : 700);
      BF.score.draw(holder, BF.score.stripHeader(r.abc), {
        staffwidth: Math.min(700, width),
        wrap: { minSpacing: 1.5, maxSpacing: 2.7, preferredMeasuresPerLine: width < 520 ? 2 : 4 }
      });
      state.preview = r;
      $('addSave').disabled = false;
    } catch (err) {
      box.textContent = '';
      $('addError').textContent = err.message || String(err);
    }
  }

  async function handleFile(file) {
    if (!file) return;
    $('addDetect').textContent = '';
    setPreview(null);
    try {
      const r = await BF.importers.fromFile(file, { meter: $('addMeter').value, bpm: Number($('addBpm').value) || 90 });
      if (!$('addName').value.trim()) $('addName').value = r.title || '';
      setPreview(r);
    } catch (err) {
      setPreview(null, err.message || String(err));
    }
  }

  /** Sets the tune's T: line to the title, adding one after X: when there is none. */
  function withTitle(abc, title) {
    return /^T:.*$/m.test(abc) ? abc.replace(/^T:.*$/m, 'T:' + title) : abc.replace(/^X:.*$/m, (x) => x + '\nT:' + title);
  }

  function saveAdd() {
    const r = state.preview;
    if (!r) return;
    const title = $('addName').value.trim() || r.title || 'Benim notam';
    const abc = withTitle(r.abc, title);
    const song = { id: 'n' + Date.now().toString(36), title, abc, created: new Date().toISOString() };
    const list = userSongs();
    list.push(song);
    setUserSongs(list);
    fillSongSelect();
    $('dlgAdd').close();
    openSong(song.id);
    toast('“' + title + '” eklendi. “Benim notalarım” altında duruyor.');
  }

  function downloadText(name, text) {
    const blob = new Blob([text], { type: 'text/vnd.abc;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function downloadAbc(song) {
    downloadText((song.title || song.id).replace(/[\\/:*?"<>|]+/g, ' ').trim() + '.abc', song.abc);
  }

  /** A song's ABC without its X: number, which a backup renumbers: equal keys mean the song is already there. */
  function sameAbc(abc) {
    return String(abc).replace(/\r\n?/g, '\n').replace(/^X:.*\n?/m, '').replace(/[ \t]+$/gm, '').trim();
  }

  /**
   * Every added song in one multi-tune ABC file. Plain ABC rather than JSON so the backup also opens in other ABC
   * tools, and so a song collection from elsewhere can be loaded the same way.
   */
  function backupAbc() {
    const list = userSongs();
    const head = '% Nota Akışı yedeği · ' + list.length + ' nota · ' + new Date().toISOString().slice(0, 10) +
      '\n% Başka bir cihaza yüklemek için: Nota ekle → Eklediklerim → Yedekten yükle.';
    const tunes = list.map((s, i) => 'X:' + (i + 1) + '\n' + sameAbc(s.abc));
    return [head].concat(tunes).join('\n\n') + '\n';
  }

  /** Splits a multi-tune ABC text: each tune runs from its X: line to the next one; text before the first is dropped. */
  function splitTunes(text) {
    const t = String(text || '').replace(/\r\n?/g, '\n');
    const starts = [];
    for (const m of t.matchAll(/^X:.*$/gm)) starts.push(m.index);
    return starts.map((at, i) => t.slice(at, i + 1 < starts.length ? starts[i + 1] : t.length).trim() + '\n');
  }

  function tuneTitle(abc) { return ((/^T:(.*)$/m.exec(abc) || [])[1] || '').trim(); }

  /**
   * Adds songs ({ title, abc }) to the user's list. A song whose notes are already there (under any X: number) is
   * counted as `same`, one without playable notes as `bad`; neither is added.
   */
  function appendSongs(songs) {
    const list = userSongs();
    const known = new Set(list.map((s) => sameAbc(s.abc)));
    const stamp = Date.now().toString(36);
    const result = { added: 0, same: 0, bad: 0 };
    songs.forEach((s, i) => {
      const title = s.title || 'Benim notam';
      const abc = withTitle(s.abc, title);
      const key = sameAbc(abc);
      if (known.has(key)) { result.same++; return; }
      let notes = 0;
      try { notes = BF.score.parse(abc).events.filter((e) => e.kind === 'note').length; } catch (e) { notes = 0; }
      if (!notes) { result.bad++; return; }
      list.push({ id: 'n' + stamp + 'r' + i, title, abc, created: new Date().toISOString() });
      known.add(key);
      result.added++;
    });
    if (result.added) {
      setUserSongs(list);
      fillSongSelect();
    }
    return result;
  }

  /** Adds every tune of a multi-tune ABC text: a backup, or any song collection. */
  function restoreAbc(text) {
    return appendSongs(splitTunes(text).map((abc) => ({ abc, title: tuneTitle(abc) })));
  }

  const NOTE_FILE = /\.(abc|txt|xml|musicxml|mxl|mid|midi)$/i;

  /**
   * Adds every note file of a chosen folder or multi-file selection at once. An ABC file may hold several tunes; the
   * other formats go through the same importers as a single file. Files of other kinds (a PDF or a picture next to
   * the notes) only count as `skipped`, so a whole folder can be chosen as it is.
   */
  async function importFiles(fileList) {
    const files = Array.from(fileList || []);
    const songs = [];
    const failed = [];
    let skipped = 0;
    const options = { meter: $('addMeter').value, bpm: Number($('addBpm').value) || 90 };
    for (const file of files) {
      const name = file.name || '';
      if (!NOTE_FILE.test(name)) { skipped++; continue; }
      const base = name.replace(/\.[^.]+$/, '');
      try {
        if (/\.abc$/i.test(name)) {
          const tunes = splitTunes(BF.importers.decodeText(new Uint8Array(await file.arrayBuffer())));
          if (tunes.length) {
            for (const abc of tunes) songs.push({ abc, title: tuneTitle(abc) || base });
            continue;
          }
        }
        const r = await BF.importers.fromFile(file, options);
        // A MIDI file's own name is usually a track label such as "Piano"; the file name says more.
        const title = r.kind === 'midi' || !r.title || r.title === 'Adsız' ? base : r.title;
        songs.push({ abc: r.abc, title });
      } catch (e) {
        failed.push(name);
      }
    }
    const result = appendSongs(songs);
    result.bad += failed.length;
    result.failed = failed;
    result.skipped = skipped;
    return result;
  }

  /** The toast after a restore or a multi-file import; `nothing` when no file held a note. */
  function importSummary(r, nothing) {
    const parts = [];
    if (r.added) parts.push(r.added + ' nota eklendi.');
    if (r.same) parts.push(r.same + ' nota zaten ekliydi.');
    if (r.bad) {
      const names = r.failed && r.failed.length ? ' (' + r.failed.slice(0, 3).join(', ') + (r.failed.length > 3 ? '…' : '') + ')' : '';
      parts.push(r.bad + ' parça okunamadı' + names + '.');
    }
    if (r.skipped) parts.push(r.skipped + ' dosya nota dosyası değildi.');
    return parts.length ? parts.join(' ') : nothing;
  }

  async function restoreFile(file) {
    if (!file) return;
    let text = '';
    try { text = BF.importers.decodeText(new Uint8Array(await file.arrayBuffer())); } catch (e) { text = ''; }
    const r = restoreAbc(text);
    renderMine();
    toast(importSummary(r, 'Bu dosyada yüklenecek nota bulunamadı.'));
  }

  async function bulkImport(files) {
    $('addDetect').textContent = '';
    setPreview(null);
    const r = await importFiles(files);
    showTab('mine');
    toast(importSummary(r, 'Seçilenlerde nota dosyası bulunamadı.'));
  }

  function renderMine() {
    const ul = $('mineList');
    ul.textContent = '';
    const list = userSongs();
    $('mineBackup').disabled = !list.length;
    if (!list.length) {
      ul.appendChild(el('li', 'empty', 'Henüz nota eklemedin. “Yapıştır ya da yaz” ya da “Dosyadan” ile başlayabilirsin.'));
      return;
    }
    for (const s of list) {
      const li = el('li');
      li.appendChild(el('span', '', s.title));
      const open = el('button', 'btn small', 'Aç');
      open.type = 'button';
      open.addEventListener('click', () => { $('dlgAdd').close(); openSong(s.id); });
      li.appendChild(open);
      li.appendChild(iconButton('#i-download', 'ABC olarak indir', () => downloadAbc(s)));
      const del = iconButton('#i-trash', 'Sil', () => {
        if (!del.classList.contains('confirm')) {
          del.classList.add('confirm');
          del.title = 'Silmek için yeniden bas';
          toast('“' + s.title + '” silinsin mi? Onaylamak için çöp kutusuna yeniden bas.');
          setTimeout(() => del.classList.remove('confirm'), 4000);
          return;
        }
        setUserSongs(userSongs().filter((x) => x.id !== s.id));
        delete settings.songs[s.id];
        for (const own of Object.values(settings.byInstrument)) if (own && own.songs) delete own.songs[s.id];
        saveSettings();
        fillSongSelect();
        if (state.song && state.song.id === s.id) openSong(inst.firstSong);
        renderMine();
        toast('“' + s.title + '” silindi.');
      });
      li.appendChild(del);
      ul.appendChild(li);
    }
  }

  // ------------------------------------------------------------------ fingering chart

  function buildChart() {
    const grid = $('chartGrid');
    grid.textContent = '';
    const inSong = new Map();
    if (state.tl) for (const e of state.tl.events) for (const n of notesOf(e)) if (!inSong.has(n.midi)) inSong.set(n.midi, n.letter);
    const only = $('chartOnlySong').checked;
    // The whole range, or the part of a wide one that is worth learning first, with the song's notes in any case.
    const played = Array.from(inSong.keys()).filter((m) => inst.inRange(m));
    const [first, last] = inst.chartRange || [inst.min, inst.max];
    for (let m = Math.min(first, ...played); m <= Math.max(last, ...played); m++) {
      if (only && !inSong.has(m)) continue;
      const letter = inSong.has(m) ? inSong.get(m) : null;
      const sharp = N.noteName(m, letter);
      const flat = N.noteName(m, null, true);
      const cell = el('button', 'chart-cell' + (inSong.has(m) ? ' in-song' : ''));
      cell.type = 'button';
      cell.title = 'Dokun, dinle';
      cell.innerHTML = view.mini(inst, m);
      cell.appendChild(el('b', '', sharp));
      cell.appendChild(el('small', '', N.sciName(m, letter) + (letter == null && flat !== sharp ? ' · ' + flat : '')));
      cell.addEventListener('click', () => previewNote(m, letter));
      grid.appendChild(cell);
    }
    if (!grid.children.length) grid.appendChild(el('p', 'muted', `Bu şarkıda ${inst.of} çalabileceği nota yok.`));
  }

  // ------------------------------------------------------------------ deep links

  function parseHash() {
    const m = /^#\/([^/]+)(?:\/(\d+))?/.exec(location.hash);
    return m ? { id: decodeURIComponent(m[1]), noteNo: m[2] ? Number(m[2]) : 0 } : null;
  }
  function noteNo() {
    const k = player.notes.indexOf(state.cursor);
    return k >= 0 ? k + 1 : 0;
  }
  function gotoNoteNo(n) {
    const idx = player.notes[clamp(n, 1, player.notes.length) - 1];
    if (idx != null) player.seek(idx);
  }
  function updateHash() {
    if (!state.song) return;
    const n = noteNo();
    const h = '#/' + encodeURIComponent(state.song.id) + (n ? '/' + n : '');
    if (location.hash !== h) history.replaceState(null, '', h);
  }
  function scheduleHash() {
    clearTimeout(state.hashTimer);
    state.hashTimer = setTimeout(updateHash, 400);
  }

  // ------------------------------------------------------------------ screen wake lock

  let wakeLock = null;
  async function keepAwake(on) {
    try {
      if (on && !wakeLock && navigator.wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      } else if (!on && wakeLock) {
        await wakeLock.release();
        wakeLock = null;
      }
    } catch (e) { /* refused (battery saver, hidden tab): the screen may dim, nothing else breaks */ }
  }

  // ------------------------------------------------------------------ install and updates (PWA)

  function setupPwa() {
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios && !standalone) $('btnInstall').hidden = false;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.installEvt = e;
      $('btnInstall').hidden = false;
    });
    window.addEventListener('appinstalled', () => {
      state.installEvt = null;
      $('btnInstall').hidden = true;
      toast('Nota Akışı yüklendi. Başlat menüsünden ya da ana ekrandan açabilirsin.');
    });
    $('btnInstall').addEventListener('click', async () => {
      const e = state.installEvt;
      if (!e) { openHelp('helpInstall'); return; }
      e.prompt();
      try { await e.userChoice; } catch (err) { /* dismissed */ }
      state.installEvt = null;
      $('btnInstall').hidden = true;
    });

    if (TEST || params.has('nosw') || location.protocol === 'file:' || !('serviceWorker' in navigator)) return;
    const startedAt = Date.now();
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      const watch = (w) => {
        if (!w) return;
        w.addEventListener('statechange', () => {
          if (w.state === 'installed' && navigator.serviceWorker.controller) updateReady(w, startedAt);
        });
      };
      if (reg.waiting && navigator.serviceWorker.controller) updateReady(reg.waiting, startedAt);
      watch(reg.installing);
      reg.addEventListener('updatefound', () => watch(reg.installing));
      setInterval(() => reg.update().catch(() => {}), 6 * 3600 * 1000);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });
    }).catch(() => { /* no offline copy; the app still works online */ });
    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloading) return;
      reloading = true;
      location.reload();
    });
  }

  /**
   * A new version finished downloading. Right after start-up nobody is in the middle of anything, so
   * switch at once (like an app that updated itself before opening); later, offer a button and
   * otherwise let it take over at the next launch. While the music plays the offer waits until it
   * stops: on a phone held upright it takes a row of its own, and the notes would move under the eyes.
   */
  function updateReady(worker, startedAt) {
    state.updateReady = worker;
    if (Date.now() - startedAt < 10000 && !player.playing && player.cursor < 0) { applyUpdate(); return; }
    if (!player.playing) showUpdate();
  }

  /** The offer stays in the top bar until its button is pressed; nothing takes it away, as a toast's successor would. */
  function showUpdate() {
    $('updateNote').hidden = false;
    document.querySelector('.topbar').classList.add('has-update');
  }

  function applyUpdate() {
    const w = state.updateReady;
    if (!w) return;
    if (player.playing) player.pause();
    state.updateReady = null;
    updateHash();
    writeJson(SETTINGS_KEY, settings);
    w.postMessage({ type: 'SKIP_WAITING' });
  }

  // ------------------------------------------------------------------ dialogs

  function openHelp(sectionId) {
    $('dlgHelp').showModal();
    if (sectionId && $(sectionId)) $(sectionId).scrollIntoView({ block: 'start' });
  }

  function openChart() {
    $('chartOnlySong').checked = false;
    buildChart();
    $('dlgChart').showModal();
  }

  // ------------------------------------------------------------------ wiring

  function bind() {
    $('songSelect').addEventListener('change', (e) => onSongPicked(e.target.value));
    $('btnInstrument').addEventListener('click', openInstruments);
    $('btnUpdate').addEventListener('click', applyUpdate);
    // Closed without a choice (Esc, ×) the first time: the app stays with the recorder and does not ask again.
    $('dlgInstrument').addEventListener('close', () => { if (!settings.instrument) { settings.instrument = inst.id; saveSettings(); } });
    $('btnAdd').addEventListener('click', () => openAdd());
    $('btnVideo').addEventListener('click', () => practice.show());
    $('btnChart').addEventListener('click', openChart);
    $('btnHelp').addEventListener('click', () => openHelp());
    $('btnDownload').addEventListener('click', () => state.song && downloadAbc(state.song));
    $('toneBadge').addEventListener('click', () => openSettings(true));

    $('btnPlay').addEventListener('click', togglePlay);
    $('btnFirst').addEventListener('click', rewind);
    $('btnPrev').addEventListener('click', () => stepNote(-1));
    $('btnNext').addEventListener('click', () => stepNote(1));
    $('speed').addEventListener('input', (e) => setSpeedPct(Number(e.target.value)));
    $('btnSlower').addEventListener('click', () => setSpeedPct(settings.speed * 100 - 5));
    $('btnFaster').addEventListener('click', () => setSpeedPct(settings.speed * 100 + 5));
    $('btnMetro').addEventListener('click', toggleMetro);
    $('btnLoop').addEventListener('click', toggleLoop);
    $('loopFrom').addEventListener('change', onLoopInput);
    $('loopTo').addEventListener('change', onLoopInput);
    $('btnListen').addEventListener('click', toggleListen);
    $('btnPart').addEventListener('click', nextPart);
    $('btnSettings').addEventListener('click', () => openSettings());
    $('settingsClose').addEventListener('click', () => openSettings(false));
    // Clicking transport buttons must not move keyboard focus onto them, or Space would press the
    // focused button instead of play/pause.
    for (const b of document.querySelectorAll('.transport button, .top-actions button')) {
      b.addEventListener('mousedown', (e) => e.preventDefault());
    }

    $('score').addEventListener('click', onScoreClick);

    $('optCountIn').addEventListener('change', (e) => { settings.countIn = e.target.checked; player.countIn = settings.countIn; saveSettings(); });
    $('optAccel').addEventListener('change', (e) => { settings.accel = e.target.checked; applyLoop(); saveSettings(); });
    $('optNames').addEventListener('change', (e) => { settings.names = e.target.checked; saveSettings(); rebuild(); });
    $('optSparks').addEventListener('change', (e) => { settings.sparks = flow.effects = e.target.checked; saveSettings(); });
    $('optAutoOct').addEventListener('change', (e) => { settings.autoOctave = e.target.checked; saveSettings(); rebuild(); });
    $('toneDown').addEventListener('click', () => shiftTone(-1));
    $('toneUp').addEventListener('click', () => shiftTone(1));
    $('octDown').addEventListener('click', () => shiftTone(-12, true));
    $('octUp').addEventListener('click', () => shiftTone(12, true));
    $('volMelody').addEventListener('input', (e) => {
      settings.melody = Number(e.target.value) / 100;
      const eng = BF.audio.peek();
      if (eng) eng.setMelodyLevel(settings.melody);
      saveSettings();
    });
    $('volMetro').addEventListener('input', (e) => {
      settings.click = Number(e.target.value) / 100;
      const eng = BF.audio.peek();
      if (eng) eng.setClickLevel(settings.click);
      saveSettings();
    });
    for (const r of document.querySelectorAll('input[name="theme"]')) {
      r.addEventListener('change', () => { settings.theme = r.value; saveSettings(); applyTheme(); });
    }
    for (const r of document.querySelectorAll('input[data-choice]')) r.addEventListener('change', () => setChoice(r.dataset.choice, r.value));
    for (const r of document.querySelectorAll(VIEW_RADIOS)) r.addEventListener('change', () => setView(r.value));
    mqDark.addEventListener('change', applyTheme);
    document.addEventListener('pointerdown', (e) => {
      const pop = $('settings');
      if (!pop.hidden && !pop.contains(e.target) && !$('btnSettings').contains(e.target) && !$('toneBadge').contains(e.target)) openSettings(false);
    });

    for (const b of document.querySelectorAll('#dlgAdd [role="tab"]')) b.addEventListener('click', () => showTab(b.dataset.tab));
    const schedulePreview = () => { clearTimeout(previewTimer); previewTimer = setTimeout(convertText, 350); };
    $('addText').addEventListener('input', schedulePreview);
    $('addMeter').addEventListener('change', schedulePreview);
    $('addBpm').addEventListener('input', schedulePreview);
    $('addName').addEventListener('input', () => { if ($('addText').value.trim()) schedulePreview(); });
    // One file keeps the preview and the name field; several files (or a folder) are all added at once.
    const takeFiles = (files) => (files && files.length > 1 ? bulkImport(files) : handleFile(files && files[0]));
    $('addFile').addEventListener('change', (e) => takeFiles(e.target.files));
    const drop = $('drop');
    drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('over'));
    drop.addEventListener('drop', (e) => {
      e.preventDefault();
      drop.classList.remove('over');
      takeFiles(e.dataTransfer.files);
    });
    // Folder picking needs webkitdirectory; where it is missing the row hides and several files can be chosen instead.
    if (!('webkitdirectory' in document.createElement('input'))) $('folderRow').hidden = true;
    $('addFolderBtn').addEventListener('click', () => $('addFolder').click());
    $('addFolder').addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      bulkImport(files);
    });
    $('addSave').addEventListener('click', saveAdd);
    $('mineBackup').addEventListener('click', () => {
      const n = userSongs().length;
      if (!n) return;
      downloadText('Nota-Akisi-notalarim-' + new Date().toISOString().slice(0, 10) + '.abc', backupAbc());
      toast(n + ' nota tek dosyaya yedeklendi.');
    });
    $('mineRestore').addEventListener('click', () => $('mineRestoreFile').click());
    $('mineRestoreFile').addEventListener('change', (e) => {
      restoreFile(e.target.files[0]);
      e.target.value = '';
    });
    $('chartOnlySong').addEventListener('change', buildChart);

    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', () => {
      // Background tabs throttle timers, which would make playback stutter: pause instead.
      if (document.visibilityState === 'hidden' && player.playing) player.pause();
    });
    window.addEventListener('hashchange', () => {
      const h = parseHash();
      if (!h) return;
      if (!state.song || h.id !== state.song.id) openLinked(h); else if (h.noteNo) gotoNoteNo(h.noteNo);
    });

    narrow.addEventListener('change', () => panel.setOrientation(narrow.matches ? 'horizontal' : 'vertical'));
    new ResizeObserver(() => {
      clearTimeout(state.resizeTimer);
      state.resizeTimer = setTimeout(() => {
        const w = $('scoreScroll').clientWidth;
        if (!state.prep || Math.abs(w - state.renderedWidth) < 40) return;
        if (player.playing) { state.needsRender = true; return; }
        renderScore();
      }, 180);
    }).observe($('scoreScroll'));
  }

  /** Opens a linked song; one that the instrument in use does not have brings its own instrument along. */
  function openLinked(h) {
    if (findSong(h.id)) { openSong(h.id, { noteNo: h.noteNo }); return; }
    const home = homeOf(h.id);
    if (home) useInstrument(home, { song: h.id, noteNo: h.noteNo });
  }

  function onScoreClick(ev) {
    const tl = state.tl;
    if (!tl) return;
    let node = ev.target;
    while (node && node !== ev.currentTarget && !tl.byElement.has(node)) node = node.parentNode;
    let idx = node && node !== ev.currentTarget ? tl.byElement.get(node) : -1;
    if (idx < 0) {
      // Missed the note head: take the nearest note within a finger's width.
      let best = 30;
      for (const e of tl.events) {
        if (!e.els[0]) continue;
        const r = e.els[0].getBoundingClientRect();
        const dx = Math.max(r.left - ev.clientX, 0, ev.clientX - r.right);
        const dy = Math.max(r.top - ev.clientY, 0, ev.clientY - r.bottom);
        const d = Math.hypot(dx, dy);
        if (d < best) { best = d; idx = e.index; }
      }
    }
    if (idx >= 0) goTo(idx);
  }

  /** Moves to a tapped note; while stopped it also sounds, so tapping around works as a small keyboard. */
  function goTo(idx) {
    ensureAudio();
    const was = player.playing;
    player.seek(idx);
    if (was || state.listen) return;
    player.sound(idx);
    flow.strike(idx);
  }

  /** The flow picture is being dragged: stop the music and let the flute follow the notes silently. */
  function scrubTo(idx) {
    if (player.playing) player.pause();
    player.seek(idx);
  }

  function onKey(e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.querySelector('dialog[open]')) return;
    const t = e.target;
    const tag = t.tagName;
    const textLike = (tag === 'INPUT' && !['range', 'checkbox', 'radio', 'button'].includes(t.type)) || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable;
    if (textLike) return;
    const onRange = tag === 'INPUT' && t.type === 'range';
    switch (e.key) {
      case ' ':
        if (tag === 'BUTTON') return;
        e.preventDefault();
        togglePlay();
        break;
      case 'ArrowRight':
        if (onRange) return;
        e.preventDefault();
        stepNote(1);
        break;
      case 'ArrowLeft':
        if (onRange) return;
        e.preventDefault();
        stepNote(-1);
        break;
      case 'Home':
        e.preventDefault();
        rewind();
        break;
      case '+':
      case '=':
        setSpeedPct(settings.speed * 100 + 5);
        break;
      case '-':
        setSpeedPct(settings.speed * 100 - 5);
        break;
      case 'm':
      case 'M':
        toggleMetro();
        break;
      case 'l':
      case 'L':
        toggleLoop();
        break;
      case 'e':
      case 'E':
        nextPart();
        break;
      case 'a':
      case 'A':
        // The view on show, not the saved one: ?view=flow opens the flow without saving it.
        setView(flow.visible ? 'score' : 'flow');
        break;
      case 'n':
      case 'N':
        settings.names = !settings.names;
        $('optNames').checked = settings.names;
        saveSettings();
        rebuild();
        break;
      case '?':
        openHelp();
        break;
      case 'Escape':
        openSettings(false);
        break;
      default:
    }
  }

  function restoreControls() {
    $('optCountIn').checked = settings.countIn;
    $('optAccel').checked = settings.accel;
    $('optNames').checked = settings.names;
    $('optSparks').checked = flow.effects = settings.sparks;
    $('optAutoOct').checked = settings.autoOctave;
    $('volMelody').value = Math.round(settings.melody * 100);
    $('volMetro').value = Math.round(settings.click * 100);
    $('btnMetro').setAttribute('aria-pressed', String(settings.metronome));
    $('verOut').textContent = BF.VERSION || '';
    player.countIn = settings.countIn;
    player.setMetronome(settings.metronome);
    player.setSpeed(settings.speed);
  }

  function init() {
    applyTheme();
    const h = parseHash();
    const linked = h && BF.library.songs.find((s) => s.id === h.id);
    setInstrument(linked && linked.instrument || params.get('inst') || settings.instrument || 'alto');
    if (linked && !findSong(h.id)) setInstrument('alto');
    practice = new BF.video.Practice({
      load: videos,
      save: (list) => writeJson(VIDEOS_KEY, list),
      changed: fillSongSelect,
      audio: ensureAudio,
      keepAwake,
      opened: () => {
        if (player.playing) player.pause();
        stopListen();
      }
    });
    practice.setInstrument(inst);
    fillSongSelect();
    restoreControls();
    bind();
    setupPwa();
    openSong(h && findSong(h.id) ? h.id : ownSettings().lastSong || inst.firstSong, { noteNo: h && h.noteNo });
    applyView(params.get('view') || settings.view);
    // The first time, the app asks what it will be used with.
    if (!settings.instrument && !TEST && !params.has('inst') && !(linked && linked.instrument)) openInstruments();
  }

  init();

  BF.app = {
    player, state, settings, openSong, rebuild, renderScore, stepNote, togglePlay, rewind, setSpeedPct,
    toggleLoop, toggleMetro, nextPart, previewNote, userSongs, setUserSongs, openAdd, saveAdd, convertText, shiftTone,
    backupAbc, restoreAbc, importFiles, setView, useInstrument, openInstruments, setChoice, updateReady,
    get flow() { return flow; }, get practice() { return practice; }, get instrument() { return inst; }
  };
})();
