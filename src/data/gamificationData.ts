import { ChildProfile, DailyMissionState, WorldTheme } from '../types';
import { getChildTotalCorrect } from './defaultState';

export interface PetSpecies {
  id: string;
  theme: WorldTheme;
  defaultName: string;
  title: string;
  stages: {
    stageName: string;
    minXp: number;
    emoji: string;
    aura: string;
    blurb: string;
  }[];
}

export const PET_CATALOG: PetSpecies[] = [
  {
    id: 'unicorn',
    theme: 'princess',
    defaultName: 'Kỳ Lân Bông',
    title: 'Kỳ Lân Cầu Vồng',
    stages: [
      { stageName: 'Trứng Pha Lê', minXp: 0, emoji: '🥚', aura: '#fbcfe8', blurb: 'Cho bé ăn thêm táo phép thuật để trứng nở nhé!' },
      { stageName: 'Kỳ Lân Nhí', minXp: 5, emoji: '🐴', aura: '#f9a8d4', blurb: 'Đã nở rồi! Bé Kỳ Lân thích nghe con học bài lắm!' },
      { stageName: 'Kỳ Lân Phép Thuật', minXp: 15, emoji: '🦄', aura: '#f472b6', blurb: 'Sừng phát sáng lấp lánh mỗi khi con làm đúng bài!' },
      { stageName: 'Kỳ Lân Hoàng Gia', minXp: 30, emoji: '👑🦄', aura: '#f59e0b', blurb: 'Cấp Huyền Thoại! Vệ sĩ siêu dễ thương của Công Chúa!' },
    ],
  },
  {
    id: 'fairy-bunny',
    theme: 'princess',
    defaultName: 'Thỏ Mây Trắng',
    title: 'Thỏ Tiên Khu Rừng',
    stages: [
      { stageName: 'Trứng Hoa Anh Đào', minXp: 0, emoji: '🥚', aura: '#fde68a', blurb: 'Quả trứng ấm áp sắp nở ra một bạn nhỏ!' },
      { stageName: 'Thỏ Con Nhảy Nhót', minXp: 5, emoji: '🐰', aura: '#fbcfe8', blurb: 'Đôi tai dài rung rinh cổ vũ con học tập!' },
      { stageName: 'Thỏ Tiên Cánh Bướm', minXp: 15, emoji: '🦋🐰', aura: '#f472b6', blurb: 'Bay vòng quanh khu vườn cổ tích cùng con!' },
      { stageName: 'Nữ Hoàng Thỏ Ngọc', minXp: 30, emoji: '✨🐰👑', aura: '#f59e0b', blurb: 'Cấp Huyền Thoại! Người bạn thân thiết nhất!' },
    ],
  },
  {
    id: 'star-cat',
    theme: 'princess',
    defaultName: 'Mèo Sao Mai',
    title: 'Mèo Ngôi Sao',
    stages: [
      { stageName: 'Trứng Ngôi Sao', minXp: 0, emoji: '🥚', aura: '#ddd6fe', blurb: 'Lấp lánh ánh sao, hãy cho ăn để nở nhé!' },
      { stageName: 'Mèo Con Mắt Tròn', minXp: 5, emoji: '🐱', aura: '#fbcfe8', blurb: 'Meo meo! Con giỏi quá đi!' },
      { stageName: 'Mèo Phép Thuật', minXp: 15, emoji: '🌟🐱', aura: '#fb7185', blurb: 'Bắt sao rơi thưởng cho mỗi câu trả lời đúng!' },
      { stageName: 'Mèo Công Chúa Thiên Hà', minXp: 30, emoji: '👑🐱✨', aura: '#f59e0b', blurb: 'Cấp Huyền Thoại lấp lánh nhất vương quốc!' },
    ],
  },
  {
    id: 'space-dragon',
    theme: 'space',
    defaultName: 'Rồng Sao Băng',
    title: 'Rồng Vũ Trụ',
    stages: [
      { stageName: 'Trứng Thiên Thạch', minXp: 0, emoji: '🥚', aura: '#38bdf8', blurb: 'Nạp năng lượng từ bài học để nở thành Rồng Vũ Trụ!' },
      { stageName: 'Rồng Lửa Nhí', minXp: 5, emoji: '🦎', aura: '#34d399', blurb: 'Khởi động động cơ lửa nhí sẵn sàng học bài!' },
      { stageName: 'Rồng Sao Băng', minXp: 15, emoji: '🐉', aura: '#0ea5e9', blurb: 'Sải cánh xuyên qua dải ngân hà cùng Chỉ Huy!' },
      { stageName: 'Rồng Kim Cương Vũ Trụ', minXp: 30, emoji: '⚡🐉💎', aura: '#f59e0b', blurb: 'Cấp Huyền Thoại! Chiến hữu mạnh nhất Trạm Vũ Trụ!' },
    ],
  },
  {
    id: 'voxel-bot',
    theme: 'space',
    defaultName: 'Robo Khối Vuông',
    title: 'Robot Khối Vuông',
    stages: [
      { stageName: 'Hộp Lõi Năng Lượng', minXp: 0, emoji: '📦', aura: '#34d399', blurb: 'Cần thêm pin năng lượng để lắp ráp Robot!' },
      { stageName: 'Mini Bot Khối Vuông', minXp: 5, emoji: '🤖', aura: '#38bdf8', blurb: 'Bíp bíp! Hệ thống học tập đã sẵn sàng!' },
      { stageName: 'Siêu Robot Khiên Laser', minXp: 15, emoji: '🛡️🤖', aura: '#10b981', blurb: 'Bảo vệ Trạm Vũ Trụ và tính toán siêu tốc!' },
      { stageName: 'Titan Khối Kim Cương', minXp: 30, emoji: '🚀🤖💎', aura: '#f59e0b', blurb: 'Cấp Huyền Thoại! Siêu robot tối thượng!' },
    ],
  },
  {
    id: 'astro-fox',
    theme: 'space',
    defaultName: 'Cáo Phi Hành Gia',
    title: 'Cáo Phi Hành Gia',
    stages: [
      { stageName: 'Kén Phi Hành Gia', minXp: 0, emoji: '🥚', aura: '#fbbf24', blurb: 'Chờ nạp năng lượng để mở kén!' },
      { stageName: 'Cáo Con Tinh Anh', minXp: 5, emoji: '🦊', aura: '#38bdf8', blurb: 'Nhanh trí và siêu thích giải đố Toán & Khoa học!' },
      { stageName: 'Cáo Bay Tên Lửa', minXp: 15, emoji: '🚀🦊', aura: '#0ea5e9', blurb: 'Khám phá Sao Hỏa và Sao Thổ cùng Chỉ Huy!' },
      { stageName: 'Thuyền Trưởng Cáo Ngân Hà', minXp: 30, emoji: '⭐🦊🚀', aura: '#f59e0b', blurb: 'Cấp Huyền Thoại của Hạm Đội Vũ Trụ!' },
    ],
  },
];

