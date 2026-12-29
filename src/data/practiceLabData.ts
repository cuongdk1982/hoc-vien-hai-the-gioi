export interface SpeechPromptItem {
  id: string;
  lang: 'vi-VN' | 'en-US';
  emoji: string;
  targetText: string;
  meaningVi?: string;
  acceptedAliases: string[];
}

export const SPEECH_AGE5_VI: SpeechPromptItem[] = [
  { id: 'sv-1', lang: 'vi-VN', emoji: '🐱', targetText: 'Con mèo', acceptedAliases: ['con mèo', 'mèo'] },
  { id: 'sv-2', lang: 'vi-VN', emoji: '🍎', targetText: 'Quả táo', acceptedAliases: ['quả táo', 'táo'] },
  { id: 'sv-3', lang: 'vi-VN', emoji: '🌸', targetText: 'Bông hoa', acceptedAliases: ['bông hoa', 'hoa'] },
  { id: 'sv-4', lang: 'vi-VN', emoji: '⭐', targetText: 'Ngôi sao', acceptedAliases: ['ngôi sao', 'sao'] },
  { id: 'sv-5', lang: 'vi-VN', emoji: '🐰', targetText: 'Con thỏ', acceptedAliases: ['con thỏ', 'thỏ'] },
  { id: 'sv-6', lang: 'vi-VN', emoji: '☀️', targetText: 'Mặt trời', acceptedAliases: ['mặt trời', 'ông mặt trời'] },
  { id: 'sv-7', lang: 'vi-VN', emoji: '🌈', targetText: 'Cầu vồng', acceptedAliases: ['cầu vồng'] },
  { id: 'sv-8', lang: 'vi-VN', emoji: '🐟', targetText: 'Con cá', acceptedAliases: ['con cá', 'cá'] },
  { id: 'sv-9', lang: 'vi-VN', emoji: '✋', targetText: 'Số năm', acceptedAliases: ['số năm', 'năm', '5', 'số 5'] },
  { id: 'sv-10', lang: 'vi-VN', emoji: '🙌', targetText: 'Số mười', acceptedAliases: ['số mười', 'mười', '10', 'số 10'] },
];

export const SPEECH_AGE5_EN: SpeechPromptItem[] = [
  { id: 'se5-1', lang: 'en-US', emoji: '🐱', targetText: 'Cat', meaningVi: 'Con mèo', acceptedAliases: ['cat', 'a cat'] },
  { id: 'se5-2', lang: 'en-US', emoji: '🐶', targetText: 'Dog', meaningVi: 'Con chó', acceptedAliases: ['dog', 'a dog'] },
  { id: 'se5-3', lang: 'en-US', emoji: '🍎', targetText: 'Apple', meaningVi: 'Quả táo', acceptedAliases: ['apple', 'an apple'] },
  { id: 'se5-4', lang: 'en-US', emoji: '⭐', targetText: 'Star', meaningVi: 'Ngôi sao', acceptedAliases: ['star', 'a star'] },
  { id: 'se5-5', lang: 'en-US', emoji: '☀️', targetText: 'Sun', meaningVi: 'Mặt trời', acceptedAliases: ['sun', 'the sun'] },
  { id: 'se5-6', lang: 'en-US', emoji: '🔴', targetText: 'Red', meaningVi: 'Màu đỏ', acceptedAliases: ['red'] },
  { id: 'se5-7', lang: 'en-US', emoji: '🔵', targetText: 'Blue', meaningVi: 'Màu xanh dương', acceptedAliases: ['blue'] },
  { id: 'se5-8', lang: 'en-US', emoji: '👋', targetText: 'Hello', meaningVi: 'Xin chào', acceptedAliases: ['hello', 'hi'] },
];

