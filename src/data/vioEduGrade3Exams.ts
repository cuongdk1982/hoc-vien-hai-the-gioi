export type VioSection = 'math-vi' | 'math-en' | 'vietnamese';
export type VioQuestionKind = 'mcq' | 'fill';

export interface VioEduQuestion {
  id: string;
  section: VioSection;
  topic: string;
  kind: VioQuestionKind;
  prompt: string;
  options?: string[]; // 4 options for 'mcq'
  correctIndex?: number; // 0..3 for 'mcq'
  fillAnswer?: string; // normalized answer string for 'fill' (e.g. '84')
  fillUnit?: string; // display unit suffix next to input (e.g. 'cm', 'bạn', 'xe')
  explanation: string;
}

export interface VioEduExam {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  difficultyLabel: string;
  questions: VioEduQuestion[]; // Always exactly 30: 24 math-vi + 3 math-en + 3 vietnamese
}

export const VIO_TOPICS = [
  'Nhân chia & Bảng tính',
  'Phép chia có dư',
  'Biểu thức & Tìm x',
  'Gấp – Giảm & Một phần mấy',
  'Toán lời văn & Rút về đơn vị',
  'Đơn vị đo & Thời gian',
  'Hình học & Chu vi',
  'Tư duy & Vận dụng cao',
  'Toán Tiếng Anh (Math EN)',
  'Tiếng Việt VioEdu',
] as const;

// Deterministic numeric distractors (always 4 distinct values, deterministic position)
function makeNumMcq(
  answer: number,
  offsets: [number, number, number],
  seed: number,
  unit = ''
): { options: string[]; correctIndex: number } {
  const vals: number[] = [answer];
  for (const off of offsets) {
    let cand = answer + off;
    while (cand < 0 || vals.includes(cand)) {
      cand += off >= 0 ? 1 : 2;
      if (cand < 0) cand = answer + Math.abs(off) + vals.length;
    }
    vals.push(cand);
  }
  const fmt = (n: number) => (unit ? `${n} ${unit}` : String(n));
  const correctPos = seed % 4;
  const arranged = [vals[1], vals[2], vals[3]];
  arranged.splice(correctPos, 0, vals[0]);
  return {
    options: arranged.map(fmt),
    correctIndex: correctPos,
  };
}

// ============================================================================
// 30 HANDCRAFTED VIOEDU MATH-IN-ENGLISH QUESTIONS (3 per exam × 10 exams)
// ============================================================================
const MATH_EN_POOL: Omit<VioEduQuestion, 'id'>[] = [
  // Exam 1
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'Calculate the product of 14 and 6. (Product = tích)',
    options: ['74', '84', '86', '94'],
    correctIndex: 1,
    explanation: 'Product = phép nhân (tích). Ta có: 14 × 6 = 84.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'fill',
    prompt: 'There are 36 apples shared equally into 4 baskets. How many apples are in each basket?',
    fillAnswer: '9',
    fillUnit: 'apples',
    explanation: 'Shared equally = chia đều. Mỗi giỏ có: 36 ÷ 4 = 9 (quả táo).',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'What is the perimeter of a square with a side length of 15 cm?',
    options: ['30 cm', '45 cm', '60 cm', '75 cm'],
    correctIndex: 2,
    explanation: 'Perimeter of a square = chu vi hình vuông = cạnh × 4 = 15 × 4 = 60 cm.',
  },
  // Exam 2
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'Find the remainder when 47 is divided by 5. (Remainder = số dư)',
    options: ['1', '2', '3', '4'],
    correctIndex: 1,
    explanation: '47 ÷ 5 = 9 dư 2 (vì 9 × 5 = 45, 47 − 45 = 2). Remainder = 2.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'fill',
    prompt: 'Anna has 28 stickers. Ben has twice as many stickers as Anna. How many stickers does Ben have?',
    fillAnswer: '56',
    fillUnit: 'stickers',
    explanation: 'Twice as many = gấp 2 lần. Số sticker của Ben: 28 × 2 = 56.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'Which number comes next in the pattern: 4, 9, 14, 19, ___ ?',
    options: ['22', '23', '24', '25'],
    correctIndex: 2,
    explanation: 'Mỗi số tăng thêm 5 đơn vị (4 + 5 = 9, ..., 19 + 5 = 24).',
  },
  // Exam 3
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'What is one-quarter (1/4) of 48?',
    options: ['10', '12', '14', '16'],
    correctIndex: 1,
    explanation: 'One-quarter = một phần tư (1/4). Ta có: 48 ÷ 4 = 12.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'fill',
    prompt: 'A rectangle has a length of 18 m and a width of 12 m. Find its perimeter (in m).',
    fillAnswer: '60',
    fillUnit: 'm',
    explanation: 'Perimeter of a rectangle = (length + width) × 2 = (18 + 12) × 2 = 60 m.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'How many minutes are there in 2 hours and 15 minutes?',
    options: ['115 minutes', '125 minutes', '135 minutes', '145 minutes'],
    correctIndex: 2,
    explanation: '1 hour = 60 minutes → 2 hours = 120 minutes → 120 + 15 = 135 minutes.',
  },
  // Exam 4
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'Find the sum of the greatest 2-digit number and the smallest 3-digit number.',
    options: ['189', '199', '200', '209'],
    correctIndex: 1,
    explanation: 'Greatest 2-digit number = 99; smallest 3-digit number = 100. Sum = 99 + 100 = 199.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'fill',
    prompt: 'Each box holds 8 pencils. How many pencils are in 9 boxes altogether?',
    fillAnswer: '72',
    fillUnit: 'pencils',
    explanation: 'Altogether = tất cả. Số bút chì: 8 × 9 = 72 (chiếc).',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'What is the value of: 100 − 6 × 9 ?',
    options: ['46', '54', '56', '846'],
    correctIndex: 0,
    explanation: 'Nhân trước, trừ sau: 6 × 9 = 54 → 100 − 54 = 46.',
  },
  // Exam 5
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'Find the quotient of 84 divided by 7. (Quotient = thương)',
    options: ['11', '12', '13', '14'],
    correctIndex: 1,
    explanation: 'Quotient = thương của phép chia. Ta có: 84 ÷ 7 = 12.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'fill',
    prompt: 'Tom had 95 marbles. He gave 27 marbles to his brother. How many marbles does Tom have left?',
    fillAnswer: '68',
    fillUnit: 'marbles',
    explanation: 'Have left = còn lại. Số bi còn lại của Tom: 95 − 27 = 68.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'If today is Wednesday, what day of the week will it be in 10 days?',
    options: ['Friday', 'Saturday', 'Sunday', 'Monday'],
    correctIndex: 1,
    explanation: 'Sau 7 ngày lại là Wednesday (Thứ Tư). Dư 3 ngày nữa: Thursday (1), Friday (2), Saturday (3) → Thứ Bảy.',
  },
  // Exam 6
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'The radius of a circle is 14 cm. What is its diameter? (Diameter = đường kính)',
    options: ['7 cm', '24 cm', '28 cm', '42 cm'],
    correctIndex: 2,
    explanation: 'Diameter (đường kính) = 2 × Radius (bán kính) = 2 × 14 = 28 cm.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'fill',
    prompt: 'Find the missing number x:  x ÷ 6 = 13',
    fillAnswer: '78',
    fillUnit: '',
    explanation: 'Muốn tìm số bị chia x: x = 13 × 6 = 78.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'Which mass is the heaviest? (Heaviest = nặng nhất)',
    options: ['950 g', '1 kg 50 g', '1000 g', '890 g'],
    correctIndex: 1,
    explanation: 'Đổi ra gam: 1 kg 50 g = 1050 g (lớn nhất trong 950 g, 1050 g, 1000 g, 890 g).',
  },
  // Exam 7
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'There are 5 rows of chairs with 12 chairs in each row. How many chairs are there in total?',
    options: ['50', '55', '60', '65'],
    correctIndex: 2,
    explanation: 'Total = tổng cộng. 5 × 12 = 60 (chiếc ghế).',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'fill',
    prompt: 'What is the difference between 420 and 165? (Difference = hiệu)',
    fillAnswer: '255',
    fillUnit: '',
    explanation: 'Difference = phép trừ (hiệu). Ta có: 420 − 165 = 255.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'A triangle has sides of 13 cm, 17 cm, and 20 cm. What is its perimeter?',
    options: ['40 cm', '48 cm', '50 cm', '52 cm'],
    correctIndex: 2,
    explanation: 'Chu vi hình tam giác = tổng 3 cạnh = 13 + 17 + 20 = 50 cm.',
  },
  // Exam 8
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'Lisa reads 9 pages every day. How many pages does she read in 1 week (7 days)?',
    options: ['54 pages', '63 pages', '72 pages', '81 pages'],
    correctIndex: 1,
    explanation: '1 week = 7 days. Số trang đọc trong 1 tuần: 9 × 7 = 63 trang.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'fill',
    prompt: 'A square has a perimeter of 36 cm. How long is each side of the square (in cm)?',
    fillAnswer: '9',
    fillUnit: 'cm',
    explanation: 'Cạnh hình vuông = Chu vi ÷ 4 = 36 ÷ 4 = 9 cm.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'Find the next number in the sequence: 3, 6, 12, 24, ___',
    options: ['36', '42', '48', '54'],
    correctIndex: 2,
    explanation: 'Mỗi số gấp đôi số đứng trước: 24 × 2 = 48.',
  },
  // Exam 9
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'Half of a number is 27. What is the number? (Half = một nửa)',
    options: ['44', '52', '54', '56'],
    correctIndex: 2,
    explanation: 'Một nửa của số đó là 27 → Số đó là 27 × 2 = 54.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'fill',
    prompt: 'Convert 3 m 45 cm into centimeters (cm).',
    fillAnswer: '345',
    fillUnit: 'cm',
    explanation: '1 m = 100 cm → 3 m = 300 cm → 300 + 45 = 345 cm.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'Which expression gives the LARGEST result?',
    options: ['25 × 3', '18 × 4', '96 − 19', '16 × 5'],
    correctIndex: 3,
    explanation: 'Tính từng biểu thức: 25×3=75; 18×4=72; 96−19=77; 16×5=80 → 16 × 5 lớn nhất!',
  },
  // Exam 10
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'A ribbon is 90 cm long. Mai cuts off 1/3 of the ribbon. How many centimeters are LEFT?',
    options: ['30 cm', '45 cm', '60 cm', '70 cm'],
    correctIndex: 2,
    explanation: 'Đoạn cắt đi: 90 ÷ 3 = 30 cm. Đoạn còn lại (LEFT): 90 − 30 = 60 cm.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'fill',
    prompt: 'Evaluate: (15 + 25) × 3 − 40 = ?',
    fillAnswer: '80',
    fillUnit: '',
    explanation: 'Trong ngoặc trước: 15 + 25 = 40 → 40 × 3 = 120 → 120 − 40 = 80.',
  },
  {
    section: 'math-en',
    topic: 'Toán Tiếng Anh (Math EN)',
    kind: 'mcq',
    prompt: 'There are 29 students going on a trip. Each van holds 6 students. What is the LEAST number of vans needed?',
    options: ['4 vans', '5 vans', '6 vans', '7 vans'],
    correctIndex: 1,
    explanation: '29 ÷ 6 = 4 (dư 5 học sinh). Cần thêm 1 xe cho 5 bạn dư → ít nhất 4 + 1 = 5 xe!',
  },
];

