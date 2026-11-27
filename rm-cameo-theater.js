// ── Rick & Morty · Dimension C-137 Cameo Theater (10 Classic Scenes + 1h Work Milestone) ──
// Zero-dependency UMD; 0 DOM / 0 VRAM when idle; spawns temporary pointer-events:none overlay only during 4~7s plays.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(root);
  else root.__agRmCameoTheater = factory(root);
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this, function (G) {
  'use strict';

  const WORK_KEY = 'agCs.rmWorkSec.v1';
  const HOUR_SEC = 3600;
  const SCENES = [
    { id: 'cruiser', name: '🛸 飞碟通勤上班' },
    { id: 'cthulhu', name: '🐙 触手怪追杀 Jerry' },
    { id: 'cromulon', name: '🗿 SHOW ME WHAT YOU GOT!' },
    { id: 'meeseeks', name: '🔵 失控的 Meeseeks 盒子' },
    { id: 'birdperson', name: '🦅 鸟人空降 / 史酷奇串门' },
    { id: 'snowball', name: '🐕 机甲雪球巡逻' },
    { id: 'poopybutthole', name: '🎩 便便洞先生冒头' },
    { id: 'pickle', name: '🥒 酸黄瓜瑞克激战下水道' },
    { id: 'summerbeth', name: '🍷 Summer 飙飞碟 & Beth' },
    { id: 'traffic', name: '🌌 多元宇宙传送门大塞车' },
    { id: 'hourly', name: '⏰ 工作满1小时维度庆典' },
  ];

  // Unified pixel palette for all 14 cameo characters/vehicles/monsters
  const P = {
    B: '#181C22', W: '#F5F8FA', w: '#CBD4DE',
    M: '#9CA7B5', m: '#637082', D: '#2B3240',
    g: '#39FF14', G: '#CCFF5E', k: '#0B7D38',
    p: '#47A83A', q: '#246B20', L: '#7CE35F',
    c: '#7CE8FF', C: '#3BB8E8', U: '#1E66A8',
    H: '#9ADCEB', h: '#69ACC0',
    S: '#EED0B4', s: '#C8A482',
    Y: '#F7D23B', y: '#CFA31B',
    O: '#F48C28', o: '#C46214',
    r: '#FF3355', R: '#B8243E',
    n: '#7D4E32', N: '#52321F',
    K: '#C7A97E', T: '#A58258',
    P: '#F472B6', V: '#B366FF',
    a: '#D67C46', A: '#945026',
  };

  // Compact 14-cast pixel sprites
  const SP = {
    cruiser: [
      '......cccccc......',
      '....ccHHccnncc....',
      '...cHSSc..nSSc....',
      '..MMMMMMMMMMMMMM..',
      '.MMwMMMMMMMMMMwMM.',
      'YMMMMMMMMMMMMMMMMg',
      '.mmDDDDDDDDDDDDmm.',
      '..mggmm....mmggm..',
      '...GG........GG...',
    ],
    jerryA: [
      '....nnnn....',
      '...nnnnnn...',
      '...nSSSSn...',
      '...SWBSWB...',
      '....SSSS....',
      '..SpqqppSp..',
      '..SqppqqSq..',
      '....KKKK....',
      '...K....K...',
      '...B....B...',
    ],
    jerryB: [
      '.........c..',
      '....nnnn....',
      '...nSSSSn...',
      '...SWBSWB...',
      '..S.SSBS.S..',
      '...pqqppp...',
      '...qppqqp...',
      '....KKKK....',
      '....K..K....',
      '...B....B...',
    ],
    cthulhuA: [
      'qq....pppp....qq',
      'qpp..pLppLp..ppq',
      'qpppppYBpYBpppq.',
      '.qqppppppppppqq.',
      '...pppqppqppp...',
      '..ppqppppppqpp..',
      '..p.pq.pp.qp.p..',
      '.p..p..pp..p..p.',
      '....q..qq..q....',
    ],
    cthulhuB: [
      '......pppp......',
      '.qq..pLppLp..qq.',
      'qpppppYBpYBppppq',
      'qqppppppppppppqq',
      '..ppppqppqpppp..',
      '..p.pqppppqp.p..',
      '.p..p.p..p.p..p.',
      '....q.q..q.q....',
      '...p........p...',
    ],
    cromulonA: [
      '....KKKKKKKK....',
      '..KKKTTTTTTKKK..',
      '.KKTTTTTTTTTTKK.',
      '.KTBBTTTTTTBBTK.',
      '.KTWBTKTTKTBWTK.',
      '.KTTTTKTTKTTTTK.',
      '.KTTTTKTTKTTTTK.',
      '..KTTKBBBBKTTK..',
      '..KKTTTTTTTTKK..',
      '...KKKKKKKKKK...',
    ],
    cromulonB: [
      '....KKKKKKKK....',
      '..KKKTTTTTTKKK..',
      '.KKTTTTTTTTTTKK.',
      '.KTBBTTTTTTBBTK.',
      '.KTgBTKTTKTBgTK.',
      '.KTTTTKTTKTTTTK.',
      '.KTTKBBBBBBKTTK.',
      '..KTKBBBBBBKTK..',
      '..KKTTTTTTTTKK..',
      '...KKKKKKKKKK...',
    ],
    mBox: [
      '...MMMM...',
      '..MMmmMM..',
      '.UUUUUUUU.',
      '.UCcUUcCU.',
      '.UUUUUUUU.',
      '.UccUUccU.',
      '.UUUUUUUU.',
    ],
    meeseeksA: [
      '.....OO.....',
      '...cccccc...',
      '..cccccccc..',
      '..cWBccWBc..',
      '...ccBBcc...',
      '.c.cccccc.c.',
      '..cccccccc..',
      '...cccccc...',
      '...cc..cc...',
      '...CC..CC...',
    ],
    meeseeksB: [
      '..g..OO..g..',
      '...cccccc...',
      '.c.cccccc.c.',
      '..cWBccWBc..',
      '...cBBBBc...',
      '..cccccccc..',
      '...cccccc...',
      '...cc..cc...',
      '..cc....cc..',
      '..CC....CC..',
    ],
    birdFly: [
      'nn......BB......nn',
      'nnnn...BWWB...nnnn',
      '.nnnnnBWYWWBnnnnn.',
      '..nnnnnWWWWnnnnn..',
      '...nnnWWBBWWnnn...',
      '......WBBBBW......',
      '.......n..n.......',
      '.......Y..Y.......',
    ],
    birdLand: [
      '......BB......',
      '.....BWWB.....',
      '....BWYWWB....',
      '...nnWWWWnn...',
      '..nnWWBBWWnn..',
      '..nnWBBBBWnn..',
      '.....n..n.....',
      '.....Y..Y.....',
    ],
    squanchSmall: [
      '...O....O...',
      '...OOOOOO...',
      '..OOWBOOWO..',
      '...OOBBOO...',
      '...OOWWOO...',
      '..OOOOOOOO..',
      '...OO..OO...',
      '...oo..oo...',
    ],
    squanchHulk: [
      '....O....O....',
      '...OOOOOOOO...',
      '..OOWBOOWBOO..',
      '.OOOOBBBBOOOO.',
      'OOOOOOWWOOOOOO',
      'OOoOOOOOOOOoOO',
      '.ooOOOOOOOOoo.',
      '...OOO..OOO...',
      '..ooo....ooo..',
    ],
    snowballA: [
      '.....cccc.....',
      '....cWWWWc....',
      '....WWBWBW....',
      '...mMMMMMMm...',
      '..MMMcGGcMMM..',
      '..MMmMMMMmMM..',
      '...mMMMMMMm...',
      '...MM....MM...',
      '..mMM....MMm..',
    ],
    snowballB: [
      '.....cGGc.....',
      '....cWWWWc....',
      '....WWBWBW....',
      '...mMMMMMMm...',
      '..MMMccccMMM..',
      '..MMmMMMMmMM..',
      '...mMMMMMMm...',
      '....MM..MM....',
      '...mMM..MMm...',
    ],
    mpbA: [
      '...BBBB...',
      '...BBBB...',
      '..BBBBBB..',
      '...YYYY...',
      '..YWBYWB..',
      '...YYYY...',
      '..YUUUUY.n',
      '..YUWUUY.n',
      '...YYYY..n',
      '...Y..Y..n',
    ],
    mpbB: [
      '....BBBB..',
      '...BBBBBB.',
      '...YYYY...',
      '..YWBYWB..',
      '...YBBY...',
      '.Y.UUUU.Yn',
      '..YUWUUY.n',
      '...YYYY..n',
      '..Y....Y.n',
      '..B....B..',
    ],
    ratPickleA: [
      '....ppLLpp....',
      '...pHHHHHHp...',
      '...pSWBSWBp...',
      '..mMppLLppMm..',
      '..nNppppppNn..',
      '..mMnnnnnnMm..',
      '...mNn..nNm...',
      '...mm....mm...',
    ],
    ratPickleB: [
      '....ppLLpp....',
      '...pHHHHHHp...',
      '...pSWBSWBp...',
      '..mMppLLppMgG.',
      '..nNppppppMGG.',
      '..mMnnnnnnMm..',
      '...mNn..nNm...',
      '...mm....mm...',
    ],
    ratA: [
      '....mm..mm..',
      '...mmmmmmmm.',
      'P..mmmrrmmm.',
      '.PPmmmmmmmm.',
      '...m..m..m..',
    ],
    ratB: [
      '....mm..mm..',
      '...mmmmmmmm.',
      '.P.mmmrrmmm.',
      'P..mmmmmmmm.',
      '..m..m..m...',
    ],
    summerCruiser: [
      '......cccccc......',
      '....ccOOccOAcc....',
      '...cOOSc..PPSc....',
      '..MMMMMMMMMMMMMM..',
      '.MMwMMMMMMMMMMwMM.',
      'YMMMMMMMMMMMMMMMMg',
      '.mmDDDDDDDDDDDDmm.',
      '..mggmm....mmggm..',
    ],
    bethA: [
      '....YYYY....',
      '...YYYYYY...',
      '...YSSSSY...',
      '...SWBSWB...',
      '....SSSS....',
      '...RRRRRR.W.',
      '..SRRRRRRrW.',
      '....UUUU....',
      '....U..U....',
      '....B..B....',
    ],
    bethB: [
      '....YYYY....',
      '...YYYYYY...',
      '...YSSSSY...',
      '...SssSss...',
      '....SSrW....',
      '...RRRRRS...',
      '..SRRRRRR...',
      '....UUUU....',
      '....U..U....',
      '....B..B....',
    ],
    doofusRick: [
      '...HHHHHH...',
      '..HHHHHHHH..',
      '...SWBSWB...',
      '....SSSS....',
      '...WWCCWWnn.',
      '..SWWCCWWNN.',
      '...WWnnWW...',
      '....n..n....',
    ],
    cowboyMorty: [
      '..nnnnnnnn..',
      '....nnnn....',
      '...nSSSSn...',
      '...SWBSWB...',
      '...YYYYYY...',
      '..SYYYYYYS..',
      '....UUUU....',
      '...n....n...',
    ],
    kmichael: [
      '..p......p..',
      '...ppLLpp...',
      '..ppYBpYBp..',
      '...pppppp...',
      '.gMppppppMg.',
      '..MppqqppM..',
      '...pp..pp...',
      '..qq....qq..',
    ],
  };

  function mount(opts = {}) {
    const win = opts.win || (typeof window !== 'undefined' ? window : G);
    const doc = opts.doc || win?.document;
    const getStage = opts.getStage || (() => doc?.querySelector?.('[data-mascot-stage="true"]'));
    const getCfg = opts.getCfg || (() => ({ mascot: 'rickmorty' }));
    const isReduced = opts.isReduced || (() => false);
    const isSleeping = opts.isSleeping || (() => false);
    const onSceneCue = opts.onSceneCue || (() => {});

    const rAF =
      (win && typeof win.requestAnimationFrame === 'function' && win.requestAnimationFrame.bind(win)) ||
      ((cb) => setTimeout(() => cb(performance.now()), 16));
    const cAF =
      (win && typeof win.cancelAnimationFrame === 'function' && win.cancelAnimationFrame.bind(win)) ||
      ((id) => clearTimeout(id));

    let disposed = false;
    let active = null; // { id, layer, raf, timers }
    let idleTimer = 0;
    let workTimer = 0;
    let lastPlayAt = 0;
    let lastCromulonAt = 0;
    let lastActivityAt = Date.now();
    let recentSends = [];
    let birdToggle = false;
    let shuffleBag = [];
    let workSec = 0;
    let hourCount = 0;

    try {
      const saved = Number(win?.localStorage?.getItem?.(WORK_KEY));
      if (Number.isFinite(saved) && saved >= 0 && saved < HOUR_SEC) workSec = saved;
    } catch (_) {}

    const saveWork = () => {
      try { win?.localStorage?.setItem?.(WORK_KEY, String(Math.floor(workSec))); } catch (_) {}
    };

    const isRmActive = () => {
      try {
        const c = getCfg();
        if (c && c.mascot && c.mascot !== 'rickmorty') return false;
      } catch (_) {}
      return true;
    };

    const cleanup = () => {
      const cur = active;
      active = null;
      if (!cur) return;
      if (cur.raf) try { cAF(cur.raf); } catch (_) {}
      cur.timers.forEach((t) => clearTimeout(t));
      cur.timers.clear();
      try { cur.layer?.remove?.(); } catch (_) {}
    };

    const drawGrid = (cv, rows, px = 3, mirror = false) => {
      const dpr = Math.max(1, Math.min(3, Number(win?.devicePixelRatio) || 1));
      const h = rows.length, w = Math.max(...rows.map((r) => r.length));
      const cssW = w * px, cssH = h * px;
      if (cv.width !== Math.round(cssW * dpr) || cv.height !== Math.round(cssH * dpr)) {
        cv.width = Math.round(cssW * dpr);
        cv.height = Math.round(cssH * dpr);
        cv.style.width = `${cssW}px`;
        cv.style.height = `${cssH}px`;
      }
      const ctx = cv._ctx || (cv._ctx = cv.getContext('2d'));
      if (!ctx) return { w: cssW, h: cssH };
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      ctx.imageSmoothingEnabled = false;
      for (let r = 0; r < h; r++) {
        const row = rows[r];
        for (let c = 0; c < row.length; c++) {
          const ch = row[c];
          const col = P[ch];
          if (!col) continue;
          ctx.fillStyle = col;
          const gx = mirror ? w - 1 - c : c;
          ctx.fillRect(gx * px, r * px, px, px);
        }
      }
      return { w: cssW, h: cssH };
    };

    const setXform = (el, x, y, sc = 1, rot = 0, op = 1) => {
      el.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
      el.style.opacity = op.toFixed(3);
    };

    const nextShuffledId = () => {
      const base = SCENES.filter((s) => s.id !== 'hourly' && (s.id !== 'cromulon' || Date.now() - lastCromulonAt >= 600000)).map((s) => s.id);
      if (!shuffleBag.length) {
        shuffleBag = base.slice();
        for (let i = shuffleBag.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = shuffleBag[i]; shuffleBag[i] = shuffleBag[j]; shuffleBag[j] = tmp;
        }
      }
      // Time-of-day weighting
      const hr = new Date().getHours();
      if ((hr >= 8 && hr <= 10) || (hr >= 18 && hr <= 20)) {
        if (Math.random() < 0.30) return 'cruiser';
      } else if (hr >= 13 && hr < 18) {
        if (Math.random() < 0.20) return 'summerbeth';
      } else if (hr >= 22 || hr < 5) {
        if (Math.random() < 0.22) return 'snowball';
      }
      let pick = shuffleBag.pop();
      if (pick === 'cromulon' && Date.now() - lastCromulonAt < 600000) {
        pick = shuffleBag.pop() || 'cruiser';
      }
      return pick;
    };

    const play = (sceneId, playOpts = {}) => {
      if (disposed || !doc?.body || !win) return false;
      if (!playOpts.force && (!isRmActive() || isReduced() || isSleeping() || doc.hidden)) return false;
      const vw = Number(win.innerWidth) || 0, vh = Number(win.innerHeight) || 0;
      if (vw < 300 || vh < 240) return false;
      if (active) {
        if (!playOpts.force) return false;
        cleanup();
      }

      const id = sceneId && SCENES.some((s) => s.id === sceneId) ? sceneId : nextShuffledId();
      const stage = getStage();
      const sR = stage?.getBoundingClientRect?.();
      const left = sR && sR.width > 80 ? sR.left : Math.round(vw * 0.2);
      const right = sR && sR.width > 80 ? sR.right : Math.round(vw * 0.85);
      const width = Math.max(220, right - left);
      const groundY = sR && sR.bottom > 80 ? sR.bottom - 2 : vh - 120;
      const houseX = right - 54;

      const layer = doc.createElement('div');
      layer.className = 'ag-rm-cameo-layer';
      layer.setAttribute('data-ag-owned', '1');
      layer.setAttribute('data-cameo-scene', id);
      layer.setAttribute('aria-hidden', 'true');
      doc.body.appendChild(layer);

      const cur = { id, layer, raf: 0, timers: new Set() };
      active = cur;
      lastPlayAt = Date.now();
      if (id === 'cromulon' || id === 'hourly') lastCromulonAt = lastPlayAt;

      const mkCv = () => {
        const c = doc.createElement('canvas');
        c.className = 'ag-rm-cameo-actor';
        c.style.opacity = '0';
        layer.appendChild(c);
        return c;
      };
      const mkTag = (text, variant = '') => {
        const d = doc.createElement('div');
        d.className = 'ag-rm-cameo-tag' + (variant ? ' ' + variant : '');
        d.textContent = text;
        d.style.opacity = '0';
        layer.appendChild(d);
        return d;
      };
      const mkVortex = (sz = 64) => {
        const d = doc.createElement('div');
        d.className = 'ag-rm-tp-vortex';
        d.style.cssText = `width:${sz}px;height:${sz}px;opacity:0`;
        layer.appendChild(d);
        return d;
      };
      const mkLaser = () => {
        const d = doc.createElement('div');
        d.className = 'ag-rm-cameo-laser';
        d.style.opacity = '0';
        layer.appendChild(d);
        return d;
      };
      const mkPoof = (x, y, col = '#55C4F0') => {
        for (let i = 0; i < 8; i++) {
          const dot = doc.createElement('div');
          dot.className = 'ag-rm-cameo-confetti';
          dot.style.cssText = `width:6px;height:6px;background:${col};box-shadow:0 0 8px ${col};border-radius:2px;`;
          layer.appendChild(dot);
          const ang = (i / 8) * Math.PI * 2;
          const dist = 16 + Math.random() * 18;
          setXform(dot, x, y, 1, 0, 1);
          const t = setTimeout(() => {
            dot.style.transition = 'transform 380ms ease-out, opacity 380ms ease-out';
            setXform(dot, x + Math.cos(ang) * dist, y + Math.sin(ang) * dist - 6, 0.2, 90, 0);
          }, 20);
          cur.timers.add(t);
        }
      };

      const t0 = performance.now();
      let dur = 5400;
      let tickFn = null;

      if (id === 'cruiser') {
        dur = 5200;
        const ship = mkCv();
        drawGrid(ship, SP.cruiser, 4, false);
        const tag = mkTag('WUBBA LUBBA DUB DUB!');
        const stopX = Math.max(left + 40, houseX - 92);
        const yBase = groundY - 62;
        tickFn = (el) => {
          if (el < 1400) {
            const p = el / 1400, e = 1 - Math.pow(1 - p, 3);
            setXform(ship, -90 + (stopX + 90) * e, yBase - 38 * (1 - e) + Math.sin(el * 0.014) * 3, 1, (1 - e) * 8, 1);
          } else if (el < 3300) {
            const bob = Math.sin((el - 1400) * 0.009) * 4;
            setXform(ship, stopX, yBase + bob, 1, Math.sin((el - 1400) * 0.005) * 2, 1);
            const tp = Math.min(1, (el - 1400) / 220) * (el > 3000 ? Math.max(0, (3300 - el) / 300) : 1);
            setXform(tag, stopX - 18, yBase - 26 + bob, 1, 0, tp);
          } else {
            const p = (el - 3300) / 1900, e = p * p;
            setXform(tag, -200, -200, 1, 0, 0);
            setXform(ship, stopX + (vw - stopX + 120) * e, yBase - 190 * e, 1 + 0.1 * p, -16 * Math.min(1, p * 2), Math.max(0, 1 - p * 0.8));
          }
        };
      } else if (id === 'cthulhu') {
        dur = 5600;
        const jerry = mkCv(), monster = mkCv(), laser = mkLaser(), tag = mkTag('AAAH!! RICK HELP!!');
        let lastF = -1;
        tickFn = (el) => {
          const f = Math.floor(el / 150) % 2;
          if (f !== lastF) {
            lastF = f;
            drawGrid(jerry, f ? SP.jerryA : SP.jerryB, 3, false);
            drawGrid(monster, f ? SP.cthulhuA : SP.cthulhuB, 4, el > 3700);
          }
          if (el < 3100) {
            const p = el / 3100;
            const jx = left - 30 + (houseX - left + 35) * p;
            const mx = jx - 108 + Math.sin(el * 0.012) * 8;
            setXform(jerry, jx, groundY - 34 - Math.abs(Math.sin(el * 0.02)) * 5, 1, 0, el > 2900 ? Math.max(0, (3100 - el) / 200) : 1);
            setXform(tag, jx - 20, groundY - 62, 1, 0, el > 2700 ? Math.max(0, (3100 - el) / 400) : 1);
            setXform(monster, mx, groundY - 58 + Math.sin(el * 0.016) * 8, 1, 0, 1);
          } else if (el < 3850) {
            setXform(jerry, -200, -200, 1, 0, 0);
            setXform(tag, -200, -200, 1, 0, 0);
            const mx = houseX - 96;
            setXform(monster, mx + Math.sin(el * 0.05) * 4, groundY - 58, 1.04, 0, 1);
            // Garage fires green laser!
            const lp = el > 3350 ? 1 : 0;
            laser.style.width = '78px';
            setXform(laser, mx + 44, groundY - 22, 1, -10, lp);
          } else {
            const p = (el - 3850) / 1750, e = p * p;
            setXform(laser, -200, -200, 1, 0, 0);
            setXform(monster, houseX - 96 - (houseX + 120) * e, groundY - 58 - 170 * e, 1, -18, Math.max(0, 1 - p));
          }
        };
      } else if (id === 'cromulon') {
        dur = 5800;
        const head = mkCv(), tag = mkTag('SHOW ME WHAT YOU GOT!', 'is-big');
        const cx = Math.round(left + width * 0.5 - 48);
        const topTarget = Math.max(54, Math.min(130, groundY - 210));
        let lastF = -1, cued = false;
        tickFn = (el) => {
          const talking = (el > 1000 && el < 2600) || (el > 3500 && el < 4600);
          const f = talking ? Math.floor(el / 160) % 2 : 0;
          if (f !== lastF) { lastF = f; drawGrid(head, f ? SP.cromulonB : SP.cromulonA, 5, false); }
          if (!cued && el > 1200) { cued = true; onSceneCue('aura-complete', {}); }
          if (el < 1100) {
            const p = el / 1100, e = 1 - Math.pow(1 - p, 3);
            setXform(head, cx, -110 + (topTarget + 110) * e, 1, 0, e);
          } else if (el < 4700) {
            const bob = Math.sin((el - 1100) * 0.006) * 5;
            setXform(head, cx, topTarget + bob, 1, Math.sin(el * 0.003) * 2, 1);
            if (el > 3400 && tag.textContent !== 'I LIKE WHAT YOU GOT! GOOD JOB!') {
              tag.textContent = 'I LIKE WHAT YOU GOT! GOOD JOB!';
            }
            const op = el < 1300 ? (el - 1100) / 200 : el > 4400 ? Math.max(0, (4700 - el) / 300) : 1;
            setXform(tag, cx - 54, topTarget + 58 + bob, 1, 0, op);
          } else {
            const p = (el - 4700) / 1100, e = p * p;
            setXform(tag, -200, -200, 1, 0, 0);
            setXform(head, cx, topTarget - 180 * e, 1 - 0.1 * p, 0, Math.max(0, 1 - p));
          }
        };
      } else if (id === 'meeseeks') {
        dur = 5500;
        const box = mkCv(), m1 = mkCv(), m2 = mkCv(), m3 = mkCv();
        const tag = mkTag("I'M MR. MEESEEKS! LOOK AT ME!");
        drawGrid(box, SP.mBox, 3, false);
        const bx = Math.round(left + width * 0.48);
        let poofed = [false, false, false, false], lastF = -1;
        tickFn = (el) => {
          const f = Math.floor(el / 160) % 2;
          if (f !== lastF) {
            lastF = f;
            const s = el > 3100 ? SP.meeseeksB : (f ? SP.meeseeksB : SP.meeseeksA);
            drawGrid(m1, s, 3, false); drawGrid(m2, f ? SP.meeseeksA : SP.meeseeksB, 3, true); drawGrid(m3, s, 3, false);
          }
          if (el < 650) {
            const p = el / 650;
            setXform(box, bx, groundY - 24 - Math.abs(Math.sin(p * Math.PI * 1.5)) * 70 * (1 - p), 1, 0, 1);
          } else if (el < 4900) {
            setXform(box, bx, groundY - 22, 1, 0, 1);
            const showM = (m, tStart, ox, idx) => {
              if (el < tStart) return;
              if (!poofed[idx]) { poofed[idx] = true; mkPoof(bx + ox + 12, groundY - 22, '#55C4F0'); }
              const chaos = el > 3100 ? Math.sin(el * 0.04 + idx * 2) * 8 : Math.sin(el * 0.015 + idx) * 2;
              setXform(m, bx + ox + chaos, groundY - 32 - Math.abs(Math.sin(el * 0.02 + idx)) * (el > 3100 ? 7 : 3), 1, el > 3100 ? chaos : 0, 1);
            };
            showM(m1, 800, -48, 0); showM(m2, 1350, 44, 1); showM(m3, 1900, -90, 2);
            if (el > 3100 && tag.textContent !== 'EXISTENCE IS PAIN!!') tag.textContent = 'EXISTENCE IS PAIN!!';
            setXform(tag, bx - 78, groundY - 64, 1, 0, el > 900 ? 1 : 0);
          } else {
            if (!poofed[3]) {
              poofed[3] = true;
              mkPoof(bx - 36, groundY - 20, '#55C4F0'); mkPoof(bx + 54, groundY - 20, '#55C4F0'); mkPoof(bx - 78, groundY - 20, '#55C4F0');
            }
            for (const e of [box, m1, m2, m3, tag]) setXform(e, -200, -200, 0.1, 0, 0);
          }
        };
      } else if (id === 'birdperson') {
        birdToggle = !birdToggle;
        if (birdToggle) {
          dur = 5200;
          const bp = mkCv(), tag = mkTag('IN BIRD CULTURE, THIS IS COOL.');
          const lx = Math.round(left + width * 0.42);
          let lastMode = '';
          tickFn = (el) => {
            const landed = el >= 1500 && el < 3600;
            const mk = landed ? 'L' : 'F' + (Math.floor(el / 160) % 2);
            if (mk !== lastMode) { lastMode = mk; drawGrid(bp, landed ? SP.birdLand : SP.birdFly, 4, el >= 3600); }
            if (el < 1500) {
              const p = el / 1500, e = 1 - Math.pow(1 - p, 2);
              setXform(bp, left - 90 + (lx - left + 90) * e, groundY - 190 * (1 - e) - 34, 1, 6 * (1 - e), 1);
            } else if (el < 3600) {
              setXform(bp, lx, groundY - 34, 1, 0, 1);
              setXform(tag, lx - 48, groundY - 64, 1, 0, el > 3300 ? Math.max(0, (3600 - el) / 300) : 1);
            } else {
              const p = (el - 3600) / 1600, e = p * p;
              setXform(tag, -200, -200, 1, 0, 0);
              setXform(bp, lx + 260 * e, groundY - 34 - 220 * e, 1, -14, Math.max(0, 1 - p));
            }
          };
        } else {
          dur = 5000;
          const sq = mkCv(), tag = mkTag('I SQUANCH MY FAMILY!');
          const cx = Math.round(left + width * 0.36);
          let lastM = '';
          tickFn = (el) => {
            const hulk = el >= 1800 && el < 3800;
            const mk = hulk ? 'H' : 'S';
            if (mk !== lastM) { lastM = mk; drawGrid(sq, hulk ? SP.squanchHulk : SP.squanchSmall, hulk ? 4 : 3, false); }
            if (el < 1800) {
              const p = Math.min(1, el / 900);
              setXform(sq, left - 30 + (cx - left + 30) * p, groundY - 26 - Math.abs(Math.sin(el * 0.02)) * 8, 1, 0, 1);
            } else if (el < 3800) {
              const pulse = 1 + Math.sin((el - 1800) * 0.025) * 0.08;
              setXform(sq, cx - 10, groundY - 38, pulse, 0, 1);
              setXform(tag, cx - 32, groundY - 68, 1, 0, el > 3500 ? Math.max(0, (3800 - el) / 300) : 1);
            } else {
              const p = (el - 3800) / 1200;
              setXform(tag, -200, -200, 1, 0, 0);
              setXform(sq, cx + 220 * p, groundY - 26 - Math.abs(Math.sin(el * 0.025)) * 10, 1, 0, Math.max(0, 1 - p));
            }
          };
        }
      } else if (id === 'snowball') {
        dur = 5800;
        const mech = mkCv(), tag = mkTag('SNUFFLES WAS MY SLAVE NAME.');
        const midX = Math.round(left + width * 0.45);
        let lastF = -1;
        tickFn = (el) => {
          const pausing = el >= 2000 && el < 3900;
          const f = pausing ? 1 : Math.floor(el / 240) % 2;
          if (f !== lastF) { lastF = f; drawGrid(mech, f ? SP.snowballB : SP.snowballA, 4, false); }
          if (el < 2000) {
            const p = el / 2000;
            const stomp = Math.abs(Math.sin(el * 0.013)) * 3;
            setXform(mech, left - 60 + (midX - left + 60) * p, groundY - 38 - stomp, 1, 0, 1);
          } else if (el < 3900) {
            setXform(mech, midX, groundY - 38, 1.03, 0, 1);
            setXform(tag, midX - 54, groundY - 68, 1, 0, el > 3600 ? Math.max(0, (3900 - el) / 300) : 1);
          } else {
            const p = (el - 3900) / 1900;
            const stomp = Math.abs(Math.sin(el * 0.013)) * 3;
            setXform(tag, -200, -200, 1, 0, 0);
            setXform(mech, midX + (right - midX + 80) * p, groundY - 38 - stomp, 1, 0, Math.max(0, 1 - p * 0.9));
          }
        };
      } else if (id === 'poopybutthole') {
        dur = 4400;
        const mpb = mkCv(), tag = mkTag('OOH-WEE!!');
        const px0 = Math.max(left + 16, houseX - 44);
        let lastF = -1;
        tickFn = (el) => {
          const f = Math.floor(el / 220) % 2;
          if (f !== lastF) { lastF = f; drawGrid(mpb, f ? SP.mpbB : SP.mpbA, 3, false); }
          if (el < 650) {
            const p = el / 650, e = 1 - Math.pow(1 - p, 3);
            setXform(mpb, px0, groundY - 32 * e, 1, 0, e);
          } else if (el < 3650) {
            const hop = Math.abs(Math.sin((el - 650) * 0.012)) * 8;
            setXform(mpb, px0, groundY - 32 - hop, 1, Math.sin(el * 0.01) * 5, 1);
            setXform(tag, px0 - 16, groundY - 62 - hop, 1, 0, el > 3350 ? Math.max(0, (3650 - el) / 300) : 1);
          } else {
            const p = (el - 3650) / 750;
            setXform(tag, -200, -200, 1, 0, 0);
            setXform(mpb, px0, groundY - 32 * (1 - p), 1, 0, Math.max(0, 1 - p));
          }
        };
      } else if (id === 'pickle') {
        dur = 5400;
        const pk = mkCv(), r1 = mkCv(), r2 = mkCv(), laser = mkLaser(), tag = mkTag("I'M PICKLE RICK!!");
        const pkX = Math.round(left + width * 0.56);
        let lastF = -1;
        tickFn = (el) => {
          const firing = el >= 1800 && el < 3300;
          const fled = el >= 2300;
          const f = Math.floor(el / 150) % 2;
          const k = (firing ? 10 : 0) + (fled ? 20 : 0) + f;
          if (k !== lastF) {
            lastF = k;
            drawGrid(pk, firing ? SP.ratPickleB : SP.ratPickleA, 4, true);
            drawGrid(r1, f ? SP.ratA : SP.ratB, 3, fled);
            drawGrid(r2, f ? SP.ratB : SP.ratA, 3, fled);
          }
          setXform(pk, pkX, groundY - 34 - (el < 900 ? Math.sin((el / 900) * Math.PI) * 32 : 0), 1, el < 700 ? (el / 700) * 360 : 0, el > 4900 ? Math.max(0, (5400 - el) / 500) : 1);
          setXform(tag, pkX - 24, groundY - 64, 1, 0, el > 1200 && el < 4600 ? 1 : 0);
          if (el < 2300) {
            const p = Math.min(1, el / 1700);
            const rx = left - 30 + (pkX - left - 76) * p;
            setXform(r1, rx, groundY - 17, 1, 0, 1);
            setXform(r2, rx - 38, groundY - 17 - Math.abs(Math.sin(el * 0.02)) * 3, 1, 0, 1);
          } else {
            const p = Math.min(1, (el - 2300) / 1400);
            const rx = (pkX - 106) - (pkX - left + 60) * p;
            setXform(r1, rx, groundY - 17 - Math.abs(Math.sin(el * 0.03)) * 5, 1, 0, Math.max(0, 1 - p));
            setXform(r2, rx - 34, groundY - 17, 1, 0, Math.max(0, 1 - p));
          }
          if (firing && (Math.floor(el / 220) % 2 === 0)) {
            laser.style.width = '96px';
            setXform(laser, pkX - 96, groundY - 22, 1, 0, 1);
          } else {
            setXform(laser, -200, -200, 1, 0, 0);
          }
        };
      } else if (id === 'summerbeth') {
        dur = 5500;
        const sum = mkCv(), beth = mkCv(), tagS = mkTag('WHOA!! SORRY GRANDPA!'), tagB = mkTag('NOT AGAIN...');
        drawGrid(sum, SP.summerCruiser, 4, false);
        let lastB = -1;
        tickFn = (el) => {
          if (el < 2600) {
            const p = el / 2600;
            const sx = -90 + (vw + 160) * p;
            const sy = groundY - 72 + Math.sin(p * Math.PI * 3.5) * 28 - (p > 0.65 ? (p - 0.65) * 260 : 0);
            setXform(sum, sx, sy, 1, Math.cos(p * Math.PI * 3.5) * 18, 1);
            setXform(tagS, sx - 20, sy - 26, 1, 0, p > 0.15 && p < 0.8 ? 1 : 0);
          } else {
            setXform(sum, -200, -200, 1, 0, 0); setXform(tagS, -200, -200, 1, 0, 0);
          }
          if (el >= 2200) {
            const b = el > 3300 && el < 4300 ? 1 : 0;
            if (b !== lastB) { lastB = b; drawGrid(beth, b ? SP.bethB : SP.bethA, 3, true); }
            const op = el < 2600 ? (el - 2200) / 400 : el > 5000 ? Math.max(0, (5500 - el) / 500) : 1;
            setXform(beth, houseX - 36, groundY - 32, 1, 0, op);
            setXform(tagB, houseX - 72, groundY - 60, 1, 0, el > 2700 && el < 4800 ? 1 : 0);
          }
        };
      } else if (id === 'traffic') {
        dur = 5800;
        const pL = mkVortex(62), pR = mkVortex(62);
        const a1 = mkCv(), a2 = mkCv(), a3 = mkCv();
        const tag = mkTag('OH BOY, HERE I GO CODING AGAIN!');
        drawGrid(a1, SP.doofusRick, 3, false);
        drawGrid(a2, SP.cowboyMorty, 3, false);
        drawGrid(a3, SP.kmichael, 3, false);
        const xL = left + 4, xR = Math.max(left + 160, houseX - 42);
        tickFn = (el) => {
          const pop = el < 400 ? el / 400 : el > 5300 ? Math.max(0, (5800 - el) / 500) : 1;
          setXform(pL, xL - 16, groundY - 56, Math.max(0.05, pop), 0, pop);
          setXform(pR, xR - 12, groundY - 56, Math.max(0.05, pop), 0, pop);
          const dash = (cv, tS, tD, yOff) => {
            if (el < tS || el > tS + tD) { setXform(cv, -200, -200, 0.1, 0, 0); return; }
            const p = (el - tS) / tD;
            const x = xL + (xR - xL) * p;
            const hop = Math.abs(Math.sin(p * Math.PI * 6)) * 6;
            const op = p < 0.08 ? p / 0.08 : p > 0.9 ? Math.max(0, (1 - p) / 0.1) : 1;
            setXform(cv, x, groundY - 28 - hop - yOff, 1, 0, op);
          };
          dash(a1, 450, 2100, 0);
          dash(a2, 1650, 1950, 2);
          dash(a3, 2850, 2150, 0);
          setXform(tag, left + width * 0.3, groundY - 64, 1, 0, el > 2900 && el < 5000 ? 1 : 0);
        };
      } else if (id === 'hourly') {
        dur = 6800;
        const hrs = Math.max(1, playOpts.hours || hourCount || 1);
        const head = mkCv(), ship = mkCv(), mpb = mkCv(), ms = mkCv();
        const banner = mkTag(`⚡ 维度 C-137 已专注 ${hrs} 小时 · GET SCHWIFTY! 起来喝口水歇会儿 ⚡`, 'is-hourly');
        drawGrid(ship, SP.cruiser, 4, false);
        const cx = Math.round(vw * 0.5 - 50);
        const topY = Math.max(54, Math.min(115, vh * 0.14));
        // Spawn 30 lightweight drifting pixel confetti particles!
        const confColors = ['#39FF14', '#CCFF5E', '#7CE8FF', '#F7D23B', '#FF3355', '#B366FF'];
        const conf = [];
        for (let i = 0; i < 30; i++) {
          const d = doc.createElement('div');
          d.className = 'ag-rm-cameo-confetti';
          const col = confColors[i % confColors.length];
          const sz = 5 + (i % 3) * 2;
          d.style.cssText = `width:${sz}px;height:${sz}px;background:${col};box-shadow:0 0 6px ${col};border-radius:1px;`;
          layer.appendChild(d);
          conf.push({ el: d, x: Math.random() * vw, y0: -20 - Math.random() * 140, spd: 0.11 + Math.random() * 0.09, sw: 18 + Math.random() * 24, ph: Math.random() * 6 });
        }
        onSceneCue('aura-complete', {});
        let lastF = -1;
        tickFn = (el) => {
          const f = Math.floor(el / 180) % 2;
          if (f !== lastF) {
            lastF = f;
            drawGrid(head, f ? SP.cromulonB : SP.cromulonA, 5, false);
            drawGrid(mpb, f ? SP.mpbB : SP.mpbA, 4, false);
            drawGrid(ms, f ? SP.meeseeksB : SP.meeseeksA, 4, true);
          }
          const inOut = el < 700 ? el / 700 : el > 5900 ? Math.max(0, (6800 - el) / 900) : 1;
          const bob = Math.sin(el * 0.007) * 5;
          setXform(head, cx, topY - (1 - inOut) * 110 + bob, 1, Math.sin(el * 0.004) * 3, inOut);
          setXform(banner, Math.max(16, vw * 0.5 - 210), topY + 62 + bob, 1, 0, inOut);
          // Cruiser swoops across upper sky
          const sp = el / dur;
          setXform(ship, -100 + (vw + 220) * sp, topY + 12 + Math.sin(sp * Math.PI * 3) * 18, 1, -4, sp < 0.9 ? 1 : Math.max(0, (1 - sp) * 10));
          // Cheering Poopybutthole & Meeseeks on composer corners
          const hop = Math.abs(Math.sin(el * 0.015)) * 10;
          setXform(mpb, left + 16, groundY - 42 - hop, 1, 0, inOut);
          setXform(ms, Math.max(left + 120, houseX - 58), groundY - 42 - hop, 1, 0, inOut);
          // Confetti rain
          for (let i = 0; i < conf.length; i++) {
            const c = conf[i];
            const cy = c.y0 + el * c.spd;
            const cx0 = c.x + Math.sin(el * 0.003 + c.ph) * c.sw;
            const cop = cy > vh - 40 ? Math.max(0, (vh - cy) / 40) : inOut;
            setXform(c.el, cx0, cy, 1, el * 0.18 + i * 30, cop);
          }
        };
      }

      const step = (ts) => {
        if (disposed || active !== cur) return;
        if (!playOpts.force && (isSleeping() || doc.hidden)) { cleanup(); return; }
        const el = ts - t0;
        if (el >= dur) { cleanup(); return; }
        if (tickFn) tickFn(el);
        cur.raf = rAF(step);
      };
      cur.raf = rAF(step);
      return id;
    };

    const scheduleIdle = (delayMs) => {
      clearTimeout(idleTimer);
      idleTimer = 0;
      if (disposed) return;
      const wait = delayMs ?? (120000 + Math.round(Math.random() * 90000));
      idleTimer = setTimeout(() => {
        idleTimer = 0;
        if (disposed) return;
        if (isRmActive() && !active && !isReduced() && !isSleeping() && !doc?.hidden && Date.now() - lastPlayAt > 85000) {
          play(null, { force: false });
        }
        scheduleIdle();
      }, wait);
    };

    // Active work timer: ticks every 15s; celebrates every 1 full hour of active coding!
    workTimer = setInterval(() => {
      if (disposed || !isRmActive() || doc?.hidden || isSleeping()) return;
      if (Date.now() - lastActivityAt > 600000) return; // pause when away >10m
      workSec += 15;
      if (workSec >= HOUR_SEC) {
        workSec = 0;
        hourCount += 1;
        saveWork();
        if (!isReduced()) play('hourly', { force: true, hours: hourCount });
      } else if (workSec % 60 === 0) {
        saveWork();
      }
    }, 15000);

    const onEvent = (evName, payload = {}) => {
      if (disposed) return;
      lastActivityAt = Date.now();
      if (!isRmActive() || active || isReduced() || isSleeping() || doc?.hidden) return;
      const since = Date.now() - lastPlayAt;
      if (evName === 'streamDone' && payload.error && since > 60000 && Math.random() < 0.45) {
        play('cthulhu');
      } else if ((evName === 'complete' || evName === 'aura-complete') && since > 90000 && Math.random() < 0.14) {
        play('poopybutthole');
      } else if (evName === 'send') {
        const now = Date.now();
        recentSends = recentSends.filter((t) => now - t < 90000);
        recentSends.push(now);
        if (recentSends.length >= 4 && since > 75000 && Math.random() < 0.30) {
          recentSends = [];
          play('meeseeks');
        }
      } else if (evName === 'slash-cmd' && /teamwork|swarm/i.test(String(payload.cmd || '')) && since > 60000) {
        play('meeseeks');
      } else if ((evName === 'files-changed' || evName === 'code-copied') && since > 90000 && Math.random() < 0.15) {
        play('pickle');
      } else if (evName === 'model-shift' && since > 90000 && Math.random() < 0.14) {
        play('birdperson');
      }
    };

    scheduleIdle(75000);

    return {
      play: (id, o) => play(id, { force: true, ...(o || {}) }),
      stop: cleanup,
      onEvent,
      list: () => SCENES.slice(),
      getState: () => ({ active: active ? active.id : null, workSec, hourCount, scenes: SCENES.length }),
      dispose() {
        disposed = true;
        clearTimeout(idleTimer);
        clearInterval(workTimer);
        cleanup();
      },
    };
  }

  return { SCENES, mount };
});