export function getPetStage(speciesId: string, xp: number) {
  const species = PET_CATALOG.find((p) => p.id === speciesId) || PET_CATALOG[0];
  let stageIdx = 0;
  for (let i = species.stages.length - 1; i >= 0; i--) {
    if (xp >= species.stages[i].minXp) {
      stageIdx = i;
      break;
    }
  }
  const current = species.stages[stageIdx];
  const next = species.stages[stageIdx + 1] || null;
  return { species, stageIdx, current, next };
}

export interface AvatarHat {
  id: string;
  name: string;
  emoji: string;
  theme: WorldTheme | 'both';
  cost: number;
}

export const AVATAR_HATS: AvatarHat[] = [
  { id: 'crown-mini', name: 'Vương Miện Vàng', emoji: '👑', theme: 'both', cost: 0 },
  { id: 'astro-helmet', name: 'Mũ Phi Hành Gia', emoji: '🪖', theme: 'both', cost: 0 },
  { id: 'ribbon', name: 'Nơ Hồng Công Chúa', emoji: '🎀', theme: 'princess', cost: 15 },
  { id: 'flower-crown', name: 'Vòng Hoa Mùa Xuân', emoji: '🌸', theme: 'princess', cost: 20 },
  { id: 'tiara-star', name: 'Vương Miện Ngôi Sao', emoji: '🌟', theme: 'princess', cost: 25 },
  { id: 'butterfly-clip', name: 'Kẹp Bướm Thần Tiên', emoji: '🦋', theme: 'princess', cost: 25 },
  { id: 'grad-cap', name: 'Mũ Trạng Nguyên', emoji: '🎓', theme: 'both', cost: 30 },
  { id: 'party-hat', name: 'Mũ Lễ Hội', emoji: '🎉', theme: 'both', cost: 15 },
  { id: 'space-visor', name: 'Kính Laser Siêu Nhân', emoji: '🕶️', theme: 'space', cost: 20 },
  { id: 'lightning-crest', name: 'Huy Hiệu Sấm Sét', emoji: '⚡', theme: 'space', cost: 25 },
  { id: 'diamond-helm', name: 'Mũ Khối Kim Cương', emoji: '💎', theme: 'space', cost: 35 },
  { id: 'rocket-badge', name: 'Mũ Thuyền Trưởng', emoji: '🚀', theme: 'space', cost: 30 },
];

