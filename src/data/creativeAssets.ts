// Rich Creative Studio assets with Candy-Crush Milestone Tiers (Tier 1..4)

export interface StickerItem {
  id: string;
  emoji: string;
  label: string;
  cost: number;
  requiredTier: 1 | 2 | 3 | 4;
}

export interface BackdropScene {
  id: string;
  name: string;
  gradient: string;
  groundColor: string;
  decorEmojis: string[];
  requiredTier: 1 | 2 | 3 | 4;
}

export const PRINCESS_STICKERS: StickerItem[] = [
  // Tier 1 (10 starter stickers)
  { id: 'princess', emoji: '👸', label: 'Công chúa', cost: 0, requiredTier: 1 },
  { id: 'crown', emoji: '👑', label: 'Vương miện', cost: 0, requiredTier: 1 },
  { id: 'star', emoji: '⭐', label: 'Ngôi sao', cost: 0, requiredTier: 1 },
  { id: 'flower', emoji: '🌸', label: 'Hoa anh đào', cost: 0, requiredTier: 1 },
  { id: 'heart', emoji: '💖', label: 'Trái tim', cost: 0, requiredTier: 1 },
  { id: 'rainbow', emoji: '🌈', label: 'Cầu vồng', cost: 0, requiredTier: 1 },
  { id: 'butterfly', emoji: '🦋', label: 'Bướm xinh', cost: 0, requiredTier: 1 },
  { id: 'cat', emoji: '🐱', label: 'Mèo con', cost: 0, requiredTier: 1 },
  { id: 'balloon', emoji: '🎈', label: 'Bóng bay', cost: 5, requiredTier: 1 },
  { id: 'icecream', emoji: '🍦', label: 'Kem ngọt', cost: 5, requiredTier: 1 },
  // Tier 2 (10 fairy-tale stickers)
  { id: 'unicorn', emoji: '🦄', label: 'Kỳ lân', cost: 6, requiredTier: 2 },
  { id: 'castle', emoji: '🏰', label: 'Lâu đài', cost: 8, requiredTier: 2 },
  { id: 'dress', emoji: '👗', label: 'Váy dạ hội', cost: 6, requiredTier: 2 },
  { id: 'cake', emoji: '🎂', label: 'Bánh kem', cost: 6, requiredTier: 2 },
  { id: 'ribbon', emoji: '🎀', label: 'Nơ hồng', cost: 5, requiredTier: 2 },
  { id: 'bunny', emoji: '🐰', label: 'Thỏ trắng', cost: 5, requiredTier: 2 },
  { id: 'tulip', emoji: '🌷', label: 'Hoa tulip', cost: 5, requiredTier: 2 },
  { id: 'cupcake', emoji: '🧁', label: 'Bánh ngọt', cost: 5, requiredTier: 2 },
  { id: 'sunflower', emoji: '🌻', label: 'Hướng dương', cost: 5, requiredTier: 2 },
  { id: 'teddy', emoji: '🧸', label: 'Gấu bông', cost: 6, requiredTier: 2 },
  // Tier 3 (10 ocean & magic stickers)
  { id: 'fairy', emoji: '🧚‍♀️', label: 'Tiên nữ', cost: 8, requiredTier: 3 },
  { id: 'mermaid', emoji: '🧜‍♀️', label: 'Nàng tiên cá', cost: 10, requiredTier: 3 },
  { id: 'wand', emoji: '🪄', label: 'Đũa phép', cost: 8, requiredTier: 3 },
  { id: 'swan', emoji: '🦢', label: 'Thiên nga', cost: 8, requiredTier: 3 },
  { id: 'shell', emoji: '🐚', label: 'Vỏ sò ngọc', cost: 6, requiredTier: 3 },
  { id: 'dolphin', emoji: '🐬', label: 'Cá heo', cost: 8, requiredTier: 3 },
  { id: 'hibiscus', emoji: '🌺', label: 'Hoa dâm bụt', cost: 6, requiredTier: 3 },
  { id: 'lollipop', emoji: '🍭', label: 'Kẹo mút', cost: 6, requiredTier: 3 },
  { id: 'gift', emoji: '🎁', label: 'Hộp quà', cost: 6, requiredTier: 3 },
  { id: 'sparkle', emoji: '✨', label: 'Ánh sao', cost: 6, requiredTier: 3 },
  // Tier 4 (10 royal legendary stickers)
  { id: 'gem', emoji: '💎', label: 'Kim cương', cost: 10, requiredTier: 4 },
  { id: 'ring', emoji: '💍', label: 'Nhẫn ngọc', cost: 10, requiredTier: 4 },
  { id: 'snowflake', emoji: '❄️', label: 'Bông tuyết', cost: 8, requiredTier: 4 },
  { id: 'snowman', emoji: '⛄', label: 'Người tuyết', cost: 8, requiredTier: 4 },
  { id: 'carriage', emoji: '🎃', label: 'Xe bí ngô', cost: 10, requiredTier: 4 },
  { id: 'fireworks', emoji: '🎆', label: 'Pháo hoa', cost: 10, requiredTier: 4 },
  { id: 'flamingo', emoji: '🦩', label: 'Hồng hạc', cost: 8, requiredTier: 4 },
  { id: 'peacock', emoji: '🦚', label: 'Chim công', cost: 10, requiredTier: 4 },
  { id: 'donut', emoji: '🍩', label: 'Bánh vòng', cost: 8, requiredTier: 4 },
  { id: 'music', emoji: '🎵', label: 'Nốt nhạc', cost: 8, requiredTier: 4 },
];

