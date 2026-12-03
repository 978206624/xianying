/* ============================================================
 * scene.js — 大堂/暗房场景、热点注册表、事件委托、区域切换
 * Lobby & darkroom scenes, hotspot registry, pointerup delegation.
 * ============================================================ */
'use strict';

/** 迷你图标库 / tiny icon lib（内联 SVG） */
const I = {
  door: '<svg viewBox="0 0 24 24"><rect class="stroke" x="6" y="4" width="12" height="17" rx="1" fill="none" stroke-width="1.4"/><circle class="stroke" cx="15" cy="13" r="1" fill="none" stroke-width="1.4"/></svg>',
  window: '<svg viewBox="0 0 24 24"><rect class="stroke" x="6" y="4" width="12" height="14" rx="1" fill="none" stroke-width="1.4"/><line class="stroke" x1="12" y1="4" x2="12" y2="18" stroke-width="1"/><line class="stroke" x1="6" y1="11" x2="18" y2="11" stroke-width="1"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle class="stroke" cx="12" cy="12" r="8.5" fill="none" stroke-width="1.4"/><path class="stroke" d="M12 12 L12 6 M12 12 L16 14" fill="none" stroke-width="1.4"/></svg>',
  counter: '<svg viewBox="0 0 24 24"><path class="stroke" d="M4 10h16v8H4z" fill="none" stroke-width="1.4"/><line class="stroke" x1="3" y1="10" x2="21" y2="10" stroke-width="2"/><rect class="fill" x="7" y="13" width="4" height="3"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><rect class="stroke" x="8" y="3" width="8" height="18" rx="1.5" fill="none" stroke-width="1.4"/><line class="stroke" x1="11" y1="18" x2="13" y2="18" stroke-width="1.4"/></svg>',
  photo: '<svg viewBox="0 0 24 24"><rect class="stroke" x="5" y="4" width="14" height="16" rx="1" fill="none" stroke-width="1.4"/><circle class="stroke" cx="12" cy="10" r="2.4" fill="none" stroke-width="1.2"/><path class="stroke" d="M8 16c1.5-2.4 6.5-2.4 8 0" fill="none" stroke-width="1.2"/></svg>',
  altar: '<svg viewBox="0 0 24 24"><path class="fill" d="M12 5l1.2 2.6 2.8.3-2 2 .6 2.8-2.6-1.5-2.6 1.5.6-2.8-2-2 2.8-.3z"/><path class="stroke" d="M9 14h6v2H9z M12 13v4" fill="none" stroke-width="1.2"/><line class="stroke" x1="6" y1="18.5" x2="18" y2="18.5" stroke-width="2"/></svg>',
  incense: '<svg viewBox="0 0 24 24"><path class="stroke" d="M6 14h12l-2 6H8z" fill="none" stroke-width="1.4"/><path class="stroke" d="M12 14V8" stroke-width="1.2"/><path class="stroke" d="M12 6c-1.5-1.5 1.5-2 0-3.5" fill="none" stroke-width="1"/></svg>',
  matchbox: '<svg viewBox="0 0 24 24"><rect class="stroke" x="6" y="10" width="12" height="8" rx="1" fill="none" stroke-width="1.4"/><path d="M11 4l1.6 5-2 .4L9.4 5z" fill="#8a7036"/><path d="M11.4 4.6l1 .2-.3 1.6z" fill="#c03030"/></svg>',
  mirror: '<svg viewBox="0 0 24 24"><ellipse class="stroke" cx="12" cy="11" rx="6.5" ry="8.5" fill="none" stroke-width="1.4"/><path class="stroke" d="M12 20v2 M9 22h6" stroke-width="1.4"/></svg>',
  box: '<svg viewBox="0 0 24 24"><rect class="stroke" x="5" y="8" width="14" height="10" rx="1" fill="none" stroke-width="1.4"/><path class="stroke" d="M9 8V6h6v2" fill="none" stroke-width="1.4"/><circle class="fill" cx="12" cy="13" r="1.6"/></svg>',
  drawer: '<svg viewBox="0 0 24 24"><rect class="stroke" x="5" y="6" width="14" height="5" rx="1" fill="none" stroke-width="1.4"/><rect class="stroke" x="5" y="13" width="14" height="5" rx="1" fill="none" stroke-width="1.4"/><circle class="fill" cx="9" cy="15.5" r="1"/><circle class="fill" cx="15" cy="15.5" r="1"/></svg>',
  darkroom: '<svg viewBox="0 0 24 24"><rect class="stroke" x="8" y="3" width="8" height="18" rx="1" fill="none" stroke-width="1.4"/><path class="stroke" d="M11 21v-5l1-1 1 1v5" fill="none" stroke-width="1.2"/><circle class="fill" cx="12" cy="7" r="2"/></svg>',
  frame: '<svg viewBox="0 0 24 24"><rect class="stroke" x="6" y="4" width="12" height="16" rx="1" fill="none" stroke-width="1.6"/><rect class="fill" x="8" y="6" width="8" height="12" opacity=".6"/></svg>',
  lamp: '<svg viewBox="0 0 24 24"><rect class="fill" x="9" y="5" width="6" height="9" rx="3"/><path class="stroke" d="M12 14v6" stroke-width="1.4" fill="none"/><path class="stroke" d="M9 12l-3 2 M15 12l3 2" stroke-width="1" fill="none"/></svg>',
  tray: '<svg viewBox="0 0 24 24"><path class="fill" d="M5 9h14v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" opacity=".8"/><path class="stroke" d="M5 9h14" stroke-width="1.4"/></svg>',
  niche: '<svg viewBox="0 0 24 24"><rect class="stroke" x="6" y="5" width="12" height="9" rx="1" fill="none" stroke-width="1.4" stroke-dasharray="2 1.5"/><rect class="fill" x="8" y="7" width="8" height="5" opacity=".7"/></svg>',
  scroll: '<svg viewBox="0 0 24 24"><path class="stroke" d="M7 4h11v16H7z M7 4C5 4 5 7 7 7 M18 20c-2 0-2-3 0-3" fill="none" stroke-width="1.4"/><line class="stroke" x1="10" y1="9" x2="15" y2="9" stroke-width="1"/><line class="stroke" x1="10" y1="13" x2="15" y2="13" stroke-width="1"/></svg>',
  easel: '<svg viewBox="0 0 24 24"><rect class="stroke" x="7" y="4" width="10" height="12" rx="1" fill="none" stroke-width="1.4"/><path class="stroke" d="M9 16l-2 5 M15 16l2 5 M12 16v5" stroke-width="1.2" fill="none"/></svg>'
};

