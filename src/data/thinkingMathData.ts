export type ThinkingModuleId =
  // 5yo Pre-Primary (age6)
  | 'cpa-age5'
  | 'udsc-age5'
  | 'spiral-age5'
  | 'tenframe'
  | 'hidebox'
  | 'numhouse'
  | 'spatial'
  | 'sudoku4'
  | 'symmetry'
  | 'maze'
  // Grade 3 (grade3)
  | 'cpa-grade3'
  | 'udsc-grade3'
  | 'spiral-grade3'
  | 'cubes3d'
  | 'algebra'
  | 'barmodel'
  | 'pyramid';

export interface ThinkingModuleMeta {
  id: ThinkingModuleId;
  track: 'age6' | 'grade3';
  emoji: string;
  title: string;
  badge: string;
  description: string;
  accentClass: string;
}

export const THINKING_MODULES: ThinkingModuleMeta[] = [
  // === 5 TUỔI • TIỀN TIỂU HỌC ===
  {
    id: 'cpa-age5',
    track: 'age6',
    emoji: '🧱',
    title: 'Phòng Khám Phá CPA 3 Bước',
    badge: '✨ Spark Math • C → P → A',
    description: 'Đi trọn 3 bước: Xếp đồ vật thật → Sơ đồ Tách–Gộp hình ảnh → Chốt phép tính 1–10!',
    accentClass: 'tm-pink',
  },
  {
    id: 'udsc-age5',
    track: 'age6',
    emoji: '🧭',
    title: 'Giải Toán Truyện 4 Bước UDSC',
    badge: '✨ Spark Math • Hiểu–Chọn–Giải–Thử',
    description: 'Rèn thói quen nghe kỹ đề, chọn đúng phép tính, giải từng bước và tự kiểm tra ngược!',
    accentClass: 'tm-teal',
  },
  {
    id: 'spiral-age5',
    track: 'age6',
    emoji: '🌀',
    title: 'Tiệc Trà Toán Xoắn Ốc (3 Cấp)',
    badge: '✨ Spark Math • Tư Duy Xoắn Ốc',
    description: 'Phiêu lưu 3 chặng xoắn ốc tăng dần: Quy luật ABAB → ABC → Đồng hồ & Loại trừ!',
    accentClass: 'tm-purple',
  },
  {
    id: 'tenframe',
    track: 'age6',
    emoji: '🍓',
    title: 'Khung 10 Ô & Tách–Gộp Số',
    badge: 'Singapore CPA • 1–10',
    description: 'Chạm đặt hoặc lấy bớt hình vào Khung 10 ô để hiểu bản chất cộng trừ & tách gộp số!',
    accentClass: 'tm-pink',
  },
  {
    id: 'hidebox',
    track: 'age6',
    emoji: '📦',
    title: 'Mấy Bạn Đang Trốn?',
    badge: 'Trốn tìm • Bản chất trừ',
    description: 'Nhìn tổng số bạn và số bạn ngoài sân → đoán xem mấy bạn đang trốn trong chiếc hộp bí mật!',
    accentClass: 'tm-amber',
  },
  {
    id: 'numhouse',
    track: 'age6',
    emoji: '🏠',
    title: 'Ngôi Nhà Số (3 → 10)',
    badge: 'Thuộc cặp tách–gộp',
    description: 'Thắp sáng từng tầng của Ngôi Nhà Số bằng cách điền số bạn thân còn thiếu trong mỗi cặp!',
    accentClass: 'tm-pink',
  },
  {
    id: 'spatial',
    track: 'age6',
    emoji: '🧭',
    title: 'Ghép Bóng Mờ & Vị Trí',
    badge: 'Tinh mắt • Trái–Phải',
    description: 'Tìm hình đúng với bóng đen bí ẩn và nhận biết vị trí Trái–Phải, Trên–Dưới, Trong–Ngoài!',
    accentClass: 'tm-teal',
  },
  {
    id: 'sudoku4',
    track: 'age6',
    emoji: '🌸',
    title: 'Sudoku Hình Ảnh 4×4',
    badge: 'Suy luận không cần chữ',
    description: 'Điền hoa, bướm, sao, dâu vào bảng 4×4 sao cho mỗi hàng, mỗi cột không trùng hình!',
    accentClass: 'tm-purple',
  },
  {
    id: 'symmetry',
    track: 'age6',
    emoji: '🦋',
    title: 'Gương Thần Đối Xứng',
    badge: 'Tư duy không gian 2D',
    description: 'Chạm tô các ô bên phải gương sao cho giống hệt nửa bức tranh bên trái!',
    accentClass: 'tm-teal',
  },
  {
    id: 'maze',
    track: 'age6',
    emoji: '🏰',
    title: 'Mê Cung Đếm Số 1 → 10',
    badge: 'Thứ tự & Định hướng',
    description: 'Dẫn Công Chúa đi lần lượt theo các ô từ số 1 đến số 10 để về Lâu Đài!',
    accentClass: 'tm-amber',
  },

  // === LỚP 3 • 8–9 TUỔI ===
  {
    id: 'cpa-grade3',
    track: 'grade3',
    emoji: '🧱',
    title: 'Xưởng CPA Bảng Nhân & Chia',
    badge: '✨ Spark Math • C → P → A',
    description: 'Xếp nhóm đồ vật → Mảng lưới Hàng × Cột → Tự suy ra bảng cửu chương & phép chia không học vẹt!',
    accentClass: 'tm-cyan',
  },
  {
    id: 'udsc-grade3',
    track: 'grade3',
    emoji: '🧭',
    title: 'Giải Toán Đố 4 Bước UDSC',
    badge: '✨ Spark Math • Heuristics',
    description: 'Luyện Rút về đơn vị, Gấp lần, Tính ngược, Trồng cây qua 4 bước: Hiểu → Chọn → Giải → Kiểm tra!',
    accentClass: 'tm-emerald',
  },
  {
    id: 'spiral-grade3',
    track: 'grade3',
    emoji: '🌀',
    title: 'Trạm Sao Hỏa Xoắn Ốc (3 Cấp)',
    badge: '✨ Spark Math • Tư Duy Xoắn Ốc',
    description: 'Vòng lặp 4 chặng qua 3 cấp: Dãy cách đều → Dãy tăng bậc & Nhân đôi → Chu kỳ chia có dư!',
    accentClass: 'tm-indigo',
  },
  {
    id: 'cubes3d',
    track: 'grade3',
    emoji: '🧊',
    title: 'Đếm Khối Lập Phương 3D',
    badge: 'Minecraft • Kangaroo 3D',
    description: 'Quan sát khối 3D và tính tổng số khối (kể cả những khối ẩn đỡ bên dưới)!',
    accentClass: 'tm-cyan',
  },
  {
    id: 'algebra',
    track: 'grade3',
    emoji: '⚖️',
    title: 'Cân Đại Số Hình Ảnh',
    badge: 'Suy luận TIMO / Kangaroo',
    description: 'Giải mã giá trị của Tên Lửa, Đĩa Bay, Ngôi Sao từ các manh mối phương trình hình ảnh!',
    accentClass: 'tm-indigo',
  },
  {
    id: 'barmodel',
    track: 'grade3',
    emoji: '📐',
    title: 'Sơ Đồ Đoạn Thẳng Singapore',
    badge: 'Singapore Bar Model',
    description: 'Nhìn sơ đồ thanh trực quan theo từng bước để giải bài toán Gấp lần, Tổng–Hiệu, Rút về đơn vị!',
    accentClass: 'tm-emerald',
  },
  {
    id: 'pyramid',
    track: 'grade3',
    emoji: '🔺',
    title: 'Kim Tự Tháp & Ma Phương 3×3',
    badge: 'Tính nhẩm xuôi – ngược',
    description: 'Điền các ô số còn thiếu trong Tháp Cộng (ô trên = tổng 2 ô dưới) và Ma Phương 3×3!',
    accentClass: 'tm-orange',
  },
];

