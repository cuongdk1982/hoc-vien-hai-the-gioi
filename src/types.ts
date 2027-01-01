export type WorldTheme = 'princess' | 'space';
export type AgeTrack = 'age6' | 'grade3';
export type SubjectId = 'math' | 'vietnamese' | 'english' | 'logic' | 'lifeskills';
export type QuizPlayMode = 'classic' | 'balloon' | 'racing' | 'memory';

export interface SubjectStat {
  attempted: number;
  correct: number;
  lessonsCompleted: number;
}

export interface PlacedSticker {
  id: string;
  stickerId: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  scale: number;
  rotation: number;
}

export interface SavedStickerScene {
  id: string;
  title: string;
  backdropId: string;
  stickers: PlacedSticker[];
  savedAt: number;
}

export interface SavedColoringWork {
  id: string;
  pageId: string;
  title: string;
  fills: Record<string, string>;
  savedAt: number;
}

export interface SavedVoxelBuild {
  id: string;
  title: string;
  backdropId: string;
  grid: string[]; // length = 16 * 10 = 160, blockId or ''
  savedAt: number;
}

export interface MistakeEntry {
  questionId: string;
  subject: SubjectId;
  question: QuizQuestion;
  wrongCount: number;
  consecutiveCorrect: number; // cleared automatically once >= 2
  lastMissedAt: number;
}

export interface DailyMissionState {
  dateKey: string; // YYYY-MM-DD
  questionsAnsweredToday: number;
  correctToday: number;
  lessonsCompletedToday: number;
  maxComboToday: number;
  subjectsStudiedToday: SubjectId[];
  chestClaimed: boolean;
}

export interface PetState {
  speciesId: string;
  name: string;
  xp: number;
  food: number;
  lastFedAt: number;
}

export interface WeeklyExamRecord {
  score: number;
  total: number;
  passed: boolean;
  date: string;
}

export interface ChildProfile {
  id: string;
  name: string;
  greetingTitle: string;
  ageLabel: string;
  ageTrack: AgeTrack;
  theme: WorldTheme;
  avatarUrl: string;
  currency: number;
  totalEarned: number;
  streakDays: number;
  lastStudyDate: string; // YYYY-MM-DD
  secretLockEnabled: boolean;
  secretEmojis: string[]; // 2 emojis
  subjectStats: Record<SubjectId, SubjectStat>;
  // Princess creative data
  unlockedStickers: string[];
  stickerScenes: SavedStickerScene[];
  unlockedColorPages: string[];
  unlockedSpecialColors: string[];
  coloringWorks: SavedColoringWork[];
  // Space/Minecraft creative data
  unlockedBlocks: string[];
  voxelBuilds: SavedVoxelBuild[];
  collectedCards: string[];
  // New Gamification & Mastery data
  mistakes: MistakeEntry[];
  dailyMission: DailyMissionState;
  spinTickets: number;
  unlockedHats: string[];
  equippedHatId: string;
  pet: PetState;
  badges: string[];
  writingDoneIds: string[];
  storiesReadIds: string[];
  weeklyExamsPassed: number;
  lastExamResult?: WeeklyExamRecord;
  // Group 3: Claw Machine, Study-Time Milestones & Weekly Activity Chests
  clawTickets: number;
  collectedPlushies: string[];
  studySecondsToday: number;
  studyDateKey: string;
  claimedTimeMilestones: number[];
  weeklyActivityPoints: number;
  weekKey: string;
  claimedWeeklyChests: number[];
  discoveredColors: string[];
  // ForumFlash Upgrades: Personal Flashcards, Vocab Garden XP & Streak Rescue
  savedFlashcards: string[];
  vocabXp: number;
  streakShields: number;
  lastStreakRescueDate: string;
  // VioEdu Grade 3 School-Level Exam Records
  vioEduScores?: Record<
    string,
    { bestScore: number; total: number; bestSeconds: number; attempts: number; lastDate: string }
  >;
  // HocZui Upgrades: World Travel Photo Album
  travelAlbumIds?: string[];
}

export interface FamilyReward {
  id: string;
  title: string;
  icon: string;
  cost: number;
  description: string;
}

export interface RewardRedemption {
  id: string;
  childId: string;
  childName: string;
  rewardId: string;
  rewardTitle: string;
  rewardIcon: string;
  cost: number;
  status: 'pending' | 'approved';
  createdAt: number;
}

export type SessionCategory =
  | SubjectId
  | 'coop'
  | 'pk'
  | 'writing'
  | 'balance'
  | 'exam'
  | 'mistake-review'
  | 'honeycomb'
  | 'thinking-math'
  | 'practice-lab'
  | 'discovery'
  | 'english-studio'
  | 'stem-coding'
  | 'vioedu-arena'
  | 'arcade';

export interface StudySessionLog {
  id: string;
  childId: string;
  childName: string;
  subject: SessionCategory;
  correct: number;
  total: number;
  earned: number;
  timestamp: number;
}

export interface CustomQuestionItem extends QuizQuestion {
  targetTrack: AgeTrack;
  createdAt: number;
}

export interface FamilyState {
  ownerId?: string;
  parentPin: string;
  eyeTimerMinutes: number;
  soundEnabled: boolean;
  // Parent-configurable learning & Candy-Crush milestone lock settings
  questionsPerLesson: number; // default 20, configurable 5-30
  unlockCorrectStep: number; // default 20 correct answers per creative tier unlock, configurable 5-50
  lockCreativeByLearning: boolean; // default true
  antiGuessingEnabled: boolean; // default true: short cooldown on wrong answers
  weeklyExamPassPercent: number; // default 70
  customQuestions: CustomQuestionItem[];
  children: ChildProfile[];
  rewards: FamilyReward[];
  redemptions: RewardRedemption[];
  sessions: StudySessionLog[];
  coopWins: number;
  pkWinsGirl: number;
  pkWinsBoy: number;
  updatedAt: number;
}

export interface QuizQuestion {
  id: string;
  subject: SubjectId;
  sourceTag?: string;
  prompt: string;
  speechText?: string;
  englishSpeech?: string;
  visualEmojis?: string[];
  visualGroupA?: string[];
  visualGroupB?: string[];
  visualOperator?: '+' | '-' | '?';
  clockTime?: { hours: number; minutes: number };
  shapeVisual?: 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'heart';
  colorSwatch?: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface FirebaseWebConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
  firestoreDatabaseId?: string;
}
