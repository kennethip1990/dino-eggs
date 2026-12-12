/*
 * 赤洲化石獵人 第三關：竊蛋龍孵蛋（Oviraptor，概念 A 孵蛋照顧）
 * 學咩：個名意思係「偷蛋賊」，但其實係坐喺巢度幫自己啲蛋保暖嘅好爸爸媽媽。
 *   來源：第一隻竊蛋龍化石喺蛋巢上面發現，以為佢偷緊原角龍啲蛋；後來喺同款蛋
 *   入面搵到竊蛋龍類胚胎，證明係自己啲蛋，親鳥係好似雀鳥咁坐巢孵蛋
 *   （Norell et al. 1995；見 Smithsonian / National Dinosaur Museum）。
 *   簡化（4 歲）：巢得 3 隻蛋，圓形排；真實蛋巢蛋數唔止 3 隻，呢度唔講數字。
 *   餵食唔講明食咩（食性未有定論），結局係媽媽錫 BB，唔係餵某種食物。
 * 流程：故事 → 保暖（每隻蛋撳 3 下太陽，只加唔扣）→ 轉蛋（每隻 1 下）→
 *   聽聲（邊隻蛋篤篤聲就撳邊隻；第一下就啱 = 一粒星，撳錯只係輕輕提示，唔扣）→
 *   裂殼 → BB 出世 → 媽媽企起身錫 BB，自由玩一陣。
 * 共用 fossil.js 嘅鏡頭 / tween / 語音 / HTML 掣。所有 model 用 code 砌（原創）。
 * 測試：fossil.html?fast 跳過語音等候；&stage=warm 跳過故事；&stage=hatch 直去聽聲孵蛋。
 */
import { THREE, $, wait, FAST, V3, clamp, outBack, say, sayMin, cap, armIdle, disarmIdle, scene, cam, viewPos, camTo, tween, lam, UNIT_SPHERE, BOX,
  world, sea, dino, bus, addMark, setMat, slotMat, updaters, setTap, begin, stats, saveStats, tray } from './fossil.js';

const EGGS = {
  egg1: { name: '小黃', sub: '黃色蛋', tint: 0xf6d47c, spot: 0xe8a94c, css: '#f6d47c', pos: V3(-1.9, 0, 1.1) },
  egg2: { name: '小綠', sub: '綠色蛋', tint: 0xa8d88a, spot: 0x6fa850, css: '#a8d88a', pos: V3(1.9, 0, 1.1) },
  egg3: { name: '小橙', sub: '橙色蛋', tint: 0xf2a56b, spot: 0xd97b3f, css: '#f2a56b', pos: V3(0, 0, -2.0) },
};
const ORDER = ['egg1', 'egg2', 'egg3'];

