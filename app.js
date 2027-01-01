import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { THREE, fit, studio, makeModel, fetchModel, placeholders, setMode, trinkets, box } from './scene.js';
import { renderRoblox, tickRoblox, isRobloxOpen, startRoblox } from './roblox.js';
import { renderMember, tickMember } from './member.js';
import { playIntro } from './intro.js';
import { gadgetSets, gadgetPreview } from './gadgets.js';
import { makeReveal } from './fx.js';
import { artist } from './artists.js';
import { icons, toolIcons } from './icons.js';
import { profile, models, projects, process as steps, skills, team, games, services, clients, proofs, reviews, showClientSlots, samples, faq, ui, hireSteps, toolStack, capabilities, promises } from './content.js';

const $ = (s) => document.querySelector(s);
const el = (tag, text, parent) => { const n = document.createElement(tag); if (text) n.textContent = text; parent?.append(n); return n; };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get: () => { try { return localStorage.getItem('lang'); } catch { return null; } }, set: (v) => { try { localStorage.setItem('lang', v); } catch { /* bỏ qua */ } } };
let lang = store.get() === 'vi' ? 'vi' : 'en'; // mặc định tiếng Anh, nhớ lựa chọn của người xem
let mode = 'color';
let current = null; // dự án đang mở
let hovered = null;
let picked = null; // thành viên đang được rê chuột vào
const bubble = document.querySelector('#bubble');
const bubbleAt = { v: null };

// ================= chữ =================
const ids = ['about', 'services', 'work', 'team', 'games', 'reviews', 'faq', 'contact'];
// roadmap quy trình: mỗi bước một chặng, hiện dần khi cuộn tới
const stepIcons = [
  'M4 5h16v11H10l-5 4v-4H4zM8 10.5h.01M12 10.5h.01M16 10.5h.01',
  'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9h.01',
  'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',
  'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
  'M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z',
  'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2.2-.6-1.5.3-2.8 2-2.8H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10zM7.5 12h.01M9.5 8h.01M14.5 8h.01',
  'M20 7L10 17l-5-5',
];
let roadSeen = false;
const roadWatch = new IntersectionObserver(([e]) => {
  if (e.isIntersecting) { roadSeen = true; e.target.classList.add('seen'); roadWatch.disconnect(); }
}, { threshold: 0.15 });
function roadmap() {
  const list = $('#roadmap');
  list.innerHTML = hireSteps.map((x, i) => `<li style="--i:${i}"${i ? '' : ' class="here" aria-current="step"'}><span class="node"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${stepIcons[i % stepIcons.length]}"/></svg></span>
    <div class="card">${i ? '' : `<svg class="bang" viewBox="0 0 64 60" aria-hidden="true"><path d="M9 5h17l-5 31H11zM11 44h11v11H11z" transform="rotate(8 17 30)"/><path d="M40 8h18L44 37l-10-4zM31 41l11 4-4 11-11-4z"/></svg><svg class="boom" viewBox="0 0 60 60" aria-hidden="true"><path d="M50 10L4 2l30 24L2 34l32 4-18 20 30-18 4 18 6-26z"/></svg><em>${ui[lang].here}</em>`}<small>0${i + 1}</small><h3>${x.name[lang]}</h3><p>${x.text[lang]}</p></div>${i ? '' : `<a class="go" href="#contact" aria-label="${x.name[lang]}"></a>`}</li>`).join('')
    // ô thứ 8: chỉ hiện ở bố cục 4 cột để lấp kín hàng dưới
    + `<li class="road-cta" style="--i:${hireSteps.length}"><div class="card"><p>${ui[lang].processNote}</p><a class="btn solid" href="#contact">${ui[lang].hire}</a></div></li>`;
  list.classList.toggle('seen', roadSeen);
  if (!roadSeen) roadWatch.observe(list);
}

// dải thẻ chạy liên tục: lặp đủ để phủ màn hình rộng, rồi nhân đôi để nối vòng không bị hụt
function marquee(list) {
  const items = [...list.children];
  if (!items.length) return;
  const half = items.length * Math.ceil(8 / items.length);
  for (let i = items.length; i < half * 2; i++) {
    const copy = items[i % items.length].cloneNode(true);
    copy.classList.add('copy-item'); copy.setAttribute('aria-hidden', 'true'); copy.inert = true;
    list.append(copy);
  }
  list.style.setProperty('--time', `${half * 7}s`); // số càng lớn chạy càng chậm
}

