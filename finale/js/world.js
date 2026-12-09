// 전시실 이름과 안내판은 현재 편의 자료를 사용해요.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { ROOMS, SHARED, EP, config } from './data.js?art=3';

const C = {
  stone: 0xe3cfa8, stoneDark: 0xc7ae84, teal: 0x2f6f6a, tealDark: 0x245653, wood: 0x8a5a36, woodDark: 0x5e3a22,
  gold: 0xf2c14e, navy: 0x1f2f5a, cream: 0xf6ead2, soil: 0x8f3f24,
};

export const SPOTS = [
  { id: 'lobby',    room: null,       x: -17.2, z: -1.0, face: 'floor', label: '로비 현수막', no: '★' },
  { id: 'hall1', room: 'hall1', x: -10,   z: -2.9, face: 'n', label: ROOMS.hall1.name, no: '1', deco: 'roof', col: 0xa8402f },
  { id: 'hall2',   room: 'hall2',   x: -4,    z: 2.9,  face: 's', label: ROOMS.hall2.name, no: '2', rug: 0x3a5a8a },
  { id: 'hall3',    room: 'hall3',    x: 3,     z: -2.9, face: 'n', label: ROOMS.hall3.name, no: '3', deco: 'roof', col: 0x4f7a46 },
  { id: 'hall4',     room: 'hall4',     x: 9,     z: 2.9,  face: 's', label: ROOMS.hall4.name, no: '4', rug: 0x8a6a3a },
  { id: 'hall5',   room: 'hall5',   x: 19.4,  z: 0,    face: 'e', label: ROOMS.hall5.name, no: '5' },
];
const ORDER = Object.keys(ROOMS);
// 1편과 같이 쓰는 캐릭터는 1편 폴더의 그림·모델을 써요
const SHARED_KINDS = ['girl', 'boy', 'hiro', 'beomsu', 'kkaak', 'gwanjang'];
const baseOf = kind => SHARED_KINDS.includes(kind) ? SHARED : 'assets/';

// 시안 캐릭터 시트(앞·왼쪽·뒤·오른쪽)를 잘라 만든 그림 캐릭터
// h: 가장 키 큰 그림의 3D 높이(m)
export const PUPPETS = {
  // leg: 그림 아래에서 다리가 차지하는 비율 (걸을 때 이 부분만 발을 번갈아 들어요)
  girl:   { h: 1.75, leg: 0.44 }, boy: { h: 1.72, leg: 0.44 }, hiro: { h: 0.62, leg: 0, crawl: true },
  beomsu: { h: 1.95, leg: 0.32 }, kkaak: { h: 1.6, leg: 0.16 }, gwanjang: { h: 1.55, leg: 0.24 },
};
const VIEWS = ['front', 'left', 'back', 'right'];

function lam(color, extra = {}) { return new THREE.MeshLambertMaterial({ color, ...extra }); }
function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function canvasTex(cv) { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

function makeFloorTexture() {
  // 과학관은 돌판, 장터는 흙길, 기록관은 나무 마루를 사용해요.
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256;
  const g = cv.getContext('2d');
  if (EP === 5) {
    g.fillStyle = '#69513c';
    g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 1100; i++) {
      g.fillStyle = i % 3 ? '#43352445' : '#d7ae6c43';
      g.fillRect((i * 193) % 512, (i * 151) % 256, 1 + i % 5, 1 + i % 3);
    }
    const dust = canvasTex(cv);
    dust.wrapS = dust.wrapT = THREE.RepeatWrapping;
    dust.repeat.set(8, 2);
    return dust;
  }
  for (let r = 0; r < 8; r++) {
    const off = EP === 4 ? (r % 2) * 64 : (r * 97) % 256;
    for (let c = -1; c < 3; c++) {
      const v = 150 + ((r * 5 + c * 3) % 4) * 9;
      g.fillStyle = EP === 4 ? `rgb(${v - 31},${v - 28},${v - 23})` : `rgb(${v},${Math.round(v * 0.66)},${Math.round(v * 0.42)})`; g.fillRect(c * 256 + off, r * 32, 254, 30);
      g.fillStyle = 'rgba(255,230,190,.08)'; g.fillRect(c * 256 + off, r * 32, 254, 3);
    }
  }
  const t = canvasTex(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 1.6); return t;
}
function makeWallTexture() {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const g = cv.getContext('2d');
  g.fillStyle = '#e8d6b4'; g.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const x = c * 96 - (r % 2) * 48, y = r * 64;
    g.fillStyle = `rgba(150,110,60,${0.05 + ((r + c) % 3) * 0.03})`; g.fillRect(x + 2, y + 2, 92, 60);
  }
  const t = canvasTex(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 1.2); return t;
}

let shadowTex = null;
function softShadow() {
  if (shadowTex) return shadowTex;
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(40,20,0,0.6)'); gr.addColorStop(0.5, 'rgba(40,20,0,0.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); shadowTex = new THREE.CanvasTexture(cv); return shadowTex;
}

