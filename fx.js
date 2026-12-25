// Hiệu ứng hiện nhân vật theo tiến độ p (0..1): hạt tụ lại → khối đất sét dựng lên → lên màu.
import { THREE } from './scene.js';

const smooth = (a, b, x) => THREE.MathUtils.smoothstep(x, a, b);
const COUNT = innerWidth < 700 ? 3500 : 8000;

// lấy điểm ngẫu nhiên trên bề mặt, tam giác càng lớn càng được nhiều điểm
function sample(meshes, count) {
  const tris = [];
  let total = 0;
  const tri = new THREE.Triangle();
  for (const o of meshes) {
    const idx = o.geometry.index, n = idx ? idx.count : o.geometry.attributes.position.count;
    const v = (i) => o.getVertexPosition(idx ? idx.getX(i) : i, new THREE.Vector3()).applyMatrix4(o.matrixWorld);
    for (let i = 0; i + 2 < n; i += 3) {
      const p = [v(i), v(i + 1), v(i + 2)];
      total += tri.set(...p).getArea();
      tris.push([total, p]);
    }
  }
  const out = new Float32Array(count * 3), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    const r = Math.random() * total;
    let lo = 0, hi = tris.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (tris[m][0] < r) lo = m + 1; else hi = m; }
    const [p, q, s] = tris[lo][1];
    let u = Math.random(), w = Math.random();
    if (u + w > 1) { u = 1 - u; w = 1 - w; }
    a.copy(p).addScaledVector(b.subVectors(q, p), u).addScaledVector(c.subVectors(s, p), w).toArray(out, i * 3);
  }
  return out;
}

// opt: chiều cao vùng cắt (y0 → y0 + span, toạ độ thế giới), số hạt, cỡ hạt, tâm và bán kính đám hạt, có vòng quét không
export function makeReveal(scene, holder, opt = {}) {
  const { y0 = 0, span = 2.05, count = COUNT, size = 0.016, centre = new THREE.Vector3(0, 1, 0), spread = 1.4, scan = true } = opt;
  const top = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), mid = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), low = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const clay = new THREE.MeshStandardMaterial({ color: 0xb9bcc6, roughness: 0.85, side: THREE.DoubleSide, clippingPlanes: [top, mid], clipShadows: true });
  const group = new THREE.Group(), meshes = [];
  holder.updateMatrixWorld(true);
  holder.traverse((o) => { if (o.isMesh) meshes.push(o); });

  for (const o of meshes) {
    // bản màu: chép vật liệu để cắt riêng, không ảnh hưởng khung khác dùng chung model
    const copy = (m) => Object.assign(m.clone(), { clippingPlanes: [low], clipShadows: true });
    const base = o.userData.color ?? o.material;
    const own = Array.isArray(base) ? base.map(copy) : copy(base);
    if (o.material === base) o.material = own;
    o.userData.color = own;
    const ghost = new THREE.Mesh(o.geometry, clay);
    ghost.matrixAutoUpdate = false;
    ghost.matrix.copy(o.matrixWorld);
    ghost.userData.keep = true; // nút đổi chế độ không đụng tới
    group.add(ghost);
  }

  const to = sample(meshes, count), from = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) new THREE.Vector3().randomDirection().multiplyScalar(spread * (0.57 + Math.random())).add(centre).toArray(from, i * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(from.slice(), 3));
  const points = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x2c46f5, size, transparent: true }));
  points.frustumCulled = false;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.008, 8, 96), new THREE.MeshBasicMaterial({ color: 0x2c46f5 }));
  ring.rotation.x = Math.PI / 2;
  ring.userData.keep = true;
  group.add(points, ring);
  scene.add(group);

  return {
    update(p, t, fade = 1) {
      const build = y0 - 0.05 + smooth(0.38, 0.62, p) * (span + 0.1), paint = p >= 1 ? 100 : y0 - 0.05 + smooth(0.68, 0.95, p) * (span + 0.1);
      top.constant = build; mid.constant = -paint; low.constant = paint;
      const y = p > 0.66 ? paint : build;
      ring.position.y = y; ring.visible = scan && y > y0 && y < y0 + span;
      points.material.opacity = (1 - smooth(0.46, 0.64, p)) * fade;
      points.visible = points.material.opacity > 0;
      group.visible = p < 1;
      if (!points.visible) return;
      const k = smooth(0.02, 0.38, p), pos = geo.attributes.position;
      for (let i = 0; i < count * 3; i++) pos.array[i] = from[i] + (to[i] - from[i]) * k + Math.sin(t + i) * 0.04 * (1 - k);
      pos.needsUpdate = true;
    },
    dispose() { scene.remove(group); geo.dispose(); },
  };
}