export const SPEECH_GRADE3_EN: SpeechPromptItem[] = [
  { id: 'se3-1', lang: 'en-US', emoji: '👋', targetText: 'Hello how are you', meaningVi: 'Xin chào, bạn có khỏe không?', acceptedAliases: ['hello how are you', 'how are you'] },
  { id: 'se3-2', lang: 'en-US', emoji: '⚽', targetText: 'I like playing football', meaningVi: 'Mình thích chơi bóng đá', acceptedAliases: ['i like playing football', 'playing football'] },
  { id: 'se3-3', lang: 'en-US', emoji: '🏫', targetText: 'This is my school', meaningVi: 'Đây là ngôi trường của mình', acceptedAliases: ['this is my school', 'my school'] },
  { id: 'se3-4', lang: 'en-US', emoji: '🎨', targetText: 'What colour is it', meaningVi: 'Nó màu gì vậy?', acceptedAliases: ['what colour is it', 'what color is it'] },
  { id: 'se3-5', lang: 'en-US', emoji: '👩‍🏫', targetText: 'My mother is a teacher', meaningVi: 'Mẹ mình là giáo viên', acceptedAliases: ['my mother is a teacher', 'mother is a teacher'] },
  { id: 'se3-6', lang: 'en-US', emoji: '📖', targetText: 'Open your book please', meaningVi: 'Làm ơn mở sách ra nhé', acceptedAliases: ['open your book please', 'open your book'] },
  { id: 'se3-7', lang: 'en-US', emoji: '🐱', targetText: 'I have two cats', meaningVi: 'Mình có hai chú mèo', acceptedAliases: ['i have two cats', 'i have 2 cats'] },
  { id: 'se3-8', lang: 'en-US', emoji: '🦁', targetText: 'I can see a lion', meaningVi: 'Mình nhìn thấy một chú sư tử', acceptedAliases: ['i can see a lion', 'see a lion'] },
  { id: 'se3-9', lang: 'en-US', emoji: '❤️', targetText: 'I love my family', meaningVi: 'Mình rất yêu gia đình', acceptedAliases: ['i love my family', 'love my family'] },
  { id: 'se3-10', lang: 'en-US', emoji: '🏸', targetText: 'Let us play badminton', meaningVi: 'Chúng mình cùng chơi cầu lông nhé', acceptedAliases: ['let us play badminton', 'lets play badminton', 'play badminton'] },
];

export function normalizeSpeech(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:'"()-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchSpeechResult(heard: string, item: SpeechPromptItem): boolean {
  const normHeard = normalizeSpeech(heard);
  if (!normHeard) return false;
  const targets = [normalizeSpeech(item.targetText), ...item.acceptedAliases.map(normalizeSpeech)];
  for (const t of targets) {
    if (normHeard.includes(t) || t.includes(normHeard)) return true;
    // Word overlap >= 60% for multi-word Grade 3 sentences
    const tWords = t.split(' ').filter(Boolean);
    const hWords = new Set(normHeard.split(' ').filter(Boolean));
    if (tWords.length >= 2) {
      const matched = tWords.filter((w) => hWords.has(w)).length;
      if (matched / tWords.length >= 0.6) return true;
    }
  }
  return false;
}

// ============================================================================
// DOT-TO-DOT 1..10 FOR 5-YEAR-OLDS
// ============================================================================
export interface DotToDotPuzzle {
  id: string;
  title: string;
  emoji: string;
  fillColor: string;
  strokeColor: string;
  closedShape: boolean;
  points: [number, number][]; // coordinates in 320x260 viewBox
}

export const DOT_TO_DOT_PUZZLES: DotToDotPuzzle[] = [
  {
    id: 'dot-star',
    title: 'Ngôi Sao Lấp Lánh',
    emoji: '⭐',
    fillColor: '#fef08a',
    strokeColor: '#eab308',
    closedShape: true,
    points: [
      [160, 26],
      [190, 96],
      [266, 102],
      [208, 150],
      [226, 224],
      [160, 184],
      [94, 224],
      [112, 150],
      [54, 102],
      [130, 96],
    ],
  },
  {
    id: 'dot-crown',
    title: 'Vương Miện Công Chúa',
    emoji: '👑',
    fillColor: '#fde68a',
    strokeColor: '#f59e0b',
    closedShape: true,
    points: [
      [52, 204],
      [42, 92],
      [100, 138],
      [160, 56],
      [220, 138],
      [278, 92],
      [268, 204],
      [160, 214],
    ],
  },
  {
    id: 'dot-house',
    title: 'Ngôi Nhà Cổ Tích',
    emoji: '🏡',
    fillColor: '#fbcfe8',
    strokeColor: '#ec4899',
    closedShape: true,
    points: [
      [76, 222],
      [76, 126],
      [50, 126],
      [160, 38],
      [270, 126],
      [244, 126],
      [244, 222],
      [160, 222],
    ],
  },
  {
    id: 'dot-tree',
    title: 'Cây Thông Xanh',
    emoji: '🎄',
    fillColor: '#bbf7d0',
    strokeColor: '#16a34a',
    closedShape: true,
    points: [
      [160, 26],
      [222, 106],
      [194, 106],
      [252, 182],
      [182, 182],
      [182, 232],
      [138, 232],
      [138, 182],
      [68, 182],
      [126, 106],
    ],
  },
  {
    id: 'dot-heart',
    title: 'Trái Tim Yêu Thương',
    emoji: '💖',
    fillColor: '#fecdd3',
    strokeColor: '#e11d48',
    closedShape: true,
    points: [
      [160, 228],
      [82, 166],
      [54, 108],
      [76, 56],
      [126, 52],
      [160, 88],
      [194, 52],
      [244, 56],
      [266, 108],
      [238, 166],
    ],
  },
];

