/*
 * Nota Akışı — the instruments the app can be used with, and everything about them that needs no drawing: their range,
 * how their written notes relate to what sounds, which fingers a note takes, the words and advice shown with it, and
 * how a song is moved so that it suits them.
 *
 * Pitches here are WRITTEN ones (MIDI numbers of what stands in the score). `concert` is what to add for the pitch that
 * sounds: a B♭ trumpet sounds two semitones lower than it is written (-2), a guitar an octave (-12).
 * How an instrument is drawn, and how the notes flow to it, is its family's business: BF.views[family] (holes, keys,
 * strings, valves), filled in by the files that draw them.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const N = BF.notes;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pc = (m) => ((m % 12) + 12) % 12;

  // ------------------------------------------------------------------ keys (tonalities)

  const LETTER_FIFTHS = { F: -1, C: 0, G: 1, D: 2, A: 3, E: 4, B: 5 };
  // How many sharps (or, below 0, flats) a mode has against the major key on the same note.
  const MODE_FIFTHS = [[/^(maj|ion)/, 0], [/^mix/, -1], [/^dor/, -2], [/^phr/, -4], [/^lyd/, 1], [/^loc/, -5], [/^(m|min|aeo)/, -3]];

  /** The key signature of a key such as 'Gm' or 'Ddor': sharps as positive numbers, flats as negative ones. */
  function fifthsOf(key) {
    const m = /^([A-G])([#b]?)\s*([A-Za-z]*)/.exec(key || '');
    if (!m) return 0;
    const mode = m[3].toLowerCase();
    const hit = mode ? MODE_FIFTHS.find(([re]) => re.test(mode)) : null;
    return LETTER_FIFTHS[m[1]] + (m[2] === '#' ? 7 : m[2] === 'b' ? -7 : 0) + (hit ? hit[1] : 0);
  }

  /** The signature after a move by k semitones, in its simplest spelling (-5 … 6). */
  function movedFifths(fifths, k) {
    const f = pc(fifths + 7 * k);
    return f > 6 ? f - 12 : f;
  }

  /** The key that sounds when a part written in `key` is played `k` semitones away from it ('Am', -2: 'Gm'). */
  function movedKey(key, k) {
    const m = /^([A-G])([#b]?)\s*([A-Za-z]*)/.exec(key || '');
    if (!m) return '';
    // On the circle of fifths a root is a letter plus seven steps per sharp; the mode keeps its distance from it.
    const root = LETTER_FIFTHS[m[1]] + (m[2] === '#' ? 7 : m[2] === 'b' ? -7 : 0);
    const to = root + movedFifths(fifthsOf(key), k) - fifthsOf(key);
    const letter = Object.keys(LETTER_FIFTHS).find((x) => (((to - LETTER_FIFTHS[x]) % 7) + 7) % 7 === 0);
    const acc = (to - LETTER_FIFTHS[letter]) / 7;
    return letter + (acc > 0 ? '#'.repeat(acc) : 'b'.repeat(-acc)) + m[3];
  }

  // ------------------------------------------------------------------ moving a song to suit an instrument

  /**
   * How many semitones to move a song whose notes are, at the pitch it is known in, written like this for the
   * instrument; `key` is the one that sounds. A note out of the instrument's range costs the most; then notes outside the part of it that is
   * comfortable for a learner, a signature that is awkward on the instrument (fit.keys: the cost per number of
   * sharps or flats) and, least, leaving the song's own key or octave. An instrument with fit.octaves keeps every
   * song in its key.
   */
  function bestMove(inst, midis, key) {
    if (!midis.length) return 0;
    const F = inst.fit;
    const n = midis.length;
    const fifths = movedFifths(fifthsOf(key), -inst.concert);
    const mid = (inst.comfortMin + inst.comfortMax) / 2;
    const mean = midis.reduce((s, m) => s + m, 0) / n;
    const lowest = Math.min(...midis);
    const highest = Math.max(...midis);
    let best = 0;
    let bestCost = Infinity;
    for (let k = -36; k <= 36; k++) {
      if (F.octaves && k % 12) continue;
      let out = 0;
      let soft = 0;
      for (const m of midis) {
        const w = m + k;
        if (w < inst.min || w > inst.max) out++;
        else if (w > inst.comfortMax) soft += (w - inst.comfortMax) * F.high;
        else if (w < inst.comfortMin) soft += (inst.comfortMin - w) * F.low;
      }
      let cost = out ? 100 + 100 * out / n : 0;
      // The average of what is uncomfortable, and the single worst note, which a learner stumbles over.
      cost += soft / n + 0.25 * F.high * Math.max(0, highest + k - inst.comfortMax) + 0.25 * F.low * Math.max(0, inst.comfortMin - lowest - k);
      cost += 0.06 * Math.abs(mean + k - mid);
      if (F.keys) {
        const f = movedFifths(fifths, k);
        cost += F.keys[f] != null ? F.keys[f] : 2 * Math.abs(f);
      }
      cost += (k % 12 ? 0.5 : 0) + Math.abs(k) * 0.01;
      if (cost < bestCost - 1e-9) { bestCost = cost; best = k; }
    }
    return best;
  }

  // ------------------------------------------------------------------ strings: where on the neck a note is played

  /**
   * Where a run of notes is best played on a fretted instrument: for each one the string (0 = the thinnest), the fret,
   * the finger (0 for an open string) and the hand's place (the fret its first finger stands at). A note can be had on
   * several strings; the choice is made for the whole run at once (dynamic programming over string, fret and place),
   * so that the hand moves as little as it can and stays at the first frets where that is possible, as a learner's does.
   */
  function arrangeStrings(inst, midis) {
    const S = inst.strings;
    const maxPlace = Math.max(1, S.frets - S.fingers.length + 1);
    const rows = [];
    for (const m of midis) {
      const states = [];
      S.open.forEach((open, string) => {
        const fret = m - open;
        if (fret < 0 || fret > S.frets) return;
        if (fret === 0) {
          for (let place = 1; place <= maxPlace; place++) states.push({ string, fret, finger: 0, place, own: 0 });
          return;
        }
        for (let k = 0; k < S.fingers.length; k++) {
          const place = fret - k;
          if (place < 1 || place > maxPlace) continue;
          const finger = S.fingers[k];
          states.push({ string, fret, finger, place, own: finger === 4 ? 0.3 : 0.02 * finger });
        }
      });
      rows.push(states);
    }
    let before = null;
    rows.forEach((states) => {
      if (!states.length) return;
      for (const s of states) {
        const own = s.own + 0.35 * (s.place - 1);
        s.cost = own;
        s.from = null;
        if (!before) continue;
        let least = Infinity;
        for (const p of before) {
          const move = Math.abs(p.place - s.place);
          const c = p.cost + (move ? 0.8 + 0.5 * move : 0) + 0.04 * Math.abs(p.string - s.string);
          if (c < least) { least = c; s.from = p; }
        }
        s.cost = own + least;
      }
      before = states;
    });
    const out = midis.map(() => null);
    let at = null;
    for (let i = rows.length - 1; i >= 0; i--) {
      const states = rows[i];
      if (!states.length) continue;
      at = at ? at.from : states.reduce((a, b) => (b.cost < a.cost ? b : a));
      out[i] = { string: at.string, fret: at.fret, finger: at.finger, place: at.place };
    }
    return out;
  }

  // How many ways of taking a chord, and how many ways to have come to it, are followed up.
  const GRIPS = 48;
  const BEAM = 32;
  // What it costs that a finger would have to give up its place to another one while the note sounds on.
  const LIFT = 0.4;

  /**
   * The fingers that hold down some places on the neck (each { string, fret, printed, lies }, fret > 0) with the hand at
   * `place`: one a fret from there on, two notes at one fret by neighbouring fingers or, with the first finger, lying
   * across the strings (barré). A `printed` finger stays what it is, and the others go around it; the one that already
   * `lies` there changes only if it has to. Returns the easiest way, { fingers, cost }, or null where a hand cannot do it.
   */
  function holdDown(S, spots, place) {
    const last = S.fingers.length - 1;
    const order = spots.map((_, i) => i).sort((a, b) => spots[a].fret - spots[b].fret || spots[b].string - spots[a].string);
    const natural = (i) => S.fingers[clamp(spots[i].fret - place, 0, last)];
    const first = order.filter((i) => (spots[i].printed || natural(i)) === 1);
    const same = first.length > 1 && first.every((i) => spots[i].fret === spots[first[0]].fret);
    // Two notes at one fret with a printed first finger can only be a barré.
    const across = same && first.filter((i) => spots[i].printed === 1).length > 1;
    let best = null;
    for (const barre of across ? [true] : same ? [false, true] : [false]) {
      const fingers = [];
      let cost = barre ? 0.5 + 0.25 * first.length : 0;
      let before = 0;
      order.forEach((i, k) => {
        if (barre && first.includes(i)) { fingers[i] = 1; before = 1; return; }
        const own = natural(i);
        let f = spots[i].printed;
        if (f) {
          // Printed fingers in an order that no hand has: another string or place is to be preferred.
          if (f <= before) cost += 6;
          cost += 0.8 * Math.abs(f - own);
        } else {
          f = Math.max(own, before + 1);
          const given = order.findIndex((j, n) => n > k && spots[j].printed);
          if (given > 0) f = Math.max(before + 1, Math.min(f, spots[order[given]].printed - (given - k)));
          cost += 0.35 * Math.abs(f - own) + (spots[i].lies && spots[i].lies !== f ? LIFT : 0);
        }
        // A finger a little off its fret, and a stretch over the hand's four frets, can be done but are felt.
        cost += (spots[i].fret - place > last ? 1.6 * (spots[i].fret - place - last) : 0) + (f === 4 ? 0.3 : 0.02 * f);
        fingers[i] = f;
        before = Math.max(before, f);
      });
      if (before <= 4 && (!best || cost < best.cost)) best = { fingers, cost };
    }
    return best;
  }

  /** A spot on the neck as its share of one number for several of them, one to a string: a string has 15 frets. */
  const spotOf = (p) => (p.fret + 1) * 32 ** p.string;

  /** Whether a string is not needed for a grip: what sounds there may sound on. */
  const isFree = (grip) => (p) => !(grip.strings & 1 << p.string);

  /** What has to be pressed for a grip and for what sounds on under it; of these two only the grip's spots have a note (n). */
  const pressed = (grip, ringing) => grip.g.map(({ string, fret, n }) => ({ string, fret, printed: n.finger, n, endW: n.endW })).concat(ringing.filter(isFree(grip))).filter((p) => p.fret);

  /** The fingers for these spots at `place`. What one hand cannot hold: the notes from before are let go where that helps, at a price. */
  function handAt(S, down, place) {
    const whole = holdDown(S, down, place);
    if (whole) return { fingers: whole.fingers, cost: whole.cost, loose: 0 };
    const news = down.filter((p) => p.n);
    const { fingers, cost } = holdDown(S, news, Math.min(place, ...news.map((p) => p.fret))) || { fingers: [], cost: 12 };
    return { fingers, cost, loose: 5 };
  }

  /** The end of a way from chord to chord: `spots` for the notes that are struck, and all that is `held` from there on. */
  function takeHold({ cost, place, hand, grip, ringing, from }) {
    const fingered = pressed(grip, ringing).map((p, i) => ({ string: p.string, fret: p.fret, finger: hand.fingers[i] || p.printed || p.lies || 0, printed: p.printed, endW: p.endW, n: p.n }));
    const open = grip.g.filter((p) => !p.fret).map((p) => ({ string: p.string, fret: 0, finger: 0, endW: p.n.endW, n: p.n }));
    const all = fingered.concat(open, ringing.filter(isFree(grip)).filter((p) => !p.fret));
    return { cost, place, from, spots: all.filter((p) => p.n), held: all.map((p) => ({ string: p.string, fret: p.fret, printed: p.printed, lies: p.finger || p.lies, endW: p.endW })) };
  }

  /**
   * Where the notes of a piece are played in which several sound at once: every note a string of its own, all of them
   * within one hand's reach together with those that are still held, open strings and low places first, and the hand as
   * still as it can be. A string a note asks for (note.string) and a printed finger (note.finger) are kept.
   * Like arrangeStrings it decides for the whole piece, but follows only the best BEAM ways from chord to chord.
   * Gives each note its place (note.pos). A note whose string is needed again ends there, as it does on the instrument.
   */
  function arrangeTogether(inst, events) {
    const S = inst.strings;
    const maxPlace = Math.max(1, S.frets - S.fingers.length + 1);
    const reach = S.fingers.length;
    let ways = [{ cost: 0, place: 1, held: [], from: null, spots: null }];
    const steps = events.filter((e) => e.kind === 'note');
    const trail = [];
    for (const e of steps) {
      // A pitch that two voices share is one string.
      const notes = [];
      for (const n of e.notes) {
        const twin = notes.find((x) => x.midi === n.midi);
        if (!twin) notes.push({ midi: n.midi, endW: e.startW + n.durW, string: n.string, finger: n.finger });
        else { twin.endW = Math.max(twin.endW, e.startW + n.durW); if (n.string != null) twin.string = n.string; twin.finger = twin.finger || n.finger; }
      }
      const playable = notes.filter((n) => inst.inRange(n.midi));
      // Every way to spread the notes over the strings, the easiest first.
      let grips = [[]];
      for (const n of playable) {
        const next = [];
        for (const g of grips) {
          for (let s = 0; s < S.open.length; s++) {
            const fret = n.midi - S.open[s];
            if (fret < 0 || fret > S.frets || g.some((p) => p.string === s)) continue;
            next.push(g.concat({ string: s, fret, n }));
          }
        }
        if (next.length) grips = next;
      }
      const rated = grips.map((g) => {
        const frets = g.filter((p) => p.fret).map((p) => p.fret);
        const [low, high] = [Math.min(...frets), Math.max(0, ...frets)]; // no fret at all: Infinity and 0
        const wrong = g.filter((p) => p.n.string != null && p.n.string !== p.string).length;
        // A printed finger has a fret to press.
        const bare = g.filter((p) => p.n.finger && !p.fret).length;
        return {
          g, low, high,
          strings: g.reduce((set, p) => set | 1 << p.string, 0),
          spots: g.reduce((sum, p) => sum + spotOf(p), 0),
          extra: 60 * wrong + 14 * bare + 4 * Math.max(0, high - low - reach + 1) + 0.12 * frets.reduce((a, b) => a + b, 0)
        };
      }).sort((a, b) => a.extra - b.extra).slice(0, GRIPS);
      const found = new Map();
      // What the hand does, by what sounds on from before: many ways differ only in where they came from.
      const hands = new Map();
      for (const w of ways) {
        const ringing = w.held.filter((p) => p.endW > e.startW + 1e-6);
        const before = ringing.map((p) => (((p.string * 16 + p.fret) * 8 + (p.lies || 0)) * 8 + (p.printed || 0))).join();
        if (!hands.has(before)) hands.set(before, rated.map(() => []));
        const known = hands.get(before); // by grip and place
        rated.forEach((grip, i) => {
          const { strings, extra } = grip;
          let { low, high, spots } = grip;
          let base = w.cost + extra * (extra >= 60 ? 1 : 0.5);
          for (const p of ringing) {
            // A note cut short before its time, the worse the more of it is lost.
            if (strings & 1 << p.string) { base += 1.5 + 6 * Math.min(1, p.endW - e.startW); continue; }
            spots += spotOf(p);
            if (p.fret) { low = Math.min(low, p.fret); high = Math.max(high, p.fret); }
          }
          const top = high ? Math.min(low, maxPlace) : w.place;
          for (let place = high ? clamp(high - reach + 1, 1, top) : top; place <= top; place++) {
            const move = Math.abs(place - w.place);
            const key = spots * 16 + place;
            const best = found.get(key);
            const total = (fingers, loose) => base + fingers + loose + (move ? 0.8 + 0.5 * move : 0) + 0.35 * (place - 1);
            // Most ways lead to what has been reached for less already: those need no look at the fingers, which only add to the cost.
            if (best && best.cost <= total(0, 0)) continue;
            const hand = known[i][place] || (known[i][place] = handAt(S, pressed(grip, ringing), place));
            const cost = total(hand.cost, hand.loose);
            if (!best || cost < best.cost) found.set(key, { cost, place, hand, grip, ringing, from: w });
          }
        });
      }
      if (found.size) ways = Array.from(found.values()).sort((a, b) => a.cost - b.cost).slice(0, BEAM).map(takeHold);
      trail.push(e);
    }
    let at = ways.reduce((a, b) => (b.cost < a.cost ? b : a));
    for (let i = trail.length - 1; i >= 0 && at; i--) {
      for (const n of trail[i].notes) {
        const p = at.spots && at.spots.find((x) => x.n && x.n.midi === n.midi);
        n.pos = p ? { string: p.string, fret: p.fret, finger: p.finger, place: at.place } : null;
      }
      at = at.from;
    }
  }

  // ------------------------------------------------------------------ valves

  /*
   * The valves a brass player presses, 1 to 3 from the mouthpiece on: x = pressed, o = not. Written pitches, the same on
   * every three-valved brass instrument that reads the treble clef as a B♭ trumpet does (standard chart; Arban).
   */
  const VALVES = {
    54: 'xxx', 55: 'xox', 56: 'oxx', 57: 'xxo', 58: 'xoo', 59: 'oxo',
    60: 'ooo', 61: 'xxx', 62: 'xox', 63: 'oxx', 64: 'xxo', 65: 'xoo', 66: 'oxo', 67: 'ooo', 68: 'oxx', 69: 'xxo', 70: 'xoo', 71: 'oxo',
    72: 'ooo', 73: 'xxo', 74: 'xoo', 75: 'oxo', 76: 'ooo', 77: 'xoo', 78: 'oxo', 79: 'ooo', 80: 'oxx', 81: 'xxo', 82: 'xoo', 83: 'oxo',
    84: 'ooo'
  };
  const VALVE_FINGERS = ['işaret', 'orta', 'yüzük'];

  /** "1 ve 2. piston", or that none is pressed. */
  function valveText(f) {
    const on = [0, 1, 2].filter((i) => f[i] === 'x').map((i) => i + 1);
    if (!on.length) return 'pistonsuz';
    if (on.length === 1) return on[0] + '. piston';
    return on.slice(0, -1).join(', ') + ' ve ' + on[on.length - 1] + '. piston';
  }

  /** The open notes between which the lips move, from low to high: a note's step tells how tight to hold them. */
  function lipText(m) {
    if (m < 60) return 'Dudaklar gevşek, hava bol ve yavaş.';
    if (m <= 66) return 'Dudaklar rahat, hava dolu.';
    if (m <= 71) return 'Dudaklar biraz sıkı, hava biraz hızlı.';
    if (m <= 75) return 'Dudak köşelerini sık, havayı hızlandır; ağızlığı bastırma.';
    return 'İnce ses: köşeler sıkı, hava hızlı ve dar; ağızlığı dudağına bastırma.';
  }

  function valveTips(slide) {
    return function (m) {
      const f = VALVES[m];
      if (!f) return [];
      const on = [0, 1, 2].filter((i) => f[i] === 'x');
      const out = [!on.length ? 'Piston basma; sesi yalnız dudağın ve havan belirler.' : on.length === 3 ? 'Üç pistona da bas: 1 işaret, 2 orta, 3 yüzük parmağı.' :
        on.map((i) => (i + 1) + '. pistona ' + VALVE_FINGERS[i]).join(', ') + ' parmağınla bas.'];
      out.push(lipText(m));
      // The first and the third valve together leave the tube a little short, whatever the note.
      if (slide && f[0] === 'x' && f[2] === 'x') out.push('Bu nota biraz tiz çıkar: 3. pistonun sürgüsünü sol elinin yüzük parmağıyla biraz uzat.');
      return out;
    };
  }

  function brassWord(m) {
    return m < 60 ? 'kalın' : m < 72 ? '' : m < 84 ? 'ince' : 'çok ince';
  }

  /** What tells a brass player's note from the others with the same valves comes first. */
  function brassWhere(m) {
    return (brassWord(m) ? brassWord(m) + ' · ' : '') + valveText(VALVES[m] || 'ooo');
  }

  /**
   * The same brass instrument for a player who reads the bass clef, where the notes stand at the pitch that sounds. The
   * fingers, the words and the advice go with the sound, so all of them are those of the treble clef's note for it, and
   * a song that is moved to suit the instrument sounds the same with either clef.
   */
  function inBassClef(inst) {
    const up = -inst.concert;
    const keys = {};
    for (let f = -5; f <= 6; f++) keys[f] = inst.fit.keys[movedFifths(f, up)];
    return Object.assign({}, inst, {
      clef: 'bass', concert: 0, ownShift: -up,
      min: inst.min - up, max: inst.max - up, comfortMin: inst.comfortMin - up, comfortMax: inst.comfortMax - up,
      fit: Object.assign({}, inst.fit, { keys }),
      word(m) { return inst.word(m + up); },
      fingering(m) { return inst.fingering(m + up); },
      where(m) { return inst.where(m + up); },
      tips(m) { return inst.tips(m + up); }
    });
  }

  // ------------------------------------------------------------------ left-handed players

  /** Advice for a left-handed player: what it says of one hand goes for the other. */
  function swapHands(text) {
    return text.replace(/([Ss])(ol|ağ)(?= el(?:$|[^a-zçğıöşü]|i|le|de))/g, (_, s, side) => s + (side === 'ol' ? 'ağ' : 'ol'));
  }

  /**
   * The same strings for a left-handed player, whose instrument is strung the other way round: the neck points to the
   * right, the right hand presses and the left one plucks. The views draw everything in a mirror (`left`); the thinnest
   * string stays on top, and so do the places and the fingers what they are.
   */
  function leftHanded(inst, name, full) {
    return Object.assign({}, inst, {
      left: true, hand: 'left', name, full, about: 'Sap sağda, notalar soldan akar',
      tips(m, ev) { return inst.tips.call(this, m, ev).map(swapHands); },
      tipsAll(ev) { return inst.tipsAll.call(this, ev).map(swapHands); },
      advice: swapHands
    });
  }

  // ------------------------------------------------------------------ piano keys

  // Where each key lies among the black ones: that is how a pianist finds it.
  const KEY_PLACES = [
    'İki siyah tuşun hemen solundaki beyaz tuş.',
    'İki siyah tuştan soldaki.',
    'İki siyah tuşun arasındaki beyaz tuş.',
    'İki siyah tuştan sağdaki.',
    'İki siyah tuşun hemen sağındaki beyaz tuş.',
    'Üç siyah tuşun hemen solundaki beyaz tuş.',
    'Üç siyah tuştan soldaki.',
    'Üç siyah tuştan soldaki ile ortadakinin arası.',
    'Üç siyah tuştan ortadaki.',
    'Üç siyah tuştan ortadaki ile sağdakinin arası.',
    'Üç siyah tuştan sağdaki.',
    'Üç siyah tuşun hemen sağındaki beyaz tuş.'
  ];
  const isBlack = (m) => [1, 3, 6, 8, 10].includes(pc(m));

  // ------------------------------------------------------------------ the instruments

  const STRING_FINGERS = ['boş tel', 'işaret', 'orta', 'yüzük', 'serçe'];

  function stringTips(m, ev) {
    const p = ev && ev.pos || this.arrange([m])[0];
    if (!p) return [];
    const out = [p.fret ? `Teli ${p.fret}. perdenin hemen gerisinden, ${STRING_FINGERS[p.finger]} parmağınla (${p.finger}) bas.` : 'Boş tel: sol elinle basma, yalnız çek.'];
    if (p.place > 1 && p.fret) {
      // On a short neck each finger looks after two frets.
      const two = this.strings.fingers[1] === 1;
      out.push(`Elin ${p.place}. perdede: işaret parmağı ` + (two ? `${p.place} ve ${p.place + 1}. perdeye basar.` : 'oraya gelir.'));
    }
    if (this.pluck) out.push(this.pluck(p));
    return out;
  }

  // ------------------------------------------------------------------ the ocarina: which holes give which note

  /*
   * A 12-hole ocarina in alto C, at the pitch that sounds. The holes in order: the left and the right thumb's | the left
   * index, middle, ring and little finger's | the right one's | the small hole beside the left middle finger's, beside
   * the right one's. x = closed, o = open; the spaces are only for reading.
   *
   * Two published charts were compared note by note: ocarinamaking.com's for 12 holes and the fingering font of
   * github.com/panzi/ocarina_tabs. They agree on 19 of the 21 notes; for the high Do♯ and Mi♭ both know a cross fingering,
   * one with the right ring finger (here) and one with the left index finger (in the advice). Makers tune their
   * instruments differently: the chart that came with an ocarina goes before this one.
   */
  const OCARINA_HOLES = {
    69: 'xx xxxx xxxx xx', // A4
    70: 'xx xxxx xxxx xo', // Bb4
    71: 'xx xxxx xxxx ox', // B4
    72: 'xx xxxx xxxx oo', // C5
    73: 'xx xxxx xxxo ox', // C#5
    74: 'xx xxxx xxxo oo', // D5
    75: 'xx xxxx xxoo ox', // Eb5
    76: 'xx xxxx xxoo oo', // E5
    77: 'xx xxxx xooo oo', // F5
    78: 'xx xxxx ooxo oo', // F#5
    79: 'xx xxxx oooo oo', // G5
    80: 'xx xxox ooxo oo', // G#5
    81: 'xx xxox oooo oo', // A5
    82: 'xx xoox ooxo oo', // Bb5
    83: 'xx xoox oooo oo', // B5
    84: 'xx ooox oooo oo', // C6
    85: 'ox ooox ooxo oo', // C#6
    86: 'ox ooox oooo oo', // D6
    87: 'oo ooox ooxo oo', // Eb6
    88: 'oo ooox oooo oo', // E6
    89: 'oo oooo oooo oo'  // F6
  };
  for (const m in OCARINA_HOLES) OCARINA_HOLES[m] = OCARINA_HOLES[m].replace(/ /g, '');

  const OCARINA_TIPS = {
    69: 'En kalın nota: iki orta parmağı da öne kaydır, büyük delikle birlikte yanındaki küçük deliği de kapat. Çok yumuşak üfle.',
    70: 'Sol orta parmağı öne kaydır: küçük deliği de kapatsın. Sağdaki küçük delik açık.',
    71: 'Sağ orta parmağı öne kaydır: küçük deliği de kapatsın. Soldaki küçük delik açık.',
    72: 'On büyük deliğin hepsi kapalı, iki küçük delik açık. Yumuşak üfle.',
    73: 'Sağ serçe açık; sağ orta parmak küçük deliği de kapatır.',
    74: 'Yalnız sağ serçe açık.',
    75: 'Sağ yüzük ve serçe açık; sağ orta parmak küçük deliği de kapatır.',
    76: 'Sağ yüzük ve serçe açık.',
    77: 'Sağ elde yalnız işaret parmağı ve başparmak kapalı.',
    78: 'Çapraz parmak: sağ elde yalnız yüzük parmağı ve başparmak kapalı.',
    79: 'Bütün sol el ve sağ başparmak kapalı; sağ elin dört parmağı açık.',
    80: 'Çapraz parmak: sol yüzük açık, sağ yüzük kapalı.',
    81: 'Sol yüzük açık. Sol serçe yerinde kalır, okarinayı o taşır.',
    82: 'Çapraz parmak: sol orta ve yüzük açık, sağ yüzük kapalı.',
    83: 'Sol orta ve yüzük açık; sol işaret ve serçe kapalı.',
    84: 'Üstte yalnız sol serçe kapalı; iki başparmak da yerinde.',
    85: 'Sol başparmak açık, sağ yüzük kapalı. Sesi yerinde değilse sağ yüzük yerine sol işareti dene.',
    86: 'Sol başparmağı aç; sağ başparmak ve sol serçe kapalı kalır.',
    87: 'İki başparmak da açık, sağ yüzük kapalı. Sesi yerinde değilse sağ yüzük yerine sol işareti dene.',
    88: 'İki başparmak da açık; yalnız sol serçe kapalı.',
    89: 'En ince nota: bütün delikler açık. Okarinayı iki elinin yanlarıyla ve dudaklarınla dengede tut.'
  };

  const COMMON = {
    // Set while its view is being made: the choice of instruments leaves it out.
    soon: false,
    concert: 0,
    // Where a player can choose the clef, the one that is read here, 'treble' or 'bass'; null where the songs bring theirs.
    clef: null,
    // The same for the two ways of a recorder's fingers, 'baroque' or 'german', and for the hand that plucks the strings,
    // 'right' or 'left' (where that is the left one, `left` tells the views to draw it all in a mirror).
    system: null,
    hand: null,
    left: false,
    // How far from the way they are written its own songs (song.instrument) stand for it, in semitones.
    ownShift: 0,
    comfortMin: 60, comfortMax: 84,
    // The share of a note's length it sounds for: a wind player's tongue needs a moment, a string rings on.
    articulation: 0.9,
    // Whether it can play several notes at once; the events of its songs carry them all then (BF.score.timeline).
    poly: false,
    inRange(m) { return m >= this.min && m <= this.max; },
    /** The word that goes before the note's name ("ince Do"), or ''. */
    word() { return ''; },
    // Whether two notes of the same name can look alike in the small pictures, so that the word has to stand there too.
    alike: false,
    /** What it takes to play a note, for the drawings; null when it cannot be played. */
    fingering() { return null; },
    /** Where the note is found on the instrument, in a few words. */
    where() { return ''; },
    tips() { return []; },
    /** The same for the several notes of a moment (`notes` and `held` of an event), on an instrument that can play them. */
    whereAll() { return ''; },
    tipsAll() { return []; },
    /** A song's advice as it goes for this player. */
    advice(tip) { return tip; },
    /** Gives the notes of a song what depends on their neighbours (a string's place on the neck). */
    prepare() {},
    move(midis, key) { return bestMove(this, midis, key); }
  };

  function tooFar(inst, m) {
    return [`Bu nota ${inst.to} göre fazla ${m < inst.min ? 'kalın. "Ton" ayarından yukarı kaydır.' : 'ince. "Ton" ayarından aşağı kaydır.'}`];
  }

  const list = [];
  const define = (inst) => { list.push(Object.assign({}, COMMON, inst)); };

  define({
    id: 'alto', family: 'holes', sound: 'recorder',
    name: 'Alto blok flüt', about: 'Büyük flüt: en kalın nota Fa', full: 'Alto (Fa) blok flüt', of: 'alto flütün', to: 'alto flüte', mine: 'flütünü',
    chart: 'Alto blok flüt parmak tablosu', chartShort: 'Parmak tablosu', outText: 'alto aralığı dışında',
    min: N.ALTO.min, max: N.ALTO.max, comfortMax: N.ALTO.comfortMax,
    firstSong: 'izmir-marsi', lessons: 'Adım adım',
    word(m) { const r = N.registerLabel(m); return r === 'kalın' ? '' : r; },
    fingering: N.fingering,
    where: N.registerLabel,
    tips: N.tips
  });

  // A soprano's fingers give the note a fourth below the one that they give on an alto.
  const TO_ALTO = 5;
  const sopranoWith = (german) => ({
    system: german ? 'german' : 'baroque',
    fingering(m) { return N.fingering(m + TO_ALTO, german); },
    tips(m) { return this.inRange(m) ? N.tips(m + TO_ALTO, german) : tooFar(this, m); }
  });

  define(Object.assign({
    id: 'soprano', family: 'holes', sound: 'recorder',
    name: 'Soprano blok flüt', about: 'Okullardaki flüt: en kalın nota Do', full: 'Soprano (Do) blok flüt', of: 'soprano flütün', to: 'soprano flüte', mine: 'flütünü',
    chart: 'Soprano blok flüt parmak tablosu', chartShort: 'Parmak tablosu', outText: 'soprano aralığı dışında',
    // It is written an octave lower than it sounds.
    concert: 12,
    min: N.ALTO.min - TO_ALTO, max: N.ALTO.max - TO_ALTO, comfortMax: N.ALTO.comfortMax - TO_ALTO,
    // The player's own songs keep their notes and move by octaves only, as on the alto. The alto's songs stand where they
    // take the alto's fingers (songs/soprano.js).
    fit: { octaves: true, low: 1, high: 1 },
    firstSong: 'soprano-01', lessons: 'Adım adım',
    word(m) { const r = N.registerLabel(m + TO_ALTO); return r === 'kalın' ? '' : r; },
    where(m) { return N.registerLabel(m + TO_ALTO); }
  }, sopranoWith(false)));

  define({
    id: 'piano', family: 'keys', sound: 'piano',
    name: 'Piyano', about: 'Notalar yukarıdan tuşlara düşer', full: 'Piyano', of: 'piyanonun', to: 'piyanoya', mine: 'piyanonu',
    chart: 'Piyano tuşları', chartShort: 'Tuş tablosu', outText: 'piyanonun dışında',
    min: 21, max: 108, comfortMin: 57, comfortMax: 81,
    articulation: 0.98,
    poly: true,
    // Every key is as easy to press as the next: a song keeps its key and moves by octaves only.
    fit: { octaves: true, low: 1, high: 1 },
    firstSong: 'piyano-01', lessons: 'Adım adım',
    chartRange: [48, 84],
    fingering(m) { return this.inRange(m) ? { key: m, black: isBlack(m) } : null; },
    where(m) { return isBlack(m) ? 'siyah tuş' : 'beyaz tuş'; },
    tips(m) {
      if (!this.inRange(m)) return tooFar(this, m);
      const out = [KEY_PLACES[pc(m)]];
      if (m === 60) out.push('Orta Do: klavyenin ortasına en yakın Do.');
      return out;
    },
    /** The fingers that are printed in the piece: which keys to press the drawing shows. */
    tipsAll(ev) {
      return [[0, 'Sağ elde '], [1, 'Sol elde ']].map(([part, words]) => {
        const f = ev.notes.filter((n) => n.part === part && n.finger).map((n) => n.finger).reverse();
        return f.length ? words + (f.length > 1 ? f.slice(0, -1).join(', ') + ' ve ' : '') + f[f.length - 1] + '. parmak.' : '';
      }).filter(Boolean);
    }
  });

  define({
    id: 'guitar', family: 'strings', sound: 'guitar',
    name: 'Klasik gitar', about: 'Notalar tellerin üstünde akar', full: 'Klasik gitar', of: 'gitarın', to: 'gitara', mine: 'gitarını',
    chart: 'Klasik gitar: notaların yerleri', chartShort: 'Perde tablosu', outText: 'gitarın aralığı dışında',
    concert: -12,
    min: 52, max: 91, comfortMin: 57, comfortMax: 80,
    articulation: 1,
    poly: true,
    // Open strings make the sharp keys easy; every flat takes one of them away.
    fit: { low: 0.8, high: 3.2, keys: { 0: 0, 1: 0, 2: 0.2, 3: 0.5, 4: 1.2, 5: 4, 6: 7, '-1': 0.8, '-2': 3, '-3': 5, '-4': 7, '-5': 8 } },
    firstSong: 'gitar-01', lessons: 'Adım adım',
    chartRange: [52, 84],
    strings: {
      open: [76, 71, 67, 62, 57, 52], names: ['Mi', 'Si', 'Sol', 'Re', 'La', 'Mi'], frets: 15,
      // One finger per fret: how far from the hand's place each finger reaches.
      fingers: [1, 2, 3, 4], courses: 1,
      // How it is drawn: the frets that are always shown, how thick each string is, from which one on they are wound,
      // and the frets marked on the board (a classical guitar's has no marks).
      shown: 5, gauges: [2, 2.4, 2.9, 2.6, 3.1, 3.7], wound: 3, nylon: true, inlays: []
    },
    arrange(midis) { return arrangeStrings(this, midis); },
    prepare: prepareStrings,
    fingering(m, ev) { return ev && ev.pos || (this.inRange(m) ? this.arrange([m])[0] : null); },
    where(m, ev) { return stringText(this.fingering(m, ev)); },
    whereAll: stringsText,
    tipsAll: stringsTips,
    pluck(p) { return p.string <= 2 ? 'Sağ el: işaret ve orta parmağı sırayla kullan.' : 'Sağ el: bu teli başparmakla çek.'; },
    pluckAll(notes) {
      // Where melody and bass meet on one note, one string is plucked.
      const strings = [...new Set(notes.filter((n) => n.pos).map((n) => n.pos.string))];
      const low = strings.filter((x) => x > 2).length;
      // For a single upper note it depends on the piece: in a broken chord each finger has its string, in a tremolo three take turns.
      if (!low) return strings.length > 1 ? ['Sağ el: bu telleri işaret, orta ve yüzük parmağınla birlikte çek.'] : [];
      if (low < strings.length) return ['Sağ el: bası başparmakla, üst telleri öbür parmaklarla aynı anda çek.'];
      // The thumb takes one string at a time: of several low ones the deepest, and the fingers come down to the others.
      if (low > 2) return ['Sağ el: en kalın teli başparmakla, öbür ikisini işaret ve orta parmağınla aynı anda çek.'];
      return [low > 1 ? 'Sağ el: kalın teli başparmakla, öbürünü işaret parmağınla aynı anda çek.' : 'Sağ el: başparmakla çek.'];
    },
    tips(m, ev) { return this.inRange(m) ? stringTips.call(this, m, ev) : tooFar(this, m); }
  });

  define({
    id: 'mandolin', family: 'strings', sound: 'mandolin',
    name: 'Mandolin', about: 'Notalar tellerin üstünde akar', full: 'Mandolin', of: 'mandolinin', to: 'mandoline', mine: 'mandolinini',
    chart: 'Mandolin: notaların yerleri', chartShort: 'Perde tablosu', outText: 'mandolinin aralığı dışında',
    min: 55, max: 91, comfortMin: 57, comfortMax: 81,
    articulation: 1,
    poly: true,
    fit: { low: 0.8, high: 2.4, keys: { 0: 0.2, 1: 0, 2: 0, 3: 0.4, 4: 2, 5: 4, 6: 7, '-1': 0.8, '-2': 1.8, '-3': 4, '-4': 6, '-5': 8 } },
    firstSong: 'mandolin-01', lessons: 'Adım adım',
    chartRange: [55, 84],
    strings: {
      open: [76, 69, 62, 55], names: ['Mi', 'La', 'Re', 'Sol'], frets: 15,
      // The frets are close together: a finger looks after two of them, as on a violin.
      fingers: [1, 1, 2, 2, 3, 3, 4], courses: 2,
      shown: 7, gauges: [1.3, 1.6, 2.2, 2.9], wound: 2, nylon: false, inlays: [3, 5, 7, 10, 12, 15]
    },
    arrange(midis) { return arrangeStrings(this, midis); },
    prepare: prepareStrings,
    fingering(m, ev) { return ev && ev.pos || (this.inRange(m) ? this.arrange([m])[0] : null); },
    where(m, ev) { return stringText(this.fingering(m, ev)); },
    whereAll: stringsText,
    tipsAll: stringsTips,
    pluck() { return 'Penayı iki tele birden, aşağı vur; uzun notada hızlı aşağı-yukarı (tremolo) yap.'; },
    pluckAll(notes) { return notes.length > 1 ? ['Penayı bu tellerin üstünden tek vuruşta geçir.'] : [this.pluck()]; },
    tips(m, ev) { return this.inRange(m) ? stringTips.call(this, m, ev) : tooFar(this, m); }
  });

  const BRASS_KEYS = { 0: 0, 1: 0.3, 2: 1, 3: 2.4, 4: 4, 5: 6, 6: 8, '-1': 0, '-2': 0.4, '-3': 1.4, '-4': 3, '-5': 5 };

  define({
    id: 'trumpet', family: 'valves', sound: 'trumpet',
    name: 'Trompet', about: 'Notalar sağdan pistonlara akar', full: 'Trompet (Si♭)', of: 'trompetin', to: 'trompete', mine: 'trompetini',
    chart: 'Trompet piston tablosu', chartShort: 'Piston tablosu', outText: 'trompetin aralığı dışında',
    concert: -2,
    min: 54, max: 84, comfortMin: 60, comfortMax: 76,
    articulation: 0.92,
    fit: { low: 1.2, high: 2.6, keys: BRASS_KEYS },
    firstSong: 'trompet-01', lessons: 'Adım adım',
    word: brassWord,
    fingering(m) { return VALVES[m] || null; },
    where: brassWhere,
    alike: true,
    tips(m) { return this.inRange(m) ? valveTips(true)(m) : tooFar(this, m); }
  });

  define({
    id: 'baritone', family: 'valves', sound: 'baritone',
    name: 'Bariton', about: 'Trompetle aynı parmaklar, kalın ses', full: 'Bariton (Si♭)', of: 'baritonun', to: 'baritona', mine: 'baritonunu',
    chart: 'Bariton piston tablosu', chartShort: 'Piston tablosu', outText: 'baritonun aralığı dışında',
    // Written in the treble clef as for a trumpet, with the same fingers: it sounds an octave lower than one.
    concert: -14,
    clef: 'treble',
    min: 54, max: 84, comfortMin: 58, comfortMax: 76,
    articulation: 0.92,
    fit: { low: 0.8, high: 2.6, keys: BRASS_KEYS },
    firstSong: 'bariton-01', lessons: 'Adım adım',
    word: brassWord,
    fingering(m) { return VALVES[m] || null; },
    where: brassWhere,
    alike: true,
    tips(m) { return this.inRange(m) ? valveTips(false)(m) : tooFar(this, m); }
  });

  define({
    id: 'ocarina', family: 'ocarina', sound: 'ocarina',
    name: 'Okarina', about: '12 delikli, Alto Do', full: '12 delikli okarina (Alto Do)', of: 'okarinanın', to: 'okarinaya', mine: 'okarinanı',
    chart: '12 delikli okarina parmak tablosu', chartShort: 'Parmak tablosu', outText: 'okarinanın aralığı dışında',
    min: 69, max: 89, comfortMin: 71, comfortMax: 86,
    // Every semitone has its fingers, so that no key is out of reach; with 21 notes in all a song goes where it fits. The
    // lowest ones cost the most: they need the small holes and hardly any breath.
    fit: { low: 2, high: 1, keys: { 0: 0, 1: 0.2, 2: 0.6, 3: 1, 4: 1.6, 5: 2.2, 6: 3, '-1': 0.2, '-2': 0.4, '-3': 0.7, '-4': 1.4, '-5': 2.2 } },
    firstSong: 'okarina-01', lessons: 'Adım adım',
    word(m) { return m < 72 ? 'kalın' : m < 84 ? '' : 'ince'; },
    fingering(m) { return OCARINA_HOLES[m] || null; },
    where(m) { return this.word(m) || 'orta'; },
    tips(m) {
      if (!this.inRange(m)) return tooFar(this, m);
      return m < 84 ? [OCARINA_TIPS[m]] : [OCARINA_TIPS[m], 'İnce notalarda daha güçlü üfle; ses cızlarsa başını biraz öne eğ.'];
    }
  });

  for (const inst of list) if (inst.family === 'strings') inst.hand = 'right';

  function stringText(p) {
    return p ? (p.string + 1) + '. tel, ' + (p.fret ? p.fret + '. perde' : 'boş') : '';
  }

  /** The places of several notes from the bass up: "5. tel boş · 2. tel 1. perde". */
  function stringsText(notes) {
    return [...new Set(notes.map((n) => n.pos).filter(Boolean).sort((x, y) => y.string - x.string)
      .map((p) => (p.string + 1) + '. tel ' + (p.fret ? p.fret + '. perde' : 'boş')))].join(' · ');
  }

  /** What to say about several notes at once: how the right hand strikes them, and which fingers hold them down. */
  function stringsTips(ev) {
    const out = [];
    if (this.pluckAll && ev.notes.length) out.push(...this.pluckAll(ev.notes));
    const pressed = ev.notes.concat(ev.held).filter((n) => n.pos && n.pos.fret && n.pos.finger).sort((a, b) => b.pos.string - a.pos.string);
    const fingers = [...new Set(pressed.map((n) => (n.pos.string + 1) + '. telde ' + STRING_FINGERS[n.pos.finger] + ' (' + n.pos.finger + ')'))];
    if (fingers.length) out.push('Sol el: ' + fingers.join(', ') + '.');
    return out;
  }

  /**
   * Every note of a song gets its place on the neck (pos), on the event for a song of single notes and on each note where
   * several sound together; a tied continuation shares its note's.
   */
  function prepareStrings(events) {
    const notes = events.filter((e) => e.kind === 'note');
    if (notes.some((e) => e.notes && (e.notes.length > 1 || e.held.length || e.notes[0].string != null || e.notes[0].finger))) {
      arrangeTogether(this, events);
      settleFingers(events);
      endOnNeck(events);
      for (const e of events) { const lead = e.notes[0] || e.held[0]; e.pos = lead ? lead.pos : null; }
      return;
    }
    const places = this.arrange(notes.map((e) => e.midi));
    notes.forEach((e, i) => { e.pos = places[i]; if (e.notes) e.notes[0].pos = places[i]; });
    for (const e of events) if (e.kind === 'tie' && e.tieOf != null) e.pos = events[e.tieOf].pos;
  }

  /**
   * arrangeTogether gives a note its finger where it is struck, not knowing which fingers come while it still sounds.
   * Where one finger would be at two frets then, or fingers would cross, a note whose finger is not printed takes another
   * one, if there is one that goes with all that sound together with it.
   */
  function settleFingers(events) {
    // By place: melody and bass can meet on one note, which one finger presses.
    const places = new Map();
    const placeOf = (n) => {
      const key = n.from + ':' + n.pos.string;
      if (!places.has(key)) places.set(key, { notes: new Set(), others: new Set() });
      return places.get(key);
    };
    for (const e of events) {
      const all = e.notes.concat(e.held).filter((n) => n.pos && n.pos.finger);
      for (const n of all) {
        const place = placeOf(n);
        place.notes.add(n);
        for (const o of all) if (o.pos.string !== n.pos.string) place.others.add(o);
      }
    }
    /** Whether finger f at n's place goes with o's: at one fret any two do, or the first one across; else in the frets' order. */
    const agree = (n, f, o) => {
      const further = o.pos.fret - n.pos.fret;
      return o.pos.finger === f ? !further && f === 1 : !further || (o.pos.finger - f) * further > 0;
    };
    for (const { notes, others } of places.values()) {
      const [n] = notes;
      const fits = (f) => [...others].every((o) => agree(n, f, o));
      if ([...notes].some((x) => x.finger) || fits(n.pos.finger)) continue;
      const other = [1, 2, 3, 4].filter(fits).sort((x, y) => Math.abs(x - n.pos.finger) - Math.abs(y - n.pos.finger))[0];
      if (other) for (const x of notes) x.pos.finger = other;
    }
  }

  /** Ends a note where its string, or the finger that holds it down, is taken for another one: it cannot sound on, whatever is written. */
  function endOnNeck(events) {
    const EPS = 1e-6;
    const last = [];
    for (const e of events) {
      e.held = e.held.filter((n) => events[n.from].startW + n.durW > e.startW + EPS);
      const end = (o) => {
        o.durW = e.startW - events[o.from].startW;
        e.held = e.held.filter((x) => x !== o);
      };
      for (const n of e.notes) {
        if (!n.pos) continue;
        const o = last[n.pos.string];
        if (o && o !== n && o.from !== n.from && events[o.from].startW + o.durW > e.startW + EPS) end(o);
        if (!o || o.from !== n.from || n.durW > o.durW) last[n.pos.string] = n;
        for (const x of e.held.slice()) if (n.pos.finger && x.pos && x.pos.finger === n.pos.finger && x.pos.fret !== n.pos.fret) end(x);
      }
      if (!e.notes.length && e.kind !== 'rest') BF.score.settle(e, e.notes, e.held);
    }
  }

  const get = (id) => list.find((x) => x.id === id) || list[0];

  // The choices that a player has with an instrument, and the instrument with each that is not the usual one.
  const CHOICES = ['clef', 'system', 'hand'];
  const variants = {
    baritone: { clef: { bass: inBassClef(get('baritone')) } },
    soprano: { system: { german: Object.assign({}, get('soprano'), sopranoWith(true)) } },
    guitar: { hand: { left: leftHanded(get('guitar'), 'Solak gitar', 'Klasik gitar (solak)') } },
    mandolin: { hand: { left: leftHanded(get('mandolin'), 'Solak mandolin', 'Mandolin (solak)') } }
  };
  /** The instrument as this player has it: `own` are the choices made ({ clef, system, hand }), any of them or none. */
  function as(id, own) {
    const other = variants[id];
    for (const key of CHOICES) {
      const inst = other && own && other[key] && other[key][own[key]];
      if (inst) return inst;
    }
    return get(id);
  }

  // How each family is drawn; the files that draw them add themselves (see flow.js for what a view has to offer).
  BF.views = BF.views || {};
  BF.instruments = { list, get, as, CHOICES, swapHands, fifthsOf, movedFifths, movedKey, bestMove, arrangeStrings, arrangeTogether, isBlack, clamp, VALVES };
})(typeof window !== 'undefined' ? window : globalThis);
