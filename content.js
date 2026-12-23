// SỬA NỘI DUNG Ở ĐÂY. Mỗi chữ có hai bản: vi và en.

export const profile = {
  name: 'Tên của bạn',
  email: 'ten-cua-ban@example.com',
  // { label: 'Behance', url: 'https://...' } — để url rỗng thì chỉ hiện chữ
  socials: [{ label: 'Behance', url: '' }, { label: 'ArtStation', url: '' }, { label: 'Roblox', url: '' }],
};

// Đặt file .glb vào thư mục models/ rồi ghi đường dẫn, ví dụ 'models/avatar.glb'.
// Để null thì web dùng khối 3D tạm. Animation tên "idle" và "wave" sẽ tự chạy.
export const models = {
  avatar: null,
  projects: { app: null, island: null, obby: null },
  // các asset bay quanh avatar ở cảnh Giới thiệu, ví dụ ['models/cay.glb']
  assets: [],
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
  { h: { vi: 'Roblox', en: 'Roblox' }, p: { vi: 'Dựng map, asset và giao diện trong game', en: 'Map building, assets and in-game interfaces' } },
];

export const journey = [
  { time: '2026', h: { vi: 'Freelance designer (mẫu)', en: 'Freelance designer (sample)' }, p: { vi: 'Thiết kế giao diện và environment cho khách hàng.', en: 'Interface and environment work for clients.' } },
  { time: '2025', h: { vi: 'Dự án Roblox (mẫu)', en: 'Roblox projects (sample)' }, p: { vi: 'Dựng map và asset cùng một nhóm nhỏ.', en: 'Maps and assets with a small team.' } },
  { time: '2022–2026', h: { vi: 'Đại học, ngành thiết kế (mẫu)', en: 'Design degree (sample)' }, p: { vi: 'Ghi tên trường và thành tích nổi bật.', en: 'Add your school and highlights.' } },
];

export const ui = {
  vi: {
    nav: ['Giới thiệu', 'Dự án', 'Hành trình', 'Liên hệ'],
    heroTitle: 'Thiết kế giao diện và dựng thế giới 3D',
    heroLead: 'UI/UX designer và 3D environment artist, đang tập trung vào các trải nghiệm trên Roblox.',
    seeWork: 'Xem dự án', hire: 'Thuê mình', sample: 'Tên, dự án và hành trình đang là nội dung mẫu.',
    aboutTitle: 'Từ màn hình phẳng đến không gian 3D', aboutText: 'Mình quan tâm đến cách người ta chạm, đi lại và khám phá, dù đó là một ứng dụng hay một bản đồ game.',
    workTitle: 'Dự án chọn lọc', workText: 'Rê chuột để tìm vật thể trong cảnh, bấm để xem chi tiết.',
    journeyTitle: 'Kinh nghiệm và học vấn',
    contactTitle: 'Cùng dựng điều gì đó nhé', contactText: 'Mình nhận dự án UI/UX, environment 3D và Roblox.',
    copy: 'Sao chép email', copied: 'Đã sao chép email', copyFail: 'Hãy bôi đen email để chép',
    modeColor: 'Màu', modeClay: 'Đất sét', modeWire: 'Khung dây', modes: 'Chế độ hiển thị 3D',
    back: 'Quay lại', drag: 'Kéo để xoay model', role: 'Vai trò', tools: 'Công cụ', year: 'Năm', open: 'Xem', next: 'Dự án tiếp theo', shot: 'Chỗ đặt ảnh dự án',
  },
  en: {
    nav: ['About', 'Work', 'Journey', 'Contact'],
    heroTitle: 'I design interfaces and build 3D worlds',
    heroLead: 'UI/UX designer and 3D environment artist, currently focused on Roblox experiences.',
    seeWork: 'See my work', hire: 'Hire me', sample: 'Name, projects and history are sample content.',
    aboutTitle: 'From flat screens to 3D space', aboutText: 'I care about how people tap, move and explore, whether it is an app or a game map.',
    workTitle: 'Selected work', workText: 'Hover to find each object in the scene, click for details.',
    journeyTitle: 'Experience and education',
    contactTitle: 'Let’s build something', contactText: 'Open for UI/UX, 3D environment and Roblox projects.',
    copy: 'Copy email', copied: 'Email copied', copyFail: 'Select the email to copy it',
    modeColor: 'Colour', modeClay: 'Clay', modeWire: 'Wireframe', modes: '3D display mode',
    back: 'Back', drag: 'Drag to rotate the model', role: 'Role', tools: 'Tools', year: 'Year', open: 'View', next: 'Next project', shot: 'Project image goes here',
  },
};
