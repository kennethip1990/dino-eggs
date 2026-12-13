/*
 * 聲音設定 — 所有語音集中喺呢度管理。
 * 每段聲音一個 key；遊戲會先試 audio/<key>.mp3，冇就用內置語音 (Web Speech)。
 * 改句子：直接改下面 text。改完記得 README 嘅錄音清單同步 (node tools/list-recordings.js)。
 *
 * 呢個 file 亦會被 sw.js importScripts，所以用 `self` 唔用 `window`。
 */
(function (root) {
  // 數數用「二」，講數量用「兩」
  const YUE_COUNT = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const YUE_QTY   = ['一', '兩', '三', '四', '五', '六', '七', '八', '九', '十'];
  const EN_NUM    = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const clips = {};
  for (let i = 0; i < 10; i++) {
    const n = i + 1;
    clips['yue_' + n]       = { lang: 'yue', text: YUE_COUNT[i] };
    clips['en_' + n]        = { lang: 'en',  text: EN_NUM[i] };
    clips['yue_intro_' + n] = { lang: 'yue', text: '幫我搵返' + YUE_QTY[i] + '隻蛋呀！' };
    clips['en_intro_' + n]  = { lang: 'en',  text: 'Help me find ' + EN_NUM[i] + (n === 1 ? ' egg!' : ' eggs!') };
    clips['yue_total_' + n] = { lang: 'yue', text: YUE_QTY[i] + '隻蛋！' };
    clips['en_total_' + n]  = { lang: 'en',  text: cap(EN_NUM[i]) + (n === 1 ? ' egg!' : ' eggs!') };
  }
  clips.praise_1 = { lang: 'yue', text: '好叻呀！' };
  clips.praise_2 = { lang: 'yue', text: '多謝你幫我搵返啲蛋！' };
  clips.praise_3 = { lang: 'en',  text: 'Great job!' };
  clips.praise_4 = { lang: 'en',  text: 'You did it!' };
  // 揀恐龍嗰陣讀佢個名
  clips.yue_dino_brachio = { lang: 'yue', text: '腕龍' };
  clips.en_dino_brachio  = { lang: 'en',  text: 'Brachiosaurus' };
  clips.yue_dino_trex    = { lang: 'yue', text: '暴龍' };
  clips.en_dino_trex     = { lang: 'en',  text: 'T-Rex' };
  clips.yue_dino_trice   = { lang: 'yue', text: '三角龍' };
  clips.en_dino_trice    = { lang: 'en',  text: 'Triceratops' };
  // ---- 英雄認字（淨係廣東話）----
  if (root.WORD_UNIT) {
    for (const w of root.WORD_UNIT.words) clips['word_' + w.id] = { lang: 'yue', text: w.text };
  }
  clips.hero_hi     = { lang: 'yue', text: '我係機械人英雄！壞蛋偷咗我啲裝備，幫我搵返啦！' };
  clips.hero_find   = { lang: 'yue', text: '幫我搵' };
  clips.hero_where  = { lang: 'yue', text: '呢個字喺我身上邊度呀？' };
  clips.hero_yes_1  = { lang: 'yue', text: '啱喇！' };
  clips.hero_yes_2  = { lang: 'yue', text: '好叻呀！' };
  clips.hero_yes_3  = { lang: 'yue', text: '好犀利！' };
  clips.hero_power  = { lang: 'yue', text: '裝備齊晒，變身！' };
  clips.hero_test   = { lang: 'yue', text: '而家考吓你！' };
  clips.battle_alarm = { lang: 'yue', text: '哎呀！有怪獸嚟搞亂個城市！' };
  clips.battle_go    = { lang: 'yue', text: '英雄出動！愛心炮，發射！' };
  clips.battle_sorry = { lang: 'yue', text: '對唔住呀，我唔再搞亂喇！' };
  clips.battle_win   = { lang: 'yue', text: '打敗怪獸喇！好嘢！' };
  clips.hero_bye    = { lang: 'yue', text: '多謝你幫我！英雄要去救人喇，拜拜！' };
  // ---- 恐龍生日派對（單元四：家庭/人物，淨係廣東話）----
  if (root.FAMILY_UNIT) {
    for (const w of root.FAMILY_UNIT.people) {
      clips['fam_' + w.id]   = { lang: 'yue', text: w.text };
      clips['greet_' + w.id] = { lang: 'yue', text: w.text + '好！' };
    }
    for (const g of root.FAMILY_UNIT.groups) clips['fam_' + g.id] = { lang: 'yue', text: g.text };
  }
  clips.fam_adult    = { lang: 'yue', text: '大人' };
  clips.pty_hi       = { lang: 'yue', text: '今日係小暴龍生日！Luca，幫手招呼客人啦！' };
  clips.pty_who      = { lang: 'yue', text: '係邊個嚟咗呀？' };
  clips.pty_greet    = { lang: 'yue', text: '同佢打招呼，講：' };
  clips.pty_reply    = { lang: 'yue', text: '你好呀！你好有禮貌呀！' };
  clips.pty_yes_1    = { lang: 'yue', text: '啱喇！' };
  clips.pty_yes_2    = { lang: 'yue', text: '好叻呀！' };
  clips.pty_yes_3    = { lang: 'yue', text: '好犀利！' };
  clips.pty_give     = { lang: 'yue', text: '而家幫手派嘢食！聽清楚先好拎呀！' };
  clips.pty_again    = { lang: 'yue', text: '再聽多次：' };
  clips.pty_thanks   = { lang: 'yue', text: '多謝你！' };
  clips.pty_sit      = { lang: 'yue', text: '大人坐呢邊，小朋友坐嗰邊。' };
  clips.pty_sit_q    = { lang: 'yue', text: '睇吓張咭，佢坐邊度呀？' };
  clips.pty_is_adult = { lang: 'yue', text: '係大人！' };
  clips.pty_is_kid   = { lang: 'yue', text: '係小朋友！' };
  clips.syn_fuqin    = { lang: 'yue', text: '父親即係爸爸！' };
  clips.syn_muqin    = { lang: 'yue', text: '母親即係媽媽！' };
  clips.pty_photo    = { lang: 'yue', text: '大家埋位，影張家人大合照！' };
  clips.pty_cheese   = { lang: 'yue', text: '三、二、一，茄子！' };
  clips.pty_photo_ok = { lang: 'yue', text: '好靚呀！' };
  clips.pty_bye      = { lang: 'yue', text: '多謝你幫手！今日好開心呀！拜拜！' };
  // 派嘢：「攞蛋糕畀」+「爺爺」；兩步：「先攞…畀」+ 名 +「再攞…畀」+ 名
  for (const [id, name] of [['cake', '蛋糕'], ['drink', '汽水'], ['balloon', '氣球']]) {
    clips['give_' + id]  = { lang: 'yue', text: '攞' + name + '畀' };
    clips['first_' + id] = { lang: 'yue', text: '先攞' + name + '畀' };
    clips['then_' + id]  = { lang: 'yue', text: '再攞' + name + '畀' };
  }
  // 小記者問題（面試常見題）：問題 + 示範答法
  clips.q_family    = { lang: 'yue', text: 'Luca，你屋企有咩人呀？' };
  clips.hint_family = { lang: 'yue', text: '你可以咁講：我屋企有爸爸、媽媽……' };
  clips.q_play      = { lang: 'yue', text: '你最鍾意同屋企邊個玩呀？玩咩呀？' };
  clips.hint_play   = { lang: 'yue', text: '你可以咁講：我最鍾意同爺爺玩恐龍。' };
  clips.q_name      = { lang: 'yue', text: '你叫咩名呀？今年幾多歲呀？' };
  clips.hint_name   = { lang: 'yue', text: '你可以咁講：我叫Luca，今年四歲。' };
  clips.q_gift      = { lang: 'yue', text: '你生日想要咩禮物呀？點解呀？' };
  clips.hint_gift   = { lang: 'yue', text: '你可以咁講：我想要恐龍，因為我好鍾意恐龍。' };
  clips.mic_tap     = { lang: 'yue', text: '撳個咪，講俾我聽！' };
  clips.mic_listen  = { lang: 'yue', text: '我聽吓你講咩……' };
  clips.mic_great   = { lang: 'yue', text: '講得好好呀！好叻！' };
  clips.mic_none    = { lang: 'yue', text: '講俾爸爸媽媽聽啦！講完撳一下個咪。' };
  // 結局
  clips.pm_alarm  = { lang: 'yue', text: '哎呀！怪獸偷咗個蛋糕！' };
  clips.pm_go     = { lang: 'yue', text: '彩帶炮，發射！' };
  clips.pm_sorry  = { lang: 'yue', text: '對唔住呀！我都好想食蛋糕！' };
  clips.pm_win    = { lang: 'yue', text: '唔緊要！大家一齊食啦！' };
  clips.pb_alarm  = { lang: 'yue', text: '嘩！氣球拉咗小暴龍上天！' };
  clips.pb_go     = { lang: 'yue', text: 'Luca，快啲撳爆啲氣球！' };
  clips.pb_win    = { lang: 'yue', text: '安全降落！好嘢！' };
  clips.pc_wish   = { lang: 'yue', text: '許個願，吹蠟燭啦！' };
  clips.pc_blow   = { lang: 'yue', text: '用力吹！或者撳蠟燭都得！' };
  clips.pc_win    = { lang: 'yue', text: '生日快樂！' };
  // ---- Super Rex 英文（全英文）----
  if (root.ANIMAL_UNIT) {
    for (const a of root.ANIMAL_UNIT.animals) {
      clips['an_' + a.id]        = { lang: 'en', text: cap(a.word) + '!' };
      clips['snd_' + a.id]       = { lang: 'en', text: a.sound };
      clips['rex_where_' + a.id] = { lang: 'en', text: 'Where’s the ' + a.word + '?' };
    }
  }
  clips.rex_hi     = { lang: 'en', text: 'Super Rex to the rescue!' };
  clips.rex_intro  = { lang: 'en', text: 'Hi Luca! A naughty monster trapped the animals in bubbles. Let’s save them!' };
  clips.rex_yes_1  = { lang: 'en', text: 'Yes!' };
  clips.rex_yes_2  = { lang: 'en', text: 'Well done!' };
  clips.rex_yes_3  = { lang: 'en', text: 'Great job, Luca!' };
  clips.rex_read   = { lang: 'en', text: 'Now let’s read!' };
  clips.rex_read_q = { lang: 'en', text: 'What does it say?' };
  clips.rex_legs   = { lang: 'en', text: 'Let’s count legs!' };
  clips.rex_legs_q = { lang: 'en', text: 'Two legs or four legs?' };
  clips.rex_count  = { lang: 'en', text: 'Let’s count!' };
  clips.legs_2     = { lang: 'en', text: 'Two legs!' };
  clips.legs_4     = { lang: 'en', text: 'Four legs!' };
  clips.rbat_alarm = { lang: 'en', text: 'Oh no! The monster is back!' };
  clips.rbat_go    = { lang: 'en', text: 'Super Rex, big roar!' };
  clips.rbat_sorry = { lang: 'en', text: 'Sorry! I’ll be nice now.' };
  clips.rbat_win   = { lang: 'en', text: 'Hooray! Super Rex saves the day!' };
  clips.rex_bye    = { lang: 'en', text: 'Thank you, Luca! See you next time!' };
  // ---- ABC 貪食蛇（全英文）----
  for (let i = 0; i < 26; i++) clips['ltr_' + String.fromCharCode(97 + i)] = { lang: 'en', text: String.fromCharCode(65 + i) };
  clips.snk_hi      = { lang: 'en', text: 'Hi Luca! I’m Sunny the snake. I’m so hungry!' };
  clips.snk_intro   = { lang: 'en', text: 'Let’s eat the letters in order!' };
  clips.snk_find    = { lang: 'en', text: 'Find' };
  clips.snk_yum_1   = { lang: 'en', text: 'Yum!' };
  clips.snk_yum_2   = { lang: 'en', text: 'Yummy!' };
  clips.snk_yum_3   = { lang: 'en', text: 'Crunch, crunch!' };
  clips.snk_sing    = { lang: 'en', text: 'Look at my letters! Let’s read them!' };
  clips.snk_done    = { lang: 'en', text: 'Well done, Luca! My tummy is full!' };
  clips.snk_heart_1 = { lang: 'en', text: 'I can draw a picture!' };
  clips.snk_heart_2 = { lang: 'en', text: 'A big heart! I love letters!' };
  clips.snk_drg_1   = { lang: 'en', text: 'Wow! A magic star!' };
  clips.snk_drg_2   = { lang: 'en', text: 'I’m a flying dragon!' };
  clips.snk_drg_3   = { lang: 'en', text: 'That was so much fun!' };
  clips.snk_mon_1   = { lang: 'en', text: 'Oh no! The monster wants my letters!' };
  clips.snk_mon_2   = { lang: 'en', text: 'Letter power, go!' };
  clips.snk_mon_3   = { lang: 'en', text: 'Hooray! My letters are safe!' };
  // ---- Jedi Luca 大戰 Sith（全英文）----
  if (root.JEDI_UNIT) {
    // 句子淨係出 Truth Saber 用到嘅字（swim / sand 唔會講「This is a …」）
    const inTruth = new Set(root.JEDI_UNIT.truth.flatMap((p) => [p.id, p.lie]));
    for (const t of root.JEDI_UNIT.things) {
      clips['w_' + t.id] = { lang: 'en', text: t.word };
      if (inTruth.has(t.id)) clips['ts_' + t.id] = { lang: 'en', text: (t.these ? 'These are ' : 'This is a ') + t.word + '.' };
    }
  }
  // 字母「音」（phonics，例如 d = /d/）：內置語音讀唔到，所以冇錄音就唔讀，遊戲改讀字母名（ltr_*）
  const PH = { a: 'apple', b: 'bed', c: 'cat', d: 'dog', e: 'egg', f: 'fish', g: 'goat', h: 'hand', i: 'ink', j: 'jam', k: 'kite', l: 'lamp', m: 'mum', n: 'nest', o: 'dog', p: 'pen', q: 'queen', r: 'red', s: 'sock', t: 'ten', u: 'duck', v: 'van', w: 'swim', x: 'box', y: 'yes', z: 'zoo' };
  for (const l of Object.keys(PH)) clips['ph_' + l] = { lang: 'en', text: l + ' 嘅字母音（好似 ' + PH[l] + ' 嗰個音，唔好讀字母名）', noTts: true };
  clips.jd_hi      = { lang: 'en', text: 'Hello, Jedi Luca!' };
  clips.jd_intro   = { lang: 'en', text: 'The Sith droids are playing tricks. Look and read. Is it right?' };
  clips.jd_tick_q  = { lang: 'en', text: 'Tick or cross?' };
  clips.jd_tick    = { lang: 'en', text: 'Tick! That’s right!' };
  clips.jd_cross   = { lang: 'en', text: 'Cross! That’s wrong!' };
  clips.jd_what    = { lang: 'en', text: 'What is it?' };
  clips.jd_look    = { lang: 'en', text: 'Look again!' };
  clips.jd_yes_1   = { lang: 'en', text: 'Yes!' };
  clips.jd_yes_2   = { lang: 'en', text: 'Well done!' };
  clips.jd_yes_3   = { lang: 'en', text: 'Great job, Jedi Luca!' };
  clips.jd_spell   = { lang: 'en', text: 'Now use the Force! Let’s spell the words!' };
  clips.jd_spell_q = { lang: 'en', text: 'Let’s spell' };
  clips.jd_charge  = { lang: 'en', text: 'Your lightsaber is ready!' };
  clips.jd_boss    = { lang: 'en', text: 'Oh no! Here comes the Sith Lord!' };
  clips.jd_boss_go = { lang: 'en', text: 'Answer right to beat him!' };
  clips.jd_find    = { lang: 'en', text: 'Find the' };
  clips.jd_read_q  = { lang: 'en', text: 'What does it say?' };
  clips.sith_laugh = { lang: 'en', text: 'Ha ha! Try again!' };
  clips.sith_ouch_1 = { lang: 'en', text: 'Ouch!' };
  clips.sith_ouch_2 = { lang: 'en', text: 'Oof!' };
  clips.sith_ouch_3 = { lang: 'en', text: 'Oh no!' };
  clips.sith_give  = { lang: 'en', text: 'OK, OK! You win, Jedi Luca!' };
  clips.jd_win     = { lang: 'en', text: 'Hooray! The galaxy is safe!' };
  clips.jd_bye     = { lang: 'en', text: 'Thank you, Jedi Luca! May the Force be with you!' };
  // Jedi 結局
  clips.dro_alarm = { lang: 'en', text: 'Oh no! A Sith droid army!' };
  clips.dro_go    = { lang: 'en', text: 'Jedi Luca, Force push!' };
  clips.dro_win   = { lang: 'en', text: 'Beep boop! Bye bye, droids!' };
  clips.shp_alarm = { lang: 'en', text: 'Oh no! The Sith Dark Star!' };
  clips.shp_go    = { lang: 'en', text: 'Jedi Luca, fly your starfighter!' };
  clips.shp_win   = { lang: 'en', text: 'Wow! Fireworks!' };
  clips.sab_alarm = { lang: 'en', text: 'I’m back! Ha ha ha!' };
  clips.sab_go    = { lang: 'en', text: 'Jedi Luca, rainbow saber!' };
  clips.sab_good  = { lang: 'en', text: 'I want to be good! Can I be a Jedi too?' };
  clips.sab_win   = { lang: 'en', text: 'Yes! Welcome, friend!' };
  // ---- Jedi + Sith 大戰 Mecha-Rex（全英文）----
  if (root.MECHA_UNIT) {
    const U = root.MECHA_UNIT;
    for (const t of U.things) {
      clips['w_' + t.id] = { lang: 'en', text: t.word };
      if (t.no) clips['no_' + t.id] = { lang: 'en', text: t.no };
    }
    for (const id of U.spell) {
      const t = U.things.find((x) => x.id === id);
      clips['ts_' + id] = { lang: 'en', text: t.say || 'This is a ' + t.word + '.' };
    }
    for (const p of U.preps) clips['pw_' + p.id] = { lang: 'en', text: p.word };
    for (const [obj, o] of Object.entries(U.places)) {
      for (const p of o.preps) {
        const word = U.preps.find((x) => x.id === p).word;
        clips['pp_' + p + '_' + obj] = { lang: 'en', text: 'The droid is ' + word + ' ' + (p === 'between' ? o.some : o.one) + '.' };
      }
    }
  }
  clips.mx_hi      = { lang: 'en', text: 'Hello, Jedi Luca! Hello, Sith Luca!' };
  clips.mx_intro   = { lang: 'en', text: 'Oh no! Mecha-Rex took the baby droids! Let’s work together!' };
  clips.mx_who     = { lang: 'en', text: 'Who will go? Jedi or Sith?' };
  clips.mx_go_jedi = { lang: 'en', text: 'Jedi Luca, go!' };
  clips.mx_go_sith = { lang: 'en', text: 'Sith Luca, go!' };
  clips.mx_find    = { lang: 'en', text: 'The baby droids are hiding. Listen and find them!' };
  clips.mx_which   = { lang: 'en', text: 'Which one?' };
  clips.mx_read    = { lang: 'en', text: 'Where is the droid? Read and choose.' };
  clips.mx_saved   = { lang: 'en', text: 'You saved a baby droid!' };
  clips.bb_thanks  = { lang: 'en', text: 'Beep beep! Thank you!' };
  clips.mx_two     = { lang: 'en', text: 'Next to. Two words!' };
  clips.mx_two_q   = { lang: 'en', text: 'Two words. Which one is first?' };
  clips.mx_forge   = { lang: 'en', text: 'Now, the Magic E forge! Spell the words!' };
  clips.mx_magic   = { lang: 'en', text: 'Add the magic e!' };
  clips.mx_magic_wow = { lang: 'en', text: 'Magic e!' };
  clips.mx_says_a  = { lang: 'en', text: 'The A says A!' };
  clips.mx_says_u  = { lang: 'en', text: 'The U says U!' };
  clips.mx_crystal = { lang: 'en', text: 'Power crystal!' };
  clips.mx_ready   = { lang: 'en', text: 'The power crystals are ready!' };
  clips.mx_boss    = { lang: 'en', text: 'Oh no! Here comes Mecha-Rex!' };
  clips.mx_boss_go = { lang: 'en', text: 'Answer right to beat him!' };
  clips.mx_yes_3   = { lang: 'en', text: 'Super team!' };
  clips.mr_laugh   = { lang: 'en', text: 'Roar! Try again!' };
  clips.mr_ouch_1  = { lang: 'en', text: 'Clunk!' };
  clips.mr_ouch_2  = { lang: 'en', text: 'Beep! Ouch!' };
  clips.mr_ouch_3  = { lang: 'en', text: 'Oh no, my bolts!' };
  clips.mr_give    = { lang: 'en', text: 'Beep boop… OK! You win!' };
  clips.mx_win     = { lang: 'en', text: 'Hooray! The baby droids are safe!' };
  clips.mx_bye     = { lang: 'en', text: 'Thank you, Jedi Luca and Sith Luca! Bye bye!' };
  // Mecha-Rex 結局
  clips.xc_alarm = { lang: 'en', text: 'Roar! I’m not done yet!' };
  clips.xc_go    = { lang: 'en', text: 'Jedi and Sith, team saber!' };
  clips.xc_good  = { lang: 'en', text: 'Beep beep! Can we be friends?' };
  clips.xc_win   = { lang: 'en', text: 'Yes! Friends!' };
  clips.rk_alarm = { lang: 'en', text: 'You can’t catch me! Ha ha!' };
  clips.rk_go    = { lang: 'en', text: 'Jedi and Sith, fly!' };
  clips.rk_win   = { lang: 'en', text: 'Parachute! Bye bye, Mecha-Rex!' };
  clips.gd_alarm = { lang: 'en', text: 'Mecha-Rex is back!' };
  clips.gd_go    = { lang: 'en', text: 'Baby droids, team up!' };
  clips.gd_win   = { lang: 'en', text: 'Wow! Giant droid power!' };
  clips.df_alarm = { lang: 'en', text: 'Roar! Laser time! Pew pew!' };
  clips.df_go    = { lang: 'en', text: 'Tap to block the lasers!' };
  clips.df_block = { lang: 'en', text: 'Block!' };
  clips.df_broke = { lang: 'en', text: 'Beep… my laser is broken!' };
  clips.df_win   = { lang: 'en', text: 'Super saber block!' };
  clips.dn_alarm = { lang: 'en', text: 'Roar! Fight me!' };
  clips.dn_go    = { lang: 'en', text: 'Wait! Push his buttons!' };
  clips.dn_spin  = { lang: 'en', text: 'Spin!' };
  clips.dn_jump  = { lang: 'en', text: 'Jump!' };
  clips.dn_wiggle = { lang: 'en', text: 'Wiggle wiggle!' };
  clips.dn_party = { lang: 'en', text: 'Beep boop! Dance party!' };
  clips.dn_win   = { lang: 'en', text: 'Mecha-Rex loves to dance!' };
  clips.cd_alarm = { lang: 'en', text: 'Roar! My candy! You can’t have it!' };
  clips.cd_go    = { lang: 'en', text: 'Tap Mecha-Rex three times!' };
  clips.cd_pop   = { lang: 'en', text: 'Pop! Candy everywhere!' };
  clips.cd_count = { lang: 'en', text: 'Catch five candies. Count with me!' };
  clips.cd_share = { lang: 'en', text: 'Beep beep! Sorry. Let’s share!' };
  clips.cd_win   = { lang: 'en', text: 'Yummy! Thank you, Mecha-Rex!' };
  // ---- 機甲 Luca 出擊（全英文）----
  if (root.ROBO_UNIT) {
    const U = root.ROBO_UNIT;
    const say = (t) => t.say || (t.these ? 'These are ' : 'This is a ') + t.word + '.';
    for (const t of U.things) {
      clips['rw_' + t.id] = { lang: 'en', text: t.word };
      if (t.no) clips['rn_' + t.id] = { lang: 'en', text: t.no };
      if (t.dg) clips['rs_' + t.id] = { lang: 'en', text: say(t) };
    }
    // digraph 嘅音：內置語音讀唔到，冇錄音就改讀字母名（s, h）
    const DG = { sh: 'sheep', ch: 'chair', th: 'three', ph: 'phone' };
    for (const d of U.digraphs) clips['dg_' + d] = { lang: 'en', text: d + ' 嘅音（好似 ' + DG[d] + ' 開頭嗰個音，唔好讀字母名）', noTts: true };
  }
  clips.rb_hi      = { lang: 'en', text: 'Hello, Robo-Luca!' };
  clips.rb_intro   = { lang: 'en', text: 'Oh no! The space monster Gloop is coming! Power up your robot!' };
  clips.rb_shields = { lang: 'en', text: 'You have five shields. Wrong answers break a shield. Listen first, then tap!' };
  clips.rb_scan    = { lang: 'en', text: 'Scanner on! Look and read. Tick or cross?' };
  clips.rb_core    = { lang: 'en', text: 'Power cores! Listen to the word. Which letters are missing?' };
  clips.rb_core_q  = { lang: 'en', text: 'Which letters?' };
  clips.rb_saber   = { lang: 'en', text: 'Beam saber time! Spell the words. Double E, or E A?' };
  clips.rb_team_q  = { lang: 'en', text: 'Double E, or E A?' };
  clips.rb_team_ee = { lang: 'en', text: 'Double E!' };
  clips.rb_team_ea = { lang: 'en', text: 'E A!' };
  clips.rb_ready   = { lang: 'en', text: 'Your beam saber is ready!' };
  clips.rb_look    = { lang: 'en', text: 'Oops! Listen again.' };
  clips.rb_ko      = { lang: 'en', text: 'Oh no! No more shields! Back to base!' };
  clips.rb_fix     = { lang: 'en', text: 'Fixing, fixing… Recharging!' };
  clips.rb_full    = { lang: 'en', text: 'Power full! Let’s try again. Listen carefully!' };
  clips.rb_perfect = { lang: 'en', text: 'Perfect! No shields broken! Gold medal!' };
  clips.rb_yes_1   = { lang: 'en', text: 'Yes!' };
  clips.rb_yes_2   = { lang: 'en', text: 'Great job!' };
  clips.rb_yes_3   = { lang: 'en', text: 'Robo power!' };
  clips.rb_boss    = { lang: 'en', text: 'Here comes Gloop!' };
  clips.rb_boss_go = { lang: 'en', text: 'Answer right to beat him!' };
  clips.gm_laugh   = { lang: 'en', text: 'Gloop gloop! Ha ha!' };
  clips.gm_ouch_1  = { lang: 'en', text: 'Ouch!' };
  clips.gm_ouch_2  = { lang: 'en', text: 'Bloop!' };
  clips.gm_ouch_3  = { lang: 'en', text: 'Oh no!' };
  clips.gm_give    = { lang: 'en', text: 'OK, OK! You win, Robo-Luca!' };
  clips.rb_win     = { lang: 'en', text: 'Hooray! The Earth is safe!' };
  clips.rb_medals  = { lang: 'en', text: 'Look at your medals!' };
  clips.rb_all_gold  = { lang: 'en', text: 'All gold! Super Robo-Luca!' };
  clips.rb_some_gold = { lang: 'en', text: 'Gold medals! Can you get all gold next time?' };
  clips.rb_no_gold   = { lang: 'en', text: 'Next time, listen first and get a gold medal!' };
  clips.rb_bye     = { lang: 'en', text: 'Thank you, Robo-Luca! See you next time!' };
  // 機甲結局
  clips.cn_alarm = { lang: 'en', text: 'Gloop gloop! I’m back!' };
  clips.cn_go    = { lang: 'en', text: 'Tap, tap, tap! Charge the cannon!' };
  clips.cn_fire  = { lang: 'en', text: 'Robo cannon, fire!' };
  clips.cn_good  = { lang: 'en', text: 'Wow, I’m small now! Can we be friends?' };
  clips.cn_win   = { lang: 'en', text: 'Yes! Friends!' };
  clips.pu_alarm = { lang: 'en', text: 'Gloop! You can’t catch me!' };
  clips.pu_go    = { lang: 'en', text: 'Tap Gloop! Rocket punch!' };
  clips.pu_win   = { lang: 'en', text: 'Bye bye, Gloop! He’s a star now!' };
  clips.pt_alarm = { lang: 'en', text: 'Gloop gloop! I want to fight!' };
  clips.pt_go    = { lang: 'en', text: 'Tap the power cores!' };
  clips.pt_big   = { lang: 'en', text: 'Super Robo mode!' };
  clips.pt_sorry = { lang: 'en', text: 'Wow, so cool! Sorry! Let’s play!' };
  clips.pt_win   = { lang: 'en', text: 'Dance party! Hooray!' };
  // ---- 光之巨人 Luca 救援隊（全英文：Starters R&W Part 3 W-controlled + R-controlled vowels）----
  if (root.LIGHT_UNIT) {
    const U = root.LIGHT_UNIT;
    for (const t of U.things) {
      clips['lw_' + t.id] = { lang: 'en', text: t.word };
      if (t.no) clips['ln_' + t.id] = { lang: 'en', text: t.no };
      if (t.team || t.say) clips['ls_' + t.id] = { lang: 'en', text: t.say || 'This is a ' + t.word + '.' };
    }
    // 字母拍檔嘅音：內置語音讀唔到，冇錄音就改讀字母名（o, w）
    const EX = { ow: 'cow', ew: 'new', aw: 'prawn', or: 'horse', ar: 'arm', ir: 'bird' };
    for (const tm of [...U.families.w, ...U.families.r]) clips['lo_' + tm] = { lang: 'en', text: tm + ' 嘅音（好似 ' + EX[tm] + ' 入面嗰個音，唔好讀字母名）', noTts: true };
  }
  clips.li_hi        = { lang: 'en', text: 'Hello, Light Luca!' };
  clips.li_intro     = { lang: 'en', text: 'Oh no! A big storm hit the town! People need help!' };
  clips.li_transform = { lang: 'en', text: 'Light Luca, transform!' };
  clips.li_light     = { lang: 'en', text: 'Right the first time? You get a light! Listen first, then tap!' };
  clips.li_type_q    = { lang: 'en', text: 'Choose your type!' };
  clips.li_sky       = { lang: 'en', text: 'Sky Type! Fast and high!' };
  clips.li_power     = { lang: 'en', text: 'Power Type! Super strong!' };
  clips.li_multi     = { lang: 'en', text: 'Multi Type! Ready for anything!' };
  clips.li_scan      = { lang: 'en', text: 'The houses are dark! Look and read. Tick or cross?' };
  clips.li_orb       = { lang: 'en', text: 'Sound orbs! Listen to the word. Which letters are missing?' };
  clips.li_orb_q     = { lang: 'en', text: 'Which letters?' };
  clips.li_bridge    = { lang: 'en', text: 'The bridge is broken! Spell the words to build a light bridge!' };
  clips.li_bridge_ok = { lang: 'en', text: 'The bridge is fixed! Go, go, bus!' };
  clips.li_baby      = { lang: 'en', text: 'Look! A baby monster is lost. He wants his mummy!' };
  clips.li_baby_go   = { lang: 'en', text: 'Let’s help him go home!' };
  clips.li_sort_q    = { lang: 'en', text: 'Like cow, or like bowl?' };
  clips.li_sort_cow  = { lang: 'en', text: 'Ow, like cow!' };
  clips.li_sort_bowl = { lang: 'en', text: 'Oh, like bowl!' };
  clips.li_mummy     = { lang: 'en', text: 'Mummy! Thank you, Light Luca!' };
  clips.li_look      = { lang: 'en', text: 'Hmm. Listen again.' };
  clips.li_full      = { lang: 'en', text: 'Full light! Super Light Luca!' };
  clips.li_good      = { lang: 'en', text: 'Great rescue!' };
  clips.li_yes_1     = { lang: 'en', text: 'Yes!' };
  clips.li_yes_2     = { lang: 'en', text: 'Great job!' };
  clips.li_yes_3     = { lang: 'en', text: 'Light power!' };
  clips.li_win       = { lang: 'en', text: 'Hooray! Everyone is safe!' };
  clips.li_medals    = { lang: 'en', text: 'Look at your medals!' };
  clips.li_all_gold  = { lang: 'en', text: 'All gold! Golden Light Luca!' };
  clips.li_some_gold = { lang: 'en', text: 'Gold medals! Can you get all gold next time?' };
  clips.li_no_gold   = { lang: 'en', text: 'Next time, listen first and fill your light!' };
  clips.li_bye       = { lang: 'en', text: 'Thank you, Light Luca! See you next time!' };
  // 光之巨人結局（救援，唔打交）
  clips.lb_alarm = { lang: 'en', text: 'Oh no! The bus is falling!' };
  clips.lb_go    = { lang: 'en', text: 'Tap the bus! Lift it up!' };
  clips.lb_win   = { lang: 'en', text: 'Safe! Thank you, Light Luca!' };
  clips.lv_alarm = { lang: 'en', text: 'Oh no! The volcano is too hot!' };
  clips.lv_go    = { lang: 'en', text: 'Tap the clouds! Make rain!' };
  clips.lv_win   = { lang: 'en', text: 'The volcano is happy now!' };
  clips.lc_alarm = { lang: 'en', text: 'The lights went out! It’s so dark!' };
  clips.lc_go    = { lang: 'en', text: 'Tap the buildings! Light them up!' };
  clips.lc_win   = { lang: 'en', text: 'Fireworks! Hooray!' };
  clips.lg_go    = { lang: 'en', text: 'Golden Light Luca, fly!' };
  clips.lg_tap   = { lang: 'en', text: 'Tap the stars!' };
  clips.lg_win   = { lang: 'en', text: 'Wow! A rainbow sky!' };
  // ---- 恐龍時光機（單元六：其他，淨係廣東話；化石只加唔扣）----
  if (root.TIME_UNIT) {
    for (const w of root.TIME_UNIT.words) clips['tw_' + w.id] = { lang: 'yue', text: w.text };
    for (const [id, ch] of Object.entries(root.TIME_UNIT.chars)) clips['tc_' + id] = { lang: 'yue', text: ch };
  }
  clips.tm_hi       = { lang: 'yue', text: '嘩！時光機嚟咗！' };
  clips.tm_intro    = { lang: 'yue', text: '哎呀！BB恐龍坐時光機去玩，蕩失咗路，返唔到屋企！我哋開時光機去搵佢！' };
  clips.tm_rule     = { lang: 'yue', text: '第一下就揀啱，就有一粒化石！聽清楚先撳呀！' };
  clips.tm_pick_q   = { lang: 'yue', text: '揀一隻恐龍，同你一齊去！' };
  clips.tm_go       = { lang: 'yue', text: '一齊出發！' };
  clips.tm_s1       = { lang: 'yue', text: '時光機要開機！聽吓，搵啱嗰個詞！' };
  clips.tm_find     = { lang: 'yue', text: '幫我搵' };
  clips.tm_s2       = { lang: 'yue', text: '時光門開咗！睇吓個圖，揀啱嘅詞！' };
  clips.tm_pic_q    = { lang: 'yue', text: '呢個係咩呀？' };
  clips.tm_s3       = { lang: 'yue', text: '時光機要充電！撳兩粒字，砌個詞出嚟！' };
  clips.tm_build    = { lang: 'yue', text: '幫我砌' };
  clips.tm_look     = { lang: 'yue', text: '咦？再聽多次。' };
  clips.tm_yes_1    = { lang: 'yue', text: '啱喇！' };
  clips.tm_yes_2    = { lang: 'yue', text: '好叻呀！' };
  clips.tm_yes_3    = { lang: 'yue', text: '好犀利！' };
  clips.tm_warp     = { lang: 'yue', text: '時光機，出發！' };
  clips.tm_baby     = { lang: 'yue', text: '搵到BB恐龍喇！佢好掛住媽媽。' };
  clips.tm_baby_go  = { lang: 'yue', text: '答一題，就行近一步！送佢返屋企！' };
  clips.tm_mama     = { lang: 'yue', text: '媽媽！多謝你送我返屋企！' };
  clips.tm_full     = { lang: 'yue', text: '化石儲滿晒！金色勳章！' };
  clips.tm_good     = { lang: 'yue', text: '做得好！' };
  clips.tm_medals   = { lang: 'yue', text: '睇吓你嘅勳章！' };
  clips.tm_all_gold = { lang: 'yue', text: '全部金色！你係時光機隊長！' };
  clips.tm_some_gold = { lang: 'yue', text: '有金色勳章！下次試吓全部都係金色！' };
  clips.tm_no_gold  = { lang: 'yue', text: '下次聽清楚先撳，就會有金色勳章！' };
  clips.tm_bye      = { lang: 'yue', text: '多謝你同恐龍一齊坐時光機！拜拜！' };
  // ---- Luca 怪獸收集隊（數學：十至十四，廣東話）----
  // 十一至二十（數數用，同 yue_1–yue_10 一齊）
  for (let n = 11; n <= 20; n++) clips['yue_' + n] = { lang: 'yue', text: n === 20 ? '二十' : '十' + YUE_COUNT[n - 11] };
  clips.mn_hi       = { lang: 'yue', text: '嘩！草地有好多怪獸呀！我哋一齊去捉怪獸！' };
  clips.mn_rule     = { lang: 'yue', text: '第一下就答啱，就有粒星星，仲有機會捉到閃閃怪獸！聽清楚先撳呀！' };
  clips.mn_pick_q   = { lang: 'yue', text: '揀一隻怪獸拍檔，同你一齊去！' };
  clips.mn_go       = { lang: 'yue', text: '一齊出發！' };
  clips.mn_s1       = { lang: 'yue', text: '先執好啲星星球！撳啲球，放入球盒！' };
  clips.mn_ten      = { lang: 'yue', text: '十！一盒裝滿晒，就係十！' };
  clips.mn_s2       = { lang: 'yue', text: '草叢入面有怪獸！數吓有幾多粒球！' };
  clips.mn_howmany  = { lang: 'yue', text: '一共有幾多粒球？' };
  clips.mn_box10    = { lang: 'yue', text: '呢一盒係十。' };
  clips.mn_count_on = { lang: 'yue', text: '我哋由十開始數：' };
  clips.mn_look     = { lang: 'yue', text: '咦？唔係喎。' };
  clips.mn_s3       = { lang: 'yue', text: '聽吓個數字，搵啱嗰堆球！' };
  clips.mn_which    = { lang: 'yue', text: '邊個係' };
  clips.mn_appear   = { lang: 'yue', text: '咦？草叢郁吓郁吓……' };
  clips.mn_throw    = { lang: 'yue', text: '掟星星球，捉佢！' };
  clips.mn_caught   = { lang: 'yue', text: '捉到喇！' };
  clips.mn_new      = { lang: 'yue', text: '新怪獸！放入圖鑑！' };
  clips.mn_shiny    = { lang: 'yue', text: '嘩！係閃閃怪獸！' };
  clips.mn_egg      = { lang: 'yue', text: '咦？有隻怪獸蛋！' };
  clips.mn_egg_rule = { lang: 'yue', text: '球盒入面有十粒，由十開始，撳蛋數落去！要數到' };
  clips.mn_hatch    = { lang: 'yue', text: '孵出嚟喇！' };
  clips.mn_daily    = { lang: 'yue', text: '今日嘅特別蛋！聽日再嚟，又有新嘅蛋！' };
  clips.mn_dex      = { lang: 'yue', text: '睇吓你嘅怪獸圖鑑！' };
  clips.mn_dex_left = { lang: 'yue', text: '仲有啲黑影怪獸未捉到，下次再嚟捉！' };
  clips.mn_dex_full = { lang: 'yue', text: '全部捉晒！你係怪獸隊長！' };
  clips.mn_all_star = { lang: 'yue', text: '星星全部儲滿！好犀利！' };
  clips.mn_evolve   = { lang: 'yue', text: '嘩！你嘅拍檔進化喇！' };
  clips.mn_more_1   = { lang: 'yue', text: '再同佢玩多一次，佢就會進化！' };
  clips.mn_more_2   = { lang: 'yue', text: '再同佢玩多兩次，佢就會進化！' };
  clips.mn_almost   = { lang: 'yue', text: '哎呀，差少少！佢走咗出嚟！再掟多次！' };
  clips.mn_want_evo = { lang: 'yue', text: '都想進化呀！揀佢哋玩吓啦！' };
  clips.mn_unknown  = { lang: 'yue', text: '呢隻未捉到呀，下次去草叢搵佢！' };
  clips.mn_evolve2  = { lang: 'yue', text: '嘩！你嘅拍檔再進化，變成怪獸王！' };
  clips.mn_bye      = { lang: 'yue', text: '多謝你同怪獸一齊玩！拜拜！' };
  // 怪獸果子店（砌十幾）
  clips.sh_hi       = { lang: 'yue', text: '歡迎嚟到怪獸果子店！今日有好多怪獸客人嚟買果！' };
  clips.sh_rule     = { lang: 'yue', text: '客人要幾多粒果，你就畀幾多粒！第一下就啱，就有粒星星！' };
  clips.sh_box      = { lang: 'yue', text: '一盒裝滿十粒果，一盒就係十！' };
  clips.sh_s1       = { lang: 'yue', text: '有客人嚟喇！' };
  clips.sh_want     = { lang: 'yue', text: '我要' };
  clips.sh_berries  = { lang: 'yue', text: '粒果！' };
  clips.sh_too_many = { lang: 'yue', text: '咦，太多喇！放返一個落去。' };
  clips.sh_hint     = { lang: 'yue', text: '先拎一盒十粒，再加散果，由十開始數！' };
  clips.sh_thanks   = { lang: 'yue', text: '多謝你！好好味呀！' };
  clips.sh_s2       = { lang: 'yue', text: '計數時間！十加幾，係幾多？' };
  clips.sh_eq_a     = { lang: 'yue', text: '十加' };
  clips.sh_eq_b     = { lang: 'yue', text: '係幾多？' };
  if (root.MON_UNIT) for (const id of Object.keys(root.MON_UNIT.names)) clips['mn_n_' + id] = { lang: 'yue', text: root.MON_UNIT.names[id] };
  // 恐龍時光機結局（要 Luca 撳）
  clips.tn_alarm = { lang: 'yue', text: '新年喇！時光機帶咗好多煙花返嚟！' };
  clips.tn_go    = { lang: 'yue', text: '撳煙花，放煙花！' };
  clips.tn_win   = { lang: 'yue', text: '新年快樂！' };
  clips.tb_alarm = { lang: 'yue', text: '今日係BB恐龍生日！' };
  clips.tb_go    = { lang: 'yue', text: '幫佢吹蠟燭！撳蠟燭！' };
  clips.tb_win   = { lang: 'yue', text: '生日快樂！' };
  clips.tx_alarm = { lang: 'yue', text: '時光機飛上太空喇！' };
  clips.tx_go    = { lang: 'yue', text: '撳星星，儲星星！' };
  clips.tx_win   = { lang: 'yue', text: '好嘢！好多星星呀！' };
  // ---- 結局短片 ----
  // 英雄（廣東話）
  clips.cloud_alarm = { lang: 'yue', text: '哎呀！黑雲怪落大雨，個城市濕晒！' };
  clips.cloud_go    = { lang: 'yue', text: '英雄出動！太陽光，發射！' };
  clips.cloud_happy = { lang: 'yue', text: '黑雲變白雲！仲有彩虹添！' };
  clips.cloud_win   = { lang: 'yue', text: '好嘢！天晴喇！' };
  clips.ufo_alarm   = { lang: 'yue', text: '哎呀！外星人用飛碟吸走大廈！' };
  clips.ufo_go      = { lang: 'yue', text: '英雄出動！磁力手，拉返落嚟！' };
  clips.ufo_bye     = { lang: 'yue', text: '對唔住呀，我玩吓啫！拜拜！' };
  clips.ufo_win     = { lang: 'yue', text: '大廈返嚟喇！好嘢！' };
  clips.vol_alarm   = { lang: 'yue', text: '哎呀！火山怪噴火球，好熱呀！' };
  clips.vol_go      = { lang: 'yue', text: '英雄出動！水炮，發射！' };
  clips.vol_cool    = { lang: 'yue', text: '火山冷靜返喇！仲開咗好多花添！' };
  clips.vol_win     = { lang: 'yue', text: '好嘢！城市安全喇！' };
  clips.oct_alarm   = { lang: 'yue', text: '哎呀！大八爪魚捉走咗巴士同私家車！' };
  clips.oct_go      = { lang: 'yue', text: '英雄出動！笑笑光，發射！' };
  clips.oct_laugh   = { lang: 'yue', text: '哈哈哈！好痕呀！還返畀你啦！' };
  clips.oct_win     = { lang: 'yue', text: '巴士同私家車返嚟喇！好嘢！' };
  // Super Rex（英文）
  clips.torn_alarm = { lang: 'en', text: 'Oh no! A big tornado!' };
  clips.torn_go    = { lang: 'en', text: 'Super Rex, tail spin!' };
  clips.torn_safe  = { lang: 'en', text: 'Boing! Boing! Everyone is safe!' };
  clips.met_alarm  = { lang: 'en', text: 'Oh no! A big rock from space!' };
  clips.met_go     = { lang: 'en', text: 'Super Rex, jump!' };
  clips.met_stars  = { lang: 'en', text: 'Wow! Shooting stars!' };
  // 恐龍搵蛋：特別恐龍BB
  clips.yue_special    = { lang: 'yue', text: '咦？有隻特別嘅蛋！' };
  clips.en_special     = { lang: 'en',  text: 'A special egg!' };
  clips.yue_sp_rainbow = { lang: 'yue', text: '係彩虹恐龍BB！' };
  clips.en_sp_rainbow  = { lang: 'en',  text: 'A rainbow baby dino!' };
  clips.yue_sp_gold    = { lang: 'yue', text: '係金色恐龍BB！' };
  clips.en_sp_gold     = { lang: 'en',  text: 'A golden baby dino!' };
  clips.yue_sp_star    = { lang: 'yue', text: '係星星恐龍BB！' };
  clips.en_sp_star     = { lang: 'en',  text: 'A starry baby dino!' };
  // 貼紙
  clips.sticker_yue = { lang: 'yue', text: '你攞到一張新貼紙！' };
  clips.sticker_en  = { lang: 'en',  text: 'You got a new sticker!' };
  clips.unlock_yue  = { lang: 'yue', text: '集齊晒！秘密短片解鎖咗！' };
  clips.unlock_en   = { lang: 'en',  text: 'Secret movie unlocked!' };
  clips.locked_yue  = { lang: 'yue', text: '集齊英雄同Super Rex嘅貼紙，就可以睇秘密短片！' };
  // 秘密短片：機械人英雄 + Super Rex 大戰怪獸大王
  clips.boss_alarm  = { lang: 'yue', text: '嘩！怪獸大王嚟咗！' };
  clips.boss_team   = { lang: 'yue', text: '機械人英雄同Super Rex，一齊出動！' };
  clips.boss_sorry  = { lang: 'yue', text: '對唔住！我哋做好朋友啦！' };
  clips.boss_win    = { lang: 'yue', text: '我哋贏咗喇！' };
  clips.boss_win_en = { lang: 'en',  text: 'We did it! Hooray!' };
  clips.yue_bye  = { lang: 'yue', text: '恐龍BB要瞓覺喇，拜拜！' };
  clips.en_bye   = { lang: 'en',  text: 'Good night, little dinos!' };

  // ---- 赤洲化石獵人（3D，fossil.html；見龍在田展覽）----
  clips.fs_hi      = { lang: 'yue', text: '化石獵人，出發！我哋去赤洲搵恐龍化石！' };
  clips.fs_story1  = { lang: 'yue', text: '好耐好耐以前，赤洲有一隻好大嘅長頸恐龍。' };
  clips.fs_story2  = { lang: 'yue', text: '恐龍好老喇，喺河邊瞓低咗。' };
  clips.fs_story3  = { lang: 'yue', text: '落大雨，河水沖散咗啲骨頭。' };
  clips.fs_story4  = { lang: 'yue', text: '啲沙同泥，一層一層冚住啲骨。' };
  clips.fs_story5  = { lang: 'yue', text: '過咗好耐好耐，骨頭變成石頭，就係化石！' };
  clips.fs_find    = { lang: 'yue', text: '化石就喺呢個島上面。撳閃閃嘅地方去搵啦！' };
  clips.fs_dig     = { lang: 'yue', text: '撳啲石頭，掘開佢！' };
  clips.fs_got     = { lang: 'yue', text: '搵到喇！' };
  clips.fs_b_femur = { lang: 'yue', text: '大髀骨' };
  clips.fs_b_tail  = { lang: 'yue', text: '尾巴骨' };
  clips.fs_b_ilium = { lang: 'yue', text: '腰骨' };
  clips.fs_b_pubis = { lang: 'yue', text: '盆骨' };
  clips.fs_all     = { lang: 'yue', text: '四舊骨搵齊晒！我哋砌返隻恐龍出嚟。' };
  clips.fs_ghost   = { lang: 'yue', text: '呢個係恐龍嘅骨架。我哋啲骨放喺邊度呢？' };
  clips.fs_where_femur = { lang: 'yue', text: '大髀骨放喺邊度呢？' };
  clips.fs_where_tail  = { lang: 'yue', text: '尾巴骨放喺邊度呢？' };
  clips.fs_where_ilium = { lang: 'yue', text: '腰骨放喺邊度呢？' };
  clips.fs_where_pubis = { lang: 'yue', text: '盆骨放喺邊度呢？' };
  clips.fs_no      = { lang: 'yue', text: '唔係呢度喎。' };
  clips.fs_hint_femur = { lang: 'yue', text: '大髀骨長長哋，喺後腳最上面。' };
  clips.fs_hint_tail  = { lang: 'yue', text: '尾巴骨喺尾巴開頭，屁股後面。' };
  clips.fs_hint_ilium = { lang: 'yue', text: '腰骨扁扁哋，喺屁股最上面。' };
  clips.fs_hint_pubis = { lang: 'yue', text: '盆骨斜斜哋，喺肚仔後面。' };
  clips.fs_yes     = { lang: 'yue', text: '啱喇！' };
  clips.fs_guess   = { lang: 'yue', text: '得四舊骨，科學家都估到成隻恐龍係咩樣！' };
  clips.fs_alive   = { lang: 'yue', text: '嘩！恐龍活返喇！' };
  clips.fs_big     = { lang: 'yue', text: '佢好大好大，大過一架巴士！' };
  clips.fs_walk    = { lang: 'yue', text: '撳個島或者海面，帶恐龍去游水、食樹葉、撞巴士啦！' };
  clips.fs_end     = { lang: 'yue', text: '呢隻就係香港第一隻恐龍，喺赤洲發現㗎！' };
  clips.fs_bye     = { lang: 'yue', text: '下次去展覽，記得搵返呢四舊骨呀！拜拜！' };
  // 赤洲化石獵人 第二關：暴龍頭骨
  clips.fs_k_hi = { lang: 'yue', text: '今次我哋去搵一隻暴龍！佢叫亞洲暴龍。' };
  clips.fs_k_rock = { lang: 'yue', text: '佢個頭骨收埋喺紅色石頭入面。撳啲石頭，鑿開佢！' };
  clips.fs_b_skull = { lang: 'yue', text: '頭殼' };
  clips.fs_b_snout = { lang: 'yue', text: '嘴巴骨' };
  clips.fs_b_jaw = { lang: 'yue', text: '下巴骨' };
  clips.fs_b_teeth = { lang: 'yue', text: '尖牙' };
  clips.fs_k_all = { lang: 'yue', text: '四樣嘢搵齊晒！我哋砌返個暴龍頭出嚟。' };
  clips.fs_k_ghost = { lang: 'yue', text: '呢個係暴龍頭骨嘅樣。啲骨放喺邊度呢？' };
  clips.fs_where_skull = { lang: 'yue', text: '頭殼放喺邊度呢？' };
  clips.fs_where_snout = { lang: 'yue', text: '嘴巴骨放喺邊度呢？' };
  clips.fs_where_jaw = { lang: 'yue', text: '下巴骨放喺邊度呢？' };
  clips.fs_where_teeth = { lang: 'yue', text: '尖牙放喺邊度呢？' };
  clips.fs_hint_skull = { lang: 'yue', text: '頭殼喺後面，有個圓圓嘅眼窿。' };
  clips.fs_hint_snout = { lang: 'yue', text: '嘴巴骨喺前面，長長哋。' };
  clips.fs_hint_jaw = { lang: 'yue', text: '下巴骨喺最下面。' };
  clips.fs_hint_teeth = { lang: 'yue', text: '尖牙喺個口入面，一粒一粒。' };
  clips.fs_k_done = { lang: 'yue', text: '砌好喇！呢個就係暴龍嘅頭骨。' };
  clips.fs_k_alive = { lang: 'yue', text: '嘩！暴龍個頭活返喇！' };
  clips.fs_k_food = { lang: 'yue', text: '你睇佢啲牙咁尖。你估佢食肉，定係食菜呢？' };
  clips.fs_k_meat = { lang: 'yue', text: '啱喇！尖尖嘅牙係用嚟食肉㗎。' };
  clips.fs_k_leaf = { lang: 'yue', text: '佢唔食菜喎。佢啲牙咁尖，係食肉㗎。' };
  clips.fs_k_feed = { lang: 'yue', text: '撳塊肉餵佢啦！撳佢個頭，佢會嗌㗎！' };
  clips.fs_k_end = { lang: 'yue', text: '亞洲暴龍係喺中國江西發現㗎！' };
  clips.fs_k_bye = { lang: 'yue', text: '下次去展覽，記得搵返暴龍個頭骨呀！拜拜！' };
  // 赤洲化石獵人 第三關：竊蛋龍孵蛋
  clips.fs_egg_hi = { lang: 'yue', text: '今次我哋去睇一隻竊蛋龍！' };
  clips.fs_egg_name = { lang: 'yue', text: '佢個名意思係偷蛋賊，但係佢唔係賊嚟㗎！佢係坐喺巢度，幫自己啲蛋保暖嘅好爸爸媽媽。' };
  clips.fs_egg_nest = { lang: 'yue', text: '你睇，個巢係圓形嘅，三隻長長哋嘅蛋排埋一齊。' };
  clips.fs_egg_warm = { lang: 'yue', text: '撳太陽，幫啲蛋保暖啦！輕輕撳就得。' };
  clips.fs_egg_warm_one = { lang: 'yue', text: '呢隻蛋暖笠笠喇！' };
  clips.fs_egg_warm_done = { lang: 'yue', text: '三隻蛋都暖笠笠喇！' };
  clips.fs_egg_turn = { lang: 'yue', text: '而家輕輕轉一轉每隻蛋，等佢哋暖得均勻啲。' };
  clips.fs_egg_turn_done = { lang: 'yue', text: '三隻蛋都轉好喇！' };
  clips.fs_egg_listen = { lang: 'yue', text: '噓！邊隻蛋入面有嘢郁緊？撳嗰隻篤篤聲嘅蛋！' };
  clips.fs_egg_wrong = { lang: 'yue', text: '唔係呢隻喎。邊隻蛋有篤篤聲？' };
  clips.fs_egg_crack = { lang: 'yue', text: '蛋殼裂開喇！再撳一下，幫 BB 出嚟！' };
  clips.fs_egg_hatch = { lang: 'yue', text: '嘩！BB 出世喇！' };
  clips.fs_egg_all = { lang: 'yue', text: '三隻 BB 都出世喇！' };
  clips.fs_egg_play = { lang: 'yue', text: '撳 BB，佢會跳一跳㗎！' };
  clips.fs_egg_end = { lang: 'yue', text: '竊蛋龍唔係偷蛋賊，佢係錫 BB 嘅好爸爸媽媽！' };
  clips.fs_egg_bye = { lang: 'yue', text: '下次去展覽，記得話畀人聽，竊蛋龍唔係賊呀！拜拜！' };

  // ---- 光之巨人 Luca · 光線訓練營（beam.html；寫字：田字格 + 筆劃）----
  clips.bm_hi      = { lang: 'yue', text: '光之巨人 Luca，光線訓練開始！' };
  clips.bm_pick    = { lang: 'yue', text: '今日用邊個 Type 呀？' };
  clips.bm_type_multi = { lang: 'yue', text: '複合型！' };
  clips.bm_type_power = { lang: 'yue', text: '力量型！' };
  clips.bm_type_sky   = { lang: 'yue', text: '空中型！' };
  clips.bm_type_gold  = { lang: 'yue', text: '閃亮型！' };
  clips.bm_write1  = { lang: 'yue', text: '由粒星星開始，跟住條路畫光線！' };
  clips.bm_write2  = { lang: 'yue', text: '今次條路唔見咗。睇住隔籬個字，由星星開始畫！' };
  clips.bm_write3  = { lang: 'yue', text: '今次冇星星喇。睇住隔籬個字，自己寫喺格仔入面！' };
  clips.bm_start   = { lang: 'yue', text: '由粒星星開始呀。' };
  clips.bm_dir     = { lang: 'yue', text: '方向調轉咗喎。由粒星星開始。' };
  clips.bm_again   = { lang: 'yue', text: '條光線歪咗少少，再嚟！' };
  clips.bm_slow    = { lang: 'yue', text: '慢慢畫，貼住條路。' };
  clips.bm_demo    = { lang: 'yue', text: '睇住，我畫一次。' };
  clips.bm_where   = { lang: 'yue', text: '睇下隔籬個字，呢一筆喺邊度？' };
  clips.bm_q_tl    = { lang: 'yue', text: '由左上嗰格開始。' };
  clips.bm_q_tr    = { lang: 'yue', text: '由右上嗰格開始。' };
  clips.bm_q_bl    = { lang: 'yue', text: '由左下嗰格開始。' };
  clips.bm_q_br    = { lang: 'yue', text: '由右下嗰格開始。' };
  clips.bm_q_mid   = { lang: 'yue', text: '由中間條線開始。' };
  clips.bm_good_1  = { lang: 'yue', text: '好直！' };
  clips.bm_good_2  = { lang: 'yue', text: '好靚！' };
  clips.bm_good_3  = { lang: 'yue', text: '貼到正！' };
  clips.bm_done3   = { lang: 'yue', text: '三粒光！寫得好靚！' };
  clips.bm_done2   = { lang: 'yue', text: '兩粒光！' };
  clips.bm_done1   = { lang: 'yue', text: '寫完喇！一粒光！' };
  clips.bm_daily   = { lang: 'yue', text: '今日第一個字，送多兩粒光！' };
  clips.bm_fire    = { lang: 'yue', text: '揀一招，發射！' };
  clips.bm_train   = { lang: 'yue', text: '三粒光！呢招練多咗一次！' };
  clips.bm_lvup    = { lang: 'yue', text: '招式升級！光線大咗喇！' };
  clips.bm_full    = { lang: 'yue', text: '光能儲滿喇！學識新招式！' };
  clips.bm_end     = { lang: 'yue', text: '今日訓練完成！' };
  clips.bm_bye     = { lang: 'yue', text: '聽日再嚟儲光能，學新招式。拜拜！' };
  clips.bm_book    = { lang: 'yue', text: '招式簿。撳一招睇下！' };
  clips.bm_locked  = { lang: 'yue', text: '呢招未學識。寫多啲字，儲光能！' };
  clips.bm_all     = { lang: 'yue', text: '所有招式都學識晒喇！你係最勁嘅光之巨人！' };
  clips.bm_idle    = { lang: 'yue', text: '用手指畫條光線啦。' };
  clips.bm_go_num  = { lang: 'yue', text: '今日寫數字！' };
  clips.bm_go_zi   = { lang: 'yue', text: '今日寫中文字！' };
  clips.bm_block   = { lang: 'yue', text: '佢有盾牌擋住！盾牌爛咗，再發射一次！' };
  clips.bm_clone   = { lang: 'yue', text: '佢變咗三隻！再發射一次，全部打晒！' };
  clips.bm_counter = { lang: 'yue', text: '佢反擊呀！光之盾！擋住咗！' };
  clips.bm_again2  = { lang: 'yue', text: '再發射一次！' };
  clips.bm_goldwin = { lang: 'yue', text: '閃亮金光，一招就贏！' };
  clips.bm_flyaway = { lang: 'yue', text: '佢飛返太空喇！' };
  clips.bm_t_octo   = { lang: 'yue', text: '墨墨章魚噴墨呀！用手指抹乾淨！' };
  clips.bm_t_fox    = { lang: 'yue', text: '閃閃狐識瞬間轉移！佢喺邊度出現，就篤佢！' };
  clips.bm_t_worm   = { lang: 'yue', text: '鑽地蟲鑽咗落地底！邊度泥土郁郁下，就篤嗰度！' };
  clips.bm_t_bubble = { lang: 'yue', text: '泡泡怪吹咗好多泡泡！篤爆晒啲泡泡！' };
  clips.bm_t_frost  = { lang: 'yue', text: '雪雪獸凍住咗光之巨人！快啲篤爛塊冰！' };
  clips.bm_t_done   = { lang: 'yue', text: '好叻！再發射一次！' };
  clips.bm_foebook  = { lang: 'yue', text: '怪獸簿。打贏三次，就會變好朋友！' };
  clips.bm_foe_new  = { lang: 'yue', text: '新怪獸入咗怪獸簿！' };
  clips.bm_foe_friend = { lang: 'yue', text: '佢同你做咗好朋友！' };
  clips.bm_foe_locked = { lang: 'yue', text: '仲未見過呢隻怪獸。寫多啲字，就會遇到！' };
  clips.bm_friend_hi  = { lang: 'yue', text: '佢係你嘅好朋友！' };
  // 字同招式名跟 js/beam-data.js（要喺 voices.js 之前載入；冇載入就冇呢批）
  if (root.BEAM) {
    root.BEAM.CHARS.concat(root.BEAM.NUMS || []).forEach(function (c) { clips['bm_ch_' + c.ch] = { lang: 'yue', text: c.say }; });
    root.BEAM.MOVES.forEach(function (m) { clips['bm_' + m.id] = { lang: 'yue', text: m.name + '！' }; });
    (root.BEAM.FOES || []).forEach(function (f) { if (f.beh) clips['bm_e_' + f.id] = { lang: 'yue', text: f.name + '出現！' }; clips['bm_n_' + f.id] = { lang: 'yue', text: f.name + (f.tip ? '，' + f.tip : '') + '！' }; });
  }

  // ---- 普通話怪獸島（York LKG 普通話口試：三組詞語；指示用廣東話，詞語用普通話 zh-CN）----
  if (root.MON_UNIT && root.MON_UNIT.cmn) {
    const W = root.MON_UNIT.cmn.words;
    for (const id of Object.keys(W)) clips['zh_' + id] = { lang: 'cmn', text: W[id].tts };
  }
  ['一', '二', '三', '四', '五'].forEach(function (t, i) { clips['zhn_' + (i + 1)] = { lang: 'cmn', text: t }; });
  clips.zhm_xiexie  = { lang: 'cmn', text: '谢谢！' };
  clips.zhm_bukeqi  = { lang: 'cmn', text: '不客气！' };
  clips.pt_hi       = { lang: 'yue', text: '嘩！呢度係普通話怪獸島！呢度啲怪獸識講普通話㗎！' };
  clips.pt_rule     = { lang: 'yue', text: '聽清楚怪獸講咩，第一下就答啱，就有粒星星！' };
  clips.pt_set_1    = { lang: 'yue', text: '今日去第一組島！' };
  clips.pt_set_2    = { lang: 'yue', text: '今日去第二組島！' };
  clips.pt_set_3    = { lang: 'yue', text: '今日去第三組島！' };
  clips.pt_learn    = { lang: 'yue', text: '先聽吓今日六個詞語，普通話點講。' };
  clips.pt_hear     = { lang: 'yue', text: '怪獸講普通話，你搵啱嗰張卡，就可以捉佢！' };
  clips.pt_which    = { lang: 'yue', text: '邊張係：' };
  clips.pt_look     = { lang: 'yue', text: '咦？唔係喎。聽多次：' };
  clips.pt_sk1      = { lang: 'yue', text: '哎呀！你唔小心撞跌咗怪獸嘅雪糕！你要同佢講咩呀？' };
  clips.pt_sk2a     = { lang: 'yue', text: '怪獸唔小心撞到你，佢同你講：' };
  clips.pt_sk2b     = { lang: 'yue', text: '你要答佢咩呀？' };
  clips.pt_sk3      = { lang: 'yue', text: '怪獸送咗粒草莓畀你！你要同佢講咩呀？' };
  clips.pt_sk_wrong = { lang: 'yue', text: '咦？好似唔啱講呢句喎。再諗吓：' };
  clips.pt_say_it   = { lang: 'yue', text: '啱喇！而家你大聲講一次！' };
  clips.pt_you      = { lang: 'yue', text: '到你講！' };
  clips.pt_listen   = { lang: 'yue', text: '聽吓你自己講！' };
  clips.pt_good     = { lang: 'yue', text: '講得好好！' };
  clips.pt_all      = { lang: 'yue', text: '最後，好似老師考試咁，成組六個詞語讀出嚟！我讀一個，你跟住讀一個！' };
  clips.pt_all_play = { lang: 'yue', text: '聽吓你成組讀得點！' };
  clips.pt_all_done = { lang: 'yue', text: '成組讀晒！好似真係考試咁！好犀利！' };
  clips.pt_egg_rule = { lang: 'yue', text: '撳五下蛋，用普通話數！' };
  clips.pt_bye      = { lang: 'yue', text: '多謝你嚟普通話怪獸島！記得同老師講普通話呀！拜拜！' };

  root.VOICES = {
    audioDir: 'audio/',
    ext: '.mp3',
    gapMs: 300,            // 廣東話同英文之間嘅停頓
    langs: {
      // match 時會將 _ 轉 -、全部細楷再比較；Android 有時報 yue-HK / zh_HK
      yue: { ttsLang: 'zh-HK', match: ['zh-hk', 'yue-hk', 'yue', 'zh-yue'], nameHints: ['cantonese', '粵', '廣東'], rate: 0.85, pitch: 1.1 },
      en:  { ttsLang: 'en-GB', match: ['en-gb'], fallbackMatch: ['en'],    nameHints: [],                           rate: 0.9,  pitch: 1.1 },
      // 普通話（普通話怪獸島）：zh-CN；冇就試 zh-TW / cmn
      cmn: { ttsLang: 'zh-CN', match: ['zh-cn', 'cmn-cn', 'cmn-hans-cn', 'zh-hans-cn'], fallbackMatch: ['zh-tw', 'cmn'], nameHints: ['mandarin', 'putonghua', '普通话'], rate: 0.8, pitch: 1.1 }
    },
    clips: clips
  };
})(typeof self !== 'undefined' ? self : this);
