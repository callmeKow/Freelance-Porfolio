import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { clone as cloneModel } from 'three/addons/utils/SkeletonUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { modelTextures } from './content.js';

const C = { blue: 0x2b47f5, ink: 0x22263a, white: 0xf7f8fb, coral: 0xff7a59, yellow: 0xffc53d, green: 0x3fbf8f, skin: 0xf2c6a0, stone: 0xaeb4c4 };
const mat = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.02 });
const clayMat = new THREE.MeshStandardMaterial({ color: 0xd8d4ce, roughness: 0.95 });
const wireMat = new THREE.MeshBasicMaterial({ color: C.blue, wireframe: true, transparent: true, opacity: 0.45 });

function mesh(geo, color, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(geo, mat(color));
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  parent?.add(m);
  return m;
}
const box = (w, h, d, c, x, y, z, p, r = 0.06) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), c, x, y, z, p);

// ---------- khối tạm ----------
function avatar(shirt = C.blue) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) {
    box(0.34, 0.85, 0.38, C.ink, s * 0.2, 0.43, 0, g);
    box(0.38, 0.16, 0.5, C.white, s * 0.2, 0.08, 0.05, g);
  }
  box(0.9, 0.92, 0.48, shirt, 0, 1.33, 0, g, 0.1);
  const head = new THREE.Group();
  head.position.y = 2.2;
  g.add(head);
  box(0.76, 0.68, 0.66, C.skin, 0, 0, 0, head, 0.18);
  box(0.82, 0.24, 0.72, C.ink, 0, 0.32, 0, head, 0.1);
  for (const s of [-1, 1]) box(0.08, 0.12, 0.03, C.ink, s * 0.16, 0, 0.335, head, 0.02);
  box(0.24, 0.05, 0.03, C.ink, 0, -0.18, 0.335, head, 0.01);
  const arms = [-1, 1].map((s) => {
    const a = new THREE.Group();
    a.position.set(s * 0.62, 1.68, 0);
    box(0.28, 0.62, 0.34, shirt, 0, -0.24, 0, a);
    box(0.27, 0.24, 0.32, C.skin, 0, -0.65, 0, a);
    g.add(a);
    return a;
  });
  g.userData = { head, arms };
  return g;
}

function phones() {
  const g = new THREE.Group();
  [[-0.75, 0.9, -0.25, 0.28], [0, 1.1, 0.15, 0], [0.75, 0.85, -0.25, -0.28]].forEach(([x, y, z, r], i) => {
    const p = new THREE.Group();
    p.position.set(x, y, z);
    p.rotation.y = r;
    box(0.68, 1.4, 0.08, C.ink, 0, 0, 0, p, 0.12);
    box(0.6, 1.3, 0.02, C.white, 0, 0, 0.045, p, 0.08);
    box(0.48, 0.36, 0.03, [C.coral, C.blue, C.green][i], 0, 0.3, 0.065, p);
    for (let k = 0; k < 3; k++) box(0.48 - k * 0.08, 0.08, 0.03, C.stone, -k * 0.04, -0.05 - k * 0.15, 0.065, p, 0.02);
    box(0.4, 0.13, 0.03, C.blue, 0, -0.5, 0.065, p);
    g.add(p);
  });
  return g;
}

function tree(x, z, s, p) {
  const t = new THREE.Group();
  mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.3, 8), 0x8a6248, 0, 0.15, 0, t);
  mesh(new THREE.ConeGeometry(0.32, 0.55, 7), C.green, 0, 0.53, 0, t);
  mesh(new THREE.ConeGeometry(0.24, 0.45, 7), C.green, 0, 0.83, 0, t);
  t.position.set(x, 0, z);
  t.scale.setScalar(s);
  p.add(t);
}
function island() {
  const g = new THREE.Group(), top = new THREE.Group();
  top.position.y = 0.75;
  g.add(top);
  mesh(new THREE.CylinderGeometry(1.2, 1.1, 0.22, 9), 0x7fd1a5, 0, -0.11, 0, top);
  mesh(new THREE.ConeGeometry(1.1, 0.8, 9), 0x9a7b66, 0, -0.62, 0, top).rotation.x = Math.PI;
  tree(-0.6, -0.2, 1.1, top); tree(-0.35, 0.55, 0.8, top); tree(0.7, -0.45, 0.9, top);
  box(0.55, 0.42, 0.5, C.white, 0.25, 0.21, 0.15, top);
  mesh(new THREE.ConeGeometry(0.48, 0.36, 4), C.coral, 0.25, 0.59, 0.15, top).rotation.y = Math.PI / 4;
  box(0.14, 0.24, 0.02, C.ink, 0.25, 0.12, 0.41, top, 0.01);
  mesh(new THREE.DodecahedronGeometry(0.17), C.stone, 0.75, 0.1, 0.5, top);
  return g;
}