// ============================================================================
// 1. AGE 5: TEN-FRAME & NUMBER BONDS (KHUNG 10 Ô & TÁCH GỘP SỐ)
// ============================================================================
export interface TenFramePuzzle {
  id: string;
  mode: 'build' | 'add' | 'sub' | 'bond';
  emoji: string;
  itemName: string;
  prompt: string;
  speechText: string;
  initialCount: number; // cells pre-filled (locked in 'add'/'bond' or editable in 'build')
  targetCount: number;  // desired total filled cells (1..10)
  bondWhole?: number;
  bondPartA?: number;
  hint: string;
  explanation: string;
}

export const TEN_FRAME_PUZZLES: TenFramePuzzle[] = [
  {
    id: 'tf-1',
    mode: 'build',
    emoji: '🍓',
    itemName: 'quả dâu',
    prompt: 'Con hãy chạm vào các ô trống để đặt ĐÚNG 5 quả dâu kín hàng trên nhé!',
    speechText: 'Con hãy chạm vào các ô trống để đặt đúng 5 quả dâu vào hàng trên nhé!',
    initialCount: 2,
    targetCount: 5,
    bondWhole: 5,
    bondPartA: 2,
    hint: 'Hàng trên của Khung 10 ô có đúng 5 ô. Hiện có 2 quả, con thêm 3 quả nữa là kín hàng!',
    explanation: 'Tuyệt vời! 2 quả dâu thêm 3 quả dâu thành đúng 5 quả dâu kín hàng trên (2 + 3 = 5)!',
  },
  {
    id: 'tf-2',
    mode: 'add',
    emoji: '🌸',
    itemName: 'bông hoa',
    prompt: 'Đã có 4 bông hoa. Con chạm thêm 3 bông hoa nữa xem thành mấy bông nhé!',
    speechText: 'Đã có 4 bông hoa. Con chạm thêm 3 bông hoa nữa để xem thành mấy bông nhé!',
    initialCount: 4,
    targetCount: 7,
    bondWhole: 7,
    bondPartA: 4,
    hint: 'Con chạm thêm đúng 3 ô trống: 5, 6, rồi 7 bông hoa!',
    explanation: 'Giỏi lắm! 4 bông hoa thêm 3 bông hoa bằng 7 bông hoa (4 + 3 = 7)!',
  },
  {
    id: 'tf-3',
    mode: 'bond',
    emoji: '⭐',
    itemName: 'ngôi sao',
    prompt: 'Tách – Gộp số 6: Giỏ màu hồng có 2 ngôi sao. Con đặt thêm sao để tổng cộng đủ 6 ngôi sao!',
    speechText: 'Giỏ màu hồng đã có 2 ngôi sao. Con đặt thêm ngôi sao để tất cả có đủ 6 ngôi sao nhé!',
    initialCount: 2,
    targetCount: 6,
    bondWhole: 6,
    bondPartA: 2,
    hint: 'Đếm tiếp từ 2 lên đến 6: 3, 4, 5, 6 (cần thêm 4 ngôi sao)!',
    explanation: 'Chính xác! 6 gồm 2 và 4 (2 + 4 = 6)!',
  },
  {
    id: 'tf-4',
    mode: 'sub',
    emoji: '🧁',
    itemName: 'chiếc bánh',
    prompt: 'Trên khay có 7 chiếc bánh. Công Chúa ăn mất 2 chiếc — con chạm vào 2 chiếc bánh để bớt đi nhé!',
    speechText: 'Trên khay có 7 chiếc bánh. Con chạm vào 2 chiếc bánh để bớt đi xem còn mấy chiếc nhé!',
    initialCount: 7,
    targetCount: 5,
    bondWhole: 7,
    bondPartA: 5,
    hint: 'Chạm vào 2 chiếc bánh ở hàng dưới để lấy bớt đi, còn lại đúng hàng trên 5 chiếc!',
    explanation: 'Siêu quá! 7 bớt 2 còn đúng 5 chiếc bánh (7 - 2 = 5)!',
  },
  {
    id: 'tf-5',
    mode: 'bond',
    emoji: '🦋',
    itemName: 'chú bướm',
    prompt: 'Tách – Gộp số 8: Đã có 5 chú bướm kín hàng trên. Con đặt thêm bướm vào hàng dưới cho đủ 8 chú nhé!',
    speechText: 'Đã có 5 chú bướm ở hàng trên. Con đặt thêm chú bướm ở hàng dưới cho đủ 8 chú nhé!',
    initialCount: 5,
    targetCount: 8,
    bondWhole: 8,
    bondPartA: 5,
    hint: 'Hàng trên đã có sẵn 5 chú rồi, con chỉ cần thêm 3 chú ở hàng dưới (5 + 3 = 8)!',
    explanation: 'Đúng rồi! 8 gồm 5 và 3 (5 + 3 = 8)!',
  },
  {
    id: 'tf-6',
    mode: 'sub',
    emoji: '🍎',
    itemName: 'quả táo',
    prompt: 'Có 9 quả táo. Bớt đi 3 quả tặng bạn Thỏ — con chạm bớt 3 quả táo nhé!',
    speechText: 'Có 9 quả táo, bớt đi 3 quả tặng bạn Thỏ. Con chạm bớt 3 quả táo xem còn mấy quả nhé!',
    initialCount: 9,
    targetCount: 6,
    bondWhole: 9,
    bondPartA: 6,
    hint: 'Chạm vào 3 quả táo bất kỳ để lấy ra, đếm lại còn 6 quả táo!',
    explanation: 'Quá giỏi! 9 bớt 3 còn 6 quả táo (9 - 3 = 6)!',
  },
  {
    id: 'tf-7',
    mode: 'bond',
    emoji: '💎',
    itemName: 'viên ngọc',
    prompt: 'Làm đầy Khung 10 Ô! Đã có 6 viên ngọc. Con đặt thêm mấy viên nữa để đầy cả 10 ô?',
    speechText: 'Đã có 6 viên ngọc. Con đặt thêm viên ngọc vào các ô trống để đầy cả 10 ô nhé!',
    initialCount: 6,
    targetCount: 10,
    bondWhole: 10,
    bondPartA: 6,
    hint: 'Con cứ chạm đầy hết 4 ô trống còn lại ở hàng dưới nhé!',
    explanation: 'Xuất sắc! 6 thêm 4 bằng 10 — đây là cặp bạn thân làm tròn 10 (6 + 4 = 10)!',
  },
  {
    id: 'tf-8',
    mode: 'bond',
    emoji: '🎀',
    itemName: 'chiếc nơ',
    prompt: 'Tách – Gộp số 10: Đã có 7 chiếc nơ. Con đặt thêm nơ cho đủ tròn 10 chiếc nhé!',
    speechText: 'Đã có 7 chiếc nơ. Con đặt thêm nơ vào ô trống cho đủ tròn 10 chiếc nhé!',
    initialCount: 7,
    targetCount: 10,
    bondWhole: 10,
    bondPartA: 7,
    hint: 'Chỉ còn đúng 3 ô trống thôi, chạm vào cả 3 ô trống đó nhé!',
    explanation: 'Tuyệt vời! 10 gồm 7 và 3 (7 + 3 = 10)!',
  },
];

// ============================================================================
// 2. AGE 5: 4x4 EMOJI SUDOKU (SUDOKU CÔNG CHÚA 4x4)
// ============================================================================
export interface Sudoku4Puzzle {
  id: string;
  title: string;
  symbols: [string, string, string, string];
  symbolNames: [string, string, string, string];
  // 4x4 solved grid (values 0..3)
  solution: number[][];
  // 4x4 starting grid (-1 means empty cell for child to fill)
  initial: number[][];
}

