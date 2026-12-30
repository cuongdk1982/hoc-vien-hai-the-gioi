import { AgeTrack } from '../types';

// ============================================================================
// GROUP 1: CPA 3-STEP LAB (CONCRETE -> PICTORIAL -> ABSTRACT)
// ============================================================================
export interface CpaAge5Lesson {
  id: string;
  title: string;
  storyVi: string;
  emoji: string;
  op: '+' | '-';
  partA: number;
  partB: number;
  answer: number;
  concreteInstructionVi: string;
  pictorialHintVi: string;
  abstractPromptVi: string;
  takeawayVi: string;
}

export const CPA_AGE5_LESSONS: CpaAge5Lesson[] = [
  {
    id: 'cpa5-1',
    title: 'Gộp 3 táo và 2 táo',
    storyVi: 'Công chúa có 3 quả táo đỏ. Bạn Thỏ tặng thêm 2 quả táo nữa. Hỏi có tất cả mấy quả táo?',
    emoji: '🍎',
    op: '+',
    partA: 3,
    partB: 2,
    answer: 5,
    concreteInstructionVi: 'Bấm nút "+ Thêm 🍎" để xếp đủ thêm 2 quả táo nữa vào giỏ nhé!',
    pictorialHintVi: 'Nhìn sơ đồ Tách–Gộp: Một nhánh có 3 chấm, nhánh kia có 2 chấm → gộp lại thành vòng tròn lớn!',
    abstractPromptVi: 'Chốt phép tính nào: 3 + 2 = ?',
    takeawayVi: 'Gộp 3 và 2 được 5 (3 + 2 = 5).',
  },
  {
    id: 'cpa5-2',
    title: 'Gộp 4 bánh và 3 bánh',
    storyVi: 'Trên bàn có 4 chiếc bánh kem. Mẹ đặt thêm 3 chiếc bánh nữa. Hỏi có tất cả mấy chiếc bánh?',
    emoji: '🧁',
    op: '+',
    partA: 4,
    partB: 3,
    answer: 7,
    concreteInstructionVi: 'Bấm nút "+ Thêm 🧁" để đặt thêm đúng 3 chiếc bánh lên bàn!',
    pictorialHintVi: 'Sơ đồ hình ảnh: 4 chấm hồng gộp với 3 chấm xanh tạo thành 7 chấm tất cả!',
    abstractPromptVi: 'Chốt phép tính nào: 4 + 3 = ?',
    takeawayVi: 'Gộp 4 và 3 được 7 (4 + 3 = 7).',
  },
  {
    id: 'cpa5-3',
    title: 'Bớt 2 dâu từ 6 dâu',
    storyVi: 'Có 6 quả dâu tây ngọt. Bé ăn hết 2 quả. Hỏi trên đĩa còn lại mấy quả dâu tây?',
    emoji: '🍓',
    op: '-',
    partA: 6,
    partB: 2,
    answer: 4,
    concreteInstructionVi: 'Chạm vào 2 quả dâu tây để ăn bớt đi nhé!',
    pictorialHintVi: 'Sơ đồ Tách: Tổng 6 chấm, gạch bỏ đi 2 chấm → còn lại phần màu xanh lá!',
    abstractPromptVi: 'Chốt phép tính nào: 6 − 2 = ?',
    takeawayVi: '6 bớt 2 còn 4 (6 − 2 = 4).',
  },
  {
    id: 'cpa5-4',
    title: 'Gộp 5 sao và 4 sao',
    storyVi: 'Bầu trời có 5 ngôi sao sáng. Xuất hiện thêm 4 ngôi sao nữa. Hỏi có tất cả mấy ngôi sao?',
    emoji: '⭐',
    op: '+',
    partA: 5,
    partB: 4,
    answer: 9,
    concreteInstructionVi: 'Bấm "+ Thêm ⭐" để thắp sáng thêm 4 ngôi sao nữa!',
    pictorialHintVi: '5 chấm tròn + 4 chấm tròn = 9 chấm tròn (chỉ thiếu 1 là tròn 10!).',
    abstractPromptVi: 'Chốt phép tính nào: 5 + 4 = ?',
    takeawayVi: 'Gộp 5 và 4 được 9 (5 + 4 = 9).',
  },
  {
    id: 'cpa5-5',
    title: 'Bớt 3 bướm từ 8 bướm',
    storyVi: 'Trong vườn có 8 bạn bướm xinh. 3 bạn bay đi tìm hoa mới. Hỏi còn lại mấy bạn bướm?',
    emoji: '🦋',
    op: '-',
    partA: 8,
    partB: 3,
    answer: 5,
    concreteInstructionVi: 'Chạm vào 3 bạn bướm để các bạn bay đi nhé!',
    pictorialHintVi: 'Tổng 8 chấm, tách bớt 3 chấm đi → còn lại đúng 5 chấm!',
    abstractPromptVi: 'Chốt phép tính nào: 8 − 3 = ?',
    takeawayVi: '8 tách 3 còn 5 (8 − 3 = 5).',
  },
  {
    id: 'cpa5-6',
    title: 'Tròn 10: Gộp 6 hoa và 4 hoa',
    storyVi: 'Bình hoa có 6 bông hoa hồng. Bé cắm thêm 4 bông nữa. Hỏi bình có tất cả mấy bông hoa?',
    emoji: '🌸',
    op: '+',
    partA: 6,
    partB: 4,
    answer: 10,
    concreteInstructionVi: 'Bấm "+ Thêm 🌸" để cắm đủ thêm 4 bông hoa vào bình!',
    pictorialHintVi: 'Cặp bạn thân tròn 10: 6 chấm gộp 4 chấm lấp kín vừa tròn 10!',
    abstractPromptVi: 'Chốt phép tính nào: 6 + 4 = ?',
    takeawayVi: '6 và 4 là cặp bạn thân tròn 10 (6 + 4 = 10)!',
  },
];

export interface CpaGrade3Lesson {
  id: string;
  title: string;
  mode: 'multiply' | 'divide';
  storyVi: string;
  emoji: string;
  rows: number; // number of groups
  cols: number; // items per group
  total: number;
  answer: number;
  equationTemplate: string; // e.g. '3 × 4 = ?' or '12 ÷ 3 = ?'
  bonusQuestionVi: string;
  bonusOptions: string[];
  bonusCorrectIndex: number;
  bonusTipVi: string;
}

