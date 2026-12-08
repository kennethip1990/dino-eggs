# 🦕 恐龍搵蛋（Dino Eggs）

一個 app 十三個 game（每個 game 3–6 個結局短片 + 貼紙簿 + 秘密短片），開 app 先喺主選單揀：🦖 **恐龍搵蛋**（學數數）、🤖 **英雄裝備站**（學認字）、🦖🦸 **Super Rex 救動物**（學英文）、🐍 **ABC 貪食蛇**（學英文字母）、🎂 **恐龍生日派對**（學認字 + 升小面試練習）、⚔️ **Jedi Luca 大戰 Sith**（英文句子 ✓✗ + 砌字）、⚔️🦖 **Jedi + Sith 大戰 Mecha-Rex**（VCe 字 + magic e + 方位字）、🤖 **機甲 Luca 出擊**（digraph sh/ch/th/ph + Long ee/ea，第一個有護盾 HP 嘅 game）、🌟 **光之巨人 Luca 救援隊**（W- / R-controlled vowels，冇打交）、🦖⏰ **恐龍時光機**（單元六生字：聽字揀卡 + 睇圖揀字 + 砌詞）、🎒 **Luca 怪獸收集隊**（數學：十至十四，球盒 = 十格框，捉怪獸 + 圖鑑）、🍓 **怪獸果子店**（數學：砌十一至二十 + 十加幾，同收集隊共用圖鑑）、🏮 **普通話怪獸島**（York LKG 普通話口試三組詞語：聽音揀圖 + 小劇場 + 成組跟讀錄音，共用圖鑑），後面嗰啲見下面。主選單 7 + 6 排（直向 3 + 3 + 3 + 3 + 1）。

**恐龍搵蛋：** 幫恐龍媽媽搵蛋：每撳一隻蛋，蛋就飛入巢，遊戲先用廣東話、再用英文讀出數字（「一……one」）。搵齊之後蛋會孵出恐龍 BB，再讀出總數同一句讚佢嘅說話。

- 對象：4 歲、未識字 → 全靠圖像同聲音引導
- 冇計時、冇「錯」、冇廣告、冇外部連結
- 一節 5 局（約 3–5 分鐘），玩完恐龍們會去瞓覺
- 純 HTML / CSS / JS，唔使 build；所有圖都係原創 SVG

**✍️ 光之巨人 Luca · 光線訓練營（寫字）：** 老師話 Luca 寫字空間感唔好 → 練「每一筆喺田字格邊度起、去邊度、幾長」。揀 Type → 一局寫 4 個字（第一局 3 個），每筆 = 一條光線；每寫完一個字即刻揀一招發射；儲光能學新招式（22 招：每個 Type 7 招 + 閃亮金光，全部原創名），寫到三粒光嗰陣發射 = 招式練習 +1，夠數升 Lv。發射台敵人（12 隻，全部原創）：石頭怪 / 烏雲怪 / 冰塊怪一招就贏；鉗鉗星人（分身變三隻）、鐵甲機械獸 / 啫喱怪（盾牌格擋）、角角龍（反擊，光之巨人自動開光之盾擋住）要撳兩招先贏；**互動反擊**（v28，Luca 要郁手，冇得輸，45 秒冇郁就自動幫手）：墨墨章魚噴墨（用手指抹乾淨）、閃閃狐瞬間轉移（篤中三次）、鑽地蟲鑽落地底（篤郁緊嗰堆泥，兩次）、泡泡怪吹泡泡（篤爆七粒）、雪雪獸凍住光之巨人（篤五下打爛冰），做完再撳一招先贏。特別敵人約 40%，互動反擊一局最多一隻。閃亮金光一招就贏。冇扣血、冇扣光；輸咗嘅敵人係「飛返太空」。**怪獸簿**（開始 / 完畫面 👾）：未遇過 = 黑影，打贏一次入簿，打贏三次變「好朋友」（金框、揮手）。三級（每個字各自升，攞兩次三粒光升一級）：跟住描（淺色字 + 起筆星）→ 淨返起筆星（睇隔籬範本）→ 空白田字格自己擺。只加唔扣：畫歪條線彈返，歪兩次示範，四次幫佢畫（冇光）。手指 / S Pen 都得（用緊筆會唔理手掌）。開始畫面揀路線：**123**（數字 1–20，兩位數喺同一格左右寫，練數字之間嘅位）或者 **字**（York LKG 上學期評估寫字表先，易 → 難，之後先係單元六啲字）；每條路線由頭 5 個開始，每熟一個（升咗級或者寫過 3 次）開多一個。字表同筆劃喺 `js/beam-data.js`（自己度位，52 個字 + 20 個數字；評估表 49 字做咗 31 個，艹 / 馬 / 鳥 / 魚 / 雲 / 蛋 等等未做，等香港筆順 confirm）。開發用筆劃檢查表：`tools/beam-sheet.html`（`?only=num` / `?only=zi`），每筆編號 + 起筆點。語音 key `bm_*`。記錄喺 localStorage `beam.v1`；家長記錄 = beam.html 開始畫面右上角 ⚙ 長按 3 秒。測試：`beam.html?fast`、`BeamGame._dbg.draw(偏移, 調轉)`。

**🦕 赤洲化石獵人（3D）：** 跟 2026-11 香港文物探知館「見龍在田」展覽。故事（化石點嚟：瞓低 → 水沖 → 泥冚 → 變石）→ 喺 3D 赤洲島掘 4 舊骨（大髀骨 / 尾巴骨 / 腰骨 / 盆骨 = 股骨 / 尾椎 / 髂骨 / 恥骨）→ 放返入骨架（第一下就啱 = 一粒星，只加唔扣；錯咗聽提示先畀再撳）→ 恐龍活返，撳個島叫佢行。固定鏡頭 + 撳，冇搖桿。語音 key `fs_*`。記錄喺 localStorage `fossil-v1`（暫時未入家長區）。

---

## 檔案結構

```
index.html              主頁
css/style.css           樣式（橫向 / 直向 layout）
js/voices.js            ★ 所有聲音 key + 句子（改句子改呢度）
js/audio.js             聲音引擎：queue、錄音 → 內置語音 fallback、解鎖
js/game.js              遊戲流程、難度、localStorage、家長區
js/art.js               SVG 圖像
js/version.js           ★ 版本號（每次更新都要 +1）
js/words.js             ★ 英雄認字嘅字表（換單元改呢度）
js/hero.js              英雄裝備站遊戲流程
js/hero-art.js          機械人英雄 SVG
css/hero.css            英雄畫面樣式 + 楷書字體
js/animals.js           ★ Super Rex 嘅英文動物表（換字改呢度）
js/rex.js               Super Rex 遊戲流程
js/rex-art.js           Super Rex + 8 隻動物 SVG
css/rex.css             Super Rex 畫面樣式 + Andika 字體
js/rewards.js           結局輪流 + 貼紙簿 + 秘密短片解鎖
js/endings-art.js       結局短片 SVG（黑雲怪、飛碟、火山怪、八爪魚、龍捲風、隕石、怪獸大王、貼紙）
js/boss.js              秘密短片：英雄 + Super Rex 大戰怪獸大王
css/endings.css         結局短片 + 貼紙簿樣式
js/snake.js             ABC 貪食蛇（canvas 遊戲 + 3 個結局）
js/snake-art.js         貪食蛇主選單卡 + 貼紙 SVG
css/snake.css           貪食蛇畫面
js/family.js            ★ 生日派對嘅字表（單元四：家庭/人物）
js/party.js             恐龍生日派對遊戲流程（開門 / 派嘢 / 坐位 / 合照 / 小記者錄音）
js/party-art.js         派對房間 + 恐龍一家 + 蛋糕 SVG
css/party.css           派對畫面
js/jedi-words.js        ★ Jedi 嘅英文字表（Starters R&W Part 1 句子配對 + Part 3 砌字）
js/jedi.js              Jedi Luca 大戰 Sith 遊戲流程（Truth Saber / Force Spell / Sith Lord 決鬥 / 3 個結局）
js/jedi-art.js          Jedi Luca、Sith 機械人、Sith Lord、23 樣嘢、黑暗星、戰機 SVG（全部原創）
css/jedi.css            Jedi 畫面
js/mecha-words.js       ★ Mecha-Rex 嘅字表（VCe 砌字 / ✓✗ / 陷阱圖 / magic e / 方位字）
js/mecha.js             Jedi + Sith 大戰 Mecha-Rex 遊戲流程（揀 hero / 救 droid / 鍛造爐 / 決鬥 / 6 個結局）
js/mecha-art.js         Sith Luca、Mecha-Rex、baby droid、方位場景、25 樣嘢 SVG（全部原創）
css/mecha.css           Mecha-Rex 畫面 + 主選單排位（半格 grid）
js/robo-words.js        ★ 機甲 Luca 嘅字表（digraph ✓✗ / 陷阱圖 / 能量核心 / ee-ea 砌字）
js/robo.js              機甲 Luca 出擊遊戲流程（護盾 HP / 雷達 / 核心 / 光束劍 / Gloop 決鬥 / 勳章 / 3 個結局）
js/robo-art.js          Robo-Luca 機甲、太空怪獸 Gloop、技師機械人、25 樣嘢 SVG（全部原創）
css/robo.css            機甲畫面
js/light-words.js       ★ 光之巨人嘅字表（W-controlled / R-controlled ✓✗ / 陷阱圖 / 光球 / 砌字 / ow 似 cow 定 bowl）
js/light.js             光之巨人 Luca 救援隊遊戲流程（揀 Type / 光能量只加唔扣 / 點燈 / 光球 / 光之橋 / 送 BB 怪獸返屋企 / 勳章 / 3 + 1 個結局）
js/light-art.js         光之巨人 Luca、BB 怪獸 Pip + 媽媽、小鎮背景、15 樣嘢 SVG（全部原創）
css/light.css           光之巨人畫面 + 主選單 9 張卡（5 + 4；直向 3 + 3 + 3）
beam.html               ✍️ 光之巨人 Luca · 光線訓練營（寫字，獨立一頁；主選單左下角「寫字」掣入）
js/beam-data.js         ★ 光線訓練營字表（每筆中線，田字格 0–100）+ 招式表 + 敵人表 + 學招 / 升 Lv 要幾多
js/beam.js              光線訓練營流程（筆劃判定 / 三級 / 發射台 22 招動畫 + 12 種敵人 + 互動反擊 / 招式簿 / 怪獸簿 / 家長記錄）
css/beam.css            主選單「寫字」入口掣 + beam.html 畫面
fossil.html             🦕 赤洲化石獵人（3D，獨立一頁；主選單左下角「3D」掣入）
js/fossil.js            赤洲化石獵人流程 + 所有 3D model（code 砌，原創；ES module）；fossil.html?fast = 測試唔等語音，&stage=build 直接去砌骨
js/skull.js             第二關「暴龍頭骨」（徐氏亞洲暴龍）：鑿石 → 砌 4 件頭骨 → 生肉 → 餵肉；import fossil.js 共用鏡頭 / tween / 語音
css/fossil.css          主選單 3D 入口掣 + fossil.html 畫面
vendor/three.module.min.js  three.js r170（MIT，licence 喺 vendor/THREE-LICENSE.txt）
js/time-words.js        ★ 恐龍時光機嘅字表（單元六：其他；詞 / 字粒 / 圖 / 易撈亂嘅詞）
js/time.js              恐龍時光機遊戲流程（揀恐龍拍檔 / 化石只加唔扣 / 聽字揀卡 / 睇圖揀字 / 砌詞 / 送 BB 恐龍返屋企 / 勳章 / 3 個結局）
js/time-art.js          時光機、11 個詞語圖、化石、HUD、煙花 / 生日蛋糕 SVG（全部原創；恐龍借 art.js）
css/time.css            時光機畫面
js/mon-data.js          ★ 怪獸收集隊 + 果子店嘅數（nums / focus / shop）+ 普通話島詞語（cmn）+ 32 隻怪獸名
js/mon.js               Luca 怪獸收集隊 + 怪獸果子店 + 普通話怪獸島遊戲流程（揀拍檔 / 執球入盒 / 幾多粒球 / 邊個係 / 砌果 / 十加幾 / 捉怪獸 / 孵蛋 / 圖鑑 / 進化）
js/mon-art.js           16 隻原創怪獸、星星球、怪獸蛋、草地 SVG
css/mon.css             怪獸收集隊 + 果子店 + 普通話島畫面 + 主選單 13 張卡（7 + 6；直向 3 + 3 + 3 + 3 + 1）
fonts/                  楷書 + Andika 字體（只抽咗用到嘅字）
sw.js                   Service Worker（離線）
manifest.webmanifest    加入主畫面 / 安裝 app
icons/                  App icon
audio/                  錄音檔（初時係空，見下面清單）
tools/list-recordings.js  由 voices.js 印出錄音清單
tools/audio-index.js    掃 audio/*.mp3 寫 audio/index.json（加 / 刪錄音之後要行）
```

---

## 點樣玩

1. 開始畫面有 3 隻恐龍：**腕龍、暴龍（T-Rex）、三角龍**。撳邊隻，就由嗰隻做恐龍媽媽，同時讀出佢個名（「暴龍……T-Rex」）。呢一下同時會解鎖聲音同開全螢幕；孵出嚟嘅 BB 都係同一種恐龍。上次揀咗邊隻會有黃色框。
2. 恐龍媽媽講「幫我搵返 N 隻蛋呀！Help me find N eggs!」
3. 撳蛋 → 蛋發光 → 輪到佢嗰陣飛入巢，同時讀「一……one」
   - 連續快撳都唔會亂：每隻蛋排隊，數到佢先飛，數字同蛋一定對得上
4. 搵齊 → 孵出恐龍 BB → 「五隻蛋！Five eggs!」+ 讚佢
5. 5 局之後天黑、恐龍瞓覺 →「再玩」掣（🔄）→ 返去揀恐龍

**撳錯位**：唔會有任何負面聲，最多附近嗰隻蛋輕輕搖一搖。靜咗 9 秒，未搵到嘅蛋都會搖一搖做提示。

### 難度規則
- 由 **5 隻蛋**開始，最多 **10 隻**
- 每節第一局係熱身，少一隻蛋
- 同一個數量完成 **2 局**就加一隻
- 例：第 1 節 4,5,5,6,6 → 第 2 節 6,7,7,8,8 → 之後升到 10
- 進度記喺 localStorage（裝咗做 app 同用 Chrome 開係共用同一份）

### 家長區
右上角淡色齒輪，**長按 3 秒**先會開（撳住嗰陣會有個圈慢慢填滿）。入面可以：
- 調整每局蛋數、每節局數（2–10）
- 重設進度
- 睇廣東話 / 英文語音偵測結果
- 試聽任何一句（🎙 = 用緊錄音，🤖 = 用緊內置語音）、「數 1 至 10」測試

開家長區會暫停遊戲；返去之後會重新開始嗰一局。

---

## 🤖 英雄裝備站（學認字）

學校「單元三：身體」嘅 12 個生字。壞蛋偷咗機械人英雄嘅裝備，Luca 要幫佢裝返。

1. 撳主選單嘅機械人
2. **聽字揀卡（6 條）**：英雄講「幫我搵『耳朵』」→ 3 張字卡揀一張 → 啱嘅話張卡飛去英雄身上，嗰個部位裝返
3. 6 個部位裝齊 → 變身
4. **睇字搵部位（3 條）**：畫面出一個字（冇讀出嚟）→ Luca 撳英雄身上嗰個部位 → 啱咗先讀出個字。呢part先係真正自己認字
5. **獎勵短片：英雄打怪獸**（約 20 秒）：搞笑紫色怪獸跳入城市 → 英雄胸口發射愛心炮 → 怪獸越打越細 → 變返可愛、講「對唔住」再跳走 → 英雄勝利。冇閃光；Luca 撳怪獸可以額外發炮
6. 英雄飛走 → 返主選單掣

- 字卡用**楷書**（同學校工作紙一樣），淨係讀廣東話
- 撳錯：張卡 / 部位輕輕搖、再講一次；**錯兩次**正確答案會發光，一定撳得中
- **揀字平均輪流**：12 個字分兩局出晒先再嚟過（每局 6 個），唔會成日出同一批；同一輪入面未熟嘅字排先。考字（睇字搵部位）揀今局入面考得最少嗰 3 個
- focus: true（老師未剔：耳朵、臉、腳、身體、背、樣子）而家只係家長區打 ★，唔再偏心多出
- 每個字對應嘅英雄部位：頭→頭盔、頭髮→閃電頭髮、耳朵→耳機、臉→面罩、眼睛、鼻子、嘴巴、心→胸口心形核心、身體→戰衣、背→披風、腳→火箭靴、樣子→鏡

**家長區**有「▶ 睇打怪獸短片」可以單獨預覽段片，同埋「英雄認字記錄」：每個字「第一下就啱 / 次數」，分「聽字揀卡」同「睇字搵位」。填工作紙「家長評估」可以參考「睇字搵位」嗰欄。

### 換下一個單元
- 改 `js/words.js`（字、對應部位、focus）
- 新字要加入楷書字體（字體檔只有用到嘅字）、而如果新單元唔係身體，英雄部位要重新設計 → 叫 Claude 做會最快
- 加新字（字體）：將 `words.js` + `family.js` + `time-words.js` 全部字（再加「大人生日快樂」+「暴龍三角腕」）放入 Google Fonts `css2?family=LXGW+WenKai+TC:wght@700&text=…`，下載 CSS 入面嗰個 woff2 覆蓋 `fonts/wenkai-subset.woff2`
- 改完記得 `js/version.js` +1

## 🦖🦸 Super Rex 救動物（學英文，全英文）

跟 Yorkland Tutorial 工作紙：dog、cat、cow、pig、frog、duck、hen、fish，同埋 two legs / four legs。調皮怪獸將農場動物困咗喺泡泡入面，Super Rex（戴眼罩、披紅色披風嘅暴龍）同 Luca 一齊救佢哋。

1. Super Rex 飛入嚟：「Super Rex to the rescue! Hi Luca!…」
2. **聽音撳泡泡（4 條）**：「Where's the duck?」→ 3 個泡泡揀一個 → Super Rex 吼一聲、泡泡爆開 → 動物叫「Quack quack!」再讀「Duck!」→ 跑去下面農場
3. **睇字撳泡泡（3 條）**：出英文字牌（例如 `cow`，冇讀出嚟）→ 撳啱嗰隻動物。呢 part 就係工作紙「Look, read and match」
4. **數腳（4 條）**：動物由農場行出嚟 →「Two legs or four legs?」→ 撳「2」定「4」圍欄 → 每隻腳逐隻發光、讀「one, two, three, four… Four legs!」→ 動物入圍欄。最少一隻兩隻腳（duck / hen）。fish 冇腳，唔會出
5. **獎勵短片**（約 20 秒）：怪獸返嚟 → Super Rex 大吼三下 → 怪獸越嚟越細、變乖、講「Sorry!」跳走 → 農場動物一齊跳
6. Super Rex 飛走 → 返主選單掣

- 一節約 3–4 分鐘；撳錯唔罰：泡泡搖一搖、嗰隻動物叫一聲（順便學埋佢係咩），再問一次；錯兩次啱嗰個會發光
- 數腳撳錯：Super Rex 會帶住一齊數一次，之後啱嗰個圍欄發光
- 字牌用 Andika 字體（專為初學閱讀設計，`a` `g` 同學校寫法一樣）
- 未熟嘅動物出多啲

**家長區**有「▶ 睇 Super Rex 短片」同「Super Rex 英文記錄」：每隻動物「第一下就啱 / 次數」，分「聽音撳圖」、「睇字撳圖」、「數腳」。

### 換英文字
- 改 `js/animals.js`。新動物要畫 SVG（`js/rex-art.js`），新字母要加入 Andika 字體 → 叫 Claude 做會最快
- 改完記得 `js/version.js` +1



## 🐍 ABC 貪食蛇（學英文字母，全英文）

