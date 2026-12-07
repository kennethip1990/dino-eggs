/*
 * 聲音引擎
 * - 一條 queue：所有語音逐段播，永遠唔會兩段重疊
 * - 每個 key：先用 audio/<key>.mp3（Web Audio 預先 decode），冇就用 Web Speech
 * - unlock()：要喺「開始」掣嘅 tap handler 入面 call
 */
const Sound = (() => {
  const V = self.VOICES;
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null;
  const buffers = {};          // key -> AudioBuffer（有錄音先有）
  let loadPromise = null;
  const voices = { yue: null, en: null, cmn: null };
  let voiceListReady = false;

  const queue = [];            // { key } | { pause } | { fn }
  let running = false;
  let generation = 0;          // clear() 時 +1，令舊 item 作廢
  let current = null;          // 而家播緊嘅嘢，用嚟中斷
  const idleWaiters = [];

  function getCtx() {
    if (!ctx && AC) {
      try { ctx = new AC(); } catch (e) { ctx = null; }
    }
    return ctx;
  }

  // ---------- 錄音載入 ----------
  function loadRecordings() {
    if (loadPromise) return loadPromise;
    const c = getCtx();
    if (!c) return (loadPromise = Promise.resolve(0));
    // 只攞 audio/index.json 列咗嘅錄音（冇清單 = 冇錄音）。以前逐個 key 試，幾百個 404 會撞 GitHub Pages rate limit
    loadPromise = fetch(V.audioDir + 'index.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : []), () => [])
      .then((list) => Promise.all((Array.isArray(list) ? list : []).filter((k) => V.clips[k]).map(async (key) => {
      try {
        const res = await fetch(V.audioDir + key + V.ext, { cache: 'no-cache' });
        if (!res.ok) return;
        const data = await res.arrayBuffer();
        if (!data.byteLength) return;
        buffers[key] = await new Promise((ok, bad) => c.decodeAudioData(data, ok, bad));
      } catch (e) { /* 冇檔或者 decode 失敗 → 用 TTS */ }
    }))).then(() => Object.keys(buffers).length);
    return loadPromise;
  }

  // ---------- 內置語音 ----------
  const norm = (s) => (s || '').toLowerCase().replace(/_/g, '-');
  function pickVoices() {
    if (!('speechSynthesis' in window)) return;
    const list = speechSynthesis.getVoices() || [];
    if (list.length) voiceListReady = true;
    for (const lang of Object.keys(V.langs)) {
      const cfg = V.langs[lang];
      const byLang = (codes) => {
        for (const code of codes) {
          const local = list.filter((v) => norm(v.lang) === code || norm(v.lang).startsWith(code + '-'));
          if (local.length) return local.find((v) => v.localService) || local[0];
        }
        return null;
      };
      let v = byLang(cfg.match);
      if (!v && cfg.nameHints.length) {
        v = list.find((x) => cfg.nameHints.some((h) => norm(x.name).includes(h))) || null;
      }
      if (!v && cfg.fallbackMatch) v = byLang(cfg.fallbackMatch);
      voices[lang] = v;
    }
  }
  if ('speechSynthesis' in window) {
    pickVoices();
    speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', pickVoices);
    // 有啲 Android 版本唔 fire voiceschanged，poll 幾次
    let tries = 0;
    const poll = setInterval(() => { pickVoices(); if (voiceListReady || ++tries > 20) clearInterval(poll); }, 250);
  }

  function speakTTS(key) {
    const clip = V.clips[key];
    return new Promise((resolve) => {
      if (!clip || !('speechSynthesis' in window)) return resolve();
      const cfg = V.langs[clip.lang];
      const u = new SpeechSynthesisUtterance(clip.text);
      u.lang = cfg.ttsLang;
      if (voices[clip.lang]) u.voice = voices[clip.lang];
      u.rate = cfg.rate;
      u.pitch = cfg.pitch;
      let done = false;
      const finish = () => { if (done) return; done = true; clearTimeout(watchdog); resolve(); };
      u.onend = finish;
      u.onerror = finish;
      // 有啲 engine 唔 fire onend：按字數估時間做保險
      const est = 1500 + clip.text.length * (clip.lang === 'yue' ? 450 : clip.lang === 'cmn' ? 400 : 150);
      const watchdog = setTimeout(finish, Math.min(est, 8000));
      current = { stop: () => { speechSynthesis.cancel(); finish(); } };
      speechSynthesis.speak(u);
    });
  }

  function playBuffer(key) {
    return new Promise((resolve) => {
      const c = getCtx();
      const src = c.createBufferSource();
      src.buffer = buffers[key];
      const gain = c.createGain();
      gain.gain.value = 1;
      src.connect(gain).connect(c.destination);
      let done = false;
      const finish = () => { if (done) return; done = true; clearTimeout(watchdog); resolve(); };
      src.onended = finish;
      const watchdog = setTimeout(finish, buffers[key].duration * 1000 + 1500);
      current = { stop: () => { try { src.stop(); } catch (e) {} finish(); } };
      src.start();
    });
  }

  function playKey(key) {
    if (buffers[key] && ctx && ctx.state === 'running') return playBuffer(key);
    if (V.clips[key] && V.clips[key].noTts) return Promise.resolve();   // 例如字母音：冇錄音就唔讀
    return speakTTS(key);
  }
  const has = (key) => !!buffers[key];

  // ---------- Queue ----------
  async function pump() {
    if (running) return;
    running = true;
    while (queue.length) {
      const item = queue.shift();
      const gen = generation;
      if (item.fn) { try { item.fn(); } catch (e) { console.error(e); } }
      else if (item.pause) await new Promise((r) => setTimeout(r, item.pause));
      else if (item.key) await playKey(item.key);
      current = null;
      if (gen !== generation) break;
    }
    running = false;
    if (!queue.length) idleWaiters.splice(0).forEach((r) => r());
    if (queue.length) pump();
  }

  /** 加一串嘢入 queue。items: 'key' | {pause:ms} | {fn} ；回傳 Promise（呢串播完時 resolve） */
  function say(items) {
    return new Promise((resolve) => {
      for (const it of items) queue.push(typeof it === 'string' ? { key: it } : it);
      queue.push({ fn: resolve });
      pump();
    });
  }

  /** 中斷而家播緊嘅嘢 + 清空 queue（例如家長區、轉畫面） */
  function clear() {
    generation++;
    queue.length = 0;
    if (current) current.stop();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    idleWaiters.splice(0).forEach((r) => r());
  }

  const isBusy = () => running || queue.length > 0;
  const whenIdle = () => isBusy() ? new Promise((r) => idleWaiters.push(r)) : Promise.resolve();

  // ---------- 解鎖（一定要喺 tap handler 入面 call） ----------
  function unlock() {
    const c = getCtx();
    if (c) {
      if (c.state !== 'running') c.resume();
      try { // 播一個無聲 buffer
        const b = c.createBuffer(1, 1, 22050);
        const s = c.createBufferSource();
        s.buffer = b; s.connect(c.destination); s.start(0);
      } catch (e) {}
    }
    if ('speechSynthesis' in window) {
      try {
        const u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        speechSynthesis.speak(u);
      } catch (e) {}
    }
    // iOS 17+：唔受靜音掣影響
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  }

  // ---------- 合成音效（輕柔，唔使檔案） ----------
  function tone(freqFrom, freqTo, dur, type, vol, delay) {
    const c = getCtx();
    if (!c || c.state !== 'running') return;
    const t0 = c.currentTime + (delay || 0);
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freqFrom, t0);
    o.frequency.exponentialRampToValueAtTime(freqTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }
  const sfx = {
    pop()   { tone(520, 880, 0.18, 'sine', 0.12); },
    hatch() { tone(784, 784, 0.35, 'triangle', 0.07); tone(988, 988, 0.4, 'triangle', 0.06, 0.12); tone(1175, 1175, 0.5, 'triangle', 0.05, 0.24); },
    soft()  { tone(440, 520, 0.25, 'sine', 0.05); },
    zap()   { tone(500, 1300, 0.28, 'triangle', 0.07); },
    thump() { tone(160, 60, 0.35, 'sine', 0.16); },
    whoosh(){ tone(260, 900, 0.5, 'sine', 0.05); },
    roar()  { tone(210, 80, 0.7, 'sawtooth', 0.045); tone(150, 60, 0.7, 'triangle', 0.12); },
    bubble(){ tone(700, 1500, 0.12, 'sine', 0.1); tone(1100, 1800, 0.1, 'sine', 0.06, 0.08); },
    boing() { tone(180, 520, 0.18, 'sine', 0.12); tone(520, 260, 0.25, 'sine', 0.08, 0.16); },
    beam()  { tone(880, 1320, 0.4, 'sine', 0.05); tone(660, 990, 0.4, 'triangle', 0.03); },
    ding()  { tone(784, 783, 0.6, 'sine', 0.12); tone(622, 621, 0.9, 'sine', 0.12, 0.45); },
    click() { tone(1400, 500, 0.06, 'square', 0.03); tone(900, 300, 0.09, 'square', 0.025, 0.08); },
    saber() { tone(110, 190, 0.45, 'sawtooth', 0.035); tone(220, 380, 0.4, 'triangle', 0.05); },
    clash() { tone(1700, 500, 0.14, 'square', 0.025); tone(820, 260, 0.3, 'sawtooth', 0.04, 0.04); },
    // 跳舞音樂（原創短旋律，彈跳 arpeggio）：回傳幾多秒
    dance() {
      const seq = [523, 659, 784, 659, 587, 740, 880, 740, 523, 659, 784, 1047, 988, 784, 659, 523];
      seq.forEach((f, i) => { tone(f, f * 0.999, 0.2, 'triangle', 0.07, i * 0.22); if (i % 2 === 0) tone(130, 60, 0.15, 'sine', 0.12, i * 0.22); });
      return seq.length * 0.22;
    },
    // 生日歌（傳統旋律）：回傳幾多秒
    song() {
      const N = { G4: 392, A4: 440, B4: 494, C5: 523, D5: 587, E5: 659, F5: 698, G5: 784 };
      const seq = [['G4', .3], ['G4', .15], ['A4', .45], ['G4', .45], ['C5', .45], ['B4', .9],
        ['G4', .3], ['G4', .15], ['A4', .45], ['G4', .45], ['D5', .45], ['C5', .9],
        ['G4', .3], ['G4', .15], ['G5', .45], ['E5', .45], ['C5', .45], ['B4', .45], ['A4', .9],
        ['F5', .3], ['F5', .15], ['E5', .45], ['C5', .45], ['D5', .45], ['C5', 1.1]];
      let t = 0;
      for (const [n, d] of seq) { tone(N[n], N[n] * 0.999, d * 0.92, 'triangle', 0.08, t); t += d; }
      return t;
    }
  };

  return {
    unlock, loadRecordings, say, clear, isBusy, whenIdle, sfx, playKey, has,
    status() {
      return {
        recorded: Object.keys(buffers).slice().sort(),
        totalKeys: Object.keys(V.clips).length,
        yueVoice: voices.yue ? voices.yue.name + ' (' + voices.yue.lang + ')' : null,
        enVoice: voices.en ? voices.en.name + ' (' + voices.en.lang + ')' : null,
        cmnVoice: voices.cmn ? voices.cmn.name + ' (' + voices.cmn.lang + ')' : null,
        voiceListReady,
        allVoices: ('speechSynthesis' in window) ? speechSynthesis.getVoices().map((v) => v.lang + ' · ' + v.name) : [],
        ttsSupported: 'speechSynthesis' in window
      };
    },
    refreshVoices: pickVoices
  };
})();
