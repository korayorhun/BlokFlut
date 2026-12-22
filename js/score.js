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
 *  - A note's sound gives half of its length to its grace notes, which are only shown here; see graceShare.
 *  - An event holds the notes that start at one moment in all voices; each entry of midiPitches carries the startChar
 *    of its note or chord, which tells its voice; a chord's tied notes are missing from it.
 *  - After a key change every further source line repeats the signature, even inside a drawn line; see joinLines.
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
   * The beats of an additive meter such as M:2+2+2+3/8 (the Turkish aksak): where each one falls inside a bar and how
   * long the bar is, in whole notes. Null for the usual meters; abcjs would count this one as an even 9/8.
   */
  function unevenBeats(tune) {
    const meter = tune.getMeter();
    const top = meter && meter.type === 'specified' && meter.value && meter.value[0];
    const parts = top ? String(top.num).split('+').map(Number) : [];
    if (parts.length < 2 || !parts.every((n) => n > 0)) return null;
    const at = [];
    let barW = 0;
    for (const n of parts) {
      at.push(barW);
      barW += n / Number(top.den);
    }
    return { at, barW, beatW: at[1] };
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

  /** What abcjs takes from a note for the grace notes before it (whole notes). They are not played here, so it gets it back. */
  function graceShare(el) {
    let sum = 0;
    for (const g of el && el.midiGraceNotePitches || []) sum += g.durationInMeasures || 0;
    return sum;
  }

  const letterOf = (step) => ((step % 7) + 7) % 7;

  /**
   * Which hand or part every written note belongs to, by its startChar: { part, el }. On two staves the upper one is the
   * right hand (0) and the lower one the left (1); on one staff with several voices the last one is the bass (1), which
   * a guitarist's thumb plays.
   */
  function partsOf(tune) {
    const at = new Map();
    const staves = Math.max(1, ...tune.lines.map((l) => (l.staff || []).length));
    const voices = Math.max(1, ...tune.lines.map((l) => (l.staff ? l.staff[0].voices.length : 1)));
    for (const line of tune.lines) {
      (line.staff || []).forEach((staff, s) => staff.voices.forEach((voice, v) => {
        const part = staves > 1 ? Math.min(1, s) : voices > 1 && v === voices - 1 ? 1 : 0;
        for (const el of voice) if (el.el_type === 'note' && el.pitches) at.set(el.startChar, { part, staff: s, el });
      }));
    }
    return { at, staves, voices };
  }

  /**
   * The notes that start at a moment, the right hand's first and in each hand from the top down: { midi, letter, durW,
   * part, startChar }.
   */
  function notesAt(ev, parts) {
    const groups = new Map();
    for (const p of ev.midiPitches || []) {
      if (!groups.has(p.startChar)) groups.set(p.startChar, []);
      groups.get(p.startChar).push(p);
    }
    const notes = [];
    for (const [startChar, sounds] of groups) {
      const place = parts.at.get(startChar);
      const el = place ? place.el : null;
      const share = graceShare(el);
      // The written steps of the same notes: those that a tie leads to have sounded since before.
      const steps = el ? el.pitches.filter((p) => !p.endTie).map((p) => p.pitch).sort((a, b) => a - b) : [];
      sounds.sort((a, b) => a.pitch - b.pitch).forEach((p, i) => {
        const step = steps.length === sounds.length ? steps[i] : null;
        notes.push({
          midi: p.pitch,
          letter: step == null ? null : letterOf(step),
          durW: snap(p.duration + share),
          part: place ? place.part : 0,
          startChar
        });
      });
    }
    return notes.sort((a, b) => a.part - b.part || b.midi - a.midi);
  }

  /**
   * What is shown and played of an event when several notes can sound at once: `notes` start now, `held` have sounded
   * since before. The first of them stands for all where there is room for one only.
   */
  function settle(e, notes, held) {
    e.notes = notes;
    e.held = held;
    e.kind = notes.length ? 'note' : held.length ? 'tie' : 'rest';
    const lead = notes[0] || held[0] || null;
    e.midi = lead ? lead.midi : null;
    e.letter = lead ? lead.letter : null;
    e.durW = notes.length ? notes[0].durW : e.spanW;
    if (e.kind === 'tie') e.tieOf = lead.from; else delete e.tieOf;
    // Its place on the neck, on an instrument that has one (BF.instruments).
    if (lead && lead.pos) e.pos = lead.pos;
    return e;
  }

  /** Fills in what is held at every event, and ends a note where its own pitch is struck again. */
  function holdNotes(events) {
    let sounding = [];
    for (const e of events) {
      for (const n of e.notes) {
        n.from = e.index;
        const again = sounding.find((x) => x.midi === n.midi && x.endW > e.startW + EPS);
        if (again) { again.durW = snap(e.startW - events[again.from].startW); again.endW = e.startW; }
      }
      sounding = sounding.filter((x) => x.endW > e.startW + EPS);
      settle(e, e.notes, sounding.slice().sort((a, b) => a.part - b.part || b.midi - a.midi));
      for (const n of e.notes) { n.endW = e.startW + n.durW; sounding.push(n); }
    }
  }

  /**
   * The same music with one hand to play (0 the right, 1 the left): the other hand's notes go along as `others`, which
   * are shown but neither played nor waited for. Events keep their places, so that a bar or an index means the same.
   */
  function forHand(tl, part) {
    const mine = (n) => n.part === part;
    const events = tl.events.map((e) => {
      const copy = settle(Object.assign({}, e), e.notes.filter(mine), e.held.filter(mine));
      copy.others = e.notes.filter((n) => !mine(n));
      return copy;
    });
    return Object.assign({}, tl, { events, hand: part, range: rangeOf(events) });
  }

  /** The lowest and the highest note that is played, or null. */
  function rangeOf(events) {
    let min = Infinity;
    let max = -Infinity;
    for (const e of events) {
      if (e.kind !== 'note') continue;
      for (const n of e.notes || [e]) { min = Math.min(min, n.midi); max = Math.max(max, n.midi); }
    }
    return max >= min ? { min, max } : null;
  }

  /**
   * Builds the timeline of a parsed or rendered tune. An event is a moment at which something starts. Usually it has one
   * note, the highest where more are written; with `poly` (an instrument that plays several at once) it has them all in
   * `notes`, with the hand or part of each, and those that sound on in `held`.
   */
  function timeline(tune, poly) {
    tune.setUpAudio({});
    const tc = new ABCJS.TimingCallbacks(tune, { qpm: 1 });
    const abcMsPerWhole = 60000 / tune.getBeatLength();
    const parts = poly ? partsOf(tune) : null;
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
      if (top && abcEl && abcEl.pitches && abcEl.pitches.length) letter = letterOf(abcEl.pitches.reduce((m, p) => Math.max(m, p.pitch), -Infinity));
      events.push({
        index: events.length,
        startW: snap(ev.milliseconds / abcMsPerWhole),
        durW: top ? snap(top.duration + graceShare(abcEl)) : 0,
        midi: top ? top.pitch : null,
        letter,
        kind: top ? 'note' : (abcEl && abcEl.rest ? 'rest' : 'tie'),
        measure,
        startChar: ev.startChar,
        line: ev.line,
        els: flatten(ev.elements)
      });
      if (parts) events[events.length - 1].notes = notesAt(ev, parts);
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
    if (parts) holdNotes(events);
    // A tied continuation shows the fingering of the note it continues.
    let lastNote = null;
    for (const e of parts ? [] : events) {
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
    const uneven = unevenBeats(tune);
    return {
      tune,
      events,
      measures,
      endW,
      beatW: uneven ? uneven.beatW : tune.getBeatLength(),
      beatsPerMeasure: uneven ? uneven.at.length : Math.max(1, Math.round(tune.getBeatsPerMeasure())),
      uneven,
      pickupW: snap(tune.getPickupLength()),
      range: rangeOf(events),
      // The two parts that can be practised by themselves: 'hands' on two staves, 'voices' (melody and bass) on one.
      split: !parts ? null : parts.staves > 1 ? 'hands' : parts.voices > 1 ? 'voices' : null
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

  // How many names stand over each other at most: a fuller chord names its outer notes.
  const MOST_NAMES = 4;

  /**
   * The names to write at each written note, by its startChar. Where several notes start together, those of one hand
   * stand in one stack in the order of the notes, over the right hand's staff and under the left one's: names of each
   * note by itself would lie on each other.
   */
  function namesFor(tl) {
    const N = BF.notes;
    const names = new Map();
    for (const e of tl.events) {
      if (e.kind !== 'note') continue;
      if (!e.notes) {
        if (e.startChar >= 0 && !names.has(e.startChar)) names.set(e.startChar, '^' + N.noteName(e.midi, e.letter));
        continue;
      }
      for (const part of [0, 1]) {
        const notes = e.notes.filter((n) => n.part === part && n.startChar >= 0);
        if (!notes.length) continue;
        const at = Math.min(...notes.map((n) => n.startChar));
        if (names.has(at)) continue;
        const stack = notes.map((n) => N.noteName(n.midi, n.letter)).filter((x, i, all) => all.indexOf(x) === i);
        if (stack.length > MOST_NAMES) stack.splice(MOST_NAMES - 1, stack.length - MOST_NAMES);
        names.set(at, (part ? '_' : '^') + stack.join(';'));
      }
    }
    return names;
  }

  /** Writes the notes' names (Turkish solfège) into the text, as annotations in front of the notes. */
  function annotate(text, tl) {
    const names = namesFor(tl);
    const at = Array.from(names.keys()).sort((a, b) => a - b);
    const parts = [];
    let prev = 0;
    for (const p of at) {
      parts.push(text.slice(prev, p), '"' + names.get(p) + '"');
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

  /** The first sounding event of every written note, in the order the notes are written. */
  function writtenNotes(tl) {
    const seen = new Map();
    for (const e of tl.events) {
      if (e.kind === 'note' && e.startChar >= 0 && !seen.has(e.startChar)) seen.set(e.startChar, e);
    }
    return Array.from(seen.values()).sort((a, b) => a.startChar - b.startChar);
  }

  const ACCIDENTAL_FOR = { '-2': '__', '-1': '_', 0: '=', 1: '^', 2: '^^' };
  // What may stand between a note's startChar and its pitch: blanks, decorations, annotations, a grace
  // group, slur or tuplet openers. The pitch itself comes last: accidentals, letter, octave marks.
  const LEAD = /^(?:\s+|![^!\n]*!|\+[^+\n]*\+|"[^"\n]*"|\{[^}\n]*\}|[.~HLMOPSTuv]|\((?:\d(?::\d*){0,2})?)*/;
  const PITCH = /([\^=_]*)([A-Ga-g])([,']*)/;
  const count = (text, ch) => text.split(ch).length - 1;

  /** Letters above middle C: "C" is 0, "c" is 7, "B," is -1. */
  function stepOf(letter, marks) {
    return 'CDEFGAB'.indexOf(letter.toUpperCase()) + (letter >= 'a' ? 7 : 0) + 7 * (count(marks, "'") - count(marks, ','));
  }

  function writeStep(step) {
    const octave = Math.floor(step / 7);
    const letter = 'CDEFGAB'[step - 7 * octave];
    return octave >= 1 ? letter.toLowerCase() + "'".repeat(octave - 1) : letter + ','.repeat(-octave);
  }

  const naturalMidi = (step) => 60 + 12 * Math.floor(step / 7) + [0, 2, 4, 5, 7, 9, 11][((step % 7) + 7) % 7];

  /** The grace group among the signs in front of a note, or null; braces inside quoted text do not count. */
  function graceGroup(lead) {
    for (const m of lead.matchAll(/![^!\n]*!|\+[^+\n]*\+|"[^"\n]*"|\{[^}\n]*\}/g)) {
      if (m[0][0] === '{') return { at: m.index, text: m[0] };
    }
    return null;
  }

  /** Every note and chord of a parsed tune, played or not, in the order of the text. */
  function writtenElements(tune) {
    const out = [];
    for (const line of tune.lines) {
      for (const staff of line.staff || []) {
        for (const voice of staff.voices || []) out.push(...voice.filter((el) => el.el_type === 'note' && el.pitches));
      }
    }
    return out.sort((x, y) => x.startChar - y.startChar);
  }

  /**
   * ABCJS.strTranspose without its trouble with grace notes: 6.7.3 cuts text out behind one that carries an
   * accidental ("{^c'}!>!d'2" loses "}!", "{^c'}d'2" the note itself). The groups are taken out before it runs and
   * go back in front of the same notes, moved by as many letters as the note they lean on. An accidental that is
   * still missing then is added by repairAccidentals. `tune` must have been through timeline(), which fills in
   * what the grace notes sound.
   */
  function transposeText(abc, tune, shift) {
    const elements = writtenElements(tune);
    const groups = [];
    elements.forEach((el, index) => {
      const lead = LEAD.exec(abc.slice(el.startChar))[0];
      const group = el.gracenotes && graceGroup(lead);
      if (group) groups.push({ index, at: el.startChar + group.at, text: group.text, behind: lead.slice(group.at + group.text.length) });
    });
    let plain = abc;
    for (const g of groups.slice().reverse()) plain = plain.slice(0, g.at) + plain.slice(g.at + g.text.length);
    let text = ABCJS.strTranspose(plain, parseTunes(plain), shift);
    let moved = writtenElements(parseTunes(text)[0]);
    // Between two keys on the same letter it may land an octave off: B♭ minor down eleven semitones comes out as
    // B minor one semitone up.
    const octaves = elements.length && moved.length ? Math.round((moved[0].pitches[0].pitch - elements[0].pitches[0].pitch - shift * 7 / 12) / 7) : 0;
    if (octaves) {
      text = ABCJS.strTranspose(text, parseTunes(text), -12 * octaves);
      moved = writtenElements(parseTunes(text)[0]);
    }
    for (const g of groups.reverse()) {
      const from = elements[g.index];
      const to = moved[g.index];
      const steps = to.pitches[0].pitch - from.pitches[0].pitch;
      const sounds = (from.midiGraceNotePitches || []).map((p) => p.pitch + shift);
      let n = 0;
      const group = g.text.replace(new RegExp(PITCH, 'g'), (m, accidental, letter, marks) => {
        const step = stepOf(letter, marks) + steps;
        const sign = accidental && ACCIDENTAL_FOR[sounds[n] - naturalMidi(step)];
        n++;
        return (sign || '') + writeStep(step);
      });
      // In front of the same signs as before ("{…}!>!c"), unless a chord symbol among them has changed its name.
      const lead = LEAD.exec(text.slice(to.startChar))[0];
      const at = to.startChar + lead.length - (lead.endsWith(g.behind) ? g.behind.length : 0);
      text = text.slice(0, at) + group + text.slice(at);
    }
    return text;
  }

  /**
   * The same for music in several voices, which strTranspose does not get right: every pitch is written anew, as many
   * letters further as the key it stands in moves, with an accidental exactly where the old text has one. What stands in
   * the text without one then follows the signature, or the accidental before it in the bar, as it did.
   */
  function transposeVoices(abc, shift) {
    const { fifthsOf, movedFifths, movedKey } = BF.instruments;
    /** The letters from one key's tonic to the other's: the nearest such distance to the move itself. */
    const lettersFor = (key) => {
      const from = fifthsOf(key);
      const by = 4 * (movedFifths(from, shift) - from); // a fifth is four letters
      const near = shift * 7 / 12;
      return by + 7 * Math.round((near - by) / 7);
    };
    const KEY = /^\s*[A-G][#b]?\s*(?:maj|min|mix|dor|phr|lyd|loc|ion|aeo|m(?![a-z]))?[a-z]*(?=\s|$)/i;
    const moveKey = (value) => value.replace(KEY, (k) => movedKey(k.trim(), shift));
    const steps = new Map(); // by voice, as each one's line carries its key on
    let voice = '';
    let first = 0;
    let inMusic = false;
    return abc.split('\n').map((line) => {
      if (/^\s*%/.test(line)) return line;
      const field = /^([A-Za-z]):(.*)$/.exec(line);
      if (field) {
        if (field[1] === 'V' && inMusic) voice = field[2].trim().split(/\s/)[0];
        if (field[1] !== 'K' || !KEY.test(field[2])) return line;
        if (inMusic) steps.set(voice, lettersFor(field[2].trim())); else first = lettersFor(field[2].trim());
        inMusic = true;
        return 'K:' + moveKey(field[2]);
      }
      if (!inMusic) return line;
      // Signs, words and other fields may hold letters too: they pass as they are.
      return line.replace(/![^!]*!|"[^"]*"|%.*$|\[([A-Za-z]):([^\]]*)\]|([\^=_]*)([A-Ga-g])([,']*)/g, (all, name, value, accidental, letter, marks) => {
        if (name === 'V') voice = value.trim().split(/\s/)[0];
        if (name === 'K' && KEY.test(value)) {
          steps.set(voice, lettersFor(value.trim()));
          return '[K:' + moveKey(value) + ']';
        }
        if (!letter) return all;
        const was = stepOf(letter, marks);
        const step = was + (steps.has(voice) ? steps.get(voice) : first);
        if (!accidental) return writeStep(step);
        const midi = naturalMidi(was) + count(accidental, '^') - count(accidental, '_') + shift;
        return (ACCIDENTAL_FOR[midi - naturalMidi(step)] || '') + writeStep(step);
      });
    }).join('\n');
  }

  /** Where each note of a chord is written, `at` being that of its bracket: { step, at, m }. */
  function chordPlaces(text, at) {
    const end = text.indexOf(']', at);
    // Signs and names inside the brackets may hold letters too: they are blanked out, which keeps every place.
    const inside = text.slice(at, end < 0 ? text.length : end).replace(/![^!\n]*!|"[^"\n]*"/g, (x) => ' '.repeat(x.length));
    return Array.from(inside.matchAll(new RegExp(PITCH, 'g'))).map((m) => ({ step: stepOf(m[2], m[3]), at: at + m.index, m }));
  }

  /** Every note that several voices and chords have written, once and in the order of the text: as writtenSounds gives them. */
  function writtenChords(text, tl) {
    const groups = new Map();
    for (const e of tl.events) {
      const seen = new Set(groups.keys());
      for (const n of e.notes) {
        if (n.startChar < 0 || seen.has(n.startChar)) continue;
        if (!groups.has(n.startChar)) groups.set(n.startChar, { measure: e.measure + ':' + n.part, notes: [] });
        groups.get(n.startChar).notes.push(n);
      }
    }
    const out = [];
    for (const [startChar, g] of Array.from(groups).sort((a, b) => a[0] - b[0])) {
      const at = startChar + LEAD.exec(text.slice(startChar))[0].length;
      const places = text[at] === '[' ? chordPlaces(text, at) : chordPlaces(text.slice(0, at + 12), at).slice(0, 1);
      for (const n of g.notes.slice().sort((a, b) => a.midi - b.midi)) {
        const p = places.find((x) => letterOf(x.step) === n.letter && Math.abs(naturalMidi(x.step) - n.midi) < 3);
        out.push({ midi: n.midi, measure: g.measure, at: p ? p.at : -1, accidental: p ? p.m[1] : '', step: p ? p.step : 0, startChar });
      }
    }
    return out;
  }

  /**
   * What every written note sounds, in the order of the text and with grace notes before the note they lean on.
   * `at`, `accidental` and `step` tell where its pitch is written and how; a chord has no such place (`at` is -1).
   */
  function writtenSounds(text, tl) {
    if (tl.events.some((e) => e.notes)) return writtenChords(text, tl);
    const out = [];
    const add = (midi, measure, at, m) => out.push({ midi, measure, at, accidental: m ? m[1] : '', step: m ? stepOf(m[2], m[3]) : 0 });
    for (const e of writtenNotes(tl)) {
      const lead = LEAD.exec(text.slice(e.startChar))[0];
      const group = graceGroup(lead);
      const el = tl.tune.getElementFromChar(e.startChar);
      const graces = (group && el && el.midiGraceNotePitches) || [];
      const written = graces.length ? Array.from(group.text.matchAll(new RegExp(PITCH, 'g'))) : [];
      written.slice(0, graces.length).forEach((m, i) => add(graces[i].pitch, e.measure, e.startChar + group.at + m.index, m));
      const at = e.startChar + lead.length;
      const m = PITCH.exec(text.slice(at, at + 12));
      const single = m && m.index === 0;
      add(e.midi, e.measure, single ? at : -1, single ? m : null);
    }
    return out;
  }

  /**
   * abcjs 6.7.3 strTranspose spells every note for the new key signature but ignores accidentals written
   * earlier in the same bar: "_b2 … =b c'" in C major, moved up a tone, becomes "=c'2 … c' d'", and the
   * second c' then inherits the natural instead of sounding C♯. The untransposed timeline says what every
   * written note must sound after the shift, so the first wrong note of each bar gets an explicit
   * accidental; that can put later notes of the bar right or wrong, hence a few rounds.
   */
  function repairAccidentals(text, want, shifted) {
    let tl = shifted;
    for (let round = 0; round < 8; round++) {
      const have = writtenSounds(text, tl);
      if (have.length !== want.length) return text;
      const firstWrong = new Map();
      have.forEach((s, i) => {
        if (s.midi !== want[i] && !firstWrong.has(s.measure)) firstWrong.set(s.measure, { sound: s, midi: want[i] });
      });
      if (!firstWrong.size) return text;
      let changed = false;
      // Edit from the end so earlier offsets stay valid.
      for (const { sound, midi } of Array.from(firstWrong.values()).sort((a, b) => b.sound.at - a.sound.at)) {
        const accidental = sound.at < 0 ? null : ACCIDENTAL_FOR[midi - naturalMidi(sound.step)];
        if (accidental == null || accidental === sound.accidental) continue;
        text = text.slice(0, sound.at) + accidental + text.slice(sound.at + sound.accidental.length);
        changed = true;
      }
      if (!changed) return text;
      tl = timeline(parseTunes(text)[0], !!tl.events.some((e) => e.notes));
    }
    return text;
  }

  // ------------------------------------------------------------------ strings that a guitar piece asks for

  /** Takes the string hints (!s1! the thinnest string … !s6!) out of a text; abcjs does not know them. */
  function takeHints(abc) {
    const hints = [];
    let text = '';
    let last = 0;
    for (const m of abc.matchAll(/!s([1-9])!/g)) {
      text += abc.slice(last, m.index);
      hints.push({ at: text.length, string: Number(m[1]) - 1 });
      last = m.index + m[0].length;
    }
    return { text: text + abc.slice(last), hints };
  }

  /** The notes the hints stand before, as [number of the written note or chord, MIDI, string]: this outlives new labels. */
  function placeHints(text, tl, hints) {
    if (!hints.length) return [];
    const order = writtenElements(tl.tune);
    const sounds = writtenChords(text, tl);
    const out = [];
    for (const h of hints) {
      const at = h.at + LEAD.exec(text.slice(h.at))[0].length;
      const s = sounds.find((x) => x.at === at) || sounds.find((x) => x.at > at && x.at - at < 2);
      const nr = s ? order.findIndex((el) => el.startChar === s.startChar) : -1;
      if (nr >= 0) out.push([nr, s.midi, h.string]);
    }
    return out;
  }

  /** Marks what the left hand (or the bass) plays in a drawing, for the styles: abcjs numbers the voices of all staves. */
  function markLeft(el, tune) {
    const staff = tune.lines.find((l) => l.staff && l.staff.length).staff;
    const total = staff.reduce((sum, s) => sum + s.voices.length, 0);
    for (let v = staff.length > 1 ? staff[0].voices.length : total - 1; v < total; v++) {
      for (const x of el.querySelectorAll('.abcjs-v' + v)) x.classList.add('bf-left');
    }
  }

  /** Gives the notes of a drawn piece the strings they ask for (note.string) and the fingers that are printed (note.finger). */
  function applyHints(tl, hints) {
    const order = writtenElements(tl.tune);
    const number = new Map(order.map((el, i) => [el.startChar, i]));
    for (const e of tl.events) {
      for (const n of e.notes || []) {
        const nr = number.get(n.startChar);
        const h = hints && hints.find((x) => x[0] === nr && x[1] === n.midi);
        if (h) n.string = h[2];
        const el = order[nr];
        const fingers = el && el.pitches.length === 1 ? (el.decoration || []).filter((d) => /^[1-5]$/.test(d)) : [];
        if (fingers.length === 1) n.finger = Number(fingers[0]);
      }
    }
  }

  // ------------------------------------------------------------------ a song made ready for the screen

  /**
   * Prepares a song for display: transposes (user shift + automatic octave), labels notes and drops
   * header lines the app shows itself. Returns { text, shift, autoOctave, move, info, base }.
   *
   * With an `instrument` other than the recorder (BF.instruments) the song, which is written at the pitch it sounds,
   * goes where that instrument's player reads it and then, with autoOctave, to the key and octave that suit it best
   * (`move`, in semitones). A song made for the instrument (`written`: its own lessons) stands as it should already.
   */
  function prepare(abc, options) {
    const o = Object.assign({ transpose: 0, autoOctave: true, names: true, instrument: null, written: false }, options);
    const poly = !!(o.instrument && o.instrument.poly);
    const hinted = takeHints(oneTempo(abc));
    abc = hinted.text;
    const tunes = parseTunes(abc);
    const base = timeline(tunes[0], poly);
    const songInfo = info(tunes[0], abc);
    const user = o.transpose | 0;
    const inst = o.instrument && o.instrument.fit ? o.instrument : null;
    const midis = base.events.filter((e) => e.kind === 'note').flatMap((e) => (e.notes || [e]).map((n) => n.midi + (inst ? -inst.concert : user)));
    const auto = o.autoOctave && !inst ? bestOctave(midis) : 0;
    let move = inst && o.autoOctave && !o.written ? inst.move(midis, songInfo.key) : 0;
    // The user's own shift comes on top of the move: taken into it, the best key would only undo it.
    let shift = user + 12 * auto + (inst && !o.written ? move - inst.concert : 0);
    let text = abc;
    let warning = null;
    const several = tunes[0].lines.some((l) => l.staff && (l.staff.length > 1 || l.staff[0].voices.length > 1));
    const asWritten = () => {
      text = abc;
      shift = 0;
      move = 0;
      warning = 'Ton değiştirilemedi; nota yazıldığı gibi gösteriliyor.';
    };
    if (shift) {
      try {
        text = several ? transposeVoices(abc, shift) : transposeText(abc, tunes[0], shift);
      } catch (err) {
        asWritten();
      }
    }
    let shifted = timeline(parseTunes(text)[0], poly);
    if (shift) {
      const want = writtenSounds(abc, base).map((s) => s.midi + shift);
      const fixed = repairAccidentals(text, want, shifted);
      if (fixed !== text) {
        text = fixed;
        shifted = timeline(parseTunes(text)[0], poly);
      }
      // A wrong note is worse than the old key.
      if (several) {
        const have = writtenSounds(text, shifted);
        if (have.length !== want.length || have.some((x, i) => x.midi !== want[i])) {
          asWritten();
          shifted = timeline(parseTunes(text)[0], poly);
        }
      }
    }
    // Another pitch lies elsewhere on the neck.
    const hints = shift ? [] : placeHints(text, shifted, hinted.hints);
    songInfo.key = info(shifted.tune, text).key;
    if (o.names) text = annotate(text, shifted);
    return {
      text: stripHeader(text),
      shift,
      autoOctave: warning ? 0 : auto,
      move,
      info: songInfo,
      range: shifted.range,
      poly,
      hints,
      base,
      warning
    };
  }

  /**
   * The same for music in several voices, whose lines begin with [V:…]: each voice's music on one line. Its places do
   * not fit the original text any more, which nobody asks about once it is drawn.
   */
  function joinVoices(music) {
    if (!/\[K:/.test(music)) return music;
    const voices = new Map();
    for (const line of music.split('\n')) {
      const m = /^\[V:\s*([^\]\s]+)[^\]]*\](.*)$/.exec(line);
      if (!m) { if (/^\s*(%.*)?$/.test(line)) continue; return music; }
      if (!voices.has(m[1])) voices.set(m[1], []);
      voices.get(m[1]).push(m[2].replace(/%.*$/, '').trim());
    }
    return Array.from(voices, ([id, parts]) => '[V:' + id + '] ' + parts.join(' ')).join('\n') + '\n';
  }

  /**
   * The text to draw when the key changes inside a tune: its music on one source line. abcjs re-wraps lines by
   * joining them first, and after a key change it inserts the signature again wherever a source line starts;
   * with a single line there is no such place. Every replacement keeps its length, so character positions still
   * fit the original text. Lyrics and several voices belong to their lines, so those tunes stay as they are.
   */
  function joinLines(abc) {
    const header = /^K:.*\n/m.exec(abc);
    if (!header) return abc;
    const at = header.index + header[0].length;
    const music = abc.slice(at).replace(/\s+$/, '');
    if (/^\[V:/m.test(music)) return abc.slice(0, at) + joinVoices(music);
    const lines = music.split('\n');
    const isField = (line) => /^[KLMPQ]:/.test(line);
    const fits = (line, i) => line.trim() && !line.startsWith('%%') && !/^[A-Za-z]:/.test(line.replace(/^[KLMPQ]:/, ''))
      // A field line becomes [K:…] by taking over the line breaks around it, so it needs both for itself.
      && !(isField(line) && (i === 0 || i === lines.length - 1 || isField(lines[i + 1])));
    if (!/^K:|\[K:/m.test(music) || !lines.every(fits)) return abc;
    const blank = (m) => ' '.repeat(m.length);
    let joined = '';
    lines.forEach((line, i) => {
      if (i) joined += isField(line) ? '[' : isField(lines[i - 1]) ? ']' : ' ';
      joined += line.replace(/%.*$/, blank).replace(/\\\s*$/, blank);
    });
    return abc.slice(0, at) + joined + abc.slice(at + music.length);
  }

  /** When a drawn line starts with a key change, the old signature stands right before the new one: hides the old one. */
  function hideOldSignatures(el) {
    for (const staff of el.querySelectorAll('.abcjs-staff-wrapper')) {
      let previous = null;
      for (const x of staff.querySelectorAll('.abcjs-key-signature, .abcjs-note, .abcjs-rest, .abcjs-bar')) {
        const signature = x.classList.contains('abcjs-key-signature') ? x : null;
        if (signature && previous) previous.style.display = 'none';
        previous = signature;
      }
    }
  }

  /**
   * abcjs draws a finger number as it draws a name. Here it gets a class of its own (bf-finger), so that it can look like
   * one; where two voices of a staff have theirs in the same place, the upper voice's stands beside the other's.
   */
  function markFingers(el) {
    for (const staff of el.querySelectorAll('.abcjs-staff-wrapper')) {
      const fingers = [...staff.querySelectorAll('.abcjs-annotation')].filter((t) => /^[1-5]$/.test(t.textContent.trim()));
      for (const t of fingers) t.classList.replace('abcjs-annotation', 'bf-finger');
      const boxes = fingers.map((t) => ({ t, b: t.getBBox() }));
      boxes.forEach((x, i) => {
        const under = boxes.slice(0, i).find(({ b }) => Math.abs(b.x - x.b.x) < b.width * 0.8 && Math.abs(b.y - x.b.y) < b.height * 0.6);
        if (!under) return;
        for (const [y, by] of [[under, 0.55], [x, -0.55]]) y.t.setAttribute('transform', 'translate(' + (y.b.width * by).toFixed(2) + ' 0)');
      });
    }
  }

  /**
   * Where two voices share a staff, abcjs moves a rest clear of the note that the other voice has at that moment, but
   * takes the note's name for a part of it, so the rest ends up beyond the names; of a dotted rest it moves the dot
   * alone. Here such a rest gets the place that the note itself leaves it: the same reckoning as in abcjs 6.7.3, without
   * the names, and with the dot beside the rest.
   */
  function settleRests(tune) {
    const STEP = 3.875; // from one step of the staff to the next
    const CLEAR = 2;
    // The height of a line's first name is 0; a finger number, which does belong to the note, has none at all.
    const isName = (part) => part.type === 'chord' || (part.type === 'text' && (part.chordHeightAbove !== undefined || part.chordHeightBelow !== undefined));
    const down = (x, steps) => { if (x && Math.abs(steps) > 0.1) x.setAttribute('transform', 'translate(0 ' + (steps * STEP).toFixed(2) + ')'); };
    for (const line of tune.lines) {
      const group = line.staffGroup;
      for (const staff of (group && group.staffs) || []) {
        if (staff.voices.length < 2) continue;
        const moments = new Map();
        for (const voice of staff.voices) {
          let at = 0;
          for (const x of group.voices[voice].children) {
            if (x.abcelem.el_type !== 'note') continue;
            const key = Math.round(at * 1000);
            if (!moments.has(key)) moments.set(key, []);
            moments.get(key).push(x);
            at += x.duration;
          }
        }
        for (const together of moments.values()) {
          const first = together[0], last = together[together.length - 1];
          const over = !!first.abcelem.rest;
          const [rest, note] = over ? [first, last] : [last, first];
          if (!rest.abcelem.rest || rest.abcelem.rest.type !== 'rest' || note.abcelem.rest || !rest.elemset[0]) continue;
          const sign = rest.children.find((x) => /^rests/.test(x.name));
          const parts = note.children.filter((x) => !isName(x));
          if (!sign || !parts.length) continue;
          const home = rest.abcelem.averagepitch;
          const moved = sign.pitch - home;
          const right = over ? Math.max(0, Math.max(...parts.map((x) => x.top)) + CLEAR - (sign.bottom - moved))
            : Math.min(0, Math.min(...parts.map((x) => x.bottom)) - CLEAR - (sign.top - moved));
          down(rest.elemset[0], moved - right);
          const dot = rest.children.find((x) => x.name === 'dots.dot');
          // A dot stands in a space, never on a line.
          if (dot) down(rest.elemset[0].querySelector('[data-name="dots.dot"]'), dot.pitch - (home % 2 ? home : home + 1) - moved);
        }
      }
    }
  }

  /**
   * abcjs keeps the names of one voice just clear of each other, and does not look at those of a second voice on the same
   * staff. Where names lie on each other or stand too close, they move aside, both as little as possible; the names of a
   * chord stay in line. Where that would take a name too far from its note, one of the two goes a row away from the staff
   * instead, if there is room in a row that is in use.
   */
  function spreadNames(el) {
    const GAP = 4; // between two names, where there is room for it
    const REACH = 9; // how far a name may stand from its place
    for (const staff of el.querySelectorAll('.abcjs-staff-wrapper')) {
      const lines = staff.querySelector('.abcjs-staff');
      if (!lines) continue;
      const frame = lines.getBBox();
      const groups = new Map();
      const rows = new Map();
      for (const t of staff.querySelectorAll('.abcjs-annotation')) {
        const note = t.closest('.abcjs-note') || t;
        if (!groups.has(note)) groups.set(note, { by: 0, names: [], lifted: false });
        const name = { t, y: Number(t.getAttribute('y')), x: Number(t.getAttribute('x')), w: t.getComputedTextLength(), group: groups.get(note) };
        name.group.names.push(name);
        if (!rows.has(name.y)) rows.set(name.y, []);
        rows.get(name.y).push(name);
      }
      const left = (n) => n.x + n.group.by;
      const inOrder = (row) => row.sort((p, q) => left(p) - left(q));
      /** How much two names are too close for a gap. */
      const close = (a, b, gap) => (left(a) <= left(b) ? left(a) + a.w - left(b) : left(b) + b.w - left(a)) + gap;
      const moveAside = (gap, reach) => {
        for (let turn = 0, moved = true; moved && turn < 12; turn++) {
          moved = false;
          for (const row of rows.values()) {
            for (let i = 1; i < row.length; i++) {
              const a = row[i - 1], b = row[i];
              const by = close(a, b, gap);
              if (by < 0.2 || a.group === b.group) continue;
              // The page ends right behind the staff: a name there may not go further.
              const room = Math.max(0, frame.x + frame.width + 6 - left(b) - b.w);
              const toRight = Math.max(0, Math.min(by / 2, reach - b.group.by, room));
              const toLeft = Math.max(0, Math.min(by - toRight, reach + a.group.by));
              if (toRight + toLeft < 0.1) continue;
              b.group.by += toRight;
              a.group.by -= toLeft;
              moved = true;
            }
          }
        }
      };
      /** The rows on the names' side of the staff, the nearest first. */
      const side = (y) => [...rows.keys()].filter((k) => (k < frame.y) === (y < frame.y)).sort((p, q) => Math.abs(p - frame.y) - Math.abs(q - frame.y));
      const lift = (group) => {
        if (group.lifted) return false;
        const to = group.names.map((n) => { const all = side(n.y); return all[all.indexOf(n.y) + 1]; });
        if (!group.names.every((n, i) => to[i] !== undefined && rows.get(to[i]).every((x) => x.group === group || close(x, n, GAP) < 0.2))) return false;
        group.lifted = true;
        for (const n of group.names) rows.set(n.y, rows.get(n.y).filter((x) => x !== n));
        group.names.forEach((n, i) => { n.y = to[i]; rows.get(n.y).push(n); inOrder(rows.get(n.y)); });
        return true;
      };
      rows.forEach(inOrder);
      moveAside(GAP, REACH / 2);
      for (const y of [...rows.keys()]) {
        for (let i = 1; i < rows.get(y).length; i++) {
          const a = rows.get(y)[i - 1], b = rows.get(y)[i];
          if (close(a, b, GAP) > 1 && a.group !== b.group && (lift(b.group) || lift(a.group))) i = 0;
        }
      }
      moveAside(GAP, REACH / 2);
      moveAside(1, REACH);
      for (const { by, names, lifted } of groups.values()) {
        if (!by && !lifted) continue;
        for (const n of names) {
          n.t.setAttribute('y', n.y);
          for (const x of [n.t, ...n.t.children]) x.setAttribute('x', (n.x + by).toFixed(2));
        }
      }
    }
  }

  /**
   * abcjs places slurs and ties without looking at the names above the staff, so a high one runs through them.
   * The arcs go behind the rest of their line, and a patch in the page's colour (see app.css) covers them under a name.
   */
  function clearNames(el) {
    for (const staff of el.querySelectorAll('.abcjs-staff-wrapper')) {
      const arcs = [...staff.querySelectorAll('.abcjs-slur, .abcjs-tie')];
      const front = [...staff.children].find((x) => !arcs.includes(x));
      const reach = arcs.map((arc) => {
        staff.insertBefore(arc, front);
        return arc.getBBox();
      });
      for (const name of staff.querySelectorAll('.abcjs-annotation')) {
        const b = name.getBBox();
        if (!reach.some((r) => r.x < b.x + b.width && b.x < r.x + r.width && r.y < b.y + b.height && b.y < r.y + r.height)) continue;
        const patch = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        // The letters fill about two thirds of the box's height; more than that would cut arcs that only pass by.
        const size = { x: b.x - 1, y: b.y + b.height * 0.2, width: b.width + 2, height: b.height * 0.66 };
        for (const k of Object.keys(size)) patch.setAttribute(k, size[k].toFixed(2));
        patch.setAttribute('fill', 'none');
        patch.setAttribute('stroke', 'none');
        patch.setAttribute('class', 'bf-under-name');
        staff.insertBefore(patch, front);
      }
    }
  }

  /**
   * Runs a drawing in which every staff gets room for all the lines of names over and under it. abcjs 6.7.3 counts these
   * lines per voice and keeps the last voice's count (specialY.chordLines): where the second voice of a staff has no
   * names, those of the first one land on the notes. The objects are made inside the library, so for the time of the
   * call the assignment is caught on Object.prototype, and the higher count kept. Under the names below a staff goes a
   * part of a line more: there the next line's names follow, which belong to other notes.
   */
  function withNameLines(run) {
    const kept = new WeakMap();
    Object.defineProperty(Object.prototype, 'chordLines', {
      configurable: true,
      get() {
        const n = kept.get(this);
        return n && n.below ? { above: n.above, below: n.below + 0.7 } : n;
      },
      set(v) {
        const old = kept.get(this);
        kept.set(this, old && v ? { above: Math.max(old.above, v.above), below: Math.max(old.below, v.below) } : v);
      }
    });
    try { return run(); } finally { delete Object.prototype.chordLines; }
  }

  /** abcjs drawing with key changes shown once and readable names; `params` are those of ABCJS.renderAbc. */
  function draw(el, text, params) {
    const tunes = withNameLines(() => ABCJS.renderAbc(el, joinLines(text), Object.assign({ add_classes: true, responsive: 'resize' }, params)));
    hideOldSignatures(el);
    tunes.forEach(settleRests);
    markFingers(el);
    spreadNames(el);
    clearNames(el);
    return tunes;
  }

  /**
   * Draws prepared ABC into `el` and returns its timeline (events carry their SVG elements). options: width; poly and
   * hints as prepare() gave them.
   */
  function render(el, text, options) {
    const o = Object.assign({ width: 0, poly: false, hints: null }, options);
    const width = Math.max(300, o.width || el.clientWidth || 720);
    // Bars of two beats or fewer (2/4, 6/8) leave lines half empty at the usual count, so they get half
    // as many again; a long march in 2/4 would otherwise need twice the scrolling.
    const meter = /^M:\s*(\d+)\/(\d+)/m.exec(text);
    const num = meter ? Number(meter[1]) : 4;
    const den = meter ? Number(meter[2]) : 4;
    const short = (num * 4) / den <= 2 || (num === 6 && den === 8);
    const base = width < 560 ? 2 : width < 880 ? 3 : 4;
    const perLine = short ? Math.floor(base * 1.5) : base;
    // A note's name is wider than its note head: over a line's last note it passes the closing bar line by up to
    // 12 units (one of several voices, set closer to it, by up to 17), and whatever leaves the drawing is cut off. The
    // staves give way, so the page keeps its scale.
    const paddingright = /^V:/m.test(text) ? 18 : 14;
    const tunes = draw(el, text, {
      staffwidth: Math.min(width - 14 - paddingright, 1100),
      wrap: { minSpacing: 1.5, maxSpacing: 2.7, preferredMeasuresPerLine: perLine },
      paddingtop: 4,
      paddingbottom: 10,
      paddingleft: 2,
      paddingright
    });
    const tl = timeline(tunes[0], o.poly);
    if (o.poly) applyHints(tl, o.hints);
    if (tl.split) markLeft(el, tunes[0]);
    tl.byElement = new Map();
    for (const e of tl.events) for (const x of e.els) if (!tl.byElement.has(x)) tl.byElement.set(x, e.index);
    return tl;
  }

  BF.score = { parse, prepare, render, draw, joinLines, timeline, forHand, settle, annotate, bestOctave, stripHeader };
})(typeof window !== 'undefined' ? window : globalThis);
