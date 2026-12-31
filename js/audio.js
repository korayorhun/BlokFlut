/*
 * Nota Akışı — sound: a small recorder synthesizer and a metronome on the Web Audio API. The other instruments sound
 * through BF.voices (voices.js), into the same reverb and compressor.
 *
 * A recorder tone is almost a sine wave with weak upper partials, a short noisy "chiff" when the note
 * speaks and a little breath noise underneath. Each note is one oscillator (PeriodicWave) plus one
 * filtered noise source; long notes get a delayed, gentle vibrato. Everything goes through a light
 * reverb and a compressor so that chords of overlapping notes never clip.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};

  // Sine amplitudes of partials 1..8 (index 0 is DC).
  const PARTIALS = [0, 1, 0.16, 0.11, 0.035, 0.03, 0.012, 0.008, 0.004];
  const ATTACK = 0.02;
  const RELEASE = 0.05;
  // How long latency() keeps a figure in the first second after the context starts (milliseconds): less than a frame
  // at 60 Hz, so that the asks of one frame share a read and the next frame reads anew.
  const LAT_FRAME_MS = 12;

  function holdParam(param, time) {
    if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(time);
    else param.cancelScheduledValues(time);
  }

  class AudioEngine {
    /** @param {BaseAudioContext} ctx realtime or offline context; the engine never closes it. */
    constructor(ctx) {
      this.ctx = ctx;
      this.voices = new Set();
      // Whose sound playNote makes: the recorder's below, or one of BF.voices.
      this.sound = 'recorder';
      this.melodyLevel = 0.8;
      this.clickLevel = 0.6;
      // latency() is asked about three times per frame; see there.
      this.lat = 0;
      this.latAt = -Infinity;
      this.latNew = performance.now() + 1000;
      if (ctx.addEventListener) ctx.addEventListener('statechange', () => { this.latAt = -Infinity; this.latNew = performance.now() + 1000; });
      this._build();
    }

    _build() {
      const ctx = this.ctx;
      this.master = ctx.createGain();
      this.master.gain.value = 0.9;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.knee.value = 8;
      comp.ratio.value = 3;
      comp.attack.value = 0.004;
      comp.release.value = 0.2;
      this.master.connect(comp);
      comp.connect(ctx.destination);

      this.melodyBus = ctx.createGain();
      this.melodyBus.gain.value = this.melodyLevel;
      this.clickBus = ctx.createGain();
      this.clickBus.gain.value = this.clickLevel;
      const reverb = ctx.createConvolver();
      reverb.buffer = this._impulse(1.8, 3);
      const wet = ctx.createGain();
      wet.gain.value = 0.2;
      this.melodyBus.connect(this.master);
      this.melodyBus.connect(reverb);
      reverb.connect(wet);
      wet.connect(this.master);
      this.clickBus.connect(this.master);

      this.wave = ctx.createPeriodicWave(new Float32Array(PARTIALS.length), new Float32Array(PARTIALS));
      this.noise = this._noise(2);
    }

    _noise(seconds) {
      const len = Math.floor(this.ctx.sampleRate * seconds);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      return buf;
    }

    _impulse(seconds, decay) {
      const len = Math.floor(this.ctx.sampleRate * seconds);
      const buf = this.ctx.createBuffer(2, len, this.ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
      return buf;
    }

    now() { return this.ctx.currentTime; }

    /**
     * Seconds between scheduling a sound and hearing it. Read anew at most every half second, and at once
     * after the context starts, stops or resumes: the outputLatency getter takes the audio graph's lock, and
     * the views ask on every frame (three times while the flow plays). In the first second after such a change
     * the figure is kept for a frame only, and an output latency of 0 not at all: the output may not have started
     * yet, and Chrome reads 0 at first and climbs to the real figure over a few frames (0, 48, then 72 ms on a
     * laptop); keeping 0 would show the first notes early, and keeping a figure from the climb for half a second
     * made the notes step back when it was read again.
     */
    latency() {
      const t = performance.now();
      if (!(t - this.latAt < 500)) {
        const out = this.ctx.outputLatency || 0;
        this.lat = out + (this.ctx.baseLatency || 0);
        this.latAt = t >= this.latNew ? t : out ? t - 500 + LAT_FRAME_MS : -Infinity;
      }
      return this.lat;
    }

    setMelodyLevel(v) {
      this.melodyLevel = v;
      this.melodyBus.gain.setTargetAtTime(v, this.ctx.currentTime, 0.02);
    }

    setClickLevel(v) {
      this.clickLevel = v;
      this.clickBus.gain.setTargetAtTime(v, this.ctx.currentTime, 0.02);
    }

    /**
     * Schedules one note of the chosen instrument. Returns the voice so callers can release or cancel it.
     * @param {number} midi MIDI note number
     * @param {number} when audio-clock start time (seconds)
     * @param {number} duration seconds until the release starts plus the release itself
     */
    playNote(midi, when, duration, options) {
      const ctx = this.ctx;
      const t0 = Math.max(when, ctx.currentTime);
      if (this.sound !== 'recorder' && BF.voices) {
        const v = BF.voices.play(ctx, this.melodyBus, this.sound, midi, t0, duration, options && options.level != null ? options.level : 1);
        if (v) return this._register(v);
      }
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const level = 0.3 * (options && options.level != null ? options.level : 1);
      const dur = Math.max(0.07, duration);
      const tRel = t0 + Math.max(ATTACK + 0.015, dur - RELEASE);
      const tEnd = tRel + RELEASE;

      const osc = ctx.createOscillator();
      osc.setPeriodicWave(this.wave);
      // Recorders speak a touch flat and settle within a few tens of milliseconds.
      osc.frequency.setValueAtTime(f * 0.992, t0);
      osc.frequency.exponentialRampToValueAtTime(f, t0 + 0.035);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(level * 1.15, t0 + ATTACK);
      env.gain.linearRampToValueAtTime(level, Math.min(t0 + ATTACK + 0.06, tRel));
      env.gain.setValueAtTime(level, tRel);
      env.gain.linearRampToValueAtTime(0.0001, tEnd);
      osc.connect(env);
      env.connect(this.melodyBus);

      const noise = ctx.createBufferSource();
      noise.buffer = this.noise;
      noise.loop = true;
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.value = Math.min(f * 2.5, 7000);
      band.Q.value = 1.2;
      const ng = ctx.createGain();
      const tChiff = Math.min(t0 + 0.06, tRel - 0.005);
      ng.gain.setValueAtTime(0.0001, t0);
      ng.gain.linearRampToValueAtTime(level * 0.55, t0 + 0.006);
      ng.gain.exponentialRampToValueAtTime(level * 0.05, tChiff);
      ng.gain.setValueAtTime(level * 0.05, tRel);
      ng.gain.linearRampToValueAtTime(0.0001, tEnd);
      noise.connect(band);
      band.connect(ng);
      ng.connect(this.melodyBus);

      const sources = [osc, noise];
      const nodes = [osc, env, noise, band, ng];
      if (dur > 0.55) {
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 5.3;
        const depth = ctx.createGain();
        depth.gain.setValueAtTime(0, t0);
        depth.gain.setValueAtTime(0, t0 + 0.3);
        depth.gain.linearRampToValueAtTime(f * 0.0045, Math.min(t0 + 0.75, tRel));
        lfo.connect(depth);
        depth.connect(osc.frequency);
        lfo.start(t0);
        lfo.stop(tEnd + 0.02);
        sources.push(lfo);
        nodes.push(lfo, depth);
      }
      osc.start(t0);
      osc.stop(tEnd + 0.02);
      noise.start(t0, Math.random() * 1.5);
      noise.stop(tEnd + 0.02);

      return this._register({ start: t0, end: tEnd, sources, nodes, gains: [env.gain, ng.gain] });
    }

    /** Schedules a metronome tick; accented ticks are higher and louder. */
    click(when, accent) {
      const ctx = this.ctx;
      const t = Math.max(when, ctx.currentTime);
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = accent ? 1900 : 1250;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(accent ? 0.9 : 0.55, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      osc.connect(g);
      g.connect(this.clickBus);
      osc.start(t);
      osc.stop(t + 0.09);
      return this._register({ start: t, end: t + 0.09, sources: [osc], nodes: [osc, g], gains: [g.gain] });
    }

    _register(v) {
      const engine = this;
      v.release = function (time) {
        const at = Math.max(time, engine.ctx.currentTime);
        if (v.start >= at - 0.001) return v.kill();
        for (const g of v.gains) {
          holdParam(g, at);
          g.setTargetAtTime(0.0001, at, 0.015);
        }
        for (const s of v.sources) { try { s.stop(at + 0.12); } catch (e) { /* already stopped */ } }
      };
      v.kill = function () {
        for (const s of v.sources) { try { s.stop(); } catch (e) { /* not started or already stopped */ } }
        cleanup();
      };
      const cleanup = () => {
        if (!engine.voices.delete(v)) return;
        for (const n of v.nodes) { try { n.disconnect(); } catch (e) { /* already disconnected */ } }
      };
      v.sources[0].onended = cleanup;
      this.voices.add(v);
      return v;
    }

    /** Drops every sound that starts at or after `time` (used when the tempo or position changes). */
    cancelFrom(time) {
      for (const v of Array.from(this.voices)) if (v.start >= time - 0.001) v.kill();
    }

    /** Fades out everything still sounding (pause). */
    releaseAll(time) {
      for (const v of Array.from(this.voices)) v.release(time);
    }
  }

  let shared = null;

  BF.audio = {
    AudioEngine,
    /** Returns the app's engine, creating the AudioContext on first use. Call from a user gesture. */
    get() {
      if (!shared) {
        const AC = root.AudioContext || root.webkitAudioContext;
        if (!AC) return null;
        // iOS mutes Web Audio with the silent switch unless the session says it is playback.
        try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* not supported */ }
        shared = new AudioEngine(new AC({ latencyHint: 'interactive' }));
      }
      if (shared.ctx.state === 'suspended') shared.ctx.resume();
      return shared;
    },
    peek() { return shared; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
