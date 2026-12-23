import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { THREE, studio, makeModel, placeholders, setMode, trinkets, box } from './scene.js';
import { profile, models, projects, process as steps, skills, journey, ui } from './content.js';

const $ = (s) => document.querySelector(s);
const el = (tag, text, parent) => { const n = document.createElement(tag); if (text) n.textContent = text; parent?.append(n); return n; };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get: () => { try { return localStorage.getItem('lang'); } catch { return null; } }, set: (v) => { try { localStorage.setItem('lang', v); } catch { /* bỏ qua */ } } };
let lang = store.get() === 'en' ? 'en' : 'vi';
let mode = 'color';
let current = null; // dự án đang mở
let hovered = null;

// ================= chữ =================
const ids = ['about', 'work', 'journey', 'contact'];
function render() {
  const t = ui[lang];
  document.documentElement.lang = lang;
  document.title = `${profile.name} | Portfolio`;
  $('#brand').textContent = profile.name;
  $('#lang').textContent = lang === 'vi' ? 'English' : 'Tiếng Việt';
  document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = t[n.dataset.t]; });
  $('#modes').setAttribute('aria-label', t.modes);
  $('#nav').replaceChildren(...t.nav.map((label, i) => { const a = el('a', label); a.href = '#' + ids[i]; return a; }));

  $('#skills').replaceChildren(...skills.map((s) => { const d = el('div'); el('dt', s.h[lang], d); el('dd', s.p[lang], d); return d; }));
  $('#projects').replaceChildren(...projects.map((p) => {
    const li = el('li'), b = el('button', '', li);
    b.type = 'button';
    el('b', p.title[lang], b); el('i', t.open, b); el('span', `${p.kind[lang]}, ${p.year}`, b);
    b.onclick = () => { location.hash = p.id; };
    b.onpointerenter = b.onfocus = () => { hovered = p.id; };
    b.onpointerleave = b.onblur = () => { hovered = null; };
    return li;
  }));
  $('#timeline').replaceChildren(...journey.map((j) => { const li = el('li'); el('time', j.time, li); el('h3', j.h[lang], li); el('p', j.p[lang], li); return li; }));
  $('#mail').textContent = profile.email;
  $('#socials').replaceChildren(...profile.socials.map((s) => {
    const li = el('li');
    if (s.url) { const a = el('a', s.label, li); a.href = s.url; a.target = '_blank'; a.rel = 'noopener'; } else li.textContent = s.label;
    return li;
  }));
  if (current) fillDetail(current);
}
$('#lang').onclick = () => { lang = lang === 'vi' ? 'en' : 'vi'; store.set(lang); render(); window.ScrollTrigger?.refresh(); };
$('#copyMail').onclick = async (e) => {
  const btn = e.currentTarget;
  try { await navigator.clipboard.writeText(profile.email); btn.textContent = ui[lang].copied; }
  catch { btn.textContent = ui[lang].copyFail; }
  setTimeout(() => { btn.textContent = ui[lang].copy; }, 2200);
};
render();

// ================= cảnh 3D chính =================
let main = null, view = null;
try { main = studio($('#stage')); view = studio($('#viewer')); }
catch (e) { console.warn('Thiết bị không hỗ trợ WebGL', e); $('#modes').hidden = true; }

const pointer = { x: 0, y: 0 };
addEventListener('pointermove', (e) => { pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = (e.clientY / innerHeight) * 2 - 1; });

let hero, plinth, mixer, actions = {}, orbit = [], stations = {}, path = [];
const applyMode = () => { if (!main) return; setMode(main.scene, mode); setMode(view.scene, mode); };

