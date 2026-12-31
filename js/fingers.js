/*
 * Nota Akışı — which finger plays which piano key.
 *
 * Few pieces have their fingers printed, and hardly any at every note. What is missing is worked out here, as a pianist
 * would try it: every way to play a hand's notes has a price, for stretches, for crossing over the thumb, for the thumb on
 * a black key and so on, and the cheapest way through the whole piece is taken. A printed finger stays what it is, and the
 * others go around it. The prices follow R. Parncutt, J. A. Sloboda, E. F. Clarke, M. Raekallio and P. Desain, "An
 * Ergonomic Model of Keyboard Fingering for Melodic Fragments" (Music Perception 14/4, 1997), which has them for single
 * notes; chords, notes that are held on and time to move the hand are added. It is a suggestion: hands differ.
 *
 * Everything is reckoned for a right hand. The left one is its mirror image: there a higher key counts as a lower one.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const EPS = 1e-6;
  const pc = (m) => ((m % 12) + 12) % 12;
  const isBlack = (m) => [1, 3, 6, 8, 10].includes(pc(m));
  // Where a key lies, counted in white keys; a black one is half way between its neighbours.
  const AT = [0, 0.5, 1, 1.5, 2, 3, 3.5, 4, 4.5, 5, 5.5, 6];
  const keyPlace = (m) => 7 * Math.floor(m / 12) + AT[pc(m)];

  /*
   * How far apart two fingers are when the higher one lies this many semitones above the lower one: the least and the most
   * that can be reached, that is comfortable, and that is relaxed. Below 0 the lower finger has passed under the higher.
   */
  const SPANS = {
    12: [-5, -3, 1, 5, 8, 10], 13: [-4, -2, 3, 7, 10, 12], 14: [-3, -1, 5, 9, 12, 14], 15: [-1, 1, 7, 10, 13, 15],
    23: [1, 1, 1, 2, 3, 5], 24: [1, 1, 3, 4, 5, 7], 25: [2, 2, 5, 6, 8, 10],
    34: [1, 1, 1, 2, 2, 4], 35: [1, 1, 3, 4, 5, 7], 45: [1, 1, 1, 2, 3, 5]
  };

  // The same with the hand at rest, a finger on every white key.
  const AT_REST = { 12: 2, 13: 4, 14: 5, 15: 7, 23: 2, 24: 3.5, 25: 5, 34: 1.7, 35: 3.5, 45: 2 };

  // The prices. Tried out against the fingers that are printed in the library.
  const COST = {
    stretch: 1.07, near: 0.75, far: 0.9, beyond: 2.26, rest: 0.09,
    weak: 0.4, threeFourFive: 0.91, threeFour: 0.56, fourBlack: 0.81,
    thumbBlack: 1.49, thumbBlackNear: 3.1, fiveBlack: 2.43, pass: 1.34, passFar: 1.5, passUp: 5.86, cross: 14, scale: 5,
    move: 1.26, moveFar: 0.76, back: 1.01, shape: 0.13, still: 1.1,
    hop: 14.37, hopStep: 0.42, same: 2.5, wide: 1.5, swap: 3, again: 3,
    chord: 1.5, chordRest: 0.2, chordThumb: 0.64, held: 0.85, letGo: 17.48,
    time: 1.88, breath: 0.21, habit: 4, habitPrinted: 12
  };
  const REACH = 40;
  const WAYS = 60;
  // A passage is the same as another one where this many notes before and after a place are.
  const ALIKE = 3;

  /** The price of two fingers, f and g, that lie `d` semitones apart (g's key less f's); `rest` for each one off the hand at rest. */
  function spanCost(C, rest, f, g, d) {
    if (f > g) return spanCost(C, rest, g, f, -d);
    const [minP, minC, minR, maxR, maxC, maxP] = SPANS[f * 10 + g];
    const tight = f === 1 ? 1 : 2;
    let cost = rest * Math.abs(d - AT_REST[f * 10 + g]);
    if (d > maxC) cost += C.stretch * (d - maxC); else if (d < minC) cost += C.stretch * (minC - d);
    if (d < minR) cost += C.near * tight * (minR - d); else if (d > maxR) cost += C.far * tight * (d - maxR);
    if (d > maxP || d < minP) cost += C.beyond;
    return cost;
  }

  function tableOf(C, rest) {
    const t = [];
    for (let f = 1; f <= 5; f++) {
      for (let g = 1; g <= 5; g++) {
        if (f === g) continue;
        const row = t[f * 6 + g] = new Float32Array(2 * REACH + 1);
        for (let d = -REACH; d <= REACH; d++) row[d + REACH] = spanCost(C, rest, f, g, d);
      }
    }
    return (f, g, d) => t[f * 6 + g][Math.max(-REACH, Math.min(REACH, d)) + REACH];
  }

  /*
   * Where the thumb goes in a scale is agreed among teachers, though other places would do as well: the two notes for the
   * right hand and for the left one, by the major key's first note; in the minor keys of `MINOR` the first note and the
   * fourth, and for the left hand the fifth.
   */
  const THUMBS = {
    0: [[0, 5], [0, 7]], 7: [[7, 0], [7, 2]], 2: [[2, 7], [2, 9]], 9: [[9, 2], [9, 4]], 4: [[4, 9], [4, 11]], 11: [[11, 4], [11, 4]],
    6: [[11, 5], [11, 5]], 1: [[5, 0], [5, 0]], 8: [[0, 5], [0, 7]], 3: [[5, 0], [7, 2]], 10: [[0, 5], [2, 9]], 5: [[5, 0], [5, 0]]
  };
  const MINOR = [0, 7, 2, 9, 4];
  const patternOf = (steps) => (first) => steps.map((x) => (first + x) % 12).sort((a, b) => a - b).join();
  const majorScale = patternOf([0, 2, 4, 5, 7, 9, 11]);
  const minorScale = patternOf([0, 2, 3, 5, 7, 8, 11]);

  /** The notes of the thumb in a run through a whole scale, by the pitches' places in the octave, or null for any other run. */
  function thumbsOf(run, left) {
    const pcs = run.map(pc);
    const all = [...new Set(pcs)].sort((a, b) => a - b).join();
    const minor = (t) => [t, (t + (left ? 7 : 5)) % 12];
    for (let t = 0; t < 12; t++) {
      if (all === minorScale(t) && MINOR.includes(t)) return minor(t);
      if (all !== majorScale(t)) continue;
      const below = (t + 9) % 12;
      return MINOR.includes(below) && (pcs[0] === below || pcs[pcs.length - 1] === below) ? minor(below) : THUMBS[t][left ? 1 : 0];
    }
    return null;
  }

  /** Marks the keys of scales that are not the thumb's (key.stray). */
  function markScales(frames, left) {
    const keyAt = (i) => (frames[i] && frames[i].keys.length === 1 ? frames[i].keys[0] : null);
    for (let from = 0, to; from < frames.length; from = Math.max(to, from + 1)) {
      to = from;
      if (!keyAt(from)) continue;
      const way = keyAt(from + 1) ? Math.sign(keyAt(from + 1).p - keyAt(from).p) : 0;
      while (way && keyAt(to + 1) && (keyAt(to + 1).p - keyAt(to).p) * way > 0 && Math.abs(keyAt(to + 1).p - keyAt(to).p) <= 3) to++;
      const run = [];
      for (let i = from; i <= to; i++) run.push(keyAt(i));
      const thumbs = run.length > 6 ? thumbsOf(run.map((k) => k.midi), left) : null;
      if (thumbs) for (const k of run) k.stray = !thumbs.includes(pc(k.midi));
    }
  }

  /**
   * What comes again is to be played alike: for every place whose neighbours are the same elsewhere too, the grip that is
   * taken there most often, one with printed fingers before all others; each is { grip, printed }. Null for a piece in
   * which nothing comes again.
   */
  function habitsOf(frames, grips) {
    const names = frames.map((F) => F.keys.map((k) => k.p).join('+'));
    const places = new Map();
    frames.forEach((F, i) => {
      if (i < ALIKE || i >= frames.length - ALIKE) return;
      const id = names.slice(i - ALIKE, i + ALIKE + 1).join(' ');
      if (!places.has(id)) places.set(id, []);
      places.get(id).push(i);
    });
    const out = new Array(frames.length).fill(null);
    let any = false;
    for (const at of places.values()) {
      if (at.length < 2) continue;
      const votes = new Map();
      const isPrinted = (i) => frames[i].keys.some((k) => k.finger);
      const printed = at.some(isPrinted);
      for (const i of printed ? at.filter(isPrinted) : at) votes.set(grips[i].join(''), (votes.get(grips[i].join('')) || 0) + 1);
      const grip = [...votes].reduce((a, b) => (b[1] > a[1] ? b : a))[0];
      for (const i of at) out[i] = { grip, printed };
      any = any || at.some((i) => grips[i].join('') !== grip);
    }
    return any ? out : null;
  }

  /** The ways to put fingers on `n` keys from the lowest up; the printed ones (0 for none) stay. More keys than fingers: a finger takes two. */
  const known = new Map();
  function gripsOf(printed) {
    const id = printed.join('');
    if (known.has(id)) return known.get(id);
    const n = printed.length;
    const out = [];
    const seek = (i, from, grip) => {
      if (i === n) { out.push(grip); return; }
      for (let f = from; f <= 5; f++) if (!printed[i] || printed[i] === f) seek(i + 1, n > 5 ? f : f + 1, grip.concat(f));
    };
    seek(0, 1, []);
    // Printed in an order that these rules do not know: as printed, the others any way at all.
    if (!out.length) out.push(printed.map((f, i) => f || Math.min(5, i + 1)));
    known.set(id, out);
    return out;
  }

  /**
   * The fingers (1 to 5) for a hand's notes, each { midi, w0, w1, finger } in the order in which they start, `finger` being
   * a printed one. `second` is how many whole notes a second has.
   */
  function forHand(notes, left, second, prices) {
    const C = prices ? Object.assign({}, COST, prices) : COST;
    const span = tableOf(C, C.rest);
    const chordSpan = tableOf(C, C.chordRest);
    const side = left ? -1 : 1;
    const frames = [];
    notes.forEach((n, i) => {
      const x = { i, midi: n.midi, p: side * n.midi, at: side * keyPlace(n.midi), black: isBlack(n.midi), w1: n.w1, finger: n.finger || 0, stray: false, twins: [] };
      const last = frames[frames.length - 1];
      if (last && n.w0 < last.w0 + EPS) last.keys.push(x); else frames.push({ w0: n.w0, keys: [x] });
    });
    for (const F of frames) {
      F.keys.sort((a, b) => a.p - b.p);
      // Both of two voices on one key: one finger.
      F.keys = F.keys.filter((k, i, all) => {
        if (!i || all[i - 1].p !== k.p) return true;
        const first = all.find((x) => x.p === k.p);
        first.twins.push(k.i);
        first.finger = first.finger || k.finger;
        first.w1 = Math.max(first.w1, k.w1);
        return false;
      });
      F.w1 = Math.max(...F.keys.map((k) => k.w1));
    }

    markScales(frames, left);

    /** What a grip costs by itself. */
    const gripCost = (keys, grip) => {
      if (keys.length === 1) return 0;
      let cost = 0;
      for (let a = 0; a < grip.length; a++) {
        for (let b = a + 1; b < grip.length; b++) {
          const d = keys[b].p - keys[a].p;
          // One finger takes two keys at once only where they are neighbours.
          cost += grip[a] === grip[b] ? 1 + C.hop * Math.max(0, d - 2) : chordSpan(grip[a], grip[b], d) * (b === a + 1 ? 1 : 0.5);
        }
        if (grip[a] === 1 && keys[a].black) cost += C.chordThumb;
      }
      return C.chord * cost;
    };

    /** One key after another: a from finger f, then b from finger g; `line` for two notes with no gap and nothing beside them. */
    const stepCost = (a, f, b, g, slow, line) => {
      const d = b.p - a.p;
      // Where the whole hand leaps, the fingers have less to do with each other; but the outer note is the outer finger's.
      const leap = C.hop + C.hopStep * Math.abs(d) + (Math.abs(d) > 12 ? C.wide * (4 - (g - f) * Math.sign(d)) : 0);
      if (f === g) return d ? leap * slow + (line ? C.same : 0) : 0;
      if (!d) return C.swap;
      let cost = Math.min(span(f, g, d), leap) * slow;
      // Five fingers over five white keys: as long as the notes go step by step or in thirds there, the hand rests.
      // Only the thumb goes under the others.
      if (f > 1 && g > 1 && (g - f) * d < 0) cost += line ? C.cross : C.cross * slow;
      if (line) cost += (Math.abs(d) > 4 ? 0.3 : 1) * C.still * Math.min(3, Math.abs((b.at - g) - (a.at - f))) * slow;
      if ((f === 3 && g === 4)) cost += C.threeFour;
      if ((f === 3 && g === 4 && !a.black && b.black) || (f === 4 && g === 3 && a.black && !b.black)) cost += C.fourBlack;
      if (g === 1 && b.black && !a.black) cost += C.thumbBlackNear;
      if (f === 1 && a.black && !b.black) cost += C.thumbBlackNear;
      if (g === 5 && b.black && !a.black) cost += C.fiveBlack;
      if (f === 5 && a.black && !b.black) cost += C.fiveBlack;
      // The thumb goes under, or a finger over it.
      if ((g === 1 && d > 0) || (f === 1 && d < 0)) {
        const thumb = g === 1 ? b : a;
        const other = g === 1 ? a : b;
        cost += (thumb.black === other.black ? C.pass : thumb.black ? C.passUp : 0) + (Math.abs(d) > 2 ? C.passFar : 0);
      }
      return cost;
    };

    /** Three keys in a row: whether the hand has to move for the third. */
    const threeCost = (a, f, b, g, c, h, slow) => {
      const d = c.p - a.p;
      let cost = 0;
      if (f === h) { if (d) cost += (C.move + C.moveFar * Math.min(4, Math.abs(d))) * slow; } else if (!d) cost += C.back; else {
        const [lo, hi] = f < h ? [f, h] : [h, f];
        const up = f < h ? d : -d;
        const S = SPANS[lo * 10 + hi];
        // The notes of a broken chord lie under the fingers that would play it at once.
        cost += C.shape * Math.abs(up - AT_REST[lo * 10 + hi]) * slow;
        const over = up > S[4] ? up - S[4] : up < S[1] ? S[1] - up : 0;
        if (over) {
          const whole = g === 1 && (b.p - a.p) * (c.p - b.p) > 0 && (up > S[5] || up < S[0]);
          cost += (C.move * (whole ? 2 : 1) + C.moveFar * Math.min(6, over)) * slow;
        }
      }
      if (f >= 3 && g >= 3 && h >= 3 && f !== g && g !== h && f !== h) cost += C.threeFourFive;
      return cost;
    };

    /** The cheapest way through all frames: a grip for each. `habits` are the grips to be preferred, by frame (or null). */
    const cheapest = (habits) => {
      // The cheapest ways so far, one for each place of the fingers that matters to what follows.
      let ways = [{ cost: 0, grip: null, held: [], before: 0, from: null }];
      let last = null;
      let older = null;
      for (let at = 0; at < frames.length; at++) {
        const F = frames[at];
        const { keys } = F;
        const habit = habits && habits[at];
        const single = keys.length === 1;
        const grips = gripsOf(keys.map((k) => k.finger)).map((grip) => {
          let own = gripCost(keys, grip);
          if (single) {
            if (grip[0] > 3) own += C.weak;
            if (grip[0] === 1 && keys[0].black) own += C.thumbBlack;
            if (grip[0] === 1 && keys[0].stray) own += C.scale;
          }
          if (habit && habit.grip !== grip.join('')) own += habit.printed ? C.habitPrinted : C.habit;
          return { grip, own };
        });
        // With time to move, a step costs less, and after a rest hardly anything.
        let slow = 1;
        if (last) {
          const sec = (F.w0 - last.w0) / second;
          slow = 1 / (1 + C.time * Math.max(0, sec - 0.2));
          if (F.w0 > last.w1 + EPS) slow *= C.breath;
        }
        const next = new Map();
        for (const way of ways) {
          const held = way.held.filter((k) => k.w1 > F.w0 + EPS);
          for (const { grip, own } of grips) {
            let cost = way.cost + own;
            const stay = [];
            for (const k of held) {
              const i = keys.findIndex((x, i) => grip[i] === k.f || x.p === k.p);
              if (i >= 0) { if (keys[i].p !== k.p) cost += C.letGo; continue; }
              let sum = 0;
              for (let i = 0; i < grip.length; i++) sum += span(k.f, grip[i], keys[i].p - k.p);
              // What the hand cannot hold is let go, which the pedal hides.
              if (C.held * sum > C.letGo) cost += C.letGo + 0.05 * (C.held * sum - C.letGo); else { cost += C.held * sum; stay.push(k); }
            }
            if (last) {
              let sum = 0;
              let swaps = 0;
              const line = single && last.keys.length === 1 && F.w0 < last.w1 + EPS;
              for (let a = 0; a < last.keys.length; a++) {
                if (stay.some((k) => k.p === last.keys[a].p)) continue;
                for (let b = 0; b < keys.length; b++) {
                  sum += stepCost(last.keys[a], way.grip[a], keys[b], grip[b], slow, line);
                  if (last.keys[a].p === keys[b].p && way.grip[a] !== grip[b]) swaps++;
                }
              }
              cost += sum / Math.sqrt(last.keys.length * keys.length);
              // A chord that is struck again stays under the same fingers.
              if (!single && last.keys.length > 1) cost += C.again * swaps;
              if (older && single && last.keys.length === 1 && older.keys.length === 1) cost += threeCost(older.keys[0], way.before, last.keys[0], way.grip[0], keys[0], grip[0], slow);
            }
            const id = (last && last.keys.length === 1 ? way.grip[0] : 0) + '|' + grip.join('') + '|' + stay.map((k) => k.p + ':' + k.f).join();
            const best = next.get(id);
            if (!best || cost < best.cost - EPS) next.set(id, { cost, grip, held: stay, before: last && last.keys.length === 1 ? way.grip[0] : 0, from: way });
          }
        }
        ways = [...next.values()].sort((a, b) => a.cost - b.cost).slice(0, WAYS);
        for (const w of ways) w.held = w.held.concat(keys.map((k, i) => ({ p: k.p, f: w.grip[i], w1: k.w1 })).filter((k) => k.w1 > F.w0 + EPS));
        older = last;
        last = F;
      }
      const grips = [];
      for (let way = ways[0]; way.from; way = way.from) grips.push(way.grip);
      return grips.reverse();
    };

    let grips = cheapest(null);
    const habits = habitsOf(frames, grips);
    if (habits) grips = cheapest(habits);
    const out = new Array(notes.length).fill(0);
    frames.forEach((F, i) => F.keys.forEach((k, j) => {
      for (const at of [k.i].concat(k.twins)) out[at] = grips[i][j];
    }));
    return out;
  }

  BF.fingers = { forHand, COST };
})(typeof self !== 'undefined' ? self : globalThis);