export const SUDOKU4_PUZZLES: Sudoku4Puzzle[] = [
  {
    id: 'sd4-1',
    title: 'Vườn Hoa Nhỏ (Siêu Dễ • 3 ô trống)',
    symbols: ['🌸', '🦋', '⭐', '🍓'],
    symbolNames: ['Hoa', 'Bướm', 'Sao', 'Dâu'],
    solution: [
      [0, 1, 2, 3],
      [2, 3, 0, 1],
      [1, 0, 3, 2],
      [3, 2, 1, 0],
    ],
    initial: [
      [0, 1, 2, -1],
      [2, 3, 0, 1],
      [1, -1, 3, 2],
      [3, 2, -1, 0],
    ],
  },
  {
    id: 'sd4-2',
    title: 'Tiệc Bánh Ngọt (Dễ • 4 ô trống)',
    symbols: ['🧁', '🍎', '🎀', '👑'],
    symbolNames: ['Bánh', 'Táo', 'Nơ', 'Vương miện'],
    solution: [
      [1, 2, 3, 0],
      [3, 0, 1, 2],
      [0, 1, 2, 3],
      [2, 3, 0, 1],
    ],
    initial: [
      [1, 2, -1, 0],
      [3, -1, 1, 2],
      [0, 1, 2, -1],
      [-1, 3, 0, 1],
    ],
  },
  {
    id: 'sd4-3',
    title: 'Bạn Thân Động Vật (Vừa • 5 ô trống)',
    symbols: ['🐱', '🐰', '🐶', '🐥'],
    symbolNames: ['Mèo', 'Thỏ', 'Chó', 'Gà con'],
    solution: [
      [2, 0, 1, 3],
      [1, 3, 2, 0],
      [3, 2, 0, 1],
      [0, 1, 3, 2],
    ],
    initial: [
      [2, -1, 1, 3],
      [-1, 3, 2, 0],
      [3, 2, -1, 1],
      [0, -1, 3, -1],
    ],
  },
  {
    id: 'sd4-4',
    title: 'Khu Rừng Cầu Vồng (Vừa • 5 ô trống)',
    symbols: ['🌈', '☀️', '🌙', '☁️'],
    symbolNames: ['Cầu vồng', 'Mặt trời', 'Mặt trăng', 'Đám mây'],
    solution: [
      [0, 3, 1, 2],
      [1, 2, 0, 3],
      [2, 1, 3, 0],
      [3, 0, 2, 1],
    ],
    initial: [
      [0, 3, -1, 2],
      [1, -1, 0, 3],
      [-1, 1, 3, -1],
      [3, 0, -1, 1],
    ],
  },
  {
    id: 'sd4-5',
    title: 'Lâu Đài Pha Lê (Thử Thách • 6 ô trống)',
    symbols: ['💎', '🦄', '🌷', '🎈'],
    symbolNames: ['Kim cương', 'Kỳ lân', 'Hoa tulip', 'Bóng bay'],
    solution: [
      [3, 1, 0, 2],
      [0, 2, 3, 1],
      [1, 3, 2, 0],
      [2, 0, 1, 3],
    ],
    initial: [
      [-1, 1, 0, -1],
      [0, 2, -1, 1],
      [1, -1, 2, 0],
      [-1, 0, -1, 3],
    ],
  },
];

// ============================================================================
// 3. AGE 5: MIRROR SYMMETRY GRID (GƯƠNG THẦN ĐỐI XỨNG 6x6)
// ============================================================================
export interface SymmetryPuzzle {
  id: string;
  title: string;
  emoji: string;
  color: string;
  // 6 rows x 3 left columns (1 = filled, 0 = empty). Mirror is right 3 columns flipped horizontally!
  leftHalf: number[][];
}

export const SYMMETRY_PUZZLES: SymmetryPuzzle[] = [
  {
    id: 'sym-1',
    title: 'Trái Tim Hồng',
    emoji: '💖',
    color: '#ec4899',
    leftHalf: [
      [0, 1, 0],
      [1, 1, 1],
      [1, 1, 1],
      [0, 1, 1],
      [0, 0, 1],
      [0, 0, 0],
    ],
  },
  {
    id: 'sym-2',
    title: 'Vương Miện Công Chúa',
    emoji: '👑',
    color: '#f59e0b',
    leftHalf: [
      [1, 0, 1],
      [1, 0, 1],
      [1, 1, 1],
      [1, 1, 1],
      [0, 1, 1],
      [0, 0, 0],
    ],
  },
  {
    id: 'sym-3',
    title: 'Cánh Bướm Xinh',
    emoji: '🦋',
    color: '#a855f7',
    leftHalf: [
      [1, 1, 0],
      [1, 1, 1],
      [0, 1, 1],
      [1, 1, 1],
      [1, 0, 0],
      [0, 0, 0],
    ],
  },
  {
    id: 'sym-4',
    title: 'Cây Thông Giáng Sinh',
    emoji: '🎄',
    color: '#10b981',
    leftHalf: [
      [0, 0, 1],
      [0, 1, 1],
      [1, 1, 1],
      [0, 1, 1],
      [1, 1, 1],
      [0, 0, 1],
    ],
  },
  {
    id: 'sym-5',
    title: 'Chiếc Nơ Dễ Thương',
    emoji: '🎀',
    color: '#f43f5e',
    leftHalf: [
      [0, 0, 0],
      [1, 1, 0],
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
  },
  {
    id: 'sym-6',
    title: 'Ngôi Nhà Cổ Tích',
    emoji: '🏡',
    color: '#3b82f6',
    leftHalf: [
      [0, 0, 1],
      [0, 1, 1],
      [1, 1, 1],
      [0, 1, 1],
      [0, 1, 0],
      [0, 1, 1],
    ],
  },
];

// ============================================================================
// 4. AGE 5: NUMBER PATH MAZE 1 -> 10 (MÊ CUNG ĐẾM SỐ 1..10)
// ============================================================================
export interface MazePuzzle {
  id: string;
  title: string;
  startEmoji: string;
  goalEmoji: string;
  maxNum: number;
  // 4x4 grid of numbers; path is guaranteed orthogonal adjacent 1 -> maxNum
  grid: number[][];
  path: [number, number][]; // ordered [row, col] for 1..maxNum
}

export const MAZE_PUZZLES: MazePuzzle[] = [
  {
    id: 'mz-1',
    title: 'Đường Tới Lâu Đài (1 → 8)',
    startEmoji: '👸',
    goalEmoji: '🏰',
    maxNum: 8,
    grid: [
      [1, 2, 5, 9],
      [4, 3, 4, 7],
      [7, 6, 5, 6],
      [9, 8, 7, 8],
    ],
    path: [
      [0, 0],
      [0, 1],
      [1, 1],
      [1, 2],
      [2, 2],
      [2, 3],
      [3, 3],
      [3, 2], // wait let's double check values below!
    ],
  },
  {
    id: 'mz-2',
    title: 'Thỏ Tìm Cà Rốt (1 → 10)',
    startEmoji: '🐰',
    goalEmoji: '🥕',
    maxNum: 10,
    grid: [
      [1, 2, 3, 8],
      [5, 6, 4, 5],
      [8, 7, 6, 7],
      [9, 10, 9, 8],
    ],
    path: [
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 3],
      [2, 2],
      [2, 1],
      [3, 1],
      [3, 0],
    ],
  },
  {
    id: 'mz-3',
    title: 'Ong Vàng Tìm Hoa (1 → 10)',
    startEmoji: '🐝',
    goalEmoji: '🌻',
    maxNum: 10,
    grid: [
      [1, 4, 5, 6],
      [2, 3, 8, 7],
      [6, 4, 9, 8],
      [7, 5, 10, 9],
    ],
    path: [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 3],
      [2, 3],
      [2, 2],
      [3, 2],
    ],
  },
  {
    id: 'mz-4',
    title: 'Kỳ Lân Qua Cầu Vồng (1 → 10)',
    startEmoji: '🦄',
    goalEmoji: '🌈',
    maxNum: 10,
    grid: [
      [3, 2, 1, 5],
      [4, 7, 6, 4],
      [5, 6, 7, 8],
      [9, 8, 10, 9],
    ],
    path: [
      [0, 2],
      [0, 1],
      [0, 0],
      [1, 0],
      [2, 0],
      [2, 1],
      [2, 2],
      [2, 3],
      [3, 3],
      [3, 2],
    ],
  },
  {
    id: 'mz-5',
    title: 'Mèo Con Về Nhà (1 → 10)',
    startEmoji: '🐱',
    goalEmoji: '🏡',
    maxNum: 10,
    grid: [
      [9, 8, 7, 6],
      [10, 5, 4, 5],
      [3, 4, 3, 2],
      [2, 1, 2, 1],
    ],
    path: [
      [3, 1],
      [3, 2],
      [2, 2],
      [1, 2],
      [1, 3],
      [0, 3],
      [0, 2],
      [0, 1],
      [0, 0],
      [1, 0],
    ],
  },
];

