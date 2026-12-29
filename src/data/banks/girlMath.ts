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

const GIRL_NAMES = ['Bông', 'Lan', 'Mai', 'An', 'Chi', 'Vy'];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 550+ unique, gentle, visual Pre-Primary (5yo Tiền Tiểu Học) Math questions — strictly within 1..10!
 */
export function getGirlMathBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. Visual Counting 1..10 (120 unique questions: 12 items x 10 numbers)
  for (let i = 0; i < ITEMS.length; i++) {
    const item = ITEMS[i];
    for (let n = 1; n <= 10; n++) {
      const { options, correctIndex } = makeNumericOptions(n, 3, 1, 10);
      bank.push({
        id: `gm-cnt-${seq++}`,
        subject: 'math',
        sourceTag: 'Toán 5 tuổi • Đếm số',
        prompt: `Con đếm xem có mấy ${item.name} nhé!`,
        speechText: `Con hãy chỉ tay đếm xem có mấy ${item.name} nhé!`,
        visualEmojis: Array(n).fill(item.emoji),
        options,
        correctIndex,
        hint: `Con chỉ tay đếm từ 1 cho đến hết nhé!`,
        explanation: `Đếm đúng ta có ${n} ${item.name}! Giỏi quá!`,
      });
    }
  }

  // 2. Visual Addition strictly within 10 (100% with visualGroupA + visualGroupB!) (135 unique questions)
  for (let a = 1; a <= 9; a++) {
    for (let b = 1; b <= 9; b++) {
      if (a + b > 10) continue;
      const ans = a + b;
      // Create 3 playful themed variations per pair (45 pairs * 3 = 135)
      for (let v = 0; v < 3; v++) {
        const item = ITEMS[(a * 3 + b + v * 4) % ITEMS.length];
        const { options, correctIndex } = makeNumericOptions(ans, 3, 1, 10);
        bank.push({
          id: `gm-add-${seq++}`,
          subject: 'math',
          sourceTag: 'Toán 5 tuổi • Cộng trong 10',
          prompt: `Đếm gộp hai nhóm: ${a} + ${b} = ?`,
          speechText: `${a} ${item.name} thêm ${b} ${item.name} nữa là mấy ${item.name} nhỉ?`,
          visualGroupA: Array(a).fill(item.emoji),
          visualGroupB: Array(b).fill(item.emoji),
          visualOperator: '+',
          options,
          correctIndex,
          hint: `Con đếm tất cả số ${item.name} ở cả hai ô nhé!`,
          explanation: `${a} + ${b} = ${ans} ${item.name}! Tuyệt vời!`,
        });
      }
    }
  }

  // 3. Gentle Subtraction strictly within 10 (with visual objects!) (90 unique questions)
  for (let a = 2; a <= 10; a++) {
    for (let b = 1; b < a; b++) {
      const ans = a - b;
      // Keep 2 themed variants for small pairs to reach ~90
      const copies = a <= 7 ? 2 : 1;
      for (let v = 0; v < copies; v++) {
        if (bank.length >= 345) break;
        const item = ITEMS[(a + b * 2 + v * 5) % ITEMS.length];
        const { options, correctIndex } = makeNumericOptions(ans, 3, 0, 10);
        bank.push({
          id: `gm-sub-${seq++}`,
          subject: 'math',
          sourceTag: 'Toán 5 tuổi • Trừ trong 10',
          prompt: `Có ${a} ${item.name}, bớt đi ${b} cái. Còn lại mấy cái? (${a} − ${b} = ?)`,
          speechText: `Có ${a} ${item.name}, bớt đi ${b} cái, hỏi còn lại mấy cái nhỉ?`,
          visualGroupA: Array(a).fill(item.emoji),
          visualGroupB: Array(b).fill(item.emoji),
          visualOperator: '-',
          options,
          correctIndex,
          hint: `Xòe ${a} ngón tay rồi gập bớt ${b} ngón tay lại nhé!`,
          explanation: `${a} − ${b} = ${ans}. Chính xác rồi!`,
        });
      }
    }
  }

  // 4. Compare two small numbers 1..10 (with visual emoji groups!) (60 unique questions)
  for (let i = 0; i < 60; i++) {
    const a = (i % 9) + 1;
    const b = i % 5 === 0 ? a : ((i * 3 + 2) % 9) + 1;
    const item = ITEMS[i % ITEMS.length];
    const ans = a > b ? '>' : a < b ? '<' : '=';
    const opts = ['> (Lớn hơn)', '< (Bé hơn)', '= (Bằng nhau)'];
    const correctIndex = ans === '>' ? 0 : ans === '<' ? 1 : 2;
    bank.push({
      id: `gm-cmp-${seq++}`,
      subject: 'math',
      sourceTag: 'Toán 5 tuổi • So sánh',
      prompt: `So sánh hai số: ${a}  ___  ${b}`,
      speechText: `Số ${a} lớn hơn, bé hơn hay bằng số ${b} nhỉ?`,
      visualGroupA: Array(a).fill(item.emoji),
      visualGroupB: Array(b).fill(item.emoji),
      visualOperator: '?',
      options: opts,
      correctIndex,
      hint: `Nhìn xem bên nào có nhiều ${item.name} hơn nhé!`,
      explanation:
        ans === '='
          ? `Cả hai bên đều có ${a} nên ${a} = ${b}!`
          : ans === '>'
          ? `Số ${a} nhiều hơn số ${b} nên ${a} > ${b}!`
          : `Số ${a} ít hơn số ${b} nên ${a} < ${b}!`,
    });
  }

  // 5. Counting Order: Next / Previous number within 1..10 (48 unique questions)
  for (let n = 1; n <= 9; n++) {
    for (let v = 0; v < 3; v++) {
      const ans = n + 1;
      const { options, correctIndex } = makeNumericOptions(ans, 3, 1, 10);
      const seqStr = n >= 2 ? `${n - 1}, ${n}, ___` : `${n}, ___`;
      bank.push({
        id: `gm-next-${seq++}`,
        subject: 'math',
        sourceTag: 'Toán 5 tuổi • Thứ tự số',
        prompt: v === 0 ? `Đếm tiếp nhé: ${seqStr}` : `Số đứng ngay SAU số ${n} là số mấy?`,
        speechText: `Số đứng ngay sau số ${n} là số mấy nhỉ?`,
        visualEmojis: ['🐛'],
        options,
        correctIndex,
        hint: `Con đếm từ 1: 1, 2, 3... xem sau số ${n} là số mấy nhé!`,
        explanation: `Ngay sau số ${n} là số ${ans}!`,
      });
    }
  }
  for (let n = 2; n <= 10; n++) {
    for (let v = 0; v < 2; v++) {
      const ans = n - 1;
      const { options, correctIndex } = makeNumericOptions(ans, 3, 1, 10);
      bank.push({
        id: `gm-prev-${seq++}`,
        subject: 'math',
        sourceTag: 'Toán 5 tuổi • Thứ tự số',
        prompt: `Số đứng ngay TRƯỚC số ${n} là số mấy?`,
        speechText: `Số đứng ngay trước số ${n} là số mấy nhỉ?`,
        visualEmojis: ['🔢'],
        options,
        correctIndex,
        hint: `Lùi lại 1 số trước số ${n} nhé!`,
        explanation: `Đứng ngay trước số ${n} là số ${ans}!`,
      });
    }
  }

  // 6. Number Split & Combine within 3..10 (Tách gộp số chuẩn tiền tiểu học) (45 unique questions)
  for (let total = 3; total <= 10; total++) {
    for (let partA = 1; partA < total; partA++) {
      if (bank.length >= 498) break;
      const partB = total - partA;
      const item = ITEMS[(total + partA) % ITEMS.length];
      const { options, correctIndex } = makeNumericOptions(partB, 3, 1, 9);
      bank.push({
        id: `gm-split-${seq++}`,
        subject: 'math',
        sourceTag: 'Toán 5 tuổi • Tách gộp số',
        prompt: `Số ${total} gồm ${partA} và mấy?`,
        speechText: `Có ${total} ${item.name}, tách ra ${partA} cái thì còn mấy cái nhỉ?`,
        visualEmojis: Array(total).fill(item.emoji),
        options,
        correctIndex,
        hint: `Đếm từ ${partA} thêm mấy nữa để đủ ${total} nhé!`,
        explanation: `Số ${total} gồm ${partA} và ${partB} (vì ${partA} + ${partB} = ${total})!`,
      });
    }
  }

  // 7. Largest / Smallest among 3 small numbers 1..10 (24 unique questions)
  for (let i = 0; i < 24; i++) {
    const a = (i % 7) + 1;
    const b = ((i + 3) % 8) + 2;
    const c = ((i + 5) % 9) + 1;
    const set = Array.from(new Set([a, b, c]));
    while (set.length < 3) set.push(((set[set.length - 1] + 2) % 9) + 1);
    const askMax = i % 2 === 0;
    const ans = askMax ? Math.max(...set) : Math.min(...set);
    const opts = shuffle(set).map(String);
    bank.push({
      id: `gm-ext-${seq++}`,
      subject: 'math',
      sourceTag: 'Toán 5 tuổi • So sánh',
      prompt: askMax
        ? `Trong 3 số (${set.join(', ')}), số nào LỚN NHẤT?`
        : `Trong 3 số (${set.join(', ')}), số nào BÉ NHẤT?`,
      speechText: askMax
        ? `Trong ba số dưới đây, số nào lớn nhất nhỉ?`
        : `Trong ba số dưới đây, số nào bé nhất nhỉ?`,
      options: opts,
      correctIndex: opts.indexOf(String(ans)),
      hint: askMax ? 'Số lớn nhất đứng xa nhất khi đếm từ 1 đến 10!' : 'Số bé nhất đứng gần số 1 nhất!',
      explanation: askMax ? `Số lớn nhất là ${ans}!` : `Số bé nhất là ${ans}!`,
    });
  }

  // 8. Basic Shapes with SVG visual (18 unique questions)
  const SHAPES: Array<{
    key: 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'heart';
    name: string;
    clue: string;
    example: string;
  }> = [
    { key: 'circle', name: 'Hình tròn', clue: 'tròn xoe và lăn được như quả bóng', example: 'Mặt đồng hồ, bánh xe' },
    { key: 'square', name: 'Hình vuông', clue: 'có 4 cạnh bằng nhau xinh xắn', example: 'Chiếc khăn tay, ô bàn cờ' },
    { key: 'triangle', name: 'Hình tam giác', clue: 'có 3 cạnh và 3 góc nhọn', example: 'Mái nhà, lá cờ nhỏ' },
    { key: 'rectangle', name: 'Hình chữ nhật', clue: 'có 2 cạnh dài và 2 cạnh ngắn', example: 'Quyển vở, cánh cửa' },
    { key: 'star', name: 'Hình ngôi sao', clue: 'có 5 cánh lấp lánh trên bầu trời', example: 'Ngôi sao trên lá cờ Việt Nam' },
    { key: 'heart', name: 'Hình trái tim', clue: 'biểu tượng của tình yêu thương', example: 'Trái tim yêu bố mẹ' },
  ];
  for (const sh of SHAPES) {
    const others = shuffle(SHAPES.filter((x) => x.key !== sh.key).map((x) => x.name)).slice(0, 3);
    const opts = shuffle([sh.name, ...others]);
    bank.push({
      id: `gm-shape-${seq++}`,
      subject: 'math',
      sourceTag: 'Toán 5 tuổi • Hình học',
      prompt: 'Hình bên dưới là hình gì nhỉ?',
      speechText: 'Con nhìn hình vẽ và chọn tên hình đúng nhé!',
      shapeVisual: sh.key,
      options: opts,
      correctIndex: opts.indexOf(sh.name),
      hint: `Hình này ${sh.clue}!`,
      explanation: `Đó là ${sh.name} (giống ${sh.example})!`,
    });
    const opts2 = shuffle([sh.name, ...others]);
    bank.push({
      id: `gm-shape-ex-${seq++}`,
      subject: 'math',
      sourceTag: 'Toán 5 tuổi • Hình học',
      prompt: `${sh.example} có dạng hình gì?`,
      speechText: `${sh.example} có dạng hình gì nhỉ?`,
      shapeVisual: sh.key,
      options: opts2,
      correctIndex: opts2.indexOf(sh.name),
      hint: `Nhìn hình minh họa ở trên nhé!`,
      explanation: `${sh.example} có dạng ${sh.name}!`,
    });
  }

  // 9. Telling Whole Hours with SVG Clock (12 unique questions)
  for (let h = 1; h <= 12; h++) {
    const fake1 = (h % 12) + 1;
    const fake2 = ((h + 2) % 12) + 1;
    const fake3 = ((h + 5) % 12) + 1;
    const opts = shuffle([`${h} giờ`, `${fake1} giờ`, `${fake2} giờ`, `${fake3} giờ`]);
    bank.push({
      id: `gm-clk-${seq++}`,
      subject: 'math',
      sourceTag: 'Toán 5 tuổi • Xem giờ',
      prompt: 'Đồng hồ đang chỉ mấy giờ đúng nhỉ?',
      speechText: 'Con nhìn kim ngắn chỉ vào số nào để biết mấy giờ nhé!',
      clockTime: { hours: h, minutes: 0 },
      options: opts,
      correctIndex: opts.indexOf(`${h} giờ`),
      hint: `Kim dài chỉ số 12, kim ngắn chỉ đúng số ${h}!`,
      explanation: `Đồng hồ đang chỉ ${h} giờ đúng!`,
    });
  }

  // 10. Super-Short 1-Sentence Visual Word Problems within 10 (24 unique questions)
  for (let i = 0; i < 24; i++) {
    const name = GIRL_NAMES[i % GIRL_NAMES.length];
    const item = ITEMS[i % ITEMS.length];
    const isAdd = i % 2 === 0;
    const a = isAdd ? (i % 5) + 2 : (i % 4) + 5;
    const b = isAdd ? ((i + 2) % 4) + 1 : (i % 3) + 1;
    const ans = isAdd ? a + b : a - b;
    const { options, correctIndex } = makeNumericOptions(ans, 3, 1, 10);
    const prompt = isAdd
      ? `Bé ${name} có ${a} ${item.name}, mẹ cho thêm ${b} cái. Bé có tất cả mấy cái?`
      : `Bé ${name} có ${a} ${item.name}, tặng bạn ${b} cái. Bé còn lại mấy cái?`;
    bank.push({
      id: `gm-word-${seq++}`,
      subject: 'math',
      sourceTag: 'Toán 5 tuổi • Toán đố vui',
      prompt,
      speechText: prompt,
      visualGroupA: Array(a).fill(item.emoji),
      visualGroupB: Array(b).fill(item.emoji),
      visualOperator: isAdd ? '+' : '-',
      options,
      correctIndex,
      hint: isAdd ? `Đếm gộp ${a} và ${b} lại nhé!` : `Có ${a}, bớt đi ${b} là còn mấy nhỉ?`,
      explanation: isAdd ? `${a} + ${b} = ${ans} ${item.name}!` : `${a} − ${b} = ${ans} ${item.name}!`,
    });
  }

  cachedBank = bank;
  return bank;
}
