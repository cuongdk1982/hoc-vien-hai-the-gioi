// Creative Studio assets: Princess Stickers, Coloring Templates, Minecraft Voxel Blocks, and Space Superhero Cards

export interface StickerItem {
  id: string;
  emoji: string;
  label: string;
  cost: number; // 0 = free starter
}

export interface BackdropScene {
  id: string;
  name: string;
  gradient: string;
  groundColor: string;
  decorEmojis: string[];
}

export const PRINCESS_STICKERS: StickerItem[] = [
  { id: 'princess', emoji: '👸', label: 'Công chúa', cost: 0 },
  { id: 'crown', emoji: '👑', label: 'Vương miện', cost: 0 },
  { id: 'star', emoji: '⭐', label: 'Ngôi sao', cost: 0 },
  { id: 'flower', emoji: '🌸', label: 'Hoa anh đào', cost: 0 },
  { id: 'heart', emoji: '💖', label: 'Trái tim', cost: 0 },
  { id: 'rainbow', emoji: '🌈', label: 'Cầu vồng', cost: 0 },
  { id: 'butterfly', emoji: '🦋', label: 'Bướm xinh', cost: 0 },
  { id: 'cat', emoji: '🐱', label: 'Mèo con', cost: 0 },
  { id: 'unicorn', emoji: '🦄', label: 'Kỳ lân', cost: 8 },
  { id: 'castle', emoji: '🏰', label: 'Lâu đài', cost: 10 },
  { id: 'fairy', emoji: '🧚‍♀️', label: 'Tiên nữ', cost: 10 },
  { id: 'dress', emoji: '👗', label: 'Váy dạ hội', cost: 8 },
  { id: 'cake', emoji: '🎂', label: 'Bánh kem', cost: 6 },
  { id: 'ribbon', emoji: '🎀', label: 'Nơ hồng', cost: 6 },
  { id: 'wand', emoji: '🪄', label: 'Đũa phép', cost: 12 },
  { id: 'swan', emoji: '🦢', label: 'Thiên nga', cost: 10 },
  { id: 'bunny', emoji: '🐰', label: 'Thỏ trắng', cost: 6 },
  { id: 'gem', emoji: '💎', label: 'Kim cương', cost: 12 },
  { id: 'balloon', emoji: '🎈', label: 'Bóng bay', cost: 5 },
  { id: 'icecream', emoji: '🍦', label: 'Kem ngọt', cost: 5 },
];

export const STICKER_BACKDROPS: BackdropScene[] = [
  {
    id: 'rainbow-meadow',
    name: 'Thảo Nguyên Cầu Vồng',
    gradient: 'linear-gradient(180deg, #fce7f3 0%, #fef3c7 55%, #d1fae5 55%, #a7f3d0 100%)',
    groundColor: '#86efac',
    decorEmojis: ['☁️', '☀️', '☁️'],
  },
  {
    id: 'royal-ballroom',
    name: 'Sảnh Tiệc Hoàng Gia',
    gradient: 'linear-gradient(180deg, #fff1f2 0%, #ffe4e6 58%, #fde68a 58%, #fcd34d 100%)',
    groundColor: '#fcd34d',
    decorEmojis: ['✨', '🕯️', '✨'],
  },
  {
    id: 'starry-garden',
    name: 'Khu Vườn Sao Đêm',
    gradient: 'linear-gradient(180deg, #1e3a5f 0%, #3b5998 58%, #34d399 58%, #10b981 100%)',
    groundColor: '#10b981',
    decorEmojis: ['🌙', '✨', '⭐'],
  },
];

export interface ColoringColor {
  id: string;
  name: string;
  hex: string;
  cost: number; // 0 = free
  special?: boolean;
}

