/* ============================================================
 * notebook.js — 线索本 / clue notebook
 * 8 项线索（编号即 STORY_DESIGN 线索文档清单顺序）。
 * 8 clues, ordered as in STORY_DESIGN.
 * ============================================================ */
'use strict';

const CLUES = [
  { id: 'price-verse',   n: 1, title: '价目表口诀',
    text: '柜台价目表背面写着一行小字：「先死后生，方能归。」' },
  { id: 'dev-formula',   n: 2, title: '显影口诀残页',
    text: '暗房墙上的残页：先死后生，方能归。灯下之字，其序亦然。' },
  { id: 'note-clue',     n: 3, title: '字条',
    text: '暗格里的一张字条：「我的脸丢了，帮我找回来。」' },
  { id: 'negative-back', n: 4, title: '底片背面',
    text: '「1937 年冬月，沈念慈出嫁前夜。」' },
  { id: 'diary-pages',   n: 5, title: '日记三页',
    text: '沈念慈的日记。冬月初三：娘说初七我就出嫁了……冬月初五：师傅说，照片会把人的魂留住一半……冬月初六：下一个，是我的重孙女。' },
  { id: 'makeup-chart',  n: 6, title: '新娘妆容图',
    text: '「眉如远山，眼含秋水，唇点朱砂。」' },
  { id: 'genealogy-clue',n: 7, title: '族谱残页',
    text: '沈念慈的名字被划掉了，旁边写着「冬月初七出嫁」。' },
  { id: 'keeper-note',   n: 8, title: '馆主留言',
    text: '「今晚别烧东西，挂回去。」' }
];

const Notebook = {
  /** 发现线索 / discover a clue */
  found(id) {
    if (!CLUES.some(c => c.id === id) || state.notes.includes(id)) return;
    state.notes.push(id);
    renderNotebook();
    const c = CLUES.find(x => x.id === id);
    msg('【线索】' + c.title + ' 已记入线索本。');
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
    btn.textContent = '线索本' + (state.notes.length ? '·' + state.notes.length : '');
  }
  if (!state.notes.length) {
    host.innerHTML = '<p class="note-empty">（还没有线索。多看看，多点点。）</p>';
    return;
  }
  const got = state.notes
    .map(id => CLUES.find(c => c.id === id))
    .filter(Boolean)
    .sort((a, b) => a.n - b.n);
  host.innerHTML = got.map(c =>
    '<div class="note-entry"><b>' + c.n + '．' + c.title + '</b>' + c.text + '</div>'
  ).join('');
}

/** 兼容旧名 / alias used by state.js */
function noteFound(id) { Notebook.found(id); }
