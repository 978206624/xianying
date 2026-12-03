/* ============================================================
 * interact.js — 亲手打开：拨密码转轮、推开箱盖、插钥匙转锁拉抽屉、抽砖
 * Hands-on opening: spin the lock wheels, push the lid, key → turn → pull, drag the brick.
 *
 * 只改演出：谜题状态仍在原处立即生效（烟测直接调函数，不受影响）；
 * 每一步都可以「直接打开」跳过，拖不动的玩家也能继续。
 * Presentation only; state changes where it always did. Every step can be skipped.
 *
 * 部件不是新图：直接从「关着」的近景图上按多边形裁出来（箱盖、抽屉面、砖），
 * 原图上挖掉同一块，下面垫「打开后」的近景，拖动时部件移开、下面露出来。
 * Parts are polygons cut from the closed close-up; the base has the same hole,
 * and the opened close-up sits underneath.
 * ============================================================ */
'use strict';

/** 部件多边形（近景图 %）/ part polygons in close-up image % */
const PARTS = {
  lid:    [[0, 0], [100, 0], [100, 43], [0, 43]],
  drawer: [[11, 32], [90, 32], [90, 74], [11, 74]],
  brick:  [[12, 37], [24, 30], [81, 25], [80, 34], [79, 61], [13, 61]]
};

/** 每个容器的步骤 / steps per container */
const OPEN_STEPS = {
  'wooden-box':   [{ type: 'drag', part: 'lid', dir: 'up', dist: 0.30, hint: '向上推，掀开箱盖', sound: 'creak' }],
  'small-drawer': [{ type: 'key', target: [53, 74], hint: '把钥匙拖到锁上' },
                   { type: 'turn', hint: '向右划，转动钥匙' },
                   { type: 'drag', part: 'drawer', dir: 'down', dist: 0.24, hint: '往下拉，拉开抽屉', sound: 'creak' }],
  'alcove':       [{ type: 'drag', part: 'brick', dir: 'down', dist: 0.26, hint: '按住砖，往外抽', sound: 'scrape' }]
};

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);
/** 补间 / tween from a to b over ms, calling fn(v) */
function tween(a, b, ms, fn) {
  return new Promise((done) => {
    const t0 = performance.now();
    const step = (now) => {
      const t = clamp01((now - t0) / ms);
      fn(a + (b - a) * ease(t));
      if (t < 1) requestAnimationFrame(step); else done();
    };
    requestAnimationFrame(step);
  });
}