export const STICKER_BACKDROPS: BackdropScene[] = [
  {
    id: 'rainbow-meadow',
    name: 'Thảo Nguyên Cầu Vồng',
    gradient: 'linear-gradient(180deg, #fce7f3 0%, #fef3c7 55%, #d1fae5 55%, #a7f3d0 100%)',
    groundColor: '#86efac',
    decorEmojis: ['☁️', '☀️', '☁️'],
    requiredTier: 1,
  },
  {
    id: 'royal-ballroom',
    name: 'Sảnh Tiệc Hoàng Gia',
    gradient: 'linear-gradient(180deg, #fff1f2 0%, #ffe4e6 58%, #fde68a 58%, #fcd34d 100%)',
    groundColor: '#fcd34d',
    decorEmojis: ['✨', '🕯️', '✨'],
    requiredTier: 1,
  },
  {
    id: 'starry-garden',
    name: 'Khu Vườn Sao Đêm',
    gradient: 'linear-gradient(180deg, #1e3a5f 0%, #3b5998 58%, #34d399 58%, #10b981 100%)',
    groundColor: '#10b981',
    decorEmojis: ['🌙', '✨', '⭐'],
    requiredTier: 2,
  },
  {
    id: 'mermaid-beach',
    name: 'Bãi Biển Tiên Cá',
    gradient: 'linear-gradient(180deg, #bae6fd 0%, #38bdf8 52%, #fef08a 52%, #fde047 100%)',
    groundColor: '#fde047',
    decorEmojis: ['☀️', '🌊', '🐚'],
    requiredTier: 2,
  },
  {
    id: 'ice-palace',
    name: 'Cung Điện Băng Tuyết',
    gradient: 'linear-gradient(180deg, #e0f2fe 0%, #bfdbfe 56%, #f8fafc 56%, #e2e8f0 100%)',
    groundColor: '#e2e8f0',
    decorEmojis: ['❄️', '💎', '❄️'],
    requiredTier: 3,
  },
  {
    id: 'candy-kingdom',
    name: 'Vương Quốc Kẹo Ngọt',
    gradient: 'linear-gradient(180deg, #fdf2f8 0%, #fbcfe8 54%, #fed7aa 54%, #fdba74 100%)',
    groundColor: '#fdba74',
    decorEmojis: ['🍭', '🌈', '🧁'],
    requiredTier: 4,
  },
];

export interface ColoringColor {
  id: string;
  name: string;
  hex: string;
  cost: number;
  requiredTier: 1 | 2 | 3 | 4;
  special?: boolean;
}