if (main) {
  const { scene } = main;
  // bục đứng
  plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.45, 0.3, 64), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }));
  plinth.position.y = 0.15; plinth.receiveShadow = plinth.castShadow = true;
  scene.add(plinth);

  hero = makeModel(models.avatar, placeholders.avatar, 2.6, (h) => {
    mixer = new THREE.AnimationMixer(h.userData.root);
    for (const c of h.userData.clips) actions[c.name.toLowerCase()] = mixer.clipAction(c);
    (actions.idle || Object.values(actions)[0])?.play();
    applyMode();
  });
  hero.position.y = 0.3;
  scene.add(hero);

  // asset bay quanh
  const items = models.assets.length ? models.assets.map((u) => makeModel(u, null, 0.6, applyMode)) : trinkets();
  orbit = items.map((o, i) => { scene.add(o); return { o, a: (i / items.length) * Math.PI * 2, y: 0.8 + (i % 3) * 0.75 }; });

  // 3 trạm dự án, xếp vòng cung phía trái
  projects.forEach((p, i) => {
    const g = new THREE.Group();
    const a = -Math.PI / 2 + (i - 1) * 0.46;
    g.position.set(Math.sin(a) * 6.5, 0, Math.cos(a) * 6.5);
    g.rotation.y = a + Math.PI;
    g.rotation.y = Math.PI / 2;
    box(1.9, 0.3, 1.9, 0xffffff, 0, 0.15, 0, g, 0.12);
    const m = makeModel(models.projects[p.id], placeholders[p.id], 2, applyMode);
    m.position.y = 0.35;
    g.add(m);
    g.userData = { m, id: p.id };
    stations[p.id] = g;
    scene.add(g);
  });

  // bậc thang hành trình, phía sau
  for (let i = 0; i < 6; i++) {
    const s = box(0.9, 0.25 + i * 0.28, 0.9, i % 2 ? 0x2b47f5 : 0xffffff, -2.6 + i * 1.02, (0.25 + i * 0.28) / 2, -7, scene, 0.08);
    path.push(s);
  }

  // bấm trực tiếp vào vật thể trong cảnh
  const ray = new THREE.Raycaster(), p2 = new THREE.Vector2();
  addEventListener('click', (e) => {
    if (current || e.target.closest('.copy,.bar,.modes')) return;
    p2.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(p2, main.camera);
    const hit = ray.intersectObjects(Object.values(stations), true)[0];
    if (hit) { let o = hit.object; while (o && !o.userData.id) o = o.parent; if (o) location.hash = o.userData.id; }
  });
}

