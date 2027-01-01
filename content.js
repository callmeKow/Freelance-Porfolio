// SỬA NỘI DUNG Ở ĐÂY. Mỗi chữ có hai bản: vi và en.

export const profile = {
  name: 'Comm Studio',
  email: 'comm-studio@example.com', // ĐỊA CHỈ MẪU, đổi thành Gmail thật
  // link mạng xã hội; để rỗng thì ẩn biểu tượng đó
  facebook: 'https://www.facebook.com/zenitsu.agatsuma.957996/',
  discord: 'https://discord.gg/t5PRkT82Uz',
  x: 'https://x.com/Kow903976092404',
};

// 3 thành viên, mỗi người có một trang portfolio riêng (#tv1, #tv2, #tv3).
//   cover  : ảnh bìa lớn đầu trang; ảnh 2D (svg, png, webp); để rỗng thì hiện ô chờ ảnh
//   works  : tác phẩm tiêu biểu; mỗi tác phẩm có các nhóm ảnh `views` (ví dụ Màu / Dựng khối)
//   assets : model 3D xoay được (.fbx hoặc .glb). Mảng rỗng thì trang không có khung 3D.
//   images : ảnh khác, chia nhóm theo `group`
//   service: mục được chọn sẵn trong form khi khách bấm "Liên hệ" (thứ tự trong ui.*.services, tính từ 0)
const asset = (sample, vi, en, infoVi, infoEn, file = null) => ({ file, sample, name: { vi, en }, info: { vi: infoVi, en: infoEn } });
const works = (vi, en, count = 2) => Array.from({ length: count }, (_, i) => ({ file: '', group: { vi, en }, caption: { vi: `${vi}, mẫu ${i + 1}`, en: `${en}, sample ${i + 1}` } }));
const pic = (file, vi, en) => ({ file, caption: { vi, en } });

// Danh mục asset. Thành viên có `categories` thì mỗi asset và tác phẩm cần `cat`: id của một mục trong danh mục đó.
// Trang thành viên xếp dọc: mỗi danh mục (categories) là một phần. Danh mục có `items` thì mỗi mục con là một khung riêng.
// Ảnh khai báo trong `works`, model 3D trong `assets`; cả hai gắn `cat` (và `item` nếu có). Khung chưa có gì sẽ hiện "Sẽ sớm cập nhật".
const cat = (id, vi, en, items) => ({ id, name: { vi, en }, items });
const TINO_CATEGORIES = [cat('environment', 'Môi trường', 'Environment'), cat('prop', 'Vật phẩm và đạo cụ', 'Items & Props')];
// Nhân vật Roblox: thêm con mới vào đây, rồi gắn `item: '<id>'` cho ảnh (works) và model (assets) của con đó.
const ROBLOX_CHARACTERS = [
  { id: 'hainzo', name: { vi: 'Hainzo', en: 'Hainzo' } },
  { id: 'sera', name: { vi: 'Sera', en: 'Sera' } },
];
const DAN_CATEGORIES = [
  cat('character', 'Nhân vật Roblox', 'Roblox Characters', ROBLOX_CHARACTERS),
  cat('weapon', 'Vũ khí', 'Weapons'),
  cat('other', 'Khác', 'Others'),
];
const TANIA_CATEGORIES = [cat('env2d', 'Môi trường 2D', '2D Environments'), cat('background', 'Bối cảnh', 'Backgrounds'), cat('web', 'Trang web', 'Websites')];
const inCat = (cat, x, item) => ({ ...x, cat, item });

