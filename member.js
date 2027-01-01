// Trang portfolio riêng của từng thành viên (#tv1, #tv2, #tv3).
import { profile, team, ui } from './content.js';
import { THREE, fit, studio, stage, makeModel, setMode } from './scene.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { makeReveal } from './fx.js';

const $ = (s) => document.querySelector(s);
const el = (tag, text, parent) => { const n = document.createElement(tag); if (text) n.textContent = text; parent?.append(n); return n; };

function switcher(labels, on, pick, parent) {
  const bar = el('div', '', parent);
  bar.className = 'assets';
  labels.forEach((text, i) => {
    const b = el('button', text, bar);
    b.type = 'button';
    b.setAttribute('aria-pressed', i === on);
    b.onclick = () => { [...bar.children].forEach((x, k) => x.setAttribute('aria-pressed', k === i)); pick(i); };
  });
  return bar;
}

// phim: chỉ tải khi người xem bấm phát, rời trang thành viên thì tự dừng
function videoBox(w, lang) {
  const box = el('div');
  box.className = 'mbox video';
  el('h4', w.title[lang], box);
  const v = el('video', '', box);
  Object.assign(v, { controls: true, playsInline: true, preload: 'none', poster: w.video.poster, src: w.video.src, loop: !!w.video.loop });
  v.setAttribute('aria-label', w.title[lang]);
  el('p', w.text[lang], box);
  return box;
}
addEventListener('hashchange', () => document.querySelectorAll('#pList video').forEach((v) => v.pause()));

