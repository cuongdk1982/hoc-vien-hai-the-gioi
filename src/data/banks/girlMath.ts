import { QuizQuestion } from '../../types';
import { makeNumericOptions, shuffle } from './utils';

const ITEMS = [
  { emoji: '🌸', name: 'bông hoa' },
  { emoji: '🍓', name: 'quả dâu' },
  { emoji: '🦋', name: 'chú bướm' },
  { emoji: '⭐', name: 'ngôi sao' },
  { emoji: '🧁', name: 'chiếc bánh kem' },
  { emoji: '🐱', name: 'bé mèo' },
  { emoji: '🎈', name: 'quả bóng bay' },
  { emoji: '🍎', name: 'quả táo' },
  { emoji: '🎀', name: 'chiếc nơ xinh' },
  { emoji: '🐰', name: 'bạn thỏ' },
  { emoji: '🍦', name: 'que kem' },
  { emoji: '👑', name: 'chiếc vương miện' },
];

const GIRL_NAMES = ['Bông', 'Lan', 'Mai', 'An', 'Chi', 'Vy', 'Ngọc', 'Hà'];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates a deterministic bank of 600+ unique Grade 1 / 6yo VioEdu-style Math questions
 */
export function getGirlMathBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. Visual Counting (72 unique questions: 12 items x 6 counts)
  for (let i = 0; i < ITEMS.length; i++) {
    const item = ITEMS[i];
    for (const n of [4, 6, 8, 10, 12, 15]) {
      const { options, correctIndex } = makeNumericOptions(n, 4, 1, 20);
      bank.push({
        id: `gm-cnt-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: `Con hãy đếm xem có tất cả bao nhiêu ${item.name} nhé!`,
        speechText: `Con hãy đếm xem có tất cả bao nhiêu ${item.name} nhé!`,
        visualEmojis: Array(n).fill(item.emoji),
        options,
        correctIndex,
        hint: `Chỉ tay đếm lần lượt từng ${item.name} từ 1 đến hết nhé!`,
        explanation: `Đếm đúng ta có ${n} ${item.name}!`,
      });
    }
  }

  // 2. Visual & Mental Addition within 20 (110 unique questions)
  for (let a = 1; a <= 11; a++) {
    for (let b = 1; b <= 9; b++) {
      if (a + b > 20) continue;
      const ans = a + b;
      const item = ITEMS[(a + b) % ITEMS.length];
      const { options, correctIndex } = makeNumericOptions(ans, 4, 1, 22);
      const showVisual = a <= 7 && b <= 6;
      bank.push({
        id: `gm-add-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: `Tính phép cộng: ${a} + ${b} = ?`,
        speechText: `${a} cộng ${b} bằng mấy nhỉ?`,
        ...(showVisual
          ? {
              visualGroupA: Array(a).fill(item.emoji),
              visualGroupB: Array(b).fill(item.emoji),
              visualOperator: '+' as const,
            }
          : {}),
        options,
        correctIndex,
        hint: `Bắt đầu từ ${a}, đếm thêm ${b} đơn vị nữa nhé!`,
        explanation: `${a} + ${b} = ${ans}. Tuyệt vời quá!`,
      });
    }
  }

  // 3. Subtraction within 20 (95 unique questions)
  for (let a = 5; a <= 20; a++) {
    for (let b = 1; b <= Math.min(9, a - 1); b += a > 12 ? 2 : 1) {
      if (bank.length >= 280) break;
      const ans = a - b;
      const { options, correctIndex } = makeNumericOptions(ans, 4, 0, 20);
      bank.push({
        id: `gm-sub-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: `Tính phép trừ: ${a} − ${b} = ?`,
        speechText: `${a} trừ ${b} bằng mấy nào?`,
        options,
        correctIndex,
        hint: `Có ${a}, bớt đi ${b} (đếm lùi ${b} bước) sẽ ra kết quả!`,
        explanation: `${a} − ${b} = ${ans}. Chính xác rồi!`,
      });
    }
  }

  // 4. Fill missing number in VioEdu style: ? + b = c or a - ? = c (60 unique questions)
  for (let x = 1; x <= 10; x++) {
    for (const b of [2, 4, 6]) {
      const sum = x + b;
      const { options, correctIndex } = makeNumericOptions(x, 4, 0, 18);
      bank.push({
        id: `gm-miss-add-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: `Điền số thích hợp vào ô trống: ___ + ${b} = ${sum}`,
        speechText: `Số mấy cộng ${b} bằng ${sum} nhỉ?`,
        options,
        correctIndex,
        hint: `Lấy ${sum} trừ đi ${b} sẽ tìm được số trong ô trống!`,
        explanation: `Vì ${x} + ${b} = ${sum} nên số cần điền là ${x}!`,
      });
    }
    for (const diff of [1, 3, 5]) {
      const a = x + diff;
      const { options, correctIndex } = makeNumericOptions(x, 4, 0, 18);
      bank.push({
        id: `gm-miss-sub-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: `Điền số thích hợp vào ô trống: ${a} − ___ = ${diff}`,
        speechText: `${a} trừ mấy bằng ${diff} nhỉ?`,
        options,
        correctIndex,
        hint: `Lấy ${a} trừ ${diff} là ra số cần tìm!`,
        explanation: `Vì ${a} − ${x} = ${diff} nên số cần điền là ${x}!`,
      });
    }
  }

  // 5. Compare expressions & numbers (VioEdu classic: a + b ___ c) (65 unique questions)
  for (let i = 0; i < 65; i++) {
    const a = (i % 9) + 2;
    const b = ((i * 3) % 8) + 1;
    const sum = a + b;
    const offset = (i % 3) - 1; // -1, 0, +1
    const rhs = Math.max(1, sum + offset * ((i % 2) + 1));
    const ans = sum > rhs ? '>' : sum < rhs ? '<' : '=';
    const opts = ['>', '<', '='];
    bank.push({
      id: `gm-cmp-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 1',
      prompt: `Chọn dấu thích hợp: ${a} + ${b}  ___  ${rhs}`,
      speechText: `So sánh ${a} cộng ${b} với số ${rhs}, chọn dấu lớn hơn, bé hơn hay bằng?`,
      options: opts,
      correctIndex: opts.indexOf(ans),
      hint: `Tính ${a} + ${b} = ${sum} trước, rồi so sánh ${sum} với ${rhs} nhé!`,
      explanation: `Vì ${a} + ${b} = ${sum} và ${sum} ${ans} ${rhs} nên điền dấu "${ans}"!`,
    });
  }

  // 6. Tens & Ones / Number structure & Round tens (VioEdu Grade 1 Semester 2) (60 unique questions)
  for (let tens = 1; tens <= 9; tens++) {
    for (const ones of [0, 2, 5, 7, 9]) {
      const num = tens * 10 + ones;
      const { options, correctIndex } = makeNumericOptions(num, 12, 10, 99);
      bank.push({
        id: `gm-place-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: `Số gồm ${tens} chục và ${ones} đơn vị là số nào?`,
        speechText: `Số gồm ${tens} chục và ${ones} đơn vị là số mấy nhỉ?`,
        options,
        correctIndex,
        hint: `Hàng chục viết trước (${tens}), hàng đơn vị viết sau (${ones})!`,
        explanation: `${tens} chục và ${ones} đơn vị ghép thành số ${num}!`,
      });
    }
  }
  // Round tens arithmetic: 20 + 30, 70 - 40...
  for (let t1 = 1; t1 <= 5; t1++) {
    for (let t2 = 1; t2 <= 3; t2++) {
      const a = t1 * 10;
      const b = t2 * 10;
      const ans = a + b;
      const opts = shuffle([ans, ans + 10, Math.max(10, ans - 10), ans + 20]).map(String);
      bank.push({
        id: `gm-rten-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: `Tính nhẩm số tròn chục: ${a} + ${b} = ?`,
        speechText: `${a} cộng ${b} bằng mấy chục nhỉ?`,
        options: opts,
        correctIndex: opts.indexOf(String(ans)),
        hint: `${t1} chục + ${t2} chục = ${t1 + t2} chục!`,
        explanation: `${a} + ${b} = ${ans}!`,
      });
    }
  }

  // 7. Two-step chains within 20: a + b - c (40 unique questions)
  for (let i = 0; i < 40; i++) {
    const a = (i % 7) + 4;
    const b = ((i * 2) % 6) + 2;
    const c = (i % 5) + 1;
    const ans = a + b - c;
    const { options, correctIndex } = makeNumericOptions(ans, 4, 1, 22);
    bank.push({
      id: `gm-chain-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 1',
      prompt: `Tính theo thứ tự từ trái sang phải: ${a} + ${b} − ${c} = ?`,
      speechText: `${a} cộng ${b} trừ ${c} bằng mấy nhỉ?`,
      options,
      correctIndex,
      hint: `Tính ${a} + ${b} = ${a + b} trước, rồi trừ tiếp đi ${c}!`,
      explanation: `${a} + ${b} = ${a + b}, rồi ${a + b} − ${c} = ${ans}!`,
    });
  }

  // 8. Before / After & Largest / Smallest in set (40 unique questions)
  for (let base = 5; base <= 44; base += 2) {
    const askAfter = base % 4 === 1;
    const ans = askAfter ? base + 1 : base - 1;
    const { options, correctIndex } = makeNumericOptions(ans, 4, 1, 50);
    bank.push({
      id: `gm-ba-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 1',
      prompt: askAfter
        ? `Số liền SAU của số ${base} là số mấy?`
        : `Số liền TRƯỚC của số ${base} là số mấy?`,
      speechText: askAfter
        ? `Số liền sau của số ${base} là số mấy?`
        : `Số liền trước của số ${base} là số mấy?`,
      options,
      correctIndex,
      hint: askAfter ? `Thêm 1 vào số ${base}!` : `Bớt 1 từ số ${base}!`,
      explanation: askAfter ? `Số liền sau của ${base} là ${ans}.` : `Số liền trước của ${base} là ${ans}.`,
    });
  }
  for (let i = 0; i < 20; i++) {
    const nums = [12 + i, 5 + i * 2, 28 + i, 9 + i];
    const askMax = i % 2 === 0;
    const ans = askMax ? Math.max(...nums) : Math.min(...nums);
    const opts = shuffle(Array.from(new Set(nums))).map(String);
    if (opts.length === 4) {
      bank.push({
        id: `gm-ext-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: askMax
          ? `Tìm số LỚN NHẤT trong các số sau: ${nums.join(', ')}`
          : `Tìm số BÉ NHẤT trong các số sau: ${nums.join(', ')}`,
        speechText: askMax
          ? `Tìm số lớn nhất trong 4 số dưới đây nhé!`
          : `Tìm số bé nhất trong 4 số dưới đây nhé!`,
        options: opts,
        correctIndex: opts.indexOf(String(ans)),
        hint: 'So sánh chữ số hàng chục trước, rồi đến hàng đơn vị nhé!',
        explanation: `Số ${askMax ? 'lớn nhất' : 'bé nhất'} là ${ans}!`,
      });
    }
  }

  // 9. Shapes, Measurement (cm), and Clocks (36 unique questions)
  const shapes: Array<{ key: 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'heart'; name: string }> = [
    { key: 'circle', name: 'Hình tròn' },
    { key: 'square', name: 'Hình vuông' },
    { key: 'triangle', name: 'Hình tam giác' },
    { key: 'rectangle', name: 'Hình chữ nhật' },
    { key: 'star', name: 'Hình ngôi sao' },
    { key: 'heart', name: 'Hình trái tim' },
  ];
  for (const s of shapes) {
    const wrong = shuffle(shapes.filter((x) => x.key !== s.key)).slice(0, 3);
    const opts = shuffle([s.name, ...wrong.map((w) => w.name)]);
    bank.push({
      id: `gm-shp-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 1',
      prompt: 'Con nhìn xem đây là hình gì nhé?',
      speechText: 'Con nhìn xem đây là hình gì nhé?',
      shapeVisual: s.key,
      options: opts,
      correctIndex: opts.indexOf(s.name),
      hint: 'Quan sát kỹ các cạnh và hình dáng của hình nhé!',
      explanation: `Đúng rồi, đây là ${s.name}!`,
    });
  }
  // Whole hours (1..12) & half hours (1..12)
  for (let hr = 1; hr <= 12; hr++) {
    const { options, correctIndex } = makeNumericOptions(hr, 4, 1, 12, ' giờ');
    bank.push({
      id: `gm-clk-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 1',
      prompt: 'Đồng hồ đang chỉ mấy giờ đúng?',
      speechText: 'Con nhìn đồng hồ xem đang là mấy giờ đúng nào?',
      clockTime: { hours: hr, minutes: 0 },
      options,
      correctIndex,
      hint: 'Kim dài chỉ số 12 là giờ đúng, xem kim ngắn chỉ số mấy nhé!',
      explanation: `Đồng hồ chỉ đúng ${hr} giờ!`,
    });
    const halfOpts = makeNumericOptions(hr, 4, 1, 12, ' giờ rưỡi');
    bank.push({
      id: `gm-clkh-${seq++}`,
      subject: 'math',
      sourceTag: 'VioEdu Lớp 1',
      prompt: 'Đồng hồ đang chỉ mấy giờ rưỡi?',
      speechText: 'Con nhìn đồng hồ xem đang là mấy giờ rưỡi nhé!',
      clockTime: { hours: hr, minutes: 30 },
      options: halfOpts.options,
      correctIndex: halfOpts.correctIndex,
      hint: 'Kim dài chỉ số 6 là giờ rưỡi (30 phút)!',
      explanation: `Đồng hồ đang chỉ ${hr} giờ rưỡi!`,
    });
  }

  // 10. Cute Grade 1 Word Problems & cm measurement (48 unique questions)
  for (let i = 0; i < 48; i++) {
    const name = GIRL_NAMES[i % GIRL_NAMES.length];
    const item = ITEMS[i % ITEMS.length];
    const a = (i % 7) + 4;
    const b = ((i * 3) % 6) + 2;
    if (i % 3 === 0) {
      const ans = a + b;
      const { options, correctIndex } = makeNumericOptions(ans, 4, 2, 22, ` ${item.name}`);
      bank.push({
        id: `gm-wp-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: `Bé ${name} có ${a} ${item.name}, mẹ tặng thêm ${b} ${item.name}. Hỏi bé ${name} có tất cả bao nhiêu ${item.name}?`,
        speechText: `Bé ${name} có ${a} ${item.name}, mẹ tặng thêm ${b} ${item.name}. Hỏi bé có tất cả bao nhiêu?`,
        visualEmojis: [item.emoji, '➕', item.emoji],
        options,
        correctIndex,
        hint: `Được tặng thêm ta làm phép cộng: ${a} + ${b}!`,
        explanation: `${a} + ${b} = ${ans} ${item.name}!`,
      });
    } else if (i % 3 === 1) {
      const total = a + b + 2;
      const ans = total - b;
      const { options, correctIndex } = makeNumericOptions(ans, 4, 1, 20, ` ${item.name}`);
      bank.push({
        id: `gm-wp-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: `Trong giỏ của bé ${name} có ${total} ${item.name}, bé chia cho em ${b} ${item.name}. Hỏi còn lại mấy ${item.name}?`,
        speechText: `Trong giỏ có ${total} ${item.name}, bé chia cho em ${b} ${item.name}. Hỏi còn lại bao nhiêu?`,
        visualEmojis: [item.emoji, '➖', item.emoji],
        options,
        correctIndex,
        hint: `Chia bớt đi thì ta làm phép trừ: ${total} − ${b}!`,
        explanation: `${total} − ${b} = ${ans} ${item.name}!`,
      });
    } else {
      const ans = a + b;
      const { options, correctIndex } = makeNumericOptions(ans, 4, 3, 25, ' cm');
      bank.push({
        id: `gm-cm-${seq++}`,
        subject: 'math',
        sourceTag: 'VioEdu Lớp 1',
        prompt: `Đoạn ruy-băng hồng dài ${a} cm, nối thêm đoạn ruy-băng vàng dài ${b} cm. Hỏi cả sợi ruy-băng dài bao nhiêu cm?`,
        speechText: `Đoạn dây dài ${a} xăng ti mét nối thêm ${b} xăng ti mét thì dài tất cả bao nhiêu?`,
        options,
        correctIndex,
        hint: `Nối hai đoạn lại ta cộng độ dài: ${a} cm + ${b} cm!`,
        explanation: `${a} cm + ${b} cm = ${ans} cm!`,
      });
    }
  }

  cachedBank = bank;
  return bank;
}