export const COLORING_PALETTE: ColoringColor[] = [
  { id: 'pink', name: 'Hồng phấn', hex: '#f472b6', cost: 0 },
  { id: 'rose', name: 'Đỏ dâu', hex: '#fb7185', cost: 0 },
  { id: 'peach', name: 'Cam đào', hex: '#fdba74', cost: 0 },
  { id: 'yellow', name: 'Vàng nắng', hex: '#fde047', cost: 0 },
  { id: 'mint', name: 'Xanh bạc hà', hex: '#6ee7b7', cost: 0 },
  { id: 'sky', name: 'Xanh trời', hex: '#7dd3fc', cost: 0 },
  { id: 'lavender', name: 'Tím hoa cà', hex: '#c4b5fd', cost: 0 },
  { id: 'cream', name: 'Kem da', hex: '#fde6cc', cost: 0 },
  { id: 'brown', name: 'Nâu sô-cô-la', hex: '#92400e', cost: 0 },
  { id: 'white', name: 'Trắng tinh', hex: '#ffffff', cost: 0 },
  { id: 'gold', name: 'Vàng Hoàng Gia', hex: '#f59e0b', cost: 8, special: true },
  { id: 'magenta', name: 'Hồng Ngọc', hex: '#db2777', cost: 8, special: true },
  { id: 'aqua', name: 'Ngọc Bích', hex: '#06b6d4', cost: 10, special: true },
  { id: 'royal', name: 'Tím Công Chúa', hex: '#8b5cf6', cost: 10, special: true },
];

export interface ColoringPageMeta {
  id: string;
  title: string;
  emoji: string;
  cost: number;
}

export const COLORING_PAGES: ColoringPageMeta[] = [
  { id: 'princess-page', title: 'Công Chúa Xinh Đẹp', emoji: '👸', cost: 0 },
  { id: 'butterfly-page', title: 'Bướm Hoa Mùa Xuân', emoji: '🦋', cost: 0 },
  { id: 'unicorn-page', title: 'Kỳ Lân Phép Thuật', emoji: '🦄', cost: 0 },
  { id: 'castle-page', title: 'Lâu Đài Mơ Ước', emoji: '🏰', cost: 10 },
  { id: 'cat-page', title: 'Mèo Con Vương Miện', emoji: '🐱', cost: 10 },
];

// ================= SPACE / MINECRAFT VOXEL ASSETS =================

export interface VoxelBlock {
  id: string;
  name: string;
  color: string;
  topAccent: string;
  borderColor: string;
  pattern?: 'grass' | 'brick' | 'wood' | 'ore' | 'glass' | 'lava' | 'neon' | 'rocket';
  cost: number; // 0 = starter
}

export const VOXEL_BLOCKS: VoxelBlock[] = [
  { id: 'grass', name: 'Khối Cỏ', color: '#8b5a2b', topAccent: '#22c55e', borderColor: '#166534', pattern: 'grass', cost: 0 },
  { id: 'dirt', name: 'Khối Đất', color: '#925e34', topAccent: '#784824', borderColor: '#5c361a', cost: 0 },
  { id: 'stone', name: 'Khối Đá', color: '#64748b', topAccent: '#94a3b8', borderColor: '#475569', cost: 0 },
  { id: 'wood', name: 'Gỗ Sồi', color: '#b47438', topAccent: '#9a5e28', borderColor: '#6f421a', pattern: 'wood', cost: 0 },
  { id: 'leaves', name: 'Lá Cây', color: '#16a34a', topAccent: '#4ade80', borderColor: '#14532d', cost: 0 },
  { id: 'brick', name: 'Gạch Đỏ', color: '#b91c1c', topAccent: '#dc2626', borderColor: '#7f1d1d', pattern: 'brick', cost: 0 },
  { id: 'glass', name: 'Kính Tàu', color: '#7dd3fc', topAccent: '#e0f2fe', borderColor: '#0284c7', pattern: 'glass', cost: 0 },
  { id: 'water', name: 'Nước Biển', color: '#2563eb', topAccent: '#60a5fa', borderColor: '#1d4ed8', cost: 0 },
  { id: 'gold', name: 'Khối Vàng', color: '#f59e0b', topAccent: '#fde047', borderColor: '#b45309', pattern: 'ore', cost: 8 },
  { id: 'diamond', name: 'Kim Cương', color: '#06b6d4', topAccent: '#67e8f9', borderColor: '#0e7490', pattern: 'ore', cost: 12 },
  { id: 'emerald', name: 'Ngọc Lục Bảo', color: '#10b981', topAccent: '#6ee7b7', borderColor: '#047857', pattern: 'ore', cost: 10 },
  { id: 'lava', name: 'Dung Nham', color: '#ea580c', topAccent: '#facc15', borderColor: '#9a3412', pattern: 'lava', cost: 10 },
  { id: 'titanium', name: 'Thép Vũ Trụ', color: '#cbd5e1', topAccent: '#f8fafc', borderColor: '#64748b', cost: 8 },
  { id: 'neon', name: 'Lõi Năng Lượng', color: '#38bdf8', topAccent: '#ffffff', borderColor: '#0369a1', pattern: 'neon', cost: 15 },
];