// ============================================================================
// 30 HANDCRAFTED VIETNAMESE VIOEDU GRADE 3 QUESTIONS (3 per exam × 10 exams)
// ============================================================================
const VIETNAMESE_POOL: Omit<VioEduQuestion, 'id'>[] = [
  // Exam 1
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Từ nào dưới đây ĐỒNG NGHĨA với từ "chăm chỉ"?',
    options: ['lười biếng', 'siêng năng', 'vui vẻ', 'nhanh nhẹn'],
    correctIndex: 1,
    explanation: '"Siêng năng" có nghĩa giống với "chăm chỉ" (cần cù, chịu khó).',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Câu văn "Mặt trời như quả cầu lửa khổng lồ" sử dụng biện pháp nghệ thuật nào?',
    options: ['So sánh', 'Nhân hóa', 'Điệp ngữ', 'Nói quá'],
    correctIndex: 0,
    explanation: 'Có từ so sánh "như" đối chiếu "Mặt trời" với "quả cầu lửa khổng lồ".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Chọn từ viết ĐÚNG chính tả trong các từ sau:',
    options: ['chong sáng', 'trong sáng', 'xong sáng', 'dòng dáng'],
    correctIndex: 1,
    explanation: '"Trong sáng" viết đúng với âm đầu "tr" và "s".',
  },
  // Exam 2
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Từ nào dưới đây là từ chỉ ĐẶC ĐIỂM?',
    options: ['chạy nhảy', 'quyển sách', 'rực rỡ', 'cô giáo'],
    correctIndex: 2,
    explanation: '"Rực rỡ" chỉ đặc điểm màu sắc/ánh sáng; "chạy nhảy" là hoạt động; "quyển sách, cô giáo" là sự vật.',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Câu "Chị gió khẽ hát ru những tán lá ngủ say" sử dụng biện pháp nào?',
    options: ['So sánh', 'Nhân hóa', 'Liệt kê', 'Chơi chữ'],
    correctIndex: 1,
    explanation: 'Gọi gió là "Chị", dùng hoạt động của người ("hát ru", "ngủ say") → Biện pháp Nhân hóa.',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Điền tiếng thích hợp vào thành ngữ: "Có công mài sắt, có ngày nên ..."',
    options: ['dao', 'kim', 'búa', 'kiếm'],
    correctIndex: 1,
    explanation: 'Tục ngữ quen thuộc: "Có công mài sắt, có ngày nên kim" (khuyên kiên trì).',
  },
  // Exam 3
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Cặp từ nào dưới đây là cặp từ TRÁI NGHĨA?',
    options: ['cao lớn – vạm vỡ', 'dũng cảm – nhút nhát', 'yêu thương – quý mến', 'xinh đẹp – dễ thương'],
    correctIndex: 1,
    explanation: '"Dũng cảm" trái nghĩa hoàn toàn với "nhút nhát".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Cuối câu cảm "Ôi, bầu trời hôm nay đẹp quá..." cần đặt dấu câu nào?',
    options: ['Dấu chấm (.)', 'Dấu hỏi chấm (?)', 'Dấu chấm than (!)', 'Dấu phẩy (,)'],
    correctIndex: 2,
    explanation: 'Câu bộc lộ cảm xúc ngạc nhiên, khen ngợi kết thúc bằng dấu chấm than (!).',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Dòng nào gồm toàn các từ chỉ HOẠT ĐỘNG?',
    options: ['đọc sách, viết bài, đá bóng', 'bàn ghế, bảng đen, phấn trắng', 'cao vút, xanh biếc, dịu dàng', 'học sinh, thầy giáo, lớp học'],
    correctIndex: 0,
    explanation: '"Đọc sách, viết bài, đá bóng" đều là các từ chỉ hoạt động.',
  },
  // Exam 4
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Chọn câu viết ĐÚNG chính tả l / n:',
    options: ['Hoa sen lở rộ trong đầm.', 'Hoa sen nở rộ trong đầm.', 'Cánh đồng núa chín vàng.', 'Bé chăm chỉ nàm bài tập.'],
    correctIndex: 1,
    explanation: 'Đúng là "nở rộ", "lúa chín", "làm bài tập".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Trong câu "Trên cành cao, đàn chim sơn ca hót líu lo", bộ phận trả lời cho câu hỏi "Ở đâu?" là:',
    options: ['đàn chim sơn ca', 'hót líu lo', 'Trên cành cao', 'chim sơn ca'],
    correctIndex: 2,
    explanation: '"Trên cành cao" chỉ địa điểm, trả lời cho câu hỏi "Ở đâu?".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Câu tục ngữ "Uống nước nhớ nguồn" khuyên chúng ta điều gì?',
    options: ['Tiết kiệm nước sạch', 'Biết ơn những người đi trước', 'Đi du lịch nhiều nơi', 'Học giỏi môn Địa lí'],
    correctIndex: 1,
    explanation: '"Uống nước nhớ nguồn" nhắc nhở lòng biết ơn tổ tiên, thầy cô, cha mẹ.',
  },
  // Exam 5
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Từ nào viết SAI chính tả trong các từ sau?',
    options: ['xinh xắn', 'sạch sẽ', 'sung xướng', 'sáng suốt'],
    correctIndex: 2,
    explanation: 'Viết đúng phải là "sung sướng" (cả hai tiếng đều dùng âm đầu "s").',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Câu nào thuộc kiểu câu "Ai làm gì?"',
    options: ['Em bé là học sinh lớp 3.', 'Các bạn nhỏ đang tưới cây trong vườn.', 'Bông hoa hồng rất thơm.', 'Bầu trời mùa thu trong xanh.'],
    correctIndex: 1,
    explanation: 'Vị ngữ "đang tưới cây trong vườn" trả lời cho câu hỏi "làm gì?".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Từ nào KHÔNG cùng nhóm nghĩa với các từ còn lại?',
    options: ['bút mực', 'thước kẻ', 'cục tẩy', 'xe đạp'],
    correctIndex: 3,
    explanation: '"Bút mực, thước kẻ, cục tẩy" là đồ dùng học tập; "xe đạp" là phương tiện giao thông.',
  },
  // Exam 6
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Trong câu "Mùa xuân đến, cây cối đâm chồi nảy lộc", bộ phận "Mùa xuân đến" trả lời cho câu hỏi nào?',
    options: ['Ở đâu?', 'Khi nào?', 'Vì sao?', 'Bằng gì?'],
    correctIndex: 1,
    explanation: '"Mùa xuân đến" chỉ thời gian → trả lời câu hỏi "Khi nào?".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Hình ảnh so sánh trong câu "Trẻ em như búp trên cành" so sánh sự vật nào với nhau?',
    options: ['Trẻ em – búp trên cành', 'Trẻ em – cành cây', 'Búp – chiếc lá', 'Trẻ em – mùa xuân'],
    correctIndex: 0,
    explanation: 'Bác Hồ so sánh "Trẻ em" với "búp trên cành" qua từ so sánh "như".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Điền tiếng thích hợp: "Một cây làm chẳng nên non / Ba cây chụm lại nên ... núi cao."',
    options: ['ngọn', 'hòn', 'đỉnh', 'dãy'],
    correctIndex: 1,
    explanation: 'Ca dao: "Ba cây chụm lại nên hòn núi cao" (ca ngợi tinh thần đoàn kết).',
  },
  // Exam 7
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Chọn từ viết ĐÚNG chính tả r / d / gi:',
    options: ['rành rọt', 'dành rọt', 'giành giọt', 'rành dọt'],
    correctIndex: 0,
    explanation: '"Rành rọt" (rõ ràng, mạch lạc) đều viết với âm đầu "r".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Câu nào dưới đây là câu KHIẾN (câu nêu yêu cầu, đề nghị)?',
    options: ['Hôm nay trời nắng đẹp quá!', 'Bạn hãy giữ trật tự trong thư viện nhé!', 'Cậu đi học bằng gì?', 'Mèo con đang nằm ngủ.'],
    correctIndex: 1,
    explanation: 'Có từ cầu khiến "hãy ... nhé!" nêu lời đề nghị lịch sự.',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Từ nào ĐỒNG NGHĨA với "tổ quốc"?',
    options: ['làng xóm', 'đất nước', 'thành phố', 'ngôi trường'],
    correctIndex: 1,
    explanation: '"Đất nước", "giang sơn", "non sông" đồng nghĩa với "tổ quốc".',
  },
  // Exam 8
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Dấu phẩy trong câu "Em rất thích môn Toán, Tiếng Việt và Tiếng Anh." có tác dụng gì?',
    options: ['Kết thúc câu kể', 'Ngăn cách các bộ phận cùng chức vụ liệt kê', 'Báo hiệu lời nói trực tiếp', 'Thể hiện sự ngạc nhiên'],
    correctIndex: 1,
    explanation: 'Dấu phẩy ngăn cách các môn học được liệt kê trong câu.',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Tìm từ chỉ SỰ VẬT trong câu: "Đàn bướm vàng rập rờn bay lượn."',
    options: ['rập rờn', 'bay lượn', 'đàn bướm', 'vàng'],
    correctIndex: 2,
    explanation: '"Đàn bướm" chỉ sự vật; "vàng, rập rờn" chỉ đặc điểm; "bay lượn" chỉ hoạt động.',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Thành ngữ "Thẳng như ruột ngựa" chỉ tính cách gì của con người?',
    options: ['Chạy rất nhanh', 'Thẳng thắn, nghĩ sao nói vậy', 'Hiền lành, ít nói', 'Thích nuôi ngựa'],
    correctIndex: 1,
    explanation: '"Thẳng như ruột ngựa" khen người ngay thẳng, bộc trực, không giấu giếm.',
  },
  // Exam 9
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Trong câu "Ông mặt trời thức dậy, mỉm cười tỏa nắng xuống sân trường", sự vật nào được nhân hóa?',
    options: ['sân trường', 'nắng', 'mặt trời', 'học sinh'],
    correctIndex: 2,
    explanation: '"Mặt trời" được gọi là "Ông" và làm các hành động như người: "thức dậy, mỉm cười".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Từ nào trái nghĩa với "khiêm tốn"?',
    options: ['lễ phép', 'kiêu căng', 'thật thà', 'hiền hậu'],
    correctIndex: 1,
    explanation: '"Kiêu căng" (tự cao, khoe khoang) trái nghĩa với "khiêm tốn".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Chọn câu viết ĐÚNG chính tả ch / tr:',
    options: ['Chú chim sẻ đậu trên cành che.', 'Chú chim sẻ đậu trên cành tre.', 'Trú chim sẻ đậu trên cành tre.', 'Chú trim sẻ đậu trên cành tre.'],
    correctIndex: 1,
    explanation: 'Đúng chính tả là "chú chim", "cành tre".',
  },
  // Exam 10
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Câu "Vì chăm chỉ ôn luyện nên Minh đạt giải Vàng VioEdu." có bộ phận "Vì chăm chỉ ôn luyện" trả lời cho câu hỏi nào?',
    options: ['Khi nào?', 'Ở đâu?', 'Vì sao?', 'Như thế nào?'],
    correctIndex: 2,
    explanation: 'Bộ phận bắt đầu bằng "Vì..." nêu nguyên nhân → trả lời câu hỏi "Vì sao?".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Từ nào thuộc kiểu câu "Ai thế nào?"',
    options: ['Mẹ đang nấu cơm tối.', 'Tiếng suối chảy róc rách thật êm tai.', 'Anh Nam là lớp trưởng.', 'Bố chở em đi học.'],
    correctIndex: 1,
    explanation: '"Thật êm tai" nêu đặc điểm của tiếng suối → kiểu câu "Ai (cái gì) thế nào?".',
  },
  {
    section: 'vietnamese',
    topic: 'Tiếng Việt VioEdu',
    kind: 'mcq',
    prompt: 'Điền tiếng đúng vào tục ngữ: "Học thầy không tày học ..."',
    options: ['sách', 'bạn', 'anh', 'mạng'],
    correctIndex: 1,
    explanation: 'Tục ngữ: "Học thầy không tày học bạn" — đề cao việc học hỏi lẫn nhau từ bạn bè.',
  },
];

