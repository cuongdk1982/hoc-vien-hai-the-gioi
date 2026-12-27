import { QuizQuestion } from '../../types';
import { makeNumericOptions, shuffle } from './utils';

const ROMAN_MAP: Array<{ roman: string; val: number }> = [
  { roman: 'I', val: 1 },
  { roman: 'II', val: 2 },
  { roman: 'III', val: 3 },
  { roman: 'IV', val: 4 },
  { roman: 'V', val: 5 },
  { roman: 'VI', val: 6 },
  { roman: 'VII', val: 7 },
  { roman: 'VIII', val: 8 },
  { roman: 'IX', val: 9 },
  { roman: 'X', val: 10 },
  { roman: 'XI', val: 11 },
  { roman: 'XII', val: 12 },
  { roman: 'XIV', val: 14 },
  { roman: 'XV', val: 15 },
  { roman: 'XVI', val: 16 },
  { roman: 'XVII', val: 17 },
  { roman: 'XVIII', val: 18 },
  { roman: 'XIX', val: 19 },
  { roman: 'XX', val: 20 },
];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 620+ unique VioEdu-style Grade 3 Math questions!
 */
export function getBoyMathBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. Multiplication tables 2..9 (64 unique questions)
  for (let a = 2; a <= 9; a++) {
    for (let b = 2; b <= 9; b++) {
      const ans = a * b;
      const { options, correctIndex } = makeNumericOptions(ans, 9, 4, 100);
      bank.push({
        id: `bm-mul-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 3',
        prompt: `Tính nhẩm nhanh bảng nhân: ${a} × ${b} = ?`,
        options,
        correctIndex,
        hint: `Nhớ bảng nhân ${a}: ${a} × ${b - 1} = ${a * (b - 1)}, cộng thêm ${a}!`,
        explanation: `${a} × ${b} = ${ans}. Phản xạ cực nhanh!`,
      });
    }
  }

  // 2. Division tables & Division with Remainder (VioEdu Grade 3 core!) (96 unique questions)
  for (let d = 2; d <= 9; d++) {
    for (let q = 3; q <= 9; q++) {
      const dividend = d * q;
      const { options, correctIndex } = makeNumericOptions(q, 4, 1, 15);
      bank.push({
        id: `bm-div-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 3',
        prompt: `Tính nhẩm phép chia: ${dividend} : ${d} = ?`,
        options,
        correctIndex,
        hint: `Hỏi ngược lại: ${d} nhân mấy bằng ${dividend}?`,
        explanation: `Vì ${d} × ${q} = ${dividend} nên ${dividend} : ${d} = ${q}!`,
      });
    }
  }
  // Division with remainder (40 unique questions)
  for (let d = 3; d <= 9; d++) {
    for (let q = 4; q <= 9; q++) {
      if (bank.length >= 160) break;
      const rem = (q % (d - 1)) + 1;
      const dividend = d * q + rem;
      const ansStr = `${q} (dư ${rem})`;
      const fake1 = `${q} (dư ${(rem % (d - 1)) + 1 === rem ? rem + 1 : (rem % (d - 1)) + 1})`;
      const fake2 = `${q - 1} (dư ${rem})`;
      const fake3 = `${q + 1} (dư ${Math.max(1, rem - 1)})`;
      const opts = shuffle([ansStr, fake1, fake2, fake3]);
      bank.push({
        id: `bm-rem-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 3',
        prompt: `Thực hiện phép chia có dư: ${dividend} : ${d} = ?`,
        options: opts,
        correctIndex: opts.indexOf(ansStr),
        hint: `Tìm số lớn nhất chia hết cho ${d} mà nhỏ hơn ${dividend}: đó là ${d * q}!`,
        explanation: `${d} × ${q} = ${d * q}, còn dư ${dividend} − ${d * q} = ${rem} → ${ansStr}!`,
      });
    }
  }

  // 3. 2-digit and 3-digit × 1-digit multiplication (60 unique questions)
  for (let i = 0; i < 60; i++) {
    const a = i < 30 ? 12 + i * 3 : 105 + (i - 30) * 17;
    const b = (i % 7) + 2;
    const ans = a * b;
    const { options, correctIndex } = makeNumericOptions(ans, 24, 20, 9999);
    bank.push({
      id: `bm-mul23-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Tính tích: ${a} × ${b} = ?`,
      options,
      correctIndex,
      hint: `Nhân lần lượt từ hàng đơn vị sang trái, nhớ cộng số nhớ sang hàng tiếp theo!`,
      explanation: `${a} × ${b} = ${ans}!`,
    });
  }

  // 4. 3-4 digit Addition & Subtraction within 10,000 (70 unique questions)
  for (let i = 0; i < 35; i++) {
    const a = 1245 + i * 117;
    const b = 1130 + i * 83;
    const ans = a + b;
    const { options, correctIndex } = makeNumericOptions(ans, 120, 1000, 10000);
    bank.push({
      id: `bm-add4-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Tính tổng trong phạm vi 10.000: ${a} + ${b} = ?`,
      options,
      correctIndex,
      hint: `Cộng thẳng cột từ hàng đơn vị sang hàng nghìn nhé!`,
      explanation: `${a} + ${b} = ${ans}!`,
    });
  }
  for (let i = 0; i < 35; i++) {
    const a = 4580 + i * 127;
    const b = 1235 + i * 79;
    const ans = a - b;
    const { options, correctIndex } = makeNumericOptions(ans, 120, 500, 9999);
    bank.push({
      id: `bm-sub4-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Tính hiệu trong phạm vi 10.000: ${a} − ${b} = ?`,
      options,
      correctIndex,
      hint: `Trừ từ phải sang trái, chú ý phép trừ có nhớ!`,
      explanation: `${a} − ${b} = ${ans}!`,
    });
  }

  // 5. Solve for x across all 4 operations (68 unique questions)
  for (let i = 0; i < 17; i++) {
    // x * f = p
    const x1 = 4 + (i % 9);
    const f1 = 3 + ((i * 2) % 7);
    const p1 = x1 * f1;
    const o1 = makeNumericOptions(x1, 4, 1, 20);
    bank.push({
      id: `bm-x1-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Tìm x biết: x × ${f1} = ${p1}`,
      options: o1.options.map((v) => `x = ${v}`),
      correctIndex: o1.correctIndex,
      hint: 'Muốn tìm thừa số chưa biết, lấy tích chia cho thừa số đã biết!',
      explanation: `x = ${p1} : ${f1} = ${x1}!`,
    });
    // x : d = q
    const d2 = 3 + (i % 7);
    const q2 = 6 + (i % 8);
    const x2 = d2 * q2;
    const o2 = makeNumericOptions(x2, 12, 10, 120);
    bank.push({
      id: `bm-x2-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Tìm x biết: x : ${d2} = ${q2}`,
      options: o2.options.map((v) => `x = ${v}`),
      correctIndex: o2.correctIndex,
      hint: 'Muốn tìm số bị chia, lấy thương nhân với số chia!',
      explanation: `x = ${q2} × ${d2} = ${x2}!`,
    });
    // x + b = total
    const x3 = 135 + i * 29;
    const b3 = 215 + i * 17;
    const t3 = x3 + b3;
    const o3 = makeNumericOptions(x3, 30, 50, 1500);
    bank.push({
      id: `bm-x3-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Tìm x biết: x + ${b3} = ${t3}`,
      options: o3.options.map((v) => `x = ${v}`),
      correctIndex: o3.correctIndex,
      hint: 'Lấy tổng trừ đi số hạng đã biết!',
      explanation: `x = ${t3} − ${b3} = ${x3}!`,
    });
    // x - sub = rem
    const sub4 = 120 + i * 21;
    const rem4 = 185 + i * 19;
    const x4 = sub4 + rem4;
    const o4 = makeNumericOptions(x4, 30, 100, 1500);
    bank.push({
      id: `bm-x4-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Tìm x biết: x − ${sub4} = ${rem4}`,
      options: o4.options.map((v) => `x = ${v}`),
      correctIndex: o4.correctIndex,
      hint: 'Muốn tìm số bị trừ, lấy hiệu cộng với số trừ!',
      explanation: `x = ${rem4} + ${sub4} = ${x4}!`,
    });
  }

  // 6. Order of operations (with and without parentheses) (60 unique questions)
  for (let i = 0; i < 30; i++) {
    const a = 15 + i * 3;
    const b = (i % 7) + 3;
    const c = ((i * 2) % 7) + 2;
    const ans = a + b * c;
    const { options, correctIndex } = makeNumericOptions(ans, 14, 10, 400);
    bank.push({
      id: `bm-exp1-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Tính giá trị biểu thức: ${a} + ${b} × ${c} = ?`,
      options,
      correctIndex,
      hint: 'Thực hiện phép NHÂN trước, sau đó mới CỘNG!',
      explanation: `${a} + (${b} × ${c}) = ${a} + ${b * c} = ${ans}!`,
    });
  }
  for (let i = 0; i < 30; i++) {
    const div = (i % 6) + 3;
    const q = (i % 7) + 4;
    const total = div * q;
    const partA = Math.floor(total / 2) + (i % 5);
    const partB = total - partA;
    const { options, correctIndex } = makeNumericOptions(q, 5, 1, 30);
    bank.push({
      id: `bm-exp2-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Tính giá trị biểu thức có dấu ngoặc: (${partA} + ${partB}) : ${div} = ?`,
      options,
      correctIndex,
      hint: `Tính trong ngoặc trước: ${partA} + ${partB} = ${total}, rồi chia cho ${div}!`,
      explanation: `(${partA} + ${partB}) : ${div} = ${total} : ${div} = ${q}!`,
    });
  }

  // 7. Unit fractions ("Một phần mấy của một số") & "Gấp lên / Giảm đi" (56 unique questions)
  for (let denom = 2; denom <= 8; denom++) {
    for (let ans = 4; ans <= 11; ans++) {
      const whole = denom * ans;
      const { options, correctIndex } = makeNumericOptions(ans, 5, 1, 40);
      bank.push({
        id: `bm-frac-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 3',
        prompt: `Tìm 1/${denom} của ${whole} viên kim cương là bao nhiêu viên?`,
        options: options.map((v) => `${v} viên`),
        correctIndex,
        hint: `Muốn tìm 1/${denom} của một số, ta lấy số đó chia cho ${denom}!`,
        explanation: `${whole} : ${denom} = ${ans} viên kim cương!`,
      });
    }
  }

  // 8. Roman Numerals (19) + Unit Conversions (42) (61 unique questions)
  for (const r of ROMAN_MAP) {
    const { options, correctIndex } = makeNumericOptions(r.val, 5, 1, 25);
    bank.push({
      id: `bm-rom-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Chữ số La Mã "${r.roman}" biểu diễn số tự nhiên nào?`,
      options,
      correctIndex,
      hint: 'Nhớ các mốc: I = 1, V = 5, X = 10, XX = 20!',
      explanation: `Chữ số La Mã ${r.roman} là số ${r.val}!`,
    });
  }
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 8);
    const cm = 5 + i * 6;
    const ans = m * 100 + cm;
    const o = makeNumericOptions(ans, 30, 100, 1200, ' cm');
    bank.push({
      id: `bm-u1-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Đổi đơn vị độ dài: ${m} m ${cm} cm = ___ cm`,
      options: o.options,
      correctIndex: o.correctIndex,
      hint: '1 m = 100 cm!',
      explanation: `${m} m = ${m * 100} cm → cộng ${cm} cm = ${ans} cm!`,
    });
    const km = 1 + (i % 7);
    const extraM = 150 + i * 50;
    const ansM = km * 1000 + extraM;
    const o2 = makeNumericOptions(ansM, 200, 500, 9999, ' m');
    bank.push({
      id: `bm-u2-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Đổi đơn vị độ dài: ${km} km ${extraM} m = ___ m`,
      options: o2.options,
      correctIndex: o2.correctIndex,
      hint: '1 km = 1.000 m!',
      explanation: `${km} km = ${km * 1000} m → cộng ${extraM} m = ${ansM} m!`,
    });
    const hrs = 2 + (i % 5);
    const mins = (i % 5) * 10 + 5;
    const ansMin = hrs * 60 + mins;
    const o3 = makeNumericOptions(ansMin, 25, 60, 500, ' phút');
    bank.push({
      id: `bm-u3-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Đổi thời gian: ${hrs} giờ ${mins} phút = ___ phút`,
      options: o3.options,
      correctIndex: o3.correctIndex,
      hint: '1 giờ = 60 phút!',
      explanation: `${hrs} × 60 + ${mins} = ${ansMin} phút!`,
    });
  }

  // 9. Geometry (Square & Rectangle Perimeter/Area) (48 unique questions)
  for (let side = 3; side <= 14; side++) {
    const p = side * 4;
    const a = side * side;
    const op = makeNumericOptions(p, 8, 8, 80, ' cm');
    bank.push({
      id: `bm-sqp-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Một khối vuông Minecraft có cạnh ${side} cm. Chu vi một mặt hình vuông đó là bao nhiêu?`,
      shapeVisual: 'square',
      options: op.options,
      correctIndex: op.correctIndex,
      hint: 'Chu vi hình vuông = cạnh × 4!',
      explanation: `Chu vi = ${side} × 4 = ${p} cm!`,
    });
    const oa = makeNumericOptions(a, 14, 6, 250, ' cm²');
    bank.push({
      id: `bm-sqa-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: `Một căn cứ hình vuông có cạnh ${side} cm. Diện tích căn cứ đó là bao nhiêu?`,
      shapeVisual: 'square',
      options: oa.options,
      correctIndex: oa.correctIndex,
      hint: 'Diện tích hình vuông = cạnh × cạnh!',
      explanation: `Diện tích = ${side} × ${side} = ${a} cm²!`,
    });
  }
  for (let i = 0; i < 24; i++) {
    const w = 3 + (i % 7);
    const l = w + 2 + (i % 6);
    const askArea = i % 2 === 0;
    const ans = askArea ? l * w : (l + w) * 2;
    const unit = askArea ? ' m²' : ' m';
    const o = makeNumericOptions(ans, 10, 10, 200, unit);
    bank.push({
      id: `bm-rect-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: askArea
        ? `Sân đáp tàu vũ trụ hình chữ nhật dài ${l} m, rộng ${w} m. Diện tích sân đáp là bao nhiêu?`
        : `Sân đáp tàu vũ trụ hình chữ nhật dài ${l} m, rộng ${w} m. Chu vi sân đáp là bao nhiêu?`,
      shapeVisual: 'rectangle',
      options: o.options,
      correctIndex: o.correctIndex,
      hint: askArea
        ? 'Diện tích hình chữ nhật = dài × rộng!'
        : 'Chu vi hình chữ nhật = (dài + rộng) × 2!',
      explanation: askArea ? `${l} × ${w} = ${ans} m²!` : `(${l} + ${w}) × 2 = ${ans} m!`,
    });
  }

  // 10. Two-Step Space/Minecraft Word Problems (40) + Exact Clocks (24)
  for (let i = 0; i < 40; i++) {
    const crates = 3 + (i % 7);
    const perCrate = 5 + ((i * 2) % 6);
    const extra = 4 + (i % 15);
    if (i % 2 === 0) {
      const ans = crates * perCrate + extra;
      const o = makeNumericOptions(ans, 12, 10, 200, ' viên');
      bank.push({
        id: `bm-wp1-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 3',
        prompt: `Chỉ huy thu được ${crates} rương kim cương, mỗi rương có ${perCrate} viên, và nhặt thêm ${extra} viên ngoài hang. Hỏi có tất cả bao nhiêu viên kim cương?`,
        options: o.options,
        correctIndex: o.correctIndex,
        hint: `Tính ${crates} × ${perCrate} = ${crates * perCrate} trước, rồi cộng thêm ${extra}!`,
        explanation: `${crates} × ${perCrate} + ${extra} = ${ans} viên kim cương!`,
      });
    } else {
      const total = crates * perCrate + extra;
      const ans = total - extra;
      const o = makeNumericOptions(ans, 12, 10, 200, ' khối');
      bank.push({
        id: `bm-wp2-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 3',
        prompt: `Phi hành gia có ${total} khối năng lượng. Sau khi dùng hết ${extra} khối để sửa tên lửa, số khối còn lại được chia đều vào ${crates} khoang tàu. Hỏi mỗi khoang có bao nhiêu khối?`,
        options: makeNumericOptions(perCrate, 4, 1, 30, ' khối').options,
        correctIndex: 0,
        hint: `Tìm số khối còn lại (${total} − ${extra} = ${ans}), rồi chia cho ${crates} khoang!`,
        explanation: `(${total} − ${extra}) : ${crates} = ${ans} : ${crates} = ${perCrate} khối!`,
      });
      // Fix correctIndex on the last pushed item
      const last = bank[bank.length - 1];
      last.correctIndex = last.options.indexOf(`${perCrate} khối`);
    }
  }
  for (let i = 0; i < 24; i++) {
    const hr = (i % 12) + 1;
    const min = [5, 10, 15, 20, 25, 35, 40, 45, 50, 55][i % 10];
    const ans = `${hr} giờ ${min} phút`;
    const fakeSet = new Set<string>([ans]);
    while (fakeSet.size < 4) {
      const fm = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55][(i + fakeSet.size * 3) % 11];
      const fh = fakeSet.size === 2 ? (hr % 12) + 1 : hr;
      fakeSet.add(`${fh} giờ ${fm} phút`);
    }
    const opts = shuffle(Array.from(fakeSet));
    bank.push({
      id: `bm-clk-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 3',
      prompt: 'Đồng hồ trên trạm vũ trụ đang chỉ mấy giờ mấy phút?',
      clockTime: { hours: hr, minutes: min },
      options: opts,
      correctIndex: opts.indexOf(ans),
      hint: 'Mỗi số trên mặt đồng hồ ứng với 5 phút!',
      explanation: `Kim ngắn qua số ${hr}, kim dài ở phút ${min} → ${ans}!`,
    });
  }

  cachedBank = bank;
  return bank;
}