export const VOXEL_BACKDROPS = [
  { id: 'space-orbit', name: 'Quỹ Đạo Vũ Trụ', bg: 'linear-gradient(180deg, #071124 0%, #102542 65%, #16325b 100%)' },
  { id: 'overworld-day', name: 'Thế Giới Khối Ban Ngày', bg: 'linear-gradient(180deg, #38bdf8 0%, #7dd3fc 65%, #bae6fd 100%)' },
  { id: 'mars-surface', name: 'Bề Mặt Sao Hỏa', bg: 'linear-gradient(180deg, #451a03 0%, #9a3412 62%, #c2410c 100%)' },
];

export const VOXEL_COLS = 16;
export const VOXEL_ROWS = 10;

export function createStarterVoxelTemplate(kind: 'house' | 'rocket' | 'empty'): string[] {
  const grid = Array(VOXEL_COLS * VOXEL_ROWS).fill('');
  const set = (r: number, c: number, id: string) => {
    if (r >= 0 && r < VOXEL_ROWS && c >= 0 && c < VOXEL_COLS) {
      grid[r * VOXEL_COLS + c] = id;
    }
  };

  if (kind === 'empty') {
    for (let c = 0; c < VOXEL_COLS; c++) {
      set(VOXEL_ROWS - 1, c, 'stone');
      set(VOXEL_ROWS - 2, c, 'grass');
    }
    return grid;
  }

  if (kind === 'house') {
    for (let c = 0; c < VOXEL_COLS; c++) {
      set(9, c, 'dirt');
      set(8, c, 'grass');
    }
    // Cute block cabin
    for (let r = 5; r <= 7; r++) {
      for (let c = 5; c <= 10; c++) {
        set(r, c, r === 6 && (c === 6 || c === 9) ? 'glass' : 'wood');
      }
    }
    for (let c = 4; c <= 11; c++) set(4, c, 'brick');
    for (let c = 5; c <= 10; c++) set(3, c, 'brick');
    for (let c = 6; c <= 9; c++) set(2, c, 'brick');
    // Tree
    set(7, 2, 'wood');
    set(6, 2, 'wood');
    set(5, 2, 'leaves');
    set(5, 1, 'leaves');
    set(5, 3, 'leaves');
    set(4, 2, 'leaves');
    return grid;
  }

  // Rocket
  for (let c = 0; c < VOXEL_COLS; c++) {
    set(9, c, 'stone');
  }
  set(1, 7, 'brick');
  set(1, 8, 'brick');
  for (let r = 2; r <= 6; r++) {
    set(r, 6, 'stone');
    set(r, 7, r === 3 ? 'glass' : 'stone');
    set(r, 8, r === 3 ? 'glass' : 'stone');
    set(r, 9, 'stone');
  }
  set(6, 5, 'brick');
  set(7, 5, 'brick');
  set(6, 10, 'brick');
  set(7, 10, 'brick');
  set(7, 7, 'water');
  set(7, 8, 'water');
  return grid;
}

// ================= HERO & PLANET COLLECTIBLE CARDS =================

export interface CollectibleCard {
  id: string;
  name: string;
  category: 'Hành Tinh' | 'Siêu Nhân';
  emoji: string;
  rarity: 'Thường' | 'Hiếm' | 'Huyền Thoại';
  power: number;
  accent: string;
  fact: string;
}

