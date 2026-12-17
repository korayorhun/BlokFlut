/*
 * BlokFlüt — flow view: the song as one lane of note pills that travels from right to left into a playing
 * line, next to the app's wooden recorder.
 *
 * The lane answers "which note comes": one pill per note, as long as the note lasts, its name inside. The pill
 * on the line is filled with the accent colour and its name stands still just above the line for as long as
 * it sounds; the next pill is outlined. The recorder answers "what to press": it is the drawing of the score
 * view (BF.recorder) and holds the sounding note's fingering; in a rest and during the count-in it shows the
 * coming fingering faintly, and shortly before a change it rings every hole that changes (BF.recorder's
 * cues). One accent colour, no grid, no axis.
 *
 * Horizontal distance is musical time (whole notes, "W"), not seconds: slowing the song down slows the
 * movement and leaves the picture unchanged. The position comes from the audio clock (Player.heard), which
 * advances in small blocks; _advance() smooths that and glides over jumps such as a step or a pause.
 *
 * Cost: the canvas covers only the lane's band. A frame fills it, draws the pills as a few batched paths and
 * copies the names from a sprite sheet that is made once per song, size and theme. The recorder is SVG and
 * is touched only when what it shows changes. Nothing is drawn while nothing moves.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const EPS = 1e-6;
  const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const GLIDE_SEC = 0.09;
  // The onset pulse, and the shortest note (seconds at the playing speed) that gets one: in a faster run a
  // pulse would start again before the last one ended, round every note.
  const PULSE_SEC = 0.42;
  const PULSE_MIN = 0.42;
  const OK_SEC = 0.7;
  const GAP = 2;
  const MIN_PILL = 6;
  // Rings for the coming fingering, in seconds at the playing speed: from CUE_AFTER past the onset, and at
  // most CUE_LEAD before the next note, until it starts. None at all when that leaves less than CUE_SHOW (a
  // ring that short only flashes), and none before a rest, whose faint fingering already shows what comes.
  // CUE_AFTER is also the shortest time the rings stay off between two notes: at 0.1 s they blinked at every
  // note of a run of eighths (0.45 s each at 70 %); at 0.2 s such a run has none, and slower notes get theirs
  // after a clear pause.
  const CUE_AFTER = 0.2;
  const CUE_LEAD = 0.6;
  const CUE_SHOW = 0.3;
  // The upright recorder stands beside the lane only when it can be drawn at least this large; smaller, the
  // lane runs on top and the recorder lies under it, where it can be larger. Entering takes more than
  // staying, so that a window a few pixels shorter (a bookmarks bar, a zoom step) does not turn the picture.
  const SIDE_ENTER = 0.75;
  const SIDE_STAY = 0.7;
  // The lying recorder is drawn at most this large, and the lane gives up height for it below LIE_MIN, down
  // to pills of MIN_PILL_H; height left over at LIE_MAX makes the pills taller, up to TOP_PILL_H.
  const LIE_MAX = 1.3;
  const LIE_MIN = 0.55;
  const MIN_PILL_H = 36;
  const TOP_PILL_H = 120;
  // On a portrait stage (a phone held upright) the recorder stands under the lane, unless it would be drawn
  // less than this share of the size it has lying (a short phone).
  const STAND_SHARE = 0.85;
  // Transparent margin round every sprite (CSS pixels), so that antialiased edges are never cut.
  const PAD = 2;
  // The height of one line of the rings' legend (its marks, .flow-legend svg in app.css).
  const LEGEND_H = 20;
  // What strips() gives outside a loop, every frame: shared rather than made anew, as callers only read it.
  const WHOLE = Object.freeze([Object.freeze([0, -Infinity, Infinity])]);
  // A pill's part in the current frame.
  const GONE = 0;
  const EARLY = 1;
  const ACTIVE = 2;
  const NEXT = 3;
  const QUIET = 4;
  // A name's sprites: large (in the next pill), the size of every other pill, the same without its register
  // word and, smaller still, the bare name (for pills too short for the whole name), and the sounding note's,
  // above the line in the accent colour.
  const BIG = 0;
  const SMALL = 1;
  const SHORT = 2;
  const NOW = 3;
  const TINY = 4;
  // Font classes of _measure: large, small, the sounding note's, tiny.
  const K_BIG = 0;
  const K_SMALL = 1;
  const K_NOW = 2;
  const K_TINY = 3;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /** The notes to draw. A tied note is one bar: its event already carries the total length. */
  function noteBars(events) {
    const N = BF.notes;
    return events.filter((e) => e.kind === 'note').map((e) => {
      const inRange = N.inRange(e.midi);
      const reg = inRange ? N.registerLabel(e.midi) : '';
      return {
        index: e.index,
        w0: e.startW,
        w1: e.startW + e.durW,
        midi: e.midi,
        name: N.noteName(e.midi, e.letter),
        // The register word of the app's note chips: none for the low notes.
        reg: reg === 'kalın' ? '' : reg,
        out: !inRange,
        altered: N.spell(e.midi, e.letter).acc !== 0,
        fingering: N.fingering(e.midi)
      };
    });
  }

  /**
   * For each of the eight holes, the stretches [w0, w1] it stays covered (half = thumb pinched or only the
   * larger of a double hole). Notes that follow each other without a rest share one stretch when the finger
   * does not move between them. The view no longer draws hole lanes; this stays as part of BF.flow's public
   * contract (and its tests), for other views that may want them.
   */
  function fingerBars(bars) {
    const lanes = Array.from({ length: 8 }, () => []);
    for (const b of bars) {
      if (!b.fingering) continue;
      for (let h = 0; h < 8; h++) {
        const s = b.fingering[h];
        if (s === 'o') continue;
        const half = s === 'h';
        const last = lanes[h][lanes[h].length - 1];
        if (last && last.half === half && b.w0 - last.w1 < 1e-3) last.w1 = Math.max(last.w1, b.w1);
        else lanes[h].push({ w0: b.w0, w1: b.w1, half });
      }
    }
    return lanes;
  }

  /**
   * Pixels per whole note: the song's short notes get at least minPx (room for a name), within limits that
   * keep between minSec and 7 seconds of music (at full speed) ahead of the playing line. A short lane, as
   * on a phone, passes a smaller minSec so that its notes stay wide enough to read.
   */
  function scaleFor(bars, aheadPx, msPerWhole, minPx, minSec) {
    const perSec = 1000 / msPerWhole;
    const lengths = bars.map((b) => b.w1 - b.w0).filter((d) => d > EPS).sort((a, b) => a - b);
    const short = lengths.length ? lengths[Math.floor(lengths.length * 0.15)] : 0.25;
    return clamp((minPx || 44) / short, aheadPx / (7 * perSec), aheadPx / ((minSec || 2.5) * perSec));
  }

  /** Index of the first bar that starts at or after w; bars are sorted by start. */
  function firstFrom(bars, w) {
    let lo = 0;
    let hi = bars.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (bars[mid].w0 < w) lo = mid + 1; else hi = mid;
    }
    return lo;
  }

  /** Index of the first value at or after w in a sorted list of numbers. */
  function lowerBound(list, w) {
    let lo = 0;
    let hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid] < w) lo = mid + 1; else hi = mid;
    }
    return lo;
  }

  /**
   * The loop's [start, end] in W, asked of the player only when the loop's bars or the song change: drawing
   * needs it on every frame, and Player.loopRange makes a new array each time. Kept on `self`, which may be
   * any object with a player (the tests call strips() on a bare one).
   */
  function loopRangeOf(self) {
    const p = self.player;
    const c = self.loopCache;
    if (c && c.from === p.loop.from && c.to === p.loop.to && c.measures === p.measures) return c.range;
    self.loopCache = { from: p.loop.from, to: p.loop.to, measures: p.measures, range: p.loopRange() };
    return self.loopCache.range;
  }

  /** Adds a pill to the current path, so that many pills can share one fill. */
  function addPill(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return; }
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function pillPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    addPill(ctx, x, y, w, h, r);
  }

  class Flow {
    /**
     * hooks.onPick(index): a note was tapped. hooks.onScrub(index): the picture is being dragged and this
     * note is now nearest to the playing line.
     */
    constructor(container, player, hooks) {
      this.player = player;
      this.hooks = Object.assign({ onPick() {}, onScrub() {} }, hooks);
      this.box = container;
      // The score view's recorder, with rings for the coming fingering. It lets the pointer through, so that
      // a drag anywhere in the view moves the song.
      this.recBox = document.createElement('div');
      this.recBox.className = 'flow-rec';
      container.appendChild(this.recBox);
      this.rec = BF.recorder.create(this.recBox, { orientation: 'vertical', cues: true });
      // What the recorder shows (see _press); undefined until the first frame, so that it is set once.
      this.recShown = undefined;
      this.recGhost = false;
      this.recCue = undefined;
      this.canvas = document.createElement('canvas');
      this.canvas.setAttribute('role', 'img');
      this.canvas.setAttribute('aria-label', 'Akış: nota adları sağdan sola akar, mavi çizgiye gelince çalınır');
      container.appendChild(this.canvas);
      // Opaque: the view paints its own background, so the browser need not blend it with the page.
      this.ctx = this.canvas.getContext('2d', { alpha: false });
      // Made here once and redrawn only for a new song, size or theme: playing creates no canvas.
      this.atlas = document.createElement('canvas');
      this.fadeLeft = document.createElement('canvas');
      this.fadeRight = document.createElement('canvas');
      this.chip = this._makeChip();
      container.appendChild(this.chip);
      this.legend = this._makeLegend();
      container.appendChild(this.legend);
      this.legendShown = false;
      this.legendLooks = '';
      // The count-in number sits on the line, which in the wide layout is too close to the canvas edge for a
      // circle: an element over the view, touched only when the number changes.
      this.countEl = document.createElement('div');
      this.countEl.className = 'flow-count';
      this.countEl.hidden = true;
      this.countEl.setAttribute('aria-hidden', 'true');
      container.appendChild(this.countEl);
      this.countShown = 0;
      // The side panel, which says the note aloud to a screen reader, is hidden in this view: the note on
      // the line is said here instead, once per note.
      this.live = document.createElement('div');
      this.live.className = 'sr-only';
      this.live.setAttribute('aria-live', 'polite');
      container.appendChild(this.live);
      this.spoken = null;
      // The onset pulse. A setting of the app rather than prefers-reduced-motion: the view is motion by
      // choice, and Windows reports "reduced" in every remote desktop session.
      this.effects = true;
      this.visible = false;
      this.names = true;
      this.bars = [];
      this.labels = [];
      this.painted = null;
      this.measureStarts = new Float64Array(0);
      this.endW = 0;
      this.msPerWhole = 2000;
      this.target = 0;
      this.off = 0;
      this.loops = 0;
      this.wasPlaying = false;
      this.heard = null;
      this.heardBox = {};
      // Counting in: a start with a count-in bar, before its first note (not the short lead of every start).
      this.counting = false;
      this.drag = null;
      // 0: no frame asked for; -1: inside a frame, where a kick only asks for one more; else the request id.
      this.raf = 0;
      this.kicked = false;
      this.last = 0;
      this.width = 0;
      this.height = 0;
      this.dpr = 1;
      this.dprQuery = null;
      this.L = null;
      // The layout last chosen ('side', 'lie' or 'stand'), which the next one leans towards.
      this.mode = '';
      this.color = null;
      this.active = null;
      this.hits = [];
      this.hitPool = [];
      this.widestSmall = 0;
      this.countBeats = null;
      this.countBarW = 0;
      this.pulseIndex = -1;
      this.pulseBar = null;
      this.pulseAge = 0;
      this.okIndex = -1;
      this.okAge = 0;
      // What lies on and after the line, in the picture (F) and at the target position (G); see _find.
      this.F = { cur: null, curAt: 0, curEnd: 0, next: null, nextAt: 0, active: null, activeAt: NaN, counting: false, startW: 0 };
      this.G = Object.assign({}, this.F);
      // The pills of the current frame, kept between frames.
      this.pBar = [];
      this.pX0 = new Float64Array(64);
      this.pX1 = new Float64Array(64);
      this.pKind = new Uint8Array(64);
      this._tick = (t) => this._frame(t);
      this._onDpr = () => { this._watchDpr(); this._resize(); };
      this._bindPointer();
      this._watchDpr();
      new ResizeObserver(() => this._resize()).observe(container);
    }

    load(tl, msPerWhole, names) {
      this.bars = noteBars(tl.events);
      // Each bar points at its name's sprites by number, so drawing needs no string keys.
      const ids = new Map();
      this.labels = [];
      for (const b of this.bars) {
        const key = b.reg + ' ' + b.name + (b.out ? ' !' : '');
        let id = ids.get(key);
        if (id === undefined) {
          id = this.labels.length;
          ids.set(key, id);
          this.labels.push({ name: b.name, reg: b.reg, out: b.out, ink: [], at: [], nameInk: [], nameAt: [], spr: [] });
        }
        b.lid = id;
      }
      this.measureStarts = Float64Array.from((tl.measures || []).map((m) => m.startW).filter((w) => w > EPS));
      this.endW = tl.endW;
      this.msPerWhole = msPerWhole;
      this.names = names;
      // The count-in bar as the player clicks it (see Player.play), to number it on the line.
      this.countBarW = tl.uneven ? tl.uneven.barW : Math.max(1, tl.beatsPerMeasure || 4) * tl.beatW;
      this.countBeats = BF.player.beatsOf({ startW: 0, endW: this.countBarW }, tl.beatW, tl.uneven).map((b) => b.w);
      this.pulseIndex = -1;
      this.pulseBar = null;
      this.okIndex = -1;
      this.spoken = null;
      this.target = this.player.pos;
      this.off = 0;
      this._layout();
      // A laid-out canvas is blank until painted: paint it before the browser shows it.
      if (this.visible) this.draw();
      this.kick();
    }

    show(on) {
      this.visible = on;
      if (!on) {
        if (this.raf > 0) { cancelAnimationFrame(this.raf); this.raf = 0; }
        return;
      }
      this.target = this.player.heard().w;
      this.off = 0;
      this._readColors();
      // The box was hidden: lay it out again even when its size looks the same.
      this._resize(true);
    }

    refreshTheme() {
      this._readColors();
      this._restyle();
      this.kick();
    }

    /** Shows or hides what the microphone hears: the side panel's "Duyulan", which this view hides. */
    listen(on) {
      this.chip.hidden = !on;
      if (on) this.hear('—', false, 50);
      this._showLegend();
    }

    /** What the microphone hears: the side panel's text, whether it is the note to play, the needle (0–100). */
    hear(text, ok, left) {
      if (text !== this.chipText) { this.chipText = text; this.chipNote.textContent = text; }
      if (ok !== this.chipOk) { this.chipOk = ok; this.chipNote.classList.toggle('ok', ok); }
      const x = Math.round(left);
      if (x !== this.chipLeft) { this.chipLeft = x; this.chipNeedle.style.left = x + '%'; }
    }

    _makeChip() {
      const chip = document.createElement('div');
      chip.className = 'flow-heard';
      chip.hidden = true;
      chip.innerHTML = '<span class="flow-heard-label">Duyulan</span><b class="flow-heard-note">—</b>' +
        '<span class="flow-tuner" aria-hidden="true"><span class="flow-tuner-mid"></span><i></i></span>';
      this.chipNote = chip.querySelector('b');
      this.chipNeedle = chip.querySelector('i');
      this.chipText = '—';
      this.chipOk = false;
      this.chipLeft = 50;
      return chip;
    }

    /**
     * What the rings mean, shown under the recorder while the music stands and rings are on show: only the
     * kinds on show, so that it says no more than the picture does.
     */
    _makeLegend() {
      const box = document.createElement('div');
      box.className = 'flow-legend';
      box.hidden = true;
      box.setAttribute('aria-hidden', 'true');
      const item = (look, text) => '<span data-look="' + look + '"><svg viewBox="0 0 20 20"><circle class="lg-wood" cx="10" cy="10" r="9.8"/>' +
        '<circle class="lg-pit" cx="10" cy="10" r="3.4"/><circle class="rec-cue show cue-' + look + '" cx="10" cy="10" r="6.6"/></svg>' + text + '</span>';
      box.innerHTML = item('down', 'kapat') + item('up', 'kaldır') + item('half', 'yarım kapat');
      this.legendItems = {};
      for (const s of box.children) this.legendItems[s.dataset.look] = s;
      return box;
    }

    _readColors() {
      const css = getComputedStyle(this.box);
      const v = (name) => css.getPropertyValue(name).trim();
      this.color = {
        bg: v('--flow-bg'), rail: v('--flow-rail'), sep: v('--flow-sep'), pill: v('--flow-pill'), pillInk: v('--flow-pill-ink'),
        accent: v('--accent'), accentInk: v('--accent-ink'), ok: v('--ok'), warn: v('--warn')
      };
    }

    /** Follows the screen's pixel density, which changes when the window moves to another screen. */
    _watchDpr() {
      if (this.dprQuery) this.dprQuery.removeEventListener('change', this._onDpr);
      this.dprQuery = window.matchMedia ? window.matchMedia('(resolution: ' + (window.devicePixelRatio || 1) + 'dppx)') : null;
      if (this.dprQuery) this.dprQuery.addEventListener('change', this._onDpr);
    }

    _resize(force) {
      const w = this.box.clientWidth;
      const h = this.box.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!force && w === this.width && h === this.height && dpr === this.dpr && this.L) return;
      this.width = w;
      this.height = h;
      this.dpr = dpr;
      this._layout();
      if (this.visible) this.draw();
      this.kick();
    }

    /**
     * Places the lane and the recorder. Wide and tall enough, the recorder stands at the left as tall as the
     * stage and the lane meets it at its finger holes. Otherwise the lane runs on top with the recorder under
     * it: standing on a portrait stage, lying on a landscape one (and on a portrait one too short for it to
     * stand at a readable size).
     */
    _layout() {
      const W = this.width;
      const H = this.height;
      if (!W || !H) return;
      const R = BF.recorder;
      const V = R.EXTENT.vertical;
      const Z = R.EXTENT.horizontal;
      const vb = R.BOX.vertical;
      const hb = R.BOX.horizontal;
      // Between holes 3 and 4, where the two hands part, and the thumb hole, where the fingering begins.
      const laneU = (R.HOLES[3].u + R.HOLES[4].u) / 2;
      const thumbU = R.HOLES[0].u;
      const vH = V.bottom - V.top;
      const vW = V.right - V.left;
      const zH = Z.bottom - Z.top;
      const zW = Z.right - Z.left;
      const L = this.L = {};
      const m = clamp(Math.round(Math.min(W, H) * 0.025), 8, 18);
      const gap = clamp(Math.round(W * 0.008), 8, 14);
      const sSide = (H - 2 * m) / vH;
      const sideAhead = W - (m + vW * sSide + gap);
      let mode = sSide >= (this.mode === 'side' ? SIDE_STAY : SIDE_ENTER) && sideAhead >= Math.max(300, W * 0.5) ? 'side' : 'lie';
      let s;
      let recLeft;
      let recTop;
      if (mode === 'side') {
        this._band(clamp(Math.round(H * 0.14), 52, 130));
        s = sSide;
        recLeft = m - (V.left - vb[0]) * s;
        recTop = m - (V.top - vb[1]) * s;
        // The line right at the drawing's edge: what the lane brings is what the recorder shows.
        const edge = Math.round(m + vW * s);
        L.cx = edge + 2;
        L.lineX = edge + gap - L.cx;
        L.cy = Math.round(clamp(m + (laneU - V.top) * s - L.laneY, 0, H - L.bandH));
        L.fadeL = 0;
      } else {
        // The lane on top. The pills take a share of the height, less on a narrow stage (their names have to
        // fit their length), and give some back while the lying recorder would be too small to read.
        let ph = clamp(Math.round(Math.min(H * 0.18, W * 0.16)), MIN_PILL_H, 110);
        let room;
        for (;;) {
          this._band(ph);
          room = H - L.bandH - 2.5 * m;
          const sLie = Math.min(LIE_MAX, (W - 2 * m) / zW, room / zH);
          const sStand = Math.min(room / vH, (W - 2 * m) / vW);
          mode = H >= W && sStand >= sLie * STAND_SHARE ? 'stand' : 'lie';
          s = mode === 'stand' ? sStand : sLie;
          if (mode === 'stand' || s >= LIE_MIN || ph <= MIN_PILL_H) break;
          ph = Math.max(MIN_PILL_H, ph - 4);
        }
        // Never below the stage: on a very short one the recorder is drawn smaller rather than cut off.
        s = Math.max(0, s);
        const recH = (mode === 'stand' ? vH : zH) * s;
        if (mode === 'lie' && s >= LIE_MAX) {
          // The recorder at its largest leaves height over: the pills take it, up to a margin.
          const most = Math.min(TOP_PILL_H, Math.round(W * 0.16));
          while (ph + 2 <= most) {
            this._band(ph + 2);
            if (H - L.bandH - 2.5 * m - recH < 2 * m) { this._band(ph); break; }
            ph += 2;
          }
          room = H - L.bandH - 2.5 * m;
        }
        // Height still to spare: the lane and the recorder sit a little above the middle.
        const spare = Math.max(0, room - recH);
        L.cx = 0;
        L.cy = Math.round(m / 2 + spare * 0.4);
        const below = L.cy + L.bandH + m;
        if (mode === 'stand') {
          // The body under the line, so that a note falls from the line into the recorder; the line near the
          // left, so that most of the lane lies ahead.
          const want = Math.round(clamp(W * 0.16, 56, 150));
          const left = clamp(want - (V.mid - V.left) * s, m, W - m - vW * s);
          recLeft = left - (V.left - vb[0]) * s;
          recTop = below - (V.top - vb[1]) * s;
          L.lineX = Math.round(left + (V.mid - V.left) * s);
        } else {
          recLeft = m - (Z.left - hb[0]) * s;
          recTop = below - (Z.top - hb[1]) * s;
          // The line over the thumb hole, where the fingering begins.
          L.lineX = Math.round(recLeft + (thumbU - hb[0]) * s);
        }
        L.fadeL = Math.max(16, Math.round(L.lineX * 0.75));
      }
      this.mode = L.mode = mode;
      L.m = m;
      L.cw = W - L.cx;
      L.fadeR = Math.round(clamp(W * 0.06, 24, 72));
      L.scale = s;

      const c = this.canvas;
      c.style.left = L.cx + 'px';
      c.style.top = L.cy + 'px';
      c.style.width = L.cw + 'px';
      c.style.height = L.bandH + 'px';
      c.width = Math.max(1, Math.round(L.cw * this.dpr));
      c.height = Math.max(1, Math.round(L.bandH * this.dpr));
      const orientation = mode === 'lie' ? 'horizontal' : 'vertical';
      this.rec.setOrientation(orientation);
      const box = R.BOX[orientation];
      const r = this.recBox.style;
      r.left = recLeft.toFixed(2) + 'px';
      r.top = recTop.toFixed(2) + 'px';
      r.width = (box[2] * s).toFixed(2) + 'px';
      r.height = (box[3] * s).toFixed(2) + 'px';
      // Rings at least 2 px wide on screen; upright, the drawing is often smaller than in the side panel, so
      // its numbers and hand labels grow back towards a readable size (there is room for that across it).
      const k = Math.max(s, 0.2);
      r.setProperty('--cue-w', Math.max(3.5, 2.2 / k).toFixed(2) + 'px');
      r.setProperty('--rec-num', (orientation === 'vertical' ? clamp(12 / k, 13, 17) : 13).toFixed(1) + 'px');
      r.setProperty('--rec-hand', (orientation === 'vertical' ? clamp(11 / k, 10.5, 14) : 10.5).toFixed(1) + 'px');
      L.rec = {
        left: recLeft + ((orientation === 'vertical' ? V.left : Z.left) - box[0]) * s,
        top: recTop + ((orientation === 'vertical' ? V.top : Z.top) - box[1]) * s,
        right: recLeft + ((orientation === 'vertical' ? V.right : Z.right) - box[0]) * s,
        bottom: recTop + ((orientation === 'vertical' ? V.bottom : Z.bottom) - box[1]) * s
      };

      const ce = this.countEl.style;
      ce.left = L.cx + L.lineX - 1 + 'px';
      ce.top = L.cy + Math.round((L.pillTop - L.countD) / 2) + 'px';
      ce.width = ce.height = L.countD + 'px';
      ce.fontSize = Math.round(L.countD * 0.58) + 'px';
      this._placeCorner();

      const ahead = L.cw - L.lineX;
      const minPx = this.names && this.labels.length ? this.widestSmall + 2 * L.padSmall + 2 * GAP : 44;
      L.px = scaleFor(this.bars, ahead, this.msPerWhole, minPx, clamp(ahead / 480, 0.9, 2.5));
      this._restyle();
    }

    /**
     * The lane's band for a pill height: the name sizes, every name's width, and from top to bottom the row
     * for names above the lane, the rail with its pills, and room below for the onset pulse.
     */
    _band(ph) {
      const L = this.L;
      L.pillH = ph;
      L.inset = Math.round(ph * 0.12);
      L.radius = Math.round(ph * 0.28);
      L.fontBig = Math.round(ph * 0.42);
      L.fontSmall = clamp(Math.round(ph * 0.27), 14, 22);
      L.fontNow = clamp(Math.round(ph * 0.32), 15, 34);
      L.fontTiny = Math.max(12, Math.round(L.fontSmall * 0.64));
      L.padBig = Math.round(L.fontBig * 0.3);
      L.padSmall = Math.max(4, Math.round(L.fontSmall * 0.3));
      L.padTiny = 3;
      this._measure();
      const small = L.cls[K_SMALL];
      const now = L.cls[K_NOW];
      // One baseline for every name above the lane.
      L.baseAbove = 4 + Math.max(now.asc, small.asc);
      L.railTop = L.baseAbove + Math.max(now.desc, small.desc) + 4;
      L.pillTop = L.railTop + L.inset;
      L.railH = ph + 2 * L.inset;
      L.laneY = L.pillTop + ph / 2;
      L.bandH = L.railTop + L.railH + Math.max(6, Math.round(ph * 0.24) + 2 - L.inset);
      // The count-in circle fills the row above the lane, down to the pill's top edge.
      L.countD = Math.max(18, L.pillTop - 4);
    }

    /**
     * The name sizes (a register word in a smaller, lighter type before the note name, on one baseline) and
     * every name's ink width in each, with and without its register word. Heights are shared within a size,
     * so that names line up.
     */
    _measure() {
      const L = this.L;
      const g = this.ctx;
      const size = [L.fontBig, L.fontSmall, L.fontNow, L.fontTiny];
      const regShare = [0.5, 0.78, 0.62, 1];
      L.cls = size.map((sz, k) => ({ size: sz, reg: Math.max(12, Math.round(sz * regShare[k])), weight: k === K_SMALL || k === K_TINY ? 750 : 800 }));
      for (let k = 0; k < size.length; k++) {
        const c = L.cls[k];
        c.font = c.weight + ' ' + c.size + 'px ' + FONT;
        c.regFont = '600 ' + c.reg + 'px ' + FONT;
        c.gap = Math.round(c.size * 0.22);
        g.font = c.font;
        const cap = g.measureText('H');
        c.cap = cap.actualBoundingBoxAscent || c.size * 0.7;
        let asc = c.cap;
        let desc = 0;
        for (const lab of this.labels) {
          let x = 0;
          let regX = 0;
          if (lab.reg) {
            g.font = c.regFont;
            const mr = g.measureText(lab.reg);
            asc = Math.max(asc, mr.actualBoundingBoxAscent);
            desc = Math.max(desc, mr.actualBoundingBoxDescent);
            regX = mr.actualBoundingBoxLeft;
            x = mr.actualBoundingBoxLeft + mr.actualBoundingBoxRight + c.gap;
          }
          g.font = c.font;
          const mn = g.measureText(lab.name);
          asc = Math.max(asc, mn.actualBoundingBoxAscent);
          desc = Math.max(desc, mn.actualBoundingBoxDescent);
          // Where fillText starts the register word and the name, so that the ink begins at 0.
          lab.at[k] = [regX, x + mn.actualBoundingBoxLeft];
          lab.ink[k] = x + mn.actualBoundingBoxLeft + mn.actualBoundingBoxRight;
          lab.nameAt[k] = mn.actualBoundingBoxLeft;
          lab.nameInk[k] = mn.actualBoundingBoxLeft + mn.actualBoundingBoxRight;
        }
        c.asc = Math.ceil(asc);
        c.desc = Math.ceil(desc);
        c.h = c.asc + c.desc + 2 * PAD;
      }
      this.widestSmall = 0;
      for (const lab of this.labels) this.widestSmall = Math.max(this.widestSmall, lab.ink[K_SMALL]);
    }

    /**
     * The corners for what the music does not move: the listening chip and the rings' legend (never both at
     * once, see _showLegend). Upright beside the lane, the chip goes top right and the legend under the lane at
     * the line. With the lane on top, each goes beside the recorder if it has room there, else under it. Failing
     * both (a phone on its side, where the recorder takes the width), the chip goes into the band's far end,
     * over the lane, and the legend into the row above the lane, on one line at its right end: the names there
     * stand at its left end, by the line.
     */
    _placeCorner() {
      const L = this.L;
      const m = L.m;
      const chip = this.chip.style;
      const lg = this.legend.style;
      chip.right = m + 'px';
      chip.top = '';
      lg.left = lg.top = lg.right = lg.bottom = '';
      this.legend.classList.remove('on-lane');
      L.legend = true;
      const bandBottom = L.cy + L.bandH;
      if (L.mode === 'side') {
        chip.top = m + 'px';
        lg.left = L.cx + L.lineX + 4 + 'px';
        lg.top = bandBottom + 6 + 'px';
        L.legend = this.height - bandBottom > 40;
        return;
      }
      const rec = L.rec;
      const beside = this.width - m - rec.right - 18;
      const under = this.height - rec.bottom - m;
      if (beside >= 200) chip.top = bandBottom + m + 'px';
      else if (under >= 48) chip.top = Math.round(rec.bottom + m) + 'px';
      else chip.top = L.cy + 3 + 'px';
      if (beside >= 120) {
        // Wraps within the room beside the recorder, its last line level with the recorder's bottom.
        lg.left = Math.round(rec.right + 18) + 'px';
        lg.right = m + 'px';
        lg.bottom = Math.max(m, Math.round(this.height - rec.bottom)) + 'px';
      } else if (under >= 24) {
        lg.left = m + 'px';
        lg.right = m + 'px';
        lg.top = Math.round(rec.bottom + m) + 'px';
      } else {
        this.legend.classList.add('on-lane');
        lg.right = m + 'px';
        lg.top = L.cy + Math.max(0, Math.round((L.railTop - LEGEND_H) / 2)) + 'px';
      }
    }

    /** Throws away everything drawn with the old colours or sizes. */
    _restyle() {
      if (!this.L || !this.color || !this.width) return;
      this._paintSprites();
      this._fade(this.fadeRight, this.L.fadeR, false);
      if (this.L.fadeL) this._fade(this.fadeLeft, this.L.fadeL, true);
    }

    /**
     * Draws every name of the song in each of its looks onto one sprite sheet at the screen's pixel density,
     * so that a frame only copies pixels and every glyph stays whole.
     */
    _paintSprites() {
      const { L, color: C, dpr } = this;
      const jobs = [];
      if (this.names) {
        for (const lab of this.labels) {
          lab.spr = [];
          jobs.push({ lab, v: BIG, k: K_BIG, w: lab.ink[K_BIG] });
          jobs.push({ lab, v: SMALL, k: K_SMALL, w: lab.ink[K_SMALL] });
          if (lab.reg) jobs.push({ lab, v: SHORT, k: K_SMALL, w: lab.nameInk[K_SMALL] });
          jobs.push({ lab, v: NOW, k: K_NOW, w: lab.ink[K_NOW] });
          jobs.push({ lab, v: TINY, k: K_TINY, w: lab.nameInk[K_TINY] });
        }
      }
      // Shelf packing in device pixels.
      const maxW = 2048;
      let x = 0;
      let y = 0;
      let row = 0;
      let width = 1;
      for (const j of jobs) {
        j.sw = Math.ceil((Math.ceil(j.w) + 2 * PAD) * dpr);
        j.sh = Math.ceil(L.cls[j.k].h * dpr);
        if (x && x + j.sw > maxW) { x = 0; y += row + 2; row = 0; }
        j.sx = x;
        j.sy = y;
        x += j.sw + 2;
        row = Math.max(row, j.sh);
        width = Math.max(width, x);
      }
      const a = this.atlas;
      a.width = width;
      a.height = Math.max(1, y + row);
      const g = a.getContext('2d');
      g.textBaseline = 'alphabetic';
      for (const j of jobs) {
        const sprite = { sx: j.sx, sy: j.sy, sw: j.sw, sh: j.sh, w: j.sw / dpr, h: j.sh / dpr };
        g.setTransform(dpr, 0, 0, dpr, j.sx, j.sy);
        const lab = j.lab;
        const c = L.cls[j.k];
        g.fillStyle = lab.out ? C.warn : j.v === NOW ? C.accent : C.pillInk;
        if (j.v === SHORT || j.v === TINY) {
          g.font = c.font;
          g.fillText(lab.name, PAD + lab.nameAt[j.k], PAD + c.asc);
        } else {
          if (lab.reg) {
            g.font = c.regFont;
            g.globalAlpha = 0.72;
            g.fillText(lab.reg, PAD + lab.at[j.k][0], PAD + c.asc);
            g.globalAlpha = 1;
          }
          g.font = c.font;
          g.fillText(lab.name, PAD + lab.at[j.k][1], PAD + c.asc);
        }
        lab.spr[j.v] = sprite;
      }
      for (const lab of this.labels) if (!lab.reg) lab.spr[SHORT] = lab.spr[SMALL];
      this.painted = this.names ? this.labels : null;
    }

    /** A strip that fades the lane into the background; made per layout and theme, drawn each frame. */
    _fade(c, w, solidLeft) {
      c.width = Math.max(1, Math.ceil(w * this.dpr));
      c.height = Math.max(1, Math.ceil(this.L.bandH * this.dpr));
      const g = c.getContext('2d');
      g.fillStyle = this.color.bg;
      g.fillRect(0, 0, c.width, c.height);
      // Keep the colour and ramp its opacity, so that no colour notation needs taking apart.
      g.globalCompositeOperation = 'destination-in';
      const grad = g.createLinearGradient(0, 0, c.width, 0);
      grad.addColorStop(0, solidLeft ? '#000' : 'rgba(0,0,0,0)');
      grad.addColorStop(1, solidLeft ? 'rgba(0,0,0,0)' : '#000');
      g.fillStyle = grad;
      g.fillRect(0, 0, c.width, c.height);
      g.globalCompositeOperation = 'source-over';
    }

    /** Starts drawing; the loop stops by itself once nothing moves. */
    kick() {
      if (!this.visible) return;
      if (this.raf) {
        // Inside a frame (a note shown by player.frame, say): that frame asks for the next one.
        if (this.raf === -1) this.kicked = true;
        return;
      }
      this.last = 0;
      this.raf = requestAnimationFrame(this._tick);
    }

    _frame(now) {
      this.raf = -1;
      this.kicked = false;
      let again = false;
      try {
        // Not laid out yet (a box of no size): the resize observer starts drawing once there is room.
        if (!this.visible || !this.L) return;
        if (Math.min(window.devicePixelRatio || 1, 2) !== this.dpr) this._resize();
        const dt = this.last ? clamp((now - this.last) / 1000, 0, 1) : 0;
        this.last = now;
        // Let the player report what became audible first, so a loop wrap is known before the position is read.
        if (this.player.playing) this.player.frame();
        this._advance(dt);
        if (this.pulseIndex >= 0 && (this.pulseAge += dt) >= PULSE_SEC) this.pulseIndex = -1;
        if (this.okIndex >= 0 && (this.okAge += dt) >= OK_SEC) this.okIndex = -1;
        this.draw();
        again = this.player.playing || !!this.drag || this.pulseIndex >= 0 || this.okIndex >= 0 || this.off !== 0;
      } finally {
        // Exactly one loop: whatever happened in this frame, at most one next frame is asked for, here.
        this.raf = this.visible && (again || this.kicked) ? requestAnimationFrame(this._tick) : 0;
      }
    }

    _advance(dt) {
      const p = this.player;
      const heard = this.heard = p.heard(this.heardBox);
      // Every start has a short lead before its first note is heard, which the player reports as counting.
      // Without a count-in bar that is no count: the picture holds at the start, so the note on the line
      // stays the one shown (and its fingering solid) instead of stepping back for a moment.
      const lead = heard.counting && !p.withCountIn;
      this.counting = heard.counting && !lead;
      const w = lead ? Math.max(heard.w, heard.startW) : heard.w;
      const before = this.target + this.off;
      const wrapped = p.loopCount !== this.loops;
      this.loops = p.loopCount;
      const steady = p.playing && this.wasPlaying && !lead;
      this.wasPlaying = p.playing;
      if (this.drag && this.drag.moved) {
        this.target = this.drag.w;
        this.off = 0;
        return;
      }
      this.off *= Math.exp(-dt / GLIDE_SEC);
      // The glide ends exactly, so that the loop can stop.
      if (Math.abs(this.off) * this.L.px < 0.3) this.off = 0;
      if (steady) {
        const guess = this.target + dt * heard.rate;
        const late = w - guess;
        if (Math.abs(late) < heard.rate * 0.08) { this.target = guess + late * 0.15; return; }
        // The loop is drawn as an endless strip, so jumping back by its length shows the same picture.
        if (wrapped) { this.target = w; return; }
      }
      if (Math.abs(w - this.target) < EPS) return;
      this.target = w;
      const most = this.width * 0.4 / this.L.px;
      this.off = clamp(before - w, -most, most);
    }

    /**
     * A note starts: with effects on, a short pulse around its pill, for notes long enough to see it end.
     * `kind` 'ok' (the microphone heard the note) is feedback rather than decoration, so it shows even with
     * effects off.
     */
    strike(index, kind) {
      if (!this.visible || !this.L) return;
      if (kind === 'ok') { this.okIndex = index; this.okAge = 0; this.kick(); return; }
      if (!this.effects) return;
      const b = this.bars.find((x) => x.index === index);
      if (!b || (b.w1 - b.w0) * this.msPerWhole / 1000 / (this.player.speed || 1) < PULSE_MIN) return;
      this.pulseBar = b;
      this.pulseIndex = index;
      this.pulseAge = 0;
      this.kick();
    }

    /**
     * The copies of the song to draw as [offset, from, to]: the song once, or the looped bars side by side
     * as often as they fit. Earlier rounds appear only once they have been played. The list is kept and only
     * made anew when the copies in view change.
     */
    strips(left, right) {
      const p = this.player;
      if (!p.loop.on || this.drag) return WHOLE;
      const range = loopRangeOf(this);
      const a = range[0];
      const b = range[1];
      const len = b - a;
      const inside = p.playing || (p.pos >= a - EPS && p.pos < b - EPS);
      if (!inside || len < EPS) return WHOLE;
      const first = p.playing && p.loopCount > 0 ? Math.max(-8, Math.floor((left - a) / len)) : 0;
      const last = Math.min(40, Math.floor((right - a) / len));
      const k0 = Math.min(0, first);
      const k1 = Math.max(0, last);
      const kept = this.stripList;
      if (kept && kept.k0 === k0 && kept.k1 === k1 && kept.range === range) return kept;
      const out = [];
      for (let k = k0; k <= k1; k++) out.push([k * len, a, b]);
      out.k0 = k0;
      out.k1 = k1;
      out.range = range;
      this.stripList = out;
      return out;
    }

    draw() {
      const { ctx, L, color: C } = this;
      if (!L || !C || !this.width) return;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      const pos = this.target + this.off;
      const left = pos - L.lineX / L.px;
      const right = pos + (L.cw - L.lineX) / L.px;
      const strips = this.strips(left, right);
      const F = this._find(pos, strips, this.F);
      this.active = F.active;
      this._drawCount();
      this._drawLane(pos, strips, left, right, F);
      this._press(strips, F);
      this._showLegend();
      if (F.active !== this.spoken) {
        this.spoken = F.active;
        if (F.active) this.live.textContent = (F.active.reg ? F.active.reg + ' ' : '') + F.active.name;
      }
    }

    /**
     * Finds the note on the line (active), the last one that started (cur) and the next one to start,
     * across the loop copies. While counting in, or stopped before the song, nothing is on the line and the
     * first note to play comes next.
     */
    _find(pos, strips, out) {
      const bars = this.bars;
      const p = this.player;
      const counting = this.counting && p.playing;
      const tol = EPS * 10 + 0.5 / this.L.px;
      out.counting = counting;
      out.startW = counting ? this.heard.startW : -Infinity;
      out.cur = null;
      out.next = null;
      out.active = null;
      let curAt = -Infinity;
      let curEnd = -Infinity;
      let nextAt = Infinity;
      if (counting || (!p.playing && p.cursor < 0 && !this.drag)) {
        // Stopped, the next note is looked up where the picture comes to rest, so that the outline does not
        // wander over the pills while the picture glides back to the start.
        const j = firstFrom(bars, counting ? out.startW - EPS : this.target - tol);
        if (j < bars.length) { out.next = bars[j]; nextAt = bars[j].w0; }
      } else {
        for (let s = 0; s < strips.length; s++) {
          const shift = strips[s][0];
          const from = strips[s][1];
          const to = strips[s][2];
          let j = firstFrom(bars, pos - shift + tol);
          const i = j - 1;
          if (i >= 0 && bars[i].w0 >= from - EPS && bars[i].w0 < to - EPS && bars[i].w0 + shift > curAt) {
            out.cur = bars[i];
            curAt = bars[i].w0 + shift;
            curEnd = Math.min(bars[i].w1, to) + shift;
          }
          if (j < bars.length && bars[j].w0 < from - EPS) j = firstFrom(bars, from - EPS);
          if (j < bars.length && bars[j].w0 < to - EPS && bars[j].w0 + shift < nextAt) {
            out.next = bars[j];
            nextAt = bars[j].w0 + shift;
          }
        }
        if (out.cur && curEnd > pos + EPS) out.active = out.cur;
      }
      out.curAt = curAt;
      out.curEnd = curEnd;
      out.nextAt = nextAt;
      out.activeAt = out.active ? curAt : NaN;
      return out;
    }

    /**
     * The recorder: the sounding note's fingering, with rings for the next one shortly before it is due (or
     * all the time while stopped); in a rest, the count-in or before the song, the coming fingering, faint.
     * It follows the target rather than the gliding picture, so that a step shows at once. The SVG is
     * touched only when this changes.
     */
    _press(strips, F) {
      const p = this.player;
      const T = Math.abs(this.off) * this.L.px > 0.5 ? this._find(this.target, strips, this.G) : F;
      let shown = null;
      let ghost = false;
      let cue = null;
      if (T.active) {
        // Out of the recorder's range: no fingering at all rather than one that looks real.
        shown = T.active.fingering;
        const next = T.next;
        if (shown && next && next.fingering) {
          if (!p.playing) cue = next.fingering;
          else if (T.nextAt - T.curEnd < EPS) {
            // Played on, the rings come only where the next note follows at once (see CUE_AFTER).
            const wps = (p.speed || 1) * 1000 / this.msPerWhole;
            const from = Math.max(T.curAt + CUE_AFTER * wps, T.nextAt - CUE_LEAD * wps);
            if (T.nextAt - from >= CUE_SHOW * wps && this.target >= from && this.target < T.nextAt) cue = next.fingering;
          }
        }
      } else {
        shown = T.next ? T.next.fingering : null;
        ghost = true;
      }
      if (shown === this.recShown && ghost === this.recGhost && cue === this.recCue) return;
      this.recShown = shown;
      this.recGhost = ghost;
      this.recCue = cue;
      this.rec.setFingering(shown, { ghost, cue });
      // The kinds of ring on show, for the legend.
      let looks = '';
      if (cue && shown && !ghost) {
        const R = BF.recorder;
        for (let i = 0; i < 8; i++) {
          const parts = R.HOLES[i].double ? ['big', 'small'] : ['single'];
          for (const kind of parts) {
            const d = R.cueOf(kind, shown[i], cue[i]);
            if (d && looks.indexOf(d) < 0) looks += d + ' ';
          }
        }
      }
      if (looks !== this.legendLooks) {
        this.legendLooks = looks;
        for (const look in this.legendItems) this.legendItems[look].hidden = looks.indexOf(look) < 0;
      }
    }

    /** The legend shows while the music stands with rings on show, unless the chip has its corner. */
    _showLegend() {
      const want = !!(this.L && this.L.legend && this.legendLooks && !this.player.playing && !this.drag && this.chip.hidden);
      if (want === this.legendShown) return;
      this.legendShown = want;
      this.legend.hidden = !want;
    }

    _drawLane(pos, strips, left, right, F) {
      const { ctx, L, color: C, bars, dpr } = this;
      const cw = L.cw;
      const lx = L.lineX;
      const px = L.px;
      const ph = L.pillH;
      const top = L.pillTop;
      const R = L.radius;
      const ok = this.okIndex >= 0 ? 1 - this.okAge / OK_SEC : 0;
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, cw, L.bandH);
      ctx.fillStyle = C.rail;
      ctx.fillRect(0, L.railTop, cw, L.railH);
      this._drawMarks(pos, strips, left, right);
      // The playing line, behind the pills: the sounding one covers it and keeps its colour clean.
      const lineX = Math.round(lx * dpr) / dpr - 1.5;
      ctx.fillStyle = C.accent;
      ctx.fillRect(lineX, L.railTop - 6, 3, L.railH + 12);
      if (ok > 0) {
        ctx.globalAlpha = ok;
        ctx.fillStyle = C.ok;
        ctx.fillRect(lineX, L.railTop - 6, 3, L.railH + 12);
        ctx.globalAlpha = 1;
      }

      // The pills in view, once, for the passes below.
      let n = 0;
      let iActive = -1;
      let iNext = -1;
      const hits = this.hits;
      const pool = this.hitPool;
      for (let s = 0; s < strips.length; s++) {
        const shift = strips[s][0];
        const from = strips[s][1];
        const to = strips[s][2];
        let i = Math.max(0, firstFrom(bars, Math.max(from, left - shift)) - 1);
        for (; i < bars.length; i++) {
          const b = bars[i];
          if (b.w0 < from - EPS) continue;
          const w0 = b.w0 + shift;
          if (b.w0 >= to - EPS || w0 > right) break;
          const w1 = Math.min(b.w1, to) + shift;
          if (w1 < left) continue;
          const x0 = lx + (w0 - pos) * px + GAP;
          const x1 = Math.max(x0 + MIN_PILL, lx + (w1 - pos) * px - GAP);
          let kind = QUIET;
          if (b === F.active && Math.abs(w0 - F.activeAt) < EPS) { kind = ACTIVE; iActive = n; }
          else if (x1 <= lx + 0.5) kind = GONE;
          else if (F.counting && w0 < F.startW - EPS) kind = EARLY;
          else if (b === F.next && Math.abs(w0 - F.nextAt) < EPS) { kind = NEXT; iNext = n; }
          if (n === this.pKind.length) this._grow();
          this.pBar[n] = b;
          this.pX0[n] = x0;
          this.pX1[n] = x1;
          this.pKind[n] = kind;
          const hit = pool[n] || (pool[n] = { index: 0, x0: 0, x1: 0, y: 0 });
          hit.index = b.index;
          hit.x0 = x0;
          hit.x1 = x1;
          hit.y = L.laneY;
          hits[n] = hit;
          n++;
        }
      }
      hits.length = n;

      // Played notes, and those before the start of a count-in: one faint shape each, in one fill.
      let any = false;
      ctx.beginPath();
      for (let k = 0; k < n; k++) {
        if (this.pKind[k] > EARLY) continue;
        addPill(ctx, this.pX0[k], top, this.pX1[k] - this.pX0[k], ph, R);
        any = true;
      }
      if (any) {
        ctx.globalAlpha = 0.38;
        ctx.fillStyle = C.pill;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      any = false;
      ctx.beginPath();
      for (let k = 0; k < n; k++) {
        if (this.pKind[k] < NEXT) continue;
        addPill(ctx, this.pX0[k], top, this.pX1[k] - this.pX0[k], ph, R);
        any = true;
      }
      if (any) {
        ctx.fillStyle = C.pill;
        ctx.fill();
      }
      if (iActive >= 0) {
        const x0 = this.pX0[iActive];
        const x1 = this.pX1[iActive];
        pillPath(ctx, x0, top, x1 - x0, ph, R);
        ctx.fillStyle = this.pBar[iActive].out ? C.warn : C.accent;
        ctx.fill();
        // The part already played is dimmed: what is left right of the line is how long to hold.
        if (x0 < lx) {
          ctx.save();
          ctx.clip();
          ctx.globalAlpha = 0.55;
          ctx.fillStyle = C.bg;
          ctx.fillRect(x0, top, Math.min(lx, x1) - x0, ph);
          ctx.restore();
        }
      }
      if (iNext >= 0) {
        const x0 = this.pX0[iNext];
        const x1 = this.pX1[iNext];
        pillPath(ctx, x0 + 1, top + 1, x1 - x0 - 2, ph - 2, R - 1);
        ctx.lineWidth = 2;
        ctx.strokeStyle = C.accent;
        ctx.stroke();
      }
      // The note the microphone has just heard flashes green.
      if (ok > 0) {
        for (let k = 0; k < n; k++) {
          if (this.pBar[k].index !== this.okIndex) continue;
          pillPath(ctx, this.pX0[k], top, this.pX1[k] - this.pX0[k], ph, R);
          ctx.globalAlpha = ok * 0.85;
          ctx.fillStyle = C.ok;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
      if (this.names && this.painted === this.labels) this._drawNames(n, iActive);
      if (this.pulseIndex >= 0) this._drawPulse(pos, strips);
      ctx.drawImage(this.fadeRight, cw - L.fadeR, 0, L.fadeR, L.bandH);
      if (L.fadeL) ctx.drawImage(this.fadeLeft, 0, 0, L.fadeL, L.bandH);
    }

    _grow() {
      const n = this.pKind.length * 2;
      const x0 = new Float64Array(n);
      const x1 = new Float64Array(n);
      const kind = new Uint8Array(n);
      x0.set(this.pX0);
      x1.set(this.pX1);
      kind.set(this.pKind);
      this.pX0 = x0;
      this.pX1 = x1;
      this.pKind = kind;
    }

    /** Bar lines as faint ticks across the rail, and the loop's start as a pair of small accent marks. */
    _drawMarks(pos, strips, left, right) {
      const { ctx, L, color: C, dpr } = this;
      const ms = this.measureStarts;
      const px = L.px;
      const lx = L.lineX;
      if (ms.length) {
        ctx.beginPath();
        for (let s = 0; s < strips.length; s++) {
          const shift = strips[s][0];
          const from = strips[s][1];
          const to = strips[s][2];
          for (let i = lowerBound(ms, Math.max(from, left - shift) - EPS); i < ms.length; i++) {
            if (ms[i] >= to - EPS || ms[i] + shift > right) break;
            ctx.rect(Math.round((lx + (ms[i] + shift - pos) * px) * dpr) / dpr, L.railTop, 1, L.railH);
          }
        }
        ctx.fillStyle = C.sep;
        ctx.fill();
      }
      const p = this.player;
      if (!p.loop.on) return;
      ctx.beginPath();
      if (strips === WHOLE) this._loopMark(loopRangeOf(this)[0], pos);
      else for (let s = 0; s < strips.length; s++) this._loopMark(strips[s][1] + strips[s][0], pos);
      ctx.fillStyle = C.accent;
      ctx.fill();
    }

    /**
     * The loop's start: a small triangle pointing in from each edge of the rail, in the margin above and below
     * the pills, so that it reads as a mark on the track rather than as a second playing line.
     */
    _loopMark(w, pos) {
      const L = this.L;
      const ctx = this.ctx;
      const x = Math.round((L.lineX + (w - pos) * L.px) * this.dpr) / this.dpr;
      const h = Math.max(5, L.inset);
      if (x < -h || x > L.cw + h) return;
      const top = L.railTop;
      const bottom = L.railTop + L.railH;
      ctx.moveTo(x - h * 0.8, top);
      ctx.lineTo(x + h * 0.8, top);
      ctx.lineTo(x, top + h);
      ctx.closePath();
      ctx.moveTo(x - h * 0.8, bottom);
      ctx.lineTo(x + h * 0.8, bottom);
      ctx.lineTo(x, bottom - h);
      ctx.closePath();
    }

    /**
     * Names. The sounding note's stands just above the line for as long as it sounds (or the count-in's
     * number does), in one place and one size. The next note's goes inside its pill, large if it fits, else
     * small, else just above the pill; every other pill has the small size, left-aligned at the note's
     * start, without its register word and then in a smaller type when the pill is too short for the whole
     * name. The right edge's fade lets a name come in with its pill, and only whole.
     */
    _drawNames(n, iActive) {
      const L = this.L;
      let used = -Infinity;
      if (iActive >= 0) used = this._nameNow(iActive);
      else if (this.countShown) used = L.lineX + L.countD;
      for (let k = 0; k < n; k++) {
        const kind = this.pKind[k];
        if (kind === GONE || kind === ACTIVE) continue;
        const lab = this.labels[this.pBar[k].lid];
        const x0 = this.pX0[k];
        const width = this.pX1[k] - x0;
        if (kind === NEXT) {
          if (lab.ink[K_BIG] + 2 * L.padBig <= width) this._inside(lab, BIG, K_BIG, x0 + L.padBig, 1);
          else if (lab.ink[K_SMALL] + 2 * L.padSmall <= width) this._inside(lab, SMALL, K_SMALL, x0 + L.padSmall, 1);
          else {
            // Above the pill; if the sounding note's name pushes it past the pill, shorter, or inside after all.
            const x = Math.max(x0 + 2, used + 12);
            if (x <= x0 + width - 6) this._above(lab, SMALL, lab.ink[K_SMALL], x);
            else if (!this._short(lab, x0, width, 1)) this._above(lab, SHORT, lab.nameInk[K_SMALL], x);
          }
          continue;
        }
        const fade = kind === EARLY ? 0.45 : 1;
        if (lab.ink[K_SMALL] + 2 * L.padSmall <= width) this._inside(lab, SMALL, K_SMALL, x0 + L.padSmall, fade);
        else this._short(lab, x0, width, fade);
      }
    }

    /** The bare name inside a short pill, small or else tiny; false if neither fits. */
    _short(lab, x0, width, fade) {
      const L = this.L;
      if (lab.nameInk[K_SMALL] + 2 * L.padSmall <= width) this._inside(lab, SHORT, K_SMALL, x0 + L.padSmall, fade);
      else if (lab.nameInk[K_TINY] + 2 * L.padTiny <= width) this._inside(lab, TINY, K_TINY, x0 + L.padTiny, fade);
      else return false;
      return true;
    }

    _inside(lab, look, k, x, fade) {
      const a = this._enter(x + (look === SHORT || look === TINY ? lab.nameInk[k] : lab.ink[k])) * fade;
      if (a > 0) this._blit(lab.spr[look], x, this._inY(k), a);
    }

    _above(lab, look, ink, x) {
      const a = this._enter(x + ink);
      if (a > 0) this._blit(lab.spr[look], x, this._aboveY(K_SMALL), a);
    }

    /** A name comes in whole: not while it would run past the right edge, then fading in with its pill. */
    _enter(right) {
      const room = this.L.cw - 2 - right;
      return room <= 0 ? 0 : Math.min(1, room / (this.L.fadeR * 0.6));
    }

    /** The sounding note's name, just right of the line above the lane. Returns where it ends. */
    _nameNow(k) {
      const L = this.L;
      const lab = this.labels[this.pBar[k].lid];
      const x = L.lineX + 4;
      this._blit(lab.spr[NOW], x, this._aboveY(K_NOW), 1);
      return x + lab.ink[K_NOW];
    }

    /** Top of a name sprite inside a pill: capitals centred on the pill. */
    _inY(k) {
      const c = this.L.cls[k];
      return this.L.laneY + c.cap / 2 - c.asc - PAD;
    }

    /** Top of a name sprite above the lane: every such name on one baseline just over the rail. */
    _aboveY(k) {
      return this.L.baseAbove - this.L.cls[k].asc - PAD;
    }

    /** Copies a sprite whose ink starts at x, pixel for pixel. */
    _blit(sp, x, y, alpha) {
      const dpr = this.dpr;
      const ctx = this.ctx;
      if (alpha !== 1) ctx.globalAlpha = alpha;
      ctx.drawImage(this.atlas, sp.sx, sp.sy, sp.sw, sp.sh, Math.round((x - PAD) * dpr) / dpr, Math.round(y * dpr) / dpr, sp.w, sp.h);
      if (alpha !== 1) ctx.globalAlpha = 1;
    }

    _drawPulse(pos, strips) {
      const { ctx, L, color: C } = this;
      const k = this.pulseAge / PULSE_SEC;
      const b = this.pulseBar;
      if (!b) return;
      let w0 = b.w0;
      // In a loop the pulse belongs to the copy that is on the line.
      for (let s = 0; s < strips.length; s++) {
        const at = b.w0 + strips[s][0];
        if (Math.abs(at - pos) < Math.abs(w0 - pos)) w0 = at;
      }
      const x0 = L.lineX + (w0 - pos) * L.px + GAP;
      const x1 = Math.max(x0 + MIN_PILL, L.lineX + (w0 + b.w1 - b.w0 - pos) * L.px - GAP);
      const grow = 2 + k * Math.round(L.pillH * 0.22);
      ctx.globalAlpha = (1 - k) * 0.7;
      ctx.lineWidth = 2;
      ctx.strokeStyle = C.accent;
      pillPath(ctx, x0 - grow, L.pillTop - grow, x1 - x0 + 2 * grow, L.pillH + 2 * grow, L.radius + grow);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    /**
     * The count-in, as a number in a circle on the line, above the lane where the first note's name will
     * stand. It is worked out from the player every frame (so it also shows when the view opens in the
     * middle of a count-in) and follows the audio clock rather than the smoothed picture, so the number
     * changes with the click.
     */
    _drawCount() {
      const h = this.heard;
      const beats = this.countBeats;
      let digit = 0;
      if (h && this.counting && this.player.playing && beats && beats.length) {
        const d = h.startW - h.w;
        if (d > 0) {
          const elapsed = this.countBarW - d;
          let k = 0;
          while (k + 1 < beats.length && beats[k + 1] <= elapsed + EPS) k++;
          digit = beats.length - k;
        }
      }
      if (digit === this.countShown) return;
      this.countShown = digit;
      this.countEl.hidden = !digit;
      if (digit) this.countEl.textContent = String(digit);
    }

    /** Index of the note nearest to a musical position. */
    nearest(w) {
      let best = -1;
      let dist = Infinity;
      for (const b of this.bars) {
        const d = Math.abs(b.w0 - w);
        if (d < dist) { dist = d; best = b.index; }
      }
      return best;
    }

    /** Dragging anywhere in the view, over the recorder too, moves the song; a tap on a pill goes there. */
    _bindPointer() {
      const box = this.box;
      box.addEventListener('pointerdown', (e) => {
        if (e.button || !this.L) return;
        this.drag = { id: e.pointerId, x: e.clientX, from: this.target, w: this.target, moved: false };
        try { box.setPointerCapture(e.pointerId); } catch (err) { /* a synthetic pointer has nothing to capture */ }
      });
      box.addEventListener('pointermove', (e) => {
        const d = this.drag;
        if (!d || d.id !== e.pointerId) return;
        const dx = e.clientX - d.x;
        if (!d.moved && Math.abs(dx) < 7) return;
        d.moved = true;
        d.w = clamp(d.from - dx / this.L.px, 0, this.endW);
        const i = this.nearest(d.w);
        if (i >= 0 && (i !== this.player.cursor || this.player.playing)) this.hooks.onScrub(i);
        this.kick();
      });
      const done = (e) => {
        const d = this.drag;
        if (!d || d.id !== e.pointerId) return;
        this.drag = null;
        if (!d.moved) {
          if (e.type === 'pointerup') this._pick(e);
          return;
        }
        this.kick();
      };
      box.addEventListener('pointerup', done);
      box.addEventListener('pointercancel', done);
    }

    _pick(e) {
      const box = this.canvas.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      let best = 28;
      let index = -1;
      for (const h of this.hits) {
        const dx = Math.max(h.x0 - x, 0, x - h.x1);
        const dy = Math.max(Math.abs(h.y - y) - this.L.pillH / 2, 0);
        const d = Math.hypot(dx, dy);
        if (d < best) { best = d; index = h.index; }
      }
      if (index >= 0) this.hooks.onPick(index);
    }
  }

  BF.flow = { Flow, noteBars, fingerBars, scaleFor };
})(typeof window !== 'undefined' ? window : globalThis);