const ANT_CATEGORIES = [cat('illustration', 'Minh hoạ', 'Illustration'), cat('animation', 'Hoạt hình', 'Animation'), cat('poster', 'Poster', 'Posters')];
export const team = [
  { id: 'tv1', card: { before: 'images/tv1/card-before.webp', after: 'images/tv1/card-after.webp' }, name: { vi: 'Tino', en: 'Tino' }, photo: 'images/tv1/avatar.svg', url: '', accent: '#d9552f', color: 0xff7a59, service: 1, cover: 'images/tv1/cover.svg',
    role: { vi: 'Hoạ sĩ môi trường và đạo cụ 3D', en: '3D environment and prop artist' },
    bio: { vi: 'Mình dựng môi trường trò chơi, bối cảnh và không gian 3D.', en: 'I build game environments, settings and 3D spaces.' },
    skills: { vi: ['Môi trường trò chơi', 'Dựng màn chơi', 'Bối cảnh', 'Ánh sáng và vật liệu'], en: ['Game environments', 'Level building', 'Settings', 'Lighting and materials'] },
    categories: TINO_CATEGORIES,
    works: [],
    assets: [
      inCat('environment', asset('item', 'Quầy nước: sau (có texture)', 'Drink stall: after (textured)', 'Mô hình quầy hàng cho bối cảnh trò chơi. Kéo để xoay.', 'A stall model for game environments. Drag to rotate.', 'models/tv1/drink_stall.fbx')),
      inCat('environment', asset('item', 'Quầy nước: trước (chưa texture)', 'Drink stall: before (untextured)', 'Cùng mô hình khi chưa có texture. Kéo để xoay.', 'The same model before texturing. Drag to rotate.', 'models/tv1/drink_stall_before.fbx')),
    ],
  },
  { id: 'tv2', card: { before: 'images/tv2/card-before.webp', after: 'images/tv2/card-after.webp' }, name: { vi: 'Dan', en: 'Dan' }, photo: 'images/tv2/avatar.svg', url: '', accent: '#6d28d9', color: 0x2b47f5, service: 1, cover: 'images/tv2/color-front.webp',
    role: { vi: 'Hoạ sĩ nhân vật và vũ khí 3D', en: '3D character and weapon artist' },
    bio: { vi: 'Mình dựng nhân vật, vũ khí, gắn xương và làm chuyển động cho trò chơi.', en: 'I model characters and weapons, with rigging and animation for games.' },
    skills: { vi: ['Dựng nhân vật', 'Vũ khí', 'Gắn xương và chuyển động', 'Phong cách Roblox'], en: ['Character modelling', 'Weapons', 'Rigging and animation', 'Roblox style'] },
    categories: DAN_CATEGORIES,
    works: [{
      cat: 'other',
      title: { vi: 'Nhân vật nam', en: 'Male character' },
      views: [{ label: { vi: 'Khung dây', en: 'Wireframe' }, images: [pic('images/tv2/male-wireframe.webp', 'Nhân vật nam, lưới khung dây', 'Male character with wireframe')] }],
    }, {
      cat: 'character', item: 'hainzo',
      title: { vi: 'Hainzo', en: 'Hainzo' },
      text: { vi: 'Nhân vật phong cách Roblox với đôi cánh nhiều lớp, giáp và cây thương. Xem bản hoàn thiện có màu và bản dựng khối.', en: 'A Roblox-style character with layered wings, armour and a spear. See the textured result and the untextured sculpt.' },
      views: [
        { label: { vi: 'Bản màu', en: 'Textured' }, images: [pic('images/tv2/color-turnaround.webp', 'Bản màu, mặt trước và mặt sau', 'Textured, front and back')] },
        { label: { vi: 'Dựng khối', en: 'Sculpt' }, images: [pic('images/tv2/sculpt-front.webp', 'Dựng khối, mặt trước', 'Sculpt, front'), pic('images/tv2/sculpt-back.webp', 'Dựng khối, mặt sau', 'Sculpt, back')] },
      ],
    }],
    assets: [{ fx: true, ...inCat('character', asset('avatar', 'Sera: sau (có texture)', 'Sera: after (textured)', 'Nhân vật hoàn chỉnh có texture. Kéo để xoay.', 'A finished, textured character. Drag to rotate.', 'models/tv2/Sera_v02.fbx'), 'sera') },
      inCat('character', asset('avatar', 'Sera: trước (chưa texture)', 'Sera: before (untextured)', 'Cùng nhân vật khi chưa có texture. Kéo để xoay.', 'The same character before texturing. Drag to rotate.', 'models/tv2/Sera_v02_before.fbx'), 'sera'),
      { ...inCat('character', asset('avatar', 'Chuyển động đi bộ', 'Walk cycle', 'Xem thử chuyển động đi bộ. Kéo để xoay.', 'Walk animation preview. Drag to rotate.', 'models/tv2/Walking.fbx'), 'sera'), rigged: true },
      inCat('weapon', asset('item', 'Kiếm', 'Sword', 'Vũ khí có texture cho trò chơi. Kéo để xoay.', 'A textured game weapon. Drag to rotate.', 'models/tv2/Sword.glb'))],
  },
  { id: 'tv3', name: { vi: 'Tania', en: 'Tania' }, photo: 'images/tv3/avatar.svg', url: '', accent: '#1f9d6e', color: 0x3fbf8f, service: 4, cover: 'images/tv3/cover.svg',
    role: { vi: 'Hoạ sĩ 2D và thiết kế trang web', en: '2D artist and web designer' },
    bio: { vi: 'Mình nhận vẽ môi trường 2D, bối cảnh theo yêu cầu và thiết kế trang web.', en: 'I take commissions for 2D environments, backgrounds and websites.' },
    skills: { vi: ['Môi trường 2D', 'Bối cảnh', 'Vẽ theo yêu cầu', 'Thiết kế trang web'], en: ['2D environments', 'Backgrounds', 'Commissions', 'Web design'] },
    categories: TANIA_CATEGORIES,
    works: [],
    assets: [],
  },
  { id: 'tv4', collage: true, card: { before: 'images/tv4/card-before.webp', after: 'images/tv4/card-after.webp' }, name: { vi: 'Ant', en: 'Ant' }, photo: 'images/tv4/card-after.webp', url: '', accent: '#c2417c', color: 0xc2417c, service: 4, cover: 'images/tv4/snake-pink.webp',
    role: { vi: 'Hoạ sĩ minh hoạ và hoạt hình 2D', en: '2D illustrator and animator' },
    bio: { vi: 'Mình vẽ minh hoạ, làm hoạt hình 2D từng khung hình và thiết kế poster. Phim ngắn “1800 Seconds More” của mình được chọn chiếu trong chương trình phim ngắn của trường.', en: 'I draw illustrations, animate frame by frame and design posters. My short film “1800 Seconds More” was selected for my university’s short film screening.' },
    skills: { vi: ['Minh hoạ kỹ thuật số', 'Hoạt hình từng khung hình', 'Poster và dàn trang', 'Chỉnh sửa ảnh'], en: ['Digital illustration', 'Frame-by-frame animation', 'Posters and layout', 'Image editing'] },
    categories: ANT_CATEGORIES,
    works: [
    {
      cat: 'illustration', title: { vi: 'Rắn và ngôi đền', en: 'Serpents and temple' },
      text: { vi: 'Hai con rắn khổng lồ uốn quanh ngôi đền giữa biển mây. Có ba bản màu.', en: 'Two giant serpents coil around a temple in a sea of clouds. Three colourways.' },
      views: [
        { label: { vi: 'Ba bản màu', en: 'Three colourways' }, images: [pic('images/tv4/snake-pink.webp', 'Rắn và ngôi đền, bản hồng xanh', 'Serpents and temple, pink and blue'), pic('images/tv4/snake-orange.webp', 'Rắn và ngôi đền, bản cam tím', 'Serpents and temple, orange and violet'), pic('images/tv4/snake-gray.webp', 'Rắn và ngôi đền, bản đen trắng', 'Serpents and temple, greyscale')] },
      ],
    },
    {
      cat: 'illustration', title: { vi: 'Khu chợ', en: 'The market' },
      text: { vi: 'Tranh khung cảnh khu chợ, có bản màu và bản đen trắng.', en: 'A market scene, in colour and greyscale.' },
      views: [
        { label: { vi: 'Đen trắng và màu', en: 'Greyscale and colour' }, images: [pic('images/tv4/market-color.webp', 'Khu chợ, bản màu', 'The market, colour'), pic('images/tv4/market-gray.webp', 'Khu chợ, bản đen trắng', 'The market, greyscale')] },
      ],
    },
    {
      cat: 'illustration', title: { vi: 'Câu cá và quán rượu', en: 'Fishing and the bar' },
      text: { vi: 'Hai bức tranh đời thường: câu cá bên sông và trò chuyện ở quầy rượu.', en: 'Two everyday scenes: fishing by the river and two people at a bar.' },
      views: [
        { label: { vi: 'Tranh', en: 'Artwork' }, images: [pic('images/tv4/fishing.webp', 'Người câu cá bên sông', 'Fishing by the river'), pic('images/tv4/bar.webp', 'Hai người ở quầy rượu', 'Two people at the bar')] },
      ],
    },
    {
      cat: 'animation', title: { vi: 'Lớn rồi còn khóc nhè', en: 'Lớn rồi còn khóc nhè' },
      video: { src: 'videos/lon-roi-con-khoc-nhe.mp4', poster: 'images/tv4/video-poster.webp' },
      text: { vi: 'Phim hoạt hình 1 phút. Minh hoạ: Ant.', en: 'A one-minute animated film. Illustration: Ant.' },
      views: [],
    },
    {
      cat: 'animation', title: { vi: 'Hoạt hình 2D', en: '2D animation' }, cover: 'images/tv4/anim-4.webp',
      text: { vi: 'Sáu khung hình trích từ phần hoạt hình 2D.', en: 'Six frames from the 2D animation work.' },
      views: [
        { label: { vi: 'Khung hình', en: 'Frames' }, images: [pic('images/tv4/anim-1.webp', 'Khung hình hoạt hình 1', 'Animation frame 1'), pic('images/tv4/anim-2.webp', 'Khung hình hoạt hình 2', 'Animation frame 2'), pic('images/tv4/anim-3.webp', 'Khung hình hoạt hình 3', 'Animation frame 3'), pic('images/tv4/anim-4.webp', 'Khung hình hoạt hình 4', 'Animation frame 4'), pic('images/tv4/anim-5.webp', 'Khung hình hoạt hình 5', 'Animation frame 5'), pic('images/tv4/anim-6.webp', 'Khung hình hoạt hình 6', 'Animation frame 6')] },
      ],
    },
    {
      cat: 'animation', title: { vi: 'Hiyuki và thanh kiếm băng lửa', en: 'Hiyuki, blazing frost sword' },
      video: { src: 'videos/hiyuki-frost-sword.mp4', poster: 'images/tv4/hiyuki-poster.webp', loop: true },
      text: { vi: 'Hoạt hình 2D Live. Fan art nhân vật Hiyuki trong game Wuthering Waves.', en: '2D Live animation. Fan art of Hiyuki from the game Wuthering Waves.' },
      views: [],
      row: true, // đứng riêng một hàng, rộng hết mục
    },
    {
      cat: 'poster', title: { vi: 'Poster sản phẩm', en: 'Product posters' },
      text: { vi: 'Poster cho tai nghe, kem chống nắng và trà xanh.', en: 'Posters for earbuds, sunscreen and green tea.' },
      views: [
        { label: { vi: 'Poster', en: 'Posters' }, images: [pic('images/tv4/poster-earbuds.webp', 'Poster tai nghe Sound X1', 'Sound X1 earbuds poster'), pic('images/tv4/poster-sunscreen.webp', 'Poster kem chống nắng', 'Sunscreen poster'), pic('images/tv4/poster-tea.webp', 'Poster trà xanh', 'Green tea poster')] },
      ],
    },
    ],
    assets: [],
  },
];