export const COLLECTIBLE_CARDS: CollectibleCard[] = [
  {
    id: 'earth',
    name: 'Trái Đất Xanh',
    category: 'Hành Tinh',
    emoji: '🌍',
    rarity: 'Thường',
    power: 85,
    accent: '#0ea5e9',
    fact: 'Hành tinh duy nhất được biết có đại dương nước lỏng và sự sống phong phú!',
  },
  {
    id: 'hero-bolt',
    name: 'Siêu Nhân Tia Chớp',
    category: 'Siêu Nhân',
    emoji: '⚡',
    rarity: 'Thường',
    power: 88,
    accent: '#f59e0b',
    fact: 'Tia chớp trong tự nhiên nóng gấp 5 lần bề mặt Mặt Trời đấy!',
  },
  {
    id: 'mercury',
    name: 'Sao Thủy Tốc Độ',
    category: 'Hành Tinh',
    emoji: '☄️',
    rarity: 'Thường',
    power: 80,
    accent: '#94a3b8',
    fact: 'Hành tinh gần Mặt Trời nhất — một năm ở Sao Thủy chỉ dài 88 ngày Trái Đất!',
  },
  {
    id: 'mars',
    name: 'Sao Hỏa Đỏ Rực',
    category: 'Hành Tinh',
    emoji: '🔴',
    rarity: 'Hiếm',
    power: 91,
    accent: '#ef4444',
    fact: 'Sao Hỏa có ngọn núi lửa Olympus Mons cao gấp gần 3 lần đỉnh Everest!',
  },
  {
    id: 'jupiter',
    name: 'Sao Mộc Khổng Lồ',
    category: 'Hành Tinh',
    emoji: '🟠',
    rarity: 'Huyền Thoại',
    power: 98,
    accent: '#f97316',
    fact: 'Hành tinh lớn nhất Hệ Mặt Trời, có hơn 90 mặt trăng quay xung quanh!',
  },
  {
    id: 'saturn',
    name: 'Sao Thổ Vành Đai',
    category: 'Hành Tinh',
    emoji: '🪐',
    rarity: 'Huyền Thoại',
    power: 96,
    accent: '#eab308',
    fact: 'Vành đai tuyệt đẹp của Sao Thổ được tạo từ hàng tỷ mảnh băng và đá vũ trụ!',
  },
  {
    id: 'hero-diamond',
    name: 'Chiến Binh Kim Cương',
    category: 'Siêu Nhân',
    emoji: '💎',
    rarity: 'Huyền Thoại',
    power: 99,
    accent: '#06b6d4',
    fact: 'Kim cương là khoáng chất tự nhiên cứng nhất trên Trái Đất — hình thành sâu dưới lòng đất!',
  },
  {
    id: 'hero-voxel',
    name: 'Kỹ Sư Khối Vuông',
    category: 'Siêu Nhân',
    emoji: '🧱',
    rarity: 'Hiếm',
    power: 92,
    accent: '#22c55e',
    fact: 'Một hình lập phương hoàn hảo luôn có 6 mặt vuông, 12 cạnh và 8 đỉnh!',
  },
  {
    id: 'apollo',
    name: 'Tàu Tên Lửa Apollo',
    category: 'Siêu Nhân',
    emoji: '🚀',
    rarity: 'Hiếm',
    power: 94,
    accent: '#38bdf8',
    fact: 'Tên lửa phải đạt tốc độ hơn 40.000 km/giờ mới thoát được lực hút Trái Đất!',
  },
  {
    id: 'sun',
    name: 'Mặt Trời Rực Rỡ',
    category: 'Hành Tinh',
    emoji: '☀️',
    rarity: 'Huyền Thoại',
    power: 100,
    accent: '#fbbf24',
    fact: 'Ánh sáng từ Mặt Trời đi với tốc độ 300.000 km/giây nhưng vẫn mất 8 phút để tới Trái Đất!',
  },
  {
    id: 'neptune',
    name: 'Sao Hải Vương Bão Tố',
    category: 'Hành Tinh',
    emoji: '🔵',
    rarity: 'Hiếm',
    power: 93,
    accent: '#2563eb',
    fact: 'Hành tinh xa Mặt Trời nhất trong 8 hành tinh, có những cơn gió siêu thanh mạnh nhất!',
  },
  {
    id: 'robo-ai',
    name: 'Robot Thám Hiểm Sao Hỏa',
    category: 'Siêu Nhân',
    emoji: '🤖',
    rarity: 'Hiếm',
    power: 90,
    accent: '#10b981',
    fact: 'Robot Perseverance đang chạy bằng năng lượng hạt nhân và chụp ảnh gửi về Trái Đất mỗi ngày!',
  },
];
