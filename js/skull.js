/*
 * 赤洲化石獵人 第二關：暴龍頭骨（徐氏亞洲暴龍 Asiatyrannus xui，江西贛州）
 * 跟展覽嗰個櫃：1. 石頭入面嘅化石 → 2. 頭骨復原 → 3. 有肉嘅頭。
 * 流程：鑿開紅石（每兩舊石出一件）→ 4 件放返入頭骨（第一下就啱 = 一粒星，只加唔扣）→ 生肉活返 → 尖牙食肉定食菜 → 餵肉 / 撳頭嗌。
 * 共用 fossil.js 嘅鏡頭 / tween / 語音 / HTML 掣。所有 model 用 code 砌（原創）。
 */
import { THREE, $, wait, FAST, V3, clamp, outBack, say, sayMin, cap, armIdle, disarmIdle, scene, cam, viewPos, camTo, tween, lam, UNIT_SPHERE, BOX,
  world, sea, dino, bus, addMark, setMat, slotMat, updaters, setTap, begin, stats, saveStats, tray } from './fossil.js';

const PARTS = {
  skull: { name: '頭殼',   sub: '頭顱 Cranium',     slot: V3(-1.9, 5.45, 1.0) },
  snout: { name: '嘴巴骨', sub: '上頜 Upper jaw',   slot: V3(1.2, 5.75, 0.8) },
  jaw:   { name: '下巴骨', sub: '下頜 Lower jaw',   slot: V3(0.5, 3.0, 0.8) },
  teeth: { name: '尖牙',   sub: '牙齒 Teeth',       slot: V3(1.75, 4.25, 0.7) }
};
const ORDER = ['skull', 'snout', 'jaw', 'teeth'];

function icon(t) {
  const o = 'fill="#e2b08c" stroke="#8a5a3a" stroke-width="3" stroke-linejoin="round"', h = 'fill="#8a5a3a"';
  const body = {
    skull: `<path ${o} d="M12 72 16 28Q44 10 82 22l4 54-30-10-22 8z"/><ellipse ${h} cx="56" cy="44" rx="11" ry="14"/><ellipse ${h} cx="29" cy="50" rx="6" ry="12"/>`,
    snout: `<path ${o} d="M8 22Q50 12 78 34l14 22-2 18L8 64z"/><ellipse ${h} cx="34" cy="43" rx="15" ry="11"/><ellipse ${h} cx="75" cy="50" rx="7" ry="4"/>`,
    jaw:   `<path ${o} d="M6 44 20 36l70 6 4 10-10 12-44 8-26-4L4 54z"/><ellipse ${h} cx="34" cy="56" rx="10" ry="4"/>`,
    teeth: `<path fill="#fff4dc" stroke="#8a5a3a" stroke-width="3" stroke-linejoin="round" d="M6 26h18l-9 44zM28 26h18l-9 54zM52 26h18l-9 54zM76 26h18l-9 40z"/>`
  }[t];
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const S = stats.sk || (stats.sk = { plays: 0, done: 0, first: {}, tries: {} });

// ---------- 場景：紅色石頭地 ----------
const site = new THREE.Group();
site.visible = false;
scene.add(site);
{
  const ground = new THREE.Mesh(new THREE.CircleGeometry(160, 40).rotateX(-Math.PI / 2), lam(0xd9a273));
  const patch = new THREE.Mesh(new THREE.CircleGeometry(9, 24).rotateX(-Math.PI / 2), lam(0xc98058));
  patch.position.y = 0.03;
  site.add(ground, patch);
  for (const [x, z, r, h] of [[-40, -70, 16, 9], [35, -85, 22, 13], [80, -60, 12, 7], [-85, -55, 14, 10], [5, -120, 26, 11]]) {
    const mesa = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.75, r, h, 9), lam(0xb5533c));
    mesa.position.set(x, h / 2, z);
    const cap2 = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.76, r * 0.76, 0.8, 9), lam(0x86bd62));
    cap2.position.set(x, h + 0.3, z);
    site.add(mesa, cap2);
  }
  for (const [x, z, s] of [[-9, -6, 1.3], [10, -8, 1.7], [-12, 3, 0.9], [12, 4, 1.1], [7, -13, 1.2]]) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), lam(0x9a5f4c));
    r.position.set(x, s * 0.5, z); r.scale.setScalar(s); r.rotation.set(x, z, s);
    site.add(r);
  }
}
// 展覽嗰種黑色座
const stand = new THREE.Group();
{
  const dark = lam(0x2b2b30);
  const base = new THREE.Mesh(BOX, dark); base.scale.set(5.5, 0.3, 3); base.position.set(-1.2, 0.15, 0);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 5, 8), dark); pole.position.set(-3.35, 2.5, 0);
  const arm = new THREE.Mesh(BOX, dark); arm.scale.set(0.6, 0.14, 0.14); arm.position.set(-3.1, 4.95, 0);
  stand.add(base, pole, arm);
  stand.scale.setScalar(0.001); stand.visible = false;
  site.add(stand);
}