// Texture cho model không nhúng sẵn: với mỗi vật liệu cần có <tên vật liệu>_Base_color.png và _Specular_roughness.png
export const modelTextures = {
  // bộ orm: <vật liệu>_Base_color, _Normal, _ORM (G = độ nhám, B = kim loại) dạng .webp
  'models/tv1/drink_stall.fbx': { dir: 'images/tv1/stall/', orm: true, metal: ['MI_knife', 'MI_propkitchen'], materials: ['MI_columnwood', 'MI_chair', 'MI_floor', 'MI_housewood', 'MI_roof', 'MI_dragon', 'MI_propkitchen', 'MI_prop', 'MI_Mochi_soup', 'MI_knife', 'MI_banhbao', 'MI_bread', 'MI_thaobanhbao', 'MI_kebanh', 'MI_banhngot'] },
  'models/tv1/drink_stall_before.fbx': { plain: true },
  'models/tv2/Sera_v02_before.fbx': { plain: true }, // bản "trước": một màu xám, chưa texture
  'models/tv2/Sera_v02.fbx': { dir: 'images/tv2/sera/', materials: ['MT_face', 'MT_hair1', 'MT_cloth'] },
};

// Model của cảnh chính (.glb hoặc .fbx), ví dụ 'models/avatar.fbx'. Để null thì dùng khối 3D tạm.
// Animation tên "idle" và "wave" sẽ tự chạy.
export const models = {
  avatar: null,
  team: [null, null, null], // nhân vật của 3 thành viên
  projects: { app: null, island: null, obby: null },
  assets: [], // asset bay quanh avatar, ví dụ ['models/cay.glb']
};

