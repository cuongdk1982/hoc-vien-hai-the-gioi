import { AgeTrack } from '../types';

// ============================================================================
// GROUP 1: ROBOT CODING, MENTAL SIMULATION & DEBUGGING (DOK 3)
// ============================================================================
export type RobotDir = 'up' | 'down' | 'left' | 'right';

export interface RobotCommand {
  dir: RobotDir;
  steps: number;
}

export interface GridPos {
  r: number;
  c: number;
}

export interface RobotLevel {
  id: string;
  track: AgeTrack;
  mode: 'program' | 'predict' | 'debug';
  badgeVi: string;
  titleVi: string;
  instructionVi: string;
  gridSize: number; // 4 for age6, 5 for grade3
  start: GridPos;
  goal: GridPos;
  rocks: GridPos[];
  stars: GridPos[]; // optional bonus items along the way
  maxCommands: number;
  // For 'program': reference solution for audit & hint
  solutionCommands: RobotCommand[];
  // For 'predict': given commands -> child clicks expectedStop tile
  givenCommands?: RobotCommand[];
  expectedStop?: GridPos;
  // For 'debug': buggyCommands -> child fixes into valid path reaching goal
  buggyCommands?: RobotCommand[];
  parentQuestionVi: string;
}

export const DIR_META: Record<RobotDir, { arrow: string; labelVi: string; dr: number; dc: number }> = {
  up: { arrow: '⬆️', labelVi: 'Lên', dr: -1, dc: 0 },
  down: { arrow: '⬇️', labelVi: 'Xuống', dr: 1, dc: 0 },
  left: { arrow: '⬅️', labelVi: 'Trái', dr: 0, dc: -1 },
  right: { arrow: '➡️', labelVi: 'Phải', dr: 0, dc: 1 },
};

export function simulateRobot(
  gridSize: number,
  start: GridPos,
  rocks: GridPos[],
  commands: RobotCommand[]
): { path: GridPos[]; hitRock: boolean; outOfBounds: boolean; finalPos: GridPos } {
  const path: GridPos[] = [{ ...start }];
  let cur = { ...start };
  let hitRock = false;
  let outOfBounds = false;

  for (const cmd of commands) {
    const { dr, dc } = DIR_META[cmd.dir];
    for (let s = 0; s < cmd.steps; s++) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (nr < 0 || nr >= gridSize || nc < 0 || nc >= gridSize) {
        outOfBounds = true;
        return { path, hitRock, outOfBounds, finalPos: cur };
      }
      if (rocks.some((rk) => rk.r === nr && rk.c === nc)) {
        hitRock = true;
        return { path, hitRock, outOfBounds, finalPos: cur };
      }
      cur = { r: nr, c: nc };
      path.push({ ...cur });
    }
  }
  return { path, hitRock, outOfBounds, finalPos: cur };
}

