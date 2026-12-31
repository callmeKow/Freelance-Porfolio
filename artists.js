// 4 nhân vật "hoạ sĩ" của team, mỗi người một phong cách: nón và đồ cầm tay.
import { THREE, box, placeholders } from './scene.js';

const INK = 0x22263a, WOOD = 0x9a6b45, CREAM = 0xfff4e0, RED = 0xff7a59, YELLOW = 0xffc53d, GREEN = 0x3fbf8f, BLUE = 0x2b47f5, SKY = 0x9fd8ff, PINK = 0xc2417c, STEEL = 0xcfd4e2, VIOLET = 0x6d28d9;

function part(geo, color, x, y, z, p, rz = 0) {
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.6 }));
  m.position.set(x, y, z);
  m.rotation.z = rz;
  m.castShadow = true;
  p.add(m);
  return m;
}
const cyl = (r1, r2, h, c, x, y, z, p, rz) => part(new THREE.CylinderGeometry(r1, r2, h, 24), c, x, y, z, p, rz);
const ball = (r, c, x, y, z, p) => part(new THREE.SphereGeometry(r, 20, 14), c, x, y, z, p);
const cone = (r, h, c, x, y, z, p) => part(new THREE.ConeGeometry(r, h, 20), c, x, y, z, p);
const slab = (w, h, c, x, y, p, z = 0.07, rz = 0) => { const m = box(w, h, 0.03, c, x, y, z, p, 0.01); m.rotation.z = rz; return m; };

const styles = {
  // Tino, môi trường và đạo cụ: nón bảo hộ, cầm búa đục
  tv1(g, head, hand) {
    cyl(0.56, 0.56, 0.06, YELLOW, 0, 0.45, 0, head);
    part(new THREE.SphereGeometry(0.43, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), YELLOW, 0, 0.46, 0, head);
    cyl(0.04, 0.04, 0.7, WOOD, 0, -0.55, 0.22, hand);
    box(0.34, 0.16, 0.16, STEEL, 0, -0.18, 0.22, hand, 0.03);
  },
  // Dan, nhân vật và vũ khí: tai nghe, cầm kiếm
  tv2(g, head, hand) {
    part(new THREE.TorusGeometry(0.47, 0.05, 10, 32, Math.PI), INK, 0, 0.06, 0, head);
    for (const s of [-1, 1]) box(0.14, 0.3, 0.28, VIOLET, s * 0.46, 0.02, 0, head, 0.06);
    cyl(0.04, 0.04, 0.26, INK, 0, -0.7, 0.24, hand);
    box(0.36, 0.07, 0.1, YELLOW, 0, -0.55, 0.24, hand, 0.02);
    box(0.11, 0.85, 0.04, STEEL, 0, -0.1, 0.24, hand, 0.01);
    cone(0.055, 0.16, STEEL, 0, 0.4, 0.24, hand);
  },
  // Tania, hoạ sĩ 2D: mũ nồi, cầm cọ và bảng màu
  tv3(g, head, hand, other) {
    cyl(0.5, 0.44, 0.14, RED, 0.08, 0.5, 0, head, -0.16);
    ball(0.07, RED, 0.1, 0.62, 0, head);
    ball(0.2, INK, -0.02, 0.18, -0.44, head); // búi tóc
    cyl(0.035, 0.035, 0.75, WOOD, 0, -0.45, 0.22, hand, 0.25);
    cyl(0.05, 0.05, 0.1, STEEL, -0.1, -0.06, 0.22, hand, 0.25);
    cone(0.07, 0.2, BLUE, -0.135, 0.08, 0.22, hand).rotation.z = 0.25;
    const palette = cyl(0.3, 0.3, 0.05, CREAM, 0.06, -0.68, 0.24, other);
    palette.rotation.x = Math.PI / 2;
    [RED, YELLOW, GREEN, BLUE].forEach((c, i) => ball(0.055, c, 0.06 + Math.cos(i * 1.4 + 0.3) * 0.18, -0.68 + Math.sin(i * 1.4 + 0.3) * 0.18, 0.28, other));
  },
  // Ant, minh hoạ và hoạt hình: mũ len, kính tròn, bút vẽ to
  tv4(g, head, hand) {
    part(new THREE.SphereGeometry(0.45, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), PINK, 0, 0.38, 0, head);
    box(0.88, 0.14, 0.78, 0x9c2f62, 0, 0.39, 0, head, 0.06);
    ball(0.11, CREAM, 0, 0.86, 0, head);
    for (const s of [-1, 1]) part(new THREE.TorusGeometry(0.11, 0.018, 8, 24), INK, s * 0.16, 0, 0.37, head);
    slab(0.09, 0.025, INK, 0, 0, head, 0.37);
    cyl(0.07, 0.07, 0.75, YELLOW, 0, -0.42, 0.24, hand, 0.2);
    cone(0.07, 0.16, CREAM, -0.09, 0.01, 0.24, hand).rotation.z = 0.2;
    ball(0.08, PINK, 0.075, -0.8, 0.24, hand);
  },
};

/** Nhân vật của một thành viên. Giữ nguyên userData (đầu, tay) để hiệu ứng vẫy tay vẫn chạy. */
export function artist(id, color) {
  const g = new THREE.Group(), body = placeholders.avatar(color);
  body.scale.setScalar(0.85); // 4 người nên thu nhỏ một chút cho vừa khung
  const { head, arms } = body.userData;
  styles[id]?.(body, head, arms[0], arms[1]);
  g.add(body);
  g.userData = body.userData;
  return g;
}