export const projects = [
  {
    id: 'app', year: '2026',
    title: { vi: 'Ứng dụng học tập', en: 'Study app' },
    kind: { vi: 'Thiết kế UI/UX', en: 'UI/UX design' },
    summary: { vi: 'Dự án mẫu: thiết kế lại luồng học mỗi ngày trên điện thoại.', en: 'Sample project: redesigning a daily study flow on mobile.' },
    role: { vi: 'Nhà thiết kế UI/UX', en: 'UI/UX designer' },
    tools: 'Figma',
    shots: [], // ví dụ ['images/app-1.jpg']
  },
  {
    id: 'island', year: '2026',
    title: { vi: 'Đảo nổi', en: 'Floating island' },
    kind: { vi: 'Môi trường 3D', en: '3D environment' },
    summary: { vi: 'Dự án mẫu: một cảnh ít đa giác có cây, đá và ngôi nhà nhỏ.', en: 'Sample project: a low-poly scene with trees, rocks and a small house.' },
    role: { vi: 'Hoạ sĩ môi trường', en: 'Environment artist' },
    tools: 'Blender',
    shots: [],
  },
  {
    id: 'obby', year: '2025',
    title: { vi: 'Bản đồ vượt chướng ngại', en: 'Obstacle course map' },
    kind: { vi: 'Roblox', en: 'Roblox' },
    summary: { vi: 'Dự án mẫu: dựng bản đồ và giao diện cho một trò chơi Roblox.', en: 'Sample project: map and interface for a Roblox game.' },
    role: { vi: 'Dựng bản đồ và giao diện', en: 'Builder and UI' },
    tools: 'Roblox Studio',
    shots: [],
  },
];

export const process = [
  { h: { vi: 'Bài toán', en: 'Problem' }, p: { vi: 'Viết 2 đến 3 câu về người dùng là ai và họ đang vướng gì.', en: 'Say in two or three sentences who the user is and what blocks them.' } },
  { h: { vi: 'Cách làm', en: 'Approach' }, p: { vi: 'Phác thảo, dựng khối, thử nghiệm và những lựa chọn quan trọng.', en: 'Sketches, blockout, testing and the choices that mattered.' } },
  { h: { vi: 'Kết quả', en: 'Outcome' }, p: { vi: 'Sản phẩm cuối cùng và điều bạn học được.', en: 'The final work and what you learned.' } },
];

export const skills = [
  { h: { vi: 'UI/UX', en: 'UI/UX' }, p: { vi: 'Nghiên cứu, phác khung, bản mẫu, hệ thống thiết kế', en: 'Research, wireframes, prototypes, design systems' } },
  { h: { vi: '3D và môi trường', en: '3D and environments' }, p: { vi: 'Dựng mô hình, vật liệu, ánh sáng, bố cục cảnh', en: 'Modelling, materials, lighting, scene layout' } },
  { h: { vi: 'Thiết kế trò chơi', en: 'Game design' }, p: { vi: 'Ý tưởng, lối chơi, thiết kế màn và cân bằng', en: 'Concepts, gameplay, level design and balancing' } },
  { h: { vi: 'Roblox', en: 'Roblox' }, p: { vi: 'Dựng bản đồ, vật thể và giao diện trong trò chơi', en: 'Map building, assets and in-game interfaces' } },
];

export const journey = [
  { time: '2026', h: { vi: 'Nhà thiết kế tự do (mẫu)', en: 'Freelance designer (sample)' }, p: { vi: 'Thiết kế giao diện và môi trường cho khách hàng.', en: 'Interface and environment work for clients.' } },
  { time: '2025', h: { vi: 'Dự án Roblox (mẫu)', en: 'Roblox projects (sample)' }, p: { vi: 'Dựng bản đồ và vật thể cùng một nhóm nhỏ.', en: 'Maps and assets with a small team.' } },
  { time: '2022–2026', h: { vi: 'Đại học, ngành thiết kế (mẫu)', en: 'Design degree (sample)' }, p: { vi: 'Ghi tên trường và thành tích nổi bật.', en: 'Add your school and highlights.' } },
];

// GAME ĐÃ PHÁT TRIỂN: hiện ở mục "Our games" và cuối trang #roblox. Để rỗng thì hiện "sắp cập nhật".
// { name: { vi: 'Tên game', en: 'Game name' }, text: { vi: 'Thể loại, vai trò của team', en: 'Genre, our role' },
//   image: 'images/roblox/game-1.jpg', url: 'https://www.roblox.com/games/...' }
export const games = [
  {
    name: { vi: 'Anime Master - Guess Anime Character', en: 'Anime Master - Guess Anime Character' },
    text: { vi: 'Trò chơi đoán nhân vật anime trên Roblox', en: 'A Roblox game where you guess anime characters' },
    active: true, // đang mở cho người chơi: hiện chữ Active với chấm xanh nhấp nháy
    image: 'images/roblox/anime-master.webp',
    url: 'https://www.roblox.com/games/131559985938017/Anime-Master-Guess-Anime-Character#!/about',
  },
];

// Trang hành trình Roblox của team (#roblox). Thêm hoặc bớt mốc thì bệ 3D tự thay đổi theo.
export const roblox = {
  milestones: [
    { time: '2023', title: { vi: 'Bắt đầu với Roblox Studio', en: 'First steps in Roblox Studio' }, text: { vi: 'Mốc mẫu: cả nhóm làm quen công cụ và dựng bản đồ đầu tiên.', en: 'Sample: the team learns the tools and builds a first map.' } },
    { time: '2024', title: { vi: 'Trò chơi đầu tiên ra mắt', en: 'First game released' }, text: { vi: 'Mốc mẫu: kể về trò chơi, người chơi đầu tiên và bài học rút ra.', en: 'Sample: the game, the first players and what you learned.' } },
    { time: '2025', title: { vi: 'Phân vai rõ ràng', en: 'Clear roles' }, text: { vi: 'Mốc mẫu: thiết kế trò chơi, mô hình 3D và giao diện do từng người phụ trách.', en: 'Sample: game design, 3D and interface each get an owner.' } },
    { time: '2026', title: { vi: 'Nhận dự án cho khách', en: 'Client work' }, text: { vi: 'Mốc mẫu: những dự án làm theo yêu cầu và kết quả đạt được.', en: 'Sample: commissioned projects and their results.' } },
  ],
};