export const COLORING_PALETTE: ColoringColor[] = [
  { id: 'pink', name: 'Hồng phấn', hex: '#f472b6', cost: 0, requiredTier: 1 },
  { id: 'rose', name: 'Đỏ dâu', hex: '#fb7185', cost: 0, requiredTier: 1 },
  { id: 'peach', name: 'Cam đào', hex: '#fdba74', cost: 0, requiredTier: 1 },
  { id: 'yellow', name: 'Vàng nắng', hex: '#fde047', cost: 0, requiredTier: 1 },
  { id: 'mint', name: 'Xanh bạc hà', hex: '#6ee7b7', cost: 0, requiredTier: 1 },
  { id: 'sky', name: 'Xanh trời', hex: '#7dd3fc', cost: 0, requiredTier: 1 },
  { id: 'lavender', name: 'Tím hoa cà', hex: '#c4b5fd', cost: 0, requiredTier: 1 },
  { id: 'cream', name: 'Kem da', hex: '#fde6cc', cost: 0, requiredTier: 1 },
  { id: 'brown', name: 'Nâu sô-cô-la', hex: '#92400e', cost: 0, requiredTier: 1 },
  { id: 'white', name: 'Trắng tinh', hex: '#ffffff', cost: 0, requiredTier: 1 },
  // Tier 2..4 special royal colors
  { id: 'coral', name: 'San hô', hex: '#ff6b6b', cost: 5, requiredTier: 2, special: true },
  { id: 'gold', name: 'Vàng Hoàng Gia', hex: '#f59e0b', cost: 6, requiredTier: 2, special: true },
  { id: 'lime', name: 'Xanh cốm', hex: '#84cc16', cost: 5, requiredTier: 2, special: true },
  { id: 'magenta', name: 'Hồng Ngọc', hex: '#db2777', cost: 6, requiredTier: 2, special: true },
  { id: 'aqua', name: 'Ngọc Bích', hex: '#06b6d4', cost: 8, requiredTier: 3, special: true },
  { id: 'royal', name: 'Tím Công Chúa', hex: '#8b5cf6', cost: 8, requiredTier: 3, special: true },
  { id: 'emerald', name: 'Lục Bảo', hex: '#10b981', cost: 8, requiredTier: 3, special: true },
  { id: 'crimson', name: 'Đỏ Ruby', hex: '#dc2626', cost: 10, requiredTier: 4, special: true },
  { id: 'sapphire', name: 'Xanh Lam Ngọc', hex: '#2563eb', cost: 10, requiredTier: 4, special: true },
  { id: 'midnight', name: 'Xanh Sao Đêm', hex: '#1e3a8a', cost: 10, requiredTier: 4, special: true },
];

export interface ColoringPageMeta {
  id: string;
  title: string;
  emoji: string;
  cost: number;
  requiredTier: 1 | 2 | 3 | 4;
}

export const COLORING_PAGES: ColoringPageMeta[] = [
  { id: 'princess-page', title: 'Công Chúa Xinh Đẹp', emoji: '👸', cost: 0, requiredTier: 1 },
  { id: 'butterfly-page', title: 'Bướm Hoa Mùa Xuân', emoji: '🦋', cost: 0, requiredTier: 1 },
  { id: 'unicorn-page', title: 'Kỳ Lân Phép Thuật', emoji: '🦄', cost: 0, requiredTier: 1 },
  { id: 'castle-page', title: 'Lâu Đài Mơ Ước', emoji: '🏰', cost: 6, requiredTier: 2 },
  { id: 'cat-page', title: 'Mèo Con Vương Miện', emoji: '🐱', cost: 6, requiredTier: 2 },
  { id: 'cake-page', title: 'Bánh Kem 3 Tầng', emoji: '🎂', cost: 8, requiredTier: 2 },
  { id: 'mermaid-page', title: 'Nàng Tiên Cá', emoji: '🧜‍♀️', cost: 10, requiredTier: 3 },
  { id: 'rainbow-page', title: 'Cầu Vồng Mây Cười', emoji: '🌈', cost: 10, requiredTier: 3 },
  { id: 'carriage-page', title: 'Cỗ Xe Bí Ngô', emoji: '🎃', cost: 12, requiredTier: 4 },
  { id: 'teddy-page', title: 'Gấu Bông Trái Tim', emoji: '🧸', cost: 12, requiredTier: 4 },
];

// ================= SPACE / MINECRAFT VOXEL ASSETS (24 BLOCKS, 6 BACKDROPS, 6 TEMPLATES) =================

