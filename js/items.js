/* ============================================================
 * items.js — 物品表与背包逻辑 / items & inventory
 * 拾取、选中、useItemOn(hotspotId)。
 * 谜题模块（T2–T5）通过 Items.registerUse 注册具体用法。
 * ============================================================ */
'use strict';

/** 迷你物品图标 / tiny item icons（内联 SVG） */
const II = {
  handkerchief: '<svg viewBox="0 0 24 24"><path class="stroke" d="M5 7l7-3 7 3-3 7-4 6-4-6z" fill="none" stroke="#c9a24b" stroke-width="1.3"/><circle cx="12" cy="10" r="1.3" fill="#c9a24b"/></svg>',
  matches: '<svg viewBox="0 0 24 24"><rect x="7" y="3" width="3" height="9" fill="#8a7036"/><path d="M8.5 10c2 2 2 6 0 8-2-2-2-6 0-8z" fill="#c03030"/><path d="M8.5 19v2" stroke="#8a7036" stroke-width="1.5"/></svg>',
  negative: '<svg viewBox="0 0 24 24"><rect x="5" y="6" width="14" height="12" rx="1" fill="#111" stroke="#c9a24b" stroke-width="1.2"/><path d="M9 12h6v5H9z" fill="#3a3a3a"/><circle cx="12" cy="9.5" r="1.4" fill="#555"/></svg>',
  note: '<svg viewBox="0 0 24 24"><path class="p" d="M6 4h12v16H6z" fill="none" stroke="#c9a24b" stroke-width="1.3"/><path d="M9 9h6M9 12h6M9 15h4" stroke="#8a7036" stroke-width="1"/></svg>',
  diary: '<svg viewBox="0 0 24 24"><path d="M7 4h10v16H7z" fill="#4d0d0d" stroke="#c9a24b" stroke-width="1.3"/><path d="M7 4c-2 0-2 3 0 3M10 8h4M10 12h4" stroke="#8a7036" stroke-width="1"/></svg>',
  rouge: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="5" fill="#8a1a1a" stroke="#c9a24b" stroke-width="1.2"/><path d="M12 8V5" stroke="#c9a24b" stroke-width="1.5"/></svg>',
  brush: '<svg viewBox="0 0 24 24"><path d="M12 3l1.2 8-1.2 2-1.2-2z" fill="#8a7036"/><path d="M12 13c2 3 1 6-1 8-2-2-3-5-1-8z" fill="#111"/><path d="M11 13h2" stroke="#c9a24b" stroke-width="1.2"/></svg>',
  key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="9" r="3.2" fill="none" stroke="#c9a24b" stroke-width="1.6"/><path d="M10.5 11.5L19 20M16 17l2-2M14 15l2-2" stroke="#c9a24b" stroke-width="1.6"/></svg>',
  genealogy: '<svg viewBox="0 0 24 24"><path d="M6 4h12v16H6z" fill="#2a1a10" stroke="#c9a24b" stroke-width="1.3"/><path d="M9 8l4 .5M9 12h5M10 16l4-.5" stroke="#8a7036" stroke-width="1"/></svg>',
  photoDone: '<svg viewBox="0 0 24 24"><rect x="5" y="6" width="14" height="12" rx="1" fill="#1c1210" stroke="#c9a24b" stroke-width="1.3"/><circle cx="12" cy="10" r="2.2" fill="none" stroke="#c03030" stroke-width="1.2"/><path d="M8.5 15c1.2-2 5.8-2 7 0" fill="none" stroke="#c03030" stroke-width="1.2"/></svg>'
};

/**
 * 物品表 / item table
 * 来源按 STORY_DESIGN；骨架阶段先全部定义，出现时机由谜题控制。
 */
const ITEMS = {
  handkerchief: { name: T('手帕'),       icon: II.handkerchief, desc: T('一块干净的旧手帕。') },
  matches:      { name: T('火柴'),       icon: II.matches,      desc: T('供桌上的一盒火柴。') },
  negative:      { name: T('底片·婚礼'), icon: II.negative,      desc: T('一张婚礼底片，还不知道显出来的是什么。') },
  note:          { name: T('字条'),       icon: II.note,          desc: T('「我的脸丢了，帮我找回来。」') },
  diary:         { name: T('日记'),       icon: II.diary,         desc: T('沈念慈的日记，写满三页。') },
  rouge:         { name: T('胭脂'),       icon: II.rouge,         desc: T('一盒旧胭脂，颜色还很鲜。') },
  brush:         { name: T('毛笔'),       icon: II.brush,         desc: T('一支狼毫，笔锋完好。') },
  brassKey:      { name: T('黄铜钥匙'),  icon: II.key,           desc: T('小小的黄铜钥匙。') },
  genealogy:     { name: T('族谱残页'),  icon: II.genealogy,     desc: T('名字被划掉了，旁边写着「冬月初七出嫁」。') },
  photoFaceless: { name: T('婚礼照'),    icon: II.photoDone,    desc: T('洗出来的婚礼照。那张脸褪掉了，新娘脸上一片空白。') },
  // desc 随状态变化（回溯后也一致）/ desc follows state, so rollback stays consistent
  photoDone:     { name: T('婚礼照'),    icon: II.photoDone,
                   desc: () => state.nameWritten ? T('新娘有了脸。背面写着「沈念慈」。')
                                                 : T('显影完成的婚礼照，新娘有了脸。背面还空着。') }
};