蛇仔 Sunny 好肚餓，要**跟次序**食字母：A → B → C → D → E，下一局 F → J，之後 K–O、P–T、U–Z，玩完再由 A 開始。

- **操控**：手指撳住 / 拖 = 蛇仔跟住手指行；放手就直行，撞牆會彈返。**唔會死**，冇時間限制
- 上面有一條字母帶，而家要食嗰個會閃黃色；食咗嘅變色
- 食啱：「A!」+ 字母變成蛇仔身上嘅花紋 → 「Find B」
- 撞錯：字母彈開 + 讀佢個名（「D」）+ 再講「Find B」；錯兩次或者 12 秒冇進展 → 啱嗰個發光
- 行到啱嗰個字母附近會自動轉過去（磁石），細路仔手指唔使好準
- 食晒 → 蛇仔繞圈，逐粒字母發光一齊讀「A, B, C, D, E」→ 結局短片 + 貼紙
- 結局：💗 蛇仔畫一個大心心 / 🐉 食魔法星變金色飛龍 / 👾 字母炮打紫色怪獸
- **家長區「ABC 貪食蛇」**：揀下一局由邊組開始、字款（大楷 ABC / 細楷 abc / 大細楷配對 Aa = 上面大楷、要食細楷）、睇邊啲字母最常撞錯
- 貪食蛇貼紙唔計入秘密短片（仍然係英雄 + Super Rex 6 張）
- 開發測試：`#demo=snakeplay`（玩）、`#demo=snakeauto`（自動行）、`#demo=snake:heart`（`dragon` / `monster`）

---

## 🎂 恐龍生日派對（單元四：家庭/人物 + 升小面試練習，廣東話）

今日係小暴龍生日，Luca 幫手招呼客人。學校「單元四：家庭/人物」嘅 14 個生詞，再加升小面試常考嘅：聽指令、打招呼、介紹屋企人。一局大約 4–5 分鐘：

1. **開門迎客（4 位客人）**：叮噹一聲，門打開見到客人 →「係邊個嚟咗呀？」→ 3 張字卡揀一張 → 字卡變成客人個名牌。之後小暴龍示範「爺爺好！」，對話泡出現，等 Luca 跟住講，客人回應「你好有禮貌呀！」
2. **派嘢食（聽指令）**：上面托盤有蛋糕、汽水、氣球。第 1 條係一步（「攞蛋糕畀爺爺」），之後兩條係兩步（「先攞汽水畀妹妹，再攞氣球畀舅舅」）。**指令講完先拎得**（托盤會變淡），練「聽清楚先做」。拖去個人度，或者撳一下托盤再撳人都得
3. **坐位分類（淨係睇字）**：大人枱 / 小朋友枱。上面出一張字卡（冇圖、冇讀出嚟）→ Luca 拖去（或撳）啱嗰張枱 → 嗰個人坐低、讀出個字。錯一次張卡會出埋個樣做提示；錯兩次啱嗰張枱會發光
4. **家人大合照**：大家排隊，「家人」字卡做標題 →「三、二、一，茄子！」（冇閃光，相框輕輕變白邊）
5. **小記者**：小暴龍問一條面試常見題，4 條輪流：屋企有咩人 / 最鍾意同邊個玩 / 叫咩名幾多歲 / 生日想要咩禮物（點解）。每條都會示範一句答法 → Luca 撳個咪講（最多 10 秒，再撳一下就停）→ 即刻播返佢把聲 →「講得好好呀！」
6. 結局短片 + 貼紙 → 拜拜

- **揀字平均輪流**：12 個「人」嘅字，每局用 8 個（開門 4 + 坐位 4），一輪出晒先再嚟過；同一輪入面未熟嘅字排先。「家人」、「小朋友」每局都會出（合照標題 / 小朋友枱）
- **爸爸 = 父親、媽媽 = 母親**：同一個角色。出到「父親」/「母親」會講「父親即係爸爸！」
- 角色：爺爺（白鬚、眼鏡、拐杖）、爸爸（呔）、媽媽（蝴蝶結、頸鏈）、叔叔（紅帽、鬚）、舅舅（太陽眼鏡、煲呔）、老師（髻、眼鏡、書）、哥哥（頭帶、星星衫）、弟弟（口水肩）、妹妹（孖辮）、同學（書包、校帽）。大人大隻，小朋友細隻，坐位分類都有提示作用
- **錄音私隱**：小記者錄音**淨係存喺嗰部 tablet**（瀏覽器 IndexedDB），最多留 12 段，唔會上載。第一次用 Chrome 會問可唔可以用咪，要撳「允許」；唔畀用 / 公司 tablet 封咗個咪都照玩到，會改做「講俾爸爸媽媽聽，講完撳一下」
- 唔會做語音辨識（廣東話辨識唔準），講咩都讚；家長區可以重聽
- 結局：👾 怪獸偷蛋糕 → 彩帶炮 ×3 → 怪獸講對唔住一齊食 / 🎈 氣球拉咗小暴龍上天 → Luca 撳爆氣球慢慢降落 / 🕯 吹蠟燭（對住咪吹，或者撳蠟燭）→ 生日歌 + 彩紙
- **家長區「生日派對」**：每個字「開門認人 / 坐位分類 / 派嘢指令」第一下就啱嘅次數；「坐位分類」淨係睇字，填工作紙「家長評估」可以參考呢欄。下面有小記者錄音（▶ 重聽、刪除全部）
- 派對貼紙唔計入秘密短片
- 開發測試：`#demo=partyplay`（由頭玩）、`#demo=partyplay:3`（由坐位開始）、`#demo=party:balloon`（`monster` / `candle`）

---

## ⚔️ Jedi Luca 大戰 Sith（英文，全英文）

跟 Yorkland Tutorial **Starters R&W Part 1（CVC）+ Part 3（CVC / CCVC / CVCC）** 工作紙。Luca 做 Jedi（藍光劍），Sith 機械人成日講大話，要分真假；最後同 Sith Lord 決鬥。一局大約 5 分鐘：

1. **Truth Saber（5 條，= Part 1 Look and read ✓/✗）**：Sith 機械人投影一幅圖 + 一句句子（例如蠟筆配「This is a pen.」），讀出嚟 →「Tick or cross?」→ 撳 ✓ 或 ✗，句子隔籬個格會蓋印
   - 啱 ✓：Luca 舉劍擋，機械人中招飛走
   - 啱 ✗：Luca 一劍劈落句子 →「What is it?」→ 兩張字卡（crayon / pen）揀返啱嘅 → 句子改正做「This is a crayon.」+ ✓
   - 真 / 假大約一半一半；出嘅都係工作紙「似但唔係」嘅對：bath/bed、frog/dog、crayon/pen、shoes/socks、skirt/dress、watch/clock、desk/bed、lamp/clock、truck/duck、hand/pen
   - **desk 係 focus 字**（工作紙 #7 打錯咗）：第一下就啱 3 次之前每局都出
2. **Force Spell（3 個字，= Part 3 Look at the letters. Write the words.）**：圖 + 4 條底線（同工作紙一樣）+ 4 粒水晶字母 → 跟次序撳，字母飛入底線。砌完逐粒讀一次再讀成個字。每砌好一個字，上面光劍電量 +1 格；3 格滿 =「Your lightsaber is ready!」
   - 10 個字（hand, duck, doll, lamp, fish, sock, desk, ship, sand, swim）平均輪流，一輪出晒先再嚟過
   - 撳水晶會讀個字母：有錄 `ph_*`（字母**音**，例如 d = /d/）就用錄音，冇就讀字母名（`ltr_*`，同貪食蛇共用）。**內置語音讀唔到字母音，所以建議錄 `ph_*`**
3. **Sith Lord 決鬥（4 條）**：Sith Lord 出場，上面 4 粒心。題目混合：聽字搵圖（「Find the clock」，會放埋似嘅嘢做干擾，例如 watch）、睇字搵圖（字牌冇讀出嚟）×2、✓✗ 句子。答啱一題 Luca 衝過去打一劍，Sith 扣一粒心；撳錯 Sith 會笑「Ha ha! Try again!」→ 4 粒心冇晒 →「OK, OK! You win!」飛走
4. 結局短片 + 貼紙 →「May the Force be with you!」

- 撳錯唔罰：輕輕搖 + 再講一次；**錯兩次**啱嗰個會發光；靜咗 12 秒都會提示
- 字用 Andika 字體（`a` 同學校寫法一樣）
- 角色全部原創 SVG（冇用官方圖 / 名 / 配樂）；Sith Lord 輸咗係逃走 / 變好人，冇斬人
- **家長區「Jedi Luca 英文記錄」**：每個字「✓✗ 句子 / 砌字 / Sith 決鬥」第一下就啱 / 次數；★ = focus 字
- Jedi 貼紙唔計入秘密短片
- 開發測試：`#demo=jediplay`（由頭玩）、`#demo=jediplay:2`（由砌字開始）、`#demo=jediplay:3`（直接決鬥）、`#demo=jedi:droids`（`ship` / `saber`）；`JediGame._dbg.target` = 下一下應該撳嘅掣（自動測試用）

### 換英文字
- 改 `js/jedi-words.js`：`things`（字 + 圖）、`truth`（圖 + 似但唔係嘅字）、`spell`（砌字）。新嘢要畫 SVG（`js/jedi-art.js`）→ 叫 Claude 做會最快
- 改完記得 `js/version.js` +1

---

## ⚔️🦖 Jedi + Sith 大戰 Mecha-Rex（英文，全英文）

跟 Yorkland Tutorial **Starters R&W Part 1 + Part 3（VCe）+ Notes2 方位字（Part B）** 工作紙（2026-11-05）。上一個 Jedi game 有個結局係 Sith Lord 變好人，今次接住講：**Jedi Luca（藍光劍）+ Sith Luca（黑袍紅光劍）組隊**，救返俾機械恐龍 Mecha-Rex 捉走嘅 baby droid。**每關開頭 Luca 自己揀 Jedi 定 Sith 出戰**（揀咗嗰個企前面，另一個喺後面幫手）。一局大約 6 分鐘：

1. **救 baby droid（4 條，= Notes2 方位字）**：上面 4 隻灰色 droid，救一隻就變返彩色 +「Beep beep! Thank you!」
   - 聽句子揀圖 ×3：讀「The droid is under the table.」→ 3 張圖同一樣物件，droid 喺唔同位置 → 撳啱嗰張
   - 睇句子揀字 ×1（= 工作紙 Part B）：一幅圖 +「The droid is ____ the box.」+ 3 張字卡，**唔讀出嚟**，要自己睇
   - 物件：box（in / on / next to / behind / in front of）、table（on / under / next to）、rock（on / behind / next to / in front of）、trees（between / next to / in front of）
   - **★ under、in front of 係 focus**（工作紙 Part B 冇考到）：第一下就啱 3 次之前每局都出；其餘方位未熟嘅排先
2. **Magic E 鍛造爐（= Part 3 Look at the letters. Write the words.）**：上面 4 粒紫色水晶，每做好一題 +1
   - 砌字 ×3：同 Jedi 一樣跟次序撳水晶字母，**最後一格有粒 ★ = magic e**。11 個 VCe 字（kite, plane, phone, snake, white, nose, cake, bike, lime, mice, face）平均輪流
   - Magic e 變身 ×1：圖 + 「cap」→「Add the magic e!」→ 撳紫色 e → 飛入最後一格，**圖即刻變**（帽 → 披風）→「cap… cape! The A says A!」。4 對輪流：cap/cape、tap/tape、can/cane、cub/cube
3. **Mecha-Rex 決鬥（5 條）**：上面 5 粒心。✓✗ 句子 ×3（= Part 1）+ 聽方位揀圖 ×1 + 最後一條：
   - ✓✗ 用同一個長元音嘅字做大話（kite/bike、cake/snake、nose/face、lime/mice…），**white 一定係 ✓**（「This is white.」）
   - 每局最少一條**工作紙陷阱圖**：直升機配「This is a plane.」、收音機配 phone、壁虎配 snake、兔仔配 mice、檸檬配 lime、電單車配 bike → 一定係 ✗，之後講返「No! It’s a helicopter.」
   - **「next to」兩個字題**（工作紙寫咗 nextto）：「The droid is ____ ____ the rock.」兩條線 + next / to / 干擾字 → 跟次序撳 →「Next to. Two words!」。第一下就啱 3 次之前每局都出，之後換做普通睇方位題
   - 答啱：出戰嗰個衝過去打一劍；撳錯 Mecha-Rex 會笑「Roar! Try again!」
4. 結局短片 + 貼紙 →「Thank you, Jedi Luca and Sith Luca! Bye bye!」

- 撳錯唔罰：輕輕搖 + 再講一次；**錯兩次**啱嗰個會發光；靜咗 12 秒都會提示
- 角色全部原創 SVG（Sith Luca = Jedi Luca 換黑袍紅光劍）；Mecha-Rex 輸咗係逃走 / 變 BB 做朋友，冇斬人
- **家長區「Mecha-Rex 英文記錄」**：方位字（聽 / 睇 / 兩個字）+ VCe 字（砌字 / ✓✗）第一下就啱 / 次數
- Mecha-Rex 貼紙唔計入秘密短片
- 開發測試：`#demo=mechaplay`（由頭玩）、`#demo=mechaplay:2`（由鍛造爐開始）、`#demo=mechaplay:3`（直接決鬥）、`#demo=mecha:combo`（`rocket` / `giant` / `deflect` / `dance` / `candy`）；`MechaGame._dbg.target` = 下一下應該撳嘅掣

### 換英文字 / 方位
- 改 `js/mecha-words.js`：`spell`（VCe 砌字）、`truth`（圖 + 同元音大話）、`traps`（陷阱圖）、`magic`（magic e 對）、`preps` + `places`（方位 + 每樣物件擺得邊啲位）。新圖要畫 SVG（`js/mecha-art.js`）→ 叫 Claude 做會最快
- 改完記得 `js/version.js` +1

---

## 🤖 機甲 Luca 出擊（英文，全英文，有護盾 HP）

跟 Yorkland Tutorial **Starters R&W Part 1（Digraphs）+ Part 3（Long ee and ea words）** 工作紙（2026-11-10）。Kenneth 想要高達咁嘅機械人做主角，但個 app 係 public，所以係**原創機甲**（白藍裝甲、黃色 V 角、紅盾、粉紅光束劍、胸口駕駛艙見到 Luca），冇用任何官方名或者設計。壞蛋係原創太空怪獸 **Gloop**。一局大約 5–6 分鐘：

1. **雷達掃描（5 條 ✓✗ = Part 1）**：上面 5 隻機械蟲，答啱一條打走一隻
   - 2 條講真、1 條同 digraph 大話（shell 配「This is a fish.」之類）、**2 條工作紙陷阱圖**：山羊配「This is a sheep.」、老鼠配 mouth、梳化配 chair、**T-shirt 配 shirt**、蛋糕配 lunch → 一定係 ✗，之後講返「No! It’s a goat.」
2. **能量核心（4 條）**：圖 + 字有個空位（「__eep」「bea__」）→ 揀 **sh / ch / th / ph** 四粒核心 → 核心飛入胸口變色。15 個字平均輪流（sheep, shell, shorts, fish, chair, lunch, beach, chick, mouth, teeth, bath, three, phone, photo, clothes）
3. **光束劍砌字（3 條 = Part 3）**：跟次序撳水晶字母，**多一粒干擾字母**（ee 字畀 a、ea 字畀多粒 e）。砌完 ee 兩格變藍（「Double E!」）、ea 兩格變黃（「E A!」）。**★ 工作紙 4 個字（meat, peas, feet, green）第一下就啱 2 次之前排先**，之後同 bee, tree, sea, tea 輪流
4. **Gloop 決鬥（5 條）**：✓✗ ×2（一條陷阱圖）+ 核心 ×1 + **ee 定 ea** ×2（「m__t」→ 撳 ee / ea）。答啱 Robo-Luca 衝過去斬一劍；答錯 Gloop 噴 goo
5. 結局短片 + 貼紙 → **勳章**（每關一個）→「Thank you, Robo-Luca!」

### 🛡 護盾 HP（呢個 game 先有，舊 game 照舊答錯冇懲罰）
- 左上角 **5 格護盾**，每關開始補滿。**答錯扣一格**（機械人震 + 眼變紅），**掣會鎖住、讀多次題目先畀再答** → 亂估會好慢，要聽清楚先撳
- 新題目出咗頭 0.6 秒唔收撳（上一題撳多下唔會誤中新題）；鎖住嗰陣撳嘢唔扣護盾
- 錯兩次啱嗰個會發光（唔會卡死）；砌字每格只係錯第一下先扣（逐粒扣會太快冇晒）
- **護盾冇晒 → 返基地**：技師機械人用扳手維修、電池 5 格每秒叉一格（可以撳技師玩）→「Power full! Let’s try again!」→ **淨係重玩嗰一關**（新題目），前面打咗嘅唔使重來
- **一格都冇扣過到關 = 金勳章**（「Perfect! No shields broken!」），否則銀勳章；完場排晒 4 個出嚟
- 家長區「機甲 Luca 英文記錄」：每個字 ✓✗ / 核心 / 砌字 / ee-ea 第一下就啱 / 次數 + 每關玩咗幾多次、返基地幾多次、幾多個金勳章

- 角色全部原創 SVG；Gloop 輸咗係逃走 / 縮細做朋友 / 飛去變星星，冇斬人
- 機甲貼紙唔計入秘密短片
- 開發測試：`#demo=roboplay`（由頭玩）、`#demo=roboplay:2`（由核心開始）、`:3`（光束劍）、`:4`（直接決鬥）、`#demo=robo:cannon`（`punch` / `parts`）；`RoboGame._dbg.target` = 下一下應該撳嘅掣，`RoboGame._dbg.hp()` = 而家幾格護盾

### 換英文字
- 改 `js/robo-words.js`：`truth`（圖 + 同 digraph 大話）、`traps`（陷阱圖）、`core`（能量核心字）、`spell`（ee / ea 字，`focus` = 排先）。新圖要畫 SVG（`js/robo-art.js`）
- `dg_sh` / `dg_ch` / `dg_th` / `dg_ph` 係 digraph 嘅音：內置語音讀唔到，**冇錄音就改讀字母名**（「S, H」），錄咗就會用
- 改完記得 `js/version.js` +1

---

## 🌟 光之巨人 Luca 救援隊（英文，全英文，冇打交、冇扣血）

跟 Yorkland Tutorial **Starters R&W Part 3 W-controlled vowels（cow, new, bowl, prawn；例子 brown）+ R-controlled vowels（horse, arm, bird, skirt；例子 car）** 工作紙（2026-11-16）。Kenneth 想用光之巨人做主角，但**唔要打交**；個 app 係 public，所以係**原創光之巨人**（銀色身、紅 + 紫、胸口光能燈、3 個 Type），冇用任何官方名或者設計。成個 game 係**救援**：大風暴吹親個小鎮。一局大約 5–6 分鐘：

0. 「Light Luca, transform!」一道光變身。**每關開頭自己揀 Type**：Sky（紫，飛得快）/ Power（紅，大力）/ Multi（紅紫）→ 冇啱錯，淨係換顏色 + 動作（俾 Luca 有選擇權；家長區記低佢揀邊個多）
1. **點燈（5 條 ✓✗ = Part 1 句子）**：上面 5 間黑咗燈嘅屋，答啱一條着返一間
   - 2 條講真、1 條同類大話（cow 配「This is a horse.」、skirt 配「This is a shirt.」之類）、**2 條陷阱圖**：杯配「This is a bowl.」、連身裙配 skirt、腳配 arm、蟹配 prawn、**舊梳化配「This is new.」**（工作紙新舊梳化）、綠色配 brown → 一定係 ✗