// ---------- 頭骨：側面輪廓（有窿）extrude 做左右兩塊，再用橫樑連埋 ----------
const fz = (x) => (x < -0.6 ? 1 : 1 - 0.5 * (x + 0.6) / 3.65); // 嘴尖窄啲
function taper(g, dx, zOff) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, (p.getZ(i) + (zOff || 0)) * fz(p.getX(i) + (dx || 0)));
  g.computeVertexNormals();
  return g;
}
function plateGeo(pts, holes, depth, bevel) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  for (const [cx, cy, rx, ry] of holes || []) { const h = new THREE.Path(); h.absellipse(cx, cy, rx, ry, 0, Math.PI * 2, true); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: !!bevel, bevelThickness: bevel || 0, bevelSize: bevel || 0, bevelSegments: 2, curveSegments: 12 });
  g.translate(0, 0, -depth / 2);
  return g;
}
const boneK = lam(0xd8a27e), toothMat = lam(0xfff4dc);
const H = V3(-2.6, 0.2, 0); // 下巴較位
const head = new THREE.Group(); // origin = 頭骨底中間
const jawG = new THREE.Group();
jawG.position.copy(H);
head.add(jawG);
const T = { skull: [], snout: [], jaw: [], teeth: [] };
const put = (id, m, parent) => { T[id].push(m); (parent || head).add(m); return m; };
function sides(id, pts, holes, half, parent, dx) {
  for (const s of [1, -1]) put(id, new THREE.Mesh(taper(plateGeo(pts, holes, 0.16), dx, s * half), boneK), parent);
}
function bar(id, x0, y0, x1, y1, width, parent, dx) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const g = new THREE.BoxGeometry(len, 0.15, width, 4, 1, 1);
  g.rotateZ(Math.atan2(y1 - y0, x1 - x0)).translate((x0 + x1) / 2, (y0 + y1) / 2, 0);
  put(id, new THREE.Mesh(taper(g, dx), boneK), parent);
}
const botY = (x) => (x < -1.9 ? 0.25 - (x + 3) / 1.1 * 0.25 : x < -0.6 ? (x + 1.9) / 1.3 * 0.3 : 0.3 + (x + 0.6) / 3.55 * 0.25);
sides('skull', [[-3.0, 0.25], [-1.9, 0], [-0.6, 0.3], [-0.6, 2.61], [-1.6, 2.75], [-2.9, 2.3]], [[-1.45, 1.65, 0.45, 0.62], [-2.4, 1.15, 0.28, 0.6]], 0.9);
bar('skull', -2.9, 2.3, -1.6, 2.75, 1.9); bar('skull', -1.6, 2.75, -0.6, 2.61, 1.9); bar('skull', -3.0, 0.25, -2.9, 2.3, 1.9);
sides('snout', [[-0.6, 0.3], [2.95, 0.55], [3.05, 1.25], [2.3, 1.95], [0.5, 2.45], [-0.6, 2.61]], [[0.35, 1.35, 0.62, 0.5], [2.25, 1.4, 0.32, 0.18]], 0.9);
bar('snout', -0.6, 2.61, 0.5, 2.45, 1.9); bar('snout', 0.5, 2.45, 2.3, 1.95, 1.9); bar('snout', 2.3, 1.95, 3.05, 1.25, 1.9); bar('snout', 3.05, 1.25, 2.95, 0.55, 1.9);
const jl = (pts) => pts.map(([x, y]) => [x - H.x, y - H.y]);
const JAW = [[-3.0, 0.05], [-2.5, 0.3], [-0.8, 0.12], [2.7, 0.3], [2.85, 0], [2.5, -0.45], [-0.4, -0.8], [-2.2, -0.7], [-3.05, -0.25]];
sides('jaw', jl(JAW), [[-1.3 - H.x, -0.3 - H.y, 0.4, 0.14]], 0.76, jawG, H.x);
bar('jaw', 2.8 - H.x, 0.25 - H.y, 2.6 - H.x, -0.4 - H.y, 1.6, jawG, H.x);
bar('jaw', -2.9 - H.x, -0.5 - H.y, -2.9 - H.x, 0.1 - H.y, 1.6, jawG, H.x);
for (let i = 0; i < 9; i++) { // 上排牙
  const x = -0.2 + i * 0.36, L = 0.34 + 0.3 * Math.sin(Math.PI * (i + 1.5) / 10);
  for (const s of [1, -1]) {
    const c = put('teeth', new THREE.Mesh(new THREE.ConeGeometry(0.11, L, 5), toothMat));
    c.rotation.x = Math.PI; c.position.set(x, botY(x) - L / 2 + 0.06, s * 0.9 * fz(x));
  }
}
for (let i = 0; i < 7; i++) { // 下排牙（跟下巴郁）
  const x = 0.35 + i * 0.34, L = 0.26 + 0.14 * Math.sin(Math.PI * (i + 1) / 8), y = 0.12 + (x + 0.8) / 3.5 * 0.18;
  for (const s of [1, -1]) {
    const c = put('teeth', new THREE.Mesh(new THREE.ConeGeometry(0.09, L, 5), toothMat), jawG);
    c.position.set(x - H.x, y - H.y + L / 2 - 0.05, s * 0.72 * fz(x));
  }
}
const paint = (id, mat) => { for (const m of T[id]) m.material = id === 'teeth' && mat === boneK ? toothMat : mat; };
const show = (id, on) => { for (const m of T[id]) m.visible = on; };

