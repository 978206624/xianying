/* ============================================================
 * puzzles.js — 四道谜题 / four puzzles
 * T2 暗房红灯 · T3 镜中藏数 · T4 补脸 · T5 送她走（双结局）
 *
 * 链式门控：谜题 N 的热点在 solved[N-1] 为真前只给中性反馈。
 * Chained gating: puzzle N stays neutral until N-1 is solved.
 * 剧情/台词照搬 STORY_DESIGN.md，不得改动。
 * ============================================================ */
'use strict';

/** 小工具 / helpers */
const wait = (ms) => new Promise(r => setTimeout(r, ms));
const $ = (id) => document.getElementById(id);
const hasItem = (id) => state.inventory.includes(id);

/* ---------- 立绘 / portraits ---------- */
const FACE = {
  lin:  'assets/characters/lin-xiaoyue.webp',
  shen: 'assets/characters/shen-nianzi.webp',
  prof: 'assets/characters/supporting.webp',
  // 差分：图不存在时退回原立绘（见 face()）/ variants; fall back to the base portrait if missing
  linShock:   'assets/characters/lin-shocked.webp',
  linResolve: 'assets/characters/lin-resolved.webp',
  linRelief:  'assets/characters/lin-relieved.webp',
  shenVeil:   'assets/characters/shen-veiled.webp',   // 补脸前：盖头遮脸 / veiled until her face is restored
  shenPeace:  'assets/characters/shen-peace.webp'
};
/** 取立绘；差分图没加载成功就用原图 / portrait path, falling back to the base image */
function face(key) {
  const base = { linShock: 'lin', linResolve: 'lin', linRelief: 'lin', shenVeil: 'shen', shenPeace: 'shen' }[key];
  if (base && typeof Art !== 'undefined' && typeof Image !== 'undefined' && !Art.has('face-' + key)) return FACE[base];
  return FACE[key];
}

/* ---------- 剧情文本（STORY_DESIGN 原文） ---------- */