2. **聲音光球（4 條）**：圖 + 字有個空位（「c__」「b__d」）→ 揀 **ow / ew / aw**（W 組）或者 **or / ar / ir**（R 組），一半一半
3. **光之橋（3 條砌字 = Part 3）**：撳水晶字母，**多一粒干擾字母**（ow 字畀 a、ir 字畀 u …）。砌完個字母拍檔兩格發光。**★ 工作紙 8 個字第一下就啱 2 次之前排先**，之後同 brown, car, owl, snow 輪流。砌完 3 塊橋 → 巴士過橋
4. **送 BB 怪獸返屋企（5 條）**：BB 怪獸 Pip 蕩失路喊緊 → **ow 似 cow 定似 bowl？** ×3（brown / owl 似 cow；snow / yellow 似 bowl —— 工作紙 cow 同 bowl 兩個 ow 讀法唔同）+ ✓✗ 陷阱圖 ×1 + R 組光球 ×1 → 行一步近一步 → 怪獸媽媽嚟接、心心
5. 結局短片 + 貼紙 → **勳章**（每關一個）→ 四個都金 = **金色光之巨人短片 + 金色貼紙** →「Thank you, Light Luca!」

### ✨ 光能量（只加唔扣 —— Luca 驚扣血，所以唔用機甲嗰套護盾）
- 左上角每關有一排**光格（星）**，開始係空嘅。**第一下就答啱 = 一粒光由個答案飛上去 +1**，胸口光能燈愈嚟愈光
- **答錯唔扣任何嘢，只係冇加**：個掣郁一郁 →「Hmm. Listen again.」→ **讀多次題目，讀完先畀再撳**（亂撞會好慢，又儲唔到光）
- 新題目出咗頭 0.6 秒唔收撳；錯兩次啱嗰個會發光；**冇 game over，每關一定救到人**
- **一關光儲滿 = 金勳章**（「Full light! Super Light Luca!」+ 金光），否則係銀勳章（「Great rescue!」）
- 家長區「光之巨人英文記錄」：每個字 ✓✗ / 光球 / 砌字 / 似 cow-bowl 第一下就啱 / 次數 + 每關玩咗幾多次、幾多個金 + 揀 Type 次數

- 角色全部原創 SVG；冇壞人、冇打交，結局全部係救援
- 光之巨人貼紙唔計入秘密短片
- 開發測試：`#demo=lightplay`（由頭玩）、`#demo=lightplay:2`（由光球開始）、`:3`（光之橋）、`:4`（送 BB 返屋企）、`#demo=light:bus`（`volcano` / `city` / `gold`）；`LightGame._dbg.target` = 下一下應該撳嘅掣，`LightGame._dbg.lights()` = 而家幾粒光

### 換英文字
- 改 `js/light-words.js`：`things`（`team` = 字母拍檔、`ow` = 似 cow 定 bowl、`no` = 陷阱圖改正）、`truth`、`traps`、`gap`（光球字）、`spell`（`focus` = 排先）、`decoy`（干擾字母）、`sort`。新圖要畫 SVG（`js/light-art.js`）
- `lo_ow` / `lo_ew` / … 係字母拍檔嘅音：內置語音讀唔到，**冇錄音就改讀字母名**（「O, W」），錄咗就會用
- 改完記得 `js/version.js` +1

## 🦖⏰ 恐龍時光機（單元六：其他，廣東話，冇扣分）

學校「單元六：其他」15 個詞（聲音、地方、學校、中國、國家、故事、工作、生活、事情、早上、時間、星期、生日、新年、遊戲）。老師未剔嘅 9 個（故事、工作、生活、事情、時間、星期、生日、新年、遊戲）= ★，第一下就啱 2 次之前排先出。BB 恐龍坐時光機蕩失路，Luca 同恐龍拍檔開時光機去搵佢。一局大約 5 分鐘：

0. 「嘩！時光機嚟咗！」→ **每關開頭自己揀恐龍拍檔**：腕龍 / 暴龍 / 三角龍（冇啱錯，俾 Luca 有選擇權；家長區記低揀邊隻多）→ 時光機轉圈出發，每關換一個時代（背景顏色）
1. **時光機開機（5 條聽字揀卡）**：「幫我搵『時間』」→ 3 張楷書字卡揀一張，答啱着一個燈泡
2. **時光門（4 條睇圖揀字）**：出一幅圖（蛋糕、月曆、長城…），**唔讀出個詞**，Luca 自己睇字揀 → 啱咗先讀。呢關先係真正自己認字
3. **時光機充電（3 條砌詞）**：聽個詞 → 撳兩粒字掣（4 粒揀 2 粒，要跟次序），空位會發光提示下一粒
4. **送 BB 恐龍返屋企（5 條混合）**：聽字 ×2 + 睇圖 ×2 + 砌詞 ×1，行一步近一步 → 恐龍媽媽嚟接、心心
5. 結局短片 + 貼紙 → 勳章（每關一個）→「多謝你同恐龍一齊坐時光機！拜拜！」

- **易撈亂嘅詞做干擾**：生日 / 生活、故事 / 事情、中國 / 國家 共用一粒字 → 出其中一個，另一個一定係干擾卡；砌詞嗰陣另一個詞嘅字都會做干擾字粒（砌「生日」會見到「活」）
- **生活、事情、地方、國家 冇圖**（太抽象），淨係出聽字 + 砌詞；睇圖嗰關唔會用「地方 / 國家」做隨機干擾（同圖意思重疊）
- **化石（只加唔扣）**：第一下就答啱 = 一粒化石飛去左上角；答錯唔扣，張卡郁一郁 →「咦？再聽多次。」→ 讀多次題目先畀再撳；錯兩次啱嗰個發光；一關化石儲滿 = 金勳章，冇 game over
- 字卡 / 字粒用楷書（同工作紙一樣），淨係讀廣東話；單字（tc_*）用內置語音讀，有錄音就用錄音
- 家長區「恐龍時光機認字記錄」：每個詞「聽字揀卡 / 睇圖揀字 / 砌詞」第一下就啱 / 次數 + 每關玩咗幾多次、幾多個金 + 揀恐龍次數。填工作紙「家長評估」可以參考「睇圖揀字」
- 開發測試：`#demo=timeplay`（由頭玩）、`#demo=timeplay:2`（由時光門開始）、`:3`（充電）、`:4`（送 BB 返屋企）、`#demo=time:newyear`（`birthday` / `space`）；`TimeGame._dbg.target` = 下一下應該撳嘅掣，`TimeGame._dbg.fossils()` = 而家幾粒化石

### 換下一個單元
- 改 `js/time-words.js`：`words`（`c` = 兩粒字嘅 id、`pic` = 圖、`focus`）、`chars`（每粒字）、`pairs`（易撈亂嘅詞）。新圖要畫 SVG（`js/time-art.js` 嘅 `T`）；新字要加入楷書字體（見英雄裝備站「加新字」）
- 改完記得 `js/version.js` +1

---

## 🎒 Luca 怪獸收集隊（數學：十至十四，廣東話，冇扣分）

York 老師話 Luca 10+1、10+2 概念要加強 → 核心教具係**球盒（十格框，2 × 5）**：一盒裝滿 = 十，之後**由十開始數落去**（count on），唔使由一數起。學校數學用廣東話教，所以全部廣東話 + 阿拉伯數字。一局大約 3 分鐘：

0. 「嘩！草地有好多怪獸呀！」→ **揀怪獸拍檔**：雷雲貓 / 葉子兔 / 泡泡魚 / 石頭熊（冇啱錯；同一隻玩夠 3 局會**進化**：光環 + 翼 + 金星；玩夠 6 局**再進化**：彩虹光環 + 皇冠。有拍檔進化咗，未進化嗰啲頭頂會出氣泡「我都想進化！」）
1. **執球入盒（1 次）**：撳 10 粒星星球，逐粒飛入格、讀「一……十」→「十！一盒裝滿晒，就係十！」
2. **幾多粒球（3 條）**：一盒 + 幾粒散球 → 3 張數字卡揀一張。干擾卡 = **個位數**（13 揀咗 3）+ 隔籬數。答啱都會示範一次「十、十一、十二」
3. **邊個係（2 條）**：出數字 + 讀出嚟 → 3 堆球揀一堆。干擾 = **冇盒淨係散球** + 多 / 少一粒
4. **孵蛋（1 次）**：盒蓋埋（寫住 10）→ 撳蛋由十一數落去，數到個目標數字就孵出怪獸
5. **怪獸圖鑑** → 拍檔進化 / 「再玩多 X 次就會進化」→ 拜拜

- **每答啱一題即刻捉一隻怪獸**（② ③）：草叢郁 → 怪獸彈出嚟 → **向上撥或者撳星星球**掟 → 搖 3 下 → 捉到；新怪獸會彈大卡 + 讀名。**兩成機會走甩**（搖 2 下彈返出嚟：「差少少！再掟多次！」），冇扣嘢、第二次一定捉到；第一局唔會走甩、每局最多 2 次
- **圖鑑 12 格**，未捉到 = 黑影「？？？」；每局最多 2 隻新（第一次玩 3 隻）+ **每日第一隻蛋一定係新怪獸** → 唔會一日捉晒；第一下就答啱有 1/4 機會捉到**閃閃版**（換色 + 金框）
- **只加唔扣**：第一下就啱 = 一粒星（5 粒）；「幾多粒球」答錯 → 示範「呢盒係十。我哋由十開始數：十一、十二……」先畀再揀；「邊個係」答錯 → 讀多次題目；錯兩次啱嗰個發光
- 主選單張卡下面顯示圖鑑進度（例如 📖 5 / 24 ✨1），**撳佢開圖鑑睇**：4 隻拍檔（★ = 進化級數）+ 12 格；撳捉到嘅讀名，撳黑影「呢隻未捉到呀」
- 全部怪獸、星星球都係**原創**（app 係 public，唔用任何官方角色 / 名 / 球）
- 家長區「怪獸收集隊數學記錄」：每個數「幾多粒球 / 邊個係」第一下就啱 / 次數 + **揀咗個位數**次數（= 未明白一盒 = 十）+ 圖鑑、閃閃、拍檔次數；可以分開重設記錄 / 清空圖鑑
- 想練到二十：`js/mon-data.js` 嘅 `nums` 加 15–20（語音已經有 `yue_11`–`yue_20`）

## 🍓 怪獸果子店（數學：砌十一至二十 + 十加幾，廣東話，冇扣分）

怪獸收集隊係「認出」十幾（睇一盒 + 散球揀數字），果子店係反方向「**砌出**」十幾：客人要 13 粒 → 拎一盒（十）+ 3 粒散果。同收集隊**共用圖鑑同拍檔進度**（圖鑑 24 格：收集隊出 12 隻、果子店出另外 12 隻；拍檔兩邊玩都會儲進化）。一局大約 3 分鐘：

0. 「歡迎嚟到怪獸果子店！」→ 揀拍檔（同收集隊一樣，有氣泡「我都想進化！」）→「一盒裝滿十粒果，一盒就係十！」
1. **砌果（3 個客人）**：客人怪獸頭上個泡泡寫住要幾多粒（11–20；20 = 兩盒）。貨架有 2 盒（每盒十粒）+ 9 粒散果 → **散果唔夠，一定要用盒**。每拎一樣讀出托盤總數（拎盒 =「十」，再拎散果 =「十一、十二……」）；啱數就逐樣數一次「十、十一、十二、十三」→「多謝你！好好味呀！」
   - 放多咗：讀「咦，太多喇！」→ 自動放返最後一個落去（冇扣）；第二次放多 → 成盤清返 + 提示「先拎一盒十粒，再加散果，由十開始數！」+ 盒發光
2. **十加幾（2 條）**：「10 + 3 = ?」+ 一盒 + 3 粒果 → 3 張數字卡（干擾 = 個位數 3 + 隔籬數）；答錯示範「呢盒係十，十一、十二、十三」
3. 每答啱一題，客人跳入草叢 → **掟星星球捉佢**（同收集隊一樣，兩成機會走甩）→ 孵蛋 → 圖鑑 → 拍檔進化 → 拜拜

- 家長區「怪獸果子店數學記錄」：每個數「砌果 / 十加幾」第一下就啱 / 次數、**第一下拎散果**次數（開頭唔拎盒 = 可能仲係由一數起）、**揀咗個位數**次數
- 開發測試：`#demo=shopplay`（由頭玩）、`#demo=shopplay:2`（由砌果開始）、`#demo=shopplay:3`（直接十加幾）；`MonGame._dbg.target` = 下一下應該撳嘅掣
- 開發測試：`#demo=monplay`（由頭玩）、`:2`（幾多粒球）、`:3`（邊個係）、`:4`（孵蛋）；`MonGame._dbg.target` = 下一下應該撳嘅掣，`MonGame._dbg.stars()` = 而家幾粒星


## 🏮 普通話怪獸島（York LKG 上學期普通話口試，詞語用普通話、指示用廣東話，冇扣分）

考試（2027-01）：老師揀**其中一組**詞語，小朋友用普通話讀出。三組 = 工作紙三行（`js/mon-data.js` 嘅 `cmn.sets`，次序跟工作紙）。同收集隊 / 果子店**共用圖鑑同拍檔**；普通話島出 8 隻新怪獸（燈籠仔、圓月仔、葡萄蟲、草莓仔、香橙鼠、太陽蛋仔、月餅仔、長頸仔）→ 圖鑑 32 格。每局一組（三組輪住，玩得少嘅排先），大約 3–4 分鐘：

0. 「呢度係普通話怪獸島！」→ 揀拍檔 →「今日去第 X 組島！」
1. **認識**：六張卡（圖 + 拼音 + 字）逐張彈出，用普通話讀（撳返都會再讀）
2. **聽音揀圖 ×3**：「邊張係：(普通話)」→ 3 張卡揀一張；第一下就啱 = 一粒星。答錯：讀埋佢撳咗嗰張 + 再聽多次先畀撳；錯兩次啱嗰張發光。禮貌用語唔考呢度，其餘 5 個揀 3 個，未熟嘅排先
3. **小劇場**：第一組「撞跌咗怪獸雪糕」→ 對不起（怪獸答沒關係）；第二組「怪獸撞到你，同你講對不起」→ 沒關係；第三組「怪獸送草莓」→ 謝謝你（怪獸答不客氣）。揀啱 → **自己講一次**（錄音再播返）
4. **成組讀**：好似考試咁，工作紙一組六個詞；我讀一個 → 🎤 到你讀一個（個圈行完 = 錄完，撳咪 = 講完）→ 讀完**播返成組**畀佢聽
5. 每關答完都捉怪獸 → 孵蛋（撳五下，普通話數一至五）→ 圖鑑 → 拍檔進化 → 拜拜

- **錄音**：每次錄先開 mic、錄完即刻關（Android 開住 mic 會影響播聲）；第一次 Chrome 會問 mic 權限 → 撳「允許」。唔畀 / 冇 mic 都照玩，個圈行完就繼續（唔錄、唔播返）
- **語音**：詞語用部機嘅普通話 TTS（zh-CN）。「長」讀 cháng 唔讀 zhǎng，所以畀 TTS 讀「常」（`tts` 欄）；其他字用簡體畀 TTS 讀，畫面顯示繁體
- 家長區「普通話怪獸島」：每個詞「聽音揀圖」第一下就啱 / 次數、「講過」幾多次、每組玩咗 / 成組讀過幾多次、普通話語音同錄音狀態
- 開發測試：`#demo=cmnplay`（由頭玩）、`:2`（聽音揀圖）、`:3`（小劇場）、`:4`（成組讀）；`?set=2#demo=cmnplay` 揀第二組；`MonGame._dbg.fakeMic = true` = 唔使真 mic

---

## 🎬 結局短片 + 貼紙簿

每個 game 有 3 個唔同結局（英雄裝備站有 5 個、Mecha-Rex 有 6 個），等 Luca 有動力玩多幾次：

| Game | 結局 1 | 結局 2 | 結局 3 | 結局 4 | 結局 5 | 結局 6 |
|---|---|---|---|---|---|---|
| 🦖 恐龍搵蛋 | 🌈 彩虹恐龍BB | 👑 金色恐龍BB | ✨ 星星恐龍BB |
| 🤖 英雄裝備站 | 紫色怪獸（愛心炮） | ☁️ 黑雲怪落大雨 → 太陽光 → 白雲 + 彩虹 | 🛸 外星人吸走大廈 → 磁力手拉返落嚟 → 外星人拜拜 | 🌋 火山怪噴火球 → 水炮 ×3 → 火山冷靜、開滿花 | 🐙 大八爪魚捉走巴士同私家車 → 笑笑光 ×3 → 痕到放手、揮手游走 |
| 🦖🦸 Super Rex | 紫色怪獸（大吼） | 🌪️ 龍捲風吹起動物 → 擰尾 → 動物「boing」跌返落嚟 | ☄️ 大隕石 → Super Rex 跳上去頂爆 → 變星星 |
| 🐍 ABC 貪食蛇 | 💗 畫大心心 | 🐉 金色飛龍 | 👾 字母炮打怪獸 |
| 🎂 生日派對 | 👾 怪獸偷蛋糕 | 🎈 氣球飛上天 | 🕯 吹蠟燭 + 生日歌 |
| ⚔️ Jedi Luca | 🤖 機械人大軍（Force push ×3） | 🌑 黑暗星 → 戰機射 ×3 → 煙花 | 🌈 Sith Lord 返嚟 → 彩虹光劍 ×3 → 佢變好人做 Jedi |
| 🌟 光之巨人 | 🚌 巴士跌落橋 → **Luca 撳巴士 ×3** → 一下一下托返上嚟、安全落地 | 🌋 火山太熱 → **Luca 撳 3 朵雲** → 落雨 → 火山笑返、開花 | 🌃 停電 → **Luca 撳 3 棟大廈** → 着燈 → 放煙花 | ⭐ **金色貼紙**（四關全金先有）：金色光之巨人飛上天 → 撳 3 粒星 → 彩虹天空 |
| 🦖⏰ 恐龍時光機 | 🎆 新年 → **Luca 撳 3 支煙花** → 飛上天爆開 →「新年快樂！」 | 🎂 BB 恐龍生日 → **Luca 撳 3 個蠟燭火** → 吹熄 → 生日歌 + 彩紙 | 🚀 時光機飛上太空 → **Luca 撳 3 粒星** → 彩虹 |
| 🤖 機甲 Luca | 💥 **Luca 撳畫面 ×3** 叉滿光束炮 → 發射 → Gloop 縮細做朋友 | 👊 **Luca 撳 Gloop ×3** = 火箭飛拳 ×3 → Gloop 飛去太空變星星 | 🌈 **Luca 撳 3 粒能量核心** → Super Robo 大變身（變大 + 彩虹光）→ Gloop 話好型、講 sorry → 一齊跳舞 |
| ⚔️🦖 Mecha-Rex | 💜 Jedi + Sith 交叉光劍 ×3 → Mecha-Rex 縮細變 BB 機械恐龍做朋友 | 🚀 Mecha-Rex 着火箭飛走 → 藍 + 紅戰機射 ×3 → 開降落傘飄走 | 🤖 4 隻 baby droid 疊高變巨型機械人 → Force 波 → Mecha-Rex 嚇走 + 煙花 | 🛡 Mecha-Rex 射激光 ×3 → **Luca 撳畫面**擋 → 光劍彈返去 → 激光炮壞咗冒煙、逃走 | 🕺 Mecha-Rex 3 粒掣 → **Luca 撳**紅（轉圈）/ 黃（跳）/ 綠（扭屁股），大家跟住跳 → disco 派對 | 🍬 Mecha-Rex 唔肯分糖 → **Luca 撳 Mecha-Rex ×3**（one, two, three）→ 爆糖果 → **撳糖果數到 5** → Mecha-Rex 講 sorry 一齊分享 |