export interface WheelSegment {
  id: string;
  label: string;
  emoji: string;
  color: string;
  type: 'currency' | 'food' | 'hat' | 'jackpot';
  amount: number;
}

export const WHEEL_SEGMENTS: WheelSegment[] = [
  { id: 'w1', label: '+10 Sao/KC', emoji: '⭐', color: '#f59e0b', type: 'currency', amount: 10 },
  { id: 'w2', label: '+3 Thức ăn', emoji: '🍎', color: '#10b981', type: 'food', amount: 3 },
  { id: 'w3', label: '+15 Sao/KC', emoji: '✨', color: '#ec4899', type: 'currency', amount: 15 },
  { id: 'w4', label: 'Mũ Avatar Hiếm', emoji: '👒', color: '#0ea5e9', type: 'hat', amount: 1 },
  { id: 'w5', label: '+8 Sao/KC', emoji: '🌟', color: '#f97316', type: 'currency', amount: 8 },
  { id: 'w6', label: '+5 Thức ăn', emoji: '🍓', color: '#14b8a6', type: 'food', amount: 5 },
  { id: 'w7', label: 'ĐẠI THẮNG +30!', emoji: '🏆', color: '#eab308', type: 'jackpot', amount: 30 },
  { id: 'w8', label: '+12 Sao/KC', emoji: '💫', color: '#06b6d4', type: 'currency', amount: 12 },
];

export interface BadgeDef {
  id: string;
  name: string;
  emoji: string;
  description: string;
  check: (child: ChildProfile, coopWins: number, pkWins: number) => boolean;
}

