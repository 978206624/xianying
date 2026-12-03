/* ============================================================
 * main.js — 打字机开场与启动装配
 * Typewriter intro & bootstrap.
 * ============================================================ */
'use strict';

/** 序幕 1：手机聊天记录（STORY_DESIGN「前因」）/ prologue part 1: phone messages */
const INTRO_CHAT = [
  { from: '陈教授 · 微信', time: '周五 15:12',
    text: '城西还有一间没拆的老照相馆，叫时光照相馆，民国年间开业，设备和档案都完整，下周一就拆了。你去拍点素材。' },
  { from: '周师傅（馆主）· 短信', time: '周五 21:47',
    text: '小林，老伴突然不舒服，我得去趟医院，今晚陪不了你。钥匙在门口花盆下，拍完放柜台就行，我明早来开门。' },
  { from: '周师傅（馆主）· 短信', time: '周五 21:48',
    text: '今晚别烧东西，挂回去。', ominous: true }
];

/** 序幕 2：开场独白（STORY_DESIGN，不得改动）/ prologue part 2: typewriter monologue */
const INTRO_TEXT = [
  '2026 年 12 月，星期五，晚上十一点。',
  '我的学年论文选题是《民国照相馆与民间丧葬影像》。',
  '选这个题，是因为外婆讲过的一个故事：家里曾经有一张没有脸的新娘照片。',
  '我一直以为，那只是吓唬小孩的鬼故事。',
  '馆主短信的最后一句，我当时没看懂：今晚别烧东西，挂回去。',
  '现在懂了——太晚了。'
].join('\n');

/** 开场阶段 / intro phase: 'chat' → 'type' → 'done' */
let _introPhase = 'chat';
let _introTimer = null;

/** 聊天记录逐条出现 / messages appear one by one */
function showChat() {
  const host = document.getElementById('intro-chat');
  const next = document.getElementById('intro-chat-next');
  host.innerHTML = '';
  let i = 0;
  const addOne = (noSchedule) => {
    if (i >= INTRO_CHAT.length) return;
    const m = INTRO_CHAT[i];
    const d = document.createElement('div');
    d.className = 'chat-msg' + (m.ominous ? ' ominous' : '');
    const from = document.createElement('span');
    from.className = 'chat-from';
    from.textContent = m.from + ' · ' + m.time;
    d.appendChild(from);
    d.appendChild(document.createTextNode(m.text));
    host.appendChild(d);
    i += 1;
    if (i >= INTRO_CHAT.length) { next.classList.remove('hidden'); revealBtn(next); }
    else if (!noSchedule) _introTimer = setTimeout(() => addOne(), 1400);
  };
  _introTimer = setTimeout(() => addOne(), 500);
  // 跳过：一次补齐 / skip: show the rest at once
  showChat.skip = () => {
    clearTimeout(_introTimer);
    while (i < INTRO_CHAT.length) addOne(true);
  };
}

/** 小屏上按钮可能在屏幕外：出现时滚过去 / on short screens, scroll a newly shown button into view */
function revealBtn(b) {
  if (b && b.scrollIntoView) setTimeout(() => b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 50);
}

/** 打字机 / typewriter */
function typeIntro() {
  _introPhase = 'type';
  document.getElementById('intro-chat').classList.add('hidden');
  document.getElementById('intro-chat-next').classList.add('hidden');
  const p = document.getElementById('intro-text');
  const btn = document.getElementById('intro-start');
  p.classList.remove('hidden');
  let i = 0;
  p.innerHTML = '<span class="caret">​</span>';
  _introTimer = setInterval(() => {
    i += 1;
    p.innerHTML = INTRO_TEXT.slice(0, i).replace(/\n/g, '<br>') +
      (i < INTRO_TEXT.length ? '<span class="caret">▌</span>' : '');
    if (i >= INTRO_TEXT.length) {
      clearInterval(_introTimer);
      _introPhase = 'done';
      btn.classList.remove('hidden');
      revealBtn(btn);
    }
  }, 60);
  typeIntro.skip = () => {
    clearInterval(_introTimer);
    p.innerHTML = INTRO_TEXT.replace(/\n/g, '<br>');
    _introPhase = 'done';
    btn.classList.remove('hidden');
    revealBtn(btn);
  };
}

/** 点击空白处跳过当前阶段 / tap anywhere to skip the current phase */
function wireIntroSkip() {
  document.getElementById('intro-overlay').addEventListener('pointerup', (e) => {
    if (e.target.closest && e.target.closest('button')) return; // 按钮自己处理
    if (_introPhase === 'chat' && showChat.skip) showChat.skip();
    else if (_introPhase === 'type' && typeIntro.skip) typeIntro.skip();
  });
}

/** 进入游戏 / enter the studio */
async function startGame() {
  state.started = true;
  state.startTime = Date.now();
  renderClock();
  // 过场：外景推近 → 暗房显影 → 关门（fx.js，可点击跳过）/ cutscene, tap to skip
  const cut = typeof Cutscene !== 'undefined' ? Cutscene.play() : Promise.resolve();
  document.getElementById('intro-overlay').classList.remove('show');
  await cut;
  if (typeof Ambience !== 'undefined') Ambience.start(); // 跳过过场时也要有环境声 / also when the cut-scene was skipped
  if (typeof Scene !== 'undefined' && Scene.go) Scene.go('lobby', true); // 显示「大 堂」/ area name
  // 馆主留言条：开场即获得的线索 / keeper's note found at start
  setTimeout(() => {
    Notebook.found('keeper-note');
    // 开场就让玩家看到林晓月 / introduce Lin's face from the first line
    const LIN = 'assets/characters/lin-xiaoyue.webp';
    monologue.show([
      { text: '我在柜台上找到一张旧底片，拿进暗房冲了。', img: LIN },
      { text: '照片上显出来的，是这间大堂。挂钟指着十一点，柜台后面站着一个穿嫁衣的女人。', img: LIN },
      { text: '就在那一刻，大堂的门在我身后合上了。', img: LIN },
      { text: '挂钟停在十一点，秒针在抖。手机没信号。窗外……外面不是街道。', img: LIN },
      '（点画面里的地方调查。最下面是背包；线索本在背包上方右侧，卡住时里面有提示。）'
    ]);
  }, 600);
}

/** 启动装配 / bootstrap */
function boot() {
  Scene.init();
  Puzzles.init();
  Art.probe();
  if (typeof Eggs !== 'undefined') Eggs.init();
  if (typeof Interact !== 'undefined') Interact.init();
  renderClock();
  renderInventory();
  renderNotebook();

  document.getElementById('intro-start').onclick = startGame;
  document.getElementById('intro-chat-next').onclick = typeIntro;
  document.getElementById('notebook-btn').onclick = () => Notebook.open();
  document.getElementById('notebook-close').onclick = () => Notebook.close();
  document.getElementById('audio-toggle').onclick = () => SoundFX.toggle();

  wireIntroSkip();
  showTitle();
}

/** 封面：轻点后淡出，再开始聊天记录 / title screen: tap to fade out, then the phone messages */
function showTitle() {
  const ts = document.getElementById('title-screen');
  if (!ts) { showChat(); return; }
  let started = false;
  const go = () => {
    if (started) return;
    started = true;
    SoundFX.unlock(); // 这一下点击就是浏览器要求的用户操作 / this tap unlocks audio
    ts.classList.add('leaving');
    setTimeout(() => { ts.classList.remove('show', 'leaving'); showChat(); }, 900);
  };
  ts.addEventListener('click', go);
  ts.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  ts.focus && ts.focus();
}

document.addEventListener('DOMContentLoaded', boot);