// ---------- 有肉版 ----------
const skin = lam(0x8f7a4c, { flatShading: false }), skinD = lam(0x5e4f33, { flatShading: false }), skinL = lam(0xcdb98a, { flatShading: false });
const flesh = new THREE.Group(), fleshJaw = new THREE.Group();
head.add(flesh); jawG.add(fleshJaw);
{
  const up = new THREE.Mesh(taper(plateGeo([[-3.0, 0.42], [-1.9, 0.2], [-0.6, 0.47], [2.9, 0.72], [3.0, 1.25], [2.3, 1.9], [0.5, 2.4], [-1.6, 2.7], [-2.85, 2.25]], null, 1.7, 0.16)), skin);
  flesh.add(up);
  const neck = new THREE.Mesh(UNIT_SPHERE, skin); neck.scale.set(1.5, 1.55, 1.0); neck.position.set(-3.4, 0.9, 0);
  flesh.add(neck);
  for (const [x, y] of [[-2.3, 2.55], [-0.9, 2.7], [0.5, 2.45], [1.7, 2.12]]) { const st = new THREE.Mesh(UNIT_SPHERE, skinD); st.scale.set(0.2, 0.2, 0.92 * fz(x)); st.position.set(x, y, 0); flesh.add(st); }
  for (const s of [1, -1]) {
    const eye = new THREE.Mesh(UNIT_SPHERE, new THREE.MeshBasicMaterial({ color: 0xffe9a0 })); eye.scale.setScalar(0.27); eye.position.set(-1.4, 1.8, s * 0.9);
    const pup = new THREE.Mesh(UNIT_SPHERE, new THREE.MeshBasicMaterial({ color: 0x1c1c1c })); pup.scale.set(0.12, 0.17, 0.12); pup.position.set(-1.33, 1.8, s * 1.1);
    const brow = new THREE.Mesh(UNIT_SPHERE, skinD); brow.scale.set(0.62, 0.17, 0.3); brow.position.set(-1.35, 2.22, s * 0.86); brow.rotation.z = -0.15;
    const nos = new THREE.Mesh(UNIT_SPHERE, skinD); nos.scale.setScalar(0.1); nos.position.set(2.45, 1.5, s * (0.9 * fz(2.45) + 0.1));
    flesh.add(eye, pup, brow, nos);
  }
  const lo = new THREE.Mesh(taper(plateGeo(jl([[-2.9, 0.0], [-2.5, 0.12], [-0.8, -0.05], [2.6, 0.12], [2.7, 0], [2.4, -0.32], [-0.4, -0.65], [-2.2, -0.55], [-2.9, -0.2]]), null, 1.36, 0.15), H.x), skinL);
  const tongue = new THREE.Mesh(UNIT_SPHERE, lam(0xe2667a, { flatShading: false })); tongue.scale.set(1.5, 0.12, 0.36); tongue.position.set(0.9 - H.x, 0.17 - H.y, 0);
  fleshJaw.add(lo, tongue);
}
flesh.visible = false; fleshJaw.visible = false;
head.visible = false;
site.add(head);