const loader = new THREE.TextureLoader();
// 3D 모델 (Idle·Walk 동작이 들어 있는 GLB, 앞쪽이 +Z). 있으면 그림 대신 모델로 보여 줘요.
const MODELS = {
  girl: { url: SHARED + 'models/detective-girl.glb', height: 1.72 },
  boy:  { url: SHARED + 'models/detective-boy.glb',  height: 1.72 },
  hiro:     { url: SHARED + 'models/hiro.glb',     height: 0.5 },
  beomsu:   { url: SHARED + 'models/beomsu.glb',   height: 1.95 },
  kkaak:    { url: SHARED + 'models/kkaak.glb',    height: 1.6 },
  gwanjang: { url: SHARED + 'models/gwanjang.glb', height: 1.5 },
};
const gltfLoader = new GLTFLoader();
function attachModel(group, kind) {
  const m = MODELS[kind]; if (!m) return;
  gltfLoader.load(ASSET + m.url, gltf => {
    const u = group.userData, model = gltf.scene;
    const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3());
    const k = m.height / size.y; model.scale.setScalar(k);
    model.position.y = -box.min.y * k;
    const holder = new THREE.Group(); holder.add(model); holder.rotation.y = u.heading || 0; group.add(holder);
    const mixer = new THREE.AnimationMixer(model);
    const clip = n => gltf.animations.find(a => a.name.toLowerCase() === n);
    const idle = clip('idle') ? mixer.clipAction(clip('idle')) : null;
    const walk = clip('walk') ? mixer.clipAction(clip('walk')) : null;
    if (idle) { idle.play(); idle.setEffectiveWeight(1); }
    if (walk) { walk.play(); walk.setEffectiveWeight(0); }
    Object.assign(u, { model: holder, mixer, aIdle: idle, aWalk: walk, walkW: 0 });
    u.body.visible = false;
    u.shadow.scale.set(0.9, 0.5, 1);
  }, undefined, err => console.warn('3D 모델을 불러오지 못해 그림 캐릭터로 보여 줘요:', m.url, err));
}
let ASSET = '';
// 카메라가 내려다보는 각도만큼 그림을 뒤로 눕혀서, 비스듬히 납작해 보이지 않게 해요
const CAM_PITCH = Math.atan2(3.6, 6.8);

// 그림 캐릭터: 걷는 방향에 따라 앞·뒤·왼쪽·오른쪽 그림으로 바꾸고,
// 방향이 바뀔 때는 종이 인형이 몸을 돌리듯 가로로 접혔다 펴져요.
function makePuppet(kind) {
  const cfg = PUPPETS[kind];
  const g = new THREE.Group();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: softShadow(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.015; g.add(shadow);
  const pivot = new THREE.Group(); pivot.rotation.x = -CAM_PITCH; g.add(pivot);
  const body = new THREE.Group(); pivot.add(body);
  const mat = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.35, color: 0xfff6ec, depthWrite: true });
  const geo = new THREE.PlaneGeometry(1, 1, 6, 16);
  geo.translate(0, 0.5, 0);                      // 발끝이 원점에 오도록
  const base = Float32Array.from(geo.attributes.position.array);
  const mesh = new THREE.Mesh(geo, mat); body.add(mesh);
  mesh.visible = false;
  const u = { cfg, shadow, body, mesh, mat, geo, base, tex: {}, px: 0, view: null, want: 'front', turn: 0, pending: null, heading: 0, walk: 0, wobble: Math.random() * 6 };
  g.userData = u;
  u.setView = v => {
    const t = u.tex[v]; if (!t) return;
    u.view = v; mat.map = t; mat.needsUpdate = true;
    const w = t.image.width * u.px, h = t.image.height * u.px;
    mesh.scale.set(w, h, 1); mesh.position.y = 0; u.w = w; u.h = h;
    const sw = Math.min(w, cfg.h * 0.9);
    shadow.scale.set(Math.max(0.6, sw * 0.95), Math.max(0.3, Math.min(w, 1.2) * 0.35), 1);
    mesh.visible = true;
  };
  let loaded = 0; const imgs = {};
  VIEWS.forEach(v => loader.load(ASSET + baseOf(kind) + `sprites/${kind}-${v}.webp`, tex => {
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; u.tex[v] = tex; imgs[v] = tex.image;
    if (++loaded === VIEWS.length) {
      const maxH = Math.max(...VIEWS.map(k => imgs[k].height));
      u.px = cfg.h / maxH; u.setView(u.want || 'front');
      if (u.model) u.body.visible = false;
    }
  }));
  attachModel(g, kind);
  return g;
}

