/*
 * Nota Akışı — importers: turn music found elsewhere into ABC.
 *
 * Supported: ABC text, MusicXML (.musicxml/.xml), compressed MusicXML (.mxl, a ZIP), Standard MIDI
 * files and a plain Turkish solfège text ("La Mi Mi Mi | Fa Mi Re ..."). A recorder plays one note at
 * a time, so everything is reduced to a single melody line: the first part and its first voice for
 * MusicXML, the busiest melodic channel for MIDI, and the highest note wherever notes overlap.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NATURAL_PC = [0, 2, 4, 5, 7, 9, 11];
  const SHARP_ORDER = [3, 0, 4, 1, 5, 2, 6]; // F C G D A E B as letter indices
  const MAJOR_KEYS = { '-7': 'Cb', '-6': 'Gb', '-5': 'Db', '-4': 'Ab', '-3': 'Eb', '-2': 'Bb', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B', 6: 'F#', 7: 'C#' };
  const MINOR_KEYS = { '-7': 'Abm', '-6': 'Ebm', '-5': 'Bbm', '-4': 'Fm', '-3': 'Cm', '-2': 'Gm', '-1': 'Dm', 0: 'Am', 1: 'Em', 2: 'Bm', 3: 'F#m', 4: 'C#m', 5: 'G#m', 6: 'D#m', 7: 'A#m' };
  const EPS = 1e-9;

  // ------------------------------------------------------------------ shared ABC writer

  function keyAlterations(fifths) {
    const alt = [0, 0, 0, 0, 0, 0, 0];
    if (fifths > 0) for (let i = 0; i < fifths; i++) alt[SHARP_ORDER[i]] = 1;
    if (fifths < 0) for (let i = 0; i < -fifths; i++) alt[SHARP_ORDER[6 - i]] = -1;
    return alt;
  }

  /** Writes a pitch as an ABC note name without accidental: letter + octave marks (C4 = "C", C5 = "c"). */
  function abcPitch(letter, octave) {
    if (octave >= 5) return LETTERS[letter].toLowerCase() + "'".repeat(octave - 5);
    return LETTERS[letter] + ','.repeat(Math.max(0, 4 - octave));
  }

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }

  /** ABC length suffix for a duration of n units (n may be a fraction like 0.5 or 1.5). */
  function lengthSuffix(n) {
    if (Math.abs(n - 1) < EPS) return '';
    if (Math.abs(n - Math.round(n)) < EPS) return String(Math.round(n));
    for (const den of [2, 4, 8, 16, 32, 3, 6, 12]) {
      const num = n * den;
      if (Math.abs(num - Math.round(num)) < 1e-6) {
        const g = gcd(Math.round(num), den);
        const p = Math.round(num) / g;
        const q = den / g;
        return (p === 1 ? '' : String(p)) + '/' + q;
      }
    }
    return String(Math.round(n * 100) / 100);
  }

  const PLAIN = [1, 0.5, 0.25, 0.125, 0.0625, 0.03125];
  const WRITABLE = PLAIN.flatMap((d) => [d * 1.75, d * 1.5, d]).filter((d) => d <= 1.75).sort((a, b) => b - a);

  /** Splits a duration (whole notes) into note values that can be drawn as single notes, to be tied. */
  function splitDuration(d) {
    const out = [];
    let rest = d;
    for (let guard = 0; rest > 1 / 64 - EPS && guard < 32; guard++) {
      const v = WRITABLE.find((x) => x <= rest + EPS) || rest;
      out.push(v);
      rest -= v;
    }
    return out.length ? out : [d];
  }

  function escapeLyric(s) {
    return String(s).trim().replace(/\s+/g, '~').replace(/[-_*|\\]/g, (c) => '\\' + c);
  }

  /**
   * Writes a melody as ABC.
   * song: { title, composer, meter:[n,d], fifths, minor, bpm, measures:[{ items, left, right, ending, br }] }
   * item: { rest, midi, letter, alter, dur (whole notes, as written), tie, tuplet:{p,q,r}, actual (whole notes),
   *         lyric:{ text, hyphen }, cont (tied continuation) }
   */
  function writeAbc(song) {
    const meter = song.meter || [4, 4];
    const fifths = song.fifths || 0;
    const keyAlt = keyAlterations(fifths);
    const all = [];
    for (const m of song.measures) for (const it of m.items) all.push(it);
    const needs16 = all.some((it) => Math.abs((it.dur / 0.125) - Math.round(it.dur / 0.125)) > 1e-6);
    const unit = needs16 ? 1 / 16 : 1 / 8;
    const head = ['X:1', 'T:' + (song.title || 'Adsız')];
    if (song.composer) head.push('C:' + song.composer);
    head.push('M:' + meter[0] + '/' + meter[1], 'L:1/' + Math.round(1 / unit));
    if (song.bpm) head.push('Q:1/4=' + Math.round(song.bpm));
    head.push('K:' + (song.minor ? MINOR_KEYS[fifths] : MAJOR_KEYS[fifths]));

    const beat = meter[1] === 8 && meter[0] % 3 === 0 && meter[0] > 3 ? 0.375 : 1 / meter[1];
    const lines = [];
    let music = '';
    let lyrics = [];
    let hasLyrics = false;
    let inLine = 0;
    const useBreaks = song.measures.some((m) => m.br);
    const flush = () => {
      if (!music) return;
      lines.push(music.trim());
      if (hasLyrics) lines.push('w: ' + lyrics.join(' ').replace(/- /g, '-').trim());
      music = '';
      lyrics = [];
      hasLyrics = false;
      inLine = 0;
    };

    song.measures.forEach((m, mi) => {
      if (m.left === '|:') music += music ? ':' : '|:';
      if (m.ending) music += (music ? '' : '|') + '[' + m.ending;
      // Accidentals already written in this bar, per letter+octave and (for readers that carry
      // accidentals across octaves) per letter; a note gets an explicit sign whenever either differs.
      const byOct = new Map();
      const byLetter = new Map();
      let pos = 0;
      let prevShort = false;
      for (const it of m.items) {
        const actual = it.actual != null ? it.actual : it.dur;
        const short = !it.rest && it.dur < 0.25 - EPS;
        const onBeat = Math.abs(pos / beat - Math.round(pos / beat)) < 1e-6;
        // Notes shorter than a quarter are beamed (written without a space) within a beat.
        if (!(short && prevShort && !onBeat) || it.tuplet) music += ' ';
        if (it.tuplet) {
          const t = it.tuplet;
          music += t.p === 3 && t.q === 2 && t.r === 3 ? '(3' : '(' + t.p + ':' + t.q + ':' + t.r;
        }
        if (it.rest) {
          music += 'z' + lengthSuffix(it.dur / unit);
        } else {
          const octave = Math.floor((it.midi - it.alter - NATURAL_PC[it.letter]) / 12) - 1;
          const k = it.letter + ':' + octave;
          const expected = byOct.has(k) ? byOct.get(k) : keyAlt[it.letter];
          const clash = byLetter.has(it.letter) && byLetter.get(it.letter) !== it.alter;
          let acc = '';
          if (it.alter !== expected || clash) {
            acc = it.alter === 2 ? '^^' : it.alter === 1 ? '^' : it.alter === -1 ? '_' : it.alter === -2 ? '__' : '=';
            byOct.set(k, it.alter);
            byLetter.set(it.letter, it.alter);
          }
          music += acc + abcPitch(it.letter, octave) + lengthSuffix(it.dur / unit) + (it.tie ? '-' : '');
          if (it.cont) lyrics.push('*');
          else if (it.lyric && it.lyric.text) {
            lyrics.push(escapeLyric(it.lyric.text) + (it.lyric.hyphen ? '-' : ''));
            hasLyrics = true;
          } else lyrics.push('*');
        }
        pos += actual;
        prevShort = short;
      }
      const last = mi === song.measures.length - 1;
      if (m.right === ':|') music += ' :|';
      else if (last) music += ' |]';
      else music += ' |';
      inLine++;
      if (m.br || (!useBreaks && inLine >= 4) || last) flush();
    });
    flush();
    return head.concat(lines).join('\n') + '\n';
  }

  /** Spells a MIDI pitch in a key: scale tones keep their letter, others take sharps or flats. */
  function spellInKey(midi, fifths, minor) {
    const pc = ((midi % 12) + 12) % 12;
    const keyAlt = keyAlterations(fifths);
    for (let l = 0; l < 7; l++) if ((NATURAL_PC[l] + keyAlt[l] + 12) % 12 === pc) return { letter: l, alter: keyAlt[l] };
    if (minor) {
      // Raised 7th of a minor key: the letter below the tonic, sharpened.
      const tonicPc = (fifths * 7 + 9 + 120) % 12;
      if (pc === (tonicPc + 11) % 12) {
        const l = (letterOfPc(tonicPc, keyAlt) + 6) % 7;
        let alter = pc - NATURAL_PC[l];
        if (alter < -2) alter += 12;
        if (alter > 2) alter -= 12;
        return { letter: l, alter };
      }
    }
    const s = BF.notes.spell(midi, null, fifths < 0);
    return { letter: s.letter, alter: s.acc };
  }

  function letterOfPc(pc, keyAlt) {
    for (let l = 0; l < 7; l++) if ((NATURAL_PC[l] + keyAlt[l] + 12) % 12 === pc) return l;
    return 0;
  }

  function noteItem(midi, dur, extra) {
    return Object.assign({ rest: false, midi, dur }, extra);
  }

  /** Cuts a flat list of { midi|rest, dur } into measures, tying notes across bar lines. */
  function barify(items, measureLen) {
    const measures = [];
    let cur = [];
    let room = measureLen;
    const push = () => { measures.push({ items: cur }); cur = []; room = measureLen; };
    for (const src of items) {
      let left = src.dur;
      let first = true;
      while (left > EPS) {
        const take = Math.min(left, room);
        const parts = splitDuration(take);
        parts.forEach((d, i) => {
          const isLastPiece = left - take <= EPS && i === parts.length - 1;
          const it = Object.assign({}, src, { dur: d, actual: d });
          if (!src.rest) {
            it.tie = !isLastPiece || !!src.tie;
            it.cont = !first;
            if (!first) it.lyric = null;
          }
          cur.push(it);
          first = false;
        });
        left -= take;
        room -= take;
        if (room <= EPS) push();
      }
    }
    if (cur.length) measures.push({ items: cur });
    return measures;
  }

  function fromAbc(text, title) {
    let abc = String(text).replace(/\r\n?/g, '\n').trim();
    const starts = [...abc.matchAll(/^X:.*$/gm)].map((m) => m.index);
    if (starts.length > 1) abc = abc.slice(starts[0], starts[1]).trim();
    if (!/^X:/m.test(abc)) abc = 'X:1\n' + abc;
    if (!/^T:/m.test(abc)) abc = abc.replace(/^X:.*$/m, (x) => x + '\nT:' + (title || 'Adsız'));
    if (!/^K:/m.test(abc)) throw new Error('ABC notasında K: (ton) satırı yok.');
    return { abc: abc + '\n', title: (/^T:\s*(.*)$/m.exec(abc) || [])[1] || title };
  }

  // ------------------------------------------------------------------ solfège text

  const SOLFEGE = { do: 0, re: 1, mi: 2, fa: 3, sol: 4, la: 5, si: 6 };
  const NOTE_RE = /^(do|re|mi|fa|sol|la|si)(#|♯|b|♭)?([1-8])?(['’ʼ´`]*)(?::(\d+(?:\.\d+)?(?:\/\d+)?))?$/;
  const REST_RE = /^(sus|z)(?::(\d+(?:\.\d+)?(?:\/\d+)?))?$/;

  function lowerTr(s) {
    return s.replace(/İ/g, 'i').replace(/I/g, 'i').toLowerCase();
  }

  function parseQuarters(s) {
    if (!s) return 1;
    const [a, b] = s.split('/');
    const v = parseFloat(a) / (b ? parseFloat(b) : 1);
    return v > 0 && isFinite(v) ? v : 1;
  }

  /**
   * Reads "La Mi Mi Mi | Fa Mi Re" style text. Plain names are the school-recorder octave
   * (Do = C5 … Si = B5); "ince" or ' raises one octave, a digit sets the octave (La4 = A4),
   * :n gives the length in beats (quarter notes, :0.5 = eighth), | or / is a bar line,
   * "sus" or "z" is a rest and text in parentheses is ignored.
   */
  function fromSolfege(text, options) {
    const o = Object.assign({ title: 'Benim notam', meter: '4/4', bpm: 90 }, options);
    const meter = String(o.meter).split('/').map(Number);
    if (meter.length !== 2 || !meter[0] || !meter[1]) throw new Error('Ölçü biçimi 4/4 gibi olmalı.');
    const cleaned = String(text)
      .replace(/\([^)]*\)|\[[^\]]*\]|\{[^}]*\}/g, ' ')
      .replace(/:(\d+),(\d+)/g, ':$1.$2');
    const items = [];
    const explicitBars = [];
    const skipped = [];
    let barStart = 0;
    let lineHasNotes = false;
    let up = 0;
    const lines = cleaned.split(/\r?\n/);
    for (const line of lines) {
      const tokens = line
        .replace(/\|+/g, ' | ')
        .replace(/(?<!\d)\/|\/(?!\d)/g, ' / ')
        .replace(/[,;–—\-]/g, ' ')
        .split(/\s+/)
        .filter(Boolean);
      lineHasNotes = false;
      for (const raw of tokens) {
        const t = lowerTr(raw).replace(/[.!?]+$/, '');
        if (!t) continue;
        if (t === '|' || t === '/') {
          if (items.length > barStart) { explicitBars.push(items.length); barStart = items.length; }
          continue;
        }
        if (t === 'ince') { up = 1; continue; }
        if (t === 'kalın' || t === 'kalin') { up = 0; continue; }
        if ((t === 'diyez' || t === 'bemol') && items.length && !items[items.length - 1].rest) {
          const prev = items[items.length - 1];
          const d = t === 'diyez' ? 1 : -1;
          prev.alter += d;
          prev.midi += d;
          continue;
        }
        const r = REST_RE.exec(t);
        if (r) { items.push({ rest: true, dur: parseQuarters(r[2]) / 4 }); lineHasNotes = true; continue; }
        const m = NOTE_RE.exec(t);
        if (!m) { skipped.push(raw); continue; }
        const letter = SOLFEGE[m[1]];
        const alter = m[2] === '#' || m[2] === '♯' ? 1 : m[2] ? -1 : 0;
        let octave = m[3] ? Number(m[3]) : 5;
        if (!m[3]) octave += up;
        octave += m[4].length;
        up = 0;
        const midi = 12 * (octave + 1) + NATURAL_PC[letter] + alter;
        items.push(noteItem(midi, parseQuarters(m[5]) / 4, { letter, alter }));
        lineHasNotes = true;
      }
      if (lineHasNotes && items.length > barStart) { explicitBars.push(items.length); barStart = items.length; items[items.length - 1].lineEnd = true; }
    }
    const notes = items.filter((it) => !it.rest).length;
    if (!notes) throw new Error('Hiç nota bulunamadı. Örnek: La Mi Mi Mi | Fa Mi Re Fa Mi');
    const measureLen = meter[0] / meter[1];
    const userBars = /[|/]/.test(cleaned.replace(/:\d+\/\d+/g, ''));
    let measures;
    if (userBars) {
      measures = [];
      let start = 0;
      for (const end of explicitBars) {
        const group = items.slice(start, end);
        start = end;
        if (!group.length) continue;
        const items2 = [];
        for (const it of group) {
          const parts = splitDuration(it.dur);
          parts.forEach((d, i) => items2.push(Object.assign({}, it, { dur: d, actual: d, tie: !it.rest && i < parts.length - 1, cont: !it.rest && i > 0 })));
        }
        measures.push({ items: items2, br: !!group[group.length - 1].lineEnd && lines.length > 1 });
      }
    } else {
      measures = barify(items, measureLen);
    }
    const abc = writeAbc({ title: o.title, meter, fifths: 0, bpm: o.bpm, measures });
    return { abc, title: o.title, notes, skipped };
  }

  // ------------------------------------------------------------------ MusicXML

  const TYPE_DUR = { maxima: 8, long: 4, breve: 2, whole: 1, half: 0.5, quarter: 0.25, eighth: 0.125, '16th': 0.0625, '32nd': 0.03125, '64th': 0.015625 };

  function childText(el, sel) {
    const x = el.querySelector(sel);
    return x ? x.textContent.trim() : '';
  }

  function fromMusicXml(xmlText, fallbackTitle) {
    const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length) throw new Error('MusicXML dosyası okunamadı.');
    const score = doc.querySelector('score-partwise');
    if (!score) {
      throw new Error(doc.querySelector('score-timewise')
        ? 'Bu MusicXML biçimi (timewise) desteklenmiyor; MuseScore ile yeniden dışa aktarın.'
        : 'Bu dosya MusicXML değil.');
    }
    const title = childText(score, 'work > work-title') || childText(score, 'movement-title') || fallbackTitle || 'Adsız';
    const composer = childText(score, 'identification > creator[type="composer"]');
    const part = score.querySelector('part');
    if (!part) throw new Error('MusicXML içinde parti yok.');
    let divisions = 1;
    let fifths = null;
    let minor = false;
    let meter = null;
    let bpm = null;
    let voice = null;
    let tupletOpen = null;
    const measures = [];
    for (const mEl of part.children) {
      if (mEl.tagName !== 'measure') continue;
      const meas = { items: [], left: null, right: null, ending: null };
      for (const c of mEl.children) {
        if (c.tagName === 'attributes') {
          const dv = parseFloat(childText(c, 'divisions'));
          if (dv > 0) divisions = dv;
          if (fifths == null && c.querySelector('key > fifths')) {
            fifths = Math.max(-7, Math.min(7, parseInt(childText(c, 'key > fifths'), 10) || 0));
            minor = childText(c, 'key > mode') === 'minor';
          }
          if (!meter && c.querySelector('time > beats')) {
            const b = parseInt(childText(c, 'time > beats'), 10);
            const bt = parseInt(childText(c, 'time > beat-type'), 10);
            if (b > 0 && bt > 0) meter = [b, bt];
          }
        } else if (c.tagName === 'direction' || c.tagName === 'sound') {
          if (bpm == null) {
            const s = c.tagName === 'sound' ? c : c.querySelector('sound');
            const tempo = s && parseFloat(s.getAttribute('tempo'));
            if (tempo > 0) bpm = tempo;
            const pm = parseFloat(childText(c, 'metronome > per-minute'));
            const unit = childText(c, 'metronome > beat-unit');
            if (bpm == null && pm > 0) bpm = pm * ((TYPE_DUR[unit] || 0.25) / 0.25) * (c.querySelector('metronome > beat-unit-dot') ? 1.5 : 1);
          }
        } else if (c.tagName === 'barline') {
          const rep = c.querySelector('repeat');
          if (rep && rep.getAttribute('direction') === 'forward') meas.left = '|:';
          if (rep && rep.getAttribute('direction') === 'backward') meas.right = ':|';
          const end = c.querySelector('ending');
          if (end && end.getAttribute('type') === 'start') meas.ending = (end.getAttribute('number') || '1').split(/[ ,]/)[0];
        } else if (c.tagName === 'note') {
          if (c.querySelector('grace, cue')) continue;
          const v = childText(c, 'voice') || '1';
          if (voice == null) voice = v;
          if (v !== voice) continue;
          const isChord = !!c.querySelector('chord');
          const restEl = c.querySelector('rest');
          const type = childText(c, 'type');
          const dots = c.querySelectorAll('dot').length;
          let dur = TYPE_DUR[type];
          if (dur) dur *= 2 - Math.pow(0.5, dots);
          const raw = (parseFloat(childText(c, 'duration')) || 0) / divisions / 4;
          if (!dur) dur = raw || 0.25;
          const tm = c.querySelector('time-modification');
          const p = tm ? parseInt(childText(tm, 'actual-notes'), 10) : 0;
          const q = tm ? parseInt(childText(tm, 'normal-notes'), 10) : 0;
          const actual = tm && p && q ? dur * q / p : dur;
          if (restEl) {
            if (isChord) continue;
            const whole = restEl.getAttribute('measure') === 'yes' || !type;
            const d = whole && meter ? meter[0] / meter[1] : dur;
            meas.items.push({ rest: true, dur: whole && meter ? d : dur, actual: whole && meter ? d : actual });
            continue;
          }
          const step = childText(c, 'pitch > step');
          const letter = LETTERS.indexOf(step);
          if (letter < 0) continue;
          const alter = Math.round(parseFloat(childText(c, 'pitch > alter')) || 0);
          const octave = parseInt(childText(c, 'pitch > octave'), 10);
          const midi = 12 * (octave + 1) + NATURAL_PC[letter] + alter;
          const tieStart = !!c.querySelector('tie[type="start"], notations > tied[type="start"]');
          const tieStop = !!c.querySelector('tie[type="stop"], notations > tied[type="stop"]');
          if (isChord) {
            const prev = meas.items[meas.items.length - 1];
            if (prev && !prev.rest && midi > prev.midi) Object.assign(prev, { midi, letter, alter });
            continue;
          }
          const lyricEl = c.querySelector('lyric');
          let lyric = null;
          if (lyricEl && childText(lyricEl, 'text')) {
            const syl = childText(lyricEl, 'syllabic');
            lyric = { text: childText(lyricEl, 'text'), hyphen: syl === 'begin' || syl === 'middle' };
          }
          const item = { rest: false, midi, letter, alter, dur, actual, tie: tieStart, cont: tieStop, lyric };
          if (tm && p && q) {
            const start = c.querySelector('notations > tuplet[type="start"]');
            if (start || !tupletOpen) {
              tupletOpen = { item, count: 0, p, q, explicit: !!start };
              item.tuplet = { p, q, r: p };
            }
            tupletOpen.count++;
            const stop = c.querySelector('notations > tuplet[type="stop"]');
            if (stop || (!tupletOpen.explicit && tupletOpen.count >= p)) {
              tupletOpen.item.tuplet.r = tupletOpen.count;
              tupletOpen = null;
            }
          }
          meas.items.push(item);
        }
      }
      if (meas.items.length) measures.push(meas);
    }
    const noteCount = measures.reduce((n, m) => n + m.items.filter((i) => !i.rest).length, 0);
    if (!noteCount) throw new Error('MusicXML içinde nota bulunamadı.');
    const abc = writeAbc({ title, composer, meter: meter || [4, 4], fifths: fifths || 0, minor, bpm, measures });
    return { abc, title, notes: noteCount };
  }

  // ------------------------------------------------------------------ MXL (ZIP)

  async function unzip(buf) {
    const d = new DataView(buf);
    let eocd = -1;
    for (let i = d.byteLength - 22; i >= Math.max(0, d.byteLength - 22 - 65535); i--) {
      if (d.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('Sıkıştırılmış dosya (ZIP) okunamadı.');
    const count = d.getUint16(eocd + 10, true);
    let p = d.getUint32(eocd + 16, true);
    const entries = [];
    for (let i = 0; i < count && p + 46 <= d.byteLength; i++) {
      if (d.getUint32(p, true) !== 0x02014b50) break;
      const nlen = d.getUint16(p + 28, true);
      entries.push({
        method: d.getUint16(p + 10, true),
        csize: d.getUint32(p + 20, true),
        off: d.getUint32(p + 42, true),
        name: new TextDecoder().decode(new Uint8Array(buf, p + 46, nlen))
      });
      p += 46 + nlen + d.getUint16(p + 30, true) + d.getUint16(p + 32, true);
    }
    return entries;
  }

  async function readEntry(buf, e) {
    const d = new DataView(buf);
    if (d.getUint32(e.off, true) !== 0x04034b50) throw new Error('ZIP kaydı bozuk.');
    const start = e.off + 30 + d.getUint16(e.off + 26, true) + d.getUint16(e.off + 28, true);
    const data = new Uint8Array(buf, start, e.csize);
    if (e.method === 0) return data;
    if (e.method !== 8) throw new Error('Desteklenmeyen sıkıştırma yöntemi.');
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('Bu tarayıcı .mxl açamıyor; dosyayı MusicXML (.musicxml) olarak dışa aktarın.');
    }
    const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  function decodeText(bytes) {
    const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder('utf-16le').decode(b.subarray(2));
    if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder('utf-16be').decode(b.subarray(2));
    const utf8 = new TextDecoder('utf-8', { fatal: false }).decode(b);
    // Old Turkish text files are often Windows-1254; fall back when UTF-8 decoding produced garbage.
    if (utf8.includes('\uFFFD')) {
      try { return new TextDecoder('windows-1254').decode(b); } catch (e) { return utf8; }
    }
    return utf8.replace(/^\uFEFF/, '');
  }

  async function fromMxl(buf, title) {
    const entries = await unzip(buf);
    let target = null;
    const container = entries.find((e) => e.name === 'META-INF/container.xml');
    if (container) {
      const m = /full-path="([^"]+)"/.exec(decodeText(await readEntry(buf, container)));
      if (m) target = entries.find((e) => e.name === m[1]);
    }
    if (!target) target = entries.find((e) => /\.(musicxml|xml)$/i.test(e.name) && !/^META-INF\//.test(e.name));
    if (!target) throw new Error('.mxl dosyasında MusicXML bulunamadı.');
    return fromMusicXml(decodeText(await readEntry(buf, target)), title);
  }

  // ------------------------------------------------------------------ MIDI

  function fromMidi(buf, fallbackTitle) {
    const d = new DataView(buf);
    const tag = (p) => String.fromCharCode(d.getUint8(p), d.getUint8(p + 1), d.getUint8(p + 2), d.getUint8(p + 3));
    if (d.byteLength < 14 || tag(0) !== 'MThd') throw new Error('Bu dosya MIDI değil.');
    const ntrks = d.getUint16(10);
    const division = d.getUint16(12);
    if (division & 0x8000) throw new Error('SMPTE zamanlı MIDI desteklenmiyor.');
    let p = 8 + d.getUint32(4);
    const notes = [];
    let tempo = null;
    let ts = null;
    let ks = null;
    let title = null;
    for (let t = 0; t < ntrks && p + 8 <= d.byteLength; t++) {
      const id = tag(p);
      const len = d.getUint32(p + 4);
      p += 8;
      const end = Math.min(p + len, d.byteLength);
      if (id !== 'MTrk') { p = end; continue; }
      let tick = 0;
      let status = 0;
      const open = new Map();
      const vlq = () => {
        let v = 0;
        for (let i = 0; i < 4 && p < end; i++) {
          const b = d.getUint8(p++);
          v = (v << 7) | (b & 0x7f);
          if (!(b & 0x80)) break;
        }
        return v;
      };
      while (p < end) {
        tick += vlq();
        if (p >= end) break;
        const b = d.getUint8(p);
        if (b & 0x80) { status = b; p++; } else if (!status) break;
        if (status === 0xff) {
          const type = d.getUint8(p++);
          const ml = vlq();
          if (type === 0x51 && tempo == null && ml >= 3) tempo = (d.getUint8(p) << 16) | (d.getUint8(p + 1) << 8) | d.getUint8(p + 2);
          else if (type === 0x58 && !ts && ml >= 2) ts = [d.getUint8(p), Math.pow(2, d.getUint8(p + 1))];
          else if (type === 0x59 && !ks && ml >= 2) ks = [d.getInt8(p), d.getUint8(p + 1)];
          else if (type === 0x03 && title == null && t === 0 && ml) title = decodeText(new Uint8Array(buf, p, ml)).trim();
          p += ml;
          status = 0; // meta events cancel running status
          continue;
        }
        if (status === 0xf0 || status === 0xf7) { p += vlq(); status = 0; continue; }
        const type = status & 0xf0;
        const ch = status & 0x0f;
        if (type === 0x90 || type === 0x80) {
          const key = d.getUint8(p++);
          const vel = d.getUint8(p++);
          const k = ch * 128 + key;
          if (type === 0x90 && vel > 0) {
            if (!open.has(k)) open.set(k, tick);
          } else if (open.has(k)) {
            notes.push({ track: t, ch, key, start: open.get(k), end: tick });
            open.delete(k);
          }
        } else if (type === 0xa0 || type === 0xb0 || type === 0xe0) p += 2;
        else if (type === 0xc0 || type === 0xd0) p += 1;
        else break;
      }
      p = end;
    }
    // Melody source: the busiest non-drum track/channel among those that sit in a melodic register.
    const groups = new Map();
    for (const n of notes) {
      if (n.ch === 9) continue;
      const k = n.track + ':' + n.ch;
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(n);
    }
    let pick = null;
    let pickScore = -1;
    for (const list of groups.values()) {
      const avg = list.reduce((s, n) => s + n.key, 0) / list.length;
      const score = list.length * (avg >= 55 ? 1 : 0.4);
      if (score > pickScore) { pickScore = score; pick = list; }
    }
    if (!pick || !pick.length) throw new Error('MIDI dosyasında çalınacak nota bulunamadı.');
    // Highest note wins wherever notes overlap; then quantize to sixteenths.
    pick.sort((a, b) => a.start - b.start || b.key - a.key);
    const grid = division / 4;
    const mono = [];
    for (const n of pick) {
      const qs = Math.round(n.start / grid);
      let qe = Math.round(n.end / grid);
      if (qe <= qs) qe = qs + 1;
      const prev = mono[mono.length - 1];
      if (prev && qs < prev.qe) {
        if (qs === prev.qs) { if (n.key > prev.key) Object.assign(prev, { key: n.key, qe }); continue; }
        if (n.key < prev.key && qe <= prev.qe) continue;
        prev.qe = qs;
      }
      mono.push({ key: n.key, qs, qe });
    }
    const meter = ts && ts[0] && ts[1] ? ts : [4, 4];
    let fifths = 0;
    let minor = false;
    if (ks) { fifths = Math.max(-7, Math.min(7, ks[0])); minor = ks[1] === 1; } else {
      let bestCost = Infinity;
      for (let f = -6; f <= 6; f++) {
        const alt = keyAlterations(f);
        const scale = new Set(NATURAL_PC.map((pc, l) => (pc + alt[l] + 12) % 12));
        const cost = mono.reduce((c, n) => c + (scale.has(n.key % 12) ? 0 : 1), 0) + Math.abs(f) * 0.01;
        if (cost < bestCost) { bestCost = cost; fifths = f; }
      }
      const tonicMinor = (fifths * 7 + 9 + 120) % 12;
      minor = mono.length > 0 && mono[mono.length - 1].key % 12 === tonicMinor;
    }
    const items = [];
    let at = 0;
    for (const n of mono) {
      if (n.qs > at) items.push({ rest: true, dur: (n.qs - at) / 16 });
      const s = spellInKey(n.key, fifths, minor);
      items.push(noteItem(n.key, (n.qe - n.qs) / 16, s));
      at = n.qe;
    }
    const measures = barify(items, meter[0] / meter[1]);
    const name = title || fallbackTitle || 'MIDI';
    const abc = writeAbc({ title: name, meter, fifths, minor, bpm: tempo ? 60000000 / tempo : 100, measures });
    return { abc, title: name, notes: mono.length };
  }

  // ------------------------------------------------------------------ entry points

  function looksLikeAbc(text) {
    return /^\s*K:/m.test(text) && /^\s*[XTMLK]:/m.test(text);
  }

  /** Converts pasted text: ABC when it has a K: line, otherwise solfège. */
  function fromText(text, options) {
    const o = options || {};
    if (looksLikeAbc(text)) return Object.assign({ kind: 'abc' }, fromAbc(text, o.title));
    return Object.assign({ kind: 'solfege' }, fromSolfege(text, o));
  }

  /** Converts a dropped or chosen file; the format is detected from its content. */
  async function fromFile(file, options) {
    const base = (file.name || 'Nota').replace(/\.[^.]+$/, '');
    const buf = await file.arrayBuffer();
    const head = new Uint8Array(buf, 0, Math.min(4, buf.byteLength));
    if (head[0] === 0x50 && head[1] === 0x4b) return Object.assign({ kind: 'mxl' }, await fromMxl(buf, base));
    if (String.fromCharCode.apply(null, head) === 'MThd') return Object.assign({ kind: 'midi' }, fromMidi(buf, base));
    const text = decodeText(new Uint8Array(buf));
    if (/<score-(partwise|timewise)/.test(text.slice(0, 5000))) return Object.assign({ kind: 'musicxml' }, fromMusicXml(text, base));
    return fromText(text, Object.assign({ title: base }, options));
  }

  BF.importers = {
    fromText, fromFile, fromAbc, fromSolfege, fromMusicXml, fromMxl, fromMidi,
    writeAbc, splitDuration, lengthSuffix, spellInKey, decodeText, looksLikeAbc
  };
})(typeof window !== 'undefined' ? window : globalThis);