// Dịch vụ: sửa cho đúng những gì team thật sự nhận làm và bàn giao.
export const services = [
  { name: { vi: 'Thiết kế UI/UX', en: 'UI/UX design' }, text: { vi: 'Giao diện cho ứng dụng, trang web và trò chơi.', en: 'Interfaces for apps, websites and games.' }, get: { vi: ['Bản phác khung', 'Bản mẫu bấm được', 'Tệp Figma'], en: ['Wireframes', 'Clickable prototype', 'Figma file'] } },
  { name: { vi: 'Mô hình và môi trường 3D', en: '3D models and environments' }, text: { vi: 'Vật thể, nhân vật và bối cảnh.', en: 'Assets, characters and scenes.' }, get: { vi: ['Tệp FBX hoặc GLB', 'Ảnh vật liệu', 'Ảnh dựng'], en: ['FBX or GLB files', 'Textures', 'Renders'] } },
  { name: { vi: 'Thiết kế trò chơi', en: 'Game design' }, text: { vi: 'Từ ý tưởng đến luật chơi và màn chơi.', en: 'From idea to rules and levels.' }, get: { vi: ['Tài liệu thiết kế', 'Sơ đồ màn chơi', 'Bảng cân bằng'], en: ['Design document', 'Level maps', 'Balancing sheet'] } },
  { name: { vi: 'Trò chơi và bản đồ Roblox', en: 'Roblox games and maps' }, text: { vi: 'Dựng bản đồ, giao diện và lối chơi trong Roblox Studio.', en: 'Maps, interface and gameplay in Roblox Studio.' }, get: { vi: ['Tệp bản đồ', 'Giao diện trong trò chơi', 'Hướng dẫn chỉnh sửa'], en: ['Place file', 'In-game UI', 'Editing guide'] } },
  { name: { vi: 'Tranh 2D theo yêu cầu', en: '2D art commissions' }, text: { vi: 'Môi trường và bối cảnh 2D.', en: '2D environments and backgrounds.' }, get: { vi: ['Phác thảo', 'Ảnh độ phân giải cao', 'Tệp gốc theo thoả thuận'], en: ['Sketch', 'High-resolution image', 'Source file if agreed'] } },
  { name: { vi: 'Trang web', en: 'Websites' }, text: { vi: 'Thiết kế và dựng trang web.', en: 'Website design and build.' }, get: { vi: ['Bản thiết kế', 'Mã nguồn', 'Hướng dẫn sử dụng'], en: ['Design mockup', 'Source code', 'User guide'] } },
];

// CÔNG CỤ: chỉ giữ những phần mềm team thật sự dùng.
export const toolStack = ['Blender', 'Maya', 'ZBrush', 'Figma', 'Photoshop', 'Illustrator', 'Unreal Engine', 'Unity', 'Roblox Studio'];

export const capabilities = [
  { name: { vi: 'Mỹ thuật và mô hình 3D', en: '3D art and modelling' },
    text: { vi: 'Dựng low-poly và high-poly, cảnh isometric, nhân vật, đạo cụ, môi trường và ảnh dựng CGI.', en: 'Low and high-poly modelling, isometric scenes, characters, props, environments and CGI renders.' } },
  { name: { vi: 'Mỹ thuật 2D và giao diện', en: '2D art and UI' },
    text: { vi: 'Giao diện game, minh hoạ vector, concept art, tài nguyên game, storyboard và biểu tượng.', en: 'Game UI/UX, vector illustration, concept art, game assets, storyboards and icons.' } },
];

// Cam kết: phải khớp với phần câu hỏi thường gặp (faq).
export const promises = [
  { vi: 'Sản phẩm và tệp gốc thuộc về bạn', en: 'You own the finished work and source files' },
  { vi: '2 vòng sửa miễn phí mỗi giai đoạn', en: '2 free revision rounds at each stage' },
  { vi: 'Chỉ đạo mỹ thuật rõ ràng, lưới model gọn', en: 'Clear art direction and clean mesh topology' },
  { vi: 'Thống nhất lịch trước khi làm, bảo mật theo thoả thuận', en: 'Schedule agreed up front, confidentiality on request' },
];

// MỤC KHÁCH HÀNG. CHỈ ghi khách thật, minh chứng thật, đánh giá thật và đã được khách đồng ý.
// showClientSlots: true thì hiện ô trống ở phần chưa có dữ liệu để xem bố cục.
//                  ĐỔI THÀNH false TRƯỚC KHI GỬI WEB CHO KHÁCH: phần trống sẽ tự ẩn.
export const showClientSlots = false;
// { name: 'Tên khách / studio', logo: 'images/clients/a.png', work: { vi: 'Làm map', en: 'Map building' }, year: '2026', url: '' }
export const clients = [];
// Ảnh chụp tin nhắn, email, bàn giao... (che số điện thoại, email, thông tin thanh toán)
// { image: 'images/clients/proof-1.jpg', caption: { vi: '...', en: '...' } }
export const proofs = [
  // Mỗi mục là một tệp hồ sơ. Thêm ảnh vào `items`, hoặc thêm cả một tệp mới cho khách khác.
  { name: { vi: 'Làm icon: góp ý và xác nhận', en: 'Icon work: feedback and confirmation' },
    note: { vi: 'Trao đổi với khách trước khi làm, 12/2026.', en: 'Talking details through with the client before making it, 12/2026.' },
    items: [{ image: 'images/proofs/chat-feedback.webp', caption: { vi: 'Góp ý và xác nhận chi tiết trước khi làm icon', en: 'Sharing feedback and confirming details before making the icon' } }] },
  { name: { vi: 'Khách duyệt sản phẩm', en: 'Client approval' },
    note: { vi: 'Khách hài lòng và nhờ làm tiếp, 12/2026.', en: 'The client is happy and asks for more, 12/2026.' },
    items: [{ image: 'images/proofs/chat-approve.webp', caption: { vi: 'Khách duyệt sản phẩm và nhờ làm tiếp thumbnail', en: 'The client approves the work and asks for a thumbnail next' } }] },
];
// { quote: { vi: '...', en: '...' }, name: 'Tên khách', role: 'Chức danh, công ty', stars: 5, photo: '', url: 'link đánh giá gốc' }
// stars: chỉ ghi nếu khách thật sự chấm điểm.
export const reviews = [];