// 걷는 방향(화면 기준) → 보여 줄 그림. 대각선에서 그림이 깜빡이지 않게 여유를 둬요.
function wantView(u, mx, mz) {
  if (Math.abs(mx) < 0.05 && Math.abs(mz) < 0.05) return;
  u.heading = Math.atan2(mx, mz);
  const side = Math.abs(mx), depth = Math.abs(mz);
  const cur = u.want;
  const isSide = cur === 'left' || cur === 'right';
  const k = isSide ? 0.7 : 1.4;     // 지금 보이는 쪽을 조금 더 오래 유지
  if (side > depth * k) u.want = mx < 0 ? 'left' : 'right';
  else u.want = mz < 0 ? 'back' : 'front';
}
function smooth(e0, e1, x) { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); }
// 그림을 잘게 나눈 그물(메시)을 매 순간 조금씩 휘게 해서 걸음을 만들어요.
// - 앞·뒤 그림: 왼발·오른발 쪽 다리를 번갈아 들어 올려요
// - 옆 그림: 다리가 앞뒤로 흔들리고, 몸은 걷는 쪽으로 살짝 기울어요
// - 윗몸은 걸음에 맞춰 좌우로 부드럽게 휘청여요 (딱딱한 종이처럼 통째로 돌지 않게)
function deform(u, ph, amt, breathe) {
  const p = u.geo.attributes.position.array, b = u.base, leg = u.cfg.leg;
  const side = u.view === 'left' || u.view === 'right', dirX = u.view === 'left' ? -1 : 1;
  const s = Math.sin(ph), c = Math.cos(ph);
  for (let i = 0; i < p.length; i += 3) {
    const x = b[i], y = b[i + 1];            // x: -0.5~0.5, y: 0(발)~1(머리)
    let dx = 0, dy = 0;
    if (u.cfg.crawl) {
      // 히로: 몸통이 S자로 꿈틀, 발이 번갈아 살짝 들림
      dy += Math.max(0, Math.sin(ph + x * 6)) * 0.05 * amt * (1 - y);
      dx += Math.sin(ph * 0.5 + y * 3) * 0.025 * amt * y;
    } else if (leg > 0 && y < leg) {
      const k = 1 - y / leg;                 // 발끝일수록 크게
      if (side) {
        dx += s * 0.16 * k * amt * dirX;     // 다리를 앞뒤로
        dy += Math.max(0, c) * 0.03 * k * amt;
      } else {
        const L = smooth(0.08, -0.12, x), R = smooth(-0.08, 0.12, x);  // 왼다리·오른다리 영역
        dy += (L * Math.max(0, s) + R * Math.max(0, -s)) * 0.06 * k * amt;
        dx += (L - R) * 0.012 * k * amt * c;
      }
    }
    if (y >= leg) {
      const k = (y - leg) / (1 - leg || 1);  // 허리 위로 갈수록 크게
      dx += (side ? dirX * 0.03 * amt : s * 0.025 * amt) * k * k;
      dy += (breathe - 1) * k;
    }
    p[i] = x + dx; p[i + 1] = y + dy;
  }
  u.geo.attributes.position.needsUpdate = true;
}
function animatePuppet(obj, mag, dt, t) {
  const u = obj.userData;
  if (u.model) {
    // 3D 모델: 걷기·서 있기 동작을 부드럽게 섞고, 가는 방향으로 몸을 돌려요
    const moving = mag > 0.05;
    u.walkW += ((moving ? 1 : 0) - u.walkW) * Math.min(1, dt * 8);
    if (u.aWalk) { u.aWalk.setEffectiveWeight(u.walkW); u.aWalk.timeScale = 0.85 + mag * 0.4; }
    if (u.aIdle) u.aIdle.setEffectiveWeight(1 - u.walkW);
    u.mixer.update(dt);
    let dr = (u.heading || 0) - u.model.rotation.y;
    while (dr > Math.PI) dr -= Math.PI * 2; while (dr < -Math.PI) dr += Math.PI * 2;
    u.model.rotation.y += dr * Math.min(1, dt * 10);
    return;
  }
  if (!u.view) return;
  // 몸 돌리기: 납작해지지 않게, 살짝 뛰어오르며 새 방향 그림으로 바뀌어요
  if (u.want !== u.view && u.turn === 0) { u.turn = 1; u.pending = u.want; }
  let sx = 1, hop = 0;
  if (u.turn > 0) {
    u.turn = Math.max(0, u.turn - dt / 0.16);
    const p = 1 - u.turn;
    if (p >= 0.5 && u.pending) { u.setView(u.pending); u.pending = null; }
    const k = Math.sin(p * Math.PI);
    sx = 1 - k * 0.18; hop = k * 0.06 * u.cfg.h;
  }
  const moving = mag > 0.05;
  u.amt = (u.amt || 0) + ((moving ? Math.max(0.6, mag) : 0) - (u.amt || 0)) * Math.min(1, dt * 10);
  u.walk += dt * 9.5 * Math.max(0.15, u.amt);
  const bob = Math.abs(Math.sin(u.walk)) * 0.035 * u.cfg.h * u.amt;
  const breathe = 1 + Math.sin(t / 560 + u.wobble) * 0.012 * (1 - u.amt);
  deform(u, u.walk, u.amt, breathe);
  u.body.position.y = bob + hop;
  u.body.rotation.z = 0;
  u.body.scale.set(sx, 1, 1);
  u.shadow.material.opacity = 0.75 - (bob + hop) * 2;
}

