/*
 * Luca 怪獸收集隊：數學內容 + 怪獸名（voices.js / sw.js / tools 都會讀，所以用 self）
 * - nums：今次練嘅數（十至十四；老師話 10+1、10+2 概念要加強）。想練到二十，將 15–20 加入 nums 就得（voices 已有 yue_11–yue_20）
 * - focus：第一下就啱未夠 2 次之前排先
 * - shop：怪獸果子店（砌十幾：一盒十粒 + 散果）；同收集隊共用圖鑑 + 拍檔進度
 * - wild = 收集隊會出嘅 12 隻；wild2 = 果子店會出嘅 12 隻；wild3 = 普通話怪獸島會出嘅 8 隻；圖鑑 = 加埋 32 格
 * - cmn：普通話怪獸島（York LKG 上學期普通話口試 2027-01：老師揀一組，小朋友用普通話讀出）
 *   words.tts = 畀 zh-CN 語音讀嘅字（簡體 + 避開多音字：「長」用「常」，等佢讀 cháng 唔讀 zhǎng）
 *   pic = emoji；pencilL / pencilS = 長 / 短 嘅鉛筆圖（mon-art.js 畫）
 */
(function (root) {
  root.MON_UNIT = {
    nums: [10, 11, 12, 13, 14],
    focus: [11, 12],
    names: {
      cat: '雷雲貓', bunny: '葉子兔', fish: '泡泡魚', bear: '石頭熊',
      fire: '火花雀', snail: '彩虹蝸牛', star: '星星狗', bat: '月光蝙蝠', penguin: '冰冰企鵝', sheep: '雲朵羊',
      mush: '蘑菇仔', bee: '嗡嗡蜂', turtle: '西瓜龜', deer: '花花鹿', jelly: '果凍水母', dragon: '糖果龍',
      frog: '跳跳蛙', fox: '楓葉狐', panda: '竹子熊貓', whale: '噴泉鯨', crab: '鉗鉗蟹', chick: '蛋殼雞',
      cactus: '仙人掌仔', octo: '八爪魚', pig: '蘋果豬', hedge: '栗子刺蝟', lion: '太陽獅', owl: '夜光貓頭鷹',
      lantern: '燈籠仔', moonie: '圓月仔', grape: '葡萄蟲', strawb: '草莓仔', orange: '香橙鼠', eggy: '太陽蛋仔', cake: '月餅仔', giraffe: '長頸仔'
    },
    partners: ['cat', 'bunny', 'fish', 'bear'],
    wild: ['fire', 'snail', 'star', 'bat', 'penguin', 'sheep', 'mush', 'bee', 'turtle', 'deer', 'jelly', 'dragon'],
    wild2: ['frog', 'fox', 'panda', 'whale', 'crab', 'chick', 'cactus', 'octo', 'pig', 'hedge', 'lion', 'owl'],
    wild3: ['lantern', 'moonie', 'grape', 'strawb', 'orange', 'eggy', 'cake', 'giraffe'],
    rare: ['jelly', 'dragon', 'deer', 'lion', 'whale', 'owl', 'moonie', 'giraffe'],   // 出現機會細啲
    shop: {
      make: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],   // ① 砌果：客人要幾多粒（20 = 兩盒）
      add: [11, 12, 13, 14, 15, 16, 17, 18, 19],        // ② 十加幾：10 + k = ?
      focus: [11, 12, 13]                                // 老師提嘅 10+1、10+2 排先
    },
    cmn: {
      words: {
        eatcake:   { zh: '吃月餅', py: 'chī yuè bing',  tts: '吃月饼', pic: '😋🥮' },
        meimei:    { zh: '妹妹',   py: 'mèi mei',       tts: '妹妹',   pic: '👧' },
        chang:     { zh: '長',     py: 'cháng',         tts: '常',     pic: 'pencilL' },
        putao:     { zh: '葡萄',   py: 'pú tao',        tts: '葡萄',   pic: '🍇' },
        jidan:     { zh: '雞蛋',   py: 'jī dàn',        tts: '鸡蛋',   pic: '🥚' },
        duibuqi:   { zh: '對不起', py: 'duì bu qǐ',     tts: '对不起', pic: '🙇' },
        lantern:   { zh: '玩燈籠', py: 'wán dēng long', tts: '玩灯笼', pic: '🏮' },
        yeye:      { zh: '爺爺',   py: 'yé ye',         tts: '爷爷',   pic: '👴' },
        duan:      { zh: '短',     py: 'duǎn',          tts: '短',     pic: 'pencilS' },
        chengzi:   { zh: '橙子',   py: 'chéng zi',      tts: '橙子',   pic: '🍊' },
        yurou:     { zh: '魚肉',   py: 'yú ròu',        tts: '鱼肉',   pic: '🐟' },
        meiguanxi: { zh: '沒關係', py: 'méi guān xi',   tts: '没关系', pic: '👌😊' },
        moon:      { zh: '賞月亮', py: 'shǎng yuè liang', tts: '赏月亮', pic: '🌕' },
        nainai:    { zh: '奶奶',   py: 'nǎi nai',       tts: '奶奶',   pic: '👵' },
        gao:       { zh: '高',     py: 'gāo',           tts: '高',     pic: '🦒' },
        caomei:    { zh: '草莓',   py: 'cǎo méi',       tts: '草莓',   pic: '🍓' },
        shuiguo:   { zh: '水果',   py: 'shuǐ guǒ',      tts: '水果',   pic: '🍎🍌' },
        xiexieni:  { zh: '謝謝你', py: 'xiè xie nǐ',    tts: '谢谢你', pic: '🙏' }
      },
      // 三組 = 工作紙三行（次序跟工作紙）；每組最後一個係禮貌用語 → 小劇場
      sets: [
        ['eatcake', 'meimei', 'chang', 'putao', 'jidan', 'duibuqi'],
        ['lantern', 'yeye', 'duan', 'chengzi', 'yurou', 'meiguanxi'],
        ['moon', 'nainai', 'gao', 'caomei', 'shuiguo', 'xiexieni']
      ],
      // 小劇場：ask = 廣東話情景（中間可以夾怪獸講普通話）、ans = 啱嘅答、alt = 干擾、reply = 怪獸回應、prop = 情景道具
      skits: [
        { ask: ['pt_sk1'], ans: 'duibuqi', alt: 'xiexieni', reply: 'zh_meiguanxi', prop: '🍦', fallen: true },
        { ask: ['pt_sk2a', 'zh_duibuqi', 'pt_sk2b'], ans: 'meiguanxi', alt: 'xiexieni', reply: 'zhm_xiexie', prop: '💥' },
        { ask: ['pt_sk3'], ans: 'xiexieni', alt: 'duibuqi', reply: 'zhm_bukeqi', prop: '🍓' }
      ],
      hear: 3,           // 每局「聽音揀圖」幾多題
      eggTaps: 5         // 孵蛋：用普通話數一至五
    },
    evolveAt: 3,                        // 同一隻拍檔玩夠 3 次就進化（Lv1：光環 + 翼 + 金星）
    evolve2At: 6,                       // 玩夠 6 次再進化（Lv2：彩虹光環 + 皇冠）
    failOdds: 0.2,                      // 捉怪獸有兩成機會走甩（第二次一定捉到；第一局唔會）
    failMax: 2                          // 每局最多走甩 2 次
  };
})(typeof self !== 'undefined' ? self : this);