// tệp hồ sơ: bìa có vài tờ ló ra, bấm thì mở xem các minh chứng bên trong
function folder(f) {
  const t = ui[lang], b = el('button');
  b.type = 'button'; b.className = 'folder';
  const sheets = el('span', '', b); sheets.className = 'sheets'; sheets.setAttribute('aria-hidden', 'true');
  for (const x of f.items.slice(0, 3)) { const i = el('img', '', sheets); i.src = x.image; i.alt = ''; }
  const front = el('span', '', b); front.className = 'front';
  el('b', f.name[lang], front); el('span', f.note[lang], front); el('i', `${t.openFile} · ${f.items.length} ${t.evidence}`, front);
  b.onclick = () => {
    $('#fdTitle').textContent = f.name[lang];
    $('#fdNote').textContent = f.note[lang];
    $('#fdItems').replaceChildren(...f.items.map((x) => { const n = el('figure'); n.append(picture(x.image, x.caption[lang])); el('figcaption', x.caption[lang], n); return n; }));
    $('#fdClose').textContent = t.closeFile;
    $('#folder').showModal();
    $('#folder').scrollTop = 0;
  };
  return b;
}
$('#fdClose').onclick = () => $('#folder').close();
$('#folder').onclose = () => { if (!$('#folder').open) $('#fdItems').replaceChildren(); }; // đóng thì phim dừng hẳn
$('#folder').onclick = (e) => { if (e.target === $('#folder')) $('#folder').close(); };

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
  const shots = proofs.map(folder);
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
    + fill('#proofList', '#proofHead', shots, demo(samples.proofs, (p) => sample('div', (n) => { const art = el('img', '', n); art.src = p.image; art.alt = ''; el('b', p.title[lang], n); el('span', p.text[lang], n); })))
    + fill('#reviewList', '#quoteHead', quotes, demo(samples.reviews, (r) => sample('li', (n) => {
      stars(r.stars, n); el('blockquote', r.quote[lang], n); el('b', r.name[lang], n); el('span', r.role[lang], n);
    })));
  marquee($('#clientList'));
  roadmap();
  $('#slotNote').hidden = !showClientSlots || (clients.length && proofs.length && reviews.length);
  $('#reviews').hidden = !total;
  const nav = document.querySelector('#nav a[href="#reviews"]');
  if (nav) nav.hidden = !total;
}