- 恐龍搵蛋：一節完咗會出一隻金色大蛋，搖三下孵出特別恐龍BB，之後佢會喺巢中間一齊瞓覺
- **Mecha-Rex 結局 4–6 要 Luca 撳**：撳唔撳都得，等一陣（約 4 秒）會發光提示，再等就自動行落去，唔會卡住
- **次序**：未睇過嘅結局跟次序先出（保證全部睇到；新加嘅結局下一次就會出），之後隨機（唔會連續同一個）
- **貼紙簿**：主選單每張卡下面每個結局一格，未攞到係「?」。睇完一個新結局 → 大貼紙彈出嚟 +「你攞到一張新貼紙！」。撳已攞到嘅貼紙 = 再睇嗰段短片
- **秘密短片**：英雄 + Super Rex 6 張貼紙集齊，主選單頂部嘅怪獸大王掣解鎖 → 機械人英雄同 Super Rex 合體大戰怪獸大王（約 30 秒，廣東話 + 英文）。未解鎖撳落去會講「集齊六張…就可以睇」
- 冇閃光；短片入面撳壞蛋可以額外攻擊（純粹好玩）
- **家長區「短片同貼紙簿」**：睇每個 game 集咗幾多張、揀任何一段短片預覽（唔計貼紙）、重設貼紙簿
- 開發測試：網址加 `#demo=hero:cloud`（或 `rex:meteor`、`dino:gold`、`boss:`）直接播嗰段

---

## 本機試玩（電腦）

```bash
cd C:\LucaDinoEggs
python -m http.server 8765
```
然後用 Chrome 開 `http://localhost:8765`。

- 喺 localhost 為咗方便改 code，**Service Worker 預設唔開**；想測離線就開 `http://localhost:8765/?sw=1`
- Tablet 用同一個 WiFi 開 `http://<電腦IP>:8765` 都玩到，但係**唔可以離線、唔可以安裝**（因為唔係 HTTPS），而且電腦要一直開住 → 所以正式用請部署去 GitHub Pages

---

## 部署去 GitHub Pages（免費，有 HTTPS）

> 建議 repo 名用 `dino-eggs`，**唔好用 Luca 個名**，因為 public repo 嘅網址同內容人人都睇到。

1. 去 https://github.com/new 開一個新 repo：名 `dino-eggs`、揀 **Public**（免費 Pages 一定要 public）、**唔好**剔「Add a README」
2. 喺電腦：
   ```bash
   cd C:\LucaDinoEggs
   git remote add origin https://github.com/<你嘅username>/dino-eggs.git
   git branch -M main
   git push -u origin main
   ```
3. Repo 頁面 → **Settings → Pages** → Source 揀「Deploy from a branch」→ Branch 揀 `main`、folder 揀 `/ (root)` → Save
4. 等 1–2 分鐘，網址會係 `https://<你嘅username>.github.io/dino-eggs/`

### 更新（例如加咗錄音）
1. 將 mp3 放入 `audio/`，再行 `node tools/audio-index.js`（更新 `audio/index.json`；**唔行 = app 唔會播新錄音**）
2. **將 `js/version.js` 個數字 +1**（例如 `'1'` → `'2'`）← 唔改嘅話 tablet 會一直用舊 cache
3. ```bash
   git add -A
   git commit -m "Add recordings"
   git push
   ```
4. Tablet 有網開 app 就會自動用新版（程式檔係 network-first）；錄音要 version +1 先會重新 cache

---

## 裝去 Samsung tablet

1. 用 **Chrome** 開 `https://<你嘅username>.github.io/dino-eggs/`
2. 右上角 ⋮ → **「加至主畫面」/「安裝應用程式」** → 安裝
3. 喺主畫面開「恐龍搵蛋」→ 會係全螢幕
4. **連住網開一次**，等佢 cache 好；之後冇網都玩到

### 防止小朋友撳走（強烈建議）
遊戲已經攔住 back 掣，但 Home 鍵同手勢 web app 係攔唔到嘅。用 Android 內置嘅 **「固定應用程式」（App pinning）**：
1. 設定 → 安全性與私隱（或「生物識別和安全性」）→ 其他安全性設定 → **固定應用程式** → 開啟（建議同時開「取消固定前要求解鎖」）
2. 開咗遊戲之後 → 撳「最近使用的應用程式」掣 → 撳遊戲上面個 icon → **固定此應用程式**
3. 取消固定：同時長按「返回」+「最近使用」

（每部機嘅選單名稱可能有少少唔同，跟住意思搵就得。）

### 廣東話語音（未錄音之前好重要）
未有錄音嘅句子會用 tablet 內置語音讀。冇廣東話語音嘅話，中文可能會用普通話讀、讀錯，甚至唔出聲。

1. 設定 → 一般管理 → 語言（或「語言和輸入」）→ **文字轉語音**
2. 偏好的引擎揀 **Google 語音服務**（Samsung 自己個引擎未必有廣東話）
3. 撳 Google 隔籬嘅齒輪 → **安裝語音數據** → 揀 **中文（香港）/ 粵語** → 下載
4. 完全關閉遊戲 / Chrome 再開
5. 家長區見到「廣東話語音：✅ …」就得

> ⚠️ 公司 tablet：如果部機有 MDM / IT 限制，可能裝唔到語音數據或者開唔到固定應用程式。最穩陣嘅做法係自己錄音（見下面），錄晒之後就完全唔使靠內置語音。

---

## 錄音清單（1179 個檔）

放喺 `audio/` folder，**檔名要一模一樣**（細楷、底線、`.mp3`）。唔使一次錄晒，錄咗邊個就用邊個，未錄嘅照用內置語音。

### 錄音 tips
- 用手機內置錄音 app 就得，安靜房間、離咪 20–30cm
- 語氣：溫柔、開心、慢少少，好似同 Luca 玩緊咁
- **頭尾唔好留空白**（剪走前後靜音，否則句子之間會有長停頓）
- 每句一個檔；數字只讀個字（「三」「three」），唔好讀「三隻」
- 轉做 mp3（mono、64–128kbps 已經足夠）。可以用免費嘅 Audacity：匯入 → 剪頭尾 → 檔案 → 匯出 → MP3
- 數數用「一、**二**、三」；講數量用「**兩**隻蛋」（已經寫喺清單入面）
- 廣東話同英文可以分開兩個人錄（例如爸爸讀廣東話、媽媽讀英文）
- 錄完喺家長區揀嗰句試聽，🎙 就代表用緊錄音
- Super Rex 嗰啲全部英文；動物叫聲（`snd_*`）用把聲扮就得，好玩為主
- 想改句子：改 `js/voices.js`，再行 `node tools/list-recordings.js` 印出新清單



**數數（撳蛋時）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `yue_1.mp3` | 廣東話 | 一 |
| `en_1.mp3` | English | one |
| `yue_2.mp3` | 廣東話 | 二 |
| `en_2.mp3` | English | two |
| `yue_3.mp3` | 廣東話 | 三 |
| `en_3.mp3` | English | three |
| `yue_4.mp3` | 廣東話 | 四 |
| `en_4.mp3` | English | four |
| `yue_5.mp3` | 廣東話 | 五 |
| `en_5.mp3` | English | five |
| `yue_6.mp3` | 廣東話 | 六 |
| `en_6.mp3` | English | six |
| `yue_7.mp3` | 廣東話 | 七 |
| `en_7.mp3` | English | seven |
| `yue_8.mp3` | 廣東話 | 八 |
| `en_8.mp3` | English | eight |
| `yue_9.mp3` | 廣東話 | 九 |
| `en_9.mp3` | English | nine |
| `yue_10.mp3` | 廣東話 | 十 |
| `en_10.mp3` | English | ten |
| `yue_11.mp3` | 廣東話 | 十一 |
| `yue_12.mp3` | 廣東話 | 十二 |
| `yue_13.mp3` | 廣東話 | 十三 |
| `yue_14.mp3` | 廣東話 | 十四 |
| `yue_15.mp3` | 廣東話 | 十五 |
| `yue_16.mp3` | 廣東話 | 十六 |
| `yue_17.mp3` | 廣東話 | 十七 |
| `yue_18.mp3` | 廣東話 | 十八 |
| `yue_19.mp3` | 廣東話 | 十九 |
| `yue_20.mp3` | 廣東話 | 二十 |

**開場（每局開始）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `yue_intro_1.mp3` | 廣東話 | 幫我搵返一隻蛋呀！ |
| `en_intro_1.mp3` | English | Help me find one egg! |
| `yue_intro_2.mp3` | 廣東話 | 幫我搵返兩隻蛋呀！ |
| `en_intro_2.mp3` | English | Help me find two eggs! |
| `yue_intro_3.mp3` | 廣東話 | 幫我搵返三隻蛋呀！ |
| `en_intro_3.mp3` | English | Help me find three eggs! |
| `yue_intro_4.mp3` | 廣東話 | 幫我搵返四隻蛋呀！ |
| `en_intro_4.mp3` | English | Help me find four eggs! |
| `yue_intro_5.mp3` | 廣東話 | 幫我搵返五隻蛋呀！ |
| `en_intro_5.mp3` | English | Help me find five eggs! |
| `yue_intro_6.mp3` | 廣東話 | 幫我搵返六隻蛋呀！ |
| `en_intro_6.mp3` | English | Help me find six eggs! |
| `yue_intro_7.mp3` | 廣東話 | 幫我搵返七隻蛋呀！ |
| `en_intro_7.mp3` | English | Help me find seven eggs! |
| `yue_intro_8.mp3` | 廣東話 | 幫我搵返八隻蛋呀！ |
| `en_intro_8.mp3` | English | Help me find eight eggs! |
| `yue_intro_9.mp3` | 廣東話 | 幫我搵返九隻蛋呀！ |
| `en_intro_9.mp3` | English | Help me find nine eggs! |
| `yue_intro_10.mp3` | 廣東話 | 幫我搵返十隻蛋呀！ |
| `en_intro_10.mp3` | English | Help me find ten eggs! |

**總數（慶祝時）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `yue_total_1.mp3` | 廣東話 | 一隻蛋！ |
| `en_total_1.mp3` | English | One egg! |
| `yue_total_2.mp3` | 廣東話 | 兩隻蛋！ |
| `en_total_2.mp3` | English | Two eggs! |
| `yue_total_3.mp3` | 廣東話 | 三隻蛋！ |
| `en_total_3.mp3` | English | Three eggs! |
| `yue_total_4.mp3` | 廣東話 | 四隻蛋！ |
| `en_total_4.mp3` | English | Four eggs! |
| `yue_total_5.mp3` | 廣東話 | 五隻蛋！ |
| `en_total_5.mp3` | English | Five eggs! |
| `yue_total_6.mp3` | 廣東話 | 六隻蛋！ |
| `en_total_6.mp3` | English | Six eggs! |
| `yue_total_7.mp3` | 廣東話 | 七隻蛋！ |
| `en_total_7.mp3` | English | Seven eggs! |
| `yue_total_8.mp3` | 廣東話 | 八隻蛋！ |
| `en_total_8.mp3` | English | Eight eggs! |
| `yue_total_9.mp3` | 廣東話 | 九隻蛋！ |
| `en_total_9.mp3` | English | Nine eggs! |
| `yue_total_10.mp3` | 廣東話 | 十隻蛋！ |
| `en_total_10.mp3` | English | Ten eggs! |

**讚賞（隨機一句）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `praise_1.mp3` | 廣東話 | 好叻呀！ |
| `praise_2.mp3` | 廣東話 | 多謝你幫我搵返啲蛋！ |
| `praise_3.mp3` | English | Great job! |
| `praise_4.mp3` | English | You did it! |

**恐龍名（揀恐龍時）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `yue_dino_trice.mp3` | 廣東話 | 三角龍 |
| `yue_dino_trex.mp3` | 廣東話 | 暴龍 |
| `yue_dino_brachio.mp3` | 廣東話 | 腕龍 |
| `en_dino_brachio.mp3` | English | Brachiosaurus |
| `en_dino_trex.mp3` | English | T-Rex |
| `en_dino_trice.mp3` | English | Triceratops |

**結束（瞓覺）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `yue_bye.mp3` | 廣東話 | 恐龍BB要瞓覺喇，拜拜！ |
| `en_bye.mp3` | English | Good night, little dinos! |

**英雄認字：生字**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `word_heart.mp3` | 廣東話 | 心 |
| `word_head.mp3` | 廣東話 | 頭 |
| `word_eyes.mp3` | 廣東話 | 眼睛 |
| `word_ears.mp3` | 廣東話 | 耳朵 |
| `word_face.mp3` | 廣東話 | 臉 |
| `word_nose.mp3` | 廣東話 | 鼻子 |
| `word_mouth.mp3` | 廣東話 | 嘴巴 |
| `word_hair.mp3` | 廣東話 | 頭髮 |
| `word_feet.mp3` | 廣東話 | 腳 |
| `word_body.mp3` | 廣東話 | 身體 |
| `word_back.mp3` | 廣東話 | 背 |
| `word_looks.mp3` | 廣東話 | 樣子 |

**英雄認字：句子**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `hero_hi.mp3` | 廣東話 | 我係機械人英雄！壞蛋偷咗我啲裝備，幫我搵返啦！ |
| `hero_find.mp3` | 廣東話 | 幫我搵 |
| `hero_where.mp3` | 廣東話 | 呢個字喺我身上邊度呀？ |
| `hero_power.mp3` | 廣東話 | 裝備齊晒，變身！ |
| `hero_test.mp3` | 廣東話 | 而家考吓你！ |
| `hero_bye.mp3` | 廣東話 | 多謝你幫我！英雄要去救人喇，拜拜！ |
| `hero_yes_1.mp3` | 廣東話 | 啱喇！ |
| `hero_yes_2.mp3` | 廣東話 | 好叻呀！ |
| `hero_yes_3.mp3` | 廣東話 | 好犀利！ |

**英雄打怪獸短片**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `battle_alarm.mp3` | 廣東話 | 哎呀！有怪獸嚟搞亂個城市！ |
| `battle_go.mp3` | 廣東話 | 英雄出動！愛心炮，發射！ |
| `battle_sorry.mp3` | 廣東話 | 對唔住呀，我唔再搞亂喇！ |
| `battle_win.mp3` | 廣東話 | 打敗怪獸喇！好嘢！ |

**生日派對：生字**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `fam_baba.mp3` | 廣東話 | 爸爸 |
| `fam_fuqin.mp3` | 廣東話 | 父親 |
| `fam_mama.mp3` | 廣東話 | 媽媽 |
| `fam_muqin.mp3` | 廣東話 | 母親 |
| `fam_yeye.mp3` | 廣東話 | 爺爺 |
| `fam_shushu.mp3` | 廣東話 | 叔叔 |
| `fam_jiujiu.mp3` | 廣東話 | 舅舅 |
| `fam_laoshi.mp3` | 廣東話 | 老師 |
| `fam_gege.mp3` | 廣東話 | 哥哥 |
| `fam_didi.mp3` | 廣東話 | 弟弟 |
| `fam_meimei.mp3` | 廣東話 | 妹妹 |
| `fam_tongxue.mp3` | 廣東話 | 同學 |
| `fam_jiaren.mp3` | 廣東話 | 家人 |
| `fam_kids.mp3` | 廣東話 | 小朋友 |
| `fam_adult.mp3` | 廣東話 | 大人 |

**生日派對：打招呼**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `greet_baba.mp3` | 廣東話 | 爸爸好！ |
| `greet_fuqin.mp3` | 廣東話 | 父親好！ |
| `greet_mama.mp3` | 廣東話 | 媽媽好！ |
| `greet_muqin.mp3` | 廣東話 | 母親好！ |
| `greet_yeye.mp3` | 廣東話 | 爺爺好！ |
| `greet_shushu.mp3` | 廣東話 | 叔叔好！ |
| `greet_jiujiu.mp3` | 廣東話 | 舅舅好！ |
| `greet_laoshi.mp3` | 廣東話 | 老師好！ |
| `greet_gege.mp3` | 廣東話 | 哥哥好！ |
| `greet_didi.mp3` | 廣東話 | 弟弟好！ |
| `greet_meimei.mp3` | 廣東話 | 妹妹好！ |
| `greet_tongxue.mp3` | 廣東話 | 同學好！ |

**生日派對：句子**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `pty_hi.mp3` | 廣東話 | 今日係小暴龍生日！Luca，幫手招呼客人啦！ |
| `pty_who.mp3` | 廣東話 | 係邊個嚟咗呀？ |
| `pty_greet.mp3` | 廣東話 | 同佢打招呼，講： |
| `pty_reply.mp3` | 廣東話 | 你好呀！你好有禮貌呀！ |
| `pty_give.mp3` | 廣東話 | 而家幫手派嘢食！聽清楚先好拎呀！ |
| `pty_again.mp3` | 廣東話 | 再聽多次： |
| `pty_thanks.mp3` | 廣東話 | 多謝你！ |
| `pty_sit.mp3` | 廣東話 | 大人坐呢邊，小朋友坐嗰邊。 |
| `pty_sit_q.mp3` | 廣東話 | 睇吓張咭，佢坐邊度呀？ |
| `pty_is_adult.mp3` | 廣東話 | 係大人！ |
| `pty_is_kid.mp3` | 廣東話 | 係小朋友！ |
| `syn_fuqin.mp3` | 廣東話 | 父親即係爸爸！ |
| `syn_muqin.mp3` | 廣東話 | 母親即係媽媽！ |
| `pty_photo.mp3` | 廣東話 | 大家埋位，影張家人大合照！ |
| `pty_cheese.mp3` | 廣東話 | 三、二、一，茄子！ |
| `pty_photo_ok.mp3` | 廣東話 | 好靚呀！ |
| `pty_bye.mp3` | 廣東話 | 多謝你幫手！今日好開心呀！拜拜！ |
| `pty_yes_1.mp3` | 廣東話 | 啱喇！ |
| `pty_yes_2.mp3` | 廣東話 | 好叻呀！ |
| `pty_yes_3.mp3` | 廣東話 | 好犀利！ |

**生日派對：派嘢（後面接名）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `give_cake.mp3` | 廣東話 | 攞蛋糕畀 |
| `first_cake.mp3` | 廣東話 | 先攞蛋糕畀 |
| `then_cake.mp3` | 廣東話 | 再攞蛋糕畀 |
| `give_drink.mp3` | 廣東話 | 攞汽水畀 |
| `first_drink.mp3` | 廣東話 | 先攞汽水畀 |
| `then_drink.mp3` | 廣東話 | 再攞汽水畀 |
| `give_balloon.mp3` | 廣東話 | 攞氣球畀 |
| `first_balloon.mp3` | 廣東話 | 先攞氣球畀 |
| `then_balloon.mp3` | 廣東話 | 再攞氣球畀 |

**生日派對：小記者問題**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `q_family.mp3` | 廣東話 | Luca，你屋企有咩人呀？ |
| `hint_family.mp3` | 廣東話 | 你可以咁講：我屋企有爸爸、媽媽…… |
| `q_play.mp3` | 廣東話 | 你最鍾意同屋企邊個玩呀？玩咩呀？ |
| `hint_play.mp3` | 廣東話 | 你可以咁講：我最鍾意同爺爺玩恐龍。 |
| `q_name.mp3` | 廣東話 | 你叫咩名呀？今年幾多歲呀？ |
| `hint_name.mp3` | 廣東話 | 你可以咁講：我叫Luca，今年四歲。 |
| `q_gift.mp3` | 廣東話 | 你生日想要咩禮物呀？點解呀？ |
| `hint_gift.mp3` | 廣東話 | 你可以咁講：我想要恐龍，因為我好鍾意恐龍。 |
| `mic_tap.mp3` | 廣東話 | 撳個咪，講俾我聽！ |
| `mic_listen.mp3` | 廣東話 | 我聽吓你講咩…… |
| `mic_great.mp3` | 廣東話 | 講得好好呀！好叻！ |
| `mic_none.mp3` | 廣東話 | 講俾爸爸媽媽聽啦！講完撳一下個咪。 |

**生日派對結局**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `pm_alarm.mp3` | 廣東話 | 哎呀！怪獸偷咗個蛋糕！ |
| `pm_go.mp3` | 廣東話 | 彩帶炮，發射！ |
| `pm_sorry.mp3` | 廣東話 | 對唔住呀！我都好想食蛋糕！ |
| `pm_win.mp3` | 廣東話 | 唔緊要！大家一齊食啦！ |
| `pb_alarm.mp3` | 廣東話 | 嘩！氣球拉咗小暴龍上天！ |
| `pb_go.mp3` | 廣東話 | Luca，快啲撳爆啲氣球！ |
| `pb_win.mp3` | 廣東話 | 安全降落！好嘢！ |
| `pc_wish.mp3` | 廣東話 | 許個願，吹蠟燭啦！ |
| `pc_blow.mp3` | 廣東話 | 用力吹！或者撳蠟燭都得！ |
| `pc_win.mp3` | 廣東話 | 生日快樂！ |

