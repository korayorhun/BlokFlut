/*
 * Nota Akışı — engrave: a score as abcjs draws it, with what it leaves lying on each other put right.
 *
 * abcjs 6.7.3 sets one voice well. It does not look from one voice to another, nor at the note names and finger numbers
 * that this app adds, and it breaks lines without carrying on what has begun. What the parsed tune tells wrongly is put
 * right before the drawing (abcjs's afterParsing), the room that accidentals and names need while the lines are laid out,
 * everything else in the finished drawing, where all places are known. Neither the notes nor their order change: the
 * timeline (score.js) knows nothing of it.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};

  // From one step of the staff to the next, in the drawing's units.
  const STEP = 3.875;

  // ------------------------------------------------------------------ before the drawing

  /** A key signature with its signs where they stand after a clef: from their places after a treble clef by up to three steps. */
  function signedFor(key, clef) {
    const by = (((-(clef.verticalPos || 0) % 7) + 10) % 7) - 3;
    // The tenor clef has F and G sharp an octave lower, or they would leave the staff.
    const low = (a) => (clef.verticalPos === -8 && /[fg]/.test(a.note) && a.acc !== 'flat' ? 7 : 0);
    return Object.assign({}, key, { accidentals: (key.accidentals || []).map((a) => Object.assign({}, a, { verticalPos: 'CDEFGABcdefgab'.indexOf(a.note) + by - low(a) })) });
  }

  /**
   * abcjs starts each line that it breaks with the clef the staff had at the beginning of the piece, for which reason our
   * pieces repeat a changed clef at every bar; it forgets a change back to that first clef where a line of the text
   * begins with it; and a signature that comes later in a bass staff has its signs in the places of the treble clef.
   * Afterwards every line has the clef that holds where it starts, the others are left only where they change it, and the
   * signs stand where they belong. What counts are the notes: their places on the staff tell which clef they were set
   * for. All objects are made anew: the lines share them.
   */
  function settleClefs(tune) {
    const same = (a, b) => a.type === b.type && a.clefPos === b.clefPos && a.verticalPos === b.verticalPos;
    const staves = [];
    // The clefs of each staff, and of the tune, by the pitch that they put at place 0: treble and treble-8 share it.
    const known = new Map();
    for (const line of tune.lines) {
      (line.staff || []).forEach((staff, s) => {
        for (const c of [staff.clef, ...staff.voices.flat().filter((x) => x.el_type === 'clef')]) {
          for (const place of [s + ':' + c.verticalPos, c.verticalPos]) if (!known.has(place)) known.set(place, c);
        }
      });
    }
    for (const line of tune.lines) {
      (line.staff || []).forEach((staff, s) => {
        const now = staves[s] || (staves[s] = { clef: staff.clef, voices: [] });
        let start = null;
        staff.voices.forEach((voice, v) => {
          // A voice that never mentions a clef goes by the others.
          let clef = now.voices[v] || now.clef;
          let begun = false;
          const take = (x) => {
            const other = !same(x, clef);
            clef = now.voices[v] = x;
            if (!begun && !start) start = x;
            return other && begun ? [x] : [];
          };
          staff.voices[v] = voice.flatMap((x) => {
            // Measuring the bars, abcjs has already renamed the signatures of a tune that it does not wrap.
            if (x.el_type === 'key' || x.el_type === 'keySignature') return [signedFor(x, clef)];
            if (x.el_type === 'clef') return take(x);
            const p = x.el_type === 'note' && x.pitches && x.pitches[0];
            const at = p ? p.pitch - p.verticalPos : 0;
            const own = p && at !== clef.verticalPos && (known.get(s + ':' + at) || known.get(at));
            // The first voice that has notes tells the clef: abcjs places those of a lower one for the clef that comes next.
            if (p && !own && !begun && !start) start = clef;
            const before = own ? take({ el_type: 'clef', type: own.type, verticalPos: own.verticalPos, clefPos: own.clefPos, startChar: -1, endChar: -1 }) : [];
            if (x.el_type === 'note' || x.el_type === 'bar') begun = true;
            return [...before, x];
          });
        });
        const first = start || now.clef;
        if (!same(first, staff.clef)) staff.clef = Object.assign({}, staff.clef, { type: first.type, verticalPos: first.verticalPos, clefPos: first.clefPos });
        if (staff.key) staff.key = signedFor(staff.key, first);
        now.clef = now.voices.find(Boolean) || now.clef;
      });
    }
  }

  /**
   * The bar lines at the seams. Where the text ends a part and begins the next one, two of them stand side by side: they
   * become one. What the last one of a line opens belongs to the next line, where it is played: the bracket and the number
   * of an ending, and the start of a repeat; abcjs leaves them behind the staff's end, where nobody looks for them. What
   * the first one of a line ends belongs to the line before. And a last ending, which abcjs carries on to the end of the
   * piece, ends with its first line.
   */
  function settleBars(tune) {
    const isBar = (x) => x && x.el_type === 'bar';
    const repeats = (x) => /right_repeat|dbl_repeat/.test(x.type);
    // The place of the bar line that a run of elements ends with: only the direction of the stems may be told after it.
    const barAt = (run) => {
      let i = run.length - 1;
      while (i >= 0 && run[i].el_type === 'stem') i--;
      return isBar(run[i]) ? i : -1;
    };
    const isKey = (x) => /^key/.test(x.el_type);
    const placeOf = (run, test) => { const i = run.findIndex(test); return i < 0 ? run.length : i; };
    const without = (x, ...keys) => { const y = Object.assign({}, x); for (const k of keys) delete y[k]; return y; };
    /**
     * Whether a new key at the beginning of these lines is one that a jump back has to play again: a repeat that changes
     * the key once more.
     */
    const playedAgain = (runs) => {
      let begun = false;
      for (const x of runs.flat()) {
        if (x.el_type === 'note') begun = true;
        if (isKey(x) && begun) return true;
        if (isBar(x) && repeats(x)) return false;
      }
      return false;
    };
    const lines = tune.lines.filter((l) => l.staff);
    for (const { staff } of lines) {
      for (const { voices } of staff) {
        voices.forEach((voice, v) => {
          const done = [];
          for (const x of voice) {
            const at = isBar(x) && x.type === 'bar_left_repeat' ? barAt(done) : -1;
            const before = done[at];
            if (!before || /left|dbl/.test(before.type)) { done.push(x); continue; }
            // Its place in the text is that of the second one: between the two there may be the notes of another voice.
            const one = Object.assign({}, before, x, { type: before.type === 'bar_right_repeat' ? 'bar_dbl_repeat' : x.type });
            for (const k of ['chord', 'decoration']) if (before[k] && x[k]) one[k] = before[k].concat(x[k]);
            done[at] = one;
          }
          voices[v] = done;
        });
      }
    }
    // Each voice line by line; empty where a line does not have it.
    const voices = new Map();
    lines.forEach((line, i) => line.staff.forEach((staff, s) => staff.voices.forEach((voice, v) => {
      const id = s + ':' + v;
      if (!voices.has(id)) voices.set(id, lines.map(() => []));
      voices.get(id)[i] = voice;
    })));
    for (const runs of voices.values()) {
      runs.slice(1).forEach((next, i) => {
        const voice = runs[i];
        let at = barAt(voice);
        if (at < 0 || !next.length) return;
        const closed = { bar_left_repeat: 'bar_thin', bar_dbl_repeat: 'bar_right_repeat' }[voice[at].type];
        if (closed || voice[at].startEnding) {
          const opens = { el_type: 'bar', type: closed ? 'bar_left_repeat' : 'bar_invisible', startChar: -1, endChar: -1 };
          let left = without(voice[at], 'startEnding');
          if (voice[at].startEnding) opens.startEnding = voice[at].startEnding;
          if (closed) left.type = closed;
          if (closed === 'bar_thin') {
            // A word or a sign over it goes along.
            for (const k of ['chord', 'decoration']) if (left[k]) opens[k] = left[k];
            left = without(left, 'chord', 'decoration');
          }
          // A new key belongs before the sign, but what is jumped to begins behind it: there the key would not be played.
          const jump = opens.startEnding || playedAgain(runs.slice(i + 1));
          next.splice(placeOf(next, (x) => x.el_type === 'note' || isBar(x) || (jump && isKey(x))), 0, opens);
          const before = barAt(voice.slice(0, at));
          if (left.type === 'bar_invisible' && before >= 0) {
            // It had nothing but the ending: an empty piece of the staff would be left of it.
            voice.splice(at, 1);
            at = before;
            if (left.endEnding) voice[at] = Object.assign({}, voice[at], { endEnding: true });
          } else voice[at] = left;
        }
        const first = placeOf(next, (x) => x.el_type === 'note' || isBar(x));
        if (isBar(next[first]) && next[first].endEnding && !repeats(next[first])) {
          voice[at] = Object.assign({}, voice[at], { endEnding: true });
          next[first] = without(next[first], 'endEnding');
        }
      });
      // The line in which the ending has begun that is open.
      let open = null;
      const end = () => {
        const at = barAt(open);
        if (at >= 0) open[at] = Object.assign({}, open[at], { endEnding: true });
        return at >= 0;
      };
      for (const run of runs) {
        run.forEach((x, i) => {
          if (!isBar(x)) return;
          if (x.endEnding && open) {
            // Only one that leads back is shown to its end.
            if (open !== run && !repeats(x) && end()) run[i] = without(x, 'endEnding');
            open = null;
          }
          if (x.startEnding) open = run;
        });
      }
      if (open && open !== runs[runs.length - 1]) end();
    }
  }

  /** Runs something while a property that abcjs gives its own objects is caught: they are made inside the library. */
  function catching(name, get, set, run) {
    Object.defineProperty(Object.prototype, name, { configurable: true, get, set });
    try { return run(); } finally { delete Object.prototype[name]; }
  }

  // ------------------------------------------------------------------ the spacing of a line

  const BESIDE = 2; // between a note and the accidental of the next one
  const isSign = (x) => /^accidentals/.test(x.name);
  const isPart = (x) => x.type === 'symbol' || x.type === 'stem';
  // abcjs reckons with a flat as if its bowl hung as far under the line as its stem rises over it, and with a dot as if it
  // had no size. In steps of the staff, going up.
  const rise = (x) => (/^accidentals\.(dbl)?flat/.test(x.name) ? 1.2 : 0);
  const topOf = (x) => x.top + (x.name === 'dots.dot' ? 0.5 : rise(x));
  const bottomOf = (x) => x.bottom + (x.name === 'dots.dot' ? -0.5 : rise(x));
  const sameHeight = (p, q) => bottomOf(p) < topOf(q) && topOf(p) > bottomOf(q);
  /** What the other voices of a staff have at the moment of this one's next note. */
  const beside = (voice, voices) => voices.filter((o) => o !== voice && Math.abs(o.durationindex - voice.durationindex) < 1e-6).map((o) => ({ upper: voices.indexOf(o) < voices.indexOf(voice), next: o.children[o.i] }))
    .filter((x) => x.next && x.next.abcelem.el_type === 'note' && !x.next.abcelem.rest);

  /**
   * abcjs puts the accidentals that two voices have at one moment at the same distance from their notes. Where one would lie
   * on the other, those of the lower voice go to the left, or those of the voice without grace notes: these would have to go
   * along. One sign that both have for the same note stays one.
   */
  function partSigns(voice, voices) {
    const next = voice.children[voice.i];
    const signs = next.children.filter(isSign);
    const there = beside(voice, voices).flatMap((o) => o.next.children.filter((x) => isPart(x) && (o.upper || o.next.abcelem.gracenotes || !isSign(x))));
    let by = 0;
    const shared = (p, q) => !by && p.name === q.name && p.pitch === q.pitch && Math.abs(p.dx - q.dx) < 0.1;
    for (let more = 1; more > 0;) {
      more = Math.max(0, ...signs.flatMap((x) => there.filter((o) => sameHeight(x, o) && !shared(x, o) && o.dx < x.dx - by + x.w && o.dx + o.w > x.dx - by).map((o) => x.dx - by + x.w + BESIDE / 2 - o.dx)));
      by += more;
    }
    for (const x of signs) x.dx -= by;
    next.extraw -= by;
  }

  const GRACE_FLAG = 4; // how far the flag of a grace note hangs down, in steps
  const GRACE_ROOM = 2.5;

  /** A single grace note has a flag, which abcjs forgets when an accidental comes behind it: the grace note goes to the left. */
  function partGrace(note) {
    const flag = note.children.find((x) => /^flags\.[ud]8th/.test(x.name) && x.dx < 0);
    // Those of the grace note come after the note's own.
    const signs = note.children.filter(isSign).slice(0, note.abcelem.pitches.filter((p) => p.accidental).length);
    if (!flag || !signs.some((x) => topOf(x) > flag.pitch - GRACE_FLAG && bottomOf(x) < flag.pitch)) return;
    const left = Math.min(...signs.map((x) => x.dx));
    for (const x of note.children) if (x.dx < left && (isPart(x) || x.type === 'ledger')) x.dx -= GRACE_ROOM;
    note.extraw -= GRACE_ROOM;
  }

  /**
   * How far to the left the next note of a voice may come so that its accidentals and grace notes stay clear of what the
   * other voices of its staff have before it, as abcjs counts it: without the room that the note itself asks for. Clef and
   * signature belong to the first voice of the staff; the others would come as far as the edge of the line.
   */
  function clearOf(voice, voices) {
    const next = voice.children[voice.i];
    const signs = next.children.filter((x) => x.type === 'symbol' && x.dx < 0);
    let from = -Infinity;
    for (const other of signs.length ? voices : []) {
      // Those right before it are enough: what comes earlier stands further to the left.
      for (const { abcelem, children, beam } of other === voice ? [] : other.children.slice(Math.max(0, other.i - 3), other.i)) {
        const opening = /^(clef|keySignature|timeSignature)$/.test(abcelem.el_type);
        if (!opening && (abcelem.el_type !== 'note' || abcelem.rest)) continue;
        for (const x of children.filter(isPart)) {
          // The stems of a beam are made when the line is spaced.
          const whole = beam && beam.stemsUp && !x.dx ? Object.assign({}, x, { top: Infinity }) : x;
          for (const sign of signs) if (opening || sameHeight(sign, whole)) from = Math.max(from, x.x + x.w + BESIDE - sign.dx + next.extraw);
        }
      }
    }
    return from;
  }

  /**
   * Runs a drawing in which accidentals have room behind a grace note and among several voices. abcjs 6.7.3 keeps in `minx`
   * where a voice has room for its next note, and looks at this voice only: a sharp came to lie on the note that another
   * one has there.
   */
  function withRoom(run) {
    const ends = new WeakMap();
    const voicesOf = new WeakMap();
    const parted = new WeakSet();
    return catching('minx', function () {
      const voices = voicesOf.get(this.staff);
      const next = voices && voices.length > 1 && this.children[this.i];
      // Only what has something before its head asks for more room.
      if (!next || !(next.extraw < 0) || next.abcelem.el_type !== 'note') return ends.get(this);
      if (!parted.has(next) && !next.abcelem.gracenotes) partSigns(this, voices);
      parted.add(next);
      return Math.max(ends.get(this), clearOf(this, voices));
    }, function (v) {
      ends.set(this, v);
      if (!this.staff) return;
      // At the start of a line all of them are set, before the first note is placed.
      const voices = voicesOf.get(this.staff) || [];
      if (voices.includes(this)) return;
      voicesOf.set(this.staff, voices.concat(this));
      for (const x of this.children) if (x.abcelem.gracenotes && x.abcelem.pitches) partGrace(x);
    }, run);
  }

  // ------------------------------------------------------------------ the names of the notes

  const GAP = 4; // between two names, where there is room for it
  const SPACE = 3; // like a space between two words: for it a name goes farther from its place
  const TIGHT = 2; // and at least
  const REACH = 9; // how far a name may stand from its place
  const MORE_ROWS = 5; // than the highest stack has names
  const UNDER = 0.7; // of a row stays empty under the names below a staff: there follow those of the next line

  /**
   * Gives each stack of names its rows, 0 being next to the staff: from the left to the right, as near to the staff as
   * there is room, the names of a chord in rows that follow each other and chord over chord. A stack may stand up to
   * `early` to the left of its place, so that those behind it find room, and at the end of the page only `room` to the
   * right. Returns whether they all fit into so many rows; where they do not, the names of a stack go apart, and at the
   * worst lie on others.
   */
  function stackNames(stacks, rows, early) {
    const ends = Array(rows).fill(-Infinity);
    let fit = true;
    for (const s of stacks) {
      const high = s.names.length;
      // How far the stack has to go to the right of its place.
      const by = (at) => Math.max(-early, ...s.names.map((n, i) => ends[at[i]] + TIGHT - n.x));
      const far = s.room + TIGHT; // at the end of the page two names may touch
      let at = null;
      for (const reach of [REACH / 2, REACH]) {
        for (let from = 0; !at && from + high <= rows; from += high) {
          const next = s.names.map((_, i) => from + i);
          if (by(next) <= Math.min(reach, far)) at = next;
        }
      }
      if (!at) {
        fit = false;
        at = s.names.reduce((done, n, i) => {
          let row = i ? done[i - 1] + 1 : 0;
          while (row < rows - high + i && ends[row] + TIGHT - n.x > Math.min(REACH / 2, far)) row++;
          return done.concat(row);
        }, []);
      }
      s.by = Math.min(by(at), REACH, s.room);
      s.names.forEach((n, i) => {
        n.row = at[i];
        ends[n.row] = Math.max(ends[n.row], n.x + s.by + n.width);
      });
    }
    // What stands to the left without need goes back to its place.
    const starts = Array(rows).fill(Infinity);
    for (const s of stacks.slice().reverse()) {
      if (s.by < 0) s.by = Math.max(s.by, Math.min(0, ...s.names.map((n) => starts[n.row] - TIGHT - n.width - n.x)));
      for (const n of s.names) starts[n.row] = Math.min(starts[n.row], n.x + s.by);
    }
    return fit;
  }

  /**
   * Moves neighbours that stand too close to each other aside, all as little as possible. Of each pair `short` tells how
   * much room is missing between `a` and `b`; `by` is how far one has gone, `reach` how far it may, `room` how far to the right.
   */
  function moveAside(pairs, gap, reach) {
    for (let turn = 0, moved = true; moved && turn < 40; turn++) {
      moved = false;
      for (const { a, b, short } of pairs) {
        const by = short() + gap;
        if (by < 0.2) continue;
        const toRight = Math.max(0, Math.min(by / 2, reach - b.by, b.room - b.by));
        const toLeft = Math.max(0, Math.min(by - toRight, reach + a.by));
        if (toRight + toLeft < 0.1) continue;
        b.by += toRight;
        a.by -= toLeft;
        moved = true;
      }
    }
  }

  /**
   * Names that stand too close in a row move aside; the names of a chord stay in line. Where that does not make room
   * enough, the places hold in which stackNames has them.
   */
  function spreadNames(stacks, rows) {
    const lanes = Array.from({ length: rows }, (_, row) => stacks.flatMap((s) => s.names.filter((n) => n.row === row).map((n) => ({ s, n }))));
    const pairs = lanes.flatMap((lane) => lane.slice(1).map((q, i) => {
      const p = lane[i];
      return { a: p.s, b: q.s, short: () => p.n.x + p.s.by + p.n.width - q.n.x - q.s.by };
    })).filter((x) => x.a !== x.b);
    const worst = () => Math.max(-TIGHT, ...pairs.map((x) => x.short()));
    const stacked = stacks.map((s) => s.by);
    const before = worst();
    for (const s of stacks) s.by = 0;
    moveAside(pairs, GAP, REACH / 2);
    moveAside(pairs, SPACE, REACH);
    if (worst() > before + 0.5) stacks.forEach((s, i) => { s.by = stacked[i]; });
  }

  const isName = (x) => x.type === 'text' || x.type === 'chord';

  /**
   * Finds the places of the names over or under a staff that has been laid out but not drawn, and returns how many rows
   * they take. abcjs fills the rows voice by voice, as if the others had no names: they end up on each other or float
   * over empty rows, and the names of a chord are torn apart. One voice with one name to a note is what it does well.
   */
  function arrangeSide(group, staff, side, lanes) {
    const above = side === 'chordHeightAbove';
    const stacks = [];
    for (const v of staff.voices) {
      for (const { children } of group.voices[v].children) {
        // abcjs counts the lanes from the top; the first name of a stack is the one next to the staff.
        const names = children.filter((x) => isName(x) && x[side])
          .map((x) => ({ x: x.x - (x.type === 'chord' ? x.realWidth / 2 : 0), width: x.realWidth, row: above ? lanes - 1 - (x.lane || 0) : x.lane || 0, drawn: x }))
          .sort((a, b) => a.row - b.row);
        if (names.length) stacks.push({ names, by: 0 });
      }
    }
    if (!stacks.length) return lanes;
    // The page ends right behind the staff, where it would cut a name off: what reaches further is drawn back before the
    // others are placed, or they would not make room for it.
    for (const s of stacks) {
      const room = group.w + 6 - Math.max(...s.names.map((n) => n.x + n.width));
      s.back = Math.min(0, room);
      s.room = Math.max(0, room);
      for (const n of s.names) n.x += s.back;
    }
    stacks.sort((a, b) => a.names[0].x - b.names[0].x);
    const highest = Math.max(...stacks.map((s) => s.names.length));
    let rows = highest;
    while (!stackNames(stacks, rows, 0) && !stackNames(stacks, rows, REACH / 2) && rows < highest + MORE_ROWS) rows++;
    spreadNames(stacks, rows);
    for (const s of stacks) {
      for (const n of s.names) {
        n.drawn.x += s.back + s.by;
        n.drawn.lane = above ? rows - 1 - n.row : n.row;
      }
    }
    return above ? rows : rows + UNDER;
  }

  // What a finger number over the beams of a tuplet takes: the tuplet's own number, and a slur, go up by as much at most.
  const FINGER_ROOM = 11;
  // The staves that have it.
  const roomy = new WeakSet();

  /** Whether a note has a finger number, and three beams or more, under which there is no room for it. */
  const crowded = ({ abcelem, beam }) => !!beam && beam.stemsUp && abcelem.duration < 1 / 16 && (abcelem.decoration || []).some((x) => /^[1-5]$/.test(x));

  /** Whether the upper voice of a staff has such a note in a tuplet. */
  function needsFingerRoom(voice) {
    return voice.otherchildren.some((x) => x.type === 'TripletElem' && x.anchor1 && x.anchor2 &&
      voice.children.slice(voice.children.indexOf(x.anchor1.parent), voice.children.indexOf(x.anchor2.parent) + 1).some(crowded));
  }

  /**
   * Runs a drawing with the names arranged by arrangeSide, every staff having room for all their rows. abcjs 6.7.3 counts
   * these rows per voice and keeps the last voice's count (specialY.chordLines), which it reads when all voices of the
   * staff are laid out and nothing is drawn: the moment to arrange them. `tuneNow` tells the tune that is being drawn.
   */
  function withNames(tuneNow, run) {
    const counted = new WeakMap();
    const arranged = new WeakMap();
    const arrange = (specialY, lanes) => {
      const tune = tuneNow();
      for (const { staffGroup } of tune ? tune.lines : []) {
        const staff = staffGroup && staffGroup.staffs.find((x) => x.specialY === specialY);
        if (!staff) continue;
        const above = arrangeSide(staffGroup, staff, 'chordHeightAbove', lanes.above);
        // Under the names, whose rows abcjs counts from the top.
        const room = specialY.chordHeightAbove && needsFingerRoom(staffGroup.voices[staff.voices[0]]) ? FINGER_ROOM / STEP / specialY.chordHeightAbove : 0;
        if (room) roomy.add(staff);
        return { above: above + room, below: arrangeSide(staffGroup, staff, 'chordHeightBelow', lanes.below) };
      }
      return lanes;
    };
    return catching('chordLines', function () {
      const lanes = counted.get(this);
      if (!lanes) return lanes;
      if (!arranged.has(this)) arranged.set(this, arrange(this, lanes));
      return arranged.get(this);
    }, function (v) {
      const old = counted.get(this);
      counted.set(this, old && v ? { above: Math.max(old.above, v.above), below: Math.max(old.below, v.below) } : v);
    }, run);
  }

  // ------------------------------------------------------------------ the finished drawing: its signs and their places

  /** What a sign has been moved by. */
  function movedBy(x) {
    const m = /^translate\((\S+) (\S+)\)$/.exec(x.getAttribute('transform') || '');
    return m ? [Number(m[1]), Number(m[2])] : [0, 0];
  }

  /** Moves a drawn sign, on top of what it has been moved by before. */
  function move(x, dx, dy) {
    const [px, py] = movedBy(x);
    x.setAttribute('transform', 'translate(' + (px + dx).toFixed(2) + ' ' + (py + dy).toFixed(2) + ')');
  }

  // Outlines are kept: a path hardly ever changes, and after every change the browser lays the drawing out anew for the next question.
  const outlines = new WeakMap();

  /** The box of a drawn path as it is seen: getBBox() leaves out what it, or its group, has been moved by. */
  function boxOf(x) {
    let b = outlines.get(x);
    if (!b) outlines.set(x, b = x.getBBox());
    const [ax, ay] = movedBy(x);
    const [bx, by] = movedBy(x.parentNode);
    return { x: b.x + ax + bx, y: b.y + ay + by, width: b.width, height: b.height };
  }

  const numbersIn = (path) => (path.getAttribute('d').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);

  const arcs = new WeakMap();

  /** Points along a slur or a tie, about 3 units from each other: its box says little about where it runs. */
  function pointsOf(arc) {
    let points = arcs.get(arc);
    if (points) return points;
    arcs.set(arc, points = []);
    // Its outline goes there and back, in a curve each.
    const c = numbersIn(arc);
    for (let i = 0; i + 7 < c.length; i += 6) {
      const n = Math.max(4, Math.ceil(Math.hypot(c[i + 6] - c[i], c[i + 7] - c[i + 1]) / 3));
      for (let k = 0; k <= n; k++) {
        const t = k / n;
        const at = (j) => (1 - t) ** 3 * c[i + j] + 3 * (1 - t) ** 2 * t * c[i + j + 2] + 3 * (1 - t) * t * t * c[i + j + 4] + t ** 3 * c[i + j + 6];
        points.push([at(0), at(1)]);
      }
    }
    return points;
  }

  const runsThrough = (arc, b) => pointsOf(arc).some(([x, y]) => x > b.x && x < b.x + b.width && y > b.y && y < b.y + b.height);

  /** How far two boxes reach into each other, sideways and in height; negative where there is room between them. */
  const across = (p, q) => Math.min(p.x + p.width, q.x + q.width) - Math.max(p.x, q.x);
  const along = (p, q) => Math.min(p.y + p.height, q.y + q.height) - Math.max(p.y, q.y);
  const meet = (p, q, by) => across(p, q) > by && along(p, q) > by;

  /** The signs of a note that take up room on the staff; a fermata stands outside of it. */
  const signsOf = (g) => [...g.querySelectorAll('path:not(.abcjs-ledger)')].filter((x) => !/fermata/.test(x.getAttribute('data-name') || ''));

  /**
   * The lines of music of a drawing: each with its group, the box of its staves and, per staff, the bar line that it
   * begins with, if any, and the voices from the top down with their notes, rests and beams, `crowded` being those of the
   * notes that have no room for their finger number; the names of its notes, y being that of their feet; and the x of its
   * first note or rest. A line in which a staff is drawn without lines gives nothing to go by and is left out: it stays
   * as abcjs has it.
   */
  function linesOf(el, tune) {
    const groups = [...el.querySelectorAll('.abcjs-staff-wrapper')];
    const drawn = tune.lines.filter((l) => l.staffGroup);
    if (groups.length !== drawn.length) return [];
    return drawn.map((l, i) => {
      const group = groups[i];
      const frames = [...group.querySelectorAll('.abcjs-staff')].map((x) => x.getBBox());
      // What stands behind the clef and the signatures.
      const firstOf = (v) => l.staffGroup.voices[v].children.find((x) => !/^staff-extra/.test(x.type));
      const staves = l.staffGroup.staffs.map((staff, s) => ({
        frame: frames[s] || frames[0],
        roomy: roomy.has(staff),
        start: [firstOf(staff.voices[0])].filter((x) => x && x.type === 'bar' && x.elemset).map((x) => x.elemset[0])[0],
        voices: staff.voices.map((v) => {
          const items = l.staffGroup.voices[v].children.filter((x) => x.abcelem.el_type === 'note' && x.elemset && x.elemset[0]);
          return {
            name: 'abcjs-v' + v,
            notes: items.filter((x) => !x.abcelem.rest).map((x) => x.elemset[0]),
            crowded: items.filter(crowded).map((x) => x.elemset[0]),
            rests: items.filter((x) => x.abcelem.rest),
            beams: [...group.querySelectorAll('.abcjs-beam-elem.abcjs-v' + v)]
          };
        })
      }));
      const names = l.staffGroup.voices.flatMap((v) => v.children.flatMap((c) => c.children.filter((x) => isName(x) && x.graphelem)))
        .map((x) => ({ t: x.graphelem, x: x.x - (x.type === 'chord' ? x.realWidth / 2 : 0), y: Number(x.graphelem.getAttribute('y')), width: x.realWidth }));
      const from = Math.min(...l.staffGroup.voices.flatMap((v) => v.children).filter((x) => x.abcelem.el_type === 'note').map((x) => x.x));
      return { group, staves, frames, names, from };
    }).filter((line) => line.frames.length === line.staves.length);
  }

  /** The room that the letters of a name take up. */
  const boxOfName = (n) => ({ x: n.x, y: n.y - 12, width: n.width, height: 13 });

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
   * The bar line that a line begins with makes room for the accidentals after it. In a lower voice of a staff abcjs
   * reckons with the staff's edge there, as if no clef stood before the bar: a sharp came to lie on the dots of a repeat.
   */
  function settleStart(line) {
    const bars = line.staves.map((s) => s.start).filter(Boolean);
    if (!bars.length) return;
    const end = Math.max(...bars.flatMap((g) => [...g.querySelectorAll('path')].map(boxOf)).map((b) => b.x + b.width));
    const signs = line.staves.flatMap((s) => s.voices.slice(1)).flatMap((v) => (v.notes[0] ? [...v.notes[0].querySelectorAll('[data-name^="accidentals."]')] : [])).map(boxOf);
    const by = Math.max(...signs.map((b) => end + 1.5 - b.x));
    if (by > 0 && by < 9) for (const g of bars) move(g, -by, 0);
  }

  // ------------------------------------------------------------------ several voices on one staff

  const ACCENTS = ['sforzato', 'umarcato', 'dmarcato'].map((x) => '[data-name="scripts.' + x + '"]').join();

  /**
   * An accent that lies on the notes of another voice goes to the other side of its own note, beyond the stem and the beam.
   * Under a voice that is alone on its staff abcjs hangs it so low that it seems to belong to the next line: it goes up.
   */
  function settleAccents(line) {
    const names = line.names.map(boxOfName);
    const slurs = [...line.group.querySelectorAll('.abcjs-slur')];
    for (const { voices, frame } of line.staves) {
      voices.forEach((voice, order) => {
        const others = voices.filter((x) => x !== voice).flatMap((x) => [...x.notes.flatMap(signsOf), ...x.beams]);
        for (const g of voice.notes) {
          for (const accent of g.querySelectorAll(ACCENTS)) {
            const box = boxOf(accent);
            const body = [...signsOf(g).filter((x) => x !== accent), ...voice.beams].map(boxOf).filter((o) => across(o, box) > 0);
            const under = Math.max(...body.map((o) => o.y + o.height)) + 3;
            if (voices.length < 2) {
              let to = Math.max(under, frame.y + frame.height + 3);
              const taken = () => slurs.some((x) => runsThrough(x, { x: box.x - 1, y: to - 1, width: box.width + 2, height: box.height + 2 }));
              while (to < box.y && taken()) to++;
              if (to < box.y - 1) move(accent, 0, to - box.y);
              continue;
            }
            const near = others.map(boxOf).filter((o) => across(o, box) > 0.5);
            if (!near.some((o) => along(o, box) > 0.5)) continue;
            near.push(...names.filter((o) => across(o, box) > 0.5));
            const lies = (y) => near.reduce((sum, o) => sum + Math.max(0, along(o, Object.assign({}, box, { y })) + 1), 0);
            const over = Math.min(...body.map((o) => o.y)) - 3 - box.height;
            const last = order === voices.length - 1;
            const to = lies(over) === lies(under) ? (last ? under : over) : lies(over) < lies(under) ? over : under;
            if (lies(to) < lies(box.y)) move(accent, 0, to - box.y);
          }
        }
      });
    }
  }

  /** An ornament or an accent, which abcjs centers over its note or under it, makes way for the note's accidental. */
  function settleOrnaments(line) {
    for (const x of line.group.querySelectorAll('.abcjs-note [data-name^="scripts."]')) {
      const box = boxOf(x);
      const signs = [...x.closest('.abcjs-note').querySelectorAll('[data-name^="accidentals."]')].map(boxOf).filter((b) => along(b, box) > -1);
      const by = Math.max(...signs.map((b) => b.x + b.width + 1.2 - box.x));
      if (by > 0 && by < 5) move(x, by, 0);
    }
  }

  // The places of the signs for rests on the staff, in steps: in its middle, and what they are moved by from there, so that
  // they keep their place between the lines.
  const MIDDLE = 7;
  const FAR = 8;

  /**
   * A rest among several voices stands in the middle of the staff, and as far from there as the notes of the others at its
   * moment ask for: under those of the voices above it, over those of the voices below. abcjs looks at the first and the
   * last voice only, and takes names and finger numbers for a part of the note. Where there is no room between the notes,
   * the rest stands beside them. A half or a whole rest outside the staff gets the line that it needs.
   */
  function settleRests(line) {
    const bars = [...line.group.querySelectorAll('.abcjs-bar path')];
    for (const { voices, frame } of line.staves) {
      if (voices.length < 2) continue;
      const rests = voices.flatMap((voice, order) => voice.rests.map((x) => {
        const sign = x.children.find((c) => /^rests\./.test(c.name));
        const path = sign && x.elemset[0].querySelector('[data-name^="rests."]');
        if (!path) return null;
        const dot = x.children.find((c) => c.name === 'dots.dot');
        const dotted = dot && x.elemset[0].querySelector('[data-name="dots.dot"]');
        const box = boxOf(path);
        if (dotted) box.width = Math.max(box.width, boxOf(dotted).x + boxOf(dotted).width - box.x);
        return { order, group: x.elemset[0], path, name: sign.name, pitch: sign.pitch, home: x.abcelem.averagepitch, box, dotted, dotPitch: dot && dot.pitch };
      }).filter(Boolean));
      if (!rests.length) continue;
      const solid = voices.flatMap((voice, order) => [...voice.notes.flatMap(signsOf), ...voice.beams].map((x) => ({ order, box: boxOf(x) })));
      const barBoxes = bars.map(boxOf);
      for (const rest of rests) {
        const at = (pitch, x) => ({ x, y: rest.box.y + (rest.pitch - pitch) * STEP, width: rest.box.width, height: rest.box.height });
        const beside = (o) => across(o.box, rest.box) > -1.5;
        const rivals = rests.filter((o) => o.order !== rest.order && beside(o));
        const near = solid.filter((o) => o.order !== rest.order && beside(o)).concat(rivals.map((o) => ({ order: o.order, box: o.placed || o.box })));
        const whole = rest.name === 'rests.whole';
        // Two rests at one moment keep to their sides, as abcjs has them; a whole one hangs from a line of the staff.
        const start = rivals.length ? (whole && rest.home > MIDDLE ? rest.home - 2 : rest.home) : MIDDLE;
        /** The room between the rest and what it has to keep clear of on that side. */
        const room = (box) => near.reduce((least, o) => Math.min(least, o.order < rest.order ? box.y - o.box.y - o.box.height : o.box.y - box.y - box.height), Infinity);
        const places = [];
        for (let by = -2 * FAR; by <= 2 * FAR; by += 2) {
          const box = at(start + by, rest.box.x);
          const gap = room(box);
          const cost = 0.1 * Math.abs(by) + (gap >= 4 ? 0 : gap >= 1 ? (4 - gap) * 0.2 : 0.6 + Math.min(1 - gap, 30) * 0.4);
          places.push({ box, gap, cost, pitch: start + by });
        }
        let best = places.reduce((p, q) => (q.cost < p.cost ? q : p));
        if (best.gap < 0.5) {
          // No room in this column: beside the notes, first to their right, where nothing else stands.
          const others = [...solid.map((o) => o.box), ...barBoxes, ...rests.filter((o) => o !== rest).map((o) => o.placed || o.box)];
          const met = near.filter((o) => along(o.box, best.box) > -1).map((o) => o.box);
          const sides = met.length ? [Math.max(...met.map((b) => b.x + b.width)) + 2.5, Math.min(...met.map((b) => b.x)) - 2.5 - rest.box.width] : [];
          for (const x of sides) {
            const free = [0, 2, -2, 4, -4].map((by) => ({ pitch: best.pitch + by, box: at(best.pitch + by, x) })).find((p) => !others.some((o) => meet(o, p.box, -1)));
            if (free) { best = free; break; }
          }
        }
        rest.placed = best.box;
        if (Math.abs(best.box.x - rest.box.x) > 0.1 || Math.abs(best.box.y - rest.box.y) > 0.1) move(rest.group, best.box.x - rest.box.x, best.box.y - rest.box.y);
        // abcjs moves the dot of a rest by itself.
        if (rest.dotted && rest.dotPitch !== rest.pitch) move(rest.dotted, 0, (rest.dotPitch - rest.pitch) * STEP);
        if (whole || rest.name === 'rests.half') {
          const y = whole ? best.box.y : best.box.y + best.box.height;
          if (y < frame.y - 2 || y > frame.y + frame.height + 2) addLedger(rest.group, rest.box.x - 3, whole ? rest.box.y : rest.box.y + rest.box.height, rest.box.width + 6);
        }
      }
    }
  }

  function addLedger(group, x, y, width) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    line.setAttribute('d', 'M ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' h ' + width.toFixed(2));
    line.setAttribute('stroke', 'currentColor');
    line.setAttribute('stroke-width', '0.7');
    line.setAttribute('class', 'abcjs-ledger');
    group.appendChild(line);
  }

  // ------------------------------------------------------------------ the numbers of tuplets, dynamics

  const beamEnds = new WeakMap();

  /** The upper and the lower edge of a beam at some x: its path has four corners. */
  function beamAt(path, x) {
    let ends = beamEnds.get(path);
    if (!ends) {
      const c = numbersIn(path);
      const points = c.length < 8 ? [] : [0, 2, 4, 6].map((i) => [c[i], c[i + 1]]).sort((p, q) => p[0] - q[0]);
      beamEnds.set(path, ends = !points.length ? [] : [points.slice(0, 2), points.slice(2)].map((p) => ({ x: p[0][0], top: Math.min(p[0][1], p[1][1]), bottom: Math.max(p[0][1], p[1][1]) })));
    }
    const [left, right] = ends;
    if (!left || x < left.x || x > right.x) return null;
    const k = (x - left.x) / ((right.x - left.x) || 1);
    return { top: left.top + (right.top - left.top) * k, bottom: left.bottom + (right.bottom - left.bottom) * k };
  }

  /** The box of the digits in a text: that of the text itself has room for letters over and under them. */
  const digitsOf = (text) => { const b = text.getBBox(); return { x: b.x, y: b.y + b.height * 0.2, width: b.width, height: b.height * 0.62 }; };

  /**
   * The number and the bracket of a tuplet stand clear of its beam: abcjs reckons with the beam's middle, not with its low
   * end. Where voices share a staff, a beam shows well enough what belongs together, and a bracket would only run through
   * the notes of the other voices.
   */
  function settleTuplets(line) {
    const shared = new Set(line.staves.filter((s) => s.voices.length > 1).flatMap((s) => s.voices.map((v) => v.name)));
    for (const g of line.group.querySelectorAll('.abcjs-triplet')) {
      const text = g.querySelector('text');
      const voice = /abcjs-v\d+/.exec(g.getAttribute('class') || '');
      if (!text || !voice) continue;
      const number = digitsOf(text);
      const beams = [...line.group.querySelectorAll('.abcjs-beam-elem.' + voice[0])];
      let bracket = g.querySelector('path');
      if (bracket && shared.has(voice[0]) && beams.some((b) => beamAt(b, number.x + number.width / 2))) {
        bracket.remove();
        bracket = null;
      }
      // The sign at some places from left to right: [x, top, bottom]. The bracket lies along the beam, its ends stand up to it.
      const sign = [0, 0.5, 1].map((k) => [number.x + number.width * k, number.y, number.y + number.height]);
      if (bracket) {
        const [x1, y1, , end1, x2, y2, , end2] = numbersIn(bracket);
        sign.push([x1, Math.min(y1, end1), Math.max(y1, end1)], [x2, Math.min(y2, end2), Math.max(y2, end2)]);
        for (const k of [0.25, 0.5, 0.75]) sign.push([x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, y1 + (y2 - y1) * k]);
      }
      const pairs = sign.flatMap(([x, top, bottom]) => beams.map((b) => beamAt(b, x)).filter(Boolean).map((beam) => ({ top, bottom, beam })));
      if (!pairs.length) continue;
      const under = pairs.reduce((sum, p) => sum + p.top + p.bottom - p.beam.top - p.beam.bottom, 0) > 0;
      const by = under ? Math.max(0, ...pairs.map((p) => p.beam.bottom + 2 - p.top)) : Math.min(0, ...pairs.map((p) => p.beam.top - 2 - p.bottom));
      if (Math.abs(by) > 0.2) move(g, 0, by);
    }
  }

  /** The two lines of a hairpin, from x1 to x2, with the heights of the upper and the lower one at both ends; null for letters. */
  function hairpinOf(path) {
    const m = /^M (\S+) (\S+) L (\S+) (\S+) M \S+ (\S+) L \S+ (\S+)$/.exec(path.getAttribute('d') || '');
    if (!m) return null;
    const [x1, a1, x2, a2, b1, b2] = m.slice(1).map(Number);
    return { x1, x2, a1, a2, b1, b2 };
  }

  /**
   * A hairpin that has begun in the line before goes on with the first note, not at the edge of the page, and none runs
   * through the letters of a dynamic. The letters go down where an accent reaches into them.
   */
  function settleHairpins(line) {
    const signs = [...line.group.querySelectorAll('.abcjs-dynamics')];
    const accents = [...line.group.querySelectorAll(ACCENTS)].map(boxOf);
    const letters = signs.filter((x) => !hairpinOf(x)).map((x) => {
      const box = boxOf(x);
      const by = Math.max(...accents.filter((a) => meet(a, box, 0.5)).map((a) => a.y + a.height + 1 - box.y));
      if (!(by > 0 && by < 9)) return box;
      move(x, 0, by);
      return Object.assign(box, { y: box.y + by });
    });
    for (const path of signs) {
      const h = hairpinOf(path);
      if (!h) continue;
      let { x1, x2, a1, b1 } = h;
      if (x1 < line.from - 1) {
        // It ends with the first note already: nothing of it is left for this line.
        if (x2 < line.from + 6) { path.remove(); continue; }
        const k = (line.from - x1) / (x2 - x1);
        [x1, a1, b1] = [line.from, a1 + (h.a2 - a1) * k, b1 + (h.b2 - b1) * k];
      }
      const box = { y: Math.min(h.a1, h.a2), height: Math.max(h.b1, h.b2) - Math.min(h.a1, h.a2) };
      for (const l of letters) {
        if (along(l, box) <= 0 || across(l, { x: x1, width: x2 - x1 }) <= 0) continue;
        if (l.x + l.width / 2 < (x1 + x2) / 2) x1 = Math.max(x1, Math.min(l.x + l.width + 3, x2 - 6));
        else x2 = Math.min(x2, Math.max(l.x - 3, x1 + 6));
      }
      if (x1 === h.x1 && x2 === h.x2) continue;
      const to = (...c) => c.map((n) => Number(n.toFixed(2))).join(' ');
      path.setAttribute('d', 'M ' + to(x1, a1) + ' L ' + to(x2, h.a2) + ' M ' + to(x1, b1) + ' L ' + to(x2, h.b2));
      outlines.delete(path);
    }
  }

  /** Dynamics under a line go between its staff and the names: under the names they would seem to belong to the next line. */
  function settleDynamics(line) {
    const last = line.frames[line.frames.length - 1];
    const names = line.names.filter((n) => n.y > last.y + last.height);
    if (!names.length) return;
    const top = Math.min(...names.map((n) => n.y)) - 12; // the height of the letters
    const marks = [...line.group.querySelectorAll('.abcjs-dynamics')].map((x) => ({ x, box: boxOf(x) })).filter((m) => m.box.y > top);
    if (!marks.length) return;
    const from = Math.min(...marks.map((m) => m.box.y));
    const to = Math.max(...marks.map((m) => m.box.y + m.box.height));
    for (const m of marks) move(m.x, 0, top - from);
    for (const n of names) {
      n.y += to - from + 6;
      n.t.setAttribute('y', n.y.toFixed(2));
    }
  }

  /** The upright ends of an ending's bracket stop over the names, or some would run through one. */
  function settleEndings(line) {
    const names = line.names.map(boxOfName);
    for (const path of line.group.querySelectorAll('.abcjs-ending path')) {
      path.setAttribute('d', path.getAttribute('d').replace(/M (\S+) (\S+) L \1 (\S+)/g, (whole, x, from, to) => {
        const end = { x: x - 2, y: Number(from), width: 4, height: to - from };
        const met = names.filter((n) => meet(n, end, 0));
        return met.length ? 'M ' + x + ' ' + from + ' L ' + x + ' ' + Math.max(end.y + 3, Math.min(...met.map((n) => n.y)) - 1).toFixed(2) : whole;
      }));
    }
  }

  /** Syllables that stand too close to each other move aside: a word ends with a space, within a word the hyphen is enough. */
  function settleWords(line) {
    const words = [...line.group.querySelectorAll('.abcjs-lyric')].filter((t) => t.textContent.trim())
      .map((t) => ({ t, x: Number(t.getAttribute('x')), by: 0, verses: [...t.children].map((v) => ({ text: v.textContent.trim(), width: v.getComputedTextLength() })) }))
      .sort((p, q) => p.x - q.x);
    if (!words.length) return;
    const wide = (w) => Math.max(...w.verses.map((v) => v.width));
    const frame = line.frames[0];
    for (const w of words) w.room = Math.max(0, frame.x + frame.width + 6 - w.x - wide(w) / 2);
    moveAside(words.slice(1).map((b, i) => {
      const a = words[i];
      const lines = a.verses.map((v, k) => [v, b.verses[k]]).filter(([p, q]) => p.text && q && q.text)
        .map(([p, q]) => (p.width + q.width) / 2 + (/-$/.test(p.text) ? 1.5 : 4.5) + a.x - b.x);
      return { a, b, short: () => Math.max(...lines) + a.by - b.by };
    }), 0, REACH / 2);
    for (const { t, x, by } of words) if (by) for (const part of [t, ...t.children]) part.setAttribute('x', (x + by).toFixed(2));
  }

  // ------------------------------------------------------------------ finger numbers

  /**
   * A finger number that has no room under the beams of a tuplet goes over them, next to its note as all others: what the
   * tuplet has there, its number and a slur, goes up. Returns the place, x and the y of the feet, or null where the number
   * needs no such room.
   */
  function overBeams(line, voice, x, wide, high) {
    const top = Math.min(...voice.beams.map((b) => beamAt(b, x)).filter(Boolean).map((b) => b.top));
    const y = top - 3;
    const box = { x: x - wide / 2 - 1, width: wide + 2 };
    const numbers = [...line.group.querySelectorAll('.abcjs-triplet.' + voice.name)].filter((g) => g.querySelector('text')).map((g) => ({ g, b: digitsOf(g.querySelector('text')) })).filter(({ b }) => across(b, box) > 0);
    const slurs = [...line.group.querySelectorAll('.abcjs-slur')].map((arc) => ({ arc, ys: pointsOf(arc).filter((p) => p[0] > box.x && p[0] < box.x + box.width && p[1] < top).map((p) => p[1]) })).filter(({ ys }) => ys.length);
    const by = Math.max(...numbers.map(({ g, b }) => b.y + movedBy(g)[1] + b.height), ...slurs.flatMap(({ ys }) => ys)) + 1.5 - (y - high);
    if (!(by > 0 && by <= FINGER_ROOM)) return null;
    for (const { g } of numbers) move(g, 0, -by);
    for (const { arc } of slurs) {
      arc.setAttribute('d', arc.getAttribute('d').replace(/(-?[\d.]+)([\s,]+)(-?[\d.]+)/g, (pair, px, between, py) => px + between + (py - by).toFixed(2)));
      outlines.delete(arc);
      arcs.delete(arc);
    }
    return [x, y];
  }

  /**
   * abcjs draws a finger number as it draws a name, and always over the staff. Here it gets a class of its own (bf-finger),
   * so that it can look like one. Where voices share a staff, the numbers of a lower one would lie on those of the voice
   * above it: they go under their note, beside its stem, or, where that place is taken, to one of the note's sides. All
   * others stay unless they lie on something.
   */
  function settleFingers(el, lines) {
    const fingers = [...el.querySelectorAll('.abcjs-annotation')].filter((t) => /^[1-5]$/.test(t.textContent.trim()));
    if (!fingers.length) return;
    for (const t of fingers) t.classList.replace('abcjs-annotation', 'bf-finger');
    const notes = new Map();
    for (const t of fingers) {
      const note = t.closest('.abcjs-note');
      if (!note) continue;
      if (!notes.has(note)) notes.set(note, []);
      notes.get(note).push(t);
    }
    // A digit is about 0.72 of the letters' size high; the box that the browser gives a text is far higher.
    const high = 0.72 * parseFloat(getComputedStyle(fingers[0]).fontSize);
    const wide = Math.max(...fingers.map((t) => t.getComputedTextLength()));
    const step = high + 2;
    const overlap = (p, q) => Math.max(0, across(p, q)) * Math.max(0, along(p, q));
    const page = el.querySelector('svg').viewBox.baseVal;
    const signs = (line) => [...line.group.querySelectorAll('.abcjs-note path:not(.abcjs-ledger), .abcjs-rest path, .abcjs-bar path, .abcjs-staff-extra path, .abcjs-triplet path, .abcjs-dynamics')].map(boxOf);
    // Moved only when all places are known: each box that is asked for after a change has the browser lay out everything anew.
    const moves = [];
    lines.forEach((line, i) => {
      const mine = line.staves.flatMap(({ voices, roomy }) => voices.flatMap((voice, order) => voice.notes.filter((g) => notes.has(g)).map((g) => {
        const digits = notes.get(g);
        const own = roomy && !order && digits.length === 1 && voice.crowded.includes(g);
        return { g, above: !order, digits, over: own ? overBeams(line, voice, Number(digits[0].getAttribute('x')), wide, high) : null };
      })));
      if (!mine.length) return;
      const taken = signs(line).concat(line.names.map(boxOfName));
      const beams = [...line.group.querySelectorAll('.abcjs-beam-elem')];
      for (const t of line.group.querySelectorAll('.abcjs-triplet text')) {
        const [dx, dy] = movedBy(t.closest('.abcjs-triplet'));
        const b = digitsOf(t);
        taken.push({ x: b.x + dx, y: b.y + dy, width: b.width, height: b.height });
      }
      // The notes of the next line, and the end of the page, which cuts off what goes beyond it.
      if (lines[i + 1]) taken.push(...lines[i + 1].staves[0].voices.flatMap((voice) => voice.notes.flatMap(signsOf)).map(boxOf));
      else taken.push({ x: page.x, y: page.y + page.height - 1, width: page.width, height: 1000 });
      for (const { g, above, digits, over: free } of mine.sort((p, q) => q.above - p.above)) {
        const heads = [...g.querySelectorAll('.abcjs-notehead')].map(boxOf);
        if (!heads.length) continue;
        const low = heads.reduce((p, q) => (q.y > p.y ? q : p));
        const top = heads.reduce((p, q) => (q.y < p.y ? q : p));
        const body = [...g.querySelectorAll('path:not(.abcjs-ledger)')].map(boxOf);
        const left = Math.min(...body.map((b) => b.x)) - 2 - wide / 2;
        const right = Math.max(...body.map((b) => b.x + b.width)) + 3 + wide / 2;
        const center = low.x + low.width / 2;
        const n = digits.length;
        // The y of a stack is that of its topmost digit's feet.
        const middle = (top.y + low.y + low.height) / 2 - ((n - 1) * step) / 2 + high / 2;
        const over = (y) => y - 3 - (n - 1) * step;
        const places = free ? [free] : above
          ? [[Number(digits[0].getAttribute('x')), Math.min(...digits.map((t) => Number(t.getAttribute('y'))))], [center, over(Math.min(...body.map((b) => b.y)))], [center - 1.5, over(top.y)], [left, middle], [right, middle]]
          : [[center + (body.length > heads.length ? 1.5 : 0), low.y + low.height + 2 + high], [left, middle], [right, middle], [center, Math.max(...body.map((b) => b.y + b.height)) + 3 + high]];
        let best = null;
        places.forEach(([x, y], k) => {
          const box = { x: x - wide / 2, y: y - high, width: wide, height: high + (n - 1) * step };
          // What it only touches counts as well: a digit beside a stem reads like a part of the note.
          const seen = { x: box.x - 1, y: box.y, width: wide + 2, height: box.height };
          // A slanted beam is where it passes the digit, its box is far higher.
          const crossed = beams.map((b) => beamAt(b, x)).filter(Boolean).map((b) => ({ x: seen.x, y: b.top, width: seen.width, height: b.bottom - b.top }));
          const cost = taken.concat(crossed).reduce((sum, t) => sum + overlap(seen, t), 0) + k;
          if (!best || cost < best.cost) best = { x, y, box, cost, stays: above && !k && !free };
        });
        taken.push(best.box);
        // The first number belongs to the lowest note.
        if (!best.stays) digits.slice().reverse().forEach((t, k) => moves.push([t, best.x, best.y + k * step]));
      }
    });
    for (const [t, x, y] of moves) {
      t.setAttribute('y', y.toFixed(2));
      for (const part of [t, ...t.children]) part.setAttribute('x', x.toFixed(2));
    }
  }

  /**
   * abcjs places slurs and ties without looking at names and numbers, so some run through them. The arcs go behind the
   * rest of their line, and a patch in the page's colour (see app.css) covers them under a name, a finger or the number of
   * a tuplet.
   */
  function clearNames(el) {
    for (const line of el.querySelectorAll('.abcjs-staff-wrapper')) {
      const slurs = [...line.querySelectorAll('.abcjs-slur, .abcjs-tie')];
      if (!slurs.length) continue;
      const front = [...line.children].find((x) => !slurs.includes(x));
      for (const arc of slurs) line.insertBefore(arc, front);
      const covered = (b) => slurs.some((arc) => meet(boxOf(arc), b, 0) && runsThrough(arc, b));
      const patches = [];
      for (const text of line.querySelectorAll('.abcjs-annotation, .bf-finger, .abcjs-triplet text')) {
        const b = text.getBBox();
        // The letters fill about two thirds of the box's height; more than that would cut arcs that only pass by.
        const letters = { x: b.x - 1, y: b.y + movedBy(text.parentNode)[1] + b.height * 0.2, width: b.width + 2, height: b.height * 0.66 };
        if (covered(letters)) patches.push(letters);
      }
      for (const arc of slurs) patches.push(...crumbsOf(arc, patches));
      for (const p of patches) {
        const patch = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        for (const k of Object.keys(p)) patch.setAttribute(k, p[k].toFixed(2));
        patch.setAttribute('fill', 'none');
        patch.setAttribute('stroke', 'none');
        patch.setAttribute('class', 'bf-under-name');
        line.insertBefore(patch, front);
      }
    }
  }

  // So long is the least piece of an arc that still reads as one: shorter, it is taken for a dash or a dot.
  const CRUMB = 10;

  /** Patches for the short pieces that are left of an arc between its other patches, as long as enough of it stays to be seen. */
  function crumbsOf(arc, patches) {
    const over = patches.filter((p) => meet(boxOf(arc), p, 0)).sort((p, q) => p.x - q.x);
    if (!over.length) return [];
    const points = pointsOf(arc);
    const pieces = [[]];
    // One of the two ways along its outline.
    for (const [x, y] of points.slice(0, points.length / 2)) {
      if (over.some((p) => x > p.x && x < p.x + p.width && y > p.y && y < p.y + p.height)) pieces.push([]);
      else pieces[pieces.length - 1].push([x, y]);
    }
    const long = (piece) => (piece.length ? piece[piece.length - 1][0] - piece[0][0] : 0);
    if (!pieces.some((x) => long(x) > 2 * CRUMB)) return [];
    const found = pieces.filter((x) => x.length && long(x) < CRUMB).map((piece) => {
      const [xs, ys] = [piece.map((p) => p[0]), piece.map((p) => p[1])];
      return { left: Math.min(...xs) - 3, right: Math.max(...xs) + 3, top: Math.min(...ys) - 2, bottom: Math.max(...ys) + 2 };
    });
    // The points stand 3 units from each other: what is left between two patches may lie between two points.
    over.slice(1).forEach((q, i) => {
      const p = over[i];
      if (q.x > p.x + p.width && q.x < p.x + p.width + 3) found.push({ left: p.x + p.width - 0.5, right: q.x + 0.5, top: Math.min(p.y, q.y), bottom: Math.max(p.y + p.height, q.y + q.height) });
    });
    return found.map((f) => ({ x: f.left, y: f.top, width: f.right - f.left, height: f.bottom - f.top }));
  }

  // ------------------------------------------------------------------ from line to line

  const CLEAR = 10; // from the lowest signs of a line to the names under them, which belong to the next one

  /** How much room is missing between the signs of a line and the names of the next one right under them. */
  function lacking(line, next) {
    const last = line.frames[line.frames.length - 1];
    const low = (b) => b.y + b.height > last.y + last.height;
    const signs = [...line.group.querySelectorAll('.abcjs-note path:not(.abcjs-ledger), .abcjs-rest path, .abcjs-dynamics, .abcjs-triplet path')].map(boxOf).concat(line.names.map(boxOfName)).filter(low);
    const beams = [...line.group.querySelectorAll('.abcjs-beam-elem')].filter((x) => low(boxOf(x)));
    const slurs = [...line.group.querySelectorAll('.abcjs-slur, .abcjs-tie')].filter((x) => low(boxOf(x)));
    return Math.max(0, ...next.names.filter((n) => n.y < next.frames[0].y).map((n) => {
      const name = boxOfName(n);
      const over = signs.filter((b) => across(b, name) > -3).map((b) => b.y + b.height);
      for (const x of beams) for (const k of [0, 0.5, 1]) { const at = beamAt(x, name.x + name.width * k); if (at) over.push(at.bottom); }
      // A slur may come nearer: nobody takes the name for one of its notes.
      for (const arc of slurs) for (const [x, y] of pointsOf(arc)) if (x > name.x - 2 && x < name.x + name.width + 2) over.push(y - CLEAR + 3);
      return Math.max(...over) + CLEAR - name.y;
    }));
  }

  /**
   * abcjs sets the lines of music as close as their highest and lowest signs allow. Names right under the notes of the line
   * before would be taken for theirs: there the rest of the page goes down. And it does not count how far a slur hangs
   * down: under the last line it would be cut off with the page.
   */
  function partLines(el, lines) {
    const svg = el.querySelector('svg');
    // Asked for before anything moves.
    const missing = new Map(lines.slice(1).map((line, i) => [line.group, lacking(lines[i], line)]));
    const page = svg.viewBox.baseVal;
    const slurs = [...lines[lines.length - 1].group.querySelectorAll('.abcjs-slur, .abcjs-tie')].map(boxOf);
    const foot = Math.max(0, ...slurs.map((b) => b.y + b.height + 4 - page.y - page.height));
    let down = 0;
    for (const part of svg.children) {
      down += missing.get(part) || 0;
      if (down) move(part, 0, down);
    }
    if (!down && !foot) return;
    // abcjs keeps the page's height in these two places.
    svg.setAttribute('viewBox', [page.x, page.y, page.width, page.height + down + foot].join(' '));
    svg.parentNode.style.paddingBottom = (page.height / page.width) * 100 + '%';
  }

  // ------------------------------------------------------------------ all of it

  /** ABCJS.renderAbc with a readable result; `params` are those of that function. */
  function draw(el, text, params) {
    let parsed = null;
    const afterParsing = (tune) => {
      settleClefs(tune);
      settleBars(tune);
      parsed = tune;
    };
    const options = Object.assign({ add_classes: true, responsive: 'resize', afterParsing }, params);
    const tunes = withRoom(() => withNames(() => parsed, () => ABCJS.renderAbc(el, text, options)));
    hideOldSignatures(el);
    const lines = tunes.flatMap((tune) => linesOf(el, tune));
    for (const line of lines) {
      settleStart(line);
      settleAccents(line);
      settleOrnaments(line);
      settleRests(line);
      settleTuplets(line);
      settleHairpins(line);
      settleDynamics(line);
      settleEndings(line);
      settleWords(line);
    }
    settleFingers(el, lines);
    clearNames(el);
    if (lines.length) partLines(el, lines);
    return tunes;
  }

  BF.engrave = { draw };
})(typeof window !== 'undefined' ? window : globalThis);
