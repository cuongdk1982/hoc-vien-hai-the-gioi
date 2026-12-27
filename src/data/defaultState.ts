import { FamilyState, SubjectId } from '../types';
import princessAvatar from '../assets/princess_avatar.jpg';
import heroAvatar from '../assets/hero_avatar.jpg';

export function resolveAvatarUrl(childId: string, theme: 'princess' | 'space', savedUrl?: string): string {
  if (savedUrl && (savedUrl.startsWith('data:') || savedUrl.startsWith('https://'))) {
    return savedUrl;
  }
  return theme === 'space' || childId === 'boy-9' ? heroAvatar : princessAvatar;
}

export function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function emptyStats(): Record<SubjectId, { attempted: number; correct: number; lessonsCompleted: number }> {
  return {
    math: { attempted: 0, correct: 0, lessonsCompleted: 0 },
    vietnamese: { attempted: 0, correct: 0, lessonsCompleted: 0 },
    english: { attempted: 0, correct: 0, lessonsCompleted: 0 },
    logic: { attempted: 0, correct: 0, lessonsCompleted: 0 },
  };
}

export function createDefaultFamilyState(): FamilyState {
  return {
    parentPin: '1234',
    eyeTimerMinutes: 20,
    soundEnabled: true,
    coopWins: 0,
    updatedAt: Date.now(),
    children: [
      {
        id: 'girl-6',
        name: 'Công Chúa Nhỏ',
        greetingTitle: 'Công chúa',
        ageLabel: '6 tuổi • Lớp 1',
        ageTrack: 'age6',
        theme: 'princess',
        avatarUrl: princessAvatar,
        currency: 20,
        totalEarned: 20,
        streakDays: 1,
        lastStudyDate: '',
        secretLockEnabled: false,
        secretEmojis: ['👑', '🦄'],
        subjectStats: emptyStats(),
        unlockedStickers: ['princess', 'crown', 'star', 'flower', 'heart', 'rainbow', 'butterfly', 'cat'],
        stickerScenes: [],
        unlockedColorPages: ['princess-page', 'unicorn-page', 'butterfly-page'],
        unlockedSpecialColors: [],
        coloringWorks: [],
        unlockedBlocks: [],
        voxelBuilds: [],
        collectedCards: [],
      },
      {
        id: 'boy-9',
        name: 'Chỉ Huy Nhí',
        greetingTitle: 'Chỉ huy',
        ageLabel: '8–9 tuổi • Lớp 3',
        ageTrack: 'grade3',
        theme: 'space',
        avatarUrl: heroAvatar,
        currency: 20,
        totalEarned: 20,
        streakDays: 1,
        lastStudyDate: '',
        secretLockEnabled: false,
        secretEmojis: ['🚀', '💎'],
        subjectStats: emptyStats(),
        unlockedStickers: [],
        stickerScenes: [],
        unlockedColorPages: [],
        unlockedSpecialColors: [],
        coloringWorks: [],
        unlockedBlocks: ['grass', 'dirt', 'stone', 'wood', 'leaves', 'brick', 'glass', 'water'],
        voxelBuilds: [],
        collectedCards: ['earth', 'hero-bolt'],
      },
    ],
    rewards: [
      {
        id: 'rew-meal',
        title: 'Chọn món ăn tối yêu thích',
        icon: '🍕',
        cost: 30,
        description: 'Bé được tự chọn thực đơn bữa tối cho cả nhà!',
      },
      {
        id: 'rew-park',
        title: 'Đi công viên / đạp xe cuối tuần',
        icon: '🎡',
        cost: 50,
        description: 'Cả nhà cùng đi chơi công viên hoặc ăn kem.',
      },
      {
        id: 'rew-movie',
        title: 'Chọn phim hoạt hình tối thứ 7',
        icon: '🎬',
        cost: 40,
        description: 'Vé VIP chọn bộ phim hoạt hình gia đình cùng xem.',
      },
      {
        id: 'rew-gift',
        title: 'Chọn 1 cuốn truyện hoặc bộ sticker/lego nhỏ',
        icon: '🎁',
        cost: 100,
        description: 'Phần thưởng lớn khi tích lũy chăm chỉ!',
      },
    ],
    redemptions: [],
    sessions: [],
  };
}

export const SUBJECT_META: Record<
  SubjectId,
  { name: string; shortDescGirl: string; shortDescBoy: string; emoji: string; accentColor: string }
> = {
  math: {
    name: 'Toán Học',
    shortDescGirl: 'Đếm hình, cộng trừ vui, xem đồng hồ & hình học',
    shortDescBoy: 'Bảng nhân chia, tìm x, toán đố & chu vi diện tích',
    emoji: '🧮',
    accentColor: '#f59e0b',
  },
  vietnamese: {
    name: 'Tiếng Việt',
    shortDescGirl: 'Ghép vần, chọn từ đúng hình & dấu thanh điệu',
    shortDescBoy: 'Chính tả l/n ch/tr, từ loại, so sánh & đọc hiểu',
    emoji: '📖',
    accentColor: '#ec4899',
  },
  english: {
    name: 'Tiếng Anh',
    shortDescGirl: 'Nghe phát âm màu sắc, con vật, hoa quả & số đếm',
    shortDescBoy: 'Từ vựng vũ trụ, trường học, mẫu câu & nghe hiểu',
    emoji: '🗣️',
    accentColor: '#0ea5e9',
  },
  logic: {
    name: 'Tư Duy & Khám Phá',
    shortDescGirl: 'Tìm quy luật, tìm hình khác biệt & đố vui thiên nhiên',
    shortDescBoy: 'Dãy số thông minh, Hệ Mặt Trời & khoa học kỳ thú',
    emoji: '🧠',
    accentColor: '#10b981',
  },
};

export const LOCK_EMOJI_CHOICES = ['👑', '🦄', '🌸', '🐱', '🍓', '⭐', '🚀', '💎', '⚡', '🪐', '🛡️', '🧱'];
