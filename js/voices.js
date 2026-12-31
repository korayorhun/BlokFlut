/*
 * Nota Akışı — the sounds of the instruments other than the recorder (that one is made in audio.js).
 *
 * Each has a few short recordings, one for every three or four notes (audio/<sound>/<midi>.mp3; where they come from and
 * under which licence: audio/LICENSES.md). A note plays the nearest one a little faster or slower. What is struck or
 * plucked rings down by itself and is damped at the note's end; what is blown is held for as long as the note lasts, by
 * going round in the steady part of the recording (see hold()).
 *
 * The recordings are fetched when an instrument is chosen and kept by the service worker, so that they are there
 * offline too. A note that comes before they have arrived sounds from a simple stand-in of the same character; an
 * instrument without recordings (the ocarina) has that for its own sound.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  // Beside js/, wherever the page itself is (the tests' page is a folder deeper).
  const HOME = new URL('../audio/', document.currentScript.src).href;

  /*
   * files: [MIDI number, cents it is too high, gain], measured on the files themselves; the gains even out how loud the
   * recordings are. gain: the instrument's level beside the others'. damp: how fast a note dies away once it is let go
   * (the time constant, in seconds). partials: the stand-in's overtones, from the first on.
   */
  const SOUNDS = {
    piano: {
      gain: 0.9, damp: 0.07, partials: [1, 0.55, 0.22, 0.12, 0.05, 0.04], ring: 1.1,
      files: [[21, 0, 1.50], [33, 5, 1.50], [39, 7, 1.49], [45, 4, 1.10], [48, -2, 1.39], [51, 1, 1.08], [54, 1, 0.95], [57, 2, 1.01], [60, 1, 0.89], [63, 5, 0.98], [66, -1, 0.84], [69, 3, 0.73], [72, 4, 0.68], [75, 4, 0.61], [78, 5, 0.57], [81, 7, 0.89], [84, 12, 0.91], [87, 10, 0.68], [90, 17, 0.94], [93, 13, 1.05], [96, 22, 1.46], [105, 20, 1.50]]
    },
    guitar: {
      gain: 0.95, damp: 0.1, partials: [1, 0.5, 0.35, 0.12, 0.1, 0.05], ring: 0.7,
      files: [[40, 1, 1.12], [43, 9, 1.33], [45, 2, 1.50], [48, 1, 1.50], [50, 5, 1.50], [53, 4, 1.29], [55, 3, 1.50], [57, 9, 1.24], [59, 14, 0.89], [62, 8, 1.15], [64, 0, 1.13], [67, 3, 0.74], [69, 3, 0.60], [72, 11, 1.08], [74, 10, 0.77], [77, -2, 0.79], [79, -2, 0.55]]
    },
    mandolin: {
      gain: 0.9, damp: 0.08, partials: [0.7, 1, 0.6, 0.5, 0.35, 0.2, 0.15], ring: 0.35,
      files: [[55, 1, 1.05], [57, -1, 0.98], [59, 0, 1.16], [62, 0, 1.28], [64, 2, 1.14], [67, -1, 0.87], [69, 0, 1.09], [71, 1, 1.31], [74, -1, 0.94], [76, 0, 0.65], [79, 1, 0.73], [81, 0, 1.50]]
    },
    trumpet: {
      gain: 0.8, damp: 0.035, blown: true, partials: [0.8, 1, 0.9, 0.6, 0.45, 0.3, 0.2, 0.12],
      files: [[53, -1, 1.04], [57, -2, 1.17], [60, -2, 1.05], [63, 0, 0.86], [67, 4, 0.57], [70, 1, 0.83], [74, 2, 0.58], [77, -2, 0.41], [81, 4, 0.49], [84, -1, 0.51]]
    },
    baritone: {
      gain: 0.95, damp: 0.05, blown: true, partials: [1, 0.9, 0.55, 0.3, 0.15, 0.08],
      files: [[39, -1, 1.43], [41, 0, 1.50], [46, -2, 1.50], [50, 0, 0.93], [53, 1, 0.77], [60, 1, 0.82], [63, 0, 0.62], [65, 0, 0.67]]
    },
    // A closed vessel has next to no overtones: its tone is made here, without recordings.
    ocarina: { gain: 1, damp: 0.04, blown: true, partials: [1, 0.045, 0.025, 0.006, 0.004], files: [] }
  };
  // The steady part a blown note goes round in: where it begins (seconds into the note) and how long its seam is blended.
  const HOLD_FROM = 1.3;
  const HOLD_SEAM = 0.3;
  // A blown note of at least this many seconds gets a little vibrato, from the given moment on.
  const VIBRATO_MIN = 0.9;
  const VIBRATO_FROM = 0.45;

  const banks = new Map();
  let decoder = null;

  /** The recordings are decoded without the app's audio context, which may only start after a tap. */
  function decode(data) {
    const OAC = root.OfflineAudioContext || root.webkitOfflineAudioContext;
    if (!decoder) decoder = new OAC(1, 1, 44100);
    return new Promise((resolve, reject) => {
      const p = decoder.decodeAudioData(data, resolve, reject);
      if (p && p.then) p.then(resolve, reject);
    });
  }

  /** Where the sound begins: some browsers leave the encoder's silence before it. */
  function onsetOf(d, sr) {
    const n = Math.min(d.length, Math.round(sr * 0.5));
    let top = 0;
    for (let i = 0; i < n; i++) top = Math.max(top, Math.abs(d[i]));
    let i = 0;
    while (i < n && Math.abs(d[i]) < top * 0.015) i++;
    return Math.max(0, i - Math.round(sr * 0.0005));
  }

  function rms(d, from, to) {
    let sum = 0;
    for (let i = from; i < to; i++) sum += d[i] * d[i];
    return Math.sqrt(sum / Math.max(1, to - from));
  }

  /**
   * Makes the end of a blown recording run into its middle without a seam, so that a note can be held for any time:
   * the way round is a whole number of the tone's periods, its end is brought to the loudness of its beginning (a player
   * swells or fades, which would come back as a pulse with every round), and is blended into what lies before that.
   * Changes the samples; returns the loop's [start, end] in seconds, or null for a recording that is too short.
   */
  function hold(d, sr, onset, freq) {
    const seam = Math.round(HOLD_SEAM * sr);
    const from = onset + Math.round(HOLD_FROM * sr);
    const last = d.length - Math.round(0.04 * sr);
    if (from - seam < onset || last - from < 2 * seam) return null;
    const period = sr / freq;
    const n = 2048;
    let best = -Infinity;
    let end = last;
    for (let to = last; to > last - 2 * period; to--) {
      let sum = 0;
      for (let i = 0; i < n; i++) sum += d[from - n + i] * d[to - n + i];
      if (sum > best) { best = sum; end = to; }
    }
    const level = Math.min(2, Math.max(0.5, rms(d, from - seam, from) / Math.max(1e-6, rms(d, end - seam, end))));
    for (let i = from; i < end; i++) d[i] *= 1 + (level - 1) * Math.min(1, (i - from) / (end - seam - from));
    for (let i = 0; i < seam; i++) {
      const t = i / seam;
      d[end - seam + i] = d[end - seam + i] * (1 - t) + d[from - seam + i] * t;
    }
    return [from / sr, end / sr];
  }

  function load(id) {
    const S = SOUNDS[id];
    if (!S) return Promise.resolve(false);
    const known = banks.get(id);
    if (known) return known.promise;
    const bank = { list: [], ready: false, promise: null };
    banks.set(id, bank);
    bank.promise = Promise.all(S.files.map(async ([midi, cents, gain]) => {
      const res = await fetch(HOME + id + '/' + midi + '.mp3?e=' + BF.SOUND_EDITION);
      if (!res.ok) throw new Error(id + ' ' + midi + ': ' + res.status);
      const buffer = await decode(await res.arrayBuffer());
      const d = buffer.getChannelData(0);
      const sr = buffer.sampleRate;
      const onset = onsetOf(d, sr);
      const pitch = midi + cents / 100;
      const loop = S.blown ? hold(d, sr, onset, 440 * Math.pow(2, (pitch - 69) / 12)) : null;
      return { midi, pitch, gain, buffer, offset: onset / sr, loop };
    })).then((list) => {
      bank.list = list;
      bank.ready = true;
      return true;
    }).catch(() => {
      // Offline, or the connection broke: the next choice of the instrument, or its next note, tries again.
      banks.delete(id);
      return false;
    });
    return bank.promise;
  }

  /** The recording nearest to a note; of two as near, the higher one: slowed down it loses less of its attack. */
  function nearest(list, midi) {
    let best = list[0];
    for (const r of list) if (Math.abs(r.midi - midi) <= Math.abs(best.midi - midi)) best = r;
    return best;
  }

  /** A slow waver of the pitch, as a player's lips give a long note. */
  function vibrato(ctx, param, depth, t0, tEnd) {
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5.1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t0);
    g.gain.setValueAtTime(0, t0 + VIBRATO_FROM);
    g.gain.linearRampToValueAtTime(depth, t0 + VIBRATO_FROM + 0.5);
    lfo.connect(g);
    g.connect(param);
    lfo.start(t0);
    lfo.stop(tEnd);
    return [lfo, g];
  }

  /** A struck or plucked note dies away on its own, a blown one is held: the envelope of both, and when it is over. */
  function envelope(ctx, S, level, t0, duration) {
    const env = ctx.createGain();
    const rise = S.blown ? 0.012 : 0.0015;
    const tRel = t0 + Math.max(rise + 0.03, duration - (S.blown ? S.damp : 0));
    env.gain.setValueAtTime(0, t0);
    env.gain.linearRampToValueAtTime(level, t0 + rise);
    env.gain.setValueAtTime(level, tRel);
    env.gain.setTargetAtTime(0.0001, tRel, S.damp);
    return { env, tEnd: tRel + 6 * S.damp };
  }

  function standIn(ctx, out, S, midi, t0, duration, level) {
    if (!S.waves) S.waves = new WeakMap();
    if (!S.waves.has(ctx)) S.waves.set(ctx, ctx.createPeriodicWave(new Float32Array(S.partials.length + 1), new Float32Array([0, ...S.partials])));
    const { env, tEnd } = envelope(ctx, S, 0.2 * level, t0, duration);
    const osc = ctx.createOscillator();
    osc.setPeriodicWave(S.waves.get(ctx));
    osc.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    const sources = [osc];
    const nodes = [osc, env];
    osc.connect(env);
    if (!S.files.length && duration >= VIBRATO_MIN) {
      const [lfo, depth] = vibrato(ctx, osc.frequency, osc.frequency.value * 0.0032, t0, tEnd);
      sources.push(lfo);
      nodes.push(lfo, depth);
    }
    let last = env;
    if (!S.blown) {
      const ring = ctx.createGain();
      ring.gain.setValueAtTime(1.6, t0);
      ring.gain.setTargetAtTime(0.0001, t0, S.ring * Math.pow(2, (60 - midi) / 24));
      env.connect(ring);
      nodes.push(ring);
      last = ring;
    }
    last.connect(out);
    osc.start(t0);
    osc.stop(tEnd);
    return { start: t0, end: tEnd, sources, nodes, gains: [env.gain] };
  }

  /**
   * Schedules a note (sounding pitch) into `out` at t0, let go after `duration` seconds. Returns what the audio engine
   * keeps of a voice ({ start, end, sources, nodes, gains }), or null for a sound this file does not have.
   */
  function play(ctx, out, id, midi, t0, duration, level) {
    const S = SOUNDS[id];
    if (!S) return null;
    const bank = banks.get(id);
    if (!bank || !bank.ready) {
      if (!bank) load(id);
      return standIn(ctx, out, S, midi, t0, duration, level * S.gain);
    }
    if (!bank.list.length) return standIn(ctx, out, S, midi, t0, duration, level * S.gain);
    const r = nearest(bank.list, midi);
    const rate = Math.pow(2, (midi - r.pitch) / 12);
    const { env, tEnd } = envelope(ctx, S, level * S.gain * r.gain, t0, duration);
    const src = ctx.createBufferSource();
    src.buffer = r.buffer;
    src.playbackRate.value = rate;
    if (r.loop) {
      src.loop = true;
      src.loopStart = r.loop[0];
      src.loopEnd = r.loop[1];
    }
    src.connect(env);
    env.connect(out);
    src.start(t0, r.offset);
    src.stop(tEnd);
    const sources = [src];
    const nodes = [src, env];
    if (S.blown && duration >= VIBRATO_MIN) {
      const [lfo, depth] = vibrato(ctx, src.playbackRate, rate * 0.0032, t0, tEnd);
      sources.push(lfo);
      nodes.push(lfo, depth);
    }
    return { start: t0, end: tEnd, sources, nodes, gains: [env.gain] };
  }

  BF.voices = {
    ids: Object.keys(SOUNDS),
    has: (id) => !!SOUNDS[id],
    ready: (id) => !!(banks.get(id) && banks.get(id).ready),
    /** The recordings' paths under audio/. */
    files: (id) => (SOUNDS[id] ? SOUNDS[id].files.map(([m]) => id + '/' + m + '.mp3') : []),
    load, play, hold
  };
})(typeof window !== 'undefined' ? window : globalThis);
