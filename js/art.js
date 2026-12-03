/* ============================================================
 * art.js — 可选美术资源探测 / optional art probing
 * 新美术（tools/art-manifest.mjs 生成）到位前，游戏用 CSS/SVG 兜底；
 * 图片加载成功后给 <html> 加 art-<key> 类，CSS 与背包据此切换。
 * Before generated art lands the game falls back to CSS/SVG; each image
 * that loads adds an `art-<key>` class on <html>.
 * ============================================================ */
'use strict';

/**
 * 场景图是否已按新构图生成（热点与画中物件对齐）。
 * true：热点变成透明点击区 + 微光；false：显示图标 + 文字（旧图兜底）。
 * Set true once lobby/darkroom art follows the layout in art-manifest.mjs.
 */
const ART_ALIGNED = true;

/** 可选资源 / optional assets */
const OPTIONAL_ART = {
  paper: 'assets/ui/paper.webp',
  wood: 'assets/ui/wood.webp',
  seal: 'assets/ui/seal.webp',
  intro: 'assets/bg/intro.webp',
  'ending-bad': 'assets/bg/ending-bad.webp',
  'ending-true': 'assets/bg/ending-true.webp',
  'photo-done': 'assets/bg/bride-photo-done.webp',
  // 立绘差分 / portrait variants
  'face-linShock': 'assets/characters/lin-shocked.webp',
  'face-linResolve': 'assets/characters/lin-resolved.webp',
  'face-linRelief': 'assets/characters/lin-relieved.webp',
  'face-shenVeil': 'assets/characters/shen-veiled.webp',
  'face-shenPeace': 'assets/characters/shen-peace.webp'
};

const Art = {
  ok: {},
  has(key) { return !!Art.ok[key]; },

  /** 逐个试加载 / try loading each asset */
  probe() {
    if (typeof Image === 'undefined') return; // 无头测试 / headless test
    const root = document.documentElement;
    if (ART_ALIGNED) root.classList.add('art-aligned');
    const all = Object.assign({}, OPTIONAL_ART);
    for (const id of Object.keys(ITEMS)) all['item-' + id] = 'assets/items/' + id + '.webp';
    if (typeof CLOSEUPS !== 'undefined') for (const id of CLOSEUPS) all['closeup-' + id] = 'assets/closeups/' + id + '.webp';
    for (const id of ['wooden-box-open', 'wooden-box-empty', 'small-drawer-open', 'small-drawer-empty', 'alcove-open', 'alcove-empty'])
      all['closeup-' + id] = 'assets/closeups/' + id + '.webp';
    if (typeof PATCHES !== 'undefined') for (const p of PATCHES) all['patch-' + p.id] = 'assets/patches/' + p.id + '.webp';
    for (const [key, src] of Object.entries(all)) {
      const im = new Image();
      im.onload = () => {
        Art.ok[key] = true;
        root.classList.add('art-' + key);
        if (key.startsWith('item-')) renderInventory();
        if (key.startsWith('patch-') && typeof ScenePatch !== 'undefined') ScenePatch.init();
      };
      im.src = src;
    }
  }
};
