/*
 * Nota Akışı — flow view: the notes come from the right onto the holes of the app's wooden recorder.
 *
 * The recorder stands at the left, as in the score view, with its thumb hole drawn on the body's axis a little less
 * than a hole spacing above hole 1, as a dashed ring: the hole is on the back, seen through the wood (BF.recorder,
 * thumb: 'axis'). Its foot joint is drawn turned so that hole 7 is in line with the others (foot: 'axis'). Every hole
 * has a row at its height. A note is a column of equal dots, one in the row of each hole it closes, all on one
 * vertical line; where the hole is only half closed (a pinched thumb, or only the larger circle of a double hole),
 * the dot is a thin ring with its lower half filled, as the fingering chart draws it. All the dots of a column reach
 * their holes together, at the moment the note is heard, and go into them: those holes turn blue on the recorder and
 * stay so while the note sounds. The song's dots are all of one size, but for the smaller ones of notes too close to
 * each other for it. Under every column goes its note's name, centred, with its register word ("ince") on a small line
 * above it; where names would run into each other they take turns on a second line. On a small stage the names' lines
 * are under the recorder's foot, so that each stays with its column as far as the holes, and a song that needs it has
 * smaller names on more lines there, on the lowest stages with one register word for a run of close notes and a line
 * from it over the others' names. The next column is drawn at full strength with its name in bold, the later ones
 * softer.
 *
 * Horizontal distance is musical time (whole notes, "W"), not seconds: slowing the song down slows the movement
 * and leaves the picture unchanged. The position comes from the audio clock (Player.heard), which advances in
 * small blocks; _advance() smooths that and glides over jumps such as a step or a pause.
 *
 * Cost: one transparent canvas over the rows. A frame clears it, draws the guides and the dots as a few batched
 * paths and copies the names from a sprite sheet that is made once per song, size and theme. The recorder is SVG
 * and is touched only when what it shows changes. Nothing is drawn while nothing moves.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const TAU = 2 * Math.PI;
  const EPS = 1e-6;
  const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const GLIDE_SEC = 0.09;
  // Within this distance of a note's start (screen pixels) the picture counts as being there: the glide ends, the
  // note's column has gone into its holes and the recorder shows its fingering. One distance for all three, so that a
  // step changes the fingering once (with two, the old one came back for a frame or two at the end of the glide).
  const NEAR_PX = 0.5;
  // A start with a count-in puts the music a bar back: the columns appear there, fading in over this time, rather
  // than gliding a bar to the right against the flow.
  const APPEAR_SEC = 0.2;
  // The brightening of the holes when a note lands (the effects setting), and the shortest note (seconds at the
  // playing speed) that gets one: in a fast run it would start again before the last one had faded.
  const FLASH_SEC = 0.32;
  const FLASH_MIN = 0.42;
  // The green of a note the microphone has heard.
  const OK_SEC = 0.7;
  // The app's starting speed, and the seconds of music in view ahead of the holes at it.
  const REF_SPEED = 0.7;
  const AHEAD_SEC = 3;
  // The least room between two dots in a row, against a dot's size: close notes stay apart at a glance.
  const GAP_SHARE = 0.3;
  // The share of a song's steps between two notes that may be too close for its dots (see _fitTime), and the least size
  // (px) of the smaller ones that those notes get.
  const CLOSE_SHARE = 0.15;
  const LEAST_DOT = 4;
  // The later columns' strength against the next one's.
  const SOFT = 0.6;
  // Below this scale the whole recorder is too small to read (holes under about 10 px across): the view then
  // shows the part with the holes, and the stage's edges cut off the head and the foot.
  const CROP_BELOW = 0.6;
  // On a stage narrower or lower than this (a phone's, a small tablet's) the names go under the recorder's foot (see
  // _namesUnder); where the stage's edges cut the head off, the foot fades out over FOOT_FADE pixels above the names.
  const UNDER_WIDTH = 800;
  const UNDER_HEIGHT = 480;
  const FOOT_FADE = 8;
  // The least width and height for a message beside the recorder's head (messageRoom): two lines of a short one.
  const MESSAGE_ROOM = [220, 70];
  // Transparent margin round every sprite (CSS pixels), so that antialiased edges are never cut.
  const PAD = 2;
  // The names: the next one's size against the later ones', a register word's against its name's, and the share of
  // the stage's height that two lines of names may take at most (else they keep to one): a fifth, or a third
  // where one line would leave more than DENSE_DROPPED of the notes (one in about thirty) without a name, as a dense
  // song does on a small or low screen; the dots get a little smaller for it.
  const NEXT_GROW = 1.28;
  const REG_SHARE = 0.75;
  const NAMES_SHARE = 0.2;
  const NAMES_SHARE_DENSE = 1 / 3;
  const DENSE_DROPPED = 0.03;
  // What a song may do on a small stage so that no name of it has to wait for its turn (see _makeRoom), the cheapest
  // first: how much of the instrument's size has to be left, on how many lines the names may go, and whether these are
  // tight (L.tight). They get smaller for it down to LEAST_NAME pixels. The recorder keeps LEAST_SCALE at least, at which
  // the numbers of its holes just have room above each other.
  const MOST_LINES = 5;
  const ROOM_STEPS = [[1, 4], [1, MOST_LINES], [0.92, MOST_LINES], [0.83, MOST_LINES], [1, MOST_LINES, true], [0.92, MOST_LINES, true], [0.83, MOST_LINES, true]];
  const LEAST_NAME = 12;
  const LEAST_SCALE = 0.255;
  // A name keeps a word space from the name before it on its line (L.nameSep: SEP_SHARE of the later names' size, at
  // least SEP_LEAST pixels; nearer, two names read as one word): where that one waits by the body, it waits behind
  // it (see _drawNames). A name slides into the body over SLIDE_DOTS dots' width of its column's way, or over
  // SLIDE_PER_GIVE times as far as it slides where that is longer and the step from the note before allows it, so that
  // it goes at most two thirds faster than its column (over a small dot's few pixels it would dart); one comes out from
  // behind the name before it over at most SLIDE_DOTS dots' width (see _gives).
  const SEP_SHARE = 0.3;
  const SEP_LEAST = 5;
  // On tight lines a name may come this near the next note's bold one: a space of its small letters.
  const SEP_TIGHT = 3;
  const SLIDE_DOTS = 2.5;
  const SLIDE_PER_GIVE = 1.5;
  // A loop's names are laid out over this many rounds at most before their lines must repeat (see _ring).
  const RING_SETTLE = 4;
  // Where they do not, _closeRing looks for lines that can, from this many of its notes and in so many steps from each
  // beyond the one that every name takes.
  const RING_STARTS = 4;
  const RING_STEPS = 400;
  // The listening chip's looks (.flow-heard in app.css), tried in this order: two lines, stacked (the tuner under
  // the note, for a narrow view) and one line without its label (for a low one); and the room it keeps from the
  // dots, the names and the recorder.
  const CHIP_LOOKS = ['', 'stacked', 'compact'];
  const CHIP_CLEAR = 4;
  // About the widest note the chip shows (the app's heard text: a name with a sharp, the cents, 'sent').
  const CHIP_WIDEST = 'Sol♯ +50 sent';
  // Displays whose vsync is shorter than this (in ms: faster than about 105 Hz, such as 120 and 144 Hz screens)
  // draw a playing view on every other one; see _skipVsync.
  const FAST_VSYNC_MS = 9.5;
  // What strips() gives outside a loop, every frame: shared rather than made anew, as callers only read it.
  const WHOLE = Object.freeze([Object.freeze([0, -Infinity, Infinity])]);
  // A column in the current frame: gone into its holes, before the start of a count-in (neither is drawn), the
  // next one to land, later ones.
  const GONE = 0;
  const EARLY = 1;
  const NEXT = 2;
  const LATER = 3;
  // A name's two looks: the next column's and the later ones'.
  const BOLD = 0;
  const QUIET = 1;
  // The recorder as this view draws it: the thumb's hole and hole 7 on the body's axis, in line with the other
  // holes, the numbers on the side away from the notes, no hand labels.
  const REC_OPTIONS = Object.freeze({ orientation: 'vertical', hands: false, numbers: 'left', thumb: 'axis', foot: 'axis' });

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  // The holes' numbers, the later names (the next one's is NEXT_GROW times larger) and the room between the lowest
  // dots and the names, on screen, at scale s.
  const numPx = (s) => clamp(8.5 + 2.5 * s, 10, 12);
  const namePx = (s) => clamp(Math.round(11 + 5 * s), 14, 20);
  const nameGapPx = (s) => clamp(Math.round(6 * s + 1), 5, 10);
  // How small a song's dots may get for its close notes: to four fifths of a hole's cover D0, so that a dot still fills its
  // hole.
  const leastDot = (D0) => Math.min(D0, Math.max(9, 0.8 * D0));

  /** The bar of a note `n` that starts with event `e`; where an event has only one, it is that note itself. */
  function barOf(I, e, n) {
    const inRange = I.inRange(n.midi);
    return {
      index: e.index,
      w0: e.startW,
      w1: e.startW + n.durW,
      midi: n.midi,
      name: BF.notes.noteName(n.midi, n.letter),
      // The register word of the app's note chips: none for the instrument's usual notes.
      reg: inRange ? I.word(n.midi) : '',
      out: !inRange,
      fingering: I.fingering(n.midi, n),
      // The line its name goes on at the current size, or -1 for none, and the line it takes as the next note or
      // the one after it where it has none (see _assign, _alts); how far its name goes into the body on its last
      // `exit` pixels to the holes, and on how many it comes out where it has no line (see _gives, _drawNames).
      line: -1,
      alt: 0,
      word: -1,
      joins: false,
      give: 0,
      exit: 1,
      rise: 1,
      // How large its dots are at the current size (see _sizeDots); on strings each of them.
      size: 0,
      sizes: null,
      // Where the notes one and two before it start: there it becomes the next one and the one after the next.
      prev: -Infinity,
      from: -Infinity,
      // The same values as a loop plays the bar (its first note after its last), or null (see _ring).
      ring: null
    };
  }

  /** The line of names on which the last one, at x[k] and hb[k] wide on its right, leaves the most room before `at`. */
  function roomiest(at, x, hb) {
    let best = 0;
    for (let k = 1; k < x.length; k++) if (at - x[k] - hb[k] > at - x[best] - hb[best]) best = k;
    return best;
  }

  /** The notes to draw. A tied note is one bar: its event already carries the total length. */
  function noteBars(events, instrument) {
    const I = instrument || BF.instruments.get('alto');
    const bars = events.filter((e) => e.kind === 'note').map((e) => barOf(I, e, e));
    for (let i = 1; i < bars.length; i++) {
      bars[i].prev = bars[i - 1].w0;
      bars[i].from = bars[i - 1].prev;
    }
    return bars;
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

  /**
   * A loop switched on (or moved) while playing before its start: the music plays on into it and goes round
   * only at its end (Player._replan), so the copy that holds that first round also holds the bars before the
   * loop. Returns that copy's number (0 until the first wrap, -1 after it, and so on), or null for none. Like
   * loopRangeOf, kept on `self`, which may be a bare object with a player.
   */
  function leadCopyOf(self, range) {
    const p = self.player;
    // It belongs to the start that played into the loop: a stop, another range or a new start ends it (play()
    // begins inside the loop). The player counts its starts, as this view may have drawn no frame in between:
    // hidden, or paused before the loop, where strips() never gets here.
    if (!p.playing || range !== self.leadRange || p.starts !== self.leadStart) self.leadRange = null;
    // Playing before the loop is a lead-in only after the count-in, during which the picture also closes in on
    // the loop from before it. Asked of the player: the last frame may be from before this start.
    if (p.playing && self.target < range[0] - EPS && !p.heard(self.leadHeard).counting) {
      self.leadRange = range;
      self.leadLoops = p.loopCount;
      self.leadStart = p.starts;
    }
    return self.leadRange === range ? self.leadLoops - p.loopCount : null;
  }

  /** A CSS colour as [r, g, b], read back through a canvas context (which writes it out as hex or rgba()). */
  function rgbOf(ctx, color) {
    ctx.fillStyle = '#000';
    ctx.fillStyle = color;
    const s = String(ctx.fillStyle);
    if (s[0] === '#') return [1, 3, 5].map((k) => parseInt(s.slice(k, k + 2), 16));
    const m = s.match(/[\d.]+/g);
    return m ? m.slice(0, 3).map(Number) : [0, 0, 0];
  }

  /**
   * The view as the recorder has it. The other instruments' views build on it (valves.js, fretboard.js, keyboard.js):
   * what moves and when, loops, names, taps and the listening chip are the same for all of them; a view of its own
   * makes its stand (_makeStand, _placeStand, _show), lays its rows out (_fullScale, _fit) and draws its marks
   * (_drawDots, _markPath).
   */
  class Flow {
    /**
     * hooks.onPick(index): a note was tapped. hooks.onScrub(index): the picture is being dragged and this
     * note is now nearest to the holes. `instrument` is one of BF.instruments, the alto recorder when not given.
     */
    constructor(container, player, hooks, instrument) {
      this.player = player;
      this.hooks = Object.assign({ onPick() {}, onScrub() {} }, hooks);
      this.inst = instrument || BF.instruments.get('alto');
      this.box = container;
      // Ends the listeners on the box, which outlives this view (see destroy).
      this.gone = new AbortController();
      this._makeStand();
      // The count-in's number, large and faint behind the columns: an element touched only when it changes.
      this.countEl = document.createElement('div');
      this.countEl.className = 'flow-count';
      this.countEl.hidden = true;
      this.countEl.setAttribute('aria-hidden', 'true');
      container.appendChild(this.countEl);
      this.countShown = 0;
      this.canvas = document.createElement('canvas');
      this.canvas.setAttribute('role', 'img');
      this.canvas.setAttribute('aria-label', this._says());
      container.appendChild(this.canvas);
      // Transparent: the recorder and the count-in's number lie under it.
      this.ctx = this.canvas.getContext('2d');
      // Made here once and redrawn only for a new song, size or theme: playing creates no canvas.
      this.atlas = document.createElement('canvas');
      this.fade = document.createElement('canvas');
      this.chip = this._makeChip();
      container.appendChild(this.chip);
      // The side panel, which says the note aloud to a screen reader, is hidden in this view: the note at the
      // holes is said here instead, once per note.
      this.live = document.createElement('div');
      this.live.className = 'sr-only';
      this.live.setAttribute('aria-live', 'polite');
      container.appendChild(this.live);
      this.spoken = null;
      // The brightening of the holes. A setting of the app rather than prefers-reduced-motion: the view is motion
      // by choice, and Windows reports "reduced" in every remote desktop session.
      this.effects = true;
      this.visible = false;
      this.names = true;
      this.bars = [];
      this.labels = [];
      this.painted = null;
      this.minStep = Infinity;
      this.closeShare = CLOSE_SHARE;
      // The distances of _steps, the shortest first.
      this.steps = [];
      this.endW = 0;
      this.msPerWhole = 2000;
      this.target = 0;
      this.off = 0;
      this.loops = 0;
      // The rounds of loops so far, over stops and starts: names that take turns on their lines go by it (_ring).
      this.turn = 0;
      this.wasPlaying = false;
      this.fresh = false;
      this.heard = null;
      this.heardBox = {};
      // Counting in: a start with a count-in bar, before its first note (not the short lead of every start).
      this.counting = false;
      // The columns' fade-in after a start with a count-in (see _advance), in seconds; APPEAR_SEC when none runs.
      this.appear = APPEAR_SEC;
      this.fadeIn = 1;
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
      this.color = null;
      this.active = null;
      this.hits = [];
      this.hitPool = [];
      this.countBeats = null;
      this.countBarW = 0;
      this.flashBar = null;
      this.flashAge = 0;
      this.okBar = null;
      this.okAge = OK_SEC;
      // What the recorder shows (see _press); undefined until the first frame, so that it is set once.
      this.recShown = undefined;
      // Pacing on fast displays (see _skipVsync): the threshold (tests set it); for the last eight vsync gaps,
      // whether each was a fast one, how many were and how many have been measured; the time of the last vsync
      // and whether it was skipped.
      this.fastVsyncMs = FAST_VSYNC_MS;
      this.fastGaps = new Uint8Array(8);
      this.fastN = 0;
      this.gapAt = 0;
      this.gapN = 0;
      this.vsyncAt = 0;
      this.skipped = false;
      // The loop copy that holds a lead-in, the start it belongs to and what the player hears for it
      // (leadCopyOf), and font metrics per size for this song (_fontClass).
      this.leadRange = null;
      this.leadLoops = 0;
      this.leadStart = 0;
      this.leadHeard = {};
      this.fontCache = new Map();
      // What lies at and after the holes, in the picture (F) and at the target position (G); see _find.
      this.F = { cur: null, next: null, nextAt: 0, active: null, counting: false, startW: 0 };
      this.G = Object.assign({}, this.F);
      // The columns of the current frame, kept between frames (with whether each is drawn as the loop plays it, see
      // _ring), and per line of names the right edge of the last name drawn in it (_drawNames).
      this.pBar = [];
      this.pX = new Float64Array(64);
      this.pKind = new Uint8Array(64);
      this.pRing = new Uint8Array(64);
      this.nCols = 0;
      this.iNext = -1;
      this.nameEnds = new Float64Array(MOST_LINES);
      // The loop's range and the layout that the bars' ring values were made for (_ring).
      this.ringRange = null;
      this.ringL = null;
      // The round (as `turn` counts them) after a lead-in that the loop's lines were fitted to (_joinRing), and whether
      // the copy with the lead-in has its loop's bars on them too.
      this.joined = NaN;
      this.leadRing = false;
      // The loop that the layout has room for (_fitLoop), null without one.
      this.looped = null;
      this._tick = (t) => this._frame(t);
      this._onDpr = () => { this._watchDpr(); this._resize(); };
      this._bindPointer();
      this._watchDpr();
      this.sizes = new ResizeObserver(() => this._resize());
      this.sizes.observe(container);
    }

    /** Takes the view out of its box, so that another instrument's can stand there. */
    destroy() {
      this.show(false);
      this.gone.abort();
      this.sizes.disconnect();
      if (this.dprQuery) this.dprQuery.removeEventListener('change', this._onDpr);
      this.dprQuery = null;
      this.box.textContent = '';
    }

    /** What a screen reader says the picture is. */
    _says() { return 'Akış: notalar sağdan gelip flütün deliklerine varır; vardığı an çalınır'; }

    /** The instrument the notes come to, under the canvas. It lets the pointer through: a drag may start anywhere. */
    _makeStand() {
      // The score view's recorder, upright at the left.
      this.recBox = document.createElement('div');
      this.recBox.className = 'flow-rec';
      this.box.appendChild(this.recBox);
      this.rec = BF.recorder.create(this.recBox, REC_OPTIONS);
      this.spots = BF.recorder.holesFor(REC_OPTIONS);
    }

    /** The song's bars, sorted by their start: one for each moment. A view of its own may want one for every note. */
    _bars(tl) { return noteBars(tl.events, this.inst); }

    load(tl, msPerWhole, names) {
      this.bars = this._bars(tl);
      // Each bar points at its name's sprites by number, so drawing needs no string keys.
      const ids = new Map();
      this.labels = [];
      this.fontCache.clear();
      for (const b of this.bars) {
        const key = b.reg + ' ' + b.name + (b.out ? ' !' : '') + (b.bass ? ' b' : '');
        let id = ids.get(key);
        if (id === undefined) {
          id = this.labels.length;
          ids.set(key, id);
          this.labels.push({ name: b.name, reg: b.reg, out: b.out, bass: !!b.bass, spr: [] });
        }
        b.lid = id;
      }
      this.steps = this._steps().sort((a, b) => a - b);
      this.minStep = this.steps.length ? this.steps[0] : Infinity;
      this.endW = tl.endW;
      this.msPerWhole = msPerWhole;
      this.names = names;
      // The count-in bar as the player clicks it (see Player.play), to number it.
      this.countBarW = tl.uneven ? tl.uneven.barW : Math.max(1, tl.beatsPerMeasure || 4) * tl.beatW;
      this.countBeats = BF.player.beatsOf({ startW: 0, endW: this.countBarW }, tl.beatW, tl.uneven).map((b) => b.w);
      this.looped = null;
      this.flashBar = null;
      this.okBar = null;
      this.okAge = OK_SEC;
      this.spoken = null;
      this.target = this.player.pos;
      this.off = 0;
      // A new or re-laid song has nothing to glide from: the first frame takes the music where it is by then, as
      // when the view is shown. The app puts its place back after loading, before the browser paints (renderScore).
      this.fresh = true;
      this.appear = APPEAR_SEC;
      this._layout();
      // A laid-out canvas is blank until painted: paint it before the browser shows it.
      if (this.visible) this.draw();
      this.kick();
    }

    /** The distances between the starts of two notes whose dots must keep clear of each other. */
    _steps() { return this.bars.map((b) => b.w0 - b.prev).filter((d) => d > EPS && d < Infinity); }

    /** The largest dots of two notes that far apart (px): the song's own, which keep 3 px at least, and those of close notes. */
    _dotWithin(step) { return Math.min(this._closeDot(step), step - 3); }
    _closeDot(step) { return step / (1 + GAP_SHARE); }

    show(on) {
      this.visible = on;
      if (!on) {
        if (this.raf > 0) { cancelAnimationFrame(this.raf); this.raf = 0; }
        return;
      }
      this.target = this.player.heard().w;
      this.off = 0;
      // Its first frame takes the music where it is by then, without a glide from here (see _advance).
      this.fresh = true;
      this.appear = APPEAR_SEC;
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
      if (this.L) { this._placeChip(); this.kick(); }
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

    _readColors() {
      const css = getComputedStyle(this.box);
      const v = (name) => css.getPropertyValue(name).trim();
      const C = { bg: v('--flow-bg'), sep: v('--flow-sep'), ink: v('--ink'), muted: v('--muted'), hole: v('--hole-on'), ok: v('--ok'), warn: v('--warn'), left: v('--hand-left-ink'), bass: v('--hand-left') };
      // The later columns' softer blue, made opaque over the view's background, so that a guide does not show
      // through a dot.
      const a = rgbOf(this.ctx, C.hole);
      const b = rgbOf(this.ctx, C.bg);
      C.soft = 'rgb(' + a.map((c, i) => Math.round(c * SOFT + b[i] * (1 - SOFT))).join(',') + ')';
      // The brightening's look depends on the background (see _drawGlow): its lightness, and the covers' blue at full
      // brightness, a tenth of the way to white, which lightens them without washing them out.
      C.light = (0.2126 * b[0] + 0.7152 * b[1] + 0.0722 * b[2]) / 255 > 0.5;
      const top = Math.max(1, ...a);
      C.flash = 'rgb(' + a.map((c) => Math.round(c * 255 / top + (255 - c * 255 / top) * 0.1)).join(',') + ')';
      this.color = C;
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

    /** Whether a bar's name is drawn: every one, or with names turned off a note out of range (its only mark). */
    _labelled(b) {
      return this.names || b.out;
    }

    /**
     * Places the recorder, upright at the left and as tall as the stage allows with the names under it, and works
     * out the rows (one at the height of each hole), the dots' size, the scale and the names' lines. Positions in L
     * are in the canvas's pixels; the canvas covers the rows, the names under them and the holes (for their
     * brightening).
     */
    _layout() {
      const W = this.width;
      const H = this.height;
      if (!W || !H) return;
      const L = this.L = {};
      L.m = clamp(Math.round(Math.min(W, H) * 0.025), 6, 16);
      // The names' size follows the scale, which the names' room changes in turn: a few passes settle both. The size
      // only shrinks from pass to pass and a further line of names, once needed, stays, so the passes end.
      const named = this.bars.some((b) => this._labelled(b));
      let font = namePx(this._fullScale());
      let lines = named ? 1 : 0;
      let used = 0;
      for (let pass = 0; pass < 10; pass++) {
        L.cls = this._fontClass(font);
        this._fit(lines);
        used = named ? this._assign(1) : 0;
        for (let n = 2; n <= 3 && used && this._mayHave(n); n++) used = this._assign(n);
        const f = Math.min(font, namePx(L.scale));
        const n = Math.max(lines, used);
        if (f === font && n === lines) break;
        font = f;
        lines = n;
      }
      // A third line that only the larger names of the first pass needed goes again.
      if (lines > 2 && used < lines) {
        lines = 2;
        this._fit(lines);
        this._assign(lines);
      }
      if (named && !L.nameStop) this._makeRoom(font);
      this._sizeDots(this.bars);
      this._placeStand();
      const c = this.canvas;
      c.style.left = L.cx + 'px';
      c.style.top = L.cy + 'px';
      c.style.width = L.cw + 'px';
      c.style.height = L.ch + 'px';
      c.width = Math.max(1, Math.round(L.cw * this.dpr));
      c.height = Math.max(1, Math.round(L.ch * this.dpr));
      // The count-in's number: in the middle of the rows' way, behind them.
      const ce = this.countEl.style;
      const from = L.cx + L.bodyRight + 8;
      const low = L.rowY[L.rowY.length - 1];
      const size = Math.round(clamp(Math.min((W - from) * 0.32, (low - L.rowY[0]) * 0.5), 56, 240));
      const middle = this.inst.left ? (W - from) / 2 : (from + W) / 2;
      ce.left = Math.round(middle - size / 2) + 'px';
      ce.top = Math.round(L.cy + (L.rowY[0] + low) / 2 - size / 2) + 'px';
      ce.width = ce.height = size + 'px';
      ce.fontSize = Math.round(size * 0.8) + 'px';
      this._placeChip();
      this._restyle();
    }

    /** The scale the drawing would have with the whole height to itself: the names' size starts from it. */
    _fullScale() {
      const E = BF.recorder.EXTENT.vertical;
      return (this.height - 2 * this.L.m) / (E.bottom - E.top);
    }

    /** Puts the instrument where _fit laid it. */
    _placeStand() {
      const L = this.L;
      const vb = BF.recorder.BOX.vertical;
      const r = this.recBox.style;
      r.left = L.recLeft.toFixed(2) + 'px';
      r.top = L.recTop.toFixed(2) + 'px';
      r.width = (vb[2] * L.scale).toFixed(2) + 'px';
      r.height = (vb[3] * L.scale).toFixed(2) + 'px';
      r.setProperty('--rec-num', (numPx(L.scale) / L.scale).toFixed(2) + 'px');
      // The part of the foot that the names would lie on fades out above them (older phones know the prefixed name only).
      const end = L.footEnd - L.recTop;
      r.webkitMaskImage = r.maskImage = L.footEnd < Infinity ? `linear-gradient(#000 ${(end - FOOT_FADE).toFixed(1)}px, transparent ${end.toFixed(1)}px)` : '';
    }

    /**
     * The names' block: its lines and the sprites' margins; 0 for none. Each line has room for a register word above it,
     * unless the lines are tight (L.tight): then the words stand between the names of the line above (see _lineUpTight).
     */
    _block(lines) {
      const c = this.L.cls;
      if (!lines) return 0;
      return (this.L.tight ? c.bare + (lines - 1) * c.row : c.looks[BOLD].h + (lines - 1) * c.pitch) + 2 * PAD;
    }

    /**
     * Whether the names go under the recorder's foot rather than beside it, where they stop at the body. On a small stage
     * the next column is never far from the holes, and its name would stand by the body under another column, or slide
     * into the body before it could be read. Under the foot it stays with its column all the way, as under the valves.
     */
    _namesUnder() { return this.width < UNDER_WIDTH || this.height < UNDER_HEIGHT; }

    /** The scale at which the whole recorder fits the stage, with this many lines of names under its lowest dots. */
    _wholeScale(lines) {
      const R = BF.recorder;
      const E = R.EXTENT.vertical;
      const room = this.height - 2 * this.L.m;
      const s = room / (E.bottom - E.top);
      if (!lines) return s;
      // The names reach below the foot's end where it is shorter than they are tall.
      const lowU = this._namesUnder() ? E.bottom : this.spots[7].u + this.spots[1].r + R.COVER;
      return Math.min(s, (room - nameGapPx(s) + PAD - this._block(lines)) / (lowU - E.top));
    }

    /** The share of the names that _assign has found no line for. */
    _dropped() {
      let dropped = 0;
      let labelled = 0;
      for (const b of this.bars) {
        if (!this._labelled(b)) continue;
        labelled++;
        if (b.line < 0) dropped++;
      }
      return labelled ? dropped / labelled : 0;
    }

    /**
     * Where a loop starts again, its first notes follow its last ones, which they do nowhere in the song: names that have
     * room along the song may have none there. A loop with such names is laid out for them too as it is switched on, and
     * the song's own layout comes back when it is off or another one is set. Asked before every frame, for next to nothing.
     */
    _fitLoop() {
      const loop = this.player.loop.on ? loopRangeOf(this) : null;
      if (loop === this.looped) return;
      this.looped = loop;
      if (!this.L.nameStop && (this.L.forLoop || (loop && this._ring(loop)))) this._layout();
    }

    /**
     * Where names go with their columns all the way (not L.nameStop) and some have no line, they would be missing until
     * their notes are the next ones: gives them room with smaller names and further lines, in the order of ROOM_STEPS and
     * from `font` down, as soon as none is left out, along the song and in the loop that is on, or else as few as can be.
     * In a loop of a note or two, where a name would run into itself a round later, names take turns if nothing else helps.
     */
    _makeRoom(font) {
      const L = this.L;
      const whole = L.scale;
      // The song's names come first: a loop is asked about only where all of them have a line.
      const left = () => {
        const along = this._dropped();
        if (along || !this.looped) return along && 1 + along;
        const waiting = this._ring(this.looped);
        if (waiting) L.forLoop = true;
        return waiting;
      };
      let best = { left: left(), font: L.cls.size, lines: L.lines, tight: false };
      if (!best.left) return;
      const tried = new Map();
      const attempt = (f, n, tight) => {
        const key = (f * 10 + n) * (tight ? -1 : 1);
        let t = tried.get(key);
        if (!t) {
          L.cls = this._fontClass(f);
          L.tight = tight;
          this._fit(n);
          t = { left: 2, font: f, lines: n, tight, scale: L.scale };
          if (this._largeEnough(whole)) { this._assign(n); t.left = left(); }
          tried.set(key, t);
        }
        return t;
      };
      const search = () => {
        for (const [share, most, tight = false] of ROOM_STEPS) {
          for (let f = font; f >= Math.min(font, LEAST_NAME) && best.left; f--) {
            for (let n = tight ? 2 : 1; n <= most && best.left; n++) {
              const t = attempt(f, n, tight);
              if (t.scale < share * whole - EPS) break;
              if (t.left < best.left) best = t;
            }
          }
        }
      };
      const own = best;
      search();
      // Up to 1 it is the loop's names that are left (see left).
      if (best.left && best.left <= 1) {
        L.turns = true;
        tried.clear();
        best = attempt(own.font, own.lines, false);
        search();
      }
      L.cls = this._fontClass(best.font);
      L.tight = best.tight;
      this._fit(best.lines);
      this._assign(best.lines);
    }

    /** Whether the instrument may be as small as _fit has just made it, for more room for the names. */
    _largeEnough(whole) { return this.L.scale >= Math.min(whole, LEAST_SCALE) - EPS; }

    /**
     * Whether this many lines of names may be had: a second one in a fifth of the stage (a third where one line, as
     * _assign has just laid them, leaves many notes without a name), and not at the cost of the whole recorder.
     */
    _mayHave(lines) {
      if (lines > 2) return false;
      const share = this._dropped() > DENSE_DROPPED ? NAMES_SHARE_DENSE : NAMES_SHARE;
      if (this._block(2) > share * this.height) return false;
      return this._wholeScale(0) < CROP_BELOW || this._wholeScale(2) >= CROP_BELOW;
    }

    /**
     * Lays the view out for the names' size in L.cls and this many lines of names (0 for none): the recorder's scale
     * and place, the canvas, the rows, the dots and the scale of time, and where the names go.
     */
    _fit(lines) {
      const W = this.width;
      const H = this.height;
      const R = BF.recorder;
      const E = R.EXTENT.vertical;
      const vb = R.BOX.vertical;
      const spots = this.spots;
      const L = this.L;
      const m = L.m;
      const block = this._block(lines);
      // A dot is as large as a hole's cover; the lowest dots are hole 7's.
      const dotU = spots[1].r + R.COVER;
      const under = lines > 0 && this._namesUnder();
      let lowU = under ? E.bottom : spots[7].u + dotU;
      // The whole recorder; on a low stage only its holes, from the thumb's hole (or its number beside it, if that is
      // taller) down to the names.
      let s = this._wholeScale(lines);
      let topU = E.top;
      L.crop = s < CROP_BELOW;
      if (L.crop) {
        lowU = spots[7].u + dotU;
        let sc = s * 1.5;
        for (let k = 0; k < 3; k++) {
          topU = spots[0].u - Math.max(spots[0].r + R.COVER, 0.5 * numPx(sc) / sc) - 3;
          const below = lines ? nameGapPx(sc) + block - PAD : 6;
          sc = (H - 2 * m - below) / (lowU - topU);
        }
        s = sc;
      }
      L.scale = s;
      const numU = numPx(s) / s;
      // Left: the holes' numbers, beside the body.
      let leftU = Infinity;
      for (let i = 0; i < 8; i++) leftU = Math.min(leftU, E.mid - R.halfWidth(spots[i].u) - 15);
      leftU -= 0.36 * numU + 1;
      const recLeft = L.recLeft = m - (leftU - vb[0]) * s;
      const recTop = L.recTop = m - (topU - vb[1]) * s;
      const X = (x) => recLeft + (x - vb[0]) * s;
      const Y = (u) => recTop + (u - vb[1]) * s;
      const D0 = 2 * dotU * s;
      // The canvas: from left of the holes' covers (for their brightening) to the stage's right edge, and from above
      // the thumb's hole down to the names, or to the lowest dots.
      const glow = 5;
      const thumbOut = (spots[0].r + R.COVER) * s;
      const nameTop = Y(lowU) + nameGapPx(s) - PAD;
      L.footEnd = under && L.crop ? nameTop + PAD + FOOT_FADE / 2 : Infinity;
      const top = Math.max(0, Math.floor(Y(spots[0].u) - thumbOut - glow - 1));
      const bottom = Math.min(H, Math.ceil(lines ? nameTop + block : Y(spots[7].u) + D0 / 2 + glow + 1));
      // Half of the widest name, which goes as far as the holes' line where the names are under the foot.
      const nameHalf = under ? Math.max(0, ...L.cls.hw[BOLD]) + 2 : 0;
      const cx = Math.max(0, Math.floor(Math.min(X(E.mid + R.DOUBLE.big.dv - R.DOUBLE.big.r - R.COVER) - glow - 1, X(E.mid) - nameHalf - PAD)));
      L.cx = cx;
      L.cy = top;
      L.cw = W - cx;
      L.ch = Math.max(1, bottom - top);
      L.rowY = spots.map((h) => Y(h.u) - top);
      L.holeX = spots.map((h) => X(E.mid + h.v) - cx);
      // Every hole is on the body's axis (REC_OPTIONS), and so is every column: straight, its dots on one line.
      L.lineX = L.holeX[1];
      // Each row's guide starts just right of the body and runs to the right edge.
      L.guideX = spots.map((h) => X(E.mid + R.halfWidth(h.u)) + 3 - cx);
      // The recorder under the canvas, for taps: the body, which has all the holes.
      L.bodyRight = X(E.mid + 26.5) - cx;
      // The holes' covers, for their brightening, per hole.
      L.holes = spots.map((h) => {
        const parts = h.double ? [R.DOUBLE.big, R.DOUBLE.small] : [{ dv: 0, r: h.r }];
        return parts.map((d) => ({ x: X(E.mid + h.v + d.dv) - cx, y: Y(h.u) - top, r: (d.r + R.COVER) * s, small: d === R.DOUBLE.small }));
      });
      // The empty band between rows 6 and 7 (the lower joint), where the listening chip may go.
      L.band = [6, 7];
      this._fitTime(D0);
      // The names: centred under their columns on `lines` lines, the first just under the lowest dots; none comes
      // nearer the body than nameMinX.
      this._fitNames(lines, block, nameTop - top);
      let bodyU = 0;
      for (let u = (nameTop - recTop) / s + vb[1]; u <= (nameTop + block - recTop) / s + vb[1] + 1; u += 2) bodyU = Math.max(bodyU, R.halfWidth(u));
      L.nameStop = !under;
      L.nameMinX = under ? Math.max(PAD, L.lineX - nameHalf) : X(E.mid + bodyU) + 4 - cx;
      L.hitBottom = lines ? L.nameY + block - PAD : L.rowY[7] + L.dot / 2;
    }

    /** The way of the notes in view: from the line they land on to the middle of the right edge's fade. */
    _way() {
      const L = this.L;
      return L.cw - L.lineX - L.fadeR * 0.5;
    }

    /** The scale of time: AHEAD_SEC seconds of music at the starting speed over the notes' way, in every song. */
    _pace() { this.L.px = this._way() / (AHEAD_SEC * REF_SPEED * 1000 / this.msPerWhole); }

    /**
     * The scale of time and the size of the song's dots, D0 at most: the largest that keeps its gap in every step
     * between two notes that the least one (leastDot) fits, and in all but the closest of the song's (closeShare). The
     * closer notes get smaller dots of their own (see _sizeDots): a single run must neither shorten the music in view of
     * the whole song nor make all its dots small.
     */
    _fitTime(D0) {
      const L = this.L;
      L.fadeR = Math.round(clamp(this.width * 0.05, Math.max(24, D0 + 4), 64));
      this._pace();
      const steps = this.steps;
      const least = leastDot(D0);
      let k = 0;
      while (k < steps.length * this.closeShare && this._dotWithin(steps[k] * L.px) < least) k++;
      L.dot = steps.length ? Math.min(D0, this._dotWithin(steps[Math.min(k, steps.length - 1)] * L.px)) : D0;
      L.ringW = Math.max(1.5, L.dot * 0.1);
    }

    /**
     * How large each note's dots are, over a run of notes in played order (as _lineUp): the song's size, or where the note
     * before or after it is nearer than that needs, as large as the nearer one leaves room for.
     */
    _sizeDots(seq) {
      for (let i = 0; i < seq.length; i++) {
        const b = seq[i];
        const after = i + 1 < seq.length ? seq[i + 1].w0 - b.w0 : Infinity;
        b.size = this._sizeFor(Math.min(b.w0 - b.prev, after));
      }
    }

    /** The size of a dot whose nearest neighbour is that far away (W). */
    _sizeFor(step) {
      const { px, dot } = this.L;
      return clamp(this._closeDot(step * px), Math.min(LEAST_DOT, dot), dot);
    }

    /** Where the names' lines go, from y down, and the room names keep from each other. */
    _fitNames(lines, block, y) {
      const L = this.L;
      const c = L.cls;
      L.lines = lines;
      L.nameH = block;
      L.nameY = y;
      L.nameBase = L.nameY + PAD + (L.tight ? c.rise : c.looks[BOLD].head);
      L.pitch = L.tight ? c.row : c.pitch;
      L.nameSpace = Math.round(c.size * 0.6);
      L.nameSep = Math.max(SEP_LEAST, Math.round(c.size * SEP_SHARE));
    }

    /**
     * Which line each note's name goes on, once per size, so that names do not move from line to line while they
     * pass. Along the song, each takes the first line where it keeps clear of the name before it there, also once
     * that one is the next note's (bold) name; and of the name just before it, which stays by the body while its
     * column goes into the holes, so that the note after the next one keeps its name too. A name that can keep clear
     * of the first only, or by no more than a word space, has a line too (it waits behind the next one's, see
     * _drawNames); one that the lines cannot hold has none (-1), and is drawn only as the next note's or the one after
     * it, on a line kept here (alt, see _alts), so that it never changes while drawn. Returns how many lines are used.
     * A loop plays its bars in another order, and gets its own values when it is drawn (_ring); a new layout makes
     * those anew too.
     *
     * All that waiting is for names that stop at the body (L.nameStop), on a large stage. Elsewhere a name is never moved
     * off its column: one without a line keeps its alt clear for the time when it is the next note's or the one after it,
     * and the names behind it take their lines clear of that too.
     */
    _assign(maxLines) {
      const used = this._lineUp(this.bars, maxLines);
      if (maxLines > 1 && this.L.nameStop) this._alts(this.bars);
      this._gives(this.bars);
      this.ringL = null;
      return used;
    }

    /**
     * _assign's pass over a run of notes in the order they are played: the song's bars, or a loop's round after
     * round (_ring). Reads each one's start (w0) and name (lid, out) and writes its line and its alt; returns how
     * many lines are used. Whether a note is named is asked here directly rather than of _labelled, which drawing
     * asks once per column (the tests and the checks count columns by it) and _ring runs inside a frame.
     */
    _lineUp(seq, maxLines) {
      const L = this.L;
      if (L.tight) return this._lineUpTight(seq, maxLines);
      const hw = L.cls.hw;
      const px = L.px;
      const space = L.nameSpace;
      const sep = L.nameSep;
      const hold = L.nameMinX - L.lineX;
      const named = this.names;
      const lastX = Array(maxLines).fill(-Infinity);
      const lastHb = Array(maxLines).fill(0);
      const lastI = Array(maxLines).fill(-2);
      let used = 0;
      for (let i = 0; i < seq.length; i++) {
        const b = seq[i];
        b.line = b.word = -1;
        b.joins = false;
        if (!named && !b.out) continue;
        const x = b.w0 * px;
        b.alt = roomiest(x, lastX, lastHb);
        const hq = hw[QUIET][b.lid];
        let pick = -1;
        for (let tier = 0; tier < 2 && pick < 0; tier++) {
          for (let k = 0; k < maxLines; k++) {
            const d = x - lastX[k];
            if (d < lastHb[k] + hq + (tier ? sep : space)) continue;
            if (!tier && lastI[k] === i - 1 && d < hold + 2 * lastHb[k] + hq + space) continue;
            pick = k;
            break;
          }
        }
        if (pick >= 0) {
          b.line = pick;
          used = Math.max(used, pick + 1);
        }
        const line = pick >= 0 ? pick : b.alt;
        if (pick < 0 && L.nameStop) continue;
        lastX[line] = x;
        lastHb[line] = hw[BOLD][b.lid];
        lastI[line] = i;
      }
      return used;
    }

    /**
     * The places a name can take, moved on by `shift` pixels, where the names and words so far end at `end` (once they
     * are bold), those with the most room before them first; `mate` is the name just before it if that has a word (on
     * tight lines), `name` the names' half widths.
     */
    _places(b, shift, end, mate, name, maxLines) {
      const L = this.L;
      const out = [];
      const add = (line, at, joins) => {
        if (!out.some((o) => o.line === line && o.joins === joins)) out.push({ line, word: at, joins });
      };
      const x = b.w0 * L.px + shift;
      const left = x - name[QUIET][b.lid];
      const reg = L.tight && this.labels[b.lid].reg;
      const word = reg ? x - L.cls.word[QUIET][b.lid] : 0;
      for (const gap of L.tight ? [L.nameSpace, L.nameSep, SEP_TIGHT] : [L.nameSpace, L.nameSep]) {
        const joins = !!mate && !!reg && this.labels[mate.lid].reg === reg && word - end[mate.word] < gap;
        for (let k = joins ? mate.word + 1 : L.tight ? 1 : 0; k < maxLines; k++) {
          if (left - end[k] < gap || (reg && !joins && word - end[k - 1] < gap)) continue;
          add(k, joins ? mate.word : reg ? k - 1 : -1, joins);
        }
        if (L.tight && !reg && left - end[0] >= gap) add(0, -1, false);
      }
      return out;
    }

    /**
     * _lineUp for tight lines (L.tight; only where names go with their columns all the way). They leave no room for the
     * register words between them: a word stands on the line above its name's (b.word), among the names there. Of notes
     * with one word that are too near each other for each to have its own, the first has it and a line goes on from it
     * over the others' names (b.joins), as an octave's line does over the notes of a score; so these need room for their
     * names only. The next note always has its word: the ones before it are gone by then. Names without a word keep off
     * the first line as long as they can, for the words; and where a name finds no room, the one before it moves to
     * another line if that helps.
     */
    _lineUpTight(seq, maxLines) {
      const L = this.L;
      const c = L.cls;
      const wordOf = (b) => this.labels[b.lid].reg;
      const left = (b, w) => b.w0 * L.px - w[QUIET][b.lid];
      const right = (b, w) => b.w0 * L.px + w[BOLD][b.lid];
      const places = (b, end, mate) => this._places(b, 0, end, mate, c.name, maxLines);
      const put = (b, at, end) => {
        b.line = at.line;
        b.word = at.word;
        b.joins = at.joins;
        end[at.line] = right(b, c.name);
        if (at.word >= 0) end[at.word] = right(b, c.word);
      };
      const mateOf = (b) => (b && b.line >= 0 && wordOf(b) ? b : null);
      let end = Array(maxLines).fill(-Infinity);
      let before = end;
      let last = null;
      let first = null;
      let used = 0;
      for (const b of seq) {
        b.line = b.word = -1;
        b.joins = false;
        if (!this.names && !b.out) continue;
        let at = places(b, end, mateOf(last))[0];
        if (!at && last && last.line >= 0) {
          const was = { line: last.line, word: last.word, joins: last.joins };
          for (const other of places(last, before, mateOf(first))) {
            const moved = before.slice();
            put(last, other, moved);
            at = places(b, moved, mateOf(last))[0];
            if (at) { end = moved; used = Math.max(used, last.line + 1); break; }
          }
          if (!at) put(last, was, end);
        }
        before = end.slice();
        if (at) {
          put(b, at, end);
          used = Math.max(used, b.line + 1);
        } else {
          // Its place while it is the next note's or the one after it: where it has the most room.
          const low = wordOf(b) ? 1 : 0;
          const room = (k) => (low ? Math.min(left(b, c.name) - end[k], left(b, c.word) - end[k - 1]) : left(b, c.name) - end[k]);
          b.alt = low;
          for (let k = low + 1; k < maxLines; k++) if (room(k) > room(b.alt)) b.alt = k;
          end[b.alt] = right(b, c.name);
          if (low) end[b.alt - 1] = right(b, c.word);
        }
        first = last;
        last = b;
      }
      return used;
    }

    /**
     * Where names stop at the body, the line a name with no line of its own comes out on, as the one after the next
     * note's: the line the name before it leaves free, where it comes out by the body, unless the names on that line
     * would then be pushed back (away from the body, against the music) further than on the line of the name before
     * it, where this one comes out from behind that name, which then slides into the body before it (see _gives). Over
     * a run of notes in played order, as _lineUp.
     */
    _alts(seq) {
      const L = this.L;
      const hw = L.cls.hw;
      const wall = L.nameMinX;
      const sep = L.nameSep;
      const named = this.names;
      let prev = null;
      for (let i = 0; i < seq.length; i++) {
        const b = seq[i];
        if (!named && !b.out) continue;
        if (b.line < 0 && prev) {
          const own = prev.line >= 0 ? prev.line : prev.alt;
          // As the name before it reaches the holes (this one then out whole): where a column stands, where this one
          // stands on each line, and how far past their columns the names on each line would have to stand. On the
          // line of the one before it, this one comes out as that one slides into the body, both over the step
          // between their notes, so that it stands by the body then; where the step is longer than they take, it is
          // out a while before, behind that one still whole.
          const at = (f) => L.lineX + NEAR_PX + (f.w0 - prev.w0) * L.px;
          const hb = hw[BOLD][b.lid];
          const inStep = (b.prev - b.from) * L.px <= SLIDE_DOTS * L.dot;
          const stand = [0, 0];
          stand[1 - own] = Math.max(at(b), wall + hb);
          stand[own] = Math.max(at(b), inStep ? wall + hb : wall + 2 * hw[BOLD][prev.lid] + sep + hw[QUIET][b.lid]);
          // A name it pushes pushes the one behind it in turn: the push on a line is summed along its queue, up to the
          // first name that stays free (its own column far enough on), behind which nothing moves.
          const push = [0, 0];
          const end = [stand[0] + hb, stand[1] + hb];
          const done = [false, false];
          for (let j = i + 1; j < seq.length && !(done[0] && done[1]); j++) {
            const f = seq[j];
            const x = at(f);
            if (x > L.cw) break;
            if (f.line < 0 || done[f.line]) continue;
            const k = f.line;
            const need = end[k] + sep + hw[QUIET][f.lid] - x;
            if (need <= 0) { done[k] = true; continue; }
            push[k] += need;
            end[k] = x + need + hw[BOLD][f.lid];
          }
          b.alt = push[own] < push[1 - own] ? own : 1 - own;
        }
        prev = b;
      }
    }

    /**
     * Where names stop at the body, the next note's name waits whole there until its column reaches the holes, and
     * goes with it. Where it would then still keep the name behind it on its line waiting (see _drawNames), that one
     * would jump to its own column as it goes: instead it slides into the body and fades on its last few pixels to the
     * holes, just so far (give) that the one behind stands free by then, and that one moves up smoothly behind it. The
     * way it slides on (exit) is SLIDE_DOTS dots, or SLIDE_PER_GIVE times its give where that is longer, and no longer
     * than the step from the note before, so that it stands whole again when it becomes the next one; a name with no
     * line of its own comes out from behind the one before it over that step too, at most SLIDE_DOTS dots (rise). Per
     * note, over a run of notes in played order, as _lineUp: once per layout along the song, and for a loop as it goes
     * round (_ring).
     */
    _gives(seq) {
      const L = this.L;
      const hw = L.cls.hw;
      const wall = L.nameMinX;
      const sep = L.nameSep;
      const named = this.names;
      const most = SLIDE_DOTS * L.dot;
      for (let i = 0; i < seq.length; i++) {
        const b = seq[i];
        const way = (b.w0 - b.prev) * L.px;
        b.give = 0;
        b.exit = Math.max(1, Math.min(most, way));
        // The song's first note has no note one or two before it (both -Infinity, whose difference is no number).
        const step = b.prev - b.from;
        b.rise = Math.max(1, Math.min(most, Number.isFinite(step) ? step * L.px : most));
        if (!L.nameStop || (!named && !b.out)) continue;
        const line = b.line >= 0 ? b.line : b.alt;
        const hb = hw[BOLD][b.lid];
        for (let j = i + 1; j < seq.length; j++) {
          const f = seq[j];
          const ahead = (f.w0 - b.w0) * L.px;
          if (ahead > L.cw) break;
          if ((!named && !f.out) || (f.line >= 0 ? f.line : j === i + 1 ? f.alt : -1) !== line) continue;
          // The name behind on its line, as it stands when b's column reaches the holes.
          const free = Math.max(L.lineX + NEAR_PX + ahead, wall + hw[BOLD][f.lid]) - hw[QUIET][f.lid] - sep;
          b.give = clamp(wall + 2 * hb - free, 0, 2 * hb + sep);
          b.exit = Math.max(1, Math.min(way, Math.max(most, SLIDE_PER_GIVE * b.give)));
          break;
        }
      }
    }

    /**
     * The names' lines and slides for a loop's bars as the loop plays them: after its last note comes its first.
     * Along the song (_assign) the note before the loop's first one is another, and the loop's last one is followed
     * by the bar after the loop, so at every wrap the names by the body would stand off their columns and then jump.
     * Laid out here round after round, until the lines repeat (each name keeps one line in every round), and on over
     * a whole stage ahead of that round, whose values go to its bars (b.ring, with `from` back in the bar's own
     * place). The loop's copies draw with them (_columns, _drawNames); the copy that holds a lead-in, which plays the
     * bars before the loop into it, keeps the song's. Made on the first frame that draws a new range or layout.
     * Returns the share of the loop's names that have to wait for their turn all the same (none where names stop).
     * Where the layout lets them (L.turns), a bar's names have one line in every other round and another in those
     * between (b.ring.odd).
     */
    _ring(range) {
      const L = this.L;
      const bars = this.bars;
      this.ringRange = range;
      this.ringL = L;
      this.joined = NaN;
      for (const b of bars) b.ring = null;
      const i0 = firstFrom(bars, range[0] - EPS);
      const n = firstFrom(bars, range[1] - EPS) - i0;
      const len = range[1] - range[0];
      if (n < 1 || len < EPS) return 0;
      const rounds = RING_SETTLE + Math.ceil(L.cw / (len * L.px)) + 1;
      const seq = new Array(rounds * n);
      for (let r = 0, k = 0; r < rounds; r++) {
        for (let j = 0; j < n; j++, k++) {
          const b = bars[i0 + j];
          seq[k] = { of: b, lid: b.lid, out: b.out, w0: b.w0 + r * len, prev: -Infinity, from: -Infinity, line: -1, alt: 0, word: -1, joins: false, give: 0, exit: 1, rise: 1, size: 0 };
        }
      }
      for (let k = 1; k < seq.length; k++) {
        seq[k].prev = seq[k - 1].w0;
        seq[k].from = seq[k - 1].prev;
      }
      this._lineUp(seq, L.lines);
      // The first round laid out as the one before it: every later one is the same. A loop whose lines never settle
      // (they would have to alternate between rounds) takes its last settling round's, and at its wrap a name may
      // wait behind another for a moment.
      let settled = RING_SETTLE - 1;
      let waiting = 1;
      for (let r = 1; r < RING_SETTLE; r++) {
        let same = true;
        for (let j = 0; j < n && same; j++) same = seq[r * n + j].line === seq[(r - 1) * n + j].line;
        if (same) { settled = r; waiting = 0; break; }
      }
      let labelled = 0;
      for (let j = 0; j < n; j++) {
        if (!this._labelled(seq[j])) continue;
        labelled++;
        if (seq[settled * n + j].line < 0) waiting++;
      }
      const closes = (rounds) => this._closeRing(seq.slice(settled * n, (settled + rounds) * n), rounds * len * L.px);
      let turns = 1;
      if (L.nameStop || (waiting && closes(1))) waiting = 0;
      else if (waiting && L.turns && closes(2)) {
        waiting = 0;
        turns = 2;
      }
      // Every round takes those lines, or every other one.
      for (let k = 0; k < seq.length; k++) {
        const like = seq[(settled + (turns > 1 ? Math.abs(Math.floor(k / n) - settled) % 2 : 0)) * n + (k % n)];
        seq[k].line = like.line;
        seq[k].alt = like.alt;
      }
      if (L.lines > 1 && L.nameStop) this._alts(seq);
      this._gives(seq);
      this._sizeDots(seq);
      for (let j = 0; j < n; j++) {
        const s = seq[settled * n + j];
        bars[i0 + j].ring = { line: s.line, alt: s.alt, word: s.word, joins: s.joins, give: s.give, exit: s.exit, rise: s.rise, size: s.size, sizes: s.sizes, from: s.from - settled * len, odd: null };
        if (turns < 2) continue;
        const { line, alt, word, joins } = seq[(settled + 1) * n + j];
        bars[i0 + j].ring.odd = { ...bars[i0 + j].ring, line, alt, word, joins };
      }
      return labelled ? Math.min(1, waiting / labelled) : 0;
    }

    /**
     * Played into from before it (leadCopyOf), a loop has its first round on the song's lines, and a name of the next one
     * (`turn`) could have to wait for one of those, once. Any two of the loop's lines can change places in all rounds
     * alike, but for tight ones; so the one that begins first goes where the song's names end first. Where that does not
     * help, the first round is on the loop's lines too, if those go on from the names before it.
     */
    _joinRing(turn, range) {
      const L = this.L;
      this.joined = turn;
      this.leadRing = false;
      const run = this.bars.filter((b) => b.ring && this._labelled(b));
      if (L.nameStop || !L.lines || !run.length) return;
      const name = L.tight ? L.cls.name : L.cls.hw;
      const least = L.tight ? SEP_TIGHT : L.nameSep;
      const regOf = (b) => (L.tight ? this.labels[b.lid].reg : '');
      // Where the names and words of the loop's round `t` begin on each line, `shift` pixels on.
      const opens = (t, shift) => {
        const open = Array(L.lines).fill(Infinity);
        const add = (row, x) => { open[row] = Math.min(open[row], x + shift); };
        for (const b of run) {
          const o = (t & 1 && b.ring.odd) || b.ring;
          if (o.line < 0) continue;
          add(o.line, b.w0 * L.px - name[QUIET][b.lid]);
          if (regOf(b) && !o.joins) add(o.word, b.w0 * L.px - L.cls.word[QUIET][b.lid]);
        }
        return open;
      };
      // Where those of the song's names before `w` end.
      const endsBefore = (w) => {
        const end = Array(L.lines).fill(-Infinity);
        end.last = null;
        for (const b of this.bars) {
          if (b.w0 >= w - EPS) break;
          if (!this._labelled(b)) continue;
          const x = b.w0 * L.px;
          end[b.line >= 0 ? b.line : b.alt] = x + name[BOLD][b.lid];
          if (regOf(b) && b.line >= 0) end[b.word] = x + L.cls.word[BOLD][b.lid];
          end.last = b;
        }
        return end;
      };
      // A first name that shares the word before it needs that one there.
      const head = run[0];
      const fits = (end, open) => end.every((x, row) => x + least <= open[row]) &&
        (!head.ring.joins || (!!end.last && regOf(end.last) === regOf(head) && end.last.word === head.ring.word));
      const end = endsBefore(range[1]);
      const open = opens(turn, (range[1] - range[0]) * L.px);
      if (fits(end, open)) return;
      if (!L.tight) {
        const rows = open.map((x, row) => row);
        const byEnd = rows.slice().sort((a, b) => end[a] - end[b]);
        const to = [];
        rows.sort((a, b) => (open[a] === open[b] ? a - b : open[a] - open[b])).forEach((row, k) => { to[row] = byEnd[k]; });
        if (rows.every((row) => end[to[row]] + least <= open[row])) {
          for (const b of run) for (const o of [b.ring, b.ring.odd]) if (o && o.line >= 0) o.line = to[o.line];
          return;
        }
      }
      this.leadRing = fits(endsBefore(range[0]), opens(turn - 1, 0));
    }

    /**
     * Lines for a round of a loop, `len` pixels long, that every round can take: no name waits, neither within it nor
     * where its first names follow its last ones. _lineUp gives each name the first line that is free, which may leave
     * none, or another one than in the round before, for a name after the wrap; here one that finds none has the names
     * before it moved to other lines, the nearest first. Looked for from the notes with the most room before them (few
     * names reach over the start of such a round), and given up after so many steps (RING_STEPS): a loop may need more
     * lines than there are. Returns whether there are such lines; if not, or if its own will do, the round keeps those.
     */
    _closeRing(round, len) {
      const L = this.L;
      const names = round.filter((b) => this._labelled(b));
      const m = names.length;
      if (!m || !L.lines) return !m;
      const name = L.tight ? L.cls.name : L.cls.hw;
      const least = L.tight ? SEP_TIGHT : L.nameSep;
      const left = (b, w) => b.w0 * L.px - w[QUIET][b.lid];
      const right = (b, w) => b.w0 * L.px + w[BOLD][b.lid];
      // Its own lines need only keep clear of each other over the wrap.
      const ends = Array(L.lines).fill(-Infinity);
      const opens = Array(L.lines).fill(Infinity);
      const add = (row, b, w) => {
        ends[row] = right(b, w);
        opens[row] = Math.min(opens[row], left(b, w) + len);
      };
      if (!names[0].joins && names.every((b) => b.line >= 0)) {
        for (const b of names) {
          add(b.line, b, name);
          if (L.tight && b.word >= 0) add(b.word, b, L.cls.word);
        }
        if (ends.every((x, row) => x + least <= opens[row])) return true;
      }
      const roomBefore = names.map((b, i) => left(b, name) + (i ? 0 : len) - right(names[(i || m) - 1], name));
      const starts = names.map((b, i) => i).sort((i, j) => roomBefore[j] - roomBefore[i] || i - j).slice(0, RING_STARTS);
      for (const start of starts) {
        const run = names.map((b, i) => names[(start + i) % m]);
        // Those from the round's own start on come after the others, a round later.
        const later = (i) => (start + i < m ? 0 : len);
        const taken = [];
        let steps = 0;
        // `end`: where the names and words on each line end so far; `open`: where the first of them begins, a round
        // later, which the last ones must keep clear of.
        const settle = (i, end, open, mate) => {
          if (i === m) return true;
          const b = run[i];
          for (const at of this._places(b, later(i), end, mate, name, L.lines)) {
            if (++steps > m + RING_STEPS) return false;
            const after = end.slice();
            const first = open.slice();
            const take = (row, w) => {
              after[row] = right(b, w) + later(i);
              if (first[row] === Infinity) first[row] = left(b, w) + later(i) + len;
              return after[row] + least <= first[row];
            };
            if (!take(at.line, name) || (at.word >= 0 && !take(at.word, L.cls.word))) continue;
            taken[i] = at;
            if (settle(i + 1, after, first, L.tight && this.labels[b.lid].reg ? { lid: b.lid, word: at.word } : null)) return true;
          }
          return false;
        };
        if (!settle(0, Array(L.lines).fill(-Infinity), Array(L.lines).fill(Infinity), null)) continue;
        run.forEach((b, i) => { b.line = taken[i].line; b.word = taken[i].word; b.joins = taken[i].joins; });
        return true;
      }
      return false;
    }

    /**
     * The names' font at one size, with every name of the song measured in it: in each look (the next note's, bold
     * and NEXT_GROW times larger, and the later ones') its half width and where to draw it so that its ink is
     * centred, and the look's height with room for a register word above the name. Kept per song (load() clears
     * them), so that laying the view out again measures nothing.
     */
    _fontClass(sz) {
      let c = this.fontCache.get(sz);
      if (c) return c;
      const g = this.ctx;
      const hasReg = this.labels.some((lab) => lab.reg && (this.names || lab.out));
      c = { size: sz, looks: [], hw: [[], []], name: [[], []], word: [[], []] };
      for (const v of [BOLD, QUIET]) {
        const wordPx = v === BOLD ? Math.round(sz * NEXT_GROW) : sz;
        const regPx = Math.round(wordPx * REG_SHARE);
        const look = { word: (v === BOLD ? '750 ' : '600 ') + wordPx + 'px ' + FONT, reg: '650 ' + regPx + 'px ' + FONT, wx: [], rx: [] };
        g.font = look.word;
        let wa = g.measureText('H').actualBoundingBoxAscent || wordPx * 0.7;
        let wd = 0;
        let ra = 0;
        let rd = 0;
        for (const lab of this.labels) {
          g.font = look.word;
          const mw = g.measureText(lab.name);
          wa = Math.max(wa, mw.actualBoundingBoxAscent);
          wd = Math.max(wd, mw.actualBoundingBoxDescent);
          // Drawn from x, the ink runs from x - left to x + right: drawn from -(right - left) / 2, it is centred on 0.
          look.wx.push(-(mw.actualBoundingBoxRight - mw.actualBoundingBoxLeft) / 2);
          let half = (mw.actualBoundingBoxLeft + mw.actualBoundingBoxRight) / 2;
          c.name[v].push(half);
          c.word[v].push(0);
          if (lab.reg) {
            g.font = look.reg;
            const mr = g.measureText(lab.reg);
            ra = Math.max(ra, mr.actualBoundingBoxAscent);
            rd = Math.max(rd, mr.actualBoundingBoxDescent);
            look.rx.push(-(mr.actualBoundingBoxRight - mr.actualBoundingBoxLeft) / 2);
            c.word[v][c.word[v].length - 1] = (mr.actualBoundingBoxLeft + mr.actualBoundingBoxRight) / 2;
            half = Math.max(half, c.word[v][c.word[v].length - 1]);
          } else {
            look.rx.push(0);
          }
          c.hw[v].push(half);
        }
        // From the label's top: the register word's baseline, the name's, and the label's height. Every label of the
        // song keeps the register word's room, so that the names of a line share one baseline.
        const regH = hasReg ? Math.ceil(ra) + Math.ceil(rd) + Math.max(1, Math.round(regPx * 0.15)) : 0;
        look.regBase = Math.ceil(ra);
        look.regH = regH;
        look.head = regH + Math.ceil(wa);
        look.h = look.head + Math.ceil(wd);
        c.looks.push(look);
      }
      // From one line of names to the next, and the same for tight ones: how far the first one's letters rise, how tall
      // they are, and from line to line.
      const lead = Math.max(2, Math.round(sz * 0.2));
      c.pitch = c.looks[BOLD].h + lead;
      c.rise = c.looks[BOLD].head - c.looks[BOLD].regH;
      c.bare = c.looks[BOLD].h - c.looks[BOLD].regH;
      c.row = c.bare + lead;
      this.fontCache.set(sz, c);
      return c;
    }

    /** Where the listening chip may go: from y, to y, at the top (0) or the bottom (1) of that, and how far left. */
    _chipSpots(clear) {
      const L = this.L;
      const left = L.cx + L.bodyRight + clear;
      const spots = [
        [L.m, L.cy + L.rowY[0] - L.dot / 2 - clear, 0, left],
        [L.cy + L.hitBottom + clear, this.height - L.m, 1, left]
      ];
      if (L.band) spots.push([L.cy + L.rowY[L.band[0]] + L.dot / 2 + clear, L.cy + L.rowY[L.band[1]] - L.dot / 2 - clear, 0.5, left]);
      return spots;
    }

    /**
     * Where a message of the app may stand over this view, on the screen: beside the recorder's head, above the thumb's
     * row. Null where that is too small, where the listening chip may be, and on the other instruments.
     */
    messageRoom() {
      const L = this.L;
      if (!this.visible || !L || !this.rec || !this.chip.hidden) return null;
      const box = this.box.getBoundingClientRect();
      const left = L.cx + L.bodyRight + 8;
      const height = L.cy + L.rowY[0] - L.dot / 2 - 2 * L.m;
      const width = this.width - L.m - left;
      return height < MESSAGE_ROOM[1] || width < MESSAGE_ROOM[0] ? null : { x: box.left + left + width / 2, y: box.top + L.m, width };
    }

    /**
     * The listening chip goes where the rows, the names and the recorder leave room, right of the body: above the
     * thumb's row, below the names or in the empty band between rows 6 and 7 (the lower joint), in its usual look,
     * stacked (narrow) or on one line (low), measured as it is drawn. Only where none of these fits does it sit top
     * right with every row ending before it (never only some: a column missing a dot reads as another fingering);
     * the columns and their taps then end there too.
     */
    _placeChip() {
      const L = this.L;
      const chip = this.chip;
      L.cutX = L.cw;
      if (chip.hidden) return;
      const st = chip.style;
      const m = L.m;
      const right = this.width - m;
      const spots = this._chipSpots(CHIP_CLEAR);
      // Beside the notes' beginning, at the far end from the instrument.
      st[this.inst.left ? 'left' : 'right'] = m + 'px';
      st.bottom = '';
      // Measured with about the widest note it shows, so that no heard note widens it (leftwards: it is pinned on
      // the right) into the recorder or past the rows' end.
      const shown = this.chipNote.textContent;
      this.chipNote.textContent = CHIP_WIDEST;
      let least = null;
      let top = -1;
      for (const look of CHIP_LOOKS) {
        chip.className = look ? 'flow-heard ' + look : 'flow-heard';
        const w = chip.offsetWidth;
        const h = chip.offsetHeight;
        if (h <= this.height - 2 * m && (!least || w < least.w)) least = { look, w };
        const spot = spots.find(([a, b, , left]) => b - a >= h && right - w >= left);
        // At the top, at the bottom, or in the middle of the band.
        if (spot) { top = Math.round(spot[0] + (spot[1] - spot[0] - h) * spot[2]); break; }
      }
      if (top < 0) {
        const last = least || { look: 'compact', w: 0 };
        chip.className = last.look ? 'flow-heard ' + last.look : 'flow-heard';
        if (!least) last.w = chip.offsetWidth;
        top = m;
        L.cutX = Math.max(L.lineX + L.dot, this.width - m - last.w - 12 - L.cx);
      }
      st.top = top + 'px';
      this.chipNote.textContent = shown;
    }

    /** Throws away everything drawn with the old colours or sizes. */
    _restyle() {
      if (!this.L || !this.color || !this.width) return;
      this._paintSprites();
      this._paintFade();
    }

    /**
     * Draws every name of the song in both its looks onto one sprite sheet at the screen's pixel density, so that a
     * frame only copies pixels and every glyph stays whole: the next column's in bold ink, the later ones' in the
     * muted grey, a note out of the recorder's range in the warning colour. A register word goes on a small line
     * above its name, both centred on the column.
     */
    _paintSprites() {
      const { L, color: C, dpr } = this;
      const c = L.cls;
      const jobs = [];
      for (let i = 0; i < this.labels.length; i++) {
        const lab = this.labels[i];
        lab.spr = [];
        if (this._labelled(lab)) for (const v of [BOLD, QUIET]) jobs.push({ lab, i, v });
      }
      // Shelf packing in device pixels.
      const maxW = 2048;
      let x = 0;
      let y = 0;
      let row = 0;
      let width = 1;
      for (const j of jobs) {
        j.hw = c.hw[j.v][j.i];
        j.sw = Math.ceil((2 * j.hw + 2 * PAD) * dpr);
        j.sh = Math.ceil((c.looks[j.v].h + 2 * PAD) * dpr);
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
        const lab = j.lab;
        const look = c.looks[j.v];
        const mid = PAD + j.hw;
        // In a mirrored view (see _along) the names are written in a mirror, round their middle, to be read there.
        if (this.inst.left) g.setTransform(-dpr, 0, 0, dpr, j.sx + 2 * mid * dpr, j.sy);
        else g.setTransform(dpr, 0, 0, dpr, j.sx, j.sy);
        g.fillStyle = lab.out ? C.warn : lab.bass ? C.left : j.v === BOLD ? C.ink : C.muted;
        if (lab.reg) {
          g.font = look.reg;
          g.fillText(lab.reg, mid + look.rx[j.i], PAD + look.regBase);
        }
        g.font = look.word;
        g.fillText(lab.name, mid + look.wx[j.i], PAD + look.head);
        lab.spr[j.v] = { sx: j.sx, sy: j.sy, sw: j.sw, sh: j.sh, w: j.sw / dpr, h: j.sh / dpr, hw: j.hw };
      }
      this.painted = this.labels;
    }

    /** A strip that fades the rows out at the stage's right edge; made per layout, drawn each frame. */
    _paintFade() {
      const c = this.fade;
      c.width = Math.max(1, Math.ceil(this.L.fadeR * this.dpr));
      c.height = 1;
      const g = c.getContext('2d');
      const grad = g.createLinearGradient(0, 0, c.width, 0);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, '#000');
      g.fillStyle = grad;
      g.fillRect(0, 0, c.width, 1);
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
        if (this._skipVsync(now)) { again = true; return; }
        const dt = this.last ? clamp((now - this.last) / 1000, 0, 1) : 0;
        this.last = now;
        // Let the player report what became audible first, so a loop wrap is known before the position is read.
        if (this.player.playing) this.player.frame();
        this._advance(dt);
        if (this.flashBar && (this.flashAge += dt) >= FLASH_SEC) this.flashBar = null;
        if (this.okAge < OK_SEC) this.okAge += dt;
        if (this.appear < APPEAR_SEC) this.appear += dt;
        this._age(dt);
        this.draw();
        again = this.player.playing || !!this.drag || !!this.flashBar || this.okAge < OK_SEC || this.off !== 0 || this.appear < APPEAR_SEC || this._alive();
      } finally {
        // Exactly one loop: whatever happened in this frame, at most one next frame is asked for, here.
        this.raf = this.visible && (again || this.kicked) ? requestAnimationFrame(this._tick) : 0;
      }
    }

    /** What a view of its own moves by itself (sparks, a string), and whether any of it still moves. */
    _age() {}
    _alive() { return false; }

    /**
     * On a display faster than about 105 Hz (six of the last eight vsyncs) a playing view is drawn on every other
     * vsync. A drawn frame costs the same canvas commit whatever moved, and the extra frames only halve steps that
     * a 60 Hz screen shows anyway. The position still comes from the audio clock on every drawn frame, and `last`
     * stays on the drawn frame, so the glide and the brightening keep their timing. The loop itself runs on every
     * vsync, so that the gaps measured here are the display's (never its own halving) and the app's loop keeps
     * taking the player's events. A press or drag, a glide and a stop draw on every vsync.
     */
    _skipVsync(now) {
      const gap = this.vsyncAt ? now - this.vsyncAt : 0;
      this.vsyncAt = now;
      if (gap > 0 && gap < 100) {
        // The count is kept as the gaps come in, so that a frame reads no list of times.
        const k = this.gapAt;
        const fast = gap < this.fastVsyncMs ? 1 : 0;
        this.fastN += fast - this.fastGaps[k];
        this.fastGaps[k] = fast;
        this.gapAt = (k + 1) & 7;
        if (this.gapN < 8) this.gapN++;
      }
      this.skipped = !this.skipped && this.gapN >= 8 && this.fastN >= 6 && this.player.playing && !this.drag && this.off === 0 && this.last > 0;
      return this.skipped;
    }

    _advance(dt) {
      const p = this.player;
      const heard = this.heard = p.heard(this.heardBox);
      // Every start has a short lead before its first note is heard, which the player reports as counting.
      // Without a count-in bar that is no count: the picture holds at the start, so the note at the holes stays
      // the one shown (and its fingering) instead of stepping back for a moment.
      const lead = heard.counting && !p.withCountIn;
      const counting = heard.counting && !lead;
      const countStart = counting && !this.counting;
      this.counting = counting;
      const w = lead ? Math.max(heard.w, heard.startW) : heard.w;
      const before = this.target + this.off;
      const wrapped = p.loopCount !== this.loops;
      if (p.loopCount > this.loops) this.turn += p.loopCount - this.loops;
      this.loops = p.loopCount;
      const steady = p.playing && this.wasPlaying && !lead;
      this.wasPlaying = p.playing;
      if (this.drag && this.drag.moved) {
        this.target = this.drag.w;
        this.off = 0;
        return;
      }
      // Just shown or loaded: the notes are where the music is, from the first frame.
      if (this.fresh) {
        this.fresh = false;
        this.target = w;
        this.off = 0;
        return;
      }
      // A start with a count-in puts the music a bar before the note it starts from. The columns appear there and
      // fade in, rather than gliding a bar to the right against the flow; then they close in on the holes with the
      // count.
      if (countStart) {
        this.target = w;
        this.off = 0;
        this.appear = 0;
        return;
      }
      this.off *= Math.exp(-dt / GLIDE_SEC);
      // The glide ends exactly, so that the loop can stop.
      if (Math.abs(this.off) * this.L.px < NEAR_PX) this.off = 0;
      if (steady) {
        const guess = this.target + dt * heard.rate;
        const late = w - guess;
        if (Math.abs(late) < heard.rate * 0.08) { this.target = guess + late * 0.15; return; }
        // The loop is drawn as an endless strip, so jumping back by its length shows the same picture.
        if (wrapped) { this.target = w; return; }
      }
      if (Math.abs(w - this.target) < EPS) return;
      this.target = w;
      const most = this._span() * 0.4 / this.L.px;
      this.off = clamp(before - w, -most, most);
    }

    /** The view's length along the notes' way, in pixels. */
    _span() { return this.width; }

    /**
     * A note starts: with effects on, its holes brighten for a moment, for notes long enough to see it end.
     * `kind` 'ok' (the microphone heard the note) is feedback rather than decoration: its holes glow green, also
     * with effects off.
     */
    strike(index, kind) {
      if (!this.visible || !this.L) return;
      const b = this.bars.find((x) => x.index === index);
      if (kind === 'ok') { this.okBar = b || null; this.okAge = 0; this.kick(); return; }
      if (!this.effects) return;
      if (!b || !b.fingering || (b.w1 - b.w0) * this.msPerWhole / 1000 / (this.player.speed || 1) < FLASH_MIN) return;
      this.flashBar = b;
      this.flashAge = 0;
      this.kick();
    }

    /**
     * The copies of the song to draw as [offset, from, to]: the song once, or the looped bars one after another
     * as often as they fit. Earlier rounds appear only once they have been played; a first round reached from
     * before the loop (see leadCopyOf) keeps the bars that led into it. The list is kept and only made anew
     * when the copies in view change.
     */
    strips(left, right) {
      const p = this.player;
      // A drag shows the whole song; a press that has not moved keeps the loop, so that a tap lands on the copy
      // it was aimed at.
      if (!p.loop.on || (this.drag && this.drag.moved)) return WHOLE;
      const range = loopRangeOf(this);
      const a = range[0];
      const b = range[1];
      const len = b - a;
      const inside = p.playing || (p.pos >= a - EPS && p.pos < b - EPS);
      if (!inside || len < EPS) return WHOLE;
      let first = p.playing && p.loopCount > 0 ? Math.max(-8, Math.floor((left - a) / len)) : 0;
      let lead = leadCopyOf(this, range);
      if (lead !== null) {
        // No copies before the one with the lead-in: those rounds were never played. Once it has passed out of
        // view, the loop is an ordinary one again.
        first = Math.max(lead, -8, Math.floor((left - a) / len));
        if (first > lead) { this.leadRange = null; lead = null; }
      }
      const last = Math.min(40, Math.floor((right - a) / len));
      const k0 = Math.min(0, first);
      const k1 = Math.max(0, last);
      const kept = this.stripList;
      if (kept && kept.k0 === k0 && kept.k1 === k1 && kept.range === range && kept.lead === lead) return kept;
      const out = [];
      for (let k = k0; k <= k1; k++) out.push([k * len, k === lead ? -Infinity : a, b]);
      out.k0 = k0;
      out.k1 = k1;
      out.range = range;
      out.lead = lead;
      this.stripList = out;
      return out;
    }

    draw() {
      if (!this.L || !this.color || !this.width) return;
      this._fitLoop();
      const { ctx, L, color: C } = this;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      const pos = this.target + this.off;
      const left = pos - NEAR_PX / L.px;
      // Up to the rows' end (the right edge, or the listening chip where it has no room of its own): the last column
      // in view may stand half beyond it.
      const right = pos + (L.cutX - L.lineX + L.dot / 2) / L.px;
      const strips = this.strips(left, right);
      if (strips !== WHOLE) {
        if (strips.range !== this.ringRange || this.ringL !== L) this._ring(strips.range);
        if (strips.lead === 0 && this.turn + 1 !== this.joined) this._joinRing(this.turn + 1, strips.range);
      }
      const F = this._find(pos, strips, this.F);
      this.active = F.active;
      this._drawCount();
      ctx.clearRect(0, 0, L.cw, L.ch);
      this._columns(pos, strips, left, right, F);
      this._drawGuides();
      // The columns (not the rows' guides) fade in after a start with a count-in.
      this.fadeIn = this.appear < APPEAR_SEC ? this.appear / APPEAR_SEC : 1;
      this._drawUnder(strips, F);
      if (this.fadeIn < 1) ctx.globalAlpha = this.fadeIn;
      this._drawDots();
      ctx.globalAlpha = 1;
      if (L.lines && this.painted === this.labels) this._drawNames();
      this._drawGlow();
      this._fadeEdge();
      this._press(strips, F);
      this._speak(F);
    }

    /** What a view of its own draws under the notes: on the recorder's canvas there is nothing but them. */
    _drawUnder() {}

    /** Says the note at the holes to a screen reader, once per note. */
    _speak(F) {
      if (F.active === this.spoken) return;
      this.spoken = F.active;
      if (F.active) this.live.textContent = (F.active.reg ? F.active.reg + ' ' : '') + F.active.name;
    }

    /** How near to a note's start (in W) the picture counts as being at it: NEAR_PX, and the float's slack. */
    _tol() {
      return EPS * 10 + NEAR_PX / this.L.px;
    }

    /**
     * Finds the note sounding at the holes (active) and the next one to land, across the loop copies. While
     * counting in, or stopped before the song, nothing sounds and the first note to play comes next; stopped
     * before the song, its column waits on the holes.
     */
    _find(pos, strips, out) {
      const bars = this.bars;
      const p = this.player;
      const counting = this.counting && p.playing;
      const tol = this._tol();
      out.counting = counting;
      out.startW = counting ? this.heard.startW : -Infinity;
      out.cur = null;
      out.next = null;
      out.active = null;
      let curAt = -Infinity;
      let curEnd = -Infinity;
      let nextAt = Infinity;
      if (counting || (!p.playing && p.cursor < 0 && !(this.drag && this.drag.moved))) {
        // Stopped, the next note is looked up where the picture comes to rest, so that it does not change while
        // the picture glides back to the start.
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
      out.nextAt = nextAt;
      return out;
    }

    /**
     * The recorder: the sounding note's fingering, none in a rest, the count-in or before the song, and none for a
     * note out of its range rather than one that looks real. It follows the target rather than the gliding
     * picture, so that a step shows at once; the picture takes over within NEAR_PX of it, where both find the same
     * note. The SVG is touched only when this changes.
     */
    _press(strips, F) {
      const T = Math.abs(this.off) * this.L.px > NEAR_PX ? this._find(this.target, strips, this.G) : F;
      const shown = T.active ? T.active.fingering : null;
      if (shown === this.recShown) return;
      this.recShown = shown;
      this._show(shown);
    }

    /** Shows what plays the sounding note on the instrument, or nothing (null). */
    _show(fingering) {
      this.rec.setFingering(fingering);
    }

    /** The top of a column, for taps: the thumb's row where the note closes the thumb's hole, whose dot is part of it. */
    _topRow(b) {
      return b.fingering && b.fingering[0] !== 'o' ? 0 : 1;
    }

    /**
     * The columns in view, once, for the passes below: each note's x on the holes' line (where it is at its onset),
     * its part and whether its name goes as the loop plays it (a loop's copy other than one with a lead-in, see
     * _ring). Fills the hit list for taps.
     */
    _columns(pos, strips, left, right, F) {
      const { L, bars } = this;
      const px = L.px;
      const lx = L.lineX;
      const tol = this._tol();
      const hits = this.hits;
      const pool = this.hitPool;
      let n = 0;
      this.iNext = -1;
      for (let s = 0; s < strips.length; s++) {
        const shift = strips[s][0];
        const from = strips[s][1];
        const to = strips[s][2];
        // 1 or 2: the loop's values for even or for odd rounds (_laid); 0: the song's, for a copy with a lead-in, whose
        // bars before the loop have no others.
        const ring = strips !== WHOLE && (from !== -Infinity || this.leadRing) ? 1 + ((this.turn + strips.k0 + s) & 1) : 0;
        for (let i = firstFrom(bars, Math.max(from, left - shift) - EPS); i < bars.length; i++) {
          const b = bars[i];
          if (b.w0 < from - EPS) continue;
          const w0 = b.w0 + shift;
          if (b.w0 >= to - EPS || w0 > right) break;
          let kind = LATER;
          if (b === F.next && Math.abs(w0 - F.nextAt) < EPS) kind = NEXT;
          else if (w0 <= pos + tol) kind = GONE;
          else if (F.counting && w0 < F.startW - EPS) kind = EARLY;
          if (kind === GONE || kind === EARLY) continue;
          if (n === this.pKind.length) this._grow();
          const x = lx + (w0 - pos) * px;
          this.pBar[n] = b;
          this.pX[n] = x;
          this.pKind[n] = kind;
          this.pRing[n] = ring;
          if (kind === NEXT) this.iNext = n;
          const hit = pool[n] || (pool[n] = { index: 0, x0: 0, x1: 0, y0: 0, y1: 0 });
          const r = this._laid(n).size / 2;
          hit.index = b.index;
          hit.x0 = x - r - 2;
          hit.x1 = x + r + 2;
          hit.y0 = L.rowY[this._topRow(b)] - r;
          hit.y1 = L.hitBottom;
          hits[n] = hit;
          n++;
        }
      }
      hits.length = n;
      this.nCols = n;
    }

    /** What a layout has worked out for the k-th column in view: its bar's own values, or those of the loop that plays it. */
    _laid(k) {
      const b = this.pBar[k];
      return this.pRing[k] && b.ring ? (this.pRing[k] > 1 && b.ring.odd) || b.ring : b;
    }

    _grow() {
      const n = this.pKind.length * 2;
      const x = new Float64Array(n);
      const kind = new Uint8Array(n);
      const ring = new Uint8Array(n);
      x.set(this.pX);
      kind.set(this.pKind);
      ring.set(this.pRing);
      this.pX = x;
      this.pKind = kind;
      this.pRing = ring;
    }

    /** The rows' guides: one device pixel thin and faint, from the body to the right edge. */
    _drawGuides() {
      const { ctx, L, color: C, dpr } = this;
      ctx.beginPath();
      for (let i = 0; i < L.rowY.length; i++) {
        const y = Math.round(L.rowY[i] * dpr - 0.5) / dpr;
        ctx.rect(L.guideX[i], y, L.cutX - L.guideX[i], 1 / dpr);
      }
      ctx.fillStyle = C.sep;
      ctx.fill();
    }

    /**
     * The dots: one for every hole a note closes, in its row. Later columns first, softer, then the next one at
     * full strength; each pass fills its whole dots as one path and draws its half-filled ones (_halfDots) in the
     * same colour.
     */
    _drawDots() {
      const { ctx, L, color: C } = this;
      const n = this.nCols;
      for (let pass = 0; pass < 2; pass++) {
        const kind = pass ? NEXT : LATER;
        let whole = false;
        let half = false;
        ctx.beginPath();
        for (let k = 0; k < n; k++) {
          if (this.pKind[k] !== kind) continue;
          const f = this.pBar[k].fingering;
          if (!f) continue;
          const dx = this.pX[k] - L.lineX;
          const r = this._laid(k).size / 2;
          const cut = L.cutX + r;
          for (let i = 0; i < 8; i++) {
            const st = f[i];
            if (st === 'o') continue;
            if (st === 'h') { half = true; continue; }
            const x = L.holeX[i] + dx;
            if (x > cut) continue;
            ctx.moveTo(x + r, L.rowY[i]);
            ctx.arc(x, L.rowY[i], r, 0, TAU);
            whole = true;
          }
        }
        const color = pass ? C.hole : C.soft;
        if (whole) { ctx.fillStyle = color; ctx.fill(); }
        if (half) this._halfDots(kind, color);
      }
    }

    /**
     * Half-closed holes (a pinched thumb, or only the larger circle of a double hole), drawn as the fingering chart
     * (BF.recorder.mini) draws them: the whole circle as a thin outline, its lower half filled. In the column's line
     * like every other dot.
     */
    _halfDots(kind, color) {
      const { ctx, L } = this;
      const n = this.nCols;
      const lw = L.ringW;
      for (let part = 0; part < 2; part++) {
        ctx.beginPath();
        for (let k = 0; k < n; k++) {
          if (this.pKind[k] !== kind) continue;
          const f = this.pBar[k].fingering;
          if (!f) continue;
          const dx = this.pX[k] - L.lineX;
          const rr = (this._laid(k).size - lw) / 2;
          const cut = L.cutX + rr;
          for (let i = 0; i < 8; i++) {
            if (f[i] !== 'h') continue;
            const x = L.holeX[i] + dx;
            if (x > cut) continue;
            ctx.moveTo(x + rr, L.rowY[i]);
            // The outline whole, then from the right through the bottom to the left: the lower half.
            ctx.arc(x, L.rowY[i], rr, 0, part ? Math.PI : TAU);
            if (part) ctx.closePath();
          }
        }
        if (part) { ctx.fillStyle = color; ctx.fill(); } else { ctx.lineWidth = lw; ctx.strokeStyle = color; ctx.stroke(); }
      }
    }

    /**
     * Names under the columns, each centred on its own, on the line _assign gave it; each keeps its line while it is
     * drawn. The next note's name is always there, in bold. Where names do not stop at the body (L.nameStop) that is all:
     * one that has no room behind the name before it shows when that one has gone, and none is ever moved.
     *
     * Where they do, the one after the next note's is always there too: by the body the two wait whole right of it
     * while their columns go into the holes, so that they can be read even in a fast run, where the next column is
     * never far from them. A name that comes up to the one before it on its line waits behind it, a word space
     * (L.nameSep) away, rather than giving way: one that went and came back would seem to blink. So that it never
     * jumps when that one goes, the next note's name slides into the body as far as it must on its last pixels (see
     * _gives), and a name with no line of its own (only the next note's and the one after it are drawn, on a line kept
     * for them, see _assign) comes out from behind the name before it as it becomes the one after the next; both only
     * while the music moves (stopped, they stand whole), and both fade by what is left in view, so that no sliver of a
     * glyph shows at the body or behind a name. Every name keeps the bold name's room on its right and waits by the
     * body where the bold one would, so that nothing moves when the one after the next becomes the next. A column
     * drawn as the loop plays it takes its bar's ring values (_ring).
     */
    _drawNames() {
      const L = this.L;
      if (L.tight) { this._drawTight(); return; }
      const c = L.cls;
      const n = this.nCols;
      const ends = this.nameEnds;
      const wall = L.nameMinX;
      const sep = L.nameSep;
      ends.fill(wall - sep);
      const moving = this.player.playing || this.off !== 0 || !!(this.drag && this.drag.moved);
      for (let k = 0; k < n; k++) {
        const b = this.pBar[k];
        if (!this._labelled(b)) continue;
        const o = this._laid(k);
        const rank = this.iNext >= 0 && k >= this.iNext ? k - this.iNext : 2;
        const line = o.line >= 0 ? o.line : rank < 2 ? o.alt : -1;
        if (line < 0) continue;
        const v = rank ? QUIET : BOLD;
        const hb = c.hw[BOLD][b.lid];
        const hw = c.hw[v][b.lid];
        // Nothing of it left of the body or of the name before it on its line.
        const from = Math.max(wall, ends[line] + sep);
        let x = Math.max(this.pX[k], wall + hb);
        if (x - hw < from - 0.01) {
          // Where names are never moved it waits for that one to go.
          if (!L.nameStop) continue;
          x = from + hw;
        }
        let a = this._enter(x + hw);
        // Going into the body (see _gives); or, with no line of its own, coming out from behind the name before it
        // (or the body) on the first `rise` pixels after the note two before it has gone in, fading in as it comes.
        if (moving && !rank && o.give > 0) {
          x -= o.give * (1 - clamp((this.pX[k] - L.lineX - NEAR_PX) / o.exit, 0, 1));
        } else if (moving && rank === 1 && o.line < 0) {
          const out = clamp(((b.w0 - o.from) * L.px - (this.pX[k] - L.lineX - NEAR_PX)) / o.rise, 0, 1);
          if (L.nameStop) x -= (2 * hb + sep) * (1 - out);
          a *= out;
        }
        // A name coming out from behind the one before it keeps the names behind it no further left than that did.
        ends[line] = Math.max(ends[line], x + hb);
        // Cut off at the body or at the name before it, a name fades by what is left of it: gone before less than half
        // shows, as a part of a glyph would read as another letter.
        if (x - hw < from) a *= clamp((x - from) / hw, 0, 1);
        if (a <= 0) continue;
        this._blit(this.labels[b.lid].spr[v], x - hw, L.nameBase + line * L.pitch - c.looks[v].head, a * this.fadeIn, x - hw < from ? from : undefined);
      }
    }

    /**
     * _drawNames for tight lines (see _lineUpTight): each name on its line, its register word on the line above or, over
     * a name that shares the word of the one before it, the line that goes on from there.
     */
    _drawTight() {
      const { L, labels, color: C } = this;
      const c = L.cls;
      const ends = this.nameEnds;
      ends.fill(-Infinity);
      const moving = this.player.playing || this.off !== 0 || !!(this.drag && this.drag.moved);
      // Where the word before this name, or its line, ends; NaN where the name before it has none to share.
      let shared = NaN;
      for (let k = 0; k < this.nCols; k++) {
        const b = this.pBar[k];
        if (!this._labelled(b)) continue;
        const o = this._laid(k);
        const rank = this.iNext >= 0 && k >= this.iNext ? k - this.iNext : 2;
        const lab = labels[b.lid];
        const x = this.pX[k];
        const from = shared;
        shared = NaN;
        const line = o.line >= 0 ? o.line : rank < 2 ? o.alt : -1;
        if (line < 0) continue;
        const v = rank ? QUIET : BOLD;
        const name = c.name[v][b.lid];
        const word = c.word[v][b.lid];
        const row = o.line >= 0 ? o.word : line - 1;
        const joins = o.joins && rank > 0 && from === from;
        // One without a line of its own waits until there is room.
        if (x - name < ends[line] + SEP_TIGHT - 0.01 || (lab.reg && !joins && x - word < ends[row] + SEP_TIGHT - 0.01)) continue;
        ends[line] = x + c.name[BOLD][b.lid];
        if (lab.reg) {
          ends[row] = x + c.word[BOLD][b.lid];
          shared = joins ? x + name : x + word + 2;
        }
        let a = this._enter(x + (joins ? name : Math.max(name, word)));
        if (moving && rank === 1 && o.line < 0) a *= clamp(((b.w0 - o.from) * L.px - (x - L.lineX - NEAR_PX)) / o.rise, 0, 1);
        a *= this.fadeIn;
        if (a <= 0) continue;
        const look = c.looks[v];
        const left = x - c.hw[v][b.lid];
        this._blitPart(lab.spr[v], left, L.nameBase + line * L.pitch - look.head, a, look.regH, 0);
        if (!lab.reg) continue;
        const top = L.nameBase + (row + 1) * L.pitch - look.head;
        if (!joins) this._blitPart(lab.spr[v], left, top, a, 0, look.regH);
        // At half the height of the word's small letters.
        else if (x + name > from) this._goOn(from, x + name, top + look.regBase - c.size * REG_SHARE * 0.27, a, lab.out ? C.warn : lab.bass ? C.left : C.muted);
      }
    }

    /** The line that goes on from a register word over the next name that shares it. */
    _goOn(from, to, y, alpha, color) {
      const { ctx, dpr } = this;
      const thick = Math.max(1, Math.round(1.2 * dpr)) / dpr;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fillRect(from, Math.round((y - thick / 2) * dpr) / dpr, to - from, thick);
      ctx.globalAlpha = 1;
    }

    /** Copies the part of a name's sprite from `from` pixels below its label's top on, or down to `to`, as _blit does. */
    _blitPart(sp, x, y, alpha, from, to) {
      const dpr = this.dpr;
      const ctx = this.ctx;
      const cut = from ? Math.round((PAD + from) * dpr) : 0;
      const sh = (to ? Math.round((PAD + to) * dpr) : sp.sh) - cut;
      if (alpha !== 1) ctx.globalAlpha = alpha;
      ctx.drawImage(this.atlas, sp.sx, sp.sy + cut, sp.sw, sh, Math.round((x - PAD) * dpr) / dpr, (Math.round((y - PAD) * dpr) + cut) / dpr, sp.sw / dpr, sh / dpr);
      if (alpha !== 1) ctx.globalAlpha = 1;
    }

    /** A name comes in whole at the right edge (or before the listening chip), fading in. */
    _enter(right) {
      const room = this.L.cutX - 2 - right;
      return room <= 0 ? 0 : Math.min(1, room / (this.L.fadeR * 0.6));
    }

    /** Copies a name's sprite, its label's box at (x, y), pixel for pixel; with `clip`, only the part right of it. */
    _blit(sp, x, y, alpha, clip) {
      const dpr = this.dpr;
      const ctx = this.ctx;
      const dx = Math.round((x - PAD) * dpr);
      const cut = clip === undefined ? 0 : clamp(Math.ceil(clip * dpr) - dx, 0, sp.sw);
      if (cut === sp.sw) return;
      if (alpha !== 1) ctx.globalAlpha = alpha;
      ctx.drawImage(this.atlas, sp.sx + cut, sp.sy, sp.sw - cut, sp.sh, (dx + cut) / dpr, Math.round((y - PAD) * dpr) / dpr, (sp.sw - cut) / dpr, sp.h);
      if (alpha !== 1) ctx.globalAlpha = 1;
    }

    /**
     * The holes a note lands on, brightening for a moment (effects on), and green where the microphone heard it.
     * White brightens the blue covers on the dark background; on the light one it would wash them out, so there
     * they brighten towards their own blue at full brightness.
     */
    _drawGlow() {
      const { ctx, L, color: C } = this;
      if (this.flashBar && this._markPath(this.flashBar.fingering, (1 + 3 * this.flashAge / FLASH_SEC) * L.scale)) {
        const k = 1 - this.flashAge / FLASH_SEC;
        ctx.globalAlpha = (C.light ? 0.55 : 0.36) * k * k;
        ctx.fillStyle = C.light ? C.flash : '#fff';
        ctx.fill();
      }
      if (this.okBar && this.okAge < OK_SEC && this._markPath(this.okBar.fingering, 2 * L.scale)) {
        ctx.globalAlpha = 0.55 * (1 - this.okAge / OK_SEC);
        ctx.fillStyle = C.ok;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    /** A path round the covers a fingering closes, grown by `grow` pixels; false for none. */
    _markPath(f, grow) {
      if (!f) return false;
      const ctx = this.ctx;
      const holes = this.L.holes;
      let any = false;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        if (f[i] === 'o') continue;
        const parts = holes[i];
        for (let j = 0; j < parts.length; j++) {
          const c = parts[j];
          if (f[i] === 'h' && c.small) continue;
          const r = c.r + grow;
          ctx.moveTo(c.x + r, c.y);
          ctx.arc(c.x, c.y, r, 0, TAU);
          any = true;
        }
      }
      return any;
    }

    /** The rows fade out at the right edge, or before the listening chip where it has no room of its own. */
    _fadeEdge() {
      const { ctx, L } = this;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.drawImage(this.fade, L.cutX - L.fadeR, 0, L.fadeR, L.ch);
      ctx.globalCompositeOperation = 'source-over';
      if (L.cutX < L.cw) ctx.clearRect(L.cutX, 0, L.cw - L.cutX, L.ch);
    }

    /**
     * The count-in, as a large faint number in the middle of the rows' way. It is worked out from the player
     * every frame (so it also shows when the view opens in the middle of a count-in) and follows the audio clock
     * rather than the smoothed picture, so the number changes with the click.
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

    /**
     * The pointer's place along the notes' way: it grows against their movement. A left-handed player's strings are drawn
     * as for everybody else and shown in a mirror (app.css, .is-left), where the notes come from the left.
     */
    _along(e) { return this.inst.left ? -e.clientX : e.clientX; }

    /** Dragging anywhere in the view, over the recorder too, moves the song; a tap on a column goes there. */
    _bindPointer() {
      const box = this.box;
      const until = { signal: this.gone.signal };
      box.addEventListener('pointerdown', (e) => {
        if (e.button || !this.L) return;
        // The column under the finger is taken as it goes down: while playing, the view moves on before it lifts.
        this.drag = { id: e.pointerId, x: this._along(e), from: this.target, w: this.target, moved: false, pick: this._pickAt(e) };
        try { box.setPointerCapture(e.pointerId); } catch (err) { /* a synthetic pointer has nothing to capture */ }
      }, until);
      box.addEventListener('pointermove', (e) => {
        const d = this.drag;
        if (!d || d.id !== e.pointerId) return;
        const dx = this._along(e) - d.x;
        if (!d.moved && Math.abs(dx) < 7) return;
        d.moved = true;
        d.w = clamp(d.from - dx / this.L.px, 0, this.endW);
        const i = this.nearest(d.w);
        if (i >= 0 && (i !== this.player.cursor || this.player.playing)) this.hooks.onScrub(i);
        this.kick();
      }, until);
      const done = (e) => {
        const d = this.drag;
        if (!d || d.id !== e.pointerId) return;
        this.drag = null;
        if (!d.moved) {
          if (e.type === 'pointerup' && d.pick >= 0) this.hooks.onPick(d.pick);
          return;
        }
        this.kick();
      };
      box.addEventListener('pointerup', done, until);
      box.addEventListener('pointercancel', done, until);
    }

    /**
     * The note of the column nearest to a pointer, within 28 px, or -1. Only right of the recorder (it lets the
     * pointer through, and a press on its holes is no tap on a note) and before the rows' end, where they end
     * before the listening chip.
     */
    _pickAt(e) {
      const L = this.L;
      const box = this.canvas.getBoundingClientRect();
      const x = this.inst.left ? box.right - e.clientX : e.clientX - box.left;
      const y = e.clientY - box.top;
      if (y < 0 || x > Math.min(box.width, L.cutX) || y > box.height || x < L.bodyRight) return -1;
      let best = 28;
      let index = -1;
      for (const h of this.hits) {
        const d = Math.hypot(Math.max(h.x0 - x, 0, x - h.x1), Math.max(h.y0 - y, 0, y - h.y1));
        if (d < best) { best = d; index = h.index; }
      }
      return index;
    }
  }

  // ------------------------------------------------------------------ instruments that lie on their side

  // How long a landing's ring is seen to run out (seconds).
  const LAND_SEC = 0.36;
  // The step between two notes against the size of their discs: large ones stand apart; under LAP_BELOW pixels close ones
  // lie a little over each other instead, so that the numbers in them stay as large as they can and are still whole.
  const APART = 1.08;
  const LAP = 0.86;
  const LAP_BELOW = 20;
  // The share of a song's steps that may be too close for its discs, which get smaller ones: with their numbers in them
  // the song's own are kept larger than the recorder's dots.
  const CLOSE_DISCS = 0.25;
  // The share of a low stage that two lines of names may take where one leaves many notes without a name.
  const NAMES_LOW = 0.4;
  // What the instrument gives up for the listening chip where that has no room beside it: a line under the names.
  const CHIP_ROOM = 34;
  // The room round a disc's sprite for its glow.
  const HALO = 7;
  const WHITE = [255, 255, 255];
  const mix = (a, b, t) => a.map((c, i) => Math.round(c + (b[i] - c) * t));
  const css = (c, a) => (a == null ? `rgb(${c.join(',')})` : `rgba(${c.join(',')},${a})`);

  /**
   * What the views of the strings and the valves share (fretboard.js, valves.js): the instrument lies at the left with
   * the notes' ways running into it, and a note is a disc, or several, with a number that says what to press; a hollow
   * one where nothing is pressed. A view of these tells where its instrument ends (_standBottom), which discs it needs
   * (_paintDiscs) and what a pressed note looks like (_drawUnder).
   */
  class SideFlow extends Flow {
    _makeStand() {
      this.stand = document.createElement('div');
      this.stand.className = 'flow-stand';
      this.box.appendChild(this.stand);
      this.chipRoom = 0;
      this.closeShare = CLOSE_DISCS;
      // The note whose landing is still seen, and for how long already; the time, for what swings.
      this.struck = null;
      this.struckAge = Infinity;
      this.clock = 0;
    }

    load(tl, msPerWhole, names) {
      this.struck = null;
      super.load(tl, msPerWhole, names);
    }

    /**
     * On a small phone the listening chip would hide the notes' whole way (the recorder ends its rows before the chip):
     * the instrument gets a little lower there instead, and the chip lies under it.
     */
    _layout() {
      this.chipRoom = 0;
      super._layout();
      if (this.L && this.L.cutX < this.L.cw) {
        this.chipRoom = CHIP_ROOM;
        super._layout();
      }
    }

    /** The height of the notes' names under the instrument, with the gap to it. */
    _under(lines, s) { return lines ? nameGapPx(s) + this._block(lines) - 2 * PAD : 0; }

    listen(on) {
      super.listen(on);
      if (this.L && (this.chipRoom || this.L.cutX < this.L.cw)) this._layout();
    }

    _chipSpots(clear) {
      const [over, under] = super._chipSpots(clear);
      return [over, [Math.max(under[0], this._standBottom() + clear), under[1], 1, this.L.m]];
    }

    _dotWithin(step) { return this._closeDot(step); }
    _closeDot(step) { return Math.max(step / APART, Math.min(LAP_BELOW, step / LAP)); }

    /**
     * The names stand under the instrument: where the stage has room there, on up to three lines. Elsewhere a further
     * one makes the instrument smaller, for a song that needs it.
     */
    _mayHave(lines) {
      if (this._wholeScale(lines) > this._wholeScale(1) - 1e-6) return this._dropped() > 0;
      return this._dropped() > DENSE_DROPPED && this._block(lines) <= (lines === 2 ? NAMES_LOW : NAMES_SHARE_DENSE) * this.height;
    }

    _largeEnough() { return true; }

    _restyle() {
      super._restyle();
      if (!this.L || !this.color || !this.width) return;
      const C = this.color;
      const bg = rgbOf(this.ctx, C.bg);
      const dark = !C.light;
      // The shades of the melody, and of a bass (in place of the blue there is the left hand's orange).
      this.tones = [[C.hole, [4, 14, 60], [10, 20, 60]], [C.bass, [70, 22, 0], [70, 30, 0]]].map(([color, rim, deep]) => {
        const blue = rgbOf(this.ctx, color);
        return { bg, blue, dark, rim, deep, lit: dark ? mix(blue, WHITE, 0.25) : blue, light: mix(blue, WHITE, 0.45) };
      });
      this.tone = this.tones[0];
      this._paintDiscs();
    }

    /** Text in the middle of a disc, by the height of its digits. */
    _digits(g, text, x, y, size, color) {
      g.font = '750 ' + size.toFixed(1) + 'px ' + FONT;
      g.textAlign = 'center';
      g.textBaseline = 'alphabetic';
      g.fillStyle = color;
      const base = y + (g.measureText('0').actualBoundingBoxAscent || size * 0.7) / 2;
      if (!this.inst.left) { g.fillText(text, x, base); return; }
      g.save();
      g.translate(x, 0);
      g.scale(-1, 1);
      g.fillText(text, 0, base);
      g.restore();
    }

    /**
     * Paints a disc round (x, y) with a number in it: the next note's full and glowing, a later one's pale with a rim.
     * `hollow`: a ring, for nothing to press; `tall`: how much higher than wide it is.
     */
    _disc(g, x, y, text, next, hollow, tall = 0, T = this.tone, D = this.L.dot) {
      const { dpr } = this;
      const { bg, blue, dark } = T;
      const r = D / 2;
      const shape = (d) => { g.beginPath(); g.roundRect(x - r + d, y - r - tall / 2 + d, D - 2 * d, D + tall - 2 * d, r - d); };
      const glow = (a, b, k) => { g.shadowColor = css(blue, dark ? a : b); g.shadowBlur = HALO * dpr * k; };
      const size = D * (text.length > 1 ? 0.5 : 0.6);
      g.save();
      if (hollow) {
        const w = Math.max(2, D * (next ? 0.12 : 0.075));
        shape(w / 2);
        g.fillStyle = css(bg);
        g.fill();
        if (next) glow(0.75, 0.4, 0.8);
        g.lineWidth = w;
        g.strokeStyle = css(next ? blue : mix(bg, blue, dark ? 0.62 : 0.5));
        g.stroke();
        g.restore();
        this._digits(g, text, x, y, size, css(next ? (dark ? T.light : blue) : dark ? mix(blue, WHITE, 0.4) : mix(bg, blue, 0.75)));
        return;
      }
      shape(0);
      if (next) {
        glow(0.75, 0.45, dark ? 0.95 : 0.6);
        const fill = g.createLinearGradient(0, y - r, 0, y + r);
        fill.addColorStop(0, css(mix(blue, WHITE, 0.2)));
        fill.addColorStop(0.55, css(blue));
        fill.addColorStop(1, css(mix(blue, T.rim, 0.22)));
        g.fillStyle = fill;
      } else {
        g.fillStyle = css(mix(bg, blue, dark ? 0.34 : 0.17));
      }
      g.fill();
      g.restore();
      const w = next ? 1 : Math.max(1.2, D * 0.05);
      g.lineWidth = w;
      g.strokeStyle = next ? css(mix(blue, WHITE, 0.55), 0.85) : css(mix(bg, blue, dark ? 0.72 : 0.55));
      shape(w / 2);
      g.stroke();
      this._digits(g, text, x, y, size, next ? '#fff' : css(dark ? mix(blue, WHITE, 0.62) : mix(blue, T.deep, 0.12)));
    }

    strike(index, kind) {
      if (kind === 'ok') { super.strike(index, kind); return; }
      if (!this.visible || !this.L || !this.effects) return;
      const b = this.bars.find((x) => x.index === index);
      if (!b || !b.fingering) return;
      this.struck = b;
      this.struckAge = 0;
      this.kick();
    }

    _age(dt) {
      this.clock += dt;
      this.struckAge += dt;
    }

    /** The note that is to be shown as pressed: the one at the target, as soon as a step has begun (see _press). */
    _held(strips, F) {
      return (Math.abs(this.off) * this.L.px > NEAR_PX ? this._find(this.target, strips, this.G) : F).active;
    }

    /** How far a landing's ring has run out, 0 to 1; 1 when there is none. */
    _landing(b) {
      return this.effects && b === this.struck && this.struckAge < LAND_SEC ? this.struckAge / LAND_SEC : 1;
    }

    /** A ring that runs out from a landing, round a disc or (`tall`) a longer shape. */
    _ripple(x, y, r, t, tall = 0, T = this.tone) {
      const { ctx } = this;
      const R = r * (1.05 + 1.05 * t);
      ctx.globalAlpha = 0.7 * (1 - t);
      ctx.lineWidth = 1 + 2 * (1 - t);
      ctx.strokeStyle = css(T.light);
      ctx.beginPath();
      ctx.roundRect(x - R, y - R - tall / 2, 2 * R, 2 * R + tall, R);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // The instrument stands still; what is pressed is drawn with the notes.
    _show() {}
    _drawGuides() {}
  }

  // The other instruments' views share these.
  const K = Object.freeze({ GONE, EARLY, NEXT, LATER, BOLD, QUIET, TAU, EPS, FONT, NEAR_PX, PAD, SOFT, OK_SEC, FLASH_SEC, FLASH_MIN, REF_SPEED, AHEAD_SEC, APPEAR_SEC, WHOLE, HALO });

  BF.flow = { Flow, SideFlow, noteBars, barOf, K, clamp, rgbOf, mix, css, firstFrom, numPx, namePx, nameGapPx };
  BF.views = BF.views || {};
  BF.views.holes = {
    Flow,
    /** The recorder beside the score. */
    panel(container, instrument, options) {
      const rec = BF.recorder.create(container, Object.assign({ label: instrument.full + ' parmak pozisyonu' }, options));
      return {
        show(note, o) { rec.setFingering(note ? instrument.fingering(note.midi) : null, o); },
        setOrientation(x) { rec.setOrientation(x); },
        setRange() {}
      };
    },
    mini(instrument, midi) { return BF.recorder.mini(instrument.fingering(midi)); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
