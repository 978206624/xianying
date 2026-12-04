/* ============================================================
 * eggs.js — 恐怖彩蛋 / horror easter eggs
 * 只读游戏状态、只改画面和声音，不碰谜题逻辑；每个彩蛋只出现一次（回溯后也不重放）。
 * Read-only on game state, visual/audio only; each egg fires once.
 *
 * 1. 越接近午夜，大堂越暗，灯越抖 / the closer to midnight, the darker and more flickery
 * 2. 11:30 那一刻：灯灭两下 / at 11:30 the lights cut out twice
 * 3. 窗户近景（11:15 后）：黑里慢慢浮出一张脸 / a face slowly surfaces in the window
 * 4. 试衣镜近景（擦镜前，第二次看）：灰后面一闪而过的人影 / a figure flits behind the dust
 * 5. 手机近景（11:30 后）：黑屏里映出身后站着的新娘 / the dark screen reflects a bride behind you
 * 6. 全家福近景（补完脸后）：空位上多了一个人，她的脸是清楚的 / someone fills the empty gap
 * 7. 暗房（红灯解开后）：晾着的一张白照片上显出了一张脸 / a face develops on a drying print
 * 8. 挂钟近景（11:45 后）：指针倒转一圈 / the hands spin backwards
 * 9. 大堂发呆太久（11:15 后）：有人敲大门 / idle too long and someone knocks on the front door
 * ============================================================ */
'use strict';

const SHEN_IMG = 'assets/characters/shen-nianzi.webp';
const SHEN_VEIL = 'assets/characters/shen-veiled.webp';
/** 补脸前她没有脸：用盖头版（没有就退回原图）/ before the face puzzle she has no face */
const shenNow = () => (!state.solved.face && Art.has('face-shenVeil')) ? SHEN_VEIL : SHEN_IMG;

const Eggs = {
  done: {},
  _lastInput: Date.now(),
  _lastClock: null,

  init() {
    if (!fxOn()) return;
    ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => { Eggs._lastInput = Date.now(); }, true));
    // 暗房晾着的照片（舞台坐标，按 darkroom.webp 实测）/ a drying print on the darkroom line
    const dr = document.getElementById('scene-darkroom');
    if (dr) {
      const p = document.createElement('div');
      p.className = 'egg-print';
      p.innerHTML = '<img src="' + SHEN_VEIL + '" alt="" onerror="this.src=\'' + SHEN_IMG + '\'">';
      dr.appendChild(p);
    }
    const st = document.getElementById('stage');
    if (st && !document.getElementById('egg-dark')) {
      for (const id of ['egg-dark', 'egg-black']) {
        const d = document.createElement('div');
        d.id = id;
        st.appendChild(d);
      }
    }
    setInterval(Eggs.tick, 1000);
    Eggs.tick();
  },

  /** 每秒检查一次状态 / once a second */
  tick() {
    const root = document.documentElement;
    const m = state.clockMin;
    // 1) 紧张度：11:00→0 … 11:45→3；送走她（12:00）后恢复 / tension level
    const lvl = state.solved.farewell ? 0 : Math.max(0, Math.min(3, Math.floor((m - 660) / 15)));
    for (let i = 0; i <= 3; i++) root.classList.toggle('tension-' + i, i === lvl);
    // 2) 刚走到 11:30：灯灭两下 / just reached 11:30: blackout twice
    if (Eggs._lastClock !== null && Eggs._lastClock < 690 && m >= 690 && !state.solved.farewell) Eggs.once('blackout', Eggs.blackout);
    Eggs._lastClock = m;
    // 7) 暗房照片显出脸 / face on the drying print
    root.classList.toggle('egg-print-on', !!state.solved.lamp);
    // 9) 发呆敲门 / idle knock
    if (state.started && state.area === 'lobby' && m >= 675 && !state.solved.farewell &&
        !anyOverlay() && Date.now() - Eggs._lastInput > 40000) Eggs.once('knock', Eggs.knock);
  },

  once(key, fn) {
    if (Eggs.done[key]) return false;
    Eggs.done[key] = true;
    fn();
    return true;
  },

  blackout() {
    const d = document.getElementById('egg-black');
    if (!d) return;
    Ambience.duck(2200);
    SoundFX.sting();
    d.classList.remove('blink'); void d.offsetWidth; d.classList.add('blink');
    setTimeout(() => d.classList.remove('blink'), 1800);
  },

  knock() {
    Ambience.duck(2600);
    setTimeout(() => SoundFX.knock(), 250);
    const st = document.getElementById('stage');
    if (st) { st.classList.remove('knock'); void st.offsetWidth; st.classList.add('knock'); }
    const door = Scene.el('main-door');
    if (door) { door.classList.remove('egg-door'); void door.offsetWidth; door.classList.add('egg-door'); }
    setTimeout(() => msg(T('咚。咚。咚。……有人在外面敲门。'), 4200), 300);
  },

  /** 近景打开时调用，给近景加料 / dress up a close-up as it opens */
  decorate(id) {
    const host = document.getElementById('closeup-egg');
    if (!host) return;
    host.className = '';
    host.innerHTML = '';
    const m = state.clockMin;
    const add = (cls, html) => { host.className = cls; host.innerHTML = html || ''; };
    const shen = '<img src="' + shenNow() + '" alt="">';

    if (id === 'window' && m >= 675 && !Eggs.done.window) {
      Eggs.done.window = true;
      add('egg-window', '<div class="egg-face"></div>');
      setTimeout(() => Ambience.duck(3000), 1800);
      setTimeout(() => SoundFX.sting(), 2400);
    } else if (id === 'mirror' && !state.mirrorRevealed && !state.solved.mirror) {
      Eggs._mirrorLooks = (Eggs._mirrorLooks || 0) + 1;
      if (Eggs._mirrorLooks >= 2 && !Eggs.done.mirror) {
        Eggs.done.mirror = true;
        add('egg-mirror', shen);
        setTimeout(() => Ambience.duck(2600), 900);
        setTimeout(() => SoundFX.sting(), 1300);
      }
    } else if (id === 'phone' && m >= 690 && !Eggs.done.phone) {
      Eggs.done.phone = true;
      add('egg-phone', shen);
      setTimeout(() => { Ambience.duck(4000); SoundFX.sigh(); }, 2600);
    } else if (id === 'family-photo' && state.solved.face) {
      add('egg-family', shen); // 补完脸以后一直在 / stays once her face is restored
    } else if (id === 'wall-clock' && m >= 705 && !state.solved.farewell && !Eggs.done.clock) {
      Eggs.done.clock = true;
      const hands = document.getElementById('closeup-hands');
      if (hands) {
        hands.classList.remove('rewind'); void hands.offsetWidth; hands.classList.add('rewind');
        setTimeout(() => hands.classList.remove('rewind'), 2600);
      }
    }
  }
};
