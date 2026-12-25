// Đồ công nghệ retro (thiết kế riêng, dựng bằng khối) cho mục Dự án. Mỗi bộ ứng với một dự án.
import { THREE, box } from './scene.js';

const C = { coral: 0xff7a59, yellow: 0xffc53d, green: 0x3fbf8f, blue: 0x2b47f5, violet: 0x8b6cf0, cream: 0xfff4e0, ink: 0x22263a, screen: 0x9fd8ff, white: 0xf7f8fb };

function part(geo, color, x, y, z, p) {
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.55 }));
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  p.add(m);
  return m;
}
// đĩa/núm quay mặt ra trước
const disc = (r, d, c, x, y, z, p) => { const m = part(new THREE.CylinderGeometry(r, r, d, 28), c, x, y, z, p); m.rotation.x = Math.PI / 2; return m; };

function tv() {
  const g = new THREE.Group();
  box(2.5, 1.9, 1.3, C.coral, 0, 0, 0, g, 0.28);
  box(1.8, 1.5, 0.12, C.cream, -0.24, 0, 0.66, g, 0.2);
  box(1.52, 1.22, 0.1, C.screen, -0.24, 0, 0.71, g, 0.26);
  for (const y of [0.45, 0.08]) disc(0.13, 0.12, C.yellow, 0.95, y, 0.69, g);
  for (let i = 0; i < 4; i++) box(0.36, 0.05, 0.05, C.ink, 0.95, -0.28 - i * 0.12, 0.66, g, 0.02);
  for (const s of [-1, 1]) {
    const rod = part(new THREE.CylinderGeometry(0.025, 0.025, 0.8, 8), C.ink, s * 0.28, 1.27, 0, g);
    rod.rotation.z = -s * 0.6;
    part(new THREE.SphereGeometry(0.08, 16, 12), C.blue, s * 0.5, 1.6, 0, g);
    box(0.35, 0.16, 0.8, C.ink, s * 0.85, -1.02, 0, g, 0.05);
  }
  return g;
}

function deck() { // máy chơi đĩa
  const g = new THREE.Group();
  box(1.5, 0.36, 1.1, C.green, 0, 0, 0, g, 0.16);
  part(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 36), C.cream, -0.2, 0.21, 0, g);
  part(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 24), C.coral, -0.2, 0.23, 0, g);
  for (const z of [-0.22, 0.22]) part(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 20), C.yellow, 0.48, 0.2, z, g);
  for (const x of [-0.35, 0.35]) box(0.32, 0.1, 0.06, C.ink, x, 0, 0.56, g, 0.02);
  return g;
}

function pad() { // tay cầm
  const g = new THREE.Group();
  box(1.25, 0.66, 0.34, C.blue, 0, 0, 0, g, 0.2);
  for (const s of [-1, 1]) {
    const grip = part(new THREE.CapsuleGeometry(0.22, 0.45, 8, 20), C.blue, s * 0.56, -0.26, 0, g);
    grip.rotation.z = s * 0.45;
  }
  box(0.34, 0.11, 0.08, C.cream, -0.38, 0.05, 0.19, g, 0.03);
  box(0.11, 0.34, 0.08, C.cream, -0.38, 0.05, 0.19, g, 0.03);
  [[0.38, 0.2, C.yellow], [0.52, 0.05, C.coral], [0.38, -0.1, C.green], [0.24, 0.05, C.violet]].forEach(([x, y, c]) => disc(0.07, 0.1, c, x, y, 0.19, g));
  return g;
}

function handheld() { // máy cầm tay nằm ngang
  const g = new THREE.Group();
  box(1.55, 0.85, 0.24, C.violet, 0, 0, 0, g, 0.22);
  box(0.82, 0.62, 0.06, C.ink, 0, 0, 0.12, g, 0.08);
  box(0.7, 0.5, 0.04, C.screen, 0, 0, 0.15, g, 0.04);
  disc(0.11, 0.1, C.yellow, -0.58, 0.08, 0.13, g);
  for (const [x, y] of [[0.55, 0.15], [0.62, -0.06]]) disc(0.075, 0.1, C.coral, x, y, 0.13, g);
  return g;
}

function radio() { // radio cassette
  const g = new THREE.Group();
  box(1.9, 0.95, 0.5, C.yellow, 0, 0, 0, g, 0.14);
  for (const s of [-1, 1]) {
    part(new THREE.TorusGeometry(0.27, 0.05, 12, 32), C.ink, s * 0.6, -0.08, 0.26, g);
    disc(0.22, 0.04, C.cream, s * 0.6, -0.08, 0.25, g);
    box(0.08, 0.26, 0.12, C.ink, s * 0.55, 0.6, 0, g, 0.02);
    disc(0.07, 0.05, C.cream, s * 0.12, -0.02, 0.28, g);
  }
  box(0.52, 0.36, 0.06, C.coral, 0, -0.02, 0.25, g, 0.04);
  box(1.18, 0.09, 0.14, C.ink, 0, 0.74, 0, g, 0.03);
  for (let i = -2; i <= 2; i++) box(0.14, 0.1, 0.16, i ? C.cream : C.blue, i * 0.19, 0.5, 0.1, g, 0.02);
  return g;
}

function camera() {
  const g = new THREE.Group();
  box(1.05, 0.66, 0.36, C.cream, 0, 0, 0, g, 0.1);
  box(1.07, 0.24, 0.38, C.green, 0, -0.14, 0, g, 0.06);
  disc(0.25, 0.22, C.ink, 0.1, 0, 0.27, g);
  disc(0.15, 0.04, C.screen, 0.1, 0, 0.39, g);
  box(0.24, 0.14, 0.04, C.yellow, -0.33, 0.17, 0.19, g, 0.02);
  part(new THREE.CylinderGeometry(0.09, 0.09, 0.1, 16), C.coral, 0.32, 0.37, 0, g);
  return g;
}

const place = (make, x, y, z, rx, ry, rz, s = 1) => {
  const o = make();
  o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.setScalar(s);
  o.userData.home = { y, rz };
  return o;
};
// vị trí trong cả dàn: TV ở giữa, các món khác bay quanh
export const gadgetSets = {
  app: () => [place(tv, 0, 0, 0, 0, -0.18, 0)],
  island: () => [place(handheld, 2.1, 1.05, 0.2, 0.1, -0.45, -0.2), place(radio, 1.85, -1.05, 0.7, 0.15, -0.35, 0.14), place(camera, -2.2, 0, 0.3, 0.1, 0.5, -0.12)],
  obby: () => [place(deck, -1.85, 1.2, -0.1, 0.45, 0.45, 0.14), place(pad, -1.35, -1.15, 1, -0.2, 0.3, 0.25)],
};

/** Một bộ đặt trên sàn, cao khoảng 2: dùng làm khối tạm ở trang chi tiết dự án. */
export function gadgetPreview(id) {
  const g = new THREE.Group(), inner = new THREE.Group();
  inner.add(...gadgetSets[id]());
  const bb = new THREE.Box3().setFromObject(inner), size = bb.getSize(new THREE.Vector3()), mid = bb.getCenter(new THREE.Vector3());
  const s = 2.2 / Math.max(size.x, size.y, size.z);
  inner.scale.setScalar(s);
  inner.position.set(-mid.x * s, -bb.min.y * s + 0.2, -mid.z * s);
  g.add(inner);
  return g;
}