export const ROBOT_LEVELS: RobotLevel[] = [
  // === 5 YO (age6) — 4×4 GRID (6 levels: Program -> Obstacles -> Predict -> Debug) ===
  {
    id: 'rb5-1',
    track: 'age6',
    mode: 'program',
    badgeVi: '🌱 Lệnh cơ bản',
    titleVi: 'Bước đầu cho Robot đi thẳng',
    instructionVi: 'Chọn Hướng đi + Số ô để đưa Robot tới Cục Pin 🔋 nhé!',
    gridSize: 4,
    start: { r: 0, c: 1 },
    goal: { r: 2, c: 1 },
    rocks: [],
    stars: [],
    maxCommands: 2,
    solutionCommands: [{ dir: 'down', steps: 2 }],
    parentQuestionVi: 'Con đã đếm mấy ô từ Robot tới cục pin để chọn số bước vậy?',
  },
  {
    id: 'rb5-2',
    track: 'age6',
    mode: 'program',
    badgeVi: '🌿 Nối 2 lệnh',
    titleVi: 'Rẽ góc nhặt Ngôi Sao',
    instructionVi: 'Nối 2 lệnh để Robot đi sang phải rồi đi xuống tới Cục Pin 🔋!',
    gridSize: 4,
    start: { r: 0, c: 0 },
    goal: { r: 2, c: 2 },
    rocks: [{ r: 1, c: 0 }],
    stars: [{ r: 0, c: 2 }],
    maxCommands: 3,
    solutionCommands: [
      { dir: 'right', steps: 2 },
      { dir: 'down', steps: 2 },
    ],
    parentQuestionVi: 'Sao con chọn đi sang phải trước mà không đi xuống trước?',
  },
  {
    id: 'rb5-3',
    track: 'age6',
    mode: 'program',
    badgeVi: '🪨 Tránh tảng đá',
    titleVi: 'Vòng qua tảng đá chặn đường',
    instructionVi: 'Cẩn thận tảng đá 🪨! Lập trình đường vòng an toàn tới 🔋 nào!',
    gridSize: 4,
    start: { r: 3, c: 0 },
    goal: { r: 1, c: 2 },
    rocks: [
      { r: 2, c: 0 },
      { r: 2, c: 1 },
    ],
    stars: [{ r: 3, c: 2 }],
    maxCommands: 3,
    solutionCommands: [
      { dir: 'right', steps: 2 },
      { dir: 'up', steps: 2 },
    ],
    parentQuestionVi: 'Nếu Robot đi lên ngay từ đầu thì chuyện gì sẽ xảy ra nhỉ?',
  },
  {
    id: 'rb5-4',
    track: 'age6',
    mode: 'predict',
    badgeVi: '🔮 Đoán ô dừng',
    titleVi: 'Chạy thử trong đầu xem Robot dừng ở đâu!',
    instructionVi: 'Đọc dãy lệnh bên dưới, tưởng tượng Robot đi rồi CHẠM vào ô Robot sẽ dừng lại!',
    gridSize: 4,
    start: { r: 0, c: 0 },
    goal: { r: 2, c: 3 },
    rocks: [{ r: 1, c: 1 }],
    stars: [],
    maxCommands: 2,
    givenCommands: [
      { dir: 'right', steps: 3 },
      { dir: 'down', steps: 2 },
    ],
    expectedStop: { r: 2, c: 3 },
    solutionCommands: [
      { dir: 'right', steps: 3 },
      { dir: 'down', steps: 2 },
    ],
    parentQuestionVi: 'Con đã dùng ngón tay hay tưởng tượng trong đầu để tìm ô dừng vậy?',
  },
  {
    id: 'rb5-5',
    track: 'age6',
    mode: 'debug',
    badgeVi: '🛠️ Thợ sửa lỗi',
    titleVi: 'Sửa 1 lệnh sai cho Robot về đích!',
    instructionVi: 'Dãy lệnh dưới đây bị sai mất 1 bước nên chưa tới 🔋! Bấm vào lệnh sai để sửa lại rồi bấm Chạy nhé!',
    gridSize: 4,
    start: { r: 1, c: 0 },
    goal: { r: 3, c: 3 },
    rocks: [{ r: 2, c: 0 }],
    stars: [{ r: 1, c: 3 }],
    maxCommands: 2,
    buggyCommands: [
      { dir: 'right', steps: 2 }, // wrong! should be 3
      { dir: 'down', steps: 2 },
    ],
    solutionCommands: [
      { dir: 'right', steps: 3 },
      { dir: 'down', steps: 2 },
    ],
    parentQuestionVi: 'Làm sao con phát hiện ra lệnh nào đang bị sai?',
  },
  {
    id: 'rb5-6',
    track: 'age6',
    mode: 'program',
    badgeVi: '👑 Nối 3 lệnh',
    titleVi: 'Hành trình chữ U về Lâu Đài',
    instructionVi: 'Đi vòng chữ U tránh đá để nhặt sao ⭐ và về Cục Pin 🔋!',
    gridSize: 4,
    start: { r: 0, c: 0 },
    goal: { r: 0, c: 3 },
    rocks: [
      { r: 0, c: 1 },
      { r: 1, c: 1 },
    ],
    stars: [{ r: 2, c: 0 }],
    maxCommands: 3,
    solutionCommands: [
      { dir: 'down', steps: 2 },
      { dir: 'right', steps: 3 },
      { dir: 'up', steps: 2 },
    ],
    parentQuestionVi: 'Con có thấy 3 lệnh này ghép thành hình chữ gì không?',
  },

  // === GRADE 3 (grade3) — 5×5 GRID (6 levels: Multi-step, Obstacles, Predict, Debug) ===
  {
    id: 'rb3-1',
    track: 'grade3',
    mode: 'program',
    badgeVi: '🚀 Tránh thiên thạch',
    titleVi: 'Lách qua vành đai đá 5×5',
    instructionVi: 'Lập trình đường đi tránh các tảng đá 🪨 để nạp pin 🔋 cho tàu vũ trụ!',
    gridSize: 5,
    start: { r: 0, c: 0 },
    goal: { r: 4, c: 3 },
    rocks: [
      { r: 1, c: 0 },
      { r: 1, c: 1 },
      { r: 2, c: 3 },
    ],
    stars: [{ r: 0, c: 4 }],
    maxCommands: 4,
    solutionCommands: [
      { dir: 'right', steps: 4 },
      { dir: 'down', steps: 4 },
      { dir: 'left', steps: 1 },
    ],
    parentQuestionVi: 'Con có tìm được đường nào ngắn hơn nữa không?',
  },
  {
    id: 'rb3-2',
    track: 'grade3',
    mode: 'program',
    badgeVi: '⭐ Nhặt đủ 2 sao',
    titleVi: 'Sứ mệnh gom đủ 2 Ngôi Sao năng lượng',
    instructionVi: 'Lập trình dãy lệnh (tối đa 4 lệnh) để đi qua CẢ 2 ngôi sao ⭐ rồi tới 🔋!',
    gridSize: 5,
    start: { r: 4, c: 0 },
    goal: { r: 0, c: 4 },
    rocks: [
      { r: 2, c: 2 },
      { r: 3, c: 1 },
    ],
    stars: [
      { r: 4, c: 4 },
      { r: 2, c: 4 },
    ],
    maxCommands: 4,
    solutionCommands: [
      { dir: 'right', steps: 4 },
      { dir: 'up', steps: 4 },
    ],
    parentQuestionVi: 'Vì sao chỉ cần 2 lệnh là gom được cả 2 ngôi sao?',
  },
  {
    id: 'rb3-3',
    track: 'grade3',
    mode: 'predict',
    badgeVi: '🔮 Mô phỏng trong đầu',
    titleVi: 'Đoán chính xác tọa độ dừng sau 3 lệnh',
    instructionVi: 'Đọc kỹ dãy 3 lệnh bên dưới, tính nhẩm tọa độ rồi CHẠM đúng ô Robot dừng lại!',
    gridSize: 5,
    start: { r: 4, c: 1 },
    goal: { r: 1, c: 2 },
    rocks: [{ r: 2, c: 2 }],
    stars: [],
    maxCommands: 3,
    givenCommands: [
      { dir: 'right', steps: 3 },
      { dir: 'up', steps: 3 },
      { dir: 'left', steps: 2 },
    ],
    expectedStop: { r: 1, c: 2 },
    solutionCommands: [
      { dir: 'right', steps: 3 },
      { dir: 'up', steps: 3 },
      { dir: 'left', steps: 2 },
    ],
    parentQuestionVi: 'Sang phải 3 rồi sang trái 2 thực chất giống như dịch sang phải mấy ô?',
  },
  {
    id: 'rb3-4',
    track: 'grade3',
    mode: 'debug',
    badgeVi: '🛠️ Debugging • Lỗi hướng',
    titleVi: 'Bắt lỗi rẽ nhầm hướng trong dãy lệnh',
    instructionVi: 'Chương trình có 1 lệnh bị ngược hướng khiến Robot không tới được 🔋! Hãy bấm sửa lệnh lỗi và chạy thử!',
    gridSize: 5,
    start: { r: 0, c: 2 },
    goal: { r: 3, c: 0 },
    rocks: [
      { r: 1, c: 1 },
      { r: 2, c: 1 },
    ],
    stars: [{ r: 3, c: 2 }],
    maxCommands: 3,
    buggyCommands: [
      { dir: 'down', steps: 3 },
      { dir: 'right', steps: 2 }, // BUG: should be left 2
    ],
    solutionCommands: [
      { dir: 'down', steps: 3 },
      { dir: 'left', steps: 2 },
    ],
    parentQuestionVi: 'Khi sửa lỗi lập trình (debugging), con thử chạy xem sai ở đâu trước hay đọc lệnh trước?',
  },
  {
    id: 'rb3-5',
    track: 'grade3',
    mode: 'debug',
    badgeVi: '🛠️ Debugging • Lỗi số bước',
    titleVi: 'Sửa lỗi đâm vào thiên thạch!',
    instructionVi: 'Dãy 3 lệnh này bị thừa bước nên đâm vào đá 🪨! Tìm đúng lệnh sai và chỉnh lại số bước nhé!',
    gridSize: 5,
    start: { r: 0, c: 0 },
    goal: { r: 4, c: 4 },
    rocks: [
      { r: 0, c: 3 },
      { r: 3, c: 2 },
    ],
    stars: [{ r: 2, c: 2 }],
    maxCommands: 3,
    buggyCommands: [
      { dir: 'right', steps: 3 }, // BUG: hits rock at (0,3)! Should be right 2
      { dir: 'down', steps: 2 },
      { dir: 'right', steps: 2 },
      { dir: 'down', steps: 2 },
    ],
    solutionCommands: [
      { dir: 'right', steps: 2 },
      { dir: 'down', steps: 2 },
      { dir: 'right', steps: 2 },
      { dir: 'down', steps: 2 },
    ],
    parentQuestionVi: 'Ô nào có đá chặn nên con biết phải giảm từ 3 bước xuống 2 bước?',
  },
  {
    id: 'rb3-6',
    track: 'grade3',
    mode: 'program',
    badgeVi: '👑 Mê cung Zig-Zag',
    titleVi: 'Chinh phục mê cung 4 lệnh tối ưu',
    instructionVi: 'Tìm đường xuyên mê cung đá 5×5 bằng tối đa 4 lệnh để về Cục Pin 🔋!',
    gridSize: 5,
    start: { r: 0, c: 0 },
    goal: { r: 4, c: 0 },
    rocks: [
      { r: 1, c: 0 },
      { r: 1, c: 1 },
      { r: 1, c: 2 },
      { r: 3, c: 2 },
      { r: 3, c: 3 },
      { r: 3, c: 4 },
    ],
    stars: [{ r: 2, c: 3 }],
    maxCommands: 5,
    solutionCommands: [
      { dir: 'right', steps: 3 },
      { dir: 'down', steps: 2 },
      { dir: 'left', steps: 3 },
      { dir: 'down', steps: 2 },
    ],
    parentQuestionVi: 'Con đã chia đường dài này thành mấy chặng nhỏ để không bị rối?',
  },
];

