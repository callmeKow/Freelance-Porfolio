import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { THREE, studio, makeModel, fetchModel, placeholders, setMode, trinkets, box } from './scene.js';
import { renderRoblox, tickRoblox, isRobloxOpen, startRoblox } from './roblox.js';
import { icons } from './icons.js';
import { profile, models, projects, process as steps, skills, journey, team, roblox, services, clients, proofs, reviews, showClientSlots, samples, faq, ui } from './content.js';

const $ = (s) => document.querySelector(s);
const el = (tag, text, parent) => { const n = document.createElement(tag); if (text) n.textContent = text; parent?.append(n); return n; };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get: () => { try { return localStorage.getItem('lang'); } catch { return null; } }, set: (v) => { try { localStorage.setItem('lang', v); } catch { /* bỏ qua */ } } };
let lang = store.get() === 'vi' ? 'vi' : 'en'; // mặc định tiếng Anh, nhớ lựa chọn của người xem
let mode = 'color';
let current = null; // dự án đang mở
let hovered = null;

// ================= chữ =================
const gmail = (body = '') => `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent('Portfolio')}&body=${encodeURIComponent(body)}`;
const ids = ['about', 'services', 'work', 'journey', 'team', 'reviews', 'faq', 'contact'];
// khách hàng, minh chứng, đánh giá: chỉ hiện dữ liệu thật, phần trống là ô chờ (tắt bằng showClientSlots)
function renderClients() {
  const t = ui[lang];
  const people = clients.map((c) => {
    const li = el('li');
    if (c.logo) { const i = el('img', '', li); i.src = c.logo; i.alt = c.name; }
    if (c.url) link(c.name, c.url, el('b', '', li)); else el('b', c.name, li);
    el('span', [c.work?.[lang], c.year].filter(Boolean).join(', '), li);
    return li;
  });
  const shots = proofs.map((p) => { const f = el('figure'); f.append(picture(p.image, p.caption[lang])); el('figcaption', p.caption[lang], f); return f; });
  const quotes = reviews.map((r) => {
    const li = el('li');
    if (r.stars) stars(r.stars, li);
    el('blockquote', r.quote[lang], li);
    if (r.photo) { const i = el('img', '', li); i.src = r.photo; i.alt = r.name; }
    el('b', r.name, li); el('span', r.role, li);
    if (r.url) link(t.source, r.url, li);
    return li;
  });

  const fill = (id, head, real, empty) => {
    const items = real.length ? real : empty;
    $(id).replaceChildren(...items);
    $(id).hidden = !items.length;
    if (head) $(head).hidden = !items.length;
    return items.length;
  };
  // thẻ minh hoạ, luôn gắn nhãn "Mẫu"
  const sample = (tag, build) => {
    const n = el(tag); n.className = 'sample-card';
    const badge = el('em', t.sampleTag, n); badge.className = 'badge';
    build(n);
    return n;
  };
  const demo = (list, make) => (showClientSlots ? list.map(make) : []);
  const stars = (count, parent) => { const s = el('p', '★'.repeat(count) + '☆'.repeat(5 - count), parent); s.className = 'stars'; s.setAttribute('aria-label', `${count}/5`); };
  const total = fill('#clientList', null, people, demo(samples.clients, (c) => sample('li', (n) => {
      const mark = el('i', c.name[lang].slice(-1), n); mark.setAttribute('aria-hidden', 'true');
      el('b', c.name[lang], n); el('span', `${c.work[lang]}, ${c.year}`, n);
    })))
    + fill('#proofList', '#proofHead', shots, demo(samples.proofs, (p) => sample('div', (n) => { el('b', p.title[lang], n); el('span', p.text[lang], n); })))
    + fill('#reviewList', '#quoteHead', quotes, demo(samples.reviews, (r) => sample('li', (n) => {
      stars(r.stars, n); el('blockquote', r.quote[lang], n); el('b', r.name[lang], n); el('span', r.role[lang], n);
    })));
  $('#slotNote').hidden = !showClientSlots || (clients.length && proofs.length && reviews.length);
  $('#reviews').hidden = !total;
  const nav = document.querySelector('#nav a[href="#reviews"]');
  if (nav) nav.hidden = !total;
}