export const BADGE_CATALOG: BadgeDef[] = [
  {
    id: 'first-lesson',
    name: 'Khởi Hành Rực Rỡ',
    emoji: '🚀',
    description: 'Hoàn thành bài học đầu tiên',
    check: (c) => Object.values(c.subjectStats).some((s) => s.lessonsCompleted >= 1),
  },
  {
    id: 'correct-20',
    name: 'Chinh Phục Chặng 1',
    emoji: '🌟',
    description: 'Trả lời đúng tổng cộng 20 câu hỏi',
    check: (c) => getChildTotalCorrect(c) >= 20,
  },
  {
    id: 'correct-50',
    name: 'Ngôi Sao Chăm Chỉ',
    emoji: '💫',
    description: 'Trả lời đúng tổng cộng 50 câu hỏi',
    check: (c) => getChildTotalCorrect(c) >= 50,
  },
  {
    id: 'correct-100',
    name: 'Bậc Thầy Trăm Câu',
    emoji: '🏅',
    description: 'Trả lời đúng tổng cộng 100 câu hỏi',
    check: (c) => getChildTotalCorrect(c) >= 100,
  },
  {
    id: 'correct-250',
    name: 'Trạng Nguyên Nhí',
    emoji: '👑',
    description: 'Trả lời đúng tổng cộng 250 câu hỏi',
    check: (c) => getChildTotalCorrect(c) >= 250,
  },
  {
    id: 'streak-3',
    name: 'Chuỗi 3 Ngày Chăm Ngoan',
    emoji: '🔥',
    description: 'Học đều đặn 3 ngày liên tiếp',
    check: (c) => c.streakDays >= 3,
  },
  {
    id: 'streak-7',
    name: 'Chiến Binh 7 Ngày',
    emoji: '⚡',
    description: 'Học đều đặn 7 ngày liên tiếp',
    check: (c) => c.streakDays >= 7,
  },
  {
    id: 'streak-14',
    name: 'Kỷ Luật Thép 14 Ngày',
    emoji: '💎',
    description: 'Học đều đặn 14 ngày liên tiếp',
    check: (c) => c.streakDays >= 14,
  },
  {
    id: 'all-subjects',
    name: 'Toàn Diện 5 Môn',
    emoji: '🌈',
    description: 'Hoàn thành ít nhất 1 bài ở cả 5 môn học',
    check: (c) =>
      (['math', 'vietnamese', 'english', 'logic', 'lifeskills'] as const).every(
        (s) => (c.subjectStats[s]?.lessonsCompleted || 0) >= 1
      ),
  },
  {
    id: 'pet-hatched',
    name: 'Người Bạn Đồng Hành',
    emoji: '🐣',
    description: 'Ấp nở thú cưng đầu tiên (đạt 5 XP thú cưng)',
    check: (c) => (c.pet?.xp || 0) >= 5,
  },
  {
    id: 'pet-legend',
    name: 'Huấn Luyện Viên Huyền Thoại',
    emoji: '🦄',
    description: 'Tiến hóa thú cưng lên cấp Huyền Thoại (30 XP)',
    check: (c) => (c.pet?.xp || 0) >= 30,
  },
  {
    id: 'writing-5',
    name: 'Bàn Tay Khéo Léo',
    emoji: '✍️',
    description: 'Tập viết hoàn chỉnh ít nhất 5 chữ cái hoặc chữ số',
    check: (c) => (c.writingDoneIds?.length || 0) >= 5,
  },
  {
    id: 'story-2',
    name: 'Mọt Sách Đáng Yêu',
    emoji: '📚',
    description: 'Đọc/nghe trọn vẹn ít nhất 2 câu chuyện',
    check: (c) => (c.storiesReadIds?.length || 0) >= 2,
  },
  {
    id: 'exam-star',
    name: 'Vượt Vũ Môn Cuối Tuần',
    emoji: '🏆',
    description: 'Vượt qua ít nhất 1 Bài Kiểm Tra Cuối Tuần',
    check: (c) => (c.weeklyExamsPassed || 0) >= 1,
  },
  {
    id: 'coop-hero',
    name: 'Đội Siêu Anh Em',
    emoji: '🤝',
    description: 'Cùng anh/em thắng ít nhất 1 trận Hợp Sức Đánh Boss',
    check: (_c, coopWins) => coopWins >= 1,
  },
  {
    id: 'pk-champ',
    name: 'Nhà Vô Địch Đấu Trường',
    emoji: '⚔️',
    description: 'Thắng ít nhất 1 trận Thi Đua 1v1 cùng anh/em',
    check: (_c, _coopWins, pkWins) => pkWins >= 1,
  },
];

export function evaluateUnlockedBadges(
  child: ChildProfile,
  coopWins: number,
  pkWins: number
): string[] {
  const existing = new Set(child.badges || []);
  for (const b of BADGE_CATALOG) {
    if (b.check(child, coopWins, pkWins)) {
      existing.add(b.id);
    }
  }
  return Array.from(existing);
}

export interface DailyMissionItem {
  id: string;
  title: string;
  emoji: string;
  current: number;
  target: number;
  done: boolean;
}

export function evaluateDailyMissions(mission: DailyMissionState): {
  items: DailyMissionItem[];
  completedCount: number;
  allDone: boolean;
} {
  const items: DailyMissionItem[] = [
    {
      id: 'm-correct',
      title: 'Trả lời đúng 10 câu hỏi hôm nay',
      emoji: '✅',
      current: Math.min(10, mission.correctToday),
      target: 10,
      done: mission.correctToday >= 10,
    },
    {
      id: 'm-lesson',
      title: 'Hoàn thành ít nhất 1 bài học trọn vẹn',
      emoji: '📘',
      current: Math.min(1, mission.lessonsCompletedToday),
      target: 1,
      done: mission.lessonsCompletedToday >= 1,
    },
    {
      id: 'm-combo',
      title: 'Đạt chuỗi 4 câu đúng liên tiếp (hoặc học 2 môn)',
      emoji: '🔥',
      current:
        mission.subjectsStudiedToday.length >= 2
          ? 4
          : Math.min(4, mission.maxComboToday),
      target: 4,
      done: mission.maxComboToday >= 4 || mission.subjectsStudiedToday.length >= 2,
    },
  ];

  const completedCount = items.filter((i) => i.done).length;
  return {
    items,
    completedCount,
    allDone: completedCount === items.length,
  };
}


