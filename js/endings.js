/* ============================================================
 * endings.js — 结局 / endings
 * 坏结局·替身（两种触发：烧照片 / 写下自己的名字；snapshot 回溯，不用重开）、
 * 真结局·记住 + 尾声。演出台词照搬 STORY_DESIGN.md。
 * Bad ending "Substitute" (burn the photo, or write your own name; both
 * roll back to 11:45) and the true ending "Remembered".
 * ============================================================ */
'use strict';

const Endings = {
  _last: null,

  /**
   * 显示结局叠层 / show an ending.
   * type: 'bad'（烧照片）| 'self'（写了自己的名字）| 'true'
   */
  show(type) {
    const ov = $('ending-overlay');
    const txt = $('ending-text');
    const stats = $('ending-stats');
    const rollback = $('ending-rollback');
    const restart = $('ending-restart');
    const isBad = type === 'bad' || type === 'self';
    Endings._last = type;

    if (type === 'bad') {
      txt.innerHTML = TXT.badEnding + '<span class="ghost">' + TXT.badLabel + '</span>';
      rollback.textContent = T('回到烧照片之前');
    } else if (type === 'self') {
      txt.innerHTML = TXT.selfEnding + '<span class="ghost">' + TXT.selfLabel + '</span>';
      rollback.textContent = T('回到写名字之前');
    } else {
      txt.textContent = TXT.trueEnding;
    }
    ov.dataset.type = isBad ? 'bad' : 'true'; // CSS 按类型换结局底图 / ending art
    stats.textContent = T('用时 / time: {0}', Endings.elapsedText());
    rollback.classList.toggle('hidden', !isBad || !state.snapshot);
    restart.textContent = isBad ? T('重新开始') : T('再玩一次');
    restart.onclick = () => location.reload();

    ov.classList.add('show');
    if (typeof Ambience !== 'undefined') Ambience.end(isBad ? 'bad' : 'true'); // 结局的声音 / ending sounds
  },

  elapsedText() {
    if (!state.startTime) return '—';
    const s = Math.floor((Date.now() - state.startTime) / 1000);
    const m = Math.floor(s / 60);
    return T('{0} 分 {1} 秒', m, s % 60);
  }
};

/* 坏结局回溯按钮（可反复使用）/ rollback button, usable every time */
document.getElementById('ending-rollback').addEventListener('pointerup', () => {
  if (!state.snapshot) return;
  document.getElementById('ending-overlay').classList.remove('show');
  if (restore()) {
    SoundFX.whoosh();
    if (typeof Ambience !== 'undefined') setTimeout(Ambience.start, 600); // 回溯后环境声回来 / ambience returns after rollback
    msg(Endings._last === 'self'
      ? T('回到了写名字之前。她要的，是她自己的名字。')
      : T('回到了烧照片之前。这一次——别烧了。'), 5200);
  }
});
