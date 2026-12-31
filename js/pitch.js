/*
 * Nota Akışı — microphone pitch detection with the YIN algorithm (de Cheveigné & Kawahara, 2002).
 *
 * A recorder tone is nearly a sine wave, so plain YIN on a ~40 ms window is accurate to a few cents.
 * The search range covers the alto recorder (F4 ≈ 349 Hz … G6 ≈ 1568 Hz) with some margin; a narrow
 * range also keeps YIN from jumping an octave down on breathy notes.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};

  /**
   * Estimates the fundamental frequency of `buf`. Returns { freq, clarity } or null when no stable
   * period was found. clarity is 1 − the normalized difference at the chosen lag (1 = perfect).
   */
  function yin(buf, sampleRate, options) {
    const o = Object.assign({ minFreq: 300, maxFreq: 2000, threshold: 0.12 }, options);
    const tauMin = Math.max(2, Math.floor(sampleRate / o.maxFreq));
    const tauMax = Math.min(Math.floor(sampleRate / o.minFreq), Math.floor(buf.length / 2) - 2);
    if (tauMax <= tauMin + 2) return null;
    // Window length chosen so that lags up to tauMax + 1 (needed for interpolation) stay inside buf.
    const w = buf.length - tauMax - 1;
    const d = new Float32Array(tauMax + 2);
    for (let tau = 1; tau <= tauMax + 1; tau++) {
      let s = 0;
      for (let i = 0; i < w; i++) {
        const x = buf[i] - buf[i + tau];
        s += x * x;
      }
      d[tau] = s;
    }
    // Cumulative mean normalized difference.
    d[0] = 1;
    let running = 0;
    for (let tau = 1; tau <= tauMax + 1; tau++) {
      running += d[tau];
      d[tau] = running > 0 ? d[tau] * tau / running : 1;
    }
    let tau = -1;
    for (let t = tauMin; t <= tauMax; t++) {
      if (d[t] < o.threshold) {
        while (t + 1 <= tauMax && d[t + 1] < d[t]) t++;
        tau = t;
        break;
      }
    }
    if (tau < 0) {
      let best = tauMin;
      for (let t = tauMin + 1; t <= tauMax; t++) if (d[t] < d[best]) best = t;
      if (d[best] > 0.35) return null;
      tau = best;
    }
    const a = d[tau - 1];
    const b = d[tau];
    const c = d[tau + 1];
    const den = a + c - 2 * b;
    const refined = den > 0 ? tau + (a - c) / (2 * den) : tau;
    return { freq: sampleRate / refined, clarity: Math.max(0, Math.min(1, 1 - b)) };
  }

  /** Half as many samples, each the mean of two: enough for low notes. */
  function halved(buf) {
    const out = new Float32Array(buf.length >> 1);
    for (let i = 0; i < out.length; i++) out[i] = (buf[2 * i] + buf[2 * i + 1]) / 2;
    return out;
  }

  function freqToMidi(f) {
    return 69 + 12 * Math.log2(f / 440);
  }

  /**
   * Listens to the microphone and calls onPitch({ freq, midi, cents, rms }) or onPitch(null) ~22×/s.
   * `options` ({ minFreq, maxFreq }) is the range to search, the alto recorder's when not given: an instrument passes
   * its song's, as the narrower the range, the fewer octave errors.
   */
  class Listener {
    constructor(onPitch, options) {
      this.onPitch = onPitch;
      this.options = options || {};
      // A low note needs a longer window to hold two of its periods; taken at half the sample rate it costs the same.
      this.low = (this.options.minFreq || 300) < 170 && (this.options.maxFreq || 2000) < 1500;
      this.stream = null;
      this.timer = null;
    }

    async start(ctx) {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Bu tarayıcı mikrofona erişemiyor (güvenli bağlantı gerekir).');
      }
      this.ctx = ctx;
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });
      this.source = ctx.createMediaStreamSource(this.stream);
      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = this.low ? 4096 : 2048;
      this.source.connect(this.analyser);
      this.buf = new Float32Array(this.analyser.fftSize);
      this.timer = setInterval(() => this._poll(), 45);
    }

    _poll() {
      this.analyser.getFloatTimeDomainData(this.buf);
      let sum = 0;
      for (let i = 0; i < this.buf.length; i++) sum += this.buf[i] * this.buf[i];
      const rms = Math.sqrt(sum / this.buf.length);
      if (rms < 0.01) { this.onPitch(null, rms); return; }
      const r = this.low ? yin(halved(this.buf), this.ctx.sampleRate / 2, this.options) : yin(this.buf, this.ctx.sampleRate, this.options);
      if (!r || r.clarity < 0.8) { this.onPitch(null, rms); return; }
      const m = freqToMidi(r.freq);
      const midi = Math.round(m);
      this.onPitch({ freq: r.freq, midi, cents: Math.round((m - midi) * 100), rms }, rms);
    }

    stop() {
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
      if (this.source) { try { this.source.disconnect(); } catch (e) { /* already disconnected */ } }
      if (this.stream) this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
  }

  BF.pitch = { yin, halved, freqToMidi, Listener };
})(typeof window !== 'undefined' ? window : globalThis);