**Super Rex：動物名**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `an_dog.mp3` | English | Dog! |
| `an_cat.mp3` | English | Cat! |
| `an_cow.mp3` | English | Cow! |
| `an_pig.mp3` | English | Pig! |
| `an_frog.mp3` | English | Frog! |
| `an_duck.mp3` | English | Duck! |
| `an_hen.mp3` | English | Hen! |
| `an_fish.mp3` | English | Fish! |

**Super Rex：叫聲**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `snd_dog.mp3` | English | Woof woof! |
| `snd_cat.mp3` | English | Meow! |
| `snd_cow.mp3` | English | Moo! |
| `snd_pig.mp3` | English | Oink oink! |
| `snd_frog.mp3` | English | Ribbit! |
| `snd_duck.mp3` | English | Quack quack! |
| `snd_hen.mp3` | English | Cluck cluck! |
| `snd_fish.mp3` | English | Blub blub! |

**Super Rex：問題**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `rex_where_dog.mp3` | English | Where’s the dog? |
| `rex_where_cat.mp3` | English | Where’s the cat? |
| `rex_where_cow.mp3` | English | Where’s the cow? |
| `rex_where_pig.mp3` | English | Where’s the pig? |
| `rex_where_frog.mp3` | English | Where’s the frog? |
| `rex_where_duck.mp3` | English | Where’s the duck? |
| `rex_where_hen.mp3` | English | Where’s the hen? |
| `rex_where_fish.mp3` | English | Where’s the fish? |

**Super Rex：句子**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `rex_hi.mp3` | English | Super Rex to the rescue! |
| `rex_intro.mp3` | English | Hi Luca! A naughty monster trapped the animals in bubbles. Let’s save them! |
| `rex_read.mp3` | English | Now let’s read! |
| `rex_read_q.mp3` | English | What does it say? |
| `rex_legs.mp3` | English | Let’s count legs! |
| `rex_legs_q.mp3` | English | Two legs or four legs? |
| `rex_count.mp3` | English | Let’s count! |
| `rex_bye.mp3` | English | Thank you, Luca! See you next time! |
| `rex_yes_1.mp3` | English | Yes! |
| `rex_yes_2.mp3` | English | Well done! |
| `legs_2.mp3` | English | Two legs! |
| `rex_yes_3.mp3` | English | Great job, Luca! |
| `legs_4.mp3` | English | Four legs! |

**Super Rex 打怪獸短片**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `rbat_alarm.mp3` | English | Oh no! The monster is back! |
| `rbat_go.mp3` | English | Super Rex, big roar! |
| `rbat_sorry.mp3` | English | Sorry! I’ll be nice now. |
| `rbat_win.mp3` | English | Hooray! Super Rex saves the day! |

**英雄結局：黑雲怪 / 外星人 / 火山怪 / 八爪魚**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `cloud_alarm.mp3` | 廣東話 | 哎呀！黑雲怪落大雨，個城市濕晒！ |
| `cloud_go.mp3` | 廣東話 | 英雄出動！太陽光，發射！ |
| `cloud_happy.mp3` | 廣東話 | 黑雲變白雲！仲有彩虹添！ |
| `cloud_win.mp3` | 廣東話 | 好嘢！天晴喇！ |
| `ufo_alarm.mp3` | 廣東話 | 哎呀！外星人用飛碟吸走大廈！ |
| `ufo_go.mp3` | 廣東話 | 英雄出動！磁力手，拉返落嚟！ |
| `ufo_bye.mp3` | 廣東話 | 對唔住呀，我玩吓啫！拜拜！ |
| `ufo_win.mp3` | 廣東話 | 大廈返嚟喇！好嘢！ |
| `vol_alarm.mp3` | 廣東話 | 哎呀！火山怪噴火球，好熱呀！ |
| `vol_go.mp3` | 廣東話 | 英雄出動！水炮，發射！ |
| `vol_cool.mp3` | 廣東話 | 火山冷靜返喇！仲開咗好多花添！ |
| `vol_win.mp3` | 廣東話 | 好嘢！城市安全喇！ |
| `oct_alarm.mp3` | 廣東話 | 哎呀！大八爪魚捉走咗巴士同私家車！ |
| `oct_go.mp3` | 廣東話 | 英雄出動！笑笑光，發射！ |
| `oct_laugh.mp3` | 廣東話 | 哈哈哈！好痕呀！還返畀你啦！ |
| `oct_win.mp3` | 廣東話 | 巴士同私家車返嚟喇！好嘢！ |

**Super Rex 結局：龍捲風 / 隕石**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `torn_alarm.mp3` | English | Oh no! A big tornado! |
| `torn_go.mp3` | English | Super Rex, tail spin! |
| `torn_safe.mp3` | English | Boing! Boing! Everyone is safe! |
| `met_alarm.mp3` | English | Oh no! A big rock from space! |
| `met_go.mp3` | English | Super Rex, jump! |
| `met_stars.mp3` | English | Wow! Shooting stars! |

**恐龍搵蛋：特別恐龍BB**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `yue_sp_star.mp3` | 廣東話 | 係星星恐龍BB！ |
| `yue_sp_gold.mp3` | 廣東話 | 係金色恐龍BB！ |
| `yue_sp_rainbow.mp3` | 廣東話 | 係彩虹恐龍BB！ |
| `yue_special.mp3` | 廣東話 | 咦？有隻特別嘅蛋！ |
| `en_special.mp3` | English | A special egg! |
| `en_sp_rainbow.mp3` | English | A rainbow baby dino! |
| `en_sp_gold.mp3` | English | A golden baby dino! |
| `en_sp_star.mp3` | English | A starry baby dino! |

**ABC 貪食蛇：字母**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `ltr_a.mp3` | English | A |
| `ltr_b.mp3` | English | B |
| `ltr_c.mp3` | English | C |
| `ltr_d.mp3` | English | D |
| `ltr_e.mp3` | English | E |
| `ltr_f.mp3` | English | F |
| `ltr_g.mp3` | English | G |
| `ltr_h.mp3` | English | H |
| `ltr_i.mp3` | English | I |
| `ltr_j.mp3` | English | J |
| `ltr_k.mp3` | English | K |
| `ltr_l.mp3` | English | L |
| `ltr_m.mp3` | English | M |
| `ltr_n.mp3` | English | N |
| `ltr_o.mp3` | English | O |
| `ltr_p.mp3` | English | P |
| `ltr_q.mp3` | English | Q |
| `ltr_r.mp3` | English | R |
| `ltr_s.mp3` | English | S |
| `ltr_t.mp3` | English | T |
| `ltr_u.mp3` | English | U |
| `ltr_v.mp3` | English | V |
| `ltr_w.mp3` | English | W |
| `ltr_x.mp3` | English | X |
| `ltr_y.mp3` | English | Y |
| `ltr_z.mp3` | English | Z |

**ABC 貪食蛇：句子 + 結局**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `snk_hi.mp3` | English | Hi Luca! I’m Sunny the snake. I’m so hungry! |
| `snk_intro.mp3` | English | Let’s eat the letters in order! |
| `snk_find.mp3` | English | Find |
| `snk_sing.mp3` | English | Look at my letters! Let’s read them! |
| `snk_done.mp3` | English | Well done, Luca! My tummy is full! |
| `snk_yum_1.mp3` | English | Yum! |
| `snk_heart_1.mp3` | English | I can draw a picture! |
| `snk_drg_1.mp3` | English | Wow! A magic star! |
| `snk_mon_1.mp3` | English | Oh no! The monster wants my letters! |
| `snk_yum_2.mp3` | English | Yummy! |
| `snk_heart_2.mp3` | English | A big heart! I love letters! |
| `snk_drg_2.mp3` | English | I’m a flying dragon! |
| `snk_mon_2.mp3` | English | Letter power, go! |
| `snk_yum_3.mp3` | English | Crunch, crunch! |
| `snk_drg_3.mp3` | English | That was so much fun! |
| `snk_mon_3.mp3` | English | Hooray! My letters are safe! |

**貼紙**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `sticker_yue.mp3` | 廣東話 | 你攞到一張新貼紙！ |
| `sticker_en.mp3` | English | You got a new sticker! |
| `unlock_yue.mp3` | 廣東話 | 集齊晒！秘密短片解鎖咗！ |
| `unlock_en.mp3` | English | Secret movie unlocked! |
| `locked_yue.mp3` | 廣東話 | 集齊英雄同Super Rex嘅貼紙，就可以睇秘密短片！ |

**秘密短片：怪獸大王**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `boss_alarm.mp3` | 廣東話 | 嘩！怪獸大王嚟咗！ |
| `boss_team.mp3` | 廣東話 | 機械人英雄同Super Rex，一齊出動！ |
| `boss_sorry.mp3` | 廣東話 | 對唔住！我哋做好朋友啦！ |
| `boss_win.mp3` | 廣東話 | 我哋贏咗喇！ |
| `boss_win_en.mp3` | English | We did it! Hooray! |

**Jedi Luca：生字**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `w_hand.mp3` | English | hand |
| `w_bed.mp3` | English | bed |
| `w_bath.mp3` | English | bath |
| `w_dog.mp3` | English | dog |
| `w_frog.mp3` | English | frog |
| `w_pen.mp3` | English | pen |
| `w_crayon.mp3` | English | crayon |
| `w_socks.mp3` | English | socks |
| `w_shoes.mp3` | English | shoes |
| `w_lamp.mp3` | English | lamp |
| `w_desk.mp3` | English | desk |
| `w_dress.mp3` | English | dress |
| `w_skirt.mp3` | English | skirt |
| `w_clock.mp3` | English | clock |
| `w_watch.mp3` | English | watch |
| `w_truck.mp3` | English | truck |
| `w_duck.mp3` | English | duck |
| `w_doll.mp3` | English | doll |
| `w_fish.mp3` | English | fish |
| `w_sock.mp3` | English | sock |
| `w_ship.mp3` | English | ship |
| `w_sand.mp3` | English | sand |
| `w_swim.mp3` | English | swim |

**Jedi Luca：句子（Truth Saber）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `ts_hand.mp3` | English | This is a hand. |
| `ts_bed.mp3` | English | This is a bed. |
| `ts_bath.mp3` | English | This is a bath. |
| `ts_dog.mp3` | English | This is a dog. |
| `ts_frog.mp3` | English | This is a frog. |
| `ts_pen.mp3` | English | This is a pen. |
| `ts_crayon.mp3` | English | This is a crayon. |
| `ts_socks.mp3` | English | These are socks. |
| `ts_shoes.mp3` | English | These are shoes. |
| `ts_lamp.mp3` | English | This is a lamp. |
| `ts_desk.mp3` | English | This is a desk. |
| `ts_dress.mp3` | English | This is a dress. |
| `ts_skirt.mp3` | English | This is a skirt. |
| `ts_clock.mp3` | English | This is a clock. |
| `ts_watch.mp3` | English | This is a watch. |
| `ts_truck.mp3` | English | This is a truck. |
| `ts_duck.mp3` | English | This is a duck. |

**Jedi Luca：字母音（phonics，未錄之前讀字母名）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `ph_a.mp3` | English | a 嘅字母音（好似 apple 嗰個音，唔好讀字母名） |
| `ph_b.mp3` | English | b 嘅字母音（好似 bed 嗰個音，唔好讀字母名） |
| `ph_c.mp3` | English | c 嘅字母音（好似 cat 嗰個音，唔好讀字母名） |
| `ph_d.mp3` | English | d 嘅字母音（好似 dog 嗰個音，唔好讀字母名） |
| `ph_e.mp3` | English | e 嘅字母音（好似 egg 嗰個音，唔好讀字母名） |
| `ph_f.mp3` | English | f 嘅字母音（好似 fish 嗰個音，唔好讀字母名） |
| `ph_g.mp3` | English | g 嘅字母音（好似 goat 嗰個音，唔好讀字母名） |
| `ph_h.mp3` | English | h 嘅字母音（好似 hand 嗰個音，唔好讀字母名） |
| `ph_i.mp3` | English | i 嘅字母音（好似 ink 嗰個音，唔好讀字母名） |
| `ph_j.mp3` | English | j 嘅字母音（好似 jam 嗰個音，唔好讀字母名） |
| `ph_k.mp3` | English | k 嘅字母音（好似 kite 嗰個音，唔好讀字母名） |
| `ph_l.mp3` | English | l 嘅字母音（好似 lamp 嗰個音，唔好讀字母名） |
| `ph_m.mp3` | English | m 嘅字母音（好似 mum 嗰個音，唔好讀字母名） |
| `ph_n.mp3` | English | n 嘅字母音（好似 nest 嗰個音，唔好讀字母名） |
| `ph_o.mp3` | English | o 嘅字母音（好似 dog 嗰個音，唔好讀字母名） |
| `ph_p.mp3` | English | p 嘅字母音（好似 pen 嗰個音，唔好讀字母名） |
| `ph_q.mp3` | English | q 嘅字母音（好似 queen 嗰個音，唔好讀字母名） |
| `ph_r.mp3` | English | r 嘅字母音（好似 red 嗰個音，唔好讀字母名） |
| `ph_s.mp3` | English | s 嘅字母音（好似 sock 嗰個音，唔好讀字母名） |
| `ph_t.mp3` | English | t 嘅字母音（好似 ten 嗰個音，唔好讀字母名） |
| `ph_u.mp3` | English | u 嘅字母音（好似 duck 嗰個音，唔好讀字母名） |
| `ph_v.mp3` | English | v 嘅字母音（好似 van 嗰個音，唔好讀字母名） |
| `ph_w.mp3` | English | w 嘅字母音（好似 swim 嗰個音，唔好讀字母名） |
| `ph_x.mp3` | English | x 嘅字母音（好似 box 嗰個音，唔好讀字母名） |
| `ph_y.mp3` | English | y 嘅字母音（好似 yes 嗰個音，唔好讀字母名） |
| `ph_z.mp3` | English | z 嘅字母音（好似 zoo 嗰個音，唔好讀字母名） |

**Jedi Luca：旁白 + Sith**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `jd_hi.mp3` | English | Hello, Jedi Luca! |
| `jd_intro.mp3` | English | The Sith droids are playing tricks. Look and read. Is it right? |
| `jd_tick_q.mp3` | English | Tick or cross? |
| `jd_tick.mp3` | English | Tick! That’s right! |
| `jd_cross.mp3` | English | Cross! That’s wrong! |
| `jd_what.mp3` | English | What is it? |
| `jd_look.mp3` | English | Look again! |
| `jd_spell.mp3` | English | Now use the Force! Let’s spell the words! |
| `jd_spell_q.mp3` | English | Let’s spell |
| `jd_charge.mp3` | English | Your lightsaber is ready! |
| `jd_boss.mp3` | English | Oh no! Here comes the Sith Lord! |
| `jd_boss_go.mp3` | English | Answer right to beat him! |
| `jd_find.mp3` | English | Find the |
| `jd_read_q.mp3` | English | What does it say? |
| `sith_laugh.mp3` | English | Ha ha! Try again! |
| `sith_give.mp3` | English | OK, OK! You win, Jedi Luca! |
| `jd_win.mp3` | English | Hooray! The galaxy is safe! |
| `jd_bye.mp3` | English | Thank you, Jedi Luca! May the Force be with you! |
| `jd_yes_1.mp3` | English | Yes! |
| `sith_ouch_1.mp3` | English | Ouch! |
| `jd_yes_2.mp3` | English | Well done! |
| `sith_ouch_2.mp3` | English | Oof! |
| `jd_yes_3.mp3` | English | Great job, Jedi Luca! |
| `sith_ouch_3.mp3` | English | Oh no! |

**Jedi Luca 結局**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `dro_alarm.mp3` | English | Oh no! A Sith droid army! |
| `dro_go.mp3` | English | Jedi Luca, Force push! |
| `dro_win.mp3` | English | Beep boop! Bye bye, droids! |
| `shp_alarm.mp3` | English | Oh no! The Sith Dark Star! |
| `shp_go.mp3` | English | Jedi Luca, fly your starfighter! |
| `shp_win.mp3` | English | Wow! Fireworks! |
| `sab_alarm.mp3` | English | I’m back! Ha ha ha! |
| `sab_go.mp3` | English | Jedi Luca, rainbow saber! |
| `sab_good.mp3` | English | I want to be good! Can I be a Jedi too? |
| `sab_win.mp3` | English | Yes! Welcome, friend! |

**Mecha-Rex：生字（VCe + 陷阱圖 + magic e）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `w_kite.mp3` | English | kite |
| `w_plane.mp3` | English | plane |
| `w_phone.mp3` | English | phone |
| `w_snake.mp3` | English | snake |
| `w_white.mp3` | English | white |
| `w_nose.mp3` | English | nose |
| `w_cake.mp3` | English | cake |
| `w_bike.mp3` | English | bike |
| `w_lime.mp3` | English | lime |
| `w_mice.mp3` | English | mice |
| `w_face.mp3` | English | face |
| `w_helicopter.mp3` | English | helicopter |
| `w_radio.mp3` | English | radio |
| `w_gecko.mp3` | English | gecko |
| `w_rabbits.mp3` | English | rabbits |
| `w_lemon.mp3` | English | lemon |
| `w_motorbike.mp3` | English | motorbike |
| `w_cap.mp3` | English | cap |
| `w_cape.mp3` | English | cape |
| `w_tap.mp3` | English | tap |
| `w_tape.mp3` | English | tape |
| `w_can.mp3` | English | can |
| `w_cane.mp3` | English | cane |
| `w_cub.mp3` | English | cub |
| `w_cube.mp3` | English | cube |

**Mecha-Rex：句子（✓✗）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `ts_kite.mp3` | English | This is a kite. |
| `ts_plane.mp3` | English | This is a plane. |
| `ts_phone.mp3` | English | This is a phone. |
| `ts_snake.mp3` | English | This is a snake. |
| `ts_white.mp3` | English | This is white. |
| `ts_nose.mp3` | English | This is a nose. |
| `ts_cake.mp3` | English | This is a cake. |
| `ts_bike.mp3` | English | This is a bike. |
| `ts_lime.mp3` | English | This is a lime. |
| `ts_mice.mp3` | English | These are mice. |
| `ts_face.mp3` | English | This is a face. |

**Mecha-Rex：陷阱圖改正**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `no_helicopter.mp3` | English | No! It’s a helicopter. |
| `no_radio.mp3` | English | No! It’s a radio. |
| `no_gecko.mp3` | English | No! It’s a gecko. |
| `no_rabbits.mp3` | English | No! They are rabbits. |
| `no_lemon.mp3` | English | No! It’s a lemon. |
| `no_motorbike.mp3` | English | No! It’s a motorbike. |

**Mecha-Rex：方位字 + 方位句子**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `pw_in.mp3` | English | in |
| `pw_on.mp3` | English | on |
| `pw_under.mp3` | English | under |
| `pw_next.mp3` | English | next to |
| `pw_behind.mp3` | English | behind |
| `pw_front.mp3` | English | in front of |
| `pw_between.mp3` | English | between |
| `pp_in_box.mp3` | English | The droid is in the box. |
| `pp_on_box.mp3` | English | The droid is on the box. |
| `pp_next_box.mp3` | English | The droid is next to the box. |
| `pp_behind_box.mp3` | English | The droid is behind the box. |
| `pp_front_box.mp3` | English | The droid is in front of the box. |
| `pp_on_table.mp3` | English | The droid is on the table. |
| `pp_under_table.mp3` | English | The droid is under the table. |
| `pp_next_table.mp3` | English | The droid is next to the table. |
| `pp_on_rock.mp3` | English | The droid is on the rock. |
| `pp_behind_rock.mp3` | English | The droid is behind the rock. |
| `pp_next_rock.mp3` | English | The droid is next to the rock. |
| `pp_front_rock.mp3` | English | The droid is in front of the rock. |
| `pp_between_trees.mp3` | English | The droid is between the trees. |
| `pp_next_trees.mp3` | English | The droid is next to the tree. |
| `pp_front_trees.mp3` | English | The droid is in front of the tree. |

