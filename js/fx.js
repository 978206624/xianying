/* ============================================================
 * fx.js — 沉浸演出：开场过场、道具卡、拾取动画、近景
 * Presentation only: intro cutscene, item card, pickup fly-in, close-ups.
 * 只改画面，不改状态——背包/线索/谜题状态仍在原处同步更新（烟测依赖这一点）。
 * Visual only: game state still changes synchronously where it always did.
 * ============================================================ */
'use strict';

/** 能否演出（无头测试里没有 Image / 真 DOM）/ can we animate? (not in headless smoke) */
function fxOn() {
  return typeof Image !== 'undefined' && typeof document !== 'undefined' &&
    !!document.documentElement && !!document.body && typeof document.body.getBoundingClientRect === 'function';
}
const fxWait = (ms) => new Promise(r => setTimeout(r, ms));
/** 当前是否有叠层打开 / any overlay open? */
function anyOverlay() {
  return fxOn() && !!document.querySelector('.overlay.show, #cutscene.show');
}

/* ============================================================
 * 开场过场 / intro cutscene
 * 外景推近 → 暗房显影（照片里浮出大堂和柜台后的新娘）→ 关门一震
 * exterior push-in → developing print (lobby + bride) → door slams
 * ============================================================ */
const Cutscene = {
  _skip: null,

  /** 播放；点一下跳到结尾 / play; tap to skip to the end */
  async play() {
    const cs = fxOn() && document.getElementById('cutscene');
    if (!cs) return;
    let skipped = false;
    const step = (ms) => skipped ? Promise.resolve() : new Promise(r => { Cutscene._skip = r; setTimeout(r, ms); });
    cs.onclick = () => { skipped = true; if (Cutscene._skip) Cutscene._skip(); };

    cs.className = 'show phase-exterior';
    await step(2600);                        // 外景推近 / push in on the shopfront
    cs.className = 'show phase-black';
    await step(700);
    cs.className = 'show phase-develop';     // 显影 / the print develops
    if (!skipped && SoundFX.whoosh) SoundFX.whoosh();
    await step(2600);
    cs.className = 'show phase-develop phase-ghost'; // 柜台后浮出新娘 / bride appears
    await step(1900);
    cs.className = 'show phase-slam';        // 门合上 / the door slams
    if (!skipped) { SoundFX.slam(); if (typeof Ambience !== 'undefined') Ambience.start(); }
    const stage = document.getElementById('stage');
    if (stage && !skipped) { stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); }
    await step(650);
    cs.className = 'show phase-out';
    await fxWait(600);
    cs.className = '';
    cs.onclick = null;
    Cutscene._skip = null;
  }
};

/* ============================================================
 * 道具小卡 / item peek
 * 点背包道具 = 直接使用（选中），同时在背包上方弹出一张不挡操作的小卡：
 * 道具大图翻出来 + 名字 + 描述，几秒后自动收起。
 * Tapping an item uses (selects) it right away; a non-blocking card above the
 * bag shows the item art, name and description, then fades out.
 * ============================================================ */
const ItemCard = {
  _timer: null,

  /** 背包格子被点 / an inventory slot was tapped */
  tap(id) {
    Items.select(id); // 原有逻辑不变：选中/取消/组合/阅读 / unchanged behaviour
    if (state.selectedItem === id) ItemCard.peek(id);
    else ItemCard.hide();
  },

  peek(id) {
    const el = fxOn() && document.getElementById('item-peek');
    if (!el) return;
    const it = ITEMS[id];
    document.getElementById('item-peek-art').innerHTML = Art.has('item-' + id)
      ? '<img src="assets/items/' + id + '.webp" alt="">'
      : '<div class="item-card-svg">' + it.icon + '</div>';
    document.getElementById('item-peek-name').textContent = it.name;
    document.getElementById('item-peek-desc').textContent = itemDesc(it);
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    clearTimeout(ItemCard._timer);
    ItemCard._timer = setTimeout(ItemCard.hide, 4200);
  },

  hide() {
    const el = fxOn() && document.getElementById('item-peek');
    if (el) el.classList.remove('show');
  }
};

/* ============================================================
 * 拾取动画 / pickup fly-in
 * 道具大图在画面中央亮一下，再飞进背包格子。排队播放，有叠层时等它关掉。
 * The item pops up centre-screen, then flies into its slot. Queued; waits for overlays.
 * ============================================================ */
