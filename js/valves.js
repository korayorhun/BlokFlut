/*
 * Nota Akışı — the trumpet and the baritone: the three valves beside the score, their small pictures in lists, and their
 * flow, in which the notes come from the right onto the valves' buttons.
 *
 * In the flow the valves lie on their side, the first one on top, with their buttons pointing to the notes. A note is a
 * disc for each valve it presses, in that valve's row and with its number; a note without valves is one tall ring across
 * the rows. When it is heard its discs push their buttons in, which turn blue; the ring only rests against the buttons.
 * The same valves give several notes, so that the names under the rows matter more here than anywhere: each has its
 * register word (flow.js). Notes too close to each other for the song's discs have smaller ones.
 *
 * Cost: the valves are one SVG, and a button's way in is a short transition of it. A frame draws the discs from sprites
 * and the names.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const { SideFlow, K, clamp, nameGapPx } = BF.flow;
  const { NEXT, TAU, PAD, HALO } = K;
  const NS = 'http://www.w3.org/2000/svg';

  // The drawing's measures, in the distance between two valves: from the cap to a button's top, how far a button goes
  // in, and the room an outer valve takes beyond its middle.
  const REST = 0.6;
  const GO = 0.26;
  const HALF = 0.36;
  // How long a button takes to go in (seconds; the transition in app.css is the same).
  const GO_SEC = 0.07;

  let count = 0;
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  const isOpen = (f) => f === 'ooo';

  // ------------------------------------------------------------------ the valves

  /**
   * Draws three valves standing upright into a group: `P` apart, the first one's cap at (0, 0), its button above, its
   * casing `len` long below. `foot`: with the caps at the lower end; `tubes`: [height, thickness, how far it runs out
   * on both sides] of those between the casings, in the valves' distance.
   * The buttons are groups of their own (.vp), under the caps, as their stems go into these.
   */
  function drawValves(svg, parent, P, o) {
    const id = 'vb' + (++count);
    const url = (k) => `url(#${id}${k})`;
    const defs = el('defs', {}, svg);
    const grad = (key, dir, stops) => {
      const g = el('linearGradient', { id: id + key, x1: 0, y1: 0, x2: dir === 'h' ? 1 : 0, y2: dir === 'h' ? 0 : 1 }, defs);
      for (const [at, color] of stops) el('stop', { offset: at, 'stop-color': color }, g);
    };
    const brass = [[0, '#6a4612'], [0.1, '#a97726'], [0.24, '#f3d282'], [0.31, '#fff3c9'], [0.4, '#e9bf5f'], [0.62, '#b98228'], [0.86, '#76500f'], [1, '#c08f36']];
    grad('casing', 'h', brass);
    grad('tube', 'v', brass);
    grad('cap', 'h', [[0, '#7d5516'], [0.12, '#c8963a'], [0.27, '#fff1c2'], [0.4, '#f0c868'], [0.65, '#c08a2d'], [0.88, '#835a14'], [1, '#d3a347']]);
    grad('steel', 'h', [[0, '#6b7077'], [0.22, '#f4f6f8'], [0.45, '#c3c8ce'], [0.78, '#80868e'], [1, '#c9cdd3']]);
    grad('pearl', 'h', [[0, '#cfd9dd'], [0.2, '#ffffff'], [0.42, '#f4e8f0'], [0.6, '#e6f1f3'], [0.8, '#f7f2e6'], [1, '#c4cdd2']]);
    const rect = (g, x, y, w, h, fill, r) => {
      const a = { x: (x * P).toFixed(2), y: (y * P).toFixed(2), width: (w * P).toFixed(2), height: (h * P).toFixed(2) };
      if (fill) a.fill = fill;
      if (r) a.rx = (r * P).toFixed(2);
      return el('rect', a, g);
    };
    const len = o.len / P;

    const tops = [0, 1, 2].map((i) => {
      const g = el('g', { class: 'vp', transform: `translate(${(i * P).toFixed(2)} 0)` }, parent);
      const top = el('g', { class: 'vp-top' }, g);
      rect(top, -0.05, -REST + 0.14, 0.1, REST + 0.2, url('steel'));
      rect(top, -0.26, -REST + 0.055, 0.52, 0.1, url('steel'), 0.03);
      rect(top, -0.225, -REST, 0.45, 0.085, url('pearl'), 0.04);
      const blue = el('g', { class: 'vp-blue' }, top);
      rect(blue, -0.26, -REST + 0.055, 0.52, 0.1, '', 0.03);
      rect(blue, -0.225, -REST, 0.45, 0.085, '', 0.04);
      rect(blue, -0.18, -REST + 0.014, 0.36, 0.022, 'rgba(255,255,255,0.5)', 0.011);
      rect(blue, -0.235, -REST + 0.094, 0.47, 0.018, 'rgba(255,255,255,0.28)', 0.009);
      return g;
    });

    const body = el('g', { class: 'vb-body' }, parent);
    // The tubes, behind the casings.
    for (const [y, h, out] of o.tubes) if (y < len) rect(body, -out, y, 2 + 2 * out, h, url('tube'));
    for (let i = 0; i < 3; i++) {
      const g = el('g', { transform: `translate(${(i * P).toFixed(2)} 0)` }, body);
      rect(g, -0.3, 0.1, 0.6, len - 0.1, url('casing'));
      rect(g, -0.3, 0.17, 0.6, 0.05, 'rgba(40,22,0,0.34)');
      rect(g, -0.13, -0.05, 0.26, 0.08, url('steel'), 0.02);
      for (const y of o.foot ? [0, len - 0.03] : [0]) {
        rect(g, -0.345, y, 0.69, 0.17, url('cap'), 0.035);
        // The milled edge of a cap: fine grooves, closer towards its sides, where it turns away.
        const lines = [];
        for (let k = -9; k <= 9; k++) lines.push(`M${(0.33 * Math.sin(k * Math.PI / 20) * P).toFixed(2)} ${((y + 0.045) * P).toFixed(2)}v${(0.09 * P).toFixed(2)}`);
        el('path', { d: lines.join(''), class: 'vb-mill', 'stroke-width': (0.013 * P).toFixed(2) }, g);
      }
      if (len > 0.95) {
        rect(g, -0.318, 0.8, 0.636, 0.05, url('cap'), 0.015);
        rect(g, -0.3, 0.85, 0.6, 0.025, 'rgba(40,22,0,0.3)');
      }
    }
    return tops;
  }

  /** A valve's number on its casing, round (x, y); it lights up with its button. */
  function drawNumber(svg, x, y, P, text) {
    const g = el('g', { class: 'vp-plate', transform: `translate(${x.toFixed(2)} ${y.toFixed(2)})` }, svg);
    const r = clamp(P * 0.165, 8, 17);
    el('circle', { r: r.toFixed(2) }, g);
    el('text', { y: (r * 0.44).toFixed(2), 'text-anchor': 'middle', 'font-size': (r * 1.25).toFixed(1) }, g).textContent = text;
    return g;
  }

  /** Lights what a fingering presses: `parts` has a list of elements for each valve. */
  function light(parts, f, ghost) {
    parts.forEach((els, i) => {
      const on = !!f && f[i] === 'x';
      for (const e of els) {
        e.classList.toggle('is-on', on && !ghost);
        e.classList.toggle('is-next', on && ghost);
      }
    });
  }

  // ------------------------------------------------------------------ the valves beside the score

  const WIDE = 356;

  /** The valves as the player holds them, the first nearest to the mouthpiece; a ring over all three for none. */
  function panel(container, inst, options) {
    let low = !!options && options.orientation === 'horizontal';
    let note = null;
    let ghost = false;
    let parts = null;
    let none = null;

    function build() {
      container.textContent = '';
      const P = low ? 58 : 88;
      const len = (low ? 0.88 : 1.62) * P;
      const x0 = WIDE / 2 - P;
      const ring = low ? 0.34 : 0.3;
      const cap = 5 + (ring + 0.07 + REST) * P;
      const h = cap + len + 0.14 * P + (low ? 4 : 7);
      const svg = el('svg', { viewBox: `0 0 ${WIDE} ${h.toFixed(1)}`, class: 'vb', role: 'img', 'aria-label': inst.name + ' pistonları' }, container);
      svg.style.setProperty('--vp-go', (GO * P).toFixed(2) + 'px');
      const tops = drawValves(svg, el('g', { transform: `translate(${x0} ${cap.toFixed(2)})` }, svg), P, { len, foot: true, tubes: [low ? [0.68, 0.15, x0 / P] : [0.98, 0.2, x0 / P]] });
      parts = tops.map((g, i) => [g, drawNumber(svg, x0 + i * P, cap + 0.49 * P, P, String(i + 1))]);
      none = el('g', { class: 'vp-none' }, svg);
      const w = 2.5 * P;
      el('rect', { x: (WIDE / 2 - w / 2).toFixed(2), y: 5, width: w.toFixed(2), height: (ring * P).toFixed(2), rx: (ring * P / 2).toFixed(2) }, none);
      el('text', { x: WIDE / 2, y: (5 + ring * P * 0.73).toFixed(2), 'text-anchor': 'middle', 'font-size': (ring * P * 0.66).toFixed(1) }, none).textContent = '0';
      apply();
    }

    function apply() {
      const f = note ? inst.fingering(note.midi, note) : null;
      light(parts, f, ghost);
      none.classList.toggle('is-on', !!f && isOpen(f) && !ghost);
      none.classList.toggle('is-next', !!f && isOpen(f) && ghost);
    }

    build();
    return {
      show(n, o) {
        note = n;
        ghost = !!(o && o.ghost);
        apply();
      },
      setRange() {},
      setOrientation(o) {
        const want = o === 'horizontal';
        if (want === low) return;
        low = want;
        build();
      }
    };
  }

  /** The three valves from above, as fingering charts have them, as an SVG string: blue and full is pressed. */
  function mini(inst, midi) {
    const f = inst.fingering(midi);
    const out = [0, 1, 2].map((i) => {
      const x = 10 + i * 19;
      const on = !!f && f[i] === 'x';
      return `<circle cx="${x}" cy="18" r="8.2" class="${on ? 'm-down' : 'm-up'}"/><text x="${x}" y="21.6" class="${on ? 'm-num' : 'm-num off'}">${i + 1}</text>`;
    });
    return `<svg class="mini-valves${f ? '' : ' mini-none'}" viewBox="0 0 58 36" aria-hidden="true">${out.join('')}</svg>`;
  }

  // ------------------------------------------------------------------ the flow

  class ValvesFlow extends SideFlow {
    _says() { return 'Akış: notalar sağdan sola pistonlara akar; düğmelere vardığı an çalınır'; }

    _makeStand() {
      super._makeStand();
      this.block = null;
      this.parts = [];
      // The note whose discs are on the buttons, and for how long.
      this.heldBar = null;
      this.heldFor = Infinity;
    }

    // ---------------------------------------------------------------- layout

    _standBottom() { return this.block.bottom; }

    _fullScale() { return this._wholeScale(0); }

    /** The valves' distance (in 84ths of it: the letters go by that) that leaves room for this many lines of names. */
    _wholeScale(lines) {
      const room = this.height - this.chipRoom - 2 * this.L.m - (lines ? this._under(lines, 1) : 0);
      return Math.min(room / (2 + 2 * HALF), 116, this._face() * 0.6) / 84;
    }

    /** Where the buttons end and the notes' ways begin: a quarter of a wide stage, a little more of a phone's. */
    _face() {
      const W = this.width;
      return Math.round(clamp(W * (W < 520 ? 0.3 : 0.25), 88, 330));
    }

    _fit(lines) {
      const W = this.width;
      const H = this.height - this.chipRoom;
      const L = this.L;
      const s = L.scale = this._wholeScale(lines);
      const P = 84 * s;
      const names = this._block(lines);
      const tall = (2 + 2 * HALF) * P + this._under(lines, s);
      const top = Math.max(L.m, (H - tall) / 2);
      const face = this._face();
      const first = top + HALF * P;
      this.block = { pitch: P, first, face, cap: face - REST * P, top, bottom: first + (2 + HALF) * P };
      const D0 = clamp(P * 0.42, 16, W < 520 ? 24 : 46);
      L.crop = false;
      // The canvas: the rows with the glow round their discs, and the names.
      L.cx = 0;
      L.cy = Math.max(0, Math.floor(first - D0 / 2 - 2 * HALO));
      L.cw = W;
      L.ch = Math.max(1, Math.min(H, Math.ceil(top + tall + 2 * PAD)) - L.cy);
      L.rowY = [0, 1, 2].map((i) => first + i * P - L.cy);
      L.guideX = [face + 3, face + 3, face + 3];
      L.bodyRight = face;
      L.band = null;
      // A disc touches its button when its time has come.
      L.lineX = face + D0 / 2;
      this._fitTime(D0);
      L.lineX = face + L.dot / 2;
      this._pace();
      this._fitNames(lines, names, L.rowY[2] + HALF * P + nameGapPx(s) - PAD);
      // Under the valves the names have nothing to stop at: each goes on with its note's time to the end.
      L.nameMinX = L.lineX - Math.max(0, ...L.cls.hw[0]) - 2;
      L.hitBottom = lines ? L.nameY + names - PAD : L.rowY[2] + L.dot / 2;
    }

    _placeStand() {
      const B = this.block;
      this.stand.textContent = '';
      const svg = el('svg', { viewBox: `0 0 ${this.width} ${this.height}`, class: 'vb' }, this.stand);
      svg.style.setProperty('--vp-go', (GO * B.pitch).toFixed(2) + 'px');
      // Upright, then laid down: the first valve on top, the buttons to the right.
      const lying = el('g', { transform: `translate(${B.cap.toFixed(2)} ${B.first.toFixed(2)}) rotate(90)` }, svg);
      const tops = drawValves(svg, lying, B.pitch, { len: B.cap + 4, tubes: [[0.98, 0.2, 0], [1.42, 0.16, 0]] });
      this.parts = tops.map((g, i) => [g, drawNumber(svg, B.cap - 0.49 * B.pitch, B.first + i * B.pitch, B.pitch, String(i + 1))]);
      // The buttons as they were: _press only tells what changes.
      this._show(this.recShown);
    }

    _show(f) { light(this.parts, f || null, false); }

    /** The rows' guides, from the buttons to the right edge. */
    _drawGuides() {
      const { ctx, L, color: C, dpr } = this;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) ctx.rect(L.guideX[i], Math.round(L.rowY[i] * dpr - 0.5) / dpr, L.cutX - L.guideX[i], 1 / dpr);
      ctx.fillStyle = C.sep;
      ctx.fill();
    }

    _paintDiscs() { this.sheets = new Map(); }

    /** The sheet of one size: the discs 1 to 3 and the tall ring, each as the next note's and as a later one's. */
    _sheet(size) {
      const key = Math.round(size * 2);
      let d = this.sheets.get(key);
      if (d) return d;
      const { dpr, block: B } = this;
      const D = key / 2;
      const side = D + 2 * HALO;
      const cell = Math.ceil(side * dpr);
      const tall = Math.ceil((side + 2 * B.pitch) * dpr);
      const c = document.createElement('canvas');
      c.width = 2 * cell;
      c.height = 3 * cell + tall;
      const g = c.getContext('2d');
      for (const next of [true, false]) {
        for (let i = 0; i < 3; i++) {
          g.setTransform(dpr, 0, 0, dpr, next ? 0 : cell, i * cell);
          this._disc(g, side / 2, side / 2, String(i + 1), next, false, 0, this.tone, D);
        }
        g.setTransform(dpr, 0, 0, dpr, next ? 0 : cell, 3 * cell);
        this._disc(g, side / 2, side / 2 + B.pitch, '0', next, true, 2 * B.pitch, this.tone, D);
      }
      d = { c, side, cell, tall };
      this.sheets.set(key, d);
      return d;
    }

    // ---------------------------------------------------------------- a frame

    _age(dt) {
      super._age(dt);
      this.heldFor += dt;
    }

    _alive() { return (!!this.struck && this._landing(this.struck) < 1) || this.heldFor < GO_SEC; }

    _topRow(b) { return b.fingering && !isOpen(b.fingering) ? b.fingering.indexOf('x') : 0; }

    /** A note's discs, or its tall ring, with their middle at x. */
    _drawNote(f, x, next, size = this.L.dot) {
      const { ctx, L, dpr } = this;
      const d = this._sheet(size);
      const sx = next ? 0 : d.cell;
      const at = Math.round((x - d.side / 2) * dpr) / dpr;
      if (isOpen(f)) {
        ctx.drawImage(d.c, sx, 3 * d.cell, d.cell, d.tall, at, Math.round((L.rowY[0] - d.side / 2) * dpr) / dpr, d.cell / dpr, d.tall / dpr);
        return;
      }
      for (let i = 0; i < 3; i++) {
        if (f[i] !== 'x') continue;
        ctx.drawImage(d.c, sx, i * d.cell, d.cell, d.cell, at, Math.round((L.rowY[i] - d.side / 2) * dpr) / dpr, d.cell / dpr, d.cell / dpr);
      }
    }

    /** Where the sounding note's discs are: they go in with their buttons. The ring stays where it is. */
    _heldX(f) {
      const u = 1 - Math.min(1, this.heldFor / GO_SEC);
      return this.L.lineX - (isOpen(f) ? 0 : GO * this.block.pitch * (1 - u * u));
    }

    /** Under the notes to come: the sounding one, on its buttons. */
    _drawUnder(strips, F) {
      const b = this._held(strips, F);
      if (b !== this.heldBar) { this.heldBar = b; this.heldFor = 0; }
      const f = b && b.fingering;
      if (!f) return;
      const { L } = this;
      const x = this._heldX(f);
      const land = this._landing(b);
      if (land < 1) {
        if (isOpen(f)) this._ripple(x, L.rowY[1], L.dot / 2, land, 2 * this.block.pitch);
        else for (let i = 0; i < 3; i++) if (f[i] === 'x') this._ripple(x, L.rowY[i], L.dot / 2, land);
      }
      this._drawNote(f, x, true);
    }

    /** The notes, the furthest first: where two meet the earlier one lies on top. */
    _drawDots() {
      const { L } = this;
      const cut = L.cutX + L.dot / 2;
      for (let k = this.nCols - 1; k >= 0; k--) {
        const f = this.pBar[k].fingering;
        if (f && this.pX[k] <= cut) this._drawNote(f, this.pX[k], this.pKind[k] === NEXT, this._laid(k).size);
      }
    }

    /** Round the discs on the buttons, or the ring. */
    _markPath(f, grow) {
      if (!f) return false;
      const { ctx, L } = this;
      const r = L.dot / 2 + grow;
      const x = this._heldX(f);
      ctx.beginPath();
      if (isOpen(f)) {
        ctx.roundRect(x - r, L.rowY[0] - r, 2 * r, L.rowY[2] - L.rowY[0] + 2 * r, r);
        return true;
      }
      for (let i = 0; i < 3; i++) {
        if (f[i] !== 'x') continue;
        ctx.moveTo(x + r, L.rowY[i]);
        ctx.arc(x, L.rowY[i], r, 0, TAU);
      }
      return true;
    }
  }

  BF.views.valves = { Flow: ValvesFlow, panel, mini };
})(typeof window !== 'undefined' ? window : globalThis);