function icon(id) {
  const e = EGGS[id];
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="56" rx="30" ry="40" fill="${e.css}" stroke="#8a6a4a" stroke-width="4"/><circle cx="40" cy="46" r="6" fill="${e.css}" stroke="#8a6a4a" stroke-width="2"/><circle cx="60" cy="66" r="5" fill="${e.css}" stroke="#8a6a4a" stroke-width="2"/><circle cx="56" cy="38" r="4" fill="${e.css}" stroke="#8a6a4a" stroke-width="2"/></svg>`;
}

const S = stats.eg || (stats.eg = { plays: 0, done: 0, first: {}, tries: {} });
const slots = {};
let stars = 0;
function drawStars() {
  const html = ORDER.map((_, i) => `<span class="${i < stars ? 'on' : ''}">⭐</span>`).join('');
  $('#fs-stars').innerHTML = html; $('#fs-end-stars').innerHTML = html;
}
function showCard(id) { $('#fs-card-art').innerHTML = icon(id); $('#fs-card-name').textContent = EGGS[id].name; $('#fs-card-sub').textContent = EGGS[id].sub + ' · 竊蛋龍 BB'; $('#fs-card').hidden = false; }

// ---------- 場景：沙地 + 圓形蛋巢 ----------
const nestSite = new THREE.Group();
nestSite.visible = false;
scene.add(nestSite);
{
  const ground = new THREE.Mesh(new THREE.CircleGeometry(160, 40).rotateX(-Math.PI / 2), lam(0xdfc49a));
  const patch = new THREE.Mesh(new THREE.CircleGeometry(10, 24).rotateX(-Math.PI / 2), lam(0xcfa06e));
  patch.position.y = 0.03;
  nestSite.add(ground, patch);
  for (const [x, z, r, h] of [[-42, -72, 16, 9], [38, -86, 22, 13], [82, -62, 12, 7], [-86, -56, 14, 10]]) {
    const mesa = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.75, r, h, 9), lam(0xc98a5a));
    mesa.position.set(x, h / 2, z);
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.76, r * 0.76, 0.8, 9), lam(0x86bd62));
    capTop.position.set(x, h + 0.3, z);
    nestSite.add(mesa, capTop);
  }
  for (const [x, z, s] of [[-9, -6, 1.3], [10, -8, 1.7], [-12, 3, 0.9], [12, 4, 1.1], [7, -13, 1.2]]) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), lam(0x9a5f4c));
    r.position.set(x, s * 0.5, z); r.scale.setScalar(s); r.rotation.set(x, z, s);
    nestSite.add(r);
  }
  // 蛋巢：樹枝圍成圓圈 + 軟軟嘅巢心
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.42, 8, 24).rotateX(Math.PI / 2), lam(0x8a5a3a));
  ring.position.y = 0.2; ring.scale.y = 0.6;
  nestSite.add(ring);
  const soft = new THREE.Mesh(new THREE.CircleGeometry(2.9, 24).rotateX(-Math.PI / 2), lam(0xe8c98f));
  soft.position.y = 0.06;
  nestSite.add(soft);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.3;
    const twig = new THREE.Mesh(BOX, lam(i % 2 ? 0x6f4526 : 0x9a6a42));
    twig.scale.set(1.1, 0.12, 0.12);
    twig.position.set(Math.cos(a) * 2.9, 0.42, Math.sin(a) * 2.9);
    twig.rotation.y = -a + 0.5;
    nestSite.add(twig);
  }
  for (const [x, z] of [[-5.5, 3.5], [5.8, 2.8], [0.5, -6.2]]) {
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.4, 6), lam(0x6fa850));
    tuft.position.set(x, 0.7, z);
    nestSite.add(tuft);
  }
}

// ---------- 竊蛋龍媽媽（原創：圓身 + 羽毛翼 + 頭冠 + 冇牙嘅喙） ----------
// parent 企喺巢中間，啲蛋圍住佢排成圓圈（坐巢嗰陣就係咁坐嘅）；企起身嗰陣只升 bodyG，腳留喺地下。
const parent = new THREE.Group();
const bodyG = new THREE.Group();
const headG = new THREE.Group();
parent.add(bodyG);
nestSite.add(parent);
const feather = lam(0x8a7a68, { flatShading: false });
const featherD = lam(0x6b5c4c, { flatShading: false });
const bellyM = lam(0xcbb894, { flatShading: false });
const beakM = lam(0xe8913a, { flatShading: false });
{
  const body = new THREE.Mesh(UNIT_SPHERE, feather);
  body.scale.set(1.5, 1.05, 1.85); body.position.set(0, 1.05, 0);
  const belly = new THREE.Mesh(UNIT_SPHERE, bellyM);
  belly.scale.set(1.15, 0.8, 1.4); belly.position.set(0, 0.85, 0.35);
  bodyG.add(body, belly);
  // 翼：扁扁哋，搭落嚟冚住啲蛋
  for (const s of [1, -1]) {
    const wing = new THREE.Mesh(UNIT_SPHERE, featherD);
    wing.scale.set(0.55, 0.3, 1.35); wing.position.set(s * 1.35, 1.15, 0.1); wing.rotation.z = s * 0.4;
    bodyG.add(wing);
    for (let i = 0; i < 3; i++) {
      const tip = new THREE.Mesh(UNIT_SPHERE, featherD);
      tip.scale.set(0.16, 0.1, 0.5); tip.position.set(s * 1.55, 0.95 - i * 0.12, -0.7 - i * 0.25);
      bodyG.add(tip);
    }
  }
  // 尾巴：向後攤開嘅羽毛扇
  for (let i = -1; i <= 1; i++) {
    const tail = new THREE.Mesh(UNIT_SPHERE, featherD);
    tail.scale.set(0.4, 0.14, 1.1); tail.position.set(i * 0.45, 0.95, -1.95); tail.rotation.y = i * 0.35;
    bodyG.add(tail);
  }
  // 頭 + 頭冠 + 喙 + 眼
  headG.position.set(0, 2.25, 1.15);
  const head = new THREE.Mesh(UNIT_SPHERE, feather);
  head.scale.set(0.62, 0.55, 0.6);
  const crest = new THREE.Mesh(UNIT_SPHERE, featherD);
  crest.scale.set(0.34, 0.2, 0.55); crest.position.set(0, 0.48, -0.05);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.75, 8).rotateX(Math.PI / 2), beakM);
  beak.position.set(0, -0.08, 0.75);
  headG.add(head, crest, beak);
  for (const s of [1, -1]) {
    const eye = new THREE.Mesh(UNIT_SPHERE, new THREE.MeshBasicMaterial({ color: 0xffffff }));
    eye.scale.setScalar(0.14); eye.position.set(0.2, 0.12, s * 0.48);
    const pup = new THREE.Mesh(UNIT_SPHERE, new THREE.MeshBasicMaterial({ color: 0x222222 }));
    pup.scale.setScalar(0.08); pup.position.set(0.26, 0.12, s * 0.58);
    headG.add(eye, pup);
  }
  bodyG.add(headG);
  // 腳（唔跟 bodyG 一齊升）
  for (const s of [1, -1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.7, 6), beakM);
    leg.position.set(s * 0.55, 0.35, 0.6);
    const foot = new THREE.Mesh(UNIT_SPHERE, beakM);
    foot.scale.set(0.3, 0.1, 0.45); foot.position.set(s * 0.55, 0.08, 0.75);
    parent.add(leg, foot);
  }
}

// ---------- 3 隻蛋（長長哋）+ BB（收埋喺蛋入面） ----------
const eggs = {};
const WARM = new THREE.Color(0xff9a3c);
for (const id of ORDER) {
  const e = EGGS[id];
  const g = new THREE.Group();
  g.position.copy(e.pos);
  g.rotation.z = id === 'egg1' ? 0.08 : id === 'egg2' ? -0.08 : 0;
  const mat = lam(e.tint, { flatShading: false });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat);
  mesh.scale.set(0.62, 0.95, 0.62); mesh.position.y = 0.75;
  g.add(mesh);
  for (const [x, y, z] of [[-0.3, 0.95, 0.5], [0.32, 0.55, 0.48], [0, 1.25, 0.35]]) {
    const sp = new THREE.Mesh(UNIT_SPHERE, lam(e.spot, { flatShading: false }));
    sp.scale.setScalar(0.09); sp.position.set(x, y, z);
    g.add(sp);
  }
  // 裂紋（裂殼嗰陣先見到）
  const crack = new THREE.Group();
  for (const [y, rz] of [[1.15, 0.5], [0.95, -0.4]]) {
    const c = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: 0x5a3a22 }));
    c.scale.set(0.5, 0.04, 0.04); c.position.set(0, y, 0.58); c.rotation.z = rz;
    crack.add(c);
  }
  crack.visible = false;
  g.add(crack);
  nestSite.add(g);
  // BB：同隻蛋同色，縮埋等出世
  const bb = new THREE.Group();
  bb.position.set(e.pos.x, 0, e.pos.z);
  const bMat = lam(e.tint, { flatShading: false });
  const bBody = new THREE.Mesh(UNIT_SPHERE, bMat);
  bBody.scale.set(0.42, 0.36, 0.5); bBody.position.y = 0.4;
  const bHead = new THREE.Mesh(UNIT_SPHERE, bMat);
  bHead.scale.setScalar(0.3); bHead.position.set(0, 0.78, 0.18);
  const bBeak = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 6).rotateX(Math.PI / 2), beakM);
  bBeak.position.set(0, 0.74, 0.48);
  bb.add(bBody, bHead, bBeak);
  for (const s of [1, -1]) {
    const eye = new THREE.Mesh(UNIT_SPHERE, new THREE.MeshBasicMaterial({ color: 0x222222 }));
    eye.scale.setScalar(0.06); eye.position.set(0.1, 0.84, s * 0.24 + 0.18);
    const wing = new THREE.Mesh(UNIT_SPHERE, featherD);
    wing.scale.set(0.12, 0.2, 0.3); wing.position.set(s * 0.42, 0.45, 0);
    bb.add(eye, wing);
  }
  bb.scale.setScalar(0.001);
  nestSite.add(bb);
  eggs[id] = { ...e, g, mesh, mat, crack, bb, warm: 0, spin: 0, base: e.pos.clone(), hatched: false };
}
const eggTop = (id) => eggs[id].base.clone().setY(1.6);

// ---------- 動畫：篤篤聲嗰隻蛋震一震；出世之後媽媽點頭、BB 彈下彈下 ----------
const st = { knock: null, alive: false };
updaters.push((dt, time) => {
  if (!nestSite.visible) return;
  if (st.knock) {
    const g = eggs[st.knock].g;
    g.position.x = eggs[st.knock].base.x + Math.sin(time * 14) * 0.06;
    g.rotation.z = Math.sin(time * 14) * 0.05;
  }
  if (st.alive) {
    headG.rotation.x = Math.sin(time * 1.4) * 0.12;
    for (const id of ORDER) {
      const bb = eggs[id].bb;
      if (eggs[id].hatched) bb.position.y = Math.abs(Math.sin(time * 2 + id.charCodeAt(3))) * 0.15 + (eggs[id].hop || 0);
    }
  }
});

const KV = {
  nest:  () => ({ look: V3(0, 1.1, 0), dir: V3(0, 0.35, 0.9), h: 13, v: 9 }),
  egg:   (p) => ({ look: V3(p.x, 0.9, p.z), dir: V3(0.15, 0.55, 0.8), h: 7, v: 6 }),
  end:   () => ({ look: V3(0, 1.6, 0), dir: V3(0, 0.3, 0.9), h: 16, v: 10 }),
};

// ---------- 0. 故事 ----------
async function storyPhase() {
  await say(['fs_egg_hi', { pause: 250 }]);
  await sayMin(['fs_egg_name', { pause: 300 }], 2600);
  await sayMin(['fs_egg_nest', { pause: 200 }], 2000);
}

// ---------- 1. 保暖：每隻蛋撳 3 下太陽，只加唔扣 ----------
async function warmPhase() {
  await say(['fs_egg_warm', { pause: 250 }]);
  for (const id of ORDER) {
    const e = eggs[id];
    slots[id].classList.add('ask');
    await camTo(KV.egg(e.base), 1200);
    let done;
    const p = new Promise((r) => { done = r; });
    let lock = false;
    const m = addMark('dig', '☀️', () => eggTop(id), async () => {
      if (lock) return;
      lock = true;
      Sound.sfx.pop();
      e.warm++;
      e.mat.color.lerp(WARM, 0.34);
      tween(180, (k) => { e.g.scale.setScalar(1 + 0.15 * Math.sin(k * Math.PI)); });
      if (e.warm >= 3) {
        m.el.remove();
        slots[id].classList.remove('ask'); slots[id].classList.add('got');
        disarmIdle();
        Sound.sfx.hatch();
        await sayMin(['fs_egg_warm_one', { pause: 150 }], 700);
        done();
      } else {
        lock = false;
      }
    });
    m.el.hidden = false;
    armIdle(() => say(['fs_egg_warm']));
    await p;
    disarmIdle();
  }
  await say(['fs_egg_warm_done', { pause: 250 }]);
}

// ---------- 2. 轉蛋：每隻輕輕轉一下 ----------
async function turnPhase() {
  await say(['fs_egg_turn', { pause: 250 }]);
  for (const id of ORDER) {
    const e = eggs[id];
    slots[id].classList.add('ask');
    await camTo(KV.egg(e.base), 1100);
    let done;
    const p = new Promise((r) => { done = r; });
    let lock = false;
    const m = addMark('dig', '🔄', () => eggTop(id), async () => {
      if (lock) return;
      lock = true;
      Sound.sfx.pop();
      const from = e.spin;
      await tween(450, (k) => { e.mesh.rotation.y = from + Math.PI * k; });
      e.spin = from + Math.PI;
      m.el.remove();
      slots[id].classList.remove('ask'); slots[id].classList.add('used');
      disarmIdle();
      done();
    });
    m.el.hidden = false;
    armIdle(() => say(['fs_egg_turn']));
    await p;
    disarmIdle();
  }
  await say(['fs_egg_turn_done', { pause: 250 }]);
}

// ---------- 3. 聽聲 + 裂殼 + 出世 ----------
function knockSfx() { Sound.sfx.click(); setTimeout(() => Sound.sfx.click(), 260); }

async function hatchOne(id) {
  const e = eggs[id];
  e.crack.visible = true;
  await camTo(KV.egg(e.base), 1100);
  let done;
  const p = new Promise((r) => { done = r; });
  let lock = false;
  const m = addMark('dig', '🐣', () => eggTop(id), async () => {
    if (lock) return;
    lock = true;
    m.el.remove();
    disarmIdle();
    Sound.sfx.hatch();
    await tween(500, (k) => {
      e.g.scale.setScalar(Math.max(0.001, 1 - k));
      e.bb.scale.setScalar(Math.max(0.001, k));
    }, outBack);
    e.g.visible = false;
    e.hatched = true;
    showCard(id);
    await sayMin(['fs_egg_hatch', { pause: 200 }], 1200);
    $('#fs-card').hidden = true;
    done();
  });
  m.el.hidden = false;
  await say(['fs_egg_crack', { pause: 200 }]);
  armIdle(() => say(['fs_egg_crack']));
  await p;
  disarmIdle();
}

async function hatchPhase() {
  await say(['fs_egg_listen', { pause: 250 }]);
  await camTo(KV.nest(), 1300);
  const left = new Set(ORDER);
  const queue = ORDER.slice().sort(() => Math.random() - 0.5);
  for (const id of queue) {
    st.knock = id;
    knockSfx();
    let firstTry = true, wrongs = 0, lock = false, done;
    const p = new Promise((r) => { done = r; });
    const ms = {};
    for (const k of left) {
      ms[k] = addMark('dig', '🥚', () => eggTop(k), async (m) => {
        if (lock) return;
        S.tries[k] = (S.tries[k] || 0) + 1;
        if (k === id) {
          lock = true; disarmIdle(); Sound.clear();
          Sound.sfx.hatch();
          for (const k2 of left) ms[k2].el.hidden = true;
          if (firstTry) { stars++; S.first[id] = (S.first[id] || 0) + 1; drawStars(); }
          saveStats();
          st.knock = null;
          const g = eggs[id].g;
          g.position.x = eggs[id].base.x; g.rotation.z = 0;
          await sayMin([{ pause: 150 }, firstTry ? 'praise_1' : 'fs_yes', { pause: 250 }], 900);
          done();
        } else {
          lock = true; firstTry = false; wrongs++;
          Sound.sfx.soft(); Sound.clear();
          m.el.classList.add('no');
          if (wrongs >= 2) for (const k2 of left) if (k2 !== id) ms[k2].el.classList.add('no');
          await say([{ pause: 150 }, 'fs_egg_wrong', { pause: 200 }]);
          lock = false;
        }
      });
      ms[k].el.hidden = false;
    }
    armIdle(() => { knockSfx(); say(['fs_egg_listen']); });
    await p;
    disarmIdle();
    for (const k of left) ms[k].el.remove();
    await hatchOne(id);
    left.delete(id);
    slots[id].classList.remove('ask'); slots[id].classList.add('used');
  }
  st.knock = null;
}

// ---------- 4. 媽媽企起身錫 BB，自由玩一陣 ----------
async function endPhase() {
  await say(['fs_egg_all', { pause: 250 }]);
  Sound.sfx.whoosh();
  await camTo(KV.end(), 1600);
  await tween(900, (k) => { bodyG.position.y = 0.85 * k; bodyG.rotation.x = -0.1 * k; }, outBack);
  const home = [V3(-1.2, 0, 2.3), V3(0, 0, 2.7), V3(1.2, 0, 2.3)];
  ORDER.forEach((id, i) => {
    const bb = eggs[id].bb, from = bb.position.clone();
    tween(800, (k) => {
      bb.position.lerpVectors(from, home[i], k);
      bb.position.y = Math.sin(k * Math.PI) * 0.6;
    });
  });
  await wait(FAST ? 60 : 900);
  st.alive = true;
  say(['fs_egg_play']);
  setTap(() => {
    const id = ORDER[Math.floor(Math.random() * ORDER.length)];
    const bb = eggs[id].bb;
    Sound.sfx.pop();
    tween(350, (k) => { eggs[id].hop = Math.sin(k * Math.PI) * 0.7; }).then(() => { eggs[id].hop = 0; });
  });
  await wait(FAST ? 600 : 12000);
  setTap(null);
  st.alive = false;
  S.done++; saveStats();
  await say(['fs_egg_end', { pause: 300 }, 'fs_egg_bye']);
  cap.textContent = '';
  $('#fs-end').hidden = false;
}

async function run() {
  $('#fs-start').hidden = true; $('#fs-start').style.display = 'none';
  $('#fs-hud').hidden = false; $('#fs-skip').hidden = true;
  S.plays++; saveStats();
  world.visible = false; sea.visible = false; dino.g.visible = false; bus.visible = false;
  nestSite.visible = true;
  tray.innerHTML = '';
  for (const id of ORDER) { const d = document.createElement('div'); d.className = 'fs-slot'; d.innerHTML = icon(id); tray.appendChild(d); slots[id] = d; }
  drawStars();
  cam.view = KV.nest(); cam.pos.copy(viewPos(cam.view)); cam.look.copy(cam.view.look);
  const stage = new URLSearchParams(location.search).get('stage');
  if (stage !== 'warm' && stage !== 'hatch') await storyPhase();
  if (stage !== 'hatch') { await warmPhase(); await turnPhase(); }
  else for (const id of ORDER) { eggs[id].warm = 3; eggs[id].mat.color.lerp(WARM, 0.8); slots[id].classList.add('got'); }
  await hatchPhase();
  await endPhase();
}
$('#fs-go3').addEventListener('click', () => begin(run));
window.__egg = { eggs, parent, bodyG, headG, S, st, nestSite };

