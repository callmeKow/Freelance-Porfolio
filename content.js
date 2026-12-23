// SỬA NỘI DUNG Ở ĐÂY. Mỗi chữ có hai bản: vi và en.

export const profile = {
  name: 'ABC Studio',
  email: 'ten-cua-ban@example.com',
  // link mạng xã hội; để rỗng thì ẩn biểu tượng đó
  facebook: 'https://www.facebook.com/zenitsu.agatsuma.957996/',
  discord: 'https://discord.gg/t5PRkT82Uz',
  x: 'https://x.com/Kow903976092404',
};

// 3 thành viên, mỗi người có một trang riêng (#tv1, #tv2, #tv3).
//   photo : ảnh đại diện, ví dụ 'images/tv1/avatar.jpg' (để rỗng thì hiện số/chữ cái)
//   assets: model 3D (.fbx hoặc .glb), ví dụ { file: 'models/tv1/cay.fbx', name: {vi,en}, info: {vi,en} }
//   images: ảnh 2D, ví dụ { file: 'images/tv1/ui-1.jpg', caption: {vi,en} }
// file để null/rỗng thì web hiện khối tạm (sample: 'app' | 'island' | 'obby').
const sampleAssets = (list) => list.map((sample, i) => ({
  file: null, sample,
  name: { vi: `Asset mẫu ${i + 1}`, en: `Sample asset ${i + 1}` },
  info: { vi: 'Ghi phần mềm, số tam giác, texture và mục đích sử dụng.', en: 'Add software, triangle count, textures and intended use.' },
}));
const sampleImages = () => [1, 2, 3, 4].map((n) => ({ file: '', caption: { vi: `Ảnh 2D ${n}`, en: `2D work ${n}` } }));

export const team = [
  { id: 'tv1', name: 'Thành viên 1', role: { vi: 'UI/UX designer', en: 'UI/UX designer' }, bio: { vi: 'Giới thiệu ngắn về thành viên này.', en: 'A short introduction to this member.' }, photo: '', url: '',
    assets: [
      { file: 'models/tv1/Walking.fbx', name: { vi: 'Nhân vật đi bộ', en: 'Walking character' }, info: { vi: 'Model FBX có animation đi bộ.', en: 'FBX model with a walk animation.' } },
      ...sampleAssets(['app', 'island']),
    ], images: sampleImages() },
  { id: 'tv2', name: 'Thành viên 2', role: { vi: '3D artist', en: '3D artist' }, bio: { vi: 'Giới thiệu ngắn về thành viên này.', en: 'A short introduction to this member.' }, photo: '', url: '',
    assets: sampleAssets(['island', 'obby', 'app']), images: sampleImages() },
  { id: 'tv3', name: 'Thành viên 3', role: { vi: 'Game designer', en: 'Game designer' }, bio: { vi: 'Giới thiệu ngắn về thành viên này.', en: 'A short introduction to this member.' }, photo: '', url: '',
    assets: sampleAssets(['obby', 'app', 'island']), images: sampleImages() },
];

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
    role: { vi: 'UI/UX designer', en: 'UI/UX designer' },
    tools: 'Figma',
    shots: [], // ví dụ ['images/app-1.jpg']
  },
  {
    id: 'island', year: '2026',
    title: { vi: 'Đảo nổi', en: 'Floating island' },
    kind: { vi: 'Environment 3D', en: '3D environment' },
    summary: { vi: 'Dự án mẫu: một cảnh low-poly có cây, đá và ngôi nhà nhỏ.', en: 'Sample project: a low-poly scene with trees, rocks and a small house.' },
    role: { vi: 'Environment artist', en: 'Environment artist' },
    tools: 'Blender',
    shots: [],
  },
  {
    id: 'obby', year: '2025',
    title: { vi: 'Bản đồ vượt chướng ngại', en: 'Obstacle course map' },
    kind: { vi: 'Roblox', en: 'Roblox' },
    summary: { vi: 'Dự án mẫu: dựng bản đồ và giao diện cho một trò chơi Roblox.', en: 'Sample project: map and interface for a Roblox game.' },
    role: { vi: 'Builder và UI', en: 'Builder and UI' },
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
  { h: { vi: 'UI/UX', en: 'UI/UX' }, p: { vi: 'Nghiên cứu, wireframe, prototype, design system', en: 'Research, wireframes, prototypes, design systems' } },
  { h: { vi: '3D và environment', en: '3D and environments' }, p: { vi: 'Dựng model, vật liệu, ánh sáng, bố cục cảnh', en: 'Modelling, materials, lighting, scene layout' } },
  { h: { vi: 'Game design', en: 'Game design' }, p: { vi: 'Ý tưởng, lối chơi, thiết kế màn và cân bằng', en: 'Concepts, gameplay, level design and balancing' } },
  { h: { vi: 'Roblox', en: 'Roblox' }, p: { vi: 'Dựng map, asset và giao diện trong game', en: 'Map building, assets and in-game interfaces' } },
];