export interface VoxelBlock {
  id: string;
  name: string;
  color: string;
  topAccent: string;
  borderColor: string;
  pattern?: 'grass' | 'brick' | 'wood' | 'ore' | 'glass' | 'lava' | 'neon' | 'rocket';
  cost: number;
  requiredTier: 1 | 2 | 3 | 4;
}

export const VOXEL_BLOCKS: VoxelBlock[] = [
  // Tier 1 (8 starter blocks)
  { id: 'grass', name: 'Khối Cỏ', color: '#8b5a2b', topAccent: '#22c55e', borderColor: '#166534', pattern: 'grass', cost: 0, requiredTier: 1 },
  { id: 'dirt', name: 'Khối Đất', color: '#925e34', topAccent: '#784824', borderColor: '#5c361a', cost: 0, requiredTier: 1 },
  { id: 'stone', name: 'Khối Đá', color: '#64748b', topAccent: '#94a3b8', borderColor: '#475569', cost: 0, requiredTier: 1 },
  { id: 'wood', name: 'Gỗ Sồi', color: '#b47438', topAccent: '#9a5e28', borderColor: '#6f421a', pattern: 'wood', cost: 0, requiredTier: 1 },
  { id: 'leaves', name: 'Lá Cây', color: '#16a34a', topAccent: '#4ade80', borderColor: '#14532d', cost: 0, requiredTier: 1 },
  { id: 'brick', name: 'Gạch Đỏ', color: '#b91c1c', topAccent: '#dc2626', borderColor: '#7f1d1d', pattern: 'brick', cost: 0, requiredTier: 1 },
  { id: 'glass', name: 'Kính Tàu', color: '#7dd3fc', topAccent: '#e0f2fe', borderColor: '#0284c7', pattern: 'glass', cost: 0, requiredTier: 1 },
  { id: 'water', name: 'Nước Biển', color: '#2563eb', topAccent: '#60a5fa', borderColor: '#1d4ed8', cost: 0, requiredTier: 1 },
  // Tier 2 (6 blocks)
  { id: 'sand', name: 'Cát Vàng', color: '#eab308', topAccent: '#fef08a', borderColor: '#a16207', cost: 5, requiredTier: 2 },
  { id: 'snow', name: 'Khối Tuyết', color: '#f1f5f9', topAccent: '#ffffff', borderColor: '#94a3b8', cost: 5, requiredTier: 2 },
  { id: 'titanium', name: 'Thép Vũ Trụ', color: '#cbd5e1', topAccent: '#f8fafc', borderColor: '#64748b', cost: 6, requiredTier: 2 },
  { id: 'gold', name: 'Khối Vàng', color: '#f59e0b', topAccent: '#fde047', borderColor: '#b45309', pattern: 'ore', cost: 8, requiredTier: 2 },
  { id: 'copper', name: 'Khối Đồng', color: '#c2410c', topAccent: '#fb923c', borderColor: '#7c2d12', cost: 6, requiredTier: 2 },
  { id: 'solar', name: 'Pin Mặt Trời', color: '#1e3a8a', topAccent: '#38bdf8', borderColor: '#172554', pattern: 'glass', cost: 8, requiredTier: 2 },
  // Tier 3 (5 blocks)
  { id: 'emerald', name: 'Ngọc Lục Bảo', color: '#10b981', topAccent: '#6ee7b7', borderColor: '#047857', pattern: 'ore', cost: 10, requiredTier: 3 },
  { id: 'diamond', name: 'Kim Cương', color: '#06b6d4', topAccent: '#67e8f9', borderColor: '#0e7490', pattern: 'ore', cost: 10, requiredTier: 3 },
  { id: 'lava', name: 'Dung Nham', color: '#ea580c', topAccent: '#facc15', borderColor: '#9a3412', pattern: 'lava', cost: 10, requiredTier: 3 },
  { id: 'ice', name: 'Băng Xanh', color: '#38bdf8', topAccent: '#e0f2fe', borderColor: '#0369a1', pattern: 'glass', cost: 8, requiredTier: 3 },
  { id: 'redstone', name: 'Đá Đỏ Năng Lượng', color: '#dc2626', topAccent: '#fca5a5', borderColor: '#7f1d1d', pattern: 'neon', cost: 10, requiredTier: 3 },
  // Tier 4 (5 legendary blocks)
  { id: 'obsidian', name: 'Hắc Diện Thạch', color: '#1e1b4b', topAccent: '#6366f1', borderColor: '#0f172a', cost: 12, requiredTier: 4 },
  { id: 'neon', name: 'Lõi Năng Lượng', color: '#38bdf8', topAccent: '#ffffff', borderColor: '#0369a1', pattern: 'neon', cost: 12, requiredTier: 4 },
  { id: 'tnt', name: 'Khối Siêu Nổ TNT', color: '#ef4444', topAccent: '#ffffff', borderColor: '#991b1b', pattern: 'brick', cost: 12, requiredTier: 4 },
  { id: 'portal', name: 'Cổng Vũ Trụ', color: '#0ea5e9', topAccent: '#67e8f9', borderColor: '#0284c7', pattern: 'neon', cost: 14, requiredTier: 4 },
  { id: 'beacon', name: 'Đèn Hải Đăng Sao', color: '#fbbf24', topAccent: '#fef9c3', borderColor: '#d97706', pattern: 'neon', cost: 15, requiredTier: 4 },
];

