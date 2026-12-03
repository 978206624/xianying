/* 测试驱动：全流程走一遍 / walk the full walkthrough */
(async () => {
  const A = (name, cond) => { if (!cond) { console.error('FAIL: ' + name); process.exitCode = 1; } else console.log('ok -', name); };
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const item = (id) => state.inventory.includes(id);

  Scene.init();
  Puzzles.init();
  state.started = true;
  state.startTime = Date.now();
  renderClock();

  /* ---- 序幕线索 / keeper note ---- */
  Notebook.found('keeper-note');
  A('keeper-note', Notebook.has('keeper-note'));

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

  /* ---- T3：抽屉→手帕→擦镜→1107→小抽屉→族谱→反转2 ---- */
  Scene.activate('back-door');
  Scene.activate('counter-drawer');
  A('handkerchief', item('handkerchief'));
  Items.select('handkerchief');
  Scene.activate('mirror');
  A('mirrorRevealed', state.mirrorRevealed === true);
  document.getElementById('mirror-close').onclick();
  Scene.activate('wooden-box');
  A('code overlay', document.getElementById('code-overlay').classList.contains('show'));
  Puzzles._code = '1107'; Puzzles._submitCode();
  A('boxOpen', state.boxOpen === true);
  A('box items', item('diary') && item('rouge') && item('brush') && item('brassKey') && Notebook.has('diary-pages'));
  Puzzles._code = '9999'; Puzzles.openCode((c) => c === '1107'); Puzzles._submitCode(); // 错码可重试
  A('wrong code retry', state.boxOpen === true);
  document.getElementById('code-close').onclick();
  Items.select('brassKey');
  Scene.activate('small-drawer');
  document.getElementById('reading-close').onclick();
  await sleep(300);
  A('genealogy', item('genealogy') && Notebook.has('genealogy-clue'));
  A('solved.mirror', state.solved.mirror === true);
  A('clock 11:30', clockText() === '11:30');

  /* ---- T4：妆容图、补脸 ---- */
  Scene.activate('makeup-chart');
  A('makeup-chart', Notebook.has('makeup-chart'));
  Scene.activate('darkroom-door');
  Scene.activate('photo-stand'); // 胭脂毛笔都在 → 打开补脸
  A('photo overlay', document.getElementById('photo-overlay').classList.contains('show'));
  Puzzles._faceZone('eye'); // 错序：晕开重试
  await sleep(1000);
  A('faceSeq reset', state.attempts.faceSeq.length === 0);
  Puzzles._faceZone('brow'); Puzzles._faceZone('eye'); Puzzles._faceZone('lip');
  await sleep(1500);
  A('solved.face', state.solved.face === true);
  A('clock 11:45', clockText() === '11:45');
  A('photoDone', item('photoDone'));
  A('snapshot taken', !!state.snapshot);

  /* ---- T5a：坏结局（烧）+ 回溯 ---- */
  Scene.activate('back-door');
  Scene.activate('matches');
  A('matches picked', item('matches'));
  Items.select('matches');
  Scene.activate('incense');
  A('confirm shown', document.getElementById('confirm-overlay').classList.contains('show'));
  document.getElementById('confirm-yes').onclick();
  await sleep(2000);
  A('bad ending', document.getElementById('ending-overlay').classList.contains('show') &&
                 document.getElementById('ending-text').innerHTML.includes('替身'));
  document.getElementById('ending-rollback').fire('pointerup');
  await sleep(200);
  A('rolled back', item('photoDone') && state.snapshot === null);
  A('clock back 11:45', clockText() === '11:45');
  Scene.activate('matches');
  A('matches re-obtainable', item('matches'));

  /* ---- T5b：写名 → 挂回 → 真结局 ---- */
  // T5.7：未写名字直接挂照片 → 引导回写名字 / hang before naming is refused
  Items.select('photoDone');
  Scene.activate('wall-frame');
  A('unnamed hang refused', state.photosHanged === false && state.nameWritten === false);
  Items.select('brush');
  A('write overlay', document.getElementById('write-overlay').classList.contains('show'));
  document.getElementById('write-confirm').onclick();
  A('nameWritten', state.nameWritten === true);
  Items.select('photoDone');
  Scene.activate('wall-frame');
  await sleep(600);
  A('clock 12:00', clockText() === '12:00');
  A('solved.farewell', state.solved.farewell === true);
  A('photosHanged', state.photosHanged === true);
  A('true ending', document.getElementById('ending-overlay').classList.contains('show') &&
                   document.getElementById('ending-text').textContent.includes('显影'));
  A('all 8 clues', state.notes.length === 8);

  console.log(process.exitCode ? 'SMOKE FAILED' : 'SMOKE PASSED');
})();
