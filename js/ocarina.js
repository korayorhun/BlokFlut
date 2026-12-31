/*
 * Nota Akışı — the 12-hole ocarina in alto C: its drawing beside the score, its small pictures in lists, and its flow, in
 * which the notes come from the right into its holes.
 *
 * An ocarina's holes lie all over its body, so that the flow cannot run into a picture of it as it does into the
 * recorder. There the ten fingers stand in a column instead, the left hand's over the right hand's, and a note is a disc
 * for each finger that closes its hole. A middle finger has a small hole beside its own, which it closes too for the
 * lowest notes: its disc has a white dot then. The highest note closes nothing and is one tall ring across the rows.
 *
 * Cost: the column is one SVG that is touched only when the fingering changes. A frame draws the discs from sprites and
 * the names.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const { SideFlow, K, clamp, nameGapPx } = BF.flow;
  const { NEXT, TAU, PAD, HALO } = K;
  const NS = 'http://www.w3.org/2000/svg';

  const HOLE_NAMES = [
    'sol başparmak (arkadaki delik)', 'sağ başparmak (arkadaki delik)',
    'sol işaret', 'sol orta', 'sol yüzük', 'sol serçe',
    'sağ işaret', 'sağ orta', 'sağ yüzük', 'sağ serçe',
    'sol orta, küçük delik', 'sağ orta, küçük delik'
  ];

  let count = 0;
  function el(tag, attrs, parent, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }

  const CLAY = [[0, '#f3c9a0'], [0.45, '#d9935f'], [1, '#9a5230']];
  const isOpen = (f) => !f.includes('x');

  // ------------------------------------------------------------------ the ocarina beside the score

  // Seen as the player thinks of it: the left hand on the left, the mouthpiece towards the player (down).
  const VIEW = [0, 0, 384, 250];
  const BODY = 'M20 98 C18 46 70 14 132 14 C204 14 244 38 300 54 C346 66 370 80 368 100 C366 122 332 136 286 142 ' +
    'C232 149 192 153 168 168 C152 180 148 202 145 230 Q122 238 100 226 C105 196 102 178 88 166 C46 154 22 134 20 98 Z';
  // In the order of a fingering (instruments.js). The thumbs' holes are at the back: they stand under the body.
  const HOLES = [
    { x: 42, y: 206, r: 12, label: 'B', lx: 20, ly: 206, link: [54, 194, 76, 164] },
    { x: 214, y: 200, r: 12, label: 'B', lx: 236, ly: 200, link: [204, 188, 190, 162] },
    { x: 64, y: 72, r: 12, label: 'İ', lx: 64, ly: 49 },
    { x: 112, y: 58, r: 12, label: 'O', lx: 112, ly: 35 },
    { x: 160, y: 54, r: 12, label: 'Y', lx: 160, ly: 31 },
    { x: 206, y: 62, r: 11, label: 'S', lx: 206, ly: 40 },
    { x: 184, y: 114, r: 12, label: 'İ', lx: 184, ly: 137 },
    { x: 232, y: 108, r: 12, label: 'O', lx: 232, ly: 131 },
    { x: 280, y: 103, r: 12, label: 'Y', lx: 280, ly: 126 },
    { x: 326, y: 98, r: 11, label: 'S', lx: 326, ly: 120 },
    { x: 122, y: 90, r: 6.5 },
    { x: 242, y: 77, r: 6.5 }
  ];

  /** The ocarina is wider than tall: it lies the same way on every screen. */
  function panel(container, inst) {
    const id = 'oca' + (++count);
    container.textContent = '';
    const svg = el('svg', { viewBox: VIEW.join(' '), class: 'ocarina', role: 'img', 'aria-label': 'Okarina parmak pozisyonu' }, container);
    const clay = el('radialGradient', { id, cx: 0.36, cy: 0.24, r: 0.8 }, el('defs', {}, svg));
    for (const [at, color] of CLAY) el('stop', { offset: at, 'stop-color': color }, clay);
    el('path', { d: BODY, fill: `url(#${id})`, class: 'rec-outline' }, svg);
    el('path', { d: 'M114 229 L131 230', class: 'oca-slot' }, svg);
    el('text', { x: 135, y: 9, class: 'rec-hand', 'text-anchor': 'middle' }, svg, 'SOL EL');
    el('text', { x: 292, y: 162, class: 'rec-hand', 'text-anchor': 'middle' }, svg, 'SAĞ EL');
    const holes = HOLES.map((h, i) => {
      if (h.link) el('line', { x1: h.link[0], y1: h.link[1], x2: h.link[2], y2: h.link[3], class: 'rec-link' }, svg);
      const g = el('g', { class: 'rec-hole', 'data-hole': i }, svg);
      el('title', {}, g, HOLE_NAMES[i]);
      if (i < 2) el('circle', { cx: h.x, cy: h.y, r: h.r + 4, class: 'rec-badge' }, g);
      el('circle', { cx: h.x, cy: h.y, r: h.r, class: 'rec-pit' }, g);
      const cover = el('circle', { cx: h.x, cy: h.y, r: h.r + 2, class: 'rec-cover' }, g);
      if (h.label) el('text', { x: h.lx, y: h.ly, class: i < 2 ? 'rec-num' : 'oca-num', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g, h.label);
      return { g, cover };
    });
    return {
      show(note, o) {
        const f = note ? inst.fingering(note.midi) : null;
        svg.classList.toggle('rec-ghost', !!(o && o.ghost));
        holes.forEach((h, i) => {
          const on = !!f && f[i] === 'x';
          h.g.classList.toggle('is-on', on);
          h.cover.classList.toggle('show', on);
        });
      },
      setRange() {},
      setOrientation() {}
    };
  }

  /** The holes where they are, without the body, as an SVG string: full is closed. */
  function mini(inst, midi) {
    const f = inst.fingering(midi);
    const dots = HOLES.map((h, i) => `<circle cx="${h.x}" cy="${i < 2 ? 166 : h.y}" r="${i > 9 ? 9 : 17}" class="${f && f[i] === 'x' ? 'm-on' : 'm-off'}"/>`);
    return `<svg class="mini-fing mini-oca${f ? '' : ' mini-none'}" viewBox="20 32 330 156" aria-hidden="true">${dots.join('')}</svg>`;
  }

  // ------------------------------------------------------------------ the flow

  // The rows from the top: which hole of a fingering each finger closes, and the small one that its finger can reach.
  const ROWS = [
    { hole: 0, name: 'Baş' }, { hole: 2, name: 'İşaret' }, { hole: 3, name: 'Orta', small: 10 }, { hole: 4, name: 'Yüzük' }, { hole: 5, name: 'Serçe' },
    { hole: 1, name: 'Baş' }, { hole: 6, name: 'İşaret' }, { hole: 7, name: 'Orta', small: 11 }, { hole: 8, name: 'Yüzük' }, { hole: 9, name: 'Serçe' }
  ];
  // In the distance between two rows: the gap between the hands, what an outer row takes beyond its middle, and all of them.
  const GAP = 0.6;
  const HALF = 0.5;
  const TALL = 9 + GAP + 2 * HALF;
  const rowAt = (i) => i + (i > 4 ? GAP : 0);
  // The largest distance between two rows (px), on a phone's narrow stage too, and the height of a drawing of the usual
  // scale, by which the letters go.
  const PITCH_MAX = 60;
  const PITCH_PHONE = 38;
  const NARROW = 520;
  const USUAL = 260;

  class OcarinaFlow extends SideFlow {
    _says() { return 'Akış: notalar sağdan sola okarinanın deliklerine akar; vardığı an çalınır'; }

    _makeStand() {
      super._makeStand();
      this.block = null;
      this.parts = [];
    }

    // ---------------------------------------------------------------- layout

    _standBottom() { return this.block.bottom; }

    /** The rows' distance that leaves room for this many lines of names under them. */
    _pitch(lines) {
      const room = this.height - this.chipRoom - 2 * this.L.m - (lines ? this._under(lines, 1) : 0);
      return clamp(room / TALL, 4, this.width < NARROW ? PITCH_PHONE : PITCH_MAX);
    }

    _fullScale() { return this._wholeScale(0); }
    _wholeScale(lines) { return Math.min(1.35, this._pitch(lines) * TALL / USUAL); }

    /**
     * The hands' plates for rows P apart, from the right: the holes, the small ones beside the middle fingers', the
     * fingers' names, in full where there is room, and the hand's own at the edge. They take a sixth of the stage, and on
     * a phone what they need.
     */
    _plates(P) {
      const W = this.width;
      const D = clamp(P * 0.72, 5, W < NARROW ? 26 : 38);
      const small = Math.max(1.5, D * 0.22);
      const size = clamp(P * 0.42, 9, 16);
      const hand = P >= 12 && W >= 360 ? clamp(P * 0.36, 9, 13) : 0;
      const edge = clamp(P * 0.22, 3, 10);
      // From the plates' end to the right side of the names, and what lies left of these.
      const holes = edge + D + 2 * small + 8;
      const rest = 5 + 1.6 * hand;
      const face = Math.round(clamp(W * 0.17, holes + 0.85 * size + rest, 210));
      const right = face - holes;
      return { face, line: face - edge - D / 2, r: D / 2, small, size, hand, right, full: right - rest > 3.1 * size };
    }

    _fit(lines) {
      const W = this.width;
      const H = this.height - this.chipRoom;
      const L = this.L;
      const s = L.scale = this._wholeScale(lines);
      const P = this._pitch(lines);
      const names = this._block(lines);
      const tall = TALL * P + this._under(lines, s);
      const top = Math.max(L.m, (H - tall) / 2);
      const first = top + HALF * P;
      const plates = this._plates(P);
      const { face } = plates;
      const D0 = 2 * plates.r;
      this.block = Object.assign(plates, { pitch: P, first, top, bottom: top + TALL * P });
      L.crop = false;
      L.cx = 0;
      L.cy = Math.max(0, Math.floor(first - D0 / 2 - 2 * HALO));
      L.cw = W;
      L.ch = Math.max(1, Math.min(H, Math.ceil(top + tall + 2 * PAD)) - L.cy);
      L.rowY = ROWS.map((r, i) => first + rowAt(i) * P - L.cy);
      L.guideX = ROWS.map(() => face + 2);
      L.bodyRight = face;
      L.band = null;
      // A disc goes into its hole, whose middle is the line.
      L.lineX = plates.line;
      this._fitTime(D0);
      this._fitNames(lines, names, L.rowY[9] + HALF * P + nameGapPx(s) - PAD);
      // As under the valves: each name goes on with its note's time to the end.
      L.nameMinX = Math.max(PAD, L.lineX - Math.max(0, ...L.cls.hw[0]) - 2);
      L.hitBottom = lines ? L.nameY + names - PAD : L.rowY[9] + L.dot / 2;
    }

    /** The two hands' plates of clay with a hole for each finger, and its name where there is room for it. */
    _placeStand() {
      const { pitch: P, first, face, r, small, size, hand, right, full } = this.block;
      const x = this.L.lineX;
      this.stand.textContent = '';
      const svg = el('svg', { viewBox: `0 0 ${this.width} ${this.height}`, class: 'oca-stand' }, this.stand);
      const id = 'oca' + (++count);
      const clay = el('linearGradient', { id, x1: 0, y1: 0, x2: 1, y2: 1 }, el('defs', {}, svg));
      for (const [at, color] of CLAY) el('stop', { offset: at, 'stop-color': color }, clay);
      ['SOL EL', 'SAĞ EL'].forEach((text, k) => {
        const y = first + (rowAt(5 * k) - HALF + 0.03) * P;
        const h = (5 - 0.06) * P;
        el('rect', { x: -20, y: y.toFixed(2), width: face + 20, height: h.toFixed(2), rx: Math.min(14, P * 0.4).toFixed(2), fill: `url(#${id})`, class: 'rec-outline' }, svg);
        if (hand) el('text', { transform: `translate(${(4 + hand * 0.85).toFixed(1)} ${(y + h / 2).toFixed(1)}) rotate(-90)`, 'text-anchor': 'middle', 'font-size': hand.toFixed(1), class: 'oca-hand' }, svg, text);
      });
      this.parts = ROWS.map((row, i) => {
        const y = first + rowAt(i) * P;
        const spot = (cx, radius, hole) => {
          const g = el('g', { class: 'oca-spot', 'data-hole': hole }, svg);
          el('circle', { cx: cx.toFixed(2), cy: y.toFixed(2), r: radius.toFixed(2), class: 'rec-pit' }, g);
          el('circle', { cx: cx.toFixed(2), cy: y.toFixed(2), r: (radius + 0.8).toFixed(2), class: 'oca-lit' }, g);
          return [g, hole];
        };
        if (size <= P) el('text', { x: right.toFixed(1), y: (y + size * 0.35).toFixed(1), 'text-anchor': 'end', style: 'font-size:' + size.toFixed(1) + 'px', class: 'oca-num' }, svg, full ? row.name : row.name[0]);
        return row.small ? [spot(x, r, row.hole), spot(x - r - small - 3, small, row.small)] : [spot(x, r, row.hole)];
      }).flat();
      // The holes as they were: _press only tells what changes.
      this._show(this.recShown);
    }

    _show(f) { for (const [g, hole] of this.parts) g.classList.toggle('is-on', !!f && f[hole] === 'x'); }

    /** The rows' guides, from the plates to the right edge. */
    _drawGuides() {
      const { ctx, L, color: C, dpr } = this;
      ctx.beginPath();
      for (let i = 0; i < ROWS.length; i++) ctx.rect(L.guideX[i], Math.round(L.rowY[i] * dpr - 0.5) / dpr, L.cutX - L.guideX[i], 1 / dpr);
      ctx.fillStyle = C.sep;
      ctx.fill();
    }

    _paintDiscs() { this.sheets = new Map(); }

    /** The sheet of one size: a disc, one for both holes of a middle finger, and the tall ring; the next note's and a later one's. */
    _sheet(size) {
      const key = Math.max(2, Math.round(size * 2));
      let d = this.sheets.get(key);
      if (d) return d;
      const { dpr, L } = this;
      const D = key / 2;
      const side = D + 2 * HALO;
      const cell = Math.ceil(side * dpr);
      const reach = L.rowY[9] - L.rowY[0];
      const tall = Math.ceil((side + reach) * dpr);
      const c = document.createElement('canvas');
      c.width = 2 * cell;
      c.height = 2 * cell + tall;
      const g = c.getContext('2d');
      for (const next of [true, false]) {
        const x = next ? 0 : cell;
        for (const both of [0, 1]) {
          g.setTransform(dpr, 0, 0, dpr, x, both * cell);
          this._disc(g, side / 2, side / 2, '', next, false, 0, this.tone, D);
          if (!both) continue;
          g.beginPath();
          g.arc(side / 2, side / 2, Math.max(1, D * 0.2), 0, TAU);
          g.fillStyle = next ? '#fff' : BF.flow.css(this.tone.dark ? this.tone.light : this.tone.blue);
          g.fill();
        }
        g.setTransform(dpr, 0, 0, dpr, x, 2 * cell);
        this._disc(g, side / 2, (side + reach) / 2, D >= 14 ? '0' : '', next, true, reach, this.tone, D);
      }
      d = { c, side, cell, tall };
      this.sheets.set(key, d);
      return d;
    }

    // ---------------------------------------------------------------- a frame

    _alive() { return !!this.struck && this._landing(this.struck) < 1; }

    _topRow(b) { return b.fingering && !isOpen(b.fingering) ? ROWS.findIndex((r) => b.fingering[r.hole] === 'x') : 0; }

    /** A note's discs, or its tall ring, with their middle at x. */
    _drawNote(f, x, next, size = this.L.dot) {
      const { ctx, L, dpr } = this;
      const d = this._sheet(size);
      const sx = next ? 0 : d.cell;
      const at = Math.round((x - d.side / 2) * dpr) / dpr;
      const put = (sy, h, y) => ctx.drawImage(d.c, sx, sy, d.cell, h, at, Math.round((y - d.side / 2) * dpr) / dpr, d.cell / dpr, h / dpr);
      if (isOpen(f)) { put(2 * d.cell, d.tall, L.rowY[0]); return; }
      ROWS.forEach((r, i) => { if (f[r.hole] === 'x') put(r.small && f[r.small] === 'x' ? d.cell : 0, d.cell, L.rowY[i]); });
    }

    /** The sounding note: its holes are lit in the plates (_show); here are its landing, and the ring where there are none. */
    _drawUnder(strips, F) {
      const b = this._held(strips, F);
      const f = b && b.fingering;
      if (!f) return;
      const { L } = this;
      const land = this._landing(b);
      const r = this.block.r;
      if (isOpen(f)) {
        if (land < 1) this._ripple(L.lineX, (L.rowY[0] + L.rowY[9]) / 2, L.dot / 2, land, L.rowY[9] - L.rowY[0]);
        this._drawNote(f, L.lineX, true);
        return;
      }
      if (land < 1) ROWS.forEach((row, i) => { if (f[row.hole] === 'x') this._ripple(L.lineX, L.rowY[i], r, land); });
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

    /** Round the closed holes, or the ring. */
    _markPath(f, grow) {
      if (!f) return false;
      const { ctx, L } = this;
      const x = L.lineX;
      ctx.beginPath();
      if (isOpen(f)) {
        const r = L.dot / 2 + grow;
        ctx.roundRect(x - r, L.rowY[0] - r, 2 * r, L.rowY[9] - L.rowY[0] + 2 * r, r);
        return true;
      }
      const r = this.block.r + grow;
      ROWS.forEach((row, i) => {
        if (f[row.hole] !== 'x') return;
        ctx.moveTo(x + r, L.rowY[i]);
        ctx.arc(x, L.rowY[i], r, 0, TAU);
      });
      return true;
    }
  }

  BF.views.ocarina = { Flow: OcarinaFlow, panel, mini };
})(typeof window !== 'undefined' ? window : globalThis);
