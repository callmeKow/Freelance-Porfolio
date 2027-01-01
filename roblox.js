// Trang "Hành trình Roblox của team" (hash #roblox): cuộn đến đâu, cả team nhảy đến mốc đó.
import { THREE, fit, studio, placeholders, box } from './scene.js';
import { roblox, games, ui } from './content.js';

const $ = (s) => document.querySelector(s);
const el = (tag, text, parent) => { const n = document.createElement(tag); if (text) n.textContent = text; parent?.append(n); return n; };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const page = $('#roblox');
const COLORS = [0xff7a59, 0xffc53d, 0x3fbf8f, 0x2b47f5];
const spot = (i) => new THREE.Vector3(i * 3, 1 + i * 0.65, i % 2 ? -1 : 0);

export const isRobloxOpen = () => !page.hidden;

export function renderRoblox(lang) {
  const t = ui[lang];
  $('#rMilestones').replaceChildren(...roblox.milestones.map((m) => {
    const s = el('section'), card = el('div', '', s);
    el('time', m.time, card); el('h2', m.title[lang], card); el('p', m.text[lang], card);
    return s;
  }));
  // cùng một danh sách game cho mục "Our games" trên trang chính và cuối trang này
  for (const id of ['#gameList', '#rGames']) {
    const items = games.map((g) => {
      const li = el('li');
      if (g.image) { const i = el('img', '', li); i.src = g.image; i.alt = g.name[lang]; }
      if (g.active) el('span', 'Active', li).className = 'live';
      el('h3', g.name[lang], li); el('p', g.text[lang], li);
      if (g.url) { const a = el('a', t.play, li); a.className = 'play'; a.href = g.url; a.target = '_blank'; a.rel = 'noopener'; }
      return li;
    });
    if (!items.length) { const li = el('li', t.gamesEmpty); li.className = 'empty'; items.push(li); }
    $(id).replaceChildren(...items);
  }
}

// ---------- cảnh 3D ----------
let world = null, crew = [];
function build() {
  try { world = studio($('#rStage')); } catch (e) { console.warn('Không dựng được cảnh Roblox', e); return; }
  const count = roblox.milestones.length + 2; // mở đầu + các mốc + game
  for (let i = 0; i < count; i++) {
    const p = spot(i), color = COLORS[i % COLORS.length];
    box(2.1, 0.4, 2.1, color, p.x, p.y - 0.2, p.z, world.scene, 0.08);
    for (const a of [-0.7, 0.7]) for (const b of [-0.7, 0.7]) box(0.3, 0.1, 0.3, color, p.x + a, p.y + 0.04, p.z + b, world.scene, 0.05);
  }
  const end = spot(count - 1);
  box(0.08, 1.8, 0.08, 0x22263a, end.x + 0.8, end.y + 0.9, end.z - 0.7, world.scene, 0.02);
  box(0.8, 0.5, 0.05, 0xff7a59, end.x + 1.2, end.y + 1.55, end.z - 0.7, world.scene, 0.01);
  crew = [0xff7a59, 0x2b47f5, 0x3fbf8f].map((c) => {
    const a = placeholders.avatar(c);
    a.scale.setScalar(0.45);
    world.scene.add(a);
    return a;
  });
}

let progress = 0, smooth = 0;
function read() {
  const parts = [...page.querySelectorAll('.r-body section')];
  const mid = page.scrollTop + page.clientHeight / 2;
  const c = parts.map((s) => s.offsetTop + s.offsetHeight / 2);
  if (c.length < 2) return;
  let i = 0;
  while (i < c.length - 2 && mid > c[i + 1]) i++;
  progress = i + THREE.MathUtils.clamp((mid - c[i]) / (c[i + 1] - c[i]), 0, 1);
}
page.addEventListener('scroll', read, { passive: true });

export function tickRoblox(dt, time) {
  if (!world) return;
  const { renderer, scene, camera } = world;
  smooth += (progress - smooth) * (still ? 1 : 1 - Math.exp(-dt * 6));
  const w = page.clientWidth, h = page.clientHeight, narrow = w < 860;
  fit(renderer, w, h);
  crew.forEach((a, n) => {
    // mỗi người nhảy lệch nhau một nhịp
    const s = THREE.MathUtils.clamp(smooth - n * 0.08 + 0.08, 0, roblox.milestones.length + 1);
    const i = Math.min(Math.floor(s), roblox.milestones.length), f = THREE.MathUtils.smoothstep(s - i, 0.15, 0.85);
    a.position.lerpVectors(spot(i), spot(i + 1), f);
    a.position.x += (n - 1) * 0.55;
    a.position.y += Math.sin(Math.PI * f) * 1.1 + (still ? 0 : Math.max(0, Math.sin(time * 3 + n * 2)) * 0.06);
    a.userData.arms[1].rotation.z = Math.sin(Math.PI * f) * 2.4;
    a.userData.arms[0].rotation.z = -Math.sin(Math.PI * f) * 2.4;
  });
  const i = Math.min(Math.floor(smooth), roblox.milestones.length), at = spot(i).lerp(spot(i + 1), smooth - i);
  camera.position.set(at.x + 2.5, at.y + 3.2, at.z + (narrow ? 13 : 9));
  camera.lookAt(at.x, at.y + 0.6, at.z);
  camera.aspect = w / h;
  camera.setViewOffset(w, h, narrow ? 0 : -w * 0.2, narrow ? h * 0.2 : 0, w, h);
  renderer.render(scene, camera);
}

// ---------- mở và đóng ----------
let wasOpen = false;
function route() {
  const open = location.hash === '#roblox';
  if (open === wasOpen) return;
  wasOpen = open;
  page.hidden = !open;
  document.body.classList.toggle('locked', open);
  $('main').inert = open;
  if (open) {
    if (!world) build();
    page.scrollTop = 0; progress = smooth = 0;
    $('#rBack').focus({ preventScroll: true });
  } else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
}
addEventListener('hashchange', route);
export const startRoblox = route;
$('#rLang').onclick = () => { $('#lang').click(); read(); };