// NỘI DUNG MINH HOẠ để xem bố cục, không phải khách thật. Thẻ nào cũng có nhãn "Mẫu".
// Chỉ hiện khi showClientSlots = true và mảng thật tương ứng còn rỗng.
export const samples = {
  clients: [
    { name: { vi: 'Khách mẫu A', en: 'Sample client A' }, work: { vi: 'Thiết kế UI/UX', en: 'UI/UX design' }, year: '2026' },
    { name: { vi: 'Khách mẫu B', en: 'Sample client B' }, work: { vi: 'Mô hình 3D', en: '3D models' }, year: '2026' },
    { name: { vi: 'Khách mẫu C', en: 'Sample client C' }, work: { vi: 'Bản đồ Roblox', en: 'Roblox map' }, year: '2025' },
    { name: { vi: 'Khách mẫu D', en: 'Sample client D' }, work: { vi: 'Thiết kế trò chơi', en: 'Game design' }, year: '2025' },
  ],
  proofs: [
    { image: 'images/samples/email.svg', title: { vi: 'Email xác nhận dự án', en: 'Project confirmation email' }, text: { vi: 'Ảnh email khách đồng ý phạm vi và lịch làm.', en: 'Screenshot of the client agreeing to scope and schedule.' } },
    { image: 'images/samples/delivery.svg', title: { vi: 'Bàn giao sản phẩm', en: 'Delivery' }, text: { vi: 'Ảnh thư mục tệp đã gửi cho khách.', en: 'Screenshot of the files sent to the client.' } },
    { image: 'images/samples/inuse.svg', title: { vi: 'Sản phẩm đang chạy', en: 'Work in use' }, text: { vi: 'Ảnh bản đồ hoặc giao diện khách đang dùng.', en: 'The map or interface the client is using.' } },
  ],
  reviews: [
    { name: { vi: 'Khách mẫu A', en: 'Sample client A' }, role: { vi: 'Chủ dự án ứng dụng', en: 'App owner' }, stars: 5, quote: { vi: 'Ví dụ: nhóm hiểu yêu cầu nhanh, bản thiết kế rõ ràng và dễ dùng.', en: 'Example: the team understood the brief quickly and the design was clear.' } },
    { name: { vi: 'Khách mẫu B', en: 'Sample client B' }, role: { vi: 'Xưởng làm trò chơi', en: 'Game studio' }, stars: 5, quote: { vi: 'Ví dụ: mô hình đúng phong cách, tệp gọn và dùng được ngay.', en: 'Example: the models matched our style and the files were ready to use.' } },
    { name: { vi: 'Khách mẫu C', en: 'Sample client C' }, role: { vi: 'Nhà phát triển Roblox', en: 'Roblox developer' }, stars: 4, quote: { vi: 'Ví dụ: giao đúng hẹn, chỉnh sửa nhanh khi cần.', en: 'Example: delivered on time and revised quickly when needed.' } },
  ],
};

// Quy trình làm việc (mục phía trên Our games): tên bước và một dòng thật ngắn. Bước đầu được gắn nhãn "Bạn đang ở đây".
export const hireSteps = [
  { name: { vi: 'Liên hệ', en: 'Contact us' }, text: { vi: 'Kể cho chúng mình ý tưởng của bạn', en: 'Tell us your idea' } },
  { name: { vi: 'Tham khảo', en: 'Reference' }, text: { vi: 'Chốt phong cách', en: 'We agree on the style' } },
  { name: { vi: 'Phác thảo', en: 'Sketch' }, text: { vi: 'Bạn duyệt bản vẽ', en: 'You approve the drawing' } },
  { name: { vi: 'Dựng khối', en: 'Blockout' }, text: { vi: 'Xem dáng và tỉ lệ', en: 'Check shape and size' } },
  { name: { vi: 'Chi tiết cao', en: 'Highpoly' }, text: { vi: 'Thêm mọi chi tiết', en: 'We add the details' } },
  { name: { vi: 'Lên màu', en: 'Colour' }, text: { vi: 'Màu và ánh sáng', en: 'Colour and lighting' } },
  { name: { vi: 'Bàn giao', en: 'Delivery' }, text: { vi: 'Nhận sản phẩm hoàn chỉnh và hài lòng', en: 'You get the finished work and love it' } },
];

// Chính sách đã được team chọn (câu hỏi thường gặp).
export const faq = [
  { q: { vi: 'Một dự án mất bao lâu?', en: 'How long does a project take?' },
    a: { vi: 'Vật phẩm nhỏ thường mất 3–7 ngày, dự án lớn mất 2–4 tuần. Nhóm chốt lịch cùng báo giá trước khi bắt đầu.', en: 'Small assets usually take 3–7 days, larger projects 2–4 weeks. We confirm the schedule with your quote before we start.' } },
  { q: { vi: 'Được chỉnh sửa mấy lần?', en: 'How many revisions are included?' },
    a: { vi: 'Mỗi giai đoạn được chỉnh sửa miễn phí 2 vòng. Thêm vòng hoặc đổi yêu cầu đã chốt sẽ được báo giá riêng.', en: 'Two free rounds at each stage. Extra rounds or changes to the agreed brief are quoted separately.' } },
  { q: { vi: 'Thanh toán thế nào?', en: 'How does payment work?' },
    a: { vi: 'Thanh toán chia theo từng mốc công việc. Các mốc và số tiền được thống nhất trong báo giá trước khi bắt đầu.', en: 'Payment is split by milestone. We agree on the milestones and amounts in the quote before we start.' } },
  { q: { vi: 'Bản quyền tệp thuộc về ai?', en: 'Who owns the files?' },
    a: { vi: 'Sản phẩm thuộc hoàn toàn về bạn. Nhóm chỉ đăng lên portfolio khi được bạn đồng ý.', en: 'The work is entirely yours. We only show it in our portfolio with your permission.' } },
  { q: { vi: 'Dự án có được giữ bí mật không?', en: 'Can the project stay confidential?' },
    a: { vi: 'Được. Mức độ bảo mật được thỏa thuận riêng theo từng dự án, bạn hãy trao đổi với nhóm trước khi bắt đầu.', en: 'Yes. Confidentiality terms are agreed for each project, so please raise them with us before we start.' } },
];