export const CPA_GRADE3_LESSONS: CpaGrade3Lesson[] = [
  {
    id: 'cpa3-1',
    title: 'Khám phá phép nhân 3 × 4',
    mode: 'multiply',
    storyVi: 'Trạm vũ trụ có 3 khoang chứa, mỗi khoang xếp 4 viên năng lượng ⭐. Có tất cả bao nhiêu viên?',
    emoji: '⭐',
    rows: 3,
    cols: 4,
    total: 12,
    answer: 12,
    equationTemplate: '3 × 4 = ?',
    bonusQuestionVi: 'Từ 3 × 4 = 12, nếu thêm 1 hàng 4 viên nữa thì 4 × 4 bằng mấy?',
    bonusOptions: ['14', '15', '16', '18'],
    bonusCorrectIndex: 2,
    bonusTipVi: 'Tự suy bảng nhân không học vẹt: 4 × 4 = 12 + 4 = 16!',
  },
  {
    id: 'cpa3-2',
    title: 'Khám phá phép nhân 4 × 5',
    mode: 'multiply',
    storyVi: 'Có 4 đội tên lửa, mỗi đội gồm 5 chiếc tên lửa 🚀. Hỏi có tất cả bao nhiêu chiếc tên lửa?',
    emoji: '🚀',
    rows: 4,
    cols: 5,
    total: 20,
    answer: 20,
    equationTemplate: '4 × 5 = ?',
    bonusQuestionVi: 'Nếu xoay ngang mảng 4 × 5 thành 5 hàng × 4 cột thì 5 × 4 bằng mấy?',
    bonusOptions: ['15', '20', '24', '25'],
    bonusCorrectIndex: 1,
    bonusTipVi: 'Phép nhân có tính chất giao hoán: 4 × 5 = 5 × 4 = 20!',
  },
  {
    id: 'cpa3-3',
    title: 'Khám phá phép chia 12 ÷ 3',
    mode: 'divide',
    storyVi: 'Có 12 viên kim cương 💎 chia đều vào 3 rương kho báu. Hỏi mỗi rương có mấy viên?',
    emoji: '💎',
    rows: 3,
    cols: 4,
    total: 12,
    answer: 4,
    equationTemplate: '12 ÷ 3 = ?',
    bonusQuestionVi: 'Vì 12 ÷ 3 = 4, ta kiểm tra ngược lại bằng phép nhân nào?',
    bonusOptions: ['3 × 4 = 12', '3 + 4 = 7', '12 − 3 = 9', '4 × 4 = 16'],
    bonusCorrectIndex: 0,
    bonusTipVi: 'Phép chia là ngược lại của phép nhân: 12 ÷ 3 = 4 vì 3 × 4 = 12!',
  },
  {
    id: 'cpa3-4',
    title: 'Khám phá phép nhân 6 × 3',
    mode: 'multiply',
    storyVi: 'Phi hành gia trồng 6 luống cây xanh, mỗi luống có 3 cây 🌲. Có tất cả bao nhiêu cây?',
    emoji: '🌲',
    rows: 6,
    cols: 3,
    total: 18,
    answer: 18,
    equationTemplate: '6 × 3 = ?',
    bonusQuestionVi: 'Biết 6 × 3 = 18, vậy 7 × 3 (thêm 1 nhóm 3 cây) bằng bao nhiêu?',
    bonusOptions: ['19', '20', '21', '24'],
    bonusCorrectIndex: 2,
    bonusTipVi: '7 × 3 = 6 × 3 + 3 = 18 + 3 = 21 — tự viết ra cả bảng nhân 3 thật dễ!',
  },
  {
    id: 'cpa3-5',
    title: 'Khám phá phép chia 15 ÷ 5',
    mode: 'divide',
    storyVi: 'Chia đều 15 mảnh thiên thạch ☄️ vào 5 hộp mẫu vật. Hỏi mỗi hộp đựng mấy mảnh?',
    emoji: '☄️',
    rows: 5,
    cols: 3,
    total: 15,
    answer: 3,
    equationTemplate: '15 ÷ 5 = ?',
    bonusQuestionVi: 'Nếu có 20 mảnh thiên thạch chia đều vào 5 hộp thì mỗi hộp được mấy mảnh?',
    bonusOptions: ['3 mảnh', '4 mảnh', '5 mảnh', '6 mảnh'],
    bonusCorrectIndex: 1,
    bonusTipVi: 'Thêm 5 mảnh vào 5 hộp → mỗi hộp thêm đúng 1 mảnh: 3 + 1 = 4 mảnh!',
  },
  {
    id: 'cpa3-6',
    title: 'Tách mảng thông minh: 7 × 4',
    mode: 'multiply',
    storyVi: 'Xếp 7 hàng khối Minecraft, mỗi hàng 4 khối 🧱. Mẹo Singapore: tách 7 hàng = 5 hàng + 2 hàng!',
    emoji: '🧱',
    rows: 7,
    cols: 4,
    total: 28,
    answer: 28,
    equationTemplate: '7 × 4 = ?',
    bonusQuestionVi: 'Cách tách mảng nào giúp tính nhẩm 7 × 4 nhanh nhất?',
    bonusOptions: ['(5 × 4) + (2 × 4) = 20 + 8', '(7 + 4) × 2', '(3 × 4) + 4', '7 + 7 + 4'],
    bonusCorrectIndex: 0,
    bonusTipVi: 'Kỹ thuật phân phối Singapore: 7 × 4 = 5 × 4 + 2 × 4 = 20 + 8 = 28!',
  },
];

// ============================================================================
// GROUP 2: UDSC 4-STEP WORD PROBLEM WORKSHOP
// (Understand -> Decide -> Solve -> Check)
// ============================================================================
export interface UdscProblem {
  id: string;
  track: AgeTrack;
  emoji: string;
  categoryVi: string;
  storyVi: string;
  // Step U: Understand
  uQuestionVi: string;
  uOptions: string[];
  uCorrectIndex: number;
  // Step D: Decide strategy (Heuristics)
  dQuestionVi: string;
  dOptions: string[];
  dCorrectIndex: number;
  dVisualHintVi: string;
  // Step S: Solve
  sPromptVi: string;
  sAnswer: number;
  sUnitVi: string;
  sStepGuideVi: string;
  // Step C: Check backwards
  cQuestionVi: string;
  cOptions: string[];
  cCorrectIndex: number;
  cPraiseVi: string;
}