// ============================================================================
// BUILD 10 FULL 30-QUESTION VIOEDU SCHOOL-LEVEL EXAMS (300 UNIQUE QUESTIONS!)
// Every single math calculation is computed by exact verified formulas!
// ============================================================================
const EXAM_META = [
  { title: 'Đề số 01 — Khởi Động Cấp Trường', subtitle: 'Nền tảng vững chắc • Chuẩn cấu trúc 30 câu', diff: 'Cấp Trường • Chuẩn 1' },
  { title: 'Đề số 02 — Phép Chia Có Dư & Biểu Thức', subtitle: 'Trọng tâm số dư lớn nhất & ngoặc đơn', diff: 'Cấp Trường • Chuẩn 2' },
  { title: 'Đề số 03 — Gấp Giảm & Rút Về Đơn Vị', subtitle: 'Trọng tâm bài toán lời văn 2 bước', diff: 'Cấp Trường • Chuẩn 3' },
  { title: 'Đề số 04 — Đơn Vị Đo & Xem Đồng Hồ', subtitle: 'Đổi m/dm/cm/mm, kg/g & tính giờ phút', diff: 'Cấp Trường • Chuẩn 4' },
  { title: 'Đề số 05 — Hình Học, Chu Vi & Góc Vuông', subtitle: 'Hình chữ nhật, hình vuông, hình tròn', diff: 'Cấp Trường • Chuẩn 5' },
  { title: 'Đề số 06 — Bẫy Lời Văn & Xếp Hàng Có Dư', subtitle: 'Tránh bẫy đọc lướt vòng Cấp Trường', diff: 'Cấp Trường • Nâng cao 1' },
  { title: 'Đề số 07 — Tìm X Nâng Cao & Một Phần Mấy', subtitle: 'Luyện giải nhanh tìm thành phần chưa biết', diff: 'Cấp Trường • Nâng cao 2' },
  { title: 'Đề số 08 — Tư Duy Logic, Dãy Số & Lịch', subtitle: 'Luyện các câu phân loại giành giải Bạc–Vàng', diff: 'Cấp Trường • Nâng cao 3' },
  { title: 'Đề số 09 — Tổng Ôn Sát Đề Chung Kết', subtitle: 'Độ khó tương đương đề thi thật cấp Trường', diff: 'Cấp Trường • Thi Thử VIP 1' },
  { title: 'Đề số 10 — Chinh Phục Huy Chương Vàng', subtitle: 'Tổng hợp toàn diện 10 chủ điểm VioEdu Lớp 3', diff: 'Cấp Trường • Thi Thử VIP 2' },
];