export const VOXEL_BACKDROPS: Array<{
  id: string;
  name: string;
  bg: string;
  requiredTier: 1 | 2 | 3 | 4;
}> = [
  { id: 'space-orbit', name: 'Quỹ Đạo Vũ Trụ', bg: 'linear-gradient(180deg, #071124 0%, #102542 65%, #16325b 100%)', requiredTier: 1 },
  { id: 'overworld-day', name: 'Thế Giới Khối Ban Ngày', bg: 'linear-gradient(180deg, #38bdf8 0%, #7dd3fc 65%, #bae6fd 100%)', requiredTier: 1 },
  { id: 'mars-surface', name: 'Bề Mặt Sao Hỏa', bg: 'linear-gradient(180deg, #451a03 0%, #9a3412 62%, #c2410c 100%)', requiredTier: 2 },
  { id: 'diamond-cave', name: 'Hang Động Kim Cương', bg: 'linear-gradient(180deg, #0f172a 0%, #1e293b 60%, #0e7490 100%)', requiredTier: 2 },
  { id: 'neon-city', name: 'Thành Phố Đêm Tương Lai', bg: 'linear-gradient(180deg, #020617 0%, #0f1f3d 62%, #134e4a 100%)', requiredTier: 3 },
  { id: 'arctic-base', name: 'Trạm Băng Bắc Cực', bg: 'linear-gradient(180deg, #0c4a6e 0%, #0284c7 55%, #e0f2fe 100%)', requiredTier: 4 },
];

export const VOXEL_COLS = 16;
export const VOXEL_ROWS = 10;

export type VoxelTemplateId = 'rocket' | 'house' | 'empty' | 'castle' | 'robot' | 'station';

export const VOXEL_TEMPLATES: Array<{
  id: VoxelTemplateId;
  label: string;
  requiredTier: 1 | 2 | 3 | 4;
}> = [
  { id: 'rocket', label: '🚀 Tên Lửa', requiredTier: 1 },
  { id: 'house', label: '🏡 Nhà Khối', requiredTier: 1 },
  { id: 'empty', label: '🧹 Trống', requiredTier: 1 },
  { id: 'castle', label: '🏰 Pháo Đài', requiredTier: 2 },
  { id: 'robot', label: '🤖 Robot Khổng Lồ', requiredTier: 3 },
  { id: 'station', label: '🛰️ Trạm Vũ Trụ', requiredTier: 4 },
];