export const UDSC_PROBLEMS: UdscProblem[] = [
  // === 5 YO PRE-PRIMARY (5 problems within 10) ===
  {
    id: 'udsc5-1',
    track: 'age6',
    emoji: '🍓',
    categoryVi: 'Toán truyện Gộp thêm',
    storyVi: 'Công chúa hái được 4 quả dâu tây. Chị Bướm tặng thêm cho bé 3 quả nữa. Hỏi Công chúa có tất cả mấy quả dâu tây?',
    uQuestionVi: 'Bước U (Hiểu đề): Đề bài cho biết những số nào?',
    uOptions: ['Có 4 quả và thêm 3 quả', 'Có 2 quả và ăn mất 1 quả', 'Có 9 quả tất cả'],
    uCorrectIndex: 0,
    dQuestionVi: 'Bước D (Chọn cách): "Tặng thêm — có tất cả" thì ta làm phép gì?',
    dOptions: ['Gộp lại (Phép Cộng +)', 'Bớt đi (Phép Trừ −)'],
    dCorrectIndex: 0,
    dVisualHintVi: '🍓🍓🍓🍓 + 🍓🍓🍓 → Đếm gộp tất cả lại nhé!',
    sPromptVi: 'Bước S (Giải): Tính 4 + 3 = ?',
    sAnswer: 7,
    sUnitVi: 'quả dâu',
    sStepGuideVi: 'Đếm nối từ 4: 5, 6, 7 → được 7 quả dâu!',
    cQuestionVi: 'Bước C (Kiểm tra ngược): Nếu tất cả là 7 quả, bớt 3 quả được tặng thì còn đúng 4 quả ban đầu không?',
    cOptions: ['✅ Đúng rồi! 7 − 3 = 4 khớp đề bài!', '❌ Sai rồi, không khớp'],
    cCorrectIndex: 0,
    cPraiseVi: 'Tuyệt vời! Con đã biết tự kiểm tra ngược cực thông minh!',
  },
  {
    id: 'udsc5-2',
    track: 'age6',
    emoji: '🎈',
    categoryVi: 'Toán truyện Bớt đi',
    storyVi: 'Bé cầm 8 quả bóng bay. Gió thổi bay mất 3 quả lên trời. Hỏi trên tay bé còn lại mấy quả bóng bay?',
    uQuestionVi: 'Bước U (Hiểu đề): Câu hỏi cần tìm điều gì?',
    uOptions: ['Số bóng bay CÒN LẠI trên tay', 'Màu sắc của bóng bay', 'Số bóng mua thêm'],
    uCorrectIndex: 0,
    dQuestionVi: 'Bước D (Chọn cách): "Bay mất — còn lại" thì ta chọn chiến lược nào?',
    dOptions: ['Gộp thêm (+)', 'Tách bớt đi (Phép Trừ −)'],
    dCorrectIndex: 1,
    dVisualHintVi: '🎈🎈🎈🎈🎈🎈🎈🎈 gạch bỏ 3 quả bay đi!',
    sPromptVi: 'Bước S (Giải): Tính 8 − 3 = ?',
    sAnswer: 5,
    sUnitVi: 'quả bóng',
    sStepGuideVi: 'Đếm lùi từ 8 xuống 3 bước: 7, 6, 5 → còn 5 quả bóng!',
    cQuestionVi: 'Bước C (Kiểm tra ngược): Lấy 5 quả còn lại cộng với 3 quả bay đi có đúng bằng 8 quả lúc đầu không?',
    cOptions: ['✅ Khớp luôn! 5 + 3 = 8!', '❌ Không khớp'],
    cCorrectIndex: 0,
    cPraiseVi: 'Quá chuẩn! Kiểm tra ngược giúp không bao giờ nhầm dấu!',
  },
  {
    id: 'udsc5-3',
    track: 'age6',
    emoji: '🐱',
    categoryVi: 'So sánh nhiều hơn',
    storyVi: 'Bạn Mèo có 5 con cá. Bạn Cún có nhiều hơn bạn Mèo 2 con cá. Hỏi bạn Cún có mấy con cá?',
    uQuestionVi: 'Bước U (Hiểu đề): Ai là người có NHIỀU cá hơn?',
    uOptions: ['Bạn Mèo có nhiều hơn', 'Bạn Cún có nhiều hơn 2 con cá', 'Hai bạn bằng nhau'],
    uCorrectIndex: 1,
    dQuestionVi: 'Bước D (Chọn cách): Muốn tìm số cá của bạn Cún (nhiều hơn 2), ta làm thế nào?',
    dOptions: ['Lấy số cá của Mèo cộng thêm 2 (5 + 2)', 'Lấy 5 trừ đi 2 (5 − 2)'],
    dCorrectIndex: 0,
    dVisualHintVi: 'Mèo: 🐟🐟🐟🐟🐟 | Cún: 🐟🐟🐟🐟🐟 + 🐟🐟',
    sPromptVi: 'Bước S (Giải): Tính số cá của bạn Cún: 5 + 2 = ?',
    sAnswer: 7,
    sUnitVi: 'con cá',
    sStepGuideVi: '5 thêm 2 là 7 con cá!',
    cQuestionVi: 'Bước C (Kiểm tra ngược): Cún 7 con, Mèo 5 con → Cún có đúng nhiều hơn Mèo 2 con không?',
    cOptions: ['✅ Đúng chính xác! 7 nhiều hơn 5 là 2!', '❌ Chưa đúng'],
    cCorrectIndex: 0,
    cPraiseVi: 'Đỉnh quá! Công chúa đọc hiểu đề cực kỳ cẩn thận!',
  },
  {
    id: 'udsc5-4',
    track: 'age6',
    emoji: '🧁',
    categoryVi: 'Tìm phần còn thiếu',
    storyVi: 'Hộp bánh đựng vừa đủ 10 chiếc bánh. Hiện trong hộp mới có 6 chiếc. Hỏi cần xếp thêm mấy chiếc bánh để đầy hộp?',
    uQuestionVi: 'Bước U (Hiểu đề): Hộp cần tổng cộng mấy chiếc bánh và đã có mấy chiếc?',
    uOptions: ['Cần 10 chiếc, đã có 6 chiếc', 'Cần 6 chiếc, đã có 10 chiếc', 'Đã có đủ 10 chiếc rồi'],
    uCorrectIndex: 0,
    dQuestionVi: 'Bước D (Chọn cách): Để biết thiếu mấy chiếc nữa mới tròn 10, ta làm gì?',
    dOptions: ['Lấy tổng 10 trừ đi 6 đã có (10 − 6)', 'Cộng 10 + 6'],
    dCorrectIndex: 0,
    dVisualHintVi: 'Khung 10 ô: [🧁🧁🧁🧁🧁🧁][? ? ? ?]',
    sPromptVi: 'Bước S (Giải): Tính số bánh cần thêm: 10 − 6 = ?',
    sAnswer: 4,
    sUnitVi: 'chiếc bánh',
    sStepGuideVi: 'Cặp bạn thân của 6 để tròn 10 chính là 4!',
    cQuestionVi: 'Bước C (Kiểm tra ngược): 6 chiếc có sẵn + 4 chiếc xếp thêm có tròn 10 chiếc không?',
    cOptions: ['✅ Chuẩn 100%! 6 + 4 = 10!', '❌ Không tròn 10'],
    cCorrectIndex: 0,
    cPraiseVi: 'Xuất sắc! Con làm chủ cặp bạn thân tròn 10 rồi!',
  },
  {
    id: 'udsc5-5',
    track: 'age6',
    emoji: '🚗',
    categoryVi: 'Toán truyện 2 bước nhẹ',
    storyVi: 'Bãi xe có 3 chiếc ô tô. Có 2 chiếc chạy vào thêm, sau đó 1 chiếc chạy ra ngoài. Hỏi trong bãi còn mấy ô tô?',
    uQuestionVi: 'Bước U (Hiểu đề): Chuyện gì xảy ra lần lượt ở bãi xe?',
    uOptions: ['Lúc đầu 3 xe → vào thêm 2 → ra 1', 'Lúc đầu 3 xe → ra hết 3 xe', 'Chỉ có 1 xe chạy vào'],
    uCorrectIndex: 0,
    dQuestionVi: 'Bước D (Chọn cách): Thứ tự tính đúng là gì?',
    dOptions: ['Cộng 2 trước rồi trừ 1 (3 + 2 − 1)', 'Trừ hết tất cả'],
    dCorrectIndex: 0,
    dVisualHintVi: '🚗🚗🚗 + 🚗🚗 = 5 xe → bớt 1 xe chạy ra!',
    sPromptVi: 'Bước S (Giải): Tính 3 + 2 − 1 = ?',
    sAnswer: 4,
    sUnitVi: 'ô tô',
    sStepGuideVi: '3 + 2 = 5 xe; 5 − 1 = 4 ô tô còn lại!',
    cQuestionVi: 'Bước C (Kiểm tra ngược): Nếu 1 xe chưa chạy ra thì bãi có 4 + 1 = 5 xe (đúng bằng 3 + 2)?',
    cOptions: ['✅ Chính xác tuyệt đối!', '❌ Chưa khớp'],
    cCorrectIndex: 0,
    cPraiseVi: 'Quá siêu! Con giải được cả bài toán 2 bước luôn rồi!',
  },

  // === GRADE 3 (5 Spark Math Singapore Heuristics Word Problems) ===
  {
    id: 'udsc3-1',
    track: 'grade3',
    emoji: '📦',
    categoryVi: 'Rút về đơn vị',
    storyVi: '4 thùng năng lượng giống nhau chứa tất cả 28 viên pin. Hỏi 7 thùng như thế chứa bao nhiêu viên pin?',
    uQuestionVi: 'Bước U (Hiểu đề): Đề cho biết gì và yêu cầu tìm gì?',
    uOptions: ['Biết 4 thùng = 28 viên → tìm 7 thùng', 'Biết 7 thùng = 28 viên → tìm 4 thùng', 'Tìm số thùng cần mua'],
    uCorrectIndex: 0,
    dQuestionVi: 'Bước D (Chọn chiến lược Heuristics): Ta cần tìm bước trung gian nào trước?',
    dOptions: ['Tìm số pin trong 1 thùng (28 ÷ 4) rồi nhân 7', 'Lấy 28 + 7 + 4', 'Lấy 28 × 4 rồi chia 7'],
    dCorrectIndex: 0,
    dVisualHintVi: '[Thùng][Thùng][Thùng][Thùng] = 28 → 1 thùng = 7 viên → 7 thùng = 7 × 7!',
    sPromptVi: 'Bước S (Giải): 1 thùng = 28 ÷ 4 = 7 viên. Vậy 7 thùng có bao nhiêu viên pin?',
    sAnswer: 49,
    sUnitVi: 'viên pin',
    sStepGuideVi: 'Bước 1: 28 ÷ 4 = 7 (viên/thùng). Bước 2: 7 × 7 = 49 (viên).',
    cQuestionVi: 'Bước C (Kiểm tra ngược): 49 viên chia đều 7 thùng có đúng bằng 7 viên/thùng (khớp 4 × 7 = 28)?',
    cOptions: ['✅ Khớp 100%! 49 ÷ 7 = 7 và 4 × 7 = 28!', '❌ Chưa khớp'],
    cCorrectIndex: 0,
    cPraiseVi: 'Đỉnh cao! Chiến lược Rút về đơn vị quá mượt mà!',
  },
  {
    id: 'udsc3-2',
    track: 'grade3',
    emoji: '🚀',
    categoryVi: 'Sơ đồ Gấp số lần',
    storyVi: 'Khoang A có 9 robot. Khoang B có số robot gấp 3 lần khoang A. Hỏi CẢ HAI khoang có tất cả bao nhiêu robot?',
    uQuestionVi: 'Bước U (Hiểu đề): Cẩn thận bẫy đề! Đề hỏi số robot của ai?',
    uOptions: ['Chỉ hỏi khoang B', 'Hỏi CẢ HAI khoang A và B cộng lại', 'Hỏi khoang B hơn khoang A bao nhiêu'],
    uCorrectIndex: 1,
    dQuestionVi: 'Bước D (Chọn chiến lược): Trên sơ đồ đoạn thẳng, cả hai khoang có tất cả mấy phần bằng nhau?',
    dOptions: ['1 phần + 3 phần = 4 phần (tức 9 × 4)', 'Chỉ 3 phần (9 × 3)', '3 − 1 = 2 phần'],
    dCorrectIndex: 0,
    dVisualHintVi: 'Khoang A: [ 9 ] | Khoang B: [ 9 ][ 9 ][ 9 ] → Tổng = 4 phần!',
    sPromptVi: 'Bước S (Giải): Tính tổng số robot của cả hai khoang:',
    sAnswer: 36,
    sUnitVi: 'robot',
    sStepGuideVi: 'Khoang B = 9 × 3 = 27 robot → Cả hai khoang = 9 + 27 = 36 robot (hoặc 9 × 4 = 36)!',
    cQuestionVi: 'Bước C (Kiểm tra ngược): Lấy tổng 36 trừ khoang A (9) còn 27; 27 có đúng gấp 3 lần 9 không?',
    cOptions: ['✅ Chuẩn xác! 27 ÷ 9 = 3 lần!', '❌ Sai rồi'],
    cCorrectIndex: 0,
    cPraiseVi: 'Tuyệt đỉnh! Bước U giúp con né ngay bẫy chỉ tính khoang B!',
  },
  {
    id: 'udsc3-3',
    track: 'grade3',
    emoji: '⏪',
    categoryVi: 'Tính ngược từ cuối',
    storyVi: 'Nam nghĩ ra một số bí mật. Bạn lấy số đó nhân với 3, rồi cộng thêm 5 thì được kết quả là 26. Hỏi số bí mật ban đầu là mấy?',
    uQuestionVi: 'Bước U (Hiểu đề): Sơ đồ mũi tên xuôi của bài toán là gì?',
    uOptions: ['[ ? ] × 3 → + 5 → = 26', '[ ? ] + 3 → × 5 → = 26', '26 × 3 + 5 = [ ? ]'],
    uCorrectIndex: 0,
    dQuestionVi: 'Bước D (Chiến lược Tính Ngược): Để đi ngược từ 26 về số ban đầu, ta đổi phép tính thế nào?',
    dOptions: ['Trừ 5 trước, rồi Chia cho 3', 'Cộng 5 trước, rồi Nhân 3', 'Chia 3 trước, rồi Trừ 5'],
    dCorrectIndex: 0,
    dVisualHintVi: 'Ngược lại: 26 − 5 = 21 → 21 ÷ 3 = ?',
    sPromptVi: 'Bước S (Giải): Thực hiện (26 − 5) ÷ 3 = ?',
    sAnswer: 7,
    sUnitVi: '',
    sStepGuideVi: '26 − 5 = 21; sau đó 21 ÷ 3 = 7!',
    cQuestionVi: 'Bước C (Kiểm tra xuôi lại): Thay số 7 vào đề: 7 × 3 + 5 có đúng bằng 26 không?',
    cOptions: ['✅ Chính xác! 7 × 3 = 21; 21 + 5 = 26!', '❌ Không bằng 26'],
    cCorrectIndex: 0,
    cPraiseVi: 'Siêu sao Singapore Math! Tính ngược + Thử xuôi là bất bại!',
  },
  {
    id: 'udsc3-4',
    track: 'grade3',
    emoji: '🟩',
    categoryVi: 'Chu vi hình chữ nhật',
    storyVi: 'Một mảnh vườn Minecraft hình chữ nhật có chiều dài 12 m và chiều rộng ngắn hơn chiều dài 4 m. Tính chu vi mảnh vườn đó.',
    uQuestionVi: 'Bước U (Hiểu đề): Chiều rộng đã cho sẵn hay phải đi tìm trước?',
    uOptions: ['Cho sẵn là 4 m', 'Chưa cho sẵn — phải tìm chiều rộng = 12 − 4', 'Chiều rộng bằng 12 + 4'],
    uCorrectIndex: 1,
    dQuestionVi: 'Bước D (Chọn công thức): Công thức tính chu vi hình chữ nhật là gì?',
    dOptions: ['(Dài + Rộng) × 2', 'Dài × Rộng', 'Dài + Rộng'],
    dCorrectIndex: 0,
    dVisualHintVi: 'Rộng = 12 − 4 = 8 m → Chu vi = (12 + 8) × 2!',
    sPromptVi: 'Bước S (Giải): Tính chu vi mảnh vườn (đơn vị mét):',
    sAnswer: 40,
    sUnitVi: 'm',
    sStepGuideVi: 'Rộng = 12 − 4 = 8 m → Chu vi = (12 + 8) × 2 = 20 × 2 = 40 m!',
    cQuestionVi: 'Bước C (Kiểm tra ngược): Nửa chu vi là 40 ÷ 2 = 20 m; 12 + 8 có đúng bằng 20 m không?',
    cOptions: ['✅ Chuẩn xác 100%! 12 + 8 = 20 m!', '❌ Không khớp'],
    cCorrectIndex: 0,
    cPraiseVi: 'Quá bản lĩnh! Con không bị đánh lừa bởi chữ "ngắn hơn 4 m"!',
  },
  {
    id: 'udsc3-5',
    track: 'grade3',
    emoji: '🌲',
    categoryVi: 'Toán Trồng Cây (Kangaroo)',
    storyVi: 'Dọc theo con đường dài 20 m, người ta trồng cây xanh cách đều nhau 5 m, trồng ở CẢ HAI ĐẦU đường. Hỏi cần trồng tất cả mấy cây?',
    uQuestionVi: 'Bước U (Hiểu đề): Chi tiết quan trọng nhất cần chú ý là gì?',
    uOptions: ['Trồng ở CẢ HAI ĐẦU đường', 'Không trồng ở hai đầu', 'Mỗi cây cao 5 m'],
    uCorrectIndex: 0,
    dQuestionVi: 'Bước D (Chiến lược Khoảng cách): Có 20 ÷ 5 = 4 khoảng trống. Trồng cả 2 đầu thì số cây bằng gì?',
    dOptions: ['Số khoảng + 1 (4 + 1)', 'Bằng đúng số khoảng (4)', 'Số khoảng − 1 (4 − 1)'],
    dCorrectIndex: 0,
    dVisualHintVi: '🌲──5m──🌲──5m──🌲──5m──🌲──5m──🌲 (Đếm số cây nào!)',
    sPromptVi: 'Bước S (Giải): Số cây cần trồng trên con đường là:',
    sAnswer: 5,
    sUnitVi: 'cây',
    sStepGuideVi: 'Số khoảng = 20 ÷ 5 = 4 khoảng → Số cây = 4 + 1 = 5 cây!',
    cQuestionVi: 'Bước C (Kiểm tra bằng sơ đồ): Giữa 5 cây thẳng hàng có đúng 4 khoảng × 5 m = 20 m không?',
    cOptions: ['✅ Đúng y hệt! 4 × 5 = 20 m!', '❌ Chưa đúng'],
    cCorrectIndex: 0,
    cPraiseVi: 'Đỉnh cao tư duy Kangaroo! Rất nhiều bạn quên "+1" nhưng con giải cực chuẩn!',
  },
];

