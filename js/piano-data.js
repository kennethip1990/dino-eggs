/* 蘑菇音符王國（piano.html）資料：音符、關卡、15 招變身道具、12 隻原創怪獸 */
(function (root) {
  // 標準 C4–C5 白鍵（彩虹音符配色，貼近幼兒音樂教具）
  const NOTES = [
    { id: 'C4', pc: 0, sol: 'Do',  ltr: 'C', freq: 261.63, color: '#ef4444', dark: '#b91c1c', say: 'C 音' },
    { id: 'D4', pc: 2, sol: 'Re',  ltr: 'D', freq: 293.66, color: '#f97316', dark: '#c2410c', say: 'D 音' },
    { id: 'E4', pc: 4, sol: 'Mi',  ltr: 'E', freq: 329.63, color: '#eab308', dark: '#a16207', say: 'E 音' },
    { id: 'F4', pc: 5, sol: 'Fa',  ltr: 'F', freq: 349.23, color: '#22c55e', dark: '#15803d', say: 'F 音' },
    { id: 'G4', pc: 7, sol: 'Sol', ltr: 'G', freq: 392.00, color: '#06b6d4', dark: '#0e7490', say: 'G 音' },
    { id: 'A4', pc: 9, sol: 'La',  ltr: 'A', freq: 440.00, color: '#3b82f6', dark: '#1d4ed8', say: 'A 音' },
    { id: 'B4', pc: 11, sol: 'Si', ltr: 'B', freq: 493.88, color: '#a855f7', dark: '#7e22ce', say: 'B 音' },
    { id: 'C5', pc: 0, sol: '高Do', ltr: 'C5', freq: 523.25, color: '#f43f5e', dark: '#be123c', say: '高音 C' }
  ];

  // 黑鍵位置（以白鍵 index 0..7 計算，2 粒黑鍵 + 3 粒黑鍵，方便初學者認位）
  const BLACKS = [
    { id: 'C#4', after: 0, group: 2, freq: 277.18 },
    { id: 'D#4', after: 1, group: 2, freq: 311.13 },
    { id: 'F#4', after: 3, group: 3, freq: 369.99 },
    { id: 'G#4', after: 4, group: 3, freq: 415.30 },
    { id: 'A#4', after: 5, group: 3, freq: 466.16 }
  ];

  // 3 個難度路線（配合初學 1 個月 → 漸進）
  const LEVELS = [
    { id: 'lv1', name: '1 認鍵', icon: '🍄', desc: '搵 Do（2 粒黑鍵隔籬）、高低音、Do Re Mi' },
    { id: 'lv2', name: '2 五音', icon: '🔥', desc: 'C D E F G 聽音模仿（2 至 3 粒音）' },
    { id: 'lv3', name: '3 旋律', icon: '⭐', desc: '3 至 4 粒音小旋律 + 大小聲挑戰' }
  ];

  // 3 個變身世界（每個世界 5 招 = 共 15 招；每世界第 1 招開局即有）
  const WORLDS = [
    { id: 'classic', name: '經典變身', color: '#ef4444', bg: '#fee2e2', icon: '🍄' },
    { id: 'animal',  name: '動物變身', color: '#22c55e', bg: '#dcfce7', icon: '🦖' },
    { id: 'gadget',  name: '機關大招', color: '#3b82f6', bg: '#dbeafe', icon: '🔨' }
  ];

  const MOVES = [
    // Classic
    { id: 'shroom',    world: 'classic', name: '超級大蘑菇', en: 'Super Mushroom',  icon: '🍄', cost: 0,  color: '#ef4444', fx: 'giant' },
    { id: 'fire',      world: 'classic', name: '火球花',     en: 'Fire Flower',     icon: '🔥', cost: 6,  color: '#f97316', fx: 'fireball' },
    { id: 'ice',       world: 'classic', name: '冰凍花',     en: 'Ice Flower',      icon: '❄️', cost: 10, color: '#38bdf8', fx: 'ice' },
    { id: 'star',      world: 'classic', name: '彩虹無敵星', en: 'Rainbow Star',    icon: '⭐', cost: 12, color: '#facc15', fx: 'star' },
    { id: 'mega',      world: 'classic', name: '黃金皇冠星', en: 'Golden Crown',    icon: '👑', cost: 14, color: '#fbbf24', fx: 'mega', gold: true },
    // Animal
    { id: 'tanooki',   world: 'animal',  name: '飛天尾巴',   en: 'Flying Tail',     icon: '🦝', cost: 0,  color: '#b45309', fx: 'spin' },
    { id: 'frog',      world: 'animal',  name: '青蛙彈跳裝', en: 'Frog Suit',       icon: '🐸', cost: 8,  color: '#22c55e', fx: 'splash' },
    { id: 'dino',      world: 'animal',  name: '恐龍拍檔',   en: 'Dino Buddy',      icon: '🦖', cost: 10, color: '#16a34a', fx: 'dino' },
    { id: 'cat',       world: 'animal',  name: '貓貓神爪',   en: 'Cat Claws',       icon: '🐱', cost: 12, color: '#f59e0b', fx: 'claw' },
    { id: 'bee',       world: 'animal',  name: '蜜蜂飛飛',   en: 'Honey Bee',       icon: '🐝', cost: 14, color: '#eab308', fx: 'notes' },
    // Gadget
    { id: 'shell',     world: 'gadget',  name: '旋轉龜殼',   en: 'Spinning Shell',  icon: '🐢', cost: 0,  color: '#10b981', fx: 'shell' },
    { id: 'hammer',    world: 'gadget',  name: '巨型鐵鎚',   en: 'Mega Hammer',     icon: '🔨', cost: 8,  color: '#6366f1', fx: 'hammer' },
    { id: 'boomerang', world: 'gadget',  name: '迴旋鏢',     en: 'Boomerang',       icon: '🪃', cost: 10, color: '#0ea5e9', fx: 'boom' },
    { id: 'cloud',     world: 'gadget',  name: '閃電筋斗雲', en: 'Thunder Cloud',   icon: '☁️', cost: 12, color: '#a855f7', fx: 'bolt' },
    { id: 'cannon',    world: 'gadget',  name: '音符大炮',   en: 'Music Cannon',    icon: '🎵', cost: 14, color: '#ec4899', fx: 'cannon', gold: true }
  ];

  // 12 隻原創蘑菇王國風怪獸（5 隻普通 + 7 隻互動反擊怪；打贏 3 次變好朋友！）
  const FOES = [
    { id: 'goom',     name: '栗子仔',     en: 'Little Chestnut', color: '#a16207', accent: '#fde68a', beh: null,     tip: '行路搖下搖下',               enTip: 'Waddles along!' },
    { id: 'beetle',   name: '鐵甲甲蟲',   en: 'Blue Beetle',     color: '#1d4ed8', accent: '#93c5fd', beh: null,     tip: '硬硬藍色龜殼',               enTip: 'Shiny blue shell!' },
    { id: 'shy',      name: '面具小兵',   en: 'Mask Kid',        color: '#dc2626', accent: '#ffffff', beh: null,     tip: '戴住白色面具跳跳下',         enTip: 'Bounces in a white mask!' },
    { id: 'spiny',    name: '刺刺龜',     en: 'Spiny Shell',     color: '#b91c1c', accent: '#fef08a', beh: null,     tip: '背脊有尖刺',                 enTip: 'Watch out for the spikes!' },
    { id: 'mole',     name: '黑超鼴鼠',   en: 'Cool Mole',       color: '#78350f', accent: '#fbbf24', beh: null,     tip: '戴住太陽眼鏡彈出嚟',         enTip: 'Pops up in sunglasses!' },
    // 互動反擊怪（Ultraman v28 精華移植！）
    { id: 'koopa',    name: '彈彈龜',     en: 'Bouncy Turtle',   color: '#16a34a', accent: '#fde047', beh: 'bounce', tip: '縮入龜殼周圍彈，篤中三下就停', enTip: 'Tap three times to stop it!' },
    { id: 'plant',    name: '水管食人花', en: 'Pipe Plant',      color: '#e11d48', accent: '#22c55e', beh: 'pipes',  tip: '由三條綠水管彈出嚟，篤佢三下', enTip: 'Pops out of the green pipes!' },
    { id: 'squid',    name: '噴墨魷魚',   en: 'Inky Squid',      color: '#f8fafc', accent: '#334155', beh: 'ink',    tip: '會噴墨遮住畫面，用手指抹乾淨', enTip: 'Splashes ink! Wipe it clean!' },
    { id: 'cloudfoe', name: '冰冰雲',     en: 'Frost Cloud',     color: '#38bdf8', accent: '#e0f2fe', beh: 'frost',  tip: '會凍住問號磚，篤五下打爛塊冰', enTip: 'Tap five times to break the ice!' },
    { id: 'boo',      name: '怕醜鬼',     en: 'Shy Ghost',       color: '#e2e8f0', accent: '#94a3b8', beh: 'fog',    tip: '躲喺白霧入面，抹走迷霧搵佢',   enTip: 'Hides in the mist!' },
    { id: 'bomb',     name: '滴答彈',     en: 'Tick-Tock Bomb',  color: '#1e293b', accent: '#f97316', beh: 'sparks', tip: '噴出彩色火花波波，篤爆晒佢',   enTip: 'Pop all the sparks!' },
    { id: 'magi',     name: '魔法龜',     en: 'Magic Turtle',    color: '#7c3aed', accent: '#fde047', beh: 'clone',  tip: '會變身三個分身，搵出真身或者再出招', enTip: 'Makes three magic clones!' }
  ];

  // 關卡背景主題（每局 5 關自動輪換）
  const BIOMES = [
    { id: 'grass',  name: '蘑菇草地', sky1: '#49b6ff', sky2: '#a8e6ff', hill: '#4ade80', ground: '#c26d2d', top: '#22c55e' },
    { id: 'pipe',   name: '地下水管', sky1: '#1e293b', sky2: '#334155', hill: '#15803d', ground: '#475569', top: '#38bdf8' },
    { id: 'cloud',  name: '彩虹雲端', sky1: '#60a5fa', sky2: '#fce7f3', hill: '#f8fafc', ground: '#fbbf24', top: '#fde047' },
    { id: 'castle', name: '音符城堡', sky1: '#4c1d95', sky2: '#7c3aed', hill: '#374151', ground: '#6b7280', top: '#f59e0b' }
  ];

  root.PIANO = { NOTES, BLACKS, LEVELS, WORLDS, MOVES, FOES, BIOMES };
})(typeof self !== 'undefined' ? self : this);