// 石頭堆（入面係頭骨化石）
const rocks = [];
{
  const m1 = lam(0xb5533c), m2 = lam(0x9a4632);
  for (const [x, y, z, s] of [[0, 2.1, 0, 1.25], [-1.5, 1.7, 0.3, 1.2], [1.5, 1.7, 0.2, 1.2], [-2.3, 0.7, 0.5, 1.15], [2.3, 0.7, 0.4, 1.15], [-0.8, 0.8, 1.3, 1.2], [0.9, 0.8, 1.3, 1.2], [0, 0.9, -1.2, 1.4]]) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), rocks.length % 2 ? m2 : m1);
    r.position.set(x, y, z); r.scale.setScalar(s); r.rotation.set(x * 2, y * 3, z);
    r.userData.home = r.position.clone(); r.userData.s = s;
    site.add(r); rocks.push(r);
  }
}
const meat = new THREE.Group();
{
  const a = new THREE.Mesh(UNIT_SPHERE, lam(0xc44a3a, { flatShading: false })); a.scale.set(0.5, 0.36, 0.3);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.7, 6).rotateZ(Math.PI / 2), lam(0xfff4dc)); b.position.x = -0.55;
  meat.add(a, b); meat.visible = false;
  site.add(meat);
}

// ---------- 動作 ----------
const st = { open: 0, tilt: 0, shake: 0, alive: false };
updaters.push((dt, time) => {
  if (!site.visible) return;
  jawG.rotation.z = -(st.open + (st.alive ? 0.05 + Math.sin(time * 1.6) * 0.03 : 0));
  head.rotation.z = st.tilt * 0.16;
  if (st.alive) head.rotation.y = st.shake + Math.sin(time * 0.7) * 0.12;
});
let busy = false;
async function roar() {
  if (busy) return;
  busy = true;
  Sound.sfx.roar();
  await tween(350, (k) => { st.open = 0.62 * k; st.tilt = k; });
  await wait(FAST ? 20 : 500);
  await tween(450, (k) => { st.open = 0.62 * (1 - k); st.tilt = 1 - k; });
  busy = false;
}
async function chomp(from) {
  if (busy) return;
  busy = true;
  meat.position.copy(from); meat.visible = true; meat.scale.setScalar(1);
  const to = V3(1.6, 4.25, 0);
  tween(260, (k) => { st.open = 0.55 * k; });
  await tween(420, (k) => { meat.position.lerpVectors(from, to, k); meat.position.y += Math.sin(k * Math.PI) * 0.8; });
  for (let i = 0; i < 3; i++) {
    Sound.sfx.thump();
    await tween(130, (k) => { st.open = 0.55 * (1 - k); meat.scale.setScalar(Math.max(0.001, 1 - (i + k) / 3)); });
    if (i < 2) await tween(150, (k) => { st.open = 0.45 * k; });
  }
  meat.visible = false; st.open = 0;
  busy = false;
}
async function shake() {
  if (busy) return;
  busy = true;
  await tween(900, (k) => { st.shake = Math.sin(k * Math.PI * 4) * 0.35 * (1 - k); }, (k) => k);
  st.shake = 0;
  busy = false;
}

const KV = {
  rock:  () => ({ look: V3(0, 1.5, 0), dir: V3(0.15, 0.5, 0.85), h: 13, v: 9 }),
  build: () => ({ look: V3(0, 4.6, 0), dir: V3(0, 0.03, 1), h: 9.6, v: 7.6 }),
  alive: () => ({ look: V3(0.9, 4.4, 0), dir: V3(0.42, 0.1, 0.9), h: 13.5, v: 8.6 })
};
const slots = {};
let stars = 0;
function drawStars() {
  const html = ORDER.map((_, i) => `<span class="${i < stars ? 'on' : ''}">⭐</span>`).join('');
  $('#fs-stars').innerHTML = html; $('#fs-end-stars').innerHTML = html;
}
function showCard(id) { $('#fs-card-art').innerHTML = icon(id); $('#fs-card-name').textContent = PARTS[id].name; $('#fs-card-sub').textContent = PARTS[id].sub; $('#fs-card').hidden = false; }

