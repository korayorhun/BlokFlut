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
   * What every written note sounds, in the order of the text and with grace notes before the note they lean on.
   * `at`, `accidental` and `step` tell where its pitch is written and how; a chord has no such place (`at` is -1).
   */
  function writtenSounds(text, tl) {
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
      tl = timeline(parseTunes(text)[0]);
    }
    return text;
  }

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
    abc = oneTempo(abc);
    const tunes = parseTunes(abc);
    const base = timeline(tunes[0]);
    const songInfo = info(tunes[0], abc);
    const user = o.transpose | 0;
    const inst = o.instrument && o.instrument.fit ? o.instrument : null;
    const midis = base.events.filter((e) => e.kind === 'note').map((e) => e.midi + (inst ? -inst.concert : user));
    const auto = o.autoOctave && !inst ? bestOctave(midis) : 0;
    let move = inst && o.autoOctave && !o.written ? inst.move(midis, songInfo.key) : 0;
    // The user's own shift comes on top of the move: taken into it, the best key would only undo it.
    let shift = user + 12 * auto + (inst && !o.written ? move - inst.concert : 0);
    let text = abc;
    let warning = null;
    if (shift) {
      try {
        text = transposeText(abc, tunes[0], shift);
      } catch (err) {
        text = abc;
        shift = 0;
        move = 0;
        warning = 'Ton değiştirilemedi; nota yazıldığı gibi gösteriliyor.';
      }
    }
    let shifted = timeline(parseTunes(text)[0]);
    if (shift) {
      const fixed = repairAccidentals(text, writtenSounds(abc, base).map((s) => s.midi + shift), shifted);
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
      move,
      info: songInfo,
      range: shifted.range,
      base,
      warning
    };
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

  /** abcjs drawing with key changes shown once and readable names; `params` are those of ABCJS.renderAbc. */
  function draw(el, text, params) {
    const tunes = ABCJS.renderAbc(el, joinLines(text), Object.assign({ add_classes: true, responsive: 'resize' }, params));
    hideOldSignatures(el);
    clearNames(el);
    return tunes;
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
    // A note's name is wider than its note head: over a line's last note it passes the closing bar line by up to
    // 12 units, and whatever leaves the drawing is cut off. The staves give way, so the page keeps its scale.
    const paddingright = 14;
    const tunes = draw(el, text, {
      staffwidth: Math.min(width - 14 - paddingright, 1100),
      wrap: { minSpacing: 1.5, maxSpacing: 2.7, preferredMeasuresPerLine: perLine },
      paddingtop: 4,
      paddingbottom: 10,
      paddingleft: 2,
      paddingright
    });
    const tl = timeline(tunes[0]);
    tl.byElement = new Map();
    for (const e of tl.events) for (const x of e.els) if (!tl.byElement.has(x)) tl.byElement.set(x, e.index);
    return tl;
  }

  BF.score = { parse, prepare, render, draw, joinLines, timeline, annotate, bestOctave, stripHeader };
})(typeof window !== 'undefined' ? window : globalThis);
