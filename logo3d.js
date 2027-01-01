// Logo Comm Studio dựng thành model 3D bằng khối hình, không cần file model.
// Toạ độ lấy theo ảnh logo 768×768 (images/logo.webp) nên khớp với các hạt bụi lấy mẫu từ ảnh đó.
import * as THREE from 'three';

export function logoModel(size, clippingPlanes = []) {
  const unit = size / 768;
  const at = (px, py, z = 0) => new THREE.Vector3((px - 384) * unit, (384 - py) * unit, z * unit);
  const group = new THREE.Group();
  const mats = new Map();
  const mat = (color, roughness = 0.55, metalness = 0) => {
    const key = `${color}/${roughness}/${metalness}`;
    if (!mats.has(key)) mats.set(key, new THREE.MeshStandardMaterial({ color, roughness, metalness, clippingPlanes, side: THREE.DoubleSide }));
    return mats.get(key);
  };
  const add = (geometry, material, position) => {
    const mesh = new THREE.Mesh(geometry, material);
    if (position) mesh.position.copy(position);
    group.add(mesh);
    return mesh;
  };
  const ball = (px, py, z, r, material, sx = 1, sy = 1, sz = 1, turn = 0) => {
    const m = add(new THREE.SphereGeometry(r * unit, 40, 28), material, at(px, py, z));
    m.scale.set(sx, sy, sz);
    m.rotation.z = turn;
    return m;
  };
  // ống có bề dày thay đổi dọc đường đi, hai đầu bo tròn; mỗi điểm là [x, y, bán kính, z]
  function tube(points, material, flat = 1) {
    const path = new THREE.CatmullRomCurve3(points.map(([x, y, , z = 0]) => at(x, y, z)), false, 'centripetal');
    const radius = (u) => {
      const k = u * (points.length - 1), i = Math.min(Math.floor(k), points.length - 2);
      return THREE.MathUtils.lerp(points[i][2], points[i + 1][2], k - i) * unit;
    };
    const STEPS = points.length * 14, SIDES = 36, pos = [], index = [];
    for (let i = 0; i <= STEPS; i++) {
      const u = i / STEPS, p = path.getPoint(u), t = path.getTangent(u), r = radius(u);
      const n = new THREE.Vector3(-t.y, t.x, 0).normalize(), b = new THREE.Vector3().crossVectors(t, n).normalize();
      for (let j = 0; j <= SIDES; j++) {
        const a = (j / SIDES) * Math.PI * 2;
        pos.push(p.x + (n.x * Math.cos(a) + b.x * Math.sin(a) * flat) * r, p.y + (n.y * Math.cos(a) + b.y * Math.sin(a) * flat) * r, p.z + (n.z * Math.cos(a) + b.z * Math.sin(a) * flat) * r);
      }
    }
    for (let i = 0; i < STEPS; i++) for (let j = 0; j < SIDES; j++) {
      const a = i * (SIDES + 1) + j, c = a + SIDES + 1;
      index.push(a, c, a + 1, c, c + 1, a + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    add(g, material);
    for (const [x, y, r, z = 0] of [points[0], points[points.length - 1]]) ball(x, y, z, r, material, 1, 1, flat);
  }

  const blue = mat('#5865d8'), navy = mat('#332a63', 0.85), gold = mat('#f7c565', 0.45), cream = mat('#f6e3c4', 0.7);
  const pink = mat('#ee6f80', 0.35), yellow = mat('#f8cb55', 0.35), teal = mat('#52bf9c', 0.35);

  // chữ C
  tube([[588, 258, 50], [515, 218, 68], [410, 196, 82], [290, 222, 90], [198, 312, 88], [168, 430, 84], [188, 548, 88], [262, 642, 94], [378, 682, 82], [486, 652, 66], [565, 590, 50], [628, 532, 34]], blue, 0.9);

  // mũ nồi: chóp mũ, cuống, viền vàng và huy hiệu bảng màu
  ball(262, 178, 40, 125, navy, 1.72, 0.82, 1.05, 0.45);
  ball(140, 255, 45, 80, navy, 1.05, 1.15, 1.05, 0.5);
  tube([[222, 92, 22, 30], [180, 70, 18, 30], [160, 38, 24, 30]], navy);
  tube([[98, 332, 15, 95], [160, 268, 15, 150], [255, 218, 15, 170], [365, 172, 15, 140], [462, 122, 13, 70]], gold);
  ball(170, 180, 172, 66, cream, 1.12, 0.82, 0.22, 0.65);
  ball(142, 173, 190, 14, pink); ball(174, 149, 190, 14, yellow); ball(209, 153, 190, 14, teal);
  ball(147, 212, 185, 13, navy, 1, 1, 0.35);

  // dải vàng ôm quanh, vệt sơn hồng và xanh
  tube([[76, 452, 9, -40], [34, 505, 20, 70], [48, 566, 27, 125], [140, 628, 31, 165], [270, 652, 31, 170], [400, 636, 24, 150], [510, 592, 17, 100], [600, 538, 9, 20]], gold, 0.5);
  tube([[82, 578, 20, 165], [128, 590, 27, 178], [175, 622, 19, 182]], pink, 0.55);
  tube([[125, 590, 18, 178], [124, 662, 14, 180]], pink, 0.6); ball(124, 662, 180, 20, pink, 1, 1.1, 0.7);
  ball(215, 642, 190, 15, pink, 1.2, 0.85, 0.6);
  tube([[272, 652, 18, 185], [312, 646, 24, 188], [344, 645, 11, 185]], teal, 0.55);
  tube([[298, 650, 17, 188], [291, 698, 13, 188]], teal, 0.6); ball(291, 698, 188, 18, teal, 1, 1.1, 0.7);
  ball(370, 656, 180, 12, teal, 1.2, 0.85, 0.6);

  // cọ vẽ: cán, đai vàng, lông cọ và sơn dính trên đầu
  tube([[330, 736, 12, 170], [385, 712, 22, 190], [482, 662, 33, 205]], navy);
  tube([[482, 662, 37, 205], [540, 632, 40, 205]], mat('#d9a23f', 0.25, 0.6));
  for (const [x, y] of [[488, 659], [534, 635]]) {
    const ring = add(new THREE.TorusGeometry(40 * unit, 5 * unit, 10, 40), mat('#f3cd72', 0.25, 0.6), at(x, y, 205));
    ring.rotation.order = 'ZXY';
    ring.rotation.set(0, Math.PI / 2, 0.48);
  }
  tube([[545, 630, 38, 205], [590, 606, 58, 205], [628, 570, 42, 200], [645, 522, 10, 185]], cream, 0.8);
  tube([[590, 560, 22, 215], [628, 546, 40, 205], [642, 508, 18, 192], [636, 486, 5, 185]], blue, 0.95);
  ball(588, 590, 230, 17, blue, 0.9, 1.35, 0.7); ball(650, 570, 212, 22, blue, 1, 1.3, 0.8);

  // ba chấm màu
  ball(350, 398, 20, 52, pink); ball(480, 398, 20, 52, yellow); ball(610, 398, 20, 52, teal);
  // tia nắng và giọt sơn
  tube([[592, 102, 13], [610, 62, 22]], gold);
  tube([[632, 142, 12], [672, 104, 22]], gold);
  tube([[658, 174, 11], [694, 167, 19]], gold);
  tube([[708, 492, 5], [728, 466, 17], [738, 448, 27]], blue, 0.8);
  tube([[716, 530, 6], [742, 519, 17]], blue, 0.8);
  return group;
}