**Mecha-Rex：旁白 + Mecha-Rex + baby droid**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `mx_hi.mp3` | English | Hello, Jedi Luca! Hello, Sith Luca! |
| `mx_intro.mp3` | English | Oh no! Mecha-Rex took the baby droids! Let’s work together! |
| `mx_who.mp3` | English | Who will go? Jedi or Sith? |
| `mx_go_jedi.mp3` | English | Jedi Luca, go! |
| `mx_go_sith.mp3` | English | Sith Luca, go! |
| `mx_find.mp3` | English | The baby droids are hiding. Listen and find them! |
| `mx_which.mp3` | English | Which one? |
| `mx_read.mp3` | English | Where is the droid? Read and choose. |
| `mx_saved.mp3` | English | You saved a baby droid! |
| `bb_thanks.mp3` | English | Beep beep! Thank you! |
| `mx_two.mp3` | English | Next to. Two words! |
| `mx_two_q.mp3` | English | Two words. Which one is first? |
| `mx_forge.mp3` | English | Now, the Magic E forge! Spell the words! |
| `mx_magic.mp3` | English | Add the magic e! |
| `mx_magic_wow.mp3` | English | Magic e! |
| `mx_says_a.mp3` | English | The A says A! |
| `mx_says_u.mp3` | English | The U says U! |
| `mx_crystal.mp3` | English | Power crystal! |
| `mx_ready.mp3` | English | The power crystals are ready! |
| `mx_boss.mp3` | English | Oh no! Here comes Mecha-Rex! |
| `mx_boss_go.mp3` | English | Answer right to beat him! |
| `mr_laugh.mp3` | English | Roar! Try again! |
| `mr_give.mp3` | English | Beep boop… OK! You win! |
| `mx_win.mp3` | English | Hooray! The baby droids are safe! |
| `mx_bye.mp3` | English | Thank you, Jedi Luca and Sith Luca! Bye bye! |
| `mr_ouch_1.mp3` | English | Clunk! |
| `mr_ouch_2.mp3` | English | Beep! Ouch! |
| `mx_yes_3.mp3` | English | Super team! |
| `mr_ouch_3.mp3` | English | Oh no, my bolts! |

**Mecha-Rex 結局**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `xc_alarm.mp3` | English | Roar! I’m not done yet! |
| `xc_go.mp3` | English | Jedi and Sith, team saber! |
| `xc_good.mp3` | English | Beep beep! Can we be friends? |
| `xc_win.mp3` | English | Yes! Friends! |
| `rk_alarm.mp3` | English | You can’t catch me! Ha ha! |
| `rk_go.mp3` | English | Jedi and Sith, fly! |
| `rk_win.mp3` | English | Parachute! Bye bye, Mecha-Rex! |
| `gd_alarm.mp3` | English | Mecha-Rex is back! |
| `gd_go.mp3` | English | Baby droids, team up! |
| `gd_win.mp3` | English | Wow! Giant droid power! |
| `df_alarm.mp3` | English | Roar! Laser time! Pew pew! |
| `df_go.mp3` | English | Tap to block the lasers! |
| `df_block.mp3` | English | Block! |
| `df_broke.mp3` | English | Beep… my laser is broken! |
| `df_win.mp3` | English | Super saber block! |
| `dn_alarm.mp3` | English | Roar! Fight me! |
| `dn_go.mp3` | English | Wait! Push his buttons! |
| `dn_spin.mp3` | English | Spin! |
| `dn_jump.mp3` | English | Jump! |
| `dn_wiggle.mp3` | English | Wiggle wiggle! |
| `dn_party.mp3` | English | Beep boop! Dance party! |
| `dn_win.mp3` | English | Mecha-Rex loves to dance! |
| `cd_alarm.mp3` | English | Roar! My candy! You can’t have it! |
| `cd_go.mp3` | English | Tap Mecha-Rex three times! |
| `cd_pop.mp3` | English | Pop! Candy everywhere! |
| `cd_count.mp3` | English | Catch five candies. Count with me! |
| `cd_share.mp3` | English | Beep beep! Sorry. Let’s share! |
| `cd_win.mp3` | English | Yummy! Thank you, Mecha-Rex! |

**機甲 Luca：生字（digraph + ee / ea + 陷阱圖）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `rw_sheep.mp3` | English | sheep |
| `rw_shell.mp3` | English | shell |
| `rw_shorts.mp3` | English | shorts |
| `rw_shirt.mp3` | English | shirt |
| `rw_fish.mp3` | English | fish |
| `rw_chair.mp3` | English | chair |
| `rw_lunch.mp3` | English | lunch |
| `rw_beach.mp3` | English | beach |
| `rw_chick.mp3` | English | chick |
| `rw_mouth.mp3` | English | mouth |
| `rw_clothes.mp3` | English | clothes |
| `rw_teeth.mp3` | English | teeth |
| `rw_bath.mp3` | English | bath |
| `rw_three.mp3` | English | three |
| `rw_phone.mp3` | English | phone |
| `rw_photo.mp3` | English | photo |
| `rw_goat.mp3` | English | goat |
| `rw_mouse.mp3` | English | mouse |
| `rw_sofa.mp3` | English | sofa |
| `rw_tshirt.mp3` | English | T-shirt |
| `rw_cake.mp3` | English | cake |
| `rw_meat.mp3` | English | meat |
| `rw_peas.mp3` | English | peas |
| `rw_feet.mp3` | English | feet |
| `rw_green.mp3` | English | green |
| `rw_bee.mp3` | English | bee |
| `rw_tree.mp3` | English | tree |
| `rw_sea.mp3` | English | sea |
| `rw_tea.mp3` | English | tea |

**機甲 Luca：句子（✓✗）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `rs_sheep.mp3` | English | This is a sheep. |
| `rs_shell.mp3` | English | This is a shell. |
| `rs_shorts.mp3` | English | These are shorts. |
| `rs_shirt.mp3` | English | This is a shirt. |
| `rs_fish.mp3` | English | This is a fish. |
| `rs_chair.mp3` | English | This is a chair. |
| `rs_lunch.mp3` | English | This is lunch. |
| `rs_beach.mp3` | English | This is a beach. |
| `rs_chick.mp3` | English | This is a chick. |
| `rs_mouth.mp3` | English | This is a mouth. |
| `rs_clothes.mp3` | English | These are clothes. |
| `rs_teeth.mp3` | English | These are teeth. |
| `rs_bath.mp3` | English | This is a bath. |
| `rs_three.mp3` | English | This is three. |
| `rs_phone.mp3` | English | This is a phone. |
| `rs_photo.mp3` | English | This is a photo. |

**機甲 Luca：陷阱圖改正**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `rn_goat.mp3` | English | No! It’s a goat. |
| `rn_mouse.mp3` | English | No! It’s a mouse. |
| `rn_sofa.mp3` | English | No! It’s a sofa. |
| `rn_tshirt.mp3` | English | No! It’s a T-shirt. |
| `rn_cake.mp3` | English | No! It’s cake. Cake is not lunch! |

**機甲 Luca：digraph 音（未錄之前讀字母名）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `dg_sh.mp3` | English | sh 嘅音（好似 sheep 開頭嗰個音，唔好讀字母名） |
| `dg_ch.mp3` | English | ch 嘅音（好似 chair 開頭嗰個音，唔好讀字母名） |
| `dg_th.mp3` | English | th 嘅音（好似 three 開頭嗰個音，唔好讀字母名） |
| `dg_ph.mp3` | English | ph 嘅音（好似 phone 開頭嗰個音，唔好讀字母名） |

**機甲 Luca：旁白 + Gloop**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `rb_hi.mp3` | English | Hello, Robo-Luca! |
| `rb_intro.mp3` | English | Oh no! The space monster Gloop is coming! Power up your robot! |
| `rb_shields.mp3` | English | You have five shields. Wrong answers break a shield. Listen first, then tap! |
| `rb_scan.mp3` | English | Scanner on! Look and read. Tick or cross? |
| `rb_core.mp3` | English | Power cores! Listen to the word. Which letters are missing? |
| `rb_core_q.mp3` | English | Which letters? |
| `rb_saber.mp3` | English | Beam saber time! Spell the words. Double E, or E A? |
| `rb_team_q.mp3` | English | Double E, or E A? |
| `rb_team_ee.mp3` | English | Double E! |
| `rb_team_ea.mp3` | English | E A! |
| `rb_ready.mp3` | English | Your beam saber is ready! |
| `rb_look.mp3` | English | Oops! Listen again. |
| `rb_ko.mp3` | English | Oh no! No more shields! Back to base! |
| `rb_fix.mp3` | English | Fixing, fixing… Recharging! |
| `rb_full.mp3` | English | Power full! Let’s try again. Listen carefully! |
| `rb_perfect.mp3` | English | Perfect! No shields broken! Gold medal! |
| `rb_boss.mp3` | English | Here comes Gloop! |
| `rb_boss_go.mp3` | English | Answer right to beat him! |
| `gm_laugh.mp3` | English | Gloop gloop! Ha ha! |
| `gm_give.mp3` | English | OK, OK! You win, Robo-Luca! |
| `rb_win.mp3` | English | Hooray! The Earth is safe! |
| `rb_medals.mp3` | English | Look at your medals! |
| `rb_all_gold.mp3` | English | All gold! Super Robo-Luca! |
| `rb_some_gold.mp3` | English | Gold medals! Can you get all gold next time? |
| `rb_no_gold.mp3` | English | Next time, listen first and get a gold medal! |
| `rb_bye.mp3` | English | Thank you, Robo-Luca! See you next time! |
| `rb_yes_1.mp3` | English | Yes! |
| `gm_ouch_1.mp3` | English | Ouch! |
| `rb_yes_2.mp3` | English | Great job! |
| `gm_ouch_2.mp3` | English | Bloop! |
| `rb_yes_3.mp3` | English | Robo power! |
| `gm_ouch_3.mp3` | English | Oh no! |

**機甲 Luca 結局**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `cn_alarm.mp3` | English | Gloop gloop! I’m back! |
| `cn_go.mp3` | English | Tap, tap, tap! Charge the cannon! |
| `cn_fire.mp3` | English | Robo cannon, fire! |
| `cn_good.mp3` | English | Wow, I’m small now! Can we be friends? |
| `cn_win.mp3` | English | Yes! Friends! |
| `pu_alarm.mp3` | English | Gloop! You can’t catch me! |
| `pu_go.mp3` | English | Tap Gloop! Rocket punch! |
| `pu_win.mp3` | English | Bye bye, Gloop! He’s a star now! |
| `pt_alarm.mp3` | English | Gloop gloop! I want to fight! |
| `pt_go.mp3` | English | Tap the power cores! |
| `pt_big.mp3` | English | Super Robo mode! |
| `pt_sorry.mp3` | English | Wow, so cool! Sorry! Let’s play! |
| `pt_win.mp3` | English | Dance party! Hooray! |
| `pt_hi.mp3` | 廣東話 | 嘩！呢度係普通話怪獸島！呢度啲怪獸識講普通話㗎！ |
| `pt_rule.mp3` | 廣東話 | 聽清楚怪獸講咩，第一下就答啱，就有粒星星！ |
| `pt_learn.mp3` | 廣東話 | 先聽吓今日六個詞語，普通話點講。 |
| `pt_hear.mp3` | 廣東話 | 怪獸講普通話，你搵啱嗰張卡，就可以捉佢！ |
| `pt_which.mp3` | 廣東話 | 邊張係： |
| `pt_look.mp3` | 廣東話 | 咦？唔係喎。聽多次： |
| `pt_sk2a.mp3` | 廣東話 | 怪獸唔小心撞到你，佢同你講： |
| `pt_sk2b.mp3` | 廣東話 | 你要答佢咩呀？ |
| `pt_sk_wrong.mp3` | 廣東話 | 咦？好似唔啱講呢句喎。再諗吓： |
| `pt_say_it.mp3` | 廣東話 | 啱喇！而家你大聲講一次！ |
| `pt_you.mp3` | 廣東話 | 到你講！ |
| `pt_listen.mp3` | 廣東話 | 聽吓你自己講！ |
| `pt_good.mp3` | 廣東話 | 講得好好！ |
| `pt_all.mp3` | 廣東話 | 最後，好似老師考試咁，成組六個詞語讀出嚟！我讀一個，你跟住讀一個！ |
| `pt_all_play.mp3` | 廣東話 | 聽吓你成組讀得點！ |
| `pt_all_done.mp3` | 廣東話 | 成組讀晒！好似真係考試咁！好犀利！ |
| `pt_egg_rule.mp3` | 廣東話 | 撳五下蛋，用普通話數！ |
| `pt_bye.mp3` | 廣東話 | 多謝你嚟普通話怪獸島！記得同老師講普通話呀！拜拜！ |
| `pt_set_1.mp3` | 廣東話 | 今日去第一組島！ |
| `pt_sk1.mp3` | 廣東話 | 哎呀！你唔小心撞跌咗怪獸嘅雪糕！你要同佢講咩呀？ |
| `pt_set_2.mp3` | 廣東話 | 今日去第二組島！ |
| `pt_set_3.mp3` | 廣東話 | 今日去第三組島！ |
| `pt_sk3.mp3` | 廣東話 | 怪獸送咗粒草莓畀你！你要同佢講咩呀？ |

**光之巨人：生字**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `lw_cow.mp3` | English | cow |
| `lw_brown.mp3` | English | brown |
| `lw_owl.mp3` | English | owl |
| `lw_bowl.mp3` | English | bowl |
| `lw_snow.mp3` | English | snow |
| `lw_yellow.mp3` | English | yellow |
| `lw_new.mp3` | English | new |
| `lw_prawn.mp3` | English | prawn |
| `lw_horse.mp3` | English | horse |
| `lw_arm.mp3` | English | arm |
| `lw_car.mp3` | English | car |
| `lw_bird.mp3` | English | bird |
| `lw_skirt.mp3` | English | skirt |
| `lw_shirt.mp3` | English | shirt |
| `lw_old.mp3` | English | old |
| `lw_cup.mp3` | English | cup |
| `lw_dress.mp3` | English | dress |
| `lw_leg.mp3` | English | leg |
| `lw_crab.mp3` | English | crab |
| `lw_green.mp3` | English | green |

**光之巨人：句子（✓✗）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `ls_cow.mp3` | English | This is a cow. |
| `ls_brown.mp3` | English | This is brown. |
| `ls_owl.mp3` | English | This is an owl. |
| `ls_bowl.mp3` | English | This is a bowl. |
| `ls_snow.mp3` | English | This is snow. |
| `ls_yellow.mp3` | English | This is yellow. |
| `ls_new.mp3` | English | This is new. |
| `ls_prawn.mp3` | English | This is a prawn. |
| `ls_horse.mp3` | English | This is a horse. |
| `ls_arm.mp3` | English | This is an arm. |
| `ls_car.mp3` | English | This is a car. |
| `ls_bird.mp3` | English | This is a bird. |
| `ls_skirt.mp3` | English | This is a skirt. |
| `ls_shirt.mp3` | English | This is a shirt. |
| `ls_old.mp3` | English | This is old. |

**光之巨人：陷阱圖改正**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `ln_old.mp3` | English | No! It’s old. It’s not new. |
| `ln_cup.mp3` | English | No! It’s a cup. |
| `ln_dress.mp3` | English | No! It’s a dress. |
| `ln_leg.mp3` | English | No! It’s a leg. |
| `ln_crab.mp3` | English | No! It’s a crab. |
| `ln_green.mp3` | English | No! It’s green. |

**光之巨人：字母拍檔音（未錄之前讀字母名）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `lo_ow.mp3` | English | ow 嘅音（好似 cow 入面嗰個音，唔好讀字母名） |
| `lo_ew.mp3` | English | ew 嘅音（好似 new 入面嗰個音，唔好讀字母名） |
| `lo_aw.mp3` | English | aw 嘅音（好似 prawn 入面嗰個音，唔好讀字母名） |
| `lo_or.mp3` | English | or 嘅音（好似 horse 入面嗰個音，唔好讀字母名） |
| `lo_ar.mp3` | English | ar 嘅音（好似 arm 入面嗰個音，唔好讀字母名） |
| `lo_ir.mp3` | English | ir 嘅音（好似 bird 入面嗰個音，唔好讀字母名） |

**光之巨人：旁白**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `li_hi.mp3` | English | Hello, Light Luca! |
| `li_intro.mp3` | English | Oh no! A big storm hit the town! People need help! |
| `li_transform.mp3` | English | Light Luca, transform! |
| `li_light.mp3` | English | Right the first time? You get a light! Listen first, then tap! |
| `li_type_q.mp3` | English | Choose your type! |
| `li_sky.mp3` | English | Sky Type! Fast and high! |
| `li_power.mp3` | English | Power Type! Super strong! |
| `li_multi.mp3` | English | Multi Type! Ready for anything! |
| `li_scan.mp3` | English | The houses are dark! Look and read. Tick or cross? |
| `li_orb.mp3` | English | Sound orbs! Listen to the word. Which letters are missing? |
| `li_orb_q.mp3` | English | Which letters? |
| `li_bridge.mp3` | English | The bridge is broken! Spell the words to build a light bridge! |
| `li_bridge_ok.mp3` | English | The bridge is fixed! Go, go, bus! |
| `li_baby.mp3` | English | Look! A baby monster is lost. He wants his mummy! |
| `li_baby_go.mp3` | English | Let’s help him go home! |
| `li_sort_q.mp3` | English | Like cow, or like bowl? |
| `li_sort_cow.mp3` | English | Ow, like cow! |
| `li_sort_bowl.mp3` | English | Oh, like bowl! |
| `li_mummy.mp3` | English | Mummy! Thank you, Light Luca! |
| `li_look.mp3` | English | Hmm. Listen again. |
| `li_full.mp3` | English | Full light! Super Light Luca! |
| `li_good.mp3` | English | Great rescue! |
| `li_win.mp3` | English | Hooray! Everyone is safe! |
| `li_medals.mp3` | English | Look at your medals! |
| `li_all_gold.mp3` | English | All gold! Golden Light Luca! |
| `li_some_gold.mp3` | English | Gold medals! Can you get all gold next time? |
| `li_no_gold.mp3` | English | Next time, listen first and fill your light! |
| `li_bye.mp3` | English | Thank you, Light Luca! See you next time! |
| `li_yes_1.mp3` | English | Yes! |
| `li_yes_2.mp3` | English | Great job! |
| `li_yes_3.mp3` | English | Light power! |

**光之巨人結局**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `lb_alarm.mp3` | English | Oh no! The bus is falling! |
| `lb_go.mp3` | English | Tap the bus! Lift it up! |
| `lb_win.mp3` | English | Safe! Thank you, Light Luca! |
| `lv_alarm.mp3` | English | Oh no! The volcano is too hot! |
| `lv_go.mp3` | English | Tap the clouds! Make rain! |
| `lv_win.mp3` | English | The volcano is happy now! |
| `lc_alarm.mp3` | English | The lights went out! It’s so dark! |
| `lc_go.mp3` | English | Tap the buildings! Light them up! |
| `lc_win.mp3` | English | Fireworks! Hooray! |
| `lg_go.mp3` | English | Golden Light Luca, fly! |
| `lg_tap.mp3` | English | Tap the stars! |
| `lg_win.mp3` | English | Wow! A rainbow sky! |