export const journey = [
  { time: '2026', h: { vi: 'Freelance designer (mẫu)', en: 'Freelance designer (sample)' }, p: { vi: 'Thiết kế giao diện và environment cho khách hàng.', en: 'Interface and environment work for clients.' } },
  { time: '2025', h: { vi: 'Dự án Roblox (mẫu)', en: 'Roblox projects (sample)' }, p: { vi: 'Dựng map và asset cùng một nhóm nhỏ.', en: 'Maps and assets with a small team.' } },
  { time: '2022–2026', h: { vi: 'Đại học, ngành thiết kế (mẫu)', en: 'Design degree (sample)' }, p: { vi: 'Ghi tên trường và thành tích nổi bật.', en: 'Add your school and highlights.' } },
];

// Trang hành trình Roblox của team (#roblox). Thêm hoặc bớt mốc thì bệ 3D tự thay đổi theo.
export const roblox = {
  milestones: [
    { time: '2023', title: { vi: 'Bắt đầu với Roblox Studio', en: 'First steps in Roblox Studio' }, text: { vi: 'Mốc mẫu: cả nhóm làm quen công cụ và dựng bản đồ đầu tiên.', en: 'Sample: the team learns the tools and builds a first map.' } },
    { time: '2024', title: { vi: 'Game đầu tiên ra mắt', en: 'First game released' }, text: { vi: 'Mốc mẫu: kể về game, người chơi đầu tiên và bài học rút ra.', en: 'Sample: the game, the first players and what you learned.' } },
    { time: '2025', title: { vi: 'Phân vai rõ ràng', en: 'Clear roles' }, text: { vi: 'Mốc mẫu: thiết kế game, model 3D và giao diện do từng người phụ trách.', en: 'Sample: game design, 3D and interface each get an owner.' } },
    { time: '2026', title: { vi: 'Nhận dự án cho khách', en: 'Client work' }, text: { vi: 'Mốc mẫu: những dự án làm theo yêu cầu và kết quả đạt được.', en: 'Sample: commissioned projects and their results.' } },
  ],
  // image: 'images/roblox/game-1.jpg', url: link game trên Roblox
  games: [
    { name: { vi: 'Game mẫu 1', en: 'Sample game 1' }, text: { vi: 'Thể loại, vai trò của team và số liệu thật nếu có.', en: 'Genre, the team’s role and real numbers if you have them.' }, image: '', url: '' },
    { name: { vi: 'Game mẫu 2', en: 'Sample game 2' }, text: { vi: 'Thể loại, vai trò của team và số liệu thật nếu có.', en: 'Genre, the team’s role and real numbers if you have them.' }, image: '', url: '' },
  ],
};

// Dịch vụ: sửa cho đúng những gì team thật sự nhận làm và bàn giao.
export const services = [
  { name: { vi: 'Thiết kế UI/UX', en: 'UI/UX design' }, text: { vi: 'Giao diện cho app, web và game.', en: 'Interfaces for apps, websites and games.' }, get: { vi: ['Wireframe', 'Prototype bấm được', 'File Figma'], en: ['Wireframes', 'Clickable prototype', 'Figma file'] } },
  { name: { vi: 'Model và environment 3D', en: '3D models and environments' }, text: { vi: 'Asset, nhân vật và bối cảnh.', en: 'Assets, characters and scenes.' }, get: { vi: ['File FBX hoặc GLB', 'Texture', 'Ảnh render'], en: ['FBX or GLB files', 'Textures', 'Renders'] } },
  { name: { vi: 'Game design', en: 'Game design' }, text: { vi: 'Từ ý tưởng đến luật chơi và màn chơi.', en: 'From idea to rules and levels.' }, get: { vi: ['Tài liệu thiết kế', 'Sơ đồ màn chơi', 'Bảng cân bằng'], en: ['Design document', 'Level maps', 'Balancing sheet'] } },
  { name: { vi: 'Game và map Roblox', en: 'Roblox games and maps' }, text: { vi: 'Dựng map, giao diện và lối chơi trong Roblox Studio.', en: 'Maps, interface and gameplay in Roblox Studio.' }, get: { vi: ['File place', 'Giao diện trong game', 'Hướng dẫn chỉnh sửa'], en: ['Place file', 'In-game UI', 'Editing guide'] } },
];