const TXT = {
  lampOrder: ['lamp-center', 'lamp-left', 'lamp-right'], // 中(死)→左(生)→右(归)
  lampWrong: T('三盏灯一齐灭了。顺序……不对。'),
  lampDone: T('三盏红灯齐齐亮起，墙角的暗格「咔」地弹开了。'),
  develop1: T('药水一荡，底片上的影子慢慢浮上来……'),
  develop2: T('照片里的新娘，没有脸。'),
  develop3: T('不对——她有脸。'),
  develop4: T('那张脸，是我的脸。'),
  develop5: T('再眨一眼，那张脸又褪了下去。新娘的脸上，只剩一片空白。'),

  diaryTitle: T('沈念慈的日记'),
  diaryPages: [
    T('冬月初三。娘说，冬月初七我就要出嫁了。嫁的是城东陆家的大少爷，我没见过他。'),
    T('冬月初五。今天去照相馆拍了出嫁照。师傅说，照片会把人的魂留住一半。我有点怕。'),
    T('冬月初六，出嫁前夜。我把自己的名字从族谱上划掉了。我不是第一个，也不会是最后一个。下一个，是我的外曾孙女。她会回来，替我把名字写回去。')
  ],
  genealogyTitle: T('族谱残页'),
  genealogyText: T('一行名字被朱笔划掉了——「沈念慈」。旁边小字：「冬月初七出嫁」。'),

  mirrorSpeech: T('林晓月。A 大民俗学，大二。论文题目是《民国照相馆与民间丧葬影像》。\n——你以为，是你选了这个题吗？'),
  mirrorAfter: T('她知道我的一切。她等了我九十年。'),

  makeup: T('「眉如远山，眼含秋水，唇点朱砂。」\n下面一行小字：「朱砂先落，远山后起，秋水最后——点了睛，人就醒了。」'),
  faceOrder: ['lip', 'brow', 'eye'], // 朱砂(唇)→远山(眉)→秋水(眼)，点睛最后
  faceWrong: T('胭脂晕开了……顺序不对。妆容图下面那行小字，说的是先后。'),
  faceAppear: T('照片上那片空白里，慢慢长出了一张脸。眉眼跟我很像——可那不是我。'),

  shenSpeech: [
    T('谢谢你，晓月。你终于来了。'),
    T('九十年前，我出嫁前夜，把自己的名字从族谱上划掉了——我不想嫁。可第二天，我还是上了陆家的花轿。'),
    T('拍出嫁照那天，我的魂有一半留在了底片里。嫁过去的那个我，生儿育女，过完了一辈子，却总像丢了什么。留下来的这一半，没有名字，哪儿也去不了。'),
    T('我在这里等一个和我八字一样的人回来，替我把名字写回去。你的论文选题、导师给你的地址、馆主留下的钥匙——每一步，都是我牵着你走的。不是你选了这个题，是这个题选了你。'),
    T('照片显影的瞬间，你就走进底片里了。这里是 1937 年和 2026 年之间。只有把名字写回去，你才能走出去。'),
    T('你小时候，外婆给你讲过一张没有脸的新娘照片吧？那不是鬼故事。那是我。你外婆，是我的女儿。')
  ],
  twist3: T('我不是来救她的。我是她等的人。我来这里，不是偶然。'),
  faceAfter: T('照片洗好了，新娘有了脸。供桌上的香炉，墙上的空相框……该怎么送她走？'),

  hangThanks: T('照片里的新娘对我微微一笑，轻声说：\n「谢谢你，记得我。」'),
  hangDawn: T('挂钟「咔、咔、咔」——十二点整。门开了，天亮了。'),

  burnFlash: T('火光一闪，照片卷成灰。门——开了？'),
  badEnding: T('你替她留下了。下一张底片里的人，是你。'),
  badLabel: T('—— 坏结局 · 替身（可回到烧照片之前）'),
  selfFlash: T('笔一落，照片里的新娘慢慢长出了我的脸。\n她从相框里走了出来。我，被关了进去。'),
  selfEnding: T('你把自己的名字写了上去。下一张底片里的人，是你。'),
  selfLabel: T('—— 坏结局 · 替身（可回到写名字之前）'),
  wrongName: T('墨迹慢慢洇开，散得干干净净。\n——她要的不是谁家的媳妇，是她自己的名字。'),
  framePlate: T('框底一块铜铭牌：「沈氏 · 民国二十六年冬」。'),
  trueEnding: T('沈念慈要的不是被送走，是被记住。\n有些名字不能被划掉。被记住的人，才不会真的消失。\n\n——《显影》完'),
  epilogueProf: T('你这篇论文，我三十年前也指导过一个学生写，题目一模一样。\n那个学生，叫沈念慈。'),
  epilogueLast: T('最后一帧：林晓月的毕业照洗出来，角落里站着一个穿嫁衣的女人，正在对她笑。')
};