// ============================================================================
// GROUP 2A: SCIENCE BALANCE SCALE ("NHỎ MÀ NẶNG" — PIAGET CONSERVATION)
// ============================================================================
export interface BalanceItem {
  id: string;
  nameVi: string;
  emoji: string;
  weight: number; // real physical weight
  sizeScale: number; // visual size multiplier (to create "small but heavy" traps!)
}

export interface ScienceBalanceLevel {
  id: string;
  track: AgeTrack;
  badgeVi: string;
  titleVi: string;
  itemA: BalanceItem;
  itemB: BalanceItem;
  factVi: string;
  parentQuestionVi: string;
}

export const SCIENCE_BALANCE_LEVELS: ScienceBalanceLevel[] = [
  // 5yo (5 levels)
  {
    id: 'sb5-1',
    track: 'age6',
    badgeVi: '🍉 So sánh quen thuộc',
    titleVi: 'Dưa hấu hay Dâu tây nặng hơn?',
    itemA: { id: 'watermelon', nameVi: 'Dưa hấu', emoji: '🍉', weight: 3000, sizeScale: 1.3 },
    itemB: { id: 'strawberry', nameVi: 'Dâu tây', emoji: '🍓', weight: 25, sizeScale: 0.85 },
    factVi: 'Quả dưa hấu rất nhiều nước và nặng hơn quả dâu tây nhiều lần!',
    parentQuestionVi: 'Khi vật nặng hơn đặt lên đĩa cân, đĩa cân bên đó đi xuống hay đi lên?',
  },
  {
    id: 'sb5-2',
    track: 'age6',
    badgeVi: '🪨 Bẫy trực quan: Nhỏ mà nặng!',
    titleVi: 'Hòn đá nhỏ hay Quả bóng bay to nặng hơn?',
    itemA: { id: 'balloon', nameVi: 'Bóng bay to', emoji: '🎈', weight: 5, sizeScale: 1.45 },
    itemB: { id: 'rock', nameVi: 'Hòn đá nhỏ', emoji: '🪨', weight: 400, sizeScale: 0.78 },
    factVi: 'Bóng bay tuy TO nhưng bên trong chỉ chứa không khí nhẹ; còn hòn đá tuy NHỎ nhưng rất đặc và nặng!',
    parentQuestionVi: 'Vì sao quả bóng bay to hơn mà hòn đá nhỏ lại kéo đĩa cân xuống nhỉ?',
  },
  {
    id: 'sb5-3',
    track: 'age6',
    badgeVi: '⚖️ Cân bằng',
    titleVi: 'Hai quả táo giống hệt nhau',
    itemA: { id: 'apple1', nameVi: 'Táo đỏ A', emoji: '🍎', weight: 150, sizeScale: 1.0 },
    itemB: { id: 'apple2', nameVi: 'Táo đỏ B', emoji: '🍎', weight: 150, sizeScale: 1.0 },
    factVi: 'Hai bên nặng bằng nhau nên đòn cân nằm ngang thẳng tắp (=)!',
    parentQuestionVi: 'Khi nào thì hai đĩa cân đứng ngang bằng nhau không nghiêng bên nào?',
  },
  {
    id: 'sb5-4',
    track: 'age6',
    badgeVi: '🪶 Nhỏ mà nặng #2',
    titleVi: 'Chiếc lông vũ dài hay Quả cam nhỏ?',
    itemA: { id: 'feather', nameVi: 'Lông vũ dài', emoji: '🪶', weight: 2, sizeScale: 1.35 },
    itemB: { id: 'orange', nameVi: 'Quả cam', emoji: '🍊', weight: 180, sizeScale: 0.9 },
    factVi: 'Lông vũ tuy dài nhưng siêu nhẹ để chim bay được; quả cam mọng nước nặng hơn nhiều!',
    parentQuestionVi: 'Con còn biết đồ vật nào nhỏ xíu nhưng cầm lên thấy rất nặng không?',
  },
  {
    id: 'sb5-5',
    track: 'age6',
    badgeVi: '🧱 Thí nghiệm thú vị',
    titleVi: 'Chiếc gối bông to hay Viên gạch nhỏ?',
    itemA: { id: 'pillow', nameVi: 'Gối bông êm', emoji: '☁️', weight: 300, sizeScale: 1.4 },
    itemB: { id: 'brick', nameVi: 'Viên gạch', emoji: '🧱', weight: 2000, sizeScale: 0.85 },
    factVi: 'Viên gạch đất nung đặc chắc nên nặng gấp nhiều lần chiếc gối bông xốp!',
    parentQuestionVi: 'Đồ vật to hơn có phải lúc nào cũng nặng hơn không con?',
  },

  // Grade 3 (5 levels — mass, density & unit conversion 1 kg = 1000 g)
  {
    id: 'sb3-1',
    track: 'grade3',
    badgeVi: '🧲 Khối lượng riêng',
    titleVi: 'Quả tạ sắt nhỏ hay Quả bóng bãi biển to?',
    itemA: { id: 'beachball', nameVi: 'Bóng bãi biển', emoji: '🏐', weight: 120, sizeScale: 1.45 },
    itemB: { id: 'dumbbell', nameVi: 'Tạ sắt nhỏ', emoji: '🏋️', weight: 2000, sizeScale: 0.82 },
    factVi: 'Sắt có khối lượng riêng lớn hơn rất nhiều so với không khí trong quả bóng!',
    parentQuestionVi: 'Theo con, yếu tố nào quyết định vật nặng hay nhẹ: kích thước hay chất liệu bên trong?',
  },
  {
    id: 'sb3-2',
    track: 'grade3',
    badgeVi: '⚖️ Đổi đơn vị: 1 kg vs 1000 g',
    titleVi: '1 kg sắt hay 1000 g bông gòn nặng hơn?',
    itemA: { id: 'iron1kg', nameVi: '1 kg sắt', emoji: '⚙️', weight: 1000, sizeScale: 0.8 },
    itemB: { id: 'cotton1000g', nameVi: '1000 g bông', emoji: '☁️', weight: 1000, sizeScale: 1.45 },
    factVi: 'Cú lừa kinh điển! Vì 1 kg = 1000 g nên 1 kg sắt và 1000 g bông NẶNG BẰNG NHAU (=)!',
    parentQuestionVi: 'Nhiều bạn hay trả lời 1 kg sắt nặng hơn 1000 g bông — sao con không bị mắc bẫy vậy?',
  },
  {
    id: 'sb3-3',
    track: 'grade3',
    badgeVi: '🪙 Thí nghiệm kim loại',
    titleVi: 'Hộp giấy rỗng to hay Thỏi vàng nhỏ?',
    itemA: { id: 'box', nameVi: 'Thùng giấy rỗng', emoji: '📦', weight: 250, sizeScale: 1.4 },
    itemB: { id: 'gold', nameVi: 'Thỏi vàng 500g', emoji: '🪙', weight: 500, sizeScale: 0.78 },
    factVi: 'Vàng là kim loại siêu đặc: một thỏi nhỏ xíu đã nặng tới 500 g!',
    parentQuestionVi: 'Nếu bỏ thêm 250 g sách vào thùng giấy thì cân sẽ nghiêng thế nào?',
  },
  {
    id: 'sb3-4',
    track: 'grade3',
    badgeVi: '⚖️ Đổi đơn vị g & kg',
    titleVi: '850 g táo hay 1 kg cam nặng hơn?',
    itemA: { id: 'apples850', nameVi: '850 g táo', emoji: '🍎', weight: 850, sizeScale: 1.1 },
    itemB: { id: 'orange1kg', nameVi: '1 kg cam', emoji: '🍊', weight: 1000, sizeScale: 1.05 },
    factVi: 'Đổi 1 kg = 1000 g → Vì 850 g < 1000 g nên 850 g táo nhẹ hơn 1 kg cam!',
    parentQuestionVi: 'Muốn so sánh 850 g với 1 kg, con cần làm bước gì trước?',
  },
  {
    id: 'sb3-5',
    track: 'grade3',
    badgeVi: '🔬 Thí nghiệm nước & xốp',
    titleVi: 'Chai nước đầy 1 L hay Miếng xốp to?',
    itemA: { id: 'water', nameVi: 'Chai nước 1 L', emoji: '🧴', weight: 1000, sizeScale: 0.95 },
    itemB: { id: 'foam', nameVi: 'Tấm xốp to', emoji: '🧽', weight: 80, sizeScale: 1.4 },
    factVi: '1 lít nước tinh khiết nặng khoảng 1 kg (1000 g), nặng hơn rất nhiều so với tấm xốp chứa đầy bọt khí!',
    parentQuestionVi: 'Vì sao miếng xốp nổi được trên mặt nước còn hòn đá thì chìm xuống?',
  },
];

