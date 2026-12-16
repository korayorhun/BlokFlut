/*
 * BlokFlüt — flow view: the song as bars that travel from right to left and sound when they reach the
 * playing line, like the falling-note videos made for the piano but laid out for a wind instrument.
 *
 * Upper part: one bar per note, higher notes higher up, length = duration. Lower part: one lane per
 * finger hole, with a bar for as long as the finger stays down, so the next finger change can be seen
 * coming. Both parts share one time axis.
 *
 * Horizontal distance is musical time (whole notes, "W"), not seconds: slowing the song down slows the
 * movement and leaves the picture unchanged. The position comes from the audio clock (Player.heard), which
 * advances in small blocks; _advance() smooths that and glides over jumps such as a step or a pause.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const EPS = 1e-6;
  const TAU = Math.PI * 2;
  const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const MAX_SPARKS = 260;
  const GLIDE_SEC = 0.09;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rand = (a, b) => a + Math.random() * (b - a);

  /** The notes to draw. A tied note is one bar: its event already carries the total length. */
  function noteBars(events) {
    const N = BF.notes;
    return events.filter((e) => e.kind === 'note').map((e) => ({
      index: e.index,
      w0: e.startW,
      w1: e.startW + e.durW,
      midi: e.midi,
      name: N.noteName(e.midi, e.letter),
      altered: N.spell(e.midi, e.letter).acc !== 0,
      fingering: N.fingering(e.midi)
    }));
  }

  /**
   * For each of the eight holes, the stretches [w0, w1] it stays covered (half = thumb pinched or only the
   * larger of a double hole). Notes that follow each other without a rest share one stretch when the finger
   * does not move between them.
   */
  function fingerBars(bars) {
    const lanes = Array.from({ length: 8 }, () => []);
    for (const b of bars) {
      if (!b.fingering) continue;
      for (let h = 0; h < 8; h++) {
        const s = b.fingering[h];
        if (s === 'o') continue;
        const half = s === 'h';
        const last = lanes[h][lanes[h].length - 1];
        if (last && last.half === half && b.w0 - last.w1 < 1e-3) last.w1 = Math.max(last.w1, b.w1);
        else lanes[h].push({ w0: b.w0, w1: b.w1, half });
      }
    }
    return lanes;
  }

  /**
   * Pixels per whole note: wide enough for a name inside the song's short notes, within limits that keep
   * between 2.5 and 7 seconds of music (at full speed) ahead of the playing line.
   */
  function scaleFor(bars, aheadPx, msPerWhole) {
    const perSec = 1000 / msPerWhole;
    const lengths = bars.map((b) => b.w1 - b.w0).filter((d) => d > EPS).sort((a, b) => a - b);
    const short = lengths.length ? lengths[Math.floor(lengths.length * 0.15)] : 0.25;
    return clamp(44 / short, aheadPx / (7 * perSec), aheadPx / (2.5 * perSec));
  }

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  class Flow {
    /**
     * hooks.onPick(index): a note was tapped. hooks.onScrub(index): the picture is being dragged and this
     * note is now nearest to the playing line.
     */
    constructor(container, player, hooks) {
      this.player = player;
      this.hooks = Object.assign({ onPick() {}, onScrub() {} }, hooks);
      this.box = container;
      this.canvas = document.createElement('canvas');
      this.canvas.setAttribute('role', 'img');
      this.canvas.setAttribute('aria-label', 'Akış görünümü: notalar sağdan sola akar, çizgiye gelince çalınır');
      container.appendChild(this.canvas);
      this.ctx = this.canvas.getContext('2d');
      // Sparks and rings. A setting of the app rather than prefers-reduced-motion: the view is motion by
      // choice, and Windows reports "reduced" in every remote desktop session.
      this.effects = true;
      this.visible = false;
      this.names = true;
      this.bars = [];
      this.lanes = [];
      this.measures = [];
      this.pitches = [];
      this.beatW = 0.25;
      this.uneven = null;
      this.endW = 0;
      this.msPerWhole = 2000;
      this.range = { min: 65, max: 77 };
      this.target = 0;
      this.off = 0;
      this.loops = 0;
      this.wasPlaying = false;
      this.sparks = [];
      this.rings = [];
      this.drag = null;
      this.raf = 0;
      this.last = 0;
      this.width = 0;
      this.height = 0;
      this._bindPointer();
      new ResizeObserver(() => this._resize()).observe(container);
    }

    load(tl, msPerWhole, names) {
      this.bars = noteBars(tl.events);
      this.lanes = fingerBars(this.bars);
      this.measures = tl.measures;
      this.beatW = tl.beatW;
      this.uneven = tl.uneven;
      this.endW = tl.endW;
      this.msPerWhole = msPerWhole;
      this.range = tl.range || { min: 65, max: 77 };
      this.names = names;
      const seen = new Map();
      for (const b of this.bars) if (!seen.has(b.midi)) seen.set(b.midi, b.name);
      this.pitches = Array.from(seen, ([midi, name]) => ({ midi, name })).sort((a, b) => b.midi - a.midi);
      this.sparks = [];
      this.rings = [];
      this.target = this.player.pos;
      this.off = 0;
      this._layout();
      this.kick();
    }

    show(on) {
      this.visible = on;
      if (!on) { cancelAnimationFrame(this.raf); this.raf = 0; return; }
      this.target = this.player.heard().w;
      this.off = 0;
      this.refreshTheme();
      this._resize();
    }

    refreshTheme() {
      const css = getComputedStyle(this.box);
      const v = (name) => css.getPropertyValue(name).trim();
      this.color = {
        bg: v('--flow-bg'), note: v('--flow-note'), alt: v('--flow-alt'), noteInk: v('--flow-note-ink'),
        edge: v('--flow-edge'), grid: v('--flow-grid'), bar: v('--flow-bar'), spark: v('--flow-spark'),
        ink: v('--ink'), muted: v('--muted'), accent: v('--accent'), ok: v('--ok')
      };
      this.additive = v('--flow-additive') === '1';
      this.kick();
    }

    _resize() {
      const w = this.box.clientWidth;
      const h = this.box.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      this.width = w;
      this.height = h;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this._layout();
      this.kick();
    }

    _layout() {
      const W = this.width;
      const H = this.height;
      if (!W || !H) return;
      const narrow = W < 560;
      const L = this.L = { narrow };
      L.axis = narrow ? 42 : 62;
      L.hitX = L.axis + (narrow ? 30 : 64);
      L.ahead = W - L.hitX;
      L.px = scaleFor(this.bars, L.ahead, this.msPerWhole);
      // The finger lanes go when the panel is too low to keep the notes readable (a phone on its side).
      L.lanes = H >= 250;
      L.laneH = L.lanes ? clamp(H * 0.042, 12, 22) : 0;
      L.handGap = L.lanes ? L.laneH * 0.55 : 0;
      const laneBlock = L.lanes ? L.laneH * 8 + L.handGap + 10 : 0;
      L.laneTop = H - laneBlock;
      L.rollTop = 24;
      L.rollBottom = L.lanes ? L.laneTop - 14 : H - 8;
      // A tune of three notes would otherwise be spread over the whole height.
      const spare = Math.max(0, 11 - (this.range.max - this.range.min)) / 2;
      L.lo = this.range.min - spare;
      L.hi = this.range.max + spare;
      const rollH = L.rollBottom - L.rollTop;
      const row = rollH / (L.hi - L.lo + 1.5);
      L.pillH = clamp(row * 1.5, 13, 34);
      L.y = (midi) => L.rollTop + L.pillH / 2 + (L.hi - midi) / (L.hi - L.lo) * (rollH - L.pillH);
      L.laneY = (h) => L.laneTop + L.laneH * (h + 0.5) + (h >= 4 ? L.handGap : 0);
    }

    /** Starts drawing; the loop stops by itself once nothing moves. */
    kick() {
      if (!this.visible || this.raf) return;
      this.last = 0;
      this.raf = requestAnimationFrame((t) => this._frame(t));
    }

    _frame(now) {
      this.raf = 0;
      if (!this.visible) return;
      const dt = this.last ? clamp((now - this.last) / 1000, 0, 1) : 0;
      this.last = now;
      // Let the player report what became audible first, so a loop wrap is known before the position is read.
      if (this.player.playing) this.player.frame();
      this._advance(dt);
      this._sparkle(Math.min(dt, 0.05));
      this.draw();
      const moving = this.player.playing || this.drag || this.sparks.length || this.rings.length || Math.abs(this.off) * this.L.px > 0.3;
      if (moving) this.raf = requestAnimationFrame((t) => this._frame(t));
    }

    _advance(dt) {
      const p = this.player;
      const heard = this.heard = p.heard();
      const before = this.target + this.off;
      const wrapped = p.loopCount !== this.loops;
      this.loops = p.loopCount;
      const steady = p.playing && this.wasPlaying;
      this.wasPlaying = p.playing;
      if (this.drag && this.drag.moved) {
        this.target = this.drag.w;
        this.off = 0;
        return;
      }
      this.off *= Math.exp(-dt / GLIDE_SEC);
      if (steady) {
        const guess = this.target + dt * heard.rate;
        const late = heard.w - guess;
        if (Math.abs(late) < heard.rate * 0.08) { this.target = guess + late * 0.15; return; }
        // The loop is drawn as an endless strip, so jumping back by its length shows the same picture.
        if (wrapped) { this.target = heard.w; return; }
      }
      if (Math.abs(heard.w - this.target) < EPS) return;
      this.target = heard.w;
      const most = this.width * 0.4 / this.L.px;
      this.off = clamp(before - heard.w, -most, most);
    }

    /** Sparks and a ring where the note meets the playing line; `kind` 'ok' marks a note heard by the microphone. */
    strike(index, kind) {
      if (!this.visible || !this.effects || !this.L) return;
      const b = this.bars.find((x) => x.index === index);
      if (!b) return;
      const y = this.L.y(b.midi);
      const color = kind === 'ok' ? this.color.ok : b.altered ? this.color.alt : this.color.note;
      this.rings.push({ y, color, age: 0 });
      for (let i = 0; i < 16; i++) this._spark(y, color, 1);
      this.kick();
    }

    _spark(y, color, power) {
      if (this.sparks.length >= MAX_SPARKS) return;
      this.sparks.push({
        x: this.L.hitX + rand(-3, 3),
        y: y + rand(-0.4, 0.4) * this.L.pillH,
        vx: rand(-150, 10) * power,
        vy: rand(-85, 60) * power,
        age: 0,
        life: rand(0.45, 1.15),
        size: rand(0.9, 2.5),
        turn: rand(-3, 3),
        color: Math.random() < 0.45 ? this.color.spark : color
      });
    }

    _sparkle(dt) {
      const active = this.active;
      if (active && this.effects && this.player.playing) {
        // A held note keeps giving off a thin stream, like breath.
        this.owed = (this.owed || 0) + dt * 34;
        while (this.owed >= 1) {
          this.owed--;
          this._spark(this.L.y(active.midi), active.altered ? this.color.alt : this.color.note, 0.6);
        }
      }
      for (const s of this.sparks) {
        s.age += dt;
        const c = Math.cos(s.turn * dt);
        const n = Math.sin(s.turn * dt);
        [s.vx, s.vy] = [s.vx * c - s.vy * n, s.vx * n + s.vy * c];
        const drag = Math.exp(-dt * 1.5);
        s.vx *= drag;
        s.vy = s.vy * drag - 14 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
      }
      this.sparks = this.sparks.filter((s) => s.age < s.life);
      for (const r of this.rings) r.age += dt;
      this.rings = this.rings.filter((r) => r.age < 0.4);
    }

    /**
     * The copies of the song to draw as [offset, from, to]: the song once, or the looped bars side by side
     * as often as they fit. Earlier rounds appear only once they have been played.
     */
    strips(left, right) {
      const p = this.player;
      if (!p.loop.on || this.drag) return [[0, -Infinity, Infinity]];
      const [a, b] = p.loopRange();
      const len = b - a;
      const inside = p.playing || (p.pos >= a - EPS && p.pos < b - EPS);
      if (!inside || len < EPS) return [[0, -Infinity, Infinity]];
      const first = p.playing && p.loopCount > 0 ? Math.max(-8, Math.floor((left - a) / len)) : 0;
      const last = Math.min(40, Math.floor((right - a) / len));
      const out = [];
      for (let k = Math.min(0, first); k <= Math.max(0, last); k++) out.push([k * len, a, b]);
      return out;
    }

    draw() {
      const { ctx, L, color: C } = this;
      if (!L || !C) return;
      const W = this.width;
      const H = this.height;
      const pos = this.target + this.off;
      const left = pos - (L.hitX - L.axis) / L.px;
      const right = pos + L.ahead / L.px;
      const X = (w) => L.hitX + (w - pos) * L.px;
      const bottom = L.lanes ? H - 6 : L.rollBottom;
      const strips = this.strips(left, right);
      const counting = this.heard && this.heard.counting;
      const startW = counting ? this.heard.startW : -Infinity;
      this.hits = [];
      this.active = null;

      ctx.globalAlpha = 1;
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, W, H);

      // Which note is on the line decides how the guides below are drawn, so it is looked up first.
      if (!counting) {
        for (const [shift, from, to] of strips) {
          for (const b of this.bars) {
            if (b.w0 < from - EPS || b.w0 >= to - EPS) continue;
            if (b.w0 + shift <= pos + EPS * 10 + 0.5 / L.px && Math.min(b.w1, to) + shift > pos + EPS) this.active = b;
          }
        }
      }
      const active = this.active;

      ctx.lineWidth = 1;
      for (const p of this.pitches) {
        const y = Math.round(L.y(p.midi)) + 0.5;
        const on = active && active.midi === p.midi;
        ctx.strokeStyle = on ? C.accent : C.grid;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.moveTo(L.axis, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      this._drawBeats(strips, X, left, right, bottom);
      // Light adds up on a dark picture and may lie over the bar; on a light one it would wash the name out.
      if (active && !this.additive) this._drawGlow(active);
      if (L.lanes) this._drawLanes(strips, X, left, right, startW);
      this._drawNotes(strips, X, left, right, startW);
      this._drawEdges(W, H);
      this._drawLine(active, bottom);
      this._drawAxis(active);
      if (L.lanes) this._drawHoles(active);
    }

    _drawBeats(strips, X, left, right, bottom) {
      const { ctx, L, color: C } = this;
      const loop = strips.length > 1 || strips[0][1] !== -Infinity;
      ctx.font = '650 11px ' + FONT;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const beatPx = this.beatW * L.px;
      for (const [shift, from, to] of strips) {
        for (const m of this.measures) {
          if (m.startW < from - EPS || m.startW >= to - EPS) continue;
          if (m.endW + shift < left || m.startW + shift > right) continue;
          const x = Math.round(X(m.startW + shift)) + 0.5;
          const turn = loop && Math.abs(m.startW - from) < EPS;
          ctx.strokeStyle = turn ? C.accent : C.grid;
          ctx.lineWidth = turn ? 2 : 1.4;
          ctx.setLineDash(turn ? [5, 5] : []);
          ctx.beginPath();
          ctx.moveTo(x, 8);
          ctx.lineTo(x, bottom);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = turn ? C.accent : C.muted;
          ctx.fillText(String(m.number), x + 5, 13);
          if (beatPx < 26) continue;
          ctx.lineWidth = 1;
          ctx.globalAlpha = 0.5;
          ctx.strokeStyle = C.grid;
          for (const beat of BF.player.beatsOf(m, this.beatW, this.uneven)) {
            if (beat.accent) continue;
            const bx = Math.round(X(beat.w + shift)) + 0.5;
            ctx.beginPath();
            ctx.moveTo(bx, 22);
            ctx.lineTo(bx, bottom);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      }
      const end = X(this.endW);
      if (!loop && end < this.width) {
        ctx.fillStyle = C.grid;
        ctx.fillRect(end, 8, 3, bottom - 8);
      }
    }

    _drawLanes(strips, X, left, right, startW) {
      const { ctx, L, color: C } = this;
      const h = L.laneH * 0.62;
      for (let i = 0; i < 8; i++) {
        const y = L.laneY(i);
        ctx.globalAlpha = 0.6;
        ctx.fillStyle = C.grid;
        ctx.fillRect(L.axis, Math.round(y), this.width - L.axis, 1);
        for (const [shift, from, to] of strips) {
          for (const b of this.lanes[i]) {
            const w0 = Math.max(b.w0, from) + shift;
            const w1 = Math.min(b.w1, to) + shift;
            if (w1 - w0 < EPS || w1 < left) continue;
            if (w0 > right) break;
            const x0 = X(w0) + 1;
            const x1 = Math.max(x0 + 3, X(w1) - 2);
            // A half-covered hole gets a half-height bar with the full outline around it.
            const piece = (a, b1, alpha) => {
              if (b1 - a < 0.5) return;
              ctx.globalAlpha = alpha;
              ctx.fillStyle = C.bar;
              if (b.half) {
                roundRect(ctx, a, y, b1 - a, h / 2, 2.5);
                ctx.fill();
                ctx.strokeStyle = C.bar;
                ctx.lineWidth = 1.2;
                roundRect(ctx, a, y - h / 2, b1 - a, h, 4);
                ctx.stroke();
              } else {
                roundRect(ctx, a, y - h / 2, b1 - a, h, 4);
                ctx.fill();
              }
            };
            const line = w0 < startW - EPS ? X(startW) : L.hitX;
            piece(x0, Math.min(x1, line), 0.22);
            piece(Math.max(x0, line), x1, 0.8);
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    _drawNotes(strips, X, left, right, startW) {
      const { ctx, L, color: C } = this;
      const size = clamp(L.pillH * 0.56, 11, 17);
      let lastRight = -Infinity;
      let lastY = 0;
      ctx.textBaseline = 'middle';
      for (const [shift, from, to] of strips) {
        for (const b of this.bars) {
          if (b.w0 < from - EPS) continue;
          if (b.w0 >= to - EPS || b.w0 + shift > right) break;
          const w1 = Math.min(b.w1, to);
          if (w1 + shift < left) continue;
          const x0 = X(b.w0 + shift) + 1;
          const x1 = Math.max(x0 + 5, X(w1 + shift) - 2);
          const y = L.y(b.midi);
          const top = y - L.pillH / 2;
          const past = x1 <= L.hitX || b.w0 < startW - EPS;
          const fill = b.altered ? C.alt : C.note;
          const pill = (alpha) => {
            ctx.globalAlpha = alpha;
            ctx.fillStyle = fill;
            roundRect(ctx, x0, top, x1 - x0, L.pillH, L.pillH * 0.36);
            ctx.fill();
            ctx.strokeStyle = C.edge;
            ctx.lineWidth = 1;
            ctx.stroke();
          };
          this.hits.push({ index: b.index, x0, x1, y });
          if (past) pill(0.24);
          else if (x0 >= L.hitX) pill(1);
          else {
            pill(0.24);
            ctx.save();
            ctx.beginPath();
            ctx.rect(L.hitX, 0, this.width, this.height);
            ctx.clip();
            pill(1);
            ctx.restore();
          }
          if (!this.names) continue;
          ctx.globalAlpha = past ? 0.4 : 1;
          ctx.font = '750 ' + size + 'px ' + FONT;
          const tw = ctx.measureText(b.name).width;
          if (x1 - x0 >= tw + 6) {
            ctx.fillStyle = C.noteInk;
            const roomy = x1 - x0 >= tw + 24;
            ctx.textAlign = roomy ? 'left' : 'center';
            ctx.fillText(b.name, roomy ? x0 + 9 : (x0 + x1) / 2, y + 0.5);
            continue;
          }
          // Too short for its name: write it above, unless the previous such name is in the way.
          ctx.font = '700 11.5px ' + FONT;
          const half = ctx.measureText(b.name).width / 2;
          const cx = (x0 + x1) / 2;
          const ty = top - 8;
          if (cx - half < lastRight + 3 && Math.abs(ty - lastY) < 13) continue;
          ctx.fillStyle = C.ink;
          ctx.textAlign = 'center';
          ctx.fillText(b.name, cx, ty);
          lastRight = cx + half;
          lastY = ty;
        }
      }
      ctx.globalAlpha = 1;
    }

    /** Lets the bars fade in at the right and out before the note names at the left. */
    _drawEdges(W, H) {
      const { ctx, L, color: C } = this;
      const clear = 'rgba(' + this._rgb(C.bg).join(',') + ',0)';
      const fade = (x0, x1, x, w) => {
        const g = ctx.createLinearGradient(x0, 0, x1, 0);
        g.addColorStop(0, C.bg);
        g.addColorStop(1, clear);
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, w, H);
      };
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, L.axis, H);
      fade(L.axis, L.axis + (L.narrow ? 18 : 34), L.axis, L.narrow ? 18 : 34);
      const r = L.narrow ? 26 : 70;
      fade(W, W - r, W - r, r);
    }

    _drawLine(active, bottom) {
      const { ctx, L, color: C } = this;
      const rgb = this._rgb(C.accent).join(',');
      const g = ctx.createLinearGradient(L.hitX - 16, 0, L.hitX + 16, 0);
      g.addColorStop(0, 'rgba(' + rgb + ',0)');
      g.addColorStop(0.5, 'rgba(' + rgb + ',0.3)');
      g.addColorStop(1, 'rgba(' + rgb + ',0)');
      ctx.fillStyle = g;
      ctx.fillRect(L.hitX - 16, 8, 32, bottom - 8);
      ctx.fillStyle = C.accent;
      ctx.fillRect(L.hitX - 1.25, 8, 2.5, bottom - 8);
      if (this.additive) ctx.globalCompositeOperation = 'lighter';
      if (active && this.additive) this._drawGlow(active);
      for (const ring of this.rings) {
        const k = ring.age / 0.4;
        ctx.globalAlpha = (1 - k) * 0.8;
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 2.5 * (1 - k) + 0.5;
        ctx.beginPath();
        ctx.arc(L.hitX, ring.y, L.pillH * (0.4 + k * 1.3), 0, TAU);
        ctx.stroke();
      }
      for (const s of this.sparks) {
        const k = 1 - s.age / s.life;
        ctx.globalAlpha = k;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (0.5 + k * 0.5), 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    _drawGlow(active) {
      const { ctx, L, color: C } = this;
      const y = L.y(active.midi);
      const a = this._rgb(active.altered ? C.alt : C.note).join(',');
      const r = L.pillH * 1.7;
      const glow = ctx.createRadialGradient(L.hitX, y, 0, L.hitX, y, r);
      glow.addColorStop(0, 'rgba(' + a + ',0.7)');
      glow.addColorStop(0.35, 'rgba(' + a + ',0.26)');
      glow.addColorStop(1, 'rgba(' + a + ',0)');
      ctx.fillStyle = glow;
      ctx.fillRect(L.hitX - r, y - r, r * 2, r * 2);
    }

    _drawAxis(active) {
      const { ctx, L, color: C } = this;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      // Crowded names are skipped, never the one that is sounding.
      const taken = [];
      const free = (y) => taken.every((t) => Math.abs(t - y) >= 13);
      const put = (p, on) => {
        const y = L.y(p.midi);
        taken.push(y);
        ctx.font = (on ? '800 ' : '650 ') + (L.narrow ? 11.5 : 13) + 'px ' + FONT;
        ctx.fillStyle = on ? C.accent : C.muted;
        ctx.fillText(p.name, L.axis - 8, y + 0.5);
      };
      const current = active && this.pitches.find((p) => p.midi === active.midi);
      if (current) put(current, true);
      for (const p of this.pitches) if (p !== current && free(L.y(p.midi))) put(p, false);
    }

    _drawHoles(active) {
      const { ctx, L, color: C } = this;
      const f = active && active.fingering;
      const r = L.laneH * 0.4;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.font = '700 ' + (L.narrow ? 10 : 11.5) + 'px ' + FONT;
      for (let i = 0; i < 8; i++) {
        const y = L.laneY(i);
        const s = f ? f[i] : 'o';
        ctx.fillStyle = s === 'o' ? C.muted : C.accent;
        ctx.fillText(String(i), L.axis - 8, y + 0.5);
        ctx.beginPath();
        ctx.arc(L.hitX, y, r, 0, TAU);
        ctx.fillStyle = s === 'x' ? C.accent : C.bg;
        ctx.fill();
        if (s === 'h') {
          ctx.beginPath();
          ctx.arc(L.hitX, y, r, 0, Math.PI);
          ctx.closePath();
          ctx.fillStyle = C.accent;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(L.hitX, y, r, 0, TAU);
        ctx.strokeStyle = C.accent;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      if (L.narrow) return;
      ctx.font = '750 9.5px ' + FONT;
      ctx.fillStyle = C.muted;
      ctx.textAlign = 'center';
      for (const [text, a, b] of [['SOL EL', 0, 3], ['SAĞ EL', 4, 7]]) {
        ctx.save();
        ctx.translate(20, (L.laneY(a) + L.laneY(b)) / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText(text, 0, 0);
        ctx.restore();
      }
    }

    /** "#rrggbb" to [r, g, b]; the flow colors in app.css are written that way. */
    _rgb(hex) {
      const n = parseInt(hex.slice(1), 16);
      return [n >> 16 & 255, n >> 8 & 255, n & 255];
    }

    /** Index of the note nearest to a musical position. */
    nearest(w) {
      let best = -1;
      let dist = Infinity;
      for (const b of this.bars) {
        const d = Math.abs(b.w0 - w);
        if (d < dist) { dist = d; best = b.index; }
      }
      return best;
    }

    _bindPointer() {
      const c = this.canvas;
      c.addEventListener('pointerdown', (e) => {
        if (e.button) return;
        this.drag = { id: e.pointerId, x: e.clientX, from: this.target, w: this.target, moved: false };
        try { c.setPointerCapture(e.pointerId); } catch (err) { /* a synthetic pointer has nothing to capture */ }
      });
      c.addEventListener('pointermove', (e) => {
        const d = this.drag;
        if (!d || d.id !== e.pointerId) return;
        const dx = e.clientX - d.x;
        if (!d.moved && Math.abs(dx) < 7) return;
        d.moved = true;
        d.w = clamp(d.from - dx / this.L.px, 0, this.endW);
        const i = this.nearest(d.w);
        if (i >= 0 && (i !== this.player.cursor || this.player.playing)) this.hooks.onScrub(i);
        this.kick();
      });
      const done = (e) => {
        const d = this.drag;
        if (!d || d.id !== e.pointerId) return;
        this.drag = null;
        if (!d.moved) {
          if (e.type === 'pointerup') this._pick(e);
          return;
        }
        this.kick();
      };
      c.addEventListener('pointerup', done);
      c.addEventListener('pointercancel', done);
    }

    _pick(e) {
      const box = this.canvas.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      let best = 28;
      let index = -1;
      for (const h of this.hits || []) {
        const dx = Math.max(h.x0 - x, 0, x - h.x1);
        const dy = Math.max(Math.abs(h.y - y) - this.L.pillH / 2, 0);
        const d = Math.hypot(dx, dy);
        if (d < best) { best = d; index = h.index; }
      }
      if (index >= 0) this.hooks.onPick(index);
    }
  }

  BF.flow = { Flow, noteBars, fingerBars, scaleFor };
})(typeof window !== 'undefined' ? window : globalThis);