**恐龍時光機：生詞**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `tw_singjam.mp3` | 廣東話 | 聲音 |
| `tw_deifong.mp3` | 廣東話 | 地方 |
| `tw_hokhaau.mp3` | 廣東話 | 學校 |
| `tw_zunggwok.mp3` | 廣東話 | 中國 |
| `tw_gwokgaa.mp3` | 廣東話 | 國家 |
| `tw_gusi.mp3` | 廣東話 | 故事 |
| `tw_gungzok.mp3` | 廣東話 | 工作 |
| `tw_sangwut.mp3` | 廣東話 | 生活 |
| `tw_sicing.mp3` | 廣東話 | 事情 |
| `tw_zousoeng.mp3` | 廣東話 | 早上 |
| `tw_sigaan.mp3` | 廣東話 | 時間 |
| `tw_singkei.mp3` | 廣東話 | 星期 |
| `tw_saangjat.mp3` | 廣東話 | 生日 |
| `tw_sannin.mp3` | 廣東話 | 新年 |
| `tw_jauhei.mp3` | 廣東話 | 遊戲 |

**恐龍時光機：單字（砌詞用）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `tc_seng.mp3` | 廣東話 | 聲 |
| `tc_jam.mp3` | 廣東話 | 音 |
| `tc_dei.mp3` | 廣東話 | 地 |
| `tc_fong.mp3` | 廣東話 | 方 |
| `tc_hok.mp3` | 廣東話 | 學 |
| `tc_haau.mp3` | 廣東話 | 校 |
| `tc_zung.mp3` | 廣東話 | 中 |
| `tc_gwok.mp3` | 廣東話 | 國 |
| `tc_gaa.mp3` | 廣東話 | 家 |
| `tc_gu.mp3` | 廣東話 | 故 |
| `tc_si.mp3` | 廣東話 | 事 |
| `tc_gung.mp3` | 廣東話 | 工 |
| `tc_zok.mp3` | 廣東話 | 作 |
| `tc_sang.mp3` | 廣東話 | 生 |
| `tc_wut.mp3` | 廣東話 | 活 |
| `tc_cing.mp3` | 廣東話 | 情 |
| `tc_zou.mp3` | 廣東話 | 早 |
| `tc_soeng.mp3` | 廣東話 | 上 |
| `tc_sih.mp3` | 廣東話 | 時 |
| `tc_gaan.mp3` | 廣東話 | 間 |
| `tc_sing.mp3` | 廣東話 | 星 |
| `tc_kei.mp3` | 廣東話 | 期 |
| `tc_jat.mp3` | 廣東話 | 日 |
| `tc_san.mp3` | 廣東話 | 新 |
| `tc_nin.mp3` | 廣東話 | 年 |
| `tc_jau.mp3` | 廣東話 | 遊 |
| `tc_hei.mp3` | 廣東話 | 戲 |

**恐龍時光機：旁白**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `tm_hi.mp3` | 廣東話 | 嘩！時光機嚟咗！ |
| `tm_intro.mp3` | 廣東話 | 哎呀！BB恐龍坐時光機去玩，蕩失咗路，返唔到屋企！我哋開時光機去搵佢！ |
| `tm_rule.mp3` | 廣東話 | 第一下就揀啱，就有一粒化石！聽清楚先撳呀！ |
| `tm_pick_q.mp3` | 廣東話 | 揀一隻恐龍，同你一齊去！ |
| `tm_go.mp3` | 廣東話 | 一齊出發！ |
| `tm_find.mp3` | 廣東話 | 幫我搵 |
| `tm_pic_q.mp3` | 廣東話 | 呢個係咩呀？ |
| `tm_build.mp3` | 廣東話 | 幫我砌 |
| `tm_look.mp3` | 廣東話 | 咦？再聽多次。 |
| `tm_warp.mp3` | 廣東話 | 時光機，出發！ |
| `tm_baby.mp3` | 廣東話 | 搵到BB恐龍喇！佢好掛住媽媽。 |
| `tm_baby_go.mp3` | 廣東話 | 答一題，就行近一步！送佢返屋企！ |
| `tm_mama.mp3` | 廣東話 | 媽媽！多謝你送我返屋企！ |
| `tm_full.mp3` | 廣東話 | 化石儲滿晒！金色勳章！ |
| `tm_good.mp3` | 廣東話 | 做得好！ |
| `tm_medals.mp3` | 廣東話 | 睇吓你嘅勳章！ |
| `tm_all_gold.mp3` | 廣東話 | 全部金色！你係時光機隊長！ |
| `tm_some_gold.mp3` | 廣東話 | 有金色勳章！下次試吓全部都係金色！ |
| `tm_no_gold.mp3` | 廣東話 | 下次聽清楚先撳，就會有金色勳章！ |
| `tm_bye.mp3` | 廣東話 | 多謝你同恐龍一齊坐時光機！拜拜！ |
| `tm_s1.mp3` | 廣東話 | 時光機要開機！聽吓，搵啱嗰個詞！ |
| `tm_yes_1.mp3` | 廣東話 | 啱喇！ |
| `tm_s2.mp3` | 廣東話 | 時光門開咗！睇吓個圖，揀啱嘅詞！ |
| `tm_yes_2.mp3` | 廣東話 | 好叻呀！ |
| `tm_s3.mp3` | 廣東話 | 時光機要充電！撳兩粒字，砌個詞出嚟！ |
| `tm_yes_3.mp3` | 廣東話 | 好犀利！ |

**恐龍時光機結局**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `tn_alarm.mp3` | 廣東話 | 新年喇！時光機帶咗好多煙花返嚟！ |
| `tn_go.mp3` | 廣東話 | 撳煙花，放煙花！ |
| `tn_win.mp3` | 廣東話 | 新年快樂！ |
| `tb_alarm.mp3` | 廣東話 | 今日係BB恐龍生日！ |
| `tb_go.mp3` | 廣東話 | 幫佢吹蠟燭！撳蠟燭！ |
| `tb_win.mp3` | 廣東話 | 生日快樂！ |
| `tx_alarm.mp3` | 廣東話 | 時光機飛上太空喇！ |
| `tx_go.mp3` | 廣東話 | 撳星星，儲星星！ |
| `tx_win.mp3` | 廣東話 | 好嘢！好多星星呀！ |

**怪獸收集隊：怪獸名**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `mn_n_cat.mp3` | 廣東話 | 雷雲貓 |
| `mn_n_bunny.mp3` | 廣東話 | 葉子兔 |
| `mn_n_fish.mp3` | 廣東話 | 泡泡魚 |
| `mn_n_bear.mp3` | 廣東話 | 石頭熊 |
| `mn_n_fire.mp3` | 廣東話 | 火花雀 |
| `mn_n_snail.mp3` | 廣東話 | 彩虹蝸牛 |
| `mn_n_star.mp3` | 廣東話 | 星星狗 |
| `mn_n_bat.mp3` | 廣東話 | 月光蝙蝠 |
| `mn_n_penguin.mp3` | 廣東話 | 冰冰企鵝 |
| `mn_n_sheep.mp3` | 廣東話 | 雲朵羊 |
| `mn_n_mush.mp3` | 廣東話 | 蘑菇仔 |
| `mn_n_bee.mp3` | 廣東話 | 嗡嗡蜂 |
| `mn_n_turtle.mp3` | 廣東話 | 西瓜龜 |
| `mn_n_deer.mp3` | 廣東話 | 花花鹿 |
| `mn_n_jelly.mp3` | 廣東話 | 果凍水母 |
| `mn_n_dragon.mp3` | 廣東話 | 糖果龍 |
| `mn_n_frog.mp3` | 廣東話 | 跳跳蛙 |
| `mn_n_fox.mp3` | 廣東話 | 楓葉狐 |
| `mn_n_panda.mp3` | 廣東話 | 竹子熊貓 |
| `mn_n_whale.mp3` | 廣東話 | 噴泉鯨 |
| `mn_n_crab.mp3` | 廣東話 | 鉗鉗蟹 |
| `mn_n_chick.mp3` | 廣東話 | 蛋殼雞 |
| `mn_n_cactus.mp3` | 廣東話 | 仙人掌仔 |
| `mn_n_octo.mp3` | 廣東話 | 八爪魚 |
| `mn_n_pig.mp3` | 廣東話 | 蘋果豬 |
| `mn_n_hedge.mp3` | 廣東話 | 栗子刺蝟 |
| `mn_n_lion.mp3` | 廣東話 | 太陽獅 |
| `mn_n_owl.mp3` | 廣東話 | 夜光貓頭鷹 |
| `mn_n_lantern.mp3` | 廣東話 | 燈籠仔 |
| `mn_n_moonie.mp3` | 廣東話 | 圓月仔 |
| `mn_n_grape.mp3` | 廣東話 | 葡萄蟲 |
| `mn_n_strawb.mp3` | 廣東話 | 草莓仔 |
| `mn_n_orange.mp3` | 廣東話 | 香橙鼠 |
| `mn_n_eggy.mp3` | 廣東話 | 太陽蛋仔 |
| `mn_n_cake.mp3` | 廣東話 | 月餅仔 |
| `mn_n_giraffe.mp3` | 廣東話 | 長頸仔 |

**怪獸收集隊：旁白**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `mn_hi.mp3` | 廣東話 | 嘩！草地有好多怪獸呀！我哋一齊去捉怪獸！ |
| `mn_rule.mp3` | 廣東話 | 第一下就答啱，就有粒星星，仲有機會捉到閃閃怪獸！聽清楚先撳呀！ |
| `mn_pick_q.mp3` | 廣東話 | 揀一隻怪獸拍檔，同你一齊去！ |
| `mn_go.mp3` | 廣東話 | 一齊出發！ |
| `mn_ten.mp3` | 廣東話 | 十！一盒裝滿晒，就係十！ |
| `mn_howmany.mp3` | 廣東話 | 一共有幾多粒球？ |
| `mn_count_on.mp3` | 廣東話 | 我哋由十開始數： |
| `mn_look.mp3` | 廣東話 | 咦？唔係喎。 |
| `mn_which.mp3` | 廣東話 | 邊個係 |
| `mn_appear.mp3` | 廣東話 | 咦？草叢郁吓郁吓…… |
| `mn_throw.mp3` | 廣東話 | 掟星星球，捉佢！ |
| `mn_caught.mp3` | 廣東話 | 捉到喇！ |
| `mn_new.mp3` | 廣東話 | 新怪獸！放入圖鑑！ |
| `mn_shiny.mp3` | 廣東話 | 嘩！係閃閃怪獸！ |
| `mn_egg.mp3` | 廣東話 | 咦？有隻怪獸蛋！ |
| `mn_egg_rule.mp3` | 廣東話 | 球盒入面有十粒，由十開始，撳蛋數落去！要數到 |
| `mn_hatch.mp3` | 廣東話 | 孵出嚟喇！ |
| `mn_daily.mp3` | 廣東話 | 今日嘅特別蛋！聽日再嚟，又有新嘅蛋！ |
| `mn_dex.mp3` | 廣東話 | 睇吓你嘅怪獸圖鑑！ |
| `mn_dex_left.mp3` | 廣東話 | 仲有啲黑影怪獸未捉到，下次再嚟捉！ |
| `mn_dex_full.mp3` | 廣東話 | 全部捉晒！你係怪獸隊長！ |
| `mn_all_star.mp3` | 廣東話 | 星星全部儲滿！好犀利！ |
| `mn_evolve.mp3` | 廣東話 | 嘩！你嘅拍檔進化喇！ |
| `mn_almost.mp3` | 廣東話 | 哎呀，差少少！佢走咗出嚟！再掟多次！ |
| `mn_want_evo.mp3` | 廣東話 | 都想進化呀！揀佢哋玩吓啦！ |
| `mn_unknown.mp3` | 廣東話 | 呢隻未捉到呀，下次去草叢搵佢！ |
| `mn_bye.mp3` | 廣東話 | 多謝你同怪獸一齊玩！拜拜！ |
| `mn_s1.mp3` | 廣東話 | 先執好啲星星球！撳啲球，放入球盒！ |
| `mn_more_1.mp3` | 廣東話 | 再同佢玩多一次，佢就會進化！ |
| `mn_s2.mp3` | 廣東話 | 草叢入面有怪獸！數吓有幾多粒球！ |
| `mn_more_2.mp3` | 廣東話 | 再同佢玩多兩次，佢就會進化！ |
| `mn_evolve2.mp3` | 廣東話 | 嘩！你嘅拍檔再進化，變成怪獸王！ |
| `mn_s3.mp3` | 廣東話 | 聽吓個數字，搵啱嗰堆球！ |
| `mn_box10.mp3` | 廣東話 | 呢一盒係十。 |

**怪獸果子店：旁白**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `sh_hi.mp3` | 廣東話 | 歡迎嚟到怪獸果子店！今日有好多怪獸客人嚟買果！ |
| `sh_rule.mp3` | 廣東話 | 客人要幾多粒果，你就畀幾多粒！第一下就啱，就有粒星星！ |
| `sh_box.mp3` | 廣東話 | 一盒裝滿十粒果，一盒就係十！ |
| `sh_want.mp3` | 廣東話 | 我要 |
| `sh_berries.mp3` | 廣東話 | 粒果！ |
| `sh_too_many.mp3` | 廣東話 | 咦，太多喇！放返一個落去。 |
| `sh_hint.mp3` | 廣東話 | 先拎一盒十粒，再加散果，由十開始數！ |
| `sh_thanks.mp3` | 廣東話 | 多謝你！好好味呀！ |
| `sh_eq_a.mp3` | 廣東話 | 十加 |
| `sh_eq_b.mp3` | 廣東話 | 係幾多？ |
| `sh_s1.mp3` | 廣東話 | 有客人嚟喇！ |
| `sh_s2.mp3` | 廣東話 | 計數時間！十加幾，係幾多？ |

**普通話怪獸島：詞語（普通話）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `zh_eatcake.mp3` | 普通話 | 吃月饼 |
| `zh_meimei.mp3` | 普通話 | 妹妹 |
| `zh_chang.mp3` | 普通話 | 常 |
| `zh_putao.mp3` | 普通話 | 葡萄 |
| `zh_jidan.mp3` | 普通話 | 鸡蛋 |
| `zh_duibuqi.mp3` | 普通話 | 对不起 |
| `zh_lantern.mp3` | 普通話 | 玩灯笼 |
| `zh_yeye.mp3` | 普通話 | 爷爷 |
| `zh_duan.mp3` | 普通話 | 短 |
| `zh_chengzi.mp3` | 普通話 | 橙子 |
| `zh_yurou.mp3` | 普通話 | 鱼肉 |
| `zh_meiguanxi.mp3` | 普通話 | 没关系 |
| `zh_moon.mp3` | 普通話 | 赏月亮 |
| `zh_nainai.mp3` | 普通話 | 奶奶 |
| `zh_gao.mp3` | 普通話 | 高 |
| `zh_caomei.mp3` | 普通話 | 草莓 |
| `zh_shuiguo.mp3` | 普通話 | 水果 |
| `zh_xiexieni.mp3` | 普通話 | 谢谢你 |

**普通話怪獸島：數字 + 怪獸回應（普通話）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `zhm_xiexie.mp3` | 普通話 | 谢谢！ |
| `zhm_bukeqi.mp3` | 普通話 | 不客气！ |
| `zhn_1.mp3` | 普通話 | 一 |
| `zhn_2.mp3` | 普通話 | 二 |
| `zhn_3.mp3` | 普通話 | 三 |
| `zhn_4.mp3` | 普通話 | 四 |
| `zhn_5.mp3` | 普通話 | 五 |

**普通話怪獸島：旁白**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `pt_alarm.mp3` | English | Gloop gloop! I want to fight! |
| `pt_go.mp3` | English | Tap the power cores! |
| `pt_big.mp3` | English | Super Robo mode! |
| `pt_sorry.mp3` | English | Wow, so cool! Sorry! Let’s play! |
| `pt_win.mp3` | English | Dance party! Hooray! |
| `pt_hi.mp3` | 廣東話 | 嘩！呢度係普通話怪獸島！呢度啲怪獸識講普通話㗎！ |
| `pt_rule.mp3` | 廣東話 | 聽清楚怪獸講咩，第一下就答啱，就有粒星星！ |
| `pt_learn.mp3` | 廣東話 | 先聽吓今日六個詞語，普通話點講。 |
| `pt_hear.mp3` | 廣東話 | 怪獸講普通話，你搵啱嗰張卡，就可以捉佢！ |
| `pt_which.mp3` | 廣東話 | 邊張係： |
| `pt_look.mp3` | 廣東話 | 咦？唔係喎。聽多次： |
| `pt_sk2a.mp3` | 廣東話 | 怪獸唔小心撞到你，佢同你講： |
| `pt_sk2b.mp3` | 廣東話 | 你要答佢咩呀？ |
| `pt_sk_wrong.mp3` | 廣東話 | 咦？好似唔啱講呢句喎。再諗吓： |
| `pt_say_it.mp3` | 廣東話 | 啱喇！而家你大聲講一次！ |
| `pt_you.mp3` | 廣東話 | 到你講！ |
| `pt_listen.mp3` | 廣東話 | 聽吓你自己講！ |
| `pt_good.mp3` | 廣東話 | 講得好好！ |
| `pt_all.mp3` | 廣東話 | 最後，好似老師考試咁，成組六個詞語讀出嚟！我讀一個，你跟住讀一個！ |
| `pt_all_play.mp3` | 廣東話 | 聽吓你成組讀得點！ |
| `pt_all_done.mp3` | 廣東話 | 成組讀晒！好似真係考試咁！好犀利！ |
| `pt_egg_rule.mp3` | 廣東話 | 撳五下蛋，用普通話數！ |
| `pt_bye.mp3` | 廣東話 | 多謝你嚟普通話怪獸島！記得同老師講普通話呀！拜拜！ |
| `pt_set_1.mp3` | 廣東話 | 今日去第一組島！ |
| `pt_sk1.mp3` | 廣東話 | 哎呀！你唔小心撞跌咗怪獸嘅雪糕！你要同佢講咩呀？ |
| `pt_set_2.mp3` | 廣東話 | 今日去第二組島！ |
| `pt_set_3.mp3` | 廣東話 | 今日去第三組島！ |
| `pt_sk3.mp3` | 廣東話 | 怪獸送咗粒草莓畀你！你要同佢講咩呀？ |

