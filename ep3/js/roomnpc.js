// 전시실의 GLB 캐릭터가 짧게 걸어 나와 멈추고, 대기 동작으로 이어져요.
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

export async function showRoomNpc(canvas, url, { yaw = 0 } = {}) {
  const r = ensure(canvas);
  const token = ++r.token;
  if (r.holder) { r.scene.remove(r.holder); r.holder = null; r.mixer = null; }
  const p = cache[url] || (cache[url] = new Promise((res, rej) => loader.load(url, res, undefined, rej)));
  let gltf;
  try {
    gltf = await p;
  } catch (e) {
    delete cache[url];
    if (token === r.token) throw e;
    return;
  }
  if (token !== r.token) return;
  const model = cloneSkinned(gltf.scene);
  model.updateMatrixWorld(true);
  const box = new THREE.Box3();
  model.traverse(mesh => {
    if (!mesh.isMesh) return;
    // Use full rest geometry before animation updates the cloned skeleton.
    mesh.geometry.computeBoundingBox();
    box.union(mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld));
    if (mesh.isSkinnedMesh) mesh.frustumCulled = false;
  });
  const size = box.getSize(new THREE.Vector3());
  if (box.isEmpty() || !Number.isFinite(size.y) || size.y <= 0) {
    throw new Error('Character bounds unavailable');
  }
  const k = 1.7 / size.y;
  const c = box.getCenter(new THREE.Vector3());
  const pivot = new THREE.Group();
  pivot.scale.setScalar(k);
  pivot.position.set(-c.x * k, -box.min.y * k, -c.z * k);
  pivot.add(model);
  const holder = new THREE.Group();
  holder.add(pivot);
  r.fit = { height: size.y * k, radius: Math.hypot(size.x, size.z) * k / 2 };
  fitCamera(r);
  holder.rotation.y = yaw;
  r.scene.add(holder);
  r.holder = holder;
  r.mixer = new THREE.AnimationMixer(model);
  const idleClip = gltf.animations.find(clip => clip.name === 'Idle');
  const walkClip = gltf.animations.find(clip => clip.name === 'Walk');
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  r.approach = null;
  if (!quiet && idleClip && walkClip) {
    const walk = r.mixer.clipAction(walkClip).play();
    const idle = r.mixer.clipAction(idleClip);
    const speed = .47;
    holder.position.set(-Math.sin(yaw) * speed, 0, -Math.cos(yaw) * speed);
    r.approach = { walk, idle, speed, yaw, time: 0 };
  } else if (idleClip) {
    r.mixer.clipAction(idleClip).play();
  }
  if (!r.running) { r.running = true; r.last = 0; r.raf = requestAnimationFrame(tick); }
  return true;
}
export function hideRoomNpc() {
  if (!R) return;
  R.token++; R.approach = null; R.running = false; cancelAnimationFrame(R.raf);
  if (R.holder) { R.scene.remove(R.holder); R.holder = null; R.mixer = null; }
}
function fitCamera(r) {
  const { clientWidth: width, clientHeight: height } = r.canvas;
  if (!width || !height || !r.fit) return;
  const { camera, fit } = r;
  camera.aspect = width / height;
  const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  const distance = Math.max(fit.height * .61, fit.radius * 1.18 / camera.aspect) / slope;
  camera.position.set(0, fit.height * .51 + .14, distance + fit.radius);
  camera.lookAt(0, fit.height * .51, 0);
  camera.updateProjectionMatrix();
}
function tick(t) {
  const r = R; if (!r || !r.running) return;
  r.raf = requestAnimationFrame(tick);
  const dt = Math.min(0.05, (t - (r.last || t)) / 1000); r.last = t;
  const pr = r.renderer.getPixelRatio(), w = r.canvas.clientWidth, h = r.canvas.clientHeight;
  if (w && h && (r.canvas.width !== Math.round(w * pr) || r.canvas.height !== Math.round(h * pr))) {
    r.renderer.setSize(w, h, false); fitCamera(r);
  }
  if (r.approach) {
    const a = r.approach;
    if (a.time < .82 && a.time + dt >= .82) a.idle.play().crossFadeFrom(a.walk, .18, false);
    a.time = Math.min(1, a.time + dt);
    const left = a.speed * (1 - a.time);
    r.holder.position.set(-Math.sin(a.yaw) * left, 0, -Math.cos(a.yaw) * left);
    if (a.time === 1) r.approach = null;
  }
  if (r.mixer) r.mixer.update(dt);
  r.renderer.render(r.scene, r.camera);
}