// ============================================================================
// GROUP 3: SPIRAL STORY ADVENTURE (3 LEVELS × 4-STAGE CLOSED LOOP)
// Loop: 1. Khởi động -> 2. Khám phá -> 3. Ứng dụng -> 4. Tổng kết mẹo nhớ
// ============================================================================
export interface SpiralStep {
  phaseLabel: '🔥 Khởi động (Ôn cũ)' | '🔍 Khám phá bản chất' | '🌍 Ứng dụng thực tế' | '🏆 Tổng kết & Mẹo nhớ';
  emoji: string;
  storyLineVi: string;
  questionVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface SpiralChapter {
  id: string;
  track: AgeTrack;
  level: 1 | 2 | 3;
  levelTag: string;
  emoji: string;
  titleVi: string;
  conceptVi: string;
  takeawayVi: string;
  steps: SpiralStep[];
}

export const SPIRAL_CHAPTERS: SpiralChapter[] = [
  // === 5 YO: TIỆC TRÀ HOÀNG GIA (3 SPIRAL LEVELS ON PATTERNS, TIME & LOGIC) ===
  {
    id: 'sp5-1',
    track: 'age6',
    level: 1,
    levelTag: '🌱 Xoắn Ốc Cấp 1 • Khởi Đầu',
    emoji: '👑',
    titleVi: 'Chặng 1: Vòng Cổ Quy Luật ABAB',
    conceptVi: 'Nhận biết quy luật lặp 2 hình',
    takeawayVi: 'Mẹo nhớ: Đọc thành nhịp "Hồng – Vàng – Hồng – Vàng" để đoán ngay viên ngọc tiếp theo!',
    steps: [
      {
        phaseLabel: '🔥 Khởi động (Ôn cũ)',
        emoji: '🎀',
        storyLineVi: 'Công chúa chuẩn bị vòng cổ dự tiệc trà!',
        questionVi: 'Nhìn chuỗi hạt: 🌸 ⭐ 🌸 ⭐ 🌸 [ ? ] — Hạt tiếp theo là gì?',
        options: ['⭐ Ngôi sao', '🌸 Bông hoa', '🍎 Quả táo'],
        correctIndex: 0,
        explanationVi: 'Nhịp lặp là Hoa – Sao – Hoa – Sao → sau Hoa là Sao ⭐!',
      },
      {
        phaseLabel: '🔍 Khám phá bản chất',
        emoji: '🧁',
        storyLineVi: 'Đầu bếp xếp bánh lên khay theo quy luật thật đẹp.',
        questionVi: '🍓 🧁 🍓 🧁 [ ? ] 🧁 — Viên bị che mất là gì?',
        options: ['🧁 Bánh kem', '🍓 Dâu tây', '🍌 Chuối'],
        correctIndex: 1,
        explanationVi: 'Trước 🧁 luôn là 🍓 (Dâu – Bánh – Dâu – Bánh)!',
      },
      {
        phaseLabel: '🌍 Ứng dụng thực tế',
        emoji: '🚦',
        storyLineVi: 'Trên đường tới lâu đài có hàng cờ trang trí.',
        questionVi: 'Đỏ – Xanh – Đỏ – Xanh – Đỏ – [ ? ] — Lá cờ tiếp theo màu gì?',
        options: ['Màu Đỏ', 'Màu Xanh', 'Màu Đen'],
        correctIndex: 1,
        explanationVi: 'Xen kẽ Đỏ và Xanh → sau Đỏ là Xanh!',
      },
      {
        phaseLabel: '🏆 Tổng kết & Mẹo nhớ',
        emoji: '✨',
        storyLineVi: 'Chốt bí kíp Xoắn Ốc Cấp 1 nào!',
        questionVi: 'Khi gặp chuỗi quy luật, bước đầu tiên bé nên làm gì?',
        options: ['Đọc to nhịp lặp (ví dụ A–B–A–B)', 'Đoán bừa không cần nhìn', 'Nhắm mắt chọn'],
        correctIndex: 0,
        explanationVi: 'Đọc to nhịp lặp giúp tai và mắt tìm ra quy luật siêu nhanh!',
      },
    ],
  },
  {
    id: 'sp5-2',
    track: 'age6',
    level: 2,
    levelTag: '🌿 Xoắn Ốc Cấp 2 • Biến Hóa',
    emoji: '🦋',
    titleVi: 'Chặng 2: Quy Luật 3 Hình & Tăng Dần',
    conceptVi: 'Mở rộng từ lặp 2 hình lên lặp 3 hình (ABC) & đếm tăng dần',
    takeawayVi: 'Mẹo nhớ: Khoanh tròn từng cụm 3 hình (A–B–C) hoặc đếm số chấm tăng thêm mỗi bước!',
    steps: [
      {
        phaseLabel: '🔥 Khởi động (Ôn cũ)',
        emoji: '🌈',
        storyLineVi: 'Ôn lại nhịp lặp cũ trước khi nâng cấp nhé!',
        questionVi: '🐱 🐶 🐱 🐶 [ ? ] — Bạn tiếp theo là ai?',
        options: ['🐱 Mèo con', '🐶 Cún con', '🦆 Vịt con'],
        correctIndex: 0,
        explanationVi: 'Mèo – Cún – Mèo – Cún → tiếp theo là Mèo 🐱!',
      },
      {
        phaseLabel: '🔍 Khám phá bản chất',
        emoji: '👑',
        storyLineVi: 'Nâng cấp lên cụm 3 hình giống Spark Math nào!',
        questionVi: '🌸 🦋 ⭐ | 🌸 🦋 ⭐ | 🌸 🦋 [ ? ]',
        options: ['🌸 Hoa', '🦋 Bướm', '⭐ Ngôi sao'],
        correctIndex: 2,
        explanationVi: 'Mỗi cụm có 3 hình: Hoa – Bướm – Sao → thiếu Ngôi sao ⭐!',
      },
      {
        phaseLabel: '🌍 Ứng dụng thực tế',
        emoji: '🪜',
        storyLineVi: 'Bậc thang lên tháp Công Chúa tăng thêm mỗi bước 1 viên đá!',
        questionVi: 'Bậc 1: 1⭐ | Bậc 2: 2⭐ | Bậc 3: 3⭐ | Bậc 4 có mấy ⭐?',
        options: ['3 ngôi sao', '4 ngôi sao', '6 ngôi sao'],
        correctIndex: 1,
        explanationVi: 'Mỗi bậc tăng thêm 1: 1 → 2 → 3 → 4 ngôi sao!',
      },
      {
        phaseLabel: '🏆 Tổng kết & Mẹo nhớ',
        emoji: '🎉',
        storyLineVi: 'Chốt bí kíp Xoắn Ốc Cấp 2!',
        questionVi: 'Với chuỗi 🌸 🦋 ⭐ 🌸 🦋 ⭐, một cụm lặp gồm mấy hình?',
        options: ['2 hình', '3 hình', '5 hình'],
        correctIndex: 1,
        explanationVi: 'Đúng rồi! Cụm lặp gồm 3 hình: Hoa, Bướm, Sao!',
      },
    ],
  },
  {
    id: 'sp5-3',
    track: 'age6',
    level: 3,
    levelTag: '👑 Xoắn Ốc Cấp 3 • Thử Thách Hoàng Gia',
    emoji: '🏰',
    titleVi: 'Chặng 3: Đồng Hồ Tiệc Trà & Suy Luận Logic',
    conceptVi: 'Kết hợp Quy luật + Thời gian + Loại trừ',
    takeawayVi: 'Mẹo nhớ: Dùng quy tắc loại trừ "không phải A, không phải B → chắc chắn là C!"',
    steps: [
      {
        phaseLabel: '🔥 Khởi động (Ôn cũ)',
        emoji: '🍰',
        storyLineVi: 'Khởi động nhanh bằng chuỗi số tăng 2 đơn vị!',
        questionVi: '2 🍓 → 4 🍓 → 6 🍓 → [ ? ] 🍓',
        options: ['7 quả', '8 quả', '10 quả'],
        correctIndex: 1,
        explanationVi: 'Mỗi lần thêm 2 quả: 2 → 4 → 6 → 8 quả dâu!',
      },
      {
        phaseLabel: '🔍 Khám phá bản chất',
        emoji: '⏰',
        storyLineVi: 'Đồng hồ lâu đài điểm giờ mở tiệc trà!',
        questionVi: 'Kim ngắn chỉ số 3, kim dài chỉ số 12. Đang là mấy giờ đúng?',
        options: ['12 giờ', '3 giờ đúng', '6 giờ'],
        correctIndex: 1,
        explanationVi: 'Kim dài chỉ 12, kim ngắn chỉ số nào là giờ đúng đó → 3 giờ!',
      },
      {
        phaseLabel: '🌍 Ứng dụng thực tế',
        emoji: '🎁',
        storyLineVi: 'Thử thách Loại Trừ: Có 3 hộp quà (Đỏ, Vàng, Hồng).',
        questionVi: 'Vương miện KHÔNG ở hộp Đỏ và KHÔNG ở hộp Vàng. Vậy vương miện ở hộp nào?',
        options: ['Hộp Đỏ', 'Hộp Vàng', 'Hộp Hồng'],
        correctIndex: 2,
        explanationVi: 'Loại Đỏ và Vàng → chắc chắn vương miện nằm trong Hộp Hồng!',
      },
      {
        phaseLabel: '🏆 Tổng kết & Mẹo nhớ',
        emoji: '👑',
        storyLineVi: 'Chúc mừng Công Chúa hoàn thành Xoắn Ốc 3 Cấp!',
        questionVi: 'Khi tìm đồ vật bị giấu, cách nào giúp bé chắc chắn 100%?',
        options: ['Gạch bỏ dần các đáp án không thể (Loại trừ)', 'Chọn đại hộp đầu tiên', 'Bỏ qua không tìm'],
        correctIndex: 0,
        explanationVi: 'Phương pháp Loại Trừ là bí kíp tư duy đỉnh cao của toán Singapore!',
      },
    ],
  },

  // === GRADE 3: SỨ MỆNH TRẠM SAO HỎA (3 SPIRAL LEVELS ON PATTERNS, LOGIC & ESTIMATION) ===
  {
    id: 'sp3-1',
    track: 'grade3',
    level: 1,
    levelTag: '🌱 Xoắn Ốc Cấp 1 • Khởi Động Radar',
    emoji: '📡',
    titleVi: 'Chặng 1: Giải Mã Dãy Số Cách Đều',
    conceptVi: 'Tìm công sai của dãy số tăng/giảm đều',
    takeawayVi: 'Mẹo nhớ: Luôn tính hiệu giữa 2 số đứng cạnh nhau để phát hiện bước nhảy cố định!',
    steps: [
      {
        phaseLabel: '🔥 Khởi động (Ôn cũ)',
        emoji: '🔢',
        storyLineVi: 'Radar Sao Hỏa phát tín hiệu số đều đặn!',
        questionVi: 'Tìm số tiếp theo: 5, 10, 15, 20, [ ? ]',
        options: ['22', '25', '30'],
        correctIndex: 1,
        explanationVi: 'Mỗi số tăng thêm 5 đơn vị: 20 + 5 = 25!',
      },
      {
        phaseLabel: '🔍 Khám phá bản chất',
        emoji: '🛰️',
        storyLineVi: 'Tín hiệu nâng độ khó: bước nhảy không tròn chục!',
        questionVi: 'Tìm số còn thiếu: 4, 11, 18, [ ? ], 32',
        options: ['24', '25', '26'],
        correctIndex: 1,
        explanationVi: 'Bước nhảy là +7 (11−4=7; 18−11=7) → 18 + 7 = 25 (và 25 + 7 = 32 chuẩn)!',
      },
      {
        phaseLabel: '🌍 Ứng dụng thực tế',
        emoji: '📅',
        storyLineVi: 'Tàu tiếp tế cập trạm cứ 4 ngày một lần.',
        questionVi: 'Tàu đến ngày mùng 3 tháng 5. Lần cập trạm thứ 4 là ngày nào?',
        options: ['Ngày 12', 'Ngày 15', 'Ngày 19'],
        correctIndex: 1,
        explanationVi: 'Lần 1: ngày 3 → Lần 2: 7 → Lần 3: 11 → Lần 4: 15 (3 + 3×4 = 15)!',
      },
      {
        phaseLabel: '🏆 Tổng kết & Mẹo nhớ',
        emoji: '⚡',
        storyLineVi: 'Chốt bí kíp Xoắn Ốc Cấp 1!',
        questionVi: 'Muốn tìm quy luật dãy số cách đều nhanh nhất, ta làm gì trước?',
        options: ['Tính hiệu hai số liên tiếp (Số sau − Số trước)', 'Cộng tất cả các số lại', 'Nhân số đầu với số cuối'],
        correctIndex: 0,
        explanationVi: 'Hiệu 2 số liên tiếp cho ra ngay bước nhảy của cả dãy!',
      },
    ],
  },
  {
    id: 'sp3-2',
    track: 'grade3',
    level: 2,
    levelTag: '🌿 Xoắn Ốc Cấp 2 • Biến Hóa Quy Luật',
    emoji: '🚀',
    titleVi: 'Chặng 2: Dãy Tăng Bậc & Nhân Đôi (TIMO)',
    conceptVi: 'Mở rộng từ bước nhảy cố định sang bước nhảy tăng dần & cấp số nhân',
    takeawayVi: 'Mẹo nhớ: Nếu hiệu chưa đều, hãy viết hàng hiệu bên dưới — quy luật sẽ lộ diện ngay!',
    steps: [
      {
        phaseLabel: '🔥 Khởi động (Ôn cũ)',
        emoji: '🔄',
        storyLineVi: 'Ôn nhanh dãy giảm đều để làm nóng động cơ!',
        questionVi: '50, 44, 38, 32, [ ? ]',
        options: ['24', '26', '28'],
        correctIndex: 1,
        explanationVi: 'Giảm đều 6 đơn vị mỗi bước: 32 − 6 = 26!',
      },
      {
        phaseLabel: '🔍 Khám phá bản chất',
        emoji: '📈',
        storyLineVi: 'Xoắn ốc nâng cấp: bước nhảy tăng thêm 1 mỗi lần!',
        questionVi: 'Tìm số tiếp theo: 2, 3, 5, 8, 12, [ ? ]',
        options: ['15', '16', '17'],
        correctIndex: 2,
        explanationVi: 'Khoảng cách lần lượt là +1, +2, +3, +4 → tiếp theo là +5: 12 + 5 = 17!',
      },
      {
        phaseLabel: '🌍 Ứng dụng thực tế',
        emoji: '🌱',
        storyLineVi: 'Tảo xanh trong nhà kính Sao Hỏa tăng gấp đôi diện tích mỗi ngày!',
        questionVi: 'Ngày 1 phủ 2 m². Hỏi đến Ngày 5 tảo phủ bao nhiêu m²?',
        options: ['10 m²', '16 m²', '32 m²'],
        correctIndex: 2,
        explanationVi: 'Ngày 1: 2 → Ngày 2: 4 → Ngày 3: 8 → Ngày 4: 16 → Ngày 5: 32 m²!',
      },
      {
        phaseLabel: '🏆 Tổng kết & Mẹo nhớ',
        emoji: '🧠',
        storyLineVi: 'Chốt bí kíp Xoắn Ốc Cấp 2!',
        questionVi: 'Trong dãy 2, 3, 5, 8, 12 — tại sao không phải dãy cách đều?',
        options: ['Vì khoảng cách tăng dần (+1, +2, +3, +4)', 'Vì toàn số chẵn', 'Vì không có quy luật'],
        correctIndex: 0,
        explanationVi: 'Kỹ thuật "Dãy hiệu" giúp giải mọi bài dãy số TIMO/Kangaroo!',
      },
    ],
  },
  {
    id: 'sp3-3',
    track: 'grade3',
    level: 3,
    levelTag: '👑 Xoắn Ốc Cấp 3 • Thử Thách Chỉ Huy',
    emoji: '🪐',
    titleVi: 'Chặng 3: Chu Kỳ Lịch & Suy Luận Logic',
    conceptVi: 'Ứng dụng phép chia có dư vào Chu Kỳ lặp & Bảng loại trừ',
    takeawayVi: 'Mẹo nhớ: Bài toán "hình thứ N trong chuỗi lặp k hình" → lấy N chia cho k rồi xem SỐ DƯ!',
    steps: [
      {
        phaseLabel: '🔥 Khởi động (Ôn cũ)',
        emoji: '🧩',
        storyLineVi: 'Kết nối kiến thức quy luật chu kỳ với phép chia có dư!',
        questionVi: 'Đèn tín hiệu sáng theo chu kỳ 3 màu: Đỏ – Vàng – Xanh. Đèn thứ 6 màu gì?',
        options: ['Đỏ', 'Vàng', 'Xanh'],
        correctIndex: 2,
        explanationVi: '6 chia hết cho 3 → đúng màu cuối chu kỳ là Xanh!',
      },
      {
        phaseLabel: '🔍 Khám phá bản chất',
        emoji: '🔦',
        storyLineVi: 'Thử thách Spark Math: Hỏi đèn thứ 14 mà không cần vẽ hết!',
        questionVi: 'Chu kỳ 3 màu (Đỏ – Vàng – Xanh). Vì 14 ÷ 3 = 4 dư 2, đèn thứ 14 màu gì?',
        options: ['Đỏ (dư 1)', 'Vàng (dư 2)', 'Xanh (chia hết)'],
        correctIndex: 1,
        explanationVi: '14 ÷ 3 = 4 chu kỳ dư 2 → đếm 2 màu trong chu kỳ: Đỏ (1), Vàng (2) → Vàng!',
      },
      {
        phaseLabel: '🌍 Ứng dụng thực tế',
        emoji: '📆',
        storyLineVi: 'Lập lịch trực trạm vũ trụ theo tuần 7 ngày!',
        questionVi: 'Hôm nay là Thứ Hai. Hỏi 15 ngày nữa là Thứ mấy? (Gợi ý: 15 ÷ 7 = 2 dư 1)',
        options: ['Thứ Hai', 'Thứ Ba', 'Chủ Nhật'],
        correctIndex: 1,
        explanationVi: '14 ngày nữa quay lại Thứ Hai → dư 1 ngày là Thứ Ba!',
      },
      {
        phaseLabel: '🏆 Tổng kết & Mẹo nhớ',
        emoji: '🏆',
        storyLineVi: 'Chúc mừng Chỉ Huy chinh phục Xoắn Ốc 3 Cấp!',
        questionVi: 'Để tìm phần tử thứ 100 trong chuỗi lặp 4 hình, cách thông minh nhất là gì?',
        options: ['Chia 100 cho 4 và xem số dư', 'Vẽ đủ 100 hình ra giấy', 'Cộng 100 + 4'],
        correctIndex: 0,
        explanationVi: '100 ÷ 4 = 25 (dư 0) → là hình thứ 4 ngay lập tức! Tư duy toán học thật tuyệt!',
      },
    ],
  },
];

export function getUdscProblems(track: AgeTrack): UdscProblem[] {
  return UDSC_PROBLEMS.filter((p) => p.track === track);
}

export function getSpiralChapters(track: AgeTrack): SpiralChapter[] {
  return SPIRAL_CHAPTERS.filter((c) => c.track === track);
}