// ============================================================================
// GROUP 2B: MYSTERY BEAD STRING (MISSING + ERROR SPOTTING + DOK 4 CREATE RULE)
// ============================================================================
export interface BeadDef {
  id: string;
  emoji: string;
  labelVi: string;
  color: string;
}

export const BEAD_PALETTE: BeadDef[] = [
  { id: 'red-circle', emoji: '🔴', labelVi: 'Tròn đỏ', color: '#ef4444' },
  { id: 'yellow-sq', emoji: '🟨', labelVi: 'Vuông vàng', color: '#eab308' },
  { id: 'blue-dia', emoji: '🔷', labelVi: 'Thoi xanh', color: '#3b82f6' },
  { id: 'green-heart', emoji: '💚', labelVi: 'Tim xanh lá', color: '#10b981' },
  { id: 'purple-star', emoji: '⭐', labelVi: 'Sao vàng', color: '#a855f7' },
  { id: 'pink-flower', emoji: '🌸', labelVi: 'Hoa hồng', color: '#ec4899' },
];

export interface BeadPuzzle {
  id: string;
  track: AgeTrack;
  mode: 'missing' | 'spot-error';
  titleVi: string;
  unitLen: number; // repeating arc grouping size (2 or 3)
  // Full correct sequence of BeadDef IDs
  correctSeq: string[];
  // For 'missing': index set to null
  missingIndex?: number;
  // For 'spot-error': index replaced with wrongBeadId
  errorIndex?: number;
  wrongBeadId?: string;
  choices: string[]; // candidate bead IDs in tray
  hintVi: string;
}

