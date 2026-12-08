/*
 * BlokFlüt — score: ABC parsing, transposition, note-name labels and rendering with abcjs, and the
 * timeline (events in whole-note units) that the player and the fingering view share.
 *
 * Facts about abcjs 6.7 this file relies on (checked in the browser, see tests/):
 *  - TimingCallbacks.noteTimings[i].midiPitches is only filled after tune.setUpAudio();
 *    pitch = MIDI number, duration = whole notes (a tied note carries the total length).
 *  - Tied continuations are events with no midiPitches; rests have abcelem.rest; repeats and
 *    1st/2nd endings arrive unrolled in playing order, with measureStart on each bar's first event.
 *  - getElementFromChar(startChar).pitches[].pitch is diatonic (0 = C4), so the written letter is
 *    pitch mod 7; renderAbc('*', abc) parses without drawing.
 *  - The SVG uses fill/stroke="currentColor", so CSS `color` themes the whole score.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const EPS = 1e-6;

  /** Header fields that abcjs would print; the app shows title, composer and tempo itself. */
  const HIDDEN_FIELDS = /^[TCQAORSZNHBDFG]:/;

  function flatten(els) {
    const out = [];
    (function walk(x) {
      if (!x) return;
      if (Array.isArray(x)) x.forEach(walk);
      else if (x.nodeType === 1) out.push(x);
    })(els);
    return out;
  }

  function info(tune, abc) {
    const meta = tune.metaText || {};
    const meter = tune.getMeterFraction ? tune.getMeterFraction() : { num: 4, den: 4 };
    const compound = meter.den === 8 && meter.num % 3 === 0 && meter.num > 3;
    let bpm = null;
    let beatW = null;
    const tempo = meta.tempo;
    if (tempo && tempo.bpm) {
      bpm = tempo.bpm;
      beatW = (tempo.duration || [0.25]).reduce((s, d) => s + d, 0) || 0.25;
    }
    if (!bpm) {
      bpm = compound ? 66 : 100;
      beatW = compound ? 0.375 : 1 / (meter.den || 4);
    }
    // The mode may follow the root after a blank ("K:D phr"); without it a modal tune would be named major.
    const key = /^K:\s*([A-G][#b]?)\s*(maj|min|ion|dor|phr|lyd|mix|aeo|loc|m(?![a-z]))?/im.exec(abc);
    return {
      title: meta.title || '',
      composer: meta.composer || '',
      meter,
      bpm,
      beatW,
      msPerWhole: 60000 / bpm / beatW,
      key: key ? key[1] + (key[2] || '') : ''
    };
  }

  /**
   * abcjs rounds event times to whole milliseconds. Timing the tune at one beat per minute makes that
   * rounding a few millionths of a whole note, so snapping to this grid gives exact note values back
   * (it holds every duplet, triplet, quintuplet and septuplet down to 1/256).
   */
  const GRID = 256 * 3 * 5 * 7;
  const snap = (w) => Math.round(w * GRID) / GRID;

  /**
   * The player keeps one tempo for the whole song, so tempo changes inside the tune become a comment
   * (`Q:` line) or blanks (inline `[Q:…]`) of the same length: character positions stay valid for the
   * labels and highlighting, and abcjs does not re-time the notes after them.
   */
  function oneTempo(abc) {
    const k = /^K:.*$/m.exec(abc);
    if (!k) return abc;
    const at = k.index + k[0].length;
    const body = abc.slice(at).replace(/^Q:/gm, '%:').replace(/\[Q:[^\]\n]*\]/g, (m) => ' '.repeat(m.length));
    return abc.slice(0, at) + body;
  }

  /** Builds the timeline of a parsed or rendered tune. */
  function timeline(tune) {
    tune.setUpAudio({});
    const tc = new ABCJS.TimingCallbacks(tune, { qpm: 1 });
    const abcMsPerWhole = 60000 / tune.getBeatLength();
    const events = [];
    let endW = 0;
    let measure = 0;
    for (const ev of tc.noteTimings) {
      if (ev.type === 'end') { endW = snap(ev.milliseconds / abcMsPerWhole); continue; }
      if (ev.type !== 'event') continue;
      if (ev.measureStart || measure === 0) measure++;
      let top = null;
      for (const p of ev.midiPitches || []) if (!top || p.pitch > top.pitch) top = p;
      const abcEl = ev.startChar != null ? tune.getElementFromChar(ev.startChar) : null;
      let letter = null;
      if (top && abcEl && abcEl.pitches && abcEl.pitches.length) {
        const hi = abcEl.pitches.reduce((m, p) => Math.max(m, p.pitch), -Infinity);
        letter = ((hi % 7) + 7) % 7;
      }
      events.push({
        index: events.length,
        startW: snap(ev.milliseconds / abcMsPerWhole),
        durW: top ? snap(top.duration) : 0,
        midi: top ? top.pitch : null,
        letter,
        kind: top ? 'note' : (abcEl && abcEl.rest ? 'rest' : 'tie'),
        measure,
        startChar: ev.startChar,
        line: ev.line,
        els: flatten(ev.elements)
      });
    }
    if (!endW && events.length) {
      const last = events[events.length - 1];
      endW = last.startW + last.durW;
    }
    for (let i = 0; i < events.length; i++) {
      const next = i + 1 < events.length ? events[i + 1].startW : endW;
      events[i].spanW = Math.max(0, next - events[i].startW);
      if (events[i].kind !== 'note') events[i].durW = events[i].spanW;
    }
    // A tied continuation shows the fingering of the note it continues.
    let lastNote = null;
    for (const e of events) {
      if (e.kind === 'note') lastNote = e;
      else if (e.kind === 'tie' && lastNote) { e.midi = lastNote.midi; e.letter = lastNote.letter; e.tieOf = lastNote.index; }
      else if (e.kind === 'rest') lastNote = null;
    }
    const measures = [];
    for (const e of events) {
      if (!measures.length || measures[measures.length - 1].number !== e.measure) {
        measures.push({ number: e.measure, startW: e.startW, endW: endW, first: e.index });
      }
    }
    for (let i = 0; i + 1 < measures.length; i++) measures[i].endW = measures[i + 1].startW;
    const midis = events.filter((e) => e.kind === 'note').map((e) => e.midi);
    return {
      tune,
      events,
      measures,
      endW,
      beatW: tune.getBeatLength(),
      beatsPerMeasure: Math.max(1, Math.round(tune.getBeatsPerMeasure())),
      pickupW: snap(tune.getPickupLength()),
      range: midis.length ? { min: Math.min(...midis), max: Math.max(...midis) } : null
    };
  }

  function parseTunes(abc) {
    const tunes = ABCJS.renderAbc('*', oneTempo(abc));
    if (!tunes || !tunes.length) throw new Error('Nota okunamadı.');
    return tunes;
  }

  /** Parses ABC without drawing. */
  function parse(abc) {
    const tunes = parseTunes(abc);
    const tl = timeline(tunes[0]);
    tl.info = info(tunes[0], abc);
    return tl;
  }

  /**
   * Octave shift (in octaves) that fits the most notes on the alto recorder: out-of-range notes cost
   * the most, notes above the comfortable top (D6) a little, and moving at all costs a tiny bit.
   */
  function bestOctave(midis) {
    if (!midis.length) return 0;
    const A = BF.notes.ALTO;
    let best = 0;
    let bestCost = Infinity;
    for (const k of [0, 1, -1, 2, -2]) {
      let cost = Math.abs(k) * 0.5;
      for (const m of midis) {
        const n = m + 12 * k;
        if (n < A.min || n > A.max) cost += 1000;
        else if (n > A.comfortMax) cost += 10;
      }
      if (cost < bestCost - EPS) { bestCost = cost; best = k; }
    }
    return best;
  }

  /** Inserts "^Name" annotations (Turkish solfège) in front of every sounding note. */
  function annotate(text, tl) {
    const names = new Map();
    for (const e of tl.events) {
      if (e.kind === 'note' && e.startChar >= 0 && !names.has(e.startChar)) {
        names.set(e.startChar, BF.notes.noteName(e.midi, e.letter));
      }
    }
    const at = Array.from(names.keys()).sort((a, b) => a - b);
    const parts = [];
    let prev = 0;
    for (const p of at) {
      parts.push(text.slice(prev, p), '"^' + names.get(p) + '"');
      prev = p;
    }
    parts.push(text.slice(prev));
    return parts.join('');
  }

  function stripHeader(text) {
    const lines = text.split(/\r?\n/);
    const out = [];
    let inHeader = true;
    for (const line of lines) {
      if (inHeader && HIDDEN_FIELDS.test(line)) continue;
      if (inHeader && /^K:/.test(line)) inHeader = false;
      out.push(line);
    }
    return out.join('\n');
  }

  /**
   * Grace groups ("{...}") outside comments and quoted strings: start offset and note count. The count
   * reads up to the next "}", so it is only meaningful for well-formed text.
   */
  function graceGroups(text) {
    const groups = [];
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === '%') { while (i < text.length && text[i] !== '\n') i++; continue; }
      if (ch === '"') { i = text.indexOf('"', i + 1); if (i < 0) break; continue; }
      if (ch !== '{') continue;
      const close = text.indexOf('}', i);
      const body = close < 0 ? '' : text.slice(i + 1, close);
      groups.push({ at: i, notes: (body.match(/[A-Ga-g]/g) || []).length });
    }
    return groups;
  }

  /**
   * abcjs 6.7.3 strTranspose drops the closing brace of a grace group whose last note is written with an
   * accidental ("{^f}g" becomes "{^ga"), and the ornaments then play as real notes. Transposing keeps the
   * groups in order and each group's notes in number, so the brace goes back after the same count of notes.
   */
  function repairGraces(original, transposed) {
    const want = graceGroups(original);
    if (!want.length) return transposed;
    const have = graceGroups(transposed).map((g) => g.at);
    if (have.length !== want.length) return transposed;
    const NOTE = /^\s*\/?\s*[\^_=]*[A-Ga-g][,']*[\d/]*/;
    let text = transposed;
    for (let g = want.length - 1; g >= 0; g--) {
      let p = have[g] + 1;
      for (let n = 0; n < want[g].notes; n++) {
        const m = NOTE.exec(text.slice(p));
        if (!m) break;
        p += m[0].length;
      }
      const rest = text.slice(p);
      if (!/^\s*\}/.test(rest)) text = text.slice(0, p) + '}' + rest;
    }
    return text;
  }

  /** The first sounding event of every written note, in the order the notes are written. */
  function writtenNotes(tl) {
    const seen = new Map();
    for (const e of tl.events) {
      if (e.kind === 'note' && e.startChar >= 0 && !seen.has(e.startChar)) seen.set(e.startChar, e);
    }
    return Array.from(seen.values()).sort((a, b) => a.startChar - b.startChar);
  }

  const NATURAL_SEMITONE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const ACCIDENTAL_FOR = { '-2': '__', '-1': '_', 0: '=', 1: '^', 2: '^^' };
  // What may stand between a note's startChar and its pitch: blanks, decorations, annotations, a grace
  // group, slur or tuplet openers. The pitch itself comes last: accidentals, letter, octave marks.
  const NOTE_AT = /^((?:\s+|![^!\n]*!|\+[^+\n]*\+|"[^"\n]*"|\{[^}\n]*\}|[.~HLMOPSTuv]|\((?:\d(?::\d*){0,2})?)*)([\^=_]*)([A-Ga-g])([,']*)/;

  /**
   * abcjs 6.7.3 strTranspose spells every note for the new key signature but ignores accidentals written
   * earlier in the same bar: "_b2 … =b c'" in C major, moved up a tone, becomes "=c'2 … c' d'", and the
   * second c' then inherits the natural instead of sounding C♯. The untransposed timeline says what every
   * written note must sound after the shift, so the first wrong note of each bar gets an explicit
   * accidental; that can put later notes of the bar right or wrong, hence a few rounds.
   */
  function repairAccidentals(text, base, shifted, shift) {
    const want = writtenNotes(base).map((e) => e.midi + shift);
    let tl = shifted;
    for (let round = 0; round < 6; round++) {
      const have = writtenNotes(tl);
      if (have.length !== want.length) return text;
      const firstWrong = new Map();
      have.forEach((e, i) => {
        if (e.midi !== want[i] && !firstWrong.has(e.measure)) firstWrong.set(e.measure, { at: e.startChar, midi: want[i] });
      });
      if (!firstWrong.size) return text;
      // Edit from the end so earlier offsets stay valid.
      const fixes = Array.from(firstWrong.values()).sort((a, b) => b.at - a.at);
      let changed = false;
      for (const f of fixes) {
        const m = NOTE_AT.exec(text.slice(f.at));
        if (!m) continue;
        const octave = (m[4].match(/'/g) || []).length - (m[4].match(/,/g) || []).length;
        const natural = (m[3] === m[3].toUpperCase() ? 60 : 72) + NATURAL_SEMITONE[m[3].toUpperCase()] + 12 * octave;
        const acc = ACCIDENTAL_FOR[f.midi - natural];
        if (acc == null || acc === m[2]) continue;
        const pos = f.at + m[1].length;
        text = text.slice(0, pos) + acc + text.slice(pos + m[2].length);
        changed = true;
      }
      if (!changed) return text;
      tl = timeline(parseTunes(text)[0]);
    }
    return text;
  }

  /**
   * Prepares a song for display: transposes (user shift + automatic octave), labels notes and drops
   * header lines the app shows itself. Returns { text, shift, autoOctave, info, base }.
   */
  function prepare(abc, options) {
    const o = Object.assign({ transpose: 0, autoOctave: true, names: true }, options);
    abc = oneTempo(abc);
    const tunes = parseTunes(abc);
    const base = timeline(tunes[0]);
    const songInfo = info(tunes[0], abc);
    const user = o.transpose | 0;
    const midis = base.events.filter((e) => e.kind === 'note').map((e) => e.midi + user);
    const auto = o.autoOctave ? bestOctave(midis) : 0;
    let shift = user + 12 * auto;
    let text = abc;
    let warning = null;
    if (shift) {
      try {
        text = repairGraces(abc, ABCJS.strTranspose(abc, tunes, shift));
      } catch (err) {
        text = abc;
        shift = 0;
        warning = 'Ton değiştirilemedi; nota yazıldığı gibi gösteriliyor.';
      }
    }
    let shifted = timeline(parseTunes(text)[0]);
    if (shift) {
      const fixed = repairAccidentals(text, base, shifted, shift);
      if (fixed !== text) {
        text = fixed;
        shifted = timeline(parseTunes(text)[0]);
      }
    }
    songInfo.key = info(shifted.tune, text).key;
    if (o.names) text = annotate(text, shifted);
    return {
      text: stripHeader(text),
      shift,
      autoOctave: warning ? 0 : auto,
      info: songInfo,
      range: shifted.range,
      base,
      warning
    };
  }

  /** Draws prepared ABC into `el` and returns its timeline (events carry their SVG elements). */
  function render(el, text, options) {
    const o = Object.assign({ width: 0 }, options);
    const width = Math.max(300, o.width || el.clientWidth || 720);
    // Bars of two beats or fewer (2/4, 6/8) leave lines half empty at the usual count, so they get half
    // as many again; a long march in 2/4 would otherwise need twice the scrolling.
    const meter = /^M:\s*(\d+)\/(\d+)/m.exec(text);
    const num = meter ? Number(meter[1]) : 4;
    const den = meter ? Number(meter[2]) : 4;
    const short = (num * 4) / den <= 2 || (num === 6 && den === 8);
    const base = width < 560 ? 2 : width < 880 ? 3 : 4;
    const perLine = short ? Math.floor(base * 1.5) : base;
    const tunes = ABCJS.renderAbc(el, text, {
      add_classes: true,
      responsive: 'resize',
      staffwidth: Math.min(width - 16, 1100),
      wrap: { minSpacing: 1.5, maxSpacing: 2.7, preferredMeasuresPerLine: perLine },
      paddingtop: 4,
      paddingbottom: 10,
      paddingleft: 2,
      paddingright: 2
    });
    const tl = timeline(tunes[0]);
    tl.byElement = new Map();
    for (const e of tl.events) for (const x of e.els) if (!tl.byElement.has(x)) tl.byElement.set(x, e.index);
    return tl;
  }

  BF.score = { parse, prepare, render, timeline, annotate, bestOctave, stripHeader };
})(typeof window !== 'undefined' ? window : globalThis);