export function createStarterVoxelTemplate(kind: VoxelTemplateId): string[] {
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
    for (let r = 5; r <= 7; r++) {
      for (let c = 5; c <= 10; c++) {
        set(r, c, r === 6 && (c === 6 || c === 9) ? 'glass' : 'wood');
      }
    }
    for (let c = 4; c <= 11; c++) set(4, c, 'brick');
    for (let c = 5; c <= 10; c++) set(3, c, 'brick');
    for (let c = 6; c <= 9; c++) set(2, c, 'brick');
    set(7, 2, 'wood');
    set(6, 2, 'wood');
    set(5, 2, 'leaves');
    set(5, 1, 'leaves');
    set(5, 3, 'leaves');
    set(4, 2, 'leaves');
    return grid;
  }

  if (kind === 'castle') {
    for (let c = 0; c < VOXEL_COLS; c++) {
      set(9, c, 'stone');
      set(8, c, 'grass');
    }
    for (let r = 4; r <= 7; r++) {
      for (let c = 3; c <= 12; c++) {
        set(r, c, 'stone');
      }
    }
    // Gate
    set(7, 7, 'wood');
    set(7, 8, 'wood');
    set(6, 7, 'wood');
    set(6, 8, 'wood');
    // Towers & battlements
    for (const c of [3, 4, 11, 12]) {
      set(3, c, 'stone');
      set(2, c, 'brick');
    }
    set(3, 6, 'stone');
    set(3, 9, 'stone');
    set(5, 4, 'glass');
    set(5, 11, 'glass');
    return grid;
  }

  if (kind === 'robot') {
    for (let c = 0; c < VOXEL_COLS; c++) set(9, c, 'stone');
    // Legs
    set(8, 6, 'titanium');
    set(7, 6, 'titanium');
    set(8, 9, 'titanium');
    set(7, 9, 'titanium');
    // Torso
    for (let r = 4; r <= 6; r++) {
      for (let c = 5; c <= 10; c++) {
        set(r, c, r === 5 && (c === 7 || c === 8) ? 'diamond' : 'titanium');
      }
    }
    // Arms
    set(4, 4, 'gold');
    set(5, 4, 'titanium');
    set(4, 11, 'gold');
    set(5, 11, 'titanium');
    // Head
    for (let r = 1; r <= 3; r++) {
      for (let c = 6; c <= 9; c++) {
        set(r, c, r === 2 && (c === 7 || c === 8) ? 'redstone' : 'titanium');
      }
    }
    return grid;
  }

  if (kind === 'station') {
    // Solar wings
    for (let c = 1; c <= 4; c++) {
      set(4, c, 'solar');
      set(5, c, 'solar');
    }
    for (let c = 11; c <= 14; c++) {
      set(4, c, 'solar');
      set(5, c, 'solar');
    }
    // Core hub
    for (let r = 3; r <= 6; r++) {
      for (let c = 5; c <= 10; c++) {
        set(r, c, r === 4 && (c === 7 || c === 8) ? 'glass' : 'titanium');
      }
    }
    set(2, 7, 'neon');
    set(2, 8, 'neon');
    set(7, 7, 'gold');
    set(7, 8, 'gold');
    return grid;
  }

  // Default: Rocket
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

// ================= HERO & PLANET COLLECTIBLE CARDS (24 CARDS ACROSS 4 TIERS) =================

export interface CollectibleCard {
  id: string;
  name: string;
  category: 'Hành Tinh' | 'Siêu Nhân';
  emoji: string;
  rarity: 'Thường' | 'Hiếm' | 'Huyền Thoại';
  power: number;
  accent: string;
  requiredTier: 1 | 2 | 3 | 4;
  fact: string;
}