// MỤC KHÁCH HÀNG. CHỈ ghi khách thật, minh chứng thật, đánh giá thật và đã được khách đồng ý.
// showClientSlots: true thì hiện ô trống ở phần chưa có dữ liệu để xem bố cục.
//                  ĐỔI THÀNH false TRƯỚC KHI GỬI WEB CHO KHÁCH: phần trống sẽ tự ẩn.
export const showClientSlots = true;
// { name: 'Tên khách / studio', logo: 'images/clients/a.png', work: { vi: 'Làm map', en: 'Map building' }, year: '2026', url: '' }
export const clients = [];
// Ảnh chụp tin nhắn, email, bàn giao... (che số điện thoại, email, thông tin thanh toán)
// { image: 'images/clients/proof-1.jpg', caption: { vi: '...', en: '...' } }
export const proofs = [];
// { quote: { vi: '...', en: '...' }, name: 'Tên khách', role: 'Chức danh, công ty', stars: 5, photo: '', url: 'link đánh giá gốc' }
// stars: chỉ ghi nếu khách thật sự chấm điểm.
export const reviews = [];

// NỘI DUNG MINH HOẠ để xem bố cục, không phải khách thật. Thẻ nào cũng có nhãn "Mẫu".
// Chỉ hiện khi showClientSlots = true và mảng thật tương ứng còn rỗng.
export const samples = {
  clients: [
    { name: { vi: 'Khách mẫu A', en: 'Sample client A' }, work: { vi: 'Thiết kế UI/UX', en: 'UI/UX design' }, year: '2026' },
    { name: { vi: 'Khách mẫu B', en: 'Sample client B' }, work: { vi: 'Model 3D', en: '3D models' }, year: '2026' },
    { name: { vi: 'Khách mẫu C', en: 'Sample client C' }, work: { vi: 'Map Roblox', en: 'Roblox map' }, year: '2025' },
    { name: { vi: 'Khách mẫu D', en: 'Sample client D' }, work: { vi: 'Game design', en: 'Game design' }, year: '2025' },
  ],
  proofs: [
    { title: { vi: 'Email xác nhận dự án', en: 'Project confirmation email' }, text: { vi: 'Ảnh email khách đồng ý phạm vi và lịch làm.', en: 'Screenshot of the client agreeing to scope and schedule.' } },
    { title: { vi: 'Bàn giao sản phẩm', en: 'Delivery' }, text: { vi: 'Ảnh thư mục file đã gửi cho khách.', en: 'Screenshot of the files sent to the client.' } },
    { title: { vi: 'Sản phẩm đang chạy', en: 'Work in use' }, text: { vi: 'Ảnh map hoặc giao diện khách đang dùng.', en: 'The map or interface the client is using.' } },
  ],
  reviews: [
    { name: { vi: 'Khách mẫu A', en: 'Sample client A' }, role: { vi: 'Chủ dự án ứng dụng', en: 'App owner' }, stars: 5, quote: { vi: 'Ví dụ: team hiểu yêu cầu nhanh, bản thiết kế rõ ràng và dễ dùng.', en: 'Example: the team understood the brief quickly and the design was clear.' } },
    { name: { vi: 'Khách mẫu B', en: 'Sample client B' }, role: { vi: 'Studio game', en: 'Game studio' }, stars: 5, quote: { vi: 'Ví dụ: model đúng phong cách, file gọn và dùng được ngay.', en: 'Example: the models matched our style and the files were ready to use.' } },
    { name: { vi: 'Khách mẫu C', en: 'Sample client C' }, role: { vi: 'Nhà phát triển Roblox', en: 'Roblox developer' }, stars: 4, quote: { vi: 'Ví dụ: giao đúng hẹn, chỉnh sửa nhanh khi cần.', en: 'Example: delivered on time and revised quickly when needed.' } },
  ],
};

