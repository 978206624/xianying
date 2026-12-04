/* ============================================================
 * state.js — 游戏状态 / Game state
 * 只存数据与通用小工具，渲染由 scene/puzzles 完成。
 * Data only; scene/puzzles read state and update the DOM.
 * ============================================================ */
'use strict';

/** 挂钟起点 / clock start (11:00 → 12:00, 每题 +15min) */
const CLOCK_START = 11 * 60; // 分钟 / minutes since 0:00

/** 参与回溯的字段 / fields included in rollback snapshots */
const SNAPSHOT_KEYS = [
  'area', 'clockMin', 'inventory', 'notes', 'photosHanged',
  'lampOpen', 'alcoveTaken', 'negativeDeveloped',
  'mirrorRevealed', 'mirrorSpoken', 'boxOpen', 'smallDrawerOpen',
  'matchesTaken', 'handkerchiefTaken', 'priceFlipped',
  'nameWritten'
];

/** 全局状态 / global state */
const state = {
  area: 'lobby',             // 'lobby' | 'darkroom'
  clockMin: CLOCK_START,     // 挂钟（分钟）/ wall clock in minutes
  solved: { lamp: false, mirror: false, face: false, farewell: false },
  inventory: [],             // 物品 id 列表 / item ids
  selectedItem: null,
  notes: [],                 // 已发现线索 id / discovered clue ids
  photosHanged: false,       // 真结局：照片挂回 / photo hung back
  attempts: { lampSeq: [], faceSeq: [] }, // 谜题输入序列 / puzzle input seqs
  startTime: null,           // 通关计时 / run timer
  elapsed: 0,
  snapshot: null,            // 坏结局回溯快照 / rollback snapshot
  started: false,            // 序幕完成 / intro finished
  // ---- 局内标志 / in-game flags ----
  lampOpen: false,           // 三灯全亮，暗格弹开
  alcoveTaken: false,        // 暗格物品已取
  negativeDeveloped: false,  // 底片已显影
  mirrorRevealed: false,     // 镜面已擦
  mirrorSpoken: false,       // 镜中人已开口（反转 2）
  boxOpen: false,            // 木箱已开
  smallDrawerOpen: false,    // 小抽屉已开
  matchesTaken: false,       // 火柴已取
  handkerchiefTaken: false,  // 手帕已取
  priceFlipped: false,       // 价目表已翻到背面
  nameWritten: false         // 照片背面已写名字
};

/* ---------- 挂钟 / wall clock ---------- */

/** 把分钟数渲染为 HH:MM */
function clockText() {
  const h = Math.floor(state.clockMin / 60);
  const m = state.clockMin % 60;
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
}

/** 更新 HUD 挂钟显示 */
function renderClock() {
  const el = document.getElementById('clock');
  if (!el) return;
  el.textContent = clockText();
  el.classList.toggle('urgent', state.clockMin >= 11 * 60 + 45);
}

/** 每解开一题前进 15 分钟 / advance 15 min per solved puzzle */
function advanceClock() {
  state.clockMin = Math.min(12 * 60, state.clockMin + 15);
  renderClock();
  if (typeof SoundFX !== 'undefined') SoundFX.clunk();
  msg(T('挂钟「咔」地一响——{0}。', clockText()));
}

/* ---------- 消息条 / message bar ---------- */

let _msgTimer = null;
/** 最近一条消息与序号（近景借用这段文字）/ last message + counter, reused by close-ups */
let _lastMsg = '';
let _msgSeq = 0;

/** 在底部消息条显示一段文字 */
function msg(text, ms = 3200) {
  _lastMsg = text;
  _msgSeq += 1;
  const bar = document.getElementById('msgbar');
  if (!bar) return;
  bar.textContent = text;
  bar.classList.add('show');
  clearTimeout(_msgTimer);
  _msgTimer = setTimeout(() => bar.classList.remove('show'), ms);
}

/* ---------- 独白/对话叠层 / monologue overlay ----------
 * lines: 字符串数组，或 { text, img } 对象（img 为立绘路径）。
 * Strings, or { text, img } for a portrait. */

/** 立绘 → 说话人名牌 / portrait → speaker name tag */
const SPEAKERS = {
  'assets/characters/lin-xiaoyue.webp': T('林晓月'),
  'assets/characters/shen-nianzi.webp': T('沈念慈'),
  'assets/characters/supporting.webp': T('陈教授'),
  'assets/characters/lin-shocked.webp': T('林晓月'),
  'assets/characters/lin-resolved.webp': T('林晓月'),
  'assets/characters/lin-relieved.webp': T('林晓月'),
  'assets/characters/shen-veiled.webp': T('沈念慈'),
  'assets/characters/shen-peace.webp': T('沈念慈')
};