// ============================================================================
// GROUP 3: CLAW MACHINE (24 PLUSHIES), STUDY TIME MILESTONES & WEEKLY CHESTS
// ============================================================================
export interface PlushieItem {
  id: string;
  name: string;
  emoji: string;
  rarity: 'common' | 'rare' | 'legendary';
  color: string;
}

export const PLUSHIE_CATALOG: PlushieItem[] = [
  { id: 'pl-bear', name: 'Gấu Bông Mật Ong', emoji: '🧸', rarity: 'common', color: '#fde68a' },
  { id: 'pl-bunny', name: 'Thỏ Bông Tai Dài', emoji: '🐰', rarity: 'common', color: '#fbcfe8' },
  { id: 'pl-cat', name: 'Mèo Bông Bánh Bao', emoji: '🐱', rarity: 'common', color: '#fed7aa' },
  { id: 'pl-dog', name: 'Cún Con Vẫy Đuôi', emoji: '🐶', rarity: 'common', color: '#fef08a' },
  { id: 'pl-panda', name: 'Gấu Trúc Tròn Xoe', emoji: '🐼', rarity: 'common', color: '#e2e8f0' },
  { id: 'pl-duck', name: 'Vịt Vàng Tắm Nắng', emoji: '🐥', rarity: 'common', color: '#fef9c3' },
  { id: 'pl-frog', name: 'Ếch Xanh Vui Vẻ', emoji: '🐸', rarity: 'common', color: '#bbf7d0' },
  { id: 'pl-pig', name: 'Heo Hồng Mũm Mĩm', emoji: '🐷', rarity: 'common', color: '#fecdd3' },
  { id: 'pl-koala', name: 'Gấu Túi Ngủ Ngày', emoji: '🐨', rarity: 'common', color: '#cbd5e1' },
  { id: 'pl-penguin', name: 'Chim Cánh Cụt Băng', emoji: '🐧', rarity: 'common', color: '#bae6fd' },
  { id: 'pl-fox', name: 'Cáo Cam Tinh Nghịch', emoji: '🦊', rarity: 'rare', color: '#fdba74' },
  { id: 'pl-lion', name: 'Sư Tử Bờm Vàng', emoji: '🦁', rarity: 'rare', color: '#fcd34d' },
  { id: 'pl-owl', name: 'Cú Mèo Thông Thái', emoji: '🦉', rarity: 'rare', color: '#d6d3d1' },
  { id: 'pl-whale', name: 'Cá Voi Phun Nước', emoji: '🐳', rarity: 'rare', color: '#7dd3fc' },
  { id: 'pl-octo', name: 'Bạch Tuộc Hồng', emoji: '🐙', rarity: 'rare', color: '#f9a8d4' },
  { id: 'pl-butterfly', name: 'Bướm Tiên Cầu Vồng', emoji: '🦋', rarity: 'rare', color: '#c4b5fd' },
  { id: 'pl-dino', name: 'Khủng Long Bạo Chúa', emoji: '🦖', rarity: 'rare', color: '#86efac' },
  { id: 'pl-robot', name: 'Robot Bông Mini', emoji: '🤖', rarity: 'rare', color: '#93c5fd' },
  { id: 'pl-unicorn', name: 'Kỳ Lân Pha Lê', emoji: '🦄', rarity: 'legendary', color: '#f0abfc' },
  { id: 'pl-dragon', name: 'Rồng Lửa Huyền Thoại', emoji: '🐉', rarity: 'legendary', color: '#6ee7b7' },
  { id: 'pl-astro', name: 'Phi Hành Gia Nhí', emoji: '🧑‍🚀', rarity: 'legendary', color: '#a5b4fc' },
  { id: 'pl-princess', name: 'Búp Bê Công Chúa', emoji: '👸', rarity: 'legendary', color: '#fda4af' },
  { id: 'pl-crown-cat', name: 'Mèo Hoàng Gia', emoji: '😻', rarity: 'legendary', color: '#fde047' },
  { id: 'pl-star-alien', name: 'Bé Sao Vũ Trụ', emoji: '👾', rarity: 'legendary', color: '#67e8f9' },
];

