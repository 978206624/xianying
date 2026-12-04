/* ============================================================
 * notebook.js — 线索本 / clue notebook
 * 9 项线索（编号即 STORY_DESIGN 线索文档清单顺序）+ 折叠提示。
 * 9 clues, ordered as in STORY_DESIGN, plus a collapsed hint.
 * ============================================================ */
'use strict';

const CLUES = [
  { id: 'price-verse',   n: 1, title: T('价目表口诀'),
    text: T('柜台价目表背面写着一行小字：「先死后生，方能归。」') },
  { id: 'dev-formula',   n: 2, title: T('显影口诀残页'),
    text: T('暗房墙上的残页：先死后生，方能归。灯下之字，其序亦然。') },
  { id: 'note-clue',     n: 3, title: T('字条'),
    text: T('暗格里的一张字条：「我的脸丢了，帮我找回来。」') },
  { id: 'negative-back', n: 4, title: T('底片背面'),
    text: T('「1937 年冬月，沈念慈出嫁前夜。」') },
  { id: 'diary-pages',   n: 5, title: T('日记三页'),
    text: T('沈念慈的日记。冬月初三：娘说初七我就出嫁了，嫁城东陆家……冬月初五：师傅说，照片会把人的魂留住一半……冬月初六：我把名字从族谱上划掉了。下一个，是我的外曾孙女。她会替我把名字写回去。') },
  { id: 'makeup-chart',  n: 6, title: T('新娘妆容图'),
    text: T('「眉如远山，眼含秋水，唇点朱砂。」下面一行小字：「朱砂先落，远山后起，秋水最后——点了睛，人就醒了。」') },
  { id: 'genealogy-clue',n: 7, title: T('族谱残页'),
    text: T('沈念慈的名字被划掉了，旁边写着「冬月初七出嫁」。') },
  { id: 'keeper-note',   n: 8, title: T('馆主留言'),
    text: T('周师傅的短信：「今晚别烧东西，挂回去。」') },
  { id: 'frame-plate',   n: 9, title: T('相框铭牌'),
    text: T('大堂墙上的空相框，框底铜铭牌：「沈氏 · 民国二十六年冬」。') }
];

/**
 * 当前进度的轻提示（折叠显示，玩家主动展开才看）
 * Gentle hint for the current step, collapsed by default.
 */
function currentHint() {
  const s = state;
  if (!s.lampOpen) {
    return Notebook.has('price-verse')
      ? T('暗房里三盏红灯，灯下各有一个字。照口诀的先后点亮它们。')
      : T('柜台边的价目表，背面好像写着什么。（多点一次）');
  }
  if (!s.alcoveTaken) return T('暗房墙角的暗格开了。');
  if (!s.solved.lamp) return T('底片要显影：在背包里选中底片，再点暗房的显影盘。');
  if (!s.mirrorRevealed) {
    return s.handkerchiefTaken
      ? T('大堂的试衣镜蒙着灰。在背包里选中手帕，再点镜子。')
      : T('大堂的试衣镜蒙着灰。柜台下的抽屉里，也许有能擦的东西。');
  }
  if (!s.boxOpen) return T('团扇上的日子，就是木箱的四位密码。冬月是农历几月？');
  if (!s.solved.face) return T('把照片夹上暗房的照片架，照妆容图那行小字的先后给新娘补脸。朱砂、远山、秋水，各是哪里？');
  if (!s.nameWritten) return T('她说，要把名字写回去。（在背包里选毛笔，再点婚礼照。）写谁的名字——族谱和底片背面都有。');
  return T('馆主说：今晚别烧东西，挂回去。墙上那个空相框，在等这张照片。');
}

const Notebook = {
  /** 发现线索 / discover a clue */
  found(id) {
    if (!CLUES.some(c => c.id === id) || state.notes.includes(id)) return;
    state.notes.push(id);
    renderNotebook();
    const c = CLUES.find(x => x.id === id);
    msg(T('【线索】{0} 已记入线索本。', c.title));
  },

  has(id) { return state.notes.includes(id); },

  /** 打开面板 / open the panel */
  open() { renderNotebook(); document.getElementById('notebook-panel').classList.add('show'); },
  close() { document.getElementById('notebook-panel').classList.remove('show'); }
};

/** 渲染线索本 / render entries */
function renderNotebook() {
  const host = document.getElementById('notebook-list');
  if (!host) return;
  const btn = document.getElementById('notebook-btn');
  if (btn) {
    btn.textContent = T('线索本') + (state.notes.length ? '·' + state.notes.length : '');
  }
  const hint = state.started && !state.solved.farewell
    ? '<details class="note-hint"><summary>' + T('卡住了？看一眼提示') + '</summary>' + currentHint() + '</details>'
    : '';
  if (!state.notes.length) {
    host.innerHTML = hint + '<p class="note-empty">' + T('（还没有线索。多看看，多点点。）') + '</p>';
    return;
  }
  const got = state.notes
    .map(id => CLUES.find(c => c.id === id))
    .filter(Boolean)
    .sort((a, b) => a.n - b.n);
  host.innerHTML = hint + got.map(c =>
    '<div class="note-entry"><b>' + c.n + '．' + c.title + '</b>' + c.text + '</div>'
  ).join('');
}

/** 兼容旧名 / alias used by state.js */
function noteFound(id) { Notebook.found(id); }