function buildExamQuestions(examIdx: number): VioEduQuestion[] {
  const n = examIdx; // 0..9
  const qs: VioEduQuestion[] = [];
  const pfx = `v3e${n + 1}`;

  // Q1: Bảng nhân/chia kèm đơn vị đo (MCQ)
  {
    const divs = [3, 4, 5, 6, 7, 8, 9, 6, 7, 8];
    const mults = [7, 8, 9, 6, 8, 7, 5, 9, 6, 9];
    const units = ['dm', 'cm', 'kg', 'lít', 'm', 'dm', 'cm', 'kg', 'm', 'dm'];
    const d = divs[n];
    const k = 4 + (n % 5);
    const dividend = d * k;
    const m = mults[n];
    const add = 12 + n * 3;
    const ans = k * m + add;
    const u = units[n];
    const { options, correctIndex } = makeNumMcq(ans, [-4, 6, 10], n + 1, u);
    qs.push({
      id: `${pfx}-q1`,
      section: 'math-vi',
      topic: 'Nhân chia & Bảng tính',
      kind: 'mcq',
      prompt: `Tính kết quả phép tính sau: ${dividend} ${u} : ${d} × ${m} + ${add} ${u} = ?`,
      options,
      correctIndex,
      explanation: `Tính lần lượt từ trái sang phải: ${dividend} : ${d} = ${k}; ${k} × ${m} = ${k * m}; ${k * m} + ${add} = ${ans} ${u}.`,
    });
  }

  // Q2: Nhân số có 2 chữ số với số có 1 chữ số (FILL)
  {
    const a = 24 + n * 7; // 24, 31, 38, 45, 52, 59, 66, 73, 80, 87
    const b = 3 + (n % 6); // 3..8
    const ans = a * b;
    qs.push({
      id: `${pfx}-q2`,
      section: 'math-vi',
      topic: 'Nhân chia & Bảng tính',
      kind: 'fill',
      prompt: `Điền số thích hợp vào ô trống: ${a} × ${b} = ?`,
      fillAnswer: String(ans),
      explanation: `Đặt tính nhân: ${a} × ${b} = ${ans}.`,
    });
  }

  // Q3: Nhân số có 3 chữ số với số có 1 chữ số (MCQ)
  {
    const a = 114 + n * 23; // 114..321
    const b = 2 + (n % 3); // 2, 3, 4
    const ans = a * b;
    const { options, correctIndex } = makeNumMcq(ans, [-10, 10, 20], n + 2);
    qs.push({
      id: `${pfx}-q3`,
      section: 'math-vi',
      topic: 'Nhân chia & Bảng tính',
      kind: 'mcq',
      prompt: `Tích của ${a} và ${b} là bao nhiêu?`,
      options,
      correctIndex,
      explanation: `Tích = phép nhân: ${a} × ${b} = ${ans}.`,
    });
  }

  // Q4: Chia số có 3 chữ số cho số có 1 chữ số (FILL)
  {
    const divs = [3, 4, 5, 6, 7, 4, 3, 6, 5, 8];
    const quots = [42, 36, 48, 35, 29, 54, 67, 43, 64, 37];
    const d = divs[n];
    const q = quots[n];
    const a = d * q;
    qs.push({
      id: `${pfx}-q4`,
      section: 'math-vi',
      topic: 'Nhân chia & Bảng tính',
      kind: 'fill',
      prompt: `Thực hiện phép chia: ${a} : ${d} = ?`,
      fillAnswer: String(q),
      explanation: `Đặt tính chia từ trái sang phải: ${a} : ${d} = ${q}.`,
    });
  }

  // Q5: Phép chia có dư — tìm thương và số dư (MCQ)
  {
    const divs = [5, 6, 7, 8, 9, 4, 6, 7, 8, 9];
    const quots = [9, 8, 7, 9, 6, 15, 12, 11, 12, 10];
    const rems = [3, 5, 4, 6, 7, 3, 4, 5, 3, 8];
    const d = divs[n];
    const q = quots[n];
    const r = rems[n];
    const a = d * q + r;
    const correctTxt = `Thương là ${q}, số dư là ${r}`;
    const distractors = [
      `Thương là ${q - 1}, số dư là ${r + 1}`,
      `Thương là ${q}, số dư là ${r === 1 ? 2 : r - 1}`,
      `Thương là ${q + 1}, số dư là ${r}`,
    ];
    const pos = (n + 1) % 4;
    const opts = [...distractors];
    opts.splice(pos, 0, correctTxt);
    qs.push({
      id: `${pfx}-q5`,
      section: 'math-vi',
      topic: 'Phép chia có dư',
      kind: 'mcq',
      prompt: `Trong phép chia ${a} : ${d}, thương và số dư lần lượt là bao nhiêu?`,
      options: opts,
      correctIndex: pos,
      explanation: `Vì ${d} × ${q} = ${d * q} và ${a} − ${d * q} = ${r} (< ${d}) nên thương là ${q}, số dư là ${r}.`,
    });
  }

  // Q6: Phép chia có dư — tìm số bị chia khi biết số dư LỚN NHẤT có thể (FILL — siêu hay gặp trên VioEdu!)
  {
    const divs = [6, 7, 8, 9, 5, 6, 8, 7, 9, 8];
    const quots = [12, 11, 10, 9, 16, 15, 13, 14, 12, 15];
    const d = divs[n];
    const q = quots[n];
    const maxRem = d - 1;
    const ans = d * q + maxRem;
    qs.push({
      id: `${pfx}-q6`,
      section: 'math-vi',
      topic: 'Phép chia có dư',
      kind: 'fill',
      prompt: `Trong một phép chia cho ${d}, thương bằng ${q} và số dư là số dư LỚN NHẤT có thể. Tìm số bị chia.`,
      fillAnswer: String(ans),
      explanation: `Số dư lớn nhất có thể khi chia cho ${d} là ${d} − 1 = ${maxRem}. Số bị chia = ${q} × ${d} + ${maxRem} = ${ans}.`,
    });
  }

  // Q7: Giá trị biểu thức — nhân chia trước, cộng trừ sau (MCQ)
  {
    const base = 120 + n * 25;
    const x = 6 + (n % 4);
    const y = 7 + (n % 5);
    const isSub = n % 2 === 0;
    const ans = isSub ? base - x * y : base + x * y;
    const { options, correctIndex } = makeNumMcq(ans, [-10, 12, 18], n + 3);
    qs.push({
      id: `${pfx}-q7`,
      section: 'math-vi',
      topic: 'Biểu thức & Tìm x',
      kind: 'mcq',
      prompt: `Tính giá trị biểu thức: A = ${base} ${isSub ? '−' : '+'} ${x} × ${y}`,
      options,
      correctIndex,
      explanation: `Thực hiện nhân trước: ${x} × ${y} = ${x * y}. Sau đó: ${base} ${isSub ? '−' : '+'} ${x * y} = ${ans}.`,
    });
  }

  // Q8: Giá trị biểu thức có dấu ngoặc (FILL)
  {
    const a = 28 + n * 6;
    const b = 12 + n * 4;
    const mult = 3 + (n % 4);
    const ans = (a + b) * mult;
    qs.push({
      id: `${pfx}-q8`,
      section: 'math-vi',
      topic: 'Biểu thức & Tìm x',
      kind: 'fill',
      prompt: `Tính giá trị của biểu thức có ngoặc: (${a} + ${b}) × ${mult} = ?`,
      fillAnswer: String(ans),
      explanation: `Tính trong ngoặc trước: ${a} + ${b} = ${a + b}. Sau đó nhân: ${a + b} × ${mult} = ${ans}.`,
    });
  }

  // Q9: Tìm x cơ bản (MCQ)
  {
    const d = 4 + (n % 5);
    const q = 14 + n * 3;
    const ans = d * q;
    const { options, correctIndex } = makeNumMcq(ans, [-d, d, 10], n);
    qs.push({
      id: `${pfx}-q9`,
      section: 'math-vi',
      topic: 'Biểu thức & Tìm x',
      kind: 'mcq',
      prompt: `Tìm x biết: x : ${d} = ${q}`,
      options,
      correctIndex,
      explanation: `Muốn tìm số bị chia x, lấy thương nhân với số chia: x = ${q} × ${d} = ${ans}.`,
    });
  }

  // Q10: Tìm x 2 bước (FILL)
  {
    const xAns = 11 + n * 2;
    const k = 3 + (n % 4);
    const add = 15 + n * 5;
    const rhs = xAns * k + add;
    qs.push({
      id: `${pfx}-q10`,
      section: 'math-vi',
      topic: 'Biểu thức & Tìm x',
      kind: 'fill',
      prompt: `Tìm x biết: x × ${k} + ${add} = ${rhs}`,
      fillAnswer: String(xAns),
      explanation: `Ta có x × ${k} = ${rhs} − ${add} = ${xAns * k} → x = ${xAns * k} : ${k} = ${xAns}.`,
    });
  }

  // Q11: Gấp một số lên nhiều lần và thêm/bớt (MCQ)
  {
    const orig = 12 + n * 3;
    const times = 3 + (n % 4);
    const extra = 8 + n * 2;
    const ans = orig * times + extra;
    const { options, correctIndex } = makeNumMcq(ans, [-6, 6, 12], n + 2);
    qs.push({
      id: `${pfx}-q11`,
      section: 'math-vi',
      topic: 'Gấp – Giảm & Một phần mấy',
      kind: 'mcq',
      prompt: `Gấp số ${orig} lên ${times} lần rồi cộng thêm ${extra} thì được kết quả là bao nhiêu?`,
      options,
      correctIndex,
      explanation: `Gấp ${orig} lên ${times} lần được ${orig} × ${times} = ${orig * times}. Cộng thêm ${extra}: ${orig * times} + ${extra} = ${ans}.`,
    });
  }

  // Q12: Giảm một số đi nhiều lần rồi tính hiệu (FILL)
  {
    const factor = 3 + (n % 4); // 3..6
    const reduced = 12 + n * 2;
    const startVal = factor * reduced;
    const ans = startVal - reduced;
    qs.push({
      id: `${pfx}-q12`,
      section: 'math-vi',
      topic: 'Gấp – Giảm & Một phần mấy',
      kind: 'fill',
      prompt: `Sợi dây dài ${startVal} cm. Người ta giảm độ dài sợi dây đi ${factor} lần để làm dây nhảy. Hỏi đoạn dây đã bị cắt bỏ dài bao nhiêu cm?`,
      fillAnswer: String(ans),
      fillUnit: 'cm',
      explanation: `Độ dài sau khi giảm ${factor} lần: ${startVal} : ${factor} = ${reduced} cm. Phần cắt bỏ: ${startVal} − ${reduced} = ${ans} cm.`,
    });
  }

  // Q13: Một phần mấy của một số (MCQ)
  {
    const denoms = [3, 4, 5, 6, 4, 3, 5, 6, 8, 7];
    const partVals = [12, 15, 14, 11, 18, 22, 17, 13, 12, 14];
    const d = denoms[n];
    const part = partVals[n];
    const total = d * part;
    const left = total - part;
    const { options, correctIndex } = makeNumMcq(left, [-part, 6, 12], n + 1, 'cái');
    qs.push({
      id: `${pfx}-q13`,
      section: 'math-vi',
      topic: 'Gấp – Giảm & Một phần mấy',
      kind: 'mcq',
      prompt: `Lan có ${total} chiếc kẹo. Lan biếu bà 1/${d} số kẹo đó. Hỏi Lan còn lại bao nhiêu cái kẹo?`,
      options,
      correctIndex,
      explanation: `Số kẹo Lan biếu bà là: ${total} : ${d} = ${part} (cái). Số kẹo còn lại: ${total} − ${part} = ${left} (cái).`,
    });
  }

  // Q14: Bài toán lời văn 2 bước (Gấp số lần + Tính tổng cả hai) (FILL)
  {
    const names = [
      ['An', 'Bình', 'viên bi'],
      ['Mai', 'Hoa', 'bông hoa'],
      ['Hùng', 'Dũng', 'quyển truyện'],
      ['Lan', 'Cúc', 'chiếc nhãn vở'],
      ['Nam', 'Minh', 'tấm thẻ'],
      ['Vy', 'Khánh', 'ngôi sao'],
      ['Tuấn', 'Kiên', 'viên kẹo'],
      ['Ngọc', 'Linh', 'bút màu'],
      ['Đức', 'Phúc', 'khối lego'],
      ['Hà', 'Trang', 'bức tranh'],
    ][n];
    const a = 12 + n * 2;
    const times = 2 + (n % 3); // 2, 3, 4
    const b = a * times;
    const ans = a + b;
    qs.push({
      id: `${pfx}-q14`,
      section: 'math-vi',
      topic: 'Toán lời văn & Rút về đơn vị',
      kind: 'fill',
      prompt: `${names[0]} có ${a} ${names[2]}. Số ${names[2]} của ${names[1]} gấp ${times} lần số ${names[2]} của ${names[0]}. Hỏi CẢ HAI bạn có tất cả bao nhiêu ${names[2]}?`,
      fillAnswer: String(ans),
      fillUnit: names[2],
      explanation: `Số ${names[2]} của ${names[1]}: ${a} × ${times} = ${b}. Cả hai bạn có: ${a} + ${b} = ${ans} ${names[2]}.`,
    });
  }

  // Q15: Bài toán Rút về đơn vị (MCQ)
  {
    const b1 = 3 + (n % 4); // 3..6
    const perBox = 7 + (n % 5); // 7..11
    const total1 = b1 * perBox;
    const b2 = b1 + 3 + (n % 3);
    const ans = b2 * perBox;
    const { options, correctIndex } = makeNumMcq(ans, [-perBox, perBox, 10], n + 2, 'chiếc');
    qs.push({
      id: `${pfx}-q15`,
      section: 'math-vi',
      topic: 'Toán lời văn & Rút về đơn vị',
      kind: 'mcq',
      prompt: `Có ${total1} chiếc bánh xếp đều vào ${b1} hộp. Hỏi ${b2} hộp như thế có tất cả bao nhiêu chiếc bánh?`,
      options,
      correctIndex,
      explanation: `Mỗi hộp có: ${total1} : ${b1} = ${perBox} (chiếc). Vậy ${b2} hộp có: ${perBox} × ${b2} = ${ans} (chiếc).`,
    });
  }

  // Q16: Bài toán xếp hàng có dư / Cần ít nhất mấy xe (FILL — cực hay gặp!)
  {
    const cap = 4 + (n % 4); // 4..7 chỗ/xe
    const fullVans = 5 + (n % 5);
    const rem = 1 + (n % (cap - 1));
    const students = cap * fullVans + rem;
    const ans = fullVans + 1;
    qs.push({
      id: `${pfx}-q16`,
      section: 'math-vi',
      topic: 'Toán lời văn & Rút về đơn vị',
      kind: 'fill',
      prompt: `Lớp 3A có ${students} học sinh đi tham quan. Mỗi xe ô tô chở được nhiều nhất ${cap} học sinh. Hỏi cần ít nhất bao nhiêu xe ô tô để chở hết tất cả các bạn?`,
      fillAnswer: String(ans),
      fillUnit: 'xe',
      explanation: `Ta có ${students} : ${cap} = ${fullVans} (dư ${rem} bạn). Vì còn dư ${rem} bạn nên cần thêm 1 xe nữa → ít nhất ${fullVans} + 1 = ${ans} xe!`,
    });
  }

  // Q17: Đổi đơn vị đo độ dài (MCQ)
  {
    const mVal = 2 + n; // 2..11 m
    const cmVal = 15 + n * 7; // 15..78 cm
    const ans = mVal * 100 + cmVal;
    const { options, correctIndex } = makeNumMcq(ans, [-90, 10, 90], n, 'cm');
    qs.push({
      id: `${pfx}-q17`,
      section: 'math-vi',
      topic: 'Đơn vị đo & Thời gian',
      kind: 'mcq',
      prompt: `Đổi đơn vị đo độ dài: ${mVal} m ${cmVal} cm = ... cm?`,
      options,
      correctIndex,
      explanation: `Vì 1 m = 100 cm nên ${mVal} m = ${mVal * 100} cm → ${mVal * 100} + ${cmVal} = ${ans} cm.`,
    });
  }

  // Q18: Đổi đơn vị đo khối lượng kg / g (FILL)
  {
    const kg = 1 + (n % 3); // 1..3 kg
    const extraG = 150 + n * 50;
    const subG = 250 + n * 30;
    const ans = kg * 1000 + extraG - subG;
    qs.push({
      id: `${pfx}-q18`,
      section: 'math-vi',
      topic: 'Đơn vị đo & Thời gian',
      kind: 'fill',
      prompt: `Tính (đổi ra gam): ${kg} kg ${extraG} g − ${subG} g = ? g`,
      fillAnswer: String(ans),
      fillUnit: 'g',
      explanation: `Đổi ${kg} kg ${extraG} g = ${kg * 1000 + extraG} g. Lấy ${kg * 1000 + extraG} − ${subG} = ${ans} g.`,
    });
  }

  // Q19: Tính thời gian (giờ, phút) (MCQ)
  {
    const startH = 7 + (n % 3); // 7, 8, 9
    const startM = 15 + (n % 3) * 10; // 15, 25, 35
    const dur = 35 + (n % 4) * 5; // 35, 40, 45, 50 phút
    const totalM = startH * 60 + startM + dur;
    const endH = Math.floor(totalM / 60);
    const endM = totalM % 60;
    const fmtTime = (h: number, m: number) => `${h} giờ ${String(m).padStart(2, '0')} phút`;
    const correctTxt = fmtTime(endH, endM);
    const d1 = fmtTime(Math.floor((totalM - 10) / 60), (totalM - 10) % 60);
    const d2 = fmtTime(Math.floor((totalM + 10) / 60), (totalM + 10) % 60);
    const d3 = fmtTime(Math.floor((totalM + 15) / 60), (totalM + 15) % 60);
    const pos = (n + 2) % 4;
    const opts = [d1, d2, d3];
    opts.splice(pos, 0, correctTxt);
    qs.push({
      id: `${pfx}-q19`,
      section: 'math-vi',
      topic: 'Đơn vị đo & Thời gian',
      kind: 'mcq',
      prompt: `Buổi học Toán bắt đầu lúc ${fmtTime(startH, startM)} và kéo dài ${dur} phút. Hỏi buổi học kết thúc lúc mấy giờ?`,
      options: opts,
      correctIndex: pos,
      explanation: `${startM} phút + ${dur} phút = ${startM + dur} phút = ${Math.floor((startM + dur) / 60)} giờ ${(startM + dur) % 60} phút → Kết thúc lúc ${correctTxt}.`,
    });
  }

  // Q20: Bài toán Ngày – Tháng – Thứ trong tuần (MCQ — cực hay gặp trong VioEdu!)
  {
    const days = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const startDayIdx = (n + 1) % 7;
    const startDate = 2 + (n % 5);
    const targetDate = startDate + 10 + n; // +10..+19 days later (stays within 30 days)
    const diff = targetDate - startDate;
    const targetDayIdx = (startDayIdx + diff) % 7;
    const correctDay = days[targetDayIdx];
    const wrongDays = [
      days[(targetDayIdx + 1) % 7],
      days[(targetDayIdx + 6) % 7],
      days[(targetDayIdx + 2) % 7],
    ];
    const pos = (n + 3) % 4;
    const opts = [...wrongDays];
    opts.splice(pos, 0, correctDay);
    qs.push({
      id: `${pfx}-q20`,
      section: 'math-vi',
      topic: 'Đơn vị đo & Thời gian',
      kind: 'mcq',
      prompt: `Nếu ngày mùng ${startDate} của một tháng là ${days[startDayIdx]} thì ngày ${targetDate} của tháng đó là thứ mấy?`,
      options: opts,
      correctIndex: pos,
      explanation: `Số ngày cách nhau: ${targetDate} − ${startDate} = ${diff} ngày. Ta có ${diff} : 7 = ${Math.floor(diff / 7)} tuần dư ${diff % 7} ngày → Đếm thêm ${diff % 7} ngày từ ${days[startDayIdx]} được ${correctDay}!`,
    });
  }

  // Q21: Hình học — Chu vi hình chữ nhật / hình vuông (FILL)
  {
    if (n % 2 === 0) {
      const len = 16 + n * 2;
      const diff = 4 + (n % 5);
      const wid = len - diff;
      const perim = (len + wid) * 2;
      qs.push({
        id: `${pfx}-q21`,
        section: 'math-vi',
        topic: 'Hình học & Chu vi',
        kind: 'fill',
        prompt: `Một mảnh vườn hình chữ nhật có chiều dài ${len} m, chiều rộng ngắn hơn chiều dài ${diff} m. Tính chu vi mảnh vườn đó (theo đơn vị m).`,
        fillAnswer: String(perim),
        fillUnit: 'm',
        explanation: `Chiều rộng = ${len} − ${diff} = ${wid} m. Chu vi = (${len} + ${wid}) × 2 = ${perim} m.`,
      });
    } else {
      const side = 11 + n * 2;
      const perim = side * 4;
      qs.push({
        id: `${pfx}-q21`,
        section: 'math-vi',
        topic: 'Hình học & Chu vi',
        kind: 'fill',
        prompt: `Một khung ảnh hình vuông có cạnh dài ${side} cm. Hỏi cần đoạn dây dài bao nhiêu cm để viền vừa kín xung quanh khung ảnh đó?`,
        fillAnswer: String(perim),
        fillUnit: 'cm',
        explanation: `Độ dài đoạn dây chính là chu vi hình vuông: ${side} × 4 = ${perim} cm.`,
      });
    }
  }

  // Q22: Hình học — Đường kính / Bán kính / Trung điểm / Góc vuông (MCQ)
  {
    if (n % 2 === 0) {
      const r = 8 + n * 2;
      const d = r * 2;
      const { options, correctIndex } = makeNumMcq(d, [-r / 2, 4, 8], n, 'cm');
      qs.push({
        id: `${pfx}-q22`,
        section: 'math-vi',
        topic: 'Hình học & Chu vi',
        kind: 'mcq',
        prompt: `Một hình tròn tâm O có bán kính dài ${r} cm. Hỏi đường kính của hình tròn đó dài bao nhiêu cm?`,
        options,
        correctIndex,
        explanation: `Đường kính dài gấp 2 lần bán kính: ${r} × 2 = ${d} cm.`,
      });
    } else {
      const half = 12 + n * 3;
      const full = half * 2;
      const { options, correctIndex } = makeNumMcq(half, [-3, 4, half], n + 1, 'cm');
      qs.push({
        id: `${pfx}-q22`,
        section: 'math-vi',
        topic: 'Hình học & Chu vi',
        kind: 'mcq',
        prompt: `M là trung điểm của đoạn thẳng AB. Biết đoạn thẳng AB dài ${full} cm. Hỏi đoạn thẳng AM dài bao nhiêu cm?`,
        options,
        correctIndex,
        explanation: `Trung điểm chia đoạn thẳng thành 2 phần bằng nhau: AM = ${full} : 2 = ${half} cm.`,
      });
    }
  }

  // Q23: Tư duy VioEdu — Quy luật dãy số tăng bậc / Tìm số lớn nhất có chữ số khác nhau (FILL)
  {
    if (n % 2 === 0) {
      // Dãy tăng bậc: +1, +2, +3, +4, +5
      const s0 = 3 + n;
      const s1 = s0 + 2;
      const s2 = s1 + 4;
      const s3 = s2 + 6;
      const s4 = s3 + 8;
      const ans = s4 + 10;
      qs.push({
        id: `${pfx}-q23`,
        section: 'math-vi',
        topic: 'Tư duy & Vận dụng cao',
        kind: 'fill',
        prompt: `Tìm số tiếp theo trong dãy số quy luật: ${s0}; ${s1}; ${s2}; ${s3}; ${s4}; ...`,
        fillAnswer: String(ans),
        explanation: `Khoảng cách giữa hai số liên tiếp lần lượt là +2, +4, +6, +8 → tiếp theo cộng thêm 10: ${s4} + 10 = ${ans}.`,
      });
    } else {
      // Số lớn nhất có 2 chữ số khác nhau = 98; trừ đi k rồi chia...
      const add = 100 + n * 15;
      const ans = 987 - add;
      qs.push({
        id: `${pfx}-q23`,
        section: 'math-vi',
        topic: 'Tư duy & Vận dụng cao',
        kind: 'fill',
        prompt: `Lấy số LỚN NHẤT có 3 chữ số khác nhau trừ đi ${add} thì được kết quả bằng bao nhiêu?`,
        fillAnswer: String(ans),
        explanation: `Số lớn nhất có 3 chữ số khác nhau là 987. Ta có: 987 − ${add} = ${ans}.`,
      });
    }
  }

  // Q24: Vận dụng cao VioEdu — Toán trồng cây / Tính ngược / Bài toán tuổi / Cân thăng bằng (MCQ)
  {
    const variant = n % 4;
    if (variant === 0) {
      // Toán trồng cây cả 2 đầu đường
      const dist = 5;
      const segs = 6 + n; // 6, 10, 14
      const roadLen = dist * segs;
      const ans = segs + 1;
      const { options, correctIndex } = makeNumMcq(ans, [-2, -1, 1], n, 'cây');
      qs.push({
        id: `${pfx}-q24`,
        section: 'math-vi',
        topic: 'Tư duy & Vận dụng cao',
        kind: 'mcq',
        prompt: `Dọc một bên đường dài ${roadLen} m, người ta trồng cây cách đều nhau ${dist} m, có trồng cây ở CẢ HAI ĐẦU đường. Hỏi có tất cả bao nhiêu cây?`,
        options,
        correctIndex,
        explanation: `Số khoảng cách là ${roadLen} : ${dist} = ${segs}. Vì trồng cả hai đầu nên số cây = ${segs} + 1 = ${ans} cây.`,
      });
    } else if (variant === 1) {
      // Bài toán tuổi (Hiệu số tuổi không đổi)
      const childAge = 7 + Math.floor(n / 2);
      const dadAge = childAge * 4;
      const yearsLater = 3 + (n % 3);
      const ans = dadAge - childAge;
      const { options, correctIndex } = makeNumMcq(ans, [-yearsLater, yearsLater, 4], n + 1, 'tuổi');
      qs.push({
        id: `${pfx}-q24`,
        section: 'math-vi',
        topic: 'Tư duy & Vận dụng cao',
        kind: 'mcq',
        prompt: `Năm nay con ${childAge} tuổi, tuổi bố gấp 4 lần tuổi con. Hỏi ${yearsLater} năm nữa bố hơn con bao nhiêu tuổi?`,
        options,
        correctIndex,
        explanation: `Tuổi bố năm nay: ${childAge} × 4 = ${dadAge} tuổi. Hiệu số tuổi KHÔNG ĐỔI theo thời gian: ${dadAge} − ${childAge} = ${ans} tuổi!`,
      });
    } else if (variant === 2) {
      // Tính ngược từ cuối
      const secret = 8 + n;
      const mult = 4;
      const sub = 9;
      const res = secret * mult - sub;
      const { options, correctIndex } = makeNumMcq(secret, [-2, 2, 4], n + 2);
      qs.push({
        id: `${pfx}-q24`,
        section: 'math-vi',
        topic: 'Tư duy & Vận dụng cao',
        kind: 'mcq',
        prompt: `Minh nghĩ ra một số. Minh lấy số đó nhân với ${mult}, rồi trừ đi ${sub} thì được kết quả là ${res}. Hỏi số Minh nghĩ là số nào?`,
        options,
        correctIndex,
        explanation: `Tính ngược từ cuối: (${res} + ${sub}) : ${mult} = ${res + sub} : ${mult} = ${secret}.`,
      });
    } else {
      // Cân thăng bằng đại số
      const appleW = 120 + n * 10;
      const melonW = appleW * 3;
      const totalW = melonW + appleW;
      const { options, correctIndex } = makeNumMcq(melonW, [-appleW, 50, 100], n + 3, 'g');
      qs.push({
        id: `${pfx}-q24`,
        section: 'math-vi',
        topic: 'Tư duy & Vận dụng cao',
        kind: 'mcq',
        prompt: `Trên cân thăng bằng: 1 quả dưa cân nặng bằng 3 quả táo. Biết 1 quả dưa và 1 quả táo cân nặng tất cả ${totalW} g. Hỏi 1 quả dưa cân nặng bao nhiêu gam?`,
        options,
        correctIndex,
        explanation: `1 quả dưa + 1 quả táo = 4 quả táo = ${totalW} g → 1 quả táo = ${totalW} : 4 = ${appleW} g → 1 quả dưa = ${appleW} × 3 = ${melonW} g.`,
      });
    }
  }

  // Q25–Q27: 3 Toán Tiếng Anh (Math in English)
  for (let i = 0; i < 3; i++) {
    const item = MATH_EN_POOL[n * 3 + i];
    qs.push({ ...item, id: `${pfx}-q${25 + i}` });
  }

  // Q28–Q30: 3 Tiếng Việt VioEdu
  for (let i = 0; i < 3; i++) {
    const item = VIETNAMESE_POOL[n * 3 + i];
    qs.push({ ...item, id: `${pfx}-q${28 + i}` });
  }

  return qs;
}

