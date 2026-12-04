/* ============================================================
 * audio.js — WebAudio 合成音效与环境声 / synthesized SFX + ambience
 * 全部现场合成，不用任何音频文件（无版权问题，离线可用）。默认开启，右上角可关。
 * 保留了加载录音的接口（SFX_FILES），目前为空；有录音时优先播放，没有就用合成音。
 * Everything is synthesized live. A hook for recorded samples remains (SFX_FILES, empty).
 *
 * 两条总线：sfx（事件音效）与 amb（环境声）。惊吓前只压环境声，惊吓音照样响。
 * Two buses: sfx and amb. Scares duck only the ambience, never the sting.
 * ============================================================ */
'use strict';

/**
 * 可选的真实录音（key → 路径）。目前为空：全部音效现场合成。
 * 只放允许随开源仓库再分发的文件（例如 CC0），并在 assets/sfx/CREDITS.txt 注明来源。
 * Mixkit 等素材库的授权禁止「与源文件一起」再分发，不能放进本仓库。
 * Optional recorded samples. Empty: every sound is synthesized. Only add files whose
 * licence allows redistribution in a public source repo (e.g. CC0), with credits.
 */
const SFX_FILES = {};

const SoundFX = {
  // 默认开启；设置里关过就记住 / on by default, remembers the setting
  muted: (() => { try { return localStorage.getItem('xy-sound') === 'off'; } catch (e) { return false; } })(),
  ctx: null,
  _windStop: null,
  _windIsSynth: false,
  _buffers: {},
  _preloaded: false,

  /** 惰性创建 AudioContext 与两条总线 / lazy init + buses */
  _ctx() {
    if (!this.ctx) {
      const AC = (typeof window !== 'undefined') && (window.AudioContext || window.webkitAudioContext);
      if (!AC) return null;
      this.ctx = new AC();
      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 0.9;
      this.ambBus = this.ctx.createGain();
      this.ambBus.gain.value = 1;
      // 轻微压缩，避免几个声音叠在一起爆音 / gentle limiter
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 6;
      this.sfxBus.connect(comp);
      this.ambBus.connect(comp);
      comp.connect(this.ctx.destination);
      this._preloadSamples();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },
  /** 异步预加载真实音效采样；失败时静默忽略，自动回退合成音 */
  _preloadSamples() {
    if (this._preloaded || !this.ctx || typeof fetch !== 'function') return;
    this._preloaded = true;
    const ctx = this.ctx;
    Object.keys(SFX_FILES).forEach((key) => {
      fetch(SFX_FILES[key])
        .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject()))
        .then((ab) => ctx.decodeAudioData(ab))
        .then((buf) => {
          this._buffers[key] = buf;
          // 若开场时夜风采样尚未就绪而先起了合成风，解码完成后无缝切换为真实夜风
          if (key === 'wind' && this._windIsSynth && !this.muted && typeof Ambience !== 'undefined' && Ambience.on) {
            this.stopWind();
            this.wind();
          }
        })
        .catch(() => {});
    });
  },
  /** 播放已加载的真实采样；未就绪时返回 false 以便回退合成音 */
  _playSample(key, opts) {
    const buf = this._buffers[key];
    if (!buf || !this.ctx) return false;
    const o = opts || {};
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    if (o.rate) src.playbackRate.value = o.rate;
    const g = ctx.createGain();
    g.gain.value = o.gain != null ? o.gain : 0.8;
    src.connect(g).connect(o.out || this._out());
    src.start(o.when != null ? o.when : ctx.currentTime);
    return true;
  },
  /** 事件音效的出口 / where SFX go */
  _out() { return this.sfxBus; },

  /** 用户第一次点击时解锁声音（浏览器要求）/ unlock on the first user gesture */
  unlock() {
    if (this.muted) return;
    this._ctx();
    this._syncButton();
  },
  _syncButton() {
    const btn = typeof document !== 'undefined' && document.getElementById('audio-toggle');
    if (btn) btn.textContent = this.muted ? '🔇' : '🔊';
  },

  /* ---------- 小工具 / helpers ---------- */
  /** 噪声源 / noise buffer source */
  _noise(ctx, dur) {
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    return src;
  },
  /** 起音—衰减包络 / attack–decay envelope on a new gain node */
  _env(ctx, t, peak, attack, decay, out) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    g.connect(out || this._out());
    return g;
  },
  /** 一个音 / one oscillator note */
  _tone(type, f0, f1, t, peak, attack, decay, out) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + attack + decay);
    o.connect(this._env(ctx, t, peak, attack, decay, out));
    o.start(t); o.stop(t + attack + decay + 0.05);
    return o;
  },
  /** 一段滤波噪声 / one burst of filtered noise */
  _hiss(filterType, freq, q, t, peak, attack, decay, out, freqEnd) {
    const ctx = this.ctx;
    const src = this._noise(ctx, attack + decay + 0.05);
    const f = ctx.createBiquadFilter();
    f.type = filterType; f.frequency.setValueAtTime(freq, t); f.Q.value = q || 1;
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + attack + decay);
    src.connect(f).connect(this._env(ctx, t, peak, attack, decay, out));
    src.start(t);
    return src;
  },
  /** 可以发声时返回当前时间 / current time if sound can play, else null */
  _go() {
    if (this.muted) return null;
    const ctx = this._ctx();
    return ctx ? ctx.currentTime : null;
  },

  /** 设置界面用：开/关并记住 / used by settings: set and remember */
  setMuted(m) {
    if (m === this.muted) return;
    this.muted = m;
    try { localStorage.setItem('xy-sound', m ? 'off' : 'on'); } catch (e) {}
    if (m) { Ambience.stop(); this.stopWind(); if (this.ctx) this.ctx.suspend(); }
    else { const c = this._ctx(); if (c) c.resume(); if (typeof state !== 'undefined' && state.started) Ambience.start(); this.ding(); }
  },

  /** 开关 / toggle */
  toggle() {
    this.muted = !this.muted;
    this._syncButton();
    if (this.muted) { Ambience.stop(); this.stopWind(); }
    else { this._ctx(); if (typeof state !== 'undefined' && state.started) Ambience.start(); }
    msg(this.muted ? T('音效已关闭。') : T('音效已开启。'));
  },

  /* ============================================================
   * 事件音效 / event sounds
   * ============================================================ */

  /** 点物件：很轻的木头/纸声 / tapping an object: a soft wood/paper touch */
  tap() {
    const t = this._go(); if (t === null) return;
    this._hiss('bandpass', 1800 + Math.random() * 900, 2.5, t, 0.08, 0.004, 0.06);
    this._tone('sine', 420 + Math.random() * 80, 260, t, 0.025, 0.003, 0.07);
  },

  /** 拿到道具：一声清脆的「叮」/ picking something up: a clear little bell */
  ding() {
    const t = this._go(); if (t === null) return;
    this._tone('sine', 1318, 1318, t, 0.16, 0.004, 0.9);
    this._tone('sine', 1976, 1976, t, 0.07, 0.004, 0.6);
    this._tone('sine', 2637, 2637, t + 0.01, 0.03, 0.004, 0.35);
  },

  /** 答错：一声低沉的闷响 / wrong: a low dull thud */
  wrong() {
    const t = this._go(); if (t === null) return;
    this._tone('sine', 120, 62, t, 0.4, 0.006, 0.32);
    this._tone('triangle', 233, 180, t, 0.06, 0.006, 0.25);
    this._hiss('lowpass', 500, 0.7, t, 0.12, 0.004, 0.12);
  },

  /** 红灯点亮：电流嗡鸣 / a red safelight buzzing on */
  lampOn() {
    const t = this._go(); if (t === null) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'sawtooth'; o.frequency.value = 100;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 600; f.Q.value = 3;
    const g = this._env(ctx, t, 0.3, 0.02, 0.55);
    // 刚通电时抖两下 / flickers as it catches
    const flick = ctx.createGain();
    flick.gain.setValueAtTime(1, t);
    flick.gain.setValueAtTime(0.2, t + 0.06); flick.gain.setValueAtTime(1, t + 0.1);
    flick.gain.setValueAtTime(0.3, t + 0.16); flick.gain.setValueAtTime(1, t + 0.19);
    o.connect(f).connect(flick).connect(g);
    o.start(t); o.stop(t + 0.62);
    this._hiss('highpass', 5000, 0.7, t, 0.03, 0.002, 0.05);
  },

  /** 灯灭：「滋」一声 + 闷响 / lamps die: a zzt and a thud */
  lampOff() {
    const t = this._go(); if (t === null) return;
    const ctx = this.ctx;
    const src = this._noise(ctx, 0.3);
    const f = ctx.createBiquadFilter();
    f.type = 'highpass'; f.frequency.value = 2500;
    const am = ctx.createGain();
    const lfo = ctx.createOscillator(); lfo.type = 'square'; lfo.frequency.value = 60;
    const lg = ctx.createGain(); lg.gain.value = 0.5;
    lfo.connect(lg).connect(am.gain);
    src.connect(f).connect(am).connect(this._env(ctx, t, 0.12, 0.005, 0.22));
    src.start(t); lfo.start(t); lfo.stop(t + 0.3);
    this._tone('sine', 90, 45, t + 0.08, 0.3, 0.005, 0.35);
  },

  /** 布擦玻璃：两下沙沙 / cloth wiping glass, two strokes */
  wipe() {
    const t = this._go(); if (t === null) return;
    this._hiss('bandpass', 2600, 1.4, t, 0.3, 0.08, 0.28, null, 1700);
    this._hiss('bandpass', 2200, 1.4, t + 0.42, 0.26, 0.08, 0.3, null, 3000);
  },

  /** 毛笔落纸 / a brush stroke on paper */
  brush() {
    const t = this._go(); if (t === null) return;
    this._hiss('bandpass', 3200, 1.2, t, 0.22, 0.03, 0.26, null, 1800);
    this._hiss('lowpass', 700, 0.7, t, 0.05, 0.01, 0.1);
  },

  /** 挂钟走过 15 分钟：沉重的一声「咔」/ the clock lurches forward 15 minutes */
  clunk() {
    const t = this._go(); if (t === null) return;
    this._hiss('bandpass', 1400, 3, t, 0.22, 0.002, 0.05);
    this._tone('sine', 196, 196, t + 0.01, 0.18, 0.004, 1.6);   // 钟体余振 / the case rings
    this._tone('sine', 311, 311, t + 0.01, 0.07, 0.004, 1.1);   // 不和谐的泛音 / inharmonic partial
    this._tone('sine', 70, 42, t, 0.35, 0.005, 0.4);
  },

  /** 女声叹息（合成，非录音）/ a faint female sigh, synthesized from filtered noise */
  sigh() {
    const t = this._go(); if (t === null) return;
    const ctx = this.ctx;
    const src = this._noise(ctx, 2);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.42, t + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
    g.connect(this._out());
    // 两个共振峰慢慢往下滑，像一口气吐出来 / two formants sliding down like an exhale
    for (const [a, b, q] of [[850, 600, 9], [1450, 1050, 11]]) {
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass'; f.Q.value = q;
      f.frequency.setValueAtTime(a, t); f.frequency.exponentialRampToValueAtTime(b, t + 1.8);
      src.connect(f).connect(g);
    }
    src.start(t); src.stop(t + 2);
  },

  /** 点火烧照片 / match strike and a whoomp of flame */
  ignite() {
    const t = this._go(); if (t === null) return;
    if (this._playSample('ignite', { gain: 0.78 })) return;
    this._hiss('bandpass', 3500, 2, t, 0.2, 0.005, 0.12);
    this._hiss('lowpass', 300, 0.7, t + 0.15, 0.3, 0.2, 0.9, null, 1200);
    this._tone('sine', 80, 50, t + 0.15, 0.2, 0.15, 0.6);
  },

  /** 门重重合上 / the door slams */
  slam() {
    const t = this._go(); if (t === null) return;
    if (this._playSample('slam', { gain: 0.9 })) return;
    this._tone('sine', 75, 34, t, 0.7, 0.004, 0.6);
    this._hiss('lowpass', 900, 0.7, t, 0.35, 0.003, 0.25);
    this._hiss('bandpass', 2400, 4, t + 0.02, 0.06, 0.002, 0.4); // 门框的回响 / rattle
  },

  /** 锁扣弹开 / a latch snapping open */
  latch() {
    const t = this._go(); if (t === null) return;
    this._hiss('highpass', 3000, 0.7, t, 0.22, 0.001, 0.025);
    this._tone('square', 2100, 1400, t + 0.045, 0.05, 0.001, 0.04);
    this._hiss('highpass', 2600, 0.7, t + 0.05, 0.16, 0.001, 0.03);
  },

  /** 重物落地（砖掉下）/ something heavy hits the floor */
  thud() {
    const t = this._go(); if (t === null) return;
    this._tone('sine', 110, 48, t, 0.5, 0.003, 0.28);
    this._hiss('lowpass', 1200, 0.7, t, 0.2, 0.002, 0.12);
    this._hiss('bandpass', 1800, 2, t + 0.12, 0.05, 0.002, 0.1); // 碎屑 / grit
  },

  /** 显影：快门 + 药水晃动 / developing: shutter, then the tray sloshes */
  develop() {
    const t = this._go(); if (t === null) return;
    this.shutter();
    this._hiss('bandpass', 600, 1.2, t + 0.3, 0.1, 0.25, 0.6, null, 350);
    this._hiss('bandpass', 500, 1.2, t + 1.1, 0.07, 0.25, 0.6, null, 300);
  },

  /** 坏结局：远处的迎亲锣鼓 / bad ending: a distant wedding procession */
  procession() {
    const t = this._go(); if (t === null) return;
    const far = this.ctx.createBiquadFilter();
    far.type = 'lowpass'; far.frequency.value = 1500;
    far.connect(this._out());
    for (let i = 0; i < 4; i++) { // 锣 / gong
      const at = t + 0.3 + i * 1.6;
      this._tone('sine', 98, 92, at, 0.16, 0.01, 2.6, far);
      this._tone('sine', 156, 150, at, 0.07, 0.01, 2.0, far);
      this._tone('sine', 247, 240, at, 0.04, 0.01, 1.4, far);
    }
    for (let i = 0; i < 12; i++) { // 鼓 / drum
      const at = t + 0.3 + i * 0.4 + (i % 2 ? 0.05 : 0);
      this._tone('sine', 90, 55, at, i % 4 === 0 ? 0.22 : 0.1, 0.003, 0.18, far);
    }
    // 唢呐似的长音，忽高忽低 / a wavering reed-like note
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(587, t + 1.2);
    o.frequency.linearRampToValueAtTime(659, t + 2.4);
    o.frequency.linearRampToValueAtTime(587, t + 3.2);
    o.frequency.linearRampToValueAtTime(523, t + 4.6);
    const vib = ctx.createOscillator(); vib.frequency.value = 5.5;
    const vg = ctx.createGain(); vg.gain.value = 9; vib.connect(vg).connect(o.frequency);
    const bf = ctx.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = 1200; bf.Q.value = 1.5;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t + 1.2);
    g.gain.exponentialRampToValueAtTime(0.035, t + 1.6);
    g.gain.setValueAtTime(0.035, t + 4.2);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 5.2);
    o.connect(bf).connect(g).connect(far);
    o.start(t + 1.2); vib.start(t + 1.2); o.stop(t + 5.3); vib.stop(t + 5.3);
  },

  /** 真结局：开门，晨光，几声鸟叫 / true ending: the door opens, dawn, birds */
  dawn() {
    const t = this._go(); if (t === null) return;
    this.creak();
    for (const [f, d] of [[523, 0], [659, 0.05], [784, 0.1], [1047, 0.15]]) { // 温暖的大三和弦 / a warm major chord
      this._tone('sine', f, f, t + 0.6 + d, 0.05, 0.8, 3.2);
    }
    for (let i = 0; i < 7; i++) { // 鸟叫：快速上滑的短音 / chirps
      const at = t + 1.5 + i * 0.55 + Math.random() * 0.3;
      const base = 3000 + Math.random() * 1200;
      this._tone('sine', base, base * 1.35, at, 0.05, 0.005, 0.07);
      this._tone('sine', base * 1.1, base * 1.5, at + 0.1, 0.04, 0.005, 0.06);
    }
  },

  /* ---------- 原有音效（保留）/ original sounds, kept ---------- */

  /** 烛火噼啪 / candle crackle */
  candle() {
    const t = this._go(); if (t === null) return;
    this._hiss('bandpass', 2400, 8, t, 0.18, 0.002, 0.33);
  },

  /** 快门（照相机）/ camera shutter */
  shutter() {
    const t = this._go(); if (t === null) return;
    if (this._playSample('shutter', { gain: 0.78 })) return;
    this._tone('square', 1600, 300, t, 0.3, 0.001, 0.07);
    this._hiss('highpass', 2500, 0.7, t + 0.06, 0.12, 0.001, 0.04);
  },

  /** 转轮一格的咔嗒 / one click of a lock wheel */
  tick() {
    const t = this._go(); if (t === null) return;
    this._hiss('highpass', 2500, 0.7, t, 0.25, 0.001, 0.03);
  },

  /** 木头吱呀（开箱、拉抽屉）/ wooden creak */
  creak(out, gainScale) {
    const t = this._go(); if (t === null) return;
    if (this._playSample('creak', {
      out,
      gain: 0.65 * (gainScale || 1),
      rate: 0.92 + Math.random() * 0.16
    })) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    const b = 150 + Math.random() * 60;
    o.frequency.setValueAtTime(b, t);
    o.frequency.linearRampToValueAtTime(b * 1.45, t + 0.35);
    o.frequency.linearRampToValueAtTime(b * 0.85, t + 0.8);
    const lfo = ctx.createOscillator(); // 一顿一顿的摩擦 / stick-slip judder
    const lg = ctx.createGain();
    lfo.frequency.value = 18 + Math.random() * 10; lg.gain.value = 40;
    lfo.connect(lg).connect(o.frequency);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 4;
    o.connect(f).connect(this._env(ctx, t, 0.12 * (gainScale || 1), 0.08, 0.77, out));
    o.start(t); lfo.start(t); o.stop(t + 0.9); lfo.stop(t + 0.9);
  },

  /** 砖块摩擦（抽砖）/ brick scraping out of the wall */
  scrape() {
    const t = this._go(); if (t === null) return;
    this._hiss('bandpass', 1400, 1, t, 0.2, 0.05, 0.6, null, 500);
  },

  /** 敲门：三下闷响 / three muffled knocks on wood */
  knock() {
    const t = this._go(); if (t === null) return;
    if (this._playSample('knock', { gain: 0.85 })) return;
    [0, 0.42, 0.84].forEach((d) => {
      this._tone('sine', 140, 60, t + d, 0.55, 0.01, 0.21);
      this._hiss('bandpass', 900, 1, t + d, 0.18, 0.002, 0.06);
    });
  },

  /** 惊吓音：低频一沉 + 刺耳的高音 / scare sting: low thud + dissonant high tones */
  sting() {
    const t = this._go(); if (t === null) return;
    if (this._playSample('sting', { gain: 0.85 })) return;
    const ctx = this.ctx;
    const lf = ctx.createBiquadFilter();
    lf.type = 'lowpass'; lf.frequency.value = 400;
    lf.connect(this._out());
    this._tone('sawtooth', 70, 38, t, 0.35, 0.03, 1.37, lf);
    for (const fr of [1870, 1990]) this._tone('triangle', fr, fr, t, 0.06, 0.05, 1.05); // 两个相近的高音互相打架
  },

  /** 区域切换低鸣 / area-switch whoosh */
  whoosh() {
    const t = this._go(); if (t === null) return;
    this._hiss('lowpass', 500, 0.7, t, 0.12, 0.15, 0.45);
  },

  /** 风声循环（环境声的底层）/ wind loop (bottom layer of the ambience) */
  wind() {
    if (this.muted) return;
    const ctx = this._ctx();
    if (!ctx || this._windStop) return;
    if (this._buffers.wind) {
      const src = ctx.createBufferSource();
      src.buffer = this._buffers.wind;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass'; filter.frequency.value = 900;
      const gain = ctx.createGain();
      gain.gain.value = 0.14;
      src.connect(filter).connect(gain).connect(this.ambBus);
      src.start();
      this._windGain = gain;
      this._windFilter = filter;
      this._windIsSynth = false;
      this._windStop = () => { try { src.stop(); } catch (e) {} this._windGain = null; this._windFilter = null; };
      return;
    }
    const src = this._noise(ctx, 4);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 320;
    const gain = ctx.createGain();
    gain.gain.value = 0.05;
    const lfo = ctx.createOscillator(); // 呼吸式起伏 / breathing LFO
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.13; lfoGain.gain.value = 0.03;
    lfo.connect(lfoGain).connect(gain.gain);
    src.loop = true;
    src.connect(filter).connect(gain).connect(this.ambBus);
    src.start(); lfo.start();
    this._windGain = gain;
    this._windFilter = filter;
    this._windIsSynth = true;
    this._windStop = () => { try { src.stop(); lfo.stop(); } catch (e) {} this._windGain = null; this._windFilter = null; this._windIsSynth = false; };
  },
  stopWind() {
    if (this._windStop) { this._windStop(); this._windStop = null; }
  }
};

