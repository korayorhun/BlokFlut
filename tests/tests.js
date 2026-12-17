/*
 * BlokFlüt tests. Open tests/index.html through a local web server (see tests/run.ps1); the report is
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
  async function test(group, fn) {
    // Progress stays visible if a group never finishes (the runner then shows where it stopped).
    const failedSoFar = results.filter((r) => !r.ok).map((r) => 'FAIL ' + r.name + '\n     ' + r.detail);
    out.textContent = ['running… ' + group + ' (' + results.length + ' checks so far)'].concat(failedSoFar).join('\n');
    try { await fn(); } catch (e) { check(group + ': threw', false, e && e.stack || String(e)); }
  }
  const izmir = BF.library.songs.find((s) => s.id === 'izmir-marsi').abc;
  const noteMidis = (tl) => tl.events.filter((e) => e.kind === 'note').map((e) => e.midi);
  /** What the grace notes in front of every played note sound. */
  const graceMidis = (tl) => tl.events.filter((e) => e.kind === 'note')
    .map((e) => ((tl.tune.getElementFromChar(e.startChar) || {}).midiGraceNotePitches || []).map((p) => p.pitch));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /**
   * Awaits work done off the main thread (offline audio rendering). The headless runner uses virtual
   * time, which jumps to its end when no timer is pending; short timers plus a little real work per
   * round keep the page alive and give the other thread real time to finish.
   */
  async function settle(promise, rounds = 400) {
    let done = false;
    let value;
    let error;
    promise.then((v) => { done = true; value = v; }, (e) => { done = true; error = e; });
    for (let i = 0; !done; i++) {
      if (i >= rounds) throw new Error('settle: gave up waiting');
      let x = 0;
      for (let k = 0; k < 3e5; k++) x += Math.sqrt(k);
      await wait(x < 0 ? 1 : 5);
    }
    if (error) throw error;
    return value;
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

  // Every built-in song, not only İzmir: a new march must fit the recorder once the app picks its octave,
  // draw the notes it plays, name every written note and survive transposing.
  await test('library', () => {
    const paper = document.createElement('div');
    document.body.appendChild(paper);
    for (const song of BF.library.songs) {
      const base = BF.score.parse(song.abc);
      const midis = noteMidis(base);
      const p = BF.score.prepare(song.abc, {});
      const played = midis.map((m) => m + p.shift);
      check('library: ' + song.id + ' has notes', midis.length > 0, 'none');
      check('library: ' + song.id + ' fits the alto recorder', played.every((m) => N.fingering(m)), JSON.stringify(p.range));
      const tl = BF.score.render(paper, p.text, { width: 900 });
      eq('library: ' + song.id + ' drawn as parsed', noteMidis(tl), played);
      const written = new Set(tl.events.filter((e) => e.kind === 'note').map((e) => e.startChar)).size;
      eq('library: ' + song.id + ' every written note named', paper.querySelectorAll('.abcjs-annotation').length, written);
      const edge = paper.querySelector('svg').viewBox.baseVal.width;
      const cut = [...paper.querySelectorAll('.abcjs-annotation, .abcjs-lyric')].map((x) => x.getBBox()).filter((b) => b.width && b.x + b.width > edge);
      eq('library: ' + song.id + ' no name or syllable cut off at the right edge', cut.map((b) => Math.round(b.x + b.width - edge)), []);
      eq('library: ' + song.id + ' no slur through a name', struckNames(paper), []);
      const up = BF.score.prepare(song.abc, { transpose: 2, autoOctave: false, names: false });
      const upTl = BF.score.parse(up.text);
      eq('library: ' + song.id + ' keeps its notes a tone up', noteMidis(upTl), midis.map((m) => m + 2));
      eq('library: ' + song.id + ' keeps its grace notes a tone up', graceMidis(upTl), graceMidis(base).map((x) => x.map((m) => m + 2)));
    }
    paper.remove();
  });

  // ------------------------------------------------------------------ player (fake clock)
  class FakeEngine {
    constructor() { this.t = 0; this.notes = []; this.clicks = []; }
    now() { return this.t; }
    latency() { return 0; }
    playNote(midi, when, dur) { const v = { midi, start: when, dur }; this.notes.push(v); return v; }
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

    eq('beats: pickup counted from the bar line', beats.map((b) => [b.w, b.accent]), [[0, false], [0.25, true], [0.5, false], [0.75, false], [1, true], [1.25, false], [1.5, false]]);
  });

  // ------------------------------------------------------------------ flow view (what it draws, not how it looks)
  await test('flow', () => {
    // E5 covers thumb and 1, D5 adds 2 and 3, then a rest, then A5 with the thumb pinched; the last two are tied.
    const tl = BF.score.parse('X:1\nM:4/4\nL:1/4\nQ:1/4=120\nK:C\ne d z a- | a ^f2 z |]\n');
    const bars = BF.flow.noteBars(tl.events);
    eq('flow: one bar per note, a tie is one bar', bars.map((b) => [b.name, b.w0, b.w1]), [['Mi', 0, 0.25], ['Re', 0.25, 0.5], ['La', 0.75, 1.25], ['Fa♯', 1.25, 1.75]]);
    eq('flow: sharps and flats are marked', bars.map((b) => b.altered), [false, false, false, true]);
    const lanes = BF.flow.fingerBars(bars);
    eq('flow: a finger that stays down makes one bar', lanes[1].map((b) => [b.w0, b.w1]), [[0, 0.5], [0.75, 1.75]]);
    eq('flow: a rest or a pinched thumb starts a new bar', lanes[0].map((b) => [b.w0, b.w1, b.half]), [[0, 0.5, false], [0.75, 1.25, true]]);
    eq('flow: open holes have no bar', lanes[7], []);
    const px = BF.flow.scaleFor(bars, 900, 2000);
    check('flow: 2.5 to 7 seconds fit ahead of the line', px * 0.5 * 2.5 <= 900 + 1e-6 && px * 0.5 * 7 >= 900 - 1e-6, String(px));
    const crowded = BF.score.parse('X:1\nM:4/4\nL:1/16\nQ:1/4=60\nK:C\ncdef cdef cdef cdef|]\n');
    near('flow: short notes are wide enough for a name', BF.flow.scaleFor(BF.flow.noteBars(crowded.events), 900, crowded.info.msPerWhole) / 16, 44, 1e-6);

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

  // ------------------------------------------------------------------ the flow's recorder: rings for the next fingering
  await test('recorder cues', () => {
    const paper = document.getElementById('paper');
    const plainBox = document.createElement('div');
    paper.appendChild(plainBox);
    BF.recorder.create(plainBox, {}).setFingering(N.fingering(72), { cue: N.fingering(74) });
    eq('cues: a recorder made without them has no rings', plainBox.querySelectorAll('.rec-cue, .rec-cue-case').length, 0);
    const box = document.createElement('div');
    paper.appendChild(box);
    const rec = BF.recorder.create(box, { cues: true });
    // hole:part:look for every ring on show, in hole order.
    const look = (c) => ['down', 'up', 'half'].find((k) => c.classList.contains('cue-' + k));
    const rings = () => [...box.querySelectorAll('.rec-cue.show')].map((c) =>
      c.closest('.rec-hole').getAttribute('data-hole') + ':' + c.getAttribute('data-part') + ':' + look(c));
    const F = (m) => N.fingering(m);
    rec.setFingering(F(72), { cue: F(74) });
    eq('cues: Do5 to Re5 lifts the finger from hole 3', rings(), ['3:single:up']);
    rec.setFingering(F(74), { cue: F(72) });
    eq('cues: Re5 to Do5 puts it down', rings(), ['3:single:down']);
    rec.setFingering(F(80), { cue: F(81) });
    eq('cues: Sol♯5 to La5 pinches the thumb, covers hole 1 and opens both circles of hole 6', rings(), ['0:single:half', '1:single:down', '6:both:up']);
    eq('cues: the thumb ring has a wooden case', box.querySelectorAll('.rec-cue-case.show').length, 1);
    rec.setFingering(F(81), { cue: F(80) });
    eq('cues: and back', rings(), ['0:single:up', '1:single:up', '6:both:down']);
    rec.setFingering(F(77), { cue: F(84) });
    eq('cues: a covered thumb that pinches gets the pinch ring', rings(), ['0:single:half', '1:single:down', '3:single:down']);
    rec.setFingering(F(66), { cue: F(67) });
    eq('cues: half a double hole is its big circle', rings(), ['7:big:up']);
    rec.setFingering(F(65), { cue: F(66) });
    eq('cues: or its small one', rings(), ['7:small:up']);
    rec.setFingering(F(72), { cue: F(72) });
    eq('cues: the same fingering has no rings', rings(), []);
    rec.setFingering(F(72), { ghost: true, cue: F(74) });
    eq('cues: a faint (coming) fingering has no rings', rings(), []);
    rec.setFingering(null, { cue: F(74) });
    eq('cues: no fingering, no rings', rings(), []);
    rec.setFingering(F(72));
    rec.setCue(F(74));
    eq('cues: setCue rings against the fingering on show', rings(), ['3:single:up']);
    rec.setOrientation('horizontal');
    eq('cues: kept when the drawing turns', rings(), ['3:single:up']);
    rec.setCue(null);
    eq('cues: and cleared', rings(), []);
    // The thumb's number moves out of the way of its ring (and the ring's wooden band), in both drawings.
    const thumbClear = () => {
      const num = box.querySelector('.rec-hole[data-hole="0"] .rec-num');
      const ring = box.querySelector('.rec-hole[data-hole="0"] .rec-cue');
      const gap = Math.hypot(num.getAttribute('x') - ring.getAttribute('cx'), num.getAttribute('y') - ring.getAttribute('cy')) - ring.getAttribute('r');
      return gap > 8 ? 'clear' : gap.toFixed(1);
    };
    eq('cues: the thumb number clears its ring (lying)', thumbClear(), 'clear');
    rec.setOrientation('vertical');
    eq('cues: the thumb number clears its ring (upright)', thumbClear(), 'clear');
    // EXTENT tells views where the drawing lies in its viewBox: every shape (rings included) lies inside it, and
    // so does every label, taken as its font size across and its length along (its letters, not its line box).
    // Lying, the drawing runs past the viewBox on purpose (the beak is cut off), so only its height counts.
    const outside = (E, across) => {
      const bad = [];
      for (const el of box.querySelectorAll('svg path, svg circle, svg rect, svg line, svg text')) {
        if (el.closest('defs')) continue;
        let r;
        if (el.tagName === 'text') {
          const x = +el.getAttribute('x');
          const y = +el.getAttribute('y');
          const half = parseFloat(getComputedStyle(el).fontSize) / 2;
          const len = el.getComputedTextLength() / 2;
          r = el.hasAttribute('transform') ? [x - half, y - len, x + half, y + len] : [x - len, y - half, x + len, y + half];
        } else {
          const b = el.getBBox();
          r = [b.x, b.y, b.x + b.width, b.y + b.height];
        }
        if ((across && (r[0] < E.left - 1 || r[2] > E.right + 1)) || r[1] < E.top - 1 || r[3] > E.bottom + 1) bad.push(el.getAttribute('class') + ' ' + r.map(Math.round));
      }
      return bad;
    };
    eq('cues: the upright drawing lies within its EXTENT', outside(BF.recorder.EXTENT.vertical, true), []);
    rec.setOrientation('horizontal');
    eq('cues: the lying drawing lies within its EXTENT', outside(BF.recorder.EXTENT.horizontal, false), []);
    plainBox.remove();
    box.remove();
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

  function loadFrame(src, width, height) {
    return new Promise((resolve, reject) => {
      const f = document.createElement('iframe');
      f.width = width;
      f.height = height;
      f.src = src;
      const timer = setTimeout(() => reject(new Error('frame timeout: ' + src)), 15000);
      f.onload = () => { clearTimeout(timer); resolve(f); };
      document.getElementById('frames').appendChild(f);
    });
  }

  await test('app', async () => {
    const f = await loadFrame('../index.html?test#/izmir-marsi', 1280, 800);
    await wait(300);
    const w = f.contentWindow;
    const d = f.contentDocument;
    const app = w.BF.app;
    check('app: started', !!app, 'no BF.app');
    eq('app: no script errors', w.__bfErrors, []);
    eq('app: songs listed', d.querySelectorAll('#songSelect optgroup:not([label="Dinleyerek çalış"]) option').length, BF.library.songs.length);
    eq('app: İzmir opened', [app.state.song.id, d.getElementById('songTitle').textContent], ['izmir-marsi', 'İzmir Marşı']);
    eq('app: score drawn with names', d.querySelectorAll('#score .abcjs-annotation').length, 455);
    check('app: no tip for a march', d.getElementById('songTip').hidden, d.getElementById('songTip').textContent);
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
    eq('app: the note on the line is the current note', app.flow.active && app.flow.active.index, app.state.cursor);
    const pointer = (type, x, y) => {
      const r = canvas.getBoundingClientRect();
      canvas.dispatchEvent(new w.PointerEvent(type, { pointerId: 1, clientX: r.left + x, clientY: r.top + y, bubbles: true }));
    };
    const ahead = app.flow.hits.find((x) => x.index > app.state.cursor + 1);
    pointer('pointerdown', ahead.x0 + 4, ahead.y);
    pointer('pointerup', ahead.x0 + 4, ahead.y);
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

    // When the recorder rings the coming fingering, and what the first frames of a start show. Frames and
    // the audio clock are simulated as above; the times come from the song.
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
        check('flow rings: the song has the notes these checks need', slow && fast && rest, JSON.stringify([!!slow, !!fast, !!rest]));

        // A long note: a pulse and no ring at its onset; the next fingering rings from 0.6 s before it is due.
        let t0 = playFrom(slow[0]);
        until(t0 + 0.05);
        eq('flow rings: none just after the onset', [flow.active && flow.active.index, flow.recCue, flow.pulseIndex], [slow[0].index, null, slow[0].index]);
        until(t0 + Math.max(0.1, sec(slow[0]) - 0.6) + 0.06);
        check('flow rings: the next fingering rings before it is due', flow.recCue === slow[1].fingering && !flow.recGhost, JSON.stringify([flow.recShown, flow.recCue]));

        // A fast note: a ring would only flash, so there is none, nor a pulse.
        t0 = playFrom(fast[0]);
        let rang = false;
        let pulsed = false;
        while (eng.t < t0 + sec(fast[0]) - 0.02) {
          vsync(1);
          if (flow.recCue) rang = true;
          if (flow.pulseIndex === fast[0].index) pulsed = true;
        }
        eq('flow rings: none in a fast run (' + sec(fast[0]).toFixed(2) + ' s), and no pulse', [rang, pulsed], [false, false]);

        // Into a rest: the coming fingering, faint, without rings.
        t0 = playFrom(rest[0]);
        until(t0 + sec(rest[0]) + Math.min(0.1, (rest[1].w0 - rest[0].w1) * spw / 2));
        eq('flow rings: in a rest the coming fingering is faint and has none', [flow.recGhost, flow.recShown === rest[1].fingering, flow.recCue], [true, true, null]);

        // Paused on a note: the rings to the next one stand.
        t0 = playFrom(slow[0]);
        until(t0 + 0.2);
        P.pause();
        vsync(30);
        check('flow rings: paused, the rings to the next note stand', flow.active === slow[0] && flow.recCue === slow[1].fingering && !flow.recGhost,
          JSON.stringify([flow.active && flow.active.index, flow.recCue]));

        // Playing on without a count-in (a resume, a tap): the short lead before the first note is no count, so
        // the note stays on the line with its fingering, from the first frame.
        P.play({ countIn: false });
        const seen = [];
        for (let k = 0; k < 6; k++) {
          vsync(1);
          seen.push([flow.active && flow.active.index, flow.recGhost, flow.countShown]);
        }
        check('flow: playing on without a count-in keeps the note on the line', seen.every((x) => x[0] === slow[0].index && !x[1] && !x[2]), JSON.stringify(seen));
        P.pause();
        vsync(30);
        // With a count-in, the line counts and the recorder shows the first fingering faintly.
        P.play();
        vsync(12);
        eq('flow: a count-in numbers the line', [flow.countShown > 0, flow.recGhost, flow.active], [true, true, null]);
        P.pause();
        vsync(30);

        // Played on, a note that a rest follows gets no rings: in the rest the coming fingering shows faintly.
        // The note is one that rings would otherwise reach for 0.3 s or more before the rest.
        const beforeRest = pairs.find((x) => x[1].w0 - x[0].w1 > 1e-6 && changes(x) &&
          sec(x[0]) - Math.max(0.2, (x[1].w0 - x[0].w0) * spw - 0.6) >= 0.3);
        check('flow rings: the song has a long note before a rest', !!beforeRest, 'none found');
        if (beforeRest) {
          t0 = playFrom(beforeRest[0]);
          let rang = false;
          while (eng.t < t0 + sec(beforeRest[0]) - 0.02) {
            vsync(1);
            if (flow.recCue) rang = true;
          }
          eq('flow rings: none during a note that a rest follows (' + sec(beforeRest[0]).toFixed(2) + ' s)', rang, false);
          P.pause();
          vsync(30);
        }

        // Notes that follow each other without a rest (Ordunun Duası at 70 %: eighths of 0.44 s, quarters of
        // 0.89 s): the rings never blink. Each set stays on at least 0.3 s, and between two sets they stay off
        // at least 0.2 s (with 0.1 s they blinked at every eighth). Frames are sampled every 1/60 s.
        app.openSong('ordunun-duasi');
        app.setSpeedPct(70);
        P.seek(flow.bars[0].index);
        vsync(30);
        P.play({ countIn: false });
        const shows = [];
        let ringFrom = -1;
        const runEnd = eng.t + 20;
        while (eng.t < runEnd && P.playing) {
          vsync(1);
          const on = !!flow.recCue;
          if (on && ringFrom < 0) ringFrom = eng.t;
          else if (!on && ringFrom >= 0) { shows.push([ringFrom, eng.t]); ringFrom = -1; }
        }
        P.pause();
        vsync(30);
        const frame = 1 / 60 + 1e-6;
        const shortestOn = Math.min(...shows.map((s) => s[1] - s[0]));
        const shortestOff = Math.min(...shows.slice(1).map((s, k) => s[0] - shows[k][1]));
        check('flow rings: they never blink in a run (' + shows.length + ' sets in 20 s)', shows.length >= 3 && shortestOn >= 0.3 - frame && shortestOff >= 0.2 - frame,
          JSON.stringify({ sets: shows.length, shortestOn: +shortestOn.toFixed(3), shortestOff: +shortestOff.toFixed(3) }));

        // The rings fade in and out (app.css), also where the system asks for reduced motion: Windows asks for
        // it in every remote desktop session, and without the fade the rings blink.
        const cueEl = flow.recBox.querySelector('.rec-cue');
        const reducedCue = [];
        for (const sheet of w.document.styleSheets) {
          for (const rule of sheet.cssRules) {
            if (!rule.media || !/prefers-reduced-motion/.test(rule.media.mediaText)) continue;
            for (const inner of rule.cssRules) if (/\.rec-cue/.test(inner.selectorText || '')) reducedCue.push(inner.selectorText);
          }
        }
        eq('flow rings: they fade, also with reduced motion', [cueEl && w.getComputedStyle(cueEl).transitionDuration, reducedCue], ['0.12s', []]);
        app.openSong('izmir-marsi');
      } finally {
        if (P.playing) P.pause();
        if (app.state.song.id !== 'izmir-marsi') app.openSong('izmir-marsi');
        P.setEngine(saved.engine);
        P.autoTick = saved.autoTick;
        P.countIn = saved.countIn;
        flow.effects = saved.effects;
        app.setSpeedPct(saved.speed);
        w.requestAnimationFrame = realRaf;
        w.cancelAnimationFrame = realCaf;
      }
    }

    // Every stage: the lane and the whole recorder inside the view, the recorder clear of the lane. A short
    // landscape screen (a phone on its side) gives the flow the song heading's height: the heading steps aside,
    // its view switch shows in the top bar, and the recorder lying under the lane is large enough to read.
    const shown = (sel) => { const e = d.querySelector(sel); return !!e && e.getClientRects().length > 0; };
    for (const [fw, fh] of [[740, 300], [640, 360], [667, 320], [360, 640], [1366, 657], [1280, 593]]) {
      f.width = fw;
      f.height = fh;
      const fl = app.flow;
      await wait(150);
      // The flow lays itself out when its resize observer reports the new size. Chrome skips rendering updates,
      // and with them resize observers, for a frame scrolled off the test page, so the test takes that step itself.
      fl._resize();
      const L = fl.L;
      const W = fl.box.clientWidth;
      const H = fl.box.clientHeight;
      const r = L.rec;
      const inside = L.cy >= -0.5 && L.cy + L.bandH <= H + 0.5 && r.left >= -0.5 && r.right <= W + 0.5 && r.top >= -0.5 && r.bottom <= H + 0.5;
      const clear = L.mode === 'side' ? r.right <= L.cx + L.lineX : r.top >= L.cy + L.bandH - 0.5;
      check('flow layout ' + fw + '×' + fh + ': lane and recorder inside the view', W > 0 && inside && clear,
        JSON.stringify({ mode: L.mode, W, H, laidOutFor: [fl.width, fl.height], cy: L.cy, band: L.bandH, rec: [r.left, r.top, r.right, r.bottom].map(Math.round), scale: +L.scale.toFixed(2) }));
      // What the browser drew: the lowest shape of the recorder (within its own box, which clips it) is in the view.
      const svgBox = fl.recBox.querySelector('svg').getBoundingClientRect();
      let drawn = -Infinity;
      for (const el of fl.recBox.querySelectorAll('svg path, svg circle, svg rect, svg line, svg text')) {
        if (el.closest('defs')) continue;
        const b = el.getBoundingClientRect();
        if (b.width || b.height) drawn = Math.max(drawn, Math.min(b.bottom, svgBox.bottom));
      }
      const viewBottom = fl.box.getBoundingClientRect().top + fl.box.clientTop + H;
      check('flow layout ' + fw + '×' + fh + ': the drawing ends within the view', drawn <= viewBottom + 0.5, (drawn - viewBottom).toFixed(1) + ' px below');
      if (fw > fh && fh <= 500) {
        check('flow layout ' + fw + '×' + fh + ': the heading steps aside and its switch is in the top bar',
          !shown('.score-head') && shown('.seg-top') && d.querySelector('.seg-top input[value="flow"]').checked, JSON.stringify([shown('.score-head'), shown('.seg-top')]));
        check('flow layout ' + fw + '×' + fh + ': the lying recorder is large enough to read', L.mode === 'lie' && L.scale >= 0.55, L.mode + ' ' + L.scale.toFixed(2));
      }
    }
    // The score view on the same short screen keeps its heading with the switch, and the top bar has no copy.
    f.width = 740;
    f.height = 300;
    await wait(150);
    app.setView('score');
    check('app: a short screen keeps the score view\'s heading and switch', shown('.score-head') && shown('#viewSeg') && !shown('.seg-top') &&
      d.querySelector('#viewSeg input[value="score"]').checked, JSON.stringify([shown('.score-head'), shown('#viewSeg'), shown('.seg-top')]));
    f.width = 1280;
    f.height = 800;
    await wait(300);
    app.setView('score');
    check('app: back to the score', d.getElementById('flow').hidden && !d.querySelector('.score-panel').classList.contains('is-flow'), 'flow still open');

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
      await reg.unregister();
      await caches.delete(name);
    })(), 3000));
  }

  // ------------------------------------------------------------------ report
  const failed = results.filter((r) => !r.ok);
  const lines = results.map((r) => (r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.ok ? '' : '\n     ' + r.detail));
  lines.push('', failed.length ? `RESULT: FAIL (${failed.length} of ${results.length})` : `RESULT: PASS (${results.length} checks)`);
  document.getElementById('out').textContent = lines.join('\n');
  document.title = failed.length ? 'FAIL' : 'PASS';
})();