function render() {
  const t = ui[lang];
  document.documentElement.lang = lang;
  document.title = `${profile.name} | Portfolio`;
  $('#brand').textContent = profile.name;
  $('#lang').textContent = lang === 'vi' ? 'English' : 'Tiếng Việt';
  document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = t[n.dataset.t]; });
  $('#modes').setAttribute('aria-label', t.modes);
  $('#nav').replaceChildren(...t.nav.map((label, i) => { const a = el('a', label); a.href = '#' + ids[i]; return a; }));
  const rLink = el('a', t.rNav, $('#nav'));
  rLink.href = '#roblox';
  $('#rLang').textContent = $('#lang').textContent;
  renderRoblox(lang);
  $('#serviceList').replaceChildren(...services.map((x) => {
    const li = el('li'); el('h3', x.name[lang], li); el('p', x.text[lang], li);
    const list = el('ul', '', li); x.get[lang].forEach((g) => el('li', g, list));
    return li;
  }));
  renderClients();
  const opened = [...$('#faqList').children].map((d) => d.open);
  $('#faqList').replaceChildren(...faq.map((f, i) => { const d = el('details'); el('summary', f.q[lang], d); el('p', f.a[lang], d); d.open = !!opened[i]; return d; }));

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
  $('#members').replaceChildren(...team.map((m) => {
    const li = el('li');
    const face = el(m.photo ? 'img' : 'span', m.photo ? '' : m.name.trim().split(' ').pop()[0], li);
    if (m.photo) { face.src = m.photo; face.alt = m.name; }
    const d = el('div', '', li);
    const link = el('a', m.name, el('h3', '', d));
    link.href = '#' + m.id;
    el('b', m.role[lang], d); el('p', m.bio[lang], d);
    return li;
  }));
  const chosen = $('#fService').selectedIndex;
  $('#fService').replaceChildren(...t.services.map((x) => el('option', x)));
  $('#fService').selectedIndex = Math.max(chosen, 0);
  $('#status').textContent = '';
  $('#promoClose')?.setAttribute('aria-label', t.promoClose);
  const socials = [['Facebook', 'facebook', profile.facebook], ['Discord', 'discord', profile.discord], ['X (Twitter)', 'x', profile.x], ['Gmail', 'gmail', `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}`]];
  $('#socials').replaceChildren(...socials.filter(([, , url]) => url).map(([label, key, url]) => {
    const li = el('li'), a = el('a', '', li);
    a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.title = label; a.setAttribute('aria-label', label);
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
    path.setAttribute('d', icons[key].path);
    svg.append(path); a.append(svg);
    a.style.setProperty('--brand', icons[key].color);
    return li;
  }));
  if (current) fillDetail(current);
}
$('#lang').onclick = () => { lang = lang === 'vi' ? 'en' : 'vi'; store.set(lang); render(); window.ScrollTrigger?.refresh(); };
$('#promoClose').onclick = () => { $('#promo').remove(); document.body.classList.add('no-promo'); window.ScrollTrigger?.refresh(); };