function render() {
  const t = ui[lang];
  document.documentElement.lang = lang;
  document.title = `${profile.name} | ${ui[lang].siteTitle}`;
  $('#brand').textContent = profile.name;
  $('#lang').textContent = lang === 'vi' ? 'Tiếng Việt' : 'English';
  document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = t[n.dataset.t]; });
  $('#modes').setAttribute('aria-label', t.modes);
  $('#bootBar').setAttribute('aria-label', t.booting);
  // lời nhắc của form theo ngôn ngữ trang, không theo ngôn ngữ trình duyệt
  document.querySelectorAll('#form input, #form textarea').forEach((f) => {
    f.setCustomValidity('');
    f.oninvalid = () => f.setCustomValidity(f.validity.valueMissing ? t.required : f.validity.typeMismatch ? t.badEmail : '');
    f.oninput = () => f.setCustomValidity('');
  });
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
  $('#toolList').replaceChildren(...toolStack.map((x) => {
    const li = el('li', x), icon = toolIcons[x];
    if (icon) {
      const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
      svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
      path.setAttribute('d', icon.path); path.setAttribute('fill', icon.color);
      svg.append(path); li.prepend(svg);
    }
    return li;
  }));
  $('#capList').replaceChildren(...capabilities.map((c) => { const d = el('div'); el('dt', c.name[lang], d); el('dd', c.text[lang], d); return d; }));
  $('#whyList').replaceChildren(...promises.map((x) => el('li', x[lang])));
  renderClients();
  const opened = [...$('#faqList').children].map((d) => d.open);
  $('#faqList').replaceChildren(...faq.map((f, i) => { const d = el('details'); el('summary', f.q[lang], d); el('p', f.a[lang], d); d.open = !!opened[i]; return d; }));

  $('#skills').replaceChildren(...skills.map((s) => { const d = el('div'); el('dt', s.h[lang], d); el('dd', s.p[lang], d); return d; }));
  // thẻ thành viên: ảnh dựng khối xám, rê chuột thì lên màu và nhân vật 3D tương ứng chào
  $('#members').replaceChildren(...team.map((m) => {
    const li = el('li'), name = m.name[lang];
    li.style.setProperty('--accent', m.accent);
    const shot = el('figure', '', li);
    shot.className = m.card ? 'shot' : 'shot mono'; // chưa có ảnh trước/sau thì dùng ảnh bìa chuyển từ xám sang màu
    for (const [kind, src] of m.card ? [['before', m.card.before], ['after', m.card.after]] : [['after', m.cover || m.photo]]) {
      const img = el('img', '', shot);
      img.src = src; img.alt = ''; img.className = kind;
    }
    const d = el('div', '', li);
    const link = el('a', name, el('h3', '', d));
    link.href = '#' + m.id;
    el('b', m.role[lang], d); el('span', t.viewPortfolio, d);
    li.onpointerenter = () => { picked = m.id; };
    li.onpointerleave = () => { picked = null; };
    link.onfocus = () => { picked = m.id; };
    link.onblur = () => { picked = null; };
    return li;
  }));
  bubble.textContent = t.clickMe;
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
  $('#pLang').textContent = $('#lang').textContent;
  $('#toTop').title = t.toTop;
  $('#toTop').setAttribute('aria-label', t.toTop);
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
const introDone = playIntro();
const booted = new Promise((open) => {
  const modelFiles = [models.avatar, ...models.team, ...Object.values(models.projects), ...models.assets, ...team.flatMap((m) => m.assets.map((a) => a.file))];
  const imageFiles = [...projects.flatMap((p) => p.shots), ...team.flatMap((m) => [m.photo, m.cover, ...m.works.flatMap((w) => w.views.flatMap((v) => v.images.map((i) => i.file)))]), ...games.map((g) => g.image), ...clients.map((c) => c.logo), ...proofs.flatMap((f) => f.items.map((x) => x.image)), ...reviews.map((r) => r.photo)];
  const image = (src) => new Promise((done, fail) => { const i = new Image(); i.onload = done; i.onerror = fail; i.src = src; });
  // giải mã model rất nặng nên đợi intro xong; trong lúc đó chỉ tải file về trước
  const files = [...new Set(modelFiles.filter(Boolean))];
  const downloads = new Map(files.map((u) => [u, fetch(u).then((r) => r.blob()).catch(() => null)]));
  const jobs = [...files.map((u) => () => introDone.then(() => downloads.get(u)).then(() => fetchModel(u))), ...[...new Set(imageFiles.filter(Boolean))].map((u) => () => image(u))];
  const close = () => { $('#boot').classList.add('done'); introDone.then(open); };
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

let hero, plinth, mixer, actions = {}, orbit = [], stations = {}, crew = [];
let gadgets, reveal, motes, assembled = 1;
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

  // mục Dự án: dàn đồ retro lơ lửng, mỗi nhóm món đồ mở một dự án
  gadgets = new THREE.Group();
  for (const p of projects) {
    const g = new THREE.Group();
    g.add(...(gadgetSets[p.id]?.() ?? []));
    g.userData = { id: p.id, lift: 0 };
    stations[p.id] = g;
    gadgets.add(g);
  }
  // dựng hiệu ứng khi cả dàn còn ở gốc toạ độ, sau đó mới dời vào chỗ
  main.renderer.localClippingEnabled = true;
  const centre = new THREE.Vector3(-6.3, 2, 0);
  reveal = makeReveal(gadgets, gadgets, { y0: centre.y - 1.9, span: 3.9, count: innerWidth < 700 ? 4500 : 11000, size: 0.035, centre: new THREE.Vector3(), spread: 3, scan: false });
  // bụi lơ lửng quanh dàn đồ
  const dust = new Float32Array(360 * 3);
  for (let i = 0; i < dust.length; i += 3) dust.set([(Math.random() - 0.5) * 7, (Math.random() - 0.5) * 4.6, (Math.random() - 0.5) * 3], i);
  motes = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dust, 3)),
    new THREE.PointsMaterial({ color: 0x6f7fe8, size: 0.04, transparent: true, opacity: 0.55, depthWrite: false }));
  gadgets.add(motes);
  gadgets.position.copy(centre);
  gadgets.rotation.y = Math.PI / 2;
  scene.add(gadgets);

  // nhân vật của cả team, mỗi người một phong cách (xem artists.js)
  team.forEach((member, n) => {
    const m = makeModel(models.team[n], () => artist(member.id, member.color), 2.6, applyMode);
    m.position.set(9 + (n - (team.length - 1) / 2) * 1.4, 0, n % 2 ? 0.35 : 0);
    m.userData.id = team[n].id;
    crew.push(m);
    scene.add(m);
  });

  // bấm trực tiếp vào vật thể trong cảnh
  const ray = new THREE.Raycaster(), p2 = new THREE.Vector2();
  // rê chuột thẳng vào nhân vật cũng có phản ứng như rê vào thẻ
  let onModel = false;
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || e.target.closest('.copy,.bar,.modes,.promo,.plain,.to-top')) {
      if (onModel) { onModel = false; document.body.style.cursor = ''; if (!e.target.closest('#members li')) picked = null; }
      return;
    }
    p2.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY - offset) / $('#stage').clientHeight) * 2 + 1);
    ray.setFromCamera(p2, main.camera);
    const hit = !current && ray.intersectObjects(crew.filter((o) => o.visible), true)[0];
    let o = hit?.object;
    while (o && !o.userData.id) o = o.parent;
    if (o) picked = o.userData.id; else if (onModel) picked = null;
    onModel = !!o;
    document.body.style.cursor = o ? 'pointer' : '';
  });
  addEventListener('click', (e) => {
    if (current || e.target.closest('.copy,.bar,.modes,.promo,.plain,.to-top')) return;
    p2.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY - offset) / $('#stage').clientHeight) * 2 + 1);
    ray.setFromCamera(p2, main.camera);
    const hit = ray.intersectObjects([...(gadgets.visible && assembled > 0.9 ? Object.values(stations) : []), ...crew.filter((o) => o.visible)], true)[0];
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
  { pos: [6.2, 5, 0.3], look: [-6.3, 0.9, 0], shift: 0.2, far: 2.1 },
  { pos: [9, 3, 9.5], look: [9, 1.4, 0], shift: 0.23, far: 1.85 },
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
  if (innerWidth < 860) progress = sections.slice(1).reduce((sum, s) => sum + THREE.MathUtils.clamp((innerHeight - s.getBoundingClientRect().top) / (innerHeight * 0.6), 0, 1), 0);
  // mục đang xem (kể cả các mục nền đặc) và trạng thái thanh trên cùng
  const current_ = [...document.querySelectorAll('.scene, .plain:not([hidden])')].filter((s) => s.offsetTop <= mid).pop() || sections[0];
  const active = current_.id;
  const inTeam = active === 'team' && innerWidth < 860; // điện thoại: nhường chỗ cho thẻ thành viên
  document.body.classList.toggle('in-team', inTeam);
  $('#modes').classList.toggle('away', inTeam || current_.classList.contains('plain'));
  $('.bar').classList.toggle('solid-bar', scrollY > 24);
  followPlain();
}

