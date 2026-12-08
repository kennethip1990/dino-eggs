// 用法：node tools/list-recordings.js  → 印出 README 用嘅錄音清單（markdown table）
const vm = require('vm'), fs = require('fs'), path = require('path');
global.self = global;
for (const f of ['words.js', 'family.js', 'animals.js', 'jedi-words.js', 'mecha-words.js', 'robo-words.js', 'light-words.js', 'time-words.js', 'mon-data.js', 'beam-data.js', 'voices.js']) vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'));
// Mecha-Rex 嘅 w_ / ts_ 同 Jedi 共用前綴，用 id 分開
const MK = new Set(self.MECHA_UNIT.things.map((t) => t.id));
const isMecha = (k) => MK.has(k.replace(/^(w|ts)_/, ''));
const groups = [
  ['數數（撳蛋時）', /^(yue|en)_\d+$/],
  ['開場（每局開始）', /_intro_/],
  ['總數（慶祝時）', /_total_/],
  ['讚賞（隨機一句）', /^praise_/],
  ['恐龍名（揀恐龍時）', /_dino_/],
  ['結束（瞓覺）', /^(yue|en)_bye$/],
  ['英雄認字：生字', /^word_/],
  ['英雄認字：句子', /^hero_/],
  ['英雄打怪獸短片', /^battle_/],
  ['生日派對：生字', /^fam_/],
  ['生日派對：打招呼', /^greet_/],
  ['生日派對：句子', /^(pty_|syn_)/],
  ['生日派對：派嘢（後面接名）', /^(give|first|then)_/],
  ['生日派對：小記者問題', /^(q|hint|mic)_/],
  ['生日派對結局', /^(pm|pb|pc)_/],
  ['Super Rex：動物名', /^an_/],
  ['Super Rex：叫聲', /^snd_/],
  ['Super Rex：問題', /^rex_where_/],
  ['Super Rex：句子', /^(rex_(?!where_)|legs_)/],
  ['Super Rex 打怪獸短片', /^rbat_/],
  ['英雄結局：黑雲怪 / 外星人 / 火山怪 / 八爪魚', /^(cloud|ufo|vol|oct)_/],
  ['Super Rex 結局：龍捲風 / 隕石', /^(torn|met)_/],
  ['恐龍搵蛋：特別恐龍BB', /_(special|sp_\w+)$/],
  ['ABC 貪食蛇：字母', /^ltr_/],
  ['ABC 貪食蛇：句子 + 結局', /^snk_/],
  ['貼紙', /^(sticker|unlock|locked)_/],
  ['秘密短片：怪獸大王', /^boss_/],
  ['Jedi Luca：生字', /^w_/, (k) => !isMecha(k)],
  ['Jedi Luca：句子（Truth Saber）', /^ts_/, (k) => !isMecha(k)],
  ['Jedi Luca：字母音（phonics，未錄之前讀字母名）', /^ph_/],
  ['Jedi Luca：旁白 + Sith', /^(jd|sith)_/],
  ['Jedi Luca 結局', /^(dro|shp|sab)_/],
  ['Mecha-Rex：生字（VCe + 陷阱圖 + magic e）', /^w_/, isMecha],
  ['Mecha-Rex：句子（✓✗）', /^ts_/, isMecha],
  ['Mecha-Rex：陷阱圖改正', /^no_/],
  ['Mecha-Rex：方位字 + 方位句子', /^(pw|pp)_/],
  ['Mecha-Rex：旁白 + Mecha-Rex + baby droid', /^(mx|mr|bb)_/],
  ['Mecha-Rex 結局', /^(xc|rk|gd|df|dn|cd)_/],
  ['機甲 Luca：生字（digraph + ee / ea + 陷阱圖）', /^rw_/],
  ['機甲 Luca：句子（✓✗）', /^rs_/],
  ['機甲 Luca：陷阱圖改正', /^rn_/],
  ['機甲 Luca：digraph 音（未錄之前讀字母名）', /^dg_/],
  ['機甲 Luca：旁白 + Gloop', /^(rb|gm)_/],
  ['機甲 Luca 結局', /^(cn|pu|pt)_/],
  ['光之巨人：生字', /^lw_/],
  ['光之巨人：句子（✓✗）', /^ls_/],
  ['光之巨人：陷阱圖改正', /^ln_/],
  ['光之巨人：字母拍檔音（未錄之前讀字母名）', /^lo_/],
  ['光之巨人：旁白', /^li_/],
  ['光之巨人結局', /^(lb|lv|lc|lg)_/],
  ['恐龍時光機：生詞', /^tw_/],
  ['恐龍時光機：單字（砌詞用）', /^tc_/],
  ['恐龍時光機：旁白', /^tm_/],
  ['恐龍時光機結局', /^(tn|tb|tx)_/],
  ['怪獸收集隊：怪獸名', /^mn_n_/],
  ['怪獸收集隊：旁白', /^mn_(?!n_)/],
  ['怪獸果子店：旁白', /^sh_/],
  ['普通話怪獸島：詞語（普通話）', /^zh_/],
  ['普通話怪獸島：數字 + 怪獸回應（普通話）', /^zh[nm]_/],
  ['普通話怪獸島：旁白', /^pt_/],
  ['赤洲化石獵人（3D）', /^fs_/],
  ['光線訓練營：字', /^bm_ch_/],
  ['光線訓練營：招式名', /^bm_[mpsg]_/],
  ['光線訓練營：敵人出場 + 怪獸簿介紹', /^bm_[en]_/],
  ['光線訓練營：互動反擊', /^bm_t_/],
  ['光線訓練營：旁白', /^bm_(?!ch_|e_|n_|t_|[mpsg]_)/]
];
const clips = self.VOICES.clips;
const out = [];
for (const [title, re, keep] of groups) {
  out.push(`\n**${title}**\n`, '| 檔名 | 語言 | 要讀 |', '|---|---|---|');
  const keys = Object.keys(clips).filter((k) => re.test(k) && (!keep || keep(k)));
  keys.sort((a, b) => {
    const na = +(a.match(/\d+$/) || [0])[0], nb = +(b.match(/\d+$/) || [0])[0];
    return na - nb || (a.startsWith('yue') ? -1 : 1);
  });
  for (const k of keys) out.push(`| \`${k}.mp3\` | ${clips[k].lang === 'yue' ? '廣東話' : clips[k].lang === 'cmn' ? '普通話' : 'English'} | ${clips[k].text} |`);
}
console.log(out.join('\n'));
