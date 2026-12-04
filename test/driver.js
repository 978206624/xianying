/* 测试驱动：全流程走一遍 / walk the full walkthrough */
(async () => {
  const A = (name, cond) => { if (!cond) { console.error('FAIL: ' + name); process.exitCode = 1; } else console.log('ok -', name); };
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const item = (id) => state.inventory.includes(id);
  const shown = (id) => document.getElementById(id).classList.contains('show');

  Scene.init();
  Puzzles.init();
  state.started = true;
  state.startTime = Date.now();
  renderClock();

  /* ---- 序幕线索 / keeper note ---- */
  Notebook.found('keeper-note');
  A('keeper-note', Notebook.has('keeper-note'));
  renderNotebook();
  A('notebook hint shown', document.getElementById('notebook-list').innerHTML.includes('note-hint'));

  /* ---- T2：价目表、残页、三灯、暗格、显影 ---- */
  Scene.activate('price-table'); Scene.activate('price-table');
  A('price-verse', Notebook.has('price-verse'));
  Scene.activate('darkroom-door');
  A('in darkroom', state.area === 'darkroom');
  Scene.activate('formula-page');
  A('dev-formula', Notebook.has('dev-formula'));
  Scene.activate('lamp-center'); Scene.activate('lamp-left'); Scene.activate('lamp-right');
  A('lampOpen', state.lampOpen === true);
  Scene.activate('lamp-right'); // 已解，再点不再变化
  Scene.activate('alcove');
  A('negative+note', item('negative') && item('note') && Notebook.has('note-clue'));
  Items.select('negative');
  Scene.activate('dev-tray');
  await sleep(3200);
  A('solved.lamp', state.solved.lamp === true);
  A('clock 11:15', clockText() === '11:15');
  A('photoFaceless', item('photoFaceless') && Notebook.has('negative-back'));
  A('negative gone', !item('negative'));

  /* ---- T3：抽屉→手帕→擦镜→镜中人开口→1107 开箱（11:30）→小抽屉→族谱 ---- */
  Scene.activate('back-door');
  Scene.activate('counter-drawer');
  A('handkerchief', item('handkerchief'));
  Items.select('handkerchief');
  Scene.activate('mirror');
  A('mirrorRevealed', state.mirrorRevealed === true);
  document.getElementById('mirror-close').onclick();
  await sleep(50);
  A('mirror speaks (twist 2)', state.mirrorSpoken === true);
  Scene.activate('mirror');
  A('mirror re-viewable', shown('mirror-overlay'));
  document.getElementById('mirror-close').onclick();
  Scene.activate('wooden-box');
  A('code overlay', shown('code-overlay'));
  Puzzles._code = '1107'; Puzzles._submitCode();
  A('boxOpen', state.boxOpen === true);
  A('box items', item('diary') && item('rouge') && item('brush') && item('brassKey') && Notebook.has('diary-pages'));
  A('solved.mirror', state.solved.mirror === true);
  A('clock 11:30', clockText() === '11:30');
  Puzzles._code = '9999'; Puzzles.openCode((c) => c === '1107'); Puzzles._submitCode(); // 错码可重试
  A('wrong code retry', state.boxOpen === true);
  document.getElementById('code-close').onclick();
  Items.select('brassKey');
  Scene.activate('small-drawer');
  document.getElementById('reading-close').onclick();
  await sleep(100);
  A('genealogy', item('genealogy') && Notebook.has('genealogy-clue'));
  A('clock still 11:30', clockText() === '11:30');

  /* ---- T4：妆容图、补脸（朱砂→远山→秋水：唇→眉→眼） ---- */
  Scene.activate('makeup-chart');
  A('makeup-chart', Notebook.has('makeup-chart'));
  Scene.activate('darkroom-door');
  Scene.activate('photo-stand'); // 胭脂毛笔都在 → 打开补脸
  A('photo overlay', shown('photo-overlay'));
  Puzzles._faceZone('brow'); // 错序（上→下不再是答案）：晕开重试
  await sleep(1000);
  A('top-down order rejected', state.attempts.faceSeq.length === 0 && !state.solved.face);
  Puzzles._faceZone('lip'); Puzzles._faceZone('brow'); Puzzles._faceZone('eye');
  await sleep(1500);
  A('solved.face', state.solved.face === true);
  A('clock 11:45', clockText() === '11:45');
  A('photoDone', item('photoDone'));
  A('snapshot taken', !!state.snapshot);

  /* ---- T5a：坏结局（烧）+ 回溯，两次都能回溯 ---- */
  Scene.activate('back-door');
  Items.select('photoDone');
  Scene.activate('incense');
  A('no fire, no burn', !shown('confirm-overlay'));
  Items.deselect();
  Scene.activate('matches');
  A('matches picked', item('matches'));
  for (const round of [1, 2]) {
    if (!item('matches')) Scene.activate('matches');
    Items.select('matches');
    Scene.activate('incense');
    A('confirm shown #' + round, shown('confirm-overlay') &&
      document.getElementById('confirm-text').textContent === T('真的要烧吗？'));
    document.getElementById('confirm-yes').onclick();
    await sleep(2000);
    A('bad ending #' + round, shown('ending-overlay') &&
      document.getElementById('ending-text').innerHTML.includes(T('替身')) &&
      !document.getElementById('ending-rollback').classList.contains('hidden'));
    document.getElementById('ending-rollback').fire('pointerup');
    await sleep(200);
    A('rolled back #' + round, !shown('ending-overlay') && item('photoDone') && !!state.snapshot);
    A('clock back 11:45 #' + round, clockText() === '11:45');
  }

  /* ---- T5b：写名字三选一 ---- */
  // 未写名字直接挂照片 → 拒绝 / hang before naming is refused
  Items.select('photoDone');
  Scene.activate('wall-frame');
  A('unnamed hang refused', state.photosHanged === false && state.nameWritten === false);
  Items.deselect();
  Scene.activate('wall-frame'); // 不带物品调查 → 铭牌线索
  A('frame-plate clue', Notebook.has('frame-plate'));
  // 毛笔 × 婚礼照（背包内组合）/ brush × photo combo
  Items.select('brush');
  A('brush alone no overlay', !shown('write-overlay'));
  Items.select('photoDone');
  A('combo opens write overlay', shown('write-overlay') && state.selectedItem === null);
  document.getElementById('name-lu').onclick();
  A('married name rejected', state.nameWritten === false && !shown('ending-overlay'));
  // 写自己的名字 → 坏结局（替身）→ 回溯
  Items.select('photoDone'); Items.select('brush'); // 反向组合也行 / reverse order works too
  A('reverse combo', shown('write-overlay'));
  document.getElementById('name-lin').onclick();
  await sleep(100);
  A('self ending', shown('ending-overlay') &&
    document.getElementById('ending-text').innerHTML.includes(T('自己的名字')) &&
    document.getElementById('ending-rollback').textContent === T('回到写名字之前'));
  document.getElementById('ending-rollback').fire('pointerup');
  await sleep(200);
  A('rolled back from self', !shown('ending-overlay') && state.nameWritten === false && item('photoDone'));
  A('photo desc consistent', !itemDesc(ITEMS.photoDone).includes(T('沈念慈')));
  Items.select('brush'); Items.select('photoDone');
  document.getElementById('name-shen').onclick();
  A('nameWritten', state.nameWritten === true && itemDesc(ITEMS.photoDone).includes(T('沈念慈')));

  /* ---- T5c：挂回 → 真结局 ---- */
  Items.select('photoDone');
  Scene.activate('wall-frame');
  await sleep(600);
  A('clock 12:00', clockText() === '12:00');
  A('solved.farewell', state.solved.farewell === true);
  A('photosHanged', state.photosHanged === true);
  A('true ending', shown('ending-overlay') &&
                   document.getElementById('ending-text').textContent.includes(T('显影')) &&
                   document.getElementById('ending-rollback').classList.contains('hidden'));
  A('all 9 clues', state.notes.length === 9);

  if (LANG === 'en') {
    A('en: every message translated', HAN_LEAKS.length === 0);
    HAN_LEAKS.slice(0, 10).forEach(t => console.error('  untranslated: ' + t));
    A('en: no missing keys', I18N_MISSING.size === 0);
    [...I18N_MISSING].slice(0, 10).forEach(t => console.error('  missing: ' + t));
  }
  console.log((LANG === 'en' ? '[en] ' : '') + (process.exitCode ? 'SMOKE FAILED' : 'SMOKE PASSED'));
})();