// Normalize maze grids directly from their verified orthogonal paths so grid[r][c] ALWAYS equals step number!
// Distractor cells get safe nearby numbers that are never equal to the immediate next step of an adjacent path cell when ambiguous.
export function getVerifiedMazes(): MazePuzzle[] {
  const specs: Array<{
    id: string;
    title: string;
    startEmoji: string;
    goalEmoji: string;
    path: [number, number][];
    distractors: number[];
  }> = [
    {
      id: 'mz-1',
      title: 'Đường Tới Lâu Đài (1 → 8)',
      startEmoji: '👸',
      goalEmoji: '🏰',
      path: [
        [0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3], [3, 3], [3, 2],
      ],
      distractors: [9, 7, 6, 9, 4, 8, 5, 3],
    },
    {
      id: 'mz-2',
      title: 'Thỏ Tìm Cà Rốt (1 → 10)',
      startEmoji: '🐰',
      goalEmoji: '🥕',
      path: [
        [0, 0], [0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 2], [2, 1], [3, 1], [3, 0],
      ],
      distractors: [9, 7, 4, 5, 8, 3],
    },
    {
      id: 'mz-3',
      title: 'Ong Vàng Tìm Hoa (1 → 10)',
      startEmoji: '🐝',
      goalEmoji: '🌻',
      path: [
        [0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [2, 2], [3, 2],
      ],
      distractors: [9, 6, 5, 8, 4, 7],
    },
    {
      id: 'mz-4',
      title: 'Kỳ Lân Qua Cầu Vồng (1 → 10)',
      startEmoji: '🦄',
      goalEmoji: '🌈',
      path: [
        [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3], [3, 3], [3, 2],
      ],
      distractors: [9, 8, 5, 4, 7, 6],
    },
    {
      id: 'mz-5',
      title: 'Mèo Con Về Nhà (1 → 10)',
      startEmoji: '🐱',
      goalEmoji: '🏡',
      path: [
        [3, 0], [3, 1], [2, 1], [2, 2], [1, 2], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0],
      ],
      distractors: [8, 7, 6, 5, 4, 9],
    },
  ];

  return specs.map((sp) => {
    const grid = Array.from({ length: 4 }, () => Array(4).fill(0));
    const pathMap = new Map<string, number>();
    sp.path.forEach(([r, c], i) => {
      grid[r][c] = i + 1;
      pathMap.set(`${r},${c}`, i + 1);
    });
    let di = 0;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (grid[r][c] === 0) {
          // Pick a distractor that does NOT equal (neighborVal + 1) for any orthogonal path neighbor!
          const forbidden = new Set<number>([1]);
          for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            const nv = pathMap.get(`${r + dr},${c + dc}`);
            if (nv !== undefined) forbidden.add(nv + 1);
          }
          let val = sp.distractors[di++ % sp.distractors.length];
          if (forbidden.has(val)) {
            for (let cand = 2; cand <= 10; cand++) {
              if (!forbidden.has(cand)) {
                val = cand;
                break;
              }
            }
          }
          grid[r][c] = val;
        }
      }
    }
    return {
      id: sp.id,
      title: sp.title,
      startEmoji: sp.startEmoji,
      goalEmoji: sp.goalEmoji,
      maxNum: sp.path.length,
      grid,
      path: sp.path,
    };
  });
}

// ============================================================================
// 5. GRADE 3: 3D ISOMETRIC CUBE COUNTING (ĐẾM KHỐI 3D MINECRAFT / KANGAROO)
// ============================================================================
export interface Cube3DPuzzle {
  id: string;
  title: string;
  palette: 'grass' | 'diamond' | 'gold' | 'amethyst';
  /** heightMap[row][col] = number of stacked cubes at (row, col), 0 means empty */
  heightMap: number[][];
  hint: string;
}

export const CUBE3D_PUZZLES: Cube3DPuzzle[] = [
  {
    id: 'c3d-1',
    title: 'Bậc Thang Cỏ Xanh',
    palette: 'grass',
    heightMap: [
      [2, 1, 0],
      [1, 1, 0],
      [0, 0, 0],
    ],
    hint: 'Đừng quên 1 khối nằm ẩn dưới chân cột cao 2 khối ở góc sau nhé!',
  },
  {
    id: 'c3d-2',
    title: 'Tháp Kim Cương Nhỏ',
    palette: 'diamond',
    heightMap: [
      [3, 1, 0],
      [1, 1, 1],
      [0, 1, 0],
    ],
    hint: 'Đếm từng tầng: Tầng đáy có 5 khối, Tầng 2 có 1 khối, Tầng 3 có 1 khối.',
  },
  {
    id: 'c3d-3',
    title: 'Pháo Đài Khối Vàng',
    palette: 'gold',
    heightMap: [
      [2, 2, 1],
      [2, 1, 1],
      [1, 0, 0],
    ],
    hint: 'Cẩn thận 3 cột cao 2 tầng ở phía sau — mỗi cột đó có 1 khối bị che ở tầng 1!',
  },
  {
    id: 'c3d-4',
    title: 'Kim Tự Tháp Bậc Thang',
    palette: 'amethyst',
    heightMap: [
      [3, 2, 1],
      [2, 1, 0],
      [1, 0, 0],
    ],
    hint: 'Tầng 1 có 6 khối, Tầng 2 có 3 khối, Tầng 3 có 1 khối → cộng 3 tầng lại!',
  },
  {
    id: 'c3d-5',
    title: 'Cổng Không Gian Minecraft',
    palette: 'diamond',
    heightMap: [
      [3, 2, 3],
      [1, 0, 1],
      [1, 1, 1],
    ],
    hint: 'Hàng sau gồm 3 cột cao (3 + 2 + 3 = 8 khối). Hàng giữa có 2 khối, hàng trước có 3 khối!',
  },
  {
    id: 'c3d-6',
    title: 'Đài Quan Sát Vũ Trụ',
    palette: 'grass',
    heightMap: [
      [3, 2, 2],
      [2, 2, 1],
      [1, 1, 0],
    ],
    hint: 'Bật chế độ "X-Ray Tách Tầng" để nhìn rõ số khối từng cột nhé!',
  },
  {
    id: 'c3d-7',
    title: 'Tháp Pha Lê 4 Tầng',
    palette: 'amethyst',
    heightMap: [
      [4, 2, 1],
      [2, 2, 1],
      [1, 1, 1],
    ],
    hint: 'Tầng 1 (đáy) lấp kín 3×3 = 9 khối! Sau đó cộng thêm các khối nhô lên ở Tầng 2, 3, 4.',
  },
  {
    id: 'c3d-8',
    title: 'Thành Trì Siêu Nhân',
    palette: 'gold',
    heightMap: [
      [3, 3, 2],
      [3, 1, 2],
      [2, 1, 1],
    ],
    hint: 'Tầng đáy đầy đủ 3×3 = 9 khối, Tầng 2 có 6 khối, Tầng 3 có 3 khối!',
  },
];

export function countCube3DTotal(heightMap: number[][]): number {
  return heightMap.reduce((sum, row) => sum + row.reduce((s, h) => s + h, 0), 0);
}

export function getCube3DLayers(heightMap: number[][]): number[] {
  const maxH = Math.max(0, ...heightMap.flat());
  const layers: number[] = [];
  for (let level = 1; level <= maxH; level++) {
    let cnt = 0;
    for (const row of heightMap) {
      for (const h of row) {
        if (h >= level) cnt++;
      }
    }
    layers.push(cnt);
  }
  return layers;
}

// ============================================================================
// 6. GRADE 3: VISUAL ALGEBRA SCALES (CÂN ĐẠI SỐ HÌNH ẢNH • KANGAROO / TIMO)
// ============================================================================
export interface AlgebraClue {
  left: string[];       // emoji tokens or operators e.g. ['🚀', '+', '🚀']
  rightText: string;    // e.g. '16' or '🔋 + 🔋 + 🔋'
}