const Pickup = {
  _queue: [],
  _busy: false,
  hold: false, // 开启演出播放时先别飞 / hold while an opening plays

  show(id) {
    if (!fxOn()) return;
    Pickup._queue.push(id);
    if (!Pickup._busy) Pickup._run();
  },

  async _run() {
    Pickup._busy = true;
    while (Pickup._queue.length) {
      // 近景在点按后约 40ms 才打开，先等它出现再判断 / close-ups open ~40 ms after the tap
      await fxWait(150);
      // 等叠层（近景、密码锁、阅读……）关掉，最多 20 秒 / wait for overlays, max 20 s
      for (let t = 0; (anyOverlay() || Pickup.hold) && t < 150; t++) await fxWait(200);
      await Pickup._one(Pickup._queue.shift());
    }
    Pickup._busy = false;
  },

  async _one(id) {
    const it = ITEMS[id];
    if (!it) return;
    const slotIdx = state.inventory.indexOf(id);
    const slot = slotIdx >= 0 ? document.querySelectorAll('#inv-slots .inv-item')[slotIdx] : null;
    const fx = document.createElement('div');
    fx.className = 'pickup-fx';
    fx.innerHTML = (Art.has('item-' + id) ? '<img src="assets/items/' + id + '.webp" alt="">'
      : '<div class="item-card-svg">' + it.icon + '</div>') +
      '<span class="pickup-name">' + T('获得 · {0}', it.name) + '</span>';
    document.body.appendChild(fx);
    SoundFX.ding();
    await fxWait(1100);
    if (slot) {
      slot.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      const a = fx.getBoundingClientRect();
      const b = slot.getBoundingClientRect();
      const dx = (b.left + b.width / 2) - (a.left + a.width / 2);
      const dy = (b.top + b.height / 2) - (a.top + a.height / 2);
      fx.classList.add('fly');
      fx.style.transform = 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) scale(.22)';
      await fxWait(620);
      slot.classList.remove('landed'); void slot.offsetWidth; slot.classList.add('landed');
    } else {
      fx.classList.add('fade');
      await fxWait(400);
    }
    fx.remove();
  }
};

/* ============================================================
 * 近景 / close-ups
 * 点物件时弹出这件东西的近景图，配上原来的调查文字。图不存在就照旧只显示消息条。
 * Tapping an object shows its own close-up picture with the usual line of text.
 * Without the picture the game falls back to the message bar as before.
 * ============================================================ */
const CLOSEUPS = [
  // 大堂 / lobby
  'main-door', 'window', 'phone', 'wall-clock', 'makeup-chart', 'family-photo', 'wall-frame',
  'counter', 'price-table', 'counter-drawer', 'small-drawer', 'mirror', 'altar', 'incense',
  'matches', 'wooden-box',
  // 暗房 / darkroom
  'formula-page', 'photo-stand', 'dev-tray', 'alcove'
];

/** 近景里画着可拾取道具的：只在拿到道具那一下显示，拿走后不再显示
 * close-ups that show a pickable item: only on the tap that picks it up */
const CLOSEUP_WITH_PICKUP = { 'counter-drawer': true, matches: true };

/** 打开过的东西换成「打开后」的近景 / opened containers show their opened close-up */
function closeupSrc(id) {
  const alt = (id === 'wooden-box' && state.boxOpen) ? 'wooden-box-empty'
    : (id === 'small-drawer' && state.smallDrawerOpen) ? 'small-drawer-empty'
    : (id === 'alcove' && state.alcoveTaken) ? 'alcove-empty' : null;
  return (alt && Art.has('closeup-' + alt)) ? alt : id;
}