function labelPlaque(no, text) {
  const cv = document.createElement('canvas'); cv.width = 768; cv.height = 192;
  const tex = canvasTex(cv);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.475), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  function draw(state) {
    const g = cv.getContext('2d'); g.clearRect(0, 0, 768, 192);
    g.fillStyle = '#5a3a24'; roundRect(g, 4, 4, 760, 184, 34); g.fill();
    g.fillStyle = state === 'locked' ? '#3a4058' : '#1f2f5a'; roundRect(g, 16, 16, 736, 160, 26); g.fill();
    g.strokeStyle = 'rgba(242,193,78,.9)'; g.lineWidth = 5; roundRect(g, 24, 24, 720, 144, 22); g.stroke();
    g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(104, 96, 50, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1f2f5a'; g.font = '64px "Jua", "Pretendard", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(no, 104, 100);
    g.fillStyle = '#fff3dc'; g.font = '72px "Jua", "Pretendard", sans-serif'; g.textAlign = 'left'; g.fillText(text, 178, 100);
    g.font = '58px sans-serif'; g.textAlign = 'right';
    if (state === 'locked') g.fillText('🔒', 724, 100);
    if (state === 'done') g.fillText('✅', 724, 100);
    tex.needsUpdate = true;
  }
  draw('open');
  return { mesh, draw };
}
function signSprite(text, w = 2.2) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const g = cv.getContext('2d');
  g.fillStyle = 'rgba(31,47,90,.92)'; roundRect(g, 4, 4, 504, 120, 40); g.fill();
  g.strokeStyle = '#f2c14e'; g.lineWidth = 6; roundRect(g, 4, 4, 504, 120, 40); g.stroke();
  g.fillStyle = '#fff3dc'; g.font = '60px "Jua", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(cv), depthTest: false }));
  sp.scale.set(w, w / 4, 1); sp.renderOrder = 12; return sp;
}