// Giữa hai cảnh 3D có mục nền đặc (.plain): cảnh 3D cuộn lên/xuống cùng mục của nó như nội dung thường,
// camera đứng yên ở cảnh đó, nên nhân vật không biến mất hay đổi góc khi chưa cuộn qua hết.
let offset = 0;
function followPlain() {
  const stage = $('#stage'), h = stage.clientHeight;
  let next = 0, seen = false;
  covered = false;
  for (let n = 0; n < sections.length - 1; n++) {
    const gap = [...document.querySelectorAll('.plain:not([hidden])')]
      .filter((s) => s.offsetTop > sections[n].offsetTop && s.offsetTop < sections[n + 1].offsetTop);
    if (!gap.length) continue;
    const top = gap[0].getBoundingClientRect().top, bottom = gap.at(-1).getBoundingClientRect().bottom;
    // đang ở giữa hai cảnh này thì không cho camera lướt dở dang
    const mid = innerHeight / 2;
    if (progress > n && progress < n + 1) progress = (top + bottom) / 2 > mid ? n : n + 1;
    if (top >= h || bottom <= 0) continue;
    seen = true;
    if (top <= 0 && bottom >= innerHeight) covered = true;
    if (innerWidth < 860) continue; // điện thoại: không dời canvas (dễ giật), mục nền đặc lướt lên trên với mép chuyển mờ
    if (top > 0 && top >= h - bottom) { next = top - h; progress = n; } // cảnh trên đang rời màn hình
    else { next = Math.min(bottom, h); progress = n + 1; } // cảnh dưới đang đi vào
  }
  if (seen && Math.abs(progress - lastProgress) >= 0.5) snap = true; // chỉ nhảy camera khi vừa qua mục nền đặc
  lastProgress = progress;
  offset = next;
  stage.style.transform = offset ? `translateY(${offset}px)` : '';
}
let lastProgress = 0, snap = false, covered = false; // covered: cảnh 3D bị che kín, khỏi vẽ
addEventListener('scroll', readScroll, { passive: true });