export const ui = {
  vi: {
    siteTitle: 'Hồ sơ năng lực', processTitle: 'Làm việc cùng chúng mình', processText: 'Bạn duyệt từng bước, biết rõ sản phẩm đang đến đâu và không phải đoán kết quả cuối.', processNote: '2 vòng sửa miễn phí mỗi giai đoạn · Thanh toán theo từng mốc', here: 'Bạn đang ở đây', toolsTitle: 'Công cụ', capsTitle: 'Năng lực 3D và 2D', whyTitle: 'Vì sao khách tin chúng mình', staticModel: 'Model tĩnh', riggedModel: 'Rigged - Animated', trust1: 'Uy tín', trust2: 'Bảo mật tuyệt đối', trust3: 'Giá cả phải chăng', trust4: 'Luôn có khuyến mãi', toTop: 'Lên đầu trang', required: 'Vui lòng điền ô này.', badEmail: 'Vui lòng nhập đúng địa chỉ email.',
    nav: ['Giới thiệu', 'Dịch vụ', 'Năng lực', 'Studio', 'Trò chơi', 'Khách hàng', 'Hỏi đáp', 'Liên hệ'],
    menu: 'Danh mục', servicesTitle: 'Dịch vụ', servicesText: 'Những việc nhóm nhận và tệp bạn sẽ được bàn giao.', reviewsTitle: 'Khách hàng của studio', reviewsText: 'Trò chuyện thật trong lúc làm việc với khách. Tên khách và sản phẩm được làm mờ.', evidence: 'minh chứng', openFile: 'Mở hồ sơ', closeFile: 'Đóng hồ sơ', q1: 'Chuyên nghiệp', q2: 'Tư vấn tận tình', q3: 'Làm việc hợp tác', q4: 'Năng suất', proofTitle: 'Minh chứng', quotesTitle: 'Khách đánh giá', slotNote: 'Các thẻ có nhãn Mẫu là nội dung minh hoạ, không phải khách hàng hay đánh giá thật.', sampleTag: 'Mẫu', source: 'Xem đánh giá gốc', faqTitle: 'Câu hỏi thường gặp',
    rNav: 'Roblox', rOpen: 'Xem hành trình Roblox', rBack: 'Về trang chính', rTitle: 'Hành trình làm trò chơi Roblox', rLead: 'Cuộn để đi qua từng chặng cùng nhóm.', rSample: 'Các mốc đang là nội dung mẫu.', rGamesTitle: 'Trò chơi của nhóm', play: 'Chơi ngay', gamesTitle: 'Trò chơi của nhóm', gamesText: 'Những trò chơi Roblox nhóm đã phát triển.', gamesEmpty: 'Danh sách trò chơi sẽ sớm được cập nhật.',
    fxLabel: 'Kéo hoặc cuộn để xem lại', catEmpty: 'Sẽ sớm cập nhật', dragBox: 'Kéo để xoay · bấm vào khung rồi lăn chuột để phóng to',
    booting: 'Đang tải mô hình và ảnh…', skip: 'Vào luôn',
    promoLine: 'Đang nhận dự án: thiết kế UI/UX, mô hình 3D, môi trường, thiết kế và làm trò chơi Roblox', promoCta: 'Liên hệ nhóm mình', promoClose: 'Đóng quảng cáo',
    teamTitle: 'Studio của chúng mình', teamText: 'Bấm vào từng người để xem hồ sơ riêng.', clickMe: 'Bấm vào mình nhé!', viewPortfolio: 'Xem portfolio →',
    fName: 'Tên của bạn', fEmail: 'Email', fService: 'Bạn cần gì', fMessage: 'Mô tả dự án', send: 'Gửi',
    services: ['Thiết kế UI/UX', 'Mô hình và môi trường 3D', 'Thiết kế trò chơi', 'Trò chơi hoặc bản đồ Roblox', 'Tranh 2D', 'Trang web', 'Việc khác'],
    opening: 'Thư đã được soạn sẵn. Hãy bấm Gửi trong Gmail để hoàn tất. Chưa thấy mở?', viaGmail: 'Mở Gmail', viaApp: 'Dùng ứng dụng thư khác',
    mailSubject: '[Hồ sơ] {name} cần {service}',
    mailBody: 'Chào studio,\n\nMình là {name}. Mình đang cần: {service}.\n\nMô tả dự án:\n{message}\n\nMong nhận được phản hồi từ studio.\n\nTrân trọng,\n{name}\n{email}',
    heroTitle: 'Thiết kế giao diện và dựng thế giới 3D',
    heroLead: 'Thiết kế UI/UX, môi trường 3D và trò chơi, đang tập trung vào các trải nghiệm trên Roblox.',
    seeWork: 'Xem điểm mạnh', hire: 'Liên hệ mình', sample: 'Dự án và hành trình đang là nội dung mẫu.',
    aboutTitle: 'Từ màn hình phẳng đến không gian 3D', aboutText: 'Mình quan tâm đến cách người ta chạm, đi lại và khám phá, dù đó là một ứng dụng hay một bản đồ trò chơi.',
    workTitle: 'Điểm mạnh của studio', workText: 'Rê chuột để tìm vật thể trong cảnh, bấm để xem chi tiết.',
    journeyTitle: 'Kinh nghiệm & Dự án của chúng mình',
    contactTitle: 'Cùng dựng điều gì đó nhé', contactText: 'Mình nhận dự án UI/UX, môi trường 3D, thiết kế trò chơi và Roblox.',
    modeColor: 'Màu', modeClay: 'Đất sét', modeWire: 'Khung dây', modes: 'Chế độ hiển thị 3D',
    back: 'Quay lại', drag: 'Kéo để xoay mô hình', role: 'Vai trò', tools: 'Công cụ', year: 'Năm', open: 'Xem', next: 'Dự án tiếp theo', shot: 'Chỗ đặt ảnh dự án',
    assets3d: 'Mô hình 3D', art2d: 'Ảnh 2D', profile: 'Trang cá nhân', nextMember: 'Thành viên tiếp theo', loading: 'Đang tải mô hình…', loadFail: 'Không tải được mô hình. Kiểm tra lại đường dẫn tệp.', closeImage: 'Đóng ảnh', coverSlot: 'Ảnh bìa của thành viên', featWork: 'Tác phẩm tiêu biểu', hireMe: 'Liên hệ mình', ctaTitle: 'Bạn cần một sản phẩm như thế này?',
  },
  en: {
    siteTitle: 'Portfolio', processTitle: 'How we work with you', processText: 'You approve every step, so you always know where your project stands and what you’re getting.', processNote: '2 free revision rounds per stage · Pay by milestone', here: 'You are here', toolsTitle: 'Tool stack', capsTitle: 'Our 3D and 2D capabilities', whyTitle: 'Why clients trust us', staticModel: 'Static model', riggedModel: 'Rigged - Animated', trust1: 'Trusted', trust2: 'Total confidentiality', trust3: 'Affordable prices', trust4: 'Always a deal on', toTop: 'Back to top', required: 'Please fill in this field.', badEmail: 'Please enter a valid email address.',
    nav: ['About', 'Services', 'Strengths', 'My Studio', 'Our games', 'Clients', 'FAQ', 'Contact'],
    menu: 'Menu', servicesTitle: 'Services', servicesText: 'What we take on and the files you receive.', reviewsTitle: 'Our clients', reviewsText: 'Real chats from our client work. Client names and artwork are blurred.', evidence: 'evidence', openFile: 'Open file', closeFile: 'Close file', q1: 'Professional', q2: 'Attentive advice', q3: 'Collaborative', q4: 'Productive', proofTitle: 'Proof of work', quotesTitle: 'Client reviews', slotNote: 'Cards marked Sample are illustrations, not real clients or reviews.', sampleTag: 'Sample', source: 'See the original review', faqTitle: 'Common questions',
    rNav: 'Roblox', rOpen: 'See our Roblox journey', rBack: 'Back to home', rTitle: 'Our Roblox game journey', rLead: 'Scroll to move through each stage with the team.', rSample: 'Milestones are sample content.', rGamesTitle: 'Our games', play: 'Play now', gamesTitle: 'Our games', gamesText: 'Roblox games our team has developed.', gamesEmpty: 'Our games will be listed here soon.',
    fxLabel: 'Drag or scroll to replay', catEmpty: 'Coming soon', dragBox: 'Drag to rotate · click, then scroll to zoom',
    booting: 'Loading models and images…', skip: 'Enter now',
    promoLine: 'Open for projects: UI/UX design, 3D models, environments, game design and Roblox games', promoCta: 'Contact our team', promoClose: 'Close banner',
    teamTitle: 'My Studio', teamText: 'Select a person to see their own portfolio.', clickMe: 'Click me!', viewPortfolio: 'View portfolio →',
    fName: 'Your name', fEmail: 'Email', fService: 'What you need', fMessage: 'About your project', send: 'Send',
    services: ['UI/UX design', '3D models and environments', 'Game design', 'Roblox game or map', '2D art', 'Website', 'Something else'],
    opening: 'Your email is ready. Press Send in Gmail to finish. Nothing opened?', viaGmail: 'Open Gmail', viaApp: 'Use another mail app',
    mailSubject: '[Portfolio] {service} request from {name}',
    mailBody: 'Hi team,\n\nMy name is {name}. I am looking for: {service}.\n\nAbout the project:\n{message}\n\nLooking forward to hearing from you.\n\nBest regards,\n{name}\n{email}',
    heroTitle: 'I design interfaces and build 3D worlds',
    heroLead: 'UI/UX designer, 3D environment artist and game designer, currently focused on Roblox experiences.',
    seeWork: 'See what we bring', hire: 'Contact me', sample: 'Projects and history are sample content.',
    aboutTitle: 'From flat screens to 3D space', aboutText: 'I care about how people tap, move and explore, whether it is an app or a game map.',
    workTitle: 'What we bring', workText: 'Hover to find each object in the scene, click for details.',
    journeyTitle: 'Our experience & Projects',
    contactTitle: 'Let’s build something', contactText: 'Open for UI/UX, 3D environment, game design and Roblox projects.',
    modeColor: 'Colour', modeClay: 'Clay', modeWire: 'Wireframe', modes: '3D display mode',
    back: 'Back', drag: 'Drag to rotate the model', role: 'Role', tools: 'Tools', year: 'Year', open: 'View', next: 'Next project', shot: 'Project image goes here',
    assets3d: '3D model assets', art2d: '2D work', profile: 'Personal page', nextMember: 'Next member', loading: 'Loading model…', loadFail: 'Could not load the model. Check the file path.', closeImage: 'Close image', coverSlot: 'Member cover image', featWork: 'Featured work', hireMe: 'Contact me', ctaTitle: 'Need something like this?',
  },
};
