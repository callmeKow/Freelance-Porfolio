// 4 nhân vật "hoạ sĩ" của team, mỗi người một phong cách: nón, đồ cầm tay và bức tranh phía sau.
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

// khung tranh treo sau lưng, nằm cao hơn đầu để không bị che
function painting(g, bg, frame = WOOD) {
  const p = new THREE.Group();
  p.position.set(0.1, 3.2, -0.65);
  box(1.3, 0.98, 0.07, frame, 0, 0, 0, p, 0.03);
  box(1.14, 0.82, 0.04, bg, 0, 0, 0.035, p, 0.01);
  for (const s of [-1, 1]) slab(0.07, 2.9, WOOD, s * 0.4, -1.75, p, -0.06, -s * 0.08); // chân giá vẽ
  g.add(p);
  return p;
}

const styles = {
  // Tino, môi trường và đạo cụ: nón bảo hộ, cầm búa đục, tranh ngôi nhà và cây thông
  tv1(g, head, hand) {
    cyl(0.56, 0.56, 0.06, YELLOW, 0, 0.45, 0, head);
    part(new THREE.SphereGeometry(0.43, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), YELLOW, 0, 0.46, 0, head);
    cyl(0.04, 0.04, 0.7, WOOD, 0, -0.55, 0.22, hand);
    box(0.34, 0.16, 0.16, STEEL, 0, -0.18, 0.22, hand, 0.03);
    const p = painting(g, SKY);
    slab(1.14, 0.22, GREEN, 0, -0.3, p);
    slab(0.36, 0.3, CREAM, -0.2, -0.08, p, 0.09);
    cone(0.3, 0.24, RED, -0.2, 0.19, 0.09, p);
    for (const [x, s] of [[0.22, 1], [0.42, 0.7]]) cone(0.14 * s, 0.45 * s, 0x2e8f6a, x, -0.2 + 0.22 * s, 0.09, p);
  },
  // Dan, nhân vật và vũ khí: tai nghe, cầm kiếm, tranh bản phác nhân vật
  tv2(g, head, hand) {
    part(new THREE.TorusGeometry(0.47, 0.05, 10, 32, Math.PI), INK, 0, 0.06, 0, head);
    for (const s of [-1, 1]) box(0.14, 0.3, 0.28, VIOLET, s * 0.46, 0.02, 0, head, 0.06);
    cyl(0.04, 0.04, 0.26, INK, 0, -0.7, 0.24, hand);
    box(0.36, 0.07, 0.1, YELLOW, 0, -0.55, 0.24, hand, 0.02);
    box(0.11, 0.85, 0.04, STEEL, 0, -0.1, 0.24, hand, 0.01);
    cone(0.055, 0.16, STEEL, 0, 0.4, 0.24, hand);
    const p = painting(g, 0x2d2a4a, VIOLET);
    ball(0.12, CREAM, 0, 0.18, 0.09, p);
    slab(0.24, 0.3, CREAM, 0, -0.08, p);
    for (const s of [-1, 1]) {
      slab(0.08, 0.26, CREAM, s * 0.07, -0.3, p);
      for (let i = 0; i < 3; i++) slab(0.34 - i * 0.06, 0.07, 0xb79cff, s * (0.3 + i * 0.02), 0.1 - i * 0.12, p, 0.07, s * (0.5 - i * 0.2));
    }
  },
  // Tania, hoạ sĩ 2D: mũ nồi, cầm cọ và bảng màu, tranh phong cảnh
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
    const p = painting(g, SKY);
    ball(0.12, YELLOW, 0.3, 0.18, 0.05, p);
    cone(0.36, 0.42, 0x5a7fd6, -0.22, -0.14, 0.06, p);
    cone(0.3, 0.3, GREEN, 0.14, -0.22, 0.09, p);
    slab(1.14, 0.14, 0x2e8f6a, 0, -0.34, p, 0.1);
  },
  // Ant, minh hoạ và hoạt hình: mũ len, kính tròn, bút vẽ to, tranh phân cảnh
  tv4(g, head, hand) {
    part(new THREE.SphereGeometry(0.45, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), PINK, 0, 0.38, 0, head);
    box(0.88, 0.14, 0.78, 0x9c2f62, 0, 0.39, 0, head, 0.06);
    ball(0.11, CREAM, 0, 0.86, 0, head);
    for (const s of [-1, 1]) part(new THREE.TorusGeometry(0.11, 0.018, 8, 24), INK, s * 0.16, 0, 0.37, head);
    slab(0.09, 0.025, INK, 0, 0, head, 0.37);
    cyl(0.07, 0.07, 0.75, YELLOW, 0, -0.42, 0.24, hand, 0.2);
    cone(0.07, 0.16, CREAM, -0.09, 0.01, 0.24, hand).rotation.z = 0.2;
    ball(0.08, PINK, 0.075, -0.8, 0.24, hand);
    const p = painting(g, CREAM, INK);
    [RED, YELLOW, GREEN, BLUE].forEach((c, i) => {
      const x = i % 2 ? 0.28 : -0.28, y = i < 2 ? 0.2 : -0.2;
      slab(0.48, 0.33, c, x, y, p);
      ball(0.07, CREAM, x - 0.12 + i * 0.08, y - 0.04, 0.08, p);
    });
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