// một sản phẩm nhiều hình: xem từng tấm, bấm mũi tên hoặc vuốt để xem tiếp
function carouselBox(images, key, lang, picture) {
  const box = el('div'), track = el('div', '', box), bar = el('div', '', box);
  box.className = 'mbox images'; track.className = 'slides'; bar.className = 'slide-bar';
  track.append(...images.map((x) => picture(x.file, x.caption[lang])));
  const at = () => Math.round(track.scrollLeft / (track.clientWidth || 1));
  const go = (i) => track.scrollTo({ left: ((i + images.length) % images.length) * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const button = (text, label, step) => {
    const b = el('button', text, bar);
    b.type = 'button'; b.setAttribute('aria-label', label);
    b.onclick = () => go(at() + step);
  };
  button('‹', lang === 'vi' ? 'Ảnh trước' : 'Previous image', -1);
  const count = el('span', `1 / ${images.length}`, bar);
  count.setAttribute('aria-live', 'polite');
  button('›', lang === 'vi' ? 'Ảnh tiếp theo' : 'Next image', 1);
  track.onscroll = () => { count.textContent = `${at() + 1} / ${images.length}`; };
  return box;
}

function imageBox(w, key, lang, picture) {
  if (w.video) return videoBox(w, lang);
  if (w.views.length === 1 && w.views[0].images.length > 3) return carouselBox(w.views[0].images, key, lang, picture);
  const box = el('div'), grid = el('div');
  box.className = 'mbox images'; grid.className = 'gallery';
  const show = (i) => {
    variant.set(key, i);
    grid.replaceChildren(...w.views[i].images.map((x) => picture(x.file, x.caption[lang])));
  };
  const on = variant.get(key) ?? 0;
  if (w.views.length > 1) switcher(w.views.map((v) => v.label[lang]), on, show, box);
  box.append(grid);
  show(on);
  return box;
}

// bức cắt dán (thành viên có `collage: true`): các tác phẩm chồng lên nhau, bấm vào thì mở riêng tác phẩm đó
function collage(works, lang, picture) {
  const board = el('div'); board.className = works.length === 4 ? 'collage four' : 'collage';
  const hint = lang === 'vi' ? 'Bấm vào tác phẩm để gỡ ghim và xem' : 'Click a piece to unpin and view it';
  const caption = el('p', hint); caption.className = 'collage-cap'; caption.setAttribute('aria-hidden', 'true');
  board.append(...works.map((w) => {
    const b = el('button'); b.type = 'button'; b.className = 'piece';
    const img = el('img', '', b); img.src = w.cover ?? w.video?.poster ?? w.views[0].images[0].file; img.alt = '';
    el('span', (w.video ? '▶ ' : '') + w.title[lang], b);
    el('i', '', b).className = 'pin'; // cây ghim
    b.onpointerenter = b.onfocus = () => { caption.textContent = w.title[lang]; };
    b.onpointerleave = b.onblur = () => { caption.textContent = hint; };
    // rút ghim ra trước, rồi tranh mới phóng to
    b.onclick = () => {
      if (b.classList.contains('unpinned')) return;
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      b.classList.add('unpinned');
      setTimeout(() => {
        if (!b.isConnected || $('#profile').hidden || $('#folder').open) return b.classList.remove('unpinned'); // đã rời trang
        openWork(w, lang, picture, b, calm);
      }, calm ? 0 : 450);
    };
    return b;
  }), caption);
  return board;
}

function motion(works, id, lang, picture) {
  const section = el('div'); section.className = 'motion';
  el('h2', '2D Live & Animation', section);
  const grid = el('div', '', section);
  grid.append(...works.map((w) => {
    if (w.video) {
      const v = videoBox(w, lang);
      if (w.row) v.classList.add('row');
      return v;
    }
    const box = el('div');
    el('h4', w.title[lang], box);
    box.append(imageBox(w, `${id}/motion`, lang, picture));
    el('p', w.text[lang], box);
    return box;
  }));
  return section;
}

function openWork(w, lang, picture, piece, calm) {
  $('#fdTitle').textContent = w.title[lang];
  $('#fdNote').textContent = w.text[lang];
  $('#fdClose').textContent = ui[lang].back;
  const items = w.video
    ? [Object.assign(el('video'), { controls: true, playsInline: true, preload: 'none', poster: w.video.poster, src: w.video.src })]
    : w.views.flatMap((v) => v.images).map((x) => { const f = el('figure'); f.append(picture(x.file, x.caption[lang])); el('figcaption', x.caption[lang], f); return f; });
  $('#fdItems').replaceChildren(...items);
  const d = $('#folder'), from = piece.getBoundingClientRect();
  d.classList.add('big');
  d.showModal();
  d.scrollTop = 0;
  // khung xem lớn dần từ đúng chỗ bức tranh đang ghim
  if (!calm) {
    const to = d.getBoundingClientRect();
    d.animate([{ transform: `translate(${from.left + from.width / 2 - to.left - to.width / 2}px,${from.top + from.height / 2 - to.top - to.height / 2}px) scale(${from.width / to.width})`, opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  d.addEventListener('close', () => { d.classList.remove('big'); piece.classList.remove('unpinned'); }, { once: true }); // đóng lại thì ghim tranh về chỗ cũ
}

// Một renderer dùng chung cho mọi khung 3D (trình duyệt giới hạn số khung WebGL), rồi chép hình sang canvas của từng khung.
let gl = null, envMap = null;
function makeViewer(still) {
  const canvas = document.createElement('canvas');
  const { scene, camera } = stage();
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enablePan: false, enableDamping: true, enableZoom: false, minDistance: 1, maxDistance: 10, zoomToCursor: true, autoRotate: !still, autoRotateSpeed: 1.2 });
  canvas.style.touchAction = 'pan-y'; // vuốt dọc vẫn cuộn trang
  // chỉ phóng to sau khi bấm vào khung, để lăn chuột ngang qua vẫn cuộn trang
  canvas.addEventListener('pointerdown', () => { controls.enableZoom = true; });
  canvas.addEventListener('pointerleave', () => { controls.enableZoom = false; });
  const v = { canvas, scene, camera, controls, model: null, mixer: null, file: null, mode: 'color', status: '', reveal: null, fx: false, goal: 0, p: 0, auto: false, played: false };
  // lăn chuột ghép hình; ghép xong (hoặc đã tua về đầu) thì con lăn trả lại cho trang. Đã bấm vào khung thì lăn để phóng to
  canvas.addEventListener('wheel', (e) => {
    if (!v.fx || !v.reveal || controls.enableZoom || e.ctrlKey) return;
    const r = canvas.getBoundingClientRect();
    if (Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) < r.height * 0.85) return; // khung chưa vào hẳn màn hình
    if (v.auto && e.deltaY > 0) return; // đang tự chạy: lăn xuống vẫn cuộn trang
    const next = THREE.MathUtils.clamp(v.goal + e.deltaY * (e.deltaMode === 1 ? 33 : 1) / 1600, 0, 1);
    if (next === v.goal) return;
    e.preventDefault();
    v.auto = false; // người xem tự tua
    v.seek(next);
  }, { passive: false });
  v.seek = (p) => { v.goal = p; if (v.slider) v.slider.value = p * 100; };
  return v;
}

function load(v, x) {
  if (v.file === x.file) return;
  v.file = x.file;
  if (v.model) v.scene.remove(v.model);
  v.mixer = null;
  v.reveal?.dispose();
  v.reveal = null;
  v.fx = !!x.fx;
  v.auto = v.played = false;
  v.seek(0);
  v.p = 0;
  if (v.slider) v.slider.parentNode.hidden = !v.fx;
  v.status = 'loading';
  const holder = makeModel(x.file, null, 2, (h) => {
    if (h !== v.model) return; // người xem đã chọn bản khác
    v.status = '';
    h.traverse((o) => { if (o.isMesh) for (const mat of [o.material].flat()) if (mat.metalnessMap) { envMap ??= new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture; mat.envMap = envMap; mat.needsUpdate = true; } });
    if (h.userData.clips.length) { v.mixer = new THREE.AnimationMixer(h.userData.root); v.mixer.clipAction(h.userData.clips[0]).play(); }
    setMode(v.scene, v.mode);
    if (v.fx) { v.reveal = makeReveal(v.scene, h); v.p = v.goal; v.reveal.update(v.p, 0); }
    v.note();
  }, () => { if (holder === v.model) { v.status = 'loadFail'; v.note(); } });
  v.model = holder;
  v.scene.add(holder);
  v.camera.position.set(2.7, 2.5, 3.85); // đứng gần hơn để thấy rõ chi tiết
  v.controls.target.set(0, 1, 0);
  setMode(v.scene, v.mode);
  v.note();
}

function modelBox(assets, key, lang, still) {
  const t = ui[lang], box = el('div');
  box.className = 'mbox model';
  try { gl ??= studio(document.createElement('canvas')).renderer; gl.localClippingEnabled = true;
    // vẽ ở độ phân giải cao hơn màn hình rồi thu lại: nét viền và chi tiết rõ hơn
    gl.setPixelRatio(innerWidth < 860 ? Math.min(devicePixelRatio, 2) : Math.min(Math.max(devicePixelRatio, 2), 2.5)); } catch (e) { console.warn('Thiết bị không hỗ trợ WebGL', e); el('p', t.loadFail, box); return box; }
  if (!boxes.has(key)) boxes.set(key, makeViewer(still));
  const v = boxes.get(key);
  v.canvas.setAttribute('aria-label', assets[0].name[lang]);
  box.append(v.canvas);
  const status = el('p', '', box); status.className = 'status'; status.setAttribute('role', 'status');
  v.note = () => { status.textContent = v.status ? ui[lang][v.status] : ''; };
  const hint = el('p', t.dragBox, box); hint.className = 'hint';
  const on = variant.get(key) ?? 0;
  const label = (x) => { const s = x.name[lang].split(': ').pop(); return s[0].toUpperCase() + s.slice(1); };
  if (assets.length > 1) switcher(assets.map(label), on, (i) => { variant.set(key, i); load(v, assets[i]); }, box).classList.add('variants');
  const modes = ['color', 'clay', 'wire'];
  switcher([t.modeColor, t.modeClay, t.modeWire], modes.indexOf(v.mode), (i) => { v.mode = modes[i]; v.auto = false; v.played = true; v.seek(1); v.p = 1; setMode(v.scene, v.mode); }, box).classList.add('tools');
  v.slider = null;
  if (assets.some((x) => x.fx)) { // thanh trượt cho điện thoại và bàn phím
    const wrap = el('label', t.fxLabel, box); wrap.className = 'fx';
    v.slider = el('input', '', wrap);
    Object.assign(v.slider, { type: 'range', min: 0, max: 100, value: v.goal * 100 });
    v.slider.oninput = () => { v.auto = false; v.seek(v.slider.value / 100); };
    wrap.hidden = !assets[on].fx;
  }
  load(v, assets[on]);
  v.note();
  return box;
}

/** Gọi mỗi khung hình: chỉ vẽ những khung đang nằm trong màn hình. */
export function tickMember(dt) {
  for (const v of boxes.values()) {
    const c = v.canvas;
    if (!c.isConnected) continue;
    const r = c.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight || !r.width) {
      // khung đã ra khỏi màn hình: lần sau cuộn tới sẽ chạy lại từ đầu
      if (v.reveal && v.played && v.mode === 'color') { v.auto = v.played = false; v.seek(0); v.p = 0; }
      continue;
    }
    const ratio = gl.getPixelRatio(), w = Math.floor(r.width * ratio), h = Math.floor(r.height * ratio); // khớp đúng cỡ bộ đệm, không bị nội suy
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    fit(gl, r.width, r.height);
    v.camera.aspect = r.width / r.height; v.camera.updateProjectionMatrix();
    v.controls.update();
    if (v.reveal) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      // tự chạy khi phần lớn khung đã nằm trong màn hình
      if (!v.played && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) > r.height * 0.6) {
        v.played = true;
        v.auto = !calm && v.mode === 'color';
        if (!v.auto) v.seek(1);
      }
      if (v.auto) {
        v.seek(Math.min(1, v.goal + dt / 4)); // khoảng 4 giây
        v.p = v.goal;
        v.auto = v.goal < 1;
      }
      v.p = calm || Math.abs(v.goal - v.p) < 0.002 ? v.goal : v.p + (v.goal - v.p) * Math.min(1, dt * 8);
      v.reveal.update(v.p, performance.now() / 1000);
    }
    v.mixer?.update(v.controls.autoRotate ? dt : 0);
    gl.render(v.scene, v.camera);
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.drawImage(gl.domElement, 0, 0, c.width, c.height);
  }
}

