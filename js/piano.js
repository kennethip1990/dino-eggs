/* 蘑菇音符王國（piano.html）：雙模式輸入（真琴收音 + 螢幕琴鍵）+ 15 變身招式 + 12 原創互動怪獸 */
(() => {
  const P = self.PIANO;
  const NS = 'http://www.w3.org/2000/svg';
  const STORE_KEY = 'piano.v1';

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  };
  const svgEl = (tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // ---------- 儲存（進度 / 道具簿 / 怪獸簿 / 家長記錄） ----------
  function defaultState() {
    return {
      stars: 0,
      energy: 0,
      unlocked: ['shroom', 'tanooki', 'shell'],
      moveUses: {},
      foes: {},         // id -> win count (1 = 入簿, 3 = 好朋友)
      runs: 0,
      micRuns: 0,
      noteStats: {},    // ltr -> { ok, tot }
      inputMode: 'mic', // 'mic' | 'touch'
      lastLv: 'lv1'
    };
  }
  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      return Object.assign(defaultState(), raw || {});
    } catch (e) { return defaultState(); }
  }
  let st = loadState();
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (e) {} }

  function moveLv(id) {
    const u = st.moveUses[id] || 0;
    return u >= 8 ? 3 : u >= 3 ? 2 : 1;
  }

  // ---------- 聲音引擎（Web Audio 電鋼琴合成 + Mario 風原創音效 + 廣東話 TTS） ----------
  const AC = window.AudioContext || window.webkitAudioContext;
  let ac = null;
  let synthMuteUntil = 0; // 播緊示範音時暫停 mic 偵測，避免自聽自答

  function getAC() {
    if (!ac && AC) { try { ac = new AC(); } catch (e) {} }
    if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }

  function playPianoNote(freq, dur = 0.55, vol = 0.34, muteMic = true) {
    const c = getAC();
    if (!c) return;
    if (muteMic) synthMuteUntil = performance.now() + dur * 1000 + 180;
    const now = c.currentTime;
    const master = c.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(vol, now + 0.015);
    master.gain.exponentialRampToValueAtTime(vol * 0.45, now + 0.16);
    master.gain.exponentialRampToValueAtTime(0.001, now + dur);
    master.connect(c.destination);

    // 溫暖電鋼琴泛音（基頻 + 2 倍 + 3 倍）
    [1, 2, 3].forEach((mult, idx) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = idx === 0 ? 'triangle' : 'sine';
      o.frequency.setValueAtTime(freq * mult, now);
      g.gain.value = idx === 0 ? 1 : idx === 1 ? 0.32 : 0.12;
      o.connect(g).connect(master);
      o.start(now);
      o.stop(now + dur + 0.02);
    });
  }

  function playSfx(type) {
    const c = getAC();
    if (!c) return;
    synthMuteUntil = performance.now() + 550;
    const now = c.currentTime;
    const tone = (f1, f2, t0, d, wave = 'square', v = 0.14) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = wave;
      o.frequency.setValueAtTime(f1, now + t0);
      if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(f2, now + t0 + d);
      g.gain.setValueAtTime(0.001, now + t0);
      g.gain.linearRampToValueAtTime(v, now + t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + t0 + d);
      o.connect(g).connect(c.destination);
      o.start(now + t0);
      o.stop(now + t0 + d + 0.02);
    };
    if (type === 'coin') {
      tone(987.77, 987.77, 0, 0.08, 'square', 0.12);
      tone(1318.5, 1318.5, 0.08, 0.28, 'square', 0.12);
    } else if (type === 'jump') {
      tone(280, 620, 0, 0.18, 'triangle', 0.2);
    } else if (type === 'bump') {
      tone(160, 90, 0, 0.14, 'triangle', 0.22);
    } else if (type === 'power') {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, f, i * 0.07, 0.12, 'triangle', 0.16));
    } else if (type === 'pop') {
      tone(420, 760, 0, 0.09, 'sine', 0.18);
    } else if (type === 'fanfare') {
      [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, f, i * 0.11, i === 5 ? 0.42 : 0.1, 'triangle', 0.18));
    }
  }

  let enVoice = null;
  function pickEnVoice() {
    if (!('speechSynthesis' in window)) return;
    const list = speechSynthesis.getVoices() || [];
    const norm = (s) => (s || '').toLowerCase().replace(/_/g, '-');
    enVoice = list.find((v) => norm(v.lang).startsWith('en-gb') && v.localService)
      || list.find((v) => norm(v.lang).startsWith('en-gb'))
      || list.find((v) => norm(v.lang).startsWith('en-us'))
      || list.find((v) => norm(v.lang).startsWith('en')) || null;
  }
  if ('speechSynthesis' in window) {
    pickEnVoice();
    speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', pickEnVoice);
  }

  function say(text) {
    return new Promise((resolve) => {
      if (!text || !('speechSynthesis' in window)) return resolve();
      try { speechSynthesis.cancel(); } catch (e) {}
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB';
      if (enVoice) u.voice = enVoice;
      u.rate = 0.92;
      u.pitch = 1.1;
      let done = false;
      const fin = () => { if (done) return; done = true; clearTimeout(wd); resolve(); };
      u.onend = fin;
      u.onerror = fin;
      const wd = setTimeout(fin, Math.min(1200 + text.length * 110, 4200));
      synthMuteUntil = performance.now() + Math.min(1200 + text.length * 95, 3200);
      try { speechSynthesis.speak(u); } catch (e) { fin(); }
    });
  }

  // ---------- 真電子琴收音引擎（Web Audio Autocorrelation 音高偵測） ----------
  let micStream = null, micAnalyser = null, micBuf = null, micRaf = 0, micActive = false;
  let lastCandPc = -1, candStreak = 0, lastTrigPc = -1, lastTrigAt = 0;

  function autoCorrelate(buf, sampleRate) {
    const SIZE = buf.length;
    let rms = 0;
    for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / SIZE);
    if (rms < 0.018) return -1;

    let r1 = 0, r2 = SIZE - 1;
    const thres = 0.2;
    for (let i = 0; i < SIZE / 2; i++) if (Math.abs(buf[i]) < thres) { r1 = i; break; }
    for (let i = 1; i < SIZE / 2; i++) if (Math.abs(buf[SIZE - i]) < thres) { r2 = SIZE - i; break; }
    const slice = buf.slice(r1, r2);
    const len = slice.length;
    if (len < 32) return -1;

    const c = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      let sum = 0;
      for (let j = 0; j < len - i; j++) sum += slice[j] * slice[j + i];
      c[i] = sum;
    }
    let d = 0;
    while (d < len - 1 && c[d] > c[d + 1]) d++;
    let maxval = -1, maxpos = -1;
    for (let i = d; i < len; i++) {
      if (c[i] > maxval) { maxval = c[i]; maxpos = i; }
    }
    if (maxpos <= 0 || c[0] <= 0 || maxval / c[0] < 0.55) return -1;
    const freq = sampleRate / maxpos;
    if (freq < 110 || freq > 1200) return -1;
    return freq;
  }

  function freqToNoteInfo(freq) {
    const midi = Math.round(12 * Math.log2(freq / 440) + 69);
    const pc = ((midi % 12) + 12) % 12;
    // 找最接近白鍵（0,2,4,5,7,9,11）
    const note = P.NOTES.find((n) => n.pc === pc && n.id !== 'C5') || null;
    return { midi, pc, freq, note };
  }

  async function startMic() {
    if (micActive) return true;
    const c = getAC();
    if (!c || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      updateMicPill('off');
      return false;
    }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });
      const src = c.createMediaStreamSource(micStream);
      micAnalyser = c.createAnalyser();
      micAnalyser.fftSize = 4096;
      micBuf = new Float32Array(2048);
      src.connect(micAnalyser);
      micActive = true;
      updateMicPill('on');
      loopMic();
      return true;
    } catch (e) {
      updateMicPill('off');
      return false;
    }
  }

  function stopMic() {
    micActive = false;
    if (micRaf) cancelAnimationFrame(micRaf);
    micRaf = 0;
    if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
    updateMicPill('off');
  }

  function updateMicPill(mode, label) {
    const pill = $('pn-mic-pill');
    if (!pill) return;
    pill.classList.remove('listening', 'heard');
    if (mode === 'on') {
      pill.classList.add('listening');
      pill.textContent = label || '🎙 聽緊真琴…';
    } else if (mode === 'heard') {
      pill.classList.add('heard');
      pill.textContent = label;
    } else {
      pill.textContent = '🎹 螢幕模式';
    }
  }

  function loopMic() {
    if (!micActive || !micAnalyser) return;
    micRaf = requestAnimationFrame(loopMic);
    if (performance.now() < synthMuteUntil) return;
    micAnalyser.getFloatTimeDomainData(micBuf);
    const freq = autoCorrelate(micBuf, ac.sampleRate);
    if (freq < 0) { candStreak = 0; lastCandPc = -1; return; }
    const info = freqToNoteInfo(freq);
    if (!info.note) return;

    if (info.pc === lastCandPc) candStreak++;
    else { lastCandPc = info.pc; candStreak = 1; }

    if (candStreak >= 3) {
      const now = performance.now();
      if (info.pc !== lastTrigPc || now - lastTrigAt > 480) {
        lastTrigPc = info.pc;
        lastTrigAt = now;
        updateMicPill('heard', '🎙 聽到 ' + info.note.sol + ' (' + info.note.ltr + ')');
        setTimeout(() => { if (micActive) updateMicPill('on'); }, 600);
        // 決定對應螢幕邊粒白鍵（高音 C5 vs C4）
        const keyId = (info.pc === 0 && info.midi >= 70) ? 'C5' : info.note.id;
        onNoteInput(keyId, 'mic', info.freq);
      }
    }
  }

  // ---------- 原創 SVG 角色：紅帽冒險家 Luca + 12 隻怪獸 ----------
  function heroSVG(powerId = null) {
    const glow = powerId === 'star' || powerId === 'mega' ? '#fde047'
      : powerId === 'fire' ? '#fb923c' : powerId === 'ice' ? '#7dd3fc' : null;
    const cap = powerId === 'fire' ? '#fff7ed' : powerId === 'ice' ? '#38bdf8' : powerId === 'frog' ? '#22c55e' : '#ef4444';
    const suit = powerId === 'fire' ? '#ef4444' : powerId === 'frog' ? '#16a34a' : '#2563eb';
    return `<svg viewBox="0 0 140 160" width="140" height="160" aria-hidden="true">
      ${glow ? `<circle cx="70" cy="86" r="64" fill="${glow}" opacity="0.28"/>` : ''}
      <!-- 鞋 -->
      <ellipse cx="50" cy="146" rx="18" ry="10" fill="#7c2d12"/>
      <ellipse cx="92" cy="146" rx="18" ry="10" fill="#7c2d12"/>
      <!-- 吊帶褲身體 -->
      <rect x="42" y="88" width="56" height="52" rx="16" fill="${suit}"/>
      <rect x="34" y="88" width="72" height="22" rx="10" fill="${cap}"/>
      <rect x="48" y="86" width="12" height="26" rx="4" fill="${suit}"/>
      <rect x="80" y="86" width="12" height="26" rx="4" fill="${suit}"/>
      <circle cx="54" cy="108" r="5" fill="#fde047"/>
      <circle cx="86" cy="108" r="5" fill="#fde047"/>
      <!-- 手套 -->
      <circle cx="28" cy="104" r="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="112" cy="96" r="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
      <!-- 頭 -->
      <circle cx="70" cy="60" r="30" fill="#fed7aa"/>
      <!-- 眼 + 笑容 -->
      <ellipse cx="60" cy="58" rx="4.5" ry="6.5" fill="#1e293b"/>
      <ellipse cx="82" cy="58" rx="4.5" ry="6.5" fill="#1e293b"/>
      <circle cx="61.5" cy="55.5" r="1.8" fill="#fff"/>
      <circle cx="83.5" cy="55.5" r="1.8" fill="#fff"/>
      <circle cx="50" cy="67" r="5" fill="#fca5a5" opacity="0.7"/>
      <circle cx="90" cy="67" r="5" fill="#fca5a5" opacity="0.7"/>
      <path d="M58 72 Q70 82 82 72" fill="none" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round"/>
      <!-- 紅帽 + L 徽章 -->
      <path d="M36 46 Q40 16 70 16 Q100 16 104 46 Z" fill="${cap}"/>
      <rect x="34" y="42" width="78" height="10" rx="5" fill="${cap}"/>
      <circle cx="70" cy="32" r="11" fill="#fff"/>
      <text x="70" y="37" text-anchor="middle" font-size="15" font-weight="900" fill="${cap}">L</text>
      ${powerId === 'dino' ? `<text x="112" y="138" font-size="34">🦖</text>` : ''}
      ${powerId === 'tanooki' ? `<path d="M22 126 Q6 112 18 96" stroke="#b45309" stroke-width="12" stroke-linecap="round" fill="none"/>` : ''}
    </svg>`;
  }

  function foeSVG(f) {
    const c = f.color, a = f.accent;
    if (f.id === 'goom') {
      return `<ellipse cx="60" cy="108" rx="16" ry="9" fill="#451a03"/><ellipse cx="96" cy="108" rx="16" ry="9" fill="#451a03"/>
        <path d="M26 74 Q30 16 78 16 Q126 16 130 74 Q126 98 78 98 Q30 98 26 74 Z" fill="${c}"/>
        <ellipse cx="78" cy="84" rx="28" ry="18" fill="${a}"/>
        <circle cx="62" cy="56" r="9" fill="#fff"/><circle cx="94" cy="56" r="9" fill="#fff"/>
        <circle cx="64" cy="56" r="4.5" fill="#0f172a"/><circle cx="92" cy="56" r="4.5" fill="#0f172a"/>
        <path d="M52 44 L70 50 M104 44 L86 50" stroke="#451a03" stroke-width="4" stroke-linecap="round"/>`;
    }
    if (f.id === 'koopa' || f.id === 'spiny' || f.id === 'beetle') {
      return `<ellipse cx="78" cy="78" rx="44" ry="34" fill="${c}" stroke="#fff" stroke-width="4"/>
        <ellipse cx="78" cy="96" rx="40" ry="14" fill="${a}"/>
        <circle cx="42" cy="52" r="18" fill="#fde047"/>
        <circle cx="37" cy="48" r="4.5" fill="#0f172a"/><circle cx="49" cy="48" r="4.5" fill="#0f172a"/>
        ${f.id === 'spiny' ? `<polygon points="56,46 66,24 76,46" fill="#fff"/><polygon points="80,46 90,24 100,46" fill="#fff"/>` : ''}`;
    }
    if (f.id === 'plant') {
      return `<rect x="48" y="84" width="60" height="44" rx="6" fill="#16a34a" stroke="#14532d" stroke-width="4"/>
        <rect x="40" y="74" width="76" height="16" rx="6" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
        <circle cx="78" cy="44" r="30" fill="${c}"/>
        <circle cx="64" cy="34" r="6" fill="#fff"/><circle cx="92" cy="32" r="5" fill="#fff"/><circle cx="80" cy="56" r="5" fill="#fff"/>
        <path d="M52 44 Q78 58 104 44" fill="#fff"/>`;
    }
    if (f.id === 'squid') {
      return `<path d="M40 72 Q42 18 78 18 Q114 18 116 72 Z" fill="${c}" stroke="#94a3b8" stroke-width="3"/>
        <rect x="52" y="42" width="52" height="18" rx="9" fill="${a}"/>
        <circle cx="66" cy="51" r="5" fill="#fff"/><circle cx="90" cy="51" r="5" fill="#fff"/>
        <path d="M44 72 L36 108 M64 72 L60 112 M92 72 L96 112 M112 72 L120 108" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
    }
    if (f.id === 'cloudfoe' || f.id === 'boo') {
      return `<circle cx="54" cy="68" r="28" fill="${c}"/><circle cx="102" cy="68" r="28" fill="${c}"/>
        <circle cx="78" cy="52" r="34" fill="${c}"/>
        <circle cx="64" cy="58" r="6" fill="#0f172a"/><circle cx="92" cy="58" r="6" fill="#0f172a"/>
        <ellipse cx="78" cy="76" rx="10" ry="7" fill="#ef4444"/>`;
    }
    if (f.id === 'bomb') {
      return `<circle cx="78" cy="74" r="38" fill="${c}"/>
        <rect x="68" y="28" width="20" height="12" rx="4" fill="#64748b"/>
        <path d="M78 28 Q90 12 104 18" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="106" cy="18" r="7" fill="#fde047"/>
        <ellipse cx="66" cy="68" rx="6" ry="11" fill="#fff"/><ellipse cx="90" cy="68" rx="6" ry="11" fill="#fff"/>`;
    }
    // shy / mole / magi
    return `<circle cx="78" cy="68" r="36" fill="${c}"/>
      <ellipse cx="78" cy="66" rx="22" ry="20" fill="${a}"/>
      <circle cx="68" cy="62" r="5.5" fill="#0f172a"/><circle cx="88" cy="62" r="5.5" fill="#0f172a"/>
      ${f.id === 'magi' ? `<polygon points="48,38 78,4 108,38" fill="#5b21b6"/>` : ''}`;
  }

  // ---------- 渲染鋼琴鍵盤 ----------
  const keyEls = {};
  function buildKeyboard() {
    const kbd = $('pn-kbd');
    kbd.innerHTML = '';
    P.NOTES.forEach((n) => {
      const b = el('button', 'pn-wkey');
      b.dataset.note = n.id;
      const dot = el('span', 'pn-dot-c', n.ltr.replace('5', ''));
      dot.style.background = n.color;
      const sol = el('span', 'pn-sol', n.sol);
      b.append(dot, sol);
      const down = (e) => {
        e.preventDefault();
        b.classList.add('pressed');
        playPianoNote(n.freq, 0.45, 0.34, true);
        onNoteInput(n.id, 'touch', n.freq);
      };
      const up = () => b.classList.remove('pressed');
      b.addEventListener('pointerdown', down);
      b.addEventListener('pointerup', up);
      b.addEventListener('pointerleave', up);
      kbd.appendChild(b);
      keyEls[n.id] = b;
    });

    // 黑鍵（2 粒一組 + 3 粒一組）
    P.BLACKS.forEach((bk) => {
      const b = el('button', 'pn-bkey ' + (bk.group === 2 ? 'grp2' : 'grp3'));
      b.style.left = ((bk.after + 1) * (100 / 8) - 3.7) + '%';
      b.setAttribute('aria-label', bk.id);
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.classList.add('pressed');
        playPianoNote(bk.freq, 0.38, 0.28, true);
      });
      b.addEventListener('pointerup', () => b.classList.remove('pressed'));
      b.addEventListener('pointerleave', () => b.classList.remove('pressed'));
      kbd.appendChild(b);
    });
  }

  function highlightKeys(ids, blinkBlacks = false) {
    Object.values(keyEls).forEach((k) => k.classList.remove('target', 'correct'));
    document.querySelectorAll('.pn-bkey').forEach((b) => b.classList.toggle('hi', blinkBlacks && b.classList.contains('grp2')));
    (ids || []).forEach((id) => { if (keyEls[id]) keyEls[id].classList.add('target'); });
  }

  // ---------- 遊戲局狀態 ----------
  const TOTAL_STEPS = 5;
  let curLv = 'lv1';
  let stepIdx = 0;
  let runStars = 0;
  let runTricksUsed = 0;
  let phase = 'idle'; // 'ask' | 'pickMove' | 'trick' | 'anim' | 'end'
  let curTask = null;
  let curFoe = null;
  let taskPos = 0;
  let taskTries = 0;
  let idleTimer = null;
  let fxLayer = null, heroG = null, foeG = null, qBlock = null;

  function setScreen(name) { document.body.dataset.screen = name; }

  // 產生每關鋼琴任務（英文語音 + 鋼琴示範音，發音最清晰穩定）
  function makeTask(lv, idx) {
    if (lv === 'lv1') {
      const pool = [
        { type: 'findC', seq: ['C4'], label: '搵 2 粒黑鍵隔籬嘅 Do (C)！', say: 'Find C, right next to the two black keys!', hint: true, hiBlack2: true },
        { type: 'low',   seq: ['C4'], label: '彈低音 Do (C)！', say: 'Play low C on the left!', hint: true },
        { type: 'high',  seq: ['C5'], label: '彈高音 Do (C5)！', say: 'Play high C on the right!', hint: true },
        { type: 'note',  seq: ['D4'], label: '彈 Re (D)！', say: 'Listen, and play D!', hint: true },
        { type: 'note',  seq: ['E4'], label: '彈 Mi (E)！', say: 'Listen, and play E!', hint: true },
        { type: 'pair',  seq: ['C4', 'D4'], label: '連彈 Do (C) → Re (D)！', say: 'Listen, and play C, then D!', hint: true }
      ];
      return pool[idx % pool.length];
    }
    if (lv === 'lv2') {
      const pool = [
        { type: 'mel', seq: ['C4', 'D4', 'E4'], label: 'Do → Re → Mi (C D E)', say: 'Listen closely, and play three notes!', hint: idx === 0 },
        { type: 'mel', seq: ['E4', 'D4', 'C4'], label: 'Mi → Re → Do (E D C)', say: 'Play three notes going down!', hint: false },
        { type: 'mel', seq: ['C4', 'E4', 'G4'], label: 'Do → Mi → Sol (C E G)', say: 'Jump up three notes! Listen!', hint: false },
        { type: 'mel', seq: ['F4', 'G4'],       label: 'Fa → Sol (F G)', say: 'Play F, then G!', hint: false },
        { type: 'mel', seq: ['G4', 'E4', 'C4'], label: 'Sol → Mi → Do (G E C)', say: 'Jump down three notes! Listen!', hint: false }
      ];
      return pick(pool);
    }
    // lv3: 3-4 粒音小旋律
    const pool = [
      { type: 'mel', seq: ['C4', 'C4', 'G4', 'G4'], label: '小星星：C C G G', say: 'Twinkle Star! Listen and play!', hint: false },
      { type: 'mel', seq: ['E4', 'D4', 'C4', 'D4'], label: '瑪莉羊：E D C D', say: 'Little Lamb! Listen and play!', hint: false },
      { type: 'mel', seq: ['C4', 'E4', 'G4', 'C5'], label: '金幣跳：C E G 高C', say: 'Coin Jump! Listen and play!', hint: false },
      { type: 'mel', seq: ['G4', 'F4', 'E4', 'D4'], label: '落樓梯：G F E D', say: 'Walk down the stairs! Listen!', hint: false },
      { type: 'mel', seq: ['C4', 'D4', 'E4', 'F4'], label: '上樓梯：C D E F', say: 'Walk up the stairs! Listen!', hint: false }
    ];
    return pick(pool);
  }

  function pickFoeForStep(idx) {
    const canTrick = runTricksUsed < 2 && idx >= 1;
    const normals = P.FOES.filter((f) => !f.beh);
    const specials = P.FOES.filter((f) => f.beh);
    if (canTrick && Math.random() < 0.55) {
      runTricksUsed++;
      // 優先出未變好朋友嘅怪獸
      const fresh = specials.filter((f) => (st.foes[f.id] || 0) < 3);
      return pick(fresh.length ? fresh : specials);
    }
    const freshN = normals.filter((f) => (st.foes[f.id] || 0) < 3);
    return pick(freshN.length ? freshN : normals);
  }

  // ---------- 繪製橫向蘑菇王國舞台 ----------
  function renderStage(biome, foe, showFlag = false) {
    const svg = $('pn-stage');
    svg.innerHTML = '';
    // 天空漸層
    const defs = svgEl('defs');
    const lg = svgEl('linearGradient', { id: 'pnsky', x1: 0, y1: 0, x2: 0, y2: 1 });
    lg.append(svgEl('stop', { offset: '0%', 'stop-color': biome.sky1 }), svgEl('stop', { offset: '100%', 'stop-color': biome.sky2 }));
    defs.appendChild(lg);
    svg.appendChild(defs);
    svg.appendChild(svgEl('rect', { width: 1000, height: 440, fill: 'url(#pnsky)' }));

    // 雲 + 山丘
    [[140, 82, 1], [480, 62, 0.85], [820, 92, 1.1]].forEach(([x, y, s]) => {
      const g = svgEl('g', { transform: `translate(${x},${y}) scale(${s})`, opacity: 0.9 });
      g.append(svgEl('circle', { cx: 0, cy: 0, r: 24, fill: '#fff' }), svgEl('circle', { cx: 26, cy: -8, r: 28, fill: '#fff' }), svgEl('circle', { cx: 54, cy: 0, r: 22, fill: '#fff' }));
      svg.appendChild(g);
    });
    svg.appendChild(svgEl('ellipse', { cx: 210, cy: 360, rx: 190, ry: 95, fill: biome.hill, opacity: 0.7 }));
    svg.appendChild(svgEl('ellipse', { cx: 790, cy: 365, rx: 210, ry: 110, fill: biome.hill, opacity: 0.65 }));

    // 磚塊地面
    svg.appendChild(svgEl('rect', { x: 0, y: 340, width: 1000, height: 100, fill: biome.ground }));
    svg.appendChild(svgEl('rect', { x: 0, y: 332, width: 1000, height: 16, fill: biome.top }));
    for (let x = 0; x < 1000; x += 64) {
      svg.appendChild(svgEl('rect', { x: x + 2, y: 352, width: 60, height: 38, rx: 4, fill: 'none', stroke: 'rgba(0,0,0,0.18)', 'stroke-width': 3 }));
    }

    // 綠水管裝飾
    const pipe = svgEl('g', { transform: 'translate(855, 250)' });
    pipe.append(
      svgEl('rect', { x: 8, y: 20, width: 68, height: 68, fill: '#16a34a', stroke: '#14532d', 'stroke-width': 4 }),
      svgEl('rect', { x: 0, y: 0, width: 84, height: 24, rx: 6, fill: '#22c55e', stroke: '#14532d', 'stroke-width': 4 })
    );
    svg.appendChild(pipe);

    // 問號磚 ?（喺 Luca 頭頂）
    qBlock = svgEl('g', { class: 'pn-qblock', transform: 'translate(225, 118)' });
    qBlock.append(
      svgEl('rect', { width: 74, height: 74, rx: 10, fill: '#facc15', stroke: '#b45309', 'stroke-width': 5 }),
      svgEl('circle', { cx: 12, cy: 12, r: 3.5, fill: '#b45309' }),
      svgEl('circle', { cx: 62, cy: 12, r: 3.5, fill: '#b45309' }),
      svgEl('circle', { cx: 12, cy: 62, r: 3.5, fill: '#b45309' }),
      svgEl('circle', { cx: 62, cy: 62, r: 3.5, fill: '#b45309' })
    );
    const qt = svgEl('text', { x: 37, y: 54, 'text-anchor': 'middle', 'font-size': 46, 'font-weight': 900, fill: '#fff', stroke: '#92400e', 'stroke-width': 2 });
    qt.textContent = '?';
    qBlock.appendChild(qt);
    svg.appendChild(qBlock);

    // 終點旗桿（最後一關完成後顯示）
    if (showFlag) {
      const fg = svgEl('g', { transform: 'translate(740, 80)' });
      fg.append(
        svgEl('rect', { x: 0, y: 0, width: 12, height: 256, rx: 6, fill: '#e2e8f0', stroke: '#64748b', 'stroke-width': 3 }),
        svgEl('circle', { cx: 6, cy: 0, r: 14, fill: '#fde047', stroke: '#ca8a04', 'stroke-width': 3 }),
        svgEl('polygon', { points: '12,18 92,46 12,74', fill: '#ef4444', stroke: '#fff', 'stroke-width': 3 })
      );
      svg.appendChild(fg);
    }

    // 紅帽 Luca
    heroG = svgEl('g', { class: 'pn-hero-g', transform: 'translate(192, 198)' });
    heroG.innerHTML = heroSVG();
    svg.appendChild(heroG);

    // 怪獸
    foeG = svgEl('g', { class: 'pn-foe-g', transform: 'translate(640, 214)' });
    if (foe) foeG.innerHTML = foeSVG(foe);
    svg.appendChild(foeG);

    // 特效層
    fxLayer = svgEl('g', { id: 'pn-fx-layer' });
    svg.appendChild(fxLayer);
  }

  function updateHUD() {
    $('pn-stars-num').textContent = st.stars;
    const dots = $('pn-dots');
    dots.innerHTML = '';
    for (let i = 0; i < TOTAL_STEPS; i++) {
      const d = el('span', 'pn-dot' + (i < stepIdx ? ' done' : i === stepIdx ? ' now' : ''));
      dots.appendChild(d);
    }
  }

  // ---------- 示範題目音符 ----------
  async function demoTask() {
    if (!curTask) return;
    for (let i = 0; i < curTask.seq.length; i++) {
      const id = curTask.seq[i];
      const n = P.NOTES.find((x) => x.id === id);
      if (n) {
        if (keyEls[id]) keyEls[id].classList.add('pressed');
        playPianoNote(n.freq, 0.42, 0.32, true);
        await sleep(360);
        if (keyEls[id]) keyEls[id].classList.remove('pressed');
        await sleep(110);
      }
    }
  }

  function armIdleAssist() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (phase === 'ask' && curTask) {
        highlightKeys([curTask.seq[taskPos]], !!curTask.hiBlack2);
        demoTask();
        say('Tap the glowing key!');
      }
    }, 18000);
  }

  // ---------- 開始每一關 ----------
  async function startStep() {
    clearTimeout(idleTimer);
    if (stepIdx >= TOTAL_STEPS) return finishRun();
    phase = 'anim';
    $('pn-moves').hidden = true;
    $('pn-trick').hidden = true;

    curFoe = pickFoeForStep(stepIdx);
    curTask = makeTask(curLv, stepIdx);
    taskPos = 0;
    taskTries = 0;

    const biome = P.BIOMES[stepIdx % P.BIOMES.length];
    renderStage(biome, curFoe);
    updateHUD();

    $('pn-prompt').hidden = false;
    $('pn-prompt-txt').textContent = curTask.label;
    highlightKeys(curTask.hint ? [curTask.seq[0]] : [], !!curTask.hiBlack2);

    await say(curFoe.en + ' is here! ' + curTask.say);
    await demoTask();
    phase = 'ask';
    armIdleAssist();
  }

  // ---------- 收到彈琴輸入（真琴 mic 或螢幕琴鍵） ----------
  function onNoteInput(keyId, source, freq) {
    if (phase !== 'ask' || !curTask) return;
    const expectedId = curTask.seq[taskPos];
    const expNote = P.NOTES.find((n) => n.id === expectedId);
    const gotNote = P.NOTES.find((n) => n.id === keyId);
    if (!expNote || !gotNote) return;

    // 寬容八度配對：真琴收音時，只要 pitch class 啱就當啱！（除咗明確考高/低音）
    let match = false;
    if (source === 'mic' && curTask.type !== 'high' && curTask.type !== 'low') {
      match = (gotNote.pc === expNote.pc);
    } else if (source === 'mic' && curTask.type === 'high') {
      match = (gotNote.pc === 0 && freq > 350) || keyId === 'C5';
    } else if (source === 'mic' && curTask.type === 'low') {
      match = (gotNote.pc === 0 && freq < 440) || keyId === 'C4';
    } else {
      match = (keyId === expectedId);
    }

    const statKey = expNote.ltr.replace('5', '');
    if (!st.noteStats[statKey]) st.noteStats[statKey] = { ok: 0, tot: 0 };

    if (match) {
      if (taskTries === 0) st.noteStats[statKey].ok++;
      st.noteStats[statKey].tot++;
      save();
      clearTimeout(idleTimer);
      if (keyEls[expectedId]) {
        keyEls[expectedId].classList.remove('target');
        keyEls[expectedId].classList.add('correct');
        setTimeout(() => keyEls[expectedId] && keyEls[expectedId].classList.remove('correct'), 350);
      }
      playSfx('coin');
      // Luca 跳起頂 ? 磚！
      heroG.setAttribute('transform', 'translate(192, 134)');
      qBlock.classList.add('bump');
      setTimeout(() => {
        heroG.setAttribute('transform', 'translate(192, 198)');
        qBlock.classList.remove('bump');
      }, 240);

      taskPos++;
      if (taskPos >= curTask.seq.length) {
        onTaskSolved();
      } else {
        highlightKeys(curTask.hint ? [curTask.seq[taskPos]] : [], false);
        armIdleAssist();
      }
    } else {
      // 只加唔扣：答錯輕輕提示 + 亮起正確琴鍵
      taskTries++;
      playSfx('bump');
      highlightKeys([expectedId], !!curTask.hiBlack2);
      setTimeout(() => playPianoNote(expNote.freq, 0.45, 0.34, true), 260);
    }
  }

  async function onTaskSolved() {
    phase = 'pickMove';
    highlightKeys([], false);
    const earned = taskTries === 0 ? 3 : taskTries <= 2 ? 2 : 1;
    st.stars += earned;
    st.energy += earned;
    runStars += earned;
    save();
    updateHUD();

    $('pn-prompt').hidden = true;
    showMovePicker(earned === 3);
    say('Awesome! Pick a power-up!');
  }

  function showMovePicker(isPerfect) {
    const bar = $('pn-moves');
    bar.innerHTML = '';
    bar.hidden = false;
    // 顯示所有已解鎖道具
    st.unlocked.forEach((id) => {
      const m = P.MOVES.find((x) => x.id === id);
      if (!m) return;
      const b = el('button', 'pn-move-btn' + (m.gold ? ' gold' : ''));
      b.innerHTML = `<span class="ic">${m.icon}</span><span>${m.name}</span><span class="lv">Lv${moveLv(m.id)}</span>`;
      b.addEventListener('click', () => castMove(m, isPerfect));
      bar.appendChild(b);
    });
  }

  // ---------- 出招動畫 + 互動怪獸反擊 ----------
  async function castMove(move, isPerfect) {
    if (phase !== 'pickMove') return;
    phase = 'anim';
    $('pn-moves').hidden = true;

    // 訓練升級（3 粒星出招就 +1 次）
    if (isPerfect) {
      const prevLv = moveLv(move.id);
      st.moveUses[move.id] = (st.moveUses[move.id] || 0) + 1;
      save();
      if (moveLv(move.id) > prevLv) {
        await showPopup(move.icon, move.name + ' 升級！', '變咗 Lv' + moveLv(move.id) + '，威力大咗！');
      }
    }

    // 換上變身造型 + 播特效
    heroG.innerHTML = heroSVG(move.id);
    playSfx('power');
    say(move.en + '!');
    await playMoveFX(move);

    // 檢查怪獸有冇互動反擊（黃金招式一招必勝！）
    if (curFoe.beh && !move.gold) {
      await runTrick(curFoe);
      playSfx('power');
      await playMoveFX(move);
    }

    // 怪獸飛走變好朋友！
    foeG.setAttribute('transform', 'translate(1080, 60) rotate(35)');
    foeG.style.opacity = '0';
    playSfx('coin');

    const prevWins = st.foes[curFoe.id] || 0;
    st.foes[curFoe.id] = prevWins + 1;
    save();

    if (prevWins === 0) {
      await showPopup('👾', '新怪獸：' + curFoe.name, '已經加入怪獸簿！');
    } else if (prevWins === 2) {
      await showPopup('💛', curFoe.name + ' 變咗好朋友！', '金色好朋友徽章解鎖！');
    }

    // 檢查係咪儲夠音符能量解鎖新道具！
    await checkUnlockMove();

    await sleep(500);
    stepIdx++;
    startStep();
  }

  async function playMoveFX(move) {
    fxLayer.innerHTML = '';
    const lv = moveLv(move.id);
    const scale = lv === 3 ? 1.45 : lv === 2 ? 1.2 : 1;

    if (move.fx === 'giant') {
      heroG.setAttribute('transform', `translate(170, 120) scale(${1.45 * scale * 0.85})`);
      await sleep(550);
      heroG.setAttribute('transform', 'translate(192, 198)');
      return;
    }

    // 投射物動畫（火球 / 冰塊 / 龜殼 / 恐龍泡泡 / 彩虹星 / 音符大炮）
    const proj = svgEl('text', { x: 300, y: 270, 'font-size': Math.round(56 * scale) });
    proj.textContent = move.icon;
    fxLayer.appendChild(proj);
    for (let t = 0; t <= 12; t++) {
      const p = t / 12;
      const x = 300 + p * 390;
      const y = 270 - Math.abs(Math.sin(p * Math.PI * 2)) * 75;
      proj.setAttribute('x', x);
      proj.setAttribute('y', y);
      await sleep(34);
    }
    // 撞中閃星
    const boom = svgEl('text', { x: 675, y: 265, 'font-size': Math.round(78 * scale) });
    boom.textContent = '✨';
    fxLayer.appendChild(boom);
    await sleep(280);
    fxLayer.innerHTML = '';
  }

  // ---------- 7 種互動反擊小遊戲（Ultraman v28 精華） ----------
  function runTrick(foe) {
    return new Promise((resolve) => {
      phase = 'trick';
      const box = $('pn-trick');
      box.innerHTML = '<div id="pn-trick-msg"></div>';
      box.hidden = false;
      const msg = $('pn-trick-msg');
      let done = false;
      const finish = async () => {
        if (done) return;
        done = true;
        clearTimeout(autoWin);
        clearInterval(mover);
        box.hidden = true;
        playSfx('coin');
        await say('Great job! Attack again!');
        resolve();
      };
      // 45 秒自動幫手，永遠唔會卡死
      let mover = 0;
      const autoWin = setTimeout(finish, 45000);

      if (foe.beh === 'ink' || foe.beh === 'fog') {
        const isInk = foe.beh === 'ink';
        msg.textContent = isInk ? '🐙 噴墨呀！用手指抹乾淨！' : '👻 怕醜鬼躲喺霧度！抹走啲霧！';
        say(isInk ? 'Oh no, ink! Wipe it clean!' : 'Shy Ghost is hiding! Wipe away the mist!');
        let left = 7;
        for (let i = 0; i < 7; i++) {
          const b = el('div', isInk ? 'pn-ink-blob' : 'pn-fog-blob');
          const sz = 95 + Math.random() * 45;
          b.style.width = b.style.height = sz + 'px';
          b.style.left = (20 + Math.random() * 62) + '%';
          b.style.top = (28 + Math.random() * 52) + '%';
          const clearIt = () => {
            if (b.classList.contains('gone')) return;
            b.classList.add('gone');
            playSfx('pop');
            if (--left <= 0) finish();
          };
          b.addEventListener('pointerenter', clearIt);
          b.addEventListener('pointerdown', clearIt);
          box.appendChild(b);
        }
        return;
      }

      if (foe.beh === 'frost') {
        let hp = 5;
        msg.textContent = '❄️ 冰塊凍住咗！篤 5 下打爛佢！';
        say('Frozen! Tap five times to break the ice!');
        const ice = el('button', 'pn-tap-target', '🧊');
        ice.style.width = ice.style.height = '130px';
        ice.style.left = '50%';
        ice.style.top = '54%';
        ice.style.background = 'rgba(186, 230, 253, .85)';
        ice.addEventListener('pointerdown', () => {
          playSfx('pop');
          hp--;
          msg.textContent = hp > 0 ? `❄️ 仲差 ${hp} 下！` : '💥 打爛喇！';
          if (hp <= 0) finish();
        });
        box.appendChild(ice);
        return;
      }

      if (foe.beh === 'sparks') {
        let left = 6;
        msg.textContent = '💣 篤爆晒 6 粒火花波波！';
        say('Pop all six sparks!');
        for (let i = 0; i < 6; i++) {
          const sp = el('button', 'pn-tap-target', '💥');
          sp.style.width = sp.style.height = '76px';
          sp.style.left = (16 + i * 13.5) + '%';
          sp.style.top = (34 + (i % 2) * 28) + '%';
          sp.style.background = '#fb923c';
          sp.addEventListener('pointerdown', () => {
            sp.remove();
            playSfx('pop');
            if (--left <= 0) finish();
          });
          box.appendChild(sp);
        }
        return;
      }

      if (foe.beh === 'bounce' || foe.beh === 'pipes') {
        let left = 3;
        const isPipes = foe.beh === 'pipes';
        msg.textContent = isPipes ? '🌿 食人花伸頭！篤中 3 次！' : '🐢 彈彈龜周圍彈！篤中 3 次！';
        say(isPipes ? 'Tap the Pipe Plant three times!' : 'Catch the Bouncy Turtle three times!');
        const tgt = el('button', 'pn-tap-target', isPipes ? '🌿' : '🐢');
        tgt.style.width = tgt.style.height = '96px';
        tgt.style.background = isPipes ? '#e11d48' : '#22c55e';
        const spots = isPipes ? [[26, 60], [50, 60], [74, 60]] : [[25, 42], [52, 62], [75, 40], [42, 35], [68, 65]];
        const moveTgt = () => {
          const [x, y] = pick(spots);
          tgt.style.left = x + '%';
          tgt.style.top = y + '%';
        };
        moveTgt();
        mover = setInterval(moveTgt, 1250);
        tgt.addEventListener('pointerdown', () => {
          playSfx('pop');
          left--;
          if (left <= 0) finish();
          else { msg.textContent = `好準！仲差 ${left} 次！`; moveTgt(); }
        });
        box.appendChild(tgt);
        return;
      }

      // clone（魔法龜變 3 隻）
      msg.textContent = '🧙 魔法龜變咗 3 隻！篤發光嗰隻真身！';
      say('Three clones! Tap the glowing one!');
      const realIdx = Math.floor(Math.random() * 3);
      [25, 50, 75].forEach((x, i) => {
        const c = el('button', 'pn-tap-target', '🧙');
        c.style.width = c.style.height = '92px';
        c.style.left = x + '%';
        c.style.top = '54%';
        c.style.background = i === realIdx ? '#facc15' : '#7c3aed';
        c.addEventListener('pointerdown', () => {
          playSfx('pop');
          if (i === realIdx) finish();
          else { c.remove(); msg.textContent = '呢隻係分身！再篤發光嗰隻！'; }
        });
        box.appendChild(c);
      });
    });
  }

  // ---------- 解鎖新變身道具 ----------
  async function checkUnlockMove() {
    const locked = P.MOVES.filter((m) => !st.unlocked.includes(m.id));
    if (!locked.length) return;
    const next = locked[0];
    if (st.energy >= next.cost) {
      st.energy -= next.cost;
      st.unlocked.push(next.id);
      save();
      playSfx('fanfare');
      await showPopup(next.icon, '解鎖新道具：' + next.name + '！', '下一關就可以用啦！');
    }
  }

  function showPopup(ic, title, sub) {
    return new Promise((resolve) => {
      $('pn-pop-ic').textContent = ic;
      $('pn-pop-t').textContent = title;
      $('pn-pop-s').textContent = sub;
      const pop = $('pn-popup');
      pop.hidden = false;
      const close = () => { pop.hidden = true; pop.removeEventListener('click', close); clearTimeout(t); resolve(); };
      pop.addEventListener('click', close);
      const t = setTimeout(close, 2200);
    });
  }

  // ---------- 過關拉旗桿 ----------
  async function finishRun() {
    phase = 'end';
    $('pn-prompt').hidden = true;
    $('pn-moves').hidden = true;
    renderStage(P.BIOMES[0], null, true);
    heroG.setAttribute('transform', 'translate(690, 128)');
    playSfx('fanfare');

    // 煙花
    for (let i = 0; i < 6; i++) {
      const fw = svgEl('text', { x: 220 + i * 115, y: 110 + (i % 2) * 55, 'font-size': 54 });
      fw.textContent = i % 2 ? '🎆' : '✨';
      fxLayer.appendChild(fw);
      await sleep(160);
    }
    await say('Flagpole! You cleared the stage! You earned ' + runStars + ' music stars!');

    st.runs++;
    if (st.inputMode === 'mic') st.micRuns++;
    save();

    $('pn-end-hero').innerHTML = heroSVG('star');
    $('pn-end-summary').textContent = `今局獲得 ${runStars} 粒 🎵 音符星｜已解鎖 ${st.unlocked.length}/${P.MOVES.length} 個道具`;
    setScreen('end');
  }

  // ---------- 道具簿 / 怪獸簿 ----------
  let bookBackScreen = 'start';
  function openBook(kind, fromScreen) {
    bookBackScreen = fromScreen;
    const head = $('pn-book-head');
    const grid = $('pn-book-grid');
    grid.innerHTML = '';

    if (kind === 'moves') {
      head.textContent = `📖 變身道具簿 (${st.unlocked.length}/${P.MOVES.length})`;
      P.MOVES.forEach((m) => {
        const has = st.unlocked.includes(m.id);
        const c = el('button', 'pn-card' + (has ? '' : ' locked'));
        c.innerHTML = `<span class="big-ic">${has ? m.icon : '❓'}</span><span>${has ? m.name : '未解鎖'}</span><span class="sub">${has ? 'Lv' + moveLv(m.id) : '儲 ' + m.cost + ' 🎵'}</span>`;
        c.addEventListener('click', () => {
          if (has) { playSfx('power'); say(m.en + '!'); }
          else { playSfx('bump'); say('Play more piano to unlock this power-up!'); }
        });
        grid.appendChild(c);
      });
    } else {
      const met = P.FOES.filter((f) => (st.foes[f.id] || 0) > 0).length;
      head.textContent = `👾 怪獸好朋友簿 (${met}/${P.FOES.length})`;
      P.FOES.forEach((f) => {
        const w = st.foes[f.id] || 0;
        const friend = w >= 3;
        const c = el('button', 'pn-card' + (w === 0 ? ' locked' : '') + (friend ? ' friend' : ''));
        c.innerHTML = `<svg width="64" height="58" viewBox="0 0 156 128">${foeSVG(f)}</svg><span>${w > 0 ? f.name : '？？？'}</span><span class="sub">${friend ? '💛 好朋友' : w > 0 ? `遇到 ${w}/3 次` : '仲未遇到'}</span>`;
        c.addEventListener('click', () => {
          if (w > 0) { playSfx('pop'); say(f.en + '! ' + (friend ? 'Your best friend!' : f.enTip)); }
          else { playSfx('bump'); say('Play more piano to meet this monster!'); }
        });
        grid.appendChild(c);
      });
    }
    setScreen('book');
  }

  // ---------- 家長記錄（長按 3 秒） ----------
  function showParentStats() {
    const box = $('pn-stats-in');
    const rows = ['C', 'D', 'E', 'F', 'G', 'A', 'B'].map((ltr) => {
      const r = st.noteStats[ltr] || { ok: 0, tot: 0 };
      const pct = r.tot ? Math.round((r.ok / r.tot) * 100) + '%' : '—';
      return `<tr><td><b>${ltr}</b></td><td>${r.ok} / ${r.tot}</td><td>${pct}</td></tr>`;
    }).join('');
    box.innerHTML = `
      <h2>🎹 家長記錄（蘑菇音符王國）</h2>
      <p>完成局數：<b>${st.runs}</b>（真琴收音：${st.micRuns} 局）｜總音符星：<b>${st.stars}</b></p>
      <p>已解鎖道具：<b>${st.unlocked.length}/${P.MOVES.length}</b>｜好朋友怪獸：<b>${P.FOES.filter((f) => (st.foes[f.id] || 0) >= 3).length}/${P.FOES.length}</b></p>
      <table><thead><tr><th>音符</th><th>第一下啱 / 總次數</th><th>準確率</th></tr></thead><tbody>${rows}</tbody></table>
      <p style="font-size:13px;color:#475569;">提示：真琴收音模式會自動寬容八度（彈邊個八度嘅 C 都計 Do），避免初學 4 歲受挫。如果環境較嘈，可隨時按右上角切換「螢幕模式」。</p>
      <div class="btn-row">
        <button class="close" id="pn-st-close">關閉</button>
        <button class="danger" id="pn-st-reset">重設全部記錄</button>
      </div>`;
    $('pn-stats').hidden = false;
    $('pn-st-close').onclick = () => ($('pn-stats').hidden = true);
    $('pn-st-reset').onclick = () => {
      if (confirm('確定清空所有蘑菇音符王國記錄？')) {
        st = defaultState(); save(); $('pn-stats').hidden = true;
      }
    };
  }

  // ---------- 初始化事件 ----------
  function syncModeButtons() {
    $('pn-mode-mic').classList.toggle('on', st.inputMode === 'mic');
    $('pn-mode-touch').classList.toggle('on', st.inputMode === 'touch');
  }

  async function launchGame(lv) {
    if (document.body.classList.contains('pn-launch')) return;
    document.body.classList.add('pn-launch');
    curLv = lv;
    st.lastLv = lv;
    save();
    getAC();
    playSfx('jump');

    if (st.inputMode === 'mic') await startMic();
    else stopMic();

    stepIdx = 0;
    runStars = 0;
    runTricksUsed = 0;
    setScreen('play');
    document.body.classList.remove('pn-launch');
    startStep();
  }

  function init() {
    $('pn-start-hero').innerHTML = heroSVG();
    buildKeyboard();
    syncModeButtons();

    $('pn-mode-mic').onclick = () => { st.inputMode = 'mic'; save(); syncModeButtons(); };
    $('pn-mode-touch').onclick = () => { st.inputMode = 'touch'; save(); syncModeButtons(); stopMic(); };

    document.querySelectorAll('.pn-go').forEach((b) => {
      b.addEventListener('click', () => launchGame(b.dataset.lv));
    });

    $('pn-replay-btn').onclick = () => { if (curTask) demoTask(); };
    $('pn-back-start').onclick = () => { clearTimeout(idleTimer); stopMic(); setScreen('start'); };
    $('pn-mic-pill').onclick = async () => {
      if (micActive) { st.inputMode = 'touch'; stopMic(); }
      else { st.inputMode = 'mic'; await startMic(); }
      save(); syncModeButtons();
    };

    $('pn-open-moves').onclick = () => openBook('moves', 'start');
    $('pn-open-foes').onclick = () => openBook('foes', 'start');
    $('pn-end-moves').onclick = () => openBook('moves', 'end');
    $('pn-end-foes').onclick = () => openBook('foes', 'end');
    $('pn-book-back').onclick = () => setScreen(bookBackScreen);
    $('pn-again').onclick = () => launchGame(curLv);

    // 家長掣長按 3 秒
    let holdT = 0;
    const pBtn = $('pn-parent');
    pBtn.addEventListener('pointerdown', () => { holdT = setTimeout(showParentStats, 2600); });
    const cancelHold = () => clearTimeout(holdT);
    pBtn.addEventListener('pointerup', cancelHold);
    pBtn.addEventListener('pointerleave', cancelHold);
    pBtn.addEventListener('pointercancel', cancelHold);
  }

  init();
})();
