// 방 안(그림 배경) 위에 3D 캐릭터를 세워 보여 줘요. 서 있기 동작을 계속 재생해요.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';

const loader = new GLTFLoader();
const cache = {};
let R = null;   // 캔버스 하나에 렌더러 하나만 만들어 계속 써요

function ensure(canvas) {
  if (R) return R;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfff0d8, 0x5a4632, 1.15));
  const key = new THREE.DirectionalLight(0xffe2b8, 1.1); key.position.set(-2, 3, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fc4ff, 0.5); rim.position.set(3, 2, -3); scene.add(rim);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.45, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28 }));
  shadow.rotation.x = -Math.PI / 2; shadow.scale.set(1, 0.45, 1); shadow.position.y = 0.005; scene.add(shadow);
  const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 50);
  camera.position.set(0, 1.05, 5.6); camera.lookAt(0, 0.86, 0);
  R = { canvas, renderer, scene, camera, holder: null, mixer: null, running: false, raf: 0, last: 0, token: 0 };
  return R;
}

export function showRoomNpc(canvas, url, { yaw = 0 } = {}) {
  const r = ensure(canvas);
  const token = ++r.token;
  if (r.holder) { r.scene.remove(r.holder); r.holder = null; r.mixer = null; }
  const p = cache[url] || (cache[url] = new Promise((res, rej) => loader.load(url, res, undefined, rej)));
  p.then(gltf => {
    if (token !== r.token) return;
    const model = cloneSkinned(gltf.scene);
    const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3());
    const k = 1.7 / size.y; model.scale.setScalar(k);
    const c = box.getCenter(new THREE.Vector3());
    model.position.set(-c.x * k, -box.min.y * k, -c.z * k);
    const holder = new THREE.Group(); holder.add(model); holder.rotation.y = yaw; r.scene.add(holder); r.holder = holder;
    const idle = gltf.animations.find(a => a.name.toLowerCase() === 'idle') || gltf.animations[0];
    if (idle) { r.mixer = new THREE.AnimationMixer(model); r.mixer.clipAction(idle).play(); }
  }).catch(e => console.warn('방 캐릭터 모델을 불러오지 못했어요', e));
  if (!r.running) { r.running = true; r.last = 0; r.raf = requestAnimationFrame(tick); }
}
export function hideRoomNpc() {
  if (!R) return;
  R.token++; R.running = false; cancelAnimationFrame(R.raf);
  if (R.holder) { R.scene.remove(R.holder); R.holder = null; R.mixer = null; }
}
function tick(t) {
  const r = R; if (!r || !r.running) return;
  r.raf = requestAnimationFrame(tick);
  const dt = Math.min(0.05, (t - (r.last || t)) / 1000); r.last = t;
  const pr = r.renderer.getPixelRatio(), w = r.canvas.clientWidth, h = r.canvas.clientHeight;
  if (w && h && (r.canvas.width !== Math.round(w * pr) || r.canvas.height !== Math.round(h * pr))) {
    r.renderer.setSize(w, h, false); r.camera.aspect = w / h; r.camera.updateProjectionMatrix();
  }
  if (r.mixer) r.mixer.update(dt);
  r.renderer.render(r.scene, r.camera);
}