/**
 * 热点注册表 / hotspot registry
 * handler 缺省走 text 调查反馈；谜题逻辑在 puzzles.js 里接管。
 */
const SCENES = {
  lobby: [
    { id: 'main-door',      label: '大门',     icon: I.door,     x: 7,  y: 60,
      text: '拉不开。门纹丝不动，锁孔里没有钥匙。' },
    { id: 'window',         label: '窗户',     icon: I.window,   x: 20, y: 24,
      text: '外面不是街道，是一片黑。街灯和行人全不见了。' },
    { id: 'phone',          label: '手机',     icon: I.phone,    x: 30, y: 74,
      text: '没有信号。一格都没有。' },
    { id: 'wall-clock',     label: '挂钟',     icon: I.clock,    x: 50, y: 16,
      text: () => '停在 ' + clockText() + '。秒针在抖，像是想走，又不敢走。' },
    { id: 'makeup-chart',   label: '妆容图',   icon: I.easel,    x: 62, y: 22,
      text: '墙上一幅「新娘妆容图」，字迹娟秀。' },
    { id: 'family-photo',   label: '全家福',   icon: I.photo,    x: 78, y: 26,
      text: '一张全家福，每个人的脸都模糊了，像被人用手指抹掉。正中间空着一个位置——像是少了一个人。' },
    { id: 'wall-frame',     label: '相框',     icon: I.frame,    x: 90, y: 44,
      text: '墙上有个空相框，像在等一张照片。' }, // 调查逻辑在 Puzzles.frameTap
    { id: 'counter',        label: '柜台',     icon: I.counter,  x: 74, y: 52,
      text: '老式木柜台，台面擦得很亮。' },
    { id: 'price-table',    label: '价目表',   icon: I.scroll,   x: 63, y: 44,
      text: '一张发黄的价目表钉在柜台侧。' },
    { id: 'counter-drawer', label: '抽屉',     icon: I.drawer,   x: 66, y: 60,
      text: '柜台下的抽屉半开着。' },
    { id: 'small-drawer',   label: '小抽屉',   icon: I.drawer,   x: 76, y: 60,
      text: '一个小抽屉，锁着。' },
    { id: 'mirror',         label: '试衣镜',   icon: I.mirror,   x: 36, y: 50,
      text: '镜面蒙着一层灰，照不清人。' },
    { id: 'altar',          label: '供桌',     icon: I.altar,    x: 44, y: 82,
      text: '供桌上一应俱全，香炉、烛台、砚墨。' },
    { id: 'incense',        label: '香炉',     icon: I.incense,  x: 54, y: 86,
      text: '铜香炉，炉灰冷了很久。' },
    { id: 'matches',        label: '火柴',     icon: I.matchbox, x: 36, y: 88,
      text: '供桌角上有一盒火柴。' },
    { id: 'wooden-box',     label: '木箱',     icon: I.box,      x: 60, y: 80,
      text: '一口樟木箱，铜扣上挂着四位数的密码锁。' },
    { id: 'darkroom-door',  label: '暗房门',   icon: I.darkroom, x: 88, y: 70,
      text: '虚掩着，里面透出红光。', act: () => Scene.go('darkroom') }
  ],
  darkroom: [
    { id: 'lamp-left',     label: '灯·生',    icon: I.lamp,  x: 26, y: 42, cls: 'lamp',
      text: '红灯下刻着一个字：生。' },
    { id: 'lamp-center',   label: '灯·死',    icon: I.lamp,  x: 50, y: 34, cls: 'lamp',
      text: '红灯下刻着一个字：死。' },
    { id: 'lamp-right',    label: '灯·归',    icon: I.lamp,  x: 74, y: 42, cls: 'lamp',
      text: '红灯下刻着一个字：归。' },
    { id: 'formula-page',  label: '残页',      icon: I.scroll, x: 12, y: 30,
      text: '墙上贴着一页残破的口诀。' },
    { id: 'photo-stand',   label: '照片架',   icon: I.easel,  x: 38, y: 62,
      text: '一个空木架，夹照片晾干用的。' },
    { id: 'dev-tray',      label: '显影盘',   icon: I.tray,   x: 58, y: 64,
      text: '盘里的药水很静，映着头顶的红。' },
    { id: 'alcove',        label: '暗格',     icon: I.niche,  x: 84, y: 56,
      text: '墙上有块砖的缝比别处宽。' },
    { id: 'back-door',     label: '回大堂',   icon: I.door,    x: 8,  y: 84,
      text: '回到大堂去。', act: () => Scene.go('lobby') }
  ]
};