const monologue = {
  show(lines) {
    if (typeof lines === 'string') lines = [lines];
    return new Promise((resolve) => {
      const ov = document.getElementById('monologue');
      const p = document.getElementById('monologue-text');
      const img = document.getElementById('monologue-img');
      const btn = document.getElementById('monologue-next');
      const nameEl = document.getElementById('monologue-name');
      const box = document.getElementById('monologue-box');
      let i = 0;
      let shownAt = Date.now();
      let sighed = false;
      const render = (idx) => {
        const line = (typeof lines[idx] === 'object' && lines[idx]) ? lines[idx] : { text: lines[idx] };
        p.textContent = line.text;
        if (line.img) {
          img.src = line.img;
          img.classList.remove('hidden');
          if (!sighed && line.img.indexOf('shen-') >= 0 && typeof SoundFX !== 'undefined') { sighed = true; SoundFX.sigh(); }
        } else {
          img.classList.add('hidden');
        }
        const who = line.name || (line.img && SPEAKERS[line.img]) || '';
        if (nameEl) { nameEl.textContent = who; nameEl.classList.toggle('hidden', !who); }
        if (box) box.classList.toggle('narration', !who); // 旁白/内心：无名牌
      };
      render(0);
      ov.classList.add('show');
      const finish = () => {
        ov.classList.remove('show');
        img.classList.add('hidden');
        btn.onclick = null;
        ov.onclick = null;
        resolve();
      };
      btn.onclick = () => {
        i += 1;
        shownAt = Date.now();
        if (i >= lines.length) finish();
        else render(i);
      };
      // 点对话框任意处翻页；刚弹出时忽略同一次点按的 click / tap anywhere, but
      // ignore the click that belongs to the tap which opened the dialog
      ov.onclick = (e) => {
        if (e.target === btn || Date.now() - shownAt < 350) return;
        btn.onclick();
      };
    });
  }
};

/* ---------- 快照 / snapshot（坏结局回溯用） ---------- */

/** 拷贝当前可回溯状态 / deep-copy rollback-able state */
function snapshot() {
  const snap = { solved: Object.assign({}, state.solved),
                 attempts: { lampSeq: state.attempts.lampSeq.slice(),
                             faceSeq: state.attempts.faceSeq.slice() } };
  for (const k of SNAPSHOT_KEYS) {
    snap[k] = Array.isArray(state[k]) ? state[k].slice() : state[k];
  }
  snap.selectedItem = null;
  state.snapshot = snap;
}

/** 从快照恢复 / restore（坏结局「回到 11:45」）；快照不清空，可反复回溯 */
function restore() {
  if (!state.snapshot) return false;
  const s = state.snapshot;
  const knownNotes = state.notes.slice(); // 线索是玩家的记忆，回溯不丢 / clues survive rollback
  state.solved = Object.assign({}, s.solved);
  state.attempts = { lampSeq: s.attempts.lampSeq.slice(), faceSeq: s.attempts.faceSeq.slice() };
  for (const k of SNAPSHOT_KEYS) state[k] = Array.isArray(s[k]) ? s[k].slice() : s[k];
  for (const n of knownNotes) if (!state.notes.includes(n)) state.notes.push(n);
  state.selectedItem = null;
  // 快照保留，可多次回溯 / keep the snapshot so rollback works every time
  // 全量刷新 UI / full UI refresh
  renderClock();
  renderInventory();
  renderNotebook();
  Puzzles.refreshLamps();
  Scene.go(state.area, true);
  return true;
}

/* ---------- 重置 / reset ---------- */

/** 重开整局 / full restart */
function resetState() {
  state.area = 'lobby';
  state.clockMin = CLOCK_START;
  state.solved = { lamp: false, mirror: false, face: false, farewell: false };
  state.inventory = [];
  state.selectedItem = null;
  state.notes = [];
  state.photosHanged = false;
  state.attempts = { lampSeq: [], faceSeq: [] };
  state.startTime = null;
  state.elapsed = 0;
  state.snapshot = null;
  state.started = false;
  for (const k of SNAPSHOT_KEYS) {
    if (Array.isArray(state[k])) state[k] = [];
    else state[k] = false;
  }
  renderClock();
  renderInventory();
  renderNotebook();
  Puzzles.refreshLamps();
  Scene.go('lobby', true);
}
