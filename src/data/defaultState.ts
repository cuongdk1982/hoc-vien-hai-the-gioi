import { ChildProfile, DailyMissionState, FamilyState, PetState, SubjectId } from '../types';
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

export function createEmptyDailyMission(dateStr = todayKey()): DailyMissionState {
  return {
    dateKey: dateStr,
    questionsAnsweredToday: 0,
    correctToday: 0,
    lessonsCompletedToday: 0,
    maxComboToday: 0,
    subjectsStudiedToday: [],
    chestClaimed: false,
  };
}

export function ensureTodayMission(mission?: DailyMissionState): DailyMissionState {
  const today = todayKey();
  if (!mission || mission.dateKey !== today) {
    return createEmptyDailyMission(today);
  }
  return {
    ...createEmptyDailyMission(today),
    ...mission,
    subjectsStudiedToday: Array.isArray(mission.subjectsStudiedToday)
      ? mission.subjectsStudiedToday
      : [],
  };
}

function defaultPetForTheme(theme: 'princess' | 'space'): PetState {
  if (theme === 'space') {
    return {
      speciesId: 'space-dragon',
      name: 'Rồng Sao Băng',
      xp: 0,
      food: 2,
      lastFedAt: 0,
    };
  }
  return {
    speciesId: 'unicorn',
    name: 'Kỳ Lân Bông',
    xp: 0,
    food: 2,
    lastFedAt: 0,
  };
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
    lifeskills: { attempted: 0, correct: 0, lessonsCompleted: 0 },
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
    antiGuessingEnabled: true,
    weeklyExamPassPercent: 70,
    customQuestions: [],
    coopWins: 0,
    pkWinsGirl: 0,
    pkWinsBoy: 0,
    updatedAt: Date.now(),
    children: [
      {
        id: 'girl-6',
        name: 'Công Chúa Nhỏ',
        greetingTitle: 'Công chúa',
        ageLabel: '5 tuổi • Tiền tiểu học',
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
        mistakes: [],
        dailyMission: createEmptyDailyMission(),
        spinTickets: 1,
        unlockedHats: ['crown-mini'],
        equippedHatId: '',
        pet: defaultPetForTheme('princess'),
        badges: [],
        writingDoneIds: [],
        storiesReadIds: [],
        weeklyExamsPassed: 0,
        clawTickets: 1,
        collectedPlushies: [],
        studySecondsToday: 0,
        studyDateKey: todayKey(),
        claimedTimeMilestones: [],
        weeklyActivityPoints: 0,
        weekKey: currentWeekKey(),
        claimedWeeklyChests: [],
        discoveredColors: [],
        savedFlashcards: ['cat', 'apple', 'star'],
        vocabXp: 0,
        streakShields: 0,
        lastStreakRescueDate: '',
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
        mistakes: [],
        dailyMission: createEmptyDailyMission(),
        spinTickets: 1,
        unlockedHats: ['astro-helmet'],
        equippedHatId: '',
        pet: defaultPetForTheme('space'),
        badges: [],
        writingDoneIds: [],
        storiesReadIds: [],
        weeklyExamsPassed: 0,
        clawTickets: 1,
        collectedPlushies: [],
        studySecondsToday: 0,
        studyDateKey: todayKey(),
        claimedTimeMilestones: [],
        weeklyActivityPoints: 0,
        weekKey: currentWeekKey(),
        claimedWeeklyChests: [],
        discoveredColors: [],
        savedFlashcards: ['planet', 'rocket', 'library'],
        vocabXp: 0,
        streakShields: 0,
        lastStreakRescueDate: '',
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

export function currentWeekKey(): string {
  const d = new Date();
  const temp = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((temp.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${temp.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

/**
 * Returns true if the child had a streak and missed at least 1 full calendar day (2+ days ago).
 */
export function isStreakBroken(lastStudyDate: string, streakDays: number): boolean {
  if (!lastStudyDate || streakDays <= 1) return false;
  const parts = lastStudyDate.split('-').map(Number);
  if (parts.length !== 3) return false;
  const last = new Date(parts[0], parts[1] - 1, parts[2]);
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((todayMid.getTime() - last.getTime()) / 86400000);
  return diffDays >= 2;
}

/**
 * Safely migrates previously saved local/cloud FamilyState so new fields have sensible defaults
 * and existing child progress is 100% preserved.
 */
export function migrateFamilyState(saved: Partial<FamilyState>): FamilyState {
  const defaults = createDefaultFamilyState();
  const curDay = todayKey();
  const curWeek = currentWeekKey();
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
    antiGuessingEnabled:
      typeof saved.antiGuessingEnabled === 'boolean' ? saved.antiGuessingEnabled : true,
    weeklyExamPassPercent:
      typeof saved.weeklyExamPassPercent === 'number' && saved.weeklyExamPassPercent >= 50
        ? Math.min(95, Math.round(saved.weeklyExamPassPercent))
        : 70,
    customQuestions: Array.isArray(saved.customQuestions) ? saved.customQuestions : [],
    children: (saved.children && saved.children.length > 0 ? saved.children : defaults.children).map(
      (c, idx) => {
        const fallback = defaults.children[idx] || defaults.children[0];
        const theme = c.theme || fallback.theme;
        const sameStudyDay = c.studyDateKey === curDay;
        const sameWeek = c.weekKey === curWeek;
        return {
          ...fallback,
          ...c,
          ageLabel:
            c.ageLabel === '6 tuổi • Lớp 1' ? '5 tuổi • Tiền tiểu học' : c.ageLabel || fallback.ageLabel,
          avatarUrl: resolveAvatarUrl(c.id, theme, c.avatarUrl),
          subjectStats: {
            ...emptyStats(),
            ...(c.subjectStats || {}),
          },
          mistakes: Array.isArray(c.mistakes) ? c.mistakes : [],
          dailyMission: ensureTodayMission(c.dailyMission),
          spinTickets: typeof c.spinTickets === 'number' ? Math.max(0, c.spinTickets) : 1,
          unlockedHats: Array.isArray(c.unlockedHats) ? c.unlockedHats : fallback.unlockedHats,
          equippedHatId: typeof c.equippedHatId === 'string' ? c.equippedHatId : '',
          pet: c.pet && c.pet.speciesId ? { ...defaultPetForTheme(theme), ...c.pet } : defaultPetForTheme(theme),
          badges: Array.isArray(c.badges) ? c.badges : [],
          writingDoneIds: Array.isArray(c.writingDoneIds) ? c.writingDoneIds : [],
          storiesReadIds: Array.isArray(c.storiesReadIds) ? c.storiesReadIds : [],
          weeklyExamsPassed: typeof c.weeklyExamsPassed === 'number' ? c.weeklyExamsPassed : 0,
          clawTickets: typeof c.clawTickets === 'number' ? Math.max(0, c.clawTickets) : 1,
          collectedPlushies: Array.isArray(c.collectedPlushies) ? c.collectedPlushies : [],
          studySecondsToday:
            sameStudyDay && typeof c.studySecondsToday === 'number' ? Math.max(0, c.studySecondsToday) : 0,
          studyDateKey: curDay,
          claimedTimeMilestones:
            sameStudyDay && Array.isArray(c.claimedTimeMilestones) ? c.claimedTimeMilestones : [],
          weeklyActivityPoints:
            sameWeek && typeof c.weeklyActivityPoints === 'number' ? Math.max(0, c.weeklyActivityPoints) : 0,
          weekKey: curWeek,
          claimedWeeklyChests:
            sameWeek && Array.isArray(c.claimedWeeklyChests) ? c.claimedWeeklyChests : [],
          discoveredColors: Array.isArray(c.discoveredColors) ? c.discoveredColors : [],
          savedFlashcards: Array.isArray(c.savedFlashcards)
            ? c.savedFlashcards
            : fallback.savedFlashcards,
          vocabXp: typeof c.vocabXp === 'number' ? Math.max(0, c.vocabXp) : 0,
          streakShields: typeof c.streakShields === 'number' ? Math.max(0, c.streakShields) : 0,
          lastStreakRescueDate:
            typeof c.lastStreakRescueDate === 'string' ? c.lastStreakRescueDate : '',
          vioEduScores:
            c.vioEduScores && typeof c.vioEduScores === 'object' ? c.vioEduScores : {},
          travelAlbumIds: Array.isArray(c.travelAlbumIds) ? c.travelAlbumIds : [],
        };
      }
    ),
    rewards: Array.isArray(saved.rewards) ? saved.rewards : defaults.rewards,
    redemptions: Array.isArray(saved.redemptions) ? saved.redemptions : [],
    sessions: Array.isArray(saved.sessions) ? saved.sessions : [],
    coopWins: typeof saved.coopWins === 'number' ? saved.coopWins : 0,
    pkWinsGirl: typeof saved.pkWinsGirl === 'number' ? saved.pkWinsGirl : 0,
    pkWinsBoy: typeof saved.pkWinsBoy === 'number' ? saved.pkWinsBoy : 0,
    updatedAt: typeof saved.updatedAt === 'number' ? saved.updatedAt : Date.now(),
  };
}

export const ALL_SUBJECTS: SubjectId[] = ['math', 'vietnamese', 'english', 'logic', 'lifeskills'];

export const SUBJECT_META: Record<
  SubjectId,
  { name: string; shortDescGirl: string; shortDescBoy: string; emoji: string; accentColor: string }
> = {
  math: {
    name: 'Toán Học',
    shortDescGirl: 'Đếm hình 1–10, cộng trừ có hình trong 10, so sánh, tách gộp & hình khối',
    shortDescBoy: 'Bảng nhân chia, tìm x, biểu thức, đổi đơn vị, toán đố & chu vi diện tích',
    emoji: '🧮',
    accentColor: '#f59e0b',
  },
  vietnamese: {
    name: 'Tiếng Việt',
    shortDescGirl: 'Nhận mặt 29 chữ cái, ghép vần đơn dễ, 5 dấu thanh & đố vui mầm non',
    shortDescBoy: 'Chính tả l/n ch/tr s/x, từ loại, so sánh, nhân hóa, thành ngữ & đọc hiểu',
    emoji: '📖',
    accentColor: '#ec4899',
  },
  english: {
    name: 'Tiếng Anh',
    shortDescGirl: 'Nghe hình màu sắc, con vật, trái cây, đếm 1–10, chữ cái ABC & chào hỏi',
    shortDescBoy: 'Từ vựng vũ trụ, trường học, thể thao, ngữ pháp & sắp xếp câu',
    emoji: '🗣️',
    accentColor: '#0ea5e9',
  },
  logic: {
    name: 'Tư Duy & Khám Phá',
    shortDescGirl: 'Quy luật hình, phân loại, ghép cặp thông minh, màu sắc & thế giới quanh bé',
    shortDescBoy: 'Dãy số thông minh, toán tư duy, Hệ Mặt Trời & khoa học tự nhiên',
    emoji: '🧠',
    accentColor: '#10b981',
  },
  lifeskills: {
    name: 'Kỹ Năng Sống',
    shortDescGirl: 'Lễ phép, rửa tay, đánh răng, đèn giao thông & an toàn khi ra ngoài',
    shortDescBoy: 'Ứng xử thông minh, an toàn mạng, phòng cháy, bảo vệ môi trường & tự lập',
    emoji: '🛡️',
    accentColor: '#14b8a6',
  },
};

export const LOCK_EMOJI_CHOICES = ['👑', '🦄', '🌸', '🐱', '🍓', '⭐', '🚀', '💎', '⚡', '🪐', '🛡️', '🧱'];
