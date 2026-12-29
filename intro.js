// Intro khi vào web: logo 3D → tan thành hạt bụi → chữ lớn chạy phải sang trái → từng chữ cái chạy vào giữa, ghép thành tên → vào trang chủ.
import * as THREE from 'three';

const NAME = 'Comm Studio';
const SPEED = 2.55; // tốc độ 2 đoạn đầu (logo tan bụi, chữ lớn chạy ngang): số càng lớn càng nhanh, 1 = như cũ
const NAME_AT = 4.6; // từ mốc này (tên chạy vào và nhảy) phát ở tốc độ bình thường
const clamp = (x) => Math.min(1, Math.max(0, x));
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const out = (x) => 1 - (1 - x) ** 3;

// logo: chữ C dày và ba chấm "đang trò chuyện", chấm cuối ló ra khỏi miệng chữ C
function logo(plane) {
  const g = new THREE.Group(), a = Math.PI * 0.23, mid = 0.915, thick = 0.245;
  const mat = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.02, clippingPlanes: [plane] });
  // chữ C là một ống tròn uốn cong, hai đầu chụp nửa cầu nên bo mịn, không có cạnh
  const blue = mat(0x8496f7);
  const c = new THREE.Mesh(new THREE.TorusGeometry(mid, thick, 16, 48, Math.PI * 2 - a * 2), blue);
  c.rotation.z = a;
  g.add(c);
  for (const q of [a, -a]) {
    const end = new THREE.Mesh(new THREE.SphereGeometry(thick, 24, 16), blue);
    end.position.set(Math.cos(q) * mid, Math.sin(q) * mid, 0);
    g.add(end);
  }
  [0xffa48d, 0xffd576, 0x7fd6b2].forEach((color, i) => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.19, 24, 16), mat(color));
    dot.position.x = -0.22 + i * 0.52;
    g.add(dot);
  });
  return g;
}

// rải hạt trên bề mặt logo, tam giác càng lớn càng nhiều hạt
function sample(group, count) {
  group.updateMatrixWorld(true);
  const tris = [], tri = new THREE.Triangle();
  let total = 0;
  for (const m of group.children) {
    const pos = m.geometry.attributes.position, idx = m.geometry.index, n = idx ? idx.count : pos.count;
    const v = (i) => new THREE.Vector3().fromBufferAttribute(pos, idx ? idx.getX(i) : i).applyMatrix4(m.matrixWorld);
    for (let i = 0; i + 2 < n; i += 3) {
      const p = [v(i), v(i + 1), v(i + 2)];
      total += tri.set(...p).getArea();
      tris.push([total, p]);
    }
  }
  return Array.from({ length: count }, () => {
    const r = Math.random() * total;
    let lo = 0, hi = tris.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (tris[m][0] < r) lo = m + 1; else hi = m; }
    const [a, b, c] = tris[lo][1];
    let u = Math.random(), w = Math.random();
    if (u + w > 1) { u = 1 - u; w = 1 - w; }
    return a.clone().addScaledVector(b.clone().sub(a), u).addScaledVector(c.clone().sub(a), w);
  });
}