export interface VisualAlgebraPuzzle {
  id: string;
  title: string;
  clues: AlgebraClue[];
  questionPrompt: string;
  targetEmoji: string;
  answer: number;
  steps: string[]; // progressive hints!
  explanation: string;
}

export const VISUAL_ALGEBRA_PUZZLES: VisualAlgebraPuzzle[] = [
  {
    id: 'alg-1',
    title: 'Năng Lượng Tên Lửa',
    clues: [
      { left: ['🚀', '+', '🚀'], rightText: '16' },
      { left: ['🚀', '+', '🛸'], rightText: '13' },
    ],
    questionPrompt: 'Hỏi chiếc Đĩa Bay 🛸 bằng bao nhiêu?',
    targetEmoji: '🛸',
    answer: 5,
    steps: [
      'Bước 1: Hai tên lửa giống nhau cộng lại bằng 16 → 🚀 = 16 : 2 = 8.',
      'Bước 2: Thay 🚀 = 8 vào dòng 2: 8 + 🛸 = 13 → 🛸 = 13 - 8 = 5.',
    ],
    explanation: '🚀 = 8 nên 🛸 = 13 - 8 = 5!',
  },
  {
    id: 'alg-2',
    title: 'Kho Báu Kim Cương',
    clues: [
      { left: ['💎', '+', '💎', '+', '💎'], rightText: '27' },
      { left: ['💎', '×', '⭐'], rightText: '36' },
    ],
    questionPrompt: 'Hỏi Ngôi Sao ⭐ bằng bao nhiêu?',
    targetEmoji: '⭐',
    answer: 4,
    steps: [
      'Bước 1: Ba viên kim cương giống nhau có tổng 27 → 💎 = 27 : 3 = 9.',
      'Bước 2: Thay 💎 = 9 vào dòng 2: 9 × ⭐ = 36 → ⭐ = 36 : 9 = 4.',
    ],
    explanation: '💎 = 9 nên ⭐ = 36 : 9 = 4!',
  },
  {
    id: 'alg-3',
    title: 'Đội Quân Robot',
    clues: [
      { left: ['🤖', '+', '🤖'], rightText: '20' },
      { left: ['🤖', '-', '🔋'], rightText: '6' },
      { left: ['🔋', '×', '⚡'], rightText: '24' },
    ],
    questionPrompt: 'Hỏi Tia Sét ⚡ bằng bao nhiêu?',
    targetEmoji: '⚡',
    answer: 6,
    steps: [
      'Bước 1: 🤖 + 🤖 = 20 → 🤖 = 10.',
      'Bước 2: 10 - 🔋 = 6 → 🔋 = 4.',
      'Bước 3: 4 × ⚡ = 24 → ⚡ = 24 : 4 = 6.',
    ],
    explanation: '🤖 = 10 → 🔋 = 4 → ⚡ = 24 : 4 = 6!',
  },
  {
    id: 'alg-4',
    title: 'Cân Thăng Bằng Khối Vuông',
    clues: [
      { left: ['🧱'], rightText: '🟦 + 🟦 + 🟦' },
      { left: ['🧱', '+', '🟦'], rightText: '28' },
    ],
    questionPrompt: 'Hỏi một khối xanh 🟦 nặng bao nhiêu kg?',
    targetEmoji: '🟦',
    answer: 7,
    steps: [
      'Bước 1: Vì 1 khối 🧱 nặng bằng 3 khối 🟦, ta thay 🧱 ở dòng 2 bằng 3 khối 🟦.',
      'Bước 2: Khi đó dòng 2 trở thành 4 khối 🟦 = 28 → 🟦 = 28 : 4 = 7!',
    ],
    explanation: 'Thay 🧱 = 3 × 🟦 vào dòng 2 → 4 × 🟦 = 28 → 🟦 = 7 kg!',
  },
  {
    id: 'alg-5',
    title: 'Mật Mã Hành Tinh',
    clues: [
      { left: ['🪐', '×', '🪐'], rightText: '49' },
      { left: ['🪐', '+', '☄️', '+', '☄️'], rightText: '19' },
    ],
    questionPrompt: 'Hỏi Sao Chổi ☄️ bằng bao nhiêu?',
    targetEmoji: '☄️',
    answer: 6,
    steps: [
      'Bước 1: Số nào nhân với chính nó bằng 49? Đó là 7 × 7 = 49 → 🪐 = 7.',
      'Bước 2: 7 + ☄️ + ☄️ = 19 → ☄️ + ☄️ = 12 → ☄️ = 6.',
    ],
    explanation: '🪐 = 7 nên 2 × ☄️ = 19 - 7 = 12 → ☄️ = 6!',
  },
  {
    id: 'alg-6',
    title: 'Bí Ẩn Phi Hành Gia',
    clues: [
      { left: ['🧑‍🚀', '+', '🛰️'], rightText: '15' },
      { left: ['🧑‍🚀', '+', '🛰️', '+', '🛰️'], rightText: '21' },
    ],
    questionPrompt: 'Hỏi Phi Hành Gia 🧑‍🚀 bằng bao nhiêu?',
    targetEmoji: '🧑‍🚀',
    answer: 9,
    steps: [
      'Bước 1: So sánh hai dòng — dòng 2 có nhiều hơn dòng 1 đúng 1 vệ tinh 🛰️.',
      'Bước 2: Vậy 🛰️ = 21 - 15 = 6. Thay lại dòng 1: 🧑‍🚀 = 15 - 6 = 9!',
    ],
    explanation: '🛰️ = 21 - 15 = 6 → 🧑‍🚀 = 15 - 6 = 9!',
  },
  {
    id: 'alg-7',
    title: 'Trạm Nạp Nhiên Liệu',
    clues: [
      { left: ['⚡', '+', '⚡', '+', '⚡'], rightText: '24' },
      { left: ['⚡', '+', '🛡️'], rightText: '17' },
      { left: ['🛡️', '×', '🛡️'], rightText: '?' },
    ],
    questionPrompt: 'Hỏi tích 🛡️ × 🛡️ bằng bao nhiêu?',
    targetEmoji: '🛡️×🛡️',
    answer: 81,
    steps: [
      'Bước 1: ⚡ = 24 : 3 = 8.',
      'Bước 2: 8 + 🛡️ = 17 → 🛡️ = 9.',
      'Bước 3: 🛡️ × 🛡️ = 9 × 9 = 81!',
    ],
    explanation: '⚡ = 8 → 🛡️ = 9 → 9 × 9 = 81!',
  },
  {
    id: 'alg-8',
    title: 'Cân Kép Đỉnh Cao TIMO',
    clues: [
      { left: ['🐉'], rightText: '🦊 + 🦊' },
      { left: ['🦊'], rightText: '🐥 + 🐥 + 🐥' },
      { left: ['🐉'], rightText: '30' },
    ],
    questionPrompt: 'Hỏi chú Gà Con 🐥 bằng bao nhiêu?',
    targetEmoji: '🐥',
    answer: 5,
    steps: [
      'Bước 1: 🐉 = 30 mà 🐉 = 2 × 🦊 → 🦊 = 30 : 2 = 15.',
      'Bước 2: 🦊 = 15 mà 🦊 = 3 × 🐥 → 🐥 = 15 : 3 = 5!',
    ],
    explanation: '🐉 = 30 → 🦊 = 15 → 🐥 = 15 : 3 = 5!',
  },
];

// ============================================================================
// 7. GRADE 3: SINGAPORE BAR MODEL (SƠ ĐỒ ĐOẠN THẲNG SINGAPORE)
// ============================================================================
export interface BarRow {
  label: string;
  emoji: string;
  segments: number;          // number of equal unit boxes (for ratio problems)
  extraLabel?: string;       // optional "+ 8" extra segment
  color: string;
  valueLabel?: string;       // e.g. "24 viên" or "?"
}