function obby() {
  const g = new THREE.Group();
  [[-0.8, 0.25, 0.3, C.coral], [-0.15, 0.55, -0.15, C.yellow], [0.5, 0.9, 0.2, C.green], [1.0, 1.3, -0.3, C.blue]].forEach(([x, y, z, c]) => {
    box(0.6, 0.22, 0.6, c, x, y, z, g, 0.03);
    for (const a of [-0.15, 0.15]) for (const b of [-0.15, 0.15])
      mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.07, 16), c, x + a, y + 0.14, z + b, g);
  });
  mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.65, 8), C.ink, 1.0, 1.76, -0.3, g);
  box(0.36, 0.22, 0.03, C.coral, 1.19, 1.95, -0.3, g, 0.01);
  return g;
}

function trinkets() {
  return [
    mesh(new THREE.TorusGeometry(0.22, 0.09, 16, 40), C.coral),
    mesh(new THREE.IcosahedronGeometry(0.26), C.yellow),
    box(0.4, 0.4, 0.4, C.green),
    mesh(new THREE.ConeGeometry(0.22, 0.44, 24), C.blue),
    mesh(new THREE.SphereGeometry(0.2, 32, 20), C.white),
    mesh(new THREE.CapsuleGeometry(0.13, 0.28, 8, 20), C.blue),
    mesh(new THREE.OctahedronGeometry(0.27), C.coral),
    mesh(new THREE.TorusKnotGeometry(0.17, 0.055, 90, 12), C.green),
  ];
}

function item() {
  const g = new THREE.Group();
  box(1.4, 0.75, 0.9, 0x8a6248, 0, 0.45, 0, g);
  box(1.46, 0.3, 0.96, 0xa87654, 0, 0.98, 0, g, 0.14);
  for (const x of [-0.45, 0.45]) box(0.14, 1.07, 1, C.yellow, x, 0.59, 0, g, 0.03);
  box(0.24, 0.3, 0.1, C.yellow, 0, 0.78, 0.48, g, 0.03);
  return g;
}

export const placeholders = { avatar, app: phones, island, obby, item };

// ---------- tải model thật ----------
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

const fbx = new FBXLoader();
// .fbx và .glb/.gltf đều trả về cùng một dạng { scene, animations }
const load = (url, done, fail) => /\.fbx$/i.test(url)
  ? fbx.load(url, (o) => done({ scene: o, animations: o.animations }), undefined, fail)
  : loader.load(url, done, undefined, fail);

// gắn texture rời vào model theo tên vật liệu; lỗi tải ảnh thì giữ vật liệu gốc
const textures = new THREE.TextureLoader();
async function applyTextures(root, set) {
  if (!set) return;
  if (set.plain) {
    const grey = new THREE.MeshStandardMaterial({ color: 0xb9b9b9, roughness: 0.9 });
    root.traverse((o) => { if (o.isMesh) o.material = grey; });
    return;
  }
  const made = new Map();
  await Promise.all(set.materials.map(async (name) => {
    try {
      if (set.orm) {
        const [map, normalMap, orm] = await Promise.all(['Base_color', 'Normal', 'ORM'].map((k) => textures.loadAsync(`${set.dir}${name}_${k}.webp`)));
        map.colorSpace = THREE.SRGBColorSpace;
        for (const t of [map, normalMap, orm]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; }
        const metal = set.metal.includes(name);
        // normal map xuất theo kiểu DirectX (Unreal) nên đảo trục Y
        made.set(name, new THREE.MeshStandardMaterial({ name, map, normalMap, normalScale: new THREE.Vector2(1, -1), roughnessMap: orm, roughness: 1, metalnessMap: metal ? orm : null, metalness: metal ? 1 : 0 }));
        return;
      }
      const [map, roughnessMap] = await Promise.all(['Base_color', 'Specular_roughness'].map((k) => textures.loadAsync(`${set.dir}${name}_${k}.png`)));
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 8;
      made.set(name, new THREE.MeshStandardMaterial({ name, map, roughnessMap, roughness: 1, metalness: 0 }));
    } catch (e) { console.warn('Không tải được texture', name, e); }
  }));
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.material = Array.isArray(o.material) ? o.material.map((m) => made.get(m.name) ?? m) : made.get(o.material.name) ?? o.material;
  });
}