const Closeup = {
  /**
   * 热点处理完后调用 / called after a hotspot was handled.
   * seq: 处理前的消息序号，用来判断这次点按有没有新文字 / msg counter before handling
   * invBefore: 处理前背包数量 / inventory size before handling
   */
  maybe(id, seq, invBefore) {
    if (!fxOn() || !Art.has('closeup-' + id)) return;
    if (OpenFx.active) return; // 正在播开启演出 / an opening is playing
    if (CLOSEUP_WITH_PICKUP[id] && !(state.inventory.length > invBefore)) return;
    // 谜题可能刚打开了自己的叠层（镜子、密码锁、补脸……），稍等再判断
    // a puzzle may have just opened its own overlay; check after it settles
    setTimeout(() => {
      if (anyOverlay()) return;
      const s = Scene.find(id);
      const text = _msgSeq > seq ? _lastMsg : (s && (typeof s.text === 'function' ? s.text() : s.text)) || '';
      Closeup.open(id, text);
    }, 40);
  },

  open(id, text) {
    const ov = document.getElementById('closeup');
    const img = document.getElementById('closeup-img');
    const s = Scene.find(id);
    img.src = 'assets/closeups/' + closeupSrc(id) + '.webp';
    img.alt = s ? s.label : '';
    document.getElementById('closeup-name').textContent = s ? s.label : '';
    document.getElementById('closeup-text').textContent = text;
    // 挂钟近景：指针跟着游戏时间走 / clock close-up: hands follow game time
    const hands = document.getElementById('closeup-hands');
    if (hands) {
      hands.classList.toggle('hidden', id !== 'wall-clock');
      if (id === 'wall-clock') {
        const m = state.clockMin % 60, h = Math.floor(state.clockMin / 60) % 12;
        hands.style.setProperty('--hour', (h * 30 + m * 0.5) + 'deg');
        hands.style.setProperty('--min', (m * 6) + 'deg');
      }
    }
    if (typeof Eggs !== 'undefined') Eggs.decorate(id); // 恐怖彩蛋 / horror eggs
    const bar = document.getElementById('msgbar');
    if (bar) bar.classList.remove('show'); // 文字已在近景里 / text is shown in the close-up
    img.classList.remove('enter'); void img.offsetWidth; img.classList.add('enter');
    ov.onclick = () => Closeup.close();
    ov.classList.add('show');
  },

  close() {
    const ov = document.getElementById('closeup');
    if (ov) ov.classList.remove('show');
  }
};

/* ============================================================
 * 开启演出 / opening animations
 * 关着的近景 → 锁「咔」一声、画面一震 → 淡入打开后的近景（里面的东西）→ 文字；
 * 关掉后，道具再飞进背包。小抽屉的演出叠在族谱阅读页上面，关掉后看到阅读页。
 * closed close-up → click + jolt → opened close-up with its contents → caption;
 * pickups fly in after it closes. The small drawer plays above the genealogy page.
 * ============================================================ */
const OPENINGS = {
  'wooden-box':   { from: 'wooden-box',   to: 'wooden-box-open',   sound: 'creak' },
  'small-drawer': { from: 'small-drawer', to: 'small-drawer-open', sound: 'creak' },
  'alcove':       { from: 'alcove',       to: 'alcove-open',       sound: 'scrape' }
};

const OpenFx = {
  active: false,

  /** text: 说明文字；over: 叠在已打开的叠层上（不等它关）/ caption; play above an open overlay */
  play(id, text, over) {
    const o = OPENINGS[id];
    if (!fxOn() || !o || !Art.has('closeup-' + o.to)) return false;
    OpenFx.active = true;
    Pickup.hold = true;
    const start = () => OpenFx._run(id, o, text);
    if (over) start();
    else {
      // 等密码锁之类的叠层先关掉 / let the code lock overlay close first
      let n = 0;
      const wait = () => (document.querySelector('.overlay.show:not(#closeup)') && n++ < 40) ? setTimeout(wait, 60) : start();
      setTimeout(wait, 60);
    }
    return true;
  },

  _run(id, o, text) {
    const ov = document.getElementById('closeup');
    const img = document.getElementById('closeup-img');
    const img2 = document.getElementById('closeup-img2');
    const frame = ov.querySelector('.closeup-frame');
    const cap = ov.querySelector('.closeup-caption');
    const s = Scene.find(id);
    document.getElementById('closeup-name').textContent = s ? s.label : '';
    document.getElementById('closeup-text').textContent = text || '';
    const hands = document.getElementById('closeup-hands');
    if (hands) hands.classList.add('hidden');
    const egg = document.getElementById('closeup-egg');
    if (egg) { egg.className = ''; egg.innerHTML = ''; }
    img.src = 'assets/closeups/' + o.from + '.webp';
    img2.src = 'assets/closeups/' + o.to + '.webp';
    ov.classList.add('opening', 'show');
    ov.classList.remove('opened');
    const bar = document.getElementById('msgbar');
    if (bar) bar.classList.remove('show');
    let done = false;
    const reveal = () => { // 打开后：暖光、文字 / opened: warm glow, caption
      if (SoundFX[o.sound]) SoundFX[o.sound]();
      ov.classList.add('opened');
      setTimeout(() => { done = true; }, 700);
    };
    if (typeof Interact !== 'undefined' && OPEN_STEPS[id]) {
      // 亲手打开（js/interact.js）；完成前点画面不会关 / hands-on; taps don't close it until done
      frame.classList.remove('jolt'); void frame.offsetWidth; frame.classList.add('jolt');
      SoundFX.latch();
      Interact.run(id, o).then(reveal);
    } else {
      setTimeout(() => { SoundFX.latch(); frame.classList.remove('jolt'); void frame.offsetWidth; frame.classList.add('jolt'); }, 500);
      setTimeout(reveal, 1000);
    }
    ov.onclick = (e) => {
      if (!done) return; // 交互进行中 / still opening
      ov.classList.remove('show', 'opening', 'opened');
      ov.onclick = null;
      OpenFx.active = false;
      Pickup.hold = false;
      ScenePatch.sync();
    };
  }
};