/** 取物品描述 / item description (string or fn) */
function itemDesc(it) { return typeof it.desc === 'function' ? it.desc() : it.desc; }

const Items = {
  /** 谜题模块注册的用法表：'itemId:hotspotId' → fn / use handlers by puzzle modules */
  _useMap: {},
  registerUse(itemId, hotspotId, fn) { Items._useMap[itemId + ':' + hotspotId] = fn; },

  /** 背包内物品×物品组合（双向）/ item-on-item combos, either order */
  _comboMap: {},
  registerCombo(a, b, fn) {
    Items._comboMap[a + '+' + b] = fn;
    Items._comboMap[b + '+' + a] = fn;
  },

  /** 拾取 / add to inventory */
  add(id, quiet) {
    if (!ITEMS[id] || state.inventory.includes(id)) return;
    state.inventory.push(id);
    renderInventory();
    if (!quiet) msg(T('获得了「{0}」。', ITEMS[id].name));
    if (typeof Pickup !== 'undefined') Pickup.show(id); // 拾取动画 / pickup fly-in
  },

  /** 从背包移除（消耗）/ remove */
  remove(id) {
    const i = state.inventory.indexOf(id);
    if (i >= 0) state.inventory.splice(i, 1);
    if (state.selectedItem === id) Items.deselect();
    renderInventory();
  },

  /** 选中/取消 / toggle selection */
  select(id) {
    // 已选中 A 再点 B：先试组合 / A selected, tap B: try a combo first
    const prev = state.selectedItem;
    if (prev && prev !== id) {
      const combo = Items._comboMap[prev + '+' + id];
      if (combo) { Items.deselect(); combo(); return; }
    }
    state.selectedItem = state.selectedItem === id ? null : id;
    renderInventory();
    if (state.selectedItem) {
      // 组合技（毛笔×照片等）由谜题模块接管 / combos handled by puzzles
      if (typeof Puzzles !== 'undefined' && Puzzles.onItemSelected &&
          Puzzles.onItemSelected(id)) return;
      msg(T('选中了「{0}」，再点场景里的地方使用。', ITEMS[id].name));
    }
  },

  deselect() {
    state.selectedItem = null;
    renderInventory();
  },

  /**
   * 用选中物品点热点 / use selected item on a hotspot.
   * 返回 true 表示已处理。未注册组合给通用反馈（骨架阶段）。
   */
  useItemOn(hotspotId) {
    const id = state.selectedItem;
    if (!id) return false;
    const spot = Scene.find(hotspotId);
    const spotName = spot ? spot.label : null;
    const fn = Items._useMap[id + ':' + hotspotId];
    if (fn) { fn(); return true; }
    // 通用失败反馈 / generic no-effect
    msg(spotName ? T('对「{0}」来说，{1}这里用不上。', ITEMS[id].name, spotName) : T('对「{0}」来说，这里用不上。', ITEMS[id].name));
    Items.deselect(); // 下次点按回到普通调查 / next tap investigates normally
    return true;
  }
};

/** 背包至少显示几格（空格也画出来）/ always draw at least this many cells */
const INV_MIN_SLOTS = 6;

/** 背包渲染 / render inventory slots */
function renderInventory() {
  const host = document.getElementById('inv-slots');
  if (!host) return;
  host.innerHTML = '';
  for (const id of state.inventory) {
    const it = ITEMS[id];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'inv-item' + (state.selectedItem === id ? ' selected' : '');
    b.title = it.name;
    // 有生成的道具图就用图，否则用内联 SVG / painted icon if available, else SVG
    const icon = (typeof Art !== 'undefined' && Art.has('item-' + id))
      ? '<img class="inv-art" src="assets/items/' + id + '.webp" alt="">'
      : it.icon;
    b.innerHTML = icon + '<span class="tip">' + it.name + '：' + itemDesc(it) + '</span>';
    // 先看道具卡，再使用 / inspect first, then use
    b.onclick = () => (typeof ItemCard !== 'undefined' ? ItemCard.tap(id) : Items.select(id));
    host.appendChild(b);
  }
  // 空格子：凑满一整排 / empty cells to fill the row
  for (let i = state.inventory.length; i < INV_MIN_SLOTS; i++) {
    const e = document.createElement('div');
    e.className = 'inv-empty';
    host.appendChild(e);
  }
}