// ============================================================================
// LIFE SKILLS ROOM TIDY SIMULATION ITEMS
// ============================================================================
export type RoomZoneId = 'toybox' | 'bookshelf' | 'trash' | 'wardrobe';

export interface RoomTidyItem {
  id: string;
  emoji: string;
  name: string;
  zone: RoomZoneId;
}

export const ROOM_ZONES: Array<{ id: RoomZoneId; emoji: string; name: string; color: string }> = [
  { id: 'toybox', emoji: '🧸', name: 'Hộp Đồ Chơi', color: '#f472b6' },
  { id: 'bookshelf', emoji: '📚', name: 'Giá Sách', color: '#38bdf8' },
  { id: 'wardrobe', emoji: '👗', name: 'Tủ Quần Áo', color: '#a855f7' },
  { id: 'trash', emoji: '🗑️', name: 'Thùng Rác', color: '#22c55e' },
];

export const ROOM_TIDY_ITEMS: RoomTidyItem[] = [
  { id: 'rt-1', emoji: '🧸', name: 'Gấu bông', zone: 'toybox' },
  { id: 'rt-2', emoji: '📘', name: 'Truyện tranh', zone: 'bookshelf' },
  { id: 'rt-3', emoji: '🍌', name: 'Vỏ chuối', zone: 'trash' },
  { id: 'rt-4', emoji: '👕', name: 'Áo thun', zone: 'wardrobe' },
  { id: 'rt-5', emoji: '⚽', name: 'Quả bóng', zone: 'toybox' },
  { id: 'rt-6', emoji: '📓', name: 'Vở tập viết', zone: 'bookshelf' },
  { id: 'rt-7', emoji: '🗞️', name: 'Giấy vụn', zone: 'trash' },
  { id: 'rt-8', emoji: '🧦', name: 'Đôi tất', zone: 'wardrobe' },
];

// ============================================================================
// GRADE 3: 60-SECOND MENTAL MATH SPRINT ("NHANH NHƯ CHỚP")
// ============================================================================
export interface SprintQuestion {
  prompt: string;
  answer: number;
  options: number[];
}

export function generateSprintQuestion(seed: number): SprintQuestion {
  const mode = seed % 4;
  let prompt = '';
  let answer = 0;

  if (mode === 0) {
    // Multiplication table 2..9
    const a = 2 + Math.floor(Math.random() * 8);
    const b = 2 + Math.floor(Math.random() * 8);
    prompt = `${a} × ${b} = ?`;
    answer = a * b;
  } else if (mode === 1) {
    // Exact division 2..9
    const divisor = 2 + Math.floor(Math.random() * 8);
    const quotient = 2 + Math.floor(Math.random() * 9);
    prompt = `${divisor * quotient} : ${divisor} = ?`;
    answer = quotient;
  } else if (mode === 2) {
    // Snappy addition within 100
    const a = 15 + Math.floor(Math.random() * 55);
    const b = 9 + Math.floor(Math.random() * 35);
    prompt = `${a} + ${b} = ?`;
    answer = a + b;
  } else {
    // Snappy subtraction within 100
    const a = 40 + Math.floor(Math.random() * 58);
    const b = 12 + Math.floor(Math.random() * 28);
    prompt = `${a} - ${b} = ?`;
    answer = a - b;
  }

  const opts = new Set<number>([answer]);
  const offsets = [-10, -2, -1, 1, 2, 3, 5, 10];
  let guard = 0;
  while (opts.size < 4 && guard++ < 40) {
    const delta = offsets[Math.floor(Math.random() * offsets.length)];
    const cand = answer + delta;
    if (cand > 0 && cand !== answer) opts.add(cand);
  }
  while (opts.size < 4) opts.add(answer + opts.size + 4);

  const arr = Array.from(opts);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return { prompt, answer, options: arr };
}
