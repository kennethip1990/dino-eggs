/* 遊戲流程：開始 → 每局（介紹 → 搵蛋 → 孵化慶祝）× N → 瞓覺 */
(() => {
  const $ = (s) => document.querySelector(s);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const rand = (a, b) => a + Math.random() * (b - a);
  // 放入自家嘅靜態 SVG（Art.*），唔會有外來內容
  const put = (el, markup) => el.replaceChildren(document.createRange().createContextualFragment(markup));

  // ---------- 進度（localStorage） ----------
  const STORE_KEY = 'dinoEggs.v1';
  const DEFAULTS = { level: 5, streak: 0, rounds: 5, dino: 'trex' };
  const MIN_EGGS = 3, MAX_EGGS = 10, LEVEL_UP_AFTER = 2;
  let progress = load();
  function load() {
    try { return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); }
    catch (e) { return Object.assign({}, DEFAULTS); }
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) {} }

  // ---------- DOM ----------
  const scene = $('#scene'), field = $('#field'), slots = $('#slots');
  const mamaEl = $('#mama'), homeEl = $('#home');
  put($('#bg'), Art.background());
  put($('#night'), Art.night());
  if (!Art.SPECIES.includes(progress.dino)) progress.dino = 'trex';
  put(mamaEl, Art.mama(progress.dino));
  put($('#nest-art'), Art.nest());
  put($('#again-btn'), Art.icons.again);
  put($('#parent-icon'), Art.icons.gear);

  // ---------- 狀態 ----------
  let round = null;        // { n, eggs:[], picked, token, warmup }
  let roundToken = 0;
  let sessionRound = 0;
  let hintTimer = null;

  function setScreen(name) { document.body.dataset.screen = name; }

  // ---------- 開始畫面：揀恐龍 ----------
  const picker = $('#picker');
  const NAMES = { brachio: '腕龍', trex: '暴龍', trice: '三角龍' };
  let picking = false;
  for (const sp of Art.SPECIES) {
    const b = document.createElement('button');
    b.className = 'pick';
    b.dataset.sp = sp;
    b.setAttribute('aria-label', NAMES[sp]);
    put(b, Art.mama(sp));
    b.addEventListener('click', () => pick(sp, b));
    picker.appendChild(b);
  }
  function markChosen() {
    for (const b of picker.children) b.classList.toggle('chosen', b.dataset.sp === progress.dino);
  }
  markChosen();

  // 撳恐龍 = 開始（呢個 tap 同時解鎖聲音）
  async function pick(sp, btn) {
    if (picking) return;
    picking = true;
    prepare();
    progress.dino = sp;
    save();
    markChosen();
    btn.classList.add('picked');
    put(mamaEl, Art.mama(sp));
    // 讀出恐龍名：「暴龍……T-Rex」；錄音最多等 1.5 秒
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    await Sound.say(['yue_dino_' + sp, { pause: self.VOICES.gapMs }, 'en_dino_' + sp, { pause: 300 }]);
    btn.classList.remove('picked');
    picking = false;
    begin();
  }

  function begin() {
    document.body.classList.remove('show-again');
    scene.classList.remove('is-night');
    setScreen('play');
    sessionRound = 0;
    nextRound();
  }

  // 每個 tap 開始都做：解鎖聲音、全螢幕、唔熄 mon、攔 back 掣
  function prepare() {
    Sound.unlock();
    goFullscreen();
    keepAwake();
    trapBack();
  }

  // ---------- 主選單：恐龍搵蛋 / 英雄裝備站 ----------
  put($('#go-dino'), `<div class="choose-art">${Art.mama('trex')}</div><div class="choose-egg">${Art.egg(1)}</div>`);
  put($('#go-hero'), `<div class="choose-art">${HeroArt.icon()}</div>`);
  put($('#go-rex'), `<div class="choose-art">${RexArt.rex()}</div><div class="choose-bubble">${RexArt.animal('duck')}</div>`);
  put($('#go-snake'), `<div class="choose-art">${SnakeArt.icon()}</div>`);
  put($('#go-party'), `<div class="choose-art">${PartyArt.icon()}</div>`);
  put($('#go-jedi'), `<div class="choose-art">${JediArt.icon()}</div>`);
  put($('#go-mecha'), `<div class="choose-art">${MechaArt.icon()}</div>`);
  put($('#go-robo'), `<div class="choose-art">${RoboArt.icon()}</div>`);
  put($('#go-light'), `<div class="choose-art">${LightArt.icon()}</div>`);
  put($('#go-time'), `<div class="choose-art">${TimeArt.icon()}</div>`);
  put($('#go-mon'), `<div class="choose-art">${MonArt.icon()}</div>`);
  put($('#go-shop'), `<div class="choose-art">${MonArt.shopIcon()}</div>`);
  put($('#go-cmn'), `<div class="choose-art">${MonArt.cmnIcon()}</div>`);
  $('#go-dino').addEventListener('click', () => { prepare(); setScreen('start'); });
  $('#go-hero').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    HeroGame.start();
  });
  // 撳已攞到嘅貼紙 = 再睇嗰段短片
  Rewards.setOnPlay(async (game, id) => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    if (game === 'dino') playSpecial(id);
    else if (game === 'hero') HeroGame.playVideo(id);
    else if (game === 'snake') SnakeGame.playVideo(id);
    else if (game === 'party') PartyGame.playVideo(id);
    else if (game === 'jedi') JediGame.playVideo(id);
    else if (game === 'mecha') MechaGame.playVideo(id);
    else if (game === 'robo') RoboGame.playVideo(id);
    else if (game === 'light') LightGame.playVideo(id);
    else if (game === 'time') TimeGame.playVideo(id);
    else RexGame.playVideo(id);
  });
  put($('#go-boss'), EndArt.bossBadge());
  $('#go-boss').addEventListener('click', async () => {
    prepare();
    if (!Rewards.bossReady()) {
      wiggle($('#go-boss'));
      if (!Sound.isBusy()) Sound.say(['locked_yue']);
      return;
    }
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    BossGame.play();
  });
  Rewards.renderMenu();
  $('#go-rex').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    RexGame.start();
  });
  $('#go-snake').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    SnakeGame.start();
  });
  $('#go-party').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    PartyGame.start();
  });
  $('#go-jedi').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    JediGame.start();
  });
  $('#go-mecha').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    MechaGame.start();
  });
  $('#go-robo').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    RoboGame.start();
  });
  $('#go-light').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    LightGame.start();
  });
  $('#go-time').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    TimeGame.start();
  });
  $('#go-mon').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    MonGame.start();
  });
  $('#go-shop').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    MonGame.start({ game: 'shop' });
  });
  $('#go-cmn').addEventListener('click', async () => {
    prepare();
    await Promise.race([Sound.loadRecordings(), wait(1500)]);
    MonGame.start({ game: 'cmn' });
  });

  // 撳貼紙 / 家長區預覽：淨係播特別BB 嗰段
  function playSpecial(kind) {
    prepare();
    Sound.clear();
    HeroGame.stop();
    RexGame.stop();
    SnakeGame.stop();
    PartyGame.stop();
    JediGame.stop();
    MechaGame.stop();
    RoboGame.stop();
    LightGame.stop();
    TimeGame.stop();
    MonGame.stop();
    document.body.classList.remove('show-again', 'hero-done', 'rex-done', 'snake-done', 'party-done', 'jedi-done', 'mecha-done', 'robo-done', 'light-done', 'time-done', 'mon-done');
    put(mamaEl, Art.mama(progress.dino));
    goToSleep(kind);
  }

  function goHome() {
    Sound.clear();
    roundToken++;
    HeroGame.stop();
    RexGame.stop();
    SnakeGame.stop();
    PartyGame.stop();
    JediGame.stop();
    MechaGame.stop();
    RoboGame.stop();
    LightGame.stop();
    TimeGame.stop();
    MonGame.stop();
    BossGame.stop();
    Rewards.hidePop();
    clearField();
    document.body.classList.remove('show-again', 'hero-done', 'rex-done', 'boss-done', 'snake-done', 'party-done', 'jedi-done', 'mecha-done', 'robo-done', 'light-done', 'time-done', 'mon-done');
    scene.classList.remove('is-night');
    setScreen('menu');
    Rewards.renderMenu();
    MonGame.renderMenu();
    keepAwake();
  }
  window.App = { goHome };
  put($('#picker-home'), Art.icons.home);
  $('#picker-home').addEventListener('click', goHome);

  // 再玩：返主選單
  $('#again-btn').addEventListener('click', goHome);

  function eggsForRound() {
    // 每節第一局 warm-up：少一隻
    const n = sessionRound === 0 ? progress.level - 1 : progress.level;
    return Math.max(MIN_EGGS, Math.min(MAX_EGGS, n));
  }

  async function nextRound() {
    if (sessionRound >= progress.rounds) return goToSleep();
    const token = ++roundToken;
    const n = eggsForRound();
    round = { n, eggs: [], picked: 0, token, warmup: sessionRound === 0 };
    clearField();
    buildSlots(n);
    placeEggs(n);
    // 蛋逐隻彈出
    round.eggs.forEach((e, i) => setTimeout(() => e.el.classList.add('in'), 120 * i));
    await wait(200);
    if (token !== roundToken) return;
    talk(true);
    await Sound.say(['yue_intro_' + n, { pause: self.VOICES.gapMs }, 'en_intro_' + n]);
    if (token !== roundToken) return;
    talk(false);
    armHint();
  }

  // ---------- 佈局 ----------
  function eggSize() {
    const s = Math.min(innerWidth, innerHeight);
    return Math.round(Math.max(88, Math.min(140, s * 0.15)));
  }

  function playArea() {
    const W = innerWidth, H = innerHeight;
    const home = homeEl.getBoundingClientRect();
    const pad = 16;
    // 盡量喺地平線以下（唔好有蛋浮喺天空）；位唔夠先用返上面
    let top = Math.max(76, H * 0.3);
    const bottom = W >= H ? H - pad : home.top - pad;
    if (bottom - top < eggSize() * 3) top = 76;
    if (W >= H) return { x: home.right + pad, y: top, w: W - home.right - pad * 2, h: H - top - pad };
    return { x: pad, y: top, w: W - pad * 2, h: home.top - top - pad };
  }

  function placeEggs(n) {
    const S = eggSize();
    const P = playArea();
    const pts = [];
    let minD = S * 1.25;
    for (let i = 0; i < n; i++) {
      let p = null;
      for (let t = 0; t < 400 && !p; t++) {
        if (t && t % 100 === 0) minD *= 0.88;  // 空間唔夠就放寬
        const c = { fx: Math.random(), fy: Math.random() };
        const x = c.fx * (P.w - S), y = c.fy * (P.h - S * 1.24);
        if (pts.every((q) => Math.hypot(q.x - x, q.y - y) >= minD)) p = Object.assign(c, { x, y });
      }
      pts.push(p || { fx: Math.random(), fy: Math.random(), x: 0, y: 0 });
    }
    // 大約 4 成嘅蛋有草叢 / 石頭遮住底部少少
    const hideCount = Math.round(n * 0.4);
    pts.forEach((p, i) => {
      const el = document.createElement('div');
      el.className = 'egg';
      put(el, Art.egg(i));
      const egg = { el, fx: p.fx, fy: p.fy, idx: i, state: 'idle', cover: null };
      if (i < hideCount) {
        const cv = document.createElement('div');
        cv.className = 'cover';
        put(cv, Math.random() < 0.6 ? Art.bush() : Art.rock());
        egg.cover = cv;
        egg.coverSide = rand(-0.25, 0.25);
        field.appendChild(cv);
      }
      el.addEventListener('pointerdown', (ev) => { ev.preventDefault(); tapEgg(egg); });
      field.insertBefore(el, field.firstChild);   // 蛋喺 cover 後面
      round.eggs.push(egg);
    });
    layoutEggs();
  }

  function layoutEggs() {
    if (!round) return;
    const S = eggSize();
    const P = playArea();
    for (const e of round.eggs) {
      if (e.state === 'done') continue;
      const x = P.x + e.fx * Math.max(0, P.w - S);
      const y = P.y + e.fy * Math.max(0, P.h - S * 1.24);
      Object.assign(e.el.style, { width: S + 'px', height: S * 1.24 + 'px', left: x + 'px', top: y + 'px' });
      if (e.cover) {
        const cw = S * 1.15;
        Object.assign(e.cover.style, {
          width: cw + 'px', height: cw * 0.58 + 'px',
          left: x + S / 2 - cw / 2 + e.coverSide * S + 'px',
          top: y + S * 1.24 - cw * 0.5 + 'px'
        });
      }
    }
  }
  addEventListener('resize', layoutEggs);

  function buildSlots(n) {
    slots.replaceChildren();
    slots.dataset.n = n;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('div');
      s.className = 'slot';
      slots.appendChild(s);
    }
  }

  function clearField() {
    field.replaceChildren();
    slots.replaceChildren();
    clearTimeout(hintTimer);
  }

  // ---------- 撳蛋 ----------
  function tapEgg(egg) {
    if (!round || egg.state !== 'idle') return;
    egg.state = 'picked';
    egg.el.classList.add('picked');
    if (egg.cover) egg.cover.classList.add('fade');
    Sound.sfx.soft();
    armHint();
    const token = round.token;
    const n = ++round.picked;
    // 蛋要等輪到佢個數字先飛入巢，數字同蛋一定對得上
    Sound.say([
      { fn: () => { if (token === roundToken) flyToNest(egg, n); } },
      { pause: 180 },
      'yue_' + n, { pause: self.VOICES.gapMs }, 'en_' + n, { pause: 250 }
    ]).then(() => {
      if (token === roundToken && n === round.n) celebrate(token);
    });
  }

  function flyToNest(egg, n) {
    Sound.sfx.pop();
    const slot = slots.children[n - 1];
    const from = egg.el.getBoundingClientRect();
    const to = slot.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const scale = to.height / from.height;
    egg.el.classList.add('flying');
    const land = () => {
      if (egg.state === 'done') return;
      egg.state = 'done';
      egg.el.remove();
      put(slot, Art.egg(egg.idx));
      slot.classList.add('filled');
    };
    if (!egg.el.animate) return land();
    const anim = egg.el.animate([
      { transform: 'translate(0,0) scale(1.08)' },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 120}px) scale(${(1 + scale) / 2})`, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }
    ], { duration: 650, easing: 'ease-in-out', fill: 'forwards' });
    anim.onfinish = land;
    setTimeout(land, 900);  // 保險
  }

  // ---------- 慶祝 ----------
  async function celebrate(token) {
    clearTimeout(hintTimer);
    await wait(350);
    if (token !== roundToken) return;
    const n = round.n;
    [...slots.children].forEach((s, i) => setTimeout(() => {
      if (token !== roundToken) return;
      put(s, Art.baby(i, progress.dino));
      s.classList.add('hatched');
      if (i % 3 === 0) Sound.sfx.hatch();
    }, 160 * i));
    await wait(160 * n + 300);
    if (token !== roundToken) return;
    mamaEl.classList.add('happy');
    talk(true);
    const praise = 'praise_' + (1 + Math.floor(Math.random() * 4));
    await Sound.say(['yue_total_' + n, { pause: self.VOICES.gapMs }, 'en_total_' + n, { pause: 450 }, praise]);
    if (token !== roundToken) return;
    talk(false);
    mamaEl.classList.remove('happy');

    // 升級：warm-up 局唔計；同一 level 完成 LEVEL_UP_AFTER 局就 +1
    if (!round.warmup) {
      progress.streak++;
      if (progress.streak >= LEVEL_UP_AFTER && progress.level < MAX_EGGS) {
        progress.level++;
        progress.streak = 0;
      }
    }
    sessionRound++;
    save();

    await wait(900);
    if (token !== roundToken) return;
    slots.classList.add('leaving');
    await wait(700);
    slots.classList.remove('leaving');
    if (token !== roundToken) return;
    nextRound();
  }

  // ---------- 結束：孵特別恐龍BB → 去瞓覺 ----------
  // special：指定邊款（預覽 / 撳貼紙重播用，唔計貼紙）；冇就輪流揀，計貼紙
  async function goToSleep(special) {
    const token = ++roundToken;
    round = null;
    clearField();
    setScreen('play');
    scene.classList.remove('is-night');
    const kind = special || Rewards.next('dino');
    await specialHatch(token, kind);
    if (token !== roundToken) return;
    if (!special) {
      await Rewards.celebrate('dino', kind, 'both');
      if (token !== roundToken) return;
    }
    clearField();
    // 三隻恐龍BB喺巢入面瞓覺，特別BB喺中間
    buildSlots(3);
    [...slots.children].forEach((s, i) => {
      put(s, i === 1 ? Art.specialBaby(kind, progress.dino) : Art.baby(i, progress.dino));
      s.classList.add('hatched');
    });
    scene.classList.add('is-night');
    setScreen('sleep');
    await wait(1200);
    if (token !== roundToken) return;
    await Sound.say(['yue_bye', { pause: self.VOICES.gapMs }, 'en_bye']);
    if (token !== roundToken) return;
    document.body.classList.add('show-again');
    releaseAwake();
  }

  // 一隻金色大蛋出現 → 搖三下 → 孵出特別恐龍BB（~10 秒）
  async function specialHatch(token, kind) {
    const el = document.createElement('div');
    el.className = 'special-egg';
    put(el, Art.specialEgg());
    const P = playArea();
    const S = Math.min(P.w, P.h) * 0.62;
    Object.assign(el.style, { width: S + 'px', height: S * 1.1 + 'px', left: P.x + (P.w - S) / 2 + 'px', top: P.y + (P.h - S * 1.1) / 2 + 'px' });
    field.appendChild(el);
    Sound.sfx.hatch();
    await wait(700);
    if (token !== roundToken) return;
    talk(true);
    await Sound.say(['yue_special', { pause: self.VOICES.gapMs }, 'en_special']);
    talk(false);
    if (token !== roundToken) return;
    for (let i = 0; i < 3; i++) {
      wiggle(el);
      Sound.sfx.soft();
      await wait(750);
      if (token !== roundToken) return;
    }
    Sound.sfx.hatch();
    put(el, Art.specialBaby(kind, progress.dino));
    el.classList.add('hatched');
    mamaEl.classList.add('happy');
    talk(true);
    await Promise.all([Sound.say([{ pause: 300 }, 'yue_sp_' + kind, { pause: self.VOICES.gapMs }, 'en_sp_' + kind]), wait(2400)]);
    talk(false);
    mamaEl.classList.remove('happy');
    await wait(500);
  }

  // ---------- 提示：靜咗一陣，未搵到嘅蛋輕輕搖 ----------
  function wiggle(el) {
    el.classList.remove('wiggle');
    void el.offsetWidth;
    el.classList.add('wiggle');
  }
  function armHint() {
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => {
      if (!round) return;
      if (Sound.isBusy()) return armHint();
      round.eggs.filter((e) => e.state === 'idle').forEach((e, i) => setTimeout(() => wiggle(e.el), i * 150));
      armHint();
    }, 9000);
  }

  // 撳背景：冇負面聲，只係附近嗰隻蛋搖一搖
  field.addEventListener('pointerdown', (ev) => {
    if (ev.target !== field || !round) return;
    let best = null, bestD = Infinity;
    for (const e of round.eggs) {
      if (e.state !== 'idle') continue;
      const r = e.el.getBoundingClientRect();
      const d = Math.hypot(r.left + r.width / 2 - ev.clientX, r.top + r.height / 2 - ev.clientY);
      if (d < bestD) { bestD = d; best = e; }
    }
    if (best && bestD < eggSize() * 2.2) wiggle(best.el);
  });

  function talk(on) { mamaEl.classList.toggle('talking', on); }

  // ---------- 全螢幕 / 唔熄 mon / 防 back 掣 ----------
  const standalone = () => matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone;
  function goFullscreen() {
    if (standalone() || document.fullscreenElement) return;
    const el = document.documentElement;
    const fn = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!fn) return;
    try { const p = fn.call(el, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  }
  let wakeLock = null;
  async function keepAwake() {
    try {
      if ('wakeLock' in navigator && !wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      }
    } catch (e) {}
  }
  function releaseAwake() { try { if (wakeLock) wakeLock.release(); } catch (e) {} wakeLock = null; }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && /^(play|hero|rex|boss|snake|party|jedi|mecha|robo|light|time|mon)$/.test(document.body.dataset.screen)) keepAwake();
  });
  let trapped = false;
  function trapBack() {
    if (trapped) return;
    trapped = true;
    history.pushState({ dino: 1 }, '');
    addEventListener('popstate', () => {
      history.pushState({ dino: 1 }, '');
      wiggle(mamaEl);
    });
  }
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  // ---------- 家長區：長按 3 秒 ----------
  const pBtn = $('#parent-btn'), panel = $('#parent-panel');
  let holdTimer = null;
  pBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    pBtn.classList.add('holding');
    holdTimer = setTimeout(() => { pBtn.classList.remove('holding'); openPanel(); }, 3000);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => pBtn.addEventListener(t, () => {
    clearTimeout(holdTimer);
    pBtn.classList.remove('holding');
  }));

  let resumeAfterPanel = null;
  function openPanel() {
    Sound.unlock();
    Sound.loadRecordings().then(renderPanel);
    Sound.refreshVoices();
    roundToken++;                       // 暫停遊戲
    resumeAfterPanel = document.body.dataset.screen;
    dispatchEvent(new CustomEvent('panel-open'));
    Sound.clear();
    talk(false);
    renderPanel();
    panel.hidden = false;
  }
  $('#panel-close').addEventListener('click', () => {
    Sound.clear();
    panel.hidden = true;
    // 本來喺遊戲中 → 重新開始呢一局
    if (resumeAfterPanel === 'play') nextRound();
    if (resumeAfterPanel === 'sleep') document.body.classList.add('show-again');
    dispatchEvent(new CustomEvent('panel-close', { detail: resumeAfterPanel }));
  });
  // 短片預覽（唔計貼紙）
  const vsel = $('#p-video');
  for (const [game, label] of [['dino', '恐龍'], ['hero', '英雄'], ['rex', 'Super Rex'], ['snake', '貪食蛇'], ['party', '派對'], ['jedi', 'Jedi'], ['mecha', 'Mecha-Rex'], ['robo', '機甲'], ['light', '光之巨人'], ['time', '時光機']]) {
    for (const id of Rewards.ENDINGS[game]) {
      const o = document.createElement('option');
      o.value = game + ':' + id;
      o.textContent = label + '：' + Rewards.NAMES[game][id];
      vsel.appendChild(o);
    }
  }
  { const o = document.createElement('option'); o.value = 'boss:boss'; o.textContent = '秘密：怪獸大王'; vsel.appendChild(o); }
  $('#p-video-play').addEventListener('click', () => {
    const [game, id] = vsel.value.split(':');
    Sound.clear();
    panel.hidden = true;
    roundToken++;
    clearField();
    HeroGame.stop();
    RexGame.stop();
    SnakeGame.stop();
    PartyGame.stop();
    JediGame.stop();
    MechaGame.stop();
    RoboGame.stop();
    LightGame.stop();
    TimeGame.stop();
    MonGame.stop();
    BossGame.stop();
    scene.classList.remove('is-night');
    document.body.classList.remove('show-again', 'hero-done', 'rex-done', 'boss-done', 'snake-done', 'party-done', 'jedi-done', 'mecha-done', 'robo-done', 'light-done', 'time-done', 'mon-done');
    if (game === 'dino') playSpecial(id);
    else if (game === 'hero') HeroGame.playVideo(id);
    else if (game === 'rex') RexGame.playVideo(id);
    else if (game === 'snake') SnakeGame.playVideo(id);
    else if (game === 'party') PartyGame.playVideo(id);
    else if (game === 'jedi') JediGame.playVideo(id);
    else if (game === 'mecha') MechaGame.playVideo(id);
    else if (game === 'robo') RoboGame.playVideo(id);
    else if (game === 'light') LightGame.playVideo(id);
    else if (game === 'time') TimeGame.playVideo(id);
    else BossGame.play();
  });
  $('#p-stickers-reset').addEventListener('click', () => {
    if (!confirm('重設貼紙簿？（結局會由頭輪過）')) return;
    Rewards.reset();
    renderPanel();
  });
  $('#p-rex-reset').addEventListener('click', () => {
    if (!confirm('重設 Super Rex 英文記錄？')) return;
    RexGame.resetStats();
    renderPanel();
  });
  $('#p-snake-group').addEventListener('change', (e) => SnakeGame.setGroup(e.target.value));
  $('#p-snake-mode').addEventListener('change', (e) => SnakeGame.setMode(e.target.value));
  $('#p-snake-reset').addEventListener('click', () => {
    if (!confirm('重設貪食蛇記錄？（返去 A–E）')) return;
    SnakeGame.resetStats();
    renderPanel();
  });
  $('#p-party-reset').addEventListener('click', () => {
    if (!confirm('重設派對認字記錄？')) return;
    PartyGame.resetStats();
    renderPanel();
  });
  $('#p-party-voices-clear').addEventListener('click', async () => {
    if (!confirm('刪除全部小記者錄音？（刪咗就冇得返）')) return;
    await PartyGame.clearVoices();
    renderPanel();
  });
  $('#p-mecha-reset').addEventListener('click', () => {
    if (!confirm('重設 Mecha-Rex 英文記錄？')) return;
    MechaGame.resetStats();
    renderPanel();
  });
  $('#p-light-reset').addEventListener('click', () => {
    if (!confirm('重設光之巨人英文記錄？')) return;
    LightGame.resetStats();
    renderPanel();
  });
  $('#p-time-reset').addEventListener('click', () => {
    if (!confirm('重設時光機認字記錄？')) return;
    TimeGame.resetStats();
    renderPanel();
  });
  $('#p-mon-reset').addEventListener('click', () => {
    if (!confirm('重設怪獸收集隊數學記錄？（圖鑑唔會清）')) return;
    MonGame.resetStats();
    renderPanel();
  });
  $('#p-shop-reset').addEventListener('click', () => {
    if (!confirm('重設怪獸果子店數學記錄？（圖鑑唔會清）')) return;
    MonGame.resetStats('shop');
    renderPanel();
  });
  $('#p-cmn-reset').addEventListener('click', () => {
    if (!confirm('重設普通話怪獸島記錄？（圖鑑唔會清）')) return;
    MonGame.resetStats('cmn');
    renderPanel();
  });
  $('#p-mon-dex-reset').addEventListener('click', () => {
    if (!confirm('清空 Luca 嘅怪獸圖鑑同拍檔進化？（清咗就冇得返）')) return;
    MonGame.resetDex();
    renderPanel();
  });
  $('#p-robo-reset').addEventListener('click', () => {
    if (!confirm('重設機甲英文記錄？')) return;
    RoboGame.resetStats();
    renderPanel();
  });
  $('#p-jedi-reset').addEventListener('click', () => {
    if (!confirm('重設 Jedi 英文記錄？')) return;
    JediGame.resetStats();
    renderPanel();
  });
  $('#p-hero-reset').addEventListener('click', () => {
    if (!confirm('重設英雄認字記錄？')) return;
    HeroGame.resetStats();
    renderPanel();
  });

  function renderPanel() {
    const st = Sound.status();
    $('#p-level').textContent = progress.level;
    $('#p-rounds').textContent = progress.rounds;
    HeroGame.renderStats($('#p-hero-stats'));
    RexGame.renderStats($('#p-rex-stats'));
    PartyGame.renderStats($('#p-party-stats'));
    JediGame.renderStats($('#p-jedi-stats'));
    MechaGame.renderStats($('#p-mecha-stats'));
    RoboGame.renderStats($('#p-robo-stats'), $('#p-robo-info'));
    LightGame.renderStats($('#p-light-stats'), $('#p-light-info'));
    TimeGame.renderStats($('#p-time-stats'), $('#p-time-info'));
    MonGame.renderStats($('#p-mon-stats'), $('#p-mon-info'));
    MonGame.renderStats($('#p-shop-stats'), $('#p-shop-info'), 'shop');
    MonGame.renderStats($('#p-cmn-stats'), $('#p-cmn-info'), 'cmn');
    PartyGame.renderVoices($('#p-party-voices'));
    SnakeGame.renderPanel($('#p-snake-group'), $('#p-snake-mode'), $('#p-snake-info'));
    const NAME = { dino: '恐龍', hero: '英雄', rex: 'Super Rex', snake: '貪食蛇', party: '派對', jedi: 'Jedi', mecha: 'Mecha-Rex', robo: '機甲', light: '光之巨人', time: '時光機' };
    $('#p-stickers').textContent = Rewards.summary().map((r) => NAME[r.game] + ' ' + r.seen + '/' + r.total + '（玩咗 ' + r.plays + ' 次）').join('　') +
      (Rewards.bossReady() ? '　· 秘密短片已解鎖' : '');
    $('#p-yue').textContent = st.yueVoice ? '✅ ' + st.yueVoice : '⚠️ 搵唔到廣東話語音';
    $('#p-yue-help').hidden = !!st.yueVoice;
    $('#p-en').textContent = st.enVoice ? '✅ ' + st.enVoice : '⚠️ 搵唔到英文語音（會用系統預設）';
    $('#p-rec').textContent = st.recorded.length + ' / ' + st.totalKeys;
    $('#p-voices').textContent = st.allVoices.filter((v) => /^(zh|yue|en)/i.test(v)).join('\n') || '（未偵測到）';
    const sel = $('#p-key');
    const rec = new Set(st.recorded);
    const keep = sel.value;
    sel.replaceChildren();
    for (const [k, c] of Object.entries(self.VOICES.clips)) {
      const o = document.createElement('option');
      o.value = k;
      o.textContent = (rec.has(k) ? '🎙 ' : '🤖 ') + k + ' — ' + c.text;
      sel.appendChild(o);
    }
    if (keep) sel.value = keep;
  }

  $('#p-play').addEventListener('click', () => { Sound.clear(); Sound.say([$('#p-key').value]); });
  $('#p-count').addEventListener('click', () => {
    Sound.clear();
    const seq = [];
    for (let i = 1; i <= 10; i++) seq.push('yue_' + i, { pause: self.VOICES.gapMs }, 'en_' + i, { pause: 400 });
    Sound.say(seq);
  });
  $('#p-stop').addEventListener('click', () => Sound.clear());
  const bump = (field, d, lo, hi) => () => {
    progress[field] = Math.max(lo, Math.min(hi, progress[field] + d));
    if (field === 'level') progress.streak = 0;
    save(); renderPanel();
  };
  $('#p-level-dn').addEventListener('click', bump('level', -1, MIN_EGGS, MAX_EGGS));
  $('#p-level-up').addEventListener('click', bump('level', +1, MIN_EGGS, MAX_EGGS));
  $('#p-rounds-dn').addEventListener('click', bump('rounds', -1, 2, 10));
  $('#p-rounds-up').addEventListener('click', bump('rounds', +1, 2, 10));
  $('#p-reset').addEventListener('click', () => {
    if (!confirm('重設進度？（返去 5 隻蛋開始）')) return;
    progress = Object.assign({}, DEFAULTS, { dino: progress.dino });
    save(); renderPanel();
  });

  // ---------- Service worker ----------
  // localhost 開發時唔用（除非網址加 ?sw=1），免得 cache 住舊 code
  const devHost = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]sw=1/.test(location.search);
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    if (devHost) navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => r.unregister()));
    else {
      addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {}));
      // 新版 service worker 接手 → 如果仲喺開始畫面就即刻 reload 用新版（玩緊就唔打擾）
      const hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (hadController && document.body.dataset.screen === 'start') location.reload();
      });
    }
  }
  // 開發測試：index.html#demo=hero:cloud → 直接播嗰段短片（唔計貼紙）
  const demo = /#demo=(\w+):?(\w*)/.exec(location.hash);
  if (demo) setTimeout(() => {
    const [, g, id] = demo;
    if (g === 'dino') playSpecial(id);
    else if (g === 'hero') HeroGame.playVideo(id);
    else if (g === 'rex') RexGame.playVideo(id);
    else if (g === 'boss') BossGame.play();
    else if (g === 'heroplay') HeroGame.start();
    else if (g === 'rexplay') RexGame.start();
    else if (g === 'snake') SnakeGame.playVideo(id);
    else if (g === 'snakeplay') SnakeGame.start();
    else if (g === 'snakeauto') SnakeGame.start(true);
    else if (g === 'party') PartyGame.playVideo(id);
    else if (g === 'partyplay') PartyGame.start({ from: +id || 1 });
    else if (g === 'jedi') JediGame.playVideo(id);
    else if (g === 'jediplay') JediGame.start({ from: +id || 1 });
    else if (g === 'mecha') MechaGame.playVideo(id);
    else if (g === 'mechaplay') MechaGame.start({ from: +id || 1 });
    else if (g === 'robo') RoboGame.playVideo(id);
    else if (g === 'roboplay') RoboGame.start({ from: +id || 1 });
    else if (g === 'light') LightGame.playVideo(id);
    else if (g === 'lightplay') LightGame.start({ from: +id || 1 });
    else if (g === 'time') TimeGame.playVideo(id);
    else if (g === 'timeplay') TimeGame.start({ from: +id || 1 });
    else if (g === 'monplay') MonGame.start({ from: +id || 1 });
    else if (g === 'shopplay') MonGame.start({ game: 'shop', from: +id || 1 });
    else if (g === 'cmnplay') MonGame.start({ game: 'cmn', from: +id || 1, set: +((/[?&]set=(\d)/.exec(location.search) || [])[1]) || 0 });
    else if (g === 'sticker') Rewards.celebrate('hero', id || 'cloud', 'yue');
    else if (g.startsWith('stk_')) Rewards.celebrate(g.slice(4), id, 'en');
  }, 300);
  // 預先 load 錄音（AudioContext 未解鎖都可以 decode）
  Sound.loadRecordings();
})();