export const BEAD_PUZZLES: BeadPuzzle[] = [
  // Age 5
  {
    id: 'bd5-1',
    track: 'age6',
    mode: 'missing',
    titleVi: 'Xâu tiếp hạt còn thiếu (Nhịp 2 hạt AB)',
    unitLen: 2,
    correctSeq: ['red-circle', 'yellow-sq', 'red-circle', 'yellow-sq', 'red-circle', 'yellow-sq'],
    missingIndex: 5,
    choices: ['red-circle', 'yellow-sq'],
    hintVi: 'Nhìn vòng cung bên dưới: mỗi nhóm gồm [🔴 🟨] lặp lại đều nhau!',
  },
  {
    id: 'bd5-2',
    track: 'age6',
    mode: 'missing',
    titleVi: 'Điền hạt bị khuyết ở giữa (Nhịp 3 hạt ABC)',
    unitLen: 3,
    correctSeq: ['pink-flower', 'purple-star', 'blue-dia', 'pink-flower', 'purple-star', 'blue-dia'],
    missingIndex: 4,
    choices: ['pink-flower', 'purple-star', 'blue-dia'],
    hintVi: 'Mỗi cụm 3 hạt là [🌸 ⭐ 🔷] → ở giữa 🌸 và 🔷 là hạt nào nhỉ?',
  },
  {
    id: 'bd5-3',
    track: 'age6',
    mode: 'spot-error',
    titleVi: '🔍 Tìm 1 hạt bị xâu NHẦM và sửa lại!',
    unitLen: 2,
    correctSeq: ['pink-flower', 'green-heart', 'pink-flower', 'green-heart', 'pink-flower', 'green-heart'],
    errorIndex: 3,
    wrongBeadId: 'red-circle',
    choices: ['pink-flower', 'green-heart', 'red-circle'],
    hintVi: 'Đọc nhịp: Hoa – Tim – Hoa – ... Ôi! Hạt thứ 4 bị xâu nhầm kìa!',
  },
  // Grade 3
  {
    id: 'bd3-1',
    track: 'grade3',
    mode: 'missing',
    titleVi: 'Quy luật cụm 3 hạt AAB (Nâng cao)',
    unitLen: 3,
    correctSeq: ['blue-dia', 'blue-dia', 'purple-star', 'blue-dia', 'blue-dia', 'purple-star'],
    missingIndex: 4,
    choices: ['blue-dia', 'purple-star', 'red-circle'],
    hintVi: 'Nhìn vòng cung 3 hạt: [🔷 🔷 ⭐] lặp lại → vị trí thứ 5 phải là 🔷!',
  },
  {
    id: 'bd3-2',
    track: 'grade3',
    mode: 'spot-error',
    titleVi: '🔍 Phát hiện hạt xâu sai trong chuỗi 4 hạt!',
    unitLen: 4,
    correctSeq: ['red-circle', 'yellow-sq', 'blue-dia', 'green-heart', 'red-circle', 'yellow-sq', 'blue-dia', 'green-heart'],
    errorIndex: 6,
    wrongBeadId: 'yellow-sq',
    choices: ['red-circle', 'yellow-sq', 'blue-dia', 'green-heart'],
    hintVi: 'Cụm 4 hạt: [🔴 🟨 🔷 💚] → vị trí thứ 7 bị nhầm thành 🟨, đáng lẽ là 🔷!',
  },
  {
    id: 'bd3-3',
    track: 'grade3',
    mode: 'spot-error',
    titleVi: '🔍 Bắt lỗi chuỗi đối xứng (ABBA)',
    unitLen: 4,
    correctSeq: ['purple-star', 'pink-flower', 'pink-flower', 'purple-star', 'purple-star', 'pink-flower', 'pink-flower', 'purple-star'],
    errorIndex: 5,
    wrongBeadId: 'blue-dia',
    choices: ['purple-star', 'pink-flower', 'blue-dia'],
    hintVi: 'Mỗi cụm đối xứng 4 hạt là [⭐ 🌸 🌸 ⭐] → tìm hạt lạ phá vỡ quy luật nhé!',
  },
];

