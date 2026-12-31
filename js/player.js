/*
 * Nota Akışı — transport: plays the timeline, keeps the beat and reports which note is sounding.
 *
 * Musical time is kept in whole notes ("W"), independent of the tempo written in the score:
 * seconds = W × msPerWhole / 1000 / speed. Notes and metronome ticks are scheduled LOOKAHEAD seconds
 * ahead on the audio clock by a 25 ms timer (timers jitter, the audio clock does not). A tempo change
 * re-anchors the W→time mapping at "now" and re-schedules only what has not started yet.
 * The UI never reads the timer: frame() drains a queue of (audio time, what happens) entries on
 * animation frames, shifted by the output latency, so the highlight moves when the note is heard.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const LOOKAHEAD = 0.16;
  const TICK_MS = 25;
  const EPS = 1e-6;
  // The share of its length a note sounds for, unless the instrument has its own (Player.articulation).
  const ARTICULATION = 0.9;
  const MIN_SPEED = 0.3;
  const MAX_SPEED = 1.5;
  // How loud a note is beside others that start with it: a chord as a whole may be louder than one note, but not by as
  // much as it has notes; and the left hand (or the bass) stays under the melody.
  const CHORD = -0.35;
  const UNDER = 0.8;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /**
   * Where the beats of one measure fall. They are `beatW` apart unless `uneven` ({ at, barW }, see BF.score) places
   * them, as in 2+2+2+3/8. A pickup measure is the end of a bar: its beats count backwards from the bar line.
   */
  function beatsOf(m, beatW, uneven, pickup) {
    const beats = [];
    if (m.endW - m.startW <= EPS || beatW <= EPS) return beats;
    if (uneven) {
      const bar = pickup ? m.endW - uneven.barW : m.startW;
      uneven.at.forEach((at, k) => {
        const w = bar + at;
        if (w > m.startW - EPS && w < m.endW - EPS) beats.push({ w, accent: k === 0 });
      });
    } else if (pickup) {
      for (let k = 1; m.endW - k * beatW > m.startW - EPS; k++) beats.push({ w: m.endW - k * beatW, accent: false });
    } else {
      for (let k = 0; m.startW + k * beatW < m.endW - EPS; k++) beats.push({ w: m.startW + k * beatW, accent: k === 0 });
    }
    return beats;
  }

  /** The beats of a whole tune; a measure in another meter than the first has a `beatW` of its own. */
  function buildBeats(measures, beatW, pickupW, uneven) {
    const isPickup = (m, i) => i === 0 && pickupW > EPS && Math.abs(m.endW - m.startW - pickupW) < 1e-3;
    return measures.flatMap((m, i) => beatsOf(m, m.beatW || beatW, uneven, isPickup(m, i))).sort((a, b) => a.w - b.w);
  }

  class Player {
    constructor(hooks) {
      this.hooks = Object.assign({ onEvent() {}, onCount() {}, onState() {}, onLoop() {} }, hooks);
      this.engine = null;
      this.autoTick = true;
      // What to add to a written pitch for the one that sounds (BF.instruments), and the share of its length it sounds.
      this.concert = 0;
      this.articulation = ARTICULATION;
      this.events = [];
      this.notes = [];
      this.measures = [];
      this.beats = [];
      this.endW = 0;
      this.msPerWhole = 2000;
      this.beatW = 0.25;
      this.beatsPerMeasure = 4;
      this.uneven = null;
      this.speed = 1;
      this.metronome = false;
      this.countIn = true;
      // Whether the current play began with a count-in bar. Every start also has a short scheduling lead,
      // which heard() reports as counting too; views tell the two apart with this.
      this.withCountIn = false;
      this.loop = { on: false, from: 1, to: 1, accel: false };
      this.loopCount = 0;
      // How many times play() has started, so that a view can tell a new start from the same one going on
      // without having watched it begin (BF.flow keeps a loop's lead-in for the start that played into it).
      this.starts = 0;
      this.pos = 0;
      this.cursor = -1;
      this.playing = false;
      this._timer = null;
      this._anchors = [];
      this._queue = [];
      this._nextEv = 0;
      this._nextBeat = 0;
      this._segEnd = 0;
      this._ended = false;
    }

    setEngine(engine) { this.engine = engine; }

    /**
     * Loads a timeline from BF.score: { events, measures, endW, beatW, beatsPerMeasure, pickupW } plus
     * msPerWhole (the score tempo at 100 %).
     */
    load(tl, msPerWhole) {
      if (this.playing) this.pause();
      this.events = tl.events;
      this.notes = tl.events.filter((e) => e.kind === 'note').map((e) => e.index);
      this.measures = tl.measures;
      this.endW = tl.endW;
      this.msPerWhole = msPerWhole;
      this.beatW = tl.beatW;
      this.beatsPerMeasure = tl.beatsPerMeasure;
      this.uneven = tl.uneven;
      this.beats = buildBeats(tl.measures, tl.beatW, tl.pickupW, tl.uneven);
      this.pos = 0;
      this.cursor = -1;
    }

    /** The bar that is counted before the music starts at a position, in the meter of that place: how long it is, and its beats. */
    countBar(w) {
      const m = this.measures.find((x) => w < x.endW - EPS) || {};
      const beatW = m.beatW || this.beatW;
      const barW = this.uneven ? this.uneven.barW : m.barW || Math.max(1, this.beatsPerMeasure) * this.beatW;
      return { barW, beats: beatsOf({ startW: 0, endW: barW }, beatW, this.uneven) };
    }

    _spw(speed) { return this.msPerWhole / 1000 / (speed || this.speed); }

    /**
     * Sounds everything that starts at an event, at time t. `lengthOf(durW)` gives the seconds a note of that length
     * lasts here. A pitch that two voices share is one key or string: it sounds once, for the longer of the two.
     */
    _sound(e, t, lengthOf) {
      const eng = this.engine;
      if (!e.notes || e.notes.length === 1) {
        eng.playNote(e.midi + this.concert, t, lengthOf(e.durW) * this.articulation);
        return;
      }
      const level = Math.pow(e.notes.length, CHORD);
      const lead = Math.min(...e.notes.map((n) => n.part));
      for (const n of e.notes) {
        const same = e.notes.filter((x) => x.midi === n.midi);
        if (same[0] !== n) continue;
        const durW = Math.max(...same.map((x) => x.durW));
        eng.playNote(n.midi + this.concert, t, lengthOf(durW) * this.articulation, { level: level * (n.part > lead ? UNDER : 1) });
      }
    }

    loopRange() {
      const ms = this.measures;
      if (!ms.length) return [0, this.endW];
      const from = clamp(Math.round(this.loop.from) || 1, 1, ms.length);
      const to = clamp(Math.round(this.loop.to) || from, from, ms.length);
      return [ms[from - 1].startW, ms[to - 1].endW];
    }

    _firstEventAt(w) {
      const ev = this.events;
      let lo = 0;
      let hi = ev.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (ev[mid].startW < w - EPS) lo = mid + 1; else hi = mid;
      }
      return lo;
    }

    _firstBeatAt(w) {
      let i = 0;
      while (i < this.beats.length && this.beats[i].w < w - EPS) i++;
      return i;
    }

    /** Index of the event sounding at W (the last one starting at or before it). */
    eventAt(w) {
      const i = this._firstEventAt(w + 2 * EPS) - 1;
      return Math.max(0, i);
    }

    measureAt(w) {
      const ms = this.measures;
      for (let i = ms.length - 1; i >= 0; i--) if (ms[i].startW <= w + EPS) return i + 1;
      return 1;
    }

    play(options) {
      const o = options || {};
      if (this.playing || !this.events.length || !this.engine) return;
      let startW = this.pos;
      if (startW >= this.endW - EPS) startW = 0;
      if (this.loop.on) {
        const [a, b] = this.loopRange();
        if (startW < a - EPS || startW >= b - EPS) startW = a;
      }
      this.pos = startW;
      this._segEnd = this.loop.on ? this.loopRange()[1] : this.endW;
      const eng = this.engine;
      let t0 = eng.now() + 0.08;
      this._queue = [];
      this.withCountIn = this.countIn && o.countIn !== false;
      if (this.withCountIn) {
        const { barW, beats: bar } = this.countBar(startW);
        bar.forEach((b, k) => {
          const t = t0 + b.w * this._spw();
          eng.click(t, b.accent);
          this._queue.push({ t, count: bar.length - k });
        });
        t0 += barW * this._spw();
      }
      this._anchors = [{ t: t0, w: startW, speed: this.speed }];
      this._nextEv = this._firstEventAt(startW);
      this._nextBeat = this._firstBeatAt(startW);
      this._ended = false;
      this.loopCount = 0;
      this.starts++;
      this.playing = true;
      this.hooks.onState('playing');
      this.tick();
      if (this.autoTick) this._timer = setInterval(() => this.tick(), TICK_MS);
    }

    /** Scheduler step; called by the timer (or by tests with a fake clock). */
    tick() {
      if (!this.playing) return;
      const eng = this.engine;
      const horizon = eng.now() + LOOKAHEAD;
      for (let guard = 0; guard < 16; guard++) {
        const a = this._anchors[this._anchors.length - 1];
        const spw = this._spw(a.speed);
        const timeOf = (w) => a.t + (w - a.w) * spw;
        const segEnd = this._segEnd;
        while (this._nextEv < this.events.length) {
          const e = this.events[this._nextEv];
          if (e.startW >= segEnd - EPS) break;
          const t = timeOf(e.startW);
          if (t >= horizon) break;
          if (e.kind === 'note') this._sound(e, t, (durW) => Math.min(durW, segEnd - e.startW) * spw);
          this._queue.push({ t, index: this._nextEv });
          this._nextEv++;
        }
        while (this._nextBeat < this.beats.length) {
          const b = this.beats[this._nextBeat];
          if (b.w >= segEnd - EPS) break;
          const t = timeOf(b.w);
          if (t >= horizon) break;
          if (this.metronome) eng.click(t, b.accent);
          this._nextBeat++;
        }
        const segmentDone = this._nextEv >= this.events.length || this.events[this._nextEv].startW >= segEnd - EPS;
        const tEnd = timeOf(segEnd);
        if (!segmentDone || tEnd >= horizon) break;
        if (this.loop.on) {
          const [la, lb] = this.loopRange();
          let speed = a.speed;
          if (this.loop.accel && speed < 1 - EPS) speed = Math.min(1, Math.round((speed + 0.05) * 100) / 100);
          this._anchors.push({ t: tEnd, w: la, speed });
          this._segEnd = lb;
          this._nextEv = this._firstEventAt(la);
          this._nextBeat = this._firstBeatAt(la);
          this._queue.push({ t: tEnd, wrap: true, speed });
          continue;
        }
        if (!this._ended) {
          this._ended = true;
          this._queue.push({ t: tEnd, end: true });
        }
        break;
      }
      // Anchors older than the newest one already in effect are not needed any more.
      const now = eng.now() - eng.latency();
      while (this._anchors.length > 1 && this._anchors[1].t <= now) this._anchors.shift();
    }

    /** Applies everything that has become audible; call on animation frames. */
    frame() {
      if (!this.engine || !this._queue.length) return;
      const heard = this.engine.now() - this.engine.latency();
      while (this._queue.length && this._queue[0].t <= heard) {
        const q = this._queue.shift();
        if (q.count != null) this.hooks.onCount(q.count);
        else if (q.wrap) {
          this.speed = q.speed;
          this.loopCount++;
          this.hooks.onLoop(q.speed, this.loopCount);
        } else if (q.end) {
          this._finish();
          return;
        } else {
          this.cursor = q.index;
          this.hooks.onEvent(q.index);
        }
      }
    }

    _stopTimer() {
      if (this._timer) clearInterval(this._timer);
      this._timer = null;
    }

    _posAt(t) {
      let a = this._anchors[0];
      for (const x of this._anchors) if (x.t <= t) a = x;
      return Math.max(a.w, a.w + (t - a.t) / this._spw(a.speed));
    }

    /**
     * What is audible right now, for views that move smoothly: the musical position, its rate (W per
     * second) and whether the music has yet to start (count-in, or the short lead of any start). Until then
     * the position lies before startW and closes in on it at the playing speed. A view that asks on every
     * frame passes `out`, which is filled in and returned instead of a new object.
     */
    heard(out) {
      const o = out || {};
      if (!this.playing || !this._anchors.length) {
        o.w = this.pos;
        o.rate = 0;
        o.counting = false;
        o.startW = this.pos;
        return o;
      }
      const t = this.engine.now() - this.engine.latency();
      const first = this._anchors[0];
      let a = first;
      for (let i = 1; i < this._anchors.length; i++) if (this._anchors[i].t <= t) a = this._anchors[i];
      const rate = 1 / this._spw(a.speed);
      o.w = a.w + (t - a.t) * rate;
      o.rate = rate;
      o.counting = t < first.t;
      o.startW = first.w;
      return o;
    }

    _inCountIn(t) {
      return this._anchors.length > 0 && this._anchors[0].t > t && this._queue.some((q) => q.count != null);
    }

    pause() {
      if (!this.playing) return;
      const eng = this.engine;
      const now = eng.now();
      this._stopTimer();
      eng.cancelFrom(now);
      eng.releaseAll(now);
      // Resume from the start of the note on screen, so the phrase restarts cleanly.
      if (!this._inCountIn(now - eng.latency()) && this.cursor >= 0 && this.events[this.cursor]) {
        this.pos = this.events[this.cursor].startW;
      }
      this._queue = [];
      this._anchors = [];
      this.playing = false;
      this.hooks.onState('paused');
    }

    _finish() {
      this._stopTimer();
      this._queue = [];
      this._anchors = [];
      this.playing = false;
      this.pos = this.loop.on ? this.loopRange()[0] : 0;
      this.cursor = -1;
      this.hooks.onState('ended');
    }

    toggle() {
      if (this.playing) this.pause(); else this.play();
    }

    /** Back to the beginning (or to the loop start); keeps playing if it was playing. */
    rewind() {
      const was = this.playing;
      if (was) this.pause();
      this.pos = this.loop.on ? this.loopRange()[0] : 0;
      this.cursor = -1;
      this.hooks.onEvent(-1);
      if (was) this.play();
    }

    /** Jumps to an event; keeps playing (without count-in) if it was playing. */
    seek(index) {
      if (!this.events.length) return;
      const i = clamp(index, 0, this.events.length - 1);
      const was = this.playing;
      if (was) this.pause();
      this.pos = this.events[i].startW;
      this.cursor = i;
      this.hooks.onEvent(i);
      if (was) this.play({ countIn: false });
    }

    /**
     * Moves to the previous/next note (rests and tied continuations are skipped) and plays it,
     * unless options.silent. Returns the new event index or -1.
     */
    step(dir, options) {
      if (this.playing) this.pause();
      const notes = this.notes;
      if (!notes.length) return -1;
      const ref = this.cursor >= 0 ? this.cursor : this._firstEventAt(this.pos) - 0.5;
      let k;
      if (dir > 0) {
        k = notes.findIndex((i) => i > ref);
        if (k < 0) k = notes.length - 1;
      } else {
        k = 0;
        for (let j = notes.length - 1; j >= 0; j--) if (notes[j] < ref) { k = j; break; }
      }
      const idx = notes[k];
      this.cursor = idx;
      this.pos = this.events[idx].startW;
      this.hooks.onEvent(idx);
      if (!(options && options.silent)) this.sound(idx);
      return idx;
    }

    /** Plays what starts at one event right now at the current speed (capped at two seconds). */
    sound(index) {
      const e = this.events[index];
      if (!e || e.kind !== 'note' || !this.engine) return;
      this._sound(e, this.engine.now() + 0.02, (durW) => Math.min(durW * this._spw(), 2));
    }

    setSpeed(s) {
      s = clamp(Math.round(s * 100) / 100, MIN_SPEED, MAX_SPEED);
      if (Math.abs(s - this.speed) < EPS) return;
      this.speed = s;
      if (this.playing) this._replan();
    }

    setMetronome(on) {
      this.metronome = !!on;
    }

    setLoop(cfg) {
      Object.assign(this.loop, cfg);
      if (this.playing) this._replan();
    }

    /** Re-anchors a running playback after the tempo or the loop changed. */
    _replan() {
      const eng = this.engine;
      const tc = eng.now() + 0.005;
      if (this._inCountIn(tc)) {
        // Still counting in: start the count again at the new tempo.
        const keep = this.pos;
        this.pause();
        this.pos = keep;
        this.play();
        return;
      }
      let w = this._posAt(tc);
      if (this.loop.on) {
        const [a, b] = this.loopRange();
        if (w >= b - EPS) w = a;
        this._segEnd = b;
      } else {
        this._segEnd = this.endW;
      }
      this._anchors = this._anchors.filter((x) => x.t <= tc);
      this._anchors.push({ t: tc, w, speed: this.speed });
      eng.cancelFrom(tc);
      this._queue = this._queue.filter((q) => q.t < tc);
      this._ended = false;
      this._nextEv = this._firstEventAt(w);
      this._nextBeat = this._firstBeatAt(w);
      this.tick();
    }
  }

  BF.Player = Player;
  BF.player = { beatsOf, buildBeats, MIN_SPEED, MAX_SPEED };
})(typeof window !== 'undefined' ? window : globalThis);
