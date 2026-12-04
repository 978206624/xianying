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
    { id: 'main-door',      label: T('大门'),     icon: I.door,     x: 13, y: 53, w: 22, h: 34,
      text: T('拉不开。门纹丝不动，锁孔里没有钥匙。') },
    { id: 'window',         label: T('窗户'),     icon: I.window,   x: 13, y: 22, w: 20, h: 26,
      text: T('外面不是街道，是一片黑。街灯和行人全不见了。') },
    { id: 'phone',          label: T('手机'),     icon: I.phone,    x: 69, y: 54, w: 10, h: 5,
      text: T('没有信号。一格都没有。') },
    { id: 'wall-clock',     label: T('挂钟'),     icon: I.clock,    x: 48, y: 16, w: 14, h: 13,
      text: () => T('停在 {0}。秒针在抖，像是想走，又不敢走。', clockText()) },
    { id: 'makeup-chart',   label: T('妆容图'),   icon: I.easel,    x: 33, y: 29, w: 13, h: 18,
      text: T('墙上一幅「新娘妆容图」，字迹娟秀。') },
    { id: 'family-photo',   label: T('全家福'),   icon: I.photo,    x: 60, y: 31, w: 34, h: 14,
      text: T('一张全家福，每个人的脸都模糊了，像被人用手指抹掉。正中间空着一个位置——像是少了一个人。') },
    { id: 'wall-frame',     label: T('相框'),     icon: I.frame,    x: 88, y: 29, w: 14, h: 15,
      text: T('墙上有个空相框，像在等一张照片。') }, // 调查逻辑在 Puzzles.frameTap
    { id: 'counter',        label: T('柜台'),     icon: I.counter,  x: 76, y: 59, w: 18, h: 6,
      text: T('老式木柜台，台面擦得很亮。') },
    { id: 'price-table',    label: T('价目表'),   icon: I.scroll,   x: 52, y: 59, w: 10, h: 8,
      text: T('一张发黄的价目表钉在柜台侧。') },
    { id: 'counter-drawer', label: T('抽屉'),     icon: I.drawer,   x: 58, y: 67, w: 19, h: 5,
      text: T('柜台下的抽屉半开着。') },
    { id: 'small-drawer',   label: T('小抽屉'),   icon: I.drawer,   x: 77, y: 67, w: 14, h: 5,
      text: T('一个小抽屉，锁着。') },
    { id: 'mirror',         label: T('试衣镜'),   icon: I.mirror,   x: 33, y: 55, w: 18, h: 32,
      text: T('镜面蒙着一层灰，照不清人。') },
    { id: 'altar',          label: T('供桌'),     icon: I.altar,    x: 24, y: 87, w: 30, h: 6,
      text: T('供桌上一应俱全，香炉、烛台、砚墨。') },
    { id: 'incense',        label: T('香炉'),     icon: I.incense,  x: 29, y: 80, w: 14, h: 7,
      text: T('铜香炉，炉灰冷了很久。') },
    { id: 'matches',        label: T('火柴'),     icon: I.matchbox, x: 14, y: 83, w: 9, h: 5,
      text: T('供桌角上有一盒火柴。') },
    { id: 'wooden-box',     label: T('木箱'),     icon: I.box,      x: 72, y: 82, w: 32, h: 12,
      text: T('一口樟木箱，铜扣上挂着四位数的密码锁。') },
    { id: 'darkroom-door',  label: T('暗房门'),   icon: I.darkroom, x: 92, y: 53, w: 14, h: 30,
      text: T('虚掩着，里面透出红光。'), act: () => Scene.go('darkroom') }
  ],
  darkroom: [
    { id: 'lamp-left',     label: T('灯·生'),    icon: I.lamp,  x: 23, y: 21, w: 16, h: 11, cls: 'lamp', glyph: '生',
      text: T('红灯下刻着一个字：生。') },
    { id: 'lamp-center',   label: T('灯·死'),    icon: I.lamp,  x: 50, y: 16, w: 16, h: 12, cls: 'lamp', glyph: '死',
      text: T('红灯下刻着一个字：死。') },
    { id: 'lamp-right',    label: T('灯·归'),    icon: I.lamp,  x: 78, y: 21, w: 16, h: 11, cls: 'lamp', glyph: '归',
      text: T('红灯下刻着一个字：归。') },
    { id: 'formula-page',  label: T('残页'),      icon: I.scroll, x: 11, y: 39, w: 13, h: 12,
      text: T('墙上贴着一页残破的口诀。') },
    { id: 'photo-stand',   label: T('照片架'),   icon: I.easel,  x: 34, y: 60, w: 22, h: 16,
      text: T('一个空木架，夹照片晾干用的。') },
    { id: 'dev-tray',      label: T('显影盘'),   icon: I.tray,   x: 63, y: 69, w: 30, h: 8,
      text: T('盘里的药水很静，映着头顶的红。') },
    { id: 'alcove',        label: T('暗格'),     icon: I.niche,  x: 85, y: 49, w: 14, h: 9,
      text: T('墙上有块砖的缝比别处宽。') },
    { id: 'back-door',     label: T('回大堂'),   icon: I.door,    x: 8, y: 74, w: 14, h: 26,
      text: T('回到大堂去。'), act: () => Scene.go('lobby') }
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
        // 点击区大小（新美术对齐模式下生效）/ tap-zone size, used in art-aligned mode
        b.style.setProperty('--w', (s.w || 12) + '%');
        b.style.setProperty('--h', (s.h || 8) + '%');
        // 灯下刻字由页面叠加，不靠生图写字 / glyphs are overlaid, not painted
        const glyph = s.glyph ? '<span class="hs-glyph">' + s.glyph +
          (LANG === 'en' && GLYPH_EN[s.glyph] ? '<small>' + GLYPH_EN[s.glyph] + '</small>' : '') + '</span>' : '';
        b.innerHTML = s.icon + '<span class="hs-spark"></span>' + glyph +
          '<span class="hs-label">' + s.label + '</span>';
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
    Scene.pulse(id);
    if (typeof SoundFX !== 'undefined') SoundFX.tap();
    // 1) 选中物品 → 尝试对热点使用
    if (state.selectedItem && Items.useItemOn(id)) return;
    const seq = _msgSeq;
    const invBefore = state.inventory.length;
    // 2) 谜题接管（T2–T5）；3) 否则默认调查反馈 / puzzle handler, else default text
    const handled = typeof Puzzles !== 'undefined' && Puzzles.tryHotspot(id);
    if (!handled) {
      if (s.act) s.act();
      if (s.text) msg(typeof s.text === 'function' ? s.text() : s.text);
    }
    // 4) 有近景图就弹近景（纯演出）/ show the close-up picture if there is one (visual only)
    if (typeof Closeup !== 'undefined') Closeup.maybe(id, seq, invBefore);
  },

  /** 点中反馈：短暂显示名字与光圈 / tap feedback: flash label + ring */
  pulse(id) {
    const el = Scene.el(id);
    if (!el) return;
    el.classList.remove('tapped');
    void el.offsetWidth; // 重启动画 / restart animation
    el.classList.add('tapped');
    clearTimeout(el._tapTimer);
    el._tapTimer = setTimeout(() => el.classList.remove('tapped'), 1400);
  },

  /** 区域切换（淡入淡出）*/
  go(area, silent) {
    if (area !== 'lobby' && area !== 'darkroom') return;
    state.area = area;
    document.querySelectorAll('.scene').forEach(el => {
      el.classList.toggle('active', el.dataset.area === area);
    });
    const name = document.getElementById('area-name');
    name.textContent = area === 'lobby' ? T('大 堂') : T('暗 房');
    name.classList.add('show');
    clearTimeout(Scene._nameTimer);
    Scene._nameTimer = setTimeout(() => name.classList.remove('show'), 2200);
    if (!silent) SoundFX.whoosh();
  }
};
