import { QuizQuestion, SubjectId } from '../types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeNumberOptions(answer: number, min = 0, max = 25): { options: string[]; correctIndex: number } {
  const set = new Set<number>([answer]);
  let guard = 0;
  while (set.size < 4 && guard < 40) {
    guard++;
    const delta = randInt(-4, 4);
    const candidate = answer + delta;
    if (candidate >= min && candidate <= max && candidate !== answer) {
      set.add(candidate);
    } else {
      set.add(randInt(min, max));
    }
  }
  while (set.size < 4) set.add(answer + set.size);
  const list = shuffle(Array.from(set)).map(String);
  return { options: list, correctIndex: list.indexOf(String(answer)) };
}

const COUNT_ITEMS = [
  { emoji: '🌸', name: 'bông hoa' },
  { emoji: '🍓', name: 'quả dâu' },
  { emoji: '🦋', name: 'chú bướm' },
  { emoji: '⭐', name: 'ngôi sao' },
  { emoji: '🧁', name: 'chiếc bánh kem' },
  { emoji: '🐱', name: 'bé mèo' },
  { emoji: '🎈', name: 'quả bóng bay' },
  { emoji: '🍎', name: 'quả táo' },
  { emoji: '🎀', name: 'chiếc nơ xinh' },
  { emoji: '🐰', name: 'bạn thỏ trắng' },
  { emoji: '🍦', name: 'que kem ngọt' },
  { emoji: '👑', name: 'chiếc vương miện' },
];

function generateMathGirl(count: number): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const kind = i % 8;
    if (kind === 0) {
      // Visual counting
      const item = COUNT_ITEMS[randInt(0, COUNT_ITEMS.length - 1)];
      const n = randInt(4, 14);
      const { options, correctIndex } = makeNumberOptions(n, 1, 18);
      questions.push({
        id: `g-math-cnt-${Date.now()}-${i}`,
        subject: 'math',
        prompt: `Con hãy đếm xem có tất cả bao nhiêu ${item.name} nhé!`,
        speechText: `Con hãy đếm xem có tất cả bao nhiêu ${item.name} nhé!`,
        visualEmojis: Array(n).fill(item.emoji),
        options,
        correctIndex,
        hint: `Con hãy chỉ tay và đếm từ 1 đến hết từng ${item.name} nhé!`,
        explanation: `Đếm lần lượt ta có đúng ${n} ${item.name} đấy!`,
      });
    } else if (kind === 1) {
      // Visual addition within 15
      const item = COUNT_ITEMS[randInt(0, COUNT_ITEMS.length - 1)];
      const a = randInt(2, 8);
      const b = randInt(1, 7);
      const ans = a + b;
      const { options, correctIndex } = makeNumberOptions(ans, 2, 18);
      questions.push({
        id: `g-math-add-${Date.now()}-${i}`,
        subject: 'math',
        prompt: `Tính phép cộng: ${a} + ${b} = ?`,
        speechText: `${a} cộng ${b} bằng mấy nhỉ?`,
        visualGroupA: Array(a).fill(item.emoji),
        visualGroupB: Array(b).fill(item.emoji),
        visualOperator: '+',
        options,
        correctIndex,
        hint: `Con đếm gộp cả hai nhóm ${item.name} lại với nhau nhé!`,
        explanation: `${a} + ${b} = ${ans}. Tuyệt vời quá!`,
      });
    } else if (kind === 2) {
      // Subtraction within 20
      const a = randInt(6, 18);
      const b = randInt(1, Math.min(9, a - 1));
      const ans = a - b;
      const { options, correctIndex } = makeNumberOptions(ans, 0, 18);
      questions.push({
        id: `g-math-sub-${Date.now()}-${i}`,
        subject: 'math',
        prompt: `Tính phép trừ: ${a} − ${b} = ?`,
        speechText: `${a} trừ ${b} bằng mấy nào?`,
        options,
        correctIndex,
        hint: `Con có ${a}, bớt đi ${b} (đếm lùi ${b} bước) thì còn mấy?`,
        explanation: `${a} − ${b} = ${ans}. Chính xác rồi!`,
      });
    } else if (kind === 3) {
      // Compare numbers
      const a = randInt(1, 20);
      const b = randInt(1, 20);
      const ans = a > b ? '>' : a < b ? '<' : '=';
      const opts = ['>', '<', '='];
      questions.push({
        id: `g-math-cmp-${Date.now()}-${i}`,
        subject: 'math',
        prompt: `Chọn dấu thích hợp điền vào chỗ trống: ${a}  ___  ${b}`,
        speechText: `Số ${a} lớn hơn, bé hơn, hay bằng số ${b}?`,
        options: opts,
        correctIndex: opts.indexOf(ans),
        hint: 'Miệng cá sấu luôn mở về phía số lớn hơn nhé!',
        explanation: `${a} ${ans} ${b}. Con giỏi quá!`,
      });
    } else if (kind === 4) {
      // Shapes (6 shapes)
      const shapes: Array<{
        key: 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'heart';
        name: string;
      }> = [
        { key: 'circle', name: 'Hình tròn' },
        { key: 'square', name: 'Hình vuông' },
        { key: 'triangle', name: 'Hình tam giác' },
        { key: 'rectangle', name: 'Hình chữ nhật' },
        { key: 'star', name: 'Hình ngôi sao' },
        { key: 'heart', name: 'Hình trái tim' },
      ];
      const target = shapes[randInt(0, shapes.length - 1)];
      const wrong = shuffle(shapes.filter((s) => s.key !== target.key)).slice(0, 3);
      const opts = shuffle([target.name, ...wrong.map((w) => w.name)]);
      questions.push({
        id: `g-math-shp-${Date.now()}-${i}`,
        subject: 'math',
        prompt: 'Đây là hình gì nhỉ?',
        speechText: 'Con nhìn xem đây là hình gì nhé?',
        shapeVisual: target.key,
        options: opts,
        correctIndex: opts.indexOf(target.name),
        hint: 'Con quan sát kỹ đường viền và các góc của hình nhé!',
        explanation: `Đúng rồi, đây là ${target.name}!`,
      });
    } else if (kind === 5) {
      // Number before / after
      const askAfter = Math.random() < 0.5;
      const base = randInt(3, 19);
      const ans = askAfter ? base + 1 : base - 1;
      const { options, correctIndex } = makeNumberOptions(ans, 1, 22);
      questions.push({
        id: `g-math-nbr-${Date.now()}-${i}`,
        subject: 'math',
        prompt: askAfter
          ? `Số liền SAU của số ${base} là số mấy?`
          : `Số liền TRƯỚC của số ${base} là số mấy?`,
        speechText: askAfter
          ? `Số liền sau của số ${base} là số mấy nhỉ?`
          : `Số liền trước của số ${base} là số mấy nhỉ?`,
        options,
        correctIndex,
        hint: askAfter ? `Đếm thêm 1 sau số ${base} nhé!` : `Đếm lùi 1 trước số ${base} nhé!`,
        explanation: askAfter
          ? `Số liền sau của ${base} là ${ans}!`
          : `Số liền trước của ${base} là ${ans}!`,
      });
    } else if (kind === 6) {
      // Cute 1-sentence word problem
      const item = COUNT_ITEMS[randInt(0, COUNT_ITEMS.length - 1)];
      const isAdd = Math.random() < 0.55;
      if (isAdd) {
        const a = randInt(3, 9);
        const b = randInt(2, 7);
        const ans = a + b;
        const { options, correctIndex } = makeNumberOptions(ans, 3, 20);
        questions.push({
          id: `g-math-w1-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Công chúa có ${a} ${item.name}, được tặng thêm ${b} ${item.name}. Hỏi công chúa có tất cả bao nhiêu ${item.name}?`,
          speechText: `Công chúa có ${a} ${item.name}, được tặng thêm ${b} ${item.name}. Hỏi có tất cả bao nhiêu?`,
          visualEmojis: [item.emoji, '➕', item.emoji],
          options,
          correctIndex,
          hint: `Được tặng thêm thì con làm phép cộng: ${a} + ${b} nhé!`,
          explanation: `${a} + ${b} = ${ans} ${item.name}. Giỏi lắm!`,
        });
      } else {
        const a = randInt(7, 15);
        const b = randInt(2, 6);
        const ans = a - b;
        const { options, correctIndex } = makeNumberOptions(ans, 1, 16);
        questions.push({
          id: `g-math-w2-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Trong giỏ có ${a} ${item.name}, bé tặng bạn ${b} ${item.name}. Hỏi trong giỏ còn lại bao nhiêu ${item.name}?`,
          speechText: `Trong giỏ có ${a} ${item.name}, bé tặng bạn ${b} ${item.name}. Hỏi còn lại bao nhiêu?`,
          visualEmojis: [item.emoji, '➖', item.emoji],
          options,
          correctIndex,
          hint: `Tặng bớt đi thì con làm phép trừ: ${a} trừ ${b} nhé!`,
          explanation: `${a} − ${b} = ${ans} ${item.name}. Chính xác!`,
        });
      }
    } else {
      // Clock reading (whole hour or half hour)
      const hr = randInt(1, 12);
      const isHalf = Math.random() < 0.35;
      if (!isHalf) {
        const { options, correctIndex } = makeNumberOptions(hr, 1, 12);
        questions.push({
          id: `g-math-clk-${Date.now()}-${i}`,
          subject: 'math',
          prompt: 'Đồng hồ đang chỉ mấy giờ đúng?',
          speechText: 'Con nhìn đồng hồ xem đang là mấy giờ đúng nào?',
          clockTime: { hours: hr, minutes: 0 },
          options: options.map((h) => `${h} giờ`),
          correctIndex,
          hint: 'Kim dài chỉ số 12 là giờ đúng, con xem kim ngắn chỉ số mấy nhé!',
          explanation: `Kim ngắn chỉ số ${hr}, kim dài chỉ số 12 nên là ${hr} giờ đúng!`,
        });
      } else {
        const { options, correctIndex } = makeNumberOptions(hr, 1, 12);
        questions.push({
          id: `g-math-clkh-${Date.now()}-${i}`,
          subject: 'math',
          prompt: 'Đồng hồ đang chỉ mấy giờ rưỡi (30 phút)?',
          speechText: 'Con nhìn đồng hồ xem đang là mấy giờ rưỡi nhé!',
          clockTime: { hours: hr, minutes: 30 },
          options: options.map((h) => `${h} giờ rưỡi`),
          correctIndex,
          hint: 'Kim dài chỉ số 6 là giờ rưỡi (30 phút), xem kim ngắn vừa qua số mấy nhé!',
          explanation: `Kim ngắn qua số ${hr} và kim dài chỉ số 6 nên là ${hr} giờ rưỡi!`,
        });
      }
    }
  }
  return questions;
}

