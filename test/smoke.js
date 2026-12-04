/* ============================================================
 * test/smoke.js — 无头全流程烟测 / headless full-run smoke test
 * 用最小 DOM 桩驱动 T2→T5 全链路（含坏结局回溯、真结局）。
 * 运行 / run:  node test/smoke.js
 * ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

/* ---------------- 最小 DOM 桩 / minimal DOM stub ---------------- */
class FakeEl {
  constructor(tag, id) {
    this.tagName = tag; this.id = id || '';
    this.children = []; this.dataset = {};
    this.style = { setProperty(k, v) { this[k] = v; } }; this.textContent = ''; this.innerHTML = '';
    this._cls = new Set(); this._ls = {};
    this.onclick = null; this.src = '';
  }
  get classList() {
    const self = this;
    return {
      add: (...c) => c.forEach(x => self._cls.add(x)),
      remove: (...c) => c.forEach(x => self._cls.delete(x)),
      toggle: (c, f) => { const on = f === undefined ? !self._cls.has(c) : f; on ? self._cls.add(c) : self._cls.delete(c); return on; },
      contains: (c) => self._cls.has(c)
    };
  }
  appendChild(ch) { this.children.push(ch); return ch; }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  querySelectorAll(sel) {
    let pool = [];
    const dig = (el) => { pool.push(el); el.children.forEach(dig); };
    dig(this);
    return pool.filter(el => matchSel(el, sel));
  }
  addEventListener(ev, fn) { (this._ls[ev] = this._ls[ev] || []).push(fn); }
  setAttribute(k, v) { this['attr_' + k] = v; }
  fire(ev) { (this._ls[ev] || []).forEach(fn => fn({ target: this })); }
  get parentNode() { return null; }
  set className(v) { this._cls = new Set(String(v).split(/\s+/).filter(Boolean)); }
  get className() { return Array.from(this._cls).join(' '); }
  set innerHTML(v) {
    this._html = v;
    // 场景热点里的标签 / label span inside hotspot buttons
    this.children = this.children.filter(c => !c._isLabel);
    if (v.includes('hs-label')) {
      const s = new FakeEl('span'); s._isLabel = true; s._cls.add('hs-label');
      s.textContent = (v.match(/hs-label">([^<]*)</) || [])[1] || '';
      this.appendChild(s);
    }
  }
  get innerHTML() { return this._html || ''; }
  closest() { return null; }
}

function matchSel(el, sel) {
  // 支持本工程用到的选择器 / selectors used in this project
  if (sel.startsWith('.')) {
    const m = sel.match(/^\.([a-z-]+)(?:\[data-([a-z]+)="([a-z-]+)"\])?$/);
    if (!m) return false;
    if (!el._cls.has(m[1]) && !(el.classList && el.classList.contains(m[1]))) return false;
    if (m[2] && el.dataset[m[2]] !== m[3]) return false;
    return true;
  }
  if (sel.startsWith('#')) {
    const m = sel.match(/^#([a-z-]+) (.+)$/);
    if (!m) return el.id === sel.slice(1);
    if (el.id !== m[1]) return false;
    // 后代选择器：只要元素本身匹配后半段且祖先链里有 m[1] / descendant check
    return matchSel(el, m[2]);
  }
  return false;
}

const all = {}; // id → FakeEl
const IDS = ['stage','area-name','clock','audio-toggle','notebook-btn','msgbar','inv-slots','inv-label',
  'intro-overlay','intro-text','intro-start','notebook-panel','notebook-list','notebook-close',
  'monologue','monologue-text','monologue-img','monologue-next','monologue-name','monologue-box',
  'reading-overlay','reading-title','reading-text','reading-nav','reading-prev','reading-next','reading-page','reading-close',
  'mirror-overlay','mirror-close','code-overlay','code-display','keypad','code-close',
  'photo-overlay','photo-close','write-overlay','write-cancel','name-lin','name-lu','name-shen',
  'intro-chat','intro-chat-next',
  'confirm-overlay','confirm-text','confirm-yes','confirm-no',
  'ending-overlay','ending-text','ending-stats','ending-rollback','ending-restart',
  'scene-lobby','scene-darkroom'];
for (const id of IDS) all[id] = new FakeEl('div', id);
all['scene-lobby'].dataset.area = 'lobby';
all['scene-darkroom'].dataset.area = 'darkroom';

// 密码键盘 / keypad keys
for (const k of ['1','2','3','4','5','6','7','8','9','del','0','ok']) {
  const el = new FakeEl('button'); el.dataset.k = k; el._cls.add('key');
  all['keypad'].appendChild(el);
}
// 补脸区域 / face zones
for (const z of ['brow','eye','lip']) {
  const el = new FakeEl('button'); el.dataset.zone = z; el._cls.add('face-zone');
  all['photo-overlay'].appendChild(el);
}
const photoWrap = new FakeEl('div'); photoWrap._cls.add('photo-wrap');
photoWrap.appendChild(new FakeEl('img'));
all['photo-overlay'].appendChild(photoWrap);

const documentStub = {
  getElementById: (id) => all[id] || null,
  querySelector: (sel) => {
    const els = Object.values(all);
    if (sel.startsWith('.scene[data-area=')) {
      const a = sel.match(/data-area="([a-z]+)"/)[1];
      return els.find(e => e.dataset.area === a) || null;
    }
    if (sel.startsWith('.hotspot[data-hotspot=')) {
      const h = sel.match(/data-hotspot="([a-z-]+)"/)[1];
      return findHotspot(h);
    }
    if (sel.startsWith('.face-zone[data-zone=')) {
      const z = sel.match(/data-zone="([a-z]+)"/)[1];
      return all['photo-overlay'].querySelectorAll('.face-zone').find(x => x.dataset.zone === z) || null;
    }
    if (sel === '.photo-wrap') return photoWrap;
    return null;
  },
  querySelectorAll: (sel) => {
    if (sel === '.scene') return [all['scene-lobby'], all['scene-darkroom']];
    if (sel === '.face-zone') return all['photo-overlay'].querySelectorAll('.face-zone');
    if (sel === '#keypad .key') return all['keypad'].children.slice();
    return [];
  },
  createElement: (tag) => new FakeEl(tag),
  addEventListener: () => {},
  body: new FakeEl('body')
};
function findHotspot(id) {
  for (const sc of [all['scene-lobby'], all['scene-darkroom']]) {
    const f = sc.querySelectorAll('.hotspot').find(h => h.dataset.hotspot === id);
    if (f) return f;
  }
  return null;
}

/* ---------------- 装载游戏脚本 / load game scripts ---------------- */
const files = ['i18n.js','state.js','scene.js','items.js','art.js','fx.js','eggs.js','interact.js','puzzles.js','notebook.js','audio.js','endings.js','main.js'];
let code = files.map(f => fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8')).join('\n;\n');
// 独白桩：立即翻页 / stub monologue to resolve immediately
code += '\n;monologue.show = () => Promise.resolve();\n';
// 英文模式：记下所有仍含汉字的提示（画面里保留的字除外）/ English run: catch messages that still contain Chinese
code += `\n;var HAN_LEAKS = [];
if (LANG === 'en') {
  const KEEP_HAN = /冬月初七|[生死归]/g;
  const _msg = msg;
  msg = function (t, ms) { if (/[\\u3400-\\u9fff]/.test(String(t).replace(KEEP_HAN, ''))) HAN_LEAKS.push(String(t)); return _msg(t, ms); };
}\n`;
// 测试驱动 / test driver
code += '\n' + fs.readFileSync(path.join(__dirname, 'driver.js'), 'utf8');

vm.runInContext(code, vm.createContext({ document: documentStub, window: { XY_LANG: process.env.XY_LANG }, console, process, setTimeout, clearTimeout, setInterval, clearInterval, Date, Math, Promise }), { filename: 'bundle.js' });