// Câu trả lời MẪU: sửa đúng chính sách của team rồi xoá dòng faqSample trong phần ui.
export const faq = [
  { q: { vi: 'Một dự án mất bao lâu?', en: 'How long does a project take?' }, a: { vi: 'Tuỳ khối lượng. Team gửi lịch dự kiến kèm báo giá trước khi bắt đầu.', en: 'It depends on scope. We send an estimated schedule with the quote before starting.' } },
  { q: { vi: 'Được chỉnh sửa mấy lần?', en: 'How many revisions are included?' }, a: { vi: 'Ví dụ: 2 vòng chỉnh sửa cho mỗi giai đoạn, thêm vòng thì báo giá riêng.', en: 'Example: two rounds per stage, extra rounds are quoted separately.' } },
  { q: { vi: 'Thanh toán thế nào?', en: 'How does payment work?' }, a: { vi: 'Ví dụ: đặt cọc một phần khi bắt đầu, phần còn lại khi bàn giao.', en: 'Example: a deposit to start and the rest on delivery.' } },
  { q: { vi: 'Bản quyền file thuộc về ai?', en: 'Who owns the files?' }, a: { vi: 'Ví dụ: chuyển cho khách sau khi thanh toán đủ, ghi rõ trong thoả thuận.', en: 'Example: rights pass to you after full payment, as written in the agreement.' } },
  { q: { vi: 'Dự án có được giữ bí mật không?', en: 'Can the project stay confidential?' }, a: { vi: 'Ví dụ: team có thể ký thoả thuận bảo mật trước khi nhận tài liệu.', en: 'Example: we can sign a non-disclosure agreement before receiving materials.' } },
];