const va = new THREE.Vector3(), vb = new THREE.Vector3(), pos = new THREE.Vector3(...shots[0].pos), look = new THREE.Vector3(...shots[0].look);
let shift = shots[0].shift;
let intro = false; // đang chạy hiệu ứng xuất hiện của avatar

function updateMain(dt, time) {
  const { camera, renderer, scene } = main;
  const i = Math.min(Math.floor(progress), shots.length - 2), f = THREE.MathUtils.smootherstep(progress - i, 0, 1);
  const A = shots[i], B = shots[i + 1], k = still || snap ? 1 : 1 - Math.exp(-dt * (innerWidth < 860 ? 9 : 5));
  snap = false;
  const narrow = innerWidth < 860;
  va.set(...A.pos).lerp(vb.set(...B.pos), f);
  const tl = new THREE.Vector3(...A.look).lerp(vb.set(...B.look), f);
  if (narrow) va.sub(tl).multiplyScalar(THREE.MathUtils.lerp(A.far || 1.45, B.far || 1.45, f)).add(tl);
  if (!still && !narrow) { va.x += pointer.x * 0.35; va.y -= pointer.y * 0.2; }
  pos.lerp(va, k); look.lerp(tl, k);
  // cảnh Liên hệ: nhân vật đứng giữa khung nội dung bên trái và cột form, để 2 bên đều nhau
  const near6 = -THREE.MathUtils.clamp($('#contact .copy').getBoundingClientRect().width / (innerWidth * 2), 0, 0.22);
  const sx = (s) => (s === shots.at(-1) ? near6 : s.shift);
  shift += (THREE.MathUtils.lerp(sx(A), sx(B), f) - shift) * k;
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
  const work = near(1.85, 2.15), crewW = near(2.85, 3.15);
  const chosenOne = crewW > 0.9 ? crew.find((m) => m.userData.id === picked) : null;
  const ease = still ? 1 : 1 - Math.exp(-dt * 9);
  crew.forEach((m, n) => {
    show(m, crewW);
    const on = m === chosenOne, u = m.userData;
    u.lift = (u.lift ?? 0) + ((on ? 1 : 0) - (u.lift ?? 0)) * ease; // bước lên
    u.fade = (u.fade ?? 1) + ((chosenOne && !on ? 0.25 : 1) - (u.fade ?? 1)) * ease; // hai người còn lại mờ đi
    m.position.z = (n % 2 ? 0.35 : 0) + u.lift * 1.1;
    m.position.y = still ? 0 : Math.max(0, Math.sin(t * 2 + n * 2)) * 0.12 * (1 - u.lift);
    if (u.arms) u.arms[1].rotation.z = 0.08 + u.lift * (2.47 + (still ? 0 : Math.sin(t * 8) * 0.3)); // vẫy tay
    m.traverse((o) => {
      if (!o.isMesh) return;
      for (const mat of [o.userData.color ?? o.material].flat()) {
        if (!mat.transparent) { mat.transparent = true; mat.needsUpdate = true; }
        mat.opacity = u.fade;
      }
    });
  });
  bubble.hidden = !chosenOne;
  if (chosenOne) {
    bubbleAt.v ??= new THREE.Vector3();
    bubbleAt.v.copy(chosenOne.position).y += 3.4;
    bubbleAt.v.project(camera);
    bubble.style.left = `${((bubbleAt.v.x + 1) / 2) * w}px`;
    bubble.style.top = `${((1 - bubbleAt.v.y) / 2) * h + offset}px`;
  }
  const about = THREE.MathUtils.clamp(1 - Math.abs(progress - 1), 0, 1);
  orbit.forEach((it, n) => {
    const a = it.a + t * 0.25, r = 2.1 + (1 - about) * 1.6;
    it.o.position.set(Math.cos(a) * r, it.y + Math.sin(t * 1.3 + n) * 0.14, Math.sin(a) * r);
    it.o.rotation.set(t * 0.5 + n, t * 0.35, 0);
    show(it.o, about * 1.1);
  });
  // dàn đồ hiện đầy đủ khi ở mục Dự án, cuộn xuống tiếp thì tan thành hạt (cuộn lên thì ghép lại)
  const plainMode = still || mode !== 'color'; // không chạy hiệu ứng: chỉ thu nhỏ dần như các cảnh khác
  if (plainMode) show(gadgets, work);
  else { gadgets.scale.setScalar(1); gadgets.visible = progress > 1.5 && progress < 2.8; }
  const past = (innerHeight - $('#work').getBoundingClientRect().bottom) / innerHeight; // phần màn hình đã cuộn qua mục Dự án
  const goal = plainMode ? 1 : 1 - THREE.MathUtils.clamp((past - 0.03) / 0.47, 0, 1);
  assembled = plainMode || Math.abs(goal - assembled) < 0.003 ? goal : assembled + (goal - assembled) * Math.min(1, dt * 6);
  if (gadgets.visible) {
    const fade = plainMode ? 1 : THREE.MathUtils.clamp((2.8 - progress) / 0.25, 0, 1); // bụi mờ dần trước khi sang cảnh sau
    reveal.update(assembled, t, fade);
    motes.material.opacity = 0.55 * fade;
    const float = assembled >= 1 ? 1 : 0; // chỉ bồng bềnh khi đã ghép xong để các lớp không lệch nhau
    let n = 0;
    for (const g of Object.values(stations)) {
      const on = hovered === g.userData.id;
      g.userData.lift += ((on ? 1 : 0) - g.userData.lift) * k;
      for (const o of g.children) {
        const home = o.userData.home;
        o.position.y = home.y + float * (Math.sin(t * 1.1 + n * 1.7) * 0.09 + g.userData.lift * 0.2);
        o.rotation.z = home.rz + float * Math.sin(t * 0.7 + n) * (0.035 + g.userData.lift * 0.08);
        n++;
      }
    }
    motes.rotation.y = Math.sin(t * 0.12) * 0.35;
  }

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
  controls.minDistance = 1; controls.maxDistance = 10;
  controls.zoomToCursor = true; // lăn chuột phóng vào đúng chỗ con trỏ để soi chi tiết
  controls.autoRotate = !still; controls.autoRotateSpeed = 1.2;
}
let viewMixer = null, assetIndex = 0;
const meta = (rows) => $('#dMeta').replaceChildren(...rows.map(([a, b]) => { const d = el('div'); el('dt', a, d); el('dd', b, d); return d; }));