export const VIOEDU_GRADE3_EXAMS: VioEduExam[] = EXAM_META.map((meta, idx) => ({
  id: `vio3-de-${String(idx + 1).padStart(2, '0')}`,
  number: idx + 1,
  title: meta.title,
  subtitle: meta.subtitle,
  difficultyLabel: meta.diff,
  questions: buildExamQuestions(idx),
}));

export const ALL_VIOEDU_QUESTIONS: VioEduQuestion[] = VIOEDU_GRADE3_EXAMS.flatMap(
  (ex) => ex.questions
);

export function buildRandomVioEduExam(): VioEduExam {
  const mathVi = ALL_VIOEDU_QUESTIONS.filter((q) => q.section === 'math-vi')
    .sort(() => Math.random() - 0.5)
    .slice(0, 24);
  const mathEn = ALL_VIOEDU_QUESTIONS.filter((q) => q.section === 'math-en')
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const vn = ALL_VIOEDU_QUESTIONS.filter((q) => q.section === 'vietnamese')
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  return {
    id: 'vio3-random',
    number: 0,
    title: 'Đề Thi Thử Ngẫu Nhiên Chuẩn Cấp Trường (30 câu)',
    subtitle: '24 Toán Tiếng Việt • 3 Toán Tiếng Anh • 3 Tiếng Việt',
    difficultyLabel: 'Trộn từ kho 300 câu',
    questions: [...mathVi, ...mathEn, ...vn],
  };
}