// mỗi file chỉ tải và xử lý một lần, những lần sau dùng bản sao
const cache = new Map();
export function fetchModel(url) {
  if (!cache.has(url)) cache.set(url, new Promise((done, fail) => load(url, (gltf) => {
    // giữ animation đi/chạy tại chỗ: khoá chuyển động ngang của xương hông, rồi lấy tư thế đầu để căn khung
    for (const clip of gltf.animations) for (const tr of clip.tracks) {
      if (!/hips\.position$/i.test(tr.name)) continue;
      for (let i = 3; i < tr.values.length; i += 3) { tr.values[i] = tr.values[0]; tr.values[i + 2] = tr.values[2]; }
    }
    applyTextures(gltf.scene, modelTextures[url]).then(() => done(gltf), fail);
  }, fail)).catch((e) => { cache.delete(url); throw e; }));
  return cache.get(url);
}

/** Trả về group chứa khối tạm; nếu có file thì thay bằng model, co về chiều cao `height`. */
export function makeModel(url, fallback, height, onLoad, onError) {
  const holder = new THREE.Group();
  const temp = fallback?.();
  if (temp) { holder.add(temp); holder.userData = temp.userData; }
  if (url) fetchModel(url).then((gltf) => {
    const m = cloneModel(gltf.scene);
    if (gltf.animations.length) { const mx = new THREE.AnimationMixer(m); mx.clipAction(gltf.animations[0]).play(); mx.update(0); }
    m.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(m, true), size = bb.getSize(new THREE.Vector3()), mid = bb.getCenter(new THREE.Vector3());
    const s = height / Math.max(size.x, size.y, size.z);
    m.scale.multiplyScalar(s);
    m.position.sub(mid.multiplyScalar(s));
    m.position.y += (size.y * s) / 2;
    m.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = o.receiveShadow = true;
      if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals(); // tránh model bị đen
    });
    holder.clear();
    holder.add(m);
    holder.userData = { id: holder.userData.id, clips: gltf.animations, root: m };
    onLoad?.(holder);
  }).catch((e) => { console.warn('Không tải được model', url, e); onError?.(); });
  return holder;
}

export function setMode(root, mode) {
  root.traverse((o) => {
    if (!o.isMesh || o.userData.keep) return;
    o.userData.color ??= o.material;
    o.material = mode === 'clay' ? clayMat : mode === 'wire' ? wireMat : o.userData.color;
  });
}

// setSize cấp phát lại bộ đệm, gọi mỗi khung hình sẽ làm khựng trên điện thoại
const sizes = new WeakMap();
export function fit(renderer, w, h) {
  const key = `${w}x${h}`;
  if (sizes.get(renderer) === key) return;
  sizes.set(renderer, key);
  renderer.setSize(w, h, false);
}

export function studio(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 860 ? 1.25 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  return { renderer, ...stage() };
}

export function stage() {
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9aa3bd, 1.9));
  const sun = new THREE.DirectionalLight(0xffffff, 1.7);
  sun.position.set(4, 8, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(innerWidth < 860 ? 512 : 1024);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
  sun.shadow.radius = 5;
  scene.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.13 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  floor.userData.keep = true;
  scene.add(floor);
  return { scene, camera: new THREE.PerspectiveCamera(36, 1, 0.1, 100) };
}
export { THREE, box, trinkets };
