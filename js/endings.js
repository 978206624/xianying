/* ============================================================
 * endings.js — 结局 / endings
 * 坏结局·替身（snapshot 回溯，不用重开）、真结局·记住 + 尾声。
 * 演出台词照搬 STORY_DESIGN.md。
 * ============================================================ */
'use strict';

const Endings = {
  /**
   * 显示结局叠层 / show an ending.
   * type: 'bad' | 'true'
   */
  show(type) {
    const ov = $('ending-overlay');
    const txt = $('ending-text');
    const stats = $('ending-stats');
    const rollback = $('ending-rollback');
    const restart = $('ending-restart');

    if (type === 'bad') {
      txt.innerHTML = TXT.badEnding + '<span class="ghost">' + TXT.badLabel + '</span>';
    } else {
      txt.textContent = TXT.trueEnding;
    }
    stats.textContent = '用时 / time: ' + Endings.elapsedText();
    rollback.classList.toggle('hidden', type !== 'bad');
    restart.textContent = type === 'bad' ? '重新开始' : '再玩一次';
    restart.onclick = () => location.reload();

    ov.classList.add('show');
    if (type === 'bad') SoundFX.shutter();
  },

  elapsedText() {
    if (!state.startTime) return '—';
    const s = Math.floor((Date.now() - state.startTime) / 1000);
    const m = Math.floor(s / 60);
    return m + ' 分 ' + (s % 60) + ' 秒';
  }
};

/* 坏结局“回到烧照片之前”按钮 / rollback button */
document.getElementById('ending-rollback').addEventListener('pointerup', () => {
  if (!state.snapshot) return;
  document.getElementById('ending-overlay').classList.remove('show');
  if (restore()) {
    SoundFX.whoosh();
    msg('回到了烧照片之前。这一次——别烧了。挂回去。');
  }
});