function stage3d(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const ratio = Math.min(devicePixelRatio, 1);
  renderer.setPixelRatio(ratio);
  renderer.localClippingEnabled = true;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.z = 8;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8890b0, 2.2));
  const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(3, 4, 6); scene.add(sun);
  const plane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 10), mark = logo(plane);
  scene.add(mark);

  const count = innerWidth < 700 ? 2500 : 5500;
  const from = sample(mark, count);
  // bụi gom thành vài đám loang lổ, trải rộng theo bề ngang màn hình
  const half = 8 * Math.tan(THREE.MathUtils.degToRad(18)) * (innerWidth / innerHeight);
  const clumps = [[-0.62, 0.9], [-0.25, 0.25], [0.12, -0.15], [0.66, 0.85], [0.6, -0.8], [-0.4, -0.9]];
  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5);
  const to = from.map((_, i) => {
    const [x, y] = clumps[i % clumps.length];
    return new THREE.Vector3(x * half + gauss() * Math.min(half * 0.28, 1.1), y + gauss() * 0.85, gauss() * 1.2);
  });
  const late = from.map(() => Math.random() * 0.25);
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(count * 3), end = new Float32Array(count * 3), begin = new Float32Array(count), col = new Float32Array(count * 3);
  const tones = [0xffffff, 0xd5ddf2, 0xbccaee, 0xa3b3f2, 0x8496f7].map((c) => new THREE.Color(c));
  for (let i = 0; i < count; i++) tones[Math.floor(Math.random() ** 1.6 * tones.length)].toArray(col, i * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  // đường bay của hạt được tính trên card đồ hoạ: dữ liệu chỉ gửi một lần, mỗi khung hình chỉ đổi thời gian
  from.forEach((a, i) => { a.toArray(pos, i * 3); to[i].toArray(end, i * 3); begin[i] = 1.7 + ((a.x + 1.7) / 3.4) * 1.3 + late[i] * 0.3; });
  geo.setAttribute('aTo', new THREE.BufferAttribute(end, 3));
  geo.setAttribute('aStart', new THREE.BufferAttribute(begin, 1));
  const uniforms = { uTime: { value: 0 }, uFit: { value: 1 }, uScale: { value: 1 }, uOpacity: { value: 0.95 } };
  const dust = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms, vertexColors: true, transparent: true, depthWrite: false,
    vertexShader: `
      attribute vec3 aTo;
      attribute float aStart;
      uniform float uTime, uFit, uScale;
      varying vec3 vColor;
      void main() {
        float k = 1.0 - pow(1.0 - clamp((uTime - aStart) / 1.4, 0.0, 1.0), 3.0);
        float i = float(gl_VertexID);
        vec3 a = vec3(position.xy * uFit, position.z);
        vec3 p = mix(a, aTo, k);
        p.x += sin(uTime * 1.6 + i) * 0.05 * k - max(0.0, uTime - 3.0) * 0.08;
        p.y += cos(uTime * 1.3 + i * 0.7) * 0.05 * k;
        if (uTime < aStart) p.z = 20.0; // chưa tới lượt thì giấu sau camera
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = 0.048 * uScale / -mv.z;
        vColor = color;
      }`,
    fragmentShader: `
      uniform float uOpacity;
      varying vec3 vColor;
      void main() {
        gl_FragColor = vec4(vColor, uOpacity);
        #include <colorspace_fragment>
      }`,
  }));
  dust.frustumCulled = false;
  scene.add(dust);

  // chỉ cấp lại bộ đệm khi cửa sổ đổi cỡ, không làm ở mỗi khung hình
  let w = 0, h = 0;
  const resize = () => {
    w = canvas.clientWidth; h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    uniforms.uScale.value = h * ratio * 0.5;
  };
  addEventListener('resize', resize);
  resize();
  renderer.compile(scene, camera); // biên dịch shader trước, tránh khựng giữa chừng

  return {
    draw(t) {
      const fit = Math.min(1, camera.aspect * 1.1); // màn hình dọc thì thu logo lại
      const grow = ramp(t, 0, 0.9), pop = 1 + 2.4 * (grow - 1) ** 3 + 1.4 * (grow - 1) ** 2;
      mark.scale.setScalar(Math.max(0.001, pop) * fit);
      mark.rotation.y = (1 - out(ramp(t, 0, 1.6))) * -2.2;
      const sweep = -1.7 + ramp(t, 1.7, 3.0) * 3.4; // vạch quét từ trái sang phải: logo mất dần, hạt bay ra
      plane.constant = t < 1.7 ? 10 : -sweep * fit;
      dust.visible = t >= 1.7;
      uniforms.uTime.value = t;
      uniforms.uFit.value = fit;
      uniforms.uOpacity.value = 0.95 - ramp(t, 4.6, 5.8) * 0.6; // bụi nhạt dần để tên nổi lên
      mark.visible = t < 3.1; // logo đã bị quét hết thì khỏi vẽ
      renderer.render(scene, camera);
    },
    dispose() {
      removeEventListener('resize', resize);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      renderer.dispose(); renderer.forceContextLoss();
    },
  };
}