// ---------- 1. 鑿石 ----------
async function digPhase() {
  await say(['fs_k_hi', { pause: 250 }]);
  say(['fs_k_rock']);
  armIdle(() => say(['fs_k_rock']), 10000);
  let left = rocks.length, lock = false, found = 0;
  await new Promise((done) => {
    setTap(async () => {
      if (lock || !left) return;
      const r = rocks[rocks.length - left];
      left--;
      Sound.sfx.thump();
      const dir = V3(r.userData.home.x || 0.3, 0, r.userData.home.z || 0.8).normalize(), s = r.userData.s;
      tween(520, (k) => { r.position.set(r.userData.home.x + dir.x * 7 * k, r.userData.home.y + Math.sin(k * Math.PI) * 3, r.userData.home.z + dir.z * 7 * k); r.rotation.x += 0.2; r.scale.setScalar(Math.max(0.001, s * (1 - k))); }, (k) => k);
      if (left % 2) return;
      // 每兩舊石出一件
      lock = true; disarmIdle(); Sound.clear();
      const id = ORDER[found++];
      show(id, true); paint(id, boneK);
      Sound.sfx.hatch();
      showCard(id);
      slots[id].classList.add('got');
      await sayMin(['fs_got', { pause: 150 }, 'fs_b_' + id, { pause: 400 }], 1700);
      $('#fs-card').hidden = true;
      if (!left) { setTap(null); done(); return; }
      lock = false;
      armIdle(() => say(['fs_k_rock']), 10000);
    });
  });
  disarmIdle();
}

// ---------- 2. 砌頭骨 ----------
async function buildPhase() {
  await say(['fs_k_all', { pause: 250 }]);
  for (const id of ORDER) { show(id, true); paint(id, slotMat); }
  stand.visible = true;
  Sound.sfx.whoosh();
  camTo(KV.build(), 1600);
  tween(800, (k) => stand.scale.setScalar(Math.max(0.001, k)), outBack);
  const p0 = head.position.clone(), s0 = head.scale.x, rx0 = head.rotation.x;
  await tween(1300, (k) => { head.position.lerpVectors(p0, V3(0, 4, 0), k); head.scale.setScalar(s0 + (1 - s0) * k); head.rotation.x = rx0 * (1 - k); st.open = 0.22 * k; });
  await sayMin(['fs_k_ghost', { pause: 300 }], 2200);

  const left = new Set(ORDER), ms = {};
  let ask = null, lock = true, firstTry = true, wrongs = 0, next = null;
  for (const id of ORDER) {
    ms[id] = addMark('slot', '', () => PARTS[id].slot, async (m) => {
      if (lock || !ask) return;
      S.tries[ask] = (S.tries[ask] || 0) + 1;
      if (id === ask) {
        lock = true; disarmIdle(); Sound.clear();
        Sound.sfx.hatch();
        for (const k of ORDER) ms[k].el.hidden = true;
        paint(id, boneK);
        slots[id].classList.remove('ask'); slots[id].classList.add('used');
        if (firstTry) { stars++; S.first[id] = (S.first[id] || 0) + 1; drawStars(); }
        saveStats();
        left.delete(id);
        await sayMin([{ pause: 150 }, firstTry ? 'praise_1' : 'fs_yes', { pause: 250 }], 900);
        next();
      } else {
        lock = true; firstTry = false; wrongs++;
        Sound.sfx.soft(); Sound.clear();
        m.el.classList.add('no');
        if (wrongs >= 2) for (const k of left) if (k !== ask) ms[k].el.classList.add('no');
        await say([{ pause: 150 }, 'fs_no', { pause: 200 }, 'fs_hint_' + ask, { pause: 200 }]);
        lock = false;
      }
    });
  }
  await new Promise((done) => {
    const queue = ORDER.slice().sort(() => Math.random() - 0.5);
    next = async () => {
      ask = queue.shift();
      if (!ask) { done(); return; }
      firstTry = true; wrongs = 0; lock = true;
      slots[ask].classList.add('ask');
      for (const k of ORDER) { ms[k].el.classList.remove('no'); ms[k].el.hidden = !left.has(k); }
      const prompt = ['fs_where_' + ask];
      await say([{ pause: 200 }, ...prompt]);
      lock = false;
      armIdle(() => say(prompt));
    };
    next();
  });
  disarmIdle();
  for (const id of ORDER) ms[id].el.remove();
  const p = sayMin([{ pause: 200 }, 'fs_k_done', { pause: 300 }], 2600);
  for (let i = 0; i < 2; i++) { await tween(220, (k) => { st.open = 0.22 * (1 - k); }); Sound.sfx.click(); await tween(260, (k) => { st.open = 0.3 * k; }); }
  await tween(220, (k) => { st.open = 0.3 * (1 - k); });
  await p;
}