export const COLLECTIBLE_CARDS: CollectibleCard[] = [
  // Tier 1 (6 cards)
  {
    id: 'earth',
    name: 'Trái Đất Xanh',
    category: 'Hành Tinh',
    emoji: '🌍',
    rarity: 'Thường',
    power: 85,
    accent: '#0ea5e9',
    requiredTier: 1,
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
    requiredTier: 1,
    fact: 'Tia chớp trong tự nhiên nóng gấp 5 lần bề mặt Mặt Trời đấy!',
  },
  {
    id: 'moon',
    name: 'Mặt Trăng Bạc',
    category: 'Hành Tinh',
    emoji: '🌙',
    rarity: 'Thường',
    power: 82,
    accent: '#94a3b8',
    requiredTier: 1,
    fact: 'Trọng lực trên Mặt Trăng chỉ bằng 1/6 Trái Đất — bạn có thể nhảy cao gấp 6 lần!',
  },
  {
    id: 'mercury',
    name: 'Sao Thủy Tốc Độ',
    category: 'Hành Tinh',
    emoji: '☄️',
    rarity: 'Thường',
    power: 80,
    accent: '#64748b',
    requiredTier: 1,
    fact: 'Hành tinh gần Mặt Trời nhất — một năm ở Sao Thủy chỉ dài 88 ngày Trái Đất!',
  },
  {
    id: 'hero-voxel',
    name: 'Kỹ Sư Khối Vuông',
    category: 'Siêu Nhân',
    emoji: '🧱',
    rarity: 'Thường',
    power: 86,
    accent: '#22c55e',
    requiredTier: 1,
    fact: 'Một hình lập phương hoàn hảo luôn có 6 mặt vuông, 12 cạnh và 8 đỉnh!',
  },
  {
    id: 'hero-shield',
    name: 'Vệ Binh Khiên Thép',
    category: 'Siêu Nhân',
    emoji: '🛡️',
    rarity: 'Thường',
    power: 87,
    accent: '#2563eb',
    requiredTier: 1,
    fact: 'Từ trường Trái Đất giống như chiếc khiên vô hình bảo vệ chúng ta khỏi bão Mặt Trời!',
  },

  // Tier 2 (6 cards)
  {
    id: 'venus',
    name: 'Sao Kim Rực Nóng',
    category: 'Hành Tinh',
    emoji: '🌕',
    rarity: 'Hiếm',
    power: 90,
    accent: '#eab308',
    requiredTier: 2,
    fact: 'Sao Kim là hành tinh nóng nhất Hệ Mặt Trời và quay ngược chiều với hầu hết các hành tinh khác!',
  },
  {
    id: 'mars',
    name: 'Sao Hỏa Đỏ Rực',
    category: 'Hành Tinh',
    emoji: '🔴',
    rarity: 'Hiếm',
    power: 91,
    accent: '#ef4444',
    requiredTier: 2,
    fact: 'Sao Hỏa có ngọn núi lửa Olympus Mons cao gấp gần 3 lần đỉnh Everest!',
  },
  {
    id: 'apollo',
    name: 'Tàu Tên Lửa Apollo',
    category: 'Siêu Nhân',
    emoji: '🚀',
    rarity: 'Hiếm',
    power: 94,
    accent: '#38bdf8',
    requiredTier: 2,
    fact: 'Tên lửa phải đạt tốc độ hơn 40.000 km/giờ mới thoát được lực hút Trái Đất!',
  },
  {
    id: 'robo-ai',
    name: 'Robot Thám Hiểm Sao Hỏa',
    category: 'Siêu Nhân',
    emoji: '🤖',
    rarity: 'Hiếm',
    power: 90,
    accent: '#10b981',
    requiredTier: 2,
    fact: 'Robot Perseverance đang chạy bằng năng lượng hạt nhân và gửi ảnh từ Sao Hỏa về mỗi ngày!',
  },
  {
    id: 'iss',
    name: 'Trạm Vũ Trụ ISS',
    category: 'Siêu Nhân',
    emoji: '🛰️',
    rarity: 'Hiếm',
    power: 92,
    accent: '#0284c7',
    requiredTier: 2,
    fact: 'Trạm ISS bay vòng quanh Trái Đất 16 lần mỗi ngày — phi hành gia thấy 16 lần bình minh!',
  },
  {
    id: 'hero-emerald',
    name: 'Hiệp Sĩ Lục Bảo',
    category: 'Siêu Nhân',
    emoji: '💚',
    rarity: 'Hiếm',
    power: 91,
    accent: '#16a34a',
    requiredTier: 2,
    fact: 'Màu xanh diệp lục của lá cây giúp biến ánh nắng thành năng lượng nuôi sống cả hành tinh!',
  },

  // Tier 3 (6 cards)
  {
    id: 'jupiter',
    name: 'Sao Mộc Khổng Lồ',
    category: 'Hành Tinh',
    emoji: '🟠',
    rarity: 'Huyền Thoại',
    power: 98,
    accent: '#f97316',
    requiredTier: 3,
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
    requiredTier: 3,
    fact: 'Vành đai tuyệt đẹp của Sao Thổ được tạo từ hàng tỷ mảnh băng và đá vũ trụ!',
  },
  {
    id: 'uranus',
    name: 'Sao Thiên Vương Băng',
    category: 'Hành Tinh',
    emoji: '🧊',
    rarity: 'Hiếm',
    power: 93,
    accent: '#06b6d4',
    requiredTier: 3,
    fact: 'Sao Thiên Vương nghiêng hẳn sang một bên như đang "lăn" quanh Mặt Trời!',
  },
  {
    id: 'neptune',
    name: 'Sao Hải Vương Bão Tố',
    category: 'Hành Tinh',
    emoji: '🔵',
    rarity: 'Hiếm',
    power: 94,
    accent: '#2563eb',
    requiredTier: 3,
    fact: 'Hành tinh xa Mặt Trời nhất trong 8 hành tinh, có những cơn gió siêu thanh nhanh hơn 2.000 km/h!',
  },
  {
    id: 'hero-laser',
    name: 'Xạ Thủ Tia Laser',
    category: 'Siêu Nhân',
    emoji: '🔦',
    rarity: 'Hiếm',
    power: 95,
    accent: '#dc2626',
    requiredTier: 3,
    fact: 'Các nhà khoa học dùng tia laser bắn lên Mặt Trăng để đo khoảng cách chính xác đến từng milimet!',
  },
  {
    id: 'hero-cyber',
    name: 'Siêu Nhân Lập Trình',
    category: 'Siêu Nhân',
    emoji: '💻',
    rarity: 'Hiếm',
    power: 95,
    accent: '#0ea5e9',
    requiredTier: 3,
    fact: 'Máy tính điều khiển tàu Apollo hạ cánh lên Mặt Trăng chỉ có bộ nhớ nhỏ hơn 1 tấm ảnh điện thoại ngày nay!',
  },

  // Tier 4 (6 legendary cards)
  {
    id: 'sun',
    name: 'Mặt Trời Rực Rỡ',
    category: 'Hành Tinh',
    emoji: '☀️',
    rarity: 'Huyền Thoại',
    power: 100,
    accent: '#fbbf24',
    requiredTier: 4,
    fact: 'Ánh sáng từ Mặt Trời đi với tốc độ 300.000 km/giây nhưng vẫn mất 8 phút để tới Trái Đất!',
  },
  {
    id: 'hero-diamond',
    name: 'Chiến Binh Kim Cương',
    category: 'Siêu Nhân',
    emoji: '💎',
    rarity: 'Huyền Thoại',
    power: 99,
    accent: '#06b6d4',
    requiredTier: 4,
    fact: 'Kim cương là khoáng chất tự nhiên cứng nhất trên Trái Đất — hình thành sâu dưới lòng đất!',
  },
  {
    id: 'comet',
    name: 'Sao Chổi Halley',
    category: 'Hành Tinh',
    emoji: '🌠',
    rarity: 'Huyền Thoại',
    power: 97,
    accent: '#38bdf8',
    requiredTier: 4,
    fact: 'Sao Chổi Halley cứ khoảng 76 năm mới ghé thăm gần Trái Đất một lần (lần tới là năm 2061)!',
  },
  {
    id: 'blackhole',
    name: 'Hố Đen Thiên Hà',
    category: 'Hành Tinh',
    emoji: '🕳️',
    rarity: 'Huyền Thoại',
    power: 100,
    accent: '#1e293b',
    requiredTier: 4,
    fact: 'Hố đen có lực hấp dẫn mạnh đến mức ngay cả ánh sáng cũng không thể thoát ra ngoài!',
  },
  {
    id: 'hero-galaxy',
    name: 'Chỉ Huy Ngân Hà',
    category: 'Siêu Nhân',
    emoji: '🌌',
    rarity: 'Huyền Thoại',
    power: 99,
    accent: '#0284c7',
    requiredTier: 4,
    fact: 'Thiên hà Ngân Hà (Milky Way) của chúng ta chứa hơn 100 tỷ ngôi sao rực rỡ!',
  },
  {
    id: 'webb',
    name: 'Kính Thiên Văn James Webb',
    category: 'Siêu Nhân',
    emoji: '🔭',
    rarity: 'Huyền Thoại',
    power: 98,
    accent: '#f59e0b',
    requiredTier: 4,
    fact: 'Kính James Webb có tấm gương phủ vàng khổng lồ nhìn xuyên qua bụi vũ trụ tới những thiên hà cổ xưa nhất!',
  },
];