export interface BarModelPuzzle {
  id: string;
  typeTag: string;
  problem: string;
  bars: BarRow[];
  totalBracket?: string;     // e.g. "Tổng = 45 viên"
  unitQuestion: string;
  answer: number;
  unitSuffix: string;
  steps: string[];
  explanation: string;
}

export const BAR_MODEL_PUZZLES: BarModelPuzzle[] = [
  {
    id: 'bm-1',
    typeTag: 'Gấp số lần & Tổng',
    problem: 'Minh có 12 viên bi. Số bi của Hùng gấp 3 lần số bi của Minh. Hỏi CẢ HAI bạn có tất cả bao nhiêu viên bi?',
    bars: [
      { label: 'Minh', emoji: '🔵', segments: 1, color: '#38bdf8', valueLabel: '12' },
      { label: 'Hùng', emoji: '🟠', segments: 3, color: '#f59e0b', valueLabel: '?' },
    ],
    totalBracket: 'Tổng = ? viên bi',
    unitQuestion: 'Nhập tổng số bi của cả hai bạn:',
    answer: 48,
    unitSuffix: 'viên bi',
    steps: [
      'Nhìn sơ đồ: Minh có 1 phần (= 12), Hùng có 3 phần bằng nhau.',
      'Tổng số phần của cả hai bạn là: 1 + 3 = 4 phần.',
      'Tổng số bi = 12 × 4 = 48 viên bi!',
    ],
    explanation: 'Hùng có 12 × 3 = 36 viên bi. Cả hai bạn có 12 + 36 = 48 viên bi!',
  },
  {
    id: 'bm-2',
    typeTag: 'Tổng – Tỉ cơ bản',
    problem: 'Hai rổ có tất cả 36 quả cam. Số cam rổ To gấp 2 lần số cam rổ Nhỏ. Hỏi rổ Nhỏ có bao nhiêu quả cam?',
    bars: [
      { label: 'Rổ Nhỏ', emoji: '🍊', segments: 1, color: '#22c55e', valueLabel: '?' },
      { label: 'Rổ To', emoji: '🧺', segments: 2, color: '#f97316', valueLabel: '2 phần' },
    ],
    totalBracket: 'Tổng = 36 quả',
    unitQuestion: 'Nhập số quả cam ở Rổ Nhỏ:',
    answer: 12,
    unitSuffix: 'quả',
    steps: [
      'Nhìn sơ đồ: Rổ Nhỏ có 1 phần, Rổ To có 2 phần.',
      'Tổng cộng có 1 + 2 = 3 phần bằng nhau ứng với 36 quả.',
      'Giá trị 1 phần (Rổ Nhỏ) = 36 : 3 = 12 quả!',
    ],
    explanation: 'Tổng số phần là 1 + 2 = 3 phần. Rổ Nhỏ có 36 : 3 = 12 quả cam!',
  },
  {
    id: 'bm-3',
    typeTag: 'Hiệu – Tỉ trực quan',
    problem: 'Số thẻ Siêu Nhân của Nam gấp 4 lần số thẻ của An. Nam có nhiều hơn An 27 thẻ. Hỏi An có bao nhiêu thẻ?',
    bars: [
      { label: 'An', emoji: '🃏', segments: 1, color: '#a855f7', valueLabel: '?' },
      { label: 'Nam', emoji: '⚡', segments: 4, color: '#3b82f6', extraLabel: 'Hơn 27 thẻ (3 phần)' },
    ],
    unitQuestion: 'Nhập số thẻ của bạn An:',
    answer: 9,
    unitSuffix: 'thẻ',
    steps: [
      'Nhìn sơ đồ: Nam (4 phần) dài hơn An (1 phần) đúng 4 - 1 = 3 phần.',
      '3 phần nhô ra đó chính là 27 thẻ.',
      'Vậy 1 phần (số thẻ của An) = 27 : 3 = 9 thẻ!',
    ],
    explanation: 'Hiệu số phần là 4 - 1 = 3 phần ứng với 27 thẻ. An có 27 : 3 = 9 thẻ!',
  },
  {
    id: 'bm-4',
    typeTag: 'Tổng – Hiệu (Singapore Model)',
    problem: 'Hai anh em sưu tầm được 30 khối Lego. Anh có nhiều hơn em 6 khối. Hỏi em có bao nhiêu khối Lego?',
    bars: [
      { label: 'Em', emoji: '🧩', segments: 1, color: '#ec4899', valueLabel: '?' },
      { label: 'Anh', emoji: '🧱', segments: 1, extraLabel: '+ 6 khối', color: '#06b6d4' },
    ],
    totalBracket: 'Tổng = 30 khối',
    unitQuestion: 'Nhập số khối Lego của em:',
    answer: 12,
    unitSuffix: 'khối',
    steps: [
      'Nếu tạm cất phần "+ 6 khối" nhô ra của anh đi, tổng còn lại: 30 - 6 = 24 khối.',
      '24 khối đó chia đều thành 2 đoạn bằng nhau của em và anh.',
      'Vậy em có: 24 : 2 = 12 khối!',
    ],
    explanation: 'Bớt phần hơn 6 khối: 30 - 6 = 24 khối. Em có 24 : 2 = 12 khối Lego!',
  },
  {
    id: 'bm-5',
    typeTag: 'Rút về đơn vị',
    problem: 'Xếp đều 35 ngôi sao vào 5 hộp như nhau. Hỏi 3 hộp như thế có tất cả bao nhiêu ngôi sao?',
    bars: [
      { label: '5 hộp', emoji: '📦', segments: 5, color: '#eab308', valueLabel: '35 sao' },
      { label: '3 hộp', emoji: '⭐', segments: 3, color: '#10b981', valueLabel: '?' },
    ],
    unitQuestion: 'Nhập số ngôi sao trong 3 hộp:',
    answer: 21,
    unitSuffix: 'ngôi sao',
    steps: [
      'Bước 1 (Rút về 1 ô): Mỗi hộp có 35 : 5 = 7 ngôi sao.',
      'Bước 2: 3 hộp có 7 × 3 = 21 ngôi sao!',
    ],
    explanation: '1 hộp có 35 : 5 = 7 sao → 3 hộp có 7 × 3 = 21 ngôi sao!',
  },
  {
    id: 'bm-6',
    typeTag: 'Gấp nhiều lần + Thêm',
    problem: 'Ngăn trên có 14 quyển sách. Ngăn dưới có gấp 2 lần ngăn trên và thêm 5 quyển nữa. Hỏi ngăn dưới có bao nhiêu quyển?',
    bars: [
      { label: 'Ngăn trên', emoji: '📘', segments: 1, color: '#6366f1', valueLabel: '14' },
      { label: 'Ngăn dưới', emoji: '📚', segments: 2, extraLabel: '+ 5', color: '#14b8a6', valueLabel: '?' },
    ],
    unitQuestion: 'Nhập số sách ở ngăn dưới:',
    answer: 33,
    unitSuffix: 'quyển',
    steps: [
      '2 đoạn bằng ngăn trên là: 14 × 2 = 28 quyển.',
      'Cộng thêm đoạn "+ 5": 28 + 5 = 33 quyển!',
    ],
    explanation: 'Ngăn dưới có 14 × 2 + 5 = 33 quyển sách!',
  },
  {
    id: 'bm-7',
    typeTag: 'Chuyển cho nhau (Đỉnh cao Lớp 3)',
    problem: 'Lan có 26 sticker, Hoa có 14 sticker. Lan cần tặng Hoa mấy sticker để hai bạn có số sticker BẰNG NHAU?',
    bars: [
      { label: 'Lan', emoji: '🌸', segments: 2, extraLabel: '26', color: '#f43f5e' },
      { label: 'Hoa', emoji: '🌼', segments: 1, extraLabel: '14', color: '#22c55e' },
    ],
    unitQuestion: 'Nhập số sticker Lan cần tặng Hoa:',
    answer: 6,
    unitSuffix: 'sticker',
    steps: [
      'Lan nhiều hơn Hoa số sticker là: 26 - 14 = 12 sticker.',
      'Để bằng nhau, Lan chỉ cần chia đôi phần hơn đó (12 : 2 = 6) tặng cho Hoa!',
      'Kiểm tra: Lan còn 26 - 6 = 20, Hoa có 14 + 6 = 20 (bằng nhau!).',
    ],
    explanation: 'Lan hơn Hoa 26 - 14 = 12 sticker → Lan tặng Hoa 12 : 2 = 6 sticker để cả hai cùng có 20!',
  },
];

