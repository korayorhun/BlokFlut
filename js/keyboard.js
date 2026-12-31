/*
 * Nota Akışı — the piano: its keyboard beside the score, its small pictures in lists, and its flow, in which the notes
 * come from above onto the keys.
 *
 * In the flow every note is a bar over its key, as long as the note lasts: its lower end touches the key at the moment
 * the note is heard, and the bar goes into the key while it sounds. There it burns away: a hot edge, sparks and a
 * little steam in the notes' blue (the effects setting; without it the key only turns blue). The next bar is drawn at
 * full strength and its key carries a dot, the later ones are softer. Which key it is the bar shows by coming down onto
 * it; the number that rides on it, and goes to the key when that is pressed, is the finger to press it with: the printed
 * one, or what fingers.js suggests.
 *
 * A piece for two hands has the right hand's notes in blue and the left hand's in orange, everywhere: on the keyboard
 * beside the score, in the small pictures and in the flow. Of a hand that is not practised the bars are only faint.
 *
 * The stage is dark in both themes, as light only shows against the dark.
 *
 * Cost: the background and the keyboard are one canvas, painted once per layout. The notes, the pressed key and the
 * light are a second one over it, drawn from sprites that are made once per layout as well: a frame makes no gradient,
 * no shadow and no text.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const { Flow, K, clamp, rgbOf, firstFrom, barOf } = BF.flow;
  const { NEXT, LATER, TAU, EPS, FONT, NEAR_PX, OK_SEC, REF_SPEED, AHEAD_SEC, APPEAR_SEC, WHOLE } = K;
  const NS = 'http://www.w3.org/2000/svg';
  const pc = (m) => ((m % 12) + 12) % 12;
  const isBlack = BF.instruments.isBlack;

  // ------------------------------------------------------------------ where the keys lie

  const LOWEST = 21;
  const HIGHEST = 108;
  // The white keys among the twelve, by the step of the scale, and the other way round.
  const WHITE_PC = [0, 2, 4, 5, 7, 9, 11];
  // A black key's width against a white one's, and how far its middle lies from the gap between its white neighbours:
  // the outer ones of each group stand a little apart, as on a real keyboard.
  const BLACK_W = 0.58;
  const BLACK_LEAN = { 1: -0.1, 3: 0.1, 6: -0.13, 8: 0, 10: 0.13 };
  const BLACK_H = 0.63;

  /** The white key's number, counted from C-1 (MIDI 0); a black key gets that of the white one below it. */
  function whiteIndex(m) {
    let i = WHITE_PC.length - 1;
    while (WHITE_PC[i] > pc(m)) i--;
    return 7 * Math.floor(m / 12) + i;
  }
  const whiteMidi = (i) => 12 * Math.floor(i / 7) + WHITE_PC[((i % 7) + 7) % 7];
  const FIRST_WHITE = whiteIndex(LOWEST);
  const LAST_WHITE = whiteIndex(HIGHEST);

  /**
   * The keys of a stretch of `count` white ones from white key `first` on: { midi, black, x, w }, in units of a white
   * key's width.
   */
  function keysFrom(first, count) {
    const keys = [];
    for (let i = 0; i < count; i++) {
      const m = whiteMidi(first + i);
      keys.push({ midi: m, black: false, x: i, w: 1 });
      if (i + 1 < count && isBlack(m + 1)) keys.push({ midi: m + 1, black: true, x: i + 1 + BLACK_LEAN[pc(m + 1)] - BLACK_W / 2, w: BLACK_W });
    }
    return keys;
  }

  // ------------------------------------------------------------------ the keyboard beside the score

  let count = 0;
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  const UNIT = 24;
  // The keys' length in the same units; on a narrow screen, where the score needs the height, at most a quarter of
  // the keyboard's width.
  const LONG_KEYS = 128;
  const SHORT_KEYS = 0.25;

  /** The song's keys in whole octaves, two at least; a note outside brings its own octaves into view. */
  function panel(container, instrument, options) {
    const id = 'kbd' + (++count);
    let short = !!options && options.orientation === 'horizontal';
    let first = 35;
    let whites = 14;
    // The keys that are down: MIDI number to { left, held }.
    let now = new Map();
    let ghost = false;
    let keyEls = new Map();

    function build() {
      container.textContent = '';
      const tall = short ? Math.min(LONG_KEYS, SHORT_KEYS * whites * UNIT) : LONG_KEYS;
      const svg = el('svg', { viewBox: `-1 -1 ${whites * UNIT + 2} ${tall + 3}`, class: 'kbd', role: 'img', 'aria-label': 'Piyano klavyesi' }, container);
      const defs = el('defs', {}, svg);
      const white = el('linearGradient', { id: id + 'w', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      [[0, '#d8d3c8'], [0.1, '#f5f2ea'], [0.93, '#fffefb'], [0.94, '#dcd7cb'], [1, '#cfc9bc']].forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, white));
      const black = el('linearGradient', { id: id + 'b', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      [[0, '#17181b'], [0.84, '#34373d'], [0.88, '#54585f'], [1, '#1b1c1f']].forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, black));
      keyEls = new Map();
      const keys = keysFrom(first, whites);
      for (const k of keys.filter((x) => !x.black).concat(keys.filter((x) => x.black))) {
        const g = el('g', { class: 'kbd-key' + (k.black ? ' black' : ''), 'data-midi': k.midi }, svg);
        const h = k.black ? tall * BLACK_H : tall;
        el('rect', { x: k.x * UNIT + (k.black ? 0 : 0.5), y: 4, width: k.w * UNIT - (k.black ? 0 : 1), height: h - 4, rx: k.black ? 2 : 3, fill: `url(#${id}${k.black ? 'b' : 'w'})`, class: 'kbd-body' }, g);
        el('rect', { x: k.x * UNIT + (k.black ? 0 : 0.5), y: 4, width: k.w * UNIT - (k.black ? 0 : 1), height: h - 4, rx: k.black ? 2 : 3, class: 'kbd-on' }, g);
        const label = el('text', { x: (k.x + k.w / 2) * UNIT, y: h - 9, 'text-anchor': 'middle', class: 'kbd-name' }, g);
        if (pc(k.midi) === 0) label.textContent = 'Do' + (Math.floor(k.midi / 12) - 1);
        keyEls.set(k.midi, g);
      }
      el('rect', { x: 0, y: 0, width: whites * UNIT, height: 5, rx: 1, class: 'kbd-felt' }, svg);
      apply();
    }

    function apply() {
      for (const [m, g] of keyEls) {
        const k = now.get(m);
        g.classList.toggle('is-on', !!k && !ghost);
        g.classList.toggle('is-next', !!k && ghost);
        g.classList.toggle('is-left', !!k && k.left);
        g.classList.toggle('is-held', !!k && k.held);
      }
    }

    /** Whole octaves from the C at or below the lowest note on, two at least. */
    function reach(min, max) {
      const from = 7 * Math.floor(whiteIndex(min) / 7);
      const n = clamp(7 * Math.ceil((whiteIndex(max) + 1 - from) / 7), 14, LAST_WHITE + 1 - FIRST_WHITE);
      const at = clamp(from, FIRST_WHITE, LAST_WHITE + 1 - n);
      if (at === first && n === whites && container.firstChild) return;
      first = at;
      whites = n;
      build();
    }

    build();
    return {
      /** Presses the keys of a note, or of all that an event strikes and holds. */
      show(note, o) {
        now = new Map();
        ghost = !!(o && o.ghost);
        if (note && note.notes) {
          for (const n of note.held) now.set(n.midi, { left: n.part === 1, held: true });
          for (const n of note.notes) now.set(n.midi, { left: n.part === 1, held: false });
        } else if (note) {
          now.set(note.midi, { left: false, held: false });
        }
        const keys = [...now.keys()].filter((m) => m >= LOWEST && m <= HIGHEST);
        if (keys.some((m) => !keyEls.has(m))) reach(Math.min(...keys), Math.max(...keys));
        apply();
      },
      setRange(min, max) { reach(clamp(min, LOWEST, HIGHEST), clamp(max, LOWEST, HIGHEST)); },
      setOrientation(o) {
        const want = o === 'horizontal';
        if (want === short) return;
        short = want;
        build();
      }
    };
  }

  /**
   * One octave with the note's key in blue, as an SVG string. For an event with several notes the keys of all of them;
   * two hands have an octave each, the right one's on top.
   */
  function mini(instrument, midi, ev) {
    const several = ev && ev.notes && (ev.notes.length > 1 || ev.notes.some((n) => n.part));
    const rows = several ? [0, 1].map((part) => ev.notes.filter((n) => n.part === part)).filter((r) => r.length) : [[{ midi, part: 0 }]];
    const out = [];
    const keys = keysFrom(35, 7);
    const tall = rows.length > 1 ? 16 : 33;
    let known = false;
    rows.forEach((row, i) => {
      const on = new Set(row.filter((n) => instrument.inRange(n.midi)).map((n) => pc(n.midi)));
      if (on.size) known = true;
      for (const black of [false, true]) {
        for (const k of keys) {
          if (k.black !== black) continue;
          const cls = on.has(pc(k.midi)) ? 'm-key-on' + (row[0].part ? ' left' : '') : black ? 'm-black' : 'm-white';
          out.push(`<rect x="${(k.x * 8 + (black ? 0 : 0.3)).toFixed(1)}" y="${1 + i * 17}" width="${(k.w * 8 - (black ? 0 : 0.6)).toFixed(1)}" height="${black ? Math.round(tall * 0.61) : tall}" rx="1.2" class="${cls}"/>`);
        }
      }
    });
    return `<svg class="mini-keys${known ? '' : ' mini-none'}" viewBox="0 0 56 35" aria-hidden="true">${out.join('')}</svg>`;
  }

  // ------------------------------------------------------------------ the flow

  // Sparks, embers and steam: how many may be in the air at once.
  const MANY = 240;
  const SPARK = 0;
  const EMBER = 1;
  const STEAM = 2;
  // How long the light of a landing lasts (seconds), and the column of light over the key.
  const LAND_SEC = 0.42;
  const TOP_FADE = 44;
  // Numbers further from each other than this along the way to the keys never meet.
  const TAG_NEAR = 40;

  function canvasOf(w, h, dpr) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w * dpr));
    c.height = Math.max(1, Math.ceil(h * dpr));
    const g = c.getContext('2d');
    g.scale(dpr, dpr);
    return [c, g];
  }

  function rounded(g, x, y, w, h, r) {
    const q = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + q, y);
    g.arcTo(x + w, y, x + w, y + h, q);
    g.arcTo(x + w, y + h, x, y + h, q);
    g.arcTo(x, y + h, x, y, q);
    g.arcTo(x, y, x + w, y, q);
    g.closePath();
  }

  const mix = (a, b, t) => a.map((c, i) => Math.round(c + (b[i] - c) * t));
  const css = (c, a) => (a == null ? `rgb(${c.join(',')})` : `rgba(${c.join(',')},${a})`);
  const WHITE = [255, 255, 255];

  class KeysFlow extends Flow {
    _says() { return 'Akış: notalar yukarıdan piyano tuşlarına iner; tuşa değdiği an çalınır, çubuk bitene kadar basılı tutulur; üstündeki sayı parmak numarasıdır'; }

    _makeStand() {
      this.box.classList.add('is-keys');
      this.back = document.createElement('canvas');
      this.back.setAttribute('aria-hidden', 'true');
      this.box.appendChild(this.back);
      this.keys = new Map();
      const f = () => new Float32Array(MANY);
      this.air = { n: 0, x: f(), y: f(), vx: f(), vy: f(), age: f(), life: f(), size: f(), turn: f(), kind: new Uint8Array(MANY), look: new Uint8Array(MANY), hand: new Uint8Array(MANY) };
      this.airLists = Object.values(this.air).filter((x) => typeof x === 'object');
      this.owed = [0, 0];
      this.clock = 0;
      // The bars that sound in the picture, for the light over their keys, and those that sound at the target, for the
      // keys that are down (they differ while the picture glides to a note).
      this.on = [];
      this.down = [];
      // The bars that landed last, and how long ago; those the microphone heard.
      this.struck = [];
      this.landed = LAND_SEC;
      this.okBars = [];
      // The song's longest note, and the bars of a hand that is not practised.
      this.longest = 0;
      this.pale = [];
      this.fingered = false;
    }

    destroy() {
      super.destroy();
      this.box.classList.remove('is-keys');
    }

    _span() { return this.L ? this.L.lineY : this.height; }
    // Dragging down brings the notes down, which is forward in the music.
    _along(e) { return -e.clientY; }

    load(tl, msPerWhole, names) {
      this.air.n = 0;
      this.landed = LAND_SEC;
      this.on.length = this.down.length = 0;
      this.struck = [];
      this.fingered = false;
      super.load(tl, msPerWhole, names);
    }

    /** A bar for every note, also of those that start together; `hand` is 1 for the left one's. */
    _bars(tl) {
      const two = tl.split === 'hands';
      const bar = (e, n) => Object.assign(barOf(this.inst, e, n), { hand: two && n.part ? 1 : 0, finger: 0, printed: n.finger || 0, key: null, rest: 0 });
      this.pale = tl.events.flatMap((e) => (e.others || []).map((n) => bar(e, n)));
      return tl.events.filter((e) => e.kind === 'note').flatMap((e) => (e.notes || [e]).map((n) => bar(e, n)));
    }

    /** Gives every bar its finger. Only once the flow is shown, which lays it out anew: in a long piece it takes a moment. */
    _putFingers() {
      this.fingered = true;
      for (const hand of [0, 1]) {
        const bars = this.bars.filter((b) => b.hand === hand);
        const fingers = BF.fingers.forHand(bars.map((b) => ({ midi: b.midi, w0: b.w0, w1: b.w1, finger: b.printed })), hand === 1, 1000 / this.msPerWhole);
        bars.forEach((b, i) => { b.finger = fingers[i]; });
      }
    }

    // ---------------------------------------------------------------- layout

    _layout() {
      const W = this.width;
      const H = this.height;
      if (!W || !H) return;
      if (this.visible && !this.fingered) this._putFingers();
      const L = this.L = {};
      L.m = clamp(Math.round(Math.min(W, H) * 0.025), 6, 16);
      // The keys: the song's, with one more on each side, in the middle of as many as fit at a natural size.
      const all = this.bars.concat(this.pale);
      const played = all.filter((b) => !b.out);
      const lo = played.length ? Math.min(...played.map((b) => b.midi)) : 60;
      const hi = played.length ? Math.max(...played.map((b) => b.midi)) : 72;
      const a = Math.max(FIRST_WHITE, whiteIndex(lo) - (isBlack(lo) ? 0 : 1));
      const b = Math.min(LAST_WHITE, whiteIndex(hi) + 1);
      const n = clamp(Math.max(b - a + 1, Math.round(W / 50)), 10, LAST_WHITE - FIRST_WHITE + 1);
      const first = clamp(Math.round((a + b + 1 - n) / 2), FIRST_WHITE, LAST_WHITE + 1 - n);
      const ww = L.ww = W / n;
      const kh = L.kh = Math.round(clamp(ww * 4.5, H * 0.17, H * 0.29));
      L.lineY = H - kh;
      L.keyTop = L.lineY + 5;
      const dpr = this.dpr;
      const snap = (x) => Math.round(x * dpr) / dpr;
      this.keys.clear();
      for (const k of keysFrom(first, n)) {
        const x = snap(k.x * ww);
        const w = snap((k.x + k.w) * ww) - x;
        const bw = snap(k.black ? w * 0.94 : Math.min(w * 0.8, 54));
        this.keys.set(k.midi, { midi: k.midi, black: k.black, x, w, h: k.black ? kh * BLACK_H : kh, mid: x + w / 2, bw, bx: snap(x + (w - bw) / 2) });
      }
      for (const x of all) x.key = this.keys.get(x.midi) || null;
      // AHEAD_SEC of music at the starting speed between the top and the keys, in every song.
      L.px = L.lineY / (AHEAD_SEC * REF_SPEED * 1000 / this.msPerWhole);
      this.longest = Math.max(0, ...all.map((x) => x.w1 - x.w0));
      // What the shared code asks of a layout: the canvas, and where rows would end.
      L.cx = L.cy = 0;
      L.cw = L.cutX = W;
      L.ch = H;
      L.lines = 0;
      L.scale = 1;
      for (const c of [this.canvas, this.back]) {
        c.style.left = c.style.top = '0px';
        c.style.width = W + 'px';
        c.style.height = H + 'px';
        c.width = Math.max(1, Math.round(W * dpr));
        c.height = Math.max(1, Math.round(H * dpr));
      }
      const ce = this.countEl.style;
      const size = Math.round(clamp(Math.min(W * 0.4, L.lineY * 0.5), 56, 240));
      ce.left = Math.round(W / 2 - size / 2) + 'px';
      ce.top = Math.round(L.lineY * 0.46 - size / 2) + 'px';
      ce.width = ce.height = size + 'px';
      ce.fontSize = Math.round(size * 0.8) + 'px';
      this._placeChip();
      this._restyle();
    }

    /** The chip sits in the top corner that is further from the song's keys. */
    _placeChip() {
      const chip = this.chip;
      if (chip.hidden || !this.L) return;
      const st = chip.style;
      chip.className = 'flow-heard' + (this.height < 330 ? ' compact' : '');
      st.top = this.L.m + 'px';
      st.bottom = '';
      st.right = this.L.m + 'px';
    }

    // ---------------------------------------------------------------- what is painted once

    _restyle() {
      if (!this.L || !this.color || !this.width) return;
      const bg = rgbOf(this.ctx, this.color.bg);
      const blue = rgbOf(this.ctx, this.color.hole);
      const left = rgbOf(this.ctx, getComputedStyle(this.box).getPropertyValue('--hand-left').trim() || '#f08a2c');
      // One set of shades for each hand. `rim` is what the darker side of a bar goes to; `soft` and `under` are the
      // softer numbers and the copy that lifts them off the bar.
      this.tones = [
        { bg, blue, light: mix(blue, WHITE, 0.45), pale: mix(blue, WHITE, 0.78), deep: mix(blue, [8, 24, 78], 0.42), rim: [4, 14, 60], soft: '#d9e4f8', under: 'rgba(4,16,52,0.6)' },
        { bg, blue: left, light: mix(left, WHITE, 0.45), pale: mix(left, WHITE, 0.78), deep: mix(left, [84, 30, 0], 0.42), rim: [70, 22, 0], soft: '#fbe5d0', under: 'rgba(58,22,0,0.7)' }
      ];
      this.tone = this.tones[0];
      this.hands = this.bars.concat(this.pale).some((b) => b.hand) ? 2 : 1;
      this._paintBack();
      this._paintBars();
      this._paintNumbers();
      this._paintLight();
      this.painted = this.labels;
    }

    /** The stage and the keyboard. */
    _paintBack() {
      const { L, width: W, height: H, dpr, tone: T } = this;
      const g = this.back.getContext('2d');
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const sky = g.createLinearGradient(0, 0, 0, L.lineY);
      sky.addColorStop(0, css(mix(T.bg, [0, 0, 0], 0.35)));
      sky.addColorStop(1, css(mix(T.bg, T.blue, 0.07)));
      g.fillStyle = sky;
      g.fillRect(0, 0, W, H);
      // The black keys' lanes a shade darker, and a hair line at every Do and Fa: enough to lead the eye down.
      for (const k of this.keys.values()) {
        if (k.black) { g.fillStyle = 'rgba(0,0,0,0.17)'; g.fillRect(k.x, 0, k.w, L.lineY); }
        else if (pc(k.midi) === 0 || pc(k.midi) === 5) { g.fillStyle = pc(k.midi) ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.075)'; g.fillRect(k.x, 0, 1 / dpr, L.lineY); }
      }
      const glow = g.createLinearGradient(0, L.lineY - 26, 0, L.lineY);
      glow.addColorStop(0, css(T.blue, 0));
      glow.addColorStop(1, css(T.blue, 0.13));
      g.fillStyle = glow;
      g.fillRect(0, L.lineY - 26, W, 26);
      // The keybed, the felt over the keys, and the keys.
      g.fillStyle = '#07080a';
      g.fillRect(0, L.lineY, W, L.kh);
      const top = L.keyTop;
      const whites = [...this.keys.values()].filter((k) => !k.black);
      const blacks = [...this.keys.values()].filter((k) => k.black);
      const ivory = g.createLinearGradient(0, top, 0, H);
      [[0, '#bdb8ad'], [0.07, '#e4e0d6'], [0.3, '#f3f0e9'], [0.92, '#fdfcf8'], [0.935, '#d8d3c8'], [1, '#b9b3a6']].forEach(([o, c]) => ivory.addColorStop(o, c));
      for (const k of whites) {
        g.fillStyle = ivory;
        this._whitePath(g, k, 0);
        g.fill();
        // Light from the left: a bright edge there, a shaded one on the right.
        g.fillStyle = 'rgba(255,255,255,0.75)';
        g.fillRect(k.x + 1, top + 4, 1, H - top - 14);
        g.fillStyle = 'rgba(60,50,30,0.16)';
        g.fillRect(k.x + k.w - 2, top + 4, 1, H - top - 10);
      }
      const shade = g.createLinearGradient(0, top, 0, top + 16);
      shade.addColorStop(0, 'rgba(0,0,0,0.42)');
      shade.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = shade;
      g.fillRect(0, top, W, 16);
      const r = Math.max(2, L.ww * 0.07);
      for (const k of blacks) {
        const h = k.h - 5;
        g.save();
        g.shadowColor = 'rgba(0,0,0,0.6)';
        g.shadowBlur = 7 * dpr;
        g.shadowOffsetX = 2.5 * dpr;
        g.shadowOffsetY = 3 * dpr;
        g.fillStyle = '#0a0b0d';
        rounded(g, k.x, top - 2, k.w, h + 2, r);
        g.fill();
        g.restore();
        // The top face of the key, with its front slope below it.
        const face = g.createLinearGradient(0, top, 0, top + h);
        [[0, '#15161a'], [0.8, '#33363d'], [0.87, '#4d5159'], [0.9, '#25272c'], [1, '#0e0f11']].forEach(([o, c]) => face.addColorStop(o, c));
        g.fillStyle = face;
        rounded(g, k.x + k.w * 0.08, top - 2, k.w * 0.84, h - 1, r * 0.8);
        g.fill();
        g.fillStyle = 'rgba(255,255,255,0.13)';
        g.fillRect(k.x + k.w * 0.14, top, Math.max(1, k.w * 0.07), h * 0.8);
      }
      const felt = g.createLinearGradient(0, L.lineY, 0, top);
      felt.addColorStop(0, '#3f0e16');
      felt.addColorStop(0.45, '#7d2030');
      felt.addColorStop(1, '#350a11');
      g.fillStyle = felt;
      g.fillRect(0, L.lineY, W, top - L.lineY);
    }

    /** A white key's outline, or (cut) the part of it that shows between its black neighbours. */
    _whitePath(g, k, cut) {
      const top = this.L.keyTop;
      const H = this.height;
      const x0 = k.x + 0.5;
      const x1 = k.x + k.w - 0.5;
      const r = Math.min(4, k.w * 0.12);
      const lb = cut && this.keys.get(k.midi - 1);
      const rb = cut && this.keys.get(k.midi + 1);
      const left = lb && lb.black ? lb : null;
      const right = rb && rb.black ? rb : null;
      const ya = left ? top + left.h - 5 : top;
      const yb = right ? top + right.h - 5 : top;
      g.beginPath();
      g.moveTo(left ? left.x + left.w : x0, top);
      g.lineTo(right ? right.x : x1, top);
      if (right) { g.lineTo(right.x, yb); g.lineTo(x1, yb); }
      g.arcTo(x1, H - 1, x0, H - 1, r);
      g.arcTo(x0, H - 1, x0, ya, r);
      g.lineTo(x0, ya);
      if (left) g.lineTo(left.x + left.w, ya);
      g.closePath();
    }

    /**
     * The bars as sprites, one per kind of key and strength: a top, a piece of the middle that is stretched, and a
     * bottom. Those at full strength have a halo.
     */
    _paintBars() {
      this.skins = this.tones.slice(0, this.hands).map((T) => this._skinOf(T));
    }

    _skinOf(T) {
      const { dpr, L } = this;
      const skin = {};
      for (const black of [false, true]) {
        const key = [...this.keys.values()].find((k) => k.black === black);
        if (!key) continue;
        for (const kind of [NEXT, LATER]) {
          const halo = kind === NEXT ? 12 : 0;
          const r = clamp(L.ww * 0.14, 3, 8);
          const cap = r + halo + 1;
          const w = key.bw;
          const [c, g] = canvasOf(w + 2 * halo, 2 * cap + 8, dpr);
          const base = black ? T.deep : T.blue;
          const soft = (rgb) => (kind === NEXT ? rgb : mix(T.bg, rgb, black ? 0.8 : 0.72));
          const fill = g.createLinearGradient(halo, 0, halo + w, 0);
          fill.addColorStop(0, css(soft(mix(base, WHITE, 0.34))));
          fill.addColorStop(0.16, css(soft(mix(base, WHITE, 0.16))));
          fill.addColorStop(0.62, css(soft(base)));
          fill.addColorStop(1, css(soft(mix(base, T.rim, 0.24))));
          if (halo) { g.shadowColor = css(T.blue, 0.6); g.shadowBlur = halo * dpr * 0.95; }
          g.fillStyle = fill;
          rounded(g, halo, halo, w, 2 * cap + 8 - 2 * halo, r);
          g.fill();
          g.shadowBlur = 0;
          g.strokeStyle = css(soft(mix(base, WHITE, 0.62)), kind === NEXT ? 0.85 : 0.5);
          g.lineWidth = 1;
          rounded(g, halo + 0.5, halo + 0.5, w - 1, 2 * cap + 7 - 2 * halo, r - 0.5);
          g.stroke();
          skin[(black ? 'b' : 'w') + kind] = { c, halo, cap, w: w + 2 * halo };
        }
      }
      return skin;
    }

    /**
     * Every finger's number, sized to its key's bar, on one sheet: at full strength for the next bar and the pressed
     * key, and softer. A dark copy half a pixel lower lifts it off the bar (a canvas shadow would leave holes
     * in them on some graphics drivers).
     */
    _paintNumbers() {
      const { dpr, L } = this;
      const g0 = this.ctx;
      const size = Math.round(clamp(L.ww * 0.46, 12, 21));
      this.tags = new Map();
      let y = 0;
      let wide = 1;
      for (const b of this.bars) {
        const k = b.key;
        const id = this._tagId(b);
        if (!k || this.tags.has(id)) continue;
        g0.font = '700 ' + size + 'px ' + FONT;
        const text = String(b.finger);
        const natural = g0.measureText(text).width;
        // Whole sizes: between them the numbers are drawn unevenly.
        const px = Math.max(8, Math.floor(Math.min(size, size * (k.bw - 3) / natural)));
        const sw = Math.ceil((Math.max(k.bw, natural * px / size) + 6) * dpr);
        const sh = Math.ceil(px * 1.5 * dpr);
        this.tags.set(id, { text, px, sw, sh, sy: y, w: sw / dpr, h: sh / dpr, wide: natural * px / size, tone: this.tones[b.hand] });
        y += sh + 2;
        wide = Math.max(wide, sw);
      }
      const c = this.atlas;
      c.width = 2 * wide + 2;
      c.height = Math.max(1, y);
      const g = c.getContext('2d');
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      for (const t of this.tags.values()) {
        t.sx = [wide + 1, 0];
        g.font = '700 ' + t.px + 'px ' + FONT;
        for (const strong of [1, 0]) {
          g.setTransform(dpr, 0, 0, dpr, t.sx[strong ? 0 : 1], t.sy);
          g.fillStyle = t.tone.under;
          g.fillText(t.text, t.w / 2 + 0.5, t.h / 2 + t.px * 0.04 + 1);
          g.fillStyle = strong ? '#fff' : t.tone.soft;
          g.fillText(t.text, t.w / 2, t.h / 2 + t.px * 0.04);
        }
      }
      this._placeTags();
    }

    /** How far above a bar's foot the middle of its number is: at its lower end, or in the middle of a short bar. */
    _tagUp(t, tall) { return tall < t.h + 6 ? tall / 2 : t.h / 2 + 4; }

    /**
     * Where each number stands across its key's lane (tagX): in the middle, but for one that would lie over another there.
     * On a low stage the short notes of a fast run are a few pixels high, and on one key, or on a black key and its
     * neighbour, their numbers would meet: the later one moves aside, as far as it has to.
     */
    _placeTags() {
      this.tagRange = null;
      const near = [];
      for (const b of this.bars) b.tagX = b.loopX = this._tagX(b, 0, near);
    }

    /** The same for the bars of a loop as they go round (loopX), its first notes after its last ones. */
    _wrapTags(range) {
      this.tagRange = range;
      const bars = this.bars.filter((b) => b.w0 >= range[0] - EPS && b.w0 < range[1] - EPS);
      const near = [];
      // In the first round nothing comes before them; the third one shows whether the second one's places can stay.
      for (let k = 0; k < 3; k++) for (const b of bars) b.loopX = this._tagX(b, k * (range[1] - range[0]), near);
    }

    /**
     * The place of a bar's number, with the bar `shift` later than in the song: the one nearest to the middle of its key
     * that is clear of the numbers before it. Those are in `near`, which it joins. NaN for no number: the other hand strikes
     * the same key with it, and has it already.
     */
    _tagX(b, shift, near) {
      const t = this.tags.get(this._tagId(b));
      if (!t) return NaN;
      const { L } = this;
      const w0 = b.w0 + shift;
      const y = w0 * L.px + this._tagUp(t, (b.w1 - b.w0) * L.px);
      while (near.length && near[0].y < y - TAG_NEAR) near.shift();
      if (near.some((o) => o.key === b.key && Math.abs(o.w0 - w0) < EPS)) return NaN;
      // Numbers are about three quarters of the font's size tall.
      const met = near.filter((o) => Math.abs(y - o.y) < 0.38 * (t.px + o.t.px));
      const apart = (o) => (t.wide + o.t.wide) / 2;
      const clear = (x) => x >= t.wide / 2 && x <= L.cw - t.wide / 2 && met.every((o) => Math.abs(x - o.x) >= apart(o) - EPS);
      const { mid } = b.key;
      let x = mid;
      if (met.length && !clear(mid)) {
        const beside = met.flatMap((o) => [o.x + apart(o) + 2, o.x - apart(o) - 2]).filter(clear);
        if (beside.length) x = beside.reduce((best, at) => (Math.abs(at - mid) < Math.abs(best - mid) - EPS ? at : best));
      }
      near.push({ t, x, y, w0, key: b.key });
      return x;
    }

    /** What a bar's number is kept under: the finger, its kind of key and its hand decide how it looks. */
    _tagId(b) { return b.finger + (b.key && b.key.black ? 'b' : 'w') + b.hand; }

    /** Copies a number, its middle at (x, y), on whole device pixels: sliding between them it would shimmer. */
    _number(t, strong, x, y) {
      const dpr = this.dpr;
      this.ctx.drawImage(this.atlas, t.sx[strong ? 0 : 1], t.sy, t.sw, t.sh, Math.round((x - t.w / 2) * dpr) / dpr, Math.round((y - t.h / 2) * dpr) / dpr, t.w, t.h);
    }

    /** The light: a round glow, a flat hot one, a column, three puffs of steam and the shade the bars come out of. */
    _paintLight() {
      this.lights = this.tones.slice(0, this.hands).map((T) => this._lightOf(T));
      const c = this.fade;
      c.width = 1;
      c.height = Math.max(1, Math.round(TOP_FADE * this.dpr));
      const fg = c.getContext('2d');
      const grad = fg.createLinearGradient(0, 0, 0, c.height);
      grad.addColorStop(0, '#000');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      fg.fillStyle = grad;
      fg.fillRect(0, 0, 1, c.height);
      this.L.beamH = Math.min(this.L.lineY * 0.55, 330);
    }

    _lightOf(T) {
      const { dpr } = this;
      const ball = (size, stops) => {
        const [c, g] = canvasOf(size, size, dpr);
        const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        stops.forEach(([o, rgb, a]) => grad.addColorStop(o, css(rgb, a)));
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
        return c;
      };
      const spots = {
        ember: ball(16, [[0, WHITE, 1], [0.22, T.pale, 0.95], [0.5, T.blue, 0.35], [1, T.blue, 0]]),
        glow: ball(128, [[0, T.light, 0.75], [0.3, T.blue, 0.38], [0.65, T.blue, 0.1], [1, T.blue, 0]]),
        hot: ball(96, [[0, WHITE, 1], [0.16, T.pale, 0.9], [0.4, T.light, 0.4], [1, T.blue, 0]])
      };
      const [beam, bg] = canvasOf(64, 200, 1);
      const up = bg.createLinearGradient(0, 200, 0, 0);
      up.addColorStop(0, css(T.light, 0.8));
      up.addColorStop(0.3, css(T.blue, 0.32));
      up.addColorStop(1, css(T.blue, 0));
      bg.fillStyle = up;
      bg.fillRect(0, 0, 64, 200);
      // Soft sides: a column with edges would look like one more bar.
      const side = bg.createLinearGradient(0, 0, 64, 0);
      [[0, 0], [0.3, 0.8], [0.5, 1], [0.7, 0.8], [1, 0]].forEach(([o, a]) => side.addColorStop(o, `rgba(0,0,0,${a})`));
      bg.globalCompositeOperation = 'destination-in';
      bg.fillStyle = side;
      bg.fillRect(0, 0, 64, 200);
      spots.beam = beam;
      // The bar's end as it burns: from nothing to white hot.
      const [burn, wg] = canvasOf(2, 40, dpr);
      const heat = wg.createLinearGradient(0, 0, 0, 40);
      heat.addColorStop(0, css(T.pale, 0));
      heat.addColorStop(0.55, css(T.pale, 0.22));
      heat.addColorStop(0.85, css(T.pale, 0.62));
      heat.addColorStop(1, css(WHITE, 0.98));
      wg.fillStyle = heat;
      wg.fillRect(0, 0, 2, 40);
      spots.burn = burn;
      // Steam is a heap of soft balls rather than one: an even one looks like a lamp. Their places come from a fixed
      // series of random numbers, so that it always looks the same.
      let seed = 7;
      const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      spots.steam = [0, 1, 2, 3].map(() => {
        const [c, g] = canvasOf(96, 96, 1);
        const wisp = mix(T.pale, WHITE, 0.25);
        for (let i = 0; i < 40; i++) {
          const a = chance() * TAU;
          const d = 27 * Math.sqrt(chance());
          const x = 48 + Math.cos(a) * d;
          const y = 48 + Math.sin(a) * d;
          const q = 10 + 11 * chance();
          const grad = g.createRadialGradient(x, y, 0, x, y, q);
          const thick = 0.05 + 0.09 * chance();
          grad.addColorStop(0, css(wisp, thick));
          grad.addColorStop(0.5, css(wisp, thick * 0.45));
          grad.addColorStop(1, css(wisp, 0));
          g.fillStyle = grad;
          g.fillRect(0, 0, 96, 96);
        }
        return c;
      });
      return spots;
    }

    // ---------------------------------------------------------------- a frame

    /** A note starts: its key lights up, and with effects on sparks fly from it. */
    strike(index, kind) {
      if (!this.visible || !this.L) return;
      const bars = this.bars.filter((x) => x.index === index && x.key);
      if (kind === 'ok') { this.okBars = bars; this.okAge = 0; }
      if (bars.length && this.effects) {
        this.landed = 0;
        this.struck = bars;
        for (const b of bars) {
          const k = b.key;
          // In a fast run every landing gets fewer sparks, and so does each note of a chord: the air would only fill
          // with them.
          const sec = (b.w1 - b.w0) * this.msPerWhole / 1000 / (this.player.speed || 1);
          const many = Math.round(clamp(sec * 34, 5, 18) / Math.sqrt(bars.length));
          for (let i = 0; i < many; i++) {
            const a = (Math.random() - 0.5) * 1.9;
            const v = 130 + Math.random() * 330;
            this._throw(SPARK, b.hand, k.mid + (Math.random() - 0.5) * k.bw * 0.8, this.L.lineY - 2, Math.sin(a) * v * 0.75, -Math.cos(a) * v, 0.32 + Math.random() * 0.5, 1 + Math.random() * 0.9);
          }
        }
      }
      this.kick();
    }

    _throw(kind, hand, x, y, vx, vy, life, size) {
      const p = this.air;
      if (p.n >= MANY) return;
      const i = p.n++;
      p.kind[i] = kind;
      p.hand[i] = hand;
      p.x[i] = x;
      p.y[i] = y;
      p.vx[i] = vx;
      p.vy[i] = vy;
      p.age[i] = 0;
      p.life[i] = life;
      p.size[i] = size;
      p.turn[i] = Math.random() * TAU;
      p.look[i] = (Math.random() * 4) | 0;
    }

    _alive() { return this.air.n > 0 || this.landed < LAND_SEC; }

    /** Moves what is in the air, and lets a sounding note give off more. */
    _age(dt) {
      const p = this.air;
      dt = Math.min(dt, 0.05);
      this.clock += dt;
      this.landed = Math.min(LAND_SEC, this.landed + dt);
      const drag = Math.exp(-dt * 1.7);
      for (let i = 0; i < p.n; i++) {
        p.age[i] += dt;
        if (p.age[i] >= p.life[i]) {
          const j = --p.n;
          for (const list of this.airLists) list[i] = list[j];
          i--;
          continue;
        }
        if (p.kind[i] === SPARK) p.vy[i] += 560 * dt;
        else {
          // Warm air wavers as it rises.
          p.vx[i] = p.vx[i] * drag + Math.sin(this.clock * 3.1 + p.turn[i] + p.y[i] * 0.03) * (p.kind[i] === EMBER ? 95 : 34) * dt;
          p.vy[i] *= p.kind[i] === EMBER ? Math.exp(-dt * 0.9) : Math.exp(-dt * 0.35);
        }
        p.x[i] += p.vx[i] * dt;
        p.y[i] += p.vy[i] * dt;
      }
      const on = this.on;
      if (!on.length || !this.effects || !this.player.playing) { this.owed[0] = this.owed[1] = 0; return; }
      const y = this.L.lineY - 2;
      // Several keys share what comes off: more than for one, but not as many times as there are keys.
      const share = Math.sqrt(on.length);
      this.owed[0] += dt * 52 * share;
      this.owed[1] += dt * 17 * share;
      while (this.owed[0] >= 1) {
        this.owed[0]--;
        const b = on[(Math.random() * on.length) | 0];
        this._throw(EMBER, b.hand, b.key.mid + (Math.random() - 0.5) * b.key.bw, y, (Math.random() - 0.5) * 46, -(46 + Math.random() * 150), 0.45 + Math.random() * 0.95, 3 + Math.random() * 5);
      }
      while (this.owed[1] >= 1) {
        this.owed[1]--;
        const b = on[(Math.random() * on.length) | 0];
        this._throw(STEAM, b.hand, b.key.mid + (Math.random() - 0.5) * b.key.bw * 0.7, y - 4, (Math.random() - 0.5) * 14, -(52 + Math.random() * 62), 1.2 + Math.random() * 0.9, b.key.bw * (0.45 + Math.random() * 0.35));
      }
    }

    /** The bars that sound at a place in the music, with what is left of each (whole notes); none before the start. */
    _sounding(w, strips, F, out) {
      out.length = 0;
      if (!F.cur) return out;
      const bars = this.bars;
      const tol = this._tol();
      for (let s = 0; s < strips.length; s++) {
        const shift = strips[s][0];
        const from = strips[s][1];
        const to = strips[s][2];
        for (let i = firstFrom(bars, w - shift + tol) - 1; i >= 0; i--) {
          const b = bars[i];
          if (b.w0 >= to - EPS) continue;
          if (b.w0 < from - EPS || b.w0 + shift < w - this.longest - tol) break;
          const end = Math.min(b.w1, to) + shift;
          if (end <= w + EPS || !b.key || out.includes(b)) continue;
          b.rest = end - w;
          out.push(b);
        }
      }
      return out;
    }

    /** Says what is struck: for two hands each one's notes. */
    _speak(F) {
      if (F.active === this.spoken) return;
      this.spoken = F.active;
      if (!F.active) return;
      const now = this.bars.filter((b) => b.index === F.active.index);
      this.live.textContent = this.hands < 2 ? now.map((b) => b.name).reverse().join(' ') :
        ['sağ el ', 'sol el '].map((words, hand) => {
          const names = now.filter((b) => b.hand === hand).map((b) => b.name).reverse();
          return names.length ? words + names.join(' ') : '';
        }).filter(Boolean).join(', ');
    }

    draw() {
      const { ctx, L, dpr } = this;
      if (!L || !this.color || !this.width || !this.skins) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const pos = this.target + this.off;
      const right = pos + L.lineY / L.px;
      const strips = this.strips(pos - NEAR_PX / L.px, right);
      if (strips.range && strips.range !== this.tagRange) this._wrapTags(strips.range);
      const F = this._find(pos, strips, this.F);
      this.active = F.active;
      this._drawCount();
      ctx.clearRect(0, 0, this.width, this.height);
      this.fadeIn = this.appear < APPEAR_SEC ? this.appear / APPEAR_SEC : 1;
      // The keys follow the target rather than the gliding picture, so that a step shows at once.
      const T = Math.abs(this.off) * L.px > NEAR_PX ? this._find(this.target, strips, this.G) : F;
      this._sounding(this.target, strips, T, this.down);
      this._sounding(pos, strips, F, this.on);
      this._drawGlow();
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, L.cw, L.lineY);
      ctx.clip();
      if (this.pale.length) this._drawPale(pos, strips, right);
      this._drawBars(pos, strips, right, F);
      this._drawBurn();
      this._drawTags();
      ctx.restore();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.drawImage(this.fade, 0, 0, L.cw, TOP_FADE);
      ctx.globalCompositeOperation = 'source-over';
      this._drawHints(F);
      for (const b of this.down) this._drawKey(b.key, b);
      this._drawAir();
      this._speak(F);
    }

    /** The bars of the hand that is not practised: they show what goes with it, and light no key. */
    _drawPale(pos, strips, right) {
      const { ctx, L, pale } = this;
      ctx.globalAlpha = 0.3 * this.fadeIn;
      for (let s = strips.length - 1; s >= 0; s--) {
        const shift = strips[s][0];
        for (let i = firstFrom(pale, Math.min(strips[s][2], right - shift) + EPS) - 1; i >= 0; i--) {
          const b = pale[i];
          if (b.w0 >= strips[s][2] - EPS) continue;
          if (b.w0 < strips[s][1] - EPS || b.w0 + shift < pos - this.longest) break;
          const w1 = Math.min(b.w1, strips[s][2]) + shift;
          if (w1 > pos && b.key) this._bar(b, LATER, L.lineY - (w1 - pos) * L.px + 2, L.lineY - (b.w0 + shift - pos) * L.px);
        }
      }
      ctx.globalAlpha = 1;
    }

    /** The bars in view; fills the hit list for taps, which the numbers are drawn from as well. */
    _drawBars(pos, strips, right, F) {
      const { ctx, L, bars } = this;
      const px = L.px;
      const tol = this._tol();
      const still = !this.player.playing && this.off === 0 && !this.drag;
      const hits = this.hits;
      const pool = this.hitPool;
      let n = 0;
      ctx.globalAlpha = this.fadeIn;
      for (let s = strips.length - 1; s >= 0; s--) {
        const shift = strips[s][0];
        const from = strips[s][1];
        const to = strips[s][2];
        // From the last bar that starts within view, back to the one still sounding.
        for (let i = firstFrom(bars, Math.min(to, right - shift) + EPS) - 1; i >= 0; i--) {
          const b = bars[i];
          if (b.w0 >= to - EPS) continue;
          if (b.w0 < from - EPS) break;
          const w0 = b.w0 + shift;
          const w1 = Math.min(b.w1, to) + shift;
          if (w1 <= pos + tol) { if (w0 < pos - this.longest) break; continue; }
          if (F.counting && w0 < F.startW - EPS) continue;
          const k = b.key;
          if (!k) continue;
          const sounding = !!F.cur && w0 <= pos + tol;
          // Before the song its first bars stand on the keys; any other one at the keys has gone into them.
          const next = !!F.next && Math.abs(w0 - F.nextAt) < EPS;
          if (w0 <= pos + tol && !sounding && !next) continue;
          const kind = sounding || next ? NEXT : LATER;
          let y1 = L.lineY - (w0 - pos) * px;
          // A sliver of air before the next note on the same key, so that two notes never look like one.
          let y0 = L.lineY - (w1 - pos) * px + Math.min(3, (w1 - w0) * px * 0.2);
          if (still) { y0 = Math.round(y0); y1 = Math.round(y1); }
          this._bar(b, kind, y0, y1);
          const hit = pool[n] || (pool[n] = { index: 0, x0: 0, x1: 0, y0: 0, y1: 0, key: null, tag: null, tagX: 0, kind: 0, foot: 0, head: 0 });
          hit.index = b.index;
          hit.x0 = k.bx;
          hit.x1 = k.bx + k.bw;
          hit.y0 = Math.max(0, y0);
          hit.y1 = Math.min(L.lineY, y1);
          hit.key = k;
          hit.tagX = strips.range && from !== -Infinity ? b.loopX : b.tagX;
          hit.tag = hit.tagX > 0 ? this.tags.get(this._tagId(b)) : null;
          hit.kind = kind;
          hit.head = y0;
          hit.foot = y1;
          hits[n++] = hit;
        }
      }
      hits.length = n;
    }

    /** One bar from its sprite's three parts; a very short one is squeezed. */
    _bar(b, kind, y0, y1) {
      const k = b.key;
      const s = this.skins[b.hand][(k.black ? 'b' : 'w') + kind];
      const { ctx, dpr } = this;
      const x = k.bx - s.halo;
      const top = y0 - s.halo;
      const bottom = y1 + s.halo;
      const cap = Math.min(s.cap, (bottom - top) / 2);
      const sc = s.cap * dpr;
      const sw = s.c.width;
      ctx.drawImage(s.c, 0, 0, sw, sc, x, top, s.w, cap);
      if (bottom - top > 2 * cap) ctx.drawImage(s.c, 0, sc + 2 * dpr, sw, 4 * dpr, x, top + cap, s.w, bottom - top - 2 * cap);
      ctx.drawImage(s.c, 0, s.c.height - sc, sw, sc, x, bottom - cap, s.w, cap);
    }

    /**
     * Each bar's finger at its lower end, where it is read as the bar comes to the key; in a short bar, in its middle.
     * After the light, which would wash it out.
     */
    _drawTags() {
      this.ctx.globalAlpha = this.fadeIn;
      for (const h of this.hits) {
        const t = h.tag;
        if (t) this._number(t, h.kind === NEXT, h.tagX, h.foot - this._tagUp(t, h.foot - h.head));
      }
      this.ctx.globalAlpha = 1;
    }

    /** A dot on every key that comes next, unless it is down already. */
    _drawHints(F) {
      if (!F.next) return;
      for (let i = firstFrom(this.bars, F.next.w0 - EPS); i < this.bars.length && this.bars[i].w0 < F.next.w0 + EPS; i++) {
        const b = this.bars[i];
        if (b.key && !this.down.some((d) => d.key === b.key)) this._drawHint(b.key, this.tones[b.hand]);
      }
    }

    _drawHint(k, T) {
      const { ctx, L } = this;
      const y = k.black ? L.keyTop + k.h * 0.74 : this.height - L.kh * 0.27;
      ctx.globalAlpha = 0.9 * this.fadeIn;
      ctx.fillStyle = css(k.black ? T.light : T.blue);
      ctx.beginPath();
      ctx.arc(k.mid, y, clamp(L.ww * 0.1, 2.5, 5.5), 0, TAU);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    /** The pressed key: blue, sunk by its front edge, with the finger's number on it. */
    _drawKey(k, bar) {
      const { ctx, L } = this;
      const T = this.tones[bar.hand];
      const id = (k.black ? 'b' : 'w') + bar.hand;
      const top = L.keyTop;
      const h = k.black ? k.h - 5 : this.height - top;
      // One gradient a layout for each kind of key and hand: made at the first press.
      if (!L.press) L.press = {};
      if (!L.press[id]) {
        const g = ctx.createLinearGradient(0, top, 0, top + h);
        g.addColorStop(0, css(mix(T.blue, WHITE, 0.5)));
        g.addColorStop(0.25, css(mix(T.blue, WHITE, k.black ? 0.12 : 0.22)));
        g.addColorStop(1, css(k.black ? T.deep : T.blue));
        L.press[id] = g;
      }
      ctx.fillStyle = L.press[id];
      if (k.black) rounded(ctx, k.x, top - 2, k.w, h + 3, Math.max(2, L.ww * 0.07));
      else this._whitePath(ctx, k, 1);
      ctx.fill();
      const t = this.tags.get(this._tagId(bar));
      if (t) this._number(t, true, k.mid, k.black ? top + h * 0.78 : this.height - L.kh * 0.2);
    }

    /** How far a landing's flash has gone (1 at the landing, then down to 0), and how the light flickers now. */
    _burst() { return this.effects && this.landed < LAND_SEC ? 1 - this.landed / LAND_SEC : 0; }
    _waver() {
      // Alive while the music plays; stopped on a note, a steady light.
      return this.effects && this.player.playing ? 0.86 + 0.09 * Math.sin(this.clock * 23) + 0.05 * Math.sin(this.clock * 41 + 1.3) : 0.6;
    }

    /** The light round the place where a bar meets its key, under the bars, so that it never washes one out. */
    _drawGlow() {
      const { ctx, L } = this;
      const y = L.lineY;
      const burst = this._burst();
      ctx.globalCompositeOperation = 'lighter';
      // The lights of close keys add up: each gives a little less for it.
      const dim = 1 / Math.sqrt(Math.sqrt(Math.max(1, this.on.length)));
      if (burst) {
        for (const b of this.struck) {
          const wide = b.key.bw * 1.9;
          ctx.globalAlpha = 0.72 * burst * burst * dim;
          ctx.drawImage(this.lights[b.hand].beam, b.key.mid - wide / 2, y - L.beamH, wide, L.beamH);
        }
      }
      for (const b of this.on) {
        const wide = Math.max(b.key.bw, L.ww * 0.7) * (3.5 + 1.6 * burst);
        ctx.globalAlpha = Math.min(1, (this.effects ? 0.72 : 0.34) * this._waver() + 0.4 * burst) * dim;
        ctx.drawImage(this.lights[b.hand].glow, b.key.mid - wide / 2, y - wide * 0.52, wide, wide);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    /** The sounding bars' ends, burning away at their keys. */
    _drawBurn() {
      if (!this.on.length || !this.effects) return;
      const { ctx, L } = this;
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = (this.player.playing ? 0.95 : 0.5) * this._waver();
      for (const b of this.on) {
        const tall = Math.min(40, b.rest * L.px);
        ctx.drawImage(this.lights[b.hand].burn, b.key.bx, L.lineY - tall, b.key.bw, tall);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    /** The white-hot lines on the keys, the steam and the sparks. All of it adds to what lies under it. */
    _drawAir() {
      const { ctx, L, air: p } = this;
      const y = L.lineY;
      ctx.globalCompositeOperation = 'lighter';
      if (this.effects) {
        for (let i = 0; i < p.n; i++) {
          if (p.kind[i] !== STEAM) continue;
          const t = p.age[i] / p.life[i];
          const size = p.size[i] * (1 + 3.4 * t);
          ctx.globalAlpha = 0.34 * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.05)) * (1 - 0.4 * t);
          ctx.drawImage(this.lights[p.hand[i]].steam[p.look[i]], p.x[i] - size / 2, p.y[i] - size / 2, size, size);
        }
        const burst = this._burst();
        for (const b of this.on) {
          const flat = b.key.bw * (1.7 + 0.9 * burst);
          ctx.globalAlpha = Math.min(1, 0.8 * this._waver() + 0.3 * burst);
          ctx.drawImage(this.lights[b.hand].hot, b.key.mid - flat / 2, y - flat * 0.12, flat, flat * 0.24);
        }
      }
      if (this.okBars.length && this.okAge < OK_SEC) this.okBars.forEach((b) => this._drawOk(b.key));
      if (this.effects && p.n) {
        for (let i = 0; i < p.n; i++) {
          if (p.kind[i] !== EMBER) continue;
          const t = p.age[i] / p.life[i];
          const size = p.size[i] * (1 - 0.45 * t);
          ctx.globalAlpha = (1 - t) * (0.65 + 0.35 * Math.sin(this.clock * 31 + p.turn[i]));
          ctx.drawImage(this.lights[p.hand[i]].ember, p.x[i] - size / 2, p.y[i] - size / 2, size, size);
        }
        // Sparks are streaks along their way.
        ctx.lineCap = 'round';
        for (let hand = 0; hand < this.hands; hand++) {
          ctx.strokeStyle = css(this.tones[hand].pale);
          for (let i = 0; i < p.n; i++) {
            if (p.kind[i] !== SPARK || p.hand[i] !== hand) continue;
            const t = p.age[i] / p.life[i];
            ctx.globalAlpha = (1 - t) * 0.95;
            ctx.lineWidth = p.size[i];
            ctx.beginPath();
            ctx.moveTo(p.x[i], p.y[i]);
            ctx.lineTo(p.x[i] - p.vx[i] * 0.022, p.y[i] - p.vy[i] * 0.022);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    /** The key glows green where the microphone heard the note. */
    _drawOk(k) {
      const { ctx, L, color: C } = this;
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.8 * (1 - this.okAge / OK_SEC);
      ctx.fillStyle = C.ok;
      if (k.black) rounded(ctx, k.x, L.keyTop - 2, k.w, k.h - 2, 3);
      else this._whitePath(ctx, k, 1);
      ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
    }

    /** The note of the bar nearest to a pointer, within 28 px, or -1; the keys themselves are no notes. */
    _pickAt(e) {
      const box = this.canvas.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      if (!this.L || y < 0 || y > this.L.lineY || x < 0 || x > box.width) return -1;
      let best = 28;
      let index = -1;
      for (const h of this.hits) {
        const d = Math.hypot(Math.max(h.x0 - x, 0, x - h.x1), Math.max(h.y0 - y, 0, y - h.y1));
        if (d < best) { best = d; index = h.index; }
      }
      return index;
    }
  }

  BF.views.keys = { Flow: KeysFlow, panel, mini };
  BF.keyboard = { keysFrom, whiteIndex, whiteMidi };
})(typeof window !== 'undefined' ? window : globalThis);