const VIETNAMESE_GIRL_BANK: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  {
    prompt: 'Con vật trong hình tên là gì?',
    speechText: 'Con vật trong hình tên là gì?',
    visualEmojis: ['🐱'],
    options: ['Con mèo', 'Con chó', 'Con gà', 'Con vịt'],
    correctIndex: 0,
    hint: 'Bạn ấy kêu meo meo rất dễ thương!',
    explanation: 'Đúng rồi! Đây là Con mèo.',
  },
  {
    prompt: 'Quả gì trong hình đây nhỉ?',
    speechText: 'Đây là quả gì trong hình nhỉ?',
    visualEmojis: ['🍓'],
    options: ['Quả chuối', 'Quả dâu tây', 'Quả cam', 'Quả nho'],
    correctIndex: 1,
    hint: 'Quả màu đỏ, có những chấm nhỏ xinh!',
    explanation: 'Chính xác! Đây là Quả dâu tây.',
  },
  {
    prompt: 'Điền chữ cái còn thiếu: "Cây __oa" 🌸',
    speechText: 'Điền chữ cái còn thiếu vào từ Cây hoa',
    visualEmojis: ['🌸'],
    options: ['h', 'k', 'm', 'n'],
    correctIndex: 0,
    hint: 'Đọc lên là "hờ - oa - hoa" nhé con!',
    explanation: 'Chữ "h" ghép thành "Cây hoa". Giỏi lắm!',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG cho hình này:',
    speechText: 'Chọn từ viết đúng cho hình này nhé!',
    visualEmojis: ['🦋'],
    options: ['Con bướm', 'Con bớm', 'Con mướm', 'Con búm'],
    correctIndex: 0,
    hint: 'Tiếng "bướm" có vần "ươm" và dấu sắc!',
    explanation: 'Đúng rồi, "Con bướm" viết với vần ươm!',
  },
  {
    prompt: 'Điền chữ cái đúng: "Quả __am" 🍊',
    speechText: 'Điền chữ cái đúng vào từ Quả cam',
    visualEmojis: ['🍊'],
    options: ['c', 'k', 'g', 't'],
    correctIndex: 0,
    hint: 'Trước chữ a ta viết chữ c (không viết k).',
    explanation: 'Chính xác! "Quả cam" viết bằng chữ c.',
  },
  {
    prompt: 'Tiếng "bánh" có dấu thanh gì? 🧁',
    speechText: 'Tiếng bánh có dấu thanh gì nhỉ?',
    visualEmojis: ['🧁'],
    options: ['Dấu sắc', 'Dấu huyền', 'Dấu hỏi', 'Dấu nặng'],
    correctIndex: 0,
    hint: 'Con nhìn nét xiên đi lên ở trên chữ a nhé!',
    explanation: 'Tiếng "bánh" có dấu sắc!',
  },
  {
    prompt: 'Chọn vần còn thiếu: "Ngôi s__" ⭐',
    speechText: 'Chọn vần còn thiếu trong từ Ngôi sao',
    visualEmojis: ['⭐'],
    options: ['ao', 'ai', 'oi', 'au'],
    correctIndex: 0,
    hint: 'Sờ - ao - sao!',
    explanation: 'Đúng rồi! "Ngôi sao" có vần "ao".',
  },
  {
    prompt: 'Điền chữ cái đúng: "Con __á" 🐟',
    speechText: 'Điền chữ cái đúng vào từ Con cá',
    visualEmojis: ['🐟'],
    options: ['c', 'k', 'q', 'b'],
    correctIndex: 0,
    hint: 'Cờ - a - ca - sắc - cá!',
    explanation: 'Tuyệt vời! "Con cá" viết bằng chữ c.',
  },
  {
    prompt: 'Điền chữ cái đúng: "Cái __ẹo" 🍬',
    speechText: 'Điền chữ cái đúng vào từ Cái kẹo',
    visualEmojis: ['🍬'],
    options: ['k', 'c', 'm', 'p'],
    correctIndex: 0,
    hint: 'Trước chữ e, ê, i ta luôn viết chữ k nhé!',
    explanation: 'Chính xác! Trước chữ e ta viết "k" thành "Cái kẹo".',
  },
  {
    prompt: 'Từ nào chỉ tên đồ vật trong hình?',
    speechText: 'Từ nào chỉ tên đồ vật trong hình?',
    visualEmojis: ['👑'],
    options: ['Vương miện', 'Cái mũ len', 'Đôi giày', 'Cái ô'],
    correctIndex: 0,
    hint: 'Công chúa hay đội trên đầu lấp lánh đấy!',
    explanation: 'Đúng rồi, đó là chiếc Vương miện xinh đẹp!',
  },
  {
    prompt: 'Tiếng "mèo" có dấu thanh gì?',
    speechText: 'Tiếng mèo có dấu thanh gì?',
    visualEmojis: ['🐱'],
    options: ['Dấu huyền', 'Dấu sắc', 'Dấu ngã', 'Dấu hỏi'],
    correctIndex: 0,
    hint: 'Nét xiên đi xuống từ trái sang phải là dấu huyền.',
    explanation: 'Chính xác! Tiếng "mèo" có dấu huyền.',
  },
  {
    prompt: 'Từ nào phù hợp với hình cầu vồng?',
    speechText: 'Từ nào viết đúng tên cầu vồng?',
    visualEmojis: ['🌈'],
    options: ['Cầu vồng', 'Cầu vòng', 'Càu vồng', 'Cầu bồng'],
    correctIndex: 0,
    hint: 'Cầu vồng có vần "ông" nhé!',
    explanation: 'Giỏi lắm! Đáp án là "Cầu vồng".',
  },
  {
    prompt: 'Điền chữ cái đúng: "Cái __ế" 🪑',
    speechText: 'Điền chữ cái đúng vào từ Cái ghế',
    visualEmojis: ['🪑'],
    options: ['gh', 'g', 'c', 'k'],
    correctIndex: 0,
    hint: 'Trước chữ ê, e, i ta viết "gh" (gờ kép) nhé!',
    explanation: 'Đúng rồi! Trước chữ ê viết "gh" thành "Cái ghế".',
  },
  {
    prompt: 'Điền chữ cái đúng: "Con __à" 🐔',
    speechText: 'Điền chữ cái đúng vào từ Con gà',
    visualEmojis: ['🐔'],
    options: ['g', 'gh', 'ng', 'nh'],
    correctIndex: 0,
    hint: 'Trước chữ a ta viết "g" (gờ đơn) thôi nhé!',
    explanation: 'Chính xác! "Con gà" viết bằng chữ g đơn.',
  },
  {
    prompt: 'Tiếng "thỏ" có dấu thanh gì? 🐰',
    speechText: 'Tiếng thỏ có dấu thanh gì nhỉ?',
    visualEmojis: ['🐰'],
    options: ['Dấu hỏi', 'Dấu ngã', 'Dấu sắc', 'Dấu nặng'],
    correctIndex: 0,
    hint: 'Dấu cong cong giống móc câu hỏi trên chữ o!',
    explanation: 'Đúng rồi! Tiếng "thỏ" có dấu hỏi.',
  },
  {
    prompt: 'Tiếng "ngựa" có dấu thanh gì? 🐴',
    speechText: 'Tiếng ngựa có dấu thanh gì?',
    visualEmojis: ['🐴'],
    options: ['Dấu nặng', 'Dấu huyền', 'Dấu sắc', 'Dấu hỏi'],
    correctIndex: 0,
    hint: 'Có một dấu chấm tròn nhỏ ở bên dưới chữ ư!',
    explanation: 'Chính xác! Tiếng "ngựa" có dấu nặng.',
  },
  {
    prompt: 'Tiếng "sữa" có dấu thanh gì? 🥛',
    speechText: 'Tiếng sữa có dấu thanh gì?',
    visualEmojis: ['🥛'],
    options: ['Dấu ngã', 'Dấu hỏi', 'Dấu sắc', 'Dấu nặng'],
    correctIndex: 0,
    hint: 'Dấu uốn lượn như làn sóng ở trên chữ ư!',
    explanation: 'Đúng rồi! Tiếng "sữa" có dấu ngã.',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG cho hình này:',
    speechText: 'Chọn từ viết đúng cho hình quả dưa hấu nhé!',
    visualEmojis: ['🍉'],
    options: ['Quả dưa hấu', 'Quả đưa hấu', 'Quả dưa háu', 'Quả rưa hấu'],
    correctIndex: 0,
    hint: 'Dưa hấu viết bằng chữ "d" và vần "âu" nhé!',
    explanation: 'Tuyệt vời! Đây là "Quả dưa hấu".',
  },
  {
    prompt: 'Điền chữ cái còn thiếu: "Mặt __ời" ☀️',
    speechText: 'Điền chữ cái còn thiếu vào từ Mặt trời',
    visualEmojis: ['☀️'],
    options: ['tr', 'ch', 't', 'c'],
    correctIndex: 0,
    hint: 'Mặt trời tỏa nắng viết bằng "tr"!',
    explanation: 'Chính xác! "Mặt trời" viết với âm đầu "tr".',
  },
  {
    prompt: 'Điền chữ cái đúng: "Con __ong" 🐝',
    speechText: 'Chọn từ đúng cho hình chú ong nhé!',
    visualEmojis: ['🐝'],
    options: ['Con ong', 'Con ông', 'Con ưng', 'Con ăn'],
    correctIndex: 0,
    hint: 'O - ngờ - ong! Bạn ong chăm chỉ đi hút mật hoa.',
    explanation: 'Đúng rồi! Đây là "Con ong".',
  },
  {
    prompt: 'Chọn vần đúng: "Chiếc v__ xinh" 👗',
    speechText: 'Chọn vần đúng trong từ Chiếc váy xinh',
    visualEmojis: ['👗'],
    options: ['áy', 'ái', 'áo', 'âu'],
    correctIndex: 0,
    hint: 'Vờ - ay - vay - sắc - váy!',
    explanation: 'Chính xác! "Chiếc váy xinh" có vần "ay" dấu sắc.',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG cho hình này:',
    speechText: 'Chọn từ viết đúng cho hình đám mây nhé!',
    visualEmojis: ['☁️'],
    options: ['Đám mây', 'Đám mâyy', 'Đám mâyy', 'Đám mây'].map((_, i) =>
      ['Đám mây', 'Đám mâyy', 'Đám máy', 'Đám mơi'][i]
    ),
    correctIndex: 0,
    hint: 'Mờ - ây - mây!',
    explanation: 'Đúng rồi! "Đám mây" viết với vần ây.',
  },
  {
    prompt: 'Điền từ còn thiếu: "Bé đi học ở ___" 🏫',
    speechText: 'Điền từ còn thiếu: Bé đi học ở đâu nhỉ?',
    visualEmojis: ['🏫'],
    options: ['trường học', 'nhà bếp', 'bãi biển', 'vườn rau'],
    correctIndex: 0,
    hint: 'Nơi có cô giáo, bảng đen và các bạn nhỏ!',
    explanation: 'Đúng rồi! Bé đi học ở trường học.',
  },
  {
    prompt: 'Điền chữ cái đúng: "Con __hím" 🦔',
    speechText: 'Điền chữ cái đúng vào từ Con nhím',
    visualEmojis: ['🦔'],
    options: ['n', 'm', 'l', 'c'],
    correctIndex: 0,
    hint: 'Nhờ - im - nhim - sắc - nhím!',
    explanation: 'Giỏi lắm! Ghép chữ n với h thành "Con nhím".',
  },
  {
    prompt: 'Chọn từ chỉ CON VẬT trong các từ sau:',
    speechText: 'Chọn từ chỉ con vật trong các từ sau nhé!',
    options: ['Chú vịt con 🐥', 'Quyển vở 📓', 'Cái bàn 🪑', 'Chiếc ô ☂️'],
    correctIndex: 0,
    hint: 'Bạn nào biết kêu cạp cạp và biết bơi?',
    explanation: 'Đúng rồi! Chú vịt con là con vật.',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG cho hình quả chuối:',
    speechText: 'Chọn từ viết đúng cho hình quả chuối nhé!',
    visualEmojis: ['🍌'],
    options: ['Quả chuối', 'Quả truối', 'Quả chối', 'Quả chúi'],
    correctIndex: 0,
    hint: 'Chờ - uôi - chuôi - sắc - chuối!',
    explanation: 'Chính xác! "Quả chuối" có vần "uôi".',
  },
  {
    prompt: 'Điền chữ cái đúng: "Bông __en" 🪷',
    speechText: 'Điền chữ cái đúng vào từ Bông sen',
    visualEmojis: ['🪷'],
    options: ['s', 'x', 'c', 't'],
    correctIndex: 0,
    hint: 'Hoa sen hồng nở trong đầm viết bằng chữ s!',
    explanation: 'Đúng rồi! "Bông sen" viết bằng chữ s.',
  },
  {
    prompt: 'Đọc câu: "Bé Lan cho mèo uống sữa." Hỏi bé Lan cho ai uống sữa?',
    speechText: 'Bé Lan cho mèo uống sữa. Hỏi bé Lan cho ai uống sữa?',
    visualEmojis: ['👧', '🐱', '🥛'],
    options: ['Cho mèo', 'Cho cá', 'Cho chim', 'Cho gấu'],
    correctIndex: 0,
    hint: 'Con đọc lại câu thật chậm: Bé Lan cho ... uống sữa!',
    explanation: 'Chính xác! Bé Lan cho mèo uống sữa.',
  },
  {
    prompt: 'Điền chữ cái đúng: "Củ __à rốt" 🥕',
    speechText: 'Điền chữ cái đúng vào từ Củ cà rốt',
    visualEmojis: ['🥕'],
    options: ['c', 'k', 'q', 'd'],
    correctIndex: 0,
    hint: 'Bạn thỏ rất thích ăn củ cà rốt!',
    explanation: 'Tuyệt vời! "Củ cà rốt" viết bằng chữ c.',
  },
  {
    prompt: 'Điền chữ cái đúng: "Quả __o" 🍇',
    speechText: 'Điền chữ cái đúng vào từ Quả nho',
    visualEmojis: ['🍇'],
    options: ['nh', 'ng', 'ch', 'th'],
    correctIndex: 0,
    hint: 'Nhờ - o - nho! Chùm quả tím mọng rất ngọt.',
    explanation: 'Đúng rồi! "Quả nho" viết với âm đầu "nh".',
  },
];