// ============================================================================
// 8. GRADE 3: NUMBER PYRAMID & 3x3 MAGIC SQUARE (KIM TỰ THÁP & MA PHƯƠNG)
// ============================================================================
export interface PyramidPuzzle {
  id: string;
  kind: 'pyramid' | 'magic3';
  title: string;
  ruleText: string;
  /** For pyramid: rows from top (len 1) to bottom (len 3 or 4). For magic3: 3x3 grid. */
  solution: number[][];
  /** null means editable blank cell */
  initial: (number | null)[][];
  magicSum?: number;
  hint: string;
}

export const PYRAMID_MAGIC_PUZZLES: PyramidPuzzle[] = [
  {
    id: 'pyr-1',
    kind: 'pyramid',
    title: 'Kim Tự Tháp Cộng (Khởi Động)',
    ruleText: 'Quy luật: Mỗi ô phía TRÊN bằng TỔNG 2 ô ngay phía dưới nó!',
    solution: [
      [25],
      [11, 14],
      [5, 6, 8],
    ],
    initial: [
      [null],
      [null, 14],
      [5, 6, 8],
    ],
    hint: 'Tính ô tầng giữa bên trái trước: 5 + 6 = 11. Sau đó cộng hai ô tầng giữa để tìm đỉnh!',
  },
  {
    id: 'pyr-2',
    kind: 'pyramid',
    title: 'Kim Tự Tháp Ngược (Tư Duy Trừ)',
    ruleText: 'Quy luật: Ô phía TRÊN bằng TỔNG 2 ô ngay dưới. Hãy tính ngược để tìm ô trống ở dưới!',
    solution: [
      [40],
      [18, 22],
      [7, 11, 11],
    ],
    initial: [
      [40],
      [18, null],
      [7, null, 11],
    ],
    hint: 'Ở đỉnh: 18 + ? = 40 → ô giữa phải là 22. Ở đáy: 7 + ? = 18 → ô đáy giữa là 11!',
  },
  {
    id: 'mag-1',
    kind: 'magic3',
    title: 'Ma Phương Cổ Đại 3×3 (Tổng = 15)',
    ruleText: 'Mỗi hàng ngang, cột dọc và đường chéo đều có tổng bằng 15!',
    magicSum: 15,
    solution: [
      [8, 1, 6],
      [3, 5, 7],
      [4, 9, 2],
    ],
    initial: [
      [8, null, 6],
      [3, 5, null],
      [4, 9, 2],
    ],
    hint: 'Hàng 1: 8 + ? + 6 = 15 → ô trống là 1. Hàng 2: 3 + 5 + ? = 15 → ô trống là 7!',
  },
  {
    id: 'pyr-3',
    kind: 'pyramid',
    title: 'Kim Tự Tháp 4 Tầng Khổng Lồ',
    ruleText: 'Mỗi ô phía trên bằng tổng 2 ô ngay bên dưới!',
    solution: [
      [48],
      [23, 25],
      [11, 12, 13],
      [5, 6, 6, 7],
    ],
    initial: [
      [null],
      [23, null],
      [11, 12, null],
      [5, 6, 6, 7],
    ],
    hint: 'Đi từ dưới lên: 6 + 7 = 13 → 12 + 13 = 25 → Đỉnh = 23 + 25 = 48!',
  },
  {
    id: 'mag-2',
    kind: 'magic3',
    title: 'Ma Phương Vũ Trụ 3×3 (Tổng = 24)',
    ruleText: 'Mỗi hàng ngang, cột dọc và đường chéo đều có tổng bằng 24!',
    magicSum: 24,
    solution: [
      [11, 4, 9],
      [6, 8, 10],
      [7, 12, 5],
    ],
    initial: [
      [11, 4, null],
      [null, 8, 10],
      [7, null, 5],
    ],
    hint: 'Hàng 1: 24 - 11 - 4 = 9. Hàng 2: 24 - 8 - 10 = 6. Hàng 3: 24 - 7 - 5 = 12!',
  },
  {
    id: 'pyr-4',
    kind: 'pyramid',
    title: 'Thử Thách Đỉnh Kim Tự Tháp',
    ruleText: 'Kết hợp cộng xuôi và trừ ngược để hoàn thành tháp số!',
    solution: [
      [64],
      [29, 35],
      [14, 15, 20],
      [6, 8, 7, 13],
    ],
    initial: [
      [64],
      [null, 35],
      [14, null, 20],
      [6, 8, 7, null],
    ],
    hint: 'Đỉnh: 64 - 35 = 29 → Tầng 3 giữa: 29 - 14 = 15 → Đáy phải: 20 - 7 = 13!',
  },
];


// ============================================================================
// 9. AGE 5 (iMath): "MẤY BẠN ĐANG TRỐN?" — HIDE-AND-SEEK NUMBER BONDS (3..10)
// ============================================================================
export interface HideBoxPuzzle {
  id: string;
  emoji: string;
  friendName: string;
  total: number;
  outside: number;
  hidden: number;
  hint: string;
}

export const HIDE_BOX_PUZZLES: HideBoxPuzzle[] = [
  { id: 'hb-1', emoji: '🐥', friendName: 'chú vịt con', total: 4, outside: 1, hidden: 3, hint: 'Đếm tiếp từ 1 lên đến 4: 2, 3, 4 (3 chú đang trốn)!' },
  { id: 'hb-2', emoji: '🐰', friendName: 'bạn thỏ trắng', total: 5, outside: 2, hidden: 3, hint: '5 gồm 2 ở ngoài và mấy ở trong hộp nhỉ? 2 + 3 = 5!' },
  { id: 'hb-3', emoji: '🐱', friendName: 'chú mèo con', total: 6, outside: 4, hidden: 2, hint: 'Đếm thêm từ 4 lên 6: 5, 6 (2 chú mèo đang trốn)!' },
  { id: 'hb-4', emoji: '🦋', friendName: 'chú bướm xinh', total: 7, outside: 3, hidden: 4, hint: 'Đếm tiếp từ 3 đến 7: 4, 5, 6, 7 (4 chú bướm)!' },
  { id: 'hb-5', emoji: '🍓', friendName: 'quả dâu tây', total: 8, outside: 5, hidden: 3, hint: 'Có 5 quả bên ngoài, thêm 3 quả nữa thành 8 quả!' },
  { id: 'hb-6', emoji: '⭐', friendName: 'ngôi sao vàng', total: 9, outside: 4, hidden: 5, hint: 'Đếm tiếp từ 4 lên 9: 5, 6, 7, 8, 9 (5 ngôi sao)!' },
  { id: 'hb-7', emoji: '🧁', friendName: 'chiếc bánh kem', total: 10, outside: 6, hidden: 4, hint: 'Bạn thân của 6 làm tròn 10 là số 4 (6 + 4 = 10)!' },
  { id: 'hb-8', emoji: '🐻', friendName: 'chú gấu bông', total: 10, outside: 3, hidden: 7, hint: 'Bạn thân của 3 làm tròn 10 là số 7 (3 + 7 = 10)!' },
];

// ============================================================================
// 10. AGE 5 (iMath): "NGÔI NHÀ SỐ" — NUMBER HOUSES (4..10)
// ============================================================================
export interface NumberHousePuzzle {
  id: string;
  whole: number;
  roofEmoji: string;
  roofColor: string;
  /** Each floor has [left, right] where one is null (blank for child to fill) */
  floors: Array<{ left: number | null; right: number | null; answer: number }>;
}

