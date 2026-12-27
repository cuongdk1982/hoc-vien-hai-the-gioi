import { ChildProfile, FamilyState, SubjectId } from '../types';
import princessAvatar from '../assets/princess_avatar.jpg';
import heroAvatar from '../assets/hero_avatar.jpg';

export function resolveAvatarUrl(
  childId: string,
  theme: 'princess' | 'space',
  savedUrl?: string
): string {
  if (savedUrl && (savedUrl.startsWith('data:') || savedUrl.startsWith('https://'))) {
    return savedUrl;
  }
  return theme === 'space' || childId === 'boy-9' ? heroAvatar : princessAvatar;
}

export function getChildTotalCorrect(child: ChildProfile): number {
  return Object.values(child.subjectStats).reduce((sum, s) => sum + (s?.correct || 0), 0);
}

/**
 * Computes which Creative Milestone Tier (0..4) a child has unlocked based on total correct answers.
 * Tier 0: Locked (0 .. step-1 correct answers)
 * Tier 1: Unlocked basic creative studios (1 * step correct answers, e.g. 20)
 * Tier 2: Unlocked rare creative packs (2 * step, e.g. 40)
 * Tier 3: Unlocked super creative packs (3 * step, e.g. 60)
 * Tier 4: Unlocked legendary creative packs (4 * step, e.g. 80)
 */
export function getUnlockedCreativeTier(
  child: ChildProfile,
  unlockCorrectStep: number,
  lockEnabled: boolean
): number {
  if (!lockEnabled) return 4;
  const step = Math.max(5, unlockCorrectStep || 20);
  const totalCorrect = getChildTotalCorrect(child);
  return Math.min(4, Math.floor(totalCorrect / step));
}

export function getRequiredCorrectForTier(tier: number, unlockCorrectStep: number): number {
  const step = Math.max(5, unlockCorrectStep || 20);
  return Math.max(0, tier) * step;
}

export function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function emptyStats(): Record<
  SubjectId,
  { attempted: number; correct: number; lessonsCompleted: number }
> {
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
    questionsPerLesson: 20,
    unlockCorrectStep: 20,
    lockCreativeByLearning: true,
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
        unlockedColorPages: ['princess-page', 'butterfly-page', 'unicorn-page'],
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

/**
 * Safely migrates previously saved local/cloud FamilyState so new fields have sensible defaults
 * and existing child progress is 100% preserved.
 */
export function migrateFamilyState(saved: Partial<FamilyState>): FamilyState {
  const defaults = createDefaultFamilyState();
  return {
    ...defaults,
    ...saved,
    questionsPerLesson:
      typeof saved.questionsPerLesson === 'number' && saved.questionsPerLesson >= 5
        ? Math.min(30, Math.round(saved.questionsPerLesson))
        : 20,
    unlockCorrectStep:
      typeof saved.unlockCorrectStep === 'number' && saved.unlockCorrectStep >= 5
        ? Math.min(50, Math.round(saved.unlockCorrectStep))
        : 20,
    lockCreativeByLearning:
      typeof saved.lockCreativeByLearning === 'boolean' ? saved.lockCreativeByLearning : true,
    children: (saved.children && saved.children.length > 0 ? saved.children : defaults.children).map(
      (c, idx) => {
        const fallback = defaults.children[idx] || defaults.children[0];
        return {
          ...fallback,
          ...c,
          avatarUrl: resolveAvatarUrl(c.id, c.theme, c.avatarUrl),
          subjectStats: {
            ...emptyStats(),
            ...(c.subjectStats || {}),
          },
        };
      }
    ),
    rewards: Array.isArray(saved.rewards) ? saved.rewards : defaults.rewards,
    redemptions: Array.isArray(saved.redemptions) ? saved.redemptions : [],
    sessions: Array.isArray(saved.sessions) ? saved.sessions : [],
    coopWins: typeof saved.coopWins === 'number' ? saved.coopWins : 0,
    updatedAt: typeof saved.updatedAt === 'number' ? saved.updatedAt : Date.now(),
  };
}

export const SUBJECT_META: Record<
  SubjectId,
  { name: string; shortDescGirl: string; shortDescBoy: string; emoji: string; accentColor: string }
> = {
  math: {
    name: 'Toán Học',
    shortDescGirl: 'Đếm hình, cộng trừ, số liền trước/sau, toán đố, đồng hồ & hình học',
    shortDescBoy: 'Bảng nhân chia, tìm x, biểu thức, đổi đơn vị, toán đố & chu vi diện tích',
    emoji: '🧮',
    accentColor: '#f59e0b',
  },
  vietnamese: {
    name: 'Tiếng Việt',
    shortDescGirl: 'Ghép vần, nhận biết chữ cái, dấu thanh, chính tả & đọc câu ngắn',
    shortDescBoy: 'Chính tả l/n ch/tr s/x, từ loại, so sánh, nhân hóa, thành ngữ & đọc hiểu',
    emoji: '📖',
    accentColor: '#ec4899',
  },
  english: {
    name: 'Tiếng Anh',
    shortDescGirl: 'Nghe phát âm màu sắc, con vật, trái cây, gia đình, số đếm & đồ vật',
    shortDescBoy: 'Từ vựng vũ trụ, trường học, thể thao, ngữ pháp & sắp xếp câu',
    emoji: '🗣️',
    accentColor: '#0ea5e9',
  },
  logic: {
    name: 'Tư Duy & Khám Phá',
    shortDescGirl: 'Quy luật hình, tìm vật khác loại, đố vui thiên nhiên & kỹ năng sống',
    shortDescBoy: 'Dãy số thông minh, toán tư duy, Hệ Mặt Trời & khoa học tự nhiên',
    emoji: '🧠',
    accentColor: '#10b981',
  },
};

export const LOCK_EMOJI_CHOICES = ['👑', '🦄', '🌸', '🐱', '🍓', '⭐', '🚀', '💎', '⚡', '🪐', '🛡️', '🧱'];
