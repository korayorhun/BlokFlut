/*
 * BlokFlüt — alto recorder drawing.
 *
 * Draws a front view of a baroque alto recorder as SVG and shows a fingering on it.
 * Geometry is laid out on two axes: u runs along the instrument (0 = tip of the beak) and v runs across
 * it (negative = the player's left, where the back thumb hole is shown). Mapping (u, v) to screen
 * coordinates once per orientation lets the same geometry be drawn upright (wide screens) or lying down
 * (phones) without rotating any text.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const NS = 'http://www.w3.org/2000/svg';

  // Body outline as [u, half width]; the two "turnings" are the joint sockets.
  const OUTLINE = [
    [0, 13], [6, 16], [14, 18], [60, 19.5], [100, 21], [150, 22.5], [196, 23.5],
    [198, 26.5], [226, 26.5], [228, 22],
    [590, 18.5],
    [592, 24], [628, 24], [630, 19],
    [690, 18], [712, 20.5], [726, 24], [734, 24]
  ];
  const RINGS = [[198, 203], [221, 226], [592, 597], [623, 628], [727, 734]];
  const THUMB_V = -50;
  const HOLES = [
    { u: 262, v: THUMB_V, r: 9.5 },
    { u: 284, v: 0, r: 8.6 },
    { u: 332, v: 0, r: 8.6 },
    { u: 380, v: 0, r: 8.6 },
    { u: 452, v: 0, r: 8.4 },
    { u: 500, v: 0, r: 8.4 },
    { u: 548, v: 0, double: true },
    { u: 664, v: 3, double: true }
  ];
  const DOUBLE = { big: { dv: -5.2, r: 6.6 }, small: { dv: 7.2, r: 4.4 } };

  const LAYOUT = {
    vertical: { viewBox: [34, -14, 156, 762], map: (u, v) => [112 + v, u] },
    horizontal: { viewBox: [188, -70, 556, 146], map: (u, v) => [u, -v] }
  };

  let instanceCount = 0;

  function halfWidth(u) {
    for (let i = 1; i < OUTLINE.length; i++) {
      const [u1, w1] = OUTLINE[i];
      if (u <= u1) {
        const [u0, w0] = OUTLINE[i - 1];
        return u1 === u0 ? w1 : w0 + (w1 - w0) * (u - u0) / (u1 - u0);
      }
    }
    return OUTLINE[OUTLINE.length - 1][1];
  }

  const r1 = (n) => Math.round(n * 10) / 10;

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function rectUV(map, u1, u2, v1, v2) {
    const [xa, ya] = map(u1, v1);
    const [xb, yb] = map(u2, v2);
    return { x: r1(Math.min(xa, xb)), y: r1(Math.min(ya, yb)), width: r1(Math.abs(xb - xa)), height: r1(Math.abs(yb - ya)) };
  }

  function outlinePath(map) {
    const p = (u, v) => map(u, v).map(r1).join(' ');
    let d = `M${p(0, -OUTLINE[0][1])} Q${p(-7, 0)} ${p(0, OUTLINE[0][1])}`;
    for (const [u, w] of OUTLINE.slice(1)) d += ` L${p(u, w)}`;
    for (const [u, w] of OUTLINE.slice(1).reverse()) d += ` L${p(u, -w)}`;
    return d + ' Z';
  }

  /**
   * Creates an interactive recorder drawing inside `container`.
   * Returns { setFingering(fingering, {ghost}), setOrientation(o), orientation }.
   */
  function create(container, options) {
    const opts = Object.assign({ orientation: 'vertical' }, options);
    const id = 'rec' + (++instanceCount);
    let orientation = opts.orientation;
    let holes = [];
    let current = null;
    let ghost = false;

    function build() {
      const layout = LAYOUT[orientation];
      const map = layout.map;
      container.textContent = '';
      const svg = el('svg', {
        viewBox: layout.viewBox.join(' '),
        class: 'recorder recorder-' + orientation,
        role: 'img',
        'aria-label': 'Alto blok flüt parmak pozisyonu'
      }, container);

      const defs = el('defs', {}, svg);
      const [gx1, gy1] = map(0, -27);
      const [gx2, gy2] = map(0, 27);
      const grad = el('linearGradient', { id: id + '-wood', gradientUnits: 'userSpaceOnUse', x1: gx1, y1: gy1, x2: gx2, y2: gy2 }, defs);
      [[0, '#9a6a33'], [0.16, '#c99858'], [0.34, '#efcf98'], [0.5, '#e2b679'], [0.72, '#c08447'], [1, '#86532a']]
        .forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, grad));
      const clip = el('clipPath', { id: id + '-clip' }, defs);
      el('path', { d: outlinePath(map) }, clip);

      const body = el('g', { class: 'rec-body-group' }, svg);
      el('path', { d: outlinePath(map), class: 'rec-body', fill: `url(#${id}-wood)` }, body);
      const clipped = el('g', { 'clip-path': `url(#${id}-clip)` }, body);
      for (const [a, b] of RINGS) {
        el('rect', Object.assign(rectUV(map, a, b, -30, 30), { class: 'rec-ring' }), clipped);
      }
      // Windway entrance at the tip, and the window with its labium edge.
      el('rect', Object.assign(rectUV(map, 2.5, 5.5, -6.5, 6.5), { rx: 1.2, class: 'rec-slot' }), body);
      el('rect', Object.assign(rectUV(map, 116, 136, -7.8, 7.8), { rx: 2, class: 'rec-window' }), body);
      el('rect', Object.assign(rectUV(map, 133.5, 136, -7.8, 7.8), { class: 'rec-labium' }), body);
      el('path', { d: outlinePath(map), class: 'rec-outline', fill: 'none' }, body);

      // Thumb hole is on the back; it is drawn beside the body with a dashed link.
      const [lx1, ly1] = map(HOLES[0].u, THUMB_V + HOLES[0].r + 2);
      const [lx2, ly2] = map(HOLES[0].u, -halfWidth(HOLES[0].u) - 1);
      el('line', { x1: r1(lx1), y1: r1(ly1), x2: r1(lx2), y2: r1(ly2), class: 'rec-link' }, svg);

      holes = HOLES.map((h, i) => buildHole(svg, defs, map, h, i));
      buildHandLabels(svg, map);
      apply();
    }

    function buildHole(svg, defs, map, h, i) {
      const g = el('g', { class: 'rec-hole', 'data-hole': i }, svg);
      const title = el('title', {}, g);
      title.textContent = i + ' · ' + BF.notes.FINGER_NAMES[i] + (i === 0 ? ' (arkadaki delik)' : '');
      const parts = [];
      const addCircle = (u, v, r, kind) => {
        const [x, y] = map(u, v);
        if (i === 0) el('circle', { cx: r1(x), cy: r1(y), r: r + 4, class: 'rec-badge' }, g);
        el('circle', { cx: r1(x), cy: r1(y), r, class: 'rec-pit' }, g);
        const cover = el('circle', { cx: r1(x), cy: r1(y), r: r + 2.4, class: 'rec-cover' }, g);
        parts.push({ kind, cover });
      };
      if (h.double) {
        addCircle(h.u, h.v + DOUBLE.big.dv, DOUBLE.big.r, 'big');
        addCircle(h.u, h.v + DOUBLE.small.dv, DOUBLE.small.r, 'small');
      } else {
        addCircle(h.u, h.v, h.r, 'single');
      }
      let halfCover = null;
      if (i === 0) {
        // Pinched thumb: the nail covers the hole except a small gap towards the beak.
        const clipId = id + '-half' + i;
        const c = el('clipPath', { id: clipId }, defs);
        el('rect', rectUV(map, h.u - h.r * 0.28, h.u + h.r + 6, h.v - h.r - 6, h.v + h.r + 6), c);
        const [x, y] = map(h.u, h.v);
        halfCover = el('circle', { cx: r1(x), cy: r1(y), r: h.r + 2.4, class: 'rec-cover rec-cover-half', 'clip-path': `url(#${clipId})` }, g);
      }
      const hw = halfWidth(h.u);
      let lu = h.u;
      let lv = hw + 15;
      if (i === 0) {
        if (orientation === 'vertical') lv = h.v - h.r - 9;
        else { lu = h.u - h.r - 11; lv = h.v; }
      }
      const [tx, ty] = map(lu, lv);
      const label = el('text', { x: r1(tx), y: r1(ty), class: 'rec-num', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
      label.textContent = String(i);
      return { g, parts, halfCover };
    }

    function buildHandLabels(svg, map) {
      const groups = [['SOL EL', HOLES[0].u - 6, HOLES[3].u + 6], ['SAĞ EL', HOLES[4].u - 6, HOLES[7].u + 6]];
      for (const [text, a, b] of groups) {
        const v = orientation === 'vertical' ? 44 : 40;
        const [x1, y1] = map(a, v);
        const [x2, y2] = map(b, v);
        el('path', { d: `M${r1(x1)} ${r1(y1)} L${r1(x2)} ${r1(y2)}`, class: 'rec-bracket' }, svg);
        const [mx, my] = map((a + b) / 2, orientation === 'vertical' ? 54 : 52);
        const attrs = { x: r1(mx), y: r1(my), class: 'rec-hand', 'text-anchor': 'middle', 'dominant-baseline': 'central' };
        if (orientation === 'vertical') attrs.transform = `rotate(90 ${r1(mx)} ${r1(my)})`;
        el('text', attrs, svg).textContent = text;
      }
    }

    function apply() {
      const f = current;
      container.classList.toggle('rec-ghost', !!ghost);
      container.classList.toggle('rec-none', !f);
      holes.forEach((h, i) => {
        const s = f ? f[i] : 'o';
        h.g.classList.toggle('is-on', s === 'x' || s === 'h');
        h.g.classList.toggle('is-half', s === 'h');
        if (h.halfCover) {
          h.parts[0].cover.classList.toggle('show', s === 'x');
          h.halfCover.classList.toggle('show', s === 'h');
        } else {
          for (const p of h.parts) {
            const on = s === 'x' || (s === 'h' && p.kind === 'big');
            p.cover.classList.toggle('show', on);
          }
        }
      });
    }

    build();
    return {
      get orientation() { return orientation; },
      setOrientation(o) {
        if (o !== orientation && LAYOUT[o]) { orientation = o; build(); }
      },
      setFingering(fingering, o) {
        current = fingering || null;
        ghost = !!(o && o.ghost);
        apply();
      }
    };
  }

  /**
   * Small chart-style fingering (column of holes) as an SVG string, for lists and tables.
   * Holes: thumb (offset left), 1–3, divider, 4–5 and the double holes 6–7.
   */
  function mini(fingering, options) {
    const o = Object.assign({ title: '' }, options);
    const f = fingering || 'oooooooo';
    const out = [];
    const circ = (cx, cy, r, state) => {
      if (state === 'h') {
        out.push(`<circle cx="${cx}" cy="${cy}" r="${r}" class="m-off"/>`);
        out.push(`<path d="M${cx - r} ${cy} A${r} ${r} 0 0 0 ${cx + r} ${cy} Z" class="m-on"/>`);
      } else {
        out.push(`<circle cx="${cx}" cy="${cy}" r="${r}" class="${state === 'x' ? 'm-on' : 'm-off'}"/>`);
      }
    };
    circ(7, 10, 4.6, f[0]);
    circ(21, 22, 4.6, f[1]);
    circ(21, 34, 4.6, f[2]);
    circ(21, 46, 4.6, f[3]);
    out.push('<line x1="13" y1="54" x2="29" y2="54" class="m-div"/>');
    circ(21, 62, 4.6, f[4]);
    circ(21, 74, 4.6, f[5]);
    const dbl = (y, s, dx) => {
      circ(18.4 + dx, y, 3.7, s === 'o' ? 'o' : 'x');
      circ(25.2 + dx, y, 2.4, s === 'x' ? 'x' : 'o');
    };
    dbl(87, f[6], 0);
    dbl(100, f[7], 0.6);
    const cls = 'mini-fing' + (fingering ? '' : ' mini-none');
    const label = o.title ? `<title>${o.title}</title>` : '';
    return `<svg class="${cls}" viewBox="0 0 32 108" aria-hidden="${o.title ? 'false' : 'true'}" role="img">${label}${out.join('')}</svg>`;
  }

  BF.recorder = { create, mini, HOLES };
})(typeof window !== 'undefined' ? window : globalThis);