// ============================================================================
// GROUP 3: BUBBLE SHIP — INHIBITORY CONTROL ("ĐẾM & BIẾT DỪNG ĐÚNG LÚC")
// ============================================================================
export interface ShipTargetItem {
  id: string;
  emoji: string;
  label?: string; // for Grade 3 numbered asteroids
  isValidTarget?: boolean; // for Grade 3 divisibility/multiple rule
}

export interface BubbleShipLevel {
  id: string;
  track: AgeTrack;
  mode: 'count-stop' | 'rule-filter';
  titleVi: string;
  targetBannerVi: string;
  targetCount: number; // exact number to collect before stopping & pressing Xong
  items: ShipTargetItem[];
  tipVi: string;
  parentQuestionVi: string;
}

export const BUBBLE_SHIP_LEVELS: BubbleShipLevel[] = [
  // 5yo: Count & STOP (island always has MORE items than targetCount!)
  {
    id: 'sh5-1',
    track: 'age6',
    mode: 'count-stop',
    titleVi: 'Gom đúng 3 quả trứng khủng long!',
    targetBannerVi: '🎯 Mục tiêu: Đúng 3 🥚 (Đảo có 6 quả — bắn đủ 3 là DỪNG ngay!)',
    targetCount: 3,
    items: Array.from({ length: 6 }, (_, i) => ({ id: `e1-${i}`, emoji: '🥚' })),
    tipVi: 'Đếm thật chậm 1, 2, 3 — thấy bè đủ 3 quả là dừng tay bấm "✓ Xong"!',
    parentQuestionVi: 'Làm thế nào con nhớ dừng tay ở đúng quả thứ 3 mà không bắn thêm?',
  },
  {
    id: 'sh5-2',
    track: 'age6',
    mode: 'count-stop',
    titleVi: 'Gom đúng 5 quả dâu tây về thuyền!',
    targetBannerVi: '🎯 Mục tiêu: Đúng 5 🍓 (Trên đảo có tới 8 quả — nhớ dừng đúng lúc!)',
    targetCount: 5,
    items: Array.from({ length: 8 }, (_, i) => ({ id: `e2-${i}`, emoji: '🍓' })),
    tipVi: 'Đủ 5 quả dâu tây trên bè thì dừng ngay nhé!',
    parentQuestionVi: 'Trên đảo còn thừa lại mấy quả dâu tây chưa bắn nhỉ?',
  },
  {
    id: 'sh5-3',
    track: 'age6',
    mode: 'count-stop',
    titleVi: 'Gom đúng 4 viên ngọc sao biển!',
    targetBannerVi: '🎯 Mục tiêu: Đúng 4 🌟 (Trên đảo có 7 viên — đừng bắn thừa nhé!)',
    targetCount: 4,
    items: Array.from({ length: 7 }, (_, i) => ({ id: `e3-${i}`, emoji: '🌟' })),
    tipVi: 'Nhìn ô đếm trên bè gỗ: hiện số 4 là bấm "✓ Xong" ngay!',
    parentQuestionVi: 'Nếu lỡ bắn thừa lên 5 viên thì con sửa bằng cách nào?',
  },
  {
    id: 'sh5-4',
    track: 'age6',
    mode: 'count-stop',
    titleVi: 'Gom đúng 6 vỏ sò lấp lánh!',
    targetBannerVi: '🎯 Mục tiêu: Đúng 6 🐚 (Đảo có 9 vỏ sò — bình tĩnh đếm từng chiếc!)',
    targetCount: 6,
    items: Array.from({ length: 9 }, (_, i) => ({ id: `e4-${i}`, emoji: '🐚' })),
    tipVi: 'Bắn 6 chiếc rồi dừng tay kiểm tra lại trên bè trước khi bấm Xong!',
    parentQuestionVi: 'Con thích đếm lúc đang bắn hay đếm lại trên bè gỗ hơn?',
  },

  // Grade 3: Space Cannon — Math expressions + Rule filtering (Inhibitory Control!)
  {
    id: 'sh3-1',
    track: 'grade3',
    mode: 'count-stop',
    titleVi: 'Bắn gom đúng số thiên thạch bằng 2 × 3!',
    targetBannerVi: '🎯 Mục tiêu: Đúng (2 × 3) viên ☄️ trong số 10 viên bay quanh trạm!',
    targetCount: 6,
    items: Array.from({ length: 10 }, (_, i) => ({ id: `g1-${i}`, emoji: '☄️' })),
    tipVi: 'Tính nhẩm 2 × 3 = 6 → gom đúng 6 thiên thạch rồi DỪNG bấm Xong!',
    parentQuestionVi: 'Con tính 2 × 3 trước rồi mới bắn hay vừa bắn vừa nhẩm?',
  },
  {
    id: 'sh3-2',
    track: 'grade3',
    mode: 'rule-filter',
    titleVi: 'Chỉ bắn các bong bóng CHIA HẾT CHO 3!',
    targetBannerVi: '🎯 Mục tiêu: Chỉ bắn đúng các số chia hết cho 3 (tránh bắn nhầm số khác!)',
    targetCount: 4,
    items: [
      { id: 'f1', emoji: '🫧', label: '6', isValidTarget: true },
      { id: 'f2', emoji: '🫧', label: '10', isValidTarget: false },
      { id: 'f3', emoji: '🫧', label: '9', isValidTarget: true },
      { id: 'f4', emoji: '🫧', label: '14', isValidTarget: false },
      { id: 'f5', emoji: '🫧', label: '15', isValidTarget: true },
      { id: 'f6', emoji: '🫧', label: '8', isValidTarget: false },
      { id: 'f7', emoji: '🫧', label: '21', isValidTarget: true },
      { id: 'f8', emoji: '🫧', label: '25', isValidTarget: false },
    ],
    tipVi: 'Các số trong bảng nhân 3 là: 6, 9, 15, 21 (4 bong bóng)!',
    parentQuestionVi: 'Con kiểm tra một số có chia hết cho 3 bằng cách nào?',
  },
  {
    id: 'sh3-3',
    track: 'grade3',
    mode: 'rule-filter',
    titleVi: 'Chỉ bắn các SỐ CHẴN lớn hơn 10!',
    targetBannerVi: '🎯 Mục tiêu: Đọc kỹ 2 điều kiện — vừa CHẴN vừa LỚN HƠN 10!',
    targetCount: 4,
    items: [
      { id: 'e1', emoji: '🪐', label: '8', isValidTarget: false },
      { id: 'e2', emoji: '🪐', label: '12', isValidTarget: true },
      { id: 'e3', emoji: '🪐', label: '15', isValidTarget: false },
      { id: 'e4', emoji: '🪐', label: '18', isValidTarget: true },
      { id: 'e5', emoji: '🪐', label: '6', isValidTarget: false },
      { id: 'e6', emoji: '🪐', label: '24', isValidTarget: true },
      { id: 'e7', emoji: '🪐', label: '19', isValidTarget: false },
      { id: 'e8', emoji: '🪐', label: '30', isValidTarget: true },
    ],
    tipVi: 'Số 8 và 6 là số chẵn nhưng KHÔNG lớn hơn 10 → chỉ bắn 12, 18, 24, 30!',
    parentQuestionVi: 'Vì sao con không bắn số 8 dù số 8 cũng là số chẵn?',
  },
  {
    id: 'sh3-4',
    track: 'grade3',
    mode: 'count-stop',
    titleVi: 'Bắn gom đúng số viên năng lượng bằng 28 ÷ 4!',
    targetBannerVi: '🎯 Mục tiêu: Đúng (28 ÷ 4) viên 💎 trong 10 viên đang trôi!',
    targetCount: 7,
    items: Array.from({ length: 10 }, (_, i) => ({ id: `g4-${i}`, emoji: '💎' })),
    tipVi: '28 ÷ 4 = 7 → gom đúng 7 viên kim cương rồi DỪNG tay bấm Xong!',
    parentQuestionVi: 'Làm sao con kiểm tra nhanh 28 ÷ 4 = 7 là đúng?',
  },
];

export function getRobotLevels(track: AgeTrack): RobotLevel[] {
  return ROBOT_LEVELS.filter((l) => l.track === track);
}

export function getBalanceLevels(track: AgeTrack): ScienceBalanceLevel[] {
  return SCIENCE_BALANCE_LEVELS.filter((l) => l.track === track);
}

export function getBeadPuzzles(track: AgeTrack): BeadPuzzle[] {
  return BEAD_PUZZLES.filter((p) => p.track === track);
}

export function getShipLevels(track: AgeTrack): BubbleShipLevel[] {
  return BUBBLE_SHIP_LEVELS.filter((l) => l.track === track);
}
