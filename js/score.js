/*
 * Nota Akışı — score: ABC parsing, transposition, note-name labels and rendering with abcjs, and the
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
   * The meter in force where a note stands, by its place in the text (startChar), for a tune whose meter changes on its
   * way; null for one that keeps it. abcjs counts the whole tune in the beats of its first meter.
   */
  function metersAt(tune) {
    const at = new Map();
    const now = new Map(); // per voice
    const seen = new Set();
    for (const line of tune.lines) {
      (line.staff || []).forEach((staff, s) => staff.voices.forEach((voice, v) => {
        const id = s + ':' + v;
        const set = (x) => {
          const top = x && x.type === 'specified' && x.value && x.value[0];
          const m = top ? { num: Number(top.num), den: Number(top.den) } : x && x.type === 'common_time' ? { num: 4, den: 4 } : x && x.type === 'cut_time' ? { num: 2, den: 2 } : null;
          if (!m || !(m.num > 0 && m.den > 0)) return;
          seen.add(m.num + '/' + m.den);
          now.set(id, m);
        };
        set(staff.meter);
        for (const x of voice) {
          if (x.el_type === 'timeSignature') set(x);
          else if (x.el_type === 'note' && now.has(id)) at.set(x.startChar, now.get(id));
        }
      }));
    }
    return seen.size > 1 ? at : null;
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
   * The written steps of the sounds of a chord, both from the lowest up, or [] if they cannot be told. abcjs marks which
   * of its notes a tie leads to, but after a tied chord it marks them all: then the steps are found that lie closest to
   * the sounds.
   */
  function stepsOf(sounds, pitches) {
    const all = pitches.map((p) => p.pitch).sort((a, b) => a - b);
    const free = pitches.filter((p) => !p.endTie).map((p) => p.pitch).sort((a, b) => a - b);
    if (free.length === sounds.length) return free;
    let best = { cost: Infinity, steps: [] };
    const seek = (i, from, cost, steps) => {
      if (cost >= best.cost) return;
      if (i === sounds.length) { best = { cost, steps }; return; }
      for (let k = from; k <= all.length - (sounds.length - i); k++) {
        const off = Math.abs(naturalMidi(all[k]) - sounds[i].pitch);
        if (off < 3) seek(i + 1, k + 1, cost + off, steps.concat(all[k]));
      }
    };
    seek(0, 0, 0, []);
    return best.steps;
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
      sounds.sort((a, b) => a.pitch - b.pitch);
      // The written steps of the same notes: those that a tie leads to have sounded since before.
      const steps = el ? stepsOf(sounds, el.pitches) : [];
      sounds.forEach((p, i) => {
        const step = steps.length ? steps[i] : null;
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

  // An invisible bar line parts a bar that is too long for the width of a phone, where it may go on in the next line.
  const PARTING = /\[\|\]/g;

  /** The places (startChar) of the notes that follow a parting: with them a bar goes on, abcjs takes them for the start of one. */
  function goingOn(tune) {
    const found = new Set();
    // Per voice the bar line behind its last note: true for a parting.
    const behind = new Map();
    for (const line of tune.lines) {
      (line.staff || []).forEach((staff, s) => staff.voices.forEach((voice, v) => {
        const id = s + ':' + v;
        for (const x of voice) {
          if (x.el_type === 'bar') behind.set(id, x.type === 'bar_invisible' && behind.get(id) !== false);
          if (x.el_type !== 'note' || (x.rest && x.rest.type === 'spacer')) continue;
          if (behind.get(id)) found.add(x.startChar);
          behind.delete(id);
        }
      }));
    }
    return found;
  }

  /**
   * What abcjs makes of a changing key or octave when it plays, put right by elements that only sound. After a clef with
   * an 8 it plays on in that octave until a line begins with a plain clef, so the sound would depend on where the lines
   * break. And it plays a section again in the key and the octave of its end: in a voice in which they change, both are
   * said once more behind every repeat sign and at every ending, as they stand on the page there.
   */
  function settleSound(tune) {
    const eight = (type) => (/-8/.test(type) ? -12 : /\+8/.test(type) ? 12 : 0);
    const signs = (key) => (key.root === 'HP' ? [{ acc: 'sharp', note: 'f' }, { acc: 'sharp', note: 'c' }] : (key.accidentals || []).filter((a) => a.acc !== 'natural'));
    const silent = (x) => Object.assign({ startChar: -1, endChar: -1 }, x);
    const tracks = []; // abcjs numbers the voices of a line from its top
    let said = 0;
    for (const line of tune.lines) {
      let number = 0;
      for (const staff of line.staff || []) {
        for (const voice of staff.voices) {
          const track = tracks[number] || (tracks[number] = { key: [], octave: 0, keys: new Set(), octaves: new Set(), places: [] });
          number++;
          const setKey = (key) => { track.key = signs(key); track.keys.add(track.key.map((a) => a.note.toLowerCase() + a.acc).sort().join()); };
          const setClef = (clef) => { track.octave = eight(clef.type) || clef.transpose || (Math.abs(track.octave) === 12 ? 0 : track.octave); track.octaves.add(track.octave); };
          if (staff.key && staff.clef.type !== 'perc') setKey(staff.key);
          setClef(staff.clef);
          voice.forEach((x, at) => {
            if (/^key/.test(x.el_type)) setKey(x);
            else if (x.el_type === 'clef') {
              const before = track.octave;
              setClef(x);
              if (before && !track.octave) track.places.push({ voice, at, octave: 0 });
            } else if (x.el_type === 'bar' && (/repeat/.test(x.type) || x.startEnding)) track.places.push({ voice, at, key: track.key, octave: track.octave });
          });
        }
      }
    }
    for (const { keys, octaves, places } of tracks) {
      for (const { voice, at, key, octave } of places.reverse()) {
        const again = [];
        // abcjs leaves out a key that is the same as the last one: the sign that means nothing makes each a new one.
        if (key && keys.size > 1) again.push(silent({ el_type: 'key', accidentals: key.concat({ acc: 'again ' + said++, note: 'c' }) }));
        if (octaves.size > 1) again.push(silent({ el_type: 'midi', cmd: 'transpose', params: [octave] }));
        voice.splice(at + 1, 0, ...again);
      }
    }
  }

  /** tune.getElementFromChar for the places where something starts; abcjs looks through the whole tune for each one. */
  function startingAt(tune) {
    const at = new Map();
    for (const line of tune.lines) {
      for (const staff of line.staff || []) {
        for (const voice of staff.voices) for (const x of voice) if (x.startChar > 0 && x.endChar > x.startChar && !at.has(x.startChar)) at.set(x.startChar, x);
      }
    }
    return (char) => at.get(char) || tune.getElementFromChar(char);
  }

  /**
   * Builds the timeline of a parsed or rendered tune. An event is a moment at which something starts. Usually it has one
   * note, the highest where more are written; with `poly` (an instrument that plays several at once) it has them all in
   * `notes`, with the hand or part of each, and those that sound on in `held`.
   */
  function timeline(tune, poly) {
    settleSound(tune);
    tune.setUpAudio({});
    const tc = new ABCJS.TimingCallbacks(tune, { qpm: 1 });
    const abcMsPerWhole = 60000 / tune.getBeatLength();
    const parts = poly ? partsOf(tune) : null;
    const events = [];
    let endW = 0;
    let measure = 0;
    const same = goingOn(tune);
    const elementAt = startingAt(tune);
    for (const ev of tc.noteTimings) {
      if (ev.type === 'end') { endW = snap(ev.milliseconds / abcMsPerWhole); continue; }
      if (ev.type !== 'event') continue;
      if (measure === 0 || (ev.measureStart && !(ev.startCharArray || []).some((c) => same.has(c)))) measure++;
      let top = null;
      for (const p of ev.midiPitches || []) if (!top || p.pitch > top.pitch) top = p;
      const abcEl = ev.startChar != null ? elementAt(ev.startChar) : null;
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
    const meters = uneven ? null : metersAt(tune);
    if (meters) {
      const first = tune.getMeterFraction();
      for (const m of measures) {
        const now = meters.get(events[m.first].startChar);
        if (!now || (now.num === first.num && now.den === first.den)) continue;
        m.barW = now.num / now.den;
        // 6/8 goes in dotted beats; a single bar of 5/8 or 11/8 among others stays with the beat of the piece.
        if (now.den < 8) m.beatW = 1 / now.den;
        else if (now.num % 3 === 0) m.beatW = 3 / now.den;
      }
    }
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

  /** The voices that share a staff, as lists of their names: (1 2) in %%score or %%staves, or `V:2 merge`. */
  function sharedStaves(abc) {
    const groups = [];
    for (const m of abc.matchAll(/^%%(?:score|staves)\s(.*)$/gm)) {
      for (const g of m[1].matchAll(/\(([^()]*)\)/g)) groups.push(g[1].split(/[\s|]+/).filter(Boolean));
    }
    let last = null;
    for (const m of abc.matchAll(/^V:\s*(\S+)(.*)$/gm)) {
      if (last && /\smerge(?:\s|$)/.test(m[2])) {
        const group = groups.find((g) => g.includes(last));
        if (!group) groups.push([last, m[1]]); else if (!group.includes(m[1])) group.push(m[1]);
      }
      last = m[1];
    }
    return groups.filter((g) => g.length > 1);
  }

  /**
   * The same music in words that abcjs 6.7.3 can read. It fails on two things that are right in ABC. One is a line of a
   * staff's second voice that begins with a change of key or clef ([V:2] [K:G] …): the change goes to the end of that
   * voice's line before, where it means the same; in its first line the staff has it from the voice above. The other is an
   * invisible rest in a tuplet ((3xce), whose bracket needs something to stand on: the rest is shown.
   */
  function mended(abc) {
    const header = /^K:.*$/m.exec(abc);
    if (!header) return abc;
    const at = header.index + header[0].length;
    const groups = sharedStaves(abc);
    const lines = abc.slice(at).split('\n');
    const before = new Map(); // by voice, the number of its last line of music
    let voice = '';
    lines.forEach((line, i) => {
      const field = /^V:\s*(\S+)/.exec(line);
      if (field) voice = field[1];
      if (!line.trim() || /^(?:%|[A-Za-z]:)/.test(line)) return;
      const inside = /^\s*\[V:\s*([^\]\s]+)[^\]]*\]/.exec(line);
      if (inside) voice = inside[1];
      const group = groups.find((g) => g.includes(voice));
      const from = inside ? inside[0].length : 0;
      // The fields a line begins with, a new meter for one, may stand before the key.
      const fields = group ? /^\s*(?:\[[A-Za-z]:[^\]]*\]\s*)*/.exec(line.slice(from))[0] : '';
      const change = fields.match(/\[K:[^\]]*\]/g);
      const last = before.get(voice);
      if (change && last !== undefined) {
        const end = /\s*\\?\s*(?:%.*)?$/.exec(lines[last]).index;
        lines[last] = lines[last].slice(0, end) + ' ' + change.join('') + lines[last].slice(end);
      }
      if (change && (last !== undefined || group[0] !== voice)) line = line.slice(0, from) + fields.replace(/\[K:[^\]]*\]/g, '') + line.slice(from + fields.length);
      before.set(voice, i);
      let left = 0;
      lines[i] = line.replace(/%.*$|![^!]*!|"[^"]*"|\{[^}]*\}|\[[A-Za-z]:[^\]]*\]|\((\d)(?::\d*(?::(\d*))?)?|\[[^\]]*\]|[A-Ga-gxz]/g, (item, tuplet, many) => {
        if (tuplet) { left = Number(many || tuplet); return item; }
        if (!left || !/^(?:[A-Ga-gxz]$|\[(?![A-Za-z]:))/.test(item)) return item;
        left--;
        return item === 'x' ? 'z' : item;
      });
    });
    return abc.slice(0, at) + lines.join('\n');
  }

  /** Parses ABC without drawing. */
  function parse(abc) {
    let tunes;
    try { tunes = parseTunes(abc); } catch (err) {
      abc = mended(abc);
      tunes = parseTunes(abc);
    }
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
   * the text without one then follows the signature, or the accidental before it in the bar, as it did. Where that would
   * take three sharps or flats, which no sign gives, the letter next to it takes the note, and those after it in the bar.
   * A note tied into another key takes its letter from there: B major and B minor, a tone up, are D♭ major and C♯ minor,
   * and A♭ is not tied to G♯. The sign it then needs is added by repairAccidentals.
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
    const TIED_ON = /^[\d/]*-[\s|:\]]*\[K:([^\]]*)\]/; // behind a note: its tie, the barline and a new key
    const KEY = /^\s*[A-G][#b]?\s*(?:maj|min|mix|dor|phr|lyd|loc|ion|aeo|m(?![a-z]))?[a-z]*(?=\s|$)/i;
    const moveKey = (value) => value.replace(KEY, (k) => movedKey(k.trim(), shift));
    const steps = new Map(); // by voice, as each one's line carries its key on
    const bent = new Map(); // the notes of a bar that went to another letter: old step -> new one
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
      bent.clear();
      return line.replace(/![^!]*!|"[^"]*"|%.*$|\[([A-Za-z]):([^\]]*)\]|\||([\^=_]*)([A-Ga-g])([,']*)/g, (all, name, value, accidental, letter, marks, at) => {
        if (all === '|') bent.clear();
        if (name === 'V') voice = value.trim().split(/\s/)[0];
        if (name === 'K' && KEY.test(value)) {
          steps.set(voice, lettersFor(value.trim()));
          return '[K:' + moveKey(value) + ']';
        }
        if (!letter) return all;
        const was = stepOf(letter, marks);
        const on = TIED_ON.exec(line.slice(at + all.length));
        const step = was + (on && KEY.test(on[1]) ? lettersFor(on[1].trim()) : steps.has(voice) ? steps.get(voice) : first);
        if (!accidental) return writeStep(bent.has(was) ? bent.get(was) : step);
        const midi = naturalMidi(was) + count(accidental, '^') - count(accidental, '_') + shift;
        const by = midi - naturalMidi(step);
        const to = by in ACCIDENTAL_FOR ? step : step + Math.sign(by);
        if (to === step) bent.delete(was); else bent.set(was, to);
        return (ACCIDENTAL_FOR[midi - naturalMidi(to)] || '') + writeStep(to);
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

  /** The same for the note or chord that starts at `startChar`, behind the signs in front of it. */
  function placesOf(text, startChar) {
    const at = startChar + LEAD.exec(text.slice(startChar))[0].length;
    return text[at] === '[' ? chordPlaces(text, at) : chordPlaces(text.slice(0, at + 12), at).slice(0, 1);
  }

  /** Every note that several voices and chords have written, once and in the order of the text: as writtenSounds gives them. */
  function writtenChords(text, tl) {
    const groups = new Map();
    for (const e of tl.events) {
      for (const n of e.notes) {
        if (n.startChar < 0) continue;
        if (!groups.has(n.startChar)) groups.set(n.startChar, { event: e, measure: e.measure + ':' + n.part, notes: [] });
        // A repeat plays them again.
        if (groups.get(n.startChar).event === e) groups.get(n.startChar).notes.push(n);
      }
    }
    const out = [];
    for (const [startChar, g] of Array.from(groups).sort((a, b) => a[0] - b[0])) {
      const places = placesOf(text, startChar);
      for (const n of g.notes.slice().sort((a, b) => a.midi - b.midi)) {
        const p = places.find((x) => letterOf(x.step) === n.letter && Math.abs(naturalMidi(x.step) - n.midi) < 3);
        out.push({ midi: n.midi, measure: g.measure, at: p ? p.at : -1, accidental: p ? p.m[1] : '', step: p ? p.step : 0, startChar, startW: g.event.startW });
      }
    }
    return out;
  }

  /** The grace notes in front of the note or chord `el` that starts at `startChar`, as writtenSounds gives them. */
  function graceSounds(text, startChar, el, measure) {
    const group = graceGroup(LEAD.exec(text.slice(startChar))[0]);
    const graces = (group && el && el.midiGraceNotePitches) || [];
    return !graces.length ? [] : Array.from(group.text.matchAll(new RegExp(PITCH, 'g'))).slice(0, graces.length)
      .map((m, i) => ({ midi: graces[i].pitch, measure, at: startChar + group.at + m.index, accidental: m[1], step: stepOf(m[2], m[3]) }));
  }

  /**
   * What every written note sounds, in the order of the text and with grace notes before the note they lean on.
   * `at`, `accidental` and `step` tell where its pitch is written and how; a chord that is read as its highest note has no
   * such place (`at` is -1).
   */
  function writtenSounds(text, tl) {
    if (tl.events.some((e) => e.notes)) {
      const elements = new Map(writtenElements(tl.tune).map((el) => [el.startChar, el]));
      let last = -1;
      return writtenChords(text, tl).flatMap((s) => {
        const first = s.startChar !== last;
        last = s.startChar;
        return first ? graceSounds(text, s.startChar, elements.get(s.startChar), s.measure).concat(s) : [s];
      });
    }
    const out = [];
    const add = (midi, measure, at, m) => out.push({ midi, measure, at, accidental: m ? m[1] : '', step: m ? stepOf(m[2], m[3]) : 0 });
    for (const e of writtenNotes(tl)) {
      out.push(...graceSounds(text, e.startChar, tl.tune.getElementFromChar(e.startChar), e.measure));
      const at = e.startChar + LEAD.exec(text.slice(e.startChar))[0].length;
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
   * accidental; that can put later notes of the bar right or wrong, hence a few rounds. `shifted` and what is returned are
   * a text and its timeline.
   */
  function repairAccidentals(shifted, want) {
    let { text, tl } = shifted;
    for (let round = 0; round < 8; round++) {
      const have = writtenSounds(text, tl);
      if (have.length !== want.length) break;
      const firstWrong = new Map();
      have.forEach((s, i) => {
        if (s.midi !== want[i] && !firstWrong.has(s.measure)) firstWrong.set(s.measure, { sound: s, midi: want[i] });
      });
      let changed = false;
      // Edit from the end so earlier offsets stay valid.
      for (const { sound, midi } of Array.from(firstWrong.values()).sort((a, b) => b.sound.at - a.sound.at)) {
        const accidental = sound.at < 0 ? null : ACCIDENTAL_FOR[midi - naturalMidi(sound.step)];
        if (accidental == null || accidental === sound.accidental) continue;
        text = text.slice(0, sound.at) + accidental + text.slice(sound.at + sound.accidental.length);
        changed = true;
      }
      if (!changed) break;
      tl = timeline(parseTunes(text)[0], !!tl.events.some((e) => e.notes));
    }
    return { text, tl };
  }

  /** Tells on which staff a sound that writtenChords gives is written. */
  function staffIn(tl) {
    const at = partsOf(tl.tune).at;
    return (s) => (at.has(s.startChar) ? at.get(s.startChar).staff : 0);
  }

  /**
   * A sign holds for its own voice only when it sounds, but a reader takes it for the whole staff until the bar line. This
   * gives a sign to every note that would be read as another one because of a different sign in the voice above or below.
   */
  function clearSigns(m) {
    const staffOf = staffIn(m.tl);
    const shown = new Map(); // by bar, staff and line
    const missing = [];
    for (const s of writtenSounds(m.text, m.tl).filter((x) => x.at >= 0 && x.startW !== undefined).sort((a, b) => a.startW - b.startW || a.at - b.at)) {
      const id = s.measure.split(':')[0] + ':' + staffOf(s) + ':' + s.step;
      const sign = s.midi - naturalMidi(s.step);
      if (s.accidental) shown.set(id, sign);
      else if (shown.has(id) && shown.get(id) !== sign) { missing.push([s.at, ACCIDENTAL_FOR[sign]]); shown.set(id, sign); }
    }
    let text = m.text;
    for (const [place, sign] of missing.sort((a, b) => b[0] - a[0])) text = text.slice(0, place) + sign + text.slice(place);
    return text;
  }

  /**
   * Moved to another key, a note that was flat or sharp there can get two signs (a C flat a tone lower is a B double flat).
   * A note that had one sign or none does not get two: it is written as the plain note that sounds the same. Where another note
   * of the staff stands on that note's line at the same time, and stays there, the two would hide each other: it stays as it is.
   */
  function plainSpelling(moved, original, shift, poly) {
    // All notes of every chord and voice, whatever the instrument: what is not read here could not be checked.
    const read = (m) => (poly ? m : { text: m.text, tl: timeline(parseTunes(m.text)[0], true) });
    const sounds = (m) => writtenSounds(m.text, m.tl);
    const isDouble = (s) => s.at >= 0 && Math.abs(s.midi - naturalMidi(s.step)) > 1;
    const first = sounds(read(original));
    const now = read(moved);
    const written = sounds(now);
    if (first.length !== written.length) return moved;
    const plainStep = (s) => s.step + Math.sign(s.midi - naturalMidi(s.step));
    const staffOf = staffIn(now.tl);
    const taken = (s, going) => s.startW !== undefined
      && written.some((x) => x !== s && x.at >= 0 && x.startW === s.startW && x.step === plainStep(s) && staffOf(x) === staffOf(s) && !going.has(x));
    let going = new Set(written.filter((s, i) => isDouble(s) && !isDouble(first[i])));
    // One that has to stay may keep the next from going.
    for (let before = -1; before !== going.size;) {
      before = going.size;
      going = new Set(Array.from(going).filter((s) => !taken(s, going)));
    }
    const changes = new Map(Array.from(going, (s) => [s.at, s]));
    if (!changes.size) return moved;
    // The other end of a tie is written too, but not struck again: only where both ends look the same is it a tie.
    const before = new Map(); // by staff and voice, the changed notes of its last chord: their sounds by their steps
    for (const line of now.tl.tune.lines) {
      (line.staff || []).forEach((staff, n) => staff.voices.forEach((voice, v) => {
        for (const el of voice) {
          if (el.el_type !== 'note') continue;
          const last = before.get(n + '.' + v) || new Map();
          const own = new Map();
          for (const p of el.pitches ? placesOf(moved.text, el.startChar) : []) {
            const tied = last.has(p.step) && el.pitches.some((x) => x.pitch === p.step && x.endTie);
            if (tied && !changes.has(p.at)) changes.set(p.at, { at: p.at, step: p.step, midi: last.get(p.step) });
            if (changes.has(p.at)) own.set(p.step, changes.get(p.at).midi);
          }
          before.set(n + '.' + v, own);
        }
      }));
    }
    let text = moved.text;
    // From the end, so that earlier places stay valid. Each gets its sign, as a note before it in the bar may have another.
    for (const s of Array.from(changes.values()).sort((a, b) => b.at - a.at)) {
      const step = plainStep(s);
      const old = PITCH.exec(text.slice(s.at))[0];
      text = text.slice(0, s.at) + ACCIDENTAL_FOR[s.midi - naturalMidi(step)] + writeStep(step) + text.slice(s.at + old.length);
    }
    const want = first.map((s) => s.midi + shift);
    const right = (m) => sounds(m).map((s) => s.midi).join() === want.join();
    let plain = repairAccidentals({ text, tl: timeline(parseTunes(text)[0], true) }, want);
    // Two signs are better than a wrong note.
    if (!right(plain)) return moved;
    const clear = clearSigns(plain);
    if (clear !== plain.text) {
      const signed = { text: clear, tl: timeline(parseTunes(clear)[0], true) };
      if (right(signed)) plain = signed;
    }
    return poly ? plain : { text: plain.text, tl: timeline(parseTunes(plain.text)[0], false) };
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

  /**
   * A name for every written note or chord, by its startChar, that new labels and new lines leave as it is: its staff, its
   * voice and its number in that voice. The order in the whole text would not do: joinVoices puts the voices one after
   * the other.
   */
  function noteNames(tune) {
    const names = new Map();
    const count = new Map();
    for (const line of tune.lines) {
      (line.staff || []).forEach((staff, s) => (staff.voices || []).forEach((voice, v) => {
        for (const el of voice) {
          if (el.el_type !== 'note' || !el.pitches) continue;
          const n = count.get(s + '.' + v) || 0;
          count.set(s + '.' + v, n + 1);
          names.set(el.startChar, s + '.' + v + '.' + n);
        }
      }));
    }
    return names;
  }

  /** The notes the hints stand before, as [name of the written note or chord, MIDI, string]. */
  function placeHints(text, tl, hints) {
    if (!hints.length) return [];
    const names = noteNames(tl.tune);
    const sounds = writtenChords(text, tl);
    const out = [];
    for (const h of hints) {
      const at = h.at + LEAD.exec(text.slice(h.at))[0].length;
      const s = sounds.find((x) => x.at === at) || sounds.find((x) => x.at > at && x.at - at < 2);
      const name = s && names.get(s.startChar);
      if (name) out.push([name, s.midi, h.string]);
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

  /**
   * The fingers printed in a text, by the startChar and the MIDI number of their notes. abcjs tells only which numbers a
   * chord has: there a number belongs to the note it stands before, or, where as many of them as the chord has notes stand
   * in front of it, to the notes from the lowest up. Any other number in front of a chord says too little.
   */
  function printedFingers(text, tl) {
    const out = new Map();
    if (!/![1-5]!/.test(text)) return out;
    const sounds = new Map();
    for (const s of writtenChords(text, tl)) {
      if (!sounds.has(s.startChar)) sounds.set(s.startChar, []);
      sounds.get(s.startChar).push(s);
    }
    for (const el of writtenElements(tl.tune)) {
      const numbers = (el.decoration || []).filter((d) => /^[1-5]$/.test(d)).map(Number);
      const own = sounds.get(el.startChar);
      if (!numbers.length || !own) continue;
      const give = (s, finger) => out.set(el.startChar + ':' + s.midi, finger);
      if (el.pitches.length === 1) {
        if (numbers.length === 1) give(own[0], numbers[0]);
        continue;
      }
      const at = el.startChar + LEAD.exec(text.slice(el.startChar))[0].length;
      let next = 0;
      let inside = 0;
      for (const m of text.slice(at, text.indexOf(']', at)).matchAll(/!([1-5])!|![^!]*!|[\^=_]*[A-Ga-g][,']*/g)) {
        if (m[1]) { next = Number(m[1]); inside++; } else if (m[0][0] !== '!') {
          const s = next && own.find((x) => x.at === at + m.index);
          if (s) give(s, next);
          next = 0;
        }
      }
      if (!inside && numbers.length === own.length) own.forEach((s, i) => give(s, numbers[i]));
    }
    return out;
  }

  /** Gives the notes of a drawn piece the strings they ask for (note.string) and the fingers that are printed (note.finger). */
  function applyHints(tl, hints, text) {
    const names = noteNames(tl.tune);
    const strings = new Map((hints || []).map(([name, midi, string]) => [name + ':' + midi, string]));
    const fingers = printedFingers(text, tl);
    for (const e of tl.events) {
      for (const n of e.notes || []) {
        const string = strings.get(names.get(n.startChar) + ':' + n.midi);
        if (string !== undefined) n.string = string;
        const finger = fingers.get(n.startChar + ':' + n.midi);
        if (finger) n.finger = finger;
      }
    }
  }

  // ------------------------------------------------------------------ a song made ready for the screen

  // A clef in what follows a K: or a voice's name: as clef=… or by its name alone, with a line and an octave.
  const CLEF = /(?:^|\s+)(?:clef\s*=\s*"?[^\s"\]%]+"?|(?:treble|bass|alto|tenor)\d?(?:[+-](?:8|15))?(?=[\s\]%]|$))/g;
  /** The text without clefs of its own, for an instrument whose player has chosen one. */
  function dropClefs(abc) {
    let begun = false;
    return abc.replace(/^(K:|V:\s*\S+).*$|\[(K:|V:\s*[^\s\]]+)[^\]\n]*\]/gm, (field, line, inside) => {
      const at = line ? line.length : inside.length + 1;
      const left = field.slice(0, at) + field.slice(at).replace(CLEF, '');
      const first = !begun;
      begun = begun || line === 'K:';
      if (left === field || first || !/^(?:K:|\[K:)\s*\]?$/.test(left)) return left;
      // A later field that did nothing but change the clef goes too, but leaves no empty line, which would end the tune.
      return line ? '%' : '';
    });
  }
  /** The text with this clef from the start on; treble is what a text without one gets. */
  function withClef(text, clef) {
    return clef === 'treble' ? text : text.replace(/^K:[^%\n]*/m, (field) => field.trimEnd() + ' clef=' + clef);
  }

  /**
   * Prepares a song for display: transposes (user shift + automatic octave), labels notes and drops
   * header lines the app shows itself. Returns { text, shift, autoOctave, move, info, base }.
   *
   * With an `instrument` other than the recorder (BF.instruments) the song, which is written at the pitch it sounds,
   * goes where that instrument's player reads it and then, with autoOctave, to the key and octave that suit it best
   * (`move`, in semitones). A song made for the instrument (`written`: its own lessons) stands as it should already, or
   * always equally far from it: instrument.ownShift, and `placed` for one that has a place of its own (song.placed).
   */
  function prepare(abc, options) {
    const o = Object.assign({ transpose: 0, autoOctave: true, names: true, instrument: null, written: false, placed: 0 }, options);
    const poly = !!(o.instrument && o.instrument.poly);
    const clef = o.instrument && o.instrument.clef;
    const source = oneTempo(clef ? dropClefs(abc) : abc);
    let hinted = takeHints(source);
    let tunes;
    try { tunes = parseTunes(hinted.text); } catch (err) {
      hinted = takeHints(mended(source));
      tunes = parseTunes(hinted.text);
    }
    abc = hinted.text;
    const base = timeline(tunes[0], poly);
    const songInfo = info(tunes[0], abc);
    const user = o.transpose | 0;
    const inst = o.instrument && o.instrument.fit ? o.instrument : null;
    const midis = base.events.filter((e) => e.kind === 'note').flatMap((e) => (e.notes || [e]).map((n) => n.midi + (inst ? -inst.concert : user)));
    // A song with a place of its own has it beside the alto's, so it follows it into the octave that suits the alto.
    const auto = !o.autoOctave || (inst && !o.placed) ? 0 : bestOctave(inst ? midis.map((m) => m + inst.concert + user) : midis);
    let move = inst && o.autoOctave && !o.written ? inst.move(midis, songInfo.key) : 0;
    // The user's own shift comes on top of the move: taken into it, the best key would only undo it.
    let shift = user + 12 * auto + (!inst ? 0 : o.written ? inst.ownShift + o.placed : move - inst.concert);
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
    // Reading it once more takes as long as the first time.
    let shifted = shift ? timeline(parseTunes(text)[0], poly) : base;
    if (shift) {
      const want = writtenSounds(abc, base).map((s) => s.midi + shift);
      let fixed = repairAccidentals({ text, tl: shifted }, want);
      if (/\^\^|__/.test(fixed.text)) fixed = plainSpelling(fixed, { text: abc, tl: base }, shift, poly);
      text = fixed.text;
      shifted = fixed.tl;
      // A wrong note is worse than the old key.
      if (several) {
        const have = writtenSounds(text, shifted);
        if (have.length !== want.length || have.some((x, i) => x.midi !== want[i])) {
          asWritten();
          shifted = base;
        }
      }
    }
    // Another pitch lies elsewhere on the neck.
    const hints = shift || !poly ? [] : placeHints(text, shifted, hinted.hints);
    songInfo.key = info(shifted.tune, text).key;
    if (o.names) text = annotate(text, shifted);
    // The printed fingers are for the places on the neck that these notes had; a fifth one shows that a pianist's are meant.
    if (inst && inst.strings && (shift || /!5!/.test(text))) text = text.replace(/![1-5]!/g, '');
    if (clef) text = withClef(text, clef);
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

  /** Draws ABC with key changes shown once and what lies on each other put right (js/engrave.js). */
  function draw(el, text, params) { return BF.engrave.draw(el, joinLines(text), params); }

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
    // Where a long bar has room enough it stays whole; the places of the notes in the text do not change.
    const whole = width < 560 ? text : text.replace(PARTING, '   ');
    // A note's name is wider than its note head: over a line's last note it passes the closing bar line by up to
    // 12 units (one of several voices, set closer to it, by up to 17), and whatever leaves the drawing is cut off. The
    // staves give way, so the page keeps its scale.
    const paddingright = /^V:/m.test(text) ? 18 : 14;
    const tunes = draw(el, whole, {
      staffwidth: Math.min(width - 14 - paddingright, 1100),
      wrap: { minSpacing: 1.5, maxSpacing: 2.7, preferredMeasuresPerLine: perLine },
      paddingtop: 4,
      paddingbottom: 10,
      paddingleft: 2,
      paddingright
    });
    const tl = timeline(tunes[0], o.poly);
    // joinLines made the text that was drawn, so the places of its notes fit that one.
    if (o.poly) applyHints(tl, o.hints, joinLines(whole));
    if (tl.split) markLeft(el, tunes[0]);
    tl.byElement = new Map();
    for (const e of tl.events) for (const x of e.els) if (!tl.byElement.has(x)) tl.byElement.set(x, e.index);
    return tl;
  }

  BF.score = { parse, prepare, render, draw, joinLines, timeline, forHand, settle, annotate, bestOctave, stripHeader };
})(typeof window !== 'undefined' ? window : globalThis);
