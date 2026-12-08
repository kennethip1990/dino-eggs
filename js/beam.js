/*
 * 光之巨人 Luca · 光線訓練營（beam.html）
 * 目的：寫字空間感 —— 喺田字格入面，每一筆由邊度起、去邊度、幾長。
 * 玩法：揀 Type → 寫 4 個字（每筆 = 一條光線）→ 每寫完一個字即刻揀一招發射 → 儲光能學新招式。
 * 只加唔扣：畫歪咗條線彈返，再嚟；歪兩次示範一次；四次都唔得就幫佢畫（冇光）。
 * 三級（每個字各自升）：1 跟住描（淺色字 + 起筆星）→ 2 淨返起筆星（睇隔籬範本）→ 3 空白田字格自己擺。
 * 招式：原創名同造型（app 係 public）。寫到三粒光嗰陣發射 = 招式練習 +1，夠數升 Lv（光線大啲）。
 * 敵人（v26 / v28）：分身 / 格擋 / 反擊 / 互動反擊（篤 / 抹，冇得輸）；打贏三次變好朋友（怪獸簿）。
 * 測試：beam.html?fast = 唔等語音 / 動畫；BeamGame._dbg。
 */
const BeamGame = (() => {
  const { CHARS, NUMS, TRACKS, TYPES, MOVES, COSTS, LV_XP, FOES, FRIEND_N } = self.BEAM;
  const $ = (s) => document.querySelector(s);
  const FAST = new URLSearchParams(location.search).has('fast');
  const wait = (ms) => new Promise((r) => setTimeout(r, FAST ? Math.min(ms, 40) : ms));
  const NS = 'http://www.w3.org/2000/svg';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // ---------- 記錄 ----------
  const KEY = 'beam.v1';
  const blank = () => ({ energy: 0, moves: {}, chars: {}, kinds: {}, foes: {}, sessions: 0, lastDay: '', days: 0, type: 'multi', track: 'zi', startMiss: 0, dirMiss: 0 });
  function load() { try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch (e) { return blank(); } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  let S = load();
  function seed() { MOVES.filter((m) => m.start).forEach((m) => { if (!S.moves[m.id]) S.moves[m.id] = { xp: 0 }; }); }
  seed();
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const moveLv = (id) => { const x = (S.moves[id] || {}).xp || 0; return x >= LV_XP[2] ? 3 : x >= LV_XP[1] ? 2 : 1; };
  const unlockedCount = () => MOVES.filter((m) => !m.start && S.moves[m.id]).length;
  const nextCost = () => COSTS[Math.min(unlockedCount(), COSTS.length - 1)];
  function nextMove() {
    const locked = MOVES.filter((m) => !S.moves[m.id] && m.type !== 'gold');
    if (!locked.length) return S.moves.g_gold ? null : MOVES.find((m) => m.id === 'g_gold');
    return locked.find((m) => m.type === S.type) || locked[0];
  }

  // ---------- 幾何 ----------
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function plen(p) { let s = 0; for (let i = 1; i < p.length; i++) s += dist(p[i - 1], p[i]); return s; }
  function resample(p, step) {
    const out = [p[0].slice()];
    let carry = 0;
    for (let i = 1; i < p.length; i++) {
      const a = p[i - 1], b = p[i], d = dist(a, b);
      if (!d) continue;
      let t = step - carry;
      while (t <= d) { out.push([a[0] + (b[0] - a[0]) * t / d, a[1] + (b[1] - a[1]) * t / d]); t += step; }
      carry = d - (t - step);
    }
    const last = p[p.length - 1];
    if (dist(out[out.length - 1], last) > 0.01) out.push(last.slice());
    return out;
  }
  // 撇 / 捺：用 Catmull-Rom 拉順
  function smooth(p) {
    if (p.length < 3) return p;
    const out = [];
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
      for (let j = 0; j < 8; j++) {
        const t = j / 8, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((k) => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
      }
    }
    out.push(p[p.length - 1]);
    return out;
  }
  const TILT_OK = 6;   // 橫 / 直斜幾多度之內先算「直」
  const medCache = new Map();
  function median(st) {
    if (!medCache.has(st)) medCache.set(st, resample(st.k === 'p' || st.k === 'n' || st.k === 'c' ? smooth(st.p) : st.p, 2));
    return medCache.get(st);
  }
  function segDist(q, a, b) {
    const vx = b[0] - a[0], vy = b[1] - a[1], l2 = vx * vx + vy * vy;
    const t = l2 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * vx + (q[1] - a[1]) * vy) / l2)) : 0;
    return Math.hypot(q[0] - (a[0] + vx * t), q[1] - (a[1] + vy * t));
  }
  function toPoly(q, p) { let m = 1e9; for (let i = 1; i < p.length; i++) m = Math.min(m, segDist(q, p[i - 1], p[i])); return m; }
  function meanDev(A, B) { let s = 0; for (const q of A) s += toPoly(q, B); return s / A.length; }
  const cen = (p) => { let x = 0, y = 0; for (const q of p) { x += q[0]; y += q[1]; } return [x / p.length, y / p.length]; };
  const dAttr = (p) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L');

  /** 判一筆。回傳 { ok, good, idx, why } —— why: start / dir / shape / short */
  function judge(user, strokes, cands, lv, attempt) {
    const free = lv === 3;
    const f = 1 + 0.3 * Math.min(attempt, 2);
    const T = free ? { s: 20, e: 22, dev: 11, cov: 13, gs: 14, ge: 16, gdev: 6.5, gcov: 8 } : { s: 16, e: 18, dev: 9, cov: 11, gs: 11, ge: 13, gdev: 5, gcov: 6.5 };
    const u = resample(user, 2), uLen = plen(user);
    let best = null, why = 'shape';
    for (const i of cands) {
      const m = median(strokes[i]), mLen = plen(m);
      const sD = dist(u[0], m[0]), eD = dist(u[u.length - 1], m[m.length - 1]);
      if (uLen < Math.min(8, mLen * 0.5)) { why = 'short'; continue; }
      if (sD >= T.s * f) {
        if (i === cands[0]) why = (dist(u[0], m[m.length - 1]) < T.s && dist(u[u.length - 1], m[0]) < T.e) ? 'dir' : 'start';
        continue;
      }
      if (uLen < mLen * 0.5 || uLen > mLen * 1.9) { if (i === cands[0]) why = 'shape'; continue; }
      const dev = meanDev(u, m), cov = meanDev(m, u);
      if (eD < T.e * f && dev < T.dev * f && cov < T.cov * f) {
        const score = dev + cov;
        // 「好直 / 好貼」：位置啱之外，條線本身個形都要似（搬到同一個中心再比）→ 震騰騰嘅線有得過但冇光
        const cu = cen(u), cm = cen(m);
        // 橫 / 直：斜過 TILT_OK 度 = 歪（有得過，冇光）
        const k = strokes[i].k, ue = u[u.length - 1], me = m[m.length - 1];
        let tilt = 0;
        if (k === 'h' || k === 'v') { tilt = Math.abs(Math.atan2(ue[1] - u[0][1], ue[0] - u[0][0]) - Math.atan2(me[1] - m[0][1], me[0] - m[0][0])) * 180 / Math.PI; if (tilt > 180) tilt = 360 - tilt; }
        const shape = meanDev(u.map((q) => [q[0] + cm[0] - cu[0], q[1] + cm[1] - cu[1]]), m);
        if (!best || score < best.score) best = { ok: true, idx: i, score, shape, good: attempt === 0 && sD < T.gs && eD < T.ge && dev < T.gdev && cov < T.gcov && shape < 3.2 && tilt < TILT_OK };
      } else if (i === cands[0]) why = 'shape';
    }
    return best || { ok: false, why };
  }

  // ---------- 聲 ----------
  const cap = $('#bm-cap');
  function say(items) {
    const keys = items.filter((i) => typeof i === 'string');
    const c = keys.length && self.VOICES.clips[keys[keys.length - 1]];
    cap.textContent = c ? c.text : '';
    const p = Sound.say(items);
    return FAST ? Promise.race([p, wait(30)]) : p;
  }
  const sayMin = (items, ms) => Promise.all([say(items), wait(ms)]);
  let idleTimer = 0;
  function armIdle(fn, ms) { clearTimeout(idleTimer); idleTimer = setTimeout(() => { if (!Sound.isBusy()) fn(); armIdle(fn, ms); }, ms || 12000); }
  const disarmIdle = () => clearTimeout(idleTimer);

  // ---------- 動畫 ----------
  let epoch = 0;
  function tw(ms, fn) {
    if (FAST) ms = Math.min(ms, 30);
    const my = epoch;
    return new Promise((res) => {
      const t0 = performance.now();
      (function step(now) {
        if (my !== epoch) return res();
        const k = Math.min(1, (now - t0) / ms);
        fn(k);
        if (k < 1) requestAnimationFrame(step); else res();
      })(t0);
    });
  }
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);

  // ---------- 光之巨人（原創；同 v15 同一個造型，自己一份 SVG）----------
  const SIL = '#eef1f7', SIL2 = '#c3cad8', GOLD = '#e2b84a';
  function heroInner() {
    const A = 'var(--lg-a, #e03a4a)', B = 'var(--lg-b, #7a4fd0)';
    return `<ellipse cx="100" cy="252" rx="58" ry="7" fill="#000" opacity=".2"/>
      <rect x="68" y="174" width="26" height="66" rx="11" fill="${SIL}" stroke="${SIL2}" stroke-width="3"/>
      <rect x="106" y="174" width="26" height="66" rx="11" fill="${SIL}" stroke="${SIL2}" stroke-width="3"/>
      <path d="M70 186 Q74 210 72 232 L80 232 Q82 208 78 186Z" fill="${A}"/>
      <path d="M130 186 Q126 210 128 232 L120 232 Q118 208 122 186Z" fill="${B}"/>
      <rect x="64" y="230" width="32" height="14" rx="7" fill="#d5dbe8" stroke="${SIL2}" stroke-width="2"/>
      <rect x="104" y="230" width="32" height="14" rx="7" fill="#d5dbe8" stroke="${SIL2}" stroke-width="2"/>
      <g class="bm-arm-l">
        <path d="M64 104 L50 160" stroke="${SIL2}" stroke-width="22" stroke-linecap="round"/>
        <path d="M64 104 L50 160" stroke="${SIL}" stroke-width="16" stroke-linecap="round"/>
        <path d="M60 112 L50 152" stroke="${A}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="48" cy="166" r="11" fill="${SIL}" stroke="${SIL2}" stroke-width="3"/>
      </g>
      <path d="M62 100 Q100 90 138 100 L130 178 Q100 186 70 178Z" fill="${SIL}" stroke="${SIL2}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M62 100 L80 97 L86 180 L70 178Z" fill="${A}"/>
      <path d="M138 100 L120 97 L114 180 L130 178Z" fill="${B}"/>
      <path d="M86 142 L100 154 L114 142 L114 178 Q100 182 86 178Z" fill="${A}" opacity=".85"/>
      <path d="M70 100 Q100 92 130 100 L124 132 Q100 142 76 132Z" fill="#f9fbff" stroke="${SIL2}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M78 104 L84 130 M122 104 L116 130 M90 98 L93 124 M110 98 L107 124" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>
      <circle class="bm-timer-glow" cx="100" cy="118" r="16" fill="var(--lg-timer, #5fd0ff)" opacity=".4"/>
      <circle class="bm-timer" cx="100" cy="118" r="10" fill="var(--lg-timer, #5fd0ff)" stroke="#fff" stroke-width="3"/>
      <circle cx="97" cy="115" r="3" fill="#fff" opacity=".85"/>
      <rect x="70" y="170" width="60" height="9" rx="4" fill="#d5dbe8" stroke="${SIL2}" stroke-width="2"/>
      <circle cx="64" cy="104" r="14" fill="${SIL}" stroke="${SIL2}" stroke-width="3"/>
      <rect x="92" y="82" width="16" height="16" fill="${SIL2}"/>
      <rect x="74" y="56" width="8" height="16" rx="3" fill="${SIL2}"/><rect x="118" y="56" width="8" height="16" rx="3" fill="${SIL2}"/>
      <ellipse cx="100" cy="62" rx="22" ry="27" fill="${SIL}" stroke="${SIL2}" stroke-width="3"/>
      <path d="M93 74 L95 40 Q100 28 105 40 L107 74 Q100 70 93 74Z" fill="#e3e8f1" stroke="${SIL2}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M96 44 L97 70 M104 44 L103 70" stroke="${GOLD}" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="88" cy="64" rx="7.5" ry="10.5" transform="rotate(-28 88 64)" fill="#fff6c8" stroke="#e8d27a" stroke-width="2"/>
      <ellipse cx="112" cy="64" rx="7.5" ry="10.5" transform="rotate(28 112 64)" fill="#fff6c8" stroke="#e8d27a" stroke-width="2"/>
      <path d="M94 80 Q100 84 106 80" stroke="#aeb6c6" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <g class="bm-arm-r">
        <path d="M136 104 L150 160" stroke="${SIL2}" stroke-width="22" stroke-linecap="round"/>
        <path d="M136 104 L150 160" stroke="${SIL}" stroke-width="16" stroke-linecap="round"/>
        <path d="M140 112 L150 152" stroke="${B}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="152" cy="166" r="11" fill="${SIL}" stroke="${SIL2}" stroke-width="3"/>
        <circle cx="136" cy="104" r="14" fill="${SIL}" stroke="${SIL2}" stroke-width="3"/>
      </g>`;
  }
  const typeStyle = (t) => `--lg-a:${TYPES[t].a};--lg-b:${TYPES[t].b}` + (t === 'gold' ? ';--lg-timer:#fff6c8' : '');
  const heroSvg = (t, cls) => `<svg viewBox="0 0 200 260" class="bm-hero ${cls || ''}" style="${typeStyle(t)}" aria-hidden="true">${heroInner()}</svg>`;

  // ---------- 招式圖示（卡 / 掣）----------
  function starD(cx, cy, r) {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * q).toFixed(1) + ' ' + (cy + Math.sin(a) * q).toFixed(1); }
    return d + 'Z';
  }
  function moveIcon(m) {
    const [a, b] = m.c;
    const g = {
      beam:   `<path d="M8 30H56" stroke="${a}" stroke-width="14" stroke-linecap="round"/><path d="M10 30H56" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`,
      orb:    `<circle cx="32" cy="30" r="18" fill="${a}"/><circle cx="26" cy="24" r="7" fill="${b}" opacity=".9"/>`,
      disc:   `<ellipse cx="32" cy="30" rx="24" ry="10" fill="none" stroke="${a}" stroke-width="7"/><ellipse cx="32" cy="30" rx="10" ry="4" fill="${b}"/>`,
      cross:  `<path d="M32 6V54M8 30H56" stroke="${a}" stroke-width="13" stroke-linecap="round"/><path d="M32 8V52M10 30H54" stroke="${b}" stroke-width="4" stroke-linecap="round"/>`,
      fire:   `<path d="M32 6c10 10 16 16 16 28a16 16 0 0 1-32 0c0-8 6-10 8-18 3 4 5 6 5 10 3-6 4-12 3-20z" fill="${a}"/><circle cx="32" cy="38" r="8" fill="${b}"/>`,
      wave:   `<path d="M16 10Q32 30 16 50M30 10Q46 30 30 50M44 10Q60 30 44 50" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round"/>`,
      pillar: `<path d="M20 56V14Q32 0 44 14V56Z" fill="${a}"/><path d="M28 56V20Q32 14 36 20V56Z" fill="${b}"/>`,
      sun:    `<circle cx="32" cy="30" r="14" fill="${a}"/><path d="M32 4v8M32 48v8M6 30h8M50 30h8M13 11l6 6M45 43l6 6M51 11l-6 6M19 43l-6 6" stroke="${a}" stroke-width="5" stroke-linecap="round"/>`,
      ice:    `<path d="M32 6V54M10 18L54 42M54 18L10 42" stroke="${a}" stroke-width="6" stroke-linecap="round"/><circle cx="32" cy="30" r="6" fill="${b}"/>`,
      bolt:   `<path d="M38 4 14 34h14l-6 22 28-32H36z" fill="${a}" stroke="${b}" stroke-width="2" stroke-linejoin="round"/>`,
      wind:   `<path d="M12 12H52M16 24H48M22 36H42M28 48H36" stroke="${a}" stroke-width="7" stroke-linecap="round"/>`,
      rain:   `<path d="M8 8 26 26M28 6 46 24M14 30 32 48" stroke="${a}" stroke-width="5" stroke-linecap="round"/><circle cx="28" cy="28" r="5" fill="${b}"/><circle cx="48" cy="26" r="5" fill="${b}"/><circle cx="34" cy="50" r="5" fill="${b}"/>`,
      gold:   `<path d="M32 4 39 22 58 24 44 36 48 55 32 45 16 55 20 36 6 24 25 22Z" fill="${a}" stroke="${b}" stroke-width="2.5" stroke-linejoin="round"/>`,
      star:   `<path d="${starD(16, 18, 10)}${starD(44, 16, 9)}${starD(30, 42, 12)}" fill="${a}" stroke="${b}" stroke-width="2" stroke-linejoin="round"/>`,
      spiral: `<path d="M6 30Q14 12 22 30T38 30T54 30" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round"/><path d="M6 30Q14 48 22 30T38 30T54 30" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round"/>`,
      twin:   `<path d="M8 12 54 30M8 30H54M8 48 54 30" stroke="${a}" stroke-width="7" stroke-linecap="round"/><circle cx="54" cy="30" r="7" fill="${b}"/>`,
      fist:   `<path d="M10 22H22M6 32H22M10 42H22" stroke="${b}" stroke-width="4" stroke-linecap="round"/><rect x="24" y="14" width="28" height="32" rx="9" fill="${a}"/><circle cx="52" cy="20" r="6" fill="${a}"/><circle cx="53" cy="30" r="6" fill="${a}"/><circle cx="52" cy="40" r="6" fill="${a}"/><path d="M30 38Q40 40 44 46" stroke="${b}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
      quake:  `<path d="M6 54 16 32 26 54ZM22 54 34 10 46 54ZM40 54 50 30 60 54Z" fill="${a}"/><path d="M4 55H60" stroke="${b}" stroke-width="4" stroke-linecap="round"/>`,
      dragon: `<circle cx="10" cy="40" r="5" fill="${b}"/><circle cx="19" cy="32" r="6.5" fill="${a}"/><circle cx="29" cy="38" r="7.5" fill="${b}"/><circle cx="39" cy="30" r="8.5" fill="${a}"/><circle cx="50" cy="24" r="11" fill="${a}"/><circle cx="54" cy="21" r="2.8" fill="#222"/><path d="M44 14 42 6M52 13 54 5" stroke="${b}" stroke-width="3" stroke-linecap="round"/>`,
      bubble: `<circle cx="22" cy="34" r="14" fill="${a}" fill-opacity=".35" stroke="${a}" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="${a}" fill-opacity=".35" stroke="${a}" stroke-width="3"/><circle cx="46" cy="46" r="7" fill="${a}" fill-opacity=".35" stroke="${a}" stroke-width="3"/><circle cx="17" cy="29" r="4" fill="${b}"/>`,
      comet:  `<path d="M6 6 40 40M16 4 42 34M4 16 34 42" stroke="${a}" stroke-width="5" stroke-linecap="round" opacity=".8"/><circle cx="44" cy="42" r="12" fill="${b}" stroke="${a}" stroke-width="4"/>`,
      aurora: `<path d="M14 4Q6 20 14 32T14 56M32 4Q24 20 32 32T32 56M50 4Q42 20 50 32T50 56" fill="none" stroke="${a}" stroke-width="8" stroke-linecap="round" opacity=".85"/><path d="M32 4Q24 20 32 32T32 56" fill="none" stroke="${b}" stroke-width="8" stroke-linecap="round"/>`
    }[m.fx];
    return `<svg viewBox="0 0 64 60" aria-hidden="true">${g}</svg>`;
  }
  const lvStars = (lv) => '<span class="bm-lv">' + '★'.repeat(lv) + '<i>' + '★'.repeat(3 - lv) + '</i></span>';

  // ---------- 畫面 ----------
  const body = document.body;
  const energyEl = $('#bm-energy'), cellsEl = $('#bm-cells'), nextEl = $('#bm-next'), homeBtn = $('#bm-home');
  function screen(name) {
    body.dataset.screen = name;
    energyEl.hidden = !(name === 'write' || name === 'fire');
    homeBtn.hidden = name === 'start' || name === 'end';
    $('#bm-parent').hidden = name !== 'start';
    cap.textContent = '';
  }
  function drawEnergy(pop) {
    const nm = nextMove();
    if (!nm) { cellsEl.innerHTML = ''; nextEl.innerHTML = '<span class="bm-allstar">★</span>'; return; }
    const cost = nextCost();
    let h = '';
    for (let i = 0; i < cost; i++) h += `<i class="${i < S.energy ? 'on' : ''}${pop && i >= S.energy - pop && i < S.energy ? ' pop' : ''}"></i>`;
    cellsEl.innerHTML = h;
    nextEl.innerHTML = `<div class="bm-sil">${moveIcon(nm)}</div><b>?</b>`;
    nextEl.style.setProperty('--tc', TYPES[nm.type].a);
  }

  // ---------- 田字格 ----------
  const grid = $('#bm-grid'), model = $('#bm-model');
  const QUAD = [['#ffeef0', 0, 0], ['#eaf1ff', 50, 0], ['#eafaee', 0, 50], ['#fff7dc', 50, 50]];
  function baseGrid(svg, tint) {
    svg.innerHTML = '';
    if (tint) QUAD.forEach(([c, x, y]) => el('rect', { x, y, width: 50, height: 50, fill: c }, svg));
    else el('rect', { x: 0, y: 0, width: 100, height: 100, fill: '#fff' }, svg);
    el('path', { d: 'M50 0V100M0 50H100', stroke: '#b9c2d6', 'stroke-width': 0.8, 'stroke-dasharray': '3 3', fill: 'none' }, svg);
    el('rect', { x: 0, y: 0, width: 100, height: 100, fill: 'none', stroke: '#6b7690', 'stroke-width': 1.6, rx: 2 }, svg);
  }
  const strokePath = (st, attrs, parent) => el('path', Object.assign({ d: dAttr(median(st)), fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, attrs), parent);

  let W = null;   // 而家寫緊嘅字嘅狀態
  function pt(e) {
    const r = grid.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width * 110 - 5, (e.clientY - r.top) / r.height * 110 - 5];
  }
  let penSeen = 0;
  grid.addEventListener('pointerdown', (e) => {
    if (!W || W.lock || W.drawing) return;
    if (e.pointerType === 'pen') penSeen = Date.now();
    else if (e.pointerType === 'touch' && Date.now() - penSeen < 20000) return;   // 用緊筆：唔理手掌
    e.preventDefault();
    try { grid.setPointerCapture(e.pointerId); } catch (err) {}
    W.drawing = e.pointerId; W.pts = [pt(e)];
    W.ink.setAttribute('d', ''); W.ink.setAttribute('class', 'bm-ink');
    disarmIdle();
  });
  grid.addEventListener('pointermove', (e) => {
    if (!W || W.drawing !== e.pointerId) return;
    const p = pt(e), last = W.pts[W.pts.length - 1];
    if (dist(p, last) < 0.6) return;
    W.pts.push(p);
    W.ink.setAttribute('d', dAttr(W.pts));
  });
  function endDraw(e) {
    if (!W || W.drawing !== e.pointerId) return;
    W.drawing = null;
    const pts = W.pts; W.pts = [];
    if (pts.length < 2 || plen(pts) < 3) { W.ink.setAttribute('d', ''); return; }
    onStroke(pts);
  }
  grid.addEventListener('pointerup', endDraw);
  grid.addEventListener('pointercancel', endDraw);

  function showStar(i) {
    W.starG.innerHTML = '';
    if (i == null) return;
    const m = median(W.c.s[i]), a = m[0], b = m[Math.min(m.length - 1, 5)];
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    const g = el('g', { class: 'bm-star', transform: `translate(${a[0]} ${a[1]})` }, W.starG);
    el('circle', { r: 7, fill: '#ffd84a', opacity: 0.35 }, g);
    el('path', { d: 'M0-5.5 1.6-1.7 5.6-1.5 2.5 1 3.5 5 0 2.8-3.5 5-2.5 1-5.6-1.5-1.6-1.7Z', fill: '#ffc21a', stroke: '#fff', 'stroke-width': 0.8, 'stroke-linejoin': 'round' }, g);
    const far = m[Math.min(m.length - 1, 7)];
    el('path', { d: 'M-2.6-2.6 1.4 0-2.6 2.6', fill: 'none', stroke: '#ff8a1a', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: `translate(${far[0]} ${far[1]}) rotate(${ang})`, class: 'bm-arrow' }, W.starG);
  }
  function showModel() {
    baseGrid(model, true);
    W.c.s.forEach((st, i) => {
      const done = W.done.has(i), cur = W.lv < 3 && i === W.next;
      strokePath(st, { stroke: done ? W.col : cur ? '#ff9a1a' : '#3b3247', 'stroke-width': 9, opacity: done ? 0.45 : 1 }, model);
    });
  }
  function nextIdx() { for (let i = 0; i < W.c.s.length; i++) if (!W.done.has(i)) return i; return -1; }
  function refresh() {
    W.next = nextIdx();
    [...W.ghostG.children].forEach((p, i) => { p.style.opacity = W.lv === 1 && !W.done.has(i) ? 1 : 0; });
    showStar(W.lv < 3 && W.next >= 0 ? W.next : null);
    showModel();
  }
  async function demo(i) {
    const m = median(W.c.s[i]);
    const gh = W.ghostG.children[i];
    gh.style.opacity = 1; gh.classList.add('flash');
    const dot = el('circle', { r: 5, fill: '#ffd84a', stroke: '#fff', 'stroke-width': 1.2 }, W.starG);
    await tw(Math.max(700, plen(m) * 14), (k) => { const q = m[Math.round(ease(k) * (m.length - 1))]; dot.setAttribute('cx', q[0]); dot.setAttribute('cy', q[1]); });
    dot.remove(); gh.classList.remove('flash');
    if (W.lv !== 1) gh.style.opacity = 0;
  }
  function quadKey(p) {
    if (Math.abs(p[0] - 50) < 7 || Math.abs(p[1] - 50) < 7) return 'bm_q_mid';
    return 'bm_q_' + (p[1] < 50 ? 't' : 'b') + (p[0] < 50 ? 'l' : 'r');
  }
  function commit(i, good, auto) {
    W.done.add(i);
    const st = W.c.s[i];
    strokePath(st, { stroke: good ? '#ffd84a' : W.col, 'stroke-width': 13, opacity: 0.35, class: 'bm-glow' }, W.doneG);
    strokePath(st, { stroke: good ? '#fff' : W.col, 'stroke-width': 8.5, class: 'bm-done' + (good ? ' good' : '') }, W.doneG);
    if (good) strokePath(st, { stroke: W.col, 'stroke-width': 3.2 }, W.doneG);
    const k = S.kinds[st.k] || (S.kinds[st.k] = { n: 0, good: 0 });
    k.n++; if (good) k.good++;
    if (good) W.good++;
    if (!auto) (good ? Sound.sfx.hatch : Sound.sfx.pop)();
    W.ink.setAttribute('d', '');
    refresh();
    if (W.done.size === W.c.s.length) { const r = W.resolve; W.lock = true; r && r(); }
  }
  async function onStroke(pts) {
    const remaining = W.c.s.map((_, i) => i).filter((i) => !W.done.has(i));
    const cands = W.lv === 3 ? remaining : [W.next];
    const r = judge(pts, W.c.s, cands, W.lv, W.attempt);
    if (r.ok) {
      const good = r.good;
      W.attempt = 0;
      commit(r.idx, good);
      if (good && !W.lock && Math.random() < 0.5) say([pick(['bm_good_1', 'bm_good_2', 'bm_good_3'])]);
      if (!W.lock) armIdle(() => say(['bm_idle']), 14000);
      return;
    }
    if (r.why === 'short') { W.ink.setAttribute('d', ''); return; }
    W.lock = true;
    W.attempt++;
    if (r.why === 'start') S.startMiss++; else if (r.why === 'dir') S.dirMiss++;
    W.ink.setAttribute('class', 'bm-ink miss');
    Sound.sfx.soft(); Sound.clear();
    const target = W.next;
    if (W.attempt >= 4) {                       // 幫佢畫（冇光），唔好卡住
      await demo(target); commit(target, false, true); W.attempt = 0;
    } else if (W.attempt === 2) {               // 示範一次
      await say(['bm_demo']); await demo(target);
      if (W.lv === 3) showStar(target);
    } else if (W.lv === 3) {
      await say(W.attempt === 1 ? ['bm_where'] : [quadKey(median(W.c.s[target])[0])]);
      if (W.attempt >= 3) showStar(target);
    } else {
      await say([r.why === 'dir' ? 'bm_dir' : r.why === 'start' ? 'bm_start' : (W.attempt === 1 ? 'bm_again' : 'bm_slow')]);
    }
    W.ink.setAttribute('d', '');
    if (W.done.size < W.c.s.length) { W.lock = false; armIdle(() => say(['bm_idle']), 14000); }
  }

  const told = {};   // 每局每級講一次玩法
  async function writeChar(c, idx, total) {
    const rec = S.chars[c.ch] || (S.chars[c.ch] = { n: 0, lv: 1, three: 0, sum: 0, last: 0 });
    const lv = rec.lv;
    baseGrid(grid, true);
    const ghostG = el('g', { class: 'bm-ghost' }, grid);
    c.s.forEach((st) => strokePath(st, { stroke: '#d5dae6', 'stroke-width': 9 }, ghostG));
    const doneG = el('g', {}, grid), starG = el('g', {}, grid);
    const ink = el('path', { class: 'bm-ink', d: '', fill: 'none' }, grid);
    W = { c, lv, done: new Set(), good: 0, attempt: 0, lock: true, drawing: null, pts: [], ghostG, doneG, starG, ink, col: TYPES[S.type].a, next: 0 };
    $('#bm-lights').innerHTML = '<i></i><i></i><i></i>';
    $('#bm-dots').innerHTML = Array.from({ length: total }, (_, i) => `<i class="${i < idx ? 'done' : i === idx ? 'cur' : ''}"></i>`).join('');
    $('#bm-write').dataset.lv = lv;
    refresh();
    screen('write'); drawEnergy();
    const intro = ['bm_ch_' + c.ch];
    if (!told[lv]) { told[lv] = true; intro.push({ pause: 250 }, 'bm_write' + lv); }
    await say(intro);
    const finished = new Promise((res) => { W.resolve = res; });
    W.lock = false;
    armIdle(() => say(['bm_idle']), 14000);
    await finished;
    disarmIdle();
    const ratio = W.good / c.s.length;
    const lights = ratio > 0.99 ? 3 : ratio >= 0.5 ? 2 : 1;
    rec.n++; rec.sum += lights; rec.last = lights;
    if (lights === 3) { rec.three++; if (rec.three >= 2 && rec.lv < 3) { rec.lv++; rec.three = 0; } }
    save();
    [...$('#bm-lights').children].forEach((d, i) => setTimeout(() => { if (i < lights) { d.classList.add('on'); Sound.sfx.zap(); } }, FAST ? 0 : 250 + i * 260));
    grid.classList.add('bm-win');
    await wait(1300);
    grid.classList.remove('bm-win');
    W = null;
    return lights;
  }

  // ---------- 發射台 ----------
  const fx = $('#bm-fx');
  const O = [340, 302], T = [800, 290];
  let stage = null;
  function buildStage(type) {
    fx.innerHTML = '';
    el('ellipse', { cx: 500, cy: 520, rx: 620, ry: 70, fill: '#2a2f5e' }, fx);
    const back = el('g', {}, fx);
    const hero = el('svg', { x: 90, y: 190, width: 250, height: 325, viewBox: '0 0 200 260', class: 'bm-hero', style: typeStyle(type) }, fx);
    hero.innerHTML = heroInner();
    const tg = el('g', { class: 'bm-tgt' }, fx);
    const front = el('g', {}, fx);
    stage = { hero, tg, front, back, type };
  }
  function setHeroType(t) { stage.hero.setAttribute('style', typeStyle(t)); }
  const pose = (p) => stage.hero.setAttribute('class', 'bm-hero ' + (p || ''));
  // ---------- 敵人（全部原創）----------
  // 特別敵人 40%；互動反擊（play）一局最多一隻，唔好拉長每局
  let lastFoe = '', playUsed = false;
  function pickFoe() {
    const sp = FOES.filter((f) => f.beh && f.id !== lastFoe && !(playUsed && f.beh === 'play')), pl = FOES.filter((f) => !f.beh && f.id !== lastFoe);
    const f = pick(Math.random() < 0.4 && sp.length ? sp : pl.length ? pl : sp) || FOES[0];
    lastFoe = f.id;
    if (f.beh === 'play') playUsed = true;
    return f;
  }
  const DK = '#1c2350';
  function eye(p, x, y, r, dx) { el('circle', { cx: x, cy: y, r, fill: '#fff', stroke: DK, 'stroke-width': 2.5 }, p); el('circle', { cx: x + (dx || -r * 0.35), cy: y + 1, r: r * 0.48, fill: DK }, p); }
  function foeArt(id, p) {
    if (id === 'rock') {
      el('path', { d: 'M-62-20-30-62 28-58 64-14 52 44 6 66-48 46Z', fill: '#8b8fa3', stroke: '#5d6177', 'stroke-width': 5, 'stroke-linejoin': 'round' }, p);
      el('circle', { cx: -18, cy: -12, r: 12, fill: '#73778c' }, p); el('circle', { cx: 24, cy: 18, r: 9, fill: '#73778c' }, p); el('circle', { cx: 18, cy: -30, r: 6, fill: '#73778c' }, p);
    } else if (id === 'cloud') {
      [[-40, 10, 34], [0, -16, 44], [42, 8, 36], [0, 22, 40]].forEach(([x, y, r]) => el('circle', { cx: x, cy: y, r, fill: '#565a78' }, p));
      el('path', { d: 'M-28 4 -12 10M12 10 28 4', stroke: '#2e3150', 'stroke-width': 5, 'stroke-linecap': 'round' }, p);
    } else if (id === 'ice') {
      el('path', { d: 'M0-74 46-30 34 50-34 50-46-30Z', fill: '#bfe6ff', stroke: '#7fbfe8', 'stroke-width': 5, 'stroke-linejoin': 'round', opacity: 0.92 }, p);
      el('path', { d: 'M-20-30 8-50M-26 6 18-26', stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.8 }, p);
    } else if (id === 'claw') {
      // 鉗鉗星人：圓頭紫色外星人，三隻眼，兩隻大鉗
      const P = '#8a5cd6', P2 = '#5b3a9e', OR = '#ff8a3d';
      el('path', { d: 'M-30 4-56-34M30 4 56-34', stroke: P2, 'stroke-width': 14, 'stroke-linecap': 'round' }, p);
      el('path', { d: 'M-46-70A24 24 0 1 0-46-28', fill: 'none', stroke: OR, 'stroke-width': 15, 'stroke-linecap': 'round' }, p);
      el('path', { d: 'M46-70A24 24 0 1 1 46-28', fill: 'none', stroke: OR, 'stroke-width': 15, 'stroke-linecap': 'round' }, p);
      el('ellipse', { cx: -20, cy: 66, rx: 14, ry: 8, fill: P2 }, p); el('ellipse', { cx: 20, cy: 66, rx: 14, ry: 8, fill: P2 }, p);
      el('ellipse', { cx: 0, cy: 24, rx: 38, ry: 44, fill: P, stroke: P2, 'stroke-width': 5 }, p);
      el('ellipse', { cx: 0, cy: 34, rx: 22, ry: 24, fill: '#b79af0' }, p);
      el('path', { d: 'M-12-56-22-84M12-56 22-84', stroke: P2, 'stroke-width': 4, 'stroke-linecap': 'round' }, p);
      el('circle', { cx: -22, cy: -86, r: 6, fill: '#ffe14a' }, p); el('circle', { cx: 22, cy: -86, r: 6, fill: '#ffe14a' }, p);
      el('circle', { cx: 0, cy: -26, r: 34, fill: P, stroke: P2, 'stroke-width': 5 }, p);
      eye(p, -14, -30, 9); eye(p, 14, -30, 9); eye(p, 0, -48, 7);
      el('path', { d: 'M-10-10-5-6 0-10 5-6 10-10', fill: 'none', stroke: P2, 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
    } else if (id === 'robo') {
      const G = '#a9b4cf', G2 = '#5d6787';
      el('rect', { x: -32, y: 44, width: 22, height: 28, rx: 6, fill: G2 }, p); el('rect', { x: 10, y: 44, width: 22, height: 28, rx: 6, fill: G2 }, p);
      el('rect', { x: -68, y: -10, width: 22, height: 52, rx: 11, fill: G, stroke: G2, 'stroke-width': 4 }, p);
      el('rect', { x: 46, y: -10, width: 22, height: 52, rx: 11, fill: G, stroke: G2, 'stroke-width': 4 }, p);
      el('rect', { x: -46, y: -18, width: 92, height: 66, rx: 14, fill: G, stroke: G2, 'stroke-width': 5 }, p);
      el('rect', { x: -24, y: -4, width: 48, height: 28, rx: 7, fill: G2 }, p);
      el('circle', { cx: -11, cy: 10, r: 6, fill: '#ffd84a' }, p); el('circle', { cx: 11, cy: 10, r: 6, fill: '#6fe07a' }, p);
      el('path', { d: 'M0-74V-92', stroke: G2, 'stroke-width': 5, 'stroke-linecap': 'round' }, p); el('circle', { cx: 0, cy: -96, r: 7, fill: '#ff5a5a' }, p);
      el('rect', { x: -36, y: -76, width: 72, height: 54, rx: 13, fill: G, stroke: G2, 'stroke-width': 5 }, p);
      el('rect', { x: -27, y: -64, width: 54, height: 20, rx: 10, fill: DK }, p);
      el('circle', { cx: -12, cy: -54, r: 5.5, fill: '#7fd8ff' }, p); el('circle', { cx: 12, cy: -54, r: 5.5, fill: '#7fd8ff' }, p);
      el('path', { d: 'M-14-34H14', stroke: G2, 'stroke-width': 4, 'stroke-linecap': 'round' }, p);
    } else if (id === 'slime') {
      el('path', { d: 'M-70 56Q-76-30-30-58Q0-76 30-58Q76-30 70 56Q0 70-70 56Z', fill: '#6fe07a', stroke: '#3fae5a', 'stroke-width': 5, opacity: 0.95 }, p);
      el('ellipse', { cx: -36, cy: -26, rx: 9, ry: 16, fill: '#fff', opacity: 0.5, transform: 'rotate(25 -36 -26)' }, p);
      el('circle', { cx: 34, cy: 34, r: 7, fill: '#bff7a8' }, p); el('circle', { cx: -42, cy: 38, r: 4, fill: '#bff7a8' }, p);
      eye(p, -20, -10, 11); eye(p, 20, -10, 11);
      el('path', { d: 'M-18 16Q0 32 18 16', fill: 'none', stroke: '#2e7a3a', 'stroke-width': 5, 'stroke-linecap': 'round' }, p);
    } else if (id === 'octo') {
      for (let i = 0; i < 6; i++) { const x = -50 + i * 20; el('path', { d: `M${x} 8Q${x - 14} 40 ${x + 2} 56Q${x + 14} 68 ${x + 4} 76`, fill: 'none', stroke: '#d96aa8', 'stroke-width': 13, 'stroke-linecap': 'round' }, p); }
      el('ellipse', { cx: 0, cy: -18, rx: 50, ry: 48, fill: '#f08ac0', stroke: '#b84f8c', 'stroke-width': 5 }, p);
      el('circle', { cx: 24, cy: -46, r: 7, fill: '#ffb8de' }, p); el('circle', { cx: -30, cy: -44, r: 5, fill: '#ffb8de' }, p);
      eye(p, -18, -12, 11); eye(p, 18, -12, 11);
      el('ellipse', { cx: -6, cy: 14, rx: 8, ry: 6, fill: '#b84f8c' }, p);
    } else if (id === 'horn') {
      // 角角龍：綠色細恐龍怪獸，面向左邊
      const Gn = '#4fae5a', Gd = '#2e7a3a';
      el('path', { d: 'M30 40Q80 52 90 18', fill: 'none', stroke: Gn, 'stroke-width': 18, 'stroke-linecap': 'round' }, p);
      el('path', { d: 'M34-30 58-38 44-12ZM46-6 72-4 52 14ZM46 22 70 30 48 40Z', fill: '#ffe27a', stroke: '#d0a830', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, p);
      el('ellipse', { cx: -14, cy: 66, rx: 16, ry: 9, fill: Gd }, p); el('ellipse', { cx: 24, cy: 66, rx: 16, ry: 9, fill: Gd }, p);
      el('ellipse', { cx: 8, cy: 16, rx: 42, ry: 50, fill: Gn, stroke: Gd, 'stroke-width': 5 }, p);
      el('ellipse', { cx: -6, cy: 26, rx: 24, ry: 34, fill: '#c9f0a0' }, p);
      el('path', { d: 'M-28 8-48 18', stroke: Gn, 'stroke-width': 11, 'stroke-linecap': 'round' }, p);
      el('circle', { cx: -22, cy: -38, r: 30, fill: Gn, stroke: Gd, 'stroke-width': 5 }, p);
      el('ellipse', { cx: -46, cy: -28, rx: 20, ry: 15, fill: '#5fc06a', stroke: Gd, 'stroke-width': 4 }, p);
      el('path', { d: 'M-32-64-22-100-12-64Z', fill: '#ffe27a', stroke: '#d0a830', 'stroke-width': 3, 'stroke-linejoin': 'round' }, p);
      eye(p, -26, -46, 9);
      el('circle', { cx: -58, cy: -32, r: 2.5, fill: Gd }, p);
      el('path', { d: 'M-62-18-58-12-54-18-50-12-46-18', fill: '#fff', stroke: Gd, 'stroke-width': 2, 'stroke-linejoin': 'round' }, p);
    } else if (id === 'fox') {
      // 閃閃狐：橙色狐狸，大尾，周身閃星星（面向左邊）
      const Or = '#ff9a3c', Od = '#c8641e', Cr = '#fff3e0';
      el('path', { d: 'M24 36Q96 48 88-22Q84-58 56-68Q74-26 32 6Z', fill: Or, stroke: Od, 'stroke-width': 5, 'stroke-linejoin': 'round' }, p);
      el('path', { d: 'M56-68Q80-62 88-34Q74-40 64-48Z', fill: Cr }, p);
      el('ellipse', { cx: -16, cy: 66, rx: 13, ry: 8, fill: Od }, p); el('ellipse', { cx: 20, cy: 66, rx: 13, ry: 8, fill: Od }, p);
      el('ellipse', { cx: 2, cy: 26, rx: 36, ry: 42, fill: Or, stroke: Od, 'stroke-width': 5 }, p);
      el('ellipse', { cx: -8, cy: 34, rx: 19, ry: 25, fill: Cr }, p);
      el('path', { d: 'M-40-46-48-96-12-62Z', fill: Or, stroke: Od, 'stroke-width': 5, 'stroke-linejoin': 'round' }, p);
      el('path', { d: 'M0-62 14-100 24-50Z', fill: Or, stroke: Od, 'stroke-width': 5, 'stroke-linejoin': 'round' }, p);
      el('path', { d: 'M-36-56-42-82-22-62Z', fill: '#ffc0a0' }, p); el('path', { d: 'M6-62 14-86 18-58Z', fill: '#ffc0a0' }, p);
      el('circle', { cx: -12, cy: -32, r: 34, fill: Or, stroke: Od, 'stroke-width': 5 }, p);
      el('ellipse', { cx: -32, cy: -16, rx: 20, ry: 14, fill: Cr }, p);
      el('circle', { cx: -50, cy: -20, r: 5.5, fill: DK }, p);
      eye(p, -26, -38, 8); eye(p, 2, -38, 8);
      el('path', { d: 'M-38-6Q-30 0-22-6', fill: 'none', stroke: Od, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, p);
      [[58, -92, 11], [-70, -60, 8], [84, 52, 9], [-64, 40, 7]].forEach(([x, y, r]) => el('path', { d: starD(x, y, r), fill: '#ffe14a', stroke: '#fff', 'stroke-width': 2 }, p));
    } else if (id === 'worm') {
      // 鑽地蟲：粉橙色毛毛蟲，頭戴鑽頭帽
      const Wm = '#f08f6e', Wd = '#b0583c';
      [[44, 58, 24], [22, 48, 27], [0, 26, 30]].forEach(([x, y, r]) => { el('circle', { cx: x, cy: y, r, fill: Wm, stroke: Wd, 'stroke-width': 5 }, p); el('path', { d: `M${x - r * 0.5} ${y - r * 0.4}Q${x} ${y - r * 0.75} ${x + r * 0.5} ${y - r * 0.4}`, fill: 'none', stroke: '#ffc2ad', 'stroke-width': 4, 'stroke-linecap': 'round' }, p); });
      el('path', { d: 'M-42-44 22-44-10-108Z', fill: '#c9ced8', stroke: '#7d8597', 'stroke-width': 4, 'stroke-linejoin': 'round' }, p);
      el('path', { d: 'M-34-58 14-64M-26-74 6-80M-19-90-2-93', stroke: '#7d8597', 'stroke-width': 4, 'stroke-linecap': 'round' }, p);
      el('circle', { cx: -10, cy: -16, r: 38, fill: Wm, stroke: Wd, 'stroke-width': 5 }, p);
      eye(p, -24, -20, 9); eye(p, 4, -20, 9);
      el('circle', { cx: -34, cy: 2, r: 6, fill: '#ffb3a0' }, p); el('circle', { cx: 14, cy: 2, r: 6, fill: '#ffb3a0' }, p);
      el('path', { d: 'M-20 6Q-10 16 0 6', fill: 'none', stroke: Wd, 'stroke-width': 4, 'stroke-linecap': 'round' }, p);
    } else if (id === 'bubble') {
      // 泡泡怪：藍色軟糖身，O 形嘴，頭頂天線吊住粒泡泡
      const Bl = '#7fd0ff', Bd = '#3f8fd0';
      el('path', { d: 'M0-62Q8-84 22-90', fill: 'none', stroke: Bd, 'stroke-width': 5, 'stroke-linecap': 'round' }, p);
      el('circle', { cx: 28, cy: -98, r: 13, fill: '#e8f7ff', 'fill-opacity': 0.5, stroke: '#fff', 'stroke-width': 3 }, p);
      el('path', { d: 'M-64 40Q-74-38 0-64Q74-38 64 40Q60 68 0 68Q-60 68-64 40Z', fill: Bl, stroke: Bd, 'stroke-width': 5 }, p);
      el('ellipse', { cx: -36, cy: -26, rx: 8, ry: 15, fill: '#fff', opacity: 0.45, transform: 'rotate(25 -36 -26)' }, p);
      eye(p, -22, -14, 12); eye(p, 22, -14, 12);
      el('circle', { cx: -40, cy: 12, r: 7, fill: '#ffb3d0' }, p); el('circle', { cx: 40, cy: 12, r: 7, fill: '#ffb3d0' }, p);
      el('ellipse', { cx: 0, cy: 24, rx: 11, ry: 13, fill: '#2a5f9e' }, p);
      [[-74, -54, 11], [76, -40, 8], [-82, 6, 6]].forEach(([x, y, r]) => el('circle', { cx: x, cy: y, r, fill: '#e8f7ff', 'fill-opacity': 0.35, stroke: '#fff', 'stroke-width': 3 }, p));
    } else if (id === 'frost') {
      // 雪雪獸：白色毛毛雪怪，藍面，兩隻冰角
      const fur = [[-44, 18, 30], [44, 18, 30], [-32, 52, 28], [32, 52, 28], [0, 60, 30], [0, 0, 58]];
      el('path', { d: 'M-34-40-52-88-18-54Z', fill: '#cdeeff', stroke: '#7fbfe8', 'stroke-width': 4, 'stroke-linejoin': 'round' }, p);
      el('path', { d: 'M34-40 52-88 18-54Z', fill: '#cdeeff', stroke: '#7fbfe8', 'stroke-width': 4, 'stroke-linejoin': 'round' }, p);
      fur.forEach(([x, y, r]) => el('circle', { cx: x, cy: y, r: r + 4, fill: '#a9c2e6' }, p));
      fur.forEach(([x, y, r]) => el('circle', { cx: x, cy: y, r, fill: '#f4f8ff' }, p));
      el('ellipse', { cx: 0, cy: -6, rx: 34, ry: 28, fill: '#9fd4ff' }, p);
      eye(p, -14, -10, 8); eye(p, 14, -10, 8);
      el('path', { d: 'M-8 8Q0 14 8 8', fill: 'none', stroke: '#3f6fa0', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, p);
      el('path', { d: 'M0 30V62M-14 38 14 54M-14 54 14 38', stroke: '#9fd4ff', 'stroke-width': 4, 'stroke-linecap': 'round' }, p);
    }
  }
  function spawnTarget(foe) {
    foe = foe || pick(FOES.filter((f) => !f.beh)) || FOES[0];
    const g = stage.tg;
    g.innerHTML = '';
    g.setAttribute('transform', `translate(${T[0]} ${T[1]})`);
    stage.foe = foe; stage.clones = null; stage.shield = null;
    const inner = el('g', { class: 'bm-tgt-in' }, g);
    const body = el('g', {}, inner);
    foeArt(foe.id, body);
    if (foe.beh === 'block') {
      const sh = el('g', {}, inner);
      el('circle', { r: 104, fill: foe.shield, opacity: 0.22 }, sh);
      el('circle', { r: 104, fill: 'none', stroke: foe.shield, 'stroke-width': 7, opacity: 0.9 }, sh);
      el('path', { d: 'M-60-60Q-80-30-74 0', fill: 'none', stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.7 }, sh);
      stage.shield = sh;
    }
    return tw(350, (k) => inner.setAttribute('transform', `scale(${ease(k)})`));
  }
  // 第一招打中特別敵人：擋 / 分身 / 反擊
  async function absorb(foe) {
    const inner = stage.tg.querySelector('.bm-tgt-in');
    if (foe.beh === 'block' && stage.shield) {
      Sound.sfx.clash();
      const sh = stage.shield;
      el('path', { d: 'M-20-100-4-40-30 0 6 40-10 100M-4-40 40-60M-30 0-90 10M6 40 70 50', fill: 'none', stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, sh);
      await tw(300, (k) => inner.setAttribute('transform', `translate(${Math.sin(k * 40) * 8 * (1 - k)} 0)`));
      Sound.sfx.pop();
      const shards = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 6.28; return { e: el('path', { d: 'M0-14 12 8-10 10Z', fill: foe.shield, opacity: 0.8 }, stage.tg), a }; });
      sh.remove(); stage.shield = null;
      await tw(500, (k) => shards.forEach((x) => { const d = 100 + k * 90; x.e.setAttribute('transform', `translate(${Math.cos(x.a) * d} ${Math.sin(x.a) * d}) rotate(${k * 300})`); x.e.setAttribute('opacity', 0.8 * (1 - k)); }));
      shards.forEach((x) => x.e.remove());
    } else if (foe.beh === 'clone') {
      Sound.sfx.whoosh();
      await tw(260, (k) => inner.setAttribute('transform', `translate(${Math.sin(k * 30) * 10} 0)`));
      const spots = [[-170, -120], [-160, 130]];
      const cl = spots.map(([x, y]) => { const c = inner.cloneNode(true); c.removeAttribute('transform'); const w = el('g', { opacity: 0 }, stage.tg); w.appendChild(c); w.dataset.x = x; w.dataset.y = y; return w; });
      Sound.sfx.boing();
      await tw(450, (k) => cl.forEach((w) => { const e = ease(k); w.setAttribute('transform', `translate(${w.dataset.x * e} ${w.dataset.y * e})`); w.setAttribute('opacity', 0.35 + 0.65 * e); }));
      stage.clones = cl;
    } else if (foe.beh === 'counter') {
      await tw(320, (k) => inner.setAttribute('transform', `rotate(${Math.sin(k * 30) * 10 * (1 - k)})`));
      const v = say(['bm_counter']);
      await counterShot(foe);
      await v;
    } else if (foe.beh === 'play') {
      await PLAY[foe.id].react(inner);
    }
  }

  // ---------- 互動反擊（v28）：Luca 要郁手（篤 / 抹）；冇得輸，太耐冇郁就自動幫手完成 ----------
  const inner0 = () => stage.tg.querySelector('.bm-tgt-in');
  const place = (inner, x, y, s, o) => { inner.setAttribute('transform', `translate(${x - T[0]} ${y - T[1]}) scale(${s})`); if (o != null) inner.setAttribute('opacity', o); };
  const hitC = (parent, x, y, r) => el('circle', { cx: x, cy: y, r, fill: '#fff', 'fill-opacity': 0 }, parent);
  function svgPt(e) { const q = fx.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; const r = q.matrixTransform(fx.getScreenCTM().inverse()); return [r.x, r.y]; }
  function puff(x, y, cols, n) {
    n = n || 8;
    const ps = Array.from({ length: n }, (_, i) => ({ e: el('path', { d: starD(0, 0, rnd(7, 13)), fill: pick(cols) }, stage.front), a: (i / n) * 6.28 + rnd(-0.2, 0.2), d: rnd(45, 95) }));
    return tw(420, (k) => ps.forEach((q) => { q.e.setAttribute('transform', `translate(${x + Math.cos(q.a) * q.d * k} ${y + Math.sin(q.a) * q.d * k}) rotate(${k * 180})`); q.e.setAttribute('opacity', 1 - k); })).then(() => ps.forEach((q) => q.e.remove()));
  }
  // 暈暈地：頭頂三粒星轉圈
  function dizzy(inner) {
    const g = el('g', { transform: 'translate(0 -108)' }, inner);
    const s = el('g', { class: 'bm-dizzy' }, g);
    [0, 2.1, 4.2].forEach((a) => el('path', { d: starD(Math.cos(a) * 38, Math.sin(a) * 12, 11), fill: '#ffe14a', stroke: '#fff', 'stroke-width': 2 }, s));
  }
  let dbgKit = null;
  function interact(foe) {
    return new Promise((res) => {
      const offs = []; let over = false;
      const kit = {
        solve: null,
        on(n, ev, fn) { n.addEventListener(ev, fn); offs.push(() => n.removeEventListener(ev, fn)); },
        done() { if (over) return; over = true; clearTimeout(t); disarmIdle(); offs.forEach((f) => f()); dbgKit = null; res(); }
      };
      const t = setTimeout(() => { if (over) return; if (kit.solve) kit.solve(); else kit.done(); }, FAST ? 500 : 45000);
      dbgKit = kit;
      say(['bm_t_' + foe.id]);
      armIdle(() => say(['bm_t_' + foe.id]), 11000);
      PLAY[foe.id].run(kit);
    });
  }
  const PLAY = {
    // 墨墨章魚：噴墨蓋住個 mon → 用手指抹走
    octo: {
      react: (inner) => { Sound.sfx.bubble(); return tw(320, (k) => inner.setAttribute('transform', `scale(${1 + Math.sin(k * Math.PI) * 0.15})`)); },
      async run(kit) {
        const spots = [[230, 300], [430, 150], [570, 330], [700, 120], [910, 150], [400, 400], [930, 400]];
        const blobs = spots.map(([x, y]) => {
          const g = el('g', { transform: `translate(${T[0] - 40} ${T[1] + 10}) scale(.15)`, opacity: 0.95 }, stage.front);
          el('circle', { r: 66, fill: '#3a2466' }, g);
          for (let i = 0; i < 6; i++) { const a = i * 1.05 + rnd(-0.3, 0.3), d = rnd(55, 78); el('circle', { cx: Math.cos(a) * d, cy: Math.sin(a) * d, r: rnd(14, 26), fill: '#3a2466' }, g); }
          el('circle', { cx: -22, cy: -24, r: 13, fill: '#7a5ab8', opacity: 0.55 }, g);
          return { g, x, y, life: 1 };
        });
        kit.solve = () => { blobs.forEach((b) => b.g.remove()); kit.done(); };
        Sound.sfx.whoosh();
        await tw(450, (k) => blobs.forEach((b) => { const e = ease(k); b.g.setAttribute('transform', `translate(${lerp(T[0] - 40, b.x, e)} ${lerp(T[1] + 10, b.y, e) - Math.sin(k * Math.PI) * 60}) scale(${lerp(0.15, 1, e)})`); }));
        Sound.sfx.thump();
        let down = false, last = 0;
        const rub = (e, amt) => {
          const [x, y] = svgPt(e);
          blobs.forEach((b) => {
            if (b.life <= 0 || Math.hypot(x - b.x, y - b.y) > 105) return;
            b.life -= amt;
            b.g.setAttribute('opacity', Math.max(0, b.life) * 0.95);
            b.g.setAttribute('transform', `translate(${b.x} ${b.y}) scale(${0.55 + 0.45 * Math.max(0, b.life)})`);
            if (b.life <= 0) {
              Sound.sfx.pop(); b.g.remove(); puff(b.x, b.y, ['#ffe14a', '#fff', '#b79af0'], 6);
              if (blobs.every((q) => q.life <= 0)) wait(250).then(kit.done);
            } else if (performance.now() - last > 150) { last = performance.now(); Sound.sfx.soft(); }
          });
        };
        kit.on(fx, 'pointerdown', (e) => { down = true; rub(e, 0.3); });
        kit.on(fx, 'pointermove', (e) => { if (down) rub(e, 0.08); });
        kit.on(window, 'pointerup', () => { down = false; });
        kit.on(window, 'pointercancel', () => { down = false; });
      }
    },
    // 閃閃狐：瞬間轉移，周圍出現；篤中三次就暈暈地返原位
    fox: {
      async react(inner) {
        Sound.sfx.boing();
        await tw(260, (k) => inner.setAttribute('transform', `rotate(${Math.sin(k * 30) * 12 * (1 - k)})`));
        puff(T[0], T[1], ['#ffe14a', '#fff', '#ff9a3c'], 10);
        await tw(200, (k) => place(inner, T[0], T[1], 1 - k));
      },
      run(kit) {
        const inner = inner0();
        const spots = [[520, 140], [660, 340], [880, 130], [560, 300], [930, 330], [720, 170]];
        let left = 3, cur = null, busy = true;
        hitC(inner, 0, 0, 100);
        const end = async () => {
          busy = true; Sound.sfx.whoosh();
          await tw(320, (k) => place(inner, T[0], T[1], ease(k)));
          dizzy(inner); kit.done();
        };
        const show = async () => {
          cur = pick(spots.filter((q) => q !== cur));
          Sound.sfx.whoosh();
          await tw(220, (k) => place(inner, cur[0], cur[1], 0.75 * ease(k)));
          busy = false;
        };
        kit.on(inner, 'pointerdown', async () => {
          if (busy) return;
          busy = true;
          Sound.sfx.pop(); puff(cur[0], cur[1], ['#ffe14a', '#fff', '#ff9a3c'], 8);
          await tw(180, (k) => place(inner, cur[0], cur[1], 0.75 * (1 - k)));
          if (--left > 0) show(); else end();
        });
        kit.solve = end;
        show();
      }
    },
    // 鑽地蟲：鑽落地底，三堆泥；郁郁下嗰堆就篤佢（兩次）
    worm: {
      async react(inner) {
        Sound.sfx.thump();
        puff(T[0], T[1] + 60, ['#9a6a44', '#6e4a2e', '#c99a6a'], 10);
        await tw(450, (k) => place(inner, T[0], T[1] + k * 150, 1 - k * 0.7, 1 - k));
        place(inner, T[0], T[1], 0, 1);
      },
      async run(kit) {
        const inner = inner0();
        const ms = [[540, 410], [710, 410], [880, 410]].map(([x, y]) => {
          const g = el('g', { transform: `translate(${x} ${y}) scale(0)` }, stage.back);
          el('ellipse', { cx: 0, cy: 14, rx: 64, ry: 16, fill: '#4a2f1c' }, g);
          const m = el('g', {}, g);
          el('path', { d: 'M-60 14Q-44-38 0-42Q44-38 60 14Z', fill: '#9a6a44', stroke: '#6e4a2e', 'stroke-width': 5, 'stroke-linejoin': 'round' }, m);
          el('circle', { cx: -22, cy: -8, r: 6, fill: '#c99a6a' }, m); el('circle', { cx: 18, cy: -20, r: 5, fill: '#c99a6a' }, m); el('circle', { cx: 32, cy: 2, r: 4, fill: '#6e4a2e' }, m);
          hitC(g, 0, -8, 76);
          return { g, m, x, y };
        });
        let round = 0, want = -1, busy = true;
        const end = async (h) => {
          busy = true; ms.forEach((q) => q.m.classList.remove('bm-wig'));
          h = h || ms[1];
          Sound.sfx.whoosh();
          await tw(450, (k) => place(inner, lerp(h.x, T[0], k), lerp(h.y - 80, T[1], k) - Math.sin(k * Math.PI) * 90, lerp(0.7, 1, k), 1));
          await tw(250, (k) => ms.forEach((q) => q.g.setAttribute('transform', `translate(${q.x} ${q.y}) scale(${1 - k})`)));
          ms.forEach((q) => q.g.remove());
          dizzy(inner); kit.done();
        };
        kit.solve = () => end();
        const next = () => { want = pick([0, 1, 2].filter((i) => i !== want)); ms[want].m.classList.add('bm-wig'); Sound.sfx.thump(); busy = false; };
        ms.forEach((h, i) => kit.on(h.g, 'pointerdown', async () => {
          if (busy) return;
          if (i !== want) { Sound.sfx.soft(); await tw(260, (k) => h.m.setAttribute('transform', `rotate(${Math.sin(k * 30) * 5 * (1 - k)})`)); return; }
          busy = true; h.m.classList.remove('bm-wig'); Sound.sfx.boing();
          puff(h.x, h.y - 20, ['#9a6a44', '#c99a6a', '#ffe14a'], 8);
          await tw(300, (k) => place(inner, h.x, h.y - 80 * ease(k), 0.7 * ease(k), 1));
          await wait(400);
          if (++round < 2) { Sound.sfx.whoosh(); await tw(260, (k) => place(inner, h.x, h.y - 80 * (1 - k), 0.7 * (1 - k))); next(); }
          else end(h);
        }));
        await tw(300, (k) => ms.forEach((q) => q.g.setAttribute('transform', `translate(${q.x} ${q.y}) scale(${ease(k)})`)));
        next();
      }
    },
    // 泡泡怪：吹七粒泡泡 → 篤爆晒
    bubble: {
      react: (inner) => { Sound.sfx.bubble(); return tw(350, (k) => inner.setAttribute('transform', `scale(${1 + Math.sin(k * Math.PI) * 0.18})`)); },
      async run(kit) {
        const spots = [[470, 130], [610, 80], [950, 110], [470, 330], [620, 230], [660, 400], [950, 400]];
        const from = [T[0] - 10, T[1] + 20];
        let left = spots.length;
        const bs = spots.map(([x, y], i) => {
          const g = el('g', { transform: `translate(${from[0]} ${from[1]}) scale(.1)` }, stage.front);
          const b = el('g', { class: 'bm-bob', style: `animation-delay:${(i * 0.23).toFixed(2)}s` }, g);
          const r = rnd(40, 50);
          el('circle', { r, fill: '#bfe9ff', 'fill-opacity': 0.3, stroke: '#fff', 'stroke-width': 4 }, b);
          el('path', { d: `M${-r * 0.55} ${-r * 0.2}A${r * 0.6} ${r * 0.6} 0 0 1 ${-r * 0.15} ${-r * 0.6}`, fill: 'none', stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.85 }, b);
          hitC(b, 0, 0, r + 16);
          return { g, x, y, r, gone: false };
        });
        kit.solve = () => { bs.forEach((q) => q.g.remove()); kit.done(); };
        await Promise.all(bs.map((q, i) => wait(i * 90).then(() => { Sound.sfx.bubble(); return tw(420, (k) => { const e = ease(k); q.g.setAttribute('transform', `translate(${lerp(from[0], q.x, e)} ${lerp(from[1], q.y, e) - Math.sin(k * Math.PI) * 40}) scale(${lerp(0.1, 1, e)})`); }); })));
        bs.forEach((q) => kit.on(q.g, 'pointerdown', async () => {
          if (q.gone) return;
          q.gone = true; Sound.sfx.bubble(); Sound.sfx.pop();
          const ring = el('circle', { cx: q.x, cy: q.y, r: q.r, fill: 'none', stroke: '#fff', 'stroke-width': 5 }, stage.front);
          q.g.remove();
          puff(q.x, q.y, ['#bfe9ff', '#fff', '#8fe3ff'], 6);
          tw(260, (k) => { ring.setAttribute('r', q.r * (1 + k * 0.6)); ring.setAttribute('opacity', 1 - k); }).then(() => ring.remove());
          if (--left === 0) { await wait(300); kit.done(); }
        }));
      }
    },
    // 雪雪獸：射雪花凍住光之巨人 → 篤五下打爛塊冰
    frost: {
      react: (inner) => tw(300, (k) => inner.setAttribute('transform', `rotate(${Math.sin(k * 30) * 10 * (1 - k)})`)),
      async run(kit) {
        const C = [215, 350];
        const flake = el('g', {}, stage.front);
        el('circle', { r: 30, fill: '#bfe6ff', opacity: 0.35 }, flake);
        el('path', { d: 'M0-24V24M-21-12 21 12M-21 12 21-12', stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round' }, flake);
        Sound.sfx.whoosh();
        await fly(flake, [T[0] - 50, T[1] - 10], C, 650, 60, 540, 1.4);
        flake.remove();
        Sound.sfx.clash(); pose('');
        const ice = el('g', { transform: `translate(${C[0]} ${C[1]}) scale(0)` }, stage.front);
        const body = el('g', { transform: `translate(${-C[0]} ${-C[1]})` }, ice);
        el('rect', { x: 72, y: 168, width: 286, height: 360, rx: 34, fill: '#bfe6ff', opacity: 0.62, stroke: '#fff', 'stroke-width': 7 }, body);
        el('path', { d: 'M104 214 140 194M100 254 170 208M318 474 338 444', stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.8 }, body);
        const cracks = el('g', {}, body);
        const CR = ['M215 176 200 260 232 300', 'M76 330 170 350 200 400', 'M354 250 282 300 262 362', 'M150 524 190 444 240 452', 'M330 520 292 420 302 380'];
        const NEED = CR.length;
        let hits = 0, smashed = false;
        const smash = async () => {
          if (smashed) return;
          smashed = true; hits = NEED;
          Sound.sfx.pop(); Sound.sfx.hatch();
          const sh = Array.from({ length: 14 }, (_, i) => ({ e: el('path', { d: 'M0-16 14 8-12 12Z', fill: '#bfe6ff', stroke: '#fff', 'stroke-width': 2 }, stage.front), a: (i / 14) * 6.28, d: rnd(120, 220) }));
          ice.remove();
          await tw(550, (k) => sh.forEach((q) => { q.e.setAttribute('transform', `translate(${C[0] + Math.cos(q.a) * q.d * k} ${C[1] + Math.sin(q.a) * q.d * k}) rotate(${k * 360})`); q.e.setAttribute('opacity', 1 - k); }));
          sh.forEach((q) => q.e.remove());
          pose('cheer'); kit.done();
        };
        kit.solve = smash;
        await tw(300, (k) => ice.setAttribute('transform', `translate(${C[0]} ${C[1]}) scale(${ease(k)})`));
        kit.on(ice, 'pointerdown', () => {
          if (hits >= NEED) return;
          el('path', { d: CR[hits], fill: 'none', stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cracks);
          hits++; Sound.sfx.clash();
          if (hits >= NEED) smash();
          else tw(200, (k) => ice.setAttribute('transform', `translate(${C[0] + Math.sin(k * 40) * 8 * (1 - k)} ${C[1]})`));
        });
      }
    }
  };
  // 敵人反擊 → 光之盾自動擋住（冇扣嘢）
  async function counterShot(foe) {
    Sound.sfx[foe.id === 'octo' ? 'bubble' : 'roar']();
    const B = [O[0] + 90, O[1] - 20];
    pose('push');
    const sh = el('g', { transform: `translate(${B[0]} ${B[1]}) scale(0)` }, stage.front);
    el('path', { d: 'M0-130 56-66V66L0 130-56 66V-66Z', fill: '#8fe3ff', opacity: 0.35 }, sh);
    el('path', { d: 'M0-130 56-66V66L0 130-56 66V-66Z', fill: 'none', stroke: '#fff', 'stroke-width': 7, 'stroke-linejoin': 'round' }, sh);
    el('path', { d: 'M0-96 36-52V52L0 96-36 52V-52Z', fill: 'none', stroke: '#8fe3ff', 'stroke-width': 4, 'stroke-linejoin': 'round' }, sh);
    const ball = el('g', {}, stage.front);
    el('circle', { r: 26, fill: foe.shot[0], opacity: 0.5 }, ball); el('circle', { r: 17, fill: foe.shot[0] }, ball); el('circle', { cx: -5, cy: -5, r: 7, fill: foe.shot[1] }, ball);
    const from = foe.id === 'horn' ? [T[0] - 60, T[1] - 30] : [T[0] - 20, T[1] + 10];
    await Promise.all([
      tw(260, (k) => sh.setAttribute('transform', `translate(${B[0]} ${B[1]}) scale(${ease(k)})`)),
      fly(ball, from, [B[0] + 40, B[1] + 10], 700, 70, 360, 1)
    ]);
    ball.remove();
    Sound.sfx.clash(); Sound.sfx.pop();
    const P = [B[0] + 40, B[1] + 10];
    const dots = Array.from({ length: 9 }, (_, i) => { const a = (i / 8 - 0.5) * 2.6; return { e: el('circle', { r: rnd(5, 10), fill: i % 2 ? foe.shot[0] : foe.shot[1] }, stage.front), a }; });
    await tw(450, (k) => {
      dots.forEach((d) => { const r = 20 + k * 80; d.e.setAttribute('cx', P[0] + Math.cos(d.a) * r); d.e.setAttribute('cy', P[1] + Math.sin(d.a) * r); d.e.setAttribute('opacity', 1 - k); });
      sh.setAttribute('opacity', 1 - Math.max(0, k - 0.5) * 2);
    });
    dots.forEach((d) => d.e.remove()); sh.remove();
    pose('');
  }
  function burst(n, cols) {
    Sound.sfx.pop(); Sound.sfx.hatch();
    const inner = stage.tg.querySelector('.bm-tgt-in'), away = !!(stage.foe && stage.foe.beh), clones = stage.clones || [];
    const parts = Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + rnd(-0.2, 0.2), d = rnd(70, 190);
      return { e: el('path', { d: 'M0-9 2.6-2.8 9-2.5 4 1.6 5.6 8 0 4.5-5.6 8-4 1.6-9-2.5-2.6-2.8Z', fill: pick(cols) }, stage.front), dx: Math.cos(a) * d, dy: Math.sin(a) * d, s: rnd(0.9, 2) };
    });
    if (away) Sound.sfx.whoosh();
    return tw(away ? 900 : 650, (k) => {
      const e = 1 - Math.pow(1 - k, 2);
      if (inner) {
        // 特別敵人：轉圈圈飛返太空（唔係死）
        if (away) inner.setAttribute('transform', `translate(${e * 240} ${-e * 460}) rotate(${e * 540}) scale(${1 - e * 0.85})`);
        else { inner.setAttribute('transform', `scale(${1 + e * 0.6})`); inner.setAttribute('opacity', 1 - e); }
      }
      clones.forEach((w) => w.setAttribute('opacity', 1 - e));
      parts.forEach((p) => { p.e.setAttribute('transform', `translate(${T[0] + p.dx * e} ${T[1] + p.dy * e}) scale(${p.s * (1 - k * 0.5)}) rotate(${k * 200})`); p.e.setAttribute('opacity', 1 - k * k); });
    }).then(() => { parts.forEach((p) => p.e.remove()); stage.tg.innerHTML = ''; stage.clones = null; });
  }
  // 一條光線：由 a 射去 b
  async function ray(a, b, w, c, ms, parent) {
    const g = el('g', {}, parent || stage.front);
    const glow = el('line', { x1: a[0], y1: a[1], x2: a[0], y2: a[1], stroke: c[0], 'stroke-width': w * 1.9, 'stroke-linecap': 'round', opacity: 0.45 }, g);
    const mid = el('line', { x1: a[0], y1: a[1], x2: a[0], y2: a[1], stroke: c[0], 'stroke-width': w, 'stroke-linecap': 'round' }, g);
    const core = el('line', { x1: a[0], y1: a[1], x2: a[0], y2: a[1], stroke: c[1], 'stroke-width': w * 0.42, 'stroke-linecap': 'round' }, g);
    const set = (k) => [glow, mid, core].forEach((l) => { l.setAttribute('x2', lerp(a[0], b[0], k)); l.setAttribute('y2', lerp(a[1], b[1], k)); });
    await tw(220, (k) => set(ease(k)));
    return { g, hold: () => tw(ms || 420, (k) => { glow.setAttribute('stroke-width', w * (1.9 + Math.sin(k * 40) * 0.35)); }), fade: () => tw(220, (k) => g.setAttribute('opacity', 1 - k)).then(() => g.remove()) };
  }
  // 一粒嘢由 a 飛去 b（arc = 拋物線高度）
  function fly(node, a, b, ms, arc, spin, scaleTo) {
    return tw(ms, (k) => {
      const e = ease(k), x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e) - Math.sin(e * Math.PI) * (arc || 0);
      node.setAttribute('transform', `translate(${x} ${y}) rotate(${(spin || 0) * k}) scale(${lerp(1, scaleTo || 1, e)})`);
    });
  }
  const flash = (c, o) => { const r = el('rect', { x: -200, y: -200, width: 1400, height: 960, fill: c, opacity: o }, stage.front); return tw(260, (k) => r.setAttribute('opacity', o * (1 - k))).then(() => r.remove()); };

  const FX = {
    async beam(L, c, hit) { pose('aim'); Sound.sfx.beam(); const r = await ray(O, T, 18 + 10 * L, c, 0); hit(); await r.hold(); await r.fade(); },
    async orb(L, c, hit) {
      pose('aim'); Sound.sfx.whoosh();
      const g = el('g', {}, stage.front);
      el('circle', { r: 26 + 9 * L, fill: c[0], opacity: 0.4 }, g); el('circle', { r: 15 + 7 * L, fill: c[0] }, g); el('circle', { cx: -5, cy: -5, r: 6 + 2 * L, fill: c[1] }, g);
      await fly(g, O, T, 620, 90, 0, 1.3); g.remove(); hit();
    },
    async disc(L, c, hit) {
      pose('throw'); Sound.sfx.saber();
      const g = el('g', {}, stage.front);
      el('ellipse', { rx: 34 + 12 * L, ry: 12 + 3 * L, fill: 'none', stroke: c[0], 'stroke-width': 8 }, g); el('ellipse', { rx: 14 + 5 * L, ry: 5 + L, fill: c[1] }, g);
      await fly(g, O, T, 560, -40, 1080, 1.2); g.remove(); hit();
    },
    async cross(L, c, hit) {
      pose('up'); Sound.sfx.zap();
      const v = el('rect', { x: O[0] - 12, y: O[1] - 110, width: 24, height: 220, rx: 12, fill: c[0], opacity: 0 }, stage.front);
      await tw(260, (k) => v.setAttribute('opacity', k));
      pose('aim'); Sound.sfx.beam();
      const r = await ray(O, T, 24 + 12 * L, c, 0); hit();
      const rings = [0, 1, 2].map(() => el('circle', { r: 10, fill: 'none', stroke: c[1], 'stroke-width': 5 }, stage.front));
      await Promise.all([r.hold(), tw(500, (k) => rings.forEach((ri, i) => { const q = (k + i / 3) % 1; ri.setAttribute('cx', lerp(O[0], T[0], q)); ri.setAttribute('cy', lerp(O[1], T[1], q)); ri.setAttribute('r', 14 + q * (20 + 8 * L)); }))]);
      rings.forEach((x) => x.remove()); v.remove(); await r.fade();
    },
    async fire(L, c, hit) {
      pose('throw'); Sound.sfx.roar();
      const tail = Array.from({ length: 6 }, (_, i) => el('circle', { r: (20 + 7 * L) * (1 - i * 0.13), fill: i % 2 ? c[1] : c[0], opacity: 0.85 - i * 0.12 }, stage.front));
      await tw(640, (k) => tail.forEach((t, i) => { const q = Math.max(0, ease(k) - i * 0.045); t.setAttribute('cx', lerp(O[0], T[0], q)); t.setAttribute('cy', lerp(O[1], T[1], q) - Math.sin(q * Math.PI) * 60 + Math.sin(k * 30 + i) * 4); }));
      tail.forEach((t) => t.remove()); hit();
    },
    async wave(L, c, hit) {
      pose('push'); Sound.sfx.thump();
      const n = 3 + L, arcs = Array.from({ length: n }, () => el('path', { d: `M0-${50 + 14 * L}Q${36 + 6 * L} 0 0 ${50 + 14 * L}`, fill: 'none', stroke: c[0], 'stroke-width': 9, 'stroke-linecap': 'round' }, stage.front));
      let done = false;
      await tw(760, (k) => arcs.forEach((a, i) => { const q = Math.min(1, Math.max(0, k * 1.5 - i * 0.12)); a.setAttribute('transform', `translate(${lerp(O[0], T[0], q)} ${lerp(O[1], T[1], q)})`); a.setAttribute('opacity', q > 0 && q < 1 ? 1 : 0); if (q >= 1 && !done) { done = true; hit(); } }));
      arcs.forEach((a) => a.remove()); if (!done) hit();
    },
    async pillar(L, c, hit) {
      pose('stomp'); Sound.sfx.thump(); await wait(220); Sound.sfx.roar();
      const w = 50 + 26 * L;
      const a = el('rect', { x: T[0] - w / 2, y: 560, width: w, height: 0, rx: w / 2, fill: c[0], opacity: 0.9 }, stage.back);
      const b = el('rect', { x: T[0] - w / 5, y: 560, width: w / 2.5, height: 0, rx: w / 5, fill: c[1] }, stage.back);
      await tw(300, (k) => [a, b].forEach((r) => { const h = ease(k) * 560; r.setAttribute('y', 560 - h); r.setAttribute('height', h); }));
      hit();
      await tw(520, (k) => a.setAttribute('opacity', 0.9 - k * 0.2 + Math.sin(k * 30) * 0.1));
      await tw(220, (k) => [a, b].forEach((r) => r.setAttribute('opacity', 1 - k))); a.remove(); b.remove();
    },
    async sun(L, c, hit) {
      pose('up'); Sound.sfx.dance && Sound.sfx.zap();
      const C = [O[0] - 120, 96], R = 44 + 16 * L;
      const g = el('g', { transform: `translate(${C[0]} ${C[1]})` }, stage.front);
      const halo = el('circle', { r: 1, fill: c[0], opacity: 0.4 }, g), ball = el('circle', { r: 1, fill: c[0] }, g), core = el('circle', { r: 1, fill: c[1] }, g);
      await tw(620, (k) => { halo.setAttribute('r', R * 1.5 * ease(k)); ball.setAttribute('r', R * ease(k)); core.setAttribute('r', R * 0.5 * ease(k)); });
      pose('aim'); Sound.sfx.beam();
      const r = await ray(C, T, 26 + 14 * L, c, 0); hit(); await r.hold(); await Promise.all([r.fade(), tw(220, (k) => g.setAttribute('opacity', 1 - k))]); g.remove();
    },
    async ice(L, c, hit) {
      pose('aim'); Sound.sfx.beam();
      const r = await ray(O, T, 12 + 8 * L, c, 0);
      const fl = Array.from({ length: 5 + 3 * L }, () => { const a = rnd(0, 6.28), d = rnd(30, 70 + 20 * L); return el('path', { d: 'M0-12V12M-10-6 10 6M10-6-10 6', stroke: c[1], 'stroke-width': 3.5, 'stroke-linecap': 'round', transform: `translate(${T[0] + Math.cos(a) * d} ${T[1] + Math.sin(a) * d}) scale(0)` }, stage.front); });
      await tw(420, (k) => fl.forEach((f) => f.setAttribute('transform', f.getAttribute('transform').replace(/scale\([^)]*\)/, `scale(${ease(k) * (1 + L * 0.2)})`))));
      hit(); await r.fade(); await tw(300, (k) => fl.forEach((f) => f.setAttribute('opacity', 1 - k))); fl.forEach((f) => f.remove());
    },
    async bolt(L, c, hit) {
      pose('up');
      for (let n = 0; n < L; n++) {
        Sound.sfx.clash();
        let x = T[0] + rnd(-80, 80), y = -10; const pts = [[x, y]];
        while (y < T[1] - 40) { y += rnd(40, 70); x += rnd(-60, 60); pts.push([x, y]); }
        pts.push(T);
        const a = el('path', { d: dAttr(pts), fill: 'none', stroke: c[0], 'stroke-width': 16, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: 0.6 }, stage.front);
        const b = el('path', { d: dAttr(pts), fill: 'none', stroke: c[1], 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, stage.front);
        flash('#fff', 0.5);
        await tw(200, (k) => [a, b].forEach((p) => p.setAttribute('opacity', 1 - k * 0.7)));
        a.remove(); b.remove(); await wait(60);
      }
      hit();
    },
    async wind(L, c, hit) {
      pose('spin'); Sound.sfx.whoosh();
      const g = el('g', {}, stage.front);
      const rs = Array.from({ length: 6 }, (_, i) => el('ellipse', { cy: 60 - i * 26, rx: 16 + i * (8 + 3 * L), ry: 9, fill: 'none', stroke: i % 2 ? c[1] : c[0], 'stroke-width': 7, opacity: 0.9 }, g));
      await tw(900, (k) => { g.setAttribute('transform', `translate(${lerp(O[0] + 40, T[0], ease(k))} ${T[1] + 20})`); rs.forEach((r, i) => r.setAttribute('cx', Math.sin(k * 26 + i * 0.9) * (6 + i * 3))); });
      hit(); await tw(300, (k) => g.setAttribute('opacity', 1 - k)); g.remove();
    },
    async rain(L, c, hit) {
      pose('up'); Sound.sfx.bubble();
      const n = 5 + 3 * L;
      const ms = Array.from({ length: n }, (_, i) => ({ g: el('g', { opacity: 0 }, stage.front), from: [T[0] - 420 + rnd(-140, 180), -40], to: [T[0] + rnd(-70, 70), T[1] + rnd(-50, 50)], d: i / n * 0.55 }));
      ms.forEach((m) => { el('path', { d: 'M0 0-46-46', stroke: c[0], 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.7 }, m.g); el('path', { d: 'M0-11 3.2-3.4 11-3 5 2 7 10 0 5.6-7 10-5 2-11-3-3.2-3.4Z', fill: c[1] }, m.g); });
      let done = false;
      await tw(1000, (k) => ms.forEach((m) => { const q = Math.min(1, Math.max(0, (k - m.d) / 0.42)); m.g.setAttribute('opacity', q > 0 && q < 1 ? 1 : 0); m.g.setAttribute('transform', `translate(${lerp(m.from[0], m.to[0], q)} ${lerp(m.from[1], m.to[1], q)})`); if (q >= 1 && !done) { done = true; Sound.sfx.pop(); hit(); } }));
      ms.forEach((m) => m.g.remove()); if (!done) hit();
    },
    async gold(L, c, hit) {
      setHeroType('gold'); pose('up'); Sound.sfx.hatch(); await flash('#fff3a8', 0.7);
      pose('aim'); Sound.sfx.beam();
      const cols = ['#ff5a5a', '#ffa23e', '#ffe14a', '#6fe07a', '#5fc8ff', '#9a7cff', '#ff8fd0'];
      const rays = await Promise.all(cols.map((col, i) => ray([O[0], O[1] + (i - 3) * 16], [T[0], T[1] + (i - 3) * 5], 12 + 3 * L, [col, '#fff'], 0)));
      hit(); await rays[0].hold(); await Promise.all(rays.map((r) => r.fade()));
      setHeroType(stage.type);
    },
    // ---- v26 新招 ----
    async star(L, c, hit) {
      pose('throw'); Sound.sfx.saber();
      const n = 3 + L;
      const st = Array.from({ length: n }, (_, i) => { const g = el('g', { opacity: 0 }, stage.front); el('path', { d: starD(0, 0, 18 + 4 * L), fill: c[0], stroke: c[1], 'stroke-width': 3, 'stroke-linejoin': 'round' }, g); return { g, arc: (i - (n - 1) / 2) * 70, d: i * 0.08 }; });
      let done = false;
      await tw(850, (k) => st.forEach((s) => {
        const q = Math.min(1, Math.max(0, (k - s.d) / 0.7)), e = ease(q);
        s.g.setAttribute('transform', `translate(${lerp(O[0], T[0], e)} ${lerp(O[1], T[1], e) + Math.sin(e * Math.PI) * s.arc}) rotate(${q * 720})`);
        s.g.setAttribute('opacity', q > 0 && q < 1 ? 1 : 0);
        if (q >= 1 && !done) { done = true; hit(); }
      }));
      st.forEach((s) => s.g.remove()); if (!done) hit();
    },
    async spiral(L, c, hit) {
      pose('aim'); Sound.sfx.beam();
      const w = 8 + 3 * L, amp = 24 + 8 * L;
      const A = el('path', { fill: 'none', stroke: c[0], 'stroke-width': w, 'stroke-linecap': 'round' }, stage.front);
      const B = el('path', { fill: 'none', stroke: c[1], 'stroke-width': w, 'stroke-linecap': 'round' }, stage.front);
      const pts = (ph, k) => { const a = []; for (let i = 0; i <= Math.max(1, Math.round(40 * k)); i++) { const q = i / 40; a.push([lerp(O[0], T[0], q), lerp(O[1], T[1], q) + Math.sin(q * Math.PI * 6 + ph) * amp * Math.min(1, q * 4)]); } return a; };
      await tw(450, (k) => { A.setAttribute('d', dAttr(pts(0, k))); B.setAttribute('d', dAttr(pts(Math.PI, k))); });
      hit();
      await tw(520, (k) => { A.setAttribute('d', dAttr(pts(k * 14, 1))); B.setAttribute('d', dAttr(pts(Math.PI + k * 14, 1))); });
      await tw(220, (k) => [A, B].forEach((x) => x.setAttribute('opacity', 1 - k))); A.remove(); B.remove();
    },
    async twin(L, c, hit) {
      pose('aim'); Sound.sfx.zap();
      const spots = [[10, 40], [190, 20]];
      const gh = spots.map(([x, y]) => { const h = el('svg', { x: 90, y: 190, width: 200, height: 260, viewBox: '0 0 200 260', class: 'bm-hero aim', style: stage.hero.getAttribute('style'), opacity: 0 }, stage.back); h.innerHTML = heroInner(); return { h, x, y }; });
      await tw(320, (k) => gh.forEach((g) => { const e = ease(k); g.h.setAttribute('x', lerp(110, g.x, e)); g.h.setAttribute('y', lerp(210, g.y, e)); g.h.setAttribute('opacity', 0.55 * e); }));
      Sound.sfx.beam();
      const rays = await Promise.all([ray(O, T, 16 + 8 * L, c, 0)].concat(gh.map((g) => ray([g.x + 200, g.y + 90], T, 10 + 5 * L, c, 0))));
      hit(); await rays[0].hold(); await Promise.all(rays.map((r) => r.fade()));
      await tw(250, (k) => gh.forEach((g) => g.h.setAttribute('opacity', 0.55 * (1 - k)))); gh.forEach((g) => g.h.remove());
    },
    async fist(L, c, hit) {
      pose('push'); Sound.sfx.whoosh();
      const g = el('g', {}, stage.front), s = 1 + 0.25 * L;
      const f = el('g', { transform: `scale(${s})` }, g);
      el('path', { d: 'M-80-22H-40M-92 0H-44M-80 22H-40', stroke: c[1], 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.75 }, f);
      el('rect', { x: -34, y: -30, width: 58, height: 60, rx: 18, fill: c[0], stroke: '#fff', 'stroke-width': 4 }, f);
      [-19, 0, 19].forEach((y) => el('circle', { cx: 26, cy: y, r: 11, fill: c[0], stroke: '#fff', 'stroke-width': 3 }, f));
      el('path', { d: 'M-14 12Q6 14 14 28', fill: 'none', stroke: c[1], 'stroke-width': 6, 'stroke-linecap': 'round' }, f);
      await fly(g, O, T, 480, 0, 0, 1.25);
      g.remove(); Sound.sfx.thump(); hit();
      const ring = el('circle', { cx: T[0], cy: T[1], r: 20, fill: 'none', stroke: c[1], 'stroke-width': 10 }, stage.front);
      await tw(420, (k) => { ring.setAttribute('r', 20 + k * (110 + 30 * L)); ring.setAttribute('opacity', 1 - k); }); ring.remove();
    },
    async quake(L, c, hit) {
      pose('stomp'); Sound.sfx.thump();
      const n = 6, base = 478, xs = Array.from({ length: n }, (_, i) => lerp(400, T[0], i / (n - 1)));
      const sp = xs.map((x, i) => ({ x, w: 22 + i * 3 + 4 * L, h: i === n - 1 ? 110 + 15 * L : 40 + i * 12 + 6 * L, e: el('path', { fill: c[0], stroke: c[1], 'stroke-width': 4, 'stroke-linejoin': 'round' }, stage.back) }));
      let done = false;
      await tw(900, (k) => {
        fx.style.translate = `${rnd(-5, 5) * (1 - k)}px ${rnd(-4, 4) * (1 - k)}px`;
        sp.forEach((s, i) => { const q = Math.min(1, Math.max(0, (k - i * 0.1) / 0.3)), h = s.h * ease(q); s.e.setAttribute('d', `M${s.x - s.w} ${base}L${s.x} ${base - h}L${s.x + s.w} ${base}Z`); });
        if (k > 0.75 && !done) { done = true; Sound.sfx.thump(); hit(); }
      });
      fx.style.translate = '';
      if (!done) hit();
      await tw(300, (k) => sp.forEach((s) => s.e.setAttribute('opacity', 1 - k))); sp.forEach((s) => s.e.remove());
    },
    async dragon(L, c, hit) {
      pose('throw'); Sound.sfx.roar();
      const N = 10, R = 16 + 4 * L;
      const segs = Array.from({ length: N }, (_, i) => el('circle', { r: R * (1 - i * 0.07), fill: i % 2 ? c[1] : c[0], opacity: 0.95 - i * 0.05 }, stage.front)).reverse();
      const head = el('g', {}, stage.front);
      el('circle', { r: R * 1.35, fill: c[0], stroke: c[1], 'stroke-width': 4 }, head);
      el('path', { d: `M${-R * 0.5} ${-R * 1.1}l-6 -16M${R * 0.2} ${-R * 1.2}l4 -16`, stroke: c[1], 'stroke-width': 5, 'stroke-linecap': 'round' }, head);
      el('circle', { cx: R * 0.45, cy: -R * 0.3, r: 5, fill: '#fff' }, head); el('circle', { cx: R * 0.55, cy: -R * 0.3, r: 2.5, fill: '#222' }, head);
      const pos = (q) => [lerp(O[0], T[0], q), lerp(O[1], T[1], q) + Math.sin(q * Math.PI * 3) * 55 * Math.sin(q * Math.PI)];
      let done = false;
      await tw(950, (k) => {
        const qh = Math.min(1, k * 1.2);
        const ph = pos(qh); head.setAttribute('transform', `translate(${ph[0]} ${ph[1]})`);
        segs.forEach((s, i) => { const q = Math.max(0, qh - (N - i) * 0.045), p = pos(q); s.setAttribute('cx', p[0]); s.setAttribute('cy', p[1]); s.setAttribute('opacity', q > 0 ? 0.9 : 0); });
        if (qh >= 1 && !done) { done = true; hit(); }
      });
      if (!done) hit();
      await tw(250, (k) => [head].concat(segs).forEach((x) => x.setAttribute('opacity', 1 - k)));
      head.remove(); segs.forEach((s) => s.remove());
    },
    async bubble(L, c, hit) {
      pose('push'); Sound.sfx.bubble();
      const n = 5 + 2 * L;
      const bs = Array.from({ length: n }, (_, i) => { const g = el('g', { opacity: 0 }, stage.front), r = rnd(10, 20); el('circle', { r, fill: c[0], 'fill-opacity': 0.35, stroke: c[0], 'stroke-width': 3 }, g); el('circle', { cx: -r * 0.35, cy: -r * 0.35, r: r * 0.25, fill: c[1] }, g); return { g, d: i / n * 0.4, wob: rnd(20, 50), ph: rnd(0, 6) }; });
      await tw(900, (k) => bs.forEach((b) => { const q = Math.min(1, Math.max(0, (k - b.d) / 0.55)); b.g.setAttribute('opacity', q > 0 && q < 1 ? 1 : 0); b.g.setAttribute('transform', `translate(${lerp(O[0], T[0], q)} ${lerp(O[1], T[1], q) + Math.sin(q * 9 + b.ph) * b.wob})`); }));
      bs.forEach((b) => b.g.remove());
      const big = el('g', { transform: `translate(${T[0]} ${T[1]})` }, stage.front);
      const bc = el('circle', { r: 1, fill: c[0], 'fill-opacity': 0.25, stroke: c[1], 'stroke-width': 6 }, big);
      el('path', { d: 'M-50-56Q-74-30-70 0', fill: 'none', stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.7 }, big);
      await tw(380, (k) => { bc.setAttribute('r', (95 + 10 * L) * ease(k)); big.setAttribute('opacity', k); });
      await wait(250); big.remove(); hit();
    },
    async comet(L, c, hit) {
      pose('up'); Sound.sfx.whoosh();
      const from = [T[0] - 560, -140], len = 220 + 50 * L, R = 22 + 6 * L;
      const tails = [[R * 2.2, c[0], 0.35], [R * 1.4, c[0], 0.7], [R * 0.6, c[1], 1]].map(([w, col, o]) => el('line', { stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', opacity: o }, stage.front));
      const head = el('circle', { r: R, fill: c[1], stroke: c[0], 'stroke-width': 6 }, stage.front);
      const dx = T[0] - from[0], dy = T[1] - from[1], dl = Math.hypot(dx, dy);
      await tw(650, (k) => {
        const e = k * k, x = lerp(from[0], T[0], e), y = lerp(from[1], T[1], e), tl = len * Math.min(1, k * 2);
        head.setAttribute('cx', x); head.setAttribute('cy', y);
        tails.forEach((t) => { t.setAttribute('x1', x); t.setAttribute('y1', y); t.setAttribute('x2', x - dx / dl * tl); t.setAttribute('y2', y - dy / dl * tl); });
      });
      head.remove(); tails.forEach((t) => t.remove());
      flash('#fff', 0.45); Sound.sfx.thump(); hit();
      const ring = el('circle', { cx: T[0], cy: T[1], r: 20, fill: 'none', stroke: c[0], 'stroke-width': 12 }, stage.front);
      await tw(450, (k) => { ring.setAttribute('r', 20 + k * (130 + 30 * L)); ring.setAttribute('opacity', 1 - k); }); ring.remove();
    },
    async aurora(L, c, hit) {
      pose('up'); Sound.sfx.zap();
      const cols = [c[0], c[1], '#9fd0ff', c[0], c[1]], n = 3 + Math.min(2, L);
      const bands = Array.from({ length: n }, (_, i) => ({ x: T[0] + (i - (n - 1) / 2) * 52, e: el('path', { fill: 'none', stroke: cols[i], 'stroke-width': 30 + 4 * L, 'stroke-linecap': 'round', opacity: 0.6 }, stage.front), ph: i * 1.3 }));
      const path = (b, yEnd, t) => { const a = []; for (let y = -20; y <= yEnd; y += 20) a.push([b.x + Math.sin(y / 45 + b.ph + t) * 16, y]); if (a.length < 2) a.push([b.x, yEnd]); return dAttr(a); };
      await tw(600, (k) => bands.forEach((b) => b.e.setAttribute('d', path(b, -20 + (T[1] + 100) * ease(k), k * 4))));
      hit();
      await tw(600, (k) => bands.forEach((b) => b.e.setAttribute('d', path(b, T[1] + 80, 4 + k * 5))));
      await tw(300, (k) => bands.forEach((b) => b.e.setAttribute('opacity', 0.6 * (1 - k)))); bands.forEach((b) => b.e.remove());
    }
  };
  // onHit：打中之後做咩（預設 = 敵人輸咗飛走）；回傳 promise
  async function playMove(m, lv, onHit) {
    let hitRes; const hitP = new Promise((r) => { hitRes = r; });
    const hitFn = onHit || (() => burst(10 + lv * 4, [m.c[0], m.c[1], '#ffd84a']));
    const run = FX[m.fx](lv, m.c, () => { Promise.resolve(hitFn()).then(hitRes); });
    await Promise.all([run, hitP]);
    pose('cheer');
  }
  function moveBtn(m) {
    const b = document.createElement('button');
    b.className = 'bm-move'; b.dataset.id = m.id; b.style.setProperty('--tc', TYPES[m.type].a);
    b.innerHTML = moveIcon(m) + lvStars(moveLv(m.id));
    b.setAttribute('aria-label', m.name);
    return b;
  }
  function waitTap(els, autoMs) {
    return new Promise((res) => {
      let done = false;
      const fin = (e) => { if (done) return; done = true; clearTimeout(t); els.forEach((x) => x.removeEventListener('pointerdown', on)); res(e); };
      const on = (ev) => fin(ev.currentTarget);
      els.forEach((x) => x.addEventListener('pointerdown', on));
      const t = autoMs ? setTimeout(() => fin(els[0]), FAST ? 60 : autoMs) : 0;
    });
  }
  async function flyStars(n) {
    const r = fx.getBoundingClientRect(), cr = cellsEl.getBoundingClientRect();
    const to = [(cr.left + cr.width / 2 - r.left) / r.width * 1000, Math.max(-40, (cr.top - r.top) / r.height * 560)];
    for (let i = 0; i < n; i++) {
      const s = el('path', { d: 'M0-16 4.6-5 16-4.4 7.2 3 10 14.6 0 8.2-10 14.6-7.2 3-16-4.4-4.6-5Z', fill: '#ffd84a', stroke: '#fff', 'stroke-width': 2 }, stage.front);
      Sound.sfx.zap();
      await fly(s, [T[0] + rnd(-30, 30), T[1] + rnd(-30, 30)], to, 420, 60, 360, 0.6);
      s.remove();
      S.energy++; drawEnergy(1);
    }
  }
  const cardEl = $('#bm-card');
  async function learn(m) {
    S.moves[m.id] = { xp: 0 }; save();
    Sound.sfx.hatch();
    $('#bm-card-art').innerHTML = moveIcon(m);
    $('#bm-card-name').textContent = m.name;
    cardEl.style.setProperty('--tc', TYPES[m.type].a);
    cardEl.hidden = false;
    await sayMin(['bm_full', { pause: 200 }, 'bm_' + m.id], 2200);
    cardEl.hidden = true;
    setHeroType(m.type === 'gold' ? 'gold' : m.type);
    await spawnTarget();
    await playMove(m, 1);
    setHeroType(stage.type);
    if (!nextMove()) await say(['bm_all']);
  }
  // 怪獸簿：打贏一次記一次；第一次 = 新怪獸卡，第三次 = 好朋友卡
  async function meetFoe(foe) {
    const r = S.foes[foe.id] || (S.foes[foe.id] = { n: 0 });
    r.n++; save();
    if (r.n !== 1 && r.n !== FRIEND_N) return;
    Sound.sfx.hatch();
    const art = $('#bm-card-art'); art.innerHTML = ''; art.appendChild(foeSvg(foe.id));
    $('#bm-card-name').textContent = r.n === 1 ? foe.name : '好朋友！';
    cardEl.style.setProperty('--tc', r.n === 1 ? '#8fe3ff' : '#ffd84a');
    cardEl.hidden = false;
    await sayMin([r.n === 1 ? 'bm_foe_new' : 'bm_foe_friend'], 1800);
    cardEl.hidden = true;
  }
  async function fireStage(lights, bonus) {
    const tk = token;
    screen('fire'); drawEnergy();
    buildStage(S.type);
    const movesEl = $('#bm-moves');
    movesEl.innerHTML = '';
    const mine = MOVES.filter((m) => S.moves[m.id] && (m.type === S.type || m.type === 'gold'));
    const btns = mine.map((m) => movesEl.appendChild(moveBtn(m)));
    const foe = pickFoe();
    spawnTarget(foe);
    await say(['bm_done' + lights, { pause: 150 }].concat(foe.beh ? ['bm_e_' + foe.id, { pause: 150 }] : [], ['bm_fire']));
    armIdle(() => say(['bm_fire']), 9000);
    const b = await waitTap(btns, 20000);
    disarmIdle(); Sound.clear();
    btns.forEach((x) => x.classList.toggle('picked', x === b));
    movesEl.classList.add('fired');
    const m = MOVES.find((x) => x.id === b.dataset.id);
    const before = moveLv(m.id);
    say(['bm_' + m.id]);
    if (m.type === 'gold') setHeroType('gold');
    if (foe.beh && m.type !== 'gold') {
      // 第一招：敵人擋 / 分身 / 反擊（光之盾擋住，冇扣嘢）；再撳一招一定贏
      await playMove(m, before, () => absorb(foe));
      if (tk !== token) return;
      if (foe.beh === 'play') {
        // 互動反擊：Luca 篤 / 抹完先再發射
        await interact(foe);
        if (tk !== token) return;
        Sound.clear();
        await say(['bm_t_done']);
      } else await say([foe.beh === 'counter' ? 'bm_again2' : 'bm_' + foe.beh]);
      setHeroType(stage.type);
      btns.forEach((x) => x.classList.remove('picked'));
      movesEl.classList.remove('fired');
      armIdle(() => say(['bm_again2']), 9000);
      const b2 = await waitTap(btns, 20000);
      if (tk !== token) return;
      disarmIdle(); Sound.clear();
      btns.forEach((x) => x.classList.toggle('picked', x === b2));
      movesEl.classList.add('fired');
      const m2 = MOVES.find((x) => x.id === b2.dataset.id);
      say(['bm_' + m2.id]);
      if (m2.type === 'gold') setHeroType('gold');
      await playMove(m2, moveLv(m2.id));
      setHeroType(stage.type);
      await say(['bm_flyaway']);
    } else {
      await playMove(m, before);
      if (foe.beh) { setHeroType(stage.type); await say(['bm_goldwin']); }
    }
    if (tk !== token) return;
    await meetFoe(foe);
    await flyStars(lights);
    if (bonus) { await say(['bm_daily']); await flyStars(bonus); }
    if (lights === 3) {
      S.moves[m.id].xp++;
      const after = moveLv(m.id);
      b.querySelector('.bm-lv').outerHTML = lvStars(after);
      if (after > before) { Sound.sfx.hatch(); b.classList.add('lvup'); await sayMin(['bm_lvup'], 1500); }
      else if (!told.train) { told.train = true; await say(['bm_train']); }
    }
    save();
    const nm = nextMove();
    if (nm && S.energy >= nextCost()) { S.energy -= nextCost(); await learn(nm); drawEnergy(); }
    save();
    movesEl.classList.remove('fired');
    await wait(500);
  }

  // ---------- 一局 ----------
  // 路線：num = 數字 1–20；zi = 評估寫字表先，之後單元六。由頭 5 個開始，每熟一個（升咗級或者寫過 3 次）開多一個
  function choose(n) {
    const list = TRACKS[S.track] || TRACKS.zi;
    const up = list.filter((c) => { const r = S.chars[c.ch] || {}; return r.lv >= 2 || r.n >= 3; }).length;
    const pool = list.slice(0, Math.min(list.length, 5 + up));
    return pool.map((c) => { const r = S.chars[c.ch] || { n: 0, lv: 1 }; return { c, w: r.n + r.lv * 1.5 + list.indexOf(c) * 0.4 + Math.random() * 1.2 }; })
      .sort((a, b) => a.w - b.w).slice(0, n).map((x) => x.c).sort((a, b) => list.indexOf(a) - list.indexOf(b));
  }
  let token = 0, launching = 0;
  async function pickType() {
    screen('pick');
    const box = $('#bm-types');
    box.innerHTML = '';
    const btns = ['multi', 'power', 'sky'].map((t) => {
      const b = document.createElement('button');
      b.className = 'bm-type'; b.dataset.t = t;
      const n = MOVES.filter((m) => m.type === t && S.moves[m.id]).length;
      b.innerHTML = heroSvg(t, t === 'multi' ? 'cheer' : t === 'power' ? 'push' : 'up') + `<div class="bm-type-moves">${MOVES.filter((m) => m.type === t).map((m) => `<span class="${S.moves[m.id] ? '' : 'no'}">${moveIcon(m)}</span>`).join('')}</div>`;
      b.setAttribute('aria-label', TYPES[t].name + ' ' + n);
      return box.appendChild(b);
    });
    say(['bm_pick']);
    const b = await waitTap(btns);
    Sound.clear(); Sound.sfx.zap();
    S.type = b.dataset.t; save();
    b.classList.add('picked');
    await sayMin(['bm_type_' + S.type], 900);
  }
  async function start(track) {
    const tk = ++token;
    launching = tk; body.classList.add('bm-launch');
    Sound.clear();
    epoch++;
    if (TRACKS[track]) { S.track = track; save(); }
    Object.keys(told).forEach((k) => delete told[k]);
    playUsed = false;
    await say(['bm_hi', { pause: 200 }, 'bm_go_' + S.track]);
    if (tk !== token) return;
    await pickType();
    if (tk !== token) return;
    launching = 0; body.classList.remove('bm-launch');
    const list = choose(S.sessions === 0 ? 3 : 4);
    const results = [];
    const daily = S.lastDay !== today();
    for (let i = 0; i < list.length; i++) {
      $('#bm-hero-s').innerHTML = heroSvg(S.type, 'cheer');
      const lights = await writeChar(list[i], i, list.length);
      if (tk !== token) return;
      results.push([list[i], lights]);
      await fireStage(lights, daily && i === 0 ? 2 : 0);
      if (tk !== token) return;
    }
    if (daily) { S.lastDay = today(); S.days++; }
    S.sessions++; save();
    screen('end');
    $('#bm-end-hero').innerHTML = heroSvg(S.type, 'cheer');
    $('#bm-end-chars').innerHTML = results.map(([c, l]) => `<div class="bm-endc"><svg viewBox="-6 -6 112 112">${c.s.map((st) => `<path d="${dAttr(median(st))}" fill="none" stroke="#3b3247" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg><span>${'★'.repeat(l)}</span></div>`).join('');
    Sound.sfx.dance();
    await say(['bm_end', { pause: 300 }, 'bm_bye']);
  }
  function stop() { launching = 0; body.classList.remove('bm-launch'); token++; epoch++; disarmIdle(); Sound.clear(); W = null; cardEl.hidden = true; }

  // ---------- 招式簿 ----------
  let bookFrom = 'start';
  function foeSvg(id) { const s = el('svg', { viewBox: '-112 -112 224 224' }); foeArt(id, s); return s; }
  function openBook(from, kind) {
    stop(); bookFrom = from; screen('book');
    const g = $('#bm-book-grid');
    g.innerHTML = '';
    g.className = kind === 'foes' ? 'foes' : '';
    if (kind === 'foes') {
      // 怪獸簿：未遇過 = 黑影；打贏一次 = 彩色卡；三次 = 好朋友（金框、揮手）
      $('#bm-book-head').textContent = `👾 怪獸簿 · 好朋友 ${FOES.filter((f) => ((S.foes[f.id] || {}).n || 0) >= FRIEND_N).length} / ${FOES.length}`;
      FOES.forEach((f) => {
        const n = (S.foes[f.id] || {}).n || 0, friend = n >= FRIEND_N;
        const b = document.createElement('button');
        b.className = 'bm-bcard bm-fcard' + (n ? '' : ' no') + (friend ? ' friend' : '');
        b.style.setProperty('--tc', friend ? '#ffd84a' : '#8fe3ff');
        const art = document.createElement('div'); art.className = 'bm-bart'; art.appendChild(foeSvg(f.id)); b.appendChild(art);
        b.insertAdjacentHTML('beforeend', `<div class="bm-bname">${n ? f.name : '？？？'}</div>${n ? lvStars(Math.min(n, 3)) : ''}${friend ? '<b class="bm-friend">好朋友</b>' : ''}`);
        b.addEventListener('click', () => {
          Sound.clear(); b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap');
          if (!n) { Sound.sfx.soft(); say(['bm_foe_locked']); } else say(['bm_n_' + f.id].concat(friend ? [{ pause: 150 }, 'bm_friend_hi'] : []));
        });
        g.appendChild(b);
      });
      say(['bm_foebook']);
      return;
    }
    $('#bm-book-head').textContent = `📖 招式簿 · ${MOVES.filter((m) => S.moves[m.id]).length} / ${MOVES.length}`;
    MOVES.forEach((m) => {
      const have = !!S.moves[m.id];
      const b = document.createElement('button');
      b.className = 'bm-bcard' + (have ? '' : ' no');
      b.style.setProperty('--tc', TYPES[m.type].a);
      b.innerHTML = `<div class="bm-bart">${moveIcon(m)}</div><div class="bm-bname">${have ? m.name : '？？？'}</div>${have ? lvStars(moveLv(m.id)) : ''}`;
      // click（唔用 pointerdown）：手指 scroll 招式簿嗰陣唔會誤撳
      b.addEventListener('click', () => { Sound.clear(); if (have) preview(m); else { Sound.sfx.soft(); say(['bm_locked']); } });
      g.appendChild(b);
    });
    say(['bm_book']);
  }
  let previewing = false;
  async function preview(m) {
    if (previewing) return;
    previewing = true;
    const tk = ++token;
    screen('fire'); energyEl.hidden = true;
    $('#bm-moves').innerHTML = '';
    buildStage(m.type === 'gold' ? 'gold' : m.type);
    say(['bm_' + m.id]);
    await spawnTarget();
    await playMove(m, moveLv(m.id));
    await wait(600);
    previewing = false;
    if (tk === token) openBook(bookFrom, 'moves');
  }

  // ---------- 家長記錄（長按 ⚙ 三秒）----------
  const KN = { h: '橫', v: '直', p: '撇', n: '捺', d: '點', z: '折 / 鈎', t: '提', c: '彎（數字）' };
  function renderStats() {
    const rows = TRACKS.zi.concat(NUMS).filter((c) => S.chars[c.ch]).map((c) => { const r = S.chars[c.ch]; return `<tr><td class="c">${c.ch}</td><td>${['', '跟住描', '淨返星', '自己擺'][r.lv]}</td><td>${r.n}</td><td>${(r.sum / r.n).toFixed(1)}</td><td>${r.last}</td></tr>`; }).join('');
    const kinds = Object.keys(KN).filter((k) => S.kinds[k]).map((k) => `<tr><td>${KN[k]}</td><td>${S.kinds[k].good} / ${S.kinds[k].n}</td><td>${Math.round(S.kinds[k].good / S.kinds[k].n * 100)}%</td></tr>`).join('');
    $('#bm-stats .bm-stats-in').innerHTML = `<h2>光線訓練營 · 家長記錄</h2>
      <p>玩咗 ${S.sessions} 局、${S.days} 日。學識招式 ${Object.keys(S.moves).length} / ${MOVES.length}。怪獸簿見過 ${FOES.filter((f) => S.foes[f.id]).length} / ${FOES.length}，好朋友 ${FOES.filter((f) => (S.foes[f.id] || {}).n >= FRIEND_N).length}。起筆位錯 ${S.startMiss} 次，方向調轉 ${S.dirMiss} 次。</p>
      <h3>每個字</h3><table><thead><tr><th>字</th><th>級</th><th>寫咗</th><th>平均光</th><th>最近</th></tr></thead><tbody>${rows || '<tr><td colspan="5">未有記錄</td></tr>'}</tbody></table>
      <h3>每類筆劃（一次就貼 / 總數）</h3><table><tbody>${kinds || '<tr><td>未有記錄</td></tr>'}</tbody></table>
      <p class="note">三粒光 = 每一筆都第一下就貼（起筆位、收筆位、條線都準）。同一個字攞兩次三粒光就升一級：跟住描 → 淨返起筆星 → 空白田字格自己擺。「自己擺」先係真正考空間感。畫歪唔扣，只係冇光。</p>
      <div class="row"><button id="bm-reset">重設全部記錄（連招式）</button> <button id="bm-stats-close">返回</button></div>`;
    $('#bm-stats-close').onclick = () => { $('#bm-stats').hidden = true; };
    $('#bm-reset').onclick = () => { if (confirm('重設光線訓練營全部記錄？')) { S = blank(); seed(); save(); renderStats(); } };
  }
  (function parentHold() {
    const b = $('#bm-parent'); let t = 0;
    b.addEventListener('pointerdown', () => { b.classList.add('hold'); t = setTimeout(() => { renderStats(); $('#bm-stats').hidden = false; b.classList.remove('hold'); }, 3000); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => { clearTimeout(t); b.classList.remove('hold'); }));
  })();

  // ---------- 掣 ----------
  // 撳咗一次之後、未入揀 Type 之前，再撳都唔理（之前會重複排對白，入唔到 game）
  function begin(track) { if (launching && launching === token) return; Sound.unlock(); Sound.loadRecordings && Sound.loadRecordings(); start(track); }
  $('#bm-start-hero').innerHTML = heroSvg(S.type, 'cheer');
  $('#bm-go-num').addEventListener('pointerdown', () => begin('num'));
  $('#bm-go-zi').addEventListener('pointerdown', () => begin('zi'));
  $('#bm-again').addEventListener('pointerdown', () => begin());
  $('#bm-open-book').addEventListener('pointerdown', () => { Sound.unlock(); openBook('start'); });
  $('#bm-end-book').addEventListener('pointerdown', () => openBook('end'));
  $('#bm-open-foes').addEventListener('pointerdown', () => { Sound.unlock(); openBook('start', 'foes'); });
  $('#bm-end-foes').addEventListener('pointerdown', () => openBook('end', 'foes'));
  $('#bm-book-back').addEventListener('pointerdown', () => { stop(); screen('start'); });
  (function homeHold() {
    let t = 0;
    homeBtn.addEventListener('pointerdown', () => { homeBtn.classList.add('hold'); t = setTimeout(() => { stop(); homeBtn.classList.remove('hold'); screen('start'); $('#bm-start-hero').innerHTML = heroSvg(S.type, 'cheer'); }, 700); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => homeBtn.addEventListener(ev, () => { clearTimeout(t); homeBtn.classList.remove('hold'); }));
  })();
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  $('#bm-sky').innerHTML = Array.from({ length: 40 }, () => `<i style="left:${rnd(0, 100)}%;top:${rnd(0, 70)}%;--d:${rnd(0, 3).toFixed(1)}s;--s:${rnd(2, 5).toFixed(1)}px"></i>`).join('');
  screen('start');
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});

  return {
    start, stop,
    _dbg: {
      state: () => S, w: () => W, judge, median, CHARS, NUMS, TRACKS, choose, FOES, MOVES,
      /** 測試：開發射台，擺一隻敵人，射一招（absorb = 當第一招俾佢擋） */
      async stageTest(foeId, moveId, first) { screen('fire'); buildStage(S.type); const f = FOES.find((x) => x.id === foeId); await spawnTarget(f); const m = MOVES.find((x) => x.id === moveId); if (m) await playMove(m, 2, first ? () => absorb(f) : undefined); if (first && f.beh === 'play') await interact(f); return 'ok'; },
      kit: () => dbgKit,
      /** 測試：照住而家要寫嗰筆畫一條（off = 偏移幾多格；rev = 調轉方向） */
      draw(off, rev) {
        if (!W || W.lock) return 'locked';
        const i = W.next; if (i < 0) return 'none';
        let p = median(W.c.s[i]).map((q) => [q[0] + (off || 0), q[1] + (off || 0)]);
        if (rev) p = p.slice().reverse();
        onStroke(p); return i;
      },
      reset() { S = blank(); seed(); save(); }
    }
  };
})();
