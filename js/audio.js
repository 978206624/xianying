/* ============================================================
 * audio.js — WebAudio 合成音效 / synthesized SFX
 * 风声 / 烛火 / 快门 / 低频氛围，默认静音，开关切换。
 * Wind / candle / shutter synth. Muted by default.
 * ============================================================ */
'use strict';

const SoundFX = {
  muted: true,   // 默认静音 / muted by default
  ctx: null,
  _windStop: null,

  /** 惰性创建 AudioContext（须在用户手势后）/ lazy init */
  _ctx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },

  /** 噪声源 / noise buffer source */
  _noise(ctx, dur) {
    const len = ctx.sampleRate * dur;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    return src;
  },

  /** 开关 / toggle mute */
  toggle() {
    this.muted = !this.muted;
    const btn = document.getElementById('audio-toggle');
    if (btn) btn.textContent = this.muted ? '🔇' : '🔊';
    if (this.muted) { this.stopWind(); }
    else { this._ctx(); this.wind(); }
    msg(this.muted ? '音效已关闭。' : '音效已开启。');
  },

  /** 风声循环（低通白噪声）/ wind loop */
  wind() {
    if (this.muted) return;
    const ctx = this._ctx();
    if (!ctx || this._windStop) return;
    const src = this._noise(ctx, 2);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 320;
    const gain = ctx.createGain();
    gain.gain.value = 0.06;
    // 呼吸式起伏 / breathing LFO
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.13;
    lfoGain.gain.value = 0.035;
    lfo.connect(lfoGain).connect(gain.gain);
    src.loop = true;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(); lfo.start();
    this._windStop = () => { try { src.stop(); lfo.stop(); } catch (e) {} };
  },
  stopWind() {
    if (this._windStop) { this._windStop(); this._windStop = null; }
  },

  /** 烛火噼啪 / candle crackle */
  candle() {
    if (this.muted) return;
    const ctx = this._ctx();
    if (!ctx) return;
    const src = this._noise(ctx, 0.4);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass'; filter.frequency.value = 2400; filter.Q.value = 8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.18, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    src.connect(filter).connect(g).connect(ctx.destination);
    src.start();
  },

  /** 快门 / shutter click */
  shutter() {
    if (this.muted) return;
    const ctx = this._ctx();
    if (!ctx) return;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.5, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.07);
    osc.connect(g).connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.09);
  },

  /** 区域切换低鸣 / area-switch whoosh */
  whoosh() {
    if (this.muted) return;
    const ctx = this._ctx();
    if (!ctx) return;
    const src = this._noise(ctx, 0.6);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 500;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.15);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
    src.connect(filter).connect(g).connect(ctx.destination);
    src.start();
  }
};