export const ui = {
  vi: {
    nav: ['Giới thiệu', 'Dịch vụ', 'Dự án', 'Hành trình', 'My Studio', 'Khách hàng', 'Hỏi đáp', 'Liên hệ'],
    menu: 'Menu', servicesTitle: 'Dịch vụ', servicesText: 'Những việc team nhận và file bạn sẽ được bàn giao.', reviewsTitle: 'Khách hàng của studio', reviewsText: 'Những người đã làm việc cùng team, kèm minh chứng và đánh giá.', proofTitle: 'Minh chứng', quotesTitle: 'Khách đánh giá', slotNote: 'Các thẻ có nhãn Mẫu là nội dung minh hoạ, không phải khách hàng hay đánh giá thật.', sampleTag: 'Mẫu', source: 'Xem đánh giá gốc', faqTitle: 'Câu hỏi thường gặp', faqSample: 'Các câu trả lời đang là nội dung mẫu, chưa phải cam kết.',
    rNav: 'Roblox', rOpen: 'Xem hành trình Roblox', rBack: 'Về trang chính', rTitle: 'Hành trình làm game Roblox', rLead: 'Cuộn để đi qua từng chặng cùng team.', rSample: 'Các mốc và game đang là nội dung mẫu.', rGamesTitle: 'Game của team', play: 'Chơi trên Roblox',
    booting: 'Đang tải model và ảnh…', skip: 'Vào luôn',
    promoLine: 'Đang nhận dự án: thiết kế UI/UX, model 3D, environment, game design và game Roblox', promoCta: 'Liên hệ team mình', promoClose: 'Đóng banner',
    teamTitle: 'My Studio', teamText: 'Bấm vào từng người để xem portfolio riêng.',
    fName: 'Tên của bạn', fEmail: 'Email', fService: 'Bạn cần gì', fMessage: 'Mô tả dự án', send: 'Gửi',
    services: ['Thiết kế UI/UX', 'Model và environment 3D', 'Game design', 'Game hoặc map Roblox', 'Việc khác'],
    opening: 'Thư đã được soạn sẵn. Hãy bấm Gửi trong Gmail để hoàn tất. Chưa thấy mở?', viaGmail: 'Mở Gmail', viaApp: 'Dùng app mail khác',
    mailSubject: '[Portfolio] {name} cần {service}',
    mailBody: 'Chào team,\n\nMình là {name}. Mình đang cần: {service}.\n\nMô tả dự án:\n{message}\n\nMong nhận được phản hồi từ team.\n\nTrân trọng,\n{name}\n{email}',
    heroTitle: 'Thiết kế giao diện và dựng thế giới 3D',
    heroLead: 'UI/UX designer, 3D environment artist và game designer, đang tập trung vào các trải nghiệm trên Roblox.',
    seeWork: 'Xem dự án', hire: 'Liên hệ mình', sample: 'Dự án và hành trình đang là nội dung mẫu.',
    aboutTitle: 'Từ màn hình phẳng đến không gian 3D', aboutText: 'Mình quan tâm đến cách người ta chạm, đi lại và khám phá, dù đó là một ứng dụng hay một bản đồ game.',
    workTitle: 'Dự án chọn lọc', workText: 'Rê chuột để tìm vật thể trong cảnh, bấm để xem chi tiết.',
    journeyTitle: 'Kinh nghiệm và học vấn',
    contactTitle: 'Cùng dựng điều gì đó nhé', contactText: 'Mình nhận dự án UI/UX, environment 3D, game design và Roblox.',
    modeColor: 'Màu', modeClay: 'Đất sét', modeWire: 'Khung dây', modes: 'Chế độ hiển thị 3D',
    back: 'Quay lại', drag: 'Kéo để xoay model', role: 'Vai trò', tools: 'Công cụ', year: 'Năm', open: 'Xem', next: 'Dự án tiếp theo', shot: 'Chỗ đặt ảnh dự án',
    assets3d: 'Model asset 3D', art2d: 'Ảnh 2D', profile: 'Trang cá nhân', nextMember: 'Thành viên tiếp theo', loading: 'Đang tải model…', loadFail: 'Không tải được model. Kiểm tra lại đường dẫn file.', closeImage: 'Đóng ảnh',
  },
  en: {
    nav: ['About', 'Services', 'Work', 'Journey', 'My Studio', 'Clients', 'FAQ', 'Contact'],
    menu: 'Menu', servicesTitle: 'Services', servicesText: 'What we take on and the files you receive.', reviewsTitle: 'Our clients', reviewsText: 'People we have worked with, with proof and reviews.', proofTitle: 'Proof of work', quotesTitle: 'Client reviews', slotNote: 'Cards marked Sample are illustrations, not real clients or reviews.', sampleTag: 'Sample', source: 'See the original review', faqTitle: 'Common questions', faqSample: 'These answers are sample content, not commitments yet.',
    rNav: 'Roblox', rOpen: 'See our Roblox journey', rBack: 'Back to home', rTitle: 'Our Roblox game journey', rLead: 'Scroll to move through each stage with the team.', rSample: 'Milestones and games are sample content.', rGamesTitle: 'Our games', play: 'Play on Roblox',
    booting: 'Loading models and images…', skip: 'Enter now',
    promoLine: 'Open for projects: UI/UX design, 3D models, environments, game design and Roblox games', promoCta: 'Contact our team', promoClose: 'Close banner',
    teamTitle: 'My Studio', teamText: 'Select a person to see their own portfolio.',
    fName: 'Your name', fEmail: 'Email', fService: 'What you need', fMessage: 'About your project', send: 'Send',
    services: ['UI/UX design', '3D models and environments', 'Game design', 'Roblox game or map', 'Something else'],
    opening: 'Your email is ready. Press Send in Gmail to finish. Nothing opened?', viaGmail: 'Open Gmail', viaApp: 'Use another mail app',
    mailSubject: '[Portfolio] {service} request from {name}',
    mailBody: 'Hi team,\n\nMy name is {name}. I am looking for: {service}.\n\nAbout the project:\n{message}\n\nLooking forward to hearing from you.\n\nBest regards,\n{name}\n{email}',
    heroTitle: 'I design interfaces and build 3D worlds',
    heroLead: 'UI/UX designer, 3D environment artist and game designer, currently focused on Roblox experiences.',
    seeWork: 'See my work', hire: 'Contact me', sample: 'Projects and history are sample content.',
    aboutTitle: 'From flat screens to 3D space', aboutText: 'I care about how people tap, move and explore, whether it is an app or a game map.',
    workTitle: 'Selected work', workText: 'Hover to find each object in the scene, click for details.',
    journeyTitle: 'Experience and education',
    contactTitle: 'Let’s build something', contactText: 'Open for UI/UX, 3D environment, game design and Roblox projects.',
    modeColor: 'Colour', modeClay: 'Clay', modeWire: 'Wireframe', modes: '3D display mode',
    back: 'Back', drag: 'Drag to rotate the model', role: 'Role', tools: 'Tools', year: 'Year', open: 'View', next: 'Next project', shot: 'Project image goes here',
    assets3d: '3D model assets', art2d: '2D work', profile: 'Personal page', nextMember: 'Next member', loading: 'Loading model…', loadFail: 'Could not load the model. Check the file path.', closeImage: 'Close image',
  },
};