// Bấm Send: soạn sẵn thư từ form rồi mở Gmail (điện thoại: mở ứng dụng mail). Người gửi tự bấm gửi trong đó.
function compose(data) {
  const t = ui[lang];
  const fill = (text) => text.replace(/\{(\w+)\}/g, (_, k) => data[k].trim());
  const subject = fill(t.mailSubject), body = fill(t.mailBody);
  const q = encodeURIComponent;
  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${q(profile.email)}&su=${q(subject)}&body=${q(body)}`,
    app: `mailto:${profile.email}?subject=${q(subject)}&body=${q(body.replace(/\n/g, '\r\n'))}`,
  };
}
$('#form').onsubmit = (e) => {
  e.preventDefault();
  const t = ui[lang], mail = compose(Object.fromEntries(new FormData(e.target)));
  const phone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (phone) location.href = mail.app;
  else { const tab = window.open(mail.gmail, '_blank'); if (tab) tab.opener = null; }
  // không biết chắc cửa sổ đã mở hay chưa, nên luôn để sẵn link
  const out = $('#status');
  out.textContent = t.opening + ' ';
  for (const [label, href] of [[t.viaGmail, mail.gmail], [t.viaApp, mail.app]]) {
    const a = el('a', label, out);
    a.href = href; a.target = '_blank'; a.rel = 'noopener';
    out.append(' ');
  }
};
// giữ nội dung đang gõ khi trang được cập nhật
const fields = ['fName', 'fEmail', 'fService', 'fMessage'];
window.claude?.hot?.snapshot(() => Object.fromEntries(fields.map((f) => [f, $('#' + f).value])));
render();
const restore = (d) => fields.forEach((f) => { if (d[f]) $('#' + f).value = d[f]; });
if (window.claude?.hot?.ready) window.claude.hot.ready(restore); else restore(window.claude?.hot?.data ?? {});

// ================= tải sẵn =================
const booted = new Promise((open) => {
  const modelFiles = [models.avatar, ...models.team, ...Object.values(models.projects), ...models.assets, ...team.flatMap((m) => m.assets.map((a) => a.file))];
  const imageFiles = [...projects.flatMap((p) => p.shots), ...team.flatMap((m) => [m.photo, ...m.images.map((i) => i.file)]), ...roblox.games.map((g) => g.image), ...clients.map((c) => c.logo), ...proofs.map((p) => p.image), ...reviews.map((r) => r.photo)];
  const image = (src) => new Promise((done, fail) => { const i = new Image(); i.onload = done; i.onerror = fail; i.src = src; });
  const jobs = [...[...new Set(modelFiles.filter(Boolean))].map((u) => () => fetchModel(u)), ...[...new Set(imageFiles.filter(Boolean))].map((u) => () => image(u))];
  const close = () => { $('#boot').classList.add('done'); open(); };
  let finished = 0;
  if (!jobs.length) return close();
  setTimeout(() => { $('#skip').hidden = false; }, 6000); // mạng chậm thì cho vào trước, phần còn lại tải tiếp
  $('#skip').onclick = close;
  for (const job of jobs) job().catch((e) => console.warn('Không tải sẵn được', e)).finally(() => {
    $('#bootBar').value = ++finished / jobs.length;
    if (finished === jobs.length) close();
  });
});

// ================= cảnh 3D chính =================
let main = null, view = null;
try { main = studio($('#stage')); view = studio($('#viewer')); }
catch (e) { console.warn('Thiết bị không hỗ trợ WebGL', e); $('#modes').hidden = true; }

const pointer = { x: 0, y: 0 };
addEventListener('pointermove', (e) => { pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = (e.clientY / innerHeight) * 2 - 1; });

let hero, plinth, mixer, actions = {}, orbit = [], stations = {}, path = [], crew = [];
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

  // 3 nhân vật của team
  [0xff7a59, 0x2b47f5, 0x3fbf8f].forEach((color, n) => {
    const m = makeModel(models.team[n], () => placeholders.avatar(color), 2.6, applyMode);
    m.position.set(9 + (n - 1) * 1.5, 0, n === 1 ? 0.5 : 0);
    m.userData.id = team[n].id;
    crew.push(m);
    scene.add(m);
  });

  // bấm trực tiếp vào vật thể trong cảnh
  const ray = new THREE.Raycaster(), p2 = new THREE.Vector2();
  addEventListener('click', (e) => {
    if (current || e.target.closest('.copy,.bar,.modes,.promo,.plain')) return;
    p2.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY - offset) / $('#stage').clientHeight) * 2 + 1);
    ray.setFromCamera(p2, main.camera);
    const hit = ray.intersectObjects([...Object.values(stations), ...crew].filter((o) => o.visible), true)[0];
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
  { pos: [9, 3, 9.5], look: [9, 1.4, 0], shift: 0.23 },
  { pos: [0, 2.2, 7.5], look: [0, 1.6, 0], shift: -0.22 },
];
const sections = [...document.querySelectorAll('.scene')];
let progress = 0;
function readScroll() {
  const mid = scrollY + innerHeight / 2;
  const centers = sections.map((s) => s.offsetTop + s.offsetHeight / 2);
  let i = 0;
  while (i < centers.length - 2 && mid > centers[i + 1]) i++;
  progress = i + THREE.MathUtils.clamp((mid - centers[i]) / (centers[i + 1] - centers[i]), 0, 1);
  // mục đang xem (kể cả các mục nền đặc) và trạng thái thanh trên cùng
  const current_ = [...document.querySelectorAll('.scene, .plain:not([hidden])')].filter((s) => s.offsetTop <= mid).pop() || sections[0];
  const active = current_.id;
  $('#modes').classList.toggle('away', current_.classList.contains('plain'));
  $('.bar').classList.toggle('solid-bar', scrollY > 24);
  followPlain();
}

// Giữa hai cảnh 3D có mục nền đặc (.plain): cảnh 3D cuộn lên/xuống cùng mục của nó như nội dung thường,
// camera đứng yên ở cảnh đó, nên nhân vật không biến mất hay đổi góc khi chưa cuộn qua hết.
let offset = 0;
function followPlain() {
  const stage = $('#stage'), h = stage.clientHeight;
  let next = 0;
  for (let n = 0; n < sections.length - 1; n++) {
    const gap = [...document.querySelectorAll('.plain:not([hidden])')]
      .filter((s) => s.offsetTop > sections[n].offsetTop && s.offsetTop < sections[n + 1].offsetTop);
    if (!gap.length) continue;
    const top = gap[0].getBoundingClientRect().top, bottom = gap.at(-1).getBoundingClientRect().bottom;
    // đang ở giữa hai cảnh này thì không cho camera lướt dở dang
    const mid = innerHeight / 2;
    if (progress > n && progress < n + 1) progress = (top + bottom) / 2 > mid ? n : n + 1;
    if (top >= h || bottom <= 0) continue;
    if (top > 0 && top >= h - bottom) { next = top - h; progress = n; } // cảnh trên đang rời màn hình
    else { next = Math.min(bottom, h); progress = n + 1; } // cảnh dưới đang đi vào
  }
  if (Math.abs(progress - lastProgress) >= 0.5) snap = true;
  lastProgress = progress;
  offset = next;
  stage.style.transform = offset ? `translateY(${offset}px)` : '';
}
let lastProgress = 0, snap = false;
addEventListener('scroll', readScroll, { passive: true });

const va = new THREE.Vector3(), vb = new THREE.Vector3(), pos = new THREE.Vector3(...shots[0].pos), look = new THREE.Vector3(...shots[0].look);
let shift = shots[0].shift;
let intro = false; // đang chạy hiệu ứng xuất hiện của avatar

function updateMain(dt, time) {
  const { camera, renderer, scene } = main;
  const i = Math.min(Math.floor(progress), shots.length - 2), f = THREE.MathUtils.smootherstep(progress - i, 0, 1);
  const A = shots[i], B = shots[i + 1], k = still || snap ? 1 : 1 - Math.exp(-dt * 5);
  snap = false;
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
  const stage = Math.max(near(-1, 1.15), near(4.85, 9));
  show(plinth, stage);
  if (!intro) show(hero, stage);
  const work = near(1.85, 2.15), road = near(2.85, 3.15), crewW = near(3.85, 4.15);
  crew.forEach((m, n) => { show(m, crewW); m.position.y = Math.max(0, Math.sin(t * 2 + n * 2)) * 0.12; });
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
  const waving = progress > 4.6;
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
let viewMixer = null, assetIndex = 0;
const meta = (rows) => $('#dMeta').replaceChildren(...rows.map(([a, b]) => { const d = el('div'); el('dt', a, d); el('dd', b, d); return d; }));

function showModel(url, sample) {
  if (!view) return;
  if (viewModel) view.scene.remove(viewModel);
  viewMixer = null;
  const status = $('#load');
  status.textContent = url ? ui[lang].loading : '';
  const holder = makeModel(url, url ? null : placeholders[sample] || placeholders.island, 2, (h) => {
    if (h !== viewModel) return; // người xem đã chọn model khác
    status.textContent = '';
    if (h.userData.clips.length) { viewMixer = new THREE.AnimationMixer(h.userData.root); viewMixer.clipAction(h.userData.clips[0]).play(); }
    applyMode();
  }, () => { if (holder === viewModel) status.textContent = ui[lang].loadFail; });
  viewModel = holder;
  view.scene.add(holder);
  view.camera.position.set(3.2, 2.8, 4.6);
  controls.target.set(0, 1, 0);
  applyMode();
}

function fillProject(p) {
  const t = ui[lang];
  $('#dTitle').textContent = p.title[lang];
  $('#dSummary').textContent = p.summary[lang];
  meta([[t.role, p.role[lang]], [t.tools, p.tools], [t.year, p.year]]);
  $('#dBody').replaceChildren(...(p.steps || steps).flatMap((s) => [el('h3', s.h[lang]), el('p', s.p[lang])]));
  $('#dShots').replaceChildren(...(p.shots.length ? p.shots.map((src) => picture(src, p.title[lang])) : [el('div', t.shot)]));
  $('#next').textContent = `${t.next}: ${projects[(projects.indexOf(p) + 1) % projects.length].title[lang]}`;
}

function picture(src, caption) {
  const b = el('button');
  b.type = 'button'; b.className = 'pic';
  const img = el('img', '', b);
  img.src = src; img.alt = caption; img.loading = 'lazy';
  b.onclick = () => { $('#zoomImg').src = src; $('#zoomImg').alt = caption; $('#zoomClose').textContent = ui[lang].closeImage; $('#zoom').showModal(); };
  return b;
}
$('#zoomClose').onclick = () => $('#zoom').close();

function fillMember(m) {
  const t = ui[lang];
  $('#dTitle').textContent = m.name;
  $('#dSummary').textContent = m.bio[lang];
  meta([[t.role, m.role[lang]]]);
  if (m.url) { const d = el('div', '', $('#dMeta')); el('dt', t.profile, d); const a = el('a', m.url.replace(/^https?:\/\//, ''), el('dd', '', d)); a.href = m.url; a.target = '_blank'; a.rel = 'noopener'; }
  const list = el('div'); list.className = 'assets';
  const info = el('p');
  const pick = (i) => {
    assetIndex = i;
    [...list.children].forEach((c, n) => c.setAttribute('aria-pressed', n === i));
    info.textContent = m.assets[i].info?.[lang] ?? '';
  };
  m.assets.forEach((x, i) => { const b = el('button', x.name[lang], list); b.type = 'button'; b.onclick = () => { pick(i); showModel(x.file, x.sample); }; });
  if (m.assets.length) pick(Math.min(assetIndex, m.assets.length - 1));
  $('#dBody').replaceChildren(el('h3', t.assets3d), list, info, el('h3', t.art2d));
  $('#dShots').replaceChildren(...m.images.map((x) => {
    const f = el('figure');
    if (x.file) f.append(picture(x.file, x.caption[lang])); else el('div', t.shot, f);
    el('figcaption', x.caption[lang], f);
    return f;
  }));
  $('#next').textContent = `${t.nextMember}: ${team[(team.indexOf(m) + 1) % team.length].name}`;
}

const isMember = (x) => team.includes(x);
const fillDetail = (x) => (isMember(x) ? fillMember(x) : fillProject(x));

function route() {
  const item = [...projects, ...team].find((x) => '#' + x.id === location.hash) || null;
  const panel = $('#detail');
  if ($('#zoom').open) $('#zoom').close();
  if (!item) {
    if (current) { current = null; panel.hidden = true; document.body.classList.remove('locked'); $('main').inert = false; }
    return;
  }
  const opening = !current;
  current = item;
  assetIndex = 0;
  panel.hidden = false;
  document.body.classList.add('locked');
  $('main').inert = true;
  fillDetail(item);
  panel.querySelector('article').scrollTop = 0;
  if (isMember(item)) showModel(item.assets[0]?.file, item.assets[0]?.sample);
  else showModel(models.projects[item.id], item.id);
  if (opening && !still) window.gsap?.fromTo(panel, { clipPath: 'circle(0% at 25% 60%)' }, { clipPath: 'circle(150% at 25% 60%)', duration: 0.8, ease: 'power3.inOut', clearProps: 'clipPath' });
  $('#close').focus({ preventScroll: true });
}
const closeDetail = () => {
  const back = isMember(current) ? 'team' : 'work';
  history.replaceState(null, '', location.pathname + location.search + '#' + back);
  route();
  $('#' + back).scrollIntoView({ behavior: 'instant' });
};
$('#close').onclick = closeDetail;
$('#next').onclick = () => { const list = isMember(current) ? team : projects; location.hash = list[(list.indexOf(current) + 1) % list.length].id; };
addEventListener('keydown', (e) => { if (e.key === 'Escape' && current && !$('#zoom').open) closeDetail(); });
addEventListener('hashchange', route);

// menu điện thoại
const setMenu = (open) => { document.body.classList.toggle('menu-open', open); $('#menu').setAttribute('aria-expanded', open); };
$('#menu').onclick = () => setMenu(!document.body.classList.contains('menu-open'));
$('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
addEventListener('click', (e) => { if (!e.target.closest('.bar')) setMenu(false); });

// ================= vòng lặp =================
function resize() {
  if (!main) return;
  main.renderer.setSize(innerWidth, $('#stage').clientHeight, false);
  readScroll();
}
addEventListener('resize', resize);
resize();
route();
startRoblox();
applyMode();

if (main) {
  const clock = new THREE.Clock();
  let time = 0;
  main.renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    time += dt;
    if (isRobloxOpen()) tickRoblox(dt, time);
    else if (current) {
      const c = $('#viewer'), w = c.clientWidth, h = c.clientHeight;
      view.renderer.setSize(w, h, false);
      view.camera.aspect = w / h; view.camera.updateProjectionMatrix();
      controls.update();
      viewMixer?.update(still ? 0 : dt);
      view.renderer.render(view.scene, view.camera);
    } else updateMain(dt, time);
  });
}

// ================= chuyển động chữ =================
if (window.gsap && !still) {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  booted.then(() => {
  gsap.from('#home .copy > *', { y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
  if (main && progress < 0.5) {
    intro = true;
    gsap.from(hero.scale, { x: 0, y: 0, z: 0, duration: 1.2, delay: 0.2, ease: 'elastic.out(1, 0.6)', onComplete: () => { intro = false; } });
  }
  });
  gsap.fromTo('#timeline', { '--grow': 0 }, { '--grow': 1, ease: 'none', scrollTrigger: { trigger: '#journey', start: 'top 70%', end: 'center center', scrub: true } });
}
