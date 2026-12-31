/*
 * Nota Akışı — the guitar and the mandolin: the neck beside the score, its small pictures in lists, and their flow, in
 * which the notes come from the right along their strings.
 *
 * The neck lies at the left as a tablature has it: the nut at the left, the thinnest string on top. The strings run on
 * across the stage and are the notes' ways. A note is a disc on its string with the number of the fret in it, or a ring
 * with a 0 for an open string, which is not pressed at all. It comes at the music's pace up to the neck and goes on over
 * it ever faster, so that it lies on the place to press at the moment the note is heard. That place turns blue, and the
 * string swings from there on, as a plucked one does. An open string's ring goes on to the string's name behind the nut,
 * which lights up instead. A thin ring on the neck shows where the next note will be. The notes' names stand under the
 * strings (flow.js). Discs too close to each other on their string are smaller, and grow on their way over the neck.
 *
 * Notes that are struck together come together, each on its string; what is held from before stays lit, only softer. In
 * a piece with a melody and a bass the melody is blue and the bass, which the thumb plays, orange; the name under the
 * strings is the melody's.
 *
 * For a left-handed player (inst.left) all of it is a mirror image: the nut at the right, the notes from the left. It is
 * made and measured as for everybody else and turned over as a whole (app.css, .is-left); only what is to be read is
 * turned back where it is drawn (upright).
 *
 * Cost: the neck and the strings are one SVG that stands still. A frame draws the discs from sprites, one string and
 * the names.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const { SideFlow, K, clamp, css, nameGapPx, firstFrom, barOf } = BF.flow;
  const { NEXT, TAU, EPS, PAD, HALO } = K;
  const NS = 'http://www.w3.org/2000/svg';

  // The wood beyond the outer strings, against the distance between two of them.
  const WOOD = 0.56;
  // How long a plucked string is seen to swing (seconds to a third of its first swing).
  const SWING_SEC = 0.5;
  // The room for the frets' numbers over the neck: under it go the notes' names.
  const NUM_ROOM = 18;

  let count = 0;
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  /** The attribute that turns a text round x back where the drawing is a mirror image. */
  const upright = (inst, x) => (inst.left ? { transform: `translate(${(2 * x).toFixed(1)} 0) scale(-1 1)` } : {});

  // ------------------------------------------------------------------ the neck

  /**
   * Where everything lies on a neck that goes from x = nut to x = end, with its strings `gap` apart from y = first on:
   * the frets' wires (0 is the nut), as near to each other as on a real one (`cell`: the last two), and the middle of
   * the finger's place at each fret: just behind the wire, where a string is pressed.
   */
  function layNeck(inst, o) {
    const n = inst.strings.open.length;
    const tail = Math.max(3, (o.end - o.nut) * 0.018);
    const whole = (o.end - o.nut - tail) / (1 - Math.pow(2, -o.frets / 12));
    const wires = [];
    const spots = [o.nut];
    for (let i = 0; i <= o.frets; i++) wires.push(o.nut + whole * (1 - Math.pow(2, -i / 12)));
    for (let i = 1; i <= o.frets; i++) spots.push(wires[i] - (wires[i] - wires[i - 1]) * 0.44);
    const y = Array.from({ length: n }, (_, i) => o.first + i * o.gap);
    return { frets: o.frets, nut: o.nut, end: o.end, gap: o.gap, cell: wires[o.frets] - wires[o.frets - 1], wires, spots, y, top: y[0] - WOOD * o.gap, bottom: y[n - 1] + WOOD * o.gap };
  }

  /** The highest fret a neck has to show: the usual ones of the first position, and what the song asks for. */
  function fretsFor(inst, notes) {
    let most = inst.strings.shown;
    for (const e of notes) {
      for (const n of e.notes || [e]) {
        const p = inst.fingering(n.midi, n);
        if (p && p.fret > most) most = p.fret;
      }
    }
    return Math.min(most, inst.strings.frets);
  }

  /** The places an event's notes take on the neck, those held from before first: { p, held, bass }. */
  function placesOf(inst, ev) {
    if (!ev) return [];
    if (!ev.notes) { const p = inst.fingering(ev.midi, ev); return p ? [{ p, held: false, bass: false }] : []; }
    const place = (held) => (n) => ({ p: inst.fingering(n.midi, n), held, bass: n.part === 1 });
    return ev.held.map(place(true)).concat(ev.notes.map(place(false))).filter((x) => x.p);
  }

  /** How thick each string is drawn, and how far the two of a course lie from its middle (0 for a single string). */
  function gauges(inst, gap) {
    const k = clamp(gap / 48, 0.42, 1.25);
    return inst.strings.gauges.map((g) => ({ t: Math.max(1, g * k), off: inst.strings.courses > 1 ? Math.max(1.7, (2.3 + g / 2) * k) : 0 }));
  }

  /** How large a string's name plate is for letters of this size; the plates of close strings must not touch. */
  const plateOf = (size, gap) => [Math.ceil(size * 2.5), Math.min(Math.ceil(size * 1.62), Math.floor(gap * 0.84))];

  // A fixed series of random numbers, so that the wood always looks the same.
  function chances(seed) {
    let s = seed;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  /** Fine lines along the wood between x0 and x1. */
  function grain(parent, seed, x0, x1, y0, y1, n) {
    const chance = chances(seed);
    const dark = [];
    const light = [];
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * chance();
      const wave = clamp((chance() - 0.5) * (y1 - y0) * 0.05, y0 - y, y1 - y);
      const a = x0 + (x1 - x0) * chance() * 0.5;
      const b = a + (x1 - x0) * (0.3 + 0.7 * chance());
      const end = Math.min(x1, b);
      (chance() < 0.62 ? dark : light).push(`M${a.toFixed(1)} ${y.toFixed(1)}Q${((a + end) / 2).toFixed(1)} ${(y + wave).toFixed(1)} ${end.toFixed(1)} ${(y + wave * 0.3).toFixed(1)}`);
    }
    el('path', { d: dark.join(''), class: 'fb-grain' }, parent);
    el('path', { d: light.join(''), class: 'fb-grain light' }, parent);
  }

  /**
   * Draws the neck G (layNeck) into an SVG: the head with the strings' names, the nut, the board, wires, inlays, strings
   * and the frets' numbers over it. `o.left` is where the head begins, `o.far` how far the strings run on past the board
   * (its end when they stop there), `o.name` and `o.num` the sizes of the letters.
   */
  function drawNeck(svg, inst, G, o) {
    const S = inst.strings;
    const id = 'fb' + (++count);
    const url = (k) => `url(#${id}${k})`;
    const defs = el('defs', {}, svg);
    const grad = (key, dir, stops) => {
      const g = el('linearGradient', Object.assign({ id: id + key, x1: 0, y1: 0, x2: dir === 'h' ? 1 : 0, y2: dir === 'h' ? 0 : 1 }), defs);
      for (const [at, color, a] of stops) el('stop', { offset: at, 'stop-color': color, 'stop-opacity': a == null ? 1 : a }, g);
    };
    grad('board', 'v', [[0, '#2b1911'], [0.08, '#4a2f21'], [0.45, '#3d251a'], [0.9, '#38221a'], [1, '#20120c']]);
    grad('head', 'v', [[0, '#5d3820'], [0.1, '#8a5a35'], [0.5, '#7a4c2b'], [1, '#4c2c18']]);
    grad('wire', 'h', [[0, '#77787b'], [0.3, '#f4f3ee'], [0.55, '#c9c9c8'], [1, '#5f6063']]);
    grad('nut', 'h', [[0, '#cfc4a8'], [0.35, '#fbf5e3'], [1, '#bdb193']]);
    grad('plain', 'v', S.nylon ? [[0, '#fffdf2'], [0.45, '#e2dcc8'], [1, '#8e866f']] : [[0, '#ffffff'], [0.45, '#cfd3d8'], [1, '#6d737b']]);
    grad('wound', 'v', S.nylon ? [[0, '#f6f4ee'], [0.4, '#bdbab2'], [1, '#57544d']] : [[0, '#ffe3b4'], [0.4, '#cc975a'], [1, '#6a4320']]);
    const shade = el('linearGradient', { id: id + 'far', gradientUnits: 'userSpaceOnUse', x1: G.end, y1: 0, x2: o.far, y2: 0 }, defs);
    for (const [at, a] of [[0, 1], [0.86, 0.8], [1, 0]]) el('stop', { offset: at, 'stop-opacity': a, class: 'fb-far' }, shade);
    const wind = el('pattern', { id: id + 'wind', width: 2.4, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(14)' }, defs);
    el('rect', { width: 1, height: 8, fill: 'rgba(0,0,0,0.42)' }, wind);

    const tall = G.bottom - G.top;
    const wood = el('g', { class: 'fb-wood' }, svg);
    el('rect', { x: G.nut - 2, y: G.top, width: G.end - G.nut + 2, height: tall, rx: 2.5, fill: url('board') }, wood);
    grain(wood, 11, G.nut, G.end - 2, G.top + 3, G.bottom - 3, clamp(Math.round(tall / 6), 14, 60));
    // The head is a little narrower than the board and of a lighter wood.
    const slim = Math.min(4, G.gap * 0.08);
    el('path', { d: `M${G.nut} ${G.top + slim}H${o.left}V${G.bottom - slim}H${G.nut}Z`, fill: url('head') }, wood);
    grain(wood, 5, o.left, G.nut - 3, G.top + slim + 2, G.bottom - slim - 2, 16);
    el('rect', { x: G.nut, y: G.top, width: G.end - G.nut, height: 1.6, class: 'fb-edge' }, svg);
    el('rect', { x: G.nut, y: G.bottom - 1.6, width: G.end - G.nut, height: 1.6, class: 'fb-edge low' }, svg);

    const wireW = clamp(Math.min(G.gap * 0.075, G.cell * 0.13), 1.5, 3.6);
    for (let i = 1; i <= G.frets; i++) {
      el('rect', { x: G.wires[i] + wireW * 0.3, y: G.top + 1, width: wireW * 1.2, height: tall - 2, fill: 'rgba(0,0,0,0.38)' }, svg);
      el('rect', { x: G.wires[i] - wireW / 2, y: G.top + 0.8, width: wireW, height: tall - 1.6, rx: wireW * 0.3, fill: url('wire') }, svg);
    }
    const midY = (G.top + G.bottom) / 2;
    for (const f of S.inlays) {
      if (f > G.frets) continue;
      const x = (G.wires[f] + G.wires[f - 1]) / 2;
      const r = clamp(G.gap * 0.11, 1.8, 6);
      for (const y of f === 12 ? [midY - G.gap, midY + G.gap] : [midY]) el('circle', { cx: x, cy: y, r, class: 'fb-inlay' }, svg);
    }
    const nutW = clamp(G.gap * 0.15, 3.5, 7);
    el('rect', { x: G.nut + nutW * 0.2, y: G.top, width: nutW * 1.1, height: tall, fill: 'rgba(0,0,0,0.35)' }, svg);
    el('rect', { x: G.nut - nutW, y: G.top - 0.5, width: nutW, height: tall + 1, rx: 1, fill: url('nut') }, svg);

    const lines = gauges(inst, G.gap);
    lines.forEach((g, i) => {
      const wound = i >= S.wound;
      for (const off of g.off ? [-g.off, g.off] : [0]) {
        const y = G.y[i] + off;
        el('rect', { x: o.left, y: y + g.t * 0.5 + 1.2, width: G.end - o.left, height: g.t * 0.9, fill: 'rgba(0,0,0,0.33)' }, svg);
        el('rect', { x: o.left, y: y - g.t / 2, width: G.end - o.left, height: g.t, fill: url(wound ? 'wound' : 'plain') }, svg);
        if (wound && g.t > 1.7) el('rect', { x: o.left, y: y - g.t / 2, width: G.end - o.left, height: g.t, fill: url('wind') }, svg);
        if (o.far > G.end) el('rect', { x: G.end, y: y - Math.min(g.t, 2) / 2, width: o.far - G.end, height: Math.min(g.t, 2), fill: url('far') }, svg);
      }
    });
    // The names on small plates, which the strings go under: a string through a word would strike it out.
    S.names.forEach((name, i) => {
      const [w, h] = plateOf(o.name, G.gap);
      el('rect', { x: o.nameX - w / 2, y: G.y[i] - h / 2, width: w, height: h, rx: h / 2, class: 'fb-plate' }, svg);
      const t = el('text', Object.assign({ x: o.nameX, y: G.y[i] + o.name * 0.35, 'text-anchor': 'middle', class: 'fb-name', 'font-size': o.name }, upright(inst, o.nameX)), svg);
      t.textContent = name;
    });
    for (let i = 1; i <= G.frets; i++) {
      // Where the frets are too narrow for every number, those of the usual marks.
      if (G.wires[i] - G.wires[i - 1] < 14 && ![3, 5, 7, 9, 12, 15].includes(i)) continue;
      el('text', Object.assign({ x: G.spots[i], y: G.top - 6, 'text-anchor': 'middle', class: 'fb-num', 'font-size': o.num }, upright(inst, G.spots[i])), svg).textContent = i;
    }
    return lines;
  }

  // ------------------------------------------------------------------ the neck beside the score

  const WIDE = 356;

  /**
   * The frets of the first position, or as many as the song needs, with a blue dot where the note is pressed. The number
   * in it is the fret's, as in the flow and the small pictures: one blue dot must not mean two things. The words beside
   * the neck name the finger.
   */
  function panel(container, inst, options) {
    let low = !!options && options.orientation === 'horizontal';
    let frets = inst.strings.shown;
    let note = null;
    let ghost = false;
    let G = null;
    let live = null;

    function build() {
      container.textContent = '';
      const many = inst.strings.open.length > 4;
      const gap = low ? (many ? 14.5 : 20) : (many ? 20 : 27);
      const name = low ? 10 : 11.5;
      G = layNeck(inst, { nut: 40, end: WIDE - 2, first: 16 + WOOD * gap, gap, frets });
      const h = G.bottom + 6;
      const svg = el('svg', { viewBox: `0 0 ${WIDE} ${h.toFixed(1)}`, class: inst.left ? 'fb is-left' : 'fb', role: 'img', 'aria-label': inst.name + ' sapı' }, container);
      const g = drawNeck(svg, inst, G, { left: 2, far: G.end, nameX: 18, name, num: 10 });
      const [w, tall] = plateOf(name, gap);
      const r = Math.min(10.5, gap * 0.56);
      // For each string what lights up: the string itself, its name when it is open, the finger's place.
      live = g.map((x, i) => (x.off ? [-x.off, x.off] : [0]).map((off) => el('rect', { y: G.y[i] + off - x.t / 2 - 0.4, height: x.t + 0.8, class: 'fb-lit' }, svg)))
        .map((lines, i) => {
          const open = el('g', { class: 'fb-open', transform: `translate(18 ${G.y[i].toFixed(1)})` }, svg);
          el('rect', { x: -w / 2 - 1, y: -tall / 2 - 1, width: w + 2, height: tall + 2, rx: tall / 2 + 1 }, open);
          el('text', Object.assign({ y: name * 0.35, 'text-anchor': 'middle', 'font-size': name }, upright(inst, 0)), open).textContent = inst.strings.names[i];
          const spot = el('g', { class: 'fb-spot' }, svg);
          el('circle', { r }, spot);
          return { lines, open, spot, number: el('text', Object.assign({ y: r * 0.42, 'text-anchor': 'middle', 'font-size': (r * 1.2).toFixed(1) }, upright(inst, 0)), spot) };
        });
      apply();
    }

    function apply() {
      const places = placesOf(inst, note);
      live.forEach((s, i) => {
        const x = places.find((q) => q.p.string === i);
        const p = x && x.p;
        for (const line of s.lines) {
          line.classList.toggle('is-on', !!p && !ghost);
          if (p) { line.setAttribute('x', G.wires[p.fret]); line.setAttribute('width', G.end - G.wires[p.fret]); }
        }
        for (const [g, on] of [[s.open, !!p && !p.fret], [s.spot, !!p && p.fret > 0]]) {
          g.classList.toggle('is-on', on && !ghost);
          g.classList.toggle('is-next', on && ghost);
        }
        for (const g of [...s.lines, s.open, s.spot]) {
          g.classList.toggle('is-left', !!x && x.bass);
          g.classList.toggle('is-held', !!x && x.held);
        }
        if (p && p.fret) {
          s.spot.setAttribute('transform', `translate(${G.spots[p.fret].toFixed(1)} ${G.y[i].toFixed(1)})`);
          s.number.textContent = p.fret;
        }
      });
    }

    build();
    return {
      show(n, o) {
        note = n;
        ghost = !!(o && o.ghost);
        const most = Math.max(0, ...placesOf(inst, n).map((x) => x.p.fret));
        if (most > frets) { frets = most; build(); } else apply();
      },
      /** The song's lowest and highest note, and its events, which know their places on the neck. */
      setRange(min, max, events) {
        const want = fretsFor(inst, events ? events.filter((e) => e.kind === 'note') : [{ midi: max }]);
        if (want === frets) return;
        frets = want;
        // What is shown is another song's note, whose place this neck may not have.
        note = null;
        build();
      },
      setOrientation(o) {
        const want = o === 'horizontal';
        if (want === low) return;
        low = want;
        build();
      }
    };
  }

  /**
   * Five frets with the note's place in blue and its fret's number in it, as an SVG string; a ring at the nut: open. An
   * event with several notes shows the places of all that are struck, a bass's in orange.
   */
  function mini(inst, midi, ev) {
    const places = (ev && ev.notes ? placesOf(inst, ev).filter((x) => !x.held) : [{ p: inst.fingering(midi, ev), bass: !!ev && ev.part === 1 }]).filter((x) => x.p);
    const n = inst.strings.open.length;
    const most = Math.max(0, ...places.map((x) => x.p.fret));
    const from = most > 5 ? most - 5 : 0;
    const y = (i) => 5 + i * 26 / (n - 1);
    const out = [];
    for (let i = 0; i < n; i++) out.push(`<path d="M9.5 ${y(i).toFixed(1)}H57" class="m-string"/>`);
    for (let i = 1; i <= 5; i++) out.push(`<path d="M${9.5 + i * 9.4} 5V31" class="m-fret"/>`);
    out.push(from ? '<path d="M9.5 5V31" class="m-fret"/>' : '<path d="M9.5 4V32" class="m-nut"/>');
    // Dots on neighbouring strings must not hide each other's numbers.
    const pressed = places.filter((x) => x.p.fret).map((x) => x.p.string);
    const r = n > 4 && pressed.some((s) => pressed.includes(s + 1)) ? 4.6 : 6;
    for (const { p, bass } of places) {
      const left = bass ? ' left' : '';
      if (p.fret) {
        const x = 9.5 + (Math.max(p.fret - from, 0.5) - 0.5) * 9.4;
        out.push(`<circle cx="${x.toFixed(1)}" cy="${y(p.string).toFixed(1)}" r="${r}" class="m-spot${left}"/><text x="${x.toFixed(1)}" y="${(y(p.string) + r * 0.57).toFixed(1)}" class="m-num"${inst.left ? ` transform="${upright(inst, x).transform}"` : ''}${r < 6 ? ' style="font-size:7.6px"' : ''}>${p.fret}</text>`);
      } else {
        out.push(`<path d="M9.5 ${y(p.string).toFixed(1)}H57" class="m-ring${left}"/><circle cx="4.4" cy="${y(p.string).toFixed(1)}" r="${r < 6 || places.length > 1 ? 2.4 : 3}" class="m-open${left}"/>`);
      }
    }
    return `<svg class="mini-frets${inst.left ? ' is-left' : ''}${places.length ? '' : ' mini-none'}" viewBox="0 0 58 36" aria-hidden="true">${out.join('')}</svg>`;
  }

  // ------------------------------------------------------------------ the flow

  class StringsFlow extends SideFlow {
    _says() { return `Akış: notalar tellerin üstünde ${this.inst.left ? 'soldan sağa' : 'sağdan sola'} akar; sapta basılacak yere vardığı an çalınır`; }

    _makeStand() {
      super._makeStand();
      this.box.classList.toggle('is-left', this.inst.left);
      this.discs = document.createElement('canvas');
      this.frets = this.inst.strings.shown;
      this.neck = null;
      // The places that sound at the moment, the bars of a part that is not practised, and the song's longest note.
      this.on = [];
      this.pale = [];
      this.longest = 0;
    }

    /**
     * One bar for each moment, as everywhere; `parts` are its places on the neck: { p, w0, w1, hand } (hand 1: the bass).
     * The bar lasts as long as the longest of them.
     */
    _bars(tl) {
      const voices = tl.split === 'voices';
      const barFor = (e, notes) => {
        const b = barOf(this.inst, e, notes[0]);
        b.bass = voices && notes[0].part === 1;
        b.parts = [];
        for (const n of notes) {
          const p = this.inst.fingering(n.midi, n);
          if (p && !b.parts.some((x) => x.p.string === p.string)) b.parts.push({ p, w0: b.w0, w1: b.w0 + n.durW, hand: voices && n.part === 1 ? 1 : 0, bar: b });
          b.w1 = Math.max(b.w1, b.w0 + n.durW);
        }
        return b;
      };
      this.pale = tl.events.filter((e) => e.others && e.others.length).map((e) => barFor(e, e.others));
      const bars = tl.events.filter((e) => e.kind === 'note').map((e) => barFor(e, e.notes || [e]));
      for (let i = 1; i < bars.length; i++) {
        bars[i].prev = bars[i - 1].w0;
        bars[i].from = bars[i - 1].prev;
      }
      this.longest = Math.max(0, ...bars.concat(this.pale).map((b) => b.w1 - b.w0));
      this.hands = voices ? 2 : 1;
      return bars;
    }

    destroy() {
      super.destroy();
      this.box.classList.remove('is-left');
    }

    load(tl, msPerWhole, names) {
      this.on.length = 0;
      this.frets = Math.max(fretsFor(this.inst, tl.events.filter((e) => e.kind === 'note')), fretsFor(this.inst, tl.events.filter((e) => e.others).map((e) => ({ notes: e.others }))));
      super.load(tl, msPerWhole, names);
    }

    /** Only discs on one string have to keep clear of each other. */
    _steps() {
      const last = [];
      const out = [];
      for (const b of this.bars) {
        for (const x of b.parts) {
          const s = x.p.string;
          if (last[s] !== undefined && b.w0 - last[s] > EPS) out.push(b.w0 - last[s]);
          last[s] = b.w0;
        }
      }
      return out;
    }

    /** Each disc by its neighbours on its string; the part that is not practised too. */
    _sizeDots(seq) {
      const last = [];
      for (const b of seq) {
        const { parts } = b.of || b;
        b.sizes = parts.map(() => Infinity);
        parts.forEach((x, j) => {
          const s = x.p.string;
          const before = last[s];
          if (before) {
            const step = b.w0 - before.b.w0;
            before.b.sizes[before.j] = Math.min(before.b.sizes[before.j], step);
            b.sizes[j] = step;
          }
          last[s] = { b, j };
        });
      }
      for (const b of seq) {
        b.sizes = b.sizes.map((step) => this._sizeFor(step));
        b.size = Math.max(0, ...b.sizes);
      }
      if (seq === this.bars && this.pale.length) this._sizeDots(this.pale);
    }

    // ---------------------------------------------------------------- layout

    _standBottom() { return this.neck.bottom; }

    _fullScale() { return this._wholeScale(0); }

    /** The strings' distance (in 48ths of it: the letters go by that) that leaves room for this many lines of names. */
    _wholeScale(lines) {
      const n = this.inst.strings.open.length;
      const room = this.height - this.chipRoom - 2 * this.L.m;
      const wood = (room - NUM_ROOM) / (n - 1 + 2 * WOOD);
      const named = lines ? (room - NUM_ROOM - this._under(lines, 1)) / (n - 1 + 2 * WOOD) : Infinity;
      // On a narrow stage the neck is short: it must not get wider than it is long.
      return Math.min(wood, named, n > 4 ? 72 : 94, this._edge() * (n > 4 ? 0.27 : 0.36)) / 48;
    }

    /** The neck's right end: a third of a wide stage, a little more of a phone's, and where the song goes up the neck. */
    _edge() {
      const W = this.width;
      const small = W < 520;
      return Math.round(clamp(W * (small ? 0.38 : 0.335), Math.min(W * (small ? 0.46 : 0.5), small ? 40 + this.frets * 19 : 44 + this.frets * 34), 560));
    }

    _fit(lines) {
      const { width: W, inst } = this;
      const H = this.height - this.chipRoom;
      const L = this.L;
      const n = inst.strings.open.length;
      const s = L.scale = this._wholeScale(lines);
      const gap = 48 * s;
      const block = this._block(lines);
      const wood = WOOD * gap;
      const tall = NUM_ROOM + 2 * wood + (n - 1) * gap + this._under(lines, s);
      const top = Math.max(L.m, (H - tall) / 2);
      L.crop = false;
      const edge = L.edge = this._edge();
      const first = top + NUM_ROOM + wood;
      const head = Math.min(clamp(Math.round(s * 46), 32, 58), W < 520 ? Math.round(W * 0.115) : Infinity);
      this.neck = layNeck(inst, { nut: head, end: edge, first, gap, frets: this.frets });
      // A disc must not hide much more than the place where its string is pressed.
      const D0 = clamp(Math.min(gap * 0.66, Math.max(22, this.neck.cell * 1.7)), 15, 44);
      // The canvas: the strings with what lights up round them, and the names.
      L.cx = 0;
      L.cy = Math.max(0, Math.floor(first - Math.max(wood, D0)));
      L.cw = W;
      L.ch = Math.max(1, Math.min(H, Math.ceil(top + tall + 2 * PAD)) - L.cy);
      L.rowY = this.neck.y.map((y) => y - L.cy);
      // A disc's time runs out this far inside the neck; on the way there it goes to its fret (see _over).
      L.zone = clamp((W - edge) * 0.11, 16, 96);
      L.lineX = edge - L.zone;
      L.bodyRight = edge;
      L.band = null;
      this._fitTime(D0);
      this._fitNames(lines, block, L.rowY[n - 1] + wood + nameGapPx(s) - PAD);
      // Under the neck the names have nothing to stop at: each goes on with its note's time to the end.
      L.nameMinX = L.lineX - Math.max(0, ...L.cls.hw[0]) - 2;
      L.hitBottom = lines ? L.nameY + block - PAD : L.rowY[n - 1] + L.dot / 2;
    }

    _placeStand() {
      const L = this.L;
      const G = this.neck;
      this.stand.textContent = '';
      const svg = el('svg', { viewBox: `0 0 ${this.width} ${this.height}`, class: 'fb' }, this.stand);
      L.head = G.nut * 0.46;
      L.nameSize = clamp(Math.round(9.5 + 3.4 * L.scale), 10, 14);
      this.lines = drawNeck(svg, this.inst, G, { left: 0, far: this.width, nameX: L.head, name: L.nameSize, num: clamp(Math.round(9 + 2.4 * L.scale), 10, 13) });
    }

    // ---------------------------------------------------------------- sprites

    _restyle() {
      super._restyle();
      const L = this.L;
      if (!this.tone || !L) return;
      // The lit string: full over the neck, fading out over the first part of the notes' way.
      const reach = L.edge + (this.width - L.edge) * 0.3;
      L.lit = this.tones.map((T) => {
        const g = this.ctx.createLinearGradient(L.edge, 0, reach, 0);
        g.addColorStop(0, css(T.lit));
        g.addColorStop(1, css(T.blue, 0));
        return g;
      });
      L.litEnd = reach;
    }

    /**
     * The discs, one per fret of the song and strength, an open string's hollow. Then the open strings' names as they
     * light up, and as they are next. A bass's have the same beside them in its colour.
     */
    _paintDiscs() {
      const { dpr, L } = this;
      const side = L.dot + 2 * HALO;
      const cell = Math.ceil(side * dpr);
      const S = this.inst.strings;
      const [pillW, pillH] = plateOf(L.nameSize, this.neck.gap);
      const c = this.discs;
      const rows = this.frets + 1;
      const pill = this.pill = { w: pillW, h: pillH, cw: Math.ceil((pillW + 8) * dpr), ch: Math.ceil((pillH + 8) * dpr), y0: rows * cell };
      const half = pill.half = 2 * Math.max(cell, pill.cw);
      c.width = half * this.hands;
      c.height = pill.y0 + S.names.length * pill.ch;
      const g = c.getContext('2d');
      this.disc = { side, cell };
      this.tones.slice(0, this.hands).forEach((T, hand) => {
        for (let f = 0; f < rows; f++) {
          for (const next of [true, false]) {
            g.setTransform(dpr, 0, 0, dpr, hand * half + (next ? 0 : cell), f * cell);
            this._disc(g, side / 2, side / 2, String(f), next, !f, 0, T);
          }
        }
        S.names.forEach((name, i) => {
          for (const on of [1, 0]) {
            g.setTransform(dpr, 0, 0, dpr, hand * half + (on ? 0 : pill.cw), pill.y0 + i * pill.ch);
            g.beginPath();
            g.roundRect(4, 4, pillW, pillH, pillH / 2);
            if (on) {
              g.fillStyle = css(T.blue);
              g.fill();
              this._digits(g, name, 4 + pillW / 2, 4 + pillH / 2, L.nameSize, '#fff');
            } else {
              g.lineWidth = 1.6;
              g.strokeStyle = css(T.light);
              g.stroke();
            }
          }
        });
      });
    }

    // ---------------------------------------------------------------- a frame

    _alive() { return !!this.struck && this.struckAge < 4 * SWING_SEC; }

    _topRow(b) { return b.parts.length ? Math.min(...b.parts.map((x) => x.p.string)) : 0; }

    /**
     * Where a disc stands whose time is at x: on its way there; past the neck's end it goes on to its fret, or an open
     * string's to the string's name, at first at the pace it came with, and is there when its time has come.
     */
    _over(x, fret) {
      const L = this.L;
      const past = L.edge - x;
      if (past <= 0) return x;
      const way = L.edge - (fret ? this.neck.spots[fret] : L.head);
      const u = Math.min(1, past / L.zone);
      const a = Math.min(2, L.zone / way);
      return L.edge - way * (a * u + (1 - a) * u * u);
    }

    /** Under the notes: where the next ones are pressed, and the places and strings that sound. */
    _drawUnder(strips, F) {
      // As with the other views what is pressed follows the target, so that a step shows at once (Flow._press).
      const gliding = Math.abs(this.off) * this.L.px > K.NEAR_PX;
      const b = (gliding ? this._find(this.target, strips, this.G) : F).cur;
      const w = gliding ? this.target : this.target + this.off;
      this._sounding(w, strips, b);
      if (F.next) {
        for (const x of F.next.parts) {
          if (!this.on.some((y) => y.p.string === x.p.string && y.p.fret === x.p.fret)) this._drawHint(x.p, this.tones[x.hand], x.hand);
        }
      }
      // What was held first, so that what is struck lies on top.
      for (const x of this.on) if (x.bar !== b) this._drawPressed(x, b);
      for (const x of this.on) if (x.bar === b) this._drawPressed(x, b);
      if (this.pale.length) this._drawPale(strips);
    }

    /** Fills `on` with the places that sound at w: those of the moment that was struck last (b), and what rings on. */
    _sounding(w, strips, b) {
      const out = this.on;
      out.length = 0;
      if (!b) return;
      const bars = this.bars;
      for (let s = 0; s < strips.length; s++) {
        const shift = strips[s][0];
        const from = strips[s][1];
        const to = strips[s][2];
        for (let i = firstFrom(bars, w - shift + this._tol()) - 1; i >= 0; i--) {
          const c = bars[i];
          if (c.w0 >= to - EPS) continue;
          if (c.w0 < from - EPS || c.w0 + shift < w - this.longest) break;
          for (const x of c.parts) {
            if (Math.min(x.w1, to) + shift > w + EPS && !out.some((y) => y.p.string === x.p.string)) out.push(x);
          }
        }
      }
    }

    /** The discs of the part that is not practised: they show what goes with it, and press nothing. */
    _drawPale(strips) {
      const { ctx, L, pale } = this;
      const d = this.disc;
      const pos = this.target + this.off;
      ctx.globalAlpha = 0.3 * this.fadeIn;
      for (let s = strips.length - 1; s >= 0; s--) {
        const shift = strips[s][0];
        for (let i = firstFrom(pale, Math.max(strips[s][1], pos - shift + this._tol())); i < pale.length && pale[i].w0 < strips[s][2] - EPS; i++) {
          const x = L.lineX + (pale[i].w0 + shift - pos) * L.px;
          if (x > L.cutX + L.dot / 2) break;
          for (let j = 0; j < pale[i].parts.length; j++) this._drawDisc(pale[i].parts[j], x, pale[i].sizes[j], d.cell);
        }
      }
      ctx.globalAlpha = 1;
    }

    _drawHint(p, T, hand) {
      const { ctx, L } = this;
      ctx.globalAlpha = 0.85 * this.fadeIn;
      if (p.fret) {
        ctx.beginPath();
        ctx.arc(this.neck.spots[p.fret], L.rowY[p.string], L.dot / 2 - 1.5, 0, TAU);
        ctx.lineWidth = 2;
        ctx.strokeStyle = css(T.light);
        ctx.stroke();
      } else {
        this._pillAt(p.string, 0, hand);
      }
      ctx.globalAlpha = 1;
    }

    _pillAt(string, on, hand) {
      const { dpr, L, pill: q } = this;
      const x = Math.round((L.head - q.w / 2 - 4) * dpr) / dpr;
      const y = Math.round((L.rowY[string] - q.h / 2 - 4) * dpr) / dpr;
      this.ctx.drawImage(this.discs, hand * q.half + (on ? 0 : q.cw), q.y0 + string * q.ch, q.cw, q.ch, x, y, q.cw / dpr, q.ch / dpr);
    }

    /**
     * A sounding string from the finger on, swinging, and the finger's place. What was struck before the last moment (b)
     * and is only held on is softer.
     */
    _drawPressed(place, b) {
      const { ctx, L } = this;
      const { p, hand } = place;
      const fresh = place.bar === b;
      const T = this.tones[hand];
      const strength = fresh ? 1 : 0.55;
      const G = this.neck;
      const y = L.rowY[p.string];
      const x0 = G.wires[p.fret];
      const g = this.lines[p.string];
      const age = fresh && b === this.struck ? this.struckAge : Infinity;
      ctx.fillStyle = L.lit[hand];
      const swing = this.effects ? Math.min(6.5, 0.12 * G.gap) * Math.exp(-age / SWING_SEC) : 0;
      for (const off of g.off ? [-g.off, g.off] : [0]) {
        const t = g.t + 0.9;
        ctx.globalAlpha = strength;
        ctx.fillRect(x0, y + off - t / 2, L.litEnd - x0, t);
        ctx.globalAlpha = 1;
        if (swing < 0.25) continue;
        // A swinging string is a blur between two bows; its far end is the bridge, well past the stage.
        const a = swing * (0.86 + 0.14 * Math.cos(this.clock * 70 + off));
        const x1 = L.litEnd + (L.litEnd - x0) * 0.35;
        ctx.beginPath();
        ctx.moveTo(x0, y + off);
        ctx.quadraticCurveTo((x0 + x1) / 2, y + off - 2 * a, x1, y + off);
        ctx.quadraticCurveTo((x0 + x1) / 2, y + off + 2 * a, x0, y + off);
        ctx.globalAlpha = 0.42;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      const land = fresh ? this._landing(b) : 1;
      ctx.globalAlpha = strength;
      if (p.fret) {
        const x = G.spots[p.fret];
        const d = this.disc;
        const grow = 1 + 0.2 * (1 - land) * (1 - land);
        if (land < 1) this._ripple(x, y, L.dot / 2, land, 0, T);
        ctx.drawImage(this.discs, hand * this.pill.half, p.fret * d.cell, d.cell, d.cell, x - d.side * grow / 2, y - d.side * grow / 2, d.side * grow, d.side * grow);
      } else {
        if (land < 1) this._ripple(L.head, y, this.pill.h / 2, land, 0, T);
        this._pillAt(p.string, 1, hand);
      }
      ctx.globalAlpha = 1;
    }

    /** The discs, the furthest first: where two meet the earlier one lies on top. */
    _drawDots() {
      const cut = this.L.cutX + this.L.dot / 2;
      for (let k = this.nCols - 1; k >= 0; k--) {
        if (this.pX[k] > cut) continue;
        const { parts } = this.pBar[k];
        const { sizes } = this._laid(k);
        for (let j = 0; j < parts.length; j++) this._drawDisc(parts[j], this.pX[k], sizes[j], this.pKind[k] !== NEXT ? this.disc.cell : 0);
      }
    }

    /**
     * One disc whose time is at x, from its column on the sheet (`look`): a small one grows on its way over the neck to the
     * size it is pressed with, so that its number can be read there.
     */
    _drawDisc({ p, hand }, x, size, look) {
      const { ctx, L, dpr, disc: d } = this;
      const own = size / L.dot;
      const k = own < 1 ? own + (1 - own) * clamp((L.edge - x) / L.zone, 0, 1) : 1;
      const half = d.side * k / 2;
      ctx.drawImage(this.discs, hand * this.pill.half + look, p.fret * d.cell, d.cell, d.cell, Math.round((this._over(x, p.fret) - half) * dpr) / dpr, Math.round((L.rowY[p.string] - half) * dpr) / dpr, d.cell * k / dpr, d.cell * k / dpr);
    }

    /** Round the places that are pressed, or the open strings' names. */
    _markPath(fingering, grow) {
      const b = this.okBar;
      if (!b || !b.parts.length) return false;
      const { ctx, L } = this;
      ctx.beginPath();
      for (const { p } of b.parts) {
        const y = L.rowY[p.string];
        if (p.fret) { ctx.moveTo(this.neck.spots[p.fret] + L.dot / 2 + grow, y); ctx.arc(this.neck.spots[p.fret], y, L.dot / 2 + grow, 0, TAU); }
        else ctx.roundRect(L.head - this.pill.w / 2 - grow, y - this.pill.h / 2 - grow, this.pill.w + 2 * grow, this.pill.h + 2 * grow, this.pill.h / 2 + grow);
      }
      return true;
    }

    /** Says the notes that are struck, from the bass up. */
    _speak(F) {
      if (F.active === this.spoken) return;
      this.spoken = F.active;
      if (!F.active) return;
      const p = F.active.parts.slice().sort((a, b) => b.p.string - a.p.string).map((x) => (x.p.string + 1) + '. tel ' + (x.p.fret || 'boş'));
      this.live.textContent = p.length > 1 ? p.join(', ') : F.active.name;
    }
  }

  BF.views.strings = { Flow: StringsFlow, panel, mini };
  BF.fretboard = { layNeck, fretsFor };
})(typeof window !== 'undefined' ? window : globalThis);