/** Chạy intro trong #intro. Trả về promise, xong khi vào tới trang chủ. */
export function playIntro() {
  const root = document.getElementById('intro');
  if (!root) return Promise.resolve();
  // vào thẳng trang con (#tv2, #roblox…) thì bỏ qua intro
  if (location.hash && location.hash !== '#top') { root.remove(); return Promise.resolve(); }
  const el = (tag, cls, parent, text) => { const n = document.createElement(tag); n.className = cls; if (text) n.textContent = text; parent.append(n); return n; };
  const letters = (parent) => [...NAME].map((ch) => el('span', '', parent, ch === ' ' ? '\u00a0' : ch));
  const run = el('div', 'intro-run', root);
  const runChars = letters(run);
  const canvas = el('canvas', '', root);
  const title = el('div', 'intro-name', root);
  title.setAttribute('role', 'img');
  title.setAttribute('aria-label', NAME);
  const nameChars = letters(title);
  run.setAttribute('aria-hidden', 'true');
  const skip = el('button', 'intro-skip', root, 'Skip'); skip.type = 'button';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  return new Promise((done) => {
    let gl = null, t = still ? 7.4 : 0, last = performance.now(), leaving = false, frame = 0;
    if (!still) try { gl = stage3d(canvas); } catch (e) { console.warn('Intro không dùng được WebGL', e); }
    let runWidth = 0; // đo một lần, không đo lại ở mỗi khung hình
    const measure = () => { runWidth = 0; };
    addEventListener('resize', measure);
    const leave = () => {
      if (leaving) return;
      leaving = true;
      root.classList.add('out');
      cancelAnimationFrame(frame); // dừng intro ngay để nhường máy cho trang chính
      // done() gọi sau khi mờ xong: việc giải mã model nặng không làm giật hiệu ứng chuyển cảnh
      setTimeout(() => { gl?.dispose(); root.remove(); removeEventListener('keydown', esc); removeEventListener('resize', measure); done(); }, 500);
    };
    const esc = (e) => { if (e.key === 'Escape') leave(); };
    skip.onclick = leave;
    addEventListener('keydown', esc);
    const tick = (now) => {
      t += Math.min((now - last) / 1000, 0.066) * (t < NAME_AT ? SPEED : 1); // máy khựng khi đang tải model thì intro chậm lại chứ không nhảy cảnh
      last = now;
      gl?.draw(t);
      // chữ chạy hết màn hình từ phải sang trái, phía sau đám bụi
      const pass = ramp(t, 2.7, 4.7);
      run.style.transform = `translate(${innerWidth - pass * (innerWidth + (runWidth ||= run.offsetWidth))}px, -50%)`;
      if (!still) runChars.forEach((c, i) => { c.style.transform = `translateY(${Math.sin(t * 5 - i * 0.6) * 0.07}em)`; });
      // từng chữ cái chạy từ phải vào, nhún nhẹ rồi đứng thành tên ở giữa
      nameChars.forEach((c, i) => {
        const k = ramp(t, 4.6 + i * 0.07, 5.4 + i * 0.07);
        c.style.visibility = k > 0 ? 'visible' : 'hidden';
        // vài chữ (C, M, T, O) nhảy lần lượt sau khi cả tên đã vào chỗ: nảy 3 lần, thấp dần
        const n = still ? -1 : [0, 3, 6, 10].indexOf(i);
        const j = n < 0 ? 0 : ramp(t, 6.2 + n * 0.16, 7.5 + n * 0.16);
        const wave = Math.abs(Math.sin(j * Math.PI * 3)), up = wave * (1 - j) ** 1.3;
        const squash = j > 0 && j < 1 ? (1 - wave) ** 6 * (1 - j) * 0.22 : 0; // chạm đất thì bẹp nhẹ
        const y = -Math.sin(k * Math.PI) * 0.18 - up * 0.65;
        c.style.transform = `translate(${(1 - out(k)) * innerWidth}px, ${y}em) skewX(${(k - 1) * 14}deg) scale(${1 + squash}, ${1 - squash + up * 0.12})`;
      });
      if (t > 8.4) leave();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  });
}