const Puzzles = {

  /* ============================================================
   * 初始化：叠层事件与物品用法 / overlay wiring & item uses
   * ============================================================ */
  init() {
    Puzzles._wireReading();
    Puzzles._wireCode();
    Puzzles._wirePhoto();
    Puzzles._wireWrite();
    Puzzles._wireConfirm();
    $('mirror-close').onclick = () => Puzzles._mirrorClosed();

    // ---- 物品×热点 / item-on-hotspot uses ----
    // T2：底片 → 显影盘
    Items.registerUse('negative', 'dev-tray', () => Puzzles.develop());
    // T3：手帕 → 试衣镜；黄铜钥匙 → 小抽屉
    Items.registerUse('handkerchief', 'mirror', () => Puzzles.wipeMirror());
    Items.registerUse('brassKey', 'small-drawer', () => Puzzles.openSmallDrawer());
    // T4：胭脂 / 毛笔 → 照片架
    Items.registerUse('rouge', 'photo-stand', () => Puzzles.faceCheck());
    Items.registerUse('brush', 'photo-stand', () => Puzzles.faceCheck());
    // T5：火柴 / 照片 → 香炉（陷阱）；照片 → 墙上相框（真解）
    Items.registerUse('matches', 'incense', () => Puzzles.tryBurn());
    Items.registerUse('photoDone', 'incense', () => Puzzles.tryBurn());
    Items.registerUse('photoDone', 'wall-frame', () => Puzzles.hangPhoto());
    // T5：背包内组合 毛笔 × 婚礼照 → 写名字 / in-bag combo
    Items.registerCombo('brush', 'photoDone', () => Puzzles.openWrite());
  },

  /* ============================================================
   * 谜题接管入口 / puzzle hook（scene.activate 调用）
   * ============================================================ */
  tryHotspot(id) {
    switch (id) {
      // ---- T2 暗房红灯 ----
      case 'price-table':  Puzzles.priceTable();  return true;
      case 'formula-page': Puzzles.formulaPage(); return true;
      case 'lamp-left':
      case 'lamp-center':
      case 'lamp-right':   Puzzles.lampPress(id); return true;
      case 'alcove':       return Puzzles.alcove();
      case 'dev-tray':      return Puzzles.trayTap();
      // ---- T3 镜中藏数 ----
      case 'counter-drawer': return Puzzles.drawerTap();
      case 'matches':        return Puzzles.matchesTap();
      case 'makeup-chart': return Puzzles.makeupChart();
      case 'mirror':       return Puzzles.mirrorTap();
      case 'wooden-box':   return Puzzles.boxTap();
      case 'small-drawer': return Puzzles.smallDrawerTap();
      // ---- T4 补脸 ----
      case 'photo-stand':  return Puzzles.standTap();
      // ---- T5 送她走 ----
      case 'wall-frame':   return Puzzles.frameTap();
      case 'incense':      return Puzzles.incenseTap();
      default: return false;
    }
  },

  /* ============================================================
   * T2.1 价目表：正面 → 背面口诀
   * ============================================================ */
  priceTable() {
    if (!state.priceFlipped) {
      state.priceFlipped = true;
      msg(T('全家福一块二，单人半身八毛……字迹很旧。背面好像还写着什么。'));
    } else if (!Notebook.has('price-verse')) {
      Notebook.found('price-verse');
      msg(T('背面一行小字：「先死后生，方能归。」——像是句口诀。'));
    } else {
      msg(T('价目表背面：「先死后生，方能归。」'));
    }
  },

  /* ============================================================
   * T2.3 显影口诀残页
   * ============================================================ */
  formulaPage() {
    if (!Notebook.has('dev-formula')) {
      Notebook.found('dev-formula');
      msg(T('残页：「先死后生，方能归。灯下之字，其序亦然。」'));
    } else {
      msg(T('残页写着：先死后生，方能归。灯下之字，其序亦然。'));
    }
  },

  /* ============================================================
   * T2.2 三盏红灯（中死 → 左生 → 右归）
   * ============================================================ */
  lampPress(id) {
    if (state.solved.lamp) { msg(T('三盏红灯都亮着，暖得像烛火。')); return; }
    if (state.lampOpen) { return; }
    const seq = state.attempts.lampSeq;
    const expected = TXT.lampOrder[seq.length];
    if (id === expected) {
      seq.push(id);
      Scene.el(id).classList.add('lit');
      SoundFX.lampOn();
      if (seq.length === 3) Puzzles._lampSolved();
    } else {
      seq.length = 0;
      for (const l of TXT.lampOrder) Scene.el(l).classList.remove('lit');
      SoundFX.lampOff();
      msg(TXT.lampWrong + T('（口诀是「先死后生，方能归」……）'));
    }
  },

  _lampSolved() {
    state.lampOpen = true;
    SoundFX.whoosh();
    msg(TXT.lampDone + T('（去墙角看看）'));
  },

  /** 恢复快照后重绘红灯 / redraw lamps after restore */
  refreshLamps() {
    const lit = state.lampOpen || state.solved.lamp;
    for (const l of TXT.lampOrder) {
      Scene.el(l).classList.toggle('lit', lit);
    }
  },

  /* ============================================================
   * T2.4 暗格：底片与字条
   * ============================================================ */
  alcove() {
    if (!state.lampOpen) { return false; }
    if (!state.alcoveTaken) {
      state.alcoveTaken = true;
      Items.add('negative');
      Items.add('note');
      Notebook.found('note-clue');
      // 拾取音由拾取动画播放 / pickup sound plays with the fly-in
      msg(T('暗格里有一张底片，和一张字条：「我的脸丢了，帮我找回来。」'));
      if (typeof OpenFx !== 'undefined') OpenFx.play('alcove', _lastMsg); // 抽砖演出 / pull the brick
      const el = Scene.el('alcove');
      el.querySelector('.hs-label').textContent = T('空暗格');
    } else {
      msg(T('暗格空了。'));
    }
    return true;
  },

  /* ============================================================
   * 显影盘
   * ============================================================ */
  trayTap() {
    if (state.solved.lamp) { msg(T('药水映着红光，很静。')); return true; }
    if (hasItem('negative')) {
      msg(T('把底片放进去？先在背包里选中「底片·婚礼」。'));
      return true;
    }
    return false;
  },

  /* ============================================================
   * T2.5 显影 → 反转 1 → T2.6 解锁
   * ============================================================ */
  async develop() {
    if (state.solved.lamp || state.negativeDeveloped) { msg(T('已经显过影了。')); return; }
    if (state.selectedItem) Items.deselect();
    state.negativeDeveloped = true;
    SoundFX.develop();
    msg(T('把底片浸进药水……'));
    await wait(1400);
    Items.remove('negative');
    Items.add('photoFaceless', true);
    await monologue.show([
      TXT.develop1,
      TXT.develop2,
      TXT.develop3,
      TXT.develop4,
      TXT.develop5,
      { text: T('（底片背面一行小字：「1937 年冬月，沈念慈出嫁前夜。」）') }
    ]);
    Notebook.found('negative-back');
    state.solved.lamp = true;
    advanceClock(); // 11:15
    msg(T('大堂那面试衣镜，好像亮了一下。'));
  },

  /* ============================================================
   * T3 · 镜中藏数 / the mirror hides a number
   * ============================================================ */

  /** 柜台抽屉 → 手帕 / the drawer holds a handkerchief */
  drawerTap() {
    if (!state.handkerchiefTaken) {
      state.handkerchiefTaken = true;
      Items.add('handkerchief');
      // 拾取音由拾取动画播放
      msg(T('抽屉里叠着一块干净的旧手帕。'));
    } else {
      msg(T('抽屉空了。'));
    }
    return true;
  },

  /** 供桌 → 火柴 / the altar holds matches */
  matchesTap() {
    if (!state.matchesTaken) {
      state.matchesTaken = true;
      Items.add('matches');
      // 拾取音由拾取动画播放
      msg(T('拿起火柴盒。指腹有点抖。'));
    } else {
      msg(T('火柴已经拿在手里了……在背包里。'));
    }
    return true;
  },

  mirrorTap() {
    if (!state.solved.lamp) return false;            // 默认：蒙灰文案
    if (state.mirrorRevealed) { $('mirror-overlay').classList.add('show'); return true; } // 可再看一次
    if (hasItem('handkerchief')) {
      msg(T('镜面的灰还在。背包里有块手帕——选中它再擦。'));
    } else {
      msg(T('镜面蒙着灰。也许找块干净的手帕……柜台下的抽屉？'));
    }
    return true;
  },

  /** 手帕擦镜 → 镜中婚礼 + 团扇日期 */
  wipeMirror() {
    if (!state.solved.lamp) { msg(T('镜面擦亮了一些，映出的还是这间大堂。也许……还不到时候。')); return; }
    if (state.mirrorRevealed) { Puzzles.mirrorTap(); return; }
    Items.remove('handkerchief');
    state.mirrorRevealed = true;
    SoundFX.wipe();
    $('mirror-overlay').classList.add('show');
    setTimeout(() => SoundFX.whoosh(), 800); // 镜中显出婚礼 / the wedding surfaces
  },

  /** 移开目光：第一次 → 镜中人开口（反转 2）/ first look away → the mirror speaks */
  async _mirrorClosed() {
    $('mirror-overlay').classList.remove('show');
    if (!state.mirrorRevealed || state.mirrorSpoken) return;
    state.mirrorSpoken = true;
    await monologue.show([
      { text: T('镜子里的新娘，慢慢转过头来看我。') },
      { text: TXT.mirrorSpeech, img: face('shenVeil') },  // 还没有脸 / no face yet
      { text: TXT.mirrorAfter, img: face('linShock') }
    ]);
    msg(T('团扇上写着「冬月初七」。柜台边那口木箱，锁是四位数的。'));
  },

  boxTap() {
    if (!state.solved.lamp) return false;            // 默认：锁着
    if (state.boxOpen) { msg(T('箱子开着，里面已经空了。')); return true; }
    if (!state.mirrorRevealed) { msg(T('四位数的密码锁。四位数字……线索还没找到。')); return true; }
    Puzzles.openCode((code) => {
      if (code === '1107') { Puzzles._boxOpen(); return true; }
      msg(T('密码不对。团扇上写着「冬月初七」……冬月，是几月？'));
      return false;
    });
    return true;
  },

  /** 木箱开 → T3.6 solved.mirror、11:30 */
  _boxOpen() {
    state.boxOpen = true;
    // 开箱音由开启演出播放 / opening plays its own sounds
    Items.add('diary', true);
    Items.add('rouge', true);
    Items.add('brush', true);
    Items.add('brassKey', true);
    Notebook.found('diary-pages');
    const el = Scene.el('wooden-box');
    el.querySelector('.hs-label').textContent = T('开着的箱');
    state.solved.mirror = true;
    advanceClock(); // 11:30
    msg(T('木箱开了：一本日记、一盒胭脂、一支毛笔，还有一把小小的黄铜钥匙。挂钟「咔」地一响——{0}。', clockText()), 5200);
    if (typeof OpenFx !== 'undefined') OpenFx.play('wooden-box', _lastMsg); // 开箱演出 / opening animation
  },

  smallDrawerTap() {
    if (state.smallDrawerOpen) { msg(T('小抽屉开着，已经空了。')); return true; }
    msg(T('锁着。锁孔小小的——像是配那把黄铜钥匙的。'));
    return true;
  },

  /** 黄铜钥匙 → 小抽屉 → 族谱残页（佐证：名字被划掉） */
  openSmallDrawer() {
    if (!state.solved.lamp || !state.boxOpen) { msg(T('这里好像还用不上钥匙。')); return; }
    if (state.smallDrawerOpen) { msg(T('小抽屉已经开过了。')); return; }
    state.smallDrawerOpen = true;
    Items.remove('brassKey');
    Items.add('genealogy', true);
    Notebook.found('genealogy-clue');
    // 开抽屉音由开启演出播放
    Puzzles.read({ title: TXT.genealogyTitle, text: TXT.genealogyText }, () => {
      msg(T('她自己划掉的名字。没有名字的人，该怎么回家？'));
    });
    // 开抽屉演出叠在阅读页上面，关掉后看到族谱 / plays above the reading page
    if (typeof OpenFx !== 'undefined') OpenFx.play('small-drawer', T('黄铜钥匙转了半圈，小抽屉开了。里面压着一页族谱。'), true);
  },

  /* ============================================================
   * T4 · 补脸 / repair the face
   * ============================================================ */

  makeupChart() {
    Notebook.found('makeup-chart');
    msg(TXT.makeup, 6000);
    return true;
  },

  standTap() {
    if (state.solved.face) { msg(T('木架空了。那张照片，在我手里。')); return true; }
    if (!hasItem('photoFaceless')) return false;     // 默认：空木架
    if (!state.solved.mirror) {
      msg(T('把照片夹上木架。新娘脸上一片空白……拿什么给她补上？'));
      return true;
    }
    Puzzles.faceCheck();
    return true;
  },

  /** 前置：胭脂 + 毛笔都在 / prerequisites */
  faceCheck() {
    if (!state.solved.mirror) { msg(T('还用不上这些。')); return; }
    const missing = [];
    if (!hasItem('rouge')) missing.push(T('胭脂'));
    if (!hasItem('brush')) missing.push(T('毛笔'));
    if (missing.length) {
      msg(T('要补脸，还缺：{0}。（木箱里也许有。）', missing.join(T('、'))));
      return;
    }
    if (state.selectedItem) Items.deselect();
    state.attempts.faceSeq = [];
    document.querySelectorAll('.face-zone').forEach(z => {
      z.classList.remove('done', 'smudge');
    });
    document.querySelector('.photo-wrap').classList.remove('smudged');
    $('photo-overlay').classList.add('show');
  },

  _faceZone(zone) {
    const seq = state.attempts.faceSeq;
    const idx = TXT.faceOrder.indexOf(zone);
    if (idx === seq.length) {
      seq.push(zone);
      const z = document.querySelector('.face-zone[data-zone="' + zone + '"]');
      z.classList.add('done');
      SoundFX.brush();
      if (seq.length === 3) Puzzles._faceSolved();
    } else {
      // 点错：该处晕开，清空重试 / smudge, reset
      const z = document.querySelector('.face-zone[data-zone="' + zone + '"]');
      z.classList.add('smudge');
      document.querySelector('.photo-wrap').classList.add('smudged');
      SoundFX.wrong();
      state.attempts.faceSeq = [];
      setTimeout(() => {
        document.querySelectorAll('.face-zone').forEach(x => x.classList.remove('done', 'smudge'));
        document.querySelector('.photo-wrap').classList.remove('smudged');
      }, 900);
      msg(TXT.faceWrong);
    }
  },

  async _faceSolved() {
    // 有补脸完成图就换上，停一下再收起 / show the finished face if the art exists
    if (typeof Art !== 'undefined' && Art.has('photo-done')) {
      const im = document.querySelector('.photo-wrap img');
      if (im) im.src = 'assets/bg/bride-photo-done.webp';
      document.querySelectorAll('.face-zone').forEach(z => z.classList.add('hidden'));
      await wait(1600);
    }
    await wait(600);
    $('photo-overlay').classList.remove('show');
    Items.remove('photoFaceless');
    await monologue.show(
      [{ text: TXT.faceAppear }]
        .concat(TXT.shenSpeech.map(t => ({ text: t, img: FACE.shen })))
        .concat([{ text: TXT.twist3, img: face('linResolve') }])
    );
    Items.add('photoDone', true);
    state.solved.face = true;
    advanceClock(); // 11:45
    snapshot(); // T5.1：进入谜题 4 前留快照
    msg(TXT.faceAfter, 5200);
  },

  /* ============================================================
   * T5 · 送她走（双结局）/ send her off
   * ============================================================ */

  /** 毛笔×照片 组合 → 写名字 */
  onItemSelected(id) {
    if (id === 'diary') {
      Puzzles.read({ title: TXT.diaryTitle, pages: TXT.diaryPages });
      return true;
    }
    if (id === 'genealogy') {
      Puzzles.read({ title: TXT.genealogyTitle, text: TXT.genealogyText });
      return true;
    }
    if (id === 'note') {
      msg(T('「我的脸丢了，帮我找回来。」'));
      return true;
    }
    if (state.solved.face) {
      if (id === 'brush' && hasItem('photoDone') && !state.nameWritten) {
        msg(T('选中了「毛笔」。再点背包里的婚礼照，在背面写字。'));
        return true;
      }
      if (id === 'photoDone') {
        msg(state.nameWritten
          ? T('选中了「婚礼照」。背面写着「沈念慈」。')
          : T('选中了「婚礼照」。照片的背面还空着。'));
        return true;
      }
    }
    return false;
  },

  /* ---------- 写名字：三选一 / write a name: pick one of three ---------- */

  openWrite() {
    if (!state.solved.face) { msg(T('还用不上。')); return; }
    if (state.nameWritten) { msg(T('照片背面已经写好了「沈念慈」。')); return; }
    if (state.selectedItem) Items.deselect();
    $('write-overlay').classList.add('show');
  },

  /** name: 'shen' 正解 | 'lu' 婚后称呼（可重试）| 'lin' 写自己（坏结局） */
  _writeName(name) {
    $('write-overlay').classList.remove('show');
    if (name === 'shen') {
      state.nameWritten = true;
      renderInventory();
      SoundFX.brush();
      msg(T('「沈念慈」。墨迹渗进纸里，再也擦不掉了。'), 4200);
    } else if (name === 'lu') {
      SoundFX.wrong();
      msg(TXT.wrongName, 5200);
    } else {
      SoundFX.wrong();
      monologue.show([{ text: TXT.selfFlash }]).then(() => Endings.show('self'));
    }
  },

  /* ---------- 相框 / 香炉 无物品时的调查 ---------- */

  frameTap() {
    Notebook.found('frame-plate');
    if (state.photosHanged) { msg(T('照片端端正正地挂在相框里。')); return true; }
    msg(T('墙上有个空相框，像在等一张照片。') + TXT.framePlate, 5200);
    return true;
  },

  incenseTap() {
    if (!state.solved.face) return false;
    msg(T('铜香炉，炉灰冷了很久。烧给她……她就能走了吗？'));
    return true;
  },

  /** 烧照片陷阱（需确认） / the trap: burning */
  tryBurn() {
    if (!state.solved.face) { msg(T('现在烧东西，恐怕不妥。')); return; }
    if (state.photosHanged) { msg(T('已经不需要烧什么了。')); return; }
    if (!hasItem('matches')) { msg(T('香炉冷着，没有火。')); return; }
    Puzzles.confirm(T('真的要烧吗？'), (yes) => {
      if (!yes) { msg(T('火柴收了回去。手心全是汗。')); return; }
      Puzzles._burn();
    });
  },

  _burn() {
    SoundFX.ignite();
    msg(TXT.burnFlash);
    setTimeout(() => { Endings.show('bad'); }, 1600);
  },

  /** 照片挂回相框 / hang the photo（真结局） */
  async hangPhoto() {
    if (!state.solved.face) { msg(T('相框空着，像在等一张照片。')); return; }
    if (state.photosHanged) { msg(T('照片端端正正地挂在相框里。')); return; }
    if (!state.nameWritten) {
      msg(T('照片挂上去，又滑了下来。背面空着——没有名字，她认不得回来的路。'), 5200);
      return;
    }
    if (state.selectedItem) Items.deselect();
    state.photosHanged = true;
    state.solved.farewell = true;
    state.clockMin = 12 * 60;
    renderClock();
    SoundFX.clunk(); // 十二点整 / midnight
    await monologue.show([
      { text: TXT.hangThanks, img: face('shenPeace') },
      { text: TXT.hangDawn, img: face('linRelief') }
    ]);
    await monologue.show([
      { text: TXT.epilogueProf, img: FACE.prof },
      { text: TXT.epilogueLast, img: face('linRelief') }
    ]);
    Endings.show('true');
  },

  /* ============================================================
   * 阅读叠层（日记/族谱）/ reading overlay
   * doc: { title, text } 或 { title, pages: [...] }；onDone 在合上时触发
   * ============================================================ */
  _reader: null,
  _wireReading() {
    $('reading-close').onclick = () => {
      $('reading-overlay').classList.remove('show');
      const r = Puzzles._reader;
      Puzzles._reader = null;
      if (r && r.onDone) r.onDone();
    };
    $('reading-prev').onclick = () => Puzzles._page(-1);
    $('reading-next').onclick = () => Puzzles._page(1);
  },
  read(doc, onDone) {
    Puzzles._reader = Object.assign({ i: 0 }, doc);
    Puzzles._reader.onDone = onDone;
    $('reading-title').textContent = doc.title;
    Puzzles._renderPage();
    $('reading-overlay').classList.add('show');
  },
  _page(d) {
    const r = Puzzles._reader;
    if (!r || !r.pages) return;
    r.i = Math.min(r.pages.length - 1, Math.max(0, r.i + d));
    Puzzles._renderPage();
  },
  _renderPage() {
    const r = Puzzles._reader;
    if (!r) return;
    $('reading-text').textContent = r.pages ? r.pages[r.i] : r.text;
    $('reading-page').textContent = r.pages ? (r.i + 1) + ' / ' + r.pages.length : '';
    $('reading-nav').style.display = r.pages ? 'flex' : 'none';
  },

  /* ============================================================
   * 密码盘 / keypad
   * ============================================================ */
  _code: '',
  _codeOk: null,
  _wireCode() {
    $('code-close').onclick = () => $('code-overlay').classList.remove('show');
    document.querySelectorAll('#keypad .key').forEach(k => {
      k.addEventListener('pointerup', () => {
        const v = k.dataset.k;
        if (v === 'del') Puzzles._code = Puzzles._code.slice(0, -1);
        else if (v === 'ok') { Puzzles._submitCode(); return; }
        else if (Puzzles._code.length < 4) Puzzles._code += v;
        Puzzles._renderCode();
      });
    });
  },
  openCode(onOk) {
    Puzzles._code = '';
    Puzzles._codeOk = onOk;
    Puzzles._renderCode();
    $('code-overlay').classList.add('show');
  },
  _renderCode() {
    const d = $('code-display');
    d.classList.remove('wrong');
    d.textContent = (Puzzles._code + '----').slice(0, 4).split('').join(' ').replace(/-/g, '—');
  },
  _submitCode() {
    if (Puzzles._code.length < 4) { msg(T('四位都拨好再开。')); return; }
    const ok = Puzzles._codeOk && Puzzles._codeOk(Puzzles._code);
    if (!ok) {
      $('code-display').classList.add('wrong');
      SoundFX.wrong();
      setTimeout(() => Puzzles._renderCode(), 500);
    } else {
      $('code-overlay').classList.remove('show');
    }
  },

  /* ============================================================
   * 补脸叠层接线 / face overlay wiring
   * ============================================================ */
  _wirePhoto() {
    $('photo-close').onclick = () => $('photo-overlay').classList.remove('show');
    document.querySelectorAll('.face-zone').forEach(z => {
      z.addEventListener('pointerup', () => Puzzles._faceZone(z.dataset.zone));
    });
  },

  /* ============================================================
   * 写名字叠层接线 / write overlay wiring
   * ============================================================ */
  _wireWrite() {
    $('write-cancel').onclick = () => $('write-overlay').classList.remove('show');
    $('name-lin').onclick = () => Puzzles._writeName('lin');
    $('name-lu').onclick = () => Puzzles._writeName('lu');
    $('name-shen').onclick = () => Puzzles._writeName('shen');
  },

  /* ============================================================
   * 通用确认 / generic confirm
   * ============================================================ */
  _confirmCb: null,
  _wireConfirm() {
    $('confirm-yes').onclick = () => {
      $('confirm-overlay').classList.remove('show');
      const cb = Puzzles._confirmCb; Puzzles._confirmCb = null;
      if (cb) cb(true);
    };
    $('confirm-no').onclick = () => {
      $('confirm-overlay').classList.remove('show');
      const cb = Puzzles._confirmCb; Puzzles._confirmCb = null;
      if (cb) cb(false);
    };
  },
  confirm(text, cb) {
    $('confirm-text').textContent = text;
    Puzzles._confirmCb = cb;
    $('confirm-overlay').classList.add('show');
  }
};