/* ============================================================
 * 场景补丁 / scene patches
 * 打开后，大堂、暗房图上对应位置换成打开的样子（截图改出来的一小块，边缘羽化叠回原位）。
 * After opening, a feathered patch of the "open" look is laid over the scene at the same spot.
 * 坐标：crop 中心 x/y、宽（% 图宽）、宽高比，与 tools/art-manifest.mjs 的 patch() 一致。
 * ============================================================ */
const SCENE_PX = { w: 941, h: 1672 }; // 大堂、暗房图尺寸 / scene art size
const PATCHES = [
  { id: 'wooden-box',   area: 'lobby',    cx: 72, cy: 80, w: 40, ratio: 1.125, on: () => state.boxOpen },
  { id: 'small-drawer', area: 'lobby',    cx: 77, cy: 67, w: 20, ratio: 1.4,   on: () => state.smallDrawerOpen },
  { id: 'alcove',       area: 'darkroom', cx: 85, cy: 49, w: 22, ratio: 1.24,  on: () => state.alcoveTaken }
];

const ScenePatch = {
  init() {
    if (!fxOn()) return;
    for (const p of PATCHES) {
      if (!Art.has('patch-' + p.id)) continue;
      const host = document.getElementById('scene-' + p.area);
      if (!host || host.querySelector('.scene-patch[data-patch="' + p.id + '"]')) continue;
      // 与 gen-art.mjs cropRef 同样的取整与夹边 / same rounding/clamping as cropRef
      const cw = Math.round(SCENE_PX.w * p.w / 100), ch = Math.round(cw / p.ratio);
      const left = Math.max(0, Math.min(SCENE_PX.w - cw, Math.round(SCENE_PX.w * p.cx / 100 - cw / 2)));
      const top = Math.max(0, Math.min(SCENE_PX.h - ch, Math.round(SCENE_PX.h * p.cy / 100 - ch / 2)));
      const el = document.createElement('div');
      el.className = 'scene-patch';
      el.dataset.patch = p.id;
      el.style.left = (100 * left / SCENE_PX.w) + '%';
      el.style.top = (100 * top / SCENE_PX.h) + '%';
      el.style.width = (100 * cw / SCENE_PX.w) + '%';
      el.style.height = (100 * ch / SCENE_PX.h) + '%';
      el.style.backgroundImage = "url('assets/patches/" + p.id + ".webp')";
      host.querySelector('.scene-bg').after(el);
    }
    ScenePatch.sync();
    if (!ScenePatch._timer) ScenePatch._timer = setInterval(ScenePatch.sync, 500); // 回溯后也跟着变 / follows rollback too
  },
  sync() {
    if (!fxOn()) return;
    for (const p of PATCHES) {
      const el = document.querySelector('.scene-patch[data-patch="' + p.id + '"]');
      // 开启演出播放中先不换，关掉近景时再换 / switch after the opening close-up closes
      if (el) el.classList.toggle('on', !!p.on() && !OpenFx.active);
    }
  }
};