const Interact = {
  /** 开场装配：给密码锁换转轮 / boot: swap the keypad for lock wheels */
  init() {
    if (!fxOn()) return;
    Wheels.init();
  },

  /**
   * 交互版开启（OpenFx 调用）。返回 Promise，全部步骤完成时 resolve。
   * Hands-on opening, called by OpenFx; resolves when all steps are done.
   */
  async run(id, o) {
    const steps = OPEN_STEPS[id];
    const ov = document.getElementById('closeup');
    const frame = ov.querySelector('.closeup-frame');
    const base = document.getElementById('closeup-img');
    const under = document.getElementById('closeup-img2');
    const hint = document.getElementById('closeup-hint-gesture');
    const skip = document.getElementById('closeup-skip');
    ov.classList.add('hands-on');
    // 等图片尺寸确定 / wait for layout
    await new Promise(r => (base.complete && base.naturalWidth) ? r() : base.addEventListener('load', r, { once: true }));
    await new Promise(r => requestAnimationFrame(r));

    let skipAll = false;
    skip.onclick = (e) => { e.stopPropagation(); skipAll = true; if (Interact._cancel) Interact._cancel(); };
    skip.classList.remove('show');

    for (const st of steps) {
      if (skipAll) break;
      hint.textContent = st.hint;
      hint.dataset.dir = st.type === 'drag' ? st.dir : st.type;
      hint.classList.add('show');
      const t = setTimeout(() => skip.classList.add('show'), 5000); // 5 秒后给「直接打开」/ offer a skip after 5 s
      if (st.type === 'drag') await Interact._drag(frame, base, under, st, () => skipAll);
      else if (st.type === 'key') await Interact._key(frame, st, () => skipAll);
      else if (st.type === 'turn') await Interact._turn(frame, () => skipAll);
      clearTimeout(t);
      hint.classList.remove('show');
    }
    // 收尾：直接显示打开后的样子 / end state
    Interact._cleanup(frame, base, under);
    skip.classList.remove('show');
    ov.classList.remove('hands-on');
  },

  /* ---------- 拖动部件 / drag a part ---------- */
  _drag(frame, base, under, st, isSkipped) {
    return new Promise((resolve) => {
      const W = frame.clientWidth, H = frame.clientHeight;
      const poly = PARTS[st.part];
      // 部件：同一张关着的图，裁成多边形 / the part: same closed image clipped to the polygon
      const part = document.createElement('div');
      part.className = 'cu-part cu-part-' + st.part;
      part.style.backgroundImage = 'url("' + base.src + '")';
      part.style.clipPath = 'polygon(' + poly.map(([x, y]) => x + '% ' + y + '%').join(',') + ')';
      frame.appendChild(part);
      // 底图挖掉同一块（evenodd 路径，像素单位）/ cut the same hole out of the base
      const hole = poly.map(([x, y], i) => (i ? 'L' : 'M') + (x * W / 100).toFixed(1) + ' ' + (y * H / 100).toFixed(1)).join(' ') + ' Z';
      base.style.clipPath = 'path(evenodd, "M0 0 H' + W + ' V' + H + ' H0 Z ' + hole + '")';
      under.style.opacity = '1';

      let p = 0, startY = null, startX = null, sounded = false, finished = false;
      const apply = (v) => {
        p = v;
        part.style.transform = Interact._partTransform(st.part, v);
        part.style.opacity = String(1 - clamp01((v - 0.7) / 0.3));
        base.style.opacity = String(1 - v);
        if (!sounded && v > 0.12) { sounded = true; if (SoundFX[st.sound]) SoundFX[st.sound](); }
      };
      apply(0);
      const done = async () => {
        if (finished) return;
        finished = true;
        cleanupListeners();
        await tween(p, 1, 260, apply);
        if (st.part === 'brick') { // 砖掉下去 / the brick drops
          part.classList.add('cu-fall');
          SoundFX.shutter();
          await fxWait(450);
        }
        part.remove();
        resolve();
      };
      const down = (e) => { e.preventDefault(); startY = e.clientY; startX = e.clientX; frame.setPointerCapture && frame.setPointerCapture(e.pointerId); };
      const move = (e) => {
        if (startY === null) return;
        const d = st.dir === 'up' ? startY - e.clientY : e.clientY - startY;
        apply(clamp01(d / (st.dist * H)));
      };
      const up = async () => {
        if (startY === null) return;
        startY = null;
        if (p >= 0.5) done();                    // 过半就自己打开 / past halfway: finish
        else await tween(p, 0, 220, apply);      // 不够就弹回去 / not enough: spring back
      };
      frame.addEventListener('pointerdown', down);
      frame.addEventListener('pointermove', move);
      frame.addEventListener('pointerup', up);
      frame.addEventListener('pointercancel', up);
      const cleanupListeners = () => {
        frame.removeEventListener('pointerdown', down);
        frame.removeEventListener('pointermove', move);
        frame.removeEventListener('pointerup', up);
        frame.removeEventListener('pointercancel', up);
        Interact._cancel = null;
      };
      Interact._cancel = done;
      if (isSkipped()) done();
    });
  },

  /** 各部件随进度怎么动 / how each part moves with progress */
  _partTransform(kind, v) {
    if (kind === 'lid')    return 'perspective(900px) translateY(' + (-v * 9) + '%) rotateX(' + (v * 72) + 'deg)';
    if (kind === 'drawer') return 'translateY(' + (v * 13) + '%) scale(' + (1 + v * 0.14) + ')';
    if (kind === 'brick')  return 'translate(' + (-v * 3) + '%, ' + (v * 11) + '%) scale(' + (1 + v * 0.3) + ') rotate(' + (-v * 4) + 'deg)';
    return '';
  },

  /* ---------- 拖钥匙到锁上 / drag the key onto the lock ---------- */
  _key(frame, st, isSkipped) {
    return new Promise((resolve) => {
      const key = document.createElement('img');
      key.className = 'cu-key';
      key.src = Art.has('item-brassKey') ? 'assets/items/brassKey.webp' : '';
      key.alt = '黄铜钥匙';
      key.draggable = false;
      frame.appendChild(key);
      Interact._keyEl = key;
      const W = frame.clientWidth, H = frame.clientHeight;
      const home = { x: 50, y: 88 };
      const place = (x, y) => { key.style.left = x + '%'; key.style.top = y + '%'; };
      place(home.x, home.y);
      let dragging = false, finished = false;
      const r0 = () => frame.getBoundingClientRect();
      const done = () => {
        if (finished) return;
        finished = true;
        cleanup();
        key.classList.add('cu-key-in');           // 插进去：转正、缩一点 / slides in
        place(st.target[0], st.target[1]);
        SoundFX.shutter();
        setTimeout(resolve, 350);
      };
      const down = (e) => { e.preventDefault(); dragging = true; key.setPointerCapture && key.setPointerCapture(e.pointerId); e.stopPropagation(); };
      const move = (e) => {
        if (!dragging) return;
        const r = r0();
        place(clamp01((e.clientX - r.left) / r.width) * 100, clamp01((e.clientY - r.top) / r.height) * 100);
      };
      const up = (e) => {
        if (!dragging) return;
        dragging = false;
        const r = r0();
        const x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
        if (Math.hypot(x - st.target[0], (y - st.target[1]) * H / W) < 14) done();
        else { key.classList.add('cu-key-back'); place(home.x, home.y); setTimeout(() => key.classList.remove('cu-key-back'), 300); }
      };
      key.addEventListener('pointerdown', down);
      key.addEventListener('pointermove', move);
      key.addEventListener('pointerup', up);
      key.addEventListener('pointercancel', up);
      const cleanup = () => {
        key.removeEventListener('pointerdown', down);
        key.removeEventListener('pointermove', move);
        key.removeEventListener('pointerup', up);
        key.removeEventListener('pointercancel', up);
        Interact._cancel = null;
      };
      Interact._cancel = done;
      if (isSkipped()) done();
    });
  },

  /* ---------- 横划转钥匙 / swipe to turn the key ---------- */
  _turn(frame, isSkipped) {
    return new Promise((resolve) => {
      const key = Interact._keyEl;
      let p = 0, startX = null, finished = false;
      const apply = (v) => { p = v; if (key) key.style.setProperty('--turn', v); };
      const done = async () => {
        if (finished) return;
        finished = true;
        cleanup();
        await tween(p, 1, 200, apply);
        SoundFX.shutter();                          // 锁「咔」开了 / the padlock clicks open
        frame.classList.remove('jolt'); void frame.offsetWidth; frame.classList.add('jolt');
        await fxWait(380);
        if (key) { key.classList.add('cu-key-gone'); await fxWait(300); key.remove(); }
        Interact._keyEl = null;
        resolve();
      };
      const down = (e) => { e.preventDefault(); startX = e.clientX; frame.setPointerCapture && frame.setPointerCapture(e.pointerId); };
      const move = (e) => { if (startX !== null) apply(clamp01((e.clientX - startX) / (frame.clientWidth * 0.3))); };
      const up = async () => {
        if (startX === null) return;
        startX = null;
        if (p >= 0.6) done(); else await tween(p, 0, 180, apply);
      };
      frame.addEventListener('pointerdown', down);
      frame.addEventListener('pointermove', move);
      frame.addEventListener('pointerup', up);
      frame.addEventListener('pointercancel', up);
      const cleanup = () => {
        frame.removeEventListener('pointerdown', down);
        frame.removeEventListener('pointermove', move);
        frame.removeEventListener('pointerup', up);
        frame.removeEventListener('pointercancel', up);
        Interact._cancel = null;
      };
      Interact._cancel = done;
      if (isSkipped()) done();
    });
  },

  _cleanup(frame, base, under) {
    frame.querySelectorAll('.cu-part, .cu-key').forEach(e => e.remove());
    base.style.clipPath = '';
    base.style.opacity = '';
    under.style.opacity = '';
    Interact._keyEl = null;
    Interact._cancel = null;
  }
};