// ---------- 3. 活返 + 餵 ----------
async function alivePhase() {
  Sound.sfx.zap();
  flesh.visible = true; fleshJaw.visible = true;
  camTo(KV.alive(), 1700);
  const p = sayMin(['fs_k_alive', { pause: 250 }], 2200);
  await tween(900, (k) => { flesh.scale.setScalar(0.5 + 0.5 * k); fleshJaw.scale.setScalar(0.5 + 0.5 * k); }, outBack);
  for (const id of ['skull', 'snout', 'jaw']) show(id, false);
  st.alive = true;
  await p;
  await roar();

  const pos = [V3(5.3, 5.6, 0.6), V3(5.3, 3.0, 0.6)];
  if (Math.random() < 0.5) pos.reverse();
  let lock = true, answered = false, resolve;
  const got = new Promise((r) => { resolve = r; });
  const mMeat = addMark('dig', '🍖', () => pos[0], async () => {
    if (lock || busy) return;
    Sound.sfx.pop();
    if (!answered) {
      answered = true; lock = true; disarmIdle(); Sound.clear();
      mLeaf.el.hidden = true; mMeat.el.hidden = true;
      S.tries.food = (S.tries.food || 0) + 1; saveStats();
      await chomp(pos[0]);
      await say(['fs_k_meat', { pause: 300 }]);
      resolve();
      return;
    }
    mMeat.el.hidden = true;
    await chomp(pos[0]);
    mMeat.el.hidden = false;
  });
  const mLeaf = addMark('dig', '🌿', () => pos[1], async (m) => {
    if (lock || busy) return;
    lock = true; Sound.sfx.soft(); Sound.clear();
    S.tries.food = (S.tries.food || 0) + 1;
    m.el.classList.add('no');
    shake();
    await say([{ pause: 150 }, 'fs_k_leaf', { pause: 200 }]);
    lock = false;
  });
  await say(['fs_k_food']);
  mMeat.el.hidden = false; mLeaf.el.hidden = false;
  lock = false;
  armIdle(() => say(['fs_k_food']));
  await got;
  // 自由玩：餵肉 / 撳頭嗌
  mMeat.el.hidden = false; lock = false;
  say(['fs_k_feed']);
  setTap(() => roar());
  await wait(FAST ? 600 : 20000);
  while (busy) await wait(100);
  setTap(null); mMeat.el.remove(); mLeaf.el.remove();
  S.done++; saveStats();
  await say(['fs_k_end', { pause: 300 }, 'fs_k_bye']);
  cap.textContent = '';
  $('#fs-end').hidden = false;
}

async function run() {
  $('#fs-start').hidden = true; $('#fs-start').style.display = 'none';
  $('#fs-hud').hidden = false; $('#fs-skip').hidden = true;
  S.plays++; saveStats();
  // 換場景
  world.visible = false; sea.visible = false; dino.g.visible = false; bus.visible = false;
  site.visible = true;
  tray.innerHTML = '';
  for (const id of ORDER) { const d = document.createElement('div'); d.className = 'fs-slot'; d.innerHTML = icon(id); tray.appendChild(d); slots[id] = d; }
  drawStars();
  head.visible = true;
  head.position.set(0, 0.75, 0.2); head.scale.setScalar(0.62); head.rotation.x = -Math.PI / 2 + 0.25;
  for (const id of ORDER) show(id, false);
  cam.view = KV.rock(); cam.pos.copy(viewPos(cam.view)); cam.look.copy(cam.view.look);
  const stage = new URLSearchParams(location.search).get('stage');
  if (stage !== 'build') await digPhase();
  else for (const r of rocks) r.visible = false;
  for (const id of ORDER) slots[id].classList.add('got');
  await buildPhase();
  await alivePhase();
}
$('#fs-go2').addEventListener('click', () => begin(run));
window.__skull = { head, jawG, T, st, site, S, clamp };