// vật liệu kim loại cần môi trường để phản chiếu, nếu không sẽ bị tối
let envMap = null;
function reflect(root) {
  envMap ??= new THREE.PMREMGenerator(view.renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  root.traverse((o) => {
    if (!o.isMesh) return;
    for (const m of [o.userData.color ?? o.material].flat()) if (m.metalnessMap) { m.envMap = envMap; m.needsUpdate = true; }
  });
}

function showModel(url, sample, none) {
  if (!view) return;
  if (viewModel) view.scene.remove(viewModel);
  viewMixer = null;
  viewModel = null;
  const status = $('#load');
  if (none) { status.textContent = ''; return; }
  status.textContent = url ? ui[lang].loading : '';
  const holder = makeModel(url, url ? null : gadgetSets[sample] ? () => gadgetPreview(sample) : placeholders[sample] || placeholders.island, 2, (h) => {
    if (h !== viewModel) return; // người xem đã chọn model khác
    status.textContent = '';
    reflect(h);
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

const isMember = (x) => team.includes(x);
const fillDetail = (x) => (isMember(x) ? renderMember(x, lang, { picture, still }) : fillProject(x));

function route() {
  const item = [...projects, ...team].find((x) => '#' + x.id === location.hash) || null;
  if ($('#zoom').open) $('#zoom').close();
  if ($('#folder').open) $('#folder').close();
  if (!item) {
    if (current) {
      current = null; $('#detail').hidden = true; $('#profile').hidden = true;
      document.body.classList.remove('locked'); $('main').inert = false;
      document.title = `${profile.name} | ${ui[lang].siteTitle}`;
      if (location.hash && location.hash !== '#roblox') document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
    return;
  }
  const opening = !current;
  const member = isMember(item);
  current = item;
  picked = null; bubble.hidden = true;
  const panel = member ? $('#profile') : $('#detail');
  $('#detail').hidden = member;
  $('#profile').hidden = !member;
  document.body.classList.add('locked');
  $('main').inert = true;
  fillDetail(item);
  (member ? panel : panel.querySelector('article')).scrollTop = 0;
  if (!member) showModel(models.projects[item.id], item.id);
  if (opening && !still) window.gsap?.fromTo(panel, { clipPath: 'circle(0% at 25% 60%)' }, { clipPath: 'circle(150% at 25% 60%)', duration: 0.8, ease: 'power3.inOut', clearProps: 'clipPath' });
  $(member ? '#pBack' : '#close').focus({ preventScroll: true });
}
const closeDetail = () => {
  const back = isMember(current) ? 'team' : 'work';
  history.replaceState(null, '', location.pathname + location.search + '#' + back);
  route();
  $('#' + back).scrollIntoView({ behavior: 'instant' });
};
$('#pBack').onclick = closeDetail;
$('#pLang').onclick = () => $('#lang').click();
$('#close').onclick = closeDetail;
$('#next').onclick = () => { location.hash = projects[(projects.indexOf(current) + 1) % projects.length].id; };
addEventListener('keydown', (e) => { if (e.key === 'Escape' && current && !$('#zoom').open) closeDetail(); });
addEventListener('hashchange', route);

// menu điện thoại
const setMenu = (open) => { document.body.classList.toggle('menu-open', open); $('#menu').setAttribute('aria-expanded', open); };
$('#menu').onclick = () => setMenu(!document.body.classList.contains('menu-open'));
$('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
addEventListener('click', (e) => { if (!e.target.closest('.bar')) setMenu(false); });

// ================= nút lên đầu trang =================
// mỗi trang phủ (thành viên, Roblox, dự án) cuộn riêng, nên nút phải biết đang cuộn khung nào
const scroller = () => (!$('#profile').hidden ? $('#profile') : !$('#roblox').hidden ? $('#roblox') : !$('#detail').hidden ? $('#detail article') : document.scrollingElement);
const checkTop = () => { $('#toTop').hidden = scroller().scrollTop < innerHeight * 0.6; };
addEventListener('scroll', checkTop, { passive: true, capture: true });
addEventListener('hashchange', () => requestAnimationFrame(checkTop));
addEventListener('click', () => requestAnimationFrame(checkTop)); // nút Quay lại đóng trang mà không đổi hash
addEventListener('keyup', () => requestAnimationFrame(checkTop));
$('#toTop').onclick = () => scroller().scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });

// ================= hạn chế sao chép =================
// chỉ làm khó người xem thông thường; không chặn được chụp màn hình hay công cụ của trình duyệt
for (const type of ['contextmenu', 'dragstart']) addEventListener(type, (e) => { if (!e.target.closest?.('input,textarea')) e.preventDefault(); });
addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && ['s', 'u', 'p'].includes(e.key.toLowerCase())) e.preventDefault(); });

// ================= vòng lặp =================
function resize() {
  if (!main) return;
  fit(main.renderer, innerWidth, $('#stage').clientHeight);
  readScroll();
}
addEventListener('resize', resize);
resize();
route();
startRoblox();
applyMode();
// biên dịch shader của cảnh chính từ trước, tránh khựng lúc intro vừa tắt
main?.renderer.compile(main.scene, main.camera);

if (main) {
  const clock = new THREE.Clock();
  let time = 0;
  main.renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    time += dt;
    if (document.getElementById('intro')?.classList.contains('out') === false) return; // intro đang che, khỏi vẽ cảnh bên dưới
    if (isRobloxOpen()) tickRoblox(dt, time);
    else if (current && isMember(current)) tickMember(dt);
    else if (current) {
      const c = $('#viewer'), w = c.clientWidth, h = c.clientHeight;
      fit(view.renderer, w, h);
      view.camera.aspect = w / h; view.camera.updateProjectionMatrix();
      controls.update();
      viewMixer?.update(still ? 0 : dt);
      view.renderer.render(view.scene, view.camera);
    } else if (!current && !covered) updateMain(dt, time);
    if (covered || isRobloxOpen()) bubble.hidden = true;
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
}
