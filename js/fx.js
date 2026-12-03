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
    if (!skipped && SoundFX.shutter) SoundFX.shutter();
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
      for (let t = 0; anyOverlay() && t < 100; t++) await fxWait(200);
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
      '<span class="pickup-name">获得 · ' + it.name + '</span>';
    document.body.appendChild(fx);
    if (SoundFX.candle) SoundFX.candle();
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

const Closeup = {
  /**
   * 热点处理完后调用 / called after a hotspot was handled.
   * seq: 处理前的消息序号，用来判断这次点按有没有新文字 / msg counter before handling
   * invBefore: 处理前背包数量 / inventory size before handling
   */
  maybe(id, seq, invBefore) {
    if (!fxOn() || !Art.has('closeup-' + id)) return;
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
    img.src = 'assets/closeups/' + id + '.webp';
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