const ENGLISH_GIRL_BANK: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  {
    prompt: 'Nghe tiếng Anh và chọn màu đúng nhé! ("Pink")',
    englishSpeech: 'Pink',
    colorSwatch: '#f472b6',
    options: ['Màu hồng (Pink)', 'Màu xanh lá (Green)', 'Màu vàng (Yellow)', 'Màu đỏ (Red)'],
    correctIndex: 0,
    hint: 'Màu chiếc váy công chúa thật xinh!',
    explanation: '"Pink" nghĩa là Màu hồng!',
  },
  {
    prompt: 'Nghe và chọn con vật đúng: "Cat"',
    englishSpeech: 'Cat',
    visualEmojis: ['🐱'],
    options: ['Cat 🐱', 'Dog 🐶', 'Duck 🦆', 'Fish 🐟'],
    correctIndex: 0,
    hint: 'Bạn kêu meo meo là Cat!',
    explanation: '"Cat" là con mèo!',
  },
  {
    prompt: 'Quả táo trong tiếng Anh là gì? ("Apple")',
    englishSpeech: 'Apple',
    visualEmojis: ['🍎'],
    options: ['Apple', 'Banana', 'Orange', 'Grape'],
    correctIndex: 0,
    hint: 'A-p-p-l-e đọc là Apple!',
    explanation: '"Apple" nghĩa là quả táo!',
  },
  {
    prompt: 'Nghe và chọn đúng: "Butterfly"',
    englishSpeech: 'Butterfly',
    options: ['Con bướm 🦋', 'Con ong 🐝', 'Con thỏ 🐰', 'Con chim 🐦'],
    correctIndex: 0,
    hint: 'Bạn có đôi cánh sặc sỡ bay quanh bông hoa!',
    explanation: '"Butterfly" là con bướm!',
  },
  {
    prompt: 'Màu vàng trong tiếng Anh là gì? ("Yellow")',
    englishSpeech: 'Yellow',
    colorSwatch: '#facc15',
    options: ['Yellow', 'Blue', 'Red', 'Pink'],
    correctIndex: 0,
    hint: 'Màu của ông mặt trời và ngôi sao!',
    explanation: '"Yellow" là màu vàng!',
  },
  {
    prompt: 'Nghe từ "Star" và chọn hình đúng:',
    englishSpeech: 'Star',
    options: ['Ngôi sao ⭐', 'Mặt trăng 🌙', 'Đám mây ☁️', 'Bông hoa 🌸'],
    correctIndex: 0,
    hint: 'Twinkle, twinkle, little... Star!',
    explanation: '"Star" là ngôi sao!',
  },
  {
    prompt: 'Nghe từ "Rabbit" và chọn bạn đúng:',
    englishSpeech: 'Rabbit',
    options: ['Bạn thỏ 🐰', 'Bạn gấu 🐻', 'Bạn voi 🐘', 'Bạn cá 🐟'],
    correctIndex: 0,
    hint: 'Bạn ấy có đôi tai rất dài và thích ăn cà rốt!',
    explanation: '"Rabbit" là con thỏ!',
  },
  {
    prompt: 'Số 5 trong tiếng Anh đọc là gì? ("Five")',
    englishSpeech: 'Five',
    visualEmojis: ['🖐️'],
    options: ['Five', 'Two', 'Three', 'Nine'],
    correctIndex: 0,
    hint: 'One, two, three, four, ...!',
    explanation: '"Five" là số 5!',
  },
  {
    prompt: 'Nghe từ "Flower" và chọn hình đúng:',
    englishSpeech: 'Flower',
    options: ['Bông hoa 🌸', 'Cái cây 🌳', 'Quả dâu 🍓', 'Chiếc bánh 🧁'],
    correctIndex: 0,
    hint: 'Nở rực rỡ trong khu vườn công chúa!',
    explanation: '"Flower" là bông hoa!',
  },
  {
    prompt: 'Nghe từ "Princess" nghĩa là gì nhỉ?',
    englishSpeech: 'Princess',
    visualEmojis: ['👑'],
    options: ['Công chúa', 'Hoàng tử', 'Cô giáo', 'Bác sĩ'],
    correctIndex: 0,
    hint: 'Đội vương miện và mặc váy xòe lấp lánh!',
    explanation: '"Princess" nghĩa là Công chúa!',
  },
  {
    prompt: 'Màu xanh dương trong tiếng Anh là gì? ("Blue")',
    englishSpeech: 'Blue',
    colorSwatch: '#38bdf8',
    options: ['Blue', 'Orange', 'Green', 'Pink'],
    correctIndex: 0,
    hint: 'Màu của bầu trời trong xanh!',
    explanation: '"Blue" là màu xanh dương!',
  },
  {
    prompt: 'Nghe từ "Dog" và chọn hình đúng:',
    englishSpeech: 'Dog',
    options: ['Con chó 🐶', 'Con mèo 🐱', 'Con gà 🐥', 'Con bò 🐮'],
    correctIndex: 0,
    hint: 'Bạn kêu gâu gâu trông nhà cho bé!',
    explanation: '"Dog" là con chó!',
  },
  {
    prompt: 'Màu đỏ trong tiếng Anh là gì? ("Red")',
    englishSpeech: 'Red',
    colorSwatch: '#ef4444',
    options: ['Red', 'Green', 'Purple', 'White'],
    correctIndex: 0,
    hint: 'Màu của quả dâu tây và trái tim!',
    explanation: '"Red" là màu đỏ!',
  },
  {
    prompt: 'Màu xanh lá cây trong tiếng Anh là gì? ("Green")',
    englishSpeech: 'Green',
    colorSwatch: '#22c55e',
    options: ['Green', 'Yellow', 'Blue', 'Brown'],
    correctIndex: 0,
    hint: 'Màu của chiếc lá non trên cây!',
    explanation: '"Green" là màu xanh lá cây!',
  },
  {
    prompt: 'Màu tím trong tiếng Anh là gì? ("Purple")',
    englishSpeech: 'Purple',
    colorSwatch: '#a855f7',
    options: ['Purple', 'Orange', 'Pink', 'Red'],
    correctIndex: 0,
    hint: 'Màu của chùm nho chín mọng!',
    explanation: '"Purple" là màu tím!',
  },
  {
    prompt: 'Quả chuối trong tiếng Anh là gì? ("Banana")',
    englishSpeech: 'Banana',
    visualEmojis: ['🍌'],
    options: ['Banana', 'Apple', 'Strawberry', 'Watermelon'],
    correctIndex: 0,
    hint: 'Chú khỉ nhỏ rất thích ăn Banana!',
    explanation: '"Banana" là quả chuối!',
  },
  {
    prompt: 'Nghe từ "Elephant" và chọn con vật đúng:',
    englishSpeech: 'Elephant',
    options: ['Con voi 🐘', 'Con sư tử 🦁', 'Con cá heo 🐬', 'Con chim 🐦'],
    correctIndex: 0,
    hint: 'Bạn có chiếc vòi rất dài!',
    explanation: '"Elephant" là con voi!',
  },
  {
    prompt: 'Nghe từ "Duck" và chọn con vật đúng:',
    englishSpeech: 'Duck',
    options: ['Con vịt 🦆', 'Con mèo 🐱', 'Con gấu 🐻', 'Con rắn 🐍'],
    correctIndex: 0,
    hint: 'Bạn kêu quack quack biết bơi dưới ao!',
    explanation: '"Duck" là con vịt!',
  },
  {
    prompt: 'Nghe từ "Fish" và chọn hình đúng:',
    englishSpeech: 'Fish',
    options: ['Con cá 🐟', 'Con chim 🐦', 'Con thỏ 🐰', 'Con ong 🐝'],
    correctIndex: 0,
    hint: 'Bạn bơi lội tung tăng dưới nước!',
    explanation: '"Fish" là con cá!',
  },
  {
    prompt: 'Nghe từ "Bird" và chọn hình đúng:',
    englishSpeech: 'Bird',
    options: ['Con chim 🐦', 'Con chó 🐶', 'Con bò 🐮', 'Con ếch 🐸'],
    correctIndex: 0,
    hint: 'Bạn có đôi cánh bay cao trên bầu trời và hót líu lo!',
    explanation: '"Bird" là con chim!',
  },
  {
    prompt: 'Nghe từ "Sun" nghĩa là gì nhỉ?',
    englishSpeech: 'Sun',
    options: ['Mặt trời ☀️', 'Mặt trăng 🌙', 'Cơn mưa 🌧️', 'Ngôi sao ⭐'],
    correctIndex: 0,
    hint: 'Tỏa nắng ấm áp vào ban ngày!',
    explanation: '"Sun" là Mặt trời!',
  },
  {
    prompt: 'Nghe từ "Moon" nghĩa là gì nhỉ?',
    englishSpeech: 'Moon',
    options: ['Mặt trăng 🌙', 'Mặt trời ☀️', 'Cầu vồng 🌈', 'Đám mây ☁️'],
    correctIndex: 0,
    hint: 'Xuất hiện dịu dàng trên bầu trời buổi tối!',
    explanation: '"Moon" là Mặt trăng!',
  },
  {
    prompt: 'Nghe từ "Rainbow" và chọn hình đúng:',
    englishSpeech: 'Rainbow',
    options: ['Cầu vồng 🌈', 'Bông hoa 🌸', 'Quả bóng 🎈', 'Bánh kem 🎂'],
    correctIndex: 0,
    hint: 'Có 7 sắc màu rực rỡ sau cơn mưa!',
    explanation: '"Rainbow" là Cầu vồng!',
  },
  {
    prompt: 'Nghe từ "Cake" và chọn hình đúng:',
    englishSpeech: 'Cake',
    options: ['Bánh kem 🎂', 'Quả táo 🍎', 'Ly sữa 🥛', 'Que kem 🍦'],
    correctIndex: 0,
    hint: 'Happy Birthday có chiếc bánh thật ngon!',
    explanation: '"Cake" là Bánh kem!',
  },
  {
    prompt: 'Nghe từ "Mother" nghĩa là ai trong gia đình?',
    englishSpeech: 'Mother',
    visualEmojis: ['👩'],
    options: ['Mẹ', 'Bố', 'Anh trai', 'Ông nội'],
    correctIndex: 0,
    hint: 'Người luôn yêu thương và chăm sóc bé hằng ngày!',
    explanation: '"Mother" nghĩa là Mẹ!',
  },
  {
    prompt: 'Nghe từ "Father" nghĩa là ai trong gia đình?',
    englishSpeech: 'Father',
    visualEmojis: ['👨'],
    options: ['Bố', 'Mẹ', 'Em gái', 'Bà ngoại'],
    correctIndex: 0,
    hint: 'Bố hay cõng bé đi chơi đấy!',
    explanation: '"Father" nghĩa là Bố!',
  },
  {
    prompt: 'Số 3 trong tiếng Anh đọc là gì? ("Three")',
    englishSpeech: 'Three',
    visualEmojis: ['3️⃣'],
    options: ['Three', 'One', 'Four', 'Seven'],
    correctIndex: 0,
    hint: 'One, two, ...!',
    explanation: '"Three" là số 3!',
  },
  {
    prompt: 'Số 10 trong tiếng Anh đọc là gì? ("Ten")',
    englishSpeech: 'Ten',
    visualEmojis: ['🔟'],
    options: ['Ten', 'Six', 'Eight', 'Two'],
    correctIndex: 0,
    hint: 'Đếm đủ 10 ngón tay: ... nine, Ten!',
    explanation: '"Ten" là số 10!',
  },
  {
    prompt: 'Nghe từ "Book" và chọn đồ vật đúng:',
    englishSpeech: 'Book',
    options: ['Quyển sách 📖', 'Cái bút ✏️', 'Cái ghế 🪑', 'Chiếc mũ 🧢'],
    correctIndex: 0,
    hint: 'Bé mở ra đọc truyện cổ tích mỗi tối!',
    explanation: '"Book" là Quyển sách!',
  },
  {
    prompt: 'Nghe từ "Ice cream" và chọn món ngon đúng:',
    englishSpeech: 'Ice cream',
    options: ['Que kem 🍦', 'Bát cơm 🍚', 'Quả cam 🍊', 'Bánh mì 🍞'],
    correctIndex: 0,
    hint: 'Món ăn mát lạnh ngọt ngào ngày hè!',
    explanation: '"Ice cream" là Kem!',
  },
];

