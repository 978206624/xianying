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

  /** 转轮一格的咔嗒 / one click of a lock wheel */
  tick() {
    if (this.muted) return;
    const ctx = this._ctx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const src = this._noise(ctx, 0.03);
    const f = ctx.createBiquadFilter();
    f.type = 'highpass'; f.frequency.value = 2500;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.25, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    src.connect(f).connect(g).connect(ctx.destination);
    src.start(t);
  },

  /** 木头吱呀（开箱、拉抽屉）/ wooden creak */
  creak() {
    if (this.muted) return;
    const ctx = this._ctx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(180, t);
    o.frequency.linearRampToValueAtTime(260, t + 0.35);
    o.frequency.linearRampToValueAtTime(150, t + 0.8);
    const lfo = ctx.createOscillator(); // 一顿一顿的摩擦 / stick-slip judder
    const lg = ctx.createGain();
    lfo.frequency.value = 23; lg.gain.value = 40;
    lfo.connect(lg).connect(o.frequency);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
    o.connect(f).connect(g).connect(ctx.destination);
    o.start(t); lfo.start(t); o.stop(t + 0.9); lfo.stop(t + 0.9);
  },

  /** 砖块摩擦（抽砖）/ brick scraping out of the wall */
  scrape() {
    if (this.muted) return;
    const ctx = this._ctx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const src = this._noise(ctx, 0.7);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.setValueAtTime(1400, t); f.frequency.linearRampToValueAtTime(500, t + 0.6);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.2, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
    src.connect(f).connect(g).connect(ctx.destination);
    src.start(t);
  },

  /** 敲门：三下闷响 / three muffled knocks on wood */
  knock() {
    if (this.muted) return;
    const ctx = this._ctx();
    if (!ctx) return;
    [0, 0.42, 0.84].forEach((t) => {
      const at = ctx.currentTime + t;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, at);
      osc.frequency.exponentialRampToValueAtTime(60, at + 0.12);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(0.55, at + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
      const src = this._noise(ctx, 0.08);
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass'; f.frequency.value = 900;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.18, at);
      ng.gain.exponentialRampToValueAtTime(0.0001, at + 0.06);
      osc.connect(g).connect(ctx.destination);
      src.connect(f).connect(ng).connect(ctx.destination);
      osc.start(at); osc.stop(at + 0.25); src.start(at);
    });
  },

  /** 惊吓音：低频一沉 + 刺耳的高音 / scare sting: low thud + dissonant high tone */
  sting() {
    if (this.muted) return;
    const ctx = this._ctx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const low = ctx.createOscillator();
    low.type = 'sawtooth';
    low.frequency.setValueAtTime(70, t);
    low.frequency.exponentialRampToValueAtTime(38, t + 1.2);
    const lg = ctx.createGain();
    lg.gain.setValueAtTime(0.0001, t);
    lg.gain.exponentialRampToValueAtTime(0.35, t + 0.03);
    lg.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    const lf = ctx.createBiquadFilter();
    lf.type = 'lowpass'; lf.frequency.value = 400;
    low.connect(lf).connect(lg).connect(ctx.destination);
    for (const fr of [1870, 1990]) { // 两个相近的高音互相打架 / two clashing high tones
      const o = ctx.createOscillator();
      o.type = 'triangle'; o.frequency.value = fr;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      o.connect(g).connect(ctx.destination);
      o.start(t); o.stop(t + 1.2);
    }
    low.start(t); low.stop(t + 1.5);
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