**赤洲化石獵人（3D）**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `fs_hi.mp3` | 廣東話 | 化石獵人，出發！我哋去赤洲搵恐龍化石！ |
| `fs_find.mp3` | 廣東話 | 化石就喺呢個島上面。撳閃閃嘅地方去搵啦！ |
| `fs_dig.mp3` | 廣東話 | 撳啲石頭，掘開佢！ |
| `fs_got.mp3` | 廣東話 | 搵到喇！ |
| `fs_b_femur.mp3` | 廣東話 | 大髀骨 |
| `fs_b_tail.mp3` | 廣東話 | 尾巴骨 |
| `fs_b_ilium.mp3` | 廣東話 | 腰骨 |
| `fs_b_pubis.mp3` | 廣東話 | 盆骨 |
| `fs_all.mp3` | 廣東話 | 四舊骨搵齊晒！我哋砌返隻恐龍出嚟。 |
| `fs_ghost.mp3` | 廣東話 | 呢個係恐龍嘅骨架。我哋啲骨放喺邊度呢？ |
| `fs_where_femur.mp3` | 廣東話 | 大髀骨放喺邊度呢？ |
| `fs_where_tail.mp3` | 廣東話 | 尾巴骨放喺邊度呢？ |
| `fs_where_ilium.mp3` | 廣東話 | 腰骨放喺邊度呢？ |
| `fs_where_pubis.mp3` | 廣東話 | 盆骨放喺邊度呢？ |
| `fs_no.mp3` | 廣東話 | 唔係呢度喎。 |
| `fs_hint_femur.mp3` | 廣東話 | 大髀骨長長哋，喺後腳最上面。 |
| `fs_hint_tail.mp3` | 廣東話 | 尾巴骨喺尾巴開頭，屁股後面。 |
| `fs_hint_ilium.mp3` | 廣東話 | 腰骨扁扁哋，喺屁股最上面。 |
| `fs_hint_pubis.mp3` | 廣東話 | 盆骨斜斜哋，喺肚仔後面。 |
| `fs_yes.mp3` | 廣東話 | 啱喇！ |
| `fs_guess.mp3` | 廣東話 | 得四舊骨，科學家都估到成隻恐龍係咩樣！ |
| `fs_alive.mp3` | 廣東話 | 嘩！恐龍活返喇！ |
| `fs_big.mp3` | 廣東話 | 佢好大好大，大過一架巴士！ |
| `fs_walk.mp3` | 廣東話 | 撳個島，叫佢行過去啦！ |
| `fs_end.mp3` | 廣東話 | 呢隻就係香港第一隻恐龍，喺赤洲發現㗎！ |
| `fs_bye.mp3` | 廣東話 | 下次去展覽，記得搵返呢四舊骨呀！拜拜！ |
| `fs_k_hi.mp3` | 廣東話 | 今次我哋去搵一隻暴龍！佢叫亞洲暴龍。 |
| `fs_k_rock.mp3` | 廣東話 | 佢個頭骨收埋喺紅色石頭入面。撳啲石頭，鑿開佢！ |
| `fs_b_skull.mp3` | 廣東話 | 頭殼 |
| `fs_b_snout.mp3` | 廣東話 | 嘴巴骨 |
| `fs_b_jaw.mp3` | 廣東話 | 下巴骨 |
| `fs_b_teeth.mp3` | 廣東話 | 尖牙 |
| `fs_k_all.mp3` | 廣東話 | 四樣嘢搵齊晒！我哋砌返個暴龍頭出嚟。 |
| `fs_k_ghost.mp3` | 廣東話 | 呢個係暴龍頭骨嘅樣。啲骨放喺邊度呢？ |
| `fs_where_skull.mp3` | 廣東話 | 頭殼放喺邊度呢？ |
| `fs_where_snout.mp3` | 廣東話 | 嘴巴骨放喺邊度呢？ |
| `fs_where_jaw.mp3` | 廣東話 | 下巴骨放喺邊度呢？ |
| `fs_where_teeth.mp3` | 廣東話 | 尖牙放喺邊度呢？ |
| `fs_hint_skull.mp3` | 廣東話 | 頭殼喺後面，有個圓圓嘅眼窿。 |
| `fs_hint_snout.mp3` | 廣東話 | 嘴巴骨喺前面，長長哋。 |
| `fs_hint_jaw.mp3` | 廣東話 | 下巴骨喺最下面。 |
| `fs_hint_teeth.mp3` | 廣東話 | 尖牙喺個口入面，一粒一粒。 |
| `fs_k_done.mp3` | 廣東話 | 砌好喇！呢個就係暴龍嘅頭骨。 |
| `fs_k_alive.mp3` | 廣東話 | 嘩！暴龍個頭活返喇！ |
| `fs_k_food.mp3` | 廣東話 | 你睇佢啲牙咁尖。你估佢食肉，定係食菜呢？ |
| `fs_k_meat.mp3` | 廣東話 | 啱喇！尖尖嘅牙係用嚟食肉㗎。 |
| `fs_k_leaf.mp3` | 廣東話 | 佢唔食菜喎。佢啲牙咁尖，係食肉㗎。 |
| `fs_k_feed.mp3` | 廣東話 | 撳塊肉餵佢啦！撳佢個頭，佢會嗌㗎！ |
| `fs_k_end.mp3` | 廣東話 | 亞洲暴龍係喺中國江西發現㗎！ |
| `fs_k_bye.mp3` | 廣東話 | 下次去展覽，記得搵返暴龍個頭骨呀！拜拜！ |
| `fs_story1.mp3` | 廣東話 | 好耐好耐以前，赤洲有一隻好大嘅長頸恐龍。 |
| `fs_story2.mp3` | 廣東話 | 恐龍好老喇，喺河邊瞓低咗。 |
| `fs_story3.mp3` | 廣東話 | 落大雨，河水沖散咗啲骨頭。 |
| `fs_story4.mp3` | 廣東話 | 啲沙同泥，一層一層冚住啲骨。 |
| `fs_story5.mp3` | 廣東話 | 過咗好耐好耐，骨頭變成石頭，就係化石！ |

**光線訓練營：字**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `bm_ch_一.mp3` | 廣東話 | 一 |
| `bm_ch_二.mp3` | 廣東話 | 二 |
| `bm_ch_三.mp3` | 廣東話 | 三 |
| `bm_ch_十.mp3` | 廣東話 | 十 |
| `bm_ch_上.mp3` | 廣東話 | 早上嘅上 |
| `bm_ch_工.mp3` | 廣東話 | 工作嘅工 |
| `bm_ch_中.mp3` | 廣東話 | 中國嘅中 |
| `bm_ch_日.mp3` | 廣東話 | 生日嘅日 |
| `bm_ch_生.mp3` | 廣東話 | 生日嘅生 |
| `bm_ch_早.mp3` | 廣東話 | 早上嘅早 |
| `bm_ch_年.mp3` | 廣東話 | 新年嘅年 |
| `bm_ch_作.mp3` | 廣東話 | 工作嘅作 |
| `bm_ch_音.mp3` | 廣東話 | 聲音嘅音 |
| `bm_ch_星.mp3` | 廣東話 | 星期嘅星 |
| `bm_ch_土.mp3` | 廣東話 | 泥土嘅土 |
| `bm_ch_下.mp3` | 廣東話 | 下面嘅下 |
| `bm_ch_王.mp3` | 廣東話 | 國王嘅王 |
| `bm_ch_人.mp3` | 廣東話 | 大人嘅人 |
| `bm_ch_大.mp3` | 廣東話 | 大細嘅大 |
| `bm_ch_天.mp3` | 廣東話 | 天空嘅天 |
| `bm_ch_八.mp3` | 廣東話 | 八 |
| `bm_ch_木.mp3` | 廣東話 | 木頭嘅木 |
| `bm_ch_火.mp3` | 廣東話 | 火焰嘅火 |
| `bm_ch_口.mp3` | 廣東話 | 開口嘅口 |
| `bm_ch_山.mp3` | 廣東話 | 高山嘅山 |
| `bm_ch_田.mp3` | 廣東話 | 田字格嘅田 |
| `bm_ch_小.mp3` | 廣東話 | 大小嘅小 |
| `bm_ch_刀.mp3` | 廣東話 | 刀叉嘅刀 |
| `bm_ch_叉.mp3` | 廣東話 | 刀叉嘅叉 |
| `bm_ch_水.mp3` | 廣東話 | 飲水嘅水 |
| `bm_ch_手.mp3` | 廣東話 | 手仔嘅手 |
| `bm_ch_牛.mp3` | 廣東話 | 牛奶嘅牛 |
| `bm_ch_奶.mp3` | 廣東話 | 牛奶嘅奶 |
| `bm_ch_行.mp3` | 廣東話 | 行路嘅行 |
| `bm_ch_肉.mp3` | 廣東話 | 食肉嘅肉 |
| `bm_ch_走.mp3` | 廣東話 | 走路嘅走 |
| `bm_ch_坐.mp3` | 廣東話 | 坐低嘅坐 |
| `bm_ch_豆.mp3` | 廣東話 | 紅豆嘅豆 |
| `bm_ch_足.mp3` | 廣東話 | 足球嘅足 |
| `bm_ch_車.mp3` | 廣東話 | 汽車嘅車 |
| `bm_ch_弟.mp3` | 廣東話 | 弟弟嘅弟 |
| `bm_ch_果.mp3` | 廣東話 | 水果嘅果 |
| `bm_ch_杯.mp3` | 廣東話 | 水杯嘅杯 |
| `bm_ch_雨.mp3` | 廣東話 | 落雨嘅雨 |
| `bm_ch_空.mp3` | 廣東話 | 天空嘅空 |
| `bm_ch_妹.mp3` | 廣東話 | 妹妹嘅妹 |
| `bm_ch_爸.mp3` | 廣東話 | 爸爸嘅爸 |
| `bm_ch_風.mp3` | 廣東話 | 風扇嘅風 |
| `bm_ch_站.mp3` | 廣東話 | 巴士站嘅站 |
| `bm_ch_哥.mp3` | 廣東話 | 哥哥嘅哥 |
| `bm_ch_海.mp3` | 廣東話 | 大海嘅海 |
| `bm_ch_眼.mp3` | 廣東話 | 眼睛嘅眼 |
| `bm_ch_1.mp3` | 廣東話 | 一 |
| `bm_ch_2.mp3` | 廣東話 | 二 |
| `bm_ch_3.mp3` | 廣東話 | 三 |
| `bm_ch_4.mp3` | 廣東話 | 四 |
| `bm_ch_5.mp3` | 廣東話 | 五 |
| `bm_ch_6.mp3` | 廣東話 | 六 |
| `bm_ch_7.mp3` | 廣東話 | 七 |
| `bm_ch_8.mp3` | 廣東話 | 八 |
| `bm_ch_9.mp3` | 廣東話 | 九 |
| `bm_ch_10.mp3` | 廣東話 | 十 |
| `bm_ch_11.mp3` | 廣東話 | 十一 |
| `bm_ch_12.mp3` | 廣東話 | 十二 |
| `bm_ch_13.mp3` | 廣東話 | 十三 |
| `bm_ch_14.mp3` | 廣東話 | 十四 |
| `bm_ch_15.mp3` | 廣東話 | 十五 |
| `bm_ch_16.mp3` | 廣東話 | 十六 |
| `bm_ch_17.mp3` | 廣東話 | 十七 |
| `bm_ch_18.mp3` | 廣東話 | 十八 |
| `bm_ch_19.mp3` | 廣東話 | 十九 |
| `bm_ch_20.mp3` | 廣東話 | 二十 |

**光線訓練營：招式名**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `bm_m_beam.mp3` | 廣東話 | 光之光線！ |
| `bm_m_orb.mp3` | 廣東話 | 光球！ |
| `bm_m_disc.mp3` | 廣東話 | 光輪！ |
| `bm_m_cross.mp3` | 廣東話 | 十字光炮！ |
| `bm_m_star.mp3` | 廣東話 | 星星光鏢！ |
| `bm_m_spiral.mp3` | 廣東話 | 螺旋光線！ |
| `bm_m_twin.mp3` | 廣東話 | 分身光線！ |
| `bm_p_fire.mp3` | 廣東話 | 火焰球！ |
| `bm_p_wave.mp3` | 廣東話 | 力量波！ |
| `bm_p_pillar.mp3` | 廣東話 | 火山光柱！ |
| `bm_p_sun.mp3` | 廣東話 | 太陽光炮！ |
| `bm_p_fist.mp3` | 廣東話 | 巨人光拳！ |
| `bm_p_quake.mp3` | 廣東話 | 地震波！ |
| `bm_p_dragon.mp3` | 廣東話 | 火龍！ |
| `bm_s_ice.mp3` | 廣東話 | 冰凍光線！ |
| `bm_s_bolt.mp3` | 廣東話 | 閃電！ |
| `bm_s_wind.mp3` | 廣東話 | 旋風！ |
| `bm_s_rain.mp3` | 廣東話 | 流星雨！ |
| `bm_s_bubble.mp3` | 廣東話 | 泡泡彈！ |
| `bm_s_comet.mp3` | 廣東話 | 彗星衝擊！ |
| `bm_s_aurora.mp3` | 廣東話 | 極光幕！ |
| `bm_g_gold.mp3` | 廣東話 | 閃亮金光！ |

**光線訓練營：敵人出場 + 怪獸簿介紹**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `bm_n_rock.mp3` | 廣東話 | 石頭怪！ |
| `bm_n_cloud.mp3` | 廣東話 | 烏雲怪！ |
| `bm_n_ice.mp3` | 廣東話 | 冰塊怪！ |
| `bm_e_claw.mp3` | 廣東話 | 鉗鉗星人出現！ |
| `bm_n_claw.mp3` | 廣東話 | 鉗鉗星人，識變分身！ |
| `bm_e_robo.mp3` | 廣東話 | 鐵甲機械獸出現！ |
| `bm_n_robo.mp3` | 廣東話 | 鐵甲機械獸，有盾牌！ |
| `bm_e_slime.mp3` | 廣東話 | 啫喱怪出現！ |
| `bm_n_slime.mp3` | 廣東話 | 啫喱怪，有盾牌！ |
| `bm_e_horn.mp3` | 廣東話 | 角角龍出現！ |
| `bm_n_horn.mp3` | 廣東話 | 角角龍，識噴火球！ |
| `bm_e_octo.mp3` | 廣東話 | 墨墨章魚出現！ |
| `bm_n_octo.mp3` | 廣東話 | 墨墨章魚，識噴墨！ |
| `bm_e_fox.mp3` | 廣東話 | 閃閃狐出現！ |
| `bm_n_fox.mp3` | 廣東話 | 閃閃狐，識瞬間轉移！ |
| `bm_e_worm.mp3` | 廣東話 | 鑽地蟲出現！ |
| `bm_n_worm.mp3` | 廣東話 | 鑽地蟲，識鑽落地底！ |
| `bm_e_bubble.mp3` | 廣東話 | 泡泡怪出現！ |
| `bm_n_bubble.mp3` | 廣東話 | 泡泡怪，識吹泡泡！ |
| `bm_e_frost.mp3` | 廣東話 | 雪雪獸出現！ |
| `bm_n_frost.mp3` | 廣東話 | 雪雪獸，識凍住光之巨人！ |

**光線訓練營：互動反擊**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `bm_t_octo.mp3` | 廣東話 | 墨墨章魚噴墨呀！用手指抹乾淨！ |
| `bm_t_fox.mp3` | 廣東話 | 閃閃狐識瞬間轉移！佢喺邊度出現，就篤佢！ |
| `bm_t_worm.mp3` | 廣東話 | 鑽地蟲鑽咗落地底！邊度泥土郁郁下，就篤嗰度！ |
| `bm_t_bubble.mp3` | 廣東話 | 泡泡怪吹咗好多泡泡！篤爆晒啲泡泡！ |
| `bm_t_frost.mp3` | 廣東話 | 雪雪獸凍住咗光之巨人！快啲篤爛塊冰！ |
| `bm_t_done.mp3` | 廣東話 | 好叻！再發射一次！ |

**光線訓練營：旁白**

| 檔名 | 語言 | 要讀 |
|---|---|---|
| `bm_hi.mp3` | 廣東話 | 光之巨人 Luca，光線訓練開始！ |
| `bm_pick.mp3` | 廣東話 | 今日用邊個 Type 呀？ |
| `bm_type_multi.mp3` | 廣東話 | 複合型！ |
| `bm_type_power.mp3` | 廣東話 | 力量型！ |
| `bm_type_sky.mp3` | 廣東話 | 空中型！ |
| `bm_type_gold.mp3` | 廣東話 | 閃亮型！ |
| `bm_start.mp3` | 廣東話 | 由粒星星開始呀。 |
| `bm_dir.mp3` | 廣東話 | 方向調轉咗喎。由粒星星開始。 |
| `bm_again.mp3` | 廣東話 | 條光線歪咗少少，再嚟！ |
| `bm_slow.mp3` | 廣東話 | 慢慢畫，貼住條路。 |
| `bm_demo.mp3` | 廣東話 | 睇住，我畫一次。 |
| `bm_where.mp3` | 廣東話 | 睇下隔籬個字，呢一筆喺邊度？ |
| `bm_q_tl.mp3` | 廣東話 | 由左上嗰格開始。 |
| `bm_q_tr.mp3` | 廣東話 | 由右上嗰格開始。 |
| `bm_q_bl.mp3` | 廣東話 | 由左下嗰格開始。 |
| `bm_q_br.mp3` | 廣東話 | 由右下嗰格開始。 |
| `bm_q_mid.mp3` | 廣東話 | 由中間條線開始。 |
| `bm_daily.mp3` | 廣東話 | 今日第一個字，送多兩粒光！ |
| `bm_fire.mp3` | 廣東話 | 揀一招，發射！ |
| `bm_train.mp3` | 廣東話 | 三粒光！呢招練多咗一次！ |
| `bm_lvup.mp3` | 廣東話 | 招式升級！光線大咗喇！ |
| `bm_full.mp3` | 廣東話 | 光能儲滿喇！學識新招式！ |
| `bm_end.mp3` | 廣東話 | 今日訓練完成！ |
| `bm_bye.mp3` | 廣東話 | 聽日再嚟儲光能，學新招式。拜拜！ |
| `bm_book.mp3` | 廣東話 | 招式簿。撳一招睇下！ |
| `bm_locked.mp3` | 廣東話 | 呢招未學識。寫多啲字，儲光能！ |
| `bm_all.mp3` | 廣東話 | 所有招式都學識晒喇！你係最勁嘅光之巨人！ |
| `bm_idle.mp3` | 廣東話 | 用手指畫條光線啦。 |
| `bm_go_num.mp3` | 廣東話 | 今日寫數字！ |
| `bm_go_zi.mp3` | 廣東話 | 今日寫中文字！ |
| `bm_block.mp3` | 廣東話 | 佢有盾牌擋住！盾牌爛咗，再發射一次！ |
| `bm_clone.mp3` | 廣東話 | 佢變咗三隻！再發射一次，全部打晒！ |
| `bm_counter.mp3` | 廣東話 | 佢反擊呀！光之盾！擋住咗！ |
| `bm_goldwin.mp3` | 廣東話 | 閃亮金光，一招就贏！ |
| `bm_flyaway.mp3` | 廣東話 | 佢飛返太空喇！ |
| `bm_foebook.mp3` | 廣東話 | 怪獸簿。打贏三次，就會變好朋友！ |
| `bm_foe_new.mp3` | 廣東話 | 新怪獸入咗怪獸簿！ |
| `bm_foe_friend.mp3` | 廣東話 | 佢同你做咗好朋友！ |
| `bm_foe_locked.mp3` | 廣東話 | 仲未見過呢隻怪獸。寫多啲字，就會遇到！ |
| `bm_friend_hi.mp3` | 廣東話 | 佢係你嘅好朋友！ |
| `bm_write1.mp3` | 廣東話 | 由粒星星開始，跟住條路畫光線！ |
| `bm_good_1.mp3` | 廣東話 | 好直！ |
| `bm_done1.mp3` | 廣東話 | 寫完喇！一粒光！ |
| `bm_write2.mp3` | 廣東話 | 今次條路唔見咗。睇住隔籬個字，由星星開始畫！ |
| `bm_good_2.mp3` | 廣東話 | 好靚！ |
| `bm_done2.mp3` | 廣東話 | 兩粒光！ |
| `bm_again2.mp3` | 廣東話 | 再發射一次！ |
| `bm_write3.mp3` | 廣東話 | 今次冇星星喇。睇住隔籬個字，自己寫喺格仔入面！ |
| `bm_good_3.mp3` | 廣東話 | 貼到正！ |
| `bm_done3.mp3` | 廣東話 | 三粒光！寫得好靚！ |

## 技術備註
- **聲音 queue**：所有語音同一條 queue，一段播完先播下一段；廣東話同英文之間停 300ms（`voices.js` 嘅 `gapMs`）
- **錄音優先**：開機會 fetch `audio/<key>.mp3` 並用 Web Audio decode；冇檔或者 decode 失敗就用 Web Speech（`zh-HK` / `en-GB`）。app 只會攞 `audio/index.json` 列咗嘅檔（`node tools/audio-index.js` 生成），唔再逐個 key 試 —— 以前每次開 app 幾百個 404，撞過 GitHub Pages rate limit（2026-11-29）
- **解鎖**：▶ 掣嘅 tap 會同時 resume AudioContext、播一段無聲 buffer、講一句無聲 TTS
- **音效**：用 Web Audio 即場合成，好輕柔，唔使檔案
- **離線**：`sw.js` cache-first；install 嗰陣會 cache 晒核心檔同所有已存在嘅錄音
- **唔熄 mon**：遊戲中用 Screen Wake Lock
- **全螢幕**：用 Chrome 開嗰陣，撳 ▶ 會 request fullscreen；裝咗做 app 就本身係全螢幕