export interface StudyTimeMilestone {
  minutes: number;
  label: string;
  currencyReward: number;
  clawTicketReward: number;
  spinTicketReward: number;
  badgeEmoji: string;
}

export const STUDY_TIME_MILESTONES: StudyTimeMilestone[] = [
  { minutes: 5, label: '5 phút chăm chỉ', currencyReward: 5, clawTicketReward: 1, spinTicketReward: 0, badgeEmoji: '🌱' },
  { minutes: 10, label: '10 phút tập trung', currencyReward: 10, clawTicketReward: 1, spinTicketReward: 0, badgeEmoji: '🌟' },
  { minutes: 15, label: '15 phút siêu sao', currencyReward: 15, clawTicketReward: 1, spinTicketReward: 1, badgeEmoji: '👑' },
];

export interface WeeklyChestMilestone {
  points: number;
  title: string;
  emoji: string;
  currencyReward: number;
  clawTicketReward: number;
  spinTicketReward: number;
}

export const WEEKLY_CHEST_MILESTONES: WeeklyChestMilestone[] = [
  { points: 50, title: 'Rương Đồng Tuần', emoji: '🥉', currencyReward: 15, clawTicketReward: 1, spinTicketReward: 0 },
  { points: 100, title: 'Rương Bạc Tuần', emoji: '🥈', currencyReward: 25, clawTicketReward: 1, spinTicketReward: 1 },
  { points: 150, title: 'Rương Vàng Tuần', emoji: '🏆', currencyReward: 40, clawTicketReward: 2, spinTicketReward: 1 },
];


// ============================================================================
// GROUP 3 (iMath): VIETNAM LANDMARK POSTCARD JOURNEY (PERMANENTLY KEPT!)
// ============================================================================
export interface VietnamPostcard {
  id: string;
  title: string;
  region: string;
  emoji: string;
  requiredCorrect: number;
  gradient: string;
  story: string;
}

export const VIETNAM_POSTCARDS: VietnamPostcard[] = [
  {
    id: 'pc-hoguom',
    title: 'Hồ Gươm – Tháp Rùa',
    region: 'Thủ đô Hà Nội',
    emoji: '🏛️',
    requiredCorrect: 10,
    gradient: 'linear-gradient(135deg, #f43f5e, #fb923c)',
    story: 'Hồ Hoàn Kiếm nằm giữa lòng Thủ đô Hà Nội ngàn năm văn hiến, gắn liền với truyền thuyết vua Lê Lợi trả gươm báu cho Rùa Vàng.',
  },
  {
    id: 'pc-halong',
    title: 'Vịnh Hạ Long',
    region: 'Quảng Ninh',
    emoji: '⛵',
    requiredCorrect: 35,
    gradient: 'linear-gradient(135deg, #0284c7, #14b8a6)',
    story: 'Vịnh Hạ Long có gần 2.000 hòn đảo đá vôi kỳ vĩ trên làn nước xanh ngọc, được UNESCO công nhận là Di sản Thiên nhiên Thế giới!',
  },
  {
    id: 'pc-hue',
    title: 'Cố Đô Huế',
    region: 'Thừa Thiên Huế',
    emoji: '🏯',
    requiredCorrect: 70,
    gradient: 'linear-gradient(135deg, #7c3aed, #ec4899)',
    story: 'Kinh thành Huế mộng mơ bên dòng sông Hương thơ mộng, lưu giữ những cung điện cổ kính và nhã nhạc cung đình nổi tiếng.',
  },
  {
    id: 'pc-hoian',
    title: 'Phố Cổ Hội An',
    region: 'Quảng Nam',
    emoji: '🏮',
    requiredCorrect: 120,
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    story: 'Phố cổ Hội An rực rỡ sắc đèn lồng lung linh mỗi buổi tối, nổi tiếng với Chùa Cầu cổ kính và những mái nhà vàng rực nắng.',
  },
  {
    id: 'pc-camau',
    title: 'Đất Mũi Cà Mau',
    region: 'Cực Nam Tổ Quốc',
    emoji: '🌊',
    requiredCorrect: 180,
    gradient: 'linear-gradient(135deg, #059669, #0ea5e9)',
    story: 'Đất Mũi Cà Mau là mảnh đất thiêng liêng cực Nam của Việt Nam — nơi duy nhất trên đất liền có thể ngắm Mặt Trời mọc ở biển Đông và lặn ở biển Tây!',
  },
];