function plant() {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.45, 8), lam(0xd9c7a8)); pot.position.y = 0.22;
  const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), lam(0x4f8a3a)); leaf.position.y = 0.8;
  const leaf2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 0), lam(0x6aa045)); leaf2.position.set(0.15, 1.15, 0.05);
  g.add(pot, leaf, leaf2); return g;
}
function lantern() {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.12), new THREE.MeshBasicMaterial({ color: 0xffd37a }));
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.16), lam(C.woodDark)); cap.position.y = 0.2;
  g.add(box, cap); return g;
}
export function createWorld(canvas, { avatar = 'girl', onNear = () => {}, onStep = () => {}, isOpen = null, assetBase = '' } = {}) {
  ASSET = assetBase;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color((EP === 5 ? 0x19192f : EP === 6 ? 0x172822 : 0x121a33));
  scene.fog = new THREE.Fog(0x121a33, 15, 32);
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 80);
  if (EP === 5) {
    const sky = new THREE.BufferGeometry();
    const dots = [];
    for (let i = 0; i < 120; i++) dots.push((i * 181 % 990) / 10 - 49.5, 6 + (i * 97 % 210) / 10, -22 - i % 11);
    sky.setAttribute('position', new THREE.Float32BufferAttribute(dots, 3));
    scene.add(new THREE.Points(sky, new THREE.PointsMaterial({ color: 0xdbe4f9, size: .09, fog: false })));
  }

  scene.add(new THREE.HemisphereLight(0xffe9c8, 0x4a3a2a, 1.0));
  const dir = new THREE.DirectionalLight(0xffdcaa, 0.9); dir.position.set(-5, 8, 9); scene.add(dir);
  const front = new THREE.DirectionalLight(0xfff1e0, 0.55); front.position.set(0, 3, 10); scene.add(front);  // 3D 캐릭터 얼굴이 어둡지 않게

  // 바닥 · 벽
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 6), new THREE.MeshLambertMaterial({ map: makeFloorTexture() }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  // 맵 시안처럼 복도 가운데를 따라 빛나는 금빛 줄
  const glowLine = new THREE.Mesh(new THREE.PlaneGeometry(36, 0.14), new THREE.MeshBasicMaterial({ color: 0xffc55a, transparent: true, opacity: 0.85 }));
  glowLine.rotation.x = -Math.PI / 2; glowLine.position.set(1, 0.012, 0.35); scene.add(glowLine);
  const glowWide = new THREE.Mesh(new THREE.PlaneGeometry(36, 0.9), new THREE.MeshBasicMaterial({ color: 0xffb340, transparent: true, opacity: 0.13, depthWrite: false }));
  glowWide.rotation.x = -Math.PI / 2; glowWide.position.set(1, 0.011, 0.35); scene.add(glowWide);

  const wallM = new THREE.MeshLambertMaterial({ map: makeWallTexture() }), wainM = lam(C.teal), trimM = lam(C.woodDark);
  const north = new THREE.Mesh(new THREE.BoxGeometry(40, 3.4, 0.3), wallM); north.position.set(0, 1.7, -3.15); scene.add(north);
  const northW = new THREE.Mesh(new THREE.BoxGeometry(40, 0.9, 0.34), wainM); northW.position.set(0, 0.45, -3.12); scene.add(northW);
  const northT = new THREE.Mesh(new THREE.BoxGeometry(40, 0.08, 0.38), trimM); northT.position.set(0, 0.92, -3.1); scene.add(northT);
  const south = new THREE.Mesh(new THREE.BoxGeometry(40, 0.85, 0.3), wainM); south.position.set(0, 0.42, 3.15); scene.add(south);
  const southTop = new THREE.Mesh(new THREE.BoxGeometry(40, 0.08, 0.4), trimM); southTop.position.set(0, 0.88, 3.15); scene.add(southTop);
  for (const x of [-20.15, 20.15]) {
    const end = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.4, 6.6), wallM); end.position.set(x, 1.7, 0); scene.add(end);
    const endW = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.9, 6.6), wainM); endW.position.set(x, 0.45, 0); scene.add(endW);
  }
  // 벽등
  for (const x of [-12.2, -3.5, 10.2, 12.5, 16.5]) { const l = lantern(); l.position.set(x, 2.1, -2.95); scene.add(l); }
  // 천장 조명
  for (const x of [-16, -8, 0, 8, 16]) {
    const pl = new THREE.PointLight(0xffc874, 12, 9, 1.6); pl.position.set(x, 2.9, 0); scene.add(pl);
  }

  // 방 순서에 맞춰 하나씩 켜지는 연등
  const lotusLanterns = [-11, -5, 1, 7, 13].map(x => {
    const holder = new THREE.Group();
    holder.position.set(x, 2.42, -1.0);
    scene.add(holder);
    const petals = lam(0x9d6657, { emissive: 0x000000 });
    const core = new THREE.MeshBasicMaterial({ color: 0x84564a });
    for (let j = 0; j < 7; j++) {
      const angle = j * Math.PI * 2 / 7;
      const petal = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), petals);
      petal.position.set(Math.cos(angle) * .14, -.02, Math.sin(angle) * .14);
      petal.scale.set(.72, 1.38, .60);
      petal.rotation.set(Math.sin(angle) * .54, -angle, -Math.cos(angle) * .54);
      holder.add(petal);
    }
    holder.add(new THREE.Mesh(new THREE.SphereGeometry(.115, 12, 8), core));
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .58, 6), lam(C.woodDark));
    cord.position.y = .37; holder.add(cord);
    return { petals, core };
  });

  // 로비의 전시 현수막과 기념품점
  {
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const g = cv.getContext('2d');
    g.fillStyle = '#2f5e55'; roundRect(g, 0, 0, 1024, 256, 20); g.fill();
    g.fillStyle = '#f4e8cf'; roundRect(g, 22, 22, 980, 212, 14); g.fill();
    g.strokeStyle = '#c99a3a'; g.lineWidth = 6; roundRect(g, 34, 34, 956, 188, 10); g.stroke();
    g.fillStyle = '#1e2f2c'; g.font = '110px "Jua", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(config.place, 512, 134);
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), new THREE.MeshBasicMaterial({ map: canvasTex(cv) }));
    banner.position.set(-16.2, 2.55, -2.97); scene.add(banner);
    const redraw = () => { g.fillStyle = '#f4e8cf'; roundRect(g, 22, 22, 980, 212, 14); g.fill(); g.strokeStyle = '#c99a3a'; g.lineWidth = 6; roundRect(g, 34, 34, 956, 188, 10); g.stroke();
      g.fillStyle = '#1e2f2c'; g.font = '110px "Jua", sans-serif'; g.fillText(config.place, 512, 134); banner.material.map.needsUpdate = true; };
    if (document.fonts && document.fonts.load) document.fonts.load('110px Jua').then(redraw).catch(() => {});
    const stove = new THREE.Mesh(new THREE.CylinderGeometry(.28, .33, .92, 12), lam(0x2b2925));
    stove.position.set(-18.8,.46,-2.54); scene.add(stove);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,1.67,10), lam(0x39322c));
    pipe.position.set(-18.8,1.76,-2.54); scene.add(pipe);
    const ember = new THREE.Mesh(new THREE.CircleGeometry(.12,16), new THREE.MeshBasicMaterial({color: 0xf9a73f}));
    ember.position.set(-18.8,.44,-2.223); scene.add(ember);
  }
  // 기념품 진열대 (까악 자리)
  const stand = new THREE.Group(); stand.position.set(-15.9, 0, 2.55); scene.add(stand);
  const st1 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.85, 0.55), lam(0x9a3a2a)); st1.position.y = 0.42; stand.add(st1);
  const st2 = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.06, 0.6), lam(C.cream)); st2.position.y = 0.87; stand.add(st2);
  for (let i = 0; i < 4; i++) { const sv = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.3, 6), lam(0x5f8f6a)); sv.position.set(-0.55 + i * 0.36, 1.05, 0); stand.add(sv); }
  const standSign = signSprite('기념품점', 1.1); standSign.position.set(-16.0, 1.35, 2.75); scene.add(standSign);
  [[-19.2, -2.5], [-19.2, 2.5], [-12.5, 2.6], [13.5, -2.6], [7.0, 2.55]].forEach(([x, z]) => { const p = plant(); p.position.set(x, 0, z); scene.add(p); });

  // 문
  const doors = {};
  for (const s of SPOTS) {
    if (s.face === 'floor') continue;
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.55, 0.22), lam(C.woodDark)); frame.position.y = 1.27;
    const leafM = lam(s.id === 'lab' ? 0x7a4a2c : C.tealDark, { emissive: 0x000000 });
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.35, 0.24), leafM); leaf.position.y = 1.17;
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), lam(C.gold)); knob.position.set(0.5, 1.1, 0.15);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.55), new THREE.MeshBasicMaterial({ color: 0xffc874 })); glass.position.set(0, 1.78, 0.13);
    g.add(frame, leaf, knob, glass);
    // 시대마다 다른 문 장식
    if (s.deco === 'roof' || EP === 5) {
      // 기와지붕 모양 문틀 장식 (나라 색 띠)
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 0.6), lam(0x3c4048)); roof.position.set(0, 2.68, 0.25); g.add(roof);
      const roof2 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 0.45), lam(0x4a4f58)); roof2.position.set(0, 2.84, 0.2); g.add(roof2);
      const band = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.3), lam(s.col)); band.position.set(0, 2.52, 0.2); g.add(band);
      for (const x of [-1.0, 1.0]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.5, 0.25), lam(0x8a3a2a)); p.position.set(x, 1.25, 0.15); g.add(p); }
    }
    const plaque = labelPlaque(s.no, s.label); plaque.mesh.position.set(0, 3.05, 0.25); g.add(plaque.mesh);
    if (s.deco === 'roof') plaque.mesh.position.y = 3.2;
    if (s.face === 'n') g.position.set(s.x, 0, -3.0);
    if (s.face === 's') {
      g.position.set(s.x, 0, 3.0); g.rotation.y = Math.PI; frame.scale.y = 0.35; frame.position.y = 0.45; leaf.visible = glass.visible = knob.visible = false;
      plaque.mesh.position.set(0, 1.35, -0.45); plaque.mesh.rotation.set(0.3, Math.PI, 0); plaque.mesh.scale.setScalar(0.8);
      // 아래쪽 방 입구: 바닥에 시대 색 깔개
      const rug = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.7), lam(s.rug || 0x9a7a3a));
      rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.014, 0.55); g.add(rug);
    }
    if (s.face === 'e') { g.position.set(20.0, 0, s.z); g.rotation.y = -Math.PI / 2; }
    scene.add(g);
    doors[s.id] = { group: g, leafM, plaque };
  }

  // 기계실 문과 3번 방을 풀면 보이는 숯가루 발자국
  const serviceDoor = new THREE.Mesh(new THREE.BoxGeometry(.75, 1.7, .16), lam(C.woodDark));
  serviceDoor.position.set(-.3,.85,-2.91); scene.add(serviceDoor);
  const serviceSign = signSprite('기계실', .94);
  serviceSign.position.set(-.3,1.96,-2.83); scene.add(serviceSign);
  const charcoal = new THREE.MeshBasicMaterial({ color: 0x241b16, transparent: true, opacity: .72, depthWrite: false });
  const footprints = new THREE.Group();
  for (let i = 0; i < 20; i++) {
    const print = new THREE.Group();
    const palm = new THREE.Mesh(new THREE.CircleGeometry(.088,10), charcoal);
    palm.scale.set(1, .72, 1); print.add(palm);
    for (let j = 0; j < 5; j++) {
      const toe = new THREE.Mesh(new THREE.CircleGeometry(.024,8), charcoal);
      toe.scale.set(.69,1.45,1);
      toe.position.set((j - 2) * .033, .092 + (.035 - Math.abs(j - 2)*.017), 0);
      print.add(toe);
    }
    const t = i / 19;
    print.rotation.set(-Math.PI / 2, 0, -1.06 + Math.sin(i * 2.1) * .21);
    print.position.set(.2 + t * 18.6, .017, -1.72 + t * 1.95 + (i % 2 ? .15 : -.15));
    footprints.add(print);
  }
  footprints.visible = false;
  scene.add(footprints);

  // 플레이어 · 히로 · 복도 사람들
  let player = makePuppet(avatar === 'boy' ? 'boy' : 'girl'); player.position.set(-16.5, 0, 0.6); scene.add(player);
  const gecko = makePuppet('hiro'); gecko.position.set(-17.4, 0, 1.1); scene.add(gecko);
  const npcs = {
    kkaak: { obj: makePuppet('kkaak'), name: '까악', home: new THREE.Vector3(-14.2, 0, 2.15) },
    gwanjang: { obj: makePuppet('gwanjang'), name: '느림보 관장', home: new THREE.Vector3(-19.0, 0, -0.9) },
    beomsu: { obj: makePuppet('beomsu'), name: '범수', home: new THREE.Vector3(-6, 0, 1.6), patrol: [-12, 15], dir: 1, pause: 0 },
  };
  for (const n of Object.values(npcs)) { n.obj.position.copy(n.home); scene.add(n.obj); n.obj.userData.want = 'front'; }
  const npcTags = {};
  for (const [id, n] of Object.entries(npcs)) { const tag = signSprite('💬 ' + n.name, 1.3); tag.visible = false; scene.add(tag); npcTags[id] = tag; }

  const marker = new THREE.Mesh(new THREE.RingGeometry(0.25, 0.35, 20), new THREE.MeshBasicMaterial({ color: C.gold, transparent: true, opacity: 0.8 }));
  marker.rotation.x = -Math.PI / 2; marker.position.y = 0.03; marker.visible = false; scene.add(marker);

  let stage = 0, running = false, raf = 0, last = 0, stepT = 0;
  const input = { x: 0, z: 0 };
  let target = null, nearId = null;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const focus = new THREE.Vector3(-16.5, 0, 0.3);
  const ZMIN = -1.55, ZMAX = 2.3, XMIN = -19.2, XMAX = 19.2;

  function available(id) {
    if (isOpen) return isOpen(id, stage);
    const i = ORDER.indexOf(id); return i >= 0 && stage >= i;
  }
  function spotPos(s) {
    if (s.face === 'n') return new THREE.Vector3(s.x, 0, -2.0);
    if (s.face === 's') return new THREE.Vector3(s.x, 0, 2.1);
    if (s.face === 'e') return new THREE.Vector3(18.9, 0, 0);
    return new THREE.Vector3(s.x, 0, s.z);
  }
  function setStage(n) {
    stage = n;
    for (const s of SPOTS) {
      const d = doors[s.id]; if (!d) continue;
      const i = ORDER.indexOf(s.id);
      d.plaque.draw(stage > i ? 'done' : available(s.id) ? 'open' : 'locked');
    }
    lotusLanterns.forEach(({ petals, core }, i) => {
      const lit = stage >= i;
      petals.color.setHex(lit ? 0xffab67 : 0x9d6657);
      petals.emissive.setHex(lit ? 0x8c3813 : 0x000000);
      core.color.setHex(lit ? 0xffdb82 : 0x84564a);
    });
    footprints.visible = stage >= 3;
    nearId = '__reset';
  }
  function setAvatar(kind) {
    const p = player.position.clone();
    scene.remove(player); player = makePuppet(kind === 'boy' ? 'boy' : 'girl'); player.position.copy(p); scene.add(player);
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w / h < 1 ? 62 : 46; camera.updateProjectionMatrix();
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function tapAt(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(floor)[0];
    if (hit) { target = hit.point.clone(); target.x = clamp(target.x, XMIN, XMAX); target.z = clamp(target.z, ZMIN, ZMAX); marker.position.set(target.x, 0.03, target.z); marker.visible = true; }
  }
  // 범수: 손전등을 들고 복도를 천천히 오가요 (가끔 멈춰서 앞을 봐요)
  function updateNpcs(dt, t) {
    const b = npcs.beomsu, o = b.obj, u = o.userData;
    const playerNear = o.position.distanceTo(player.position) < 2.2;
    let mag = 0;
    if (b.pause > 0 || playerNear) { b.pause = Math.max(0, b.pause - dt); if (playerNear) { u.want = 'front'; u.heading = 0; } }
    else {
      o.position.x += b.dir * 1.25 * dt; mag = 0.55;
      wantView(u, b.dir, 0);
      if (o.position.x > b.patrol[1]) { b.dir = -1; b.pause = 1.6; u.want = 'front'; u.heading = 0; }
      if (o.position.x < b.patrol[0]) { b.dir = 1; b.pause = 1.6; u.want = 'front'; u.heading = 0; }
    }
    animatePuppet(o, mag, dt, t);
    for (const id of ['kkaak', 'gwanjang']) { const k = npcs[id].obj; k.userData.want = 'front'; k.userData.heading = id === 'gwanjang' ? 0.5 : 0; animatePuppet(k, 0, dt, t); }
    // 까악: 기념품을 정리하다 고개를 갸웃
    for (const [id, n] of Object.entries(npcs)) {
      const tag = npcTags[id]; tag.position.set(n.obj.position.x, PUPPETS[id].h + 0.45, n.obj.position.z);
      tag.visible = nearId === 'npc-' + id;
    }
  }

  function tick(t) {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    let mx = input.x, mz = input.z;
    if (Math.hypot(mx, mz) > 0.15) { target = null; marker.visible = false; }
    else if (target) {
      const dx = target.x - player.position.x, dz = target.z - player.position.z, d = Math.hypot(dx, dz);
      if (d < 0.15) { target = null; marker.visible = false; mx = mz = 0; } else { mx = dx / d; mz = dz / d; }
    } else { mx = mz = 0; }
    const mag = Math.min(1, Math.hypot(mx, mz));
    if (mag > 0.05) {
      player.position.x = clamp(player.position.x + mx * 4.2 * dt, XMIN, XMAX);
      player.position.z = clamp(player.position.z + mz * 4.2 * dt, ZMIN, ZMAX);
      wantView(player.userData, mx, mz);
      stepT += dt * mag; if (stepT > 0.32) { stepT = 0; onStep(); }
    } else stepT = 0.28;
    animatePuppet(player, mag, dt, t);
    // 히로는 탐정 뒤쪽에서 졸졸 따라와요
    const pv = player.userData.want;
    const off = pv === 'right' ? [-1.0, 0.35] : pv === 'left' ? [1.0, 0.35] : pv === 'back' ? [0.7, 0.9] : [-0.9, 0.3];
    const behind = new THREE.Vector3(player.position.x + off[0], 0, clamp(player.position.z + off[1], ZMIN, ZMAX + 0.3));
    const gd = behind.clone().sub(gecko.position); gd.y = 0;
    const gl = gd.length(), gm = gl > 0.12 ? Math.min(1, gl * 1.4) : 0;
    if (gm > 0) { gecko.position.addScaledVector(gd, Math.min(1, dt * 3.5)); if (gl > 0.35) wantView(gecko.userData, gd.x, gd.z); }
    else gecko.userData.want = player.userData.want === 'back' ? 'back' : gecko.userData.want;
    animatePuppet(gecko, gm, dt, t);
    updateNpcs(dt, t);
    // 카메라
    const k = 1 - Math.exp(-dt * 4);
    focus.x += (player.position.x - focus.x) * k; focus.z += (player.position.z * 0.5 - focus.z) * k;
    camera.position.set(clamp(focus.x, -16.2, 16.2), 4.6, focus.z + 6.4); camera.lookAt(clamp(focus.x, -16.2, 16.2), 1.0, focus.z - 0.4);
    const pulse = 0.5 + 0.5 * Math.sin(t / 300);
    marker.material.opacity = 0.4 + pulse * 0.5;
    glowLine.material.opacity = 0.65 + pulse * 0.25;
    // 가까운 곳 찾기 (문·로비·사람)
    let best = null, bd = 1.9;
    const cands = SPOTS.map(s => ({ s, p: spotPos(s) }));
    for (const [id, n] of Object.entries(npcs)) cands.push({ s: { id: 'npc-' + id, npc: id, label: n.name }, p: n.obj.position, r: 1.6 });
    for (const c of cands) {
      let d = c.p.distanceTo(player.position); if (c.r) d *= 1.9 / c.r;
      if (c.s.id === nearId) d -= 0.4;   // 지금 안내 중인 곳은 조금 더 오래 유지
      if (d < bd) { bd = d; best = c.s; }
    }
    for (const s of SPOTS) { const d = doors[s.id]; if (d) d.leafM.emissive.setHex(available(s.id) ? (best === s ? 0x3a3010 : Math.round(pulse * 0x18) * 0x010100) : 0); }
    const id = best ? best.id : null;
    if (id !== nearId) { nearId = id; onNear(best ? { ...best, open: best.npc ? true : available(best.id) } : null); }
    renderer.render(scene, camera);
  }

  window.addEventListener('resize', resize);
  setStage(0);
  if (document.fonts && document.fonts.load) document.fonts.load('72px Jua').then(() => setStage(stage)).catch(() => {});
  return {
    start() { if (running) return; running = true; last = 0; resize(); nearId = '__reset'; raf = requestAnimationFrame(tick); },
    stop() { running = false; cancelAnimationFrame(raf); },
    setStage, setAvatar, resize,
    setInput(x, z) { input.x = x; input.z = z; },
    tap: tapAt,
    placeAt(id) {
      const s = SPOTS.find(q => q.id === id); if (!s) return;
      const p = spotPos(s);
      player.position.set(clamp(p.x - (s.face === 'e' ? 1.2 : 0), XMIN, XMAX), 0, clamp(p.z * 0.6, ZMIN, ZMAX));
      gecko.position.set(player.position.x - 0.9, 0, player.position.z + 0.35);
      focus.set(player.position.x, 0, player.position.z * 0.5); target = null; marker.visible = false;
      player.userData.want = 'front'; player.userData.heading = 0;
    },
    getPos() { return { x: player.position.x, z: player.position.z }; },
    setPos(x, z) { player.position.set(x, 0, z); gecko.position.set(x - 0.9, 0, z + 0.35); focus.set(x, 0, z * 0.5); },
  };
}