const LOGIC_GIRL_BANK: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  {
    prompt: 'Tìm hình tiếp theo theo quy luật: 🌸 ⭐ 🌸 ⭐ 🌸 ___',
    speechText: 'Con xem quy luật hoa, sao, hoa, sao, hoa... tiếp theo là hình gì nhé?',
    options: ['⭐ Ngôi sao', '🌸 Bông hoa', '🍎 Quả táo', '🦋 Con bướm'],
    correctIndex: 0,
    hint: 'Cứ 1 bông hoa rồi lại đến 1 ngôi sao đấy!',
    explanation: 'Quy luật xen kẽ 🌸 rồi ⭐ nên tiếp theo là ⭐ Ngôi sao!',
  },
  {
    prompt: 'Trong 4 hình sau, hình nào KHÁC LOẠI với các hình còn lại?',
    speechText: 'Trong 4 hình sau, hình nào khác loại với các hình còn lại?',
    visualEmojis: ['🍎', '🍌', '🍓', '🚗'],
    options: ['🚗 Ô tô', '🍎 Quả táo', '🍌 Quả chuối', '🍓 Quả dâu'],
    correctIndex: 0,
    hint: 'Có 3 thứ là trái cây ăn được, còn 1 thứ là xe cộ!',
    explanation: '🚗 Ô tô là phương tiện giao thông, còn lại đều là trái cây!',
  },
  {
    prompt: 'Buổi sáng thức dậy gặp ông bà, bố mẹ, bé ngoan nên nói gì?',
    speechText: 'Buổi sáng thức dậy gặp ông bà bố mẹ, bé ngoan nên nói gì?',
    visualEmojis: ['☀️', '👧'],
    options: ['Con chào ông bà, bố mẹ ạ!', 'Đi chơi thôi!', 'Không nói gì cả', 'Chúc ngủ ngon ạ!'],
    correctIndex: 0,
    hint: 'Bé ngoan luôn lễ phép chào hỏi người lớn vào buổi sáng!',
    explanation: 'Đúng rồi! "Con chào ông bà, bố mẹ ạ!" thật ngoan và lễ phép!',
  },
  {
    prompt: 'Con gì có cái vòi thật dài và đôi tai rất to?',
    speechText: 'Đố con biết con gì có cái vòi thật dài và đôi tai rất to?',
    options: ['Con voi 🐘', 'Con thỏ 🐰', 'Con cá 🐟', 'Con mèo 🐱'],
    correctIndex: 0,
    hint: 'Bạn ấy to lớn nhất trong rừng đấy!',
    explanation: 'Chính xác! Đó là chú voi 🐘 có chiếc vòi dài!',
  },
  {
    prompt: 'Tìm hình tiếp theo: 🐱 🐱 🐶 🐱 🐱 ___',
    speechText: 'Tìm hình tiếp theo: mèo, mèo, chó, mèo, mèo... tiếp theo là gì?',
    options: ['🐶 Con chó', '🐱 Con mèo', '🐰 Con thỏ', '🦋 Con bướm'],
    correctIndex: 0,
    hint: 'Cứ 2 bạn mèo rồi đến 1 bạn chó!',
    explanation: 'Quy luật là 2 mèo – 1 chó, nên tiếp theo là 🐶 Con chó!',
  },
  {
    prompt: 'Khi trời đang mưa to, bé cần mang theo đồ vật gì để không bị ướt?',
    speechText: 'Khi trời đang mưa to, bé cần mang theo đồ vật gì để không bị ướt?',
    visualEmojis: ['🌧️'],
    options: ['Cái ô (dù) ☂️', 'Kính râm 🕶️', 'Quả bóng ⚽', 'Đôi găng tay len 🧤'],
    correctIndex: 0,
    hint: 'Mở xòe trên đầu để che hạt mưa!',
    explanation: 'Chính xác! Mang theo Cái ô ☂️ hoặc áo mưa giúp bé không bị ướt.',
  },
  {
    prompt: 'Mùa nào trong năm có nhiều hoa đào, hoa mai nở và có Tết Nguyên Đán?',
    speechText: 'Mùa nào trong năm có hoa đào, hoa mai nở và có ngày Tết?',
    visualEmojis: ['🌸', '🧧'],
    options: ['Mùa Xuân', 'Mùa Hạ', 'Mùa Thu', 'Mùa Đông'],
    correctIndex: 0,
    hint: 'Mùa đầu tiên trong năm, ấm áp và trăm hoa đua nở!',
    explanation: 'Đúng rồi! Mùa Xuân có Tết và hoa đào, hoa mai nở rực rỡ!',
  },
  {
    prompt: 'Hình nào KHÁC LOẠI? 🐶 🐱 🐰 🪑',
    speechText: 'Trong các hình con chó, con mèo, con thỏ và cái ghế, hình nào khác loại?',
    visualEmojis: ['🐶', '🐱', '🐰', '🪑'],
    options: ['🪑 Cái ghế', '🐶 Con chó', '🐱 Con mèo', '🐰 Con thỏ'],
    correctIndex: 0,
    hint: 'Có 3 bạn động vật đáng yêu, còn 1 thứ là đồ dùng trong nhà!',
    explanation: '🪑 Cái ghế là đồ vật, còn lại là động vật!',
  },
  {
    prompt: 'Cầu vồng thường xuất hiện trên bầu trời vào lúc nào?',
    speechText: 'Cầu vồng thường xuất hiện trên bầu trời vào lúc nào?',
    visualEmojis: ['🌈'],
    options: ['Sau cơn mưa khi trời hửng nắng', 'Vào ban đêm tối om', 'Trong tủ lạnh', 'Dưới lòng đất'],
    correctIndex: 0,
    hint: 'Ánh nắng chiếu qua những giọt nước mưa nhỏ li ti tạo ra 7 sắc cầu vồng!',
    explanation: 'Tuyệt vời! Cầu vồng xuất hiện sau cơn mưa khi có nắng chiếu qua.',
  },
  {
    prompt: 'Trước khi ăn cơm, bé cần làm gì để giữ đôi tay sạch sẽ?',
    speechText: 'Trước khi ăn cơm, bé cần làm gì để giữ đôi tay sạch sẽ?',
    visualEmojis: ['🧼', '🍚'],
    options: ['Rửa tay sạch bằng xà phòng', 'Chơi đất cát thêm chút nữa', 'Đi ngủ luôn', 'Vẽ lên tay'],
    correctIndex: 0,
    hint: 'Để đánh bay hết vi khuẩn khỏi đôi tay nhé!',
    explanation: 'Đúng rồi! Rửa tay sạch bằng xà phòng trước khi ăn giúp bé luôn khỏe mạnh.',
  },
  {
    prompt: 'Đèn giao thông bật màu ĐỎ thì xe cộ và người đi đường phải làm gì?',
    speechText: 'Đèn giao thông bật màu đỏ thì xe cộ phải làm gì?',
    visualEmojis: ['🚦'],
    options: ['Dừng lại ngay', 'Chạy thật nhanh', 'Đi lùi lại', 'Nhắm mắt lại'],
    correctIndex: 0,
    hint: 'Đèn đỏ dừng lại, đèn xanh mới được đi nhé!',
    explanation: 'Chính xác! Đèn đỏ là tín hiệu phải dừng lại để đảm bảo an toàn.',
  },
  {
    prompt: 'Tìm hình tiếp theo theo quy luật: 🍓 🍌 🍇 🍓 🍌 ___',
    speechText: 'Quy luật dâu, chuối, nho, dâu, chuối... tiếp theo là quả gì?',
    options: ['🍇 Quả nho', '🍓 Quả dâu', '🍌 Quả chuối', '🍎 Quả táo'],
    correctIndex: 0,
    hint: 'Nhóm lặp lại gồm 3 quả: dâu → chuối → nho!',
    explanation: 'Sau chuối là 🍇 Quả nho! Bé tinh mắt quá!',
  },
  {
    prompt: 'Con vật nào có chiếc cổ rất dài để ăn lá trên cây cao?',
    speechText: 'Đố con con vật nào có chiếc cổ rất dài để ăn lá trên cây cao?',
    options: ['Hươu cao cổ 🦒', 'Con rùa 🐢', 'Con vịt 🦆', 'Con mèo 🐱'],
    correctIndex: 0,
    hint: 'Ngay tên bạn ấy đã có chữ "cao cổ" rồi đấy!',
    explanation: 'Đúng rồi! Đó là bạn Hươu cao cổ 🦒!',
  },
  {
    prompt: 'Sau khi chơi đồ chơi xong, bé ngoan nên làm gì?',
    speechText: 'Sau khi chơi đồ chơi xong, bé ngoan nên làm gì?',
    visualEmojis: ['🧸'],
    options: ['Cất gọn đồ chơi vào đúng chỗ', 'Vứt lung tung ra sàn nhà', 'Giấu dưới gầm giường', 'Để anh dọn hộ'],
    correctIndex: 0,
    hint: 'Giữ phòng gọn gàng để không bị vấp ngã và dễ tìm lần sau!',
    explanation: 'Tuyệt vời! Cất gọn đồ chơi giúp phòng luôn ngăn nắp và sạch đẹp.',
  },
  {
    prompt: 'Hình nào KHÁC LOẠI? 👗 👒 👟 🍉',
    speechText: 'Trong các hình váy, mũ, giày và dưa hấu, hình nào khác loại?',
    visualEmojis: ['👗', '👒', '👟', '🍉'],
    options: ['🍉 Quả dưa hấu', '👗 Chiếc váy', '👒 Chiếc mũ', '👟 Đôi giày'],
    correctIndex: 0,
    hint: 'Có 3 món là trang phục mặc lên người, còn 1 món là đồ ăn!',
    explanation: '🍉 Quả dưa hấu là trái cây, còn lại là quần áo phụ kiện!',
  },
  {
    prompt: 'Bé nên đánh răng ít nhất mấy lần mỗi ngày để răng luôn trắng khỏe?',
    speechText: 'Bé nên đánh răng ít nhất mấy lần mỗi ngày để răng không bị sâu?',
    visualEmojis: ['🪥', '😁'],
    options: ['2 lần (sáng thức dậy và tối trước khi ngủ)', 'Không cần đánh răng', 'Mỗi tuần 1 lần', 'Chỉ đánh khi đau răng'],
    correctIndex: 0,
    hint: 'Một lần vào buổi sáng và một lần vào buổi tối trước khi đi ngủ!',
    explanation: 'Chính xác! Đánh răng ngày 2 lần sáng – tối giúp bảo vệ răng khỏi sâu răng.',
  },
  {
    prompt: 'Con vật nào sống dưới nước và thở bằng mang?',
    speechText: 'Con vật nào sống dưới nước và bơi bằng vây?',
    options: ['Con cá 🐟', 'Con gà 🐔', 'Con khỉ 🐒', 'Con chó 🐶'],
    correctIndex: 0,
    hint: 'Bạn ấy bơi tung tăng trong bể cá hoặc đại dương!',
    explanation: 'Đúng rồi! Con cá 🐟 sống dưới nước và bơi bằng vây.',
  },
  {
    prompt: 'Mùa nào thời tiết lạnh nhất trong năm, bé cần mặc áo khoác ấm?',
    speechText: 'Mùa nào thời tiết lạnh nhất trong năm, bé cần mặc áo khoác ấm?',
    visualEmojis: ['🧣', '❄️'],
    options: ['Mùa Đông', 'Mùa Hạ', 'Mùa Xuân', 'Mùa Thu'],
    correctIndex: 0,
    hint: 'Mùa có gió lạnh, nhiều nơi có tuyết rơi!',
    explanation: 'Chính xác! Mùa Đông trời rất lạnh nên bé nhớ mặc đủ ấm nhé!',
  },
  {
    prompt: 'Khi nhận được quà từ ông bà hoặc bạn bè, bé nên nói gì?',
    speechText: 'Khi nhận được quà từ người khác, bé ngoan nên nói gì?',
    visualEmojis: ['🎁'],
    options: ['Con cảm ơn ạ!', 'Quà này bé quá!', 'Cho con thêm đi!', 'Không nói gì'],
    correctIndex: 0,
    hint: 'Lời nói phép lịch sự thể hiện lòng biết ơn!',
    explanation: 'Bé ngoan quá! Luôn nói "Con cảm ơn ạ!" bằng hai tay khi nhận quà.',
  },
  {
    prompt: 'Trong các bạn sau, bạn nào biết BAY trên bầu trời?',
    speechText: 'Trong các con vật sau, bạn nào biết bay trên bầu trời?',
    options: ['Con chim 🐦', 'Con rùa 🐢', 'Con cá 🐟', 'Con bò 🐮'],
    correctIndex: 0,
    hint: 'Bạn ấy có đôi cánh rất khỏe!',
    explanation: 'Đúng rồi! Con chim 🐦 có đôi cánh để bay trên bầu trời.',
  },
  {
    prompt: 'Tìm hình tiếp theo: 👑 💖 👑 💖 👑 ___',
    speechText: 'Xem quy luật vương miện, trái tim, vương miện, trái tim, vương miện... tiếp theo là gì?',
    options: ['💖 Trái tim', '👑 Vương miện', '⭐ Ngôi sao', '🎀 Chiếc nơ'],
    correctIndex: 0,
    hint: 'Xen kẽ từng đôi: vương miện rồi đến trái tim!',
    explanation: 'Chính xác! Tiếp theo là 💖 Trái tim!',
  },
  {
    prompt: 'Để cây hoa trong vườn luôn tươi tốt, bé cần giúp bố mẹ làm gì?',
    speechText: 'Để cây hoa trong vườn luôn tươi tốt, bé cần giúp bố mẹ làm gì?',
    visualEmojis: ['🌷', '💧'],
    options: ['Tưới nước đều đặn cho cây', 'Nhổ lá cây đi', 'Đổ nước ngọt có ga vào cây', 'Che kín không cho cây thấy nắng'],
    correctIndex: 0,
    hint: 'Cây xanh rất cần nước và ánh nắng mặt trời!',
    explanation: 'Đúng rồi! Tưới nước vừa đủ giúp cây hoa nở thật tươi đẹp.',
  },
  {
    prompt: 'Hình nào KHÁC LOẠI? ☀️ 🌙 ⭐ 🍰',
    speechText: 'Trong các hình mặt trời, mặt trăng, ngôi sao và bánh kem, hình nào khác loại?',
    visualEmojis: ['☀️', '🌙', '⭐', '🍰'],
    options: ['🍰 Bánh kem', '☀️ Mặt trời', '🌙 Mặt trăng', '⭐ Ngôi sao'],
    correctIndex: 0,
    hint: 'Có 3 hình ở trên bầu trời, còn 1 hình là món ăn!',
    explanation: '🍰 Bánh kem là đồ ăn, còn lại đều nằm trên bầu trời!',
  },
  {
    prompt: 'Con vật nào nhỏ bé nhưng rất chăm chỉ hút mật hoa làm mật ong ngọt?',
    speechText: 'Con vật nào nhỏ bé nhưng rất chăm chỉ đi hút mật hoa làm mật ngọt?',
    options: ['Con ong 🐝', 'Con mèo 🐱', 'Con voi 🐘', 'Con vịt 🦆'],
    correctIndex: 0,
    hint: 'Bạn ấy kêu vo ve và có áo sọc vàng đen!',
    explanation: 'Tuyệt vời! Đó là chú ong 🐝 chăm chỉ.',
  },
  {
    prompt: 'Khi lỡ làm rơi đồ của bạn, bé nên làm gì?',
    speechText: 'Khi lỡ làm rơi đồ của bạn, bé nên làm gì?',
    options: ['Nhặt lên giúp bạn và nói "Tớ xin lỗi"', 'Chạy đi chỗ khác', 'Đổ lỗi cho người khác', 'Cười thật to'],
    correctIndex: 0,
    hint: 'Bé dũng cảm luôn biết nhận lỗi và giúp đỡ bạn!',
    explanation: 'Rất ngoan! Nhặt lên và nói lời xin lỗi giúp bạn vui vẻ ngay.',
  },
  {
    prompt: 'Một tuần lễ có tất cả bao nhiêu ngày?',
    speechText: 'Một tuần lễ có tất cả bao nhiêu ngày nhỉ?',
    visualEmojis: ['📅'],
    options: ['7 ngày', '5 ngày', '10 ngày', '3 ngày'],
    correctIndex: 0,
    hint: 'Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy và Chủ Nhật!',
    explanation: 'Chính xác! Một tuần lễ có đúng 7 ngày.',
  },
  {
    prompt: 'Đồ dùng nào giúp bé vẽ và tô màu lên giấy?',
    speechText: 'Đồ dùng nào giúp bé vẽ và tô màu lên giấy?',
    options: ['Bút sáp màu 🖍️', 'Cái thìa 🥄', 'Cái lược 🪮', 'Đôi dép 🩴'],
    correctIndex: 0,
    hint: 'Có rất nhiều màu xanh, đỏ, tím, vàng trong hộp!',
    explanation: 'Đúng rồi! Bút sáp màu 🖍️ dùng để vẽ và tô màu.',
  },
  {
    prompt: 'Buổi tối trước khi đi ngủ, bé nên làm gì để có giấc ngủ ngon?',
    speechText: 'Buổi tối trước khi đi ngủ, bé nên làm gì?',
    visualEmojis: ['🌙', '🛏️'],
    options: ['Đánh răng, nghe kể chuyện và đi ngủ đúng giờ', 'Chơi game đến khuya', 'Ăn thật nhiều kẹo ngọt', 'Chạy nhảy ầm ĩ'],
    correctIndex: 0,
    hint: 'Ngủ sớm giúp bé nhanh cao lớn và thông minh hơn!',
    explanation: 'Chính xác! Đánh răng sạch và ngủ đúng giờ rất tốt cho sức khỏe của bé.',
  },
  {
    prompt: 'Con vật nào có chiếc mai cứng trên lưng và đi rất chậm?',
    speechText: 'Con vật nào có chiếc mai cứng trên lưng và bò rất chậm?',
    options: ['Con rùa 🐢', 'Con thỏ 🐰', 'Con báo 🐆', 'Con chim 🐦'],
    correctIndex: 0,
    hint: 'Trong truyện "Thỏ và Rùa", bạn ấy đi chậm nhưng kiên trì nên về đích trước!',
    explanation: 'Đúng rồi! Đó là bạn Rùa 🐢 kiên trì.',
  },
  {
    prompt: 'Loại thức uống nào tốt nhất cho cơ thể bé mỗi ngày?',
    speechText: 'Loại thức uống nào tốt nhất cho cơ thể bé mỗi ngày?',
    visualEmojis: ['💧'],
    options: ['Nước lọc sạch và sữa tươi', 'Chỉ uống nước ngọt có ga', 'Uống cà phê', 'Không cần uống nước'],
    correctIndex: 0,
    hint: 'Nước lọc trong mát giúp cơ thể khỏe mạnh mỗi ngày!',
    explanation: 'Giỏi lắm! Uống đủ nước lọc sạch và sữa tươi giúp bé luôn khỏe khoắn.',
  },
];

function shuffleQuestionOptions(q: QuizQuestion): QuizQuestion {
  const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
  const mixed = shuffle(indexed);
  return {
    ...q,
    options: mixed.map((m) => m.text),
    correctIndex: mixed.findIndex((m) => m.isCorrect),
  };
}

export function getGirlQuestions(subject: SubjectId, count = 20): QuizQuestion[] {
  const safeCount = Math.max(5, Math.min(30, count));
  if (subject === 'math') {
    return generateMathGirl(safeCount);
  }
  const source =
    subject === 'vietnamese'
      ? VIETNAMESE_GIRL_BANK
      : subject === 'english'
      ? ENGLISH_GIRL_BANK
      : LOGIC_GIRL_BANK;

  return shuffle(source)
    .slice(0, Math.min(safeCount, source.length))
    .map((item, idx) =>
      shuffleQuestionOptions({
        ...item,
        id: `g-${subject}-${Date.now()}-${idx}`,
        subject,
      })
    );
}