const Scene = {

  /** 初始化两个场景的 DOM 与事件委托 */
  init() {
    for (const [area, spots] of Object.entries(SCENES)) {
      const host = document.querySelector('.scene[data-area="' + area + '"]');
      for (const s of spots) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'hotspot' + (s.cls ? ' ' + s.cls : '');
        b.dataset.hotspot = s.id;
        b.dataset.area = area;
        b.style.left = s.x + '%';
        b.style.top = s.y + '%';
        b.innerHTML = s.icon + '<span class="hs-label">' + s.label + '</span>';
        b.setAttribute('aria-label', s.label);
        host.appendChild(b);
      }
    }
    // pointerup 统一点按/触摸
    document.getElementById('stage').addEventListener('pointerup', (e) => {
      const el = e.target.closest('.hotspot');
      if (!el) return;
      Scene.activate(el.dataset.hotspot);
    });
  },

  /** 找到热点定义 */
  find(id) {
    for (const spots of Object.values(SCENES)) {
      const s = spots.find(x => x.id === id);
      if (s) return s;
    }
    return null;
  },

  /** 找到热点按钮 DOM */
  el(id) {
    return document.querySelector('.hotspot[data-hotspot="' + id + '"]');
  },

  /** 热点被点 / a hotspot was tapped */
  activate(id) {
    const s = Scene.find(id);
    if (!s) return;
    // 1) 选中物品 → 尝试对热点使用
    if (state.selectedItem && Items.useItemOn(id)) return;
    // 2) 谜题接管（T2–T5）
    if (typeof Puzzles !== 'undefined' && Puzzles.tryHotspot(id)) return;
    // 3) 默认：调查反馈
    if (s.act) s.act();
    if (s.text) msg(typeof s.text === 'function' ? s.text() : s.text);
  },

  /** 区域切换（淡入淡出）*/
  go(area, silent) {
    if (area !== 'lobby' && area !== 'darkroom') return;
    state.area = area;
    document.querySelectorAll('.scene').forEach(el => {
      el.classList.toggle('active', el.dataset.area === area);
    });
    const name = document.getElementById('area-name');
    name.textContent = area === 'lobby' ? '大 堂' : '暗 房';
    name.classList.add('show');
    clearTimeout(Scene._nameTimer);
    Scene._nameTimer = setTimeout(() => name.classList.remove('show'), 2200);
    if (!silent) SoundFX.whoosh();
  }
};
