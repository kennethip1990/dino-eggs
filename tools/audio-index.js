// 用法：node tools/audio-index.js → 掃 audio/*.mp3，寫 audio/index.json（app 只會攞清單入面嘅錄音）
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'audio');
const keys = fs.readdirSync(dir).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)).sort();
fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(keys) + '\n');
console.log(keys.length + ' 段錄音 → audio/index.json');