export const NUMBER_HOUSE_PUZZLES: NumberHousePuzzle[] = [
  {
    id: 'nh-4',
    whole: 4,
    roofEmoji: '🌸',
    roofColor: '#ec4899',
    floors: [
      { left: 1, right: null, answer: 3 },
      { left: 2, right: null, answer: 2 },
      { left: null, right: 1, answer: 3 },
    ],
  },
  {
    id: 'nh-5',
    whole: 5,
    roofEmoji: '🍓',
    roofColor: '#f43f5e',
    floors: [
      { left: 1, right: null, answer: 4 },
      { left: 2, right: null, answer: 3 },
      { left: null, right: 2, answer: 3 },
    ],
  },
  {
    id: 'nh-6',
    whole: 6,
    roofEmoji: '🦋',
    roofColor: '#a855f7',
    floors: [
      { left: 2, right: null, answer: 4 },
      { left: 3, right: null, answer: 3 },
      { left: null, right: 1, answer: 5 },
    ],
  },
  {
    id: 'nh-7',
    whole: 7,
    roofEmoji: '⭐',
    roofColor: '#f59e0b',
    floors: [
      { left: 2, right: null, answer: 5 },
      { left: 3, right: null, answer: 4 },
      { left: null, right: 6, answer: 1 },
    ],
  },
  {
    id: 'nh-8',
    whole: 8,
    roofEmoji: '🎀',
    roofColor: '#06b6d4',
    floors: [
      { left: 4, right: null, answer: 4 },
      { left: 5, right: null, answer: 3 },
      { left: null, right: 2, answer: 6 },
    ],
  },
  {
    id: 'nh-10',
    whole: 10,
    roofEmoji: '👑',
    roofColor: '#10b981',
    floors: [
      { left: 5, right: null, answer: 5 },
      { left: 7, right: null, answer: 3 },
      { left: null, right: 4, answer: 6 },
    ],
  },
];

// ============================================================================
// 11. AGE 5 (iMath): SHADOW MATCHING & SPATIAL POSITION (GHÉP BÓNG & VỊ TRÍ)
// ============================================================================
export interface SpatialShadowPuzzle {
  id: string;
  kind: 'shadow' | 'position';
  prompt: string;
  speechText: string;
  // For shadow: target emoji shown as black silhouette
  shadowEmoji?: string;
  // For position: 3-cell horizontal or vertical scene
  sceneLayout?: 'row' | 'col';
  sceneCells?: string[];
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export const SPATIAL_SHADOW_PUZZLES: SpatialShadowPuzzle[] = [
  {
    id: 'sp-1',
    kind: 'shadow',
    prompt: 'Bóng đen bí ẩn này là của bạn nào nhỉ?',
    speechText: 'Con nhìn thật tinh xem bóng đen bí ẩn này là của bạn nào nhé!',
    shadowEmoji: '🦋',
    options: ['🦋 Con bướm', '🍎 Quả táo', '🚗 Ô tô', '⭐ Ngôi sao'],
    correctIndex: 0,
    hint: 'Nhìn đôi cánh xinh xắn dang rộng hai bên kìa!',
    explanation: 'Đúng rồi! Đó chính là bóng của bạn 🦋 Con bướm!',
  },
  {
    id: 'sp-2',
    kind: 'position',
    prompt: 'Con Mèo 🐱 đang đứng ở BÊN TRÁI hay BÊN PHẢI hộp quà 🎁?',
    speechText: 'Con nhìn hình xem bạn Mèo đang đứng ở bên trái hay bên phải hộp quà nhé!',
    sceneLayout: 'row',
    sceneCells: ['🐱', '🎁', ''],
    options: ['⬅️ Bên trái hộp quà', '➡️ Bên phải hộp quà', '⬆️ Ở trên hộp quà'],
    correctIndex: 0,
    hint: 'Đưa tay trái của con ra so sánh — bạn Mèo ở cùng phía tay trái!',
    explanation: 'Chuẩn luôn! Bạn Mèo 🐱 đứng ở BÊN TRÁI hộp quà 🎁!',
  },
  {
    id: 'sp-3',
    kind: 'shadow',
    prompt: 'Tìm hình khớp y hệt với chiếc bóng đen này nhé!',
    speechText: 'Con tìm hình khớp y hệt với chiếc bóng đen trên màn hình nhé!',
    shadowEmoji: '🐘',
    options: ['🐘 Con voi', '🐰 Con thỏ', '🐦 Con chim', '🐟 Con cá'],
    correctIndex: 0,
    hint: 'Bạn này có chiếc vòi dài và đôi tai to thật to!',
    explanation: 'Chính xác! Đó là chiếc bóng của chú 🐘 Con voi!',
  },
  {
    id: 'sp-4',
    kind: 'position',
    prompt: 'Bạn nào đang đứng Ở GIỮA?',
    speechText: 'Trong ba hình hàng ngang, bạn nào đang đứng ở giữa nhỉ?',
    sceneLayout: 'row',
    sceneCells: ['🐶', '🐰', '🐱'],
    options: ['🐰 Bạn Thỏ', '🐶 Bạn Chó', '🐱 Bạn Mèo'],
    correctIndex: 0,
    hint: 'Ở giữa là vị trí nằm kẹp giữa bạn Chó và bạn Mèo!',
    explanation: 'Giỏi lắm! Bạn 🐰 Thỏ đang đứng ngay Ở GIỮA!',
  },
  {
    id: 'sp-5',
    kind: 'position',
    prompt: 'Ngôi sao ⭐ đang nằm Ở TRÊN hay Ở DƯỚI đám mây ☁️?',
    speechText: 'Ngôi sao đang nằm ở trên hay ở dưới đám mây nhỉ?',
    sceneLayout: 'col',
    sceneCells: ['⭐', '☁️'],
    options: ['⬆️ Ở trên đám mây', '⬇️ Ở dưới đám mây', '⬅️ Bên trái đám mây'],
    correctIndex: 0,
    hint: 'Ngôi sao nằm ở phía cao hơn đám mây!',
    explanation: 'Đúng rồi! Ngôi sao ⭐ ở PHÍA TRÊN đám mây ☁️!',
  },
  {
    id: 'sp-6',
    kind: 'shadow',
    prompt: 'Chiếc bóng bí ẩn này thuộc về đồ vật nào?',
    speechText: 'Chiếc bóng đen bí ẩn này thuộc về đồ vật nào nhỉ?',
    shadowEmoji: '👑',
    options: ['👑 Vương miện', '🎈 Bóng bay', '🍌 Quả chuối', '🚲 Xe đạp'],
    correctIndex: 0,
    hint: 'Có ba chóp nhọn xinh xắn đội trên đầu Công Chúa đấy!',
    explanation: 'Tuyệt vời! Đó là chiếc 👑 Vương miện công chúa!',
  },
  {
    id: 'sp-7',
    kind: 'position',
    prompt: 'Quả dâu tây 🍓 đang ở BÊN PHẢI hay BÊN TRÁI chiếc bánh 🎂?',
    speechText: 'Quả dâu tây đang ở bên phải hay bên trái chiếc bánh kem nhé!',
    sceneLayout: 'row',
    sceneCells: ['', '🎂', '🍓'],
    options: ['➡️ Bên phải chiếc bánh', '⬅️ Bên trái chiếc bánh', '⬇️ Ở dưới chiếc bánh'],
    correctIndex: 0,
    hint: 'Quả dâu nằm về phía tay phải (tay cầm bút của đa số các bạn)!',
    explanation: 'Chính xác! Quả dâu tây 🍓 nằm ở BÊN PHẢI chiếc bánh 🎂!',
  },
  {
    id: 'sp-8',
    kind: 'shadow',
    prompt: 'Tinh mắt tìm đúng bạn ứng với chiếc bóng đen này nào!',
    speechText: 'Tinh mắt tìm đúng bạn ứng với chiếc bóng đen này nào!',
    shadowEmoji: '🐢',
    options: ['🐢 Con rùa', '🦒 Hươu cao cổ', '🍌 Quả chuối', '🌸 Bông hoa'],
    correctIndex: 0,
    hint: 'Bạn này có chiếc mai tròn cong trên lưng và 4 chân nhỏ xíu!',
    explanation: 'Siêu tinh mắt! Đó là bóng của bạn 🐢 Con rùa!',
  },
];