/* ============================================================
 * 环境声 / ambience
 * 不是配乐：风声、挂钟、木头吱呀、心跳、暗房的灯管嗡鸣。
 * 越接近午夜越密；彩蛋出现前整个环境声断掉，惊吓过后慢慢回来。
 * Not music: wind, a stuttering clock, creaks, a heartbeat, the darkroom hum.
 * Denser toward midnight; it cuts out just before a scare and creeps back after.
 * ============================================================ */
const Ambience = {
  on: false,
  _timer: null,
  _nextTick: 0,
  _nextCreak: 0,
  _nextBeat: 0,
  _hum: null,

  /** 紧张度 0–3：11:00 → 0 … 11:45 → 3；送走她后归零 / tension level */
  level() {
    if (typeof state === 'undefined' || state.solved.farewell) return 0;
    return Math.max(0, Math.min(3, Math.floor((state.clockMin - 660) / 15)));
  },

  start() {
    if (SoundFX.muted || Ambience.on) return;
    const ctx = SoundFX._ctx();
    if (!ctx) return;
    Ambience.on = true;
    SoundFX.ambBus.gain.cancelScheduledValues(ctx.currentTime);
    SoundFX.ambBus.gain.setValueAtTime(0.0001, ctx.currentTime);
    SoundFX.ambBus.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 2.5); // 慢慢进来 / fade in
    SoundFX.wind();
    const now = ctx.currentTime;
    Ambience._nextTick = now + 1.5;
    Ambience._nextCreak = now + 6 + Math.random() * 6;
    Ambience._nextBeat = now + 1;
    Ambience._timer = setInterval(Ambience._schedule, 200);
  },

  stop() {
    Ambience.on = false;
    clearInterval(Ambience._timer);
    Ambience._timer = null;
    Ambience._setHum(false);
    SoundFX.stopWind();
  },

  /** 惊吓前：环境声在 0.15 秒内断掉，ms 后用 3 秒慢慢回来 / cut the room tone, bring it back slowly */
  duck(ms) {
    const ctx = SoundFX.ctx;
    if (!ctx || !Ambience.on) return;
    const g = SoundFX.ambBus.gain, t = ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(Math.max(g.value, 0.0001), t);
    g.exponentialRampToValueAtTime(0.0001, t + 0.15);
    g.setValueAtTime(0.0001, t + (ms || 1500) / 1000);
    g.exponentialRampToValueAtTime(1, t + (ms || 1500) / 1000 + 3);
  },

  /** 结局：停掉环境声，换上结局的声音 / endings replace the ambience */
  end(type) {
    const ctx = SoundFX.ctx;
    if (ctx && Ambience.on) {
      const g = SoundFX.ambBus.gain, t = ctx.currentTime;
      g.cancelScheduledValues(t);
      g.setValueAtTime(Math.max(g.value, 0.0001), t);
      g.exponentialRampToValueAtTime(0.0001, t + 1.2);
    }
    setTimeout(Ambience.stop, 1300);
    if (type === 'true') SoundFX.dawn(); else SoundFX.procession();
  },

  /** 每 200ms 往前排一段声音 / look-ahead scheduler */
  _schedule() {
    const ctx = SoundFX.ctx;
    if (!ctx || SoundFX.muted || !Ambience.on) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    const now = ctx.currentTime, ahead = now + 0.4;
    const lvl = Ambience.level();
    const area = typeof state !== 'undefined' ? state.area : 'lobby';

    // 风越来越紧 / the wind tightens
    if (SoundFX._windGain && SoundFX._windFilter) {
      if (SoundFX._windIsSynth) {
        SoundFX._windGain.gain.setTargetAtTime(0.045 + lvl * 0.018, now, 2);
        SoundFX._windFilter.frequency.setTargetAtTime(300 + lvl * 90, now, 2);
      } else {
        SoundFX._windGain.gain.setTargetAtTime(0.12 + lvl * 0.05, now, 2);
        SoundFX._windFilter.frequency.setTargetAtTime(850 + lvl * 350, now, 2);
      }
    }
    // 暗房里是灯管的嗡鸣 / the darkroom hum
    Ambience._setHum(area === 'darkroom');

    // 挂钟：停在那里，秒针在抖——滴、滴……卡住 / the stuck clock: tick, tick… catch
    while (Ambience._nextTick < ahead) {
      const t = Ambience._nextTick;
      if (area === 'lobby') Ambience._clockTick(t, 0.018 + lvl * 0.01);
      // 越晚越乱：偶尔连抖两下，偶尔停一拍 / more erratic as it gets late
      const r = Math.random();
      Ambience._nextTick = t + (r < 0.12 + lvl * 0.06 ? 0.18 : r > 0.9 - lvl * 0.04 ? 2.2 : 1);
    }
    // 木头吱呀：远处某处 / creaks somewhere in the building
    if (Ambience._nextCreak < ahead) {
      const far = ctx.createBiquadFilter();
      far.type = 'lowpass'; far.frequency.value = 900;
      far.connect(SoundFX.ambBus);
      SoundFX.creak(far, 0.45 + lvl * 0.15);
      Ambience._nextCreak = now + Math.max(4, 16 - lvl * 4) + Math.random() * 8;
    }
    // 心跳：11:45 以后 / heartbeat from 11:45
    while (lvl >= 3 && Ambience._nextBeat < ahead) {
      const t = Math.max(Ambience._nextBeat, now);
      Ambience._beat(t);
      Ambience._nextBeat = t + 0.82;
    }
    if (lvl < 3) Ambience._nextBeat = now + 0.5;
  },

  _clockTick(t, peak) {
    if (SoundFX._playSample('clockTick', {
      when: t,
      out: SoundFX.ambBus,
      gain: Math.min(0.65, peak * 8),
      rate: 0.96 + Math.random() * 0.08
    })) return;
    SoundFX._hiss('bandpass', 3800, 6, t, peak, 0.001, 0.035, SoundFX.ambBus);
    SoundFX._tone('sine', 1900, 1900, t, peak * 0.4, 0.001, 0.05, SoundFX.ambBus);
  },

  _beat(t) {
    if (SoundFX._playSample('heartbeat', { when: t, out: SoundFX.ambBus, gain: 0.65 })) return;
    for (const [d, p] of [[0, 0.22], [0.16, 0.13]]) { // 咚—咚 / lub-dub
      SoundFX._tone('sine', 62, 40, t + d, p, 0.008, 0.16, SoundFX.ambBus);
    }
  },

  _setHum(on) {
    const ctx = SoundFX.ctx;
    if (!ctx) return;
    if (on && !Ambience._hum) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 100;
      const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 50;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.022, ctx.currentTime + 1.2);
      o.connect(f); o2.connect(f); f.connect(g).connect(SoundFX.ambBus);
      o.start(); o2.start();
      Ambience._hum = { o, o2, g };
    } else if (!on && Ambience._hum) {
      const h = Ambience._hum, t = ctx.currentTime;
      h.g.gain.setTargetAtTime(0.0001, t, 0.3);
      setTimeout(() => { try { h.o.stop(); h.o2.stop(); } catch (e) {} }, 1500);
      Ambience._hum = null;
    }
  }
};

/* 切到后台时暂停，回来再继续 / pause when the tab is hidden */
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('visibilitychange', () => {
    const ctx = SoundFX.ctx;
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (!SoundFX.muted) ctx.resume();
  });
}