document.querySelectorAll('#modes button').forEach((b) => {
  b.onclick = () => {
    mode = b.dataset.mode;
    document.querySelectorAll('#modes button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    applyMode();
  };
});

// ================= camera theo cuộn =================
// pos: vị trí camera, look: điểm nhìn, shift: đẩy chủ thể sang phải (+) hoặc trái (-)
const shots = [
  { pos: [1.2, 2.5, 8], look: [0, 1.55, 0], shift: 0.22 },
  { pos: [-5.6, 3.6, 6.6], look: [0, 1.6, 0], shift: -0.23 },
  { pos: [6.2, 5, 0.3], look: [-6.3, 0.9, 0], shift: 0.2 },
  { pos: [0.6, 4.2, 3.6], look: [0, 1.1, -7], shift: -0.22 },
  { pos: [0, 2.2, 7], look: [0, 1.6, 0], shift: 0.2 },
];
const sections = [...document.querySelectorAll('.scene')];
let progress = 0;
function readScroll() {
  const mid = scrollY + innerHeight / 2;
  const centers = sections.map((s) => s.offsetTop + s.offsetHeight / 2);
  let i = 0;
  while (i < centers.length - 2 && mid > centers[i + 1]) i++;
  progress = i + THREE.MathUtils.clamp((mid - centers[i]) / (centers[i + 1] - centers[i]), 0, 1);
  const active = sections[Math.round(progress)].id;
  document.querySelectorAll('#nav a').forEach((a) => a.setAttribute('aria-current', a.hash === '#' + active));
}
addEventListener('scroll', readScroll, { passive: true });

const va = new THREE.Vector3(), vb = new THREE.Vector3(), pos = new THREE.Vector3(...shots[0].pos), look = new THREE.Vector3(...shots[0].look);
let shift = shots[0].shift;
let intro = false; // đang chạy hiệu ứng xuất hiện của avatar

function updateMain(dt, time) {
  const { camera, renderer, scene } = main;
  const i = Math.min(Math.floor(progress), shots.length - 2), f = THREE.MathUtils.smootherstep(progress - i, 0, 1);
  const A = shots[i], B = shots[i + 1], k = still ? 1 : 1 - Math.exp(-dt * 5);
  const narrow = innerWidth < 860;
  va.set(...A.pos).lerp(vb.set(...B.pos), f);
  const tl = new THREE.Vector3(...A.look).lerp(vb.set(...B.look), f);
  if (narrow) va.sub(tl).multiplyScalar(1.45).add(tl);
  if (!still && !narrow) { va.x += pointer.x * 0.35; va.y -= pointer.y * 0.2; }
  pos.lerp(va, k); look.lerp(tl, k);
  shift += (THREE.MathUtils.lerp(A.shift, B.shift, f) - shift) * k;
  camera.position.copy(pos);
  camera.lookAt(look);
  const w = innerWidth, h = $('#stage').clientHeight;
  camera.aspect = w / h;
  camera.fov = w / h < 1.3 && !narrow ? 46 : 36;
  // lệch khung hình: desktop sang trái/phải, điện thoại đẩy chủ thể lên trên
  camera.setViewOffset(w, h, narrow ? 0 : -shift * w, narrow ? h * 0.22 : 0, w, h);
  renderer.render(scene, camera);

  const t = still ? 0 : time;
  // mỗi cảnh chỉ giữ vật thể của mình để không che chữ
  const near = (from, to) => THREE.MathUtils.clamp(Math.min(progress - from, to - progress) / 0.35 + 1, 0, 1);
  const show = (o, w) => { o.visible = w > 0.01; o.scale.setScalar(Math.max(w, 0.001)); };
  const stage = Math.max(near(-1, 1.15), near(3.85, 9));
  show(plinth, stage);
  if (!intro) show(hero, stage);
  const work = near(1.85, 2.15), road = near(2.85, 3.15);
  const about = THREE.MathUtils.clamp(1 - Math.abs(progress - 1), 0, 1);
  orbit.forEach((it, n) => {
    const a = it.a + t * 0.25, r = 2.1 + (1 - about) * 1.6;
    it.o.position.set(Math.cos(a) * r, it.y + Math.sin(t * 1.3 + n) * 0.14, Math.sin(a) * r);
    it.o.rotation.set(t * 0.5 + n, t * 0.35, 0);
    show(it.o, about * 1.1);
  });
  for (const g of Object.values(stations)) {
    const on = hovered === g.userData.id, m = g.userData.m;
    show(g, work);
    m.position.y += ((on ? 0.75 : 0.35) - m.position.y) * k;
    m.rotation.y = on ? m.rotation.y + dt * 1.4 : m.rotation.y + (Math.sin(t * 0.5) * 0.2 - m.rotation.y) * k;
  }
  path.forEach((s, n) => {
    s.visible = road > 0.01;
    s.scale.y = Math.max(0.001, THREE.MathUtils.clamp(road * 1.5 - n * 0.09, 0, 1));
    s.position.y = ((0.25 + n * 0.28) * s.scale.y) / 2;
  });

  mixer?.update(still ? 0 : dt);
  const waving = progress > 3.6;
  if (actions.wave && actions.idle) {
    const [on, off] = waving ? [actions.wave, actions.idle] : [actions.idle, actions.wave];
    if (!on.isRunning()) { off.fadeOut(0.3); on.reset().fadeIn(0.3).play(); }
  }
  const { head, arms } = hero.userData;
  if (head) {
    head.rotation.y += (pointer.x * 0.5 - head.rotation.y) * k;
    head.rotation.x += (pointer.y * 0.2 - head.rotation.x) * k;
    arms[1].rotation.z += ((waving ? 2.55 + Math.sin(t * 7) * 0.3 : 0.08) - arms[1].rotation.z) * k;
    arms[0].rotation.z = -0.08;
  }
}

// ================= trang chi tiết =================
let viewModel, controls;
if (view) {
  controls = new OrbitControls(view.camera, $('#viewer'));
  controls.enablePan = false; controls.enableDamping = true;
  controls.minDistance = 3; controls.maxDistance = 10;
  controls.autoRotate = !still; controls.autoRotateSpeed = 1.2;
}
function fillDetail(p) {
  const t = ui[lang];
  $('#dTitle').textContent = p.title[lang];
  $('#dSummary').textContent = p.summary[lang];
  $('#dMeta').replaceChildren(...[[t.role, p.role[lang]], [t.tools, p.tools], [t.year, p.year]].map(([a, b]) => { const d = el('div'); el('dt', a, d); el('dd', b, d); return d; }));
  $('#dBody').replaceChildren(...(p.steps || steps).flatMap((s) => [el('h3', s.h[lang]), el('p', s.p[lang])]));
  $('#dShots').replaceChildren(...(p.shots.length ? p.shots.map((src) => { const i = el('img'); i.src = src; i.alt = p.title[lang]; i.loading = 'lazy'; return i; }) : [el('div', t.shot)]));
  $('#next').textContent = `${t.next}: ${projects[(projects.indexOf(p) + 1) % projects.length].title[lang]}`;
}
function route() {
  const p = projects.find((x) => '#' + x.id === location.hash) || null;
  const box_ = $('#detail');
  if (!p) {
    if (current) { current = null; box_.hidden = true; document.body.classList.remove('locked'); $('main').inert = false; }
    return;
  }
  const opening = !current;
  current = p;
  fillDetail(p);
  box_.hidden = false;
  document.body.classList.add('locked');
  $('main').inert = true;
  box_.querySelector('article').scrollTop = 0;
  if (view) {
    if (viewModel) view.scene.remove(viewModel);
    viewModel = makeModel(models.projects[p.id], placeholders[p.id], 2.4, applyMode);
    view.scene.add(viewModel);
    view.camera.position.set(3.2, 2.8, 4.6);
    controls.target.set(0, 0.9, 0);
    applyMode();
  }
  if (opening && !still) window.gsap?.fromTo(box_, { clipPath: 'circle(0% at 25% 60%)' }, { clipPath: 'circle(150% at 25% 60%)', duration: 0.8, ease: 'power3.inOut', clearProps: 'clipPath' });
  $('#close').focus({ preventScroll: true });
}
const closeDetail = () => { history.replaceState(null, '', location.pathname + location.search + '#work'); route(); $('#work').scrollIntoView({ behavior: 'instant' }); };
$('#close').onclick = closeDetail;
$('#next').onclick = () => { location.hash = projects[(projects.indexOf(current) + 1) % projects.length].id; };
addEventListener('keydown', (e) => { if (e.key === 'Escape' && current) closeDetail(); });
addEventListener('hashchange', route);

// ================= vòng lặp =================
function resize() {
  if (!main) return;
  main.renderer.setSize(innerWidth, $('#stage').clientHeight, false);
  readScroll();
}
addEventListener('resize', resize);
resize();
route();
applyMode();

if (main) {
  const clock = new THREE.Clock();
  let time = 0;
  main.renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    time += dt;
    if (current) {
      const c = $('#viewer'), w = c.clientWidth, h = c.clientHeight;
      view.renderer.setSize(w, h, false);
      view.camera.aspect = w / h; view.camera.updateProjectionMatrix();
      controls.update();
      view.renderer.render(view.scene, view.camera);
    } else updateMain(dt, time);
  });
}

// ================= chuyển động chữ =================
if (window.gsap && !still) {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('#home .copy > *', { y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
  if (main && progress < 0.5) {
    intro = true;
    gsap.from(hero.scale, { x: 0, y: 0, z: 0, duration: 1.2, delay: 0.2, ease: 'elastic.out(1, 0.6)', onComplete: () => { intro = false; } });
  }
  gsap.fromTo('#timeline', { '--grow': 0 }, { '--grow': 1, ease: 'none', scrollTrigger: { trigger: '#journey', start: 'top 70%', end: 'center center', scrub: true } });
}
