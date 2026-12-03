/* ============================================================
 * main.js — 打字机开场与启动装配
 * Typewriter intro & bootstrap.
 * ============================================================ */
'use strict';

/** 序幕原文（STORY_DESIGN，不得改动）*/
const INTRO_TEXT = [
  '2026 年 12 月，星期五，晚上十一点。',
  '我的毕业论文选题是《民国照相馆与民间丧葬影像》。',
  '导师说，城西还有一间没拆的老照相馆，叫“时光照相馆”。',
  '馆主把钥匙留给了我，说：今晚别烧东西，挂回去。',
  '我当时没听懂。现在懂了——太晚了。'
].join('\n');

/** 打字机 / typewriter */
function typeIntro() {
  const p = document.getElementById('intro-text');
  const btn = document.getElementById('intro-start');
  let i = 0;
  p.innerHTML = '<span class="caret">​</span>';
  const timer = setInterval(() => {
    i += 1;
    p.innerHTML = INTRO_TEXT.slice(0, i).replace(/\n/g, '<br>') +
      (i < INTRO_TEXT.length ? '<span class="caret">▌</span>' : '');
    if (i >= INTRO_TEXT.length) {
      clearInterval(timer);
      btn.classList.remove('hidden');
    }
  }, 65);
  // 点击可跳过 / tap to skip
  document.getElementById('intro-overlay').addEventListener('pointerup', function skip() {
    if (btn.classList.contains('hidden')) {
      clearInterval(timer);
      p.innerHTML = INTRO_TEXT.replace(/\n/g, '<br>');
      btn.classList.remove('hidden');
    }
  });
}

/** 进入游戏 / enter the studio */
function startGame() {
  document.getElementById('intro-overlay').classList.remove('show');
  state.started = true;
  state.startTime = Date.now();
  renderClock();
  // 馆主留言条：开场即获得的线索 / keeper's note found at start
  setTimeout(() => {
    Notebook.found('keeper-note');
    monologue.show([
      '门在身后合上了。挂钟停在十一点，秒针在抖。',
      '手机没信号。窗外……外面不是街道。',
      '（点画面里的地方调查。右下角是背包，右上角是线索本。）'
    ]);
  }, 600);
}

/** 启动装配 / bootstrap */
function boot() {
  Scene.init();
  Puzzles.init();
  renderClock();
  renderInventory();
  renderNotebook();

  document.getElementById('intro-start').onclick = startGame;
  document.getElementById('notebook-btn').onclick = () => Notebook.open();
  document.getElementById('notebook-close').onclick = () => Notebook.close();
  document.getElementById('audio-toggle').onclick = () => SoundFX.toggle();

  typeIntro();
}

document.addEventListener('DOMContentLoaded', boot);