/* ============================================================
 * 密码转轮 / combination lock wheels
 * 四个黄铜转轮，上下拖动或点上/下半边拨数字；「拉开锁扣」提交。
 * 仍然写 Puzzles._code、调用 Puzzles._submitCode()，原键盘留在页面里（隐藏）给烟测用。
 * Four brass wheels; drag or tap to spin. Still writes Puzzles._code and calls
 * Puzzles._submitCode(); the old keypad stays (hidden) for the smoke test.
 * ============================================================ */
const Wheels = {
  vals: [0, 0, 0, 0],

  init() {
    const host = document.getElementById('code-wheels');
    if (!host || typeof Puzzles === 'undefined') return;
    document.documentElement.classList.add('has-wheels');
    host.innerHTML = '';
    for (let i = 0; i < 4; i++) {
      const w = document.createElement('div');
      w.className = 'wheel';
      w.dataset.i = i;
      w.innerHTML = '<div class="wheel-strip"></div>';
      host.appendChild(w);
      Wheels._wire(w, i);
    }
    document.getElementById('code-pull').onclick = () => {
      Puzzles._code = Wheels.vals.join('');
      Puzzles._submitCode();
    };
    // 每次打开密码锁都从 0000 开始 / reset to 0000 each time the lock opens
    const openCode = Puzzles.openCode;
    Puzzles.openCode = function (onOk) {
      openCode.call(Puzzles, onOk);
      Wheels.vals = [0, 0, 0, 0];
      Wheels.render();
    };
    // 错码时转轮一抖 / shake the wheels on a wrong code
    const submit = Puzzles._submitCode;
    Puzzles._submitCode = function () {
      submit.call(Puzzles);
      if (document.getElementById('code-overlay').classList.contains('show') && Puzzles._code.length === 4) {
        host.classList.remove('wrong'); void host.offsetWidth; host.classList.add('wrong');
      }
    };
    Wheels.render();
  },

  render() {
    document.querySelectorAll('#code-wheels .wheel').forEach((w, i) => {
      const v = Wheels.vals[i];
      const strip = w.querySelector('.wheel-strip');
      strip.style.setProperty('--off', '0');
      strip.innerHTML = [-2, -1, 0, 1, 2].map(d => '<span' + (d === 0 ? ' class="cur"' : '') + '>' + ((v + d + 10) % 10) + '</span>').join('');
      w.setAttribute('aria-label', '第 ' + (i + 1) + ' 位：' + v);
    });
  },

  _step(i, d) {
    Wheels.vals[i] = (Wheels.vals[i] + d + 10) % 10;
    Wheels.render();
    if (SoundFX.tick) SoundFX.tick(); else SoundFX.candle();
  },

  _wire(w, i) {
    let y0 = null, moved = 0, acc = 0;
    const strip = () => w.querySelector('.wheel-strip');
    const cell = () => w.clientHeight / 3;
    w.addEventListener('pointerdown', (e) => { e.preventDefault(); y0 = e.clientY; moved = 0; acc = 0; w.setPointerCapture && w.setPointerCapture(e.pointerId); });
    w.addEventListener('pointermove', (e) => {
      if (y0 === null) return;
      const dy = e.clientY - y0;
      moved = Math.max(moved, Math.abs(dy));
      // 每拖过一格跳一个数：往下拖把上面的数拉到中间 / one digit per cell; dragging down brings the upper digit in
      const n = Math.trunc((dy - acc) / cell());
      if (n) { acc += n * cell(); Wheels._step(i, -n); }
      strip().style.setProperty('--off', ((dy - acc) / cell()).toFixed(3));
    });
    const end = (e) => {
      if (y0 === null) return;
      if (moved < 6) { // 轻点上面的数字往回拨，点下面的往前拨 / tap the digit above or below to move to it
        const r = w.getBoundingClientRect();
        Wheels._step(i, e.clientY < r.top + r.height / 2 ? -1 : 1);
      }
      y0 = null;
      strip().style.setProperty('--off', '0');
    };
    w.addEventListener('pointerup', end);
    w.addEventListener('pointercancel', end);
  }
};