export function buildTopicPracticeExam(topic: string): VioEduExam {
  const filtered = ALL_VIOEDU_QUESTIONS.filter((q) => q.topic === topic);
  return {
    id: `vio3-topic-${topic}`,
    number: 0,
    title: `Luyện Chuyên Đề: ${topic}`,
    subtitle: `${filtered.length} câu chọn lọc sát đề VioEdu Cấp Trường Lớp 3`,
    difficultyLabel: 'Ôn Chuyên Đề',
    questions: filtered,
  };
}

export function buildCustomFilteredVioEduExam(includedTopics: string[], maxCount = 30): VioEduExam {
  const allowed = new Set(includedTopics);
  const pool = ALL_VIOEDU_QUESTIONS.filter((q) => allowed.has(q.topic));
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(maxCount, pool.length));
  return {
    id: 'vio3-custom-filter',
    number: 0,
    title: `Đề Ôn Tự Chọn (${shuffled.length} câu • ${includedTopics.length}/10 chuyên đề)`,
    subtitle: 'Đã bỏ các chuyên đề lớp chưa học theo lựa chọn của bố mẹ',
    difficultyLabel: 'Đề lọc theo tiến độ lớp',
    questions: shuffled,
  };
}

export function getVioMedal(score: number, total: number): {
  emoji: string;
  label: string;
  colorClass: string;
} {
  const pct = total > 0 ? score / total : 0;
  if (pct >= 0.93) return { emoji: '🥇', label: 'Huy Chương Vàng Cấp Trường', colorClass: 'medal-gold' };
  if (pct >= 0.8) return { emoji: '🥈', label: 'Huy Chương Bạc Cấp Trường', colorClass: 'medal-silver' };
  if (pct >= 0.67) return { emoji: '🥉', label: 'Huy Chương Đồng Cấp Trường', colorClass: 'medal-bronze' };
  if (pct >= 0.5) return { emoji: '🎖️', label: 'Giải Khuyến Khích (Đủ chuẩn vào Huyện!)', colorClass: 'medal-pass' };
  return { emoji: '💪', label: 'Cần ôn kỹ lại các câu sai bên dưới', colorClass: 'medal-try' };
}
