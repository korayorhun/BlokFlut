/*
 * Nota Akışı tests. Open tests/index.html through a local web server (see tests/run.ps1); the report is
 * written to <pre id="out"> and ends with "RESULT: PASS" or "RESULT: FAIL".
 */
(async function () {
  'use strict';
  const BF = window.BF;
  const N = BF.notes;
  const results = [];
  const check = (name, ok, detail) => results.push({ name, ok: !!ok, detail: ok ? '' : detail || '' });
  const eq = (name, got, want) => {
    const a = JSON.stringify(got);
    const b = JSON.stringify(want);
    check(name, a === b, 'got ' + a + ', want ' + b);
  };
  const near = (name, got, want, tol) => check(name, Math.abs(got - want) <= tol, 'got ' + got + ', want ' + want + ' ±' + tol);
  const out = document.getElementById('out');
  // ?only=<pattern> runs the groups whose names match, so that several browsers can share the work.
  const only = new URLSearchParams(location.search).get('only');
  const wanted = only ? new RegExp(only) : null;
  async function test(group, fn) {
    if (wanted && !wanted.test(group)) return;
    // Progress stays visible if a group never finishes (the runner then shows where it stopped).
    const failedSoFar = results.filter((r) => !r.ok).map((r) => 'FAIL ' + r.name + '\n     ' + r.detail);
    out.textContent = ['running… ' + group + ' (' + results.length + ' checks so far)'].concat(failedSoFar).join('\n');
    try { await fn(); } catch (e) { check(group + ': threw', false, e && e.stack || String(e)); }
  }
  const I = BF.instruments;
  const izmir = BF.library.songs.find((s) => s.id === 'izmir-marsi').abc;
  const noteMidis = (tl) => tl.events.filter((e) => e.kind === 'note').map((e) => e.midi);
  /** The same with everything that starts together. */
  const soundsOf = (tl) => tl.events.filter((e) => e.kind === 'note').map((e) => (e.notes ? e.notes.map((n) => n.midi) : [e.midi]));
  /** The steps of an instrument's course, as against its own pieces. */
  const isLesson = (s) => s.group === 'Adım adım';
  /** What the grace notes in front of every played note sound. */
  const graceMidis = (tl) => tl.events.filter((e) => e.kind === 'note')
    .map((e) => ((tl.tune.getElementFromChar(e.startChar) || {}).midiGraceNotePitches || []).map((p) => p.pitch));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /**
   * One round of waiting for something that takes real time. The headless runner uses virtual time, which jumps to its
   * end when no timer is pending; short timers plus a little real work per round keep the page alive and give the rest
   * of the browser real time to finish. What is not done after 3000 rounds waits for the network: the clock of the page
   * must not run ahead of it, so each round then takes longer.
   */
  async function realTime(i) {
    let x = 0;
    for (let k = 0; k < (i < 3000 ? 3e5 : 3e6); k++) x += Math.sqrt(k);
    await wait(x < 0 ? 1 : 5);
  }

  /**
   * Awaits work done off the main thread (offline audio rendering). A second of the recorder's sound takes 50 to 60
   * rounds, and near 200 with eight browsers at work; a busy computer once took more than 400.
   */
  async function settle(promise, rounds = 3000) {
    let done = false;
    let value;
    let error;
    promise.then((v) => { done = true; value = v; }, (e) => { done = true; error = e; });
    for (let i = 0; !done; i++) {
      if (i >= rounds) throw new Error('settle: gave up waiting after ' + rounds + ' rounds');
      await realTime(i);
    }
    if (error) throw error;
    return value;
  }

  /**
   * Waits for what follows an event that the browser sends in its own time, such as a new address or a crossed media
   * query: on a busy computer the page's clock is past any fixed wait before the event comes. Gives up without an
   * error, so that the check after it tells what it found instead.
   */
  async function waitFor(ready, rounds = 6000) {
    for (let i = 0; i < rounds && !ready(); i++) await realTime(i);
  }

  // ------------------------------------------------------------------ notes
  await test('notes', () => {
    eq('notes: G#4 written as Sol♯', N.noteName(68, 4), 'Sol♯');
    eq('notes: Ab4 written as La♭', N.noteName(68, 5), 'La♭');
    eq('notes: default sharp spelling', N.noteName(70), 'La♯');
    eq('notes: flat spelling', N.noteName(70, null, true), 'Si♭');
    eq('notes: sci names', [N.sciName(60), N.sciName(69), N.sciName(72), N.sciName(91)], ['C4', 'A4', 'C5', 'G6']);
    eq('notes: Cb5 octave', N.sciName(71, 0), 'C♭5');
    const keys = Object.keys(N.FINGERINGS).map(Number);
    eq('notes: fingering table covers F4–G6', [Math.min(...keys), Math.max(...keys), keys.length], [65, 91, 27]);
    check('notes: fingering strings are well formed', keys.every((k) => /^[xoh]{8}$/.test(N.FINGERINGS[k])), 'bad string');
    eq('notes: A4 fingering', N.fingering(69), 'xxxxxxoo');
    eq('notes: A5 needs a pinched thumb', N.fingering(81)[0], 'h');
    check('notes: out-of-range tip', /kalın/.test(N.tips(60)[0]), N.tips(60)[0]);
  });

  // ------------------------------------------------------------------ score
  let izmirTl = null;
  await test('score', () => {
    const tl = BF.score.parse(izmir);
    izmirTl = tl;
    const midis = noteMidis(tl);
    // İzmir Marşı from Mehmet Ali Bey's clarinet part, in the order the band plays it: intro, first strain
    // twice, second strain twice, two bars rest, trio twice, D section, trio, intro, first strain twice,
    // second strain twice. Repeats are played out, so measures count every bar as it sounds.
    eq('score: İzmir note count', midis.length, 716);
    eq('score: İzmir measures', tl.measures.length, 174);
    near('score: İzmir length in whole notes', tl.endW, 87, 1e-6);
    eq('score: İzmir range', tl.range, { min: 66, max: 84 });
    const first = tl.events[0];
    eq('score: the intro opens on G5', [first.kind, first.midi, first.letter, first.measure], ['note', 79, 4, 1]);
    eq('score: tempo', [tl.info.bpm, tl.info.beatW], [114, 0.25]);
    near('score: ms per whole', tl.info.msPerWhole, 60000 / 114 / 0.25, 1e-6);
    const spelled = (midi, name) => {
      const xs = tl.events.filter((e) => e.kind === 'note' && e.midi === midi);
      check('score: ' + name + ' spelled', xs.length > 0 && xs.every((e) => N.noteName(e.midi, e.letter) === name), JSON.stringify(xs.map((e) => e.letter)));
    };
    spelled(66, 'Fa♯');
    spelled(70, 'Si♭');
    spelled(73, 'Do♯');
    spelled(75, 'Mi♭');
    spelled(82, 'Si♭');
    spelled(84, 'Do');
    eq('score: beats', [tl.beatW, tl.beatsPerMeasure, tl.pickupW], [0.25, 2, 0]);
    near('score: first strain repeats from bar 23', tl.measures[22].startW, 22 * 0.5, 1e-9);
    eq('score: best octave for C3–C4', BF.score.bestOctave([48, 52, 55, 60]), 2);
    eq('score: best octave keeps İzmir', BF.score.bestOctave(midis), 0);

    const p0 = BF.score.prepare(izmir, {});
    eq('prepare: no shift for İzmir', [p0.shift, p0.autoOctave], [0, 0]);
    check('prepare: names inserted', p0.text.includes('"^Re"d') && p0.text.includes('"^Fa♯"^F') && p0.text.includes('"^Do♯"^c'), p0.text.slice(0, 300));
    check('prepare: header fields hidden', !/^T:/m.test(p0.text) && !/^Q:/m.test(p0.text) && /^K:Gm/m.test(p0.text), p0.text.slice(0, 200));
    const sung = 'X:1\nT:Şarkı\nM:4/4\nL:1/4\nK:C\nC D E F | G4 |]\nw: Do re mi fa sol\n';
    check('prepare: lyrics kept', /^w:/m.test(BF.score.prepare(sung, {}).text), 'no w: line');
    const p1 = BF.score.prepare(izmir, { transpose: -12 });
    eq('prepare: octave down is undone by auto octave', [p1.shift, p1.autoOctave], [0, 1]);
    const p2 = BF.score.prepare(izmir, { transpose: 5 });
    eq('prepare: +5 semitones', [p2.shift, p2.range, p2.info.key], [5, { min: 71, max: 89 }, 'Cm']);
    // abcjs 6.7.3 cuts text out behind a grace note that carries an accidental when it transposes, even the note
    // after it; prepare moves the grace groups itself.
    const graced = "X:1\nM:4/4\nL:1/8\nK:Gm\n{de^f}g4 ^f3e | {^f}g8 | z2 {=b^c'}!sfz!.d'2 {^c'}d'2 =b{b}a | ({/ab}c'2 b2) (3{^f}gab \"Gm\"{=e}f2 |]\n";
    const gl = BF.score.parse(graced);
    const up = (xs, n) => xs.map((x) => x.map((m) => m + n));
    for (const n of [2, -1, 5, -12]) {
      const g = BF.score.parse(BF.score.prepare(graced, { transpose: n, autoOctave: false, names: false }).text);
      eq('prepare: notes behind grace notes survive moving by ' + n, noteMidis(g), noteMidis(gl).map((m) => m + n));
      eq('prepare: grace notes move by ' + n, graceMidis(g), up(graceMidis(gl), n));
    }
    const pg = BF.score.prepare(graced, { transpose: 2, autoOctave: false, names: false });
    eq('prepare: grace notes keep their spelling', ['{ef^g}a4', '{^g}a8', "{^c'^d'}!sfz!.e'2", "({/bc'}d'2", '(3{^g}ab', '"Am"{^f}g2'].filter((x) => !pg.text.includes(x)), []);
    eq('prepare: transposed İzmir keeps its notes', noteMidis(BF.score.parse(p2.text.replace(/"\^[^"]*"/g, ''))).length, midis.length);
    // abcjs 6.7.3 also spells moved notes for the new key alone: "=b" after "_b" in one bar became a plain c',
    // which then inherited the natural of the first note; prepare writes the sharp out.
    const carried = "X:1\nM:4/4\nL:1/8\nK:C\n_b2 a2 =b c'2 b |]\n";
    const pc = BF.score.prepare(carried, { transpose: 2, autoOctave: false, names: false });
    eq('prepare: accidentals carried through a bar survive transposing', noteMidis(BF.score.parse(pc.text)), [84, 83, 85, 86, 85]);
    eq('score: a modal key keeps its mode', [BF.score.parse('X:1\nK:D phr\nD E F G |]\n').info.key, BF.score.parse(izmir).info.key], ['Dphr', 'Gm']);
    const p3 = BF.score.prepare(izmir, { transpose: -12, autoOctave: false });
    eq('prepare: manual octave kept without auto', [p3.shift, p3.range.min], [-12, 54]);
    check('prepare: names off', !BF.score.prepare(izmir, { names: false }).text.includes('"^'), 'annotation found');

    const tlr = BF.score.render(document.getElementById('paper'), p0.text, { width: 900 });
    eq('render: same notes as parse', noteMidis(tlr), midis);
    // Repeated bars are drawn once, so labels match the written notes, not the 716 played ones.
    const written = new Set(tlr.events.filter((e) => e.kind === 'note').map((e) => e.startChar)).size;
    eq('render: one label per written note', [document.querySelectorAll('#paper .abcjs-annotation').length, written], [455, 455]);
    check('render: every event has SVG elements', tlr.events.every((e) => e.els.length > 0), 'missing els');
    check('render: element lookup', tlr.events.every((e) => e.els.every((x) => tlr.byElement.has(x))), String(tlr.byElement.size));
    const lyricPaper = document.createElement('div');
    document.body.appendChild(lyricPaper);
    BF.score.render(lyricPaper, BF.score.prepare(sung, {}).text, { width: 600 });
    eq('render: lyrics drawn', lyricPaper.querySelectorAll('.abcjs-lyric').length, 5);
    lyricPaper.remove();

    // abcjs repeats the signature at every source line after a key change; joinLines leaves it no source lines.
    const keyed = 'X:1\nM:4/4\nL:1/4\nK:C\nc d e f | g a b c\' | % C major\nK:G\ng f e d | c d e f |\\\n[K:D] d e f g | a b c\' d\' |\nd e f g | a b c\' d\' |]\n';
    const joined = BF.score.joinLines(keyed);
    eq('keys: joined text keeps every position', [joined.length, joined.split('\n').length, joined.indexOf("c' d' |]"), joined.includes("[K:G]g f e d")], [keyed.length, 6, keyed.indexOf("c' d' |]"), true]);
    eq('keys: joined text plays the same', noteMidis(BF.score.parse(joined)), noteMidis(BF.score.parse(keyed)));
    const keyPaper = document.createElement('div');
    document.body.appendChild(keyPaper);
    const signaturesPerLine = (width) => {
      BF.score.render(keyPaper, BF.score.prepare(keyed, {}).text, { width });
      const shown = [...keyPaper.querySelectorAll('.abcjs-key-signature')].filter((k) => k.style.display !== 'none');
      return [...keyPaper.querySelectorAll('.abcjs-staff-wrapper')].map((line) => shown.filter((k) => line.contains(k)).length);
    };
    eq('keys: two bars a line start with the key in force', signaturesPerLine(500), [0, 1, 1, 1]);
    eq('keys: three bars a line change key inside two lines', signaturesPerLine(600), [1, 2, 1]);
    keyPaper.remove();
    eq('keys: one key, lyrics or voices stay on their lines',
      [izmir, sung, sung.replace('G4', '[K:G] G4'), 'X:1\nK:C\nV:1\nc4 |\nK:G\nd4 |\nV:2\nC4 | D4 |]\n'].map((x) => BF.score.joinLines(x) === x), [true, true, true, true]);

    const tie = BF.score.parse('X:1\nM:4/4\nL:1/4\nK:C\nc2- c2 | z2 d2 |]\n');
    eq('score: tie and rest kinds', tie.events.map((e) => e.kind), ['note', 'tie', 'rest', 'note']);
    eq('score: tied note lasts a whole', tie.events[0].durW, 1);
    eq('score: tie continuation keeps the pitch', tie.events[1].midi, 72);
    const rep = BF.score.parse('X:1\nM:3/4\nL:1/4\nK:C\nG |: c d e | f2 g |1 e3 :|2 c3 |]\n');
    eq('score: repeats unrolled', noteMidis(rep), [67, 72, 74, 76, 77, 79, 76, 72, 74, 76, 77, 79, 72]);
    eq('score: played-order measures', rep.measures.length, 7);
    eq('score: pickup', rep.pickupW, 0.25);
    const TEMPO = "X:1\nM:4/4\nL:1/4\nQ:1/4=100\nK:C\nc d e f | [Q:1/4=60] g a b c' |\nQ:1/4=200\nd' c' b a |]\n";
    const tt = BF.score.parse(TEMPO);
    eq('score: tempo changes inside the tune keep note values', [tt.endW, tt.events[4].startW, tt.events[8].startW, tt.info.bpm], [3, 1, 2, 100]);
    // abcjs counts the blanks after a bar line as part of the next note, so the label may sit before them.
    check('score: labels still land on their notes', /"\^Sol"\s*g /.test(BF.score.prepare(TEMPO, {}).text), BF.score.prepare(TEMPO, {}).text);
  });

  // ------------------------------------------------------------------ library
  /** Note names with a visible piece of a slur or tie on their letters: one that no patch between the two covers. */
  const struckNames = (el) => [...el.querySelectorAll('.abcjs-staff-wrapper')].flatMap((staff) => {
    const order = [...staff.children];
    const inside = (p, b) => p.x > b.x && p.x < b.x + b.width && p.y > b.y && p.y < b.y + b.height;
    const patches = [...staff.querySelectorAll('.bf-under-name')].map((x) => ({ at: order.indexOf(x), box: x.getBBox() }));
    const names = [...staff.querySelectorAll('.abcjs-annotation')].map((x) => {
      const b = x.getBBox();
      return { text: x.textContent, at: order.indexOf(x.closest('.abcjs-note')), box: { x: b.x, y: b.y + b.height * 0.3, width: b.width, height: b.height * 0.5 } };
    });
    const struck = new Set();
    for (const arc of staff.querySelectorAll('.abcjs-slur, .abcjs-tie')) {
      const r = arc.getBBox();
      const near = names.filter((n) => n.box.x < r.x + r.width && r.x < n.box.x + n.box.width && n.box.y < r.y + r.height && r.y < n.box.y + n.box.height);
      for (let k = 0, end = near.length ? arc.getTotalLength() : -1; k <= end; k += 2) {
        const p = arc.getPointAtLength(k);
        for (const n of near) {
          if (inside(p, n.box) && !patches.some((c) => c.at > order.indexOf(arc) && c.at < n.at && inside(p, c.box))) struck.add(n);
        }
      }
    }
    return [...struck].map((n) => n.text);
  });

  await test('names and slurs', () => {
    const paper = document.createElement('div');
    document.body.appendChild(paper);
    BF.score.render(paper, BF.score.prepare('X:1\nM:4/4\nL:1/8\nK:Gm\n(d2 e^f g^fed) | (^f3e ef)(ed) |]', {}).text, { width: 600 });
    eq('score: no slur through a name', struckNames(paper), []);
    const patches = [...paper.querySelectorAll('.bf-under-name')];
    eq('score: the patches have no outline of their own', [...new Set(patches.map((x) => getComputedStyle(x).stroke))], ['none']);
    patches.forEach((x) => x.remove());
    check('score: the slur does run behind the name', struckNames(paper).length > 0, 'nothing to cover');
    paper.remove();
  });

  await test('two voices on a staff', () => {
    const paper = document.createElement('div');
    document.body.appendChild(paper);
    // Two voices in the right hand: the names of both stand over the staff.
    const VOICES = ['X:1', 'M:4/4', 'L:1/8', '%%score {(R R2) | L}', 'V:R clef=treble stem=up', 'V:R2 clef=treble stem=down', 'V:L clef=bass', 'K:C',
      '[V:R] z4 ^c2^d2 | z3 ^f z2 ^f2 | ^c2^d2 z4 | ^c2^d2 ^e2^f2 |]', '[V:R2] [Bd]4 x^B x^B | [GB]3 G x^A x^A | x^Gx^A [EG]4 | x^Gx^A x^Bx^c |]', '[V:L] C,8 | C,8 | C,8 | C,8 |]', ''].join('\n');
    // Where the signs of the rests stand over the staff's first line; the last number is how far a dot is from its rest.
    const rests = (names) => {
      const p = BF.score.prepare(VOICES, { instrument: I.get('piano'), written: true, names });
      BF.score.render(paper, p.text, { width: 420, poly: p.poly });
      return [...paper.querySelectorAll('.abcjs-rest')].filter((x) => x.getBBox().width).map((x) => {
        const middle = (y) => { const r = y.getBoundingClientRect(); return (r.top + r.bottom) / 2; };
        const sign = middle(x.querySelector('[data-name^="rests"]'));
        const dot = x.querySelector('[data-name="dots.dot"]');
        return [Math.round(sign - x.closest('.abcjs-staff-wrapper').querySelector('.abcjs-staff').getBoundingClientRect().top), dot ? Math.abs(middle(dot) - sign) < x.getBoundingClientRect().height * 0.3 : null];
      });
    };
    const bare = rests(false);
    eq('two voices: a rest stands where it does without names, its dot beside it', [bare.map((x) => x[1]), rests(true)], [[null, true, null, null], bare]);
    const boxes = [...paper.querySelectorAll('.abcjs-annotation')].map((t) => ({ t: t.textContent, b: t.getBBox() }));
    const over = boxes.flatMap((x, i) => boxes.slice(i + 1).filter((y) => Math.abs(x.b.y - y.b.y) < 5 && Math.min(x.b.x + x.b.width, y.b.x + y.b.width) - Math.max(x.b.x, y.b.x) > 0.5).map((y) => x.t + '/' + y.t));
    eq('two voices: no name lies on another one', [boxes.length > 15, over], [true, []]);
    paper.remove();
  });

  // Every built-in song, not only İzmir: a new march must fit the recorder once the app picks its octave,
  // draw the notes it plays, name every written note and survive transposing.
  /** A song as its instrument gets it: fits, is drawn as it is played, with its names, and survives another key. */
  function suits(song, paper) {
    const tag = 'library: ' + song.id;
    // An instrument's own songs are written as its player reads them.
    const inst = I.get(song.instrument || 'alto');
    const own = !!song.instrument && inst.id !== 'alto';
    const p = BF.score.prepare(song.abc, { instrument: inst, written: own });
    const midis = soundsOf(p.base);
    const played = midis.map((x) => x.map((m) => m + p.shift));
    check(tag + ' has notes', midis.length > 0, 'none');
    check(tag + ' fits the ' + inst.id, played.flat().every((m) => inst.fingering(m)) && !p.warning, JSON.stringify(p.range) + (p.warning || ''));
    const tl = BF.score.render(paper, p.text, { width: 900, poly: p.poly, hints: p.hints });
    eq(tag + ' drawn as parsed', soundsOf(tl), played);
    // One stack of names for what a hand strikes at a moment, each name once and four at most.
    const written = new Map();
    for (const e of tl.events) {
      if (e.kind !== 'note') continue;
      for (const part of [0, 1]) {
        const mine = (e.notes || [Object.assign({ part: 0 }, e)]).filter((n) => n.part === part);
        const at = Math.min(...mine.map((n) => n.startChar));
        if (mine.length && !written.has(at)) written.set(at, Math.min(4, new Set(mine.map((n) => BF.notes.noteName(n.midi, n.letter))).size));
      }
    }
    eq(tag + ' every written note named', paper.querySelectorAll('.abcjs-annotation').length, [...written.values()].reduce((a, b) => a + b, 0));
    const edge = paper.querySelector('svg').viewBox.baseVal.width;
    const cut = [...paper.querySelectorAll('.abcjs-annotation, .abcjs-lyric')].map((x) => x.getBBox()).filter((b) => b.width && b.x + b.width > edge);
    eq(tag + ' no name or syllable cut off at the right edge', cut.map((b) => Math.round(b.x + b.width - edge)), []);
    eq(tag + ' no slur through a name', struckNames(paper), []);
    const up = BF.score.prepare(song.abc, own ? { instrument: inst, written: true, transpose: 2, names: false } : { transpose: 2, autoOctave: false, names: false });
    const upTl = BF.score.timeline(ABCJS.renderAbc('*', up.text)[0], up.poly);
    eq(tag + ' keeps its notes a tone up', soundsOf(upTl), midis.map((x) => x.map((m) => m + 2)));
    eq(tag + ' keeps its grace notes a tone up', graceMidis(upTl), graceMidis(p.base).map((x) => x.map((m) => m + 2)));
    return tl;
  }
  await test('library', () => {
    const paper = document.createElement('div');
    document.body.appendChild(paper);
    for (const song of BF.library.songs) if (!song.instrument || isLesson(song)) suits(song, paper);
    paper.remove();
  });

  /** What is wrong with the places on the neck: another string or finger than the one asked for, one finger at two frets. */
  function neckFaults(tl) {
    const bad = [];
    for (const e of tl.events) {
      const say = (what) => bad.push('bar ' + (e.measure + 1) + ': ' + what);
      for (const n of e.notes || []) {
        if (!n.pos) say(n.midi + ' has no place');
        else if (n.string != null && n.pos.string !== n.string) say(n.midi + ' on string ' + (n.pos.string + 1) + ' instead of ' + (n.string + 1));
        else if (n.finger && n.pos.finger !== n.finger) say(n.midi + ' with finger ' + n.pos.finger + ' instead of ' + n.finger);
      }
      const down = (e.notes || []).concat(e.held || []).filter((n) => n.pos && n.pos.finger);
      down.forEach((a, i) => { if (down.some((b, j) => j > i && b.pos.finger === a.pos.finger && b.pos.fret !== a.pos.fret)) say('finger ' + a.pos.finger + ' at two frets'); });
    }
    return bad;
  }
  /** The finger numbers of a drawn score that lie on another one or on a note head. */
  function buriedNumbers(paper) {
    const size = 0.72 * parseFloat(getComputedStyle(paper.querySelector('.bf-finger') || paper).fontSize);
    const bad = [];
    for (const line of paper.querySelectorAll('.abcjs-staff-wrapper')) {
      const digits = [...line.querySelectorAll('.bf-finger')].map((t) => { const b = t.getBBox(); return { x: b.x, y: Number(t.getAttribute('y')) - size, width: b.width, height: size, t }; });
      if (!digits.length) continue;
      const heads = [...line.querySelectorAll('.abcjs-notehead')].map((x) => x.getBBox());
      const on = (a, b) => {
        const w = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
        const h = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
        return w > 0 && h > 0 && w * h > 0.25 * a.width * a.height;
      };
      digits.forEach((d, i) => { if (digits.some((x, j) => j !== i && on(d, x)) || heads.some((x) => on(d, x))) bad.push(d.t.textContent + ' in ' + d.t.closest('.abcjs-note').getAttribute('class').match(/abcjs-mm\d+/)); });
    }
    return bad;
  }

  /**
   * What a reader of a drawn score would stumble over: signs that lie on each other or stand where they belong to something
   * else. All places as they are seen on the screen, so that it does not depend on how the drawing puts them there.
   */
  function muddles(paper) {
    const svg = paper.querySelector('svg');
    const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width || 1;
    const box = (x) => { const b = x.getBoundingClientRect(); return { l: b.left / scale, r: b.right / scale, t: b.top / scale, b: b.bottom / scale, x }; };
    const across = (a, b) => Math.min(a.r, b.r) - Math.max(a.l, b.l);
    const along = (a, b) => Math.min(a.b, b.b) - Math.max(a.t, b.t);
    const bad = [];
    for (const line of paper.querySelectorAll('.abcjs-staff-wrapper')) {
      const all = (q) => [...line.querySelectorAll(q)];
      const say = (what, x) => bad.push(what + ' in bar ' + (Number((/abcjs-mm(\d+)/.exec((x.closest('[class*="abcjs-mm"]') || x).getAttribute('class')) || [0, -1])[1]) + 1));
      const voice = (x) => (/abcjs-v\d+/.exec(x.closest('[class*="abcjs-v"]').getAttribute('class')) || [])[0];
      const called = (q, name) => name.test(q.x.getAttribute('data-name') || '');
      const signs = all('.abcjs-note path:not(.abcjs-ledger)').map(box).filter((q) => !called(q, /fermata/));
      const rests = all('.abcjs-rest path[data-name^="rests"]').map(box).filter((q) => q.x.parentNode.getAttribute('visibility') !== 'hidden');
      for (const r of rests) if (signs.some((q) => across(r, q) > 0.8 && along(r, q) > 0.8)) say('a rest on a note', r.x);
      for (const a of signs.filter((q) => called(q, /sforzato|marcato/))) if (signs.some((q) => voice(q.x) !== voice(a.x) && across(a, q) > 1 && along(a, q) > 1)) say('an accent on another voice', a.x);
      const names = all('.abcjs-annotation').map(box);
      names.forEach((a, i) => { if (names.some((b, j) => j > i && across(a, b) > 1 && along(a, b) > 0.6 * (a.b - a.t))) say('a name on a name', a.x); });
      const staves = all('.abcjs-staff').map(box);
      const [right, bottom] = [Math.max(...staves.map((q) => q.r)), Math.max(...staves.map((q) => q.b))];
      for (const d of all('.abcjs-dynamics').map(box)) if (d.t > bottom && names.some((q) => q.t > bottom && q.b < d.b)) say('a sign of loudness under the names', d.x);
      for (const e of all('.abcjs-ending').map(box)) if (e.l > right - 12) say('an ending that begins at the end of a line', e.x);
      const repeats = all('.abcjs-bar').filter((x) => x.querySelector('[data-name="dots.dot"]')).map(box);
      for (const q of repeats) {
        if ([...q.x.querySelectorAll('[data-name="dots.dot"]')].map(box).some((d) => d.l > right - 6)) say('a repeat that begins at the end of a line', q.x);
        const next = repeats.find((z) => z.l > q.l + 3);
        if (next && ![...signs, ...rests].some((z) => z.l > q.l && z.r < next.r)) say('two repeat signs side by side', q.x);
      }
    }
    return bad;
  }

  // ------------------------------------------------------------------ the other instruments' own pieces, and every list
  const PREFIX = { piano: 'piyano', guitar: 'gitar', mandolin: 'mandolin', trumpet: 'trompet', baritone: 'bariton' };
  const LEVELS = ['Kolay parçalar', 'Orta parçalar', 'Zor parçalar'];
  const MARCHES = ['Marşlar', 'Dünya marşları'];
  for (const id of Object.keys(PREFIX)) {
    await test('own: ' + id, async () => {
      const paper = document.createElement('div');
      document.body.appendChild(paper);
      const pieces = BF.library.songs.filter((s) => s.instrument === id && !isLesson(s));
      const licences = await (await fetch('../songs/LICENSES.md')).text();
      const bad = [];
      for (const s of pieces) {
        const tl = suits(s, paper);
        const say = (what) => bad.push(s.id + ': ' + what);
        for (const x of buriedNumbers(paper)) say('has a finger number on something else, ' + x);
        for (const x of muddles(paper)) say('has ' + x);
        // The clef that a line starts with holds from the line before, and one inside a line changes it.
        const clefs = [];
        tl.tune.lines.forEach((line, l) => (line.staff || []).forEach((staff, k) => {
          const inside = staff.voices.map((v) => v.filter((x) => x.el_type === 'clef').map((x) => x.type)).find((x) => x.length) || [];
          const first = staff.clef.type;
          if ([first, ...inside].some((x, i, all) => i && x === all[i - 1])) say('has a clef twice in line ' + (l + 1));
          if (clefs[k] && clefs[k] !== first && !/\[K:[^\]]*clef=/.test(s.abc)) say('changes its clef at line ' + (l + 1));
          clefs[k] = inside[inside.length - 1] || first;
        }));
        if (I.get(id).strings) {
          I.get(id).prepare(tl.events);
          for (const x of neckFaults(tl)) say(x);
          const asked = (s.abc.match(/!s\d!/g) || []).length;
          const found = new Set(tl.events.flatMap((e) => (e.notes || []).filter((n) => n.string != null).map((n) => n.startChar + ':' + n.midi))).size;
          if (found !== asked) say('asks for ' + asked + ' strings, ' + found + ' of its notes know theirs');
        }
        const march = s.id.startsWith(PREFIX[id] + '-mars-');
        if (!s.id.startsWith(PREFIX[id] + '-')) say('is named for another instrument');
        if (![...MARCHES, ...LEVELS].includes(s.group) || march !== MARCHES.includes(s.group)) say('stands in ' + s.group);
        if (s.title !== (/^T:(.*)$/m.exec(s.abc) || [])[1]) say('has another title in its score');
        if (s.group !== 'Marşlar' && !s.title.includes(' · ') && !/^Menuet/.test(s.title)) say('does not name its composer: ' + s.title);
        if (!s.tip || s.tip.length < 40 || s.tip.length > 330 || !/[.”"]$/.test(s.tip) || s.tip.includes('!')) say('has no proper advice: ' + s.tip);
        if (!/^% Kaynak[^:]*: ./m.test(s.abc)) say('does not say where it comes from');
        if (!licences.includes(s.title.replace(/\|/g, '/'))) say('is missing in LICENSES.md');
      }
      eq('own: every piece for the ' + id + ' with its title, advice, source and licence', bad, []);
      paper.remove();
    });
  }
  await test('lists', () => {
    const { songs, songsFor, shared, ownGroups } = BF.library;
    const ids = songs.map((s) => s.id);
    eq('lists: every piece has an id of its own', ids.filter((x, i) => ids.indexOf(x) !== i), []);
    eq('lists: the recorder keeps its own and everything shared', songsFor('alto').map((s) => s.id), songs.filter((s) => !s.instrument || s.instrument === 'alto').map((s) => s.id));
    const marches = songs.filter((s) => !s.instrument && s.group === 'Marşlar').map((s) => s.id);
    // The soprano's list is the alto's (see 'soprano').
    for (const x of I.list.filter((y) => y.family !== 'holes')) {
      const list = songsFor(x.id);
      const place = list.map((s) => ownGroups.indexOf(s.group));
      const own = songs.filter((s) => s.instrument === x.id);
      const has = new Set(list.map((s) => s.id));
      eq('lists: known groups in their order on the ' + x.id, place.filter((g, i) => g < 0 || (i && g < place[i - 1])), []);
      eq('lists: nothing twice, nothing of another instrument on the ' + x.id, [list.length - has.size, list.filter((s) => s.instrument && s.instrument !== x.id).map((s) => s.id)], [0, []]);
      eq('lists: all of the ' + x.id + '\'s own, and every tune it takes over is there', [own.filter((s) => !has.has(s.id)).map((s) => s.id), shared[x.id].filter((id) => !has.has(id))], [[], []]);
      // The ocarina plays the shared melodies only.
      if (x.id !== 'ocarina') check('lists: pieces of its own for the ' + x.id, own.filter((s) => !isLesson(s)).length >= 8, own.filter((s) => !isLesson(s)).length + ' pieces');
      // Each march once: in the instrument's own version, or as the shared melody.
      const mine = own.filter((s) => s.group === 'Marşlar').map((s) => s.id.split('-mars-')[1]);
      // Three marches are wider than the ocarina's 21 notes.
      const wide = { ocarina: ['alay-marsi', 'kacanik-marsi', 'mahmudiye-marsi'] }[x.id] || [];
      eq('lists: every march once on the ' + x.id, marches.filter((m) => Number(has.has(m)) + mine.filter((o) => m === o || m.startsWith(o + '-')).length !== 1).sort(), wide);
      // A melody alone is not what the piano and the guitar are played for: they have every march in a version of their own.
      const groups = [...new Set(list.filter((s) => !s.instrument).map((s) => s.group))];
      eq('lists: what the ' + x.id + ' shares, and under which name', groups, { piano: [], guitar: [] }[x.id] || ['Marşlar', 'Ünlü ezgiler']);
    }
  });

  // ------------------------------------------------------------------ the instruments: ranges, keys, fingers
  await test('instruments', () => {
    eq('instruments: the choice, the recorder first', I.list.map((x) => x.id), ['alto', 'soprano', 'piano', 'guitar', 'mandolin', 'trumpet', 'baritone', 'ocarina']);
    eq('instruments: an unknown one is the recorder', I.get('kaval').id, 'alto');
    eq('instruments: key signatures', ['C', 'G', 'F', 'Gm', 'F#m', 'Ddor', 'Bb', 'C#', 'Ebm'].map(I.fifthsOf), [0, 1, -1, -2, 3, 0, -2, 7, -6]);
    eq('instruments: signatures after a move, in their simplest spelling', [I.movedFifths(-2, 2), I.movedFifths(0, 1), I.movedFifths(0, 6), I.movedFifths(1, -2)], [0, -5, 6, -1]);
    eq('instruments: the key that sounds', [['Am', -2], ['C', -14], ['G', -12], ['F#m', 2], ['Bb', -2]].map(([k, by]) => I.movedKey(k, by)), ['Gm', 'Bb', 'G', 'G#m', 'Ab']);
    const missing = [];
    for (const x of I.list) {
      // A recorder's plain notes need no advice: the drawing says it all.
      for (let m = x.min; m <= x.max; m++) if (!x.fingering(m) || !x.where(m) || (x.family !== 'holes' && !x.tips(m).length)) missing.push(x.id + ' ' + m);
      for (const m of [x.min - 1, x.max + 1]) if (x.fingering(m) || x.inRange(m)) missing.push(x.id + ' plays ' + m);
    }
    eq('instruments: a fingering, a place and advice for every note in range, none outside it', missing, []);

    // Valves as every player knows them, written pitches: the open notes, and the scale of C.
    eq('valves: the scale of C', [60, 62, 64, 65, 67, 69, 71, 72].map((m) => I.VALVES[m]), ['ooo', 'xox', 'xxo', 'xoo', 'ooo', 'xxo', 'oxo', 'ooo']);
    eq('valves: the open notes', Object.keys(I.VALVES).filter((m) => I.VALVES[m] === 'ooo').map(Number), [60, 67, 72, 76, 79, 84]);
    eq('valves: the lowest seven notes add one semitone at a time', [60, 59, 58, 57, 56, 55, 54].map((m) => I.VALVES[m]), ['ooo', 'oxo', 'xoo', 'xxo', 'oxx', 'xox', 'xxx']);

    // Strings: the first position a beginner learns.
    const spots = (id, midis) => I.get(id).arrange(midis).map((p) => p && [p.string + 1, p.fret, p.finger].join('/'));
    eq('strings: the scale of C on the guitar', spots('guitar', [60, 62, 64, 65, 67, 69, 71, 72]), ['5/3/3', '4/0/0', '4/2/2', '4/3/3', '3/0/0', '3/2/2', '2/0/0', '2/1/1']);
    eq('strings: the scale of G on the mandolin', spots('mandolin', [55, 57, 59, 60, 62, 64, 66, 67]), ['4/0/0', '4/2/1', '4/4/2', '4/5/3', '3/0/0', '3/2/1', '3/4/2', '3/5/3']);
    const wrong = [];
    for (const id of ['guitar', 'mandolin']) {
      const x = I.get(id);
      const run = [];
      for (let m = x.min; m <= x.max; m++) run.push(m);
      x.arrange(run).forEach((p, i) => { if (!p || x.strings.open[p.string] + p.fret !== run[i] || p.fret > x.strings.frets || !p.fret !== !p.finger) wrong.push(id + ' ' + run[i]); });
    }
    eq('strings: every place sounds its note', wrong, []);
    eq('strings: a note out of range has no place, its neighbours keep theirs', spots('guitar', [64, 40, 65]), ['4/2/2', null, '4/3/3']);

    // The songs everybody plays, moved to suit each instrument.
    const shared = BF.library.songs.filter((s) => !s.instrument).map((s) => { const tl = BF.score.parse(s.abc); return { id: s.id, midis: noteMidis(tl), key: tl.info.key }; });
    // The alto's songs have a place of their own on the soprano (see 'soprano').
    for (const x of I.list.filter((y) => y.fit && y.family !== 'holes')) {
      const bad = [];
      let easy = 0;
      for (const s of shared) {
        const written = s.midis.map((m) => m - x.concert);
        const k = x.move(written, s.key);
        const now = written.map((m) => m + k);
        const wide = Math.max(...now) - Math.min(...now) > x.max - x.min;
        if (!wide && !now.every((m) => x.inRange(m))) bad.push(s.id + ' out of range by ' + k);
        if (x.fit.octaves && k % 12) bad.push(s.id + ' in another key');
        // The key as it stands in the score.
        if (x.fit.keys) { const f = I.fifthsOf(I.movedKey(s.key, k - x.concert)); if ((x.fit.keys[f] || 0) <= 2) easy++; } else easy++;
      }
      eq('songs: every one in the range of the ' + x.id, bad, []);
      check('songs: nearly all in a key that is easy on the ' + x.id, easy >= 0.95 * shared.length, easy + ' of ' + shared.length);
    }
    // No note gets two signs by the move that had one or none, in any key; every note and grace note still sounds what it did.
    const sounds = (text) => {
      const out = [];
      for (const line of BF.score.parse(text).tune.lines) for (const staff of line.staff || []) for (const x of staff.voices.flat()) {
        if (x.el_type === 'note') out.push([x.startChar, (x.midiGraceNotePitches || []).map((q) => q.pitch), (x.midiPitches || []).map((q) => q.pitch)]);
      }
      return out.sort((x, y) => x[0] - y[0]).flatMap((x) => [...x[1], ...x[2]]);
    };
    const twoSigns = (text) => /(\^\^|__)[A-Ga-g]/.test(text.replace(/"[^"]*"|![^!]*!|%.*/g, ''));
    const doubles = [];
    let checked = 0;
    for (const id of ['mandolin', 'trumpet', 'baritone']) {
      for (const s of BF.library.songsFor(id).filter((y) => !y.instrument)) {
        // By itself, and one that has a lot of signs in every key, as a user may choose it.
        for (const transpose of s.id === 'neside-i-zafer' && id === 'mandolin' ? [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5] : [0]) {
          const q = BF.score.prepare(s.abc, { instrument: I.get(id), transpose });
          checked++;
          if (twoSigns(q.text)) doubles.push([id, s.id, transpose, 'two signs'].join(' '));
          if (sounds(s.abc).map((m) => m + q.shift).join() !== sounds(q.text).join()) doubles.push([id, s.id, transpose, 'sounds different'].join(' '));
        }
      }
    }
    eq('songs: no double sharp or flat comes in by a move, nothing sounds different for it', [checked > 180, doubles], [true, []]);
    // A note that has two itself keeps them.
    const signs = (key, body) => (BF.score.prepare('X:1\nT:Deneme\nM:4/4\nL:1/4\nK:' + key + '\n' + body + '\n', { instrument: I.get('mandolin'), autoOctave: false, transpose: 2, names: false }).text.match(/[\^_=]+[A-Ga-g]/g) || []).join(' ');
    eq('songs: plain where the song is, with two signs where it has them itself', [signs('Am', 'A ^E A2 |]'), signs('Em', 'E ^D E ^^F |]'), signs('Am', '[Ac] ^E A2 |]'), signs('Em', '[EG] ^D E ^^F |]')], ['=G', '^E ^^G', '=G', '^E ^^G']);
    // Moved in the score as it was worked out, in every key: abcjs lands an octave off between some of them.
    const slipped = [];
    for (const s of BF.library.songs.filter((y) => !y.instrument)) {
      const was = noteMidis(BF.score.parse(s.abc));
      for (const id of ['guitar', 'baritone']) {
        const q = BF.score.prepare(s.abc, { instrument: I.get(id) });
        const off = new Set(noteMidis(BF.score.parse(q.text)).map((m, i) => m - was[i] - q.shift));
        if (off.size !== 1 || !off.has(0)) slipped.push(s.id + ' ' + id + ' by ' + [...off].join(','));
      }
    }
    eq('songs: every note moved by the same amount', slipped, []);
    const p = BF.score.prepare(izmir, { instrument: I.get('trumpet') });
    eq('songs: a trumpet reads a tone above what sounds, the song\'s own move apart', [p.shift - p.move, noteMidis(BF.score.parse(p.text))[0] - noteMidis(BF.score.parse(izmir))[0]], [2, p.shift]);
    eq('songs: without the automatic move only the instrument\'s own reading is left', BF.score.prepare(izmir, { instrument: I.get('guitar'), autoOctave: false }).shift, 12);
    eq('songs: the recorder\'s way is what it was', [BF.score.prepare(izmir, { instrument: I.get('alto') }).shift, BF.score.prepare(izmir, {}).shift], [0, 0]);
  });

  // ------------------------------------------------------------------ which finger plays which piano key
  await test('fingers', () => {
    const { forHand } = BF.fingers;
    // Notes one after the other, four in a second; those in an array at once. A printed finger: [midi, finger] as `at`.
    const play = (keys, left, printed = {}) => {
      const notes = keys.flatMap((k, i) => [].concat(k).map((midi) => ({ midi, w0: i / 8, w1: (i + 1) / 8, finger: printed[i] || 0 })));
      return forHand(notes, !!left, 0.5).join('');
    };
    const up = (first) => [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24].map((x) => first + x);
    const back = (x) => [...x].reverse();
    for (const [name, first] of [['C', 60], ['G', 55], ['D', 62], ['A', 57], ['E', 64]]) {
      const keys = up(first);
      eq('fingers: the scale of ' + name + ' as it is taught, both hands, up and down', [play(keys), play(back(keys)), play(keys, true), play(back(keys), true)],
        ['123123412312345', '543213214321321', '543213214321321', '123123412312345']);
    }
    eq('fingers: F major has its fourth finger on B flat', play(up(53)), '123412312341234');
    eq('fingers: in a key with many flats the thumb takes white keys only', [58, 63, 56, 61].map((first) => [false, true].some((left) => [...play(up(first), left)].some((f, i) => f === '1' && [1, 3, 6, 8, 10].includes(up(first)[i] % 12)))), [false, false, false, false]);
    eq('fingers: five notes under five fingers, and a broken chord like the chord', [play([60, 62, 64, 65, 67, 65, 64, 62, 60]), play([60, 64, 67, 64, 60]), play([48, 55, 52, 55, 48, 55, 52, 55], true)], ['123454321', '13531', '51315131']);
    // The notes of a chord come from the top down, as the app keeps them.
    eq('fingers: triads, an octave, and the left hand\'s', [play([[67, 64, 60]]), play([[72, 67, 64]]), play([[76, 72, 67]]), play([[72, 60]]), play([[55, 52, 48]], true)], ['531', '521', '531', '51', '135']);
    eq('fingers: a low note and its chord far above it, again and again: the little finger, then the same three', play([43, [66, 62, 59], 38, [66, 62, 59], 43, [66, 62, 59]], true), '512451245124');
    eq('fingers: a note or a chord that is struck again keeps its fingers', [play([64, 64, 64, 65, 65, 65]).replace(/(.)\1\1/g, '$1').length, play([[67, 64, 60], [67, 64, 60], [67, 64, 60]])], [2, '531531531']);
    // A held note keeps its finger: the thumb and its neighbours play under it.
    const under = forHand([{ midi: 72, w0: 0, w1: 1 }, { midi: 60, w0: 0, w1: 0.125 }, { midi: 64, w0: 0.125, w1: 0.25 }, { midi: 67, w0: 0.25, w1: 0.375 }, { midi: 64, w0: 0.375, w1: 0.5 }], false, 0.5);
    check('fingers: under a held note the other fingers play', under[0] === 5 && under.slice(1).every((f) => f < 5) && under[1] === 1, under.join(''));
    // What is printed stays, and what comes round again follows it.
    const tune = [67, 65, 64, 62, 60, 62, 64, 60, 67, 65, 64, 62, 60, 62, 64, 60];
    eq('fingers: a printed one is kept', [play(tune, false, { 3: 3 })[3], play([60, 62, 64], false, { 0: 2, 1: 1 }).slice(0, 2), play([[64, 60]], false, { 0: 4 })], ['3', '21', '44']);
    const twice = play(tune.concat(tune), false, { 6: 4 });
    eq('fingers: and the same passage is played with it wherever it comes', [twice[6], twice[14 + 8], [...twice].every((f) => f >= '1' && f <= '5')], ['4', '4', true]);
    eq('fingers: none for no notes, and for a chord of more notes than fingers each has one', [forHand([], false, 0.5), play([[60, 62, 64, 65, 67, 69]]).length], [[], 6]);
    // The lessons' own advice, and the pieces with printed fingers.
    const paper = document.createElement('div');
    paper.style.cssText = 'position:absolute;left:-9999px;width:900px';
    document.body.appendChild(paper);
    try {
      const read = (s) => {
        const p = BF.score.prepare(s.abc, { instrument: BF.instruments.get('piano'), written: true, names: false });
        const tl = BF.score.render(paper, p.text, { width: 900, poly: true, hints: p.hints });
        return [0, 1].map((hand) => {
          const notes = tl.events.flatMap((e) => e.notes.filter((n) => (tl.split === 'hands' ? n.part : 0) === hand).map((n) => ({ midi: n.midi, w0: e.startW, w1: e.startW + n.durW, finger: n.finger || 0 })));
          return { notes, fingers: forHand(notes, hand === 1, 1000 / p.info.msPerWhole) };
        });
      };
      const songs = BF.library.songsFor('piano');
      const lesson = (n) => read(songs.find((s) => s.id === 'piyano-' + n))[0].fingers.join('');
      eq('fingers: the lessons\' notes are played as their advice says', ['04', '05', '07', '08', '09', '11'].map((n) => lesson(n).slice(0, 14)),
        ['12345543211353', '53342212345555', '13133451321233', '11445544433221', '12312345543213', '12345' + lesson('11').slice(5, 14)]);
      const crossed = read(songs.find((s) => s.id === 'piyano-mars-izmir')).flatMap(({ notes, fingers }, hand) => notes.map((n, i) => {
        const [a, b] = [notes[i - 1], notes[i + 1]];
        const alone = a && a.w0 < n.w0 && (!b || b.w0 > n.w0) && (i < 2 || notes[i - 2].w0 < a.w0) && n.w0 < a.w1 + 1e-9;
        return alone && Math.min(fingers[i], fingers[i - 1]) > 1 && (fingers[i] - fingers[i - 1]) * (n.midi - a.midi) * (hand ? -1 : 1) < 0 ? i : -1;
      }).filter((i) => i >= 0));
      eq('fingers: along a line only the thumb goes under the others', crossed, []);
      const bad = [];
      let printed = 0;
      for (const s of songs.filter((x) => /![1-5]!/.test(x.abc))) {
        read(s).forEach(({ notes, fingers }, hand) => {
          notes.forEach((n, i) => {
            if (!(fingers[i] >= 1 && fingers[i] <= 5)) bad.push(s.id + ' ' + i + ': ' + fingers[i]);
            if (n.finger && ++printed && fingers[i] !== n.finger) bad.push(s.id + ' ' + i + ': ' + fingers[i] + ' for ' + n.finger);
            const other = i && Math.abs(notes[i - 1].w0 - n.w0) < 1e-9 && notes[i - 1].midi !== n.midi && !n.finger && !notes[i - 1].finger ? fingers[i - 1] : 0;
            if (other && (fingers[i] - other) * (n.midi - notes[i - 1].midi) * (hand ? -1 : 1) <= 0) bad.push(s.id + ' ' + i + ': crossed ' + other + ' ' + fingers[i]);
          });
        });
      }
      check('fingers: in the pieces every note has one, the printed ones as they are, and no chord is crossed', !bad.length && printed > 2000, printed + ' printed; ' + bad.length + ': ' + bad.slice(0, 6).join(', '));
    } finally {
      paper.remove();
    }
  });

  // ------------------------------------------------------------------ the lessons of the instruments
  await test('lessons', () => {
    // One tune goes by one name in every course; the line under the title tells which tune it is.
    const steps = BF.library.songs.filter(isLesson);
    const named = (tune, title) => steps.filter((s) => s.abc.includes(tune)).map((s) => s.title.includes(title) || s.id + ' ' + s.title);
    const hans = named('Hänschen klein', 'Küçük Hans');
    eq('lessons: the same tune under the same name in every course', [hans.length >= 5, hans.filter((x) => x !== true)], [true, []]);
    for (const x of I.list.filter((y) => y.id !== 'alto')) {
      const steps = BF.library.songs.filter((s) => s.instrument === x.id && isLesson(s));
      const bad = [];
      steps.forEach((s, i) => {
        const p = BF.score.prepare(s.abc, { instrument: x, written: true });
        const tl = BF.score.parse(p.text);
        const bar = p.info.meter.num / p.info.meter.den;
        if (!s.title.startsWith('Adım ' + (i + 1) + ' · ')) bad.push(s.id + ' is titled ' + s.title);
        if (!s.tip || p.shift || p.move) bad.push(s.id + (s.tip ? ' was moved' : ' has no advice'));
        tl.measures.forEach((m, k) => { if (Math.abs(m.endW - m.startW - bar) > 1e-6) bad.push(s.id + ' bar ' + (k + 1) + ' lasts ' + (m.endW - m.startW)); });
      });
      check('lessons: a course for the ' + x.id, steps.length >= 10 && steps[0].id === x.firstSong, steps.length + ' steps from ' + (steps[0] || {}).id);
      eq('lessons: numbered, with advice, as written, and with full bars on the ' + x.id, bad, []);
    }
  });

  // ------------------------------------------------------------------ the soprano recorder: the alto's fingers and songs, a fourth lower
  await test('soprano', () => {
    const [alto, baroque, german] = [I.get('alto'), I.get('soprano'), I.as('soprano', { system: 'german' })];
    // The holes that are closed, as Yamaha's charts for the soprano print them; h: the thumb's nail, or the larger hole of two.
    const holes = (text) => { const on = text.split(' '); return Array.from({ length: 8 }, (_, i) => (on.includes(i + 'h') ? 'h' : on.includes(String(i)) ? 'x' : 'o')).join(''); };
    const BAROQUE = ['0 1 2 3 4 5 6 7', '0 1 2 3 4 5 6 7h', '0 1 2 3 4 5 6', '0 1 2 3 4 5 6h', '0 1 2 3 4 5', '0 1 2 3 4 6 7', '0 1 2 3 5 6', '0 1 2 3', '0 1 2 4 5 6h', '0 1 2', '0 1 3 4', '0 1',
      '0 2', '1 2', '2', '2 3 4 5 6', '0h 1 2 3 4 5', '0h 1 2 3 4 6', '0h 1 2 3 5', '0h 1 2 3', '0h 1 2 4', '0h 1 2', '0h 1 2 4 5 6', '0h 1 2 4 5', '0h 1 4 5', '0h 1 3 4 5 7', '0h 1 3 4 6'];
    const GERMAN = Object.assign(BAROQUE.slice(), { 5: '0 1 2 3 4', 6: '0 1 2 3 5 6 7', 17: '0h 1 2 3 4', 18: '0h 1 2 3 5 7', 20: '0h 1 2 3 5 6 7', 25: '0h 1 3 4 6 7' });
    eq('soprano: from Do4 to Re6, an octave higher in sound', [baroque.min, baroque.max, baroque.concert, BAROQUE.length], [60, 86, 12, 27]);
    eq('soprano: the baroque fingers of the chart', BAROQUE.map((x, i) => baroque.fingering(60 + i) === holes(x) || 60 + i).filter((x) => x !== true), []);
    eq('soprano: the German fingers of the chart', GERMAN.map((x, i) => german.fingering(60 + i) === holes(x) || 60 + i).filter((x) => x !== true), []);
    eq('soprano: the advice for a forked note goes with the system', [baroque.tips(65), german.tips(65), baroque.tips(60)[0] === alto.tips(65)[0], /soprano/.test(baroque.tips(59)[0])], [['Çatal parmak: 5 açık, 6 ve 7 kapalı.'], ['Sağ elde yalnız işaret parmağı kapalı.'], true, true]);
    // The advice for a note of the German chart names the holes that are open, or those that are closed.
    const untrue = [];
    for (let m = 60; m <= 86; m++) for (const x of [baroque, german]) {
      const f = x.fingering(m);
      for (const [, list, state] of x.tips(m).join(' ').matchAll(/((?:\d(?:, | ve ))*\d) (açık|kapalı)/g)) for (const h of list.match(/\d/g)) if ((f[h] === 'o') !== (state === 'açık')) untrue.push(m + ' ' + x.system + ' ' + h);
    }
    eq('soprano: the holes in the advice are those of the fingering', untrue, []);
    eq('soprano: choices only where there are any', [I.as('alto', { system: 'german' }) === alto, I.as('soprano', { system: 'baroque' }) === baroque, I.as('soprano') === baroque, I.list.filter((x) => x.system).map((x) => x.id)], [true, true, true, ['soprano']]);

    // Its list: its own steps, then all of the alto's songs, each with the alto's fingers.
    const list = BF.library.songsFor('soprano');
    const shared = BF.library.songs.filter((s) => !s.instrument);
    const GROUPS = ['Adım adım'].concat(BF.library.groups.filter((g) => g !== 'Adım adım'));
    const place = list.map((s) => GROUPS.indexOf(s.group));
    eq('soprano: all of the alto\'s songs after its own steps, in their groups', [list.filter(isLesson).length, list.filter((s) => !isLesson(s)).map((s) => s.id).join() === shared.map((s) => s.id).join(), place.filter((g, i) => g < 0 || (i && g < place[i - 1]))], [16, true, []]);
    const bad = [];
    const SIGNS = '♯♭♮';
    const NAME = /(?:^|[^A-Za-zÇĞİÖŞÜçğıöşü])((?:Do|Re|Mi|Fa|Sol(?! el)|La|Si)[♯♭♮]?)(?![A-Za-zÇĞİÖŞÜçğıöşü])(?:'([a-zçğıöşü]+))?/g;
    // How a name's ending sounds: the vowels it may have after it.
    const VOWELS = { Do: 'auo', Re: 'ei', Mi: 'ei', Fa: 'aı', Sol: 'eü', La: 'aı', Si: 'ei', '♯': 'ei', '♭': 'eü' };
    const namesIn = (text) => [...text.matchAll(NAME)].map((x) => ({ name: x[1].replace('♮', ''), ending: x[2] || '' }));
    const played = (tl) => new Set(tl.events.filter((e) => e.kind === 'note').map((e) => BF.notes.noteName(e.midi, e.letter)));
    let named = 0;
    for (const s of shared) {
      const own = list.find((x) => x.id === s.id);
      const a = BF.score.prepare(s.abc, { instrument: alto, names: false });
      const b = BF.score.prepare(own.abc, { instrument: baroque, names: false, written: true, placed: own.placed });
      const [ta, tb] = [a, b].map((p) => BF.score.parse(p.text));
      const [ma, mb] = [ta, tb].map(noteMidis);
      if (b.warning || mb.length !== ma.length || !mb.every((m, i) => m === ma[i] - 5 && baroque.fingering(m) === alto.fingering(ma[i]))) bad.push(s.id + ' takes other fingers');
      if (!mb.every((m) => german.fingering(m))) bad.push(s.id + ' has a note without German fingers');
      if (/(\^\^|__)[A-Ga-g]/.test(b.text.replace(/"[^"]*"|![^!]*!|%.*/g, '')) && !/(\^\^|__)[A-Ga-g]/.test(a.text.replace(/"[^"]*"|![^!]*!|%.*/g, ''))) bad.push(s.id + ' has a double sign');
      // The advice names the same notes by their new names: each that the song has on the alto it has here too.
      const [na, nb] = [s.tip, own.tip].map(namesIn);
      const [pa, pb] = [ta, tb].map(played);
      if (na.length !== nb.length) bad.push(s.id + ' names other notes');
      nb.forEach(({ name, ending }, i) => {
        named++;
        if (pa.has(na[i].name) && !pb.has(name)) bad.push(s.id + ' speaks of ' + name + ' for ' + na[i].name);
        const [vowel] = ending.replace(/[^aeıioöuü]/g, '');
        const rule = VOWELS[name.slice(-1)] || VOWELS[name];
        if ((vowel && !rule.includes(vowel)) || !ending !== !na[i].ending) bad.push(s.id + ' writes ' + name + "'" + ending);
      });
      if (own.tip.replace(NAME, '') !== s.tip.replace(NAME, '')) bad.push(s.id + ' has another advice');
      const tip = (own.german || own).tip;
      if (tip.length < 40) bad.push(s.id + ' has no advice for German fingers');
      for (const part of tip.split(/[.;:]\s/)) if (/(?:^|[^A-Za-zÇĞİÖŞÜçğıöşü])Fa/.test(part) && /çatal|açık|kapalı|kapanır|kalk/.test(part)) bad.push(s.id + ' tells a German recorder: ' + part);
    }
    eq('soprano: every song with the alto\'s fingers, plainly written, its advice with the soprano\'s names', [shared.length > 100, named > 150, bad], [true, true, []]);
    const low = list.find((s) => s.id === 'amalimiz-efkarimiz');
    const lowOn = (options) => { const x = BF.score.prepare(low.abc, Object.assign({ instrument: baroque, written: true, placed: low.placed }, options)); return [x.shift, x.autoOctave]; };
    eq('soprano: a song too low for the alto goes up with it, unless that is turned off', [lowOn({}), lowOn({ autoOctave: false }), lowOn({ transpose: 12 })], [[7, 1], [-5, 0], [7, 0]]);
    eq('soprano: a step of its own for each system', BF.library.songs.filter((s) => s.instrument === 'soprano' && s.german).map((s) => [s.title, s.german.title]), [['Adım 9 · Çatal parmak: Fa', 'Adım 9 · Fa']]);
    // What the player adds keeps its notes: it moves by octaves only, into the range.
    const typed = BF.importers.fromText('Sol Sol La Sol | ince Do Si', { title: 'x', meter: '4/4', bpm: 90 }).abc;
    const p = BF.score.prepare(typed, { instrument: baroque });
    eq('soprano: a typed song keeps its notes', [p.shift % 12, [...played(BF.score.parse(p.text))], noteMidis(BF.score.parse(p.text)).every((m) => baroque.inRange(m))], [0, ['Sol', 'La', 'Do', 'Si'], true]);
  });

  // ------------------------------------------------------------------ the sounds of the instruments
  await test('voices', async () => {
    const V = BF.voices;
    eq('voices: a sound for every instrument but the recorder', I.list.filter((x) => (x.sound === 'recorder') === V.has(x.sound)).map((x) => x.id), []);
    const gone = [];
    await settle(Promise.all(V.ids.flatMap((id) => V.files(id)).map(async (f) => {
      const ask = () => fetch('../audio/' + f + '?e=' + BF.SOUND_EDITION, { method: 'HEAD' });
      let res = await ask();
      // The published site's server is out of breath now and then (503): that says nothing about the file.
      for (let i = 0; i < 2 && res.status >= 500; i++) { await wait(500); res = await ask(); }
      if (!res.ok) gone.push(f + ' ' + res.status);
    })));
    eq('voices: every recording is there', gone, []);
    const sr = 44100;
    /** The pitch at a moment, in cents from a note: the best repetition near its period. */
    const centsAt = (d, sec, midi) => {
      const period = sr / (440 * Math.pow(2, (midi - 69) / 12));
      const at = Math.round(sec * sr);
      const like = (k) => { let x = 0; let y = 0; let z = 0; for (let i = 0; i < 5000; i++) { const a = d[at + i]; const b = d[at + i + k]; x += a * b; y += a * a; z += b * b; } return x / Math.sqrt(y * z + 1e-12); };
      let best = 0;
      let top = -1;
      for (let k = Math.floor(period * 0.95); k <= Math.ceil(period * 1.05); k++) { const v = like(k); if (v > top) { top = v; best = k; } }
      const [a, b, c] = [like(best - 1), top, like(best + 1)];
      return 1200 * Math.log2(period / (best + 0.5 * (a - c) / (a - 2 * b + c)));
    };
    const loud = (d, from, to) => { let s = 0; for (let i = Math.round(from * sr); i < to * sr; i++) s += d[i] * d[i]; return 10 * Math.log10(s / ((to - from) * sr) + 1e-12); };
    for (const x of I.list.filter((y) => V.has(y.sound))) {
      const ctx = new OfflineAudioContext(1, 8 * sr, sr);
      // Before its recordings are there, a note sounds all the same.
      if (!V.ready(x.sound)) {
        const quick = new OfflineAudioContext(1, sr, sr);
        const v = V.play(quick, quick.destination, x.sound, 60, 0.05, 0.5, 1);
        const heard = (await settle(quick.startRendering())).getChannelData(0);
        check('voices: the ' + x.id + ' speaks before its recordings have arrived', !!v && loud(heard, 0.1, 0.4) > -45 && Math.abs(centsAt(heard, 0.15, 60)) < 3, loud(heard, 0.1, 0.4).toFixed(1) + ' dB, ' + centsAt(heard, 0.15, 60).toFixed(1) + ' cents');
      }
      // Where one did not come, the app asks for them again with the next note.
      const load = () => settle(V.load(x.sound));
      check('voices: the ' + x.id + '\'s recordings load', (await load()) || (await load()), 'failed');
      // A note between two recordings in the middle of the range, then a long one.
      const mid = Math.round((x.comfortMin + x.comfortMax) / 2) + x.concert;
      V.play(ctx, ctx.destination, x.sound, mid, 0.05, 0.6, 1);
      V.play(ctx, ctx.destination, x.sound, mid + 1, 1.5, 6, 1);
      const d = (await settle(ctx.startRendering())).getChannelData(0);
      const off = [centsAt(d, 0.25, mid), centsAt(d, 1.7, mid + 1)];
      check('voices: the ' + x.id + ' is in tune', off.every((c) => Math.abs(c) < 15), off.map((c) => c.toFixed(1)).join(' ') + ' cents');
      // The microphone's ear on the same sound: a frame as Listener takes it, searched in a song's range.
      const ear = (sec, midi) => {
        const o = { minFreq: N.midiToFreq(x.comfortMin + x.concert - 7), maxFreq: N.midiToFreq(x.comfortMax + x.concert + 7) };
        const low = new BF.pitch.Listener(() => {}, o).low;
        const at = Math.round(sec * sr);
        const frame = d.slice(at, at + (low ? 4096 : 2048));
        const r = low ? BF.pitch.yin(BF.pitch.halved(frame), sr / 2, o) : BF.pitch.yin(frame, sr, o);
        return r && r.clarity >= 0.8 ? 100 * (BF.pitch.freqToMidi(r.freq) - midi) : NaN;
      };
      const ears = [ear(0.2, mid), ear(0.4, mid), ear(1.8, mid + 1)];
      check('voices: the ' + x.id + ' is heard right by the microphone', ears.every((c) => Math.abs(c) < 25), ears.map((c) => c.toFixed(1)).join(' ') + ' cents');
      check('voices: a note of the ' + x.id + ' ends', loud(d, 1.35, 1.48) < loud(d, 0.1, 0.5) - 20, [loud(d, 0.1, 0.5), loud(d, 1.35, 1.48)].map((v) => v.toFixed(0)).join(' then ') + ' dB');
      if (x.family === 'valves' || x.family === 'ocarina') {
        const level = [2, 3, 4, 5, 6, 7].map((t) => loud(d, t, t + 0.4));
        check('voices: a long note of the ' + x.id + ' holds', Math.max(...level) - Math.min(...level) < 5, level.map((v) => v.toFixed(1)).join(' ') + ' dB');
      }
      let peak = 0;
      for (const v of d) peak = Math.max(peak, Math.abs(v));
      check('voices: the ' + x.id + ' does not clip', peak < 1.4, peak.toFixed(2)); // the compressor in audio.js comes after
    }
  });

  // ------------------------------------------------------------------ the piano's keyboard beside the score
  await test('keyboard', () => {
    const box = document.createElement('div');
    document.getElementById('paper').appendChild(box);
    const piano = I.get('piano');
    const P = BF.views.keys.panel(box, piano, { orientation: 'vertical' });
    const lit = (cls) => [...box.querySelectorAll('.kbd-key.' + cls)].map((k) => Number(k.dataset.midi));
    const keys = () => [...box.querySelectorAll('.kbd-key')].map((k) => Number(k.dataset.midi)).sort((a, b) => a - b);
    P.setRange(62, 81);
    eq('keyboard: whole octaves round the song', [keys()[0], keys().length, box.querySelectorAll('.black').length], [60, 24, 10]);
    P.show({ midi: 66 });
    eq('keyboard: the note\'s key', [lit('is-on'), lit('is-next')], [[66], []]);
    P.show({ midi: 64 }, { ghost: true });
    eq('keyboard: the next one while nothing sounds', [lit('is-on'), lit('is-next')], [[], [64]]);
    P.show({ midi: 40 });
    eq('keyboard: a note elsewhere brings its own octaves', [lit('is-on'), keys()[0]], [[40], 36]);
    P.show(null);
    eq('keyboard: nothing pressed', lit('is-on').concat(lit('is-next')), []);
    const tall = box.querySelector('svg').viewBox.baseVal.height;
    P.setOrientation('horizontal');
    check('keyboard: shorter keys on a narrow screen', box.querySelector('svg').viewBox.baseVal.height < 0.75 * tall && keys()[0] === 36, box.querySelector('svg').viewBox.baseVal.height + ' of ' + tall);
    // Black keys lie between their neighbours: Do♯ over the line of Do and Re, none between Mi and Fa.
    const row = BF.keyboard.keysFrom(BF.keyboard.whiteIndex(60), 7);
    eq('keyboard: an octave\'s keys', row.map((k) => k.midi), [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71]);
    check('keyboard: each black key over the gap beside its white one', row.filter((k) => k.black).every((k) => { const left = row.find((z) => z.midi === k.midi - 1); const gap = left.x + 1; return k.x < gap && k.x + k.w > gap; }), JSON.stringify(row));
    const mini = document.createElement('div');
    mini.innerHTML = BF.views.keys.mini(piano, 70);
    const on = mini.querySelectorAll('.m-key-on');
    check('keyboard: the small picture marks the key', on.length === 1 && on[0].getAttribute('height') === '20', mini.innerHTML.slice(0, 200));
    box.remove();
  });

  // ------------------------------------------------------------------ the neck beside the score, and its small pictures
  await test('neck', () => {
    const guitar = I.get('guitar');
    const mandolin = I.get('mandolin');
    const G = BF.fretboard.layNeck(guitar, { nut: 40, end: 500, first: 30, gap: 20, frets: 12 });
    const cells = G.wires.slice(1).map((x, i) => x - G.wires[i]);
    check('neck: the frets get closer as on a real one', cells.every((d, i) => !i || Math.abs(cells[i - 1] / d - Math.pow(2, 1 / 12)) < 1e-9) && G.wires[12] < 500 && G.wires[12] > 480, JSON.stringify(cells));
    check('neck: a string is pressed just behind the wire', G.spots.slice(1).every((x, i) => x > (G.wires[i] + G.wires[i + 1]) / 2 && x < G.wires[i + 1] - cells[i] * 0.2), JSON.stringify(G.spots));
    eq('neck: a line for each string, the thinnest on top', [G.y.length, G.y[0], G.y[5]], [6, 30, 130]);

    const box = document.createElement('div');
    document.getElementById('paper').appendChild(box);
    const P = BF.views.strings.panel(box, guitar, { orientation: 'vertical' });
    const frets = () => [...box.querySelectorAll('.fb-num')].map((t) => t.textContent).join(' ');
    // What is lit: the dot with its number and place, the open string's name, the strings.
    const seen = () => {
      const at = (g) => g.getAttribute('transform').match(/[-\d.]+/g).map(Number);
      const out = [];
      for (const cls of ['fb-spot', 'fb-open']) {
        for (const g of box.querySelectorAll('.' + cls)) {
          const how = g.classList.contains('is-on') ? 'on' : g.classList.contains('is-next') ? 'next' : '';
          if (how) out.push([cls, how, g.textContent, at(g)]);
        }
      }
      return out;
    };
    const strings = [...box.querySelectorAll('.fb-name')].map((t) => [t.textContent, Number(t.getAttribute('y'))]);
    eq('neck: the strings\' names', strings.map((s) => s[0]), guitar.strings.names);
    eq('neck: the first position', frets(), '1 2 3 4 5');
    P.show({ midi: 69 }); // La: the third string at its second fret
    let s = seen();
    eq('neck: a dot with its fret\'s number', s.map((x) => x.slice(0, 3)), [['fb-spot', 'on', '2']]);
    {
      const wires = [...box.querySelectorAll('.fb-num')].map((t) => Number(t.getAttribute('x')));
      check('neck: under its number, on its string', Math.abs(s[0][3][0] - wires[1]) < 0.2 && Math.abs(s[0][3][1] - strings[2][1]) < 6, JSON.stringify([s[0][3], wires, strings]));
      const lit = [...box.querySelectorAll('.fb-lit.is-on')];
      check('neck: the string swings from the finger on', lit.length === 1 && Number(lit[0].getAttribute('x')) > s[0][3][0] && Number(lit[0].getAttribute('width')) > 100, lit.length + ' lit');
    }
    P.show({ midi: 71 });
    s = seen();
    eq('neck: an open string is lit at its name', s.map((x) => x.slice(0, 3)), [['fb-open', 'on', 'Si']]);
    P.show({ midi: 71 }, { ghost: true });
    eq('neck: the next one while nothing sounds is pale', [seen()[0][1], box.querySelectorAll('.fb-lit.is-on').length], ['next', 0]);
    P.show({ midi: 69, pos: { string: 3, fret: 7, finger: 1, place: 7 } });
    eq('neck: a place higher up brings its frets', [seen()[0][2], frets()], ['7', '1 2 3 4 5 6 7']);
    P.setRange(52, 76, [{ kind: 'note', midi: 52 }, { kind: 'rest' }, { kind: 'note', midi: 76 }]);
    eq('neck: and a song without any has the first position again', frets(), '1 2 3 4 5');
    P.show(null);
    eq('neck: nothing pressed', seen(), []);
    const tall = box.querySelector('svg').viewBox.baseVal.height;
    P.setOrientation('horizontal');
    check('neck: lower on a narrow screen', box.querySelector('svg').viewBox.baseVal.height < 0.8 * tall, box.querySelector('svg').viewBox.baseVal.height + ' of ' + tall);
    box.textContent = '';
    BF.views.strings.panel(box, mandolin, {}).show({ midi: 63 });
    eq('neck: a mandolin has four pairs, both of a pair lit', [box.querySelectorAll('.fb-name').length, box.querySelectorAll('.fb-lit').length, box.querySelectorAll('.fb-lit.is-on').length, frets()], [4, 8, 2, '1 2 3 4 5 6 7']);

    const mini = (inst, midi, ev) => { box.innerHTML = BF.views.strings.mini(inst, midi, ev); return [box.querySelectorAll('.m-string').length, !!box.querySelector('.m-nut'), box.querySelector('.m-num') ? box.querySelector('.m-num').textContent : '', box.querySelectorAll('.m-open').length]; };
    eq('neck: the small picture: fret, open string, a place past the fifth fret without the nut', [mini(guitar, 69), mini(guitar, 71), mini(mandolin, 76 + 7)], [[6, true, '2', 0], [6, true, '', 1], [4, false, '7', 0]]);
    eq('neck: the small picture of a note the instrument has not', mini(guitar, 40), [6, true, '', 0]);
    box.remove();
  });

  // ------------------------------------------------------------------ several notes at once: two hands, a melody and its bass
  // Two hands: a chord, a grace note, tied notes in both hands, a rest in one of them, a full chord.
  const HANDS = [
    'X:1', 'T:İki el', 'M:4/4', 'L:1/4', 'Q:1/4=120', '%%score {RH | LH}', 'V:RH clef=treble', 'V:LH clef=bass', 'K:G',
    '[V:RH] G2 [Bd]2 | {f}g4- | g2 z2 | [GBdgb]4 |]',
    '[V:LH] G,,2 D,G, | [G,B,]4- | [G,B,]2 D,2 | [G,,D,]4 |]', ''].join('\n');
  // A guitar's melody over its bass, on one staff; the second bar has a pitch that both voices share.
  const VOICES = [
    'X:1', 'T:Melodi ve bas', 'M:4/4', 'L:1/4', 'Q:1/4=120', '%%score (M B)', 'V:M clef=treble stem=up', 'V:B clef=treble stem=down', 'K:C',
    '[V:M] c e g e | E2 G2 | [Gce]4 | !s2!e !s3!e e2 |]',
    '[V:B] C4 | E4 | C4 | A,4 |]', ''].join('\n');
  // Printed fingers in both voices: before a chord, inside one, on single notes.
  const FINGERS = [
    'X:1', 'M:4/4', 'L:1/4', '%%score (M B)', 'V:M clef=treble stem=up', 'V:B clef=treble stem=down', 'K:C',
    '[V:M] !2!!4!!3![Ad^f] [!1!A!3!d!2!^f] !4!e !1!g | z !1!f z2 |]',
    '[V:B] D4 | !3!F4 |]', ''].join('\n');
  /** An event in short: what starts (with its hand and length) and what is held. */
  const brief = (e) => [e.kind, e.startW, (e.notes || []).map((n) => [n.midi, n.part, n.durW].join('/')).join(' '), (e.held || []).map((n) => n.midi).join(' ')].join(' | ');
  const readFor = (abc, id, o) => {
    const inst = I.get(id);
    const p = BF.score.prepare(abc, Object.assign({ instrument: inst, written: true, names: false }, o));
    const box = document.createElement('div');
    document.getElementById('paper').appendChild(box);
    const tl = BF.score.render(box, p.text, { width: 900, poly: p.poly, hints: p.hints });
    inst.prepare(tl.events);
    return { p, tl, box };
  };

  await test('together', () => {
    const { p, tl, box } = readFor(HANDS, 'piano', { names: true });
    eq('together: every note with its hand and length, and what is held', tl.events.map(brief), [
      'note | 0 | 67/0/0.5 43/1/0.5 | ',
      'note | 0.5 | 74/0/0.5 71/0/0.5 50/1/0.25 | ',
      'note | 0.75 | 55/1/0.25 | 74 71',
      'note | 1 | 79/0/1.5 59/1/1.5 55/1/1.5 | ',
      'tie | 2 |  | 79 59 55',
      'note | 2.5 | 50/1/0.5 | ',
      'note | 3 | 83/0/1 79/0/1 74/0/1 71/0/1 67/0/1 50/1/1 43/1/1 | ']);
    eq('together: two hands, the range of both, the first note for one line', [tl.split, tl.range, tl.events.map((e) => e.midi)], ['hands', { min: 43, max: 83 }, [67, 74, 55, 79, 79, 50, 83]]);
    {
      // Over the right hand's staff and under the left one's, clear of the notes: abcjs keeps the room for it.
      const box1 = (x) => { const r = x.getBoundingClientRect(); return [r.top, r.bottom]; };
      const staves = [...box.querySelectorAll('.abcjs-staff')].map(box1);
      const names = [...box.querySelectorAll('.abcjs-annotation')].map(box1);
      const between = (y) => y > staves[0][1] && y < staves[1][0];
      check('together: names over the right hand and under the left one', staves.length === 2 && names.length === 15 && names.filter((n) => n[1] < staves[0][0] + 1).length === 7 && names.filter((n) => n[0] > staves[1][1] - 1).length === 8 && !names.some((n) => between(n[0]) || between(n[1])),
        JSON.stringify([staves, names]));
    }
    eq('together: the names as they are written into the text', BF.score.annotate(p.text.replace(/"[^"]*"/g, ''), BF.score.timeline(ABCJS.renderAbc('*', p.text.replace(/"[^"]*"/g, ''))[0], true)).match(/"[^"]*"/g),
      ['"^Sol"', '"^Re;Si"', '"^Sol"', '"^Si;Sol;Re"', '"_Sol"', '"_Re"', '"_Sol"', '"_Si;Sol"', '"_Re"', '"_Re;Sol"']);
    check('together: the left hand\'s notes are marked for their colour', box.querySelectorAll('.abcjs-note.bf-left').length === 7 && box.querySelectorAll('.abcjs-note:not(.bf-left)').length === 5, box.querySelectorAll('.abcjs-note.bf-left').length + ' of ' + box.querySelectorAll('.abcjs-note').length);
    // A chord whose lower note is tied on: what sounds is the upper one, and its name is its own.
    const tied = readFor('X:1\nM:4/4\nL:1/2\nK:Ab\n[C-E] [CA] | [C-_G-A] [C_GB] |]\n', 'piano');
    eq('together: the names of notes over tied ones', tied.tl.events.map((e) => e.notes.map((n) => N.noteName(n.midi, n.letter)).join(' ')), ['Mi♭ Do', 'La♭', 'La♭ Sol♭ Do', 'Si♭']);
    tied.box.remove();
    // One hand: the same moments, the other hand's notes only along with them.
    const right = BF.score.forHand(tl, 0);
    const left = BF.score.forHand(tl, 1);
    eq('one hand: the right one', right.events.map((e) => brief(e) + ' | ' + e.others.map((n) => n.midi)), [
      'note | 0 | 67/0/0.5 |  | 43', 'note | 0.5 | 74/0/0.5 71/0/0.5 |  | 50', 'tie | 0.75 |  | 74 71 | 55', 'note | 1 | 79/0/1.5 |  | 59,55', 'tie | 2 |  | 79 | ',
      'rest | 2.5 |  |  | 50', 'note | 3 | 83/0/1 79/0/1 74/0/1 71/0/1 67/0/1 |  | 50,43']);
    eq('one hand: the left one', [left.events.map((e) => e.midi), left.events.map((e) => e.kind), left.range, left.events.map((e) => e.index)], [[43, 50, 55, 59, 59, 50, 50], ['note', 'note', 'note', 'note', 'tie', 'note', 'note'], { min: 43, max: 59 }, [0, 1, 2, 3, 4, 5, 6]]);
    eq('one hand: the whole song stays as it was', tl.events.map((e) => e.notes.length), [2, 3, 1, 3, 0, 1, 7]);
    box.remove();

    for (const by of [2, -3, 5, 6]) {
      const moved = readFor(HANDS, 'piano', { transpose: by });
      eq('together: every note of both hands moved by ' + by, [soundsOf(moved.tl), moved.p.warning, moved.p.shift], [soundsOf(tl).map((x) => x.map((m) => m + by)), null, by]);
      moved.box.remove();
    }
    // Tied from B major into B minor, which a tone up have another letter for the same key: A♭ and G♯.
    const bridge = HANDS.slice(0, HANDS.indexOf('K:G')) + 'K:B\n[V:RH] [df]2 (!4!f2- || [K:Bm] fgf) d |]\n[V:LH] B,,4 || [K:Bm] B,,2 F,2 |]\n';
    const still = readFor(bridge, 'piano');
    still.box.remove();
    for (const by of [2, -1, 3]) {
      const moved = readFor(bridge, 'piano', { transpose: by });
      eq('together: a note tied into another key, moved by ' + by, [soundsOf(moved.tl), moved.p.warning], [soundsOf(still.tl).map((x) => x.map((m) => m + by)), null]);
      moved.box.remove();
    }

    // The same piece on an instrument that plays one note at a time: the highest of each moment.
    const alone = BF.score.parse(HANDS);
    eq('together: an instrument for one line reads the top notes', [noteMidis(alone), alone.split, alone.events[0].notes], [[67, 74, 55, 79, 50, 83], null, undefined]);

    // Five different names are too many for a stack: the outer ones stay.
    const five = 'X:1\nM:4/4\nL:1/4\nK:C\n[CEGBd]4 |]\n';
    eq('together: of a full chord four names', BF.score.prepare(five, { instrument: I.get('piano'), written: true }).text.match(/"[^"]*"/g), ['"^Re;Si;Sol;Do"']);

    // Melody and bass on one staff.
    const v = readFor(VOICES, 'guitar');
    eq('voices: melody and bass told apart', [v.tl.split, v.tl.events.map((e) => (e.notes || []).map((n) => n.midi + (n.part ? 'b' : '')).join(' '))],
      ['voices', ['72 60b', '76', '79', '76', '64 64b', '67', '76 72 67 60b', '76 57b', '76', '76']]);
    check('voices: only the bass is marked', v.box.querySelectorAll('.abcjs-note.bf-left').length === 4, v.box.querySelectorAll('.abcjs-note.bf-left').length + ' notes');
    v.box.remove();
  });

  await test('together: strings', () => {
    const spot = (n) => (n.pos ? [n.pos.string + 1, n.pos.fret, n.pos.finger].join('/') : 'none');
    const places = (lines, id) => {
      const { tl, box } = readFor('X:1\nM:4/4\nL:1/4\n%%score (M B)\nV:M clef=treble stem=up\nV:B clef=treble stem=down\nK:C\n[V:M] ' + lines[0] + '\n[V:B] ' + lines[1] + '\n', id || 'guitar');
      box.remove();
      return tl;
    };
    // The chords every beginner learns, bass first: string/fret/finger, as in any guitar method.
    const chord = (m, b) => places([m + '4 |]', b + '4 |]']).events[0].notes.map(spot).reverse().join(' ');
    eq('strings together: the chord of C', chord('[EGce]', 'C'), '5/3/3 4/2/2 3/0/0 2/1/1 1/0/0');
    eq('strings together: A minor', chord('[EAce]', 'A,'), '5/0/0 4/2/2 3/2/3 2/1/1 1/0/0');
    eq('strings together: E major', chord('[B,E^GBe]', 'E,'), '6/0/0 5/2/2 4/2/3 3/1/1 2/0/0 1/0/0');
    eq('strings together: G major', chord('[B,DGBg]', 'G,'), '6/3/3 5/2/2 4/0/0 3/0/0 2/0/0 1/3/4');
    eq('strings together: D minor', chord('[Adf]', 'D'), '4/0/0 3/2/2 2/3/3 1/1/1');
    // F major needs the first finger across the strings.
    const F = places(['[CFAcf]4 |]', 'F,4 |]']).events[0].notes;
    check('strings together: F major with a barré', F.map((n) => n.pos.fret).join(' ') === '1 1 2 3 3 1' && F.filter((n) => n.pos.fret === 1).every((n) => n.pos.finger === 1), F.map(spot).join(' '));
    // Under a held bass the melody keeps to the other strings.
    const tl = places(['c e g e | a4 |]', 'A,4 | [A,E]4 |]']);
    const clash = [];
    const checkOne = (t, name) => {
      const busy = [];
      for (const e of t.events) {
        for (const n of e.notes.concat(e.held)) {
          if (!n.pos) { clash.push(name + ' ' + n.midi + ' without a place'); continue; }
          if (I.get(name).strings.open[n.pos.string] + n.pos.fret !== n.midi) clash.push(name + ' ' + n.midi + ' at ' + spot(n));
        }
        const strings = e.notes.concat(e.held).filter((n, i, all) => n.pos && all.findIndex((x) => x.midi === n.midi) === i).map((n) => n.pos.string);
        if (new Set(strings).size < strings.length) busy.push(e.index);
        const frets = e.notes.concat(e.held).filter((n) => n.pos && n.pos.fret).map((n) => n.pos.fret);
        if (frets.length && Math.max(...frets) - Math.min(...frets) > 4 + (name === 'mandolin' ? 3 : 0)) clash.push(name + ' event ' + e.index + ' spans ' + frets.join(','));
      }
      if (busy.length) clash.push(name + ' two notes on one string at ' + busy.join(','));
    };
    checkOne(tl, 'guitar');
    checkOne(readFor(VOICES, 'guitar').tl, 'guitar');
    checkOne(readFor('X:1\nM:4/4\nL:1/4\nK:G\n[GB]2 [Bd]2 | [DB]2 [Gdg]2 | [G,DBg]4 |]\n', 'mandolin').tl, 'mandolin');
    eq('strings together: every note on a string of its own, within one hand\'s reach', clash, []);
    // The strings a piece asks for; the hints are gone from the text that is drawn.
    const asked = readFor(VOICES, 'guitar');
    const last = asked.tl.events.slice(-3).map((e) => spot(e.notes[0]).slice(0, 3));
    eq('strings together: on the string that is asked for', [last.slice(0, 2), /!s\d!/.test(asked.p.text), asked.p.hints.length], [['2/5', '3/9'], false, 2]);
    eq('strings together: the hints are dropped in another key', readFor(VOICES, 'guitar', { transpose: 2 }).p.hints, []);
    // A string that is needed again cannot sound on.
    const cut = readFor('X:1\nM:4/4\nL:1/4\n%%score (M B)\nV:M clef=treble stem=up\nV:B clef=treble stem=down\nK:C\n[V:M] z2 F,2 |]\n[V:B] E,4 |]\n', 'guitar').tl;
    eq('strings together: a note ends where its string is taken for another', [cut.events[0].notes[0].durW, cut.events[1].held.length], [0.5, 0]);
    eq('strings together: said from the bass up', [I.get('guitar').whereAll(places(['[ce]4 |]', 'C4 |]']).events[0].notes)], ['5. tel 3. perde · 2. tel 1. perde · 1. tel boş']);
    const tips = I.get('guitar').tipsAll(places(['[ce]4 |]', 'C4 |]']).events[0]);
    check('strings together: what both hands do', /başparmakla/.test(tips[0]) && tips[1] === 'Sol el: 5. telde yüzük (3), 2. telde işaret (1).', tips.join(' | '));
    // One thumb cannot pluck two strings that lie apart, so the lowest strings need more than "with the thumb".
    const right = (...strings) => I.get('guitar').pluckAll(strings.map((string) => ({ pos: { string } }))).join(' ').match(/başparmakla|işaret|orta|öbür parmaklarla/g);
    eq('strings together: which fingers of the right hand', [right(5), right(5, 3), right(5, 4, 3), right(4, 1), right(2, 1, 0)],
      [['başparmakla'], ['başparmakla', 'işaret'], ['başparmakla', 'işaret', 'orta'], ['başparmakla', 'öbür parmaklarla'], ['işaret', 'orta']]);
    // A printed finger is the one that is shown: on a single note, in a row before a chord (from its lowest note up), inside it.
    const printed = readFor(FINGERS, 'guitar');
    eq('strings together: the printed fingers', [printed.tl.events.map((e) => e.notes.map((n) => n.midi + ':' + n.pos.finger).join(' ')), neckFaults(printed.tl)],
      [['78:3 74:4 69:2 62:0', '78:2 74:3 69:1', '76:4', '79:1', '65:3', '77:1', ''], []]);
    eq('strings together: printed fingers belong to their key, on the piano to the hand', [/![1-5]!/.test(readFor(FINGERS, 'guitar', { transpose: 2 }).p.text), /![1-5]!/.test(readFor(FINGERS, 'piano', { transpose: 2 }).p.text)], [false, true]);
    // A key change inside a piece has each voice drawn from one line of text: the strings still have to find their notes.
    const turn = readFor(['X:1', 'M:4/4', 'L:1/4', '%%score (M B)', 'V:M clef=treble stem=up', 'V:B clef=treble stem=down', 'K:C',
      '[V:M] c e !s3!e2 | [K:G]', '[V:B] !s6!C4 | [K:G]', '[V:M] !s2!e !s4!e2 g |]', '[V:B] !s6!A,4 |]', ''].join('\n'), 'guitar').tl;
    eq('strings together: the strings asked for on both sides of a key change', turn.events.map((e) => e.notes.map((n) => n.midi + (n.string == null ? '' : '/' + (n.string + 1))).join(' ')), ['72 60/6', '76', '76/3', '76/2 57/6', '76/4', '79']);
    // Both voices on one string: the thumb plucks it, and one finger holds it down.
    const same = places(['D E F G | E4 |]', 'D4 | C4 |]']).events[0];
    eq('strings together: one string for two notes', [I.get('guitar').whereAll(same.notes), I.get('guitar').tipsAll(same)], ['5. tel 5. perde', ['Sağ el: başparmakla çek.', 'Sol el: 5. telde serçe (4).']]);
    // A fifth finger is a pianist's: its numbers are not for a neck.
    const five = readFor('X:1\nM:4/4\nL:1/4\nK:C\n!3!e !3!e !4!f !5!g | !5!g4 |]\n', 'guitar').tl;
    check('strings together: fingers of a piano are left out', five.events.every((e) => e.pos && e.pos.finger <= 4) && !/undefined/.test(five.events.map((e) => I.get('guitar').tips(e.midi, e).join(' ')).join(' ')), JSON.stringify(five.events.map((e) => e.pos)));
    // On the mandolin the first finger has two frets, so a hand "at the 4th fret" does not contradict a first finger at the 5th.
    const high = readFor('X:1\nM:4/4\nL:1/4\nK:C\n!s2!d !s1!d\' z2 |]\n', 'mandolin').tl;
    const said = I.get('mandolin').tips(high.events[0].midi, high.events[0]).join(' ');
    check('strings together: the hand\'s place on the mandolin', !/Elin/.test(said) || /işaret parmağı \d+ ve \d+\. perdeye basar/.test(said), said);
    for (const id of ['alto', 'trumpet', 'piano']) eq('strings asked for do not trouble the ' + id, soundsOf(readFor('X:1\nM:4/4\nL:1/4\nK:C\nc !s2!e g c\' |]\n', id).tl), [[72], [76], [79], [84]]);
    // Two notes that sound together never need one finger at two frets, not even when the second comes later.
    const later = places(['z ^c z e | z c z g |]', 'E4 | F4 |]']);
    eq('strings together: one finger, one fret', neckFaults(later), []);
    for (const x of document.getElementById('paper').querySelectorAll('div')) if (x.parentNode && x.parentNode.id === 'paper') x.remove();
  });

  await test('together: finger numbers', () => {
    const { box } = readFor(FINGERS, 'guitar', { names: true });
    const at = (voice) => [...box.querySelectorAll('.abcjs-note.abcjs-v' + voice)].flatMap((note) => {
      const heads = [...note.querySelectorAll('.abcjs-notehead')].map((x) => x.getBBox());
      return [...note.querySelectorAll('.bf-finger')].map((t) => ({ digit: t.textContent, y: Number(t.getAttribute('y')), top: Math.min(...heads.map((h) => h.y)), foot: Math.max(...heads.map((h) => h.y + h.height)) }));
    });
    const [upper, lower] = [at(0), at(1)];
    eq('finger numbers: all of them, and none taken for a name', [upper.map((x) => x.digit).sort().join(''), lower.map((x) => x.digit).join(''), [...box.querySelectorAll('.abcjs-annotation')].filter((x) => /\d/.test(x.textContent)).length], ['111223344', '3', 0]);
    check('finger numbers: the melody\'s over its notes, the bass\'s under them', upper.every((x) => x.y <= x.top) && lower.every((x) => x.y > x.foot), JSON.stringify([upper, lower]));
    eq('finger numbers: none on another or on a note', buriedNumbers(box), []);
    box.remove();
    eq('finger numbers: three fingers in words', I.get('piano').tipsAll({ notes: [5, 3, 1].map((finger) => ({ part: 0, finger })) }), ['Sağ elde 1, 3 ve 5. parmak.']);
  });

  await test('together: clefs', () => {
    // The left hand goes up into the treble clef and comes back; as in our pieces the clef is said again at the bars after
    // the change. Four bars to a line, a new key in the last one.
    const abc = ['X:1', 'M:4/4', 'L:1/4', '%%score {RH | LH}', 'V:RH clef=treble', 'V:LH clef=bass', 'K:D',
      '[V:RH] d4 | d4 | d4 | d4 |', '[V:LH] D,4 | D,4 | [K:clef=treble] d4 | [K:clef=treble] f4 |',
      '[V:RH] d4 | d4 | d4 | d4 |', '[V:LH] [K:clef=treble] d4 | f4 | d4 | f4 |',
      '[V:RH] d4 | [K:A] d4 | d4 | d4 |]', '[V:LH] [K:clef=bass] D,4 | [K:A] G,4 | D,4 | G,4 |]', ''].join('\n');
    const { p, tl, box } = readFor(abc, 'piano');
    const signs = (key) => (key.accidentals || []).map((a) => a.note + a.verticalPos).join(' ');
    eq('clefs: every line starts with the one that holds, the signature in its place for it', tl.tune.lines.map((l) => l.staff.map((x) => x.clef.type + ' ' + signs(x.key)).join(', ')),
      ['treble f10 c7, bass f8 c5', 'treble f10 c7, treble f10 c7', 'treble f10 c7, bass f8 c5']);
    eq('clefs: a signature inside a line has its signs in the right places', tl.tune.lines[2].staff.map((x) => x.voices[0].filter((el) => /^key/.test(el.el_type)).map(signs)), [['f10 c7 g11'], ['f8 c5 g9']]);
    eq('clefs: drawn at the start of a line and where they change', box.querySelectorAll('.abcjs-clef').length, 7);
    eq('clefs: the notes stay what they are', soundsOf(tl), soundsOf(p.base));
    box.remove();
    /** The clefs of every line and staff with the pitch at place 0, which has to fit the notes that follow. */
    const clefsOf = (abc1) => {
      const seen = readFor(abc1, 'piano');
      seen.box.remove();
      return seen.tl.tune.lines.filter((l) => l.staff).map((l) => l.staff.map((x) => {
        let at = x.clef.verticalPos;
        const wrong = x.voices[0].filter((el) => { if (el.el_type === 'clef') at = el.verticalPos; return el.pitches && el.pitches[0].pitch - el.pitches[0].verticalPos !== at; });
        return [x.clef, ...x.voices[0].filter((el) => el.el_type === 'clef')].map((c) => c.type).join('>') + (wrong.length ? ' but ' + wrong.length + ' notes stand wrong' : '');
      }).join(' + '));
    };
    // What a player may paste: the return to the first clef begins a line of the text, or a staff goes on alone.
    eq('clefs: back to the first one at the start of a line', clefsOf(['X:1', 'M:3/4', 'L:1/4', '%%staves {1 2}', 'V:1 clef=treble', 'V:2 clef=bass', 'K:F', 'V:1', "f a c' | c' a f | f a c' | c'3 |", 'V:2', 'F, A, C | F, A, C | [K:clef=treble] F A c | F3 |', 'V:1', "b g e | c' a f | g e c | f3 |]", 'V:2', '[K:clef=bass] C, E, G, | F, A, C | C, G, C | F,3 |]', ''].join('\n')),
      ['treble + bass>treble', 'treble + bass']);
    eq('clefs: a lower staff that stands alone', clefsOf(['X:1', 'M:4/4', 'L:1/4', 'V:1 clef=treble', 'V:2 clef=bass', 'K:D', 'V:1', 'd4 | d4 | d4 | d4 |', 'V:2', 'D,4 | D,4 | D,4 | D,4 |', '%%text Trio', 'V:2', 'D,4 | D,4 | D,4 | D,4 |]', ''].join('\n')), ['treble + bass', 'bass']);
    eq('clefs: from alto to tenor', clefsOf('X:1\nM:4/4\nL:1/4\nK:C clef=alto\nC D E F | [K:clef=tenor] G A B c |]\n'), ['alto>alto']);
    const tenor = readFor('X:1\nM:4/4\nL:1/4\nK:A clef=tenor\nA, B, C D | E4 |]\n', 'piano');
    eq('clefs: F and G sharp lie low in the tenor clef', signs(tenor.tl.tune.lines[0].staff[0].key), 'f4 c8 g5');
    tenor.box.remove();
  });

  await test('together: a clean page', () => {
    // Three voices on one staff, as in a guitar study: rests over running notes, accents, loudness, triplets, two repeats
    // that meet inside a line, one that begins with a line and an ending that does.
    const study = ['X:1', 'M:4/4', 'L:1/8', '%%score (M A B)', 'V:M clef=treble stem=up', 'V:A clef=treble stem=down', 'V:B clef=treble stem=down', 'K:A',
      '[V:M] x2 f2 e2 x2 | x2 !1!f2 e2 x2 :|', '[V:A] (3zAc (3zAc (3zAc (3zAc | (3z!4!B!2!d (3zBd (3zBd (3zBd :|', '[V:B] A,6 A,2 | !sfz!!3!G,6 G,2 :|',
      '[V:M] |: !>!e4 !>!B2 z2 | z2 e2 z4 |', '[V:A] |: [Ac]4 !>![ce]4 | z2 [GB]2 [GB]2 z2 |', '[V:B] |: A,4 z4 | !p!D6 x2 |',
      '[V:M] a2 g2 f2 e2 | a4 g4 | e8 |1', '[V:A] [ce]4 [ce]4 | [ce]4 [Bd]4 | G8 |1', '[V:B] A,8 | E,8 | E,8 |1',
      '[V:M] a8 :|2 a8 |]', '[V:A] [ce]8 :|2 [ce]8 |]', '[V:B] A,8 :|2 A,8 |]', ''].join('\n');
    const { p, tl, box } = readFor(study, 'guitar', { names: true });
    const plain = document.createElement('div');
    document.getElementById('paper').appendChild(plain);
    ABCJS.renderAbc(plain, p.text, { staffwidth: 868, add_classes: true, wrap: { minSpacing: 1.5, maxSpacing: 2.7, preferredMeasuresPerLine: 4 } });
    const kinds = (list) => [...new Set(list.map((x) => x.replace(/ in bar.*/, '')))].sort();
    eq('a clean page: what abcjs makes of it by itself', kinds(muddles(plain)), ['a repeat that begins at the end of a line', 'an ending that begins at the end of a line']);
    plain.remove();
    eq('a clean page: nothing lies on anything', [muddles(box), buriedNumbers(box)], [[], []]);
    eq('a clean page: where the lines begin and end', tl.tune.lines.map((l) => { const v = l.staff[0].voices[0].filter((x) => x.el_type === 'bar' || x.el_type === 'note'); return v.map((x) => (x.el_type === 'note' ? '.' : x.type.replace('bar_', '') + (x.startEnding ? '/' + x.startEnding : ''))).join(' ').replace(/(\. )+/g, ''); }),
      ['thin dbl_repeat thin', 'thin thin thin thin', 'invisible/1 right_repeat/2 thin_thick']);
    eq('a clean page: the same sounds in the same bars', [soundsOf(tl), tl.measures.map((m) => m.startW)], [soundsOf(p.base), p.base.measures.map((m) => m.startW)]);
    // A half rest that is pushed out of the staff takes a line along to sit on.
    const low = readFor(['X:1', 'M:4/4', 'L:1/4', '%%score (M B)', 'V:M clef=treble stem=up', 'V:B clef=treble stem=down', 'K:C', '[V:M] D D D D |]', '[V:B] B,2 z2 |]', ''].join('\n'), 'guitar');
    eq('a clean page: a rest under the staff', [muddles(low.box), low.box.querySelectorAll('.abcjs-rest .abcjs-ledger').length], [[], 1]);
    low.box.remove();
    // The check is not blind: signs that are put on something by hand are found.
    const scale = box.querySelector('svg').viewBox.baseVal.width / box.querySelector('svg').getBoundingClientRect().width;
    const putOn = (q, goal, down) => {
      const x = box.querySelector(q);
      const [a, b] = [x, box.querySelector(goal)].map((el) => el.getBoundingClientRect());
      const old = /translate\((\S+) (\S+)\)/.exec(x.getAttribute('transform') || '') || [0, 0, 0];
      x.setAttribute('transform', 'translate(' + (Number(old[1]) + (b.left + b.width / 2 - a.left - a.width / 2) * scale) + ' ' + (Number(old[2]) + (b.top + b.height / 2 - a.top - a.height / 2) * scale + down) + ')');
    };
    putOn('.abcjs-rest.abcjs-v1', '.abcjs-note.abcjs-v0 .abcjs-notehead', 0);
    putOn('[data-name="scripts.sforzato"]', '.abcjs-note.abcjs-v1 .abcjs-notehead', 0);
    putOn('.abcjs-note.abcjs-v1 .abcjs-annotation', '.abcjs-note.abcjs-v0 .abcjs-annotation', 0);
    putOn('.abcjs-dynamics', '.abcjs-note.abcjs-v2 .abcjs-annotation', 30);
    eq('a clean page: the check finds what lies wrong', kinds(muddles(box)), ['a name on a name', 'a rest on a note', 'a sign of loudness under the names', 'an accent on another voice']);
    box.remove();
  });

  await test('together: rows of names', () => {
    const rowsOf = (box) => {
      const stacks = new Map();
      for (const t of box.querySelectorAll('.abcjs-annotation')) { const note = t.closest('.abcjs-note'); if (!stacks.has(note)) stacks.set(note, []); stacks.get(note).push(Number(t.getAttribute('y'))); }
      const all = [...new Set([...stacks.values()].flat())].sort((a, b) => b - a);
      return { count: all.length, stacks: [...stacks.values()].map((ys) => ys.map((y) => all.indexOf(y)).sort((a, b) => a - b).join('')) };
    };
    const names = (music, width) => {
      const p = BF.score.prepare('X:1\nM:4/4\nL:1/16\nK:C\n' + music, { instrument: I.get('piano'), written: true, names: true });
      const box = document.createElement('div');
      document.getElementById('paper').appendChild(box);
      BF.score.render(box, p.text, { width, poly: true });
      const found = [rowsOf(box), muddles(box)];
      box.remove();
      return found;
    };
    // Names that fit into one row stay in it, moved a little; with less room some go up. A chord's names follow each other.
    const run = 'cdefgabc\' c\'bagfedc |]\n';
    const [wide, narrow] = [names(run, 700), names(run, 330)];
    eq('rows of names: one row where there is room', [wide[0].count, wide[1]], [1, []]);
    eq('rows of names: two where there is not', [narrow[0].count, narrow[1]], [2, []]);
    const [chords] = names('[ceg][ceg][ceg][ceg] [ceg][ceg][ceg][ceg] [ceg][ceg][ceg][ceg] [ceg][ceg][ceg][ceg] |]\n', 420);
    check('rows of names: the names of a chord in rows that follow each other', chords.stacks.length === 16 && chords.stacks.every((x) => x === '012' || x === '345'), JSON.stringify(chords));
  });

  await test('together: a long bar', () => {
    const drawn = (abc, width) => {
      const p = BF.score.prepare(abc, { instrument: I.get('piano'), written: true, names: true });
      const box = document.createElement('div');
      document.getElementById('paper').appendChild(box);
      const tl = BF.score.render(box, p.text, { width, poly: true });
      const svg = box.querySelector('svg');
      const found = {
        lines: svg.querySelectorAll('.abcjs-staff-wrapper').length,
        page: svg.viewBox.baseVal.width / width,
        bars: [p.base, tl].map((t) => t.measures.map((m) => m.startW).join()),
        sounds: tl.events.map((e) => e.startW + ':' + e.notes.map((n) => n.midi + n.letter)).join(' '),
        wrong: muddles(box)
      };
      box.remove();
      return found;
    };
    // [|] tells where a bar may go on in the next line. It is no bar line: it is not counted, and with room enough the bar stays whole.
    const piece = (at) => 'X:1\nM:4/4\nL:1/32\n%%score {R | L}\nV:R clef=treble\nV:L clef=bass\nK:G\n[V:R] g16 g16 | ' + 'cdefgabc\' '.repeat(2) + at + ' cdefgabc\' '.repeat(2) + '| g16- ' + at + 'g16 |]\n[V:L] G,32 | G,16 ' + at + ' G,16 | D,16 ' + at + ' G,16 |]\n';
    const [whole, parted, wide] = [drawn(piece('   '), 366), drawn(piece('[|]'), 366), drawn(piece('[|]'), 1000)];
    check('long bar: goes on in the next line on a phone', whole.page > 1.2 && parted.page < 1.05, JSON.stringify([whole.page, parted.page]));
    eq('long bar: whole where there is room', [wide.lines, wide.page < 1.01], [1, true]);
    eq('long bar: the same bars and sounds', [parted.bars, wide.bars, parted.sounds, parted.wrong], [whole.bars, whole.bars, whole.sounds, []]);
    eq('long bar: three of them', whole.bars[0], '0,1,2');
    const nocturne = drawn(BF.library.songs.find((x) => x.id === 'piyano-chopin-nokturn-9-2').abc, 366);
    check('long bar: the cadenza of the Nocturne fits a phone', nocturne.page < 1.2 && nocturne.bars[0].split(',').length === 38, JSON.stringify([nocturne.page, nocturne.bars[0].split(',').length]));
  });

  /** Draws a prepared piece as wide as asked, hands the timeline and the drawing to `look` and clears it away. */
  const drawnAt = (p, width, look) => {
    const box = document.createElement('div');
    box.style.width = width + 'px';
    document.getElementById('paper').appendChild(box);
    try { return look(BF.score.render(box, p.text, { width, poly: p.poly, hints: p.hints }), box); } finally { box.remove(); }
  };

  await test('together: a key or an octave that changes inside a repeat', () => {
    // By itself abcjs begins a section again in the key and the octave of its end. Everything has to sound as it stands on
    // the page, and alike on a narrow and a wide one.
    const pieces = {
      'a key': ['K:F\n|: F G A B | [K:G] F G A B :| c4 |]', '65 67 69 70 66 67 69 71 65 67 69 70 66 67 69 71 72'],
      'no signature at the start': ['K:C\n|: F G A B | [K:F] F G A B :| c4 |]', '65 67 69 71 65 67 69 70 65 67 69 71 65 67 69 70 72'],
      'the second section': ['K:F\nF G A B :: F G A B | [K:G] F G A B :| [K:C] F4 |]', '65 67 69 70 65 67 69 70 65 67 69 70 66 67 69 71 65 67 69 70 66 67 69 71 65'],
      'endings': ['K:F\n|: F G A B |1 [K:G] F G A B :|2 F G A B |]', '65 67 69 70 66 67 69 71 65 67 69 70 66 67 69 71'],
      'an ending that begins a line of the text': ["K:F\n|: c d e f | g a b c' | c' b a g |1 f e d c :|2\n[K:C] c d e f | g a b c' | b4 | b4 |]", '72 74 76 77 79 81 82 84 84 82 81 79 77 76 74 72 72 74 76 77 79 81 82 84 84 82 81 79 72 74 76 77 79 81 83 84 83 83'],
      'a clef with an 8': ['K:C clef=treble\n|: F G A B | [K:clef=treble-8] F G A B :| c4 |]', '65 67 69 71 53 55 57 59 65 67 69 71 53 55 57 59 60'],
      'a clef that loses its 8': ['K:C clef=treble-8\n|: F G A B | [K:clef=treble] F G A B :| c4 |]', '53 55 57 59 65 67 69 71 53 55 57 59 65 67 69 71 72'],
      'two voices': ['%%score (1 2)\nV:1\nV:2\nK:F\n[V:1] |: f g a b | [K:G] f g a b :| c4 |]\n[V:2] |: F4 | [K:G] F4 :| C4 |]', '65+77 79 81 82 66+78 79 81 83 65+77 79 81 82 66+78 79 81 83 60+72']
    };
    const sounds = (tl) => tl.events.map((e) => e.notes.map((n) => n.midi).sort().join('+')).join(' ');
    for (const [name, [music, want]] of Object.entries(pieces)) {
      const p = BF.score.prepare('X:1\nM:4/4\nL:1/4\n' + music + '\n', { instrument: I.get('piano'), written: true });
      eq('as it stands on the page: ' + name, [sounds(p.base), drawnAt(p, 340, sounds), drawnAt(p, 1000, sounds)], [want, want, want]);
    }
  });

  await test('together: lines of a text that are joined', () => {
    const head = 'X:1\nM:4/4\nL:1/4\n';
    // Where one line of the text ends with | and the next begins with |: the two are drawn as one sign, in every voice.
    // The names and the rests have to stay with their notes.
    const duet = BF.score.prepare(head + 'V:1\nV:2\nK:F\n[V:1] c4 | c4 |\n[V:2] F4 | F4 |\n[V:1] |: B4 | z4 | B4 | c4 :|\n[V:2] |: G4 | z4 | G4 | F4 :|\n', { instrument: null, written: true, names: true });
    const said = (tl) => tl.events.map((e) => (e.kind === 'note' ? N.noteName(e.midi, e.letter) : e.kind)).join(' ');
    const want = 'Do Do Si♭ rest Si♭ Do Si♭ rest Si♭ Do';
    eq('joined lines: two voices keep their names and rests', [said(duet.base), ...[340, 560, 700, 1000].map((w) => drawnAt(duet, w, said))], Array(5).fill(want));
    // Words and signs of both bar lines stay, too.
    const texts = (tl, box) => [...box.querySelectorAll('text')].map((t) => t.textContent.trim()).filter((t) => /[A-Z]/.test(t)).sort().concat([...box.querySelectorAll('[data-name^="scripts"]')].map((x) => x.getAttribute('data-name')));
    const both = (music) => drawnAt(BF.score.prepare(head + 'K:C\n' + music, { instrument: null, written: true, names: false }), 900, texts);
    eq('joined lines: words at both bar lines', both('c4 | d4 "^Fine"|]\n"^Trio"|: e4 | f4 :|\n'), ['Fine', 'Trio']);
    eq('joined lines: a word and a sign', both('c4 | d4 !D.C.!:|\n!segno!|: e4 | f4 :|\n'), ['D.C.', 'scripts.segno']);
    // A staff without lines has nothing to measure by.
    const bare = BF.score.prepare(head + '%%score (1 2)\nV:1\nV:2\nK:C stafflines=0\n[V:1] "Am"c2 z2 | "G"d4 |]\n[V:2] z2 C2 | D4 |]\n', { instrument: I.get('piano'), written: true, names: true });
    eq('joined lines: a staff without lines is drawn', drawnAt(bare, 340, (tl) => tl.events.length), 3);
  });

  await test('together: the accidentals and the fingers of a tremolo', () => {
    const music = (upper, lower) => 'X:1\nM:3/4\nL:1/32\n%%score (M A)\nV:M clef=treble stem=up\nV:A clef=treble stem=down\nK:Am\n' + `[V:M] ${upper} |]\n[V:A] ${lower} |]\n`;
    const drawing = (abc, width, look) => drawnAt(BF.score.prepare(abc, { instrument: I.get('guitar'), written: true, names: true }), width, look);
    /** How many accidentals are seen, one sign that two voices have for the same note counting once, and what they lie on. */
    const covered = (tl, box) => {
      const boxOf = (x) => x.getBoundingClientRect();
      const signs = [...box.querySelectorAll('.abcjs-note path:not(.abcjs-ledger)')].map((x) => ({ name: x.getAttribute('data-name') || 'stem', b: boxOf(x), note: x.closest('.abcjs-note') }));
      const accidentals = signs.filter((x) => /^accidentals/.test(x.name));
      const same = (a, o) => o.name === a.name && Math.hypot(o.b.left - a.b.left, o.b.top - a.b.top) < 1;
      const found = accidentals.flatMap((a) => signs.filter((o) => o.note !== a.note && Math.min(a.b.right, o.b.right) - Math.max(a.b.left, o.b.left) > 0.5 && Math.min(a.b.bottom, o.b.bottom) - Math.max(a.b.top, o.b.top) > 0.5
        && !same(a, o)).map((o) => a.name + ' on ' + o.name));
      return [accidentals.filter((a, i) => !accidentals.slice(0, i).some((o) => same(a, o))).length, found.join()];
    };
    const pieces = {
      'a sharp after the notes of the upper voice': [music('xBBB xBBB xBBB xBBB xBBB xBBB', 'x4 E4 ^G4 E4 G4 E4'), 1],
      'a sharp after a note of the lower voice': [music('xaaa xaaa x^ggg xggg xggg xggg', 'x4 B4 e4 B4 e4 B4'), 1],
      'a natural in each voice': [music('xBBB xBBB x=ccc xccc xddd xddd', 'x4 =F4 A4 F4 A4 F4'), 2],
      'signs of both voices at one moment': [music('_e8 ^g8 _b8', '^c8 _e8 ^f8'), 6],
      'one sharp for a note of both voices': [music('^c8 d8 ^c8', '^c4 B4 d8 ^c8'), 2]
    };
    for (const [name, [abc, count]] of Object.entries(pieces)) {
      eq('tremolo: ' + name, [340, 700, 1000].map((w) => drawing(abc, w, covered)), Array(3).fill([count, '']));
    }
    const alhambra = BF.library.songs.find((x) => x.id === 'gitar-tarrega-alhambra').abc;
    eq('tremolo: all the accidentals of the Alhambra', drawing(alhambra, 1000, covered)[1], '');
    // The finger of a tuplet with three beams stands over them, then come the tuplet's slur and number, then the names.
    const order = drawing(music('xaaa xa(3(a!4!ba) xggg xggg xggg xggg', 'x4 B4 e4 B4 e4 B4'), 1000, (tl, box) => {
      const middle = (x) => { const b = x.getBoundingClientRect(); return (b.left + b.right) / 2; };
      const finger = box.querySelector('.bf-finger');
      const at = middle(finger);
      const over = (x) => { const b = x.getBoundingClientRect(); return b.left < at + 3 && b.right > at - 3; };
      const digits = (x) => { const b = x.getBoundingClientRect(); return [b.top + b.height * 0.25, b.bottom - b.height * 0.25]; };
      const whole = (x) => { const b = x.getBoundingClientRect(); return [b.top, b.bottom]; };
      const from = (q, size) => { const all = [...box.querySelectorAll(q)].filter(over).map(size); return [Math.min(...all.map((x) => x[0])), Math.max(...all.map((x) => x[1]))]; };
      const rows = [from('.abcjs-annotation', digits), from('.abcjs-triplet text', digits), from('.abcjs-slur', whole), digits(finger), from('.abcjs-beam-elem', whole)];
      return rows.slice(1).map(([top], i) => top > rows[i][1] - 1.5);
    });
    eq('tremolo: names, number, slur, finger and beams from the top down', order, [true, true, true, true]);
  });

  await test('together: an accidental beside a grace note, an ornament and a dot', () => {
    const one = (notes) => `X:1\nM:3/4\nL:1/8\nK:C\n${notes} |]\n`;
    const two = (upper, lower, key = 'C') => `X:1\nM:3/4\nL:1/8\n%%score (M A)\nV:M clef=treble stem=up\nV:A clef=treble stem=down\nK:${key}\n[V:M] ${upper} |]\n[V:A] ${lower} |]\n`;
    /** The least room between an accidental and the signs of a kind at its height, in the units of the page. */
    const room = (kind) => (tl, box) => {
      const svg = box.querySelector('svg');
      const k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      const signs = [...box.querySelectorAll('.abcjs-note [data-name], .abcjs-staff-extra [data-name]')].map((x) => ({ x, name: (x.closest('.abcjs-note') ? '' : 'opening ') + x.getAttribute('data-name'), b: x.getBoundingClientRect() }));
      const beside = signs.filter((a) => /^accidentals/.test(a.name)).flatMap((a) => signs.filter((o) => o.x !== a.x && kind.test(o.name) && Math.min(a.b.bottom, o.b.bottom) - Math.max(a.b.top, o.b.top) > -k)
        .map((o) => (Math.max(a.b.left, o.b.left) - Math.min(a.b.right, o.b.right)) / k));
      return beside.length ? Math.min(...beside) : NaN;
    };
    const pieces = {
      'the flag of a grace note': [one('g2 {/g}_b2 g2'), /^flags\.ugrace/],
      'the flag of a grace note that has a sharp': [one('g2 {/^g}=b2 g2'), /^flags\.ugrace/],
      'a trill': [one('c2 !trill!_b2 c2'), /^scripts/],
      'an accent': [one('c2 !>!^F2 c2'), /^scripts/],
      'the dot of another voice': [two('f3 f3 | f3 f3', 'B^dBdBd | B^dBdBd'), /^dots/],
      'the sign of a voice with a grace note': [two('^e2 e2 e2', '{/B}^c2 c2 c2'), /^accidentals/],
      'the signatures, in the second voice': [two('=e6', '[=A=B=d]6', 'Ab'), /^opening /]
    };
    for (const [name, [abc, kind]] of Object.entries(pieces)) {
      const found = [340, 1000].map((w) => drawnAt(BF.score.prepare(abc, { instrument: I.get('piano'), written: true, names: true }), w, room(kind)));
      check('accidental: clear of ' + name, found.every((x) => x > 0.8), JSON.stringify(found));
    }
  });

  await test('together: room between the lines', () => {
    /** The names, the lowest signs and the uprights of the endings of every line, in the units of the page. */
    const measure = (id, width) => {
      const song = BF.library.songs.find((x) => x.id === id);
      return drawnAt(BF.score.prepare(song.abc, { instrument: I.get(song.instrument || 'alto'), written: !!song.instrument, names: true }), width, roomOf);
    };
    const roomOf = (tl, box) => {
      const svg = box.querySelector('svg');
      const page = svg.getBoundingClientRect();
      const k = page.width / svg.viewBox.baseVal.width;
      const place = (x) => { const b = x.getBoundingClientRect(); return { l: (b.left - page.left) / k, r: (b.right - page.left) / k, t: (b.top - page.top) / k, b: (b.bottom - page.top) / k, name: x.textContent }; };
      const lines = [...box.querySelectorAll('.abcjs-staff-wrapper')].map((g) => ({
        names: [...g.querySelectorAll('.abcjs-annotation')].map(place),
        signs: [...g.querySelectorAll('.abcjs-notehead, .abcjs-note path:not(.abcjs-ledger), .abcjs-dynamics')].map(place),
        uprights: [...g.querySelectorAll('.abcjs-ending path')].flatMap((x) => {
          const [b, own] = [place(x), x.getBBox()];
          return [...x.getAttribute('d').matchAll(/M (\S+) (\S+) L (\S+) (\S+)/g)].map((m) => m.slice(1).map(Number)).filter(([x1, y1, x2, y2]) => Math.abs(x1 - x2) < 0.5 && Math.abs(y1 - y2) > 4)
            .map(([x1, y1, , y2]) => ({ x: x1 + b.l - own.x, t: Math.min(y1, y2) + b.t - own.y, b: Math.max(y1, y2) + b.t - own.y }));
        }),
        foot: place(g).b
      }));
      let least = Infinity;
      lines.slice(1).forEach((line, i) => { for (const n of line.names) for (const q of lines[i].signs) if (q.r > n.l + 1 && q.l < n.r - 1) least = Math.min(least, n.t - q.b); });
      const crossed = lines.flatMap((line) => line.uprights.flatMap((u) => line.names.filter((n) => u.x > n.l + 1 && u.x < n.r - 1 && Math.min(u.b, n.b) - Math.max(u.t, n.t) > 5).map((n) => n.name)));
      return { lines: lines.length, least: Math.round(least * 10) / 10, crossed, ends: lines.reduce((sum, l) => sum + l.uprights.length, 0), cut: Math.max(...lines.map((l) => l.foot)) > svg.viewBox.baseVal.height + 1 };
    };
    for (const [id, width] of [['gitar-07', 1000], ['izmir-marsi', 995]]) {
      const m = measure(id, width);
      check('room between the lines: ' + id + ', names under what hangs over them', m.lines > 1 && m.least >= 3 && !m.cut, JSON.stringify(m));
    }
    for (const width of [375, 995]) {
      const m = measure('joplin-entertainer', width);
      check('room between the lines: an ending does not run through a name at ' + width, m.ends > 3 && !m.crossed.length && !m.cut, JSON.stringify(m));
    }
  });

  await test('together: pictures', () => {
    const { tl, box } = readFor(HANDS, 'piano');
    const stage = document.createElement('div');
    document.getElementById('paper').appendChild(stage);
    const P = BF.views.keys.panel(stage, I.get('piano'), {});
    P.setRange(43, 83);
    const keys = () => [...stage.querySelectorAll('.kbd-key')].filter((k) => k.matches('.is-on, .is-next')).map((k) => k.dataset.midi + (k.matches('.is-left') ? 'l' : 'r') + (k.matches('.is-held') ? 'h' : '') + (k.matches('.is-next') ? 'n' : '')).sort((a, b) => parseInt(a, 10) - parseInt(b, 10)).join(' ');
    P.show(tl.events[1]);
    const first = keys();
    P.show(tl.events[2]);
    const second = keys();
    P.show(tl.events[6], { ghost: true });
    eq('pictures: the keys of both hands, the held ones softer, the next ones pale', [first, second, keys()], ['50l 71r 74r', '55l 71rh 74rh', '43ln 50ln 67rn 71rn 74rn 79rn 83rn']);
    P.show(tl.events[5]);
    eq('pictures: whole octaves of the song', [stage.querySelectorAll('.kbd-key').length, keys()], [48, '50l']);
    const mini = (view, inst, e) => { stage.innerHTML = BF.views[view].mini(inst, e.midi, e); return stage; };
    let m = mini('keys', I.get('piano'), tl.events[1]);
    eq('pictures: an octave for each hand', [m.querySelectorAll('.m-white, .m-black, .m-key-on').length, m.querySelectorAll('.m-key-on:not(.left)').length, m.querySelectorAll('.m-key-on.left').length], [24, 2, 1]);
    m = mini('keys', I.get('piano'), tl.events[2]);
    eq('pictures: one when only one hand strikes', [m.querySelectorAll('.m-white, .m-black, .m-key-on').length, m.querySelectorAll('.m-key-on.left').length], [12, 1]);
    box.remove();

    const guitar = I.get('guitar');
    const g = readFor(VOICES, 'guitar');
    stage.textContent = '';
    const N2 = BF.views.strings.panel(stage, guitar, {});
    N2.setRange(57, 79, g.tl.events);
    const marks = () => [...stage.querySelectorAll('.fb-spot, .fb-open')].filter((x) => x.matches('.is-on, .is-next')).map((x) => (x.matches('.fb-open') ? 'o' : x.textContent) + (x.matches('.is-left') ? 'l' : '') + (x.matches('.is-held') ? 'h' : '')).sort().join(' ');
    N2.show(g.tl.events[6]);
    eq('pictures: a chord on the neck, its bass in its own colour', [marks(), stage.querySelectorAll('.fb-lit.is-on').length], ['1 3l o o', 4]);
    N2.show(g.tl.events[1]);
    eq('pictures: a bass that sounds on under the melody', marks(), '3lh o');
    m = mini('strings', guitar, g.tl.events[6]);
    eq('pictures: the small neck with every place', [[...m.querySelectorAll('.m-num')].map((x) => x.textContent).sort(), m.querySelectorAll('.m-open').length], [['1', '3'], 2]);
    g.box.remove();
    stage.remove();
  });

  // ------------------------------------------------------------------ the ocarina: its holes, its songs, its drawings
  await test('ocarina', () => {
    const x = I.get('ocarina');
    const f = (m) => x.fingering(m);
    eq('ocarina: twelve holes, closed or open, for each note', [...Array(21)].map((_, i) => f(69 + i)).filter((h) => !/^[xo]{12}$/.test(h)), []);
    eq('ocarina: no two notes with the same holes', new Set([...Array(21)].map((_, i) => f(69 + i))).size, 21);
    eq('ocarina: the scale of C', [72, 74, 76, 77, 79, 81, 83, 84].map(f), ['xxxxxxxxxxoo', 'xxxxxxxxxooo', 'xxxxxxxxoooo', 'xxxxxxxooooo', 'xxxxxxoooooo', 'xxxxoxoooooo', 'xxxooxoooooo', 'xxoooxoooooo']);
    eq('ocarina: all closed for the lowest, all open for the highest', [f(69), f(89)], ['xxxxxxxxxxxx', 'oooooooooooo']);
    eq('ocarina: a small hole only with its finger\'s own', [...Array(21)].map((_, i) => 69 + i).filter((m) => (f(m)[10] === 'x' && f(m)[3] !== 'x') || (f(m)[11] === 'x' && f(m)[7] !== 'x')), []);
    eq('ocarina: a word for the low and the high ones', [71, 72, 83, 84].map((m) => x.word(m)), ['kalın', '', '', 'ince']);
    // Every song in its list can be played whole.
    const cut = [];
    for (const s of BF.library.songsFor('ocarina').filter((y) => !y.instrument)) {
      const q = BF.score.prepare(s.abc, { instrument: x });
      if (q.warning || !noteMidis(BF.score.parse(q.text)).every((m) => x.inRange(m))) cut.push(s.id);
    }
    eq('ocarina: every song of its list whole in its range', cut, []);
    // The İzmir Marşı in the key of the lesson that prepares it.
    const lesson = noteMidis(BF.score.parse(BF.library.songs.find((s) => s.id === 'okarina-14').abc));
    const march = noteMidis(BF.score.parse(BF.score.prepare(izmir, { instrument: x }).text));
    check('ocarina: the last lesson is a part of the march as it is played', march.join().includes(lesson.slice(0, 16).join()), lesson.slice(0, 16).join() + ' in ' + march.slice(0, 60).join());

    const box = document.createElement('div');
    document.body.appendChild(box);
    const P = BF.views.ocarina.panel(box, x, {});
    const seen = () => [...box.querySelectorAll('.rec-hole')].map((g) => (g.classList.contains('is-on') && g.querySelector('.rec-cover').classList.contains('show') ? 'x' : 'o')).join('');
    const wrong = [];
    for (let m = x.min; m <= x.max; m++) { P.show({ midi: m }); if (seen() !== f(m)) wrong.push(m); }
    eq('ocarina: the drawing closes the note\'s holes', wrong, []);
    P.show({ midi: 72 }, { ghost: true });
    eq('ocarina: the next one while nothing sounds is pale', box.querySelector('svg').classList.contains('rec-ghost'), true);
    P.show(null);
    eq('ocarina: nothing for a rest', [seen(), box.querySelector('svg').classList.contains('rec-ghost')], ['oooooooooooo', false]);
    box.innerHTML = BF.views.ocarina.mini(x, 70);
    eq('ocarina: the small picture', [...box.querySelectorAll('circle')].map((c) => (c.getAttribute('class') === 'm-on' ? 'x' : 'o')).join(''), f(70));
    box.remove();
  });

  // ------------------------------------------------------------------ the valves beside the score, and their small pictures
  await test('valves', () => {
    const trumpet = I.get('trumpet');
    const box = document.createElement('div');
    document.getElementById('paper').appendChild(box);
    const P = BF.views.valves.panel(box, trumpet, { orientation: 'vertical' });
    // The three buttons, the numbers on the casings and the ring for no valve: x pressed, n pressed by the next note.
    const state = (sel) => [...box.querySelectorAll(sel)].map((g) => (g.classList.contains('is-on') ? 'x' : g.classList.contains('is-next') ? 'n' : 'o')).join('');
    const seen = () => [state('.vp'), state('.vp-plate'), state('.vp-none')].join(' ');
    eq('valves: three, numbered, none pressed', [[...box.querySelectorAll('.vp-plate')].map((g) => g.textContent).join(''), seen()], ['123', 'ooo ooo o']);
    const shown = (midi, o) => { P.show(midi && { midi }, o); return seen(); };
    eq('valves: Re presses the first and the third', shown(62), 'xox xox o');
    eq('valves: for Sol there is a ring over all three', shown(67), 'ooo ooo x');
    eq('valves: the next one while nothing sounds is pale', [shown(64, { ghost: true }), shown(72, { ghost: true })], ['nno nno o', 'ooo ooo n']);
    eq('valves: nothing for a rest or for a note the instrument has not', [shown(null), shown(40)], ['ooo ooo o', 'ooo ooo o']);
    shown(59);
    const tall = box.querySelector('svg').viewBox.baseVal.height;
    P.setOrientation('horizontal');
    check('valves: lower on a narrow screen, with the same note', box.querySelector('svg').viewBox.baseVal.height < 0.75 * tall && seen() === 'oxo oxo o', box.querySelector('svg').viewBox.baseVal.height + ' of ' + tall + ', ' + seen());

    const mini = (midi) => { box.innerHTML = BF.views.valves.mini(trumpet, midi); return [...box.querySelectorAll('circle')].map((c) => (c.getAttribute('class') === 'm-down' ? 'x' : 'o')).join('') + ' ' + box.textContent + (box.querySelector('.mini-none') ? ' none' : ''); };
    eq('valves: the small picture', [mini(56), mini(60), mini(61), mini(40)], ['oxx 123', 'ooo 123', 'xxx 123', 'ooo 123 none']);
    box.remove();

    // What is said of a note: what tells it from the others with the same valves comes first; the notes that are sharp by
    // nature get the slide on a trumpet.
    eq('valves: a note in words', [59, 60, 61, 69, 76, 84].map((m) => trumpet.where(m)), ['kalın · 2. piston', 'pistonsuz', '1, 2 ve 3. piston', '1 ve 2. piston', 'ince · pistonsuz', 'çok ince · pistonsuz']);
    const slid = [];
    for (let m = trumpet.min; m <= trumpet.max; m++) if (trumpet.tips(m).some((t) => /sürgü/.test(t))) slid.push(I.VALVES[m]);
    eq('valves: the slide for the first and the third valve together', slid, ['xxx', 'xox', 'xxx', 'xox']);
    check('valves: no such advice for the baritone', [54, 55, 61, 62].every((m) => !I.get('baritone').tips(m).some((t) => /sürgü/.test(t))), I.get('baritone').tips(62).join(' | '));
  });

  // ------------------------------------------------------------------ player (fake clock)
  class FakeEngine {
    constructor() { this.t = 0; this.notes = []; this.clicks = []; }
    now() { return this.t; }
    latency() { return 0; }
    playNote(midi, when, dur, o) { const v = { midi, start: when, dur, level: o && o.level || 1 }; this.notes.push(v); return v; }
    click(when, accent) { this.clicks.push({ start: when, accent }); }
    cancelFrom(t) {
      this.notes = this.notes.filter((n) => n.start < t - 0.001);
      this.clicks = this.clicks.filter((c) => c.start < t - 0.001);
    }
    releaseAll() {}
  }
  function makePlayer(abc) {
    const tl = BF.score.parse(abc);
    const log = { events: [], states: [], counts: [] };
    const p = new BF.Player({
      onEvent: (i) => log.events.push(i),
      onState: (s) => log.states.push(s),
      onCount: (n) => log.counts.push(n)
    });
    const eng = new FakeEngine();
    p.autoTick = false;
    p.setEngine(eng);
    p.load(tl, tl.info.msPerWhole);
    p.countIn = false;
    return { p, eng, log, tl };
  }
  function runUntil(ctx, tEnd, at) {
    for (let t = ctx.eng.t; t <= tEnd + 1e-9; t += 0.025) {
      ctx.eng.t = t;
      if (at) at(t);
      ctx.p.tick();
      ctx.p.frame();
    }
  }
  const SIMPLE = 'X:1\nM:4/4\nL:1/4\nQ:1/4=120\nK:C\nc d e f | g4 |]\n';

  await test('player', () => {
    let c = makePlayer(SIMPLE);
    c.p.play();
    runUntil(c, 5);
    eq('player: notes in order', c.eng.notes.map((n) => n.midi), [72, 74, 76, 77, 79]);
    const starts = c.eng.notes.map((n) => Math.round(n.start * 1000) / 1000);
    eq('player: note times at 120 bpm', starts, [0.08, 0.58, 1.08, 1.58, 2.08]);
    near('player: quarter sounds 90 %', c.eng.notes[0].dur, 0.45, 1e-9);
    near('player: whole note length', c.eng.notes[4].dur, 1.8, 1e-9);
    eq('player: events reported', c.log.events, [0, 1, 2, 3, 4]);
    eq('player: ends by itself', [c.p.playing, c.log.states[c.log.states.length - 1], c.p.pos], [false, 'ended', 0]);

    c = makePlayer(SIMPLE);
    c.p.countIn = true;
    c.p.play();
    runUntil(c, 3);
    eq('count-in: four ticks, first accented', [c.eng.clicks.length, c.eng.clicks[0].accent, c.eng.clicks[1].accent], [4, true, false]);
    near('count-in: music starts after one bar', c.eng.notes[0].start, 2.08, 1e-9);
    eq('count-in: counts shown', c.log.counts, [4, 3, 2, 1]);

    c = makePlayer(SIMPLE);
    c.p.setMetronome(true);
    c.p.play();
    runUntil(c, 5);
    eq('metronome: a tick per beat', c.eng.clicks.length, 8);
    eq('metronome: accents on bar lines', c.eng.clicks.map((k) => k.accent), [true, false, false, false, true, false, false, false]);

    c = makePlayer(SIMPLE);
    c.p.setSpeed(0.5);
    c.p.setLoop({ on: true, from: 1, to: 1, accel: true });
    c.p.play();
    runUntil(c, 30);
    check('loop: never leaves the bar', c.eng.notes.every((n) => n.midi !== 79), 'measure 2 played');
    check('loop: repeats', c.eng.notes.length >= 20, String(c.eng.notes.length));
    check('loop: speeds up each round, capped at 100 %', c.p.speed > 0.7 && c.p.speed <= 1, String(c.p.speed));
    const firstGap = c.eng.notes[1].start - c.eng.notes[0].start;
    near('loop: first round at 50 %', firstGap, 1, 1e-6);
    c.p.pause();

    c = makePlayer(SIMPLE);
    c.p.play();
    runUntil(c, 0.7);
    c.p.setSpeed(0.5);
    runUntil(c, 4);
    const e = c.eng.notes.find((n) => n.midi === 76);
    near('speed change: re-anchored mid-note', e.start, 0.705 + (0.5 - (0.705 - 0.08) / 2) * 4, 1e-6);
    eq('speed change: nothing doubled', c.eng.notes.map((n) => n.midi), [72, 74, 76, 77, 79]);

    c = makePlayer(SIMPLE);
    c.p.play();
    runUntil(c, 1.2);
    c.p.pause();
    eq('pause: resumes from the note on screen', [c.p.cursor, c.p.pos], [2, 0.5]);
    c.eng.notes = [];
    c.p.play({ countIn: false });
    runUntil(c, 1.3);
    eq('resume: starts with that note', c.eng.notes[0] && c.eng.notes[0].midi, 76);
    c.p.pause();

    c = makePlayer(SIMPLE);
    const steps = [c.p.step(1), c.p.step(1), c.p.step(-1), c.p.step(-1), c.p.step(-1)];
    eq('step: moves note by note and stops at the ends', steps, [0, 1, 0, 0, 0]);
    eq('step: plays each note', c.eng.notes.map((n) => n.midi), [72, 74, 72, 72, 72]);

    const beats = BF.player.buildBeats(BF.score.parse('X:1\nM:3/4\nL:1/4\nK:C\nG | c d e | f3 |]\n').measures, 0.25, 0.25);
    const aksak = 'X:1\nM:2+2+2+3/8\nL:1/8\nQ:1/4=120\nK:C\nc3 | d2 e2 f2 g3 | a9 |]\n';
    c = makePlayer(aksak);
    eq('aksak: beats of 2+2+2+3', [c.tl.uneven.at, c.tl.uneven.barW, c.tl.beatW, c.tl.beatsPerMeasure, c.tl.info.meter], [[0, 0.25, 0.5, 0.75], 1.125, 0.25, 4, { num: 9, den: 8 }]);
    eq('aksak: the pickup is the last beat of a bar', c.p.beats.map((b) => [b.w, b.accent]), [[0, false],
      [0.375, true], [0.625, false], [0.875, false], [1.125, false], [1.5, true], [1.75, false], [2, false], [2.25, false]]);
    c.p.countIn = true;
    c.p.play();
    runUntil(c, 3);
    eq('aksak: the count-in has the same beats', c.eng.clicks.map((k) => [Math.round(k.start * 1000) / 1000, k.accent]), [[0.08, true], [0.58, false], [1.08, false], [1.58, false]]);
    near('aksak: music starts after the long beat', c.eng.notes[0].start, 2.33, 1e-9);
    eq('aksak: counts shown', c.log.counts, [4, 3, 2, 1]);
    eq('aksak: usual meters keep even beats', BF.score.parse(SIMPLE).uneven, null);

    // A meter that changes on the way: every bar goes in its own beats, wherever it is started from.
    const SHOWN = [[0, true], [0.25, false], [0.5, false], [0.75, false]];
    const TURNS = 'X:1\nM:4/4\nL:1/8\nQ:1/4=60\nK:C\nc4 d4 | [M:6/16] c3/2d3/2 |\n[M:6/8] e3 f3 | [M:5/8] g5 | [M:4/4] c8 |]\n';
    c = makePlayer(TURNS);
    eq('changing meter: the beats of every bar', c.p.beats.map((b) => [b.w, b.accent]), SHOWN.concat([[1, true], [1.1875, false], [1.375, true], [1.75, false],
      [2.125, true], [2.375, false], [2.625, false]], SHOWN.map(([w, x]) => [w + 2.75, x])));
    const counted = (w) => { const { barW, beats: b } = c.p.countBar(w); return [barW, b.length]; };
    eq('changing meter: counted in as the bar goes that follows', [0, 1, 1.1875, 1.375, 2.75].map(counted), [[1, 4], [0.375, 2], [0.375, 2], [0.75, 2], [1, 4]]);
    c.p.countIn = true;
    c.p.seek(2);
    c.p.play();
    runUntil(c, 2);
    eq('changing meter: the count-in heard before the 6/16', [c.eng.clicks.slice(0, 2).map((k) => [Math.round(k.start * 1000) / 1000, k.accent]), c.log.counts.slice(0, 2), Math.round(c.eng.notes[0].start * 1000) / 1000], [[[0.08, true], [0.83, false]], [2, 1], 1.58]);
    eq('changing meter: one that stays the same says nothing of its bars', BF.score.parse(SIMPLE).measures.some((m) => 'beatW' in m || 'barW' in m), false);

    eq('beats: pickup counted from the bar line', beats.map((b) => [b.w, b.accent]), [[0, false], [0.25, true], [0.5, false], [0.75, false], [1, true], [1.25, false], [1.5, false]]);
  });

  await test('together: player', () => {
    const load = (tl) => {
      const eng = new FakeEngine();
      const player = new BF.Player({});
      player.autoTick = false;
      player.setEngine(eng);
      player.load(tl, 2000);
      player.countIn = false;
      player.articulation = 1;
      return { p: player, eng };
    };
    const { tl, box } = readFor(HANDS, 'piano');
    let c = load(tl);
    c.p.play();
    runUntil({ p: c.p, eng: c.eng }, 9);
    eq('together, played: every note of both hands once, at its time', c.eng.notes.map((n) => [n.midi, Math.round((n.start - 0.08) * 1000) / 1000, Math.round(n.dur * 1000) / 1000].join(' ')),
      ['67 0 1', '43 0 1', '74 1 1', '71 1 1', '50 1 0.5', '55 1.5 0.5', '79 2 3', '59 2 3', '55 2 3', '50 5 1', '83 6 2', '79 6 2', '74 6 2', '71 6 2', '67 6 2', '50 6 2', '43 6 2']);
    const of = (at) => c.eng.notes.filter((n) => Math.abs(n.start - 0.08 - at) < 1e-6);
    const loud = (notes) => Math.sqrt(notes.reduce((sum, n) => sum + n.level * n.level, 0));
    check('together, played: a chord is louder than a note, but not by as much as it has notes', loud(of(6)) > 1.05 && loud(of(6)) < 1.6 && loud(of(0)) > 0.9 && loud(of(0)) < 1.3, [loud(of(6)), loud(of(0))].join(' '));
    check('together, played: the left hand under the right one', of(0)[1].level < of(0)[0].level && of(1.5)[0].level === 1, JSON.stringify(of(0).map((n) => n.level)));
    c = load(BF.score.forHand(tl, 1));
    eq('one hand, played: the moments it strikes', c.p.notes, [0, 1, 2, 3, 5, 6]);
    c.p.play();
    runUntil({ p: c.p, eng: c.eng }, 9);
    eq('one hand, played: nothing of the other one', c.eng.notes.map((n) => n.midi), [43, 50, 55, 59, 55, 50, 50, 43]);
    box.remove();
    const v = readFor(VOICES, 'guitar');
    c = load(v.tl);
    c.p.play();
    runUntil({ p: c.p, eng: c.eng }, 9);
    const both = c.eng.notes.filter((n) => Math.abs(n.start - 2.08) < 1e-6);
    eq('voices, played: a pitch both voices share sounds once, for the longer of the two', both.map((n) => [n.midi, Math.round(n.dur * 1000) / 1000]), [[64, 2]]);
    v.box.remove();
  });

  // ------------------------------------------------------------------ flow view (what it draws, not how it looks)
  await test('flow', () => {
    // E5 covers thumb and 1, D5 adds 2 and 3, then a rest, then A5 with the thumb pinched; the last two are tied.
    const tl = BF.score.parse('X:1\nM:4/4\nL:1/4\nQ:1/4=120\nK:C\ne d z a- | a ^f2 z |]\n');
    const bars = BF.flow.noteBars(tl.events);
    eq('flow: one bar per note, a tie is one bar', bars.map((b) => [b.name, b.w0, b.w1]), [['Mi', 0, 0.25], ['Re', 0.25, 0.5], ['La', 0.75, 1.25], ['Fa♯', 1.25, 1.75]]);
    eq('flow: a view for every family of instruments', I.list.filter((x) => !BF.views[x.family] || !BF.views[x.family].Flow || !BF.views[x.family].panel || !BF.views[x.family].mini).map((x) => x.id), []);

    let c = makePlayer(SIMPLE);
    c.p.countIn = true;
    c.p.play();
    runUntil(c, 1.08);
    c.eng.t = 1.08; // the simulated timer steps past it by a fraction
    let h = c.p.heard();
    eq('heard: before the start during the count-in', [h.counting, h.startW], [true, 0]);
    near('heard: closes in on the start at playing speed', h.w, -0.5, 1e-6);
    runUntil(c, 3.08);
    c.eng.t = 3.08;
    h = c.p.heard();
    check('heard: counting over', !h.counting, 'still counting');
    near('heard: position after one second', h.w, 0.5, 1e-6);
    near('heard: rate', h.rate, 0.5, 1e-9);
    c.p.pause();
    eq('heard: stands still when paused', [c.p.heard().w, c.p.heard().rate], [c.p.pos, 0]);

    c = makePlayer(SIMPLE);
    c.p.setLoop({ on: true, from: 1, to: 1 });
    c.p.play();
    runUntil(c, 2.2);
    const strips = BF.flow.Flow.prototype.strips.call({ player: c.p, drag: null }, -0.2, 2.4);
    eq('flow: a loop repeats ahead and, once played, behind', strips.map((s) => s[0]), [-1, 0, 1, 2]);
    c.p.pause();
  });

  // ------------------------------------------------------------------ the flow's recorder: its thumb on the body's axis
  await test('flow recorder', () => {
    const paper = document.getElementById('paper');
    const make = (opts) => {
      const b = document.createElement('div');
      paper.appendChild(b);
      return [b, BF.recorder.create(b, opts)];
    };
    // In the drawing's units: upright, x = 112 + v and y = u (recorder.js).
    const at = (c) => c ? [+c.getAttribute('cx'), +c.getAttribute('cy')] : null;
    const pit = (b, i) => at(b.querySelector('.rec-hole[data-hole="' + i + '"] .rec-pit'));
    const num = (b, i) => { const t = b.querySelector('.rec-hole[data-hole="' + i + '"] .rec-num'); return [+t.getAttribute('x'), +t.getAttribute('y')]; };
    const link = (b) => { const l = b.querySelector('.rec-link'); return [+l.getAttribute('x1'), +l.getAttribute('x2')]; };
    const [plain] = make({});
    const [flow, flowRec] = make({ orientation: 'vertical', hands: false, numbers: 'left', thumb: 'axis', foot: 'axis' });
    // The score view's drawing stays as it was: the thumb's hole left of the body with its link, the numbers right
    // of the body, the hand labels with their brackets, no hole drawn as seen through the body, hole 7 a little right
    // of hole 6.
    eq('flow recorder: the score view\'s drawing is as before', [pit(plain, 0), link(plain).every((x) => x < 112), [1, 4, 7].every((i) => num(plain, i)[0] > 112),
      plain.querySelectorAll('.rec-hand').length, plain.querySelectorAll('.rec-bracket').length, plain.querySelectorAll('.rec-back').length, pit(plain, 7)[0] - pit(plain, 6)[0]], [[62, 262], true, true, 2, 2, 0, 3]);
    // The flow's: the thumb's hole on the body's axis, nine tenths of a hole spacing above hole 1 (clear of the head
    // joint's socket), drawn as a hole on the back seen through the wood: a dashed ring (app.css) under its cover and
    // the pinched thumb's half cover, with no pit, badge or link. Hole 7 in line with hole 6 (its foot joint turned).
    // All the numbers left of the body, the thumb's level with its hole; no hand labels.
    const thumb = flow.querySelector('.rec-hole[data-hole="0"]');
    const ring = thumb.querySelector('.rec-back');
    const cover = thumb.querySelector('.rec-cover:not(.rec-cover-half)');
    const step = pit(flow, 2)[1] - pit(flow, 1)[1];
    eq('flow recorder: the thumb on the body\'s axis, 0.9 of a hole spacing above hole 1, in line with holes 1 to 5, hole 7 under hole 6',
      [at(ring), !!ring && Math.abs(pit(flow, 1)[1] - at(ring)[1] - 0.9 * step) < 0.06, [1, 2, 3, 4, 5].every((i) => pit(flow, i)[0] === 112), pit(flow, 7)[0] === pit(flow, 6)[0]],
      [[112, 240.8], true, true, true]);
    const socket = Math.max(...[...flow.querySelectorAll('.rec-ring')].map((r) => +r.getAttribute('y') + +r.getAttribute('height')).filter((y) => y < at(cover)[1]));
    check('flow recorder: the thumb\'s cover clear of the head joint\'s socket', at(cover)[1] - +cover.getAttribute('r') - socket >= 3, JSON.stringify([at(cover), cover.getAttribute('r'), socket]));
    eq('flow recorder: the thumb\'s hole a ring under its covers, with no pit, badge or link',
      [thumb.querySelectorAll('.rec-back').length, thumb.querySelectorAll('.rec-pit, .rec-badge').length, flow.querySelectorAll('.rec-link').length, at(cover), at(thumb.querySelector('.rec-cover-half')),
        !!ring && !!cover && !!(ring.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING)],
      [1, 0, 0, [112, 240.8], [112, 240.8], true]);
    check('flow recorder: every number left of the body, the thumb\'s level with its hole', [0, 1, 2, 3, 4, 5, 6, 7].every((i) => num(flow, i)[0] < 112 - 26) && num(flow, 0)[1] === 240.8,
      JSON.stringify([0, 1, 7].map((i) => num(flow, i))));
    eq('flow recorder: no hand labels', [flow.querySelectorAll('.rec-hand').length, flow.querySelectorAll('.rec-bracket').length], [0, 0]);
    // The thumb's covers: the whole one for a closed hole, the half one for a pinched thumb, none for an open hole.
    const shown = (f) => { flowRec.setFingering(f); return [...thumb.querySelectorAll('.rec-cover')].map((c) => c.classList.contains('show')); };
    eq('flow recorder: the thumb\'s hole blue when closed, half when pinched, empty when open', [shown('xxxooooo'), shown('hxxxxooo'), shown('oxxooooo')], [[true, false], [false, true], [false, false]]);
    const H = BF.recorder.HOLES;
    eq('flow recorder: holesFor gives the holes as drawn', [BF.recorder.holesFor({}) === H, BF.recorder.holesFor({ thumb: 'axis' }).map((h) => [h.u, h.v]),
      BF.recorder.holesFor({ thumb: 'axis', foot: 'axis' }).map((h) => [h.u, h.v]), BF.recorder.holesFor({ foot: 'axis' }).map((h) => [h.u, h.v])],
    [true, [[240.8, 0]].concat(H.slice(1).map((h) => [h.u, h.v])), [[240.8, 0]].concat(H.slice(1, 7).map((h) => [h.u, h.v]), [[664, 0]]),
      H.slice(0, 7).map((h) => [h.u, h.v]).concat([[664, 0]])]);
    plain.remove();
    flow.remove();
    // E5, A5, F♯5, F6, then C7 and C4, both out of the alto's range.
    const tl = BF.score.parse('X:1\nM:4/4\nL:1/4\nK:C\ne a ^f f\' | c\'\' C z2 |]\n');
    const bars = BF.flow.noteBars(tl.events);
    eq('flow: register words of the note chips', bars.map((b) => b.reg + ' ' + b.name), [' Mi', 'ince La', 'ince Fa♯', 'çok ince Fa', ' Do', ' Do']);
    eq('flow: a note out of range has no fingering', bars.map((b) => [b.out, !!b.fingering]), [[false, true], [false, true], [false, true], [false, true], [true, false], [true, false]]);
  });

  // ------------------------------------------------------------------ importers
  const XML = `<?xml version="1.0" encoding="UTF-8"?>
<score-partwise version="3.1">
  <work><work-title>Deneme</work-title></work>
  <part-list><score-part id="P1"><part-name>Flüt</part-name></score-part></part-list>
  <part id="P1">
    <measure number="1">
      <attributes><divisions>6</divisions><key><fifths>0</fifths><mode>minor</mode></key><time><beats>4</beats><beat-type>4</beat-type></time></attributes>
      <direction><sound tempo="100"/></direction>
      <note><pitch><step>A</step><octave>4</octave></pitch><duration>6</duration><voice>1</voice><type>quarter</type><lyric><syllabic>begin</syllabic><text>İz</text></lyric></note>
      <note><pitch><step>E</step><octave>5</octave></pitch><duration>3</duration><voice>1</voice><type>eighth</type><lyric><syllabic>end</syllabic><text>mir</text></lyric></note>
      <note><pitch><step>E</step><octave>5</octave></pitch><duration>3</duration><voice>1</voice><type>eighth</type></note>
      <note><rest/><duration>6</duration><voice>1</voice><type>quarter</type></note>
      <note><pitch><step>G</step><alter>1</alter><octave>4</octave></pitch><duration>6</duration><voice>1</voice><type>quarter</type><tie type="start"/><notations><tied type="start"/></notations></note>
      <backup><duration>24</duration></backup>
      <note><pitch><step>C</step><octave>4</octave></pitch><duration>24</duration><voice>2</voice><type>whole</type></note>
    </measure>
    <measure number="2">
      <note><pitch><step>G</step><alter>1</alter><octave>4</octave></pitch><duration>6</duration><voice>1</voice><type>quarter</type><tie type="stop"/><notations><tied type="stop"/></notations></note>
      <note><pitch><step>A</step><octave>4</octave></pitch><duration>6</duration><voice>1</voice><type>quarter</type></note>
      <note><pitch><step>C</step><octave>5</octave></pitch><duration>6</duration><voice>1</voice><type>quarter</type></note>
      <note><chord/><pitch><step>E</step><octave>5</octave></pitch><duration>6</duration><voice>1</voice><type>quarter</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>2</duration><voice>1</voice><type>eighth</type><time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification><notations><tuplet type="start"/></notations></note>
      <note><pitch><step>C</step><octave>5</octave></pitch><duration>2</duration><voice>1</voice><type>eighth</type><time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification></note>
      <note><pitch><step>D</step><octave>5</octave></pitch><duration>2</duration><voice>1</voice><type>eighth</type><time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification><notations><tuplet type="stop"/></notations></note>
      <barline location="right"><bar-style>light-heavy</bar-style></barline>
    </measure>
  </part>
</score-partwise>`;
  const XML_MIDIS = [69, 76, 76, 68, 69, 76, 71, 72, 74];

  function checkXmlResult(prefix, r) {
    const tl = BF.score.parse(r.abc);
    eq(prefix + ': melody (first voice, top of chord)', noteMidis(tl), XML_MIDIS);
    eq(prefix + ': key, meter, tempo', [/^K:Am$/m.test(r.abc), /^M:4\/4$/m.test(r.abc), /^Q:1\/4=100$/m.test(r.abc)], [true, true, true]);
    near(prefix + ': length', tl.endW, 2, 1e-6);
    const g = tl.events.find((e) => e.midi === 68 && e.kind === 'note');
    near(prefix + ': tied G♯ lasts a half', g.durW, 0.5, 1e-9);
    eq(prefix + ': G♯ spelled', N.noteName(g.midi, g.letter), 'Sol♯');
    const trip = tl.events.filter((e) => e.kind === 'note').slice(-3).map((e) => Math.round(e.durW * 1200) / 1200);
    eq(prefix + ': triplet', trip, [1 / 12, 1 / 12, 1 / 12].map((x) => Math.round(x * 1200) / 1200));
    check(prefix + ': lyrics', /^w:.*İz-mir/m.test(r.abc), r.abc);
    eq(prefix + ': title', r.title, 'Deneme');
  }

  function crc32(bytes) {
    let c;
    const table = [];
    for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; table[n] = c >>> 0; }
    let crc = 0xffffffff;
    for (const b of bytes) crc = table[(crc ^ b) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }
  async function deflateRaw(bytes) {
    const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  async function makeZip(files) {
    const enc = new TextEncoder();
    const locals = [];
    const centrals = [];
    let offset = 0;
    for (const [name, text] of files) {
      const raw = enc.encode(text);
      const data = await deflateRaw(raw);
      const nameBytes = enc.encode(name);
      const crc = crc32(raw);
      const local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true); local.setUint16(8, 8, true);
      local.setUint32(14, crc, true); local.setUint32(18, data.length, true); local.setUint32(22, raw.length, true);
      local.setUint16(26, nameBytes.length, true);
      const central = new DataView(new ArrayBuffer(46));
      central.setUint32(0, 0x02014b50, true); central.setUint16(4, 20, true); central.setUint16(6, 20, true); central.setUint16(10, 8, true);
      central.setUint32(16, crc, true); central.setUint32(20, data.length, true); central.setUint32(24, raw.length, true);
      central.setUint16(28, nameBytes.length, true); central.setUint32(42, offset, true);
      locals.push(new Uint8Array(local.buffer), nameBytes, data);
      centrals.push(new Uint8Array(central.buffer), nameBytes);
      offset += 30 + nameBytes.length + data.length;
    }
    const cdSize = centrals.reduce((s, b) => s + b.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
    return new Blob([...locals, ...centrals, new Uint8Array(end.buffer)]).arrayBuffer();
  }

  function makeMidi() {
    const bytes = [];
    const u32 = (v) => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255];
    const u16 = (v) => [(v >>> 8) & 255, v & 255];
    const vlq = (v) => { const out = [v & 0x7f]; while ((v >>= 7)) out.unshift((v & 0x7f) | 0x80); return out; };
    const track = (events) => { const body = events.flat(); return [...'MTrk'].map((c) => c.charCodeAt(0)).concat(u32(body.length), body); };
    const q = 480;
    const t0 = track([
      [0, 0xff, 0x51, 3, 0x07, 0xa1, 0x20],
      [0, 0xff, 0x58, 4, 3, 2, 24, 8],
      [0, 0xff, 0x03, 5, 72, 97, 98, 101, 114],
      [0, 0xff, 0x2f, 0]
    ]);
    // C5 quarter, D5 quarter; then E5 half with a lower C4 under it (dropped); rest; G5 quarter.
    const t1 = track([
      [0, 0x90, 72, 90], vlq(q), [0x80, 72, 0],
      [0, 0x90, 74, 90], vlq(q - 10), [0x80, 74, 0],
      vlq(10), [0x90, 76, 90], [0, 0x90, 60, 90], vlq(2 * q), [0x80, 76, 0], [0, 0x80, 60, 0],
      vlq(q), [0x90, 79, 90], vlq(q), [0x80, 79, 0],
      [0, 0xff, 0x2f, 0]
    ].map((x) => (Array.isArray(x) ? x : [x])));
    bytes.push(...[...'MThd'].map((c) => c.charCodeAt(0)), ...u32(6), ...u16(1), ...u16(2), ...u16(q), ...t0, ...t1);
    return new Uint8Array(bytes).buffer;
  }

  await test('importers', async () => {
    const I = BF.importers;
    let r = I.fromSolfege('Do Re Mi Fa | Sol:2 Sol:2 | La La La La | Sol:4', {});
    let tl = BF.score.parse(r.abc);
    eq('solfège: pitches', noteMidis(tl), [72, 74, 76, 77, 79, 79, 81, 81, 81, 81, 79]);
    eq('solfège: bars', tl.measures.length, 4);
    near('solfège: length', tl.endW, 4, 1e-9);
    r = I.fromSolfege('ince Do  Do\'  La4  Sol#  Sib  Mi diyez  İNCE re', {});
    eq('solfège: octaves and accidentals', noteMidis(BF.score.parse(r.abc)), [84, 84, 69, 80, 82, 77, 86]);
    r = I.fromSolfege('Merhaba La (söz burada) Si', {});
    eq('solfège: unknown words reported', r.skipped, ['Merhaba']);
    r = I.fromSolfege('Do Re Mi Fa Sol La Si ince Do', { meter: '4/4' });
    eq('solfège: automatic bar lines', BF.score.parse(r.abc).measures.length, 2);
    r = I.fromSolfege('Do:3 Re:2', { meter: '4/4' });
    tl = BF.score.parse(r.abc);
    eq('solfège: notes tied across the bar', tl.events.map((e) => e.kind), ['note', 'note', 'tie']);
    let threw = false;
    try { I.fromSolfege('merhaba dünya', {}); } catch (e) { threw = true; }
    check('solfège: no notes → error', threw, 'no error');

    const abc = I.fromText('T:Test\nK:C\nCDE|', {});
    eq('text: ABC detected and completed', [abc.kind, /^X:1/m.test(abc.abc)], ['abc', true]);
    eq('text: solfège detected', I.fromText('La Si Do', {}).kind, 'solfege');

    checkXmlResult('MusicXML', I.fromMusicXml(XML, 'x'));
    const zip = await makeZip([
      ['META-INF/container.xml', '<?xml version="1.0"?><container><rootfiles><rootfile full-path="score.xml"/></rootfiles></container>'],
      ['score.xml', XML]
    ]);
    checkXmlResult('MXL', await I.fromMxl(zip, 'x'));
    const fileR = await I.fromFile(new File([zip], 'deneme.mxl'));
    eq('file: .mxl detected by content', fileR.kind, 'mxl');

    const midi = await I.fromFile(new File([makeMidi()], 'parca.mid'));
    tl = BF.score.parse(midi.abc);
    eq('MIDI: melody (highest line, quantized)', noteMidis(tl), [72, 74, 76, 79]);
    eq('MIDI: meter, tempo, title', [/^M:3\/4$/m.test(midi.abc), /^Q:1\/4=120$/m.test(midi.abc), midi.title], [true, true, 'Haber']);
    // C D | E(half, tied over the bar) | rest | G: G starts on the fifth quarter.
    near('MIDI: rest kept', tl.events.find((e) => e.midi === 79).startW, 1.25, 1e-9);

    eq('writer: length suffixes', [I.lengthSuffix(1), I.lengthSuffix(2), I.lengthSuffix(0.5), I.lengthSuffix(1.5), I.lengthSuffix(0.25)], ['', '2', '/2', '3/2', '/4']);
    eq('writer: split 5/16', I.splitDuration(5 / 16), [0.25, 0.0625]);
    eq('writer: minor leading tone', [I.spellInKey(68, 0, true), I.spellInKey(73, -1, true)], [{ letter: 4, alter: 1 }, { letter: 0, alter: 1 }]);
  });

  // ------------------------------------------------------------------ files of the user's, and chords in another key
  await test('files', async () => {
    const I = BF.instruments;
    const HEAD = 'X:1\nT:Deneme\nM:4/4\nL:1/4\n';
    const paper = document.createElement('div');
    /** Opens a text as the app does and tells what every event sounds in it, prepared and drawn at two widths. */
    const open = (abc, id, transpose) => {
      const q = BF.score.prepare(abc, { instrument: I.get(id), transpose: transpose || 0 });
      const show = (tl) => tl.events.map((e) => (e.notes ? e.notes.map((n) => n.midi).join('+') : e.midi)).filter(Boolean).join(' ');
      const seen = [900, 340].map((width) => show(BF.score.render(paper, q.text, { width, poly: q.poly, hints: q.hints })));
      return seen[0] === seen[1] ? seen[0] : seen.join(' // ');
    };
    // abcjs itself fails on these: a second voice's line that begins with a change of key, an invisible rest in a triplet.
    const two = HEAD + '%%score (1 2)\nV:1\nV:2\nK:C\n[V:1] c4 | d4 |\n[V:2] E4 | F4 |\n';
    const G = '72+64 74+65 72+64 78+66';
    for (const [what, abc, piano, trumpet] of [
      ['the key', two + '[V:1] [K:G] c4 | f4 |]\n[V:2] [K:G] E4 | F4 |]\n', G],
      ['without blanks', two + '[V:1][K:G]c4|f4|]\n[V:2][K:G]E4|F4|]\n', G],
      ['behind a new meter', two + '[V:1] [M:3/4][K:G] c3 | f3 |]\n[V:2] [M:3/4][K:G] E3 | F3 |]\n', G],
      ['behind a comment', two.replace('F4 |\n', 'F4 | % son\n') + '[V:1] [K:G] c4 | f4 |]\n[V:2] [K:G] E4 | F4 |]\n', G],
      ['with words', two.replace('d4 |\n', 'd4 |\nw: bir iki\n') + '[V:1] [K:G] c4 | f4 |]\nw: üç dört\n[V:2] [K:G] E4 | F4 |]\n', G],
      ['voices in lines of their own', HEAD + '%%score (1 2)\nV:1\nV:2\nK:C\nV:1\nc4 | d4 |\nV:2\nE4 | F4 |\nV:1\n[K:G] c4 | f4 |]\nV:2\n[K:G] E4 | F4 |]\n', G],
      ['merged voices', (two + '[V:1] [K:G] c4 | f4 |]\n[V:2] [K:G] E4 | F4 |]\n').replace('%%score (1 2)\n', '').replace('V:2\n', 'V:2 merge\n'), G],
      ['at the very beginning', HEAD + '%%score (1 2)\nV:1\nV:2\nK:C\n[V:1] [K:G] c4 | f4 |]\n[V:2] [K:G] E4 | F4 |]\n', '72+64 78+66'],
      ['three voices', HEAD + '%%score {(1 2) 3}\nV:1\nV:2\nV:3 clef=bass\nK:C\n[V:1] e4 |\n[V:2] c4 |\n[V:3] C,4 |\n[V:1] [K:G] f4 |]\n[V:2] [K:G] c4 |]\n[V:3] [K:G] F,4 |]\n', '76+72+48 78+72+54'],
      ['a triplet that begins with an invisible rest', HEAD + 'K:C\n(3xce c2 z | c4 |]\n', '72 76 72 72'],
      ['one with it in the middle and at the end', HEAD + 'K:C\n(3cxe (3:2:3 c e x z2 | c4 |]\n', '72 76 72 76 72']
    ]) {
      let error = '';
      let has = [];
      try { has = ['piano', 'trumpet', 'alto'].map((id) => open(abc, id)); } catch (e) { error = e.message; }
      eq('files: ' + what, [error, has[0]], ['', piano]);
      // On the others the melody, whichever key suits them.
      const top = piano.split(' ').map((x) => Number(x.split('+')[0]));
      for (const line of has.slice(1)) {
        const notes = line.split(' ').map(Number);
        eq('files: ' + what + ', as one line', notes.map((n) => n - notes[0]), top.map((n) => n - top[0]));
      }
      check('files: ' + what + ', counted when it is added', BF.score.parse(abc).events.some((e) => e.kind === 'note'), 'no note');
    }
    let refused = '';
    try { BF.score.parse('K:C\n'); } catch (e) { refused = 'error'; }
    eq('files: a text without music has no note', refused || BF.score.parse('K:C\n').events.filter((e) => e.kind === 'note').length, refused ? 'error' : 0);

    // Chords and voices moved to another key: no note gets two signs that had one, nothing sounds different, ties hold.
    const inside = (tune) => {
      const out = { graces: [], ties: 0, misread: 0 };
      const SIGN = { sharp: 1, dblsharp: 2, flat: -1, dblflat: -2, natural: 0 };
      const signature = (k) => Object.fromEntries((k.accidentals || []).map((a) => [a.note.toUpperCase(), SIGN[a.acc] || 0]));
      for (const line of tune.lines) for (const staff of line.staff || []) {
        const notes = [];
        staff.voices.forEach((voice, v) => {
          let key = signature(staff.key), bar = 0, t = 0, own = {};
          for (const x of voice) {
            if (/^key/.test(x.el_type)) { key = signature(x); own = {}; } else if (x.el_type === 'bar') { bar++; t = 0; own = {}; }
            if (x.el_type !== 'note') continue;
            if (x.gracenotes) out.graces.push((x.midiGraceNotePitches || []).map((g) => g.pitch));
            for (const q of x.pitches || []) {
              const letter = 'CDEFGAB'[((q.pitch % 7) + 7) % 7];
              if (q.accidental) own[q.pitch] = SIGN[q.accidental];
              if (q.endTie) out.ties++;
              notes.push({ bar, t, v, step: q.pitch, signed: !!q.accidental, tied: !!q.endTie, key: key[letter] || 0, sign: q.pitch in own ? own[q.pitch] : key[letter] || 0 });
            }
            t += x.duration || 0;
          }
        });
        // What a reader takes a note for: the last sign on its line in this bar, whichever voice has it.
        const seen = new Map();
        for (const n of notes.sort((a, b) => a.bar - b.bar || a.t - b.t || a.v - b.v)) {
          const id = n.bar + ':' + n.step;
          if (!n.signed && !n.tied && (seen.has(id) ? seen.get(id) : n.key) !== n.sign) out.misread++;
          if (n.signed) seen.set(id, n.sign);
        }
      }
      return out;
    };
    const twoSigns = (text) => (text.replace(/"[^"]*"|![^!]*!|%.*/g, '').match(/(\^\^|__)[A-Ga-g]/g) || []).length;
    const moved = (abc, id, transpose) => {
      const q = BF.score.prepare(abc, { instrument: I.get(id), written: true, transpose, names: false });
      const now = BF.score.timeline(ABCJS.renderAbc('*', q.text)[0], true);
      const notes = (tl, by) => tl.events.map((e) => [e.startW, (e.notes || []).map((n) => [n.midi + by, n.durW, n.part].join(':'))].join()).join(' ');
      const [a, b] = [inside(q.base.tune), inside(now.tune)];
      return {
        warning: q.warning, signs: twoSigns(q.text), misread: b.misread,
        same: notes(q.base, q.shift) === notes(now, 0) && a.graces.map((g) => g.map((m) => m + q.shift).join()).join(' ') === b.graces.join(' ') && a.ties === b.ties
      };
    };
    // Für Elise; ties and grace notes; two voices on a staff; chords with a double sharp of their own.
    for (const [id, song, transpose, signs] of [['piano', 'piyano-fur-elise', -1, 0], ['guitar', 'gitar-mars-kacanik', -1, 0], ['piano', 'piyano-chopin-prelud-28-4', -1, 0],
      ['guitar', 'gitar-mars-neside-i-zafer', -1, 0], ['guitar', 'gitar-bach-bourree-mi-minor', -1, 0], ['guitar', 'gitar-tarrega-gran-vals', -3, 3],
      // Four flats, and in the middle four sharps written one by one: a sharp of three, and two doubles side by side in a chord.
      ['piano', 'piyano-beethoven-patetik-2', -2, 0], ['piano', 'piyano-beethoven-patetik-2', 3, 0]]) {
      const s = BF.library.songsFor(id).find((x) => x.id === song);
      eq('files: ' + song + ' moved by ' + transpose, moved(s.abc, id, transpose), { warning: null, signs, misread: 0, same: true });
    }
    const chord = (key, body) => (BF.score.prepare(HEAD + 'K:' + key + '\n' + body + '\n', { instrument: I.get('piano'), written: true, transpose: -1, names: false }).text.match(/[\^_=]+[A-Ga-g]/g) || []).join(' ');
    eq('files: both ends of a tie are written alike', chord('Am', '^G4- | ^G4 |]'), '=G =G');
    eq('files: a grace note is written plainly too', chord('Am', '{^G}[Ac]2 A2 |]'), '=G ^G');
    // A sharp and the note above it at once would stand on one line: there the two signs are the lesser evil.
    eq('files: two notes of a chord do not share a line', chord('Am', '^G4 | [^GA]4 |]'), '=G ^^F');
    eq('files: but where that one makes way too, both are plain', chord('F', '[^G^A]4 |]'), '=G =A');
    eq('files: a note that would need three sharps, and those after it in its bar', moved(HEAD + '%%score (1 2)\nV:1\nV:2\nK:Ab\n[V:1] ^A2 A2 | A4 |]\n[V:2] E2 E2 | E4 |]\n', 'piano', -2), { warning: null, signs: 0, misread: 0, same: true });
    eq('files: the same for two voices', moved(HEAD + '%%score (1 2)\nV:1\nV:2\nK:Am\n[V:1] A2 ^G2 | ^G4 |]\n[V:2] ^G2 A2 | E4 |]\n', 'guitar', -1), { warning: null, signs: 2, misread: 0, same: true });

    // Every song has its advice, on every instrument.
    const silent = [];
    for (const id of I.list.map((x) => x.id)) for (const s of BF.library.songsFor(id)) if (!s.tip || s.tip.length < 40) silent.push(id + ' ' + s.id + ': ' + s.tip);
    eq('files: a song without advice', silent, []);
  });

  // ------------------------------------------------------------------ pitch detection
  await test('pitch', async () => {
    const sr = 48000;
    for (const f of [349.23, 440, 659.26, 880, 1174.66, 1567.98]) {
      const buf = new Float32Array(2048);
      for (let i = 0; i < buf.length; i++) {
        const t = i / sr;
        buf[i] = 0.5 * Math.sin(2 * Math.PI * f * t) + 0.08 * Math.sin(4 * Math.PI * f * t) + 0.05 * Math.sin(6 * Math.PI * f * t) + 0.01 * (Math.random() - 0.5);
      }
      const r = BF.pitch.yin(buf, sr);
      const cents = r ? 1200 * Math.log2(r.freq / f) : 999;
      check('YIN: ' + f + ' Hz within 5 cents', Math.abs(cents) < 5, 'cents ' + cents.toFixed(2));
    }
    check('YIN: silence gives nothing', BF.pitch.yin(new Float32Array(2048), sr) === null, 'detected');
    const ctx = new OfflineAudioContext(1, sr, sr);
    const eng = new BF.audio.AudioEngine(ctx);
    eng.playNote(69, 0.05, 0.5);
    const rendered = await settle(ctx.startRendering());
    const data = rendered.getChannelData(0);
    const win = data.slice(Math.round(0.3 * sr), Math.round(0.3 * sr) + 2048);
    const r = BF.pitch.yin(win, sr);
    const cents = r ? 1200 * Math.log2(r.freq / 440) : 999;
    check('synth: A4 note is in tune', Math.abs(cents) < 10, 'cents ' + cents.toFixed(2));
    let peak = 0;
    for (const x of data) peak = Math.max(peak, Math.abs(x));
    check('synth: audible and not clipping', peak > 0.05 && peak < 1, 'peak ' + peak);
    near('synth: silent after the release', Math.max(...data.slice(Math.round(0.8 * sr), Math.round(0.85 * sr)).map(Math.abs)), 0, 0.02);

    // The output latency is read once for the several asks of one frame, and anew as soon as the context starts or
    // stops (its getter takes the audio graph's lock).
    const lc = new OfflineAudioContext(1, sr, sr);
    const le = new BF.audio.AudioEngine(lc);
    let reads = 0;
    Object.defineProperty(lc, 'outputLatency', { get() { reads++; return 0.02; }, configurable: true });
    Object.defineProperty(lc, 'baseLatency', { value: 0.01, configurable: true });
    lc.dispatchEvent(new Event('statechange'));
    const lat = [le.latency(), le.latency(), le.latency()];
    eq('audio: the latency is read once for a frame\'s asks', [reads, lat.every((x) => Math.abs(x - 0.03) < 1e-9)], [1, true]);
    lc.dispatchEvent(new Event('statechange'));
    le.latency();
    eq('audio: and again at once when the context starts or stops', reads, 2);
    le.latAt -= 501;
    le.latency();
    eq('audio: and again after half a second', reads, 3);
    // Just after a start the output may read 0 until it runs: that is not kept, so the real figure counts from the
    // first frame it is there (not half a second later); once known, it is kept again. A 0 that stays (a browser
    // without the figure) is kept after a second.
    let out = 0;
    reads = 0;
    Object.defineProperty(lc, 'outputLatency', { get() { reads++; return out; }, configurable: true });
    lc.dispatchEvent(new Event('statechange'));
    const early = [le.latency(), le.latency()];
    out = 0.064;
    const late = [le.latency(), le.latency()];
    eq('audio: an output latency of 0 just after a start is read again, the real one kept from the first frame it is there',
      [early.map((x) => +x.toFixed(3)), late.map((x) => +x.toFixed(3)), reads], [[0.01, 0.01], [0.074, 0.074], 3]);
    out = 0;
    lc.dispatchEvent(new Event('statechange'));
    le.latNew -= 1001;
    reads = 0;
    le.latency();
    le.latency();
    eq('audio: and a 0 that stays is kept after a second', reads, 1);
    // In the first second after a start a figure is kept for a frame only, so that one read while it climbs (Chrome:
    // 0, 48, then 72 ms) is not kept for half a second and the notes do not step back when it is read again; after
    // that second, half a second again.
    out = 0.048;
    lc.dispatchEvent(new Event('statechange'));
    const climb = [le.latency()];
    out = 0.072;
    climb.push(le.latency());
    le.latAt -= 17;
    climb.push(le.latency());
    le.latNew -= 1001;
    le.latAt -= 17;
    out = 0.09;
    climb.push(le.latency());
    out = 0.12;
    le.latAt -= 17;
    climb.push(le.latency());
    eq('audio: in the first second a figure is kept for a frame only, then for half a second',
      climb.map((x) => +x.toFixed(3)), [0.058, 0.058, 0.082, 0.1, 0.1]);
  });

  // ------------------------------------------------------------------ release files
  async function swAssets() {
    const sw = await (await fetch('../sw.js', { cache: 'no-store' })).text();
    return JSON.parse('[' + /const ASSETS = \[([\s\S]*?)\];/.exec(sw)[1].replace(/'/g, '"') + ']');
  }

  await test('release', async () => {
    const html = await (await fetch('../index.html', { cache: 'no-store' })).text();
    const assets = await swAssets();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const refs = [...doc.querySelectorAll('script[src], link[href]')].map((x) => x.getAttribute('src') || x.getAttribute('href'));
    const missing = refs.filter((u) => !assets.includes(u));
    eq('service worker caches every file the page loads', missing, []);
    const manifest = await (await fetch('../manifest.webmanifest')).json();
    const iconMissing = manifest.icons.map((i) => i.src).filter((u) => !assets.includes(u));
    eq('service worker caches the manifest icons', iconMissing, []);
    const bad = [];
    for (const a of assets) {
      const res = await fetch('../' + (a === './' ? '' : a), { cache: 'no-store' });
      if (!res.ok) bad.push(a + ' ' + res.status);
    }
    eq('every cached file exists', bad, []);
    check('version is set', /^\d+\.\d+\.\d+$/.test(BF.VERSION), BF.VERSION);
    // Opened from the home screen as an app of its own: Chrome's tag, without which it warns about Apple's, and
    // Apple's, which iOS still reads.
    check('the page opens as an app in Chrome and on iOS', !!doc.querySelector('meta[name="mobile-web-app-capable"][content="yes"]') &&
      !!doc.querySelector('meta[name="apple-mobile-web-app-capable"][content="yes"]'), 'missing meta tag');
    // The flow view's help, in the app and in the README: the thumb's dashed ring, half dots and the twin holes, the
    // register words, a note out of range and its octave, listening.
    const plain = (t) => t.replace(/\*\*/g, '').replace(/\s+/g, ' ');
    const flowHelp = [...doc.querySelectorAll('#dlgHelp section')].find((s) => s.querySelector('h3') && s.querySelector('h3').textContent === 'Akış görünümü');
    const helpText = plain(flowHelp ? flowHelp.textContent : '');
    const readme = plain(await (await fetch('../README.md', { cache: 'no-store' })).text());
    const told = ['Kesik çizgili halka (0), flütün arkasındaki başparmak deliğidir.', 'Yarım dolu nokta', '6 ve 7 ikiz deliktir; yarım dolu noktada yalnız büyük deliği kapat.',
      'üstünde küçük “ince” ya da “çok ince” yazar', 'Adı kırmızı olan notayı bu flüt çalamaz', 'bir oktav kaydırabilirsin',
      'Dinle açıkken akış, sen doğru notayı çalana kadar bekler'];
    eq('help: the flow view explained in the app and in the README', told.filter((x) => !helpText.includes(x) || !readme.includes(x)), []);
  });

  // ------------------------------------------------------------------ the app itself
  // ------------------------------------------------------------------ practising with a video
  /** A video on a simulated clock. Like YouTube's player it is silent for 0.3 s after a jump. */
  function fakeVideo(length) {
    const v = {
      now: 0, at: 0, state: 'paused', speed: 1, silentUntil: 0, ready: true,
      title: () => 'Deneme videosu',
      time: () => v.at,
      duration: () => length,
      playing: () => v.state === 'playing' && v.now >= v.silentUntil,
      started: () => v.state === 'playing',
      ad: false,
      advertising: () => v.ad,
      rate: () => v.speed,
      setRate(r) { v.speed = r; },
      play() { v.state = 'playing'; },
      pause() { v.state = 'paused'; },
      seek(t) { v.at = t; v.silentUntil = v.now + 300; if (v.state === 'ended') v.state = 'paused'; },
      open() {},
      close() { v.state = 'closed'; },
      /** Lets time pass in the steps of the dialog's timer. */
      run(seconds, section) {
        for (let left = Math.round(seconds * 20); left > 0; left--) {
          v.now += 50;
          if (v.playing()) v.at = Math.min(length, v.at + 0.05 * v.speed);
          if (v.playing() && v.at >= length) { v.state = 'ended'; section.ended(); }
          section.tick();
        }
      }
    };
    return v;
  }

  await test('video', () => {
    const V = BF.video;
    const id = 'JrsY8eOSf4A';
    const links = [
      ['https://www.youtube.com/watch?v=' + id, 0],
      ['https://www.youtube.com/watch?list=PL123&v=' + id + '&t=1m15s', 75],
      ['https://youtu.be/' + id + '?si=abc&t=42', 42],
      ['m.youtube.com/watch?v=' + id, 0],
      ['https://music.youtube.com/watch?v=' + id, 0],
      ['https://www.youtube.com/shorts/' + id, 0],
      ['https://www.youtube.com/live/' + id + '?t=1h2m3s', 3723],
      ['https://www.youtube-nocookie.com/embed/' + id + '?start=9', 9],
      ['Şunu dinle: https://youtu.be/' + id + ' çok güzel', 0]
    ];
    eq('video: every kind of YouTube link is understood', links.map(([link]) => V.parseLink(link)), links.map(([, start]) => ({ id, start })));
    eq('video: other text is not', ['', 'merhaba', 'https://vimeo.com/12345', 'https://www.youtube.com/@kanal', 'https://youtu.be/kisa'].map(V.parseLink), [null, null, null, null, null]);
    eq('video: times', [V.formatTime(0), V.formatTime(83.46), V.formatTime(83.46, true), V.formatTime(59.97, true), V.formatTime(725)], ['0:00', '1:23', '1:23,5', '1:00,0', '12:05']);
    eq('video: names of heard notes', [66, 70, 75, 80, 82].map(V.heardName), ['Fa♯', 'Si♭', 'Mi♭', 'Sol♯', 'Si♭']);

    const start = (length, at) => {
      const v = fakeVideo(length);
      v.at = at;
      v.play();
      return { v, s: new V.Section(v, () => v.now) };
    };

    let { v, s } = start(100, 30);
    s.takeLast(5);
    eq('video: the last five seconds become the section', [s.a, s.b, s.on, v.at], [25, 30, true, 25]);
    v.run(5.2, s);
    check('video: plays to the end of the section', v.at > 29.5 && s.rounds === 0, v.at + ' s, rounds ' + s.rounds);
    v.run(0.5, s);
    check('video: then starts over', s.rounds === 1 && v.at < 26, v.at + ' s, rounds ' + s.rounds);
    v.run(10.6, s);
    eq('video: round after round', s.rounds, 3);

    s.turn = true;
    v.speed = 0.5;
    s.repeat();
    v.run(10.5, s);
    check('video: your turn after the round', !!s.waiting && v.state === 'paused', v.state + ' at ' + v.at);
    near('video: the pause lasts as long as the slowed section', s.waiting.total, 10600, 1);
    v.run(9, s);
    check('video: still waiting', !!s.waiting, 'went on too early');
    v.run(2, s);
    check('video: then the next round begins', !s.waiting && v.state === 'playing' && v.at < 26.5, v.state + ' at ' + v.at);
    v.run(10.5, s);
    s.toggle();
    v.run(15, s);
    check('video: the play button ends the exercise', !s.waiting && v.state === 'paused', v.state);
    s.toggle();
    check('video: playing again starts at the section', v.at === 25 && v.state === 'playing', v.state + ' at ' + v.at);
    v.run(10.5, s);
    v.run(1, s);
    v.play();
    v.run(0.2, s);
    check('video: starting the video by hand ends the waiting', !s.waiting && v.state === 'playing', 'still waiting');

    ({ v, s } = start(100, 30));
    s.takeLast(5);
    v.run(2, s);
    v.seek(70);
    v.run(4, s);
    check('video: a jump on the time bar may leave the section', v.at > 73 && s.rounds === 0, v.at + ' s');

    ({ v, s } = start(100, 40));
    s.startHere();
    check('video: the end is still open', s.pending && !s.complete && !s.on, JSON.stringify([s.a, s.b]));
    v.run(3, s);
    s.endHere();
    near('video: chosen start and end', s.length, 3, 0.051);
    check('video: and it repeats', s.on && v.at === 40, v.at + ' s');
    s.nudge('a', -0.2);
    near('video: start moved back', s.a, 39.8, 1e-9);
    near('video: the new start is heard', v.at, 39.8, 1e-9);
    s.nudge('b', 0.2);
    near('video: the end is heard from two seconds before', s.b - v.at, 2, 1e-9);
    s.nudge('a', 50);
    check('video: a section never turns inside out', s.length >= 0.6 - 1e-9, s.length + ' s');

    s.setRange(40, 44);
    s.shift(1);
    eq('video: next section', [s.a, s.b, v.at], [44, 48, 44]);
    s.shift(-1);
    s.shift(-1);
    eq('video: previous section', [s.a, s.b], [36, 40]);
    s.setRange(94, 98);
    s.shift(1);
    eq('video: the last section stays inside the video', [s.a, s.b], [96, 100]);
    v.run(5, s);
    check('video: a section may reach to the very end', s.rounds === 1 && v.state === 'playing' && v.at < 98, v.state + ' at ' + v.at);

    ({ v, s } = start(100, 0));
    s.setOn(true);
    eq('video: repeating at the very beginning takes the first seconds', [s.a, s.b], [0, 5]);
    s.setOn(false);
    v.run(7, s);
    check('video: without repeating it plays on', v.at > 6.5, v.at + ' s');

    const log = new V.NoteLog();
    const feed = (midi, rms, n) => {
      const out = [];
      for (let i = 0; i < n; i++) { const x = log.feed(midi ? { midi, cents: 0 } : null, rms); if (x) out.push(x); }
      return out;
    };
    eq('video: a held note is written once', feed(79, 0.2, 20), [79]);
    eq('video: one lost reading does not repeat it', [].concat(feed(null, 0.19, 1), feed(79, 0.2, 6)), []);
    eq('video: a slurred note is a new one', feed(77, 0.2, 5), [77]);
    eq('video: a tongued repetition counts again', [].concat(feed(77, 0.05, 2), feed(77, 0.2, 6)), [77]);
    eq('video: and so does a note after silence', [].concat(feed(null, 0.001, 6), feed(77, 0.2, 4)), [77]);
    eq('video: a passing squeak is ignored', [].concat(feed(90, 0.2, 2), feed(null, 0.001, 6)), []);
  });

  /** Opens a page in a frame. Waits as settle() does: the page's clock would leap over any one long timer on a busy computer. */
  async function loadFrame(src, width, height) {
    const f = document.createElement('iframe');
    f.width = width;
    f.height = height;
    f.src = src;
    const loaded = new Promise((resolve) => { f.onload = () => resolve(f); });
    document.getElementById('frames').appendChild(f);
    try { return await settle(loaded, 9000); } catch (e) { throw new Error('frame timeout: ' + src); }
  }

  await test('app', async () => {
    const f = await loadFrame('../index.html?test#/izmir-marsi', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    check('app: started', !!app, 'no BF.app');
    eq('app: no script errors', w.__bfErrors, []);
    eq('app: the recorder at first, as before there were others', [app.instrument.id, d.querySelector('.app').dataset.family, d.getElementById('instName').textContent], ['alto', 'holes', 'Alto blok flüt']);
    eq('app: songs listed, without the other instruments\' lessons', d.querySelectorAll('#songSelect optgroup:not([label="Dinleyerek çalış"], [label="Yeni nota"]) option').length, BF.library.songs.filter((s) => !s.instrument || s.instrument === 'alto').length);
    {
      const sel = d.getElementById('songSelect');
      sel.value = 'add:';
      sel.dispatchEvent(new w.Event('change'));
      eq('app: the song list\'s last entry opens the dialog for a new song', [d.getElementById('dlgAdd').open, sel.value, app.state.song.id], [true, 'izmir-marsi', 'izmir-marsi']);
      d.getElementById('dlgAdd').close();
    }
    eq('app: İzmir opened', [app.state.song.id, d.getElementById('songTitle').textContent], ['izmir-marsi', 'İzmir Marşı']);
    eq('app: score drawn with names', d.querySelectorAll('#score .abcjs-annotation').length, 455);
    check('app: the advice of the march', !d.getElementById('songTip').hidden && /^Önce Adım 15 ve 16'yı çal/.test(d.getElementById('songTip').textContent), d.getElementById('songTip').textContent);
    check('app: upright recorder on wide screens', !!d.querySelector('#flute svg.recorder-vertical'), 'no vertical recorder');
    eq('app: first note shown before playing', [d.getElementById('nowName').textContent, d.getElementById('nowLabel').textContent], ['Sol', 'İlk nota']);
    eq('app: notes of the song', [...d.querySelectorAll('#songNotes .sn span')].map((x) => x.textContent), ['Fa♯', 'Sol', 'La', 'Si♭', 'Do', 'Do♯', 'Re', 'Mi♭', 'ince Fa♯', 'ince Sol', 'ince La', 'ince Si♭', 'ince Do']);
    check('app: metadata', /Mehmet Ali Bey \(1825–1895\) · Sol minör · 2\/4 · 174 ölçü · Fa♯4–Do6/.test(d.getElementById('songMeta').textContent), d.getElementById('songMeta').textContent);
    eq('app: speed shown', d.getElementById('speedOut').textContent, '%70 · ♩ 80');

    app.stepNote(1);
    eq('app: first step shows the opening G5', d.getElementById('nowName').textContent, 'Sol');
    check('app: current note highlighted', d.querySelectorAll('#score .bf-on').length > 0, 'no highlight');
    await wait(450); // the address is updated 400 ms after the last move
    eq('app: deep link follows', w.location.hash, '#/izmir-marsi/1');
    const cursorMidi = () => app.state.tl.events[app.state.cursor].midi;
    // The intro runs G5 F♯5 E♭5 D5: the fourth note shows the D5 fingering.
    for (let i = 0; i < 20 && cursorMidi() !== 74; i++) app.stepNote(1);
    eq('app: D5 fingering', [d.getElementById('nowName').textContent, d.querySelectorAll('#flute .rec-hole.is-on').length, d.querySelectorAll('#flute .rec-hole.is-half').length], ['Re', 3, 0]);
    for (let i = 0; i < 400 && cursorMidi() !== 81; i++) app.stepNote(1);
    eq('app: A5 needs the thumb pinched', [d.getElementById('nowName').textContent, d.querySelectorAll('#flute .rec-hole.is-half').length, d.querySelectorAll('#flute .rec-cover-half.show').length], ['La', 1, 1]);
    check('app: thumb tip shown', /tırnağınla/.test(d.getElementById('nowTips').textContent), d.getElementById('nowTips').textContent);

    app.shiftTone(2);
    eq('app: transposed to A minor', [app.state.prep.shift, app.state.prep.info.key, d.getElementById('toneBadge').textContent], [2, 'Am', 'Ton +2']);
    eq('app: position kept after transposing', d.getElementById('nowName').textContent, 'Si');
    app.shiftTone(-2);

    const bar = app.state.tl.events[app.state.cursor].measure;
    app.toggleLoop();
    eq('app: loop starts at the current bar', [app.player.loop.on, app.player.loop.from, app.player.loop.to], [true, bar, bar + 1]);
    app.toggleLoop();

    // The flow view: same song, same position, drawn on a canvas over the score.
    const scoreWidth = d.getElementById('scoreScroll').clientWidth;
    d.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'a', bubbles: true }));
    eq('app: A opens the flow view', [d.getElementById('flow').hidden, d.querySelector('input[name="view"][value="flow"]').checked, app.settings.view], [false, true, 'flow']);
    eq('app: the score keeps its width underneath', d.getElementById('scoreScroll').clientWidth, scoreWidth);
    await wait(100);
    app.flow.draw();
    const canvas = d.querySelector('#flow canvas');
    const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    const colors = new Set();
    for (let i = 0; i < pixels.length; i += 4 * 97) colors.add(pixels[i] << 16 | pixels[i + 1] << 8 | pixels[i + 2]);
    check('app: flow view is drawn', canvas.width > 500 && colors.size > 10, canvas.width + ' px, ' + colors.size + ' colors');
    eq('app: the note at the holes is the current note', app.flow.active && app.flow.active.index, app.state.cursor);
    const pointer = (type, x, y) => {
      const r = canvas.getBoundingClientRect();
      canvas.dispatchEvent(new w.PointerEvent(type, { pointerId: 1, clientX: r.left + x, clientY: r.top + y, bubbles: true }));
    };
    const ahead = app.flow.hits.find((x) => x.index > app.state.cursor + 1);
    // Halfway down the rows, inside every column's tap area.
    const rowsMid = (app.flow.L.rowY[1] + app.flow.L.rowY[7]) / 2;
    pointer('pointerdown', ahead.x0 + 4, rowsMid);
    pointer('pointerup', ahead.x0 + 4, rowsMid);
    eq('app: tapping a note in the flow goes there', app.state.cursor, ahead.index);
    const before = app.state.cursor;
    const firstStart = app.player.pos;
    pointer('pointerdown', 600, 60);
    pointer('pointermove', 200, 60);
    const dragged = app.player.pos;
    pointer('pointerup', 200, 60);
    check('app: dragging left moves forward in the song', app.state.cursor > before && Math.abs(dragged - firstStart - 400 / app.flow.L.px) < 0.2, [firstStart, dragged, 400 / app.flow.L.px].join(' '));

    // Pause and play again at once, while the picture still glides back: one drawing per frame (a second
    // loop used to start whenever a note was shown inside the flow's own frame), and none once it rests.
    // Frames and the audio clock are simulated, so the count does not depend on the machine.
    {
      const P = app.player;
      const flow = app.flow;
      const frames = [];
      const realRaf = w.requestAnimationFrame;
      const realCaf = w.cancelAnimationFrame;
      let ids = 0;
      w.requestAnimationFrame = (cb) => { frames.push({ id: ++ids, cb }); return ids; };
      w.cancelAnimationFrame = (id) => { const k = frames.findIndex((x) => x.id === id); if (k >= 0) frames.splice(k, 1); };
      if (flow.raf > 0) { realCaf.call(w, flow.raf); flow.raf = 0; }
      const saved = { engine: P.engine, autoTick: P.autoTick };
      const eng = new FakeEngine();
      P.autoTick = false;
      P.setEngine(eng);
      let draws = 0;
      const draw = Object.getPrototypeOf(flow).draw;
      flow.draw = function () { draws++; return draw.apply(this, arguments); };
      const vsync = (n) => {
        for (let k = 0; k < n; k++) {
          eng.t += 1 / 60;
          P.tick();
          for (const f of frames.splice(0)) f.cb(eng.t * 1000);
        }
      };
      try {
        P.play({ countIn: false });
        vsync(45);
        P.pause();
        vsync(2);
        const gliding = flow.raf !== 0;
        P.play({ countIn: false });
        vsync(10);
        draws = 0;
        vsync(90);
        check('app: one flow drawing per frame after a quick pause and play', gliding && draws / 90 <= 1.2, (gliding ? '' : 'the flow had already settled; ') + draws + ' drawings in 90 frames');
        P.pause();
        vsync(120);
        check('app: the flow rests once nothing moves', frames.length === 0 && flow.raf === 0, frames.length + ' frames still asked for');
      } finally {
        if (P.playing) P.pause();
        delete flow.draw;
        P.setEngine(saved.engine);
        P.autoTick = saved.autoTick;
        w.requestAnimationFrame = realRaf;
        w.cancelAnimationFrame = realCaf;
      }
    }

    // When the recorder shows a fingering, and what the first frames of a start show. Frames and the audio clock
    // are simulated as above; the times come from the song.
    {
      const P = app.player;
      const flow = app.flow;
      const frames = [];
      const realRaf = w.requestAnimationFrame;
      const realCaf = w.cancelAnimationFrame;
      let ids = 0;
      w.requestAnimationFrame = (cb) => { frames.push({ id: ++ids, cb }); return ids; };
      w.cancelAnimationFrame = (id) => { const k = frames.findIndex((x) => x.id === id); if (k >= 0) frames.splice(k, 1); };
      if (flow.raf > 0) { realCaf.call(w, flow.raf); flow.raf = 0; }
      const saved = { engine: P.engine, autoTick: P.autoTick, speed: Math.round(P.speed * 100), effects: flow.effects, countIn: P.countIn };
      const eng = new FakeEngine();
      P.autoTick = false;
      P.setEngine(eng);
      const vsync = (n) => {
        for (let k = 0; k < n; k++) {
          eng.t += 1 / 60;
          P.tick();
          for (const fr of frames.splice(0)) fr.cb(eng.t * 1000);
        }
      };
      const until = (t) => { while (eng.t < t - 1e-9) vsync(1); };
      // Plays from a note without a count-in, as a tap does; returns when its onset is heard.
      const playFrom = (bar) => {
        if (P.playing) P.pause();
        P.seek(bar.index);
        vsync(30);
        P.play({ countIn: false });
        const h = P.heard();
        return eng.t + (h.startW - h.w) / h.rate;
      };
      // The next column's x against where the audio clock puts it: its dots reach their holes as the note is heard.
      const nextOff = () => {
        if (flow.iNext < 0) return null;
        const b = flow.pBar[flow.iNext];
        return Math.abs(flow.pX[flow.iNext] - (flow.L.lineX + (b.w0 - P.heard().w) * flow.L.px));
      };
      try {
        app.setSpeedPct(100);
        flow.effects = true;
        P.countIn = true;
        const spw = app.state.prep.info.msPerWhole / 1000 / P.speed;
        const sec = (b) => (b.w1 - b.w0) * spw;
        const bars = flow.bars;
        const pairs = bars.slice(0, -1).map((b, k) => [b, bars[k + 1]]);
        const changes = ([a, b]) => a.fingering && b.fingering && a.fingering !== b.fingering;
        const joined = pairs.filter((x) => Math.abs(x[1].w0 - x[0].w1) < 1e-6 && changes(x));
        const slow = joined.find((x) => sec(x[0]) >= 0.7);
        const fast = joined.find((x) => sec(x[0]) <= 0.3);
        const rest = pairs.find((x) => x[1].w0 - x[0].w1 > 1e-6 && changes(x));
        check('flow: the song has the notes these checks need', slow && fast && rest, JSON.stringify([!!slow, !!fast, !!rest]));

        // The holes turn blue as the note is heard, not before: every frame shows the fingering of the note the audio
        // clock is in (frames within half a pixel of a note's start or end may show either). And every frame, the
        // next column stands where the audio clock puts it, within a pixel.
        let t0 = playFrom(slow[0]);
        until(t0 + sec(slow[0]) - 0.25);
        const wrong = [];
        const offs = [];
        while (eng.t < t0 + sec(slow[0]) + 0.25) {
          vsync(1);
          const x = P.heard().w;
          const edge = bars.some((b) => Math.min(Math.abs(b.w0 - x), Math.abs(b.w1 - x)) * flow.L.px < 0.5);
          const sounding = bars.find((b) => b.w0 <= x && x < b.w1);
          if (!edge && flow.recShown !== (sounding ? sounding.fingering : null)) wrong.push(((x - slow[1].w0) * flow.L.px).toFixed(1));
          const o = nextOff();
          if (o !== null) offs.push(o);
        }
        check('flow: the holes turn blue as the note is heard', wrong.length === 0, 'wrong at ' + wrong.join(' ') + ' px from the onset');
        check('flow: the next column where the audio clock puts it, within a pixel', offs.length > 20 && Math.max(...offs) <= 1, offs.length + ' frames, worst ' + Math.max(...offs).toFixed(3) + ' px');
        // With effects on, a long note's holes brighten as it lands.
        check('flow: a long note\'s holes brighten as it lands', flow.flashBar === slow[1] || (sec(slow[1]) < 0.42 && !flow.flashBar), JSON.stringify([flow.flashBar && flow.flashBar.index, slow[1].index, sec(slow[1])]));

        // A fast note: the brightening would only flicker, so there is none.
        t0 = playFrom(fast[0]);
        let flashed = false;
        while (eng.t < t0 + sec(fast[0]) - 0.02) {
          vsync(1);
          if (flow.flashBar === fast[0]) flashed = true;
        }
        eq('flow: no brightening in a fast run (' + sec(fast[0]).toFixed(2) + ' s)', flashed, false);

        // In a rest the recorder shows no fingering.
        t0 = playFrom(rest[0]);
        until(t0 + sec(rest[0]) + Math.min(0.1, (rest[1].w0 - rest[0].w1) * spw / 2));
        eq('flow: in a rest the recorder shows no fingering', [flow.active, flow.recShown], [null, null]);

        // Paused on a note: its fingering stands, and the next note's column is the next one to land.
        t0 = playFrom(slow[0]);
        until(t0 + 0.2);
        P.pause();
        vsync(30);
        eq('flow: paused, the note\'s fingering stands and the next column comes next', [flow.active === slow[0], flow.recShown === slow[0].fingering, flow.iNext >= 0 && flow.hits[flow.iNext].index],
          [true, true, slow[1].index]);
        eq('flow: the recorder is never faint', flow.recBox.classList.contains('rec-ghost'), false);

        // Playing on without a count-in (a resume, a tap): the short lead before the first note is no count, so the
        // note stays in its holes with its fingering, from the first frame.
        P.play({ countIn: false });
        const seen = [];
        for (let k = 0; k < 6; k++) {
          vsync(1);
          seen.push([flow.active && flow.active.index, flow.recShown === slow[0].fingering, flow.countShown]);
        }
        check('flow: playing on without a count-in keeps the note in its holes', seen.every((x) => x[0] === slow[0].index && x[1] && !x[2]), JSON.stringify(seen));
        P.pause();
        vsync(30);
        // With a count-in, the view counts and the recorder waits with no fingering. The music goes a bar back: the
        // columns appear there and fade in, with no glide against the flow, then close in on the holes with the clock.
        P.play();
        const appear = [];
        for (let k = 0; k < 18; k++) {
          vsync(1);
          appear.push([flow.off, +flow.fadeIn.toFixed(2), nextOff()]);
        }
        eq('flow: a count-in shows its digit', [flow.countShown > 0, flow.recShown, flow.active], [true, null, null]);
        check('flow: a count-in fades the columns in where it puts them, with no glide', appear.every((x) => x[0] === 0 && x[2] !== null && x[2] <= 1) && appear[0][1] < 0.5 && appear[appear.length - 1][1] === 1,
          JSON.stringify(appear));
        P.pause();
        vsync(30);
        // Opened in the middle of a count-in, the first column arrives on the first beat: every frame it stands where
        // the audio clock puts it, and its fingering shows from the first frame at or after the beat.
        flow.show(false);
        P.play();
        vsync(25);
        flow.show(true);
        const first = flow.bars.find((b) => b.w0 >= P.heard().startW - 1e-6);
        const counted = [];
        const arrive = [];
        let landed = null;
        for (let k = 0; k < 400 && !landed; k++) {
          vsync(1);
          const h = P.heard();
          if (h.w < h.startW - 0.5 / flow.L.px) {
            counted.push(flow.countShown);
            const o = nextOff();
            arrive.push(o === null ? 99 : o);
          } else if (h.w > h.startW + 0.5 / flow.L.px) landed = [flow.active === first, flow.recShown === first.fingering, flow.countShown];
        }
        check('flow: opened mid-count, the first column closes in with the clock', counted.length > 5 && counted.every((c) => c > 0) && Math.max(...arrive) <= 1,
          JSON.stringify({ frames: counted.length, counts: [...new Set(counted)], worst: +Math.max(...arrive).toFixed(3) }));
        eq('flow: and lands on the first beat', landed, [true, true, 0]);
        P.pause();
        vsync(30);
      } finally {
        if (P.playing) P.pause();
        flow.show(true);
        P.setEngine(saved.engine);
        P.autoTick = saved.autoTick;
        P.countIn = saved.countIn;
        flow.effects = saved.effects;
        app.setSpeedPct(saved.speed);
        w.requestAnimationFrame = realRaf;
        w.cancelAnimationFrame = realCaf;
      }
    }

    // The checks below run on simulated frames and a simulated audio clock too: vsync(n, sec) moves the clock on by
    // n frames of sec seconds and runs the frames asked for. Afterwards the real ones come back, and the flow's own
    // loop with them.
    const simulate = async (fn) => {
      const P = app.player;
      const flow = app.flow;
      const frames = [];
      const real = { raf: w.requestAnimationFrame, caf: w.cancelAnimationFrame, audio: w.BF.audio.get };
      let ids = 0;
      w.requestAnimationFrame = (cb) => { frames.push({ id: ++ids, cb }); return ids; };
      w.cancelAnimationFrame = (id) => { const k = frames.findIndex((x) => x.id === id); if (k >= 0) frames.splice(k, 1); };
      // A tap starts the browser's audio (ensureAudio in app.js), which would take the simulated clock's place.
      w.BF.audio.get = () => null;
      if (flow.raf > 0) { real.caf.call(w, flow.raf); flow.raf = 0; }
      const saved = { engine: P.engine, autoTick: P.autoTick, countIn: P.countIn, speed: Math.round(P.speed * 100), loop: Object.assign({}, P.loop) };
      const eng = new FakeEngine();
      P.autoTick = false;
      P.setEngine(eng);
      P.countIn = false;
      // The display's pace is measured afresh, as on a new page.
      flow.vsyncAt = 0;
      flow.gapN = 0;
      const vsync = (n, sec = 1 / 60) => {
        for (let k = 0; k < n; k++) {
          eng.t += sec;
          P.tick();
          for (const fr of frames.splice(0)) fr.cb(eng.t * 1000);
        }
      };
      try {
        await fn({ P, flow, eng, frames, vsync });
      } finally {
        if (P.playing) P.pause();
        P.setLoop(saved.loop);
        P.setEngine(saved.engine);
        P.autoTick = saved.autoTick;
        P.countIn = saved.countIn;
        app.setSpeedPct(saved.speed);
        w.requestAnimationFrame = real.raf;
        w.cancelAnimationFrame = real.caf;
        w.BF.audio.get = real.audio;
        flow.vsyncAt = 0;
        flow.gapN = 0;
        if (flow.raf > 0) { flow.raf = 0; flow.kick(); }
      }
    };

    // A display faster than about 105 Hz (8.3 ms between vsyncs) gets a playing view drawn on every other vsync,
    // evenly, each frame at the position the audio clock gives. A press, a drag and the glide after a stop draw on
    // every vsync, and so does a 60 Hz display (16.7 ms). Playing makes no canvas.
    await simulate(async ({ P, flow, eng, frames, vsync }) => {
      const drawn = [];
      const draw = Object.getPrototypeOf(flow).draw;
      flow.draw = function () { drawn.push([eng.t, this.target - P.heard().w]); return draw.apply(this, arguments); };
      let canvases = 0;
      const make = d.createElement;
      d.createElement = function (tag) { if (String(tag).toLowerCase() === 'canvas') canvases++; return make.apply(this, arguments); };
      const run = (n, sec) => { drawn.length = 0; vsync(n, sec); return drawn.slice(); };
      const r = flow.canvas.getBoundingClientRect();
      const ptr = (type, x) => flow.box.dispatchEvent(new w.PointerEvent(type, { pointerId: 5, clientX: r.left + x, clientY: r.top + (flow.L.rowY[1] + flow.L.rowY[7]) / 2, bubbles: true }));
      try {
        P.seek(flow.bars[0].index);
        vsync(30, 1 / 120);
        P.play();
        vsync(60, 1 / 120);
        let got = run(120, 1 / 120);
        const gaps = new Set(got.slice(1).map((x, k) => Math.round((x[0] - got[k][0]) * 1e4) / 10));
        check('flow pacing at 8.3 ms: a playing view drawn on every other vsync, evenly', got.length === 60 && gaps.size === 1 && gaps.has(16.7),
          got.length + ' drawn in 120 vsyncs, ms between: ' + [...gaps].join(' '));
        // Within a tenth of a pixel: the view smooths the clock a little, which a missed frame's time would show as
        // a lag of a whole vsync.
        check('flow pacing at 8.3 ms: each at the position of the audio clock', got.every((x) => Math.abs(x[1]) * flow.L.px < 0.1), JSON.stringify(got.map((x) => +(x[1] * flow.L.px).toFixed(3))));
        ptr('pointerdown', flow.L.cw - 60);
        got = run(12, 1 / 120);
        ptr('pointermove', flow.L.cw - 90);
        const dragging = run(12, 1 / 120);
        ptr('pointerup', flow.L.cw - 90);
        eq('flow pacing at 8.3 ms: a press and a drag draw on every vsync', [got.length, dragging.length], [12, 12]);
        P.play();
        vsync(60, 1 / 120);
        // Stopped well into a note, the picture glides back to the note's start.
        const intoNote = () => { const x = P.heard().w; const b = flow.bars.filter((y) => y.w0 <= x).pop(); return b ? (x - b.w0) * flow.L.px : 0; };
        for (let k = 0; k < 600 && intoNote() < 40; k++) vsync(1, 1 / 120);
        P.pause();
        drawn.length = 0;
        let n = 0;
        while (frames.length && n < 300) { vsync(1, 1 / 120); n++; }
        check('flow pacing at 8.3 ms: the glide after a stop draws on every vsync, then rests', n > 3 && drawn.length === n && frames.length === 0 && flow.raf === 0,
          drawn.length + ' drawn in ' + n + ' vsyncs, ' + frames.length + ' frames asked for');
        P.play();
        vsync(60, 1 / 60);
        got = run(60, 1 / 60);
        eq('flow pacing at 16.7 ms: every vsync', got.length, 60);
        eq('flow: playing makes no canvas', canvases, 0);
      } finally {
        delete flow.draw;
        delete d.createElement;
      }
    });

    // A loop set ahead of the bar that plays, and a loop moved ahead while it repeats: the bars up to it are played
    // first, and the view shows them, with the sounding note's fingering on the recorder.
    await simulate(async ({ P, flow, vsync }) => {
      const bars = flow.bars;
      const wrong = [];
      let samples = 0;
      const sample = (what) => {
        const x = P.heard().w;
        // Not within a few pixels of a note's edge, where the picture rounds to whole pixels.
        if (bars.some((b) => Math.abs(b.w0 - x) < 3 / flow.L.px || Math.abs(b.w1 - x) < 3 / flow.L.px)) return;
        samples++;
        const s = bars.find((b) => b.w0 <= x && x < b.w1) || null;
        const got = [flow.active && flow.active.index, flow.recShown === (flow.active ? flow.active.fingering : null), flow.hits.length > 0];
        const want = [s && s.index, true, true];
        if (JSON.stringify(got) !== JSON.stringify(want) && wrong.length < 5) wrong.push(what + ' at ' + x.toFixed(3) + ': ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
      };
      const playInto = (what, from) => {
        P.setLoop({ on: true, from, to: from + 1 });
        check('flow: the loop ' + what + ' lies ahead of the bar that plays', P.loopRange()[0] > P.heard().w + 0.25, P.loopRange()[0] + ' vs ' + P.heard().w);
        const rounds = P.loopCount + 1;
        for (let k = 0; k < 4000 && P.loopCount < rounds; k++) { vsync(1); sample(what); }
      };
      P.seek(bars[0].index);
      vsync(30);
      P.play();
      vsync(30);
      const m = app.state.tl.events[P.cursor].measure;
      playInto('set', m + 3);
      playInto('moved', m + 7);
      check('flow: before a loop ahead, the view shows the bars that play', samples > 200 && wrong.length === 0, samples + ' frames; ' + wrong.join('; '));
    });

    // The bars before a loop belong to the start that played into it. Paused before the loop and started again
    // (play() begins at the loop's start, here after a count-in), the view shows none of them, also when it was
    // hidden at the start, and not only once the loop has gone round.
    await simulate(async ({ P, flow, vsync }) => {
      const bars = flow.bars;
      const L = flow.L;
      const view = () => { const pos = flow.target + flow.off; return flow.strips(pos - L.lineX / L.px, pos + (L.cw - L.lineX) / L.px); };
      // Columns of bars before the loop's start: a lead-in shows them, a start inside the loop must not.
      const early = (a) => flow.hits.filter((h) => bars.find((b) => b.index === h.index).w0 < a - 1e-6).length;
      const leadIn = (m) => {
        P.setLoop({ on: false });
        P.seek(bars[0].index);
        vsync(30);
        P.countIn = false;
        P.play();
        vsync(30);
        P.setLoop({ on: true, from: m, to: m + 1 });
        vsync(10);
        return [view().lead, early(P.loopRange()[0]) > 0];
      };
      const m = app.state.tl.events[bars[0].index].measure + 4;
      const a = () => P.loopRange()[0];
      eq('flow: a loop set ahead while playing leads in from the bars before it', leadIn(m), [0, true]);
      P.pause();
      vsync(30);
      check('flow: paused before the loop', P.pos < a() - 1e-6, P.pos + ' vs ' + a());
      P.countIn = true;
      P.play();
      vsync(4);
      const counting = [flow.counting, view().lead, view().some((s) => s[1] === -Infinity), early(a())];
      for (let k = 0; k < 600 && flow.counting; k++) vsync(1);
      vsync(30);
      eq('flow: started again in the loop, no bar from before it, counting in and after', [counting, [view().lead, early(a())]], [[true, null, false, 0], [null, 0]]);
      eq('flow: a loop set ahead while playing leads in again', leadIn(m), [0, true]);
      flow.show(false);
      P.pause();
      P.countIn = true;
      P.play();
      vsync(400);
      flow.show(true);
      vsync(2);
      eq('flow: started again while the view was hidden, no bar from before the loop', [P.playing, flow.counting, view().lead, early(a())], [true, false, null, 0]);
    });

    // A tap on a note of the next copy of a playing loop goes to that note: the press keeps the copies on screen and
    // takes the note as the finger goes down, while the view moves on under it.
    await simulate(async ({ P, flow, vsync }) => {
      P.seek(flow.bars[6].index);
      vsync(30);
      const m = app.state.tl.events[P.cursor].measure;
      P.setLoop({ on: true, from: m, to: m });
      P.play();
      for (let k = 0; k < 2000 && P.loopCount < 1; k++) vsync(1);
      vsync(10);
      const L = flow.L;
      const b = P.loopRange()[1];
      const pos = flow.target + flow.off;
      const view = () => flow.strips(pos - L.lineX / L.px, pos + (L.cw - L.lineX) / L.px);
      const col = flow.hits.find((h) => pos + (h.x0 - 2 - L.lineX) / L.px >= b + 0.01 && h.x1 < L.cw - L.fadeR - 20 && h.x1 - h.x0 > 12);
      check('flow: a column of the loop\'s next copy in view', !!col, JSON.stringify([b, pos, flow.hits.length]));
      if (col) {
        // The hit list is filled anew on every frame: what was tapped is kept here.
        const tapped = { index: col.index, x: col.x0 + 4, y: (L.rowY[1] + L.rowY[7]) / 2 };
        const r = flow.canvas.getBoundingClientRect();
        const ptr = (type) => flow.box.dispatchEvent(new w.PointerEvent(type, { pointerId: 6, clientX: r.left + tapped.x, clientY: r.top + tapped.y, bubbles: true }));
        const from = flow.target;
        ptr('pointerdown');
        vsync(9);
        check('flow: a press on a playing loop keeps its copies while the view moves on', P.playing && flow.target !== from && view().length > 1, JSON.stringify([P.playing, from, flow.target, view().length]));
        ptr('pointerup');
        eq('flow: a tap on the next copy of a loop goes to the note under the finger', app.state.cursor, tapped.index);
      }
    });

    // A tap on the recorder is no tap on a note, even where the next column is about to go into the holes: the view
    // lets the pointer through the recorder so that a drag can start there.
    await simulate(async ({ P, flow, vsync }) => {
      const L = flow.L;
      const bars = flow.bars;
      // A note that closes the thumb's hole and follows the one before it without a rest, played up to a few pixels
      // before its onset: the taps come between two frames.
      const k = bars.findIndex((b, i) => i > 4 && b.fingering && b.fingering[0] === 'x' && b.w0 - bars[i - 1].w1 < 1e-6);
      P.seek(bars[k - 1].index);
      vsync(30);
      P.play({ countIn: false });
      for (let n = 0; n < 2000 && (bars[k].w0 - P.heard().w) * L.px > 8; n++) vsync(1);
      const next = flow.hits[flow.iNext];
      // Its tap area reaches up to its thumb's dot, which is in line with the others.
      check('flow: the next column on the holes', !!next && next.index === bars[k].index && next.x0 < L.lineX && Math.abs(next.y0 - (L.rowY[0] - L.dot / 2)) < 1e-6,
        JSON.stringify(next && [next.index, bars[k].index, next.x0, L.lineX, next.y0, L.rowY[0]]));
      const before = app.state.cursor;
      const moved = [];
      for (const hole of flow.recBox.querySelectorAll('.rec-hole')) {
        const c = hole.querySelector('.rec-pit, .rec-back').getBoundingClientRect();
        const x = c.left + c.width / 2;
        const y = c.top + c.height / 2;
        for (const type of ['pointerdown', 'pointerup']) flow.box.dispatchEvent(new w.PointerEvent(type, { pointerId: 4, clientX: x, clientY: y, bubbles: true }));
        if (app.state.cursor !== before) moved.push(hole.dataset.hole);
      }
      eq('flow: a tap on the recorder\'s holes goes to no note', moved, []);
      P.pause();
    });

    // A step, with the button or the arrow key, changes the recorder's fingering once: to the new note's at once,
    // and not back to the old one's for a frame or two at the end of the picture's glide. Read on every frame.
    await simulate(async ({ P, flow, vsync }) => {
      const bars = flow.bars;
      const k = bars.findIndex((b, i) => i > 3 && i + 2 < bars.length && b.fingering && bars[i + 1].fingering && bars[i + 2].fingering &&
        b.fingering !== bars[i + 1].fingering && bars[i + 1].fingering !== bars[i + 2].fingering);
      P.seek(bars[k].index);
      vsync(60);
      const runs = [];
      for (const how of ['button', 'key']) {
        const was = bars[k + runs.length].fingering;
        const want = bars[k + runs.length + 1].fingering;
        const from = flow.recShown === was;
        if (how === 'button') d.getElementById('btnNext').click();
        else d.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
        const seen = [];
        for (let n = 0; n < 90; n++) {
          vsync(1);
          if (seen[seen.length - 1] !== flow.recShown) seen.push(flow.recShown);
        }
        runs.push([how, from, seen.length, seen[0] === want, flow.off]);
      }
      eq('flow: a step by button or key changes the fingering once', runs, [['button', true, 1, true, 0], ['key', true, 1, true, 0]]);
    });

    // Laid out again while stopped (a re-render: the names setting, a new width), the picture stays where it is from
    // the first frame, with no glide in from the song's start.
    await simulate(async ({ P, flow, vsync }) => {
      P.seek(flow.bars[12].index);
      vsync(60);
      const at = P.pos;
      app.rebuild();
      const seen = [];
      for (let n = 0; n < 6; n++) {
        vsync(1);
        seen.push([flow.off, +((flow.target - at) * flow.L.px).toFixed(3)]);
      }
      check('flow: laid out again while stopped, the picture stays where it is', P.pos === at && seen.every((x) => x[0] === 0 && x[1] === 0), JSON.stringify(seen));
    });

    // What the columns show, read from the canvas: dots only in the rows of the holes a note closes, the next column
    // in the recorder's blue with its name in bold, the later ones softer with quiet names, half-filled dots (the
    // lower half) for half-closed holes, and no dots for a note the recorder cannot play (C7 and C4 here), whose name
    // is in the warning colour. The recorder shows no fingering for such a note, in a rest or before the song, where
    // the first column waits in the holes. With names turned off there are none.
    {
      const songs = app.userSongs();
      const autoOctave = app.settings.autoOctave;
      const namesWas = app.settings.names;
      app.settings.autoOctave = false;
      app.setUserSongs(songs.concat([{ id: 'test-out-of-range', title: 'Aralık dışı', abc: 'X:1\nT:Aralık dışı\nM:4/4\nL:1/4\nQ:1/4=80\nK:C\nc d c2 | c\'\'2 c2 | C2 c2 | z2 C2 | ^g a ^F ^G | A4 |]\n' }]));
      try {
        app.openSong('test-out-of-range');
        await simulate(async ({ P, flow, eng, frames, vsync }) => {
          app.setSpeedPct(100);
          const bars = flow.bars;
          // Until the picture has glided to where it rests and the view asks for no more frames.
          const settle = () => { for (let n = 0; n < 900 && frames.length; n++) vsync(1); };
          eq('flow columns: the song for them', bars.map((b) => b.name + (b.out ? ' out' : '')),
            ['Do', 'Re', 'Do', 'Do out', 'Do', 'Do out', 'Do', 'Do out', 'Sol♯', 'La', 'Fa♯', 'Sol♯', 'La']);
          const L = flow.L;
          const C = flow.color;
          const g = flow.canvas.getContext('2d');
          const dpr = flow.dpr;
          const probe = d.createElement('canvas').getContext('2d');
          const rgbOf = (c) => { probe.clearRect(0, 0, 1, 1); probe.fillStyle = c; probe.fillRect(0, 0, 1, 1); return [...probe.getImageData(0, 0, 1, 1).data.slice(0, 3)]; };
          const near3 = (a, b) => a.every((v, i) => Math.abs(v - b[i]) <= 3);
          const tones = { next: rgbOf(C.hole), later: rgbOf(C.soft), ink: rgbOf(C.ink), muted: rgbOf(C.muted), warn: rgbOf(C.warn) };
          const bg = rgbOf(C.bg);
          check('flow columns: the later ones are the next one\'s blue at 60 %', tones.later.every((v, i) => Math.abs(v - (tones.next[i] * 0.6 + bg[i] * 0.4)) <= 1.5), JSON.stringify([tones.next, tones.later, bg]));
          // A pixel of the canvas, in its CSS pixels: '' where nothing is drawn, else the colour it has.
          const tone = (p) => {
            if (p[3] < 8) return '';
            if (p[3] < 248) return 'part';
            const c = [p[0], p[1], p[2]];
            for (const k in tones) if (near3(c, tones[k])) return k;
            return 'other';
          };
          const at = (x, y) => tone(g.getImageData(Math.floor(x * dpr), Math.floor(y * dpr), 1, 1).data);
          // Each hole of a column, read a quarter dot above and below its row's centre, against what the note's
          // fingering asks there.
          const read = (k) => {
            const dx = flow.pX[k] - L.lineX;
            const q = L.dot / 4;
            return [0, 1, 2, 3, 4, 5, 6, 7].map((i) => at(L.holeX[i] + dx, L.rowY[i] - q) + '/' + at(L.holeX[i] + dx, L.rowY[i] + q));
          };
          const want = (f, look) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => !f || f[i] === 'o' ? '/' : f[i] === 'h' ? '/' + look : look + '/' + look);
          // The names drawn in the last frame, as [sprite, x, y] (the label's box from x, y), and the one of a column:
          // its label's, nearest to it.
          const blits = [];
          flow._blit = function (spr, x, y) { blits.push([spr, x, y]); return Object.getPrototypeOf(this)._blit.apply(this, arguments); };
          const blitOf = (k) => {
            const spr = flow.labels[flow.pBar[k].lid].spr;
            const own = blits.filter((b) => spr.includes(b[0]));
            own.sort((a, b) => Math.abs(a[1] + a[0].hw - flow.pX[k]) - Math.abs(b[1] + b[0].hw - flow.pX[k]));
            return own[0] || null;
          };
          const look = (k) => { const b = blitOf(k); return !b ? 'none' : b[0] === flow.labels[flow.pBar[k].lid].spr[0] ? 'bold' : 'quiet'; };
          // The colours of a column's name: of its pixels that are wholly ink.
          const nameTones = (k) => {
            const b = blitOf(k);
            if (!b) return [];
            const data = g.getImageData(Math.floor((b[1] - 2) * dpr), Math.floor((b[2] - 2) * dpr), Math.ceil(b[0].w * dpr), Math.ceil(b[0].h * dpr)).data;
            const seen = {};
            for (let i = 0; i < data.length; i += 4) if (data[i + 3] >= 248) { const t = tone(data.subarray(i, i + 4)); seen[t] = (seen[t] || 0) + 1; }
            return Object.keys(seen).filter((t) => seen[t] >= 3).sort();
          };
          const column = (bar) => { for (let k = 0; k < flow.nCols; k++) if (flow.pBar[k] === bar) return k; return -1; };
          const pause = (bar) => { P.seek(bar.index); settle(); blits.length = 0; flow.draw(); };
          try {
            // On the first note: the second is the next column, the third a later one.
            pause(bars[0]);
            let next = column(bars[1]);
            let later = column(bars[2]);
            eq('flow columns: the next one in the recorder\'s blue, dots only in the rows of the holes it closes', [next === flow.iNext, read(next)], [true, want(bars[1].fingering, 'next')]);
            eq('flow columns: a later one softer', read(later), want(bars[2].fingering, 'later'));
            eq('flow columns: the next one\'s name bold in the text colour, a later one\'s quiet and grey', [look(next), nameTones(next), look(later), nameTones(later)], ['bold', ['ink'], 'quiet', ['muted']]);
            // On G♯5: A5 next, with the thumb pinched. On A5: F♯4 next, with half of hole 7, and G♯4 later, with half
            // of hole 6.
            pause(bars[8]);
            eq('flow columns: a pinched thumb is a dot with its lower half filled', read(column(bars[9])), want(bars[9].fingering, 'next'));
            check('flow columns: the song has its half-closed holes', bars[9].fingering[0] === 'h' && bars[10].fingering[7] === 'h' && bars[11].fingering[6] === 'h', bars.slice(9, 12).map((b) => b.fingering).join(' '));
            pause(bars[9]);
            eq('flow columns: so is half of a double hole, next and later', [read(column(bars[10])), read(column(bars[11]))], [want(bars[10].fingering, 'next'), want(bars[11].fingering, 'later')]);
            // On the C5 before C7: C7 next, without a fingering.
            pause(bars[2]);
            next = column(bars[3]);
            eq('flow columns: a note out of range has no dots, and its name in the warning colour', [next === flow.iNext, read(next), look(next), nameTones(next)],
              [true, want(null), 'bold', ['warn']]);
          } finally {
            delete flow._blit;
          }
          // The brightening as a note lands (the effects setting): the covers stay blue, towards white on the dark
          // background as before, towards a brighter blue of the same hue on the light one, where white washed them
          // out. Read at the middle of a closed hole's cover, over the cover's blue.
          {
            const theme = d.documentElement.dataset.theme;
            const f = bars[1].fingering;
            const i = [1, 2, 3, 4, 5, 0].find((h) => f[h] === 'x');
            const hsv = (c) => { const hi = Math.max(...c); return [(hi - Math.min(...c)) / hi, hi]; };
            const flashed = (t) => {
              d.documentElement.dataset.theme = t;
              flow.refreshTheme();
              pause(bars[0]);
              flow.flashBar = bars[1];
              flow.flashAge = 0;
              flow.draw();
              const c = flow.L.holes[i][0];
              const p = g.getImageData(Math.floor(c.x * dpr), Math.floor(c.y * dpr), 1, 1).data;
              const cover = rgbOf(flow.color.hole);
              const mix = cover.map((v, j) => p[j] * p[3] / 255 + v * (1 - p[3] / 255));
              flow.flashBar = null;
              return [hsv(cover), hsv(mix), mix];
            };
            try {
              const [lightCover, lightLit] = flashed('light');
              const [darkCover, , darkMix] = flashed('dark');
              const white = rgbOf(flow.color.hole).map((v) => v * 0.64 + 255 * 0.36);
              check('flow: the light theme\'s brightening keeps the covers blue, only brighter', lightLit[0] >= 0.9 * lightCover[0] && lightLit[1] > lightCover[1],
                JSON.stringify({ cover: lightCover, lit: lightLit }));
              check('flow: the dark theme\'s brightening is as before', darkMix.every((v, j) => Math.abs(v - white[j]) <= 3) && darkCover[0] > 0,
                JSON.stringify({ got: darkMix.map(Math.round), want: white.map(Math.round) }));
            } finally {
              d.documentElement.dataset.theme = theme;
              flow.refreshTheme();
            }
          }
          pause(bars[3]);
          eq('flow columns: a note out of range at the holes shows no fingering', [flow.active === bars[3], flow.recShown], [true, null]);
          const playFrom = (bar) => {
            if (P.playing) P.pause();
            P.seek(bar.index);
            vsync(30);
            P.play();
            const h = P.heard();
            return eng.t + (h.startW - h.w) / h.rate;
          };
          const until = (t) => { while (eng.t < t - 1e-9) vsync(1); };
          let t0 = playFrom(bars[2]);
          until(t0 + 1.5 + 0.3);
          eq('flow columns: played into, a note out of range shows no fingering', [flow.active === bars[3], flow.recShown], [true, null]);
          t0 = playFrom(bars[6]);
          until(t0 + 1.8);
          eq('flow columns: in a rest before a note out of range the recorder shows nothing', [flow.active, flow.recShown], [null, null]);
          P.pause();
          P.rewind();
          settle();
          const first = flow.iNext >= 0 ? flow.iNext : 0;
          eq('flow columns: before the song the first column waits in the holes, the recorder shows nothing', [flow.active, flow.recShown, flow.pBar[first] === bars[0], Math.abs(flow.pX[first] - L.lineX) < 0.5, read(first)],
            [null, null, true, true, want(bars[0].fingering, 'next')]);
          // Names turned off (the N key): only the names of notes out of range stay, in the warning colour, as they
          // are those notes' only mark. Loading the song again makes its bars anew.
          app.settings.names = false;
          app.rebuild();
          vsync(30);
          flow._blit = function (spr, x, y) { blits.push([spr, x, y]); return Object.getPrototypeOf(this)._blit.apply(this, arguments); };
          try {
            pause(flow.bars[2]);
            const next = column(flow.bars[3]);
            const owners = blits.map((b) => flow.labels.find((lab) => lab.spr.includes(b[0])));
            eq('flow columns: names turned off, only those of notes out of range drawn, in the warning colour',
              [flow.names, owners.length > 0 && owners.every((lab) => lab && lab.out), look(next), nameTones(next), flow.L.hitBottom > flow.L.rowY[7] + flow.L.dot / 2],
              [false, true, 'bold', ['warn'], true]);
          } finally {
            delete flow._blit;
          }
          app.settings.names = namesWas;
          app.rebuild();
          vsync(30);
        });
      } finally {
        app.settings.names = namesWas;
        app.setUserSongs(songs);
        app.settings.autoOctave = autoOctave;
        app.openSong('izmir-marsi');
      }
      // In a song whose notes are all in range, names turned off leave no room for names: the hit area ends at the
      // lowest dots.
      app.settings.names = false;
      app.rebuild();
      let named = 0;
      app.flow._blit = function () { named++; };
      try { app.flow.draw(); } finally { delete app.flow._blit; }
      eq('flow columns: names turned off in a song in range, none drawn and no room for them', [app.flow.names, named, app.flow.L.lines, app.flow.L.hitBottom === app.flow.L.rowY[7] + app.flow.L.dot / 2],
        [false, 0, 0, true]);
      app.settings.names = namesWas;
      app.rebuild();
    }

    // Every stage: the recorder upright at the left, as tall as the stage allows with the names under it (on a low
    // stage its holes, from the thumb's hole to the names), its holes and the names under the rows inside the view;
    // each row at its hole's height and each dot arriving at its hole's centre, within a pixel; dots no larger than a
    // hole's cover that never touch, smaller ones at the song's closest notes; three seconds of music ahead at the
    // starting speed, on every stage; the thumb's row nine tenths of a hole spacing
    // above hole 1's, every row's dots on one line (the holes are on the body's axis); numbers of 10 px or more; the
    // song heading hidden, its switch in the top bar, which keeps room for the song's name; and the listening chip
    // clear of the rows, the names and the recorder, on phones without cutting the rows, and taps on the columns
    // still going to their notes.
    const shown = (sel) => { const e = d.querySelector(sel); return !!e && e.getClientRects().length > 0; };
    const meets = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
    const within = (a, b) => a.left >= b.left - 0.5 && a.right <= b.right + 0.5 && a.top >= b.top - 0.5 && a.bottom <= b.bottom + 0.5;
    const rect = (left, top, right, bottom) => ({ left, top, right, bottom });
    const phones = ['360×640', '375×667', '640×360', '844×390'];
    // The recorder's dots at the current size: the share of the notes with smaller ones, the least one, the least room
    // between those of two notes that follow each other, against the step between them; and the share of the steps that
    // four fifths of a hole's cover would not fit.
    const dotsOf = (fl) => {
      const B = fl.bars;
      const least = 0.8 * 2 * (fl.spots[1].r + w.BF.recorder.COVER) * fl.L.scale;
      const tight = B.filter((b) => (b.w0 - b.prev) * fl.L.px < least + Math.max(3, 0.3 * least)).length / B.length;
      let gap = Infinity;
      for (let i = 1; i < B.length; i++) {
        const step = (B[i].w0 - B[i - 1].w0) * fl.L.px;
        gap = Math.min(gap, (step - (B[i].size + B[i - 1].size) / 2) / step);
      }
      return { close: +(B.filter((b) => b.size < fl.L.dot - 1e-6).length / B.length).toFixed(3), least: Math.min(...B.map((b) => b.size)), gap: +gap.toFixed(3), tight: +tight.toFixed(3) };
    };
    // The seconds of music between the holes and the middle of the right edge's fade, at the starting speed.
    const secsOf = (fl) => (fl.L.cw - fl.L.lineX - fl.L.fadeR * 0.5) / fl.L.px * fl.msPerWhole / 1000 / 0.7;
    for (const [fw, fh] of [[1400, 900], [1280, 593], [1366, 657], [1101, 700], [1180, 760], [761, 600], [740, 300], [640, 360], [667, 320], [568, 280], [844, 390], [667, 375], [375, 667], [360, 640], [390, 844], [320, 844], [320, 520]]) {
      f.width = fw;
      f.height = fh;
      const fl = app.flow;
      await wait(150);
      // The flow lays itself out when its resize observer reports the new size. Chrome skips rendering updates,
      // and with them resize observers, for a frame scrolled off the test page, so the test takes that step itself.
      fl._resize();
      fl.draw();
      const L = fl.L;
      const tag = 'flow layout ' + fw + '×' + fh + ': ';
      const view = fl.box.getBoundingClientRect();
      const cv = fl.canvas.getBoundingClientRect();
      const svg = fl.recBox.querySelector('svg');
      const unit = svg.getBoundingClientRect().height / svg.viewBox.baseVal.height;
      const R = w.BF.recorder;
      const E = R.EXTENT.vertical;
      const H = fl.box.clientHeight;
      // The recorder: whole and as tall as the stage allows, or, cropped, its holes and numbers.
      const parts = [...fl.recBox.querySelectorAll('svg path, svg circle, svg rect, svg line, svg text')].filter((e) => !e.closest('defs') && !e.closest('[clip-path]'));
      const kept = L.crop ? parts.filter((e) => e.matches('.rec-hole *')) : parts;
      const outside = kept.filter((e) => { const b = e.getBoundingClientRect(); return (b.width || b.height) && !within(b, view); }).map((e) => e.getAttribute('class'));
      // Whole: the stage's height, or the names under it reach the stage's bottom.
      const tall = L.crop ? L.scale > (H - 2 * L.m) / (E.bottom - E.top) : Math.abs((E.bottom - E.top) * L.scale - (H - 2 * L.m)) < 1 || Math.abs(L.cy + L.nameY + L.nameH - (H - L.m)) < 1.5;
      check(tag + 'the recorder inside the view, as tall as it allows', outside.length === 0 && tall, JSON.stringify({ outside: outside.slice(0, 4), crop: L.crop, scale: +L.scale.toFixed(3), H, lines: L.lines }));
      const names = rect(cv.left + L.nameMinX, cv.top + L.nameY, cv.right, cv.top + L.nameY + L.nameH);
      check(tag + 'the rows and the names inside the view', within(cv, view) && within(names, view) && L.rowY[0] - L.dot / 2 >= 0 && L.nameY + L.nameH <= L.ch + 0.5 && L.lines >= 1,
        JSON.stringify({ canvas: [cv.left, cv.top, cv.right, cv.bottom].map(Math.round), view: [view.left, view.top, view.right, view.bottom].map(Math.round), nameBottom: L.nameY + L.nameH, ch: L.ch, lines: L.lines }));
      // Each hole's centre on screen: a single hole's circle, or between a double hole's circles where its dot goes.
      const off = [];
      for (let i = 0; i < 8; i++) {
        const c = fl.recBox.querySelector('.rec-hole[data-hole="' + i + '"] :is(.rec-pit, .rec-back)').getBoundingClientRect();
        const dv = i >= 6 ? R.DOUBLE.big.dv : 0;
        const x = c.left + c.width / 2 - dv * unit;
        const y = c.top + c.height / 2;
        off.push(Math.max(Math.abs(x - (cv.left + L.holeX[i])), Math.abs(y - (cv.top + L.rowY[i]))));
      }
      check(tag + 'each dot arrives at its hole\'s centre, within a pixel', Math.max(...off) <= 1, off.map((x) => x.toFixed(2)).join(' '));
      const cover = 2 * (fl.spots[1].r + R.COVER) * L.scale;
      const least = Math.min(cover, Math.max(9, 0.8 * cover));
      const dots = dotsOf(fl);
      check(tag + 'dots of a cover\'s size or less, of one size but for the few closest notes\', none touching', L.dot <= cover + 1e-6 && (L.dot >= least - 1e-6 || dots.tight > 0.15) && dots.close <= 0.35 &&
        dots.least >= Math.min(4, L.dot) - 1e-6 && dots.gap >= 0.2, JSON.stringify({ dot: +L.dot.toFixed(2), cover: +cover.toFixed(2), ...dots }));
      const secs = secsOf(fl);
      check(tag + 'three seconds ahead', Math.abs(secs - 3) < 1e-3, secs.toFixed(2) + ' s, dot ' + L.dot.toFixed(2));
      const step = L.rowY[2] - L.rowY[1];
      check(tag + 'the thumb\'s row 0.9 of a hole spacing above hole 1\'s, every row\'s dots on one line', Math.abs(L.rowY[1] - L.rowY[0] - 0.9 * step) < 0.01 &&
        [1, 2, 3, 4, 5, 6, 7].every((i) => Math.abs(L.holeX[0] - L.holeX[i]) < 0.01) && L.holeX[0] === L.lineX && L.holeX[0] < L.bodyRight,
        JSON.stringify([L.rowY[0], L.rowY[1], L.rowY[2], L.holeX[0], L.holeX[1], L.holeX[7], L.bodyRight].map((x) => +x.toFixed(1))));
      const numPx = (i) => +(parseFloat(w.getComputedStyle(fl.recBox.querySelector('.rec-hole[data-hole="' + i + '"] .rec-num')).fontSize) * unit).toFixed(2);
      check(tag + 'the recorder\'s numbers 10 px or more', numPx(0) >= 9.95 && numPx(1) >= 9.95, JSON.stringify([numPx(0), numPx(1)]));
      // The names: 11 px and 5 more per unit of the recorder's scale, from 14 to 20 px (a pixel smaller where the
      // names' room would have made the recorder smaller, and on a small stage down to 12 px where names would have
      // to wait for their turn); the next one's 1.28 times as large and bold; a register word three quarters of its
      // name's size.
      const fontPx = (font) => Number(/(\d+(?:\.\d+)?)px/.exec(font)[1]);
      const [boldLook, quietLook] = L.cls.looks;
      const namePx = Math.min(20, Math.max(14, Math.round(11 + 5 * L.scale)));
      check(tag + 'names of 14 to 20 px by the recorder\'s size, the next one\'s 1.28 times as large and bold, a register word three quarters of its name',
        fontPx(quietLook.word) === L.cls.size && L.cls.size <= namePx && L.cls.size >= (L.nameStop ? Math.max(14, namePx - 1) : 12) &&
        fontPx(boldLook.word) === Math.round(1.28 * L.cls.size) && parseInt(boldLook.word, 10) > parseInt(quietLook.word, 10) &&
        fontPx(boldLook.reg) === Math.round(0.75 * fontPx(boldLook.word)) && fontPx(quietLook.reg) === Math.round(0.75 * fontPx(quietLook.word)),
        JSON.stringify({ scale: +L.scale.toFixed(3), size: L.cls.size, want: namePx, bold: [boldLook.word, boldLook.reg], quiet: [quietLook.word, quietLook.reg] }));
      // With the install button too, which shows where the browser offers to install the app.
      const bar = d.querySelector('.topbar');
      const install = d.getElementById('btnInstall');
      const installHidden = install.hidden;
      install.hidden = false;
      const song = d.getElementById('songSelect').getBoundingClientRect();
      const barFits = bar.scrollWidth <= bar.clientWidth + 1 && [...bar.querySelectorAll('button, select, .seg-top')].every((e) => e.getBoundingClientRect().right <= bar.getBoundingClientRect().right + 0.5);
      install.hidden = installHidden;
      check(tag + 'the heading steps aside, its switch in the top bar, with room for the song',
        !shown('.score-head') && shown('.seg-top') && d.querySelector('.seg-top input[value="flow"]').checked && barFits && song.width >= 120,
        JSON.stringify({ head: shown('.score-head'), seg: shown('.seg-top'), bar: [bar.scrollWidth, bar.clientWidth], song: Math.round(song.width) }));
      // The listening chip, put on show here as it would be.
      fl.listen(true);
      fl.hear('Sol♯ +50 sent', false, 61);
      fl.draw();
      const chip = fl.chip.getBoundingClientRect();
      const on = [];
      for (let i = 0; i < 8; i++) if (meets(chip, rect(cv.left + L.guideX[i], cv.top + L.rowY[i] - L.dot / 2, cv.left + L.cutX, cv.top + L.rowY[i] + L.dot / 2))) on.push('row ' + i);
      if (meets(chip, rect(names.left, names.top, cv.left + L.cutX, names.bottom))) on.push('names');
      for (const e of fl.recBox.querySelectorAll('.rec-body, .rec-hole circle, .rec-num')) if (meets(chip, e.getBoundingClientRect())) on.push(e.getAttribute('class'));
      const cut = L.cutX < L.cw;
      // A tap on a column in view while listening goes to its note: the one after the next, halfway down the rows.
      const k = fl.iNext >= 0 && fl.iNext + 1 < fl.nCols ? fl.iNext + 1 : -1;
      const tapAt = (x) => fl._pickAt({ clientX: cv.left + x, clientY: cv.top + (L.rowY[1] + L.rowY[7]) / 2 });
      const tap = k < 0 || fl.pX[k] > L.cutX - L.dot || tapAt(fl.pX[k]) === fl.pBar[k].index;
      fl.listen(false);
      check(tag + 'the listening chip inside the view, clear of the rows, the names and the recorder', within(chip, view) && on.length === 0 && tap,
        JSON.stringify({ chip: [chip.left, chip.top, chip.right, chip.bottom].map(Math.round), look: fl.chip.className, on: on.slice(0, 4), cut, tap }));
      if (phones.includes(fw + '×' + fh)) {
        check(tag + 'the listening chip finds a free spot: no row cut', !cut && k >= 0, JSON.stringify({ look: fl.chip.className, cutX: L.cutX, cw: L.cw, iNext: fl.iNext, nCols: fl.nCols, cursor: app.player.cursor, pos: app.player.pos, H, W: fl.width }));
        // Where no spot fits (a chip far taller than here), every row ends before it, and a tap on the blank stage
        // right of the rows' end goes to no note.
        fl.chip.style.minHeight = H + 'px';
        fl.listen(true);
        fl.draw();
        const end = L.cutX;
        const blank = [0.25, 0.5, 0.75].map((t) => tapAt(end + 1 + (L.cw - end - 2) * t));
        const after = fl.hits.filter((h) => h.x0 > end).length;
        fl.listen(false);
        fl.chip.style.minHeight = '';
        check(tag + 'with no spot for the chip, every row ends before it and the blank stage after them takes no tap', end < L.cw - 100 && blank.every((x) => x === -1) && after === 0,
          JSON.stringify({ cutX: end, cw: L.cw, blank, after }));
      }
      // A message (the listening hint, a loop's bars) shows in this view at the top, clear of the rows and the names.
      const toastEl = d.getElementById('toast');
      toastEl.style.transition = 'none';
      toastEl.textContent = 'Dinliyorum: gösterilen notayı çal; doğru çalınca sıradakine geçerim.';
      toastEl.hidden = false;
      toastEl.classList.add('show');
      const msg = toastEl.getBoundingClientRect();
      toastEl.classList.remove('show');
      toastEl.hidden = true;
      toastEl.textContent = '';
      toastEl.style.transition = '';
      const band = rect(cv.left + L.lineX - L.dot / 2, cv.top + L.rowY[0] - L.dot / 2, cv.left + L.cutX, cv.top + (L.lines ? L.nameY + L.nameH : L.rowY[7] + L.dot / 2));
      check(tag + 'a message clear of the rows and the names', !meets(msg, band) && within(msg, rect(0, 0, fw, fh)),
        JSON.stringify({ msg: [msg.left, msg.top, msg.right, msg.bottom].map(Math.round), band: [band.left, band.top, band.right, band.bottom].map(Math.round) }));
      // It lies over the top bar: a tap there still reaches the control under it (the view switch, the song list).
      toastEl.style.transition = 'none';
      toastEl.textContent = 'Döngü: 9–10. ölçüler tekrar edecek.';
      toastEl.hidden = false;
      toastEl.classList.add('show');
      const tBox = toastEl.getBoundingClientRect();
      const under = [...d.querySelectorAll('.topbar :is(button, select, .seg-top label)')].filter((e) => e.getClientRects().length && meets(e.getBoundingClientRect(), tBox));
      const missed = under.filter((e) => {
        const r = e.getBoundingClientRect();
        const x = (Math.max(r.left, tBox.left) + Math.min(r.right, tBox.right)) / 2;
        const y = (Math.max(r.top, tBox.top) + Math.min(r.bottom, tBox.bottom)) / 2;
        const hit = d.elementFromPoint(x, y);
        return !hit || !e.contains(hit);
      }).map((e) => e.id || e.className || e.tagName);
      toastEl.classList.remove('show');
      toastEl.hidden = true;
      toastEl.textContent = '';
      toastEl.style.transition = '';
      check(tag + 'a tap on the top bar goes through the message to the control under it', missed.length === 0, JSON.stringify({ under: under.length, missed }));
      // The transport leaves the flow its height: on a phone on its side in one row, and on a phone in rows that
      // stay the same when the position gets more digits (a long song's last bars) and a loop's round.
      const tp = d.querySelector('.transport');
      const tpBox = tp.getBoundingClientRect();
      if (fw <= 760 && fw > fh && fh <= 500) check(tag + 'the controls in one row, inside the screen', tpBox.height <= 56 && tp.scrollWidth <= tp.clientWidth + 1 && tpBox.right <= fw + 0.5,
        JSON.stringify({ h: tpBox.height, scroll: [tp.scrollWidth, tp.clientWidth], right: tpBox.right }));
      if (fw <= 760 || fh <= 500) {
        const pos = d.getElementById('posOut');
        const range = d.getElementById('loopRange');
        const text = pos.textContent;
        const rangeHidden = range.hidden;
        pos.textContent = 'Ölçü 174/174';
        const longer = tp.getBoundingClientRect().height;
        // A loop on: its bars' fields show, and while it plays its round goes with the position.
        range.hidden = false;
        pos.textContent = 'Ölçü 1/93';
        const looped = tp.getBoundingClientRect().height;
        pos.textContent = 'Ölçü 174/174';
        pos.dataset.round = 'tur 10';
        const round = tp.getBoundingClientRect().height;
        delete pos.dataset.round;
        pos.textContent = text;
        range.hidden = rangeHidden;
        check(tag + 'the transport\'s rows the same with a longer position, and with a loop\'s round as it plays', longer === tpBox.height && round === looped && (fw >= 350 || tpBox.height <= 150),
          JSON.stringify({ h: tpBox.height, longer, looped, round, text }));
      }
      // On a phone on its side the small controls of the one row each take a tap a finger's height high: 44 px.
      if (fw > fh && fh <= 500) {
        const tooLow = (half) => [...tp.querySelectorAll('button')].filter((e) => e.getClientRects().length).filter((e) => {
          const r = e.getBoundingClientRect();
          const x = (r.left + r.right) / 2;
          const y = (r.top + r.bottom) / 2;
          return [y - half, y + half].some((yy) => { const hit = d.elementFromPoint(x, yy); return !hit || !e.contains(hit); });
        }).map((e) => e.id + ' ' + Math.round(e.getBoundingClientRect().height));
        const short = tooLow(21.5);
        check(tag + 'each control in the one row takes a tap 44 px high', short.length === 0, JSON.stringify(short));
        // A loop's bars take the controls of a narrow one to two rows: no tap goes to the row above or below.
        const range = d.getElementById('loopRange');
        range.hidden = false;
        const rows = tp.getBoundingClientRect().height > 56 ? 2 : 1;
        const lost = tooLow(rows > 1 ? 18.5 : 21.5);
        const taken = [...tp.querySelectorAll('button, input')].filter((e) => e.getClientRects().length).filter((e) => {
          const r = e.getBoundingClientRect();
          return [r.top + 1, r.bottom - 1].some((yy) => { const hit = d.elementFromPoint((r.left + r.right) / 2, yy); return !hit || !e.contains(hit); });
        }).map((e) => e.id);
        range.hidden = true;
        check(tag + 'with a loop\'s bars each control still takes its own taps', lost.length === 0 && taken.length === 0, JSON.stringify({ rows, lost, taken }));
      }
      // Two lines of names on a small or low stage where one would leave many of İzmir's notes without a name.
      if (['320×520', '640×360'].includes(fw + '×' + fh)) {
        const none = fl.bars.filter((b) => b.line < 0).length / fl.bars.length;
        check(tag + (fw < fh ? 'no note without a name' : 'few notes without a name'), none <= (fw < fh ? 0 : 0.03), JSON.stringify({ lines: L.lines, none: +(100 * none).toFixed(1), H }));
      }
      // On a small stage the names are under the recorder: the next note's stands in bold, whole and centred under its
      // own column wherever the music stops, also where that column is already at the holes. On a large one they stop
      // at the body, beside the foot.
      const small = fl.width < 800 || fl.height < 480;
      const footEnd = (E.bottom - R.BOX.vertical[1]) * L.scale + L.recTop - L.cy;
      const drawn = [];
      let named = null;
      const at = [fl.target, fl.off];
      fl._labelled = function (b) { named = b; return Object.getPrototypeOf(this)._labelled.call(this, b); };
      fl._blit = function (spr, x, y, a, clip) { drawn.push({ b: named, spr, x, y, a, clip }); return Object.getPrototypeOf(this)._blit.apply(this, arguments); };
      // On tight lines a name and its register word are drawn apart, the word on the line above.
      fl._blitPart = function (spr, x, y, a, from, to) { drawn.push({ b: named, spr, x, y, a, word: to > 0 }); return Object.getPrototypeOf(this)._blitPart.apply(this, arguments); };
      const astray = [];
      // What is wrong with any of the names in view: one off its column, or one over another on its line.
      const moved = [];
      const over = [];
      let count = 0;
      try {
        for (let i = 0; i + 1 < fl.bars.length; i++) {
          const next = fl.bars[i + 1];
          // As after a step to a note that the next one follows at once, and on the last bit of the way.
          fl.target = next.w0 - (i % 2 ? 0.9 : 0.2) * fl.minStep;
          fl.off = 0;
          drawn.length = 0;
          fl.draw();
          const x = L.lineX + (next.w0 - fl.target) * L.px;
          const ends = [];
          for (const q of drawn) {
            const col = L.lineX + (q.b.w0 - fl.target) * L.px;
            const v = q.spr === fl.labels[q.b.lid].spr[0] ? 0 : 1;
            const look = L.cls.looks[v];
            const line = Math.round((q.y + look.head - L.nameBase) / L.pitch) - (q.word ? 1 : 0);
            const half = L.tight ? L.cls[q.word ? 'word' : 'name'][v][q.b.lid] : q.spr.hw;
            if (!q.word) count++;
            if (Math.abs(q.x + q.spr.hw - col) > 1) moved.push(q.b.index + ' ' + q.b.name + ' ' + (q.x + q.spr.hw - col).toFixed(1));
            if (q.x + q.spr.hw - half < ends[line] + 2.9) over.push(q.b.index + ' ' + q.b.name + ' by ' + (ends[line] - q.x - q.spr.hw + half).toFixed(1));
            ends[line] = q.x + q.spr.hw + half;
          }
          if (x > L.cutX - L.fadeR - 40) continue;
          const m = drawn.find((q) => q.b === next && !q.word && q.spr === fl.labels[next.lid].spr[0]);
          if (!m || m.a < 0.98 || m.clip !== undefined || Math.abs(m.x + m.spr.hw - x) > 1) astray.push(next.index + ' ' + next.name + ' ' + (m ? (m.x + m.spr.hw - x).toFixed(1) : 'none'));
        }
      } finally {
        delete fl._labelled;
        delete fl._blit;
        delete fl._blitPart;
        [fl.target, fl.off] = at;
        fl.draw();
      }
      if (small) {
        check(tag + 'the next note\'s name whole under its own column, however near the holes', astray.length === 0,
          JSON.stringify({ astray: astray.length, of: fl.bars.length, first: astray.slice(0, 4) }));
        check(tag + 'no name anywhere in the song off its column or over another', count > fl.bars.length && moved.length === 0 && over.length === 0,
          JSON.stringify({ names: count, moved: moved.length, over: over.length, first: [...moved.slice(0, 3), ...over.slice(0, 3)] }));
        check(tag + 'the names under the recorder\'s foot, which ends above them', (L.crop ? L.footEnd - L.cy : footEnd) <= L.nameY + 0.35 * (L.tight ? L.cls.looks[0].h : L.nameH / L.lines) && L.nameMinX < L.lineX - 10,
          JSON.stringify({ crop: L.crop, foot: +footEnd.toFixed(1), end: L.footEnd, names: +L.nameY.toFixed(1), from: +L.nameMinX.toFixed(1), line: +L.lineX.toFixed(1) }));
      } else {
        check(tag + 'the names beside the recorder\'s foot', L.nameMinX > L.lineX && L.footEnd === Infinity && !fl.recBox.style.maskImage, JSON.stringify([L.nameMinX, L.lineX, L.footEnd]));
      }
      // A message of the app stands beside the recorder's head where that has room, not on the song's name.
      if (['390×844', '1400×900', '568×280'].includes(fw + '×' + fh)) {
        d.getElementById('btnLoop').click();
        toastEl.style.transition = 'none';
        toastEl.classList.add('show');
        const said = toastEl.getBoundingClientRect();
        const text = toastEl.textContent;
        d.getElementById('btnLoop').click();
        toastEl.classList.remove('show');
        toastEl.hidden = true;
        for (const k of ['transition', 'left', 'top', 'bottom', 'maxWidth']) toastEl.style[k] = '';
        const top = d.querySelector('.topbar').getBoundingClientRect();
        const free = !meets(said, top) && within(said, view) && said.bottom <= cv.top + L.rowY[0] - L.dot / 2 && said.left >= cv.left + L.bodyRight;
        check(tag + (fh > 500 ? 'a message beside the recorder\'s head' : 'a message over the top bar, where the head has no room beside it'), /Döngü/.test(text) && (fh > 500 ? free : said.top < top.bottom && said.bottom <= cv.top + L.rowY[0]),
          JSON.stringify({ text, said: [said.left, said.top, said.right, said.bottom].map(Math.round), bar: Math.round(top.bottom), row: Math.round(cv.top + L.rowY[0]) }));
      }
    }
    // A phone, held upright or on its side, shows three seconds ahead in the songs with the closest notes too: those few
    // notes get smaller dots, as they are drawn as well, and the rest of the song keeps its own. In a loop of one bar the
    // last note may be nearer to the first one's next round than to any note of the song (bar 34 of Alla Turca, bar 52
    // of the Badinerie): their dots do not touch there either.
    {
      const fl = app.flow;
      const home = app.state.song.id;
      const arcs = [];
      fl.ctx.arc = function (x, y, r) { arcs.push({ x, y, r }); return Object.getPrototypeOf(this).arc.apply(this, arguments); };
      // The least room between two dots drawn in one row, and the smallest one's radius.
      const drawnAt = (at) => {
        fl.target = at;
        fl.off = 0;
        arcs.length = 0;
        fl.draw();
        const rows = new Map();
        for (const a of arcs) rows.set(a.y, [...(rows.get(a.y) || []), a]);
        let room = Infinity;
        for (const row of rows.values()) {
          row.sort((a, b) => a.x - b.x);
          for (let i = 1; i < row.length; i++) if (row[i].x - row[i - 1].x > 0.01) room = Math.min(room, row[i].x - row[i - 1].x - row[i].r - row[i - 1].r);
        }
        return { room, r: Math.min(...arcs.map((a) => a.r)) };
      };
      try {
        for (const [fw, fh] of [[390, 844], [320, 568], [320, 460], [568, 280], [844, 390]]) {
          f.width = fw;
          f.height = fh;
          await wait(60);
          for (const id of ['handel-hwv365-gavot', 'mozart-nachtmusik', 'mozart-sonat-k545', 'mozart-alla-turca', 'bach-badinerie']) {
            app.openSong(id);
            fl._resize();
            const L = fl.L;
            const tag = 'flow close notes ' + fw + '×' + fh + ' ' + id + ': ';
            const dots = dotsOf(fl);
            check(tag + 'three seconds ahead', Math.abs(secsOf(fl) - 3) < 1e-3, secsOf(fl).toFixed(2));
            // (On its side a phone has the room for the song's own dots.)
            check(tag + 'smaller dots only for the few closest notes, none touching', (dots.close > 0 || L.dot < 7 || fw > fh) && dots.close < 0.2 && dots.least >= 4 && dots.gap >= 0.2, JSON.stringify({ dot: L.dot, ...dots }));
            const k = fl.bars.findIndex((b) => b.w0 - b.prev <= fl.minStep + 1e-9);
            const run = drawnAt(fl.bars[Math.max(0, k - 2)].w0);
            check(tag + 'drawn so', run.room > 0.8 && 2 * run.r <= dots.least + 1e-6 && 2 * run.r >= dots.least - L.ringW - 1e-6, JSON.stringify({ ...run, least: dots.least }));
            const touching = [];
            let rounds = 0;
            const ms = app.state.tl.measures;
            for (let m = 1; m <= Math.min(ms.length, 60); m++) {
              app.player.setLoop({ on: true, from: m, to: m });
              const [from, to] = app.player.loopRange();
              const first = fl.bars.find((b) => b.w0 >= from - 1e-6);
              if (!first || first.w0 >= to - 1e-6) continue;
              app.player.seek(first.index);
              const got = drawnAt(from);
              if (fl.pRing.subarray(0, fl.nCols).some((x) => x)) rounds++;
              if (got.room < 0.8) touching.push(m + ': ' + got.room.toFixed(1));
            }
            app.player.setLoop({ on: false });
            check(tag + 'none touching in a loop of any bar', rounds >= Math.min(ms.length, 60) * 0.8 && touching.length === 0, rounds + ' of ' + ms.length + ' bars; ' + touching.slice(0, 6).join(', '));
          }
        }
      } finally {
        delete fl.ctx.arc;
        app.player.setLoop({ on: false });
        app.openSong(home);
      }
    }
    {
      // The thumb's hole on the flow's recorder is on the back, seen through the wood: a dashed ring, empty inside.
      const ring = app.flow.recBox.querySelector('.rec-hole[data-hole="0"] .rec-back');
      const cs = ring && w.getComputedStyle(ring);
      check('flow: the thumb\'s hole a dashed ring, empty inside', !!cs && cs.strokeDasharray !== 'none' && cs.fill === 'none' && parseFloat(cs.strokeWidth) > 1,
        JSON.stringify(cs && [cs.strokeDasharray, cs.fill, cs.strokeWidth]));
    }
    {
      // The names' colours (the next one's ink, the later ones' grey, the warning colour of a note out of range) at
      // 4.5:1 or more against the view's background, in both themes.
      const g = d.createElement('canvas').getContext('2d');
      const lum = (colour) => {
        g.fillStyle = '#000';
        g.fillStyle = colour;
        const hex = g.fillStyle.slice(1);
        const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
        const [r, gr, b] = [0, 2, 4].map((i) => lin(parseInt(hex.slice(i, i + 2), 16) / 255));
        return 0.2126 * r + 0.7152 * gr + 0.0722 * b;
      };
      const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
      const root = d.documentElement;
      const theme = root.dataset.theme;
      const got = [];
      const digit = [];
      try {
        for (const t of ['light', 'dark']) {
          root.dataset.theme = t;
          const css = w.getComputedStyle(app.flow.box);
          const bg = css.getPropertyValue('--flow-bg').trim();
          for (const name of ['--ink', '--muted', '--warn']) got.push([t, name, +ratio(css.getPropertyValue(name).trim(), bg).toFixed(2)]);
          // The count-in's faint digit: grey on the light background (the accent's pale blue would blend with the
          // later columns' soft blue dots there), the accent on the dark one.
          g.fillStyle = '#000';
          g.fillStyle = css.getPropertyValue(t === 'light' ? '--muted' : '--accent').trim();
          const want = g.fillStyle;
          g.fillStyle = '#000';
          g.fillStyle = w.getComputedStyle(app.flow.countEl).color;
          digit.push([t, g.fillStyle === want, g.fillStyle]);
        }
      } finally {
        root.dataset.theme = theme;
        app.flow.refreshTheme();
      }
      check('flow names: 4.5:1 or more against the background, in both themes', got.length === 6 && got.every((x) => x[2] >= 4.5), JSON.stringify(got));
      check('flow count-in: its digit grey on the light background, the accent on the dark one', digit.length === 2 && digit.every((x) => x[1]), JSON.stringify(digit));
    }
    {
      // Names are measured once per size and song: a second layout of the song measures none of them again.
      const fl = app.flow;
      const g = fl.ctx;
      let measured = 0;
      const measure = g.measureText;
      g.measureText = function () { measured++; return measure.apply(this, arguments); };
      try { fl._layout(); } finally { delete g.measureText; }
      eq('flow layout: a second layout measures no name again', measured, 0);
    }
    // Names while the song's fastest run plays, at a few sizes, on every frame: each centred under its own column,
    // waiting whole right of the body as its column goes into the holes, or waiting behind the name before it on its
    // line (a word space, L.nameSep, after that one's bold room), never left of its column; on at most the layout's
    // lines and none over another; faded only coming in at the right edge, or (with its part left of the body or of
    // the name before it cut off, and faded by what is left of it, gone before less than half shows) the next note's
    // going into the body and one with no line of its own coming out; the next note's always there and in bold, the
    // one after it always there; all of them between the body and the rows' end and inside the canvas; no name drawn,
    // gone and drawn again within 250 ms (it would seem to blink), and none changing its line. And over the whole song,
    // few notes without a name. İzmir at six sizes, Aziziye on three phones. With `loop`, the two bars from the one
    // with the song's closest notes play round and round (three times): at each wrap too, and no name moves more than
    // 3 px further than its column in a frame (they stood off their columns at the wrap and jumped).
    const namesRun = (fw, fh, frames, loop) => simulate(async ({ P, flow, vsync }) => {
      const id = app.state.song.id;
      const tag = 'flow names ' + id + ' ' + fw + '×' + fh + (loop === 'into' ? ' playing into a loop' : loop ? ' looping two bars' : '');
      const bars = flow.bars;
      const L = flow.L;
      const looks = L.cls.looks;
      const hb = L.cls.hw[0];
      const unnamed = bars.filter((b) => b.line < 0).length / bars.length;
      let round = 0;
      const k = bars.findIndex((b, i) => i + 1 < bars.length && bars[i + 1].w0 - b.w0 <= flow.minStep + 1e-9);
      if (loop) {
        const ms = app.state.tl.measures;
        const m = ms.findIndex((x) => x.endW > bars[k].w0 + 1e-9) + 1;
        P.setLoop({ on: true, from: m, to: Math.min(m + 1, ms.length) });
        const r = P.loopRange();
        round = r[1] - r[0];
        // Played into from two bars before it, where a loop is switched on while the music plays.
        const start = loop === 'into' ? ms[m - 3].startW : r[0];
        if (loop === 'into') P.setLoop({ on: false });
        P.seek(bars.find((b) => b.w0 >= start - 1e-9).index);
        frames = Math.ceil((3 * (r[1] - r[0]) + r[0] - start) * flow.msPerWhole / 1000 / P.speed * 60);
      } else P.seek(bars[Math.max(0, k - 4)].index);
      vsync(30);
      P.play({ countIn: false });
      if (loop === 'into') { vsync(2); P.setLoop({ on: true }); }
      const bad = [];
      const seen = new Map();
      const blinks = [];
      let hops = 0;
      let jumps = 0;
      let leastGap = Infinity;
      const jx = [];
      let n = 0;
      // Each drawn name's centre and its column's in the frame before, to see none pushed back (away from the body,
      // against the music) other than one coming out from behind the name before it, which moves so on its way out;
      // and none jumping. A loop may show a bar twice: each copy is told by where its note is in the music as it is played,
      // round after round, so that it is the same one before and after a wrap.
      let last = new Map();
      const key = (c) => c.b.index + ':' + Math.round(((c.x - L.lineX) / L.px + flow.target + flow.off + flow.loops * round) * 1000);
      // Each name to its column: _drawNames asks _labelled once for every column, in order, before drawing its name (a
      // layout made for a loop before that asks it too).
      let blits = [];
      let col = -1;
      flow._drawNames = function () { col = -1; return Object.getPrototypeOf(this)._drawNames.call(this); };
      flow._labelled = function (b) { col++; return Object.getPrototypeOf(this)._labelled.call(this, b); };
      flow._blit = function (spr, x, y, a, clip) { blits.push({ k: col, spr, x, y, a, clip }); return Object.getPrototypeOf(this)._blit.apply(this, arguments); };
      try {
        for (; n < frames && P.playing; n++) {
          blits = [];
          vsync(1);
          const t = n * 1000 / 60;
          const edge = L.cutX - 2 - L.fadeR * 0.6;
          const cols = [];
          // A column drawn as the loop plays it goes by its bar's ring values (see _ring).
          for (let c = 0; c < flow.nCols; c++) {
            const b = flow.pBar[c];
            cols.push({ x: flow.pX[c], b, o: flow.pRing[c] && b.ring ? b.ring : b, rank: flow.iNext >= 0 ? c - flow.iNext : 9 });
          }
          for (const c of cols) c.key = key(c);
          const all = blits.map((r) => {
            const c = cols[r.k];
            const v = r.spr === flow.labels[c.b.lid].spr[0] ? 0 : 1;
            return { c, v, x: r.x, vis: r.clip === undefined ? r.x : Math.max(r.x, r.clip), a: r.a, end: r.x + 2 * r.spr.hw, mid: r.x + r.spr.hw,
              base: Math.round(r.y + looks[v].head), bottom: r.y + looks[v].h };
          });
          const drawn = all.filter((m) => m.a > 0.02 && m.end - m.vis > 0.5);
          const going = (c) => c.rank === 0 && c.o.give > 0 && c.x - L.lineX - 0.5 < c.o.exit;
          const coming = (c) => c.rank === 1 && c.o.line < 0;
          // The next note's name going into the body has faded out once less than half of it shows; the names behind
          // it on its line still wait behind where it is, and move up smoothly as it goes.
          const g0 = cols.find((c) => c.rank === 0);
          const ghost = g0 && going(g0) && !drawn.some((m) => m.c === g0) ? {
            line: g0.o.line >= 0 ? g0.o.line : g0.o.alt,
            end: Math.max(g0.x, L.nameMinX + hb[g0.b.lid]) - g0.o.give * (1 - Math.min(1, Math.max(0, (g0.x - L.lineX - 0.5) / g0.o.exit))) + hb[g0.b.lid]
          } : null;
          const problems = [];
          const lines = new Set(drawn.map((m) => m.base));
          if (lines.size > L.lines) problems.push('lines ' + [...lines].join(','));
          for (const base of lines) {
            const row = drawn.filter((m) => m.base === base).sort((p, q) => p.vis - q.vis);
            row.forEach((m, i) => {
              if (i && m.vis < row[i - 1].end - 0.5) problems.push('over ' + m.c.b.name);
              if (i && m.a > 0.9 && row[i - 1].a > 0.9) leastGap = Math.min(leastGap, m.vis - row[i - 1].end);
              const cut = m.vis > m.x + 0.01;
              const own = Math.abs(m.mid - m.c.x) <= 0.75;
              const wall = Math.abs(m.mid - (L.nameMinX + hb[m.c.b.lid])) <= 0.75 && m.c.x < m.mid;
              const queued = i > 0 && Math.abs(m.x - (row[i - 1].mid + hb[row[i - 1].c.b.lid] + L.nameSep)) <= 0.75 && m.c.x < m.mid;
              const behind = !i && ghost && Math.round((base - L.nameBase) / L.pitch) === ghost.line && Math.abs(m.x - (ghost.end + L.nameSep)) <= 0.75 && m.c.x < m.mid;
              const moves = going(m.c) || coming(m.c);
              if (!moves && !own && !wall && !queued && !behind) problems.push('off ' + m.c.b.name + ' ' + Math.round(m.mid) + ' col ' + Math.round(m.c.x));
              if (cut && !moves) problems.push('cut ' + m.c.b.name);
              if (!L.nameStop && (!own || cut)) problems.push('moved ' + m.c.b.name + ' ' + (m.mid - m.c.x).toFixed(1));
              // Cut off, no more than what is left of it allows: none at half, whole only uncut.
              const share = (m.end - m.vis) / (m.end - m.x);
              if (cut && (share < 0.5 || m.a > 2 * share - 1 + 0.02)) problems.push('scrap ' + m.c.b.name + ' ' + share.toFixed(2) + ' ' + m.a.toFixed(2));
              if (m.a < 0.98 && m.end <= edge - 0.5 && !moves) problems.push('faded ' + m.c.b.name + ' ' + m.a.toFixed(2));
              const before = last.get(m.c.key);
              if (before && !before.coming && m.mid - before.mid > 0.75 && !coming(m.c)) problems.push('back ' + m.c.b.name + ' ' + (m.mid - before.mid).toFixed(1));
              if (loop && before && m.mid - before.mid < m.c.x - before.x - 3) { jumps++; if (jx.length < 4) jx.push(m.c.b.name + ' ' + (m.mid - before.mid - (m.c.x - before.x)).toFixed(1) + ' at frame ' + n); }
            });
          }
          last = new Map(drawn.map((m) => [m.c.key, { mid: m.mid, x: m.c.x, coming: coming(m.c) }]));
          if (drawn.some((m) => m.vis < L.nameMinX - 0.5 || m.end > L.cutX + 0.5 || m.bottom > L.ch + 0.5)) problems.push('out');
          const lead = (rank) => cols.find((c) => c.rank === rank);
          const bold = drawn.filter((m) => m.v === 0);
          const n0 = lead(0);
          const n1 = lead(1);
          if (n0 && !going(n0) && (bold.length !== 1 || bold[0].c !== n0 || bold[0].a < 0.98)) problems.push('bold ' + bold.length);
          // Whole as soon as it is in from the right edge.
          if (n1 && (L.nameStop || L.lines > 1 || n1.o.line >= 0) && n1.x < L.cutX - L.fadeR - 40 && !coming(n1) && !drawn.some((m) => m.v === 1 && m.c === n1 && m.a > 0.98)) problems.push('after next');
          // Per note: drawn, gone and drawn again; and its line, while drawn.
          for (const c of cols) {
            if (c.x + 40 > edge) continue;
            const m = drawn.find((q) => q.c === c);
            let st = seen.get(c.key);
            if (!st) seen.set(c.key, st = { shown: false, gone: null, base: null });
            if (m) {
              if (st.gone !== null && t - st.gone <= 250) blinks.push(c.b.name + ' ' + Math.round(t - st.gone) + ' ms');
              if (st.base !== null && st.gone === null && st.base !== m.base) hops++;
              st.shown = true;
              st.gone = null;
              st.base = m.base;
            } else if (st.shown && st.gone === null) st.gone = t;
          }
          if (problems.length && bad.length < 3) bad.push(JSON.stringify({ problems, at: drawn.map((m) => [m.c.b.name, m.c.rank, Math.round(m.vis), Math.round(m.end), m.base, +m.a.toFixed(2)]) }));
        }
      } finally {
        delete flow._blit;
        delete flow._labelled;
        delete flow._drawNames;
      }
      check(tag + ': each name under its column, by the body or behind the one before it, none over another or pushed back, the next one\'s and the one after it always there', n > 100 && bad.length === 0,
        n + ' frames, ' + L.lines + ' lines, ' + (unnamed * 100).toFixed(1) + ' % of the notes without a name; ' + bad.join(' '));
      check(tag + ': no name gone and back within 250 ms, none changing its line', n > 100 && blinks.length === 0 && hops === 0,
        n + ' frames; blinks ' + blinks.length + (blinks.length ? ' (' + blinks.slice(0, 4).join(', ') + ')' : '') + ', line changes ' + hops);
      if (loop) {
        check(tag + ': three rounds, no name jumping at a wrap or anywhere else', n >= frames - 1 && jumps === 0 && P.loopCount >= 2,
          n + ' frames, ' + P.loopCount + ' wraps; jumps ' + jumps + (jx.length ? ' (' + jx.join(', ') + ')' : ''));
        return;
      }
      check(tag + ': few notes without a name', unnamed <= (fw < 480 ? 0 : L.lines < 2 ? 0.25 : 0.03), (unnamed * 100).toFixed(1) + ' % with ' + L.lines + ' lines');
      // Two names waiting one behind the other read as two words: a word space between them, of 4 px at least.
      check(tag + ': a word space between two names on a line', leastGap >= Math.max(4, 0.25 * L.cls.size) - 0.5, leastGap.toFixed(1) + ' px at ' + L.cls.size + ' px');
      // The song's first note has no note one or two before it: its slides are still numbers.
      const nan = bars.filter((b) => ![b.give, b.exit, b.rise].every(Number.isFinite)).map((b) => b.index);
      check(tag + ': every note\'s slides are numbers, the first one\'s too', nan.length === 0, JSON.stringify(nan.slice(0, 4)));
      // On a phone lying down one line has to do where it names nearly every note.
      if (id === 'izmir-marsi' && fw === 844) check(tag + ': one line, as it names nearly every note', L.lines === 1, L.lines + ' lines, stage ' + flow.height + ' px high, names ' + L.nameH + ' px');
    });
    for (const [song, sizes, frames, loop] of [['izmir-marsi', [[1400, 900], [390, 844], [360, 640], [844, 390], [320, 844], [320, 568]], 300],
      ['aziziye-marsi', [[390, 844], [360, 640], [320, 568]], 300], ['izmir-marsi', [[390, 844], [360, 640]], 0, true], ['izmir-marsi', [[390, 844], [320, 568]], 0, 'into']]) {
      if (app.state.song.id !== song) app.openSong(song);
      for (const [fw, fh] of sizes) {
        f.width = fw;
        f.height = fh;
        await wait(150);
        app.flow._resize();
        await namesRun(fw, fh, frames, loop);
      }
    }
    app.openSong('izmir-marsi');
    // The score view on the same short screen keeps its heading with the switch, and the top bar has no copy.
    f.width = 740;
    f.height = 300;
    await wait(150);
    app.setView('score');
    check('app: a short screen keeps the score view\'s heading and switch', shown('.score-head') && shown('#viewSeg') && !shown('.seg-top') &&
      d.querySelector('#viewSeg input[value="score"]').checked, JSON.stringify([shown('.score-head'), shown('#viewSeg'), shown('.seg-top')]));
    // On the lowest phones the controls lay under the song's heading there: each has its own place, and the score a line.
    for (const [fw, fh] of [[568, 280], [640, 360]]) {
      f.width = fw;
      f.height = fh;
      await wait(150);
      const lost = [...d.querySelectorAll('.transport :is(button, input), #viewSeg label')].filter((e) => e.getClientRects().length).filter((e) => {
        const r = e.getBoundingClientRect();
        const hit = d.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2);
        return !hit || !e.contains(hit);
      }).map((e) => e.id || e.textContent);
      const high = d.querySelector('.score-scroll').getBoundingClientRect();
      const bottom = d.querySelector('.transport').getBoundingClientRect().top;
      check('app: score view ' + fw + '×' + fh + ': every control under its own finger, a line of the score above them', lost.length === 0 && high.bottom <= bottom + 1 && high.height >= 70,
        JSON.stringify({ lost, score: Math.round(high.height) }));
    }
    f.width = 1280;
    f.height = 800;
    await wait(300);
    await waitFor(() => d.querySelector('#flute svg.recorder-vertical'));
    app.setView('score');
    check('app: back to the score', d.getElementById('flow').hidden && !d.querySelector('.score-panel').classList.contains('is-flow'), 'flow still open');
    // The score view's recorder keeps its own text sizes, unmoved: what the flow enlarges is its own drawing.
    const scoreNum = w.getComputedStyle(d.querySelector('#flute .rec-hole:not([data-hole="0"]) .rec-num'));
    const scoreHand = w.getComputedStyle(d.querySelector('#flute .rec-hand'));
    eq('app: the score view\'s recorder text is as before', [scoreNum.fontSize, scoreNum.transform, scoreNum.translate, scoreHand.fontSize, scoreHand.translate],
      ['13px', 'none', 'none', '10.5px', 'none']);
    // And none of the flow's own: its thumb on the left with its link (no ring on the body), its numbers on the right,
    // its hand labels.
    {
      const pit = d.querySelector('#flute .rec-hole[data-hole="0"] .rec-pit');
      const link = d.querySelector('#flute .rec-link');
      eq('app: the score view\'s recorder has nothing of the flow\'s', [+pit.getAttribute('cx'), +pit.getAttribute('cy'), +link.getAttribute('x1') < 112, +d.querySelector('#flute .rec-hole[data-hole="1"] .rec-num').getAttribute('x') > 112,
        d.querySelectorAll('#flute .rec-hand').length, d.querySelectorAll('#flute .rec-bracket').length, d.querySelectorAll('#flow .rec-hand, #flow .rec-bracket').length, d.querySelectorAll('#flute .rec-back').length],
        [62, 262, true, true, 2, 2, 0, 0]);
    }
    // While the flow view is open the score and the side panel wait; back in the score they show the current note.
    app.setView('flow');
    await wait(50);
    for (let k = 0; k < 3; k++) app.stepNote(1);
    const flowEv = app.state.tl.events[app.state.cursor];
    app.setView('score');
    const lit = [...d.querySelectorAll('#score .bf-on')];
    eq('app: back in the score, the current note is lit and named', [lit.length === flowEv.els.length && flowEv.els.every((x) => lit.includes(x)), d.getElementById('nowName').textContent],
      [true, BF.notes.noteName(flowEv.midi, flowEv.letter)]);

    app.openSong('frere-jacques');
    eq('app: another song', [app.state.song.id, app.player.notes.length], ['frere-jacques', 32]);
    app.openSong('amalimiz-efkarimiz');
    // Written at the cornet's octave (D4–E♭5); the app lifts it an octave for the recorder and names the Hicaz-like mode.
    eq('app: Amalimiz an octave up', [app.state.prep.shift, app.state.tl.range], [12, { min: 74, max: 87 }]);
    check('app: Amalimiz key named', /Re frigyen/.test(d.getElementById('songMeta').textContent), d.getElementById('songMeta').textContent);
    app.openSong('handel-hwv369-siciliana');
    // Händel wrote it for the alto recorder, so it stays in its own key and octave.
    eq('app: Siciliana in its own key', [app.state.prep.shift, d.getElementById('songTitle').textContent], [0, 'Händel · Siciliana (HWV 369)']);

    // Practising with a video, with a simulated player in place of YouTube's.
    const songs = d.getElementById('songSelect');
    const pick = (value) => { songs.value = value; songs.dispatchEvent(new w.Event('change')); };
    const $v = (id) => d.getElementById(id);
    let fake = null;
    let tell = null;
    let opened = null;
    w.BF.video.create = (box, on) => {
      fake = fakeVideo(60);
      tell = on;
      fake.open = (id, start) => { opened = [id, start]; };
      return fake;
    };
    pick('video:');
    check('app: the song list leads to the link field', $v('dlgVideo').open && !$v('vidHome').hidden && $v('vidMain').hidden, 'dialog not shown');
    eq('app: the song itself stays', [songs.value, app.state.song.id], ['handel-hwv369-siciliana', 'handel-hwv369-siciliana']);
    app.practice.openLink('merhaba');
    check('app: a wrong link is explained', /YouTube bağlantısına benzemiyor/.test($v('vidError').textContent), $v('vidError').textContent);
    app.practice.openLink('https://youtu.be/JrsY8eOSf4A?t=12');
    eq('app: a link opens its video', [opened, $v('vidMain').hidden, $v('vidHome').hidden], [['JrsY8eOSf4A', 12], false, true]);
    tell.ready();
    eq('app: titled after the video', $v('vidTitle').textContent, 'Deneme videosu');
    eq('app: Space will start it', d.activeElement && d.activeElement.id, 'vidPlay');
    eq('app: not listed before it has played', songs.querySelectorAll('[value="video:JrsY8eOSf4A"]').length, 0);
    fake.ad = true;
    fake.at = 7;
    await wait(120);
    $v('vidLast').click();
    check('app: an advertisement is not taken for the video', /reklam/.test($v('vidStatus').textContent) && $v('vidNow').textContent === '0:00' && $v('vidA').textContent === '—', $v('vidStatus').textContent + ' ' + $v('vidA').textContent);
    fake.ad = false;
    fake.at = 20;
    await wait(120);
    $v('vidPlay').click();
    tell.state(false);
    eq('app: listed once it plays', [...songs.querySelectorAll('[value^="video:"]')].map((o) => o.textContent), ['Deneme videosu', 'YouTube bağlantısı ekle…']);
    const key = (k) => $v('dlgVideo').dispatchEvent(new w.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
    key('t');
    eq('app: T repeats the last five seconds', [$v('vidA').textContent, $v('vidB').textContent, $v('vidLoop').getAttribute('aria-pressed')], ['0:15,0', '0:20,0', 'true']);
    d.querySelector('[data-nudge="b 1"]').click();
    eq('app: the end moves by a fifth of a second', $v('vidB').textContent, '0:20,2');
    key('-');
    key('-');
    eq('app: slower', [fake.speed, $v('vidSpeedOut').textContent], [0.9, '%90']);
    const bars = $v('vidBar').getBoundingClientRect();
    const onBar = (type, share, target) => (target || $v('vidBar')).dispatchEvent(new w.PointerEvent(type, { pointerId: 1, clientX: bars.left + bars.width * share, clientY: bars.top + 10, bubbles: true, cancelable: true }));
    onBar('pointerdown', 0.25, d.querySelector('[data-edge="a"]'));
    onBar('pointermove', 0.2);
    onBar('pointerup', 0.2);
    eq('app: the start can be dragged', $v('vidA').textContent, '0:12,0');
    const practice = app.practice;
    const hear = (midi, rms, n) => { for (let i = 0; i < n; i++) practice._onPitch(midi ? { midi, cents: 4 } : null, rms); };
    fake.silentUntil = 0;
    hear(79, 0.2, 6);
    eq('app: the microphone waits while the video plays', [$v('vidHeard').textContent, $v('vidHeardLabel').textContent], ['—', 'Video susunca dinlerim']);
    key(' ');
    check('app: Space pauses the video', fake.state === 'paused', fake.state);
    await wait(400);
    hear(79, 0.2, 6);
    hear(82, 0.2, 6);
    eq('app: the played note is named', [$v('vidHeard').textContent, $v('vidHeardSub').textContent, d.querySelectorAll('#vidFlute .rec-hole.is-half').length], ['Si♭', 'ince', 1]);
    eq('app: and written down', [...d.querySelectorAll('#vidNotes button')].map((b) => b.textContent), ['Sol', 'Si♭']);
    tell.error('refused');
    check('app: a video that may not be embedded is explained', /izin vermiyor/.test($v('vidMessage').textContent) && !!$v('vidMessage').querySelector('a[href*="JrsY8eOSf4A"]'), $v('vidMessage').textContent);
    $v('dlgVideo').close();
    await wait(50);
    const firstFake = fake;
    $v('vidBack').click();
    eq('app: going back closes the video', [firstFake.state, $v('vidHome').hidden, d.querySelectorAll('#vidList li').length], ['closed', false, 1]);
    check('app: the list shows speed and section', /%90 hız · bölüm 0:12–0:20/.test($v('vidList').textContent), $v('vidList').textContent);
    pick('video:JrsY8eOSf4A');
    eq('app: a saved video comes back with its section and speed', [opened, fake.speed, $v('vidA').textContent, $v('vidB').textContent], [['JrsY8eOSf4A', 12], 0.9, '0:12,0', '0:20,2']);
    $v('vidBack').click();
    $v('vidList').querySelector('.icon-btn').click();
    eq('app: removed from both lists', [d.querySelectorAll('#vidList li').length, songs.querySelectorAll('[value^="video:"]').length], [0, 1]);
    $v('dlgVideo').close();
    await wait(50);
    eq('app: the video section leaves no errors', w.__bfErrors, []);

    app.openAdd();
    d.getElementById('addName').value = 'Deneme şarkısı';
    d.getElementById('addText').value = 'Do Re Mi Fa | Sol:2 Sol:2 | La La La La | Sol:4';
    app.convertText();
    check('app: preview of typed notes', d.querySelectorAll('#addPreview svg').length === 1 && !d.getElementById('addSave').disabled, d.getElementById('addError').textContent);
    app.saveAdd();
    eq('app: added song opens', [app.state.song.title, app.state.song.user, app.player.notes.length], ['Deneme şarkısı', true, 11]);
    check('app: listed under my notes', [...d.querySelectorAll('#songSelect optgroup')].some((g) => g.label === 'Benim notalarım'), 'no group');
    const backup = app.backupAbc();
    check('app: backup holds every added song', /^X:1$/m.test(backup) && backup.includes('T:Deneme şarkısı') && !/^X:2$/m.test(backup), backup.slice(0, 300));
    const restored = app.restoreAbc(backup + '\nX:7\nT:Yedekten gelen\nM:4/4\nL:1/4\nK:C\nC D E F | G4 |]\n');
    eq('app: restore adds new songs and skips copies', [restored.added, restored.same, restored.bad, app.userSongs().map((s) => s.title)],
      [1, 1, 0, ['Deneme şarkısı', 'Yedekten gelen']]);
    eq('app: restore ignores text without tunes', app.restoreAbc('merhaba').added, 0);
    check('app: restored song listed', [...d.querySelectorAll('#songSelect option')].some((o) => o.textContent === 'Yedekten gelen'), 'not in the list');
    // A folder as the user keeps it: a two-tune ABC file, a solfège text, a PDF that is not notes, and the backup again.
    const folder = [
      new w.File(['X:1\nT:Klasördeki ABC\nM:4/4\nL:1/4\nK:C\nC D E F | G4 |]\n\nX:2\nT:İkinci ezgi\nM:3/4\nL:1/4\nK:G\nG A B | d3 |]\n'], 'toplu.abc'),
      new w.File(['Do Re Mi Fa | Sol:4'], 'okul şarkısı.txt'),
      new w.File(['%PDF-1.4'], 'nota.pdf'),
      new w.File([backup], 'yedek.abc')
    ];
    const imported = await app.importFiles(folder);
    eq('app: folder import adds every note file', [imported.added, imported.same, imported.bad, imported.skipped, app.userSongs().map((s) => s.title)],
      [3, 1, 0, 1, ['Deneme şarkısı', 'Yedekten gelen', 'Klasördeki ABC', 'İkinci ezgi', 'okul şarkısı']]);
    const again = await app.importFiles(folder);
    eq('app: choosing the folder again adds nothing twice', [again.added, again.same, app.userSongs().length], [0, 4, 5]);
    eq('app: still no script errors', w.__bfErrors, []);

    const fd = await loadFrame('../index.html?test&theme=dark#/adim-01', 390, 760);
    await wait(300);
    const dd = fd.contentDocument;
    const bg = fd.contentWindow.getComputedStyle(dd.body).backgroundColor;
    const rgb = bg.match(/\d+/g).map(Number);
    check('app: dark theme background', rgb[0] + rgb[1] + rgb[2] < 150, bg);
    check('app: recorder lies down on phones', !!dd.querySelector('#flute svg.recorder-horizontal'), 'no horizontal recorder');
    const tip = dd.getElementById('songTip');
    check('app: first step shows its tip', !tip.hidden && /başparmak/i.test(tip.textContent) && tip.getBoundingClientRect().height > 0, tip.textContent);
    eq('app: beginner steps listed in order', [...dd.querySelectorAll('#songSelect optgroup')].find((g) => g.label === 'Adım adım').querySelectorAll('option').length, 16);
    eq('app: phone frame has no errors', fd.contentWindow.__bfErrors, []);
  });

  // ------------------------------------------------------------------ the app with another instrument
  /** The app's player and flow with the clock and the frames in the test's hand; free() gives them back. */
  function inHand(w) {
    const app = w.BF.app;
    const P = app.player;
    const sounded = [];
    const eng = new FakeEngine();
    eng.playNote = (m) => { sounded.push(m); return {}; };
    const saved = { engine: P.engine, autoTick: P.autoTick, raf: w.requestAnimationFrame, caf: w.cancelAnimationFrame };
    P.autoTick = false;
    P.setEngine(eng);
    const frames = [];
    let ids = 0;
    w.requestAnimationFrame = (cb) => { frames.push({ id: ++ids, cb }); return ids; };
    w.cancelAnimationFrame = (id) => { const k = frames.findIndex((x) => x.id === id); if (k >= 0) frames.splice(k, 1); };
    if (app.flow.raf > 0) { saved.caf.call(w, app.flow.raf); app.flow.raf = 0; }
    return {
      P, eng, sounded, frames,
      vsync(n) { for (let k = 0; k < n; k++) { eng.t += 1 / 60; P.tick(); for (const x of frames.splice(0)) x.cb(eng.t * 1000); } },
      pointer(type, x, y) {
        const c = app.flow.canvas;
        const r = c.getBoundingClientRect();
        c.dispatchEvent(new w.PointerEvent(type, { pointerId: 1, clientX: r.left + x, clientY: r.top + y, bubbles: true }));
      },
      free() {
        if (P.playing) P.pause();
        P.setEngine(saved.engine);
        P.autoTick = saved.autoTick;
        w.requestAnimationFrame = saved.raf;
        w.cancelAnimationFrame = saved.caf;
      }
    };
  }
  /** The seconds of music between the instrument and where the notes come up, at the starting speed. */
  const secondsAhead = (flow) => (flow.L.cw - flow.L.lineX - flow.L.fadeR * 0.5) / flow.L.px * flow.msPerWhole / 1000 / 0.7;
  /**
   * The discs that have to keep clear of each other, on strings those of one string: `bad` are the pairs that lie over each
   * other by more than a seventh of their size, or at all where they are large, and are not of the least size; `full` is the
   * share of them that the song's own size leaves room for. With `loop` ([start, end]) as those bars are played round and round.
   */
  function closeDiscs(flow, loop) {
    const { px, dot } = flow.L;
    let run = [];
    const add = (b, at, o) => (b.parts || [{ p: { string: 0 } }]).forEach((x, j) => run.push({ s: x.p.string, x: at * px, d: o.sizes ? o.sizes[j] : o.size, name: b.name }));
    if (loop) for (let r = 0; r < 2; r++) for (const b of flow.bars) { if (b.w0 >= loop[0] - 1e-9 && b.w0 < loop[1] - 1e-9) add(b, b.w0 + r * (loop[1] - loop[0]), b.ring); }
    else for (const b of flow.bars) add(b, b.w0, b);
    const bad = [];
    const last = [];
    let n = 0;
    let full = 0;
    let least = Infinity;
    for (const c of run) {
      const o = last[c.s];
      least = Math.min(least, c.d);
      if (c.d > dot + 1e-6 || c.d < 3.99) bad.push(c.name + ' of ' + c.d.toFixed(1));
      if (o && c.x - o.x > 1e-6) {
        const step = c.x - o.x;
        const both = (c.d + o.d) / 2;
        n++;
        if (step >= dot * 0.86 - 1e-6) full++;
        if (both > 4.01 && step < both * (both > 20.01 ? 1.08 : 0.86) - 1e-6) bad.push(o.name + '-' + c.name + ' ' + step.toFixed(1) + ' for ' + both.toFixed(1));
      }
      last[c.s] = c;
    }
    return { bad, full: n ? full / n : 1, least, say: 'least ' + least.toFixed(1) + ' of ' + dot.toFixed(1) + ', ' + Math.round(100 * full / Math.max(1, n)) + ' % full; ' + bad.length + ': ' + bad.slice(0, 5).join(', ') };
  }
  const STAGES = [[1400, 900], [1280, 593], [768, 1024], [844, 390], [640, 360], [390, 844], [320, 568]];

  await test('app: piano', async () => {
    const f = await loadFrame('../index.html?test&theme=dark&inst=piano#/piyano-04', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    const $ = (id) => d.getElementById(id);
    eq('piano: started with its lesson', [w.__bfErrors, app.instrument.id, app.state.song.id, $('instName').textContent, $('chartTitle').textContent], [[], 'piano', 'piyano-04', 'Piyano', 'Piyano tuşları']);
    const groups = [...d.querySelectorAll('#songSelect optgroup')].map((g) => g.label);
    eq('piano: its own steps come first, the recorder\'s are not there', [groups[0], d.querySelector('#songSelect optgroup option').value, [...d.querySelectorAll('#songSelect option')].some((o) => o.value === 'adim-01')], ['Adım adım', 'piyano-01', false]);
    app.stepNote(1);
    const ev = app.state.tl.events[app.state.cursor];
    eq('piano: the first note\'s key is pressed', [...d.querySelectorAll('#flute .kbd-key.is-on')].map((k) => Number(k.dataset.midi)), [ev.midi]);
    check('piano: its place among the black keys is told', /siyah tuş/.test($('nowTips').textContent) && /tuş/.test($('nowSub').textContent), $('nowSub').textContent + ' | ' + $('nowTips').textContent);
    const helpFor = () => [...d.querySelectorAll('#dlgHelp [data-for]')].filter((x) => !x.hidden).map((x) => x.dataset.for);
    check('piano: help speaks of the piano only', helpFor().every((x) => /keys|piano/.test(x)) && helpFor().length >= 4, helpFor().join(' | '));
    $('btnChart').click();
    eq('piano: a chart of three octaves', [$('dlgChart').open, d.querySelectorAll('.chart-cell').length], [true, 37]);
    $('dlgChart').close();
    // The choice: what can be chosen, and there and back with each instrument's own song.
    $('btnInstrument').click();
    eq('choice: every instrument that is ready', [...d.querySelectorAll('.inst-card')].map((c) => [c.dataset.id, c.getAttribute('aria-pressed')]), I.list.filter((x) => !x.soon).flatMap((x) => (x.id === 'guitar' ? [x, x] : [x])).map((x) => [x.id, String(x.id === 'piano')]));
    d.querySelector('.inst-card[data-id="alto"]').click();
    eq('choice: the recorder with its own last song', [$('dlgInstrument').open, app.instrument.id, app.state.song.id, !!d.querySelector('#flute svg.recorder-vertical'), d.querySelectorAll('#flute .kbd').length], [false, 'alto', 'izmir-marsi', true, 0]);
    check('choice: help speaks of the recorder only', helpFor().every((x) => x === 'alto' || x === 'holes') && helpFor().includes('alto'), helpFor().join(' | '));
    app.useInstrument('piano');
    eq('choice: and back to where the piano was', [app.instrument.id, app.state.song.id, app.settings.instrument], ['piano', 'piyano-04', 'piano']);
    // Listening, with the microphone's part played by the test. A piano's note rings on and fades: the same note once
    // more counts only from a new attack, which is louder.
    {
      const Real = w.BF.pitch.Listener;
      let mic = null;
      w.BF.pitch.Listener = class { constructor(cb, o) { mic = { cb, o }; } async start() {} stop() { mic = null; } };
      try {
        app.openSong('piyano-01');
        $('btnListen').click();
        await wait(60);
        const hear = (midi, levels) => levels.forEach((rms) => mic.cb(midi == null ? null : { freq: 0, midi, cents: 0, rms }, rms));
        const at = () => app.player.notes.indexOf(app.state.cursor);
        const steps = [at()];
        check('piano, listening: the search is kept to the song\'s range', mic.o.minFreq < 262 && mic.o.minFreq > 150 && mic.o.maxFreq > 262 && mic.o.maxFreq < 420, JSON.stringify(mic.o));
        hear(60, [0.3, 0.29, 0.28]);
        steps.push(at());
        hear(60, Array.from({ length: 30 }, (_, i) => 0.27 * Math.pow(0.96, i)));
        steps.push(at());
        hear(60, [0.25, 0.26, 0.25, 0.24]);
        steps.push(at());
        hear(62, [0.3, 0.3, 0.3, 0.3]);
        steps.push(at());
        eq('piano, listening: on after a right note, waiting while it rings, on again at the next attack, not for a wrong note', steps, [0, 1, 1, 2, 2]);
        $('btnListen').click();
        check('piano, listening: turned off again', !mic && $('heard').hidden, 'still listening');
      } finally {
        w.BF.pitch.Listener = Real;
      }
    }
    w.BF.library.share('piano', ['izmir-marsi']); // a melody for one hand, which the piano's own list does not have
    app.openSong('izmir-marsi');
    app.setView('flow');
    const flow = app.flow;
    const hand = inHand(w);
    const { P, eng, sounded, frames, vsync, pointer } = hand;
    const blueAt = (x, y) => { const dpr = flow.dpr; const p = flow.ctx.getImageData(Math.round(x * dpr), Math.round(y * dpr), 1, 1).data; return p[3] > 200 && p[2] > p[0] + 60; };
    try {
      eq('piano flow: its stage is dark, the side panel and the heading step aside', [flow.box.classList.contains('is-keys'), $('flute').getClientRects().length, d.querySelector('.score-head').getClientRects().length], [true, 0, 0]);
      for (const [fw, fh] of STAGES) {
        f.width = fw;
        f.height = fh;
        await wait(120);
        flow._resize();
        vsync(40);
        flow.draw();
        const L = flow.L;
        const tag = 'piano flow ' + fw + '×' + fh + ': ';
        const view = flow.box.getBoundingClientRect();
        check(tag + 'fills the stage, the page no wider than the screen', view.width > w.innerWidth - 40 && Math.abs(L.cw - flow.box.clientWidth) < 1 && d.documentElement.scrollWidth <= w.innerWidth, [view.width, L.cw, d.documentElement.scrollWidth, w.innerWidth].join(' '));
        const keys = [...flow.keys.values()];
        const whites = keys.filter((k) => !k.black);
        const played = [...new Set(flow.bars.map((b) => b.midi))];
        check(tag + 'every key of the song in view, between a sixth and three tenths of the height', played.every((m) => flow.keys.has(m)) && whites[0].x >= 0 && whites[whites.length - 1].x + whites[whites.length - 1].w <= L.cw + 0.5 &&
          L.kh >= 0.16 * flow.height && L.kh <= 0.3 * flow.height, JSON.stringify([whites.length, L.kh, flow.height]));
        const sec = L.lineY / L.px * flow.msPerWhole / 1000 / 0.7;
        check(tag + 'three seconds ahead', Math.abs(sec - 3) < 0.005, sec.toFixed(3));
        const names = [...flow.tags.values()];
        check(tag + 'the fingers\' numbers of 8 px or more, no wider than their bars, and nothing but numbers', names.length > 0 && names.every((t) => t.px >= 8 && t.wide <= Math.min(...whites.map((k) => k.bw)) && /^[1-5]$/.test(t.text)), names.map((t) => t.text + ' ' + t.px).join(', '));
        // On a note: its bar meets the key it stands for, the key is blue, the next one's key has its dot.
        const at = flow.bars.findIndex((b, i) => i > 6 && flow.bars[i + 1] && flow.bars[i + 1].midi !== b.midi && Math.abs(flow.bars[i + 1].w0 - b.w1) < 1e-6);
        P.seek(flow.bars[at].index);
        vsync(60);
        flow.draw();
        const key = flow.keys.get(flow.bars[at].midi);
        const hit = flow.hits.find((h) => h.index === flow.bars[at].index);
        check(tag + 'the note\'s bar stands on its key', !!hit && hit.key === key && Math.abs(hit.foot - L.lineY) <= 1 && Math.abs((hit.x0 + hit.x1) / 2 - key.mid) < 1.01, JSON.stringify(hit && [hit.foot, L.lineY, hit.x0, hit.x1, key.mid]));
        check(tag + 'and the key is blue', blueAt(key.mid - key.w * 0.3, key.black ? L.keyTop + key.h * 0.5 : flow.height - L.kh * 0.08), 'not blue');
        const others = flow.hits.filter((h) => h.key === key && h.index !== flow.bars[at].index);
        const long = hit.foot - hit.head;
        check(tag + 'as tall as it is long', Math.abs(long - (flow.bars[at].w1 - flow.bars[at].w0) * L.px) <= 4, long.toFixed(1) + ' px');
        check(tag + 'no two bars on one key touch', others.every((h) => h.foot <= hit.head + 0.5), JSON.stringify(others.map((h) => [h.head, h.foot])));
        flow.listen(true);
        flow.hear('Sol♯ +50 sent', false, 61);
        flow.draw();
        const chip = flow.chip.getBoundingClientRect();
        check(tag + 'the listening chip inside the stage', chip.width > 0 && chip.left >= view.left && chip.right <= view.right && chip.bottom <= view.top + L.lineY, JSON.stringify([chip.left, chip.right, chip.bottom]));
        flow.listen(false);
      }
      flow.load(app.state.tl, flow.msPerWhole, false);
      check('piano flow: the fingers are there without the notes\' names too', flow.tags.size > 0 && flow.bars.every((b) => b.finger >= 1 && b.finger <= 5), flow.tags.size + ' numbers');
      // Steering: a bar that is tapped is gone to, a drag downwards goes forward.
      f.width = 1280;
      f.height = 800;
      await wait(120);
      flow._resize();
      vsync(40);
      flow.draw();
      const ahead = flow.hits.find((h) => h.index > app.state.cursor + 1 && h.y1 - h.y0 > 8);
      pointer('pointerdown', (ahead.x0 + ahead.x1) / 2, (ahead.y0 + ahead.y1) / 2);
      pointer('pointerup', (ahead.x0 + ahead.x1) / 2, (ahead.y0 + ahead.y1) / 2);
      eq('piano flow: a tapped bar is gone to', app.state.cursor, ahead.index);
      vsync(60);
      const before = flow.target;
      pointer('pointerdown', 600, 60);
      pointer('pointermove', 600, 460);
      const dragged = flow.drag.w;
      pointer('pointerup', 600, 460);
      check('piano flow: dragged down, the notes come nearer', Math.abs(dragged - before - 400 / flow.L.px) < 0.01 && P.pos > before, [before, dragged, 400 / flow.L.px, P.pos].join(' '));
      // Playing: a landing gives off light, which settles again; without the effects there is none of it.
      app.settings.sparks = flow.effects = true;
      P.setEngine(eng); // a tap in the flow starts the real sound
      P.rewind();
      P.play({ countIn: false });
      vsync(90);
      const most = flow.air.n;
      check('piano flow: notes sound at their pitch as they land, with sparks', sounded.length > 0 && sounded[0] === flow.bars[0].midi && most > 5, JSON.stringify([sounded.slice(0, 3), most]));
      P.pause();
      vsync(260);
      check('piano flow: the light dies away and the drawing rests', flow.air.n === 0 && flow.raf === 0 && frames.length === 0, [flow.air.n, flow.raf, frames.length].join(' '));
      flow.effects = false;
      P.play({ countIn: false });
      vsync(90);
      eq('piano flow: no sparks with the effects turned off', flow.air.n, 0);
      P.pause();
      vsync(60);
      eq('piano flow: no script errors', w.__bfErrors, []);
      app.useInstrument('alto');
      eq('choice: the flow changes with the instrument, and leaves nothing behind', [app.flow !== flow, app.flow.visible, app.flow.box.classList.contains('is-keys'), app.flow.box.querySelectorAll('canvas').length, !!app.flow.box.querySelector('.flow-rec svg')], [true, true, false, 1, true]);
    } finally {
      hand.free();
    }
    f.remove();
  });

  /** The colour of a spot in a flow's picture: 'right' (blue), 'left' (orange) or ''. */
  function handAt(flow, x, y) {
    const p = flow.ctx.getImageData(Math.round(x * flow.dpr), Math.round(y * flow.dpr), 1, 1).data;
    if (p[3] < 120) return '';
    return p[2] > p[0] + 50 ? 'right' : p[0] > p[2] + 50 ? 'left' : '';
  }
  /** What the app says is practised, and the names it shows: one line for each part, those only held marked with *. */
  const partOf = (d) => [d.getElementById('btnPart').hidden, d.querySelector('#btnPart span').textContent, d.getElementById('score').dataset.part];
  const namesOf = (d) => [...d.querySelectorAll('#nowName .part')].map((x) => (x.querySelector('i') ? x.querySelector('i').textContent + ': ' : '') + [...x.querySelectorAll('b')].map((b) => b.textContent + (b.matches('.held') ? '*' : '')).join(' '));
  /** The microphone's part played by the test: hear(midi) as long as it takes to be believed. */
  function fakeMic(w) {
    const Real = w.BF.pitch.Listener;
    let mic = null;
    w.BF.pitch.Listener = class { constructor(cb, o) { mic = { cb, o }; } async start() {} stop() { mic = null; } };
    return {
      get on() { return !!mic; },
      hear(midi) { for (const rms of [0.3, 0.3, 0.29, 0.29]) mic.cb({ freq: 0, midi, cents: 0, rms }, rms); mic.cb(null, 0.001); mic.cb(null, 0.001); },
      free() { w.BF.pitch.Listener = Real; }
    };
  }

  await test('app: lists', async () => {
    const f = await loadFrame('../index.html?test&inst=piano#/piyano-fur-elise', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    const groups = () => [...d.querySelectorAll('#songSelect optgroup')].map((g) => g.label).slice(0, -2);
    eq('lists: a link opens a piece of the piano', [w.__bfErrors, app.state.song.id, app.state.full.split, d.getElementById('btnPart').hidden], [[], 'piyano-fur-elise', 'hands', false]);
    eq('lists: the piano\'s groups', groups(), ['Adım adım', 'Marşlar', 'Kolay parçalar', 'Orta parçalar', 'Zor parçalar']);
    // The app listens since its start, so it has opened the piece by the time this listener is called.
    let told = 0;
    w.addEventListener('hashchange', () => { told++; });
    const at = async (hash) => {
      // An opened piece writes its own address after 400 ms: over the new one, if the app has not heard of that yet.
      await wait(500);
      const before = told;
      w.location.hash = hash;
      await waitFor(() => told > before);
      return [app.instrument.id, app.state.song.id];
    };
    eq('lists: a link to another instrument\'s piece brings that instrument along', await at('#/gitar-tarrega-alhambra'), ['guitar', 'gitar-tarrega-alhambra']);
    eq('lists: one to a melody that the guitar does not have, the recorder', await at('#/bach-air'), ['alto', 'bach-air']);
    eq('lists: one to an unknown piece changes nothing', await at('#/yok-boyle-bir-parca'), ['alto', 'bach-air']);
    // The last song may be one that an earlier version had in the instrument's list.
    app.settings.byInstrument.piano.lastSong = 'bach-air';
    app.useInstrument('piano');
    eq('lists: a last song that has left the list gives way to the first step', [app.state.song.id, d.getElementById('songSelect').value, app.settings.byInstrument.piano.lastSong], ['piyano-01', 'piyano-01', 'piyano-01']);
    app.useInstrument('baritone');
    check('lists: the baritone\'s groups, all with songs', groups().includes('Ünlü ezgiler') && [...d.querySelectorAll('#songSelect optgroup')].every((g) => g.children.length), groups().join(', '));
    eq('lists: no script errors', w.__bfErrors, []);
    f.remove();
  });

  // The offer of a new version: it stays in the top bar until its button is pressed, whatever else happens, and has its
  // own place there. The worker is a stand-in that notes what it is told; the real one is only used by the group 'sw'.
  await test('app: update', async () => {
    const f = await loadFrame('../index.html?test#/izmir-marsi', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    const $ = (id) => d.getElementById(id);
    const bar = d.querySelector('.topbar');
    // The test page's row of frames would squeeze a frame wider than itself.
    f.style.flex = 'none';
    const told = [];
    const worker = (name) => ({ postMessage: (m) => told.push(name + ' ' + m.type) });
    const shown = () => $('updateNote').getClientRects().length > 0;
    const look = () => {
      const b = bar.getBoundingClientRect();
      const parts = [...bar.querySelectorAll('button, select, .seg-top')].filter((e) => e.getClientRects().length).map((e) => ({ id: e.id || e.className, r: e.getBoundingClientRect() }));
      const wrong = parts.filter((x) => x.r.left < b.left || x.r.right > b.right + 0.5 || x.r.bottom > b.bottom + 0.5).map((x) => x.id + ' outside');
      const name = bar.querySelector('.brand span');
      if (name.offsetHeight > 1.8 * parseFloat(w.getComputedStyle(name).fontSize)) wrong.push('the app\'s name on two lines');
      parts.forEach((x, i) => parts.slice(i + 1).forEach((y) => {
        if (x.r.left < y.r.right - 0.5 && y.r.left < x.r.right - 0.5 && x.r.top < y.r.bottom - 0.5 && y.r.top < x.r.bottom - 0.5) wrong.push(x.id + ' over ' + y.id);
      }));
      return { wrong, h: b.height, song: $('songSelect').getBoundingClientRect().width };
    };
    // The bar without the offer, in both views, with the install button too, to compare with.
    const SIZES = [[1920, 1080], [1701, 900], [1500, 900], [1280, 720], [1241, 800], [1101, 700], [1100, 700], [1024, 768], [820, 1180], [761, 600], [600, 960], [390, 844], [320, 568], [932, 430], [844, 390], [667, 375], [568, 280]];
    const round = () => {
      const all = {};
      for (const view of ['score', 'flow']) {
        app.setView(view);
        for (const [fw, fh] of SIZES) {
          f.width = fw;
          f.height = fh;
          for (const install of [false, true]) {
            $('btnInstall').hidden = !install;
            all[view + ' ' + fw + '×' + fh + (install ? ' with the install button' : '')] = { ...look(), low: fh <= 500, real: w.innerWidth === fw };
          }
        }
      }
      $('btnInstall').hidden = true;
      f.width = 1280;
      f.height = 800;
      app.setView('score');
      return all;
    };
    const before = round();
    eq('update: no offer without a new version', shown(), false);
    const hand = inHand(w);
    try {
      hand.P.play({ countIn: false });
      hand.vsync(30);
      app.updateReady(worker('a'), 0);
      hand.vsync(30);
      eq('update: it does not come up while the music plays', [hand.P.playing, shown()], [true, false]);
      hand.P.pause();
      eq('update: but as soon as it stops', [shown(), $('updateNote').textContent.trim().split(/\s*\n\s*/)], [true, ['Yeni sürüm hazır', 'Yenile']]);
      // Other messages come and go, the music plays, the view and the song change, and time passes.
      $('btnLoop').click();
      $('btnLoop').click();
      hand.P.play({ countIn: false });
      hand.vsync(60);
      const whilePlaying = shown();
      hand.P.pause();
      app.setView('flow');
      app.openSong('bach-air');
      await wait(20000);
      eq('update: it stays: under other messages, while the music plays, in the other view, with another song, and as time passes', [whilePlaying, shown(), $('toast').hidden, told], [true, true, true, []]);
    } finally {
      hand.free();
    }
    const after = round();
    const bad = [];
    for (const k of Object.keys(after)) {
      const a = after[k];
      const b = before[k];
      if (!a.real) bad.push(k + ': not this wide');
      if (a.wrong.length) bad.push(k + ': ' + a.wrong.join(', '));
      // Beside the song list it leaves that its width or a good part of the bar; on a phone on its side no height is taken.
      if (a.song < Math.min(b.song - 0.5, 150)) bad.push(k + ': the song list ' + Math.round(b.song) + ' > ' + Math.round(a.song));
      if (a.h > b.h + (a.low ? 0.5 : 48)) bad.push(k + ': the bar ' + Math.round(b.h) + ' > ' + Math.round(a.h));
    }
    eq('update: on every screen it covers nothing in the bar and leaves the song\'s name its room', bad, []);
    // A still newer version takes the place of the one that waited, and the button switches to that one, once.
    app.updateReady(worker('b'), 0);
    $('btnUpdate').click();
    $('btnUpdate').click();
    eq('update: the button switches to the newest version, once', told, ['b SKIP_WAITING']);
    // Right after the start, with nothing going on, no offer: the app switches by itself.
    const g = await loadFrame('../index.html?test#/izmir-marsi', 1280, 800);
    await wait(300);
    g.contentWindow.BF.app.updateReady(worker('c'), g.contentWindow.Date.now());
    eq('update: right after the start it switches by itself', [told, g.contentDocument.getElementById('updateNote').hidden], [['b SKIP_WAITING', 'c SKIP_WAITING'], true]);
    eq('update: no script errors', [w.__bfErrors, g.contentWindow.__bfErrors], [[], []]);
    f.remove();
    g.remove();
  });

  await test('app: piano together', async () => {
    const f = await loadFrame('../index.html?test&theme=dark&inst=piano#/piyano-02', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    const $ = (id) => d.getElementById(id);
    const press = (key) => d.dispatchEvent(new w.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    w.BF.library.add({ id: 'deneme-iki-el', group: 'Kolay parçalar', title: 'Deneme · İki el', tip: '', instrument: 'piano', abc: HANDS });
    eq('two hands: a piece of one line has no choice of hands', $('btnPart').hidden, true);
    press('e');
    eq('two hands: nor does the key do anything there', [$('btnPart').hidden, w.__bfErrors], [true, []]);
    app.openSong('deneme-iki-el');
    app.stepNote(1);
    app.stepNote(1);
    eq('two hands: both to begin with, their names in two lines', [partOf(d), namesOf(d)], [[false, 'İki el', ''], ['Sağ el: Si Re', 'Sol el: Re']]);
    app.stepNote(1);
    eq('two hands: a hand that only holds is softer', namesOf(d), ['Sağ el: Si* Re*', 'Sol el: Sol']);
    app.stepNote(-1);
    const lit = () => [...d.querySelectorAll('#score .abcjs-note.bf-on')].map((x) => (x.classList.contains('bf-left') ? 'l' : 'r')).join('');
    const both = lit();
    press('E');
    eq('two hands: E chooses the right one, at the same place', [partOf(d), app.state.cursor, namesOf(d), app.player.notes, both, lit()], [[false, 'Sağ el', 'right'], 1, ['Sağ el: Si Re'], [0, 1, 3, 6], 'rl', 'r']);
    $('btnPart').click();
    eq('two hands: the button the left one', [partOf(d), app.state.cursor, namesOf(d), app.player.notes, lit()], [[false, 'Sol el', 'left'], 1, ['Sol el: Re'], [0, 1, 2, 3, 5, 6], 'l']);
    app.openSong('piyano-01');
    eq('two hands: a piece of one line in between', [$('btnPart').hidden, d.querySelectorAll('#nowName .part').length, app.state.tl === app.state.full], [true, 0, true]);
    app.openSong('deneme-iki-el');
    eq('two hands: the choice stays with the piece', partOf(d), [false, 'Sol el', 'left']);
    press('e');
    eq('two hands: and round to both', partOf(d), [false, 'İki el', '']);
    // Listening: one hand at a time, and of a chord any note will do.
    const mic = fakeMic(w);
    try {
      app.rewind();
      $('btnListen').click();
      await wait(60);
      const seen = [partOf(d)[1], app.state.cursor];
      mic.hear(67);
      seen.push(app.state.cursor);
      mic.hear(79); // not in the chord
      seen.push(app.state.cursor);
      mic.hear(71);
      seen.push(app.state.cursor);
      press('e');
      seen.push(partOf(d)[1]);
      press('e');
      seen.push(partOf(d)[1]);
      eq('two hands, listening: the right one first, on from a chord with any of its notes, E changes hands', seen, ['Sağ el', 0, 1, 1, 3, 'Sol el', 'Sağ el']);
      $('btnListen').click();
      check('two hands, listening: turned off again', !mic.on, 'still on');
    } finally {
      mic.free();
    }
    while (partOf(d)[1] !== 'İki el') press('e');

    app.setView('flow');
    const flow = app.flow;
    const hand = inHand(w);
    const { P, eng, sounded, frames, vsync } = hand;
    const spotOf = (k) => [k.mid - k.w * 0.3, k.black ? flow.L.keyTop + k.h * 0.5 : flow.height - flow.L.kh * 0.08];
    const keyHand = (m) => handAt(flow, ...spotOf(flow.keys.get(m)));
    try {
      eq('two hands flow: a bar for every note', flow.bars.map((b) => b.midi + (b.hand ? 'l' : 'r')).join(' '), '67r 43l 74r 71r 50l 55l 79r 59l 55l 50l 83r 79r 74r 71r 67r 50l 43l');
      for (const [fw, fh] of STAGES) {
        f.width = fw;
        f.height = fh;
        await wait(120);
        flow._resize();
        const tag = 'two hands flow ' + fw + '×' + fh + ': ';
        const L = flow.L;
        const at = (index) => { P.seek(index); vsync(60); flow.draw(); };
        at(6);
        eq(tag + 'every key of a chord in its hand\'s colour', [83, 79, 74, 71, 67, 50, 43].map(keyHand).join(' '), 'right right right right right left left');
        check(tag + 'all of the song\'s keys in view', flow.bars.every((b) => b.key && b.key.x >= -0.5 && b.key.x + b.key.w <= L.cw + 0.5) && d.documentElement.scrollWidth <= w.innerWidth, JSON.stringify([L.ww, L.cw, w.innerWidth]));
        at(2);
        eq(tag + 'the right hand\'s chord held while the left one goes on', [74, 71, 55, 50].map(keyHand).join(' '), 'right right left ');
        const bad = [];
        for (const h of flow.hits) {
          if (Math.abs((h.x0 + h.x1) / 2 - h.key.mid) > 1.01) bad.push(h.index + ' beside its key');
          if (flow.hits.some((o) => o !== h && o.key === h.key && o.head < h.foot - 0.5 && h.head < o.foot - 0.5)) bad.push(h.index + ' over another');
        }
        eq(tag + 'every bar over its key, none over another', bad, []);
        const names = [...flow.tags.values()];
        check(tag + 'the fingers can be read', names.length > 5 && names.every((t) => t.px >= 8 && /^[1-5]$/.test(t.text)), names.map((t) => t.text + ' ' + t.px).join(', '));
        const chord = flow.bars.filter((b) => b.index === 6);
        eq(tag + 'in a chord the right hand\'s fingers go down with the notes, the left one\'s up', [0, 1].map((hand) => chord.filter((b) => b.hand === hand).sort((p, q) => q.midi - p.midi).map((b) => b.finger)).map((x, hand) => x.length > 1 && x.every((f, i) => !i || (hand ? f > x[i - 1] : f < x[i - 1]))), [true, true]);
      }
      f.width = 1280;
      f.height = 800;
      await wait(120);
      flow._resize();
      press('e');
      vsync(60);
      flow.draw();
      eq('two hands flow: with one hand only its bars, the others faint beside them', [flow.bars.every((b) => !b.hand), flow.bars.length, flow.pale.length], [true, 9, 8]);
      P.seek(6);
      vsync(60);
      flow.draw();
      eq('two hands flow: and only its keys', [83, 67, 50, 43].map(keyHand).join(' ').trim(), 'right right');
      P.setEngine(eng);
      P.rewind();
      sounded.length = 0;
      P.play({ countIn: false });
      vsync(100);
      check('two hands flow: nor does the other hand sound', sounded.length > 0 && sounded.every((m) => m >= 67), sounded.join(' '));
      P.pause();
      press('e');
      press('e');
      app.settings.sparks = flow.effects = true;
      P.setEngine(eng);
      P.rewind();
      P.play({ countIn: false });
      vsync(60);
      const colours = new Set([...flow.air.hand.slice(0, flow.air.n)]);
      check('two hands flow: light in both colours', flow.air.n > 5 && colours.size === 2, flow.air.n + ' ' + [...colours]);
      P.pause();
      vsync(280);
      check('two hands flow: at rest again', flow.air.n === 0 && flow.raf === 0 && frames.length === 0, [flow.air.n, flow.raf, frames.length].join(' '));
      eq('two hands: no script errors', w.__bfErrors, []);
    } finally {
      hand.free();
    }
    f.remove();
  });

  await test('app: guitar together', async () => {
    const f = await loadFrame('../index.html?test&theme=dark&inst=guitar#/gitar-02', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    const press = (key) => d.dispatchEvent(new w.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    w.BF.library.add({ id: 'deneme-melodi-bas', group: 'Kolay parçalar', title: 'Deneme · Melodi ve bas', tip: '', instrument: 'guitar', abc: VOICES });
    app.openSong('deneme-melodi-bas');
    app.stepNote(1);
    eq('melody and bass: both to begin with', [partOf(d), namesOf(d), d.getElementById('nowSub').textContent], [[false, 'Melodi + bas', ''], ['Melodi: Do', 'Bas: Do'], '5. tel 3. perde · 2. tel 1. perde']);
    app.stepNote(1);
    eq('melody and bass: the bass sounds on', [namesOf(d), [...d.querySelectorAll('#flute .fb-spot.is-left.is-held.is-on')].length], [['Melodi: Mi', 'Bas: Do*'], 1]);
    press('e');
    eq('melody and bass: the melody alone', [partOf(d), app.state.tl.hand, namesOf(d)], [[false, 'Melodi', 'right'], 0, ['Melodi: Mi']]);
    press('e');
    eq('melody and bass: the bass alone', [partOf(d), app.player.notes], [[false, 'Bas', 'left'], [0, 4, 6, 7]]);
    press('e');

    app.setView('flow');
    const flow = app.flow;
    const hand = inHand(w);
    const { P, eng, sounded, vsync } = hand;
    try {
      for (const [fw, fh] of STAGES) {
        f.width = fw;
        f.height = fh;
        await wait(120);
        flow._resize();
        const tag = 'melody and bass flow ' + fw + '×' + fh + ': ';
        const L = flow.L;
        const G = flow.neck;
        // The colour a little off the middle, where the number does not hide it.
        const placeHand = (string, fret) => (fret ? handAt(flow, G.spots[fret] - L.dot * 0.32, L.rowY[string - 1]) : handAt(flow, L.head - flow.pill.w * 0.4, L.rowY[string - 1]));
        const at = (index) => { P.seek(index); vsync(60); flow.draw(); };
        at(6);
        eq(tag + 'a chord\'s places, the bass in its own colour', [placeHand(1, 0), placeHand(2, 1), placeHand(3, 0), placeHand(5, 3)], ['right', 'right', 'right', 'left']);
        at(2);
        eq(tag + 'the held bass under the next melody note', flow.on.map((x) => [x.p.string + 1, x.p.fret, x.hand].join('/')).sort(), ['1/3/0', '5/3/1']);
        const clash = [];
        for (const a of flow.bars) for (const b of flow.bars) if (a !== b && b.w0 > a.w0 && (b.w0 - a.w0) * L.px < 0.8 * L.dot && a.parts.some((x) => b.parts.some((y) => y.p.string === x.p.string))) clash.push(a.index + '-' + b.index);
        eq(tag + 'discs on one string keep apart', clash, []);
        check(tag + 'the page no wider than the screen', d.documentElement.scrollWidth <= w.innerWidth, d.documentElement.scrollWidth + ' ' + w.innerWidth);
      }
      f.width = 1280;
      f.height = 800;
      await wait(120);
      flow._resize();
      press('e');
      vsync(40);
      flow.draw();
      eq('melody and bass flow: the bass faint beside the melody', [flow.bars.every((b) => b.parts.every((x) => !x.hand)), flow.pale.length], [true, 4]);
      P.setEngine(eng);
      P.rewind();
      sounded.length = 0;
      P.play({ countIn: false });
      vsync(130);
      check('melody and bass flow: and silent', sounded.length > 1 && sounded.every((m) => m >= 64 - 12 && m !== 60 - 12), sounded.join(' '));
      P.pause();
      eq('melody and bass: no script errors', w.__bfErrors, []);
    } finally {
      hand.free();
    }
    f.remove();
  });

  for (const id of ['guitar', 'mandolin']) {
    await test('app: ' + id, async () => {
      const inst = I.get(id);
      const f = await loadFrame('../index.html?test&theme=dark&inst=' + id + '#/' + (id === 'guitar' ? 'gitar-05/2' : 'mandolin-06/3'), 1280, 800);
      await wait(300);
      const w = f.contentWindow;
      const d = f.contentDocument;
      const app = w.BF.app;
      const $ = (x) => d.getElementById(x);
      const flowOf = () => app.flow;
      eq(id + ': started with its lesson', [w.__bfErrors, app.instrument.id, $('instName').textContent, $('chartTitle').textContent, d.querySelector('.app').dataset.family], [[], id, inst.name, inst.chart, 'strings']);
      // The note in the address: on the guitar La at the third string's second fret, on the mandolin the open La.
      eq(id + ': the note\'s place in words and on the neck', [$('nowSub').textContent, d.querySelectorAll('#flute svg.fb').length, d.querySelectorAll('#flute .fb-lit.is-on').length],
        [id === 'guitar' ? 'La4 · 3. tel, 2. perde · 1 vuruş' : 'La4 · 2. tel, boş · 1 vuruş', 1, id === 'guitar' ? 1 : 2]);
      check(id + ': which finger, and what the other hand does', id === 'guitar' ? /orta parmağınla \(2\)/.test($('nowTips').textContent) && /işaret ve orta/.test($('nowTips').textContent) : /Boş tel/.test($('nowTips').textContent) && /[Pp]ena/.test($('nowTips').textContent), $('nowTips').textContent);
      const keys = $('songMeta').textContent.match(/(majör|minör)/g) || [];
      eq(id + ': the lesson\'s key told once', keys.length, 1);
      const helpFor = [...d.querySelectorAll('#dlgHelp [data-for]')].filter((x) => !x.hidden).map((x) => x.dataset.for);
      check(id + ': help speaks of strings only', helpFor.length >= 4 && helpFor.every((x) => x.split(' ').some((y) => y === 'strings' || y === id)), helpFor.join(' | '));
      $('btnChart').click();
      eq(id + ': a chart of every note, each with its picture', [d.querySelectorAll('.chart-cell').length, d.querySelectorAll('.chart-cell svg.mini-frets').length], [inst.chartRange[1] - inst.chartRange[0] + 1, inst.chartRange[1] - inst.chartRange[0] + 1]);
      $('dlgChart').close();

      // A melody of one line is what these checks want; the guitar's own version of the march has two.
      w.BF.library.share(id, ['izmir-marsi']);
      app.openSong('izmir-marsi');
      app.setView('flow');
      const flow = flowOf();
      const hand = inHand(w);
      const { P, eng, sounded, frames, vsync, pointer } = hand;
      // How much of a spot (r pixels to every side), or of a circle's line, is blue.
      const isBlue = (p, k) => p[k + 3] > 150 && p[k + 2] > p[k] + 50;
      const blueShare = (x, y, r) => {
        const n = Math.max(1, Math.round(2 * r * flow.dpr));
        const p = flow.ctx.getImageData(Math.round((x - r) * flow.dpr), Math.round((y - r) * flow.dpr), n, n).data;
        let k = 0;
        for (let i = 0; i < p.length; i += 4) if (isBlue(p, i)) k++;
        return k / (n * n);
      };
      const blueRing = (x, y, r) => {
        let k = 0;
        for (let i = 0; i < 24; i++) k += blueShare(x + r * Math.cos(i * Math.PI / 12), y + r * Math.sin(i * Math.PI / 12), 0.5) > 0 ? 1 : 0;
        return k / 24;
      };
      try {
        const most = Math.max(...flow.bars.map((b) => b.fingering.fret));
        for (const [fw, fh] of STAGES) {
          f.width = fw;
          f.height = fh;
          await wait(120);
          flow._resize();
          vsync(40);
          flow.draw();
          const L = flow.L;
          const G = flow.neck;
          const tag = id + ' flow ' + fw + '×' + fh + ': ';
          const view = flow.box.getBoundingClientRect();
          check(tag + 'fills the stage, the page no wider than the screen', view.width > w.innerWidth - 40 && Math.abs(L.cw - flow.box.clientWidth) < 1 && d.documentElement.scrollWidth <= w.innerWidth, [view.width, L.cw, d.documentElement.scrollWidth, w.innerWidth].join(' '));
          check(tag + 'the song list beside the view switch, not under it', [d.querySelector('.topbar .seg-top')].every((s) => { const a = $('songSelect').getBoundingClientRect(); const b = s.getBoundingClientRect(); return a.right <= b.left + 0.5 || a.bottom <= b.top + 0.5; }), 'they overlap');
          check(tag + 'the whole neck and the names in the stage', G.top >= 16 && G.bottom <= flow.height && L.cy + L.nameY >= G.bottom - 4 && L.cy + L.nameY + L.nameH <= flow.height + 5, JSON.stringify([G.top, G.bottom, L.cy + L.nameY, L.nameH, flow.height]));
          check(tag + 'every fret of the song on it, over a third to a half of the stage', G.frets >= most && G.end / flow.width > 0.32 && G.end / flow.width < 0.51 && G.cell > 0.5 * L.dot, JSON.stringify([G.frets, most, G.end, flow.width, G.cell, L.dot]));
          const sec = secondsAhead(flow);
          check(tag + 'three seconds ahead', Math.abs(sec - 3) < 0.005, sec.toFixed(3));
          const kept = closeDiscs(flow);
          check(tag + 'the discs on one string keep apart, most of them of the song\'s size', !kept.bad.length && kept.full >= 0.75 && L.dot >= 12, kept.say);
          // On a pressed note: the disc has gone from the notes' way to its place, which is blue; the next place is ringed.
          for (const open of [false, true]) {
            const at = flow.bars.findIndex((b, i) => i > 6 && !b.fingering.fret === open && flow.bars[i + 1] && flow.bars[i + 1].fingering.fret && Math.abs(flow.bars[i + 1].w0 - b.w1) < 1e-6 && flow.bars[i + 1].fingering.string !== b.fingering.string);
            const b = flow.bars[at];
            const p = b.fingering;
            P.seek(b.index);
            vsync(60);
            flow.draw();
            const goal = open ? L.head : G.spots[p.fret];
            near(tag + (open ? 'an open string\'s ring ends at the string\'s name' : 'the disc ends where the string is pressed'), flow._over(L.lineX, p.fret), goal, 0.01);
            const spot = blueShare(goal, L.rowY[p.string], open ? flow.pill.h * 0.42 : L.dot * 0.34);
            check(tag + (open ? 'the name is blue' : 'the place is blue'), spot > 0.45, spot.toFixed(2));
            const lit = blueShare((G.wires[p.fret] + G.wires[p.fret + 1]) / 2, L.rowY[p.string] + (flow.lines[p.string].off || 0), 0.5);
            check(tag + 'and so is the string from there on', lit > 0, 'not blue');
            const q = flow.bars[at + 1].fingering;
            const ring = [blueRing(G.spots[q.fret], L.rowY[q.string], L.dot / 2 - 1.5), blueShare(G.spots[q.fret], L.rowY[q.string], L.dot / 5)];
            check(tag + 'the next place is ringed', ring[0] > 0.8 && ring[1] < 0.1, ring.map((x) => x.toFixed(2)).join(' '));
          }
          // The way over the neck: without a jump where it begins, and never back.
          const far = flow.bars.find((b) => b.fingering.fret === 1 || !b.fingering.fret).fingering.fret;
          let ok = Math.abs(flow._over(G.end, far) - G.end) < 1e-6;
          for (let k = 0, x = Infinity; k <= 40; k++) { const y = flow._over(G.end - L.zone * k / 40, far); ok = ok && y <= x; x = y; }
          check(tag + 'a disc goes over the neck steadily', ok, 'it jumps or goes back');
          flow.listen(true);
          flow.hear('Sol♯ +50 sent', false, 61);
          vsync(2);
          flow.draw();
          const chip = flow.chip.getBoundingClientRect();
          const N = flow.neck;
          check(tag + 'the listening chip inside the stage, clear of the neck, the discs and the names', chip.width > 0 && chip.left >= view.left && chip.right <= view.right && chip.bottom <= view.bottom && flow.L.cutX === flow.L.cw &&
            (chip.bottom <= view.top + N.y[0] - flow.L.dot / 2 || chip.top >= view.top + Math.max(N.bottom, flow.L.cy + flow.L.hitBottom)) && (chip.left >= view.left + N.end || chip.top >= view.top + N.bottom),
            JSON.stringify([chip.left - view.left, chip.top - view.top, chip.width, chip.height, N.y[0], N.bottom, flow.L.cutX, flow.L.cw]));
          flow.listen(false);
          eq(tag + 'and the neck as before without it', [flow.neck.top, flow.neck.bottom], [G.top, G.bottom]);
        }
        // Steering: a disc that is tapped is gone to, a drag to the left goes forward.
        f.width = 1280;
        f.height = 800;
        await wait(120);
        flow._resize();
        vsync(40);
        flow.draw();
        const ahead = flow.hits.find((h) => h.index > app.state.cursor + 1 && h.x0 > flow.L.edge);
        pointer('pointerdown', (ahead.x0 + ahead.x1) / 2, ahead.y0 + flow.L.dot / 2);
        pointer('pointerup', (ahead.x0 + ahead.x1) / 2, ahead.y0 + flow.L.dot / 2);
        eq(id + ' flow: a tapped disc is gone to', app.state.cursor, ahead.index);
        vsync(60);
        const before = flow.target;
        pointer('pointerdown', 900, 60);
        pointer('pointermove', 600, 60);
        const dragged = flow.drag.w;
        pointer('pointerup', 600, 60);
        check(id + ' flow: dragged to the left, the notes come nearer', Math.abs(dragged - before - 300 / flow.L.px) < 0.01, [before, dragged, 300 / flow.L.px].join(' '));
        // Playing: the string swings as its note lands, and comes to rest; without the effects it stays still.
        app.settings.sparks = flow.effects = true;
        P.setEngine(eng); // a tap in the flow starts the real sound
        P.rewind();
        P.play({ countIn: false });
        vsync(60);
        check(id + ' flow: notes sound at the instrument\'s pitch as they land, their strings swing', sounded[0] === flow.bars[0].midi + inst.concert && !!flow.struck && flow.struckAge < 1.2, JSON.stringify([sounded.slice(0, 3), flow.bars[0].midi, flow.struckAge]));
        P.pause();
        vsync(260);
        check(id + ' flow: the string comes to rest, and the drawing too', flow.raf === 0 && frames.length === 0, [flow.raf, frames.length].join(' '));
        flow.struck = null;
        flow.effects = false;
        P.play({ countIn: false });
        vsync(90);
        eq(id + ' flow: no swinging with the effects turned off', flow.struck, null);
        P.pause();
        vsync(60);
        eq(id + ' flow: no script errors', w.__bfErrors, []);
      } finally {
        hand.free();
      }
      f.remove();
    });
  }

  // The baritone in the bass clef: the same music for the same fingers, written where it sounds.
  await test('app: baritone, bass clef', async () => {
    const f = await loadFrame('../index.html?test&inst=baritone#/bariton-08/3', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    const $ = (id) => d.getElementById(id);
    const pick = (clef) => { d.querySelector('input[name="clef"][value="' + clef + '"]').click(); };
    const [sol, fa] = ['treble', 'bass'].map((clef) => I.as('baritone', { clef }));
    eq('bass clef: nine notes lower, at the pitch that sounds', [fa.clef, fa.concert, fa.min, fa.max, sol.clef, sol.concert, sol.min, sol.max], ['bass', 0, 40, 70, 'treble', -14, 54, 84]);
    eq('bass clef: only where there is a choice', [I.as('trumpet', { clef: 'bass' }) === I.get('trumpet'), I.as('baritone') === I.get('baritone'), I.list.filter((x) => x.clef).map((x) => x.id)], [true, true, ['baritone']]);
    const same = (x, m) => [x.fingering(m), x.where(m), x.word(m), x.tips(m), x.inRange(m)];
    const differ = [];
    for (let m = 50; m <= 88; m++) if (JSON.stringify(same(sol, m)) !== JSON.stringify(same(fa, m - 14))) differ.push(m);
    eq('bass clef: each sound with the fingers, the words and the advice it had', differ, []);

    // The switch in the settings.
    const look = () => [app.instrument.clef, $('songTitle').textContent, $('songSelect').selectedOptions[0].textContent, $('nowName').textContent, $('nowSub').textContent.split(' · ')[0], app.state.cursor, $('songMeta').textContent.split(' · ').slice(2).join(' · ')];
    const asSol = ['treble', 'Adım 8 · Do majör gamı', 'Adım 8 · Do majör gamı', 'Mi', 'Mi4', 2, 'Do majör · 4/4 · 12 ölçü · Do4–Do5'];
    const asFa = ['bass', 'Adım 8 · Si♭ majör gamı', 'Adım 8 · Si♭ majör gamı', 'Re', 'Re3', 2, 'Si♭ majör · 4/4 · 12 ölçü · Si♭2–Si♭3'];
    eq('bass clef: the treble clef to begin with', look(), asSol);
    $('btnSettings').click();
    eq('bass clef: the choice stands in the settings', [d.querySelector('input[name="clef"]').closest('.set-block').hidden, d.querySelector('input[name="clef"]:checked').value], [false, 'treble']);
    pick('bass');
    eq('bass clef: chosen, the same place in the same song is read there', look(), asFa);
    eq('bass clef: which is the key that sounds', $('toneInfo').textContent, 'Çalınan ton: Si♭ majör.');
    app.useInstrument('piano');
    const hidden = d.querySelector('input[name="clef"]').closest('.set-block').hidden;
    app.useInstrument('baritone');
    eq('bass clef: no choice on the piano, and the baritone keeps its own', [hidden, app.instrument.clef, d.querySelector('input[name="clef"]:checked').value, app.settings.byInstrument.baritone.clef], [true, 'bass', 'bass', 'bass']);
    app.player.seek(2);
    pick('treble');
    eq('bass clef: and back', look(), asSol);
    $('settingsClose').click();

    // What it plays, hears and shows with either clef.
    const hand = inHand(w);
    try {
      const heard = [];
      for (const clef of ['treble', 'bass']) {
        app.setChoice('clef', clef);
        app.player.seek(0);
        app.player.countIn = false;
        hand.eng.notes = [];
        hand.sounded.length = 0;
        app.player.play({ countIn: false });
        hand.vsync(240);
        app.player.pause();
        heard.push(hand.sounded.slice());
      }
      check('bass clef: it sounds the same', heard[0].length > 2 && heard[0][0] === 46 && heard[0].join() === heard[1].join(), JSON.stringify(heard));
    } finally {
      hand.free();
    }

    // Every song of the baritone, both ways.
    const NAME = /(^|[^A-Za-zÇĞİÖŞÜçğıöşü])(Do|Re|Mi|Fa|Sol|La|Si)([♯♭]?)(?![a-zçğıöşü])/g;
    // The article in the name of an opera is no note.
    const namesIn = (text) => [...text.replace(/La traviata/g, '').matchAll(NAME)].map((m) => m[2] + m[3]);
    const SOL = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
    const HALF = [0, 2, 4, 5, 7, 9, 11];
    /** The name of the note a tone lower, on the letter before. */
    const toneDown = (name) => {
      const i = SOL.findIndex((x) => name.replace(/[♯♭]/, '') === x);
      const j = (i + 6) % 7;
      const by = HALF[i] + (/♯/.test(name) ? 1 : /♭/.test(name) ? -1 : 0) - 2 - (HALF[j] - (i ? 0 : 12));
      return SOL[j] + { '-1': '♭', 0: '', 1: '♯' }[by];
    };
    const bad = [];
    const doubled = (text) => /(\^\^|__)[A-Ga-g]/.test(text.replace(/"[^"]*"|![^!]*!|%.*/g, ''));
    const songs = BF.library.songsFor('baritone');
    for (const s of songs) {
      const say = (what) => bad.push(s.id + ': ' + what);
      const both = [sol, fa].map((inst) => BF.score.prepare(s.abc, { instrument: inst, written: s.instrument === 'baritone' }));
      const tl = both.map((p) => BF.score.parse(p.text));
      const seen = tl.map((t, i) => t.events.map((e) => [e.kind, e.startW, e.durW, e.kind === 'note' ? e.midi + [sol, fa][i].concert : 0].join()).join(' '));
      if (seen[0] !== seen[1] || seen[0].length < 40) say('sounds different');
      if (both.some((p) => p.warning)) say('could not be moved');
      if (both.some((p) => doubled(p.text)) && !doubled(s.abc)) say('has got notes with two signs');
      if (!/^K:[^\n]* clef=bass$/m.test(both[1].text) || /clef/.test(both[0].text)) say('has the wrong clef');
      if (s.instrument && s.id !== 'bariton-12') {
        const text = [s.title + ' ' + s.tip, s.bass ? (s.bass.title || s.title) + ' ' + s.bass.tip : s.title + ' ' + s.tip].map(namesIn);
        if (text[0].map(toneDown).join() !== text[1].join()) say('speaks of ' + text[0] + ', in the bass clef of ' + text[1]);
      }
    }
    eq('bass clef: every song sounds as in the treble clef, plainly written, its advice with the names of that clef', [songs.length, bad], [149, []]);

    // Drawn: the clef on every line, the notes and the signs of the keys, also of those inside a piece, at its places.
    app.setChoice('clef', 'bass');
    const PLACE = { sharp: { f: 8, c: 5, g: 9, d: 6, a: 3, e: 7, b: 4 }, flat: { b: 4, e: 7, a: 3, d: 6, g: 2, c: 5, f: 1 } };
    const astray = [];
    let inner = 0;
    for (const id of ['bariton-schubert-ihlamur-agaci', 'bariton-mars-cift-basli-kartal', 'bariton-mars-gladyatorler', 'kacanik-marsi']) {
      app.openSong(id);
      for (const line of app.state.full.tune.lines) for (const staff of line.staff || []) {
        if (staff.clef.type !== 'bass') astray.push(id + ' ' + staff.clef.type);
        const signs = [staff.key];
        for (const x of staff.voices.flat()) {
          if (x.el_type === 'key' || x.el_type === 'keySignature') { signs.push(x); inner++; }
          if (x.el_type === 'clef') astray.push(id + ' another clef');
          if (x.pitches && x.pitches.some((q) => q.verticalPos - q.pitch !== 12)) astray.push(id + ' a note');
        }
        // (Without the marks that engrave.js leaves among them, which are not drawn.)
        for (const k of signs) for (const q of (k && k.accidentals || []).filter((y) => y.verticalPos != null)) {
          const want = PLACE[q.acc === 'natural' ? 'flat' : q.acc][q.note.toLowerCase()];
          if (q.verticalPos !== want && !(q.acc === 'natural' && q.verticalPos === PLACE.sharp[q.note.toLowerCase()])) astray.push(id + ' ' + q.acc + ' ' + q.note + ' at ' + q.verticalPos);
        }
      }
    }
    check('bass clef: clefs, notes and signs at their places on every line', inner > 4 && astray.length === 0, inner + ' ' + astray.slice(0, 6).join(', '));

    // A song of the user's with clefs of its own gets the player's, and keeps its music.
    const own = (k, body) => 'X:1\nT:Deneme\nM:4/4\nL:1/4\nK:' + k + '\n' + body + '\n';
    const plain = own('F', 'F,A,CF | B,4 | C4 |]');
    const read = (abc, inst) => { const p = BF.score.prepare(abc, { instrument: inst }); return [noteMidis(BF.score.parse(p.text)).map((m) => m + inst.concert).join(' '), (p.text.match(/clef\s*=\s*\S+|\b(?:treble|bass|alto|tenor)\b/g) || []).join()]; };
    for (const [what, abc] of Object.entries({
      'none': plain, 'clef=bass': own('F clef=bass', 'F,A,CF | B,4 | C4 |]'), 'its name alone': own('F bass', 'F,A,CF | B,4 | C4 |]'),
      'one inside': own('F clef=bass', 'F,A,CF | [K:clef=treble] B,4 | C4 |]'), 'one on a line of its own': own('F bass', 'F,A,CF | B,4 |\nK:treble\nC4 |]')
    })) eq('bass clef: a song of the user\'s, its clef: ' + what, [read(abc, sol), read(abc, fa)], [[read(plain, sol)[0], ''], [read(plain, sol)[0], 'clef=bass']]);
    eq('bass clef: the clef of a song stays on the other instruments', /clef=bass/.test(BF.score.prepare(own('F clef=bass', 'F,4 |]'), { instrument: I.get('piano') }).text), true);

    // What is said with a shared song is meant for its player: no holes and no fingers of the recorder.
    const strange = [];
    for (const id of ['trumpet', 'baritone', 'mandolin']) {
      for (const s of BF.library.songsFor(id).filter((x) => !x.instrument)) {
        if (/delik|deliğ|başparma|çatal|kapalı/.test(s.tip) || namesIn(s.tip).length || (id === 'mandolin' && /nefes/.test(s.tip))) strange.push(id + ' ' + s.id + ': ' + s.tip);
      }
    }
    eq('bass clef: advice with the shared songs without the recorder\'s fingers', strange, []);
    const tipOf = (id, song) => BF.library.songsFor(id).find((s) => s.id === song).tip;
    eq('bass clef: the rest of it stays, all of it on the recorder', [tipOf('baritone', 'ceddin-deden'), /çatal/.test(tipOf('alto', 'ceddin-deden'))], ['Ağır ve görkemli yürü: noktalı sekizliği tam tut, on altılığı kısa çal.', true]);
    eq('bass clef: no script errors', w.__bfErrors, []);
    f.remove();
  });

  for (const id of ['trumpet', 'baritone']) {
    await test('app: ' + id, async () => {
      const inst = I.get(id);
      const f = await loadFrame('../index.html?test&theme=dark&inst=' + id + '#/' + (id === 'trumpet' ? 'trompet-03/2' : 'bariton-07/8'), 1280, 800);
      await wait(300);
      const w = f.contentWindow;
      const d = f.contentDocument;
      const app = w.BF.app;
      const $ = (x) => d.getElementById(x);
      const pressed = (root) => [...root.querySelectorAll('.vp')].map((g) => (g.classList.contains('is-on') ? 'x' : 'o')).join('');
      // The buttons at once where they go: the runner's clock does not carry their short way.
      d.head.appendChild(d.createElement('style')).textContent = '.vp-top, .vp-blue { transition: none !important; }';
      eq(id + ': started with its lesson', [w.__bfErrors, app.instrument.id, $('instName').textContent, $('chartTitle').textContent, d.querySelector('.app').dataset.family], [[], id, inst.name, inst.chart, 'valves']);
      // The note in the address: the trumpet's low Re, the baritone's Si♭.
      eq(id + ': the note in words and on the valves', [$('nowSub').textContent, pressed($('flute'))], id === 'trumpet' ? ['Re4 · 1 ve 3. piston · 4 vuruş', 'xox'] : ['Si♭4 · 1. piston · 1 vuruş', 'xoo']);
      {
        const at = (sel) => [...$('flute').querySelectorAll(sel)].map((g) => g.getBoundingClientRect());
        const tops = at('.vp-top').map((r) => r.top);
        const apart = at('.vp')[1].left - at('.vp')[0].left;
        const down = tops.map((y) => (y - Math.min(...tops)) / apart);
        check(id + ': pressed buttons have gone in, by about a quarter of the way to the next valve', apart > 40 && down.every((x, i) => (pressed($('flute'))[i] === 'x' ? x > 0.2 && x < 0.32 : x < 0.01)), JSON.stringify([down, apart]));
      }
      check(id + ': which fingers, how the lips are', id === 'trumpet' ? /1\. pistona işaret, 3\. pistona yüzük parmağınla/.test($('nowTips').textContent) && /sürgü/.test($('nowTips').textContent) : /1\. pistona işaret parmağınla/.test($('nowTips').textContent) && /Dudaklar biraz sıkı/.test($('nowTips').textContent), $('nowTips').textContent);
      const helpFor = [...d.querySelectorAll('#dlgHelp [data-for]')].filter((x) => !x.hidden).map((x) => x.dataset.for);
      check(id + ': help speaks of valves only', helpFor.length >= 4 && helpFor.every((x) => x.split(' ').some((y) => y === 'valves' || y === id)), helpFor.join(' | '));
      $('btnChart').click();
      eq(id + ': a chart of every note, each with its picture', [d.querySelectorAll('.chart-cell').length, d.querySelectorAll('.chart-cell svg.mini-valves').length], [inst.max - inst.min + 1, inst.max - inst.min + 1]);
      $('dlgChart').close();
      if (id === 'trumpet') {
        // How long a note is, in beats: a quaver of 6/8 is a third of the dotted beat, a quick triplet's note not nothing.
        const said = (song, w) => {
          app.openSong(song);
          app.player.seek(app.state.tl.events.find((e) => e.kind === 'note' && Math.abs(e.durW - w) < 1e-6).index);
          return $('nowSub').textContent.split(' · ').pop();
        };
        eq('trumpet: lengths in words', [said('trompet-johnny', 1 / 8), said('trompet-johnny', 1 / 4), said('trompet-johnny', 3 / 8), said('trompet-ilk-cagri', 1 / 24), said('trompet-battle-hymn', 3 / 16)], ['⅓ vuruş', '⅔ vuruş', '1 vuruş', '1/9 vuruş', '¾ vuruş']);
      }
      app.openSong('izmir-marsi');
      // The same valves give the low La and the one above it: only the word tells them apart.
      const at = app.state.tl.events.find((e, i, all) => e.kind === 'note' && e.midi === 59 && all.slice(i + 1).find((x) => x.kind === 'note').midi === 57);
      app.player.seek(at.index);
      eq(id + ': a low note is told by its word in the small pictures too', [d.querySelector('#nextNotes .nn b').textContent, [...d.querySelectorAll('#songNotes .sn')].some((b) => /kalın La/.test(b.textContent))], ['kalın La', true]);
      // Listening, with the microphone's part played by the test: what it hears lies a tone below what is written, and
      // for the baritone an octave more.
      {
        const Real = w.BF.pitch.Listener;
        let mic = null;
        w.BF.pitch.Listener = class { constructor(cb, o) { mic = { cb, o }; } async start() {} stop() { mic = null; } };
        try {
          app.openSong(id === 'trumpet' ? 'trompet-02' : 'bariton-02'); // Sol, Fa, Sol, Fa …
          $('btnListen').click();
          await wait(60);
          const hear = (midi) => { for (let k = 0; k < 4; k++) mic.cb({ freq: 0, midi, cents: 0, rms: 0.3 }, 0.3); };
          const at = () => app.player.notes.indexOf(app.state.cursor);
          const seen = [at()];
          for (const midi of [67, 67 + inst.concert, 65 + inst.concert]) {
            hear(midi);
            seen.push(at(), $('heardNote').textContent);
          }
          eq(id + ', listening: a note counts at the pitch it sounds at, and is named as it is written', seen, [0, 0, 'La 0 sent', 1, 'Sol 0 sent', 2, 'Fa 0 sent']);
          check(id + ', listening: the search is kept to what the song sounds like', mic.o.minFreq < N.midiToFreq(64 + inst.concert) && mic.o.minFreq > N.midiToFreq(50 + inst.concert) && mic.o.maxFreq > N.midiToFreq(67 + inst.concert) && mic.o.maxFreq < N.midiToFreq(80 + inst.concert), JSON.stringify(mic.o));
          $('btnListen').click();
        } finally {
          w.BF.pitch.Listener = Real;
        }
        app.openSong('izmir-marsi');
      }

      app.setView('flow');
      const flow = app.flow;
      const hand = inHand(w);
      const { P, eng, sounded, frames, vsync, pointer } = hand;
      // How much of a spot, r pixels to every side, is blue.
      const blueShare = (x, y, r) => {
        const n = Math.max(1, Math.round(2 * r * flow.dpr));
        const p = flow.ctx.getImageData(Math.round((x - r) * flow.dpr), Math.round((y - r) * flow.dpr), n, n).data;
        let k = 0;
        for (let i = 0; i < p.length; i += 4) if (p[i + 3] > 150 && p[i + 2] > p[i] + 50) k++;
        return k / (n * n);
      };
      try {
        for (const [fw, fh] of STAGES) {
          f.width = fw;
          f.height = fh;
          await wait(120);
          flow._resize();
          vsync(40);
          flow.draw();
          const L = flow.L;
          const B = flow.block;
          const tag = id + ' flow ' + fw + '×' + fh + ': ';
          const view = flow.box.getBoundingClientRect();
          check(tag + 'fills the stage, the page no wider than the screen', view.width > w.innerWidth - 40 && Math.abs(L.cw - flow.box.clientWidth) < 1 && d.documentElement.scrollWidth <= w.innerWidth, [view.width, L.cw, d.documentElement.scrollWidth, w.innerWidth].join(' '));
          check(tag + 'the song list beside the view switch, not under it', [d.querySelector('.topbar .seg-top')].every((s) => { const a = $('songSelect').getBoundingClientRect(); const b = s.getBoundingClientRect(); return a.right <= b.left + 0.5 || a.bottom <= b.top + 0.5; }), 'they overlap');
          check(tag + 'the three valves and the names in the stage', B.top >= 6 && B.bottom <= flow.height && L.cy + L.nameY >= B.bottom - 4 && L.cy + L.nameY + L.nameH <= flow.height + 5, JSON.stringify([B, L.cy + L.nameY, L.nameH, flow.height]));
          check(tag + 'the valves over a fifth to a third of the stage, a disc smaller than their distance', B.face / flow.width > 0.2 && B.face / flow.width < 0.34 && L.dot >= 13 && L.dot < 0.6 * B.pitch, JSON.stringify([B.face, flow.width, L.dot, B.pitch]));
          const sec = secondsAhead(flow);
          check(tag + 'three seconds ahead', Math.abs(sec - 3) < 0.005, sec.toFixed(3));
          const kept = closeDiscs(flow);
          check(tag + 'the notes keep apart, most of them of the song\'s size', !kept.bad.length && kept.full >= 0.75, kept.say);
          // On a note: its discs rest against their buttons, which they have pushed in; without valves its ring stands
          // before all three.
          for (const open of [false, true]) {
            const k = flow.bars.findIndex((b, i) => i > 6 && (b.fingering === 'ooo') === open && flow.bars[i + 1] && (flow.bars[i + 1].w0 - b.w0) * L.px > 2 * L.dot + B.pitch * 0.3);
            const b = flow.bars[k];
            const n = b.fingering;
            // The app lays the song out again a moment after its window has changed: that is waited for.
            P.seek(b.index);
            await wait(60);
            vsync(60);
            flow.draw();
            eq(tag + (open ? 'no button goes in for a note without valves' : 'the note\'s buttons are pressed'), pressed(flow.box), n);
            const x = flow._heldX(n);
            const c = flow.canvas.getBoundingClientRect();
            const gaps = [...flow.box.querySelectorAll('.vp-top')].map((g, i) => (open || n[i] === 'x' ? c.left + x - L.dot / 2 - g.getBoundingClientRect().right : 0));
            check(tag + (open ? 'the ring stands at the buttons' : 'the discs lie against them'), gaps.every((g) => Math.abs(g) < 1.5), gaps.map((g) => g.toFixed(1)).join(' '));
            // Left of the number; the ring, which has its number in the second row, glows a little inwards too.
            const middle = [0, 1, 2].map((i) => (open ? (i === 1 ? 0 : blueShare(x, L.rowY[i], 0.5)) : blueShare(x - L.dot * 0.33, L.rowY[i], 1)));
            const side = [0, 1, 2].map((i) => blueShare(x - L.dot / 2 + 1, L.rowY[i], 0.5));
            check(tag + (open ? 'as a ring, blue along its sides and empty within' : 'blue in the rows of the valves and nowhere else'), [0, 1, 2].every((i) => (open ? middle[i] === 0 && side[i] > 0 : n[i] === 'x' ? middle[i] > 0.9 : middle[i] === 0 && side[i] === 0)), JSON.stringify([n, middle, side]));
          }
          flow.listen(true);
          flow.hear('Sol♯ +50 sent', false, 61);
          vsync(2);
          flow.draw();
          const chip = flow.chip.getBoundingClientRect();
          const N = flow.block;
          check(tag + 'the listening chip inside the stage, clear of the valves, the discs and the names', chip.width > 0 && chip.left >= view.left && chip.right <= view.right && chip.bottom <= view.bottom && flow.L.cutX === flow.L.cw &&
            (chip.bottom <= view.top + N.first - flow.L.dot / 2 || chip.top >= view.top + Math.max(N.bottom, flow.L.cy + flow.L.hitBottom)) && (chip.left >= view.left + N.face || chip.top >= view.top + N.bottom),
            JSON.stringify([chip.left - view.left, chip.top - view.top, chip.width, chip.height, N, flow.L.cutX, flow.L.cw]));
          flow.listen(false);
          eq(tag + 'and the valves as before without it', [flow.block.top, flow.block.bottom], [B.top, B.bottom]);
        }
        // Steering: a disc that is tapped is gone to, a drag to the left goes forward.
        f.width = 1280;
        f.height = 800;
        await wait(120);
        flow._resize();
        vsync(40);
        flow.draw();
        const ahead = flow.hits.find((h) => h.index > app.state.cursor + 1 && h.x0 > flow.L.bodyRight + 40);
        pointer('pointerdown', (ahead.x0 + ahead.x1) / 2, ahead.y0 + flow.L.dot / 2);
        pointer('pointerup', (ahead.x0 + ahead.x1) / 2, ahead.y0 + flow.L.dot / 2);
        eq(id + ' flow: a tapped note is gone to', app.state.cursor, ahead.index);
        vsync(60);
        const before = flow.target;
        pointer('pointerdown', 900, 60);
        pointer('pointermove', 600, 60);
        const dragged = flow.drag.w;
        pointer('pointerup', 600, 60);
        check(id + ' flow: dragged to the left, the notes come nearer', Math.abs(dragged - before - 300 / flow.L.px) < 0.01, [before, dragged, 300 / flow.L.px].join(' '));
        // Playing: the valves change with what is heard, never a frame late or early; a landing shows its ring.
        app.settings.sparks = flow.effects = true;
        P.setEngine(eng); // a tap in the flow starts the real sound
        P.rewind();
        P.play({ countIn: false });
        const wrong = [];
        let changes = 0;
        for (let i = 0, was = ''; i < 600; i++) {
          vsync(1);
          const b = flow.active;
          const now = pressed(flow.box);
          // While the picture still glides to its start, the buttons are there already.
          if (!flow.off && now !== (b ? b.fingering : 'ooo')) wrong.push(i + ': ' + now + ' for ' + (b && b.fingering));
          if (now !== was) changes++;
          was = now;
        }
        check(id + ' flow: the buttons go with the sounding notes', !wrong.length && changes > 10, changes + ' changes; ' + wrong.slice(0, 5).join(', '));
        check(id + ' flow: notes sound at the instrument\'s pitch, a landing is seen', sounded[0] === flow.bars[0].midi + inst.concert && !!flow.struck, JSON.stringify([sounded.slice(0, 3), flow.bars[0].midi]));
        P.pause();
        vsync(260);
        check(id + ' flow: the drawing rests', flow.raf === 0 && frames.length === 0, [flow.raf, frames.length].join(' '));
        flow.struck = null;
        flow.effects = false;
        P.play({ countIn: false });
        vsync(90);
        eq(id + ' flow: no rings with the effects turned off', flow.struck, null);
        P.pause();
        vsync(60);
        eq(id + ' flow: no script errors', w.__bfErrors, []);
      } finally {
        hand.free();
      }
      f.remove();
    });
  }

  await test('app: soprano', async () => {
    const inst = I.get('soprano');
    const f = await loadFrame('../index.html?test&theme=light&inst=soprano#/soprano-09/2', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    const $ = (x) => d.getElementById(x);
    const shown = () => [...d.querySelectorAll('#flute .rec-hole')].sort((a, b) => a.dataset.hole - b.dataset.hole).map((g) => (g.classList.contains('is-half') ? 'h' : g.classList.contains('is-on') ? 'x' : 'o')).join('');
    eq('soprano: started with its lesson', [w.__bfErrors, app.instrument.id, $('instName').textContent, $('chartTitle').textContent, d.querySelector('.app').dataset.family, $('songTitle').textContent], [[], 'soprano', inst.name, inst.chart, 'holes', 'Adım 9 · Çatal parmak: Fa']);
    eq('soprano: the note in words and on the drawing', [$('nowName').textContent, $('nowSub').textContent, shown(), d.querySelector('#flute svg').getAttribute('aria-label')], ['Fa', 'Fa4 · kalın · 4 vuruş', 'xxxxxoxx', 'Soprano (Do) blok flüt parmak pozisyonu']);
    const visible = (sel) => [...d.querySelectorAll(sel)].filter((x) => !x.closest('[hidden]:not(dialog):not(.popover)')).map((x) => x.dataset.for);
    check('soprano: help speaks of the recorder and the soprano only', visible('#dlgHelp [data-for]').length >= 4 && visible('#dlgHelp [data-for]').every((x) => ['holes', 'soprano'].includes(x)), visible('#dlgHelp [data-for]').join(' | '));
    // The other system, picked where the chart is looked at: the picture, the step, its advice and the settings follow.
    $('btnChart').click();
    const cell = (k) => d.querySelectorAll('.chart-cell')[k].innerHTML;
    const [before, count] = [cell(5), d.querySelectorAll('.chart-cell').length];
    d.querySelector('input[name="systemChart"][value="german"]').click();
    eq('soprano: a chart of 27 notes, drawn anew for the other system', [count, d.querySelectorAll('.chart-cell').length, cell(5) === before, cell(4).includes('m-on'), $('dlgChart').open], [27, 27, false, true, true]);
    $('dlgChart').close();
    eq('soprano: German fingers for the same note, and what is said of it', [app.instrument.system, $('songTitle').textContent, app.player.notes.indexOf(app.state.cursor), shown(), $('nowTips').textContent, app.settings.byInstrument.soprano.system, d.querySelector('input[name="system"]:checked').value],
      ['german', 'Adım 9 · Fa', 1, 'xxxxxooo', 'Sağ elde yalnız işaret parmağı kapalı.', 'german', 'german']);
    check('soprano: its advice too', /bir tek işaret parmağı/.test($('songTip').textContent) && $('songSelect').selectedOptions[0].textContent === 'Adım 9 · Fa', $('songTip').textContent);
    app.openSong('osman-pasa-marsi');
    check('soprano: a march speaks of no fork for German fingers', !/çatal/.test($('songTip').textContent) && $('songTip').textContent.length > 40, $('songTip').textContent);
    app.useInstrument('alto');
    eq('soprano: the alto knows nothing of it', [app.instrument.system, shown().length, d.querySelector('[data-for="soprano"].set-block').hidden, $('autoOctText').textContent], [null, 8, true, 'Alto flüt aralığına otomatik oktav uydur']);
    app.useInstrument('soprano');
    eq('soprano: it comes back as it was left', [app.instrument.system, app.state.song.id, $('autoOctText').textContent], ['german', 'osman-pasa-marsi', 'Soprano flüt aralığına otomatik oktav uydur']);
    app.setChoice('system', 'baroque');
    app.openSong('izmir-marsi');
    eq('soprano: the march stands a fourth lower, and its tone is not called moved', [$('songMeta').textContent.includes('Re minör'), $('toneBadge').hidden], [true, true]);
    app.setView('flow');
    const hand = inHand(w);
    try {
      hand.P.rewind();
      hand.P.play({ countIn: false });
      hand.vsync(60);
      const first = app.flow.bars[0];
      eq('soprano flow: it sounds an octave above what is written, with the fingers of the note', [hand.sounded[0], first.midi, first.fingering], [first.midi + 12, first.midi, inst.fingering(first.midi)]);
      eq('soprano flow: no script errors', w.__bfErrors, []);
    } finally {
      hand.free();
    }
    f.remove();
  });

  await test('app: left-handed', async () => {
    const f = await loadFrame('../index.html?test&theme=light&inst=guitar#/gitar-06/2', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    const $ = (x) => d.getElementById(x);
    const advice = () => $('nowTips').textContent;
    /** The share of dark or bright pixels in each column of a name's sprite, from left to right. */
    const profile = (flow, name) => {
      flow.draw();
      const sp = flow.labels.find((l) => l.name === name).spr[1];
      const p = flow.atlas.getContext('2d').getImageData(sp.sx, sp.sy, sp.sw, sp.sh).data;
      return Array.from({ length: sp.sw }, (_, x) => { let s = 0; for (let y = 0; y < sp.sh; y++) s += p[(y * sp.sw + x) * 4 + 3]; return s; });
    };
    const unlike = (a, b) => a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.reduce((s, v) => s + v, 1);
    app.setView('flow');
    const usual = profile(app.flow, 'Sol');
    check('left-handed: a name is not the same from behind', unlike(usual, usual.slice().reverse()) > 0.2, String(unlike(usual, usual.slice().reverse())));
    app.setView('score');
    const right = advice();
    $('btnInstrument').click();
    eq('left-handed: a card of its own beside the guitar\'s', [...d.querySelectorAll('.inst-card')].filter((c) => c.dataset.id === 'guitar').map((c) => [c.dataset.hand, c.querySelector('b').textContent, c.getAttribute('aria-pressed')]), [['right', 'Klasik gitar', 'true'], ['left', 'Solak gitar', 'false']]);
    d.querySelector('.inst-card[data-hand="left"]').click();
    eq('left-handed: the same piece at the same note', [w.__bfErrors, app.instrument.id, app.instrument.left, $('instName').textContent, app.state.song.id, app.player.notes.indexOf(app.state.cursor), app.settings.byInstrument.guitar.hand], [[], 'guitar', true, 'Solak gitar', 'gitar-06', 1, 'left']);
    check('left-handed: the left hand plucks', /Sağ el: işaret ve orta/.test(right) && /Sol el: işaret ve orta/.test(advice()) && I.swapHands(advice()) === right, right + ' | ' + advice());
    // The neck beside the score: the nut at the right, the first string on top, everything to be read the right way round.
    const middle = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    const names = [...d.querySelectorAll('#flute .fb-name')].map((t) => [t.textContent, ...middle(t)]);
    const frets = [...d.querySelectorAll('#flute .fb-num')].map(middle);
    check('left-handed: the names of the strings at the right, the frets from there on to the left, the thinnest string on top',
      names.every(([, x]) => x > frets[0][0]) && frets.every((p, i) => !i || p[0] < frets[i - 1][0]) && names[0][0] === 'Mi' && names[1][0] === 'Si' && names[0][2] < names[1][2], JSON.stringify([names, frets]));
    const readable = (root) => [...d.querySelectorAll(root + ' text')].filter((t) => t.getScreenCTM().a <= 0).map((t) => t.textContent);
    eq('left-handed: no letter or number in a mirror', [readable('#flute'), readable('#nextNotes'), readable('#songNotes')], [[], [], []]);
    check('left-handed: the small pictures too have the nut at the right', [...d.querySelectorAll('#songNotes .m-nut')].length > 0 && [...d.querySelectorAll('#songNotes svg')].every((s) => { const n = s.querySelector('.m-nut'); const r = s.getBoundingClientRect(); return !n || n.getBoundingClientRect().left > r.left + r.width / 2; }), 'nut at the left');
    const handTexts = () => [...d.querySelectorAll('#dlgHelp [data-hand-text]')].filter((x) => !x.hidden).map((x) => x.textContent);
    check('left-handed: the help says it for this hand', handTexts().includes('soldan sağa') && !handTexts().includes('sağdan sola'), handTexts().join(' | '));

    app.setView('flow');
    const flow = app.flow;
    const hand = inHand(w);
    const { P, eng, sounded, vsync, pointer } = hand;
    try {
      vsync(40);
      flow.draw();
      const mirrored = profile(flow, 'Sol');
      const [there, back] = [unlike(mirrored, usual), unlike(mirrored.slice().reverse(), usual)];
      check('left-handed flow: the names are written to be read in the mirror', back < 0.15 && back < there / 3, back + ' ' + there);
      eq('left-handed flow: no letter or number of the neck in a mirror', readable('#flow'), []);
      const stage = flow.box.getBoundingClientRect();
      const onScreen = (x) => stage.right - x;
      const plate = d.querySelector('#flow .fb-name').getBoundingClientRect();
      check('left-handed flow: the head of the neck at the right edge', plate.left > stage.right - flow.neck.nut && plate.right <= stage.right, JSON.stringify([plate.left, stage.right]));
      // A disc on the screen: blue where the mirrored canvas shows it, the later ones further to the left.
      const ahead = flow.hits.filter((h) => h.index > app.state.cursor);
      const [near1, near2] = ahead;
      check('left-handed flow: what comes later stands further to the left', ahead.length > 1 && onScreen(near2.x0) < onScreen(near1.x0), JSON.stringify(ahead));
      const c = flow.canvas.getBoundingClientRect();
      const x = c.right - (near1.x0 + near1.x1) / 2;
      pointer('pointerdown', x - c.left, (near1.y0 + near1.y1) / 2);
      pointer('pointerup', x - c.left, (near1.y0 + near1.y1) / 2);
      eq('left-handed flow: a tapped disc is gone to', app.state.cursor, near1.index);
      vsync(60);
      const before = flow.target;
      pointer('pointerdown', 300, 60);
      pointer('pointermove', 600, 60);
      const dragged = flow.drag.w;
      pointer('pointerup', 600, 60);
      check('left-handed flow: dragged to the right, the notes come nearer', Math.abs(dragged - before - 300 / flow.L.px) < 0.01, [before, dragged, 300 / flow.L.px].join(' '));
      for (const [fw, fh] of STAGES) {
        f.width = fw;
        f.height = fh;
        await wait(100);
        flow._resize();
        vsync(20);
        flow.listen(true);
        flow.hear('Sol♯ +50 sent', false, 61);
        const chip = flow.chip.getBoundingClientRect();
        const view = flow.box.getBoundingClientRect();
        const N = flow.neck;
        check('left-handed flow ' + fw + '×' + fh + ': the listening chip where the notes begin, clear of the neck', chip.left >= view.left && chip.left < view.left + view.width / 3 && chip.right <= view.right && (chip.right <= view.right - N.end || chip.top >= view.top + N.bottom),
          JSON.stringify([chip.left - view.left, chip.right - view.left, view.width - N.end, chip.top - view.top, N.bottom]));
        flow.listen(false);
      }
      f.width = 1280;
      f.height = 800;
      await wait(120);
      flow._resize();
      P.setEngine(eng);
      P.rewind();
      sounded.length = 0;
      P.play({ countIn: true });
      vsync(30);
      const count = flow.countEl.getBoundingClientRect();
      const now = flow.box.getBoundingClientRect();
      check('left-handed flow: the count-in in the middle of the notes\' way', !flow.countEl.hidden && Math.abs(count.left + count.width / 2 - (now.left + now.right - flow.L.bodyRight) / 2) < 6, JSON.stringify([count.left, count.width, now.left, now.right, flow.L.bodyRight]));
      vsync(400);
      check('left-handed flow: it sounds like the other one', sounded.includes(flow.bars[0].midi + app.instrument.concert), sounded.join());
      P.pause();
      vsync(60);
    } finally {
      hand.free();
    }
    // Back again, and the mandolin, whose hand is chosen in the settings and is its own.
    $('btnInstrument').click();
    d.querySelector('.inst-card[data-id="guitar"][data-hand="right"]').click();
    eq('left-handed: back to the usual guitar, nothing left of the mirror', [app.instrument.left, $('flow').classList.contains('is-left'), $('instIcon').classList.contains('is-left'), $('instName').textContent, app.settings.byInstrument.guitar.hand], [false, false, false, 'Klasik gitar', 'right']);
    app.setView('score');
    app.useInstrument('mandolin');
    d.querySelector('input[name="hand"][value="left"]').click();
    eq('left-handed: the mandolin by its setting', [app.instrument.left, $('instName').textContent, app.settings.byInstrument.guitar.hand, d.querySelectorAll('#flute svg.is-left').length], [true, 'Solak mandolin', 'right', 1]);
    app.useInstrument('piano');
    eq('left-handed: no such choice for the piano', [app.instrument.hand, $('instIcon').classList.contains('is-left'), w.__bfErrors], [null, false, []]);
    f.remove();

    const g = await loadFrame('../index.html?test&inst=guitar&hand=left', 1000, 700);
    await wait(200);
    eq('left-handed: by its address', [g.contentWindow.BF.app.instrument.left, g.contentWindow.BF.app.settings.byInstrument.guitar && g.contentWindow.BF.app.settings.byInstrument.guitar.hand], [true, undefined]);
    g.remove();

    // Every advice of the strings' songs that speaks of a hand speaks of the other one, and of nothing else.
    const odd = [];
    let hands = 0;
    for (const id of ['guitar', 'mandolin']) for (const s of BF.library.songsFor(id)) {
      const t = I.swapHands(s.tip || '');
      if (I.swapHands(t) !== s.tip) odd.push(s.id + ' does not come back');
      const word = (text) => (text.match(/[Ss](?:ol|ağ)(?= el(?:$|[^a-zçğıöşü]|i|le|de))/g) || []).map((x) => x.toLowerCase());
      hands += word(s.tip).length;
      if (word(s.tip).some((x, i) => word(t)[i] === x)) odd.push(s.id);
    }
    eq('left-handed: the hands in the advice change places', [hands > 15, odd], [true, []]);
  });

  await test('app: ocarina', async () => {
    const inst = I.get('ocarina');
    const f = await loadFrame('../index.html?test&theme=dark&inst=ocarina#/okarina-13/2', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    const $ = (x) => d.getElementById(x);
    const lit = (root, sel) => [...root.querySelectorAll(sel)].sort((a, b) => a.dataset.hole - b.dataset.hole).map((g) => (g.classList.contains('is-on') ? 'x' : 'o')).join('');
    eq('ocarina: started with its lesson', [w.__bfErrors, app.instrument.id, app.state.song.id, $('instName').textContent, $('chartTitle').textContent, d.querySelector('.app').dataset.family], [[], 'ocarina', 'okarina-13', inst.name, inst.chart, 'ocarina']);
    eq('ocarina: the note in words and on the drawing', [$('nowSub').textContent, lit($('flute'), '.rec-hole')], ['Si4 · kalın · 4 vuruş', inst.fingering(71)]);
    check('ocarina: its advice', /küçük deliği/.test($('nowTips').textContent), $('nowTips').textContent);
    const helpFor = [...d.querySelectorAll('#dlgHelp [data-for]')].filter((x) => !x.hidden).map((x) => x.dataset.for);
    check('ocarina: help speaks of the ocarina only', helpFor.length >= 4 && helpFor.every((x) => x.split(' ').includes('ocarina')), helpFor.join(' | '));
    $('btnChart').click();
    eq('ocarina: a chart of every note, each with its picture', [d.querySelectorAll('.chart-cell').length, d.querySelectorAll('.chart-cell svg.mini-oca').length], [21, 21]);
    $('dlgChart').close();
    app.openSong('okarina-12'); // up to the highest note, which closes no hole
    app.setView('flow');
    const flow = app.flow;
    const hand = inHand(w);
    const { P, eng, sounded, frames, vsync } = hand;
    try {
      for (const [fw, fh] of STAGES) {
        f.width = fw;
        f.height = fh;
        await wait(120);
        flow._resize();
        vsync(40);
        flow.draw();
        const L = flow.L;
        const B = flow.block;
        const tag = 'ocarina flow ' + fw + '×' + fh + ': ';
        const view = flow.box.getBoundingClientRect();
        check(tag + 'fills the stage, the page no wider than the screen', view.width > w.innerWidth - 40 && d.documentElement.scrollWidth <= w.innerWidth, [view.width, d.documentElement.scrollWidth, w.innerWidth].join(' '));
        check(tag + 'the ten rows and the names in the stage', L.rowY.length === 10 && B.top >= 5 && B.bottom <= flow.height && L.cy + L.nameY >= B.bottom - 4 && L.cy + L.nameY + L.nameH <= flow.height + 5, JSON.stringify([B, L.cy + L.nameY, L.nameH, flow.height]));
        check(tag + 'the discs apart from row to row, large enough to tell', L.dot >= 6 && L.dot <= 0.8 * B.pitch, JSON.stringify([L.dot, B.pitch]));
        check(tag + 'three seconds ahead', Math.abs(secondsAhead(flow) - 3) < 0.005, secondsAhead(flow).toFixed(3));
        const c = flow.canvas.getBoundingClientRect();
        const off = [...flow.box.querySelectorAll('.oca-spot')].filter((g) => g.dataset.hole < 10).map((g) => { const b = g.getBoundingClientRect(); return [(b.left + b.right) / 2 - c.left - L.lineX, (b.top + b.bottom) / 2 - c.top]; });
        check(tag + 'the notes go into the middle of the holes', off.length === 10 && off.every(([x, y], i) => Math.abs(x) < 1 && Math.abs(y - L.rowY[i]) < 1), JSON.stringify([off, L.rowY]));
        // No name of a finger, nor of a hand, leaves the plates or lies on a hole.
        const words = [...flow.box.querySelectorAll('.oca-num, .oca-hand')].map((t) => t.getBoundingClientRect());
        check(tag + 'the fingers\' names beside the holes', words.every((b) => b.left >= view.left && b.right < c.left + L.lineX - B.r), JSON.stringify(words.map((b) => [b.left, b.right])));
        const none = flow.bars.find((b) => b.midi === 89);
        P.seek(none.index);
        await wait(60);
        vsync(60);
        eq(tag + 'no hole is lit for the highest note', lit(flow.box, '.oca-spot'), 'oooooooooooo');
        flow.listen(true);
        flow.hear('Sol♯ +50 sent', false, 61);
        vsync(2);
        flow.draw();
        const chip = flow.chip.getBoundingClientRect();
        check(tag + 'the listening chip inside the stage', chip.width > 0 && chip.left >= view.left && chip.right <= view.right && chip.bottom <= view.bottom, JSON.stringify([chip.left - view.left, chip.top - view.top, chip.width, chip.height]));
        flow.listen(false);
      }
      app.settings.sparks = flow.effects = true;
      P.setEngine(eng);
      P.rewind();
      P.play({ countIn: false });
      const wrong = [];
      let changes = 0;
      for (let i = 0, was = ''; i < 1500; i++) {
        vsync(1);
        const b = flow.active;
        const now = lit(flow.box, '.oca-spot');
        if (!flow.off && now !== (b ? b.fingering : 'oooooooooooo')) wrong.push(i + ': ' + now + ' for ' + (b && b.fingering));
        if (now !== was) changes++;
        was = now;
      }
      check('ocarina flow: the holes go with the sounding notes', !wrong.length && changes > 3, changes + ' changes; ' + wrong.slice(0, 5).join(', '));
      eq('ocarina flow: sounds as it is written', sounded[0], flow.bars[0].midi);
      P.pause();
      vsync(260);
      check('ocarina flow: the drawing rests', flow.raf === 0 && frames.length === 0, [flow.raf, frames.length].join(' '));
      eq('ocarina flow: no script errors', w.__bfErrors, []);
    } finally {
      hand.free();
    }
    f.remove();
  });

  // The songs with the closest notes of each instrument, on phones: three seconds ahead in them too, which their discs and
  // names have to make do with.
  const CLOSE_SONGS = {
    alto: ['mozart-nachtmusik', 'caykovski-findikkiran-mars'],
    piano: ['piyano-mozart-sonat-k545-1', 'piyano-mozart-alla-turca'],
    guitar: ['gitar-tarrega-alhambra', 'gitar-mars-izmir'],
    mandolin: ['mozart-nachtmusik', 'mozart-alla-turca'],
    trumpet: ['mozart-nachtmusik', 'izmir-marsi'],
    baritone: ['caykovski-findikkiran-mars', 'izmir-marsi'],
    ocarina: ['mozart-nachtmusik', 'izmir-marsi']
  };
  // Bars whose last notes and first ones, neighbours only in a loop, left a name without a place: whether the loop needs
  // smaller names or further lines than the song (or only other lines for some of its names). Those with 'turns' are so
  // short that a name would run into itself a round later: there names take one line and another in turn.
  const WRAP_LOOPS = {
    alto: [['mozart-alla-turca', 34, 390, 844, true], ['rossini-william-tell', 20, 320, 568, false]],
    guitar: [['gitar-tarrega-adelita', 22, 568, 280, true], ['gitar-anonim-ispanyol-romansi', 1, 390, 844, false]],
    mandolin: [['kacanik-marsi', 25, 320, 568, true], ['izmir-marsi', 20, 390, 844, false], ['beethoven-marmotte', 1, 320, 568, false, 'turns'], ['radetzky-marsi', 21, 320, 568, true, 'turns']],
    trumpet: [['trompet-reveille', 1, 320, 568, false, 'turns'], ['beethoven-turk-marsi', 29, 390, 844, true], ['trompet-clarke-danimarka-prensi', 1, 390, 844, true], ['izmir-marsi', 20, 390, 844, false]],
    baritone: [['bizet-habanera', 48, 568, 280, true], ['kacanik-marsi', 28, 320, 568, false]]
  };
  // Loops (from a bar to a bar) that left a name without a place for once when the music played into them from before.
  const LEAD_LOOPS = {
    alto: [['izmir-marsi', 20, 20, 320, 568], ['mozart-alla-turca', 33, 34, 568, 280]],
    guitar: [['gitar-mars-kacanik', 35, 35, 320, 568], ['gitar-tarrega-alhambra', 102, 102, 320, 568]],
    mandolin: [['genc-osman', 30, 30, 320, 568], ['radetzky-marsi', 21, 21, 320, 568]],
    trumpet: [['izmir-marsi', 3, 3, 320, 568], ['trompet-haydn-final', 19, 19, 320, 568]],
    baritone: [['bizet-toreador', 65, 65, 320, 568], ['hos-gelisler-ola', 5, 5, 390, 844]]
  };
  for (const id of Object.keys(CLOSE_SONGS)) {
    await test('app: ' + id + ', close notes', async () => {
      const f = await loadFrame('../index.html?test&view=flow&theme=light&inst=' + id + '#/' + CLOSE_SONGS[id][0], 390, 844);
      await wait(300);
      const w = f.contentWindow;
      const app = w.BF.app;
      app.setView('flow');
      const flow = app.flow;
      const hand = inHand(w);
      const { P, vsync } = hand;
      const keys = id === 'piano';
      const over = [];
      const off = [];
      // Names in view whose turn has not come.
      const waits = [];
      const look = () => {
        if (keys) {
          // The names as they stand in their bars or, in a short one, over it; letters are 0.76 of their size tall.
          const names = flow.hits.filter((h) => h.tag).map((h) => {
            const tall = h.foot - h.head;
            return { n: h.tag.name, x: h.tagX, y: tall < h.tag.h + 6 ? (h.head + h.foot) / 2 : h.foot - h.tag.h / 2 - 4, w: h.tag.wide, h: 0.76 * h.tag.px };
          });
          names.forEach((a, i) => names.slice(i + 1).forEach((b) => {
            if (Math.abs(a.x - b.x) < (a.w + b.w) / 2 - 0.5 && Math.abs(a.y - b.y) < (a.h + b.h) / 2 - 0.5) over.push(a.n + '/' + b.n + ' ' + Math.abs(a.y - b.y).toFixed(1));
          }));
          // Every bar has its name; one that both hands strike has it once.
          for (const h of flow.hits) if (!h.tag && !flow.hits.some((o) => o.tag && o.key === h.key && Math.abs(o.foot - h.foot) < 0.6)) waits.push(flow.bars.find((b) => b.index === h.index).name + ' at ' + Math.round(h.foot));
          return;
        }
        for (let k = 0; k < flow.nCols; k++) {
          if (flow.pX[k] < flow.L.cutX - 60 && !blits.some((r) => r.k === k)) waits.push(flow.pBar[k].name + ' at ' + Math.round(flow.pX[k]));
        }
        if (flow.L.tight) { lookTight(); return; }
        const lines = new Map();
        for (const r of blits) {
          if (r.a <= 0.02) continue;
          const mid = r.x + r.spr.hw;
          if (Math.abs(mid - flow.pX[r.k]) > 1.01) off.push(flow.pBar[r.k].name + ' ' + (mid - flow.pX[r.k]).toFixed(1));
          const line = Math.round(r.y / 6);
          const o = lines.get(line);
          if (o !== undefined && r.x < o - 0.5) over.push(flow.pBar[r.k].name + ' ' + (o - r.x).toFixed(1));
          lines.set(line, r.x + 2 * r.spr.hw);
        }
      };
      // On tight lines: no name, register word or line that goes on from one over another, and every name with its
      // word above it, or under such a line; the next note's always with its own.
      const lookTight = () => {
        const c = flow.L.cls;
        const boxes = blits.filter((r) => r.a > 0.02).map((r) => {
          if (r.to !== undefined) return { k: r.k, line: true, x0: r.x, x1: r.to, y0: r.y - 0.6, y1: r.y + 0.6, n: 'line' };
          const b = flow.pBar[r.k];
          const v = r.spr === flow.labels[b.lid].spr[0] ? 0 : 1;
          const half = c[r.word ? 'word' : 'name'][v][b.lid];
          const px = (v ? 1 : 1.28) * c.size * (r.word ? 0.75 : 1);
          const foot = r.y + (r.word ? c.looks[v].regBase : c.looks[v].head);
          const mid = r.x + r.spr.hw;
          if (Math.abs(mid - flow.pX[r.k]) > 1.01) off.push(b.name + ' ' + (mid - flow.pX[r.k]).toFixed(1));
          return { k: r.k, word: r.word, x0: mid - half, x1: mid + half, y0: foot - 0.7 * px, y1: foot, n: (r.word ? 'word of ' : '') + b.name, reg: flow.labels[b.lid].reg };
        });
        boxes.forEach((p, i) => boxes.slice(i + 1).forEach((q) => {
          if (Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0) > 0.5 && Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0) > 0.5) over.push(p.n + '/' + q.n);
        }));
        for (const p of boxes) {
          if (p.line || p.word || !p.reg) continue;
          const own = boxes.some((q) => q.word && q.k === p.k);
          shared += own ? 0 : 1;
          if (!own && (p.k === flow.iNext || !boxes.some((q) => q.line && q.k === p.k) && !boxes.some((q) => q.word && q.k === p.k - 1 && q.x1 > p.x0))) off.push(p.n + ' without its word');
        }
      };
      let shared = 0;
      let blits = [];
      let col = -1;
      const proto = Object.getPrototypeOf(flow);
      const watch = () => {
        if (keys) return;
        // Only the drawing asks for each column in turn; a layout may ask before it.
        flow._drawNames = function () { col = -1; return proto._drawNames.call(this); };
        flow._labelled = function (b) { col++; return proto._labelled.call(this, b); };
        flow._blit = function (spr, x, y, a) { blits.push({ k: col, spr, x, y, a }); return proto._blit.apply(this, arguments); };
        flow._blitPart = function (spr, x, y, a, from, to) { blits.push({ k: col, spr, x, y, a, word: to > 0 }); return proto._blitPart.apply(this, arguments); };
        flow._goOn = function (from, to, y, a) { blits.push({ k: col, x: from, to, y, a }); return proto._goOn.apply(this, arguments); };
      };
      const unwatch = () => { for (const own of ['_drawNames', '_labelled', '_blit', '_blitPart', '_goOn']) delete flow[own]; };
      const play = (n) => {
        P.play({ countIn: false });
        for (let i = 0; i < n; i++) { blits = []; vsync(1); look(); }
        P.pause();
      };
      // The line of each name in view, by its bar and where that is in the music as it is played, round after round.
      const rows = () => {
        const [a, z] = P.loopRange();
        const at = new Map();
        for (const r of blits) if (r.a > 0.02) at.set(flow.pBar[r.k].index + ':' + Math.round(((flow.pX[r.k] - flow.L.lineX) / flow.L.px + flow.target + flow.off + P.loopCount * (z - a)) * 500), r.y + flow.L.cls.looks[r.spr === flow.labels[flow.pBar[r.k].lid].spr[0] ? 0 : 1].head);
        return at;
      };
      const moved = [];
      const still = (was, now) => { for (const [k, y] of now) if (was.has(k) && Math.abs(was.get(k) - y) > 2) moved.push(k + ' ' + (y - was.get(k)).toFixed(0)); };
      try {
        for (const song of CLOSE_SONGS[id]) {
          app.openSong(song);
          eq(id + ', close notes: ' + song + ' is there', app.state.song.id, song);
          for (const [fw, fh] of [[390, 844], [320, 568], [568, 280]]) {
            f.width = fw;
            f.height = fh;
            await wait(120);
            flow._resize();
            vsync(40);
            flow.draw();
            const L = flow.L;
            const tag = id + ' flow, ' + song + ' ' + fw + '×' + fh + ': ';
            const sec = keys ? L.lineY / L.px * flow.msPerWhole / 1000 / 0.7 : secondsAhead(flow);
            check(tag + 'three seconds ahead', Math.abs(sec - 3) < 0.005, sec.toFixed(3));
            // What is drawn, while the closest notes play and then with their bar in a loop.
            const k = flow.bars.reduce((best, b, i) => (i && b.w0 - flow.bars[i - 1].w0 > 1e-6 && b.w0 - flow.bars[i - 1].w0 < flow.bars[best].w0 - flow.bars[best - 1].w0 - 1e-6 ? i : best), flow.bars.findIndex((b, i) => i && b.w0 - flow.bars[i - 1].w0 > 1e-6));
            over.length = off.length = waits.length = 0;
            shared = 0;
            watch();
            try {
              P.setLoop({ on: false });
              P.seek(flow.bars[Math.max(0, k - 6)].index);
              vsync(40);
              play(150);
              const joined = keys ? -1 : flow.bars.findIndex((b) => b.joins);
              if (joined > 0) {
                P.seek(flow.bars[Math.max(0, joined - 5)].index);
                vsync(40);
                play(120);
              }
              check(tag + 'no name over another, each at its note', !over.length && !off.length, over.length + ' over: ' + over.slice(0, 4).join(', ') + '; ' + off.length + ' off: ' + off.slice(0, 4).join(', '));
              if (keys) check(tag + 'no bar without its name', !waits.length, waits.length + ' without: ' + waits.slice(0, 4).join(', '));
              if (!keys) {
                const kept = closeDiscs(flow);
                check(tag + 'the discs keep apart, most of them of the song\'s size', !kept.bad.length && kept.full >= 0.75, kept.say);
                if (id === 'alto') {
                  check(tag + 'the holes far enough apart for their numbers', L.rowY[1] - L.rowY[0] >= 11, (L.rowY[1] - L.rowY[0]).toFixed(1));
                  // Lying down these need tight lines; the march's five close high notes share one word.
                  check(tag + (fw > fh ? 'tight lines' : 'lines with room for the register words'), !!L.tight === fw > fh && (fw < fh || shared > 0 === (song === 'caykovski-findikkiran-mars')), L.tight + ' ' + shared);
                }
                const named = flow.bars.filter((b) => b.line >= 0).length / flow.bars.length;
                check(tag + 'no note without a name, of 12 px or more, in the stage', named === 1 && L.cls.size >= 12 && L.cy + L.nameY + L.nameH <= flow.height + 5,
                  [L.lines, L.cls.size, named.toFixed(3), L.cy + L.nameY + L.nameH, flow.height].join(' '));
              }
              over.length = off.length = waits.length = 0;
              const ms = app.state.tl.measures;
              const m = ms.findIndex((x) => x.endW > flow.bars[k].w0 + 1e-9) + 1;
              P.setLoop({ on: true, from: m, to: m });
              const r = P.loopRange();
              P.seek(flow.bars.find((b) => b.w0 >= r[0] - 1e-9).index);
              vsync(40);
              play(Math.ceil(2.2 * (r[1] - r[0]) * flow.msPerWhole / 1000 / P.speed * 60));
              check(tag + 'in a loop of one bar too', !over.length && !off.length, over.length + ' over: ' + over.slice(0, 4).join(', ') + '; ' + off.length + ' off: ' + off.slice(0, 4).join(', '));
              if (!keys) {
                const kept = closeDiscs(flow, r);
                check(tag + 'and its discs keep apart where it starts again', !kept.bad.length, kept.say);
                check(tag + 'and no name waits in it', !waits.length, waits.length + ' wait: ' + waits.slice(0, 4).join(', '));
              }
            } finally {
              P.setLoop({ on: false });
              unwatch();
            }
          }
        }
        for (const [song, bar, fw, fh, room, turns] of WRAP_LOOPS[id] || []) {
          // A layout as far as names go: the song's own one comes back whenever no loop needs another.
          const laid = () => JSON.stringify([flow.L.scale, flow.L.cls.size, flow.L.lines, !!flow.L.tight, flow.bars.map((b) => [b.line, b.word, b.size])]);
          const tag = id + ' flow, ' + song + ' ' + fw + '×' + fh + ', bar ' + bar + ' round and round: ';
          f.width = fw;
          f.height = fh;
          await wait(120);
          app.openSong(song);
          flow._resize();
          vsync(40);
          const own = laid();
          const turn = (from) => {
            P.setLoop({ on: true, from, to: from });
            const r = P.loopRange();
            P.seek(flow.bars.find((b) => b.w0 >= r[0] - 1e-9).index);
            vsync(40);
            return Math.max(150, Math.ceil(2.5 * (r[1] - r[0]) * flow.msPerWhole / 1000 / P.speed * 60));
          };
          moved.length = 0;
          watch();
          over.length = off.length = waits.length = 0;
          let made = 0;
          try {
            const frames = turn(bar);
            const looped = laid();
            flow._layout = function () { made++; return proto._layout.call(this); };
            play(frames);
            check(tag + 'every name in its place at the wrap too', !waits.length && !over.length && !off.length,
              waits.length + ' wait: ' + waits.slice(0, 4).join(', ') + '; ' + over.length + ' over: ' + over.slice(0, 4).join(', ') + '; ' + off.length + ' off');
            check(tag + (room ? 'with room made for them' : 'in the song\'s own layout'), looped !== own === room && flow.L.cls.size >= 12, looped.slice(0, 60) + ' / ' + own.slice(0, 60));
            eq(tag + 'laid out once, not again as it plays', made, 0);
            eq(tag + 'names take turns on their lines only where nothing else helps', flow.bars.some((b) => b.ring && b.ring.odd), !!turns);
            if (turns) {
              // On through some wraps, and stopped and started again after an odd number of them, when the player counts anew.
              turn(bar);
              P.play({ countIn: false });
              let was = new Map();
              let kept = 0;
              const frame = () => { blits = []; vsync(1); const now = rows(); for (const k of now.keys()) kept += was.has(k) ? 1 : 0; still(was, now); was = now; };
              for (let i = 0; i < 200 || P.loopCount % 2 === 0; i++) frame();
              const loops = P.loopCount;
              P.pause();
              blits = [];
              vsync(1);
              const [a, z] = P.loopRange();
              was = rows();
              P.play({ countIn: false });
              blits = [];
              vsync(1);
              // Its rounds are counted from the new start: those before it go on top.
              const now = new Map([...rows()].map(([k, y]) => { const [i, at] = k.split(':'); return [i + ':' + Math.round(+at + loops * (z - a) * 500), y]; }));
              const same = [...now.keys()].filter((k) => was.has(k)).length;
              still(was, now);
              P.pause();
              check(tag + 'no name changes its line in view, at a wrap or after a stop', !moved.length && kept > 200 && loops > 2 && same > 1, loops + ' wraps, ' + kept + ' kept, ' + same + ' after the stop, moved ' + moved.length + ': ' + moved.slice(0, 4).join(', '));
            }
            flow._resize();
            vsync(2);
            check(tag + 'the same after the stage is measured again', laid() === looped, laid().slice(0, 60));
            turn(bar > 2 ? 2 : 6);
            check(tag + 'a loop without such notes has the song\'s own layout', laid() === own, laid().slice(0, 60));
            // As it is switched on and off in the app, with the music stopped.
            P.setLoop({ on: false });
            const by = (id) => w.document.getElementById(id);
            const set = (from) => { by('loopFrom').value = by('loopTo').value = String(from); by('loopTo').dispatchEvent(new w.Event('change')); };
            by('btnLoop').click();
            set(bar);
            vsync(2);
            check(tag + 'the app\'s loop button makes the same room', laid() === looped, laid().slice(0, 60));
            by('btnLoop').click();
            vsync(2);
            check(tag + 'and so has the song without a loop', laid() === own, laid().slice(0, 60));
            turn(bar);
            app.openSong(CLOSE_SONGS[id][0]);
            app.openSong(song);
            P.setLoop({ on: false });
            vsync(40);
            check(tag + 'and when it is opened again', laid() === own, laid().slice(0, 60));
          } finally {
            P.setLoop({ on: false });
            delete flow._layout;
            unwatch();
          }
        }
        for (const [song, from, to, fw, fh] of LEAD_LOOPS[id] || []) {
          f.width = fw;
          f.height = fh;
          await wait(120);
          app.openSong(song);
          flow._resize();
          P.setLoop({ on: false });
          P.seek(flow.bars.find((b) => b.w0 >= app.state.tl.measures[from - 2].startW - 1e-9).index);
          vsync(40);
          watch();
          over.length = off.length = waits.length = moved.length = 0;
          let frames = 0;
          try {
            P.play({ countIn: false });
            vsync(2);
            P.setLoop({ on: true, from, to });
            const [a, z] = P.loopRange();
            const most = Math.ceil((3.2 * (z - a) + 2 * (app.state.tl.measures[from - 1].startW - app.state.tl.measures[from - 2].startW)) * flow.msPerWhole / 1000 / P.speed * 60);
            let was = null;
            for (; frames < most && P.loopCount < 3; frames++) {
              blits = [];
              vsync(1);
              look();
              const now = rows();
              if (was) still(was, now);
              was = now;
            }
            check(id + ' flow, ' + song + ' ' + fw + '×' + fh + ', bars ' + from + '-' + to + ' played into from before: no name waits, moves to another line or lies over one',
              P.loopCount === 3 && !waits.length && !over.length && !off.length && !moved.length, frames + ' frames, ' + P.loopCount + ' wraps; ' + waits.length + ' wait: ' + waits.slice(0, 3).join(', ') + '; ' +
              over.length + ' over: ' + over.slice(0, 3).join(', ') + '; ' + off.length + ' off: ' + off.slice(0, 3).join(', ') + '; moved ' + moved.length + ': ' + moved.slice(0, 3).join(', '));
          } finally {
            P.pause();
            P.setLoop({ on: false });
            unwatch();
          }
        }
        if (keys) {
          // The one bar whose first name, as it comes round again, came to lie over its last one.
          f.width = 568;
          f.height = 280;
          await wait(120);
          app.openSong('piyano-13');
          flow._resize();
          P.setLoop({ on: false });
          P.seek(flow.bars.find((b) => b.w0 >= app.state.tl.measures[12].startW - 1e-9).index);
          vsync(40);
          over.length = 0;
          P.play({ countIn: false });
          vsync(2);
          P.setLoop({ on: true, from: 14, to: 14 });
          const [a, z] = P.loopRange();
          const inside = flow.bars.filter((b) => b.w0 >= a - 1e-9 && b.w0 < z - 1e-9);
          // Played into from the bar before it, and round: the names seen before their notes' turn the first time, and all.
          const ahead = new Set();
          const named = new Set();
          waits.length = 0;
          for (let i = 0; i < 2000 && P.loopCount < 3; i++) {
            vsync(1);
            look();
            for (const h of flow.hits) {
              if (!h.tag) continue;
              if (P.loopCount) named.add(h.index);
              else if (flow.F.next && flow.F.next.index !== h.index) ahead.add(h.index);
            }
          }
          const loops = P.loopCount;
          P.pause();
          P.setLoop({ on: false });
          check('piano flow, piyano-13 568×280, bar 14 round and round: no name over another, and each to be seen', loops === 3 && !over.length && !waits.length && inside.every((b) => named.has(b.index) && ahead.has(b.index)),
            loops + ' wraps, ' + over.length + ' over: ' + over.slice(0, 4).join(', ') + '; ' + waits.length + ' without; ' + inside.map((b) => b.index + ' ' + b.name + ' ' + ahead.has(b.index) + ' ' + named.has(b.index)).join(', '));
        }
        if (keys) {
          // Songs whose numbers could meet in a fast run or in a chord, whole: every one clear of the others, in the stage and beside
          // its key at the most, and in the middle of it where there is room.
          const met = (bars) => {
            const { L } = flow;
            const names = bars.filter((b) => b.tagX > 0).map((b) => { const t = flow.tags.get(flow._tagId(b)); return { b, t, x: b.tagX, y: b.w0 * L.px + flow._tagUp(t, (b.w1 - b.w0) * L.px) }; }).sort((p, q) => p.y - q.y);
            const bad = [];
            names.forEach((q, i) => {
              for (let j = i - 1; j >= 0 && q.y - names[j].y < 0.38 * (q.t.px + names[j].t.px) - 0.01; j--) if (Math.abs(q.x - names[j].x) < (q.t.wide + names[j].t.wide) / 2 - 0.01) bad.push(names[j].b.name + '/' + q.b.name);
              if (q.x < q.t.wide / 2 - 0.01 || q.x > L.cw - q.t.wide / 2 + 0.01 || Math.abs(q.x - q.b.key.mid) > (q.b.key.bw + q.t.wide) / 2 + 12) bad.push(q.b.name + ' at ' + q.x.toFixed(0) + ', key ' + q.b.key.mid.toFixed(0));
            });
            const twins = bars.filter((b) => !(b.tagX > 0));
            for (const b of twins) if (!bars.some((o) => o !== b && o.key === b.key && Math.abs(o.w0 - b.w0) < 1e-9 && o.tagX > 0)) bad.push(b.name + ' has none');
            return { bad, moved: names.filter((n) => Math.abs(n.x - n.b.key.mid) > 0.01).length, twins: twins.length };
          };
          for (const [song, fw, fh, moves, twins] of [['piyano-mozart-sonat-k545-1', 640, 280, true, false], ['piyano-brahms-vals-39-15', 320, 568, false, false], ['piyano-schumann-mirildanma', 390, 844, false, true]]) {
            f.width = fw;
            f.height = fh;
            await wait(120);
            app.openSong(song);
            flow._resize();
            const got = met(flow.bars);
            check('piano flow, ' + song + ' ' + fw + '×' + fh + ': every number to be read, ' + (moves ? 'some a little aside' : 'all on their keys') + (twins ? ', one for a key that both hands strike' : ''),
              !got.bad.length && got.moved > 0 === moves && got.twins > 0 === twins, got.moved + ' moved, ' + got.twins + ' twins, ' + got.bad.length + ' bad: ' + got.bad.slice(0, 5).join(', '));
          }
        }
        if (id === 'alto') {
          // Every song that needs tight lines on a phone lying down, and each of its bars as a loop: every note has its
          // name, clear of the names and words before it even once those are bold, and a word of its own or that of the
          // name before it to share.
          const clash = (run) => {
            const c = flow.L.cls;
            const ends = Array(flow.L.lines).fill(-Infinity);
            const bad = [];
            let last = null;
            for (const { b, o, x } of run) {
              const reg = flow.labels[b.lid].reg;
              if (o.line < 0) { bad.push(b.name + ' waits'); last = null; continue; }
              if (x - c.name[1][b.lid] - ends[o.line] < 2.99) bad.push(b.name + ' over a name');
              if (reg && o.joins && !(last && last.reg === reg && last.word === o.word && o.line > o.word)) bad.push(b.name + ' shares no word');
              if (reg && !o.joins && (o.word !== o.line - 1 || x - c.word[1][b.lid] - ends[o.word] < 2.99)) bad.push('the word of ' + b.name);
              ends[o.line] = x + c.name[0][b.lid];
              if (reg) ends[o.word] = x + c.word[0][b.lid];
              last = reg ? { reg, word: o.word } : null;
            }
            return bad;
          };
          f.width = 568;
          f.height = 280;
          await wait(120);
          const wrong = [];
          let tight = 0;
          let loops = 0;
          const songs = ['mozart-nachtmusik', 'caykovski-findikkiran-mars', 'caykovski-kucuk-kugular', 'handel-hwv365-gavot', 'bach-sheep', 'bach-badinerie', 'izmir-marsi',
            'kacanik-marsi', 'mozart-sonat-k545', 'amalimiz-efkarimiz', 'bizet-habanera', 'bizet-toreador'];
          for (const song of songs) {
            app.openSong(song);
            flow._resize();
            const px = flow.L.px;
            if (!flow.L.tight) continue;
            tight++;
            const along = clash(flow.bars.map((b) => ({ b, o: b, x: b.w0 * px })));
            if (along.length) wrong.push(song + ': ' + along.slice(0, 3).join(', '));
            for (const m of app.state.tl.measures) {
              flow._ring([m.startW, m.endW]);
              const bars = flow.bars.filter((b) => b.ring);
              // The first round has the last one before it, as every other.
              const round = (r) => bars.map((b) => ({ b, o: b.ring, x: (b.w0 + r * (m.endW - m.startW)) * px }));
              const looped = bars.length ? clash([...round(0), ...round(1)].slice(bars[0].ring.joins ? 1 : 0)).filter((x) => x) : [];
              const first = bars.length && bars[0].ring.joins ? 1 : 0;
              if (looped.length > first) wrong.push(song + ', bar ' + (loops + 1) + ' as a loop: ' + looped.slice(0, 3).join(', '));
              loops++;
            }
            flow.ringL = null;
          }
          check('alto flow, close notes: lying down, every note of ' + tight + ' dense songs named on tight lines, and in ' + loops + ' loops of a bar', tight >= 10 && !wrong.length, tight + ' tight; ' + wrong.length + ' wrong: ' + wrong.slice(0, 5).join('; '));
        }
        if (!keys) {
          // Only a song that needs it has smaller names and further lines; the instrument keeps its size but for a sixth. The
          // ocarina's ten rows, which fill a small stage from top to bottom, move closer together for the names.
          const roomy = { alto: 'aziziye-marsi', guitar: 'gitar-05', mandolin: 'mandolin-06', ocarina: 'aziziye-marsi' }[id] || 'alay-marsi';
          f.width = 320;
          f.height = 568;
          await wait(120);
          app.openSong(roomy);
          flow._resize();
          vsync(40);
          const easy = { size: flow.L.cls.size, lines: flow.L.lines, scale: flow.L.scale, left: flow._dropped() };
          app.openSong(CLOSE_SONGS[id][0]);
          vsync(40);
          check(id + ' flow, close notes: a song with room for its names keeps them large, on ' + easy.lines + ' lines; one without room gives up a little of the instrument', easy.size >= 14 && easy.lines <= 3 && easy.left === 0 &&
            flow.L.cls.size < 14 && flow.L.scale >= (id === 'ocarina' ? 0.65 : 0.8) * easy.scale, JSON.stringify([easy, flow.L.cls.size, flow.L.lines, flow.L.scale]));
        }
        if (!keys && id !== 'alto') {
          // The size the discs are really drawn with: their own on the way, the full one where a neck is reached.
          app.openSong(CLOSE_SONGS[id][0]);
          f.width = 390;
          f.height = 844;
          await wait(120);
          flow._resize();
          vsync(40);
          const L = flow.L;
          const small = flow.bars.findIndex((b, i) => i > 8 && b.size < 0.8 * L.dot && (id === 'trumpet' || id === 'baritone' ? b.fingering !== 'ooo' : id === 'ocarina' ? b.fingering.includes('x') : b.fingering.fret));
          const drawn = (draw) => {
            const got = [];
            flow.ctx.drawImage = function (img, sx, sy, sw, sh, dx, dy, dw) { got.push({ mid: dx + dw / 2, w: dw }); return w.CanvasRenderingContext2D.prototype.drawImage.apply(this, arguments); };
            try { draw(); } finally { delete flow.ctx.drawImage; }
            return got;
          };
          const b = flow.bars[small];
          let far = 0;
          for (let back = 7; back > 0 && !far; back--) {
            P.seek(flow.bars[small - back].index);
            vsync(60);
            const c = flow.pBar.findIndex((x, i) => i < flow.nCols && x === b);
            if (c < 0 || flow.pX[c] > L.cw - 20) continue;
            const at = flow.neck ? flow._over(flow.pX[c], b.fingering.fret) : flow.pX[c];
            far = Math.min(...drawn(() => flow._drawDots()).filter((g) => Math.abs(g.mid - at) < 1).map((g) => g.w));
          }
          // Its picture has room for a glow around it, which on strings gets smaller with it.
          const glow = 14;
          const own = b.size;
          const want = flow.neck ? (L.dot + glow) * own / L.dot : own + glow;
          check(id + ' flow, close notes: a small disc is drawn small', small > 0 && Math.abs(far - want) < 1.5, [small, far, want, own, L.dot].join(' '));
          if (flow.neck) {
            const [there] = drawn(() => flow._drawDisc(b.parts[0], L.edge - L.zone, own, 0));
            check(id + ' flow, close notes: and comes to its fret at the full size', Math.abs(there.w - L.dot - glow) < 1.5, [there.w, L.dot + glow].join(' '));
          }
        }
        eq(id + ', close notes: no script errors', w.__bfErrors, []);
      } finally {
        hand.free();
      }
      f.remove();
    });
  }

  // ------------------------------------------------------------------ service worker (only with ?sw)
  // Installs the real service worker, checks the offline cache, then removes both again, so a normal
  // browser profile is left as it was. Run it against the published site after each release.
  if (new URLSearchParams(location.search).has('sw')) {
    // Service worker and Cache Storage calls run outside the page, so the whole group goes through settle().
    await test('sw', () => settle((async () => {
      const reg = await navigator.serviceWorker.register('../sw.js', { scope: '../', updateViaCache: 'none' });
      const worker = reg.installing || reg.waiting || reg.active;
      await new Promise((resolve, reject) => {
        if (worker.state === 'activated') { resolve(); return; }
        worker.addEventListener('statechange', () => {
          if (worker.state === 'activated') resolve();
          else if (worker.state === 'redundant') reject(new Error('the service worker failed to install'));
        });
      });
      const name = 'blokflut-' + BF.VERSION;
      const names = await caches.keys();
      check('sw: cache named after the version', names.includes(name), names.join(', '));
      const cache = await caches.open(name);
      const missing = [];
      for (const a of await swAssets()) {
        const url = new URL('../' + (a === './' ? '' : a), location.href).href;
        if (!(await cache.match(url, { ignoreSearch: true }))) missing.push(a);
      }
      eq('sw: every file cached for offline use', missing, []);
      // The instruments' recordings have a cache of their own, filled as they are fetched. This page is a folder deeper
      // than the app, within the worker's reach, but it was loaded before the worker: a frame opened now is served by it.
      const sounds = 'blokflut-ses-' + BF.SOUND_EDITION;
      const had = names.includes(sounds);
      const frame = document.createElement('iframe');
      frame.src = '../manifest.webmanifest?sw';
      await new Promise((r) => { frame.onload = r; document.getElementById('frames').appendChild(frame); });
      const file = BF.voices.files('piano')[0];
      const got = await frame.contentWindow.fetch(new URL('../audio/' + file + '?e=' + BF.SOUND_EDITION, location.href).href);
      check('sw: a recording comes through', got.ok && (await got.arrayBuffer()).byteLength > 5000, String(got.status));
      const kept = await (await caches.open(sounds)).match(new URL('../audio/' + file + '?e=' + BF.SOUND_EDITION, location.href).href);
      check('sw: and is kept for offline use', !!kept, 'not in ' + sounds);
      frame.remove();
      if (!had) await caches.delete(sounds);
      await reg.unregister();
      await caches.delete(name);
      // Many rounds: virtual time makes each about a millisecond long, and the files of a published site take seconds.
    })(), 20000));
  }

  // ------------------------------------------------------------------ report
  const failed = results.filter((r) => !r.ok);
  const lines = results.map((r) => (r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.ok ? '' : '\n     ' + r.detail));
  lines.push('', failed.length ? `RESULT: FAIL (${failed.length} of ${results.length})` : `RESULT: PASS (${results.length} checks)`);
  document.getElementById('out').textContent = lines.join('\n');
  document.title = failed.length ? 'FAIL' : 'PASS';
})();