const boxes = new Map(); // khung đã dựng, giữ lại để đổi ngôn ngữ không tải lại
const variant = new Map(); // nút đang chọn trong mỗi khung

/** picture(src, chú thích) tạo ảnh bấm phóng to, still = người xem tắt chuyển động. */
export function renderMember(m, lang, { picture, still }) {
  const t = ui[lang];
  const page = $('#profile');
  page.style.setProperty('--accent', m.accent);
  document.title = `${m.name[lang]} | ${profile.name}`;

  $('#pTabs').replaceChildren(...team.map((x) => { const a = el('a', x.name[lang]); a.href = '#' + x.id; if (x === m) a.setAttribute('aria-current', 'page'); return a; }));
  $('#pName').textContent = m.name[lang];
  $('#pRole').textContent = m.role[lang];
  $('#pBio').textContent = m.bio[lang];
  $('#pSkills').replaceChildren(...m.skills[lang].map((x) => el('li', x)));
  const link = $('#pLink');
  link.hidden = !m.url;
  if (m.url) link.href = m.url;

  const cover = $('#pCover');
  if (m.cover) { const img = el('img'); img.src = m.cover; img.alt = `${m.name[lang]}, ${m.role[lang]}`; cover.replaceChildren(img); }
  else cover.replaceChildren(el('div', t.coverSlot));
  cover.classList.toggle('art', m.cover.endsWith('.svg')); // hình vẽ dùng nền sáng

  // mỗi danh mục là một phần, mỗi mục con là một khung; riêng kiểu cắt dán thì gộp mọi tác phẩm vào một bức
  if (m.collage) {
    // phim và hoạt hình tách khỏi bức cắt dán, đứng thành mục riêng
    const moving = m.works.filter((w) => w.cat === 'animation');
    const board = collage(m.works.filter((w) => w.cat !== 'animation'), lang, picture);
    $('#pList').replaceChildren(board, ...(moving.length ? [motion(moving, m.id, lang, picture)] : []));
  }
  else $('#pList').replaceChildren(...m.categories.map((c) => {
    const section = el('div');
    section.className = 'group';
    el('h3', c.name[lang], section);
    for (const it of c.items ?? [null]) {
      if (it) el('h4', it.name[lang], section);
      const mine = (x) => x.cat === c.id && (!it || x.item === it.id);
      const key = `${m.id}/${c.id}/${it?.id ?? ''}`;
      const works = m.works.filter(mine), assets = m.assets.filter(mine);
      if (works.length) section.append(...works.flatMap((w, n) => imageBox(w, key + n, lang, picture)));
      // model có xương và chuyển động (rigged) đứng cạnh model tĩnh trên cùng một hàng
      const still3d = assets.filter((x) => !x.rigged), moving = assets.filter((x) => x.rigged);
      if (still3d.length && moving.length) {
        const row = el('div', '', section);
        row.className = 'pair';
        for (const [title, list, id] of [[ui[lang].staticModel, still3d, key], [ui[lang].riggedModel, moving, key + '/rigged']]) {
          const col = el('div', '', row);
          el('h5', title, col);
          col.append(modelBox(list, id, lang, still));
        }
      } else if (assets.length) section.append(modelBox(assets, key, lang, still));
      if (!works.length && !assets.length) el('div', t.catEmpty, section).className = 'mbox empty';
    }
    return section;
  }));

  $('#pHire').onclick = () => { $('#fService').selectedIndex = m.service; location.hash = 'contact'; };
  $('#pHire2').onclick = () => { $('#fService').selectedIndex = m.service; };
  const next = team[(team.indexOf(m) + 1) % team.length];
  $('#pNext').textContent = `${t.nextMember}: ${next.name[lang]}`;
  $('#pNext').href = '#' + next.id;
}
