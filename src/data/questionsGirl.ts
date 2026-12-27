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

function makeNumberOptions(answer: number, min = 0, max = 20): { options: string[]; correctIndex: number } {
  const set = new Set<number>([answer]);
  while (set.size < 4) {
    const delta = randInt(-4, 4);
    const candidate = answer + delta;
    if (candidate >= min && candidate <= max && candidate !== answer) {
      set.add(candidate);
    } else {
      set.add(randInt(min, max));
    }
  }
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
];

function generateMathGirl(count: number): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const kind = i % 5;
    if (kind === 0) {
      // Visual counting
      const item = COUNT_ITEMS[randInt(0, COUNT_ITEMS.length - 1)];
      const n = randInt(4, 12);
      const { options, correctIndex } = makeNumberOptions(n, 1, 15);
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
      // Visual addition within 12
      const item = COUNT_ITEMS[randInt(0, COUNT_ITEMS.length - 1)];
      const a = randInt(2, 7);
      const b = randInt(1, 6);
      const ans = a + b;
      const { options, correctIndex } = makeNumberOptions(ans, 2, 16);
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
      // Subtraction within 15
      const a = randInt(6, 15);
      const b = randInt(1, a - 1);
      const ans = a - b;
      const { options, correctIndex } = makeNumberOptions(ans, 0, 15);
      questions.push({
        id: `g-math-sub-${Date.now()}-${i}`,
        subject: 'math',
        prompt: `Tính phép trừ: ${a} − ${b} = ?`,
        speechText: `${a} trừ ${b} bằng mấy nào?`,
        options,
        correctIndex,
        hint: `Con có ${a} ngón tay hoặc que tính, bớt đi ${b} thì còn mấy?`,
        explanation: `${a} − ${b} = ${ans}. Chính xác rồi!`,
      });
    } else if (kind === 3) {
      // Compare numbers or shapes
      if (Math.random() < 0.5) {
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
      } else {
        const shapes: Array<{ key: 'circle' | 'square' | 'triangle' | 'rectangle'; name: string }> = [
          { key: 'circle', name: 'Hình tròn' },
          { key: 'square', name: 'Hình vuông' },
          { key: 'triangle', name: 'Hình tam giác' },
          { key: 'rectangle', name: 'Hình chữ nhật' },
        ];
        const target = shapes[randInt(0, shapes.length - 1)];
        const opts = shuffle(shapes.map((s) => s.name));
        questions.push({
          id: `g-math-shp-${Date.now()}-${i}`,
          subject: 'math',
          prompt: 'Đây là hình gì nhỉ?',
          speechText: 'Con nhìn xem đây là hình gì nhé?',
          shapeVisual: target.key,
          options: opts,
          correctIndex: opts.indexOf(target.name),
          hint: 'Con đếm xem hình có mấy cạnh hoặc có tròn xoe không nhé!',
          explanation: `Đúng rồi, đây là ${target.name}!`,
        });
      }
    } else {
      // Whole hour clock
      const hr = randInt(1, 12);
      const { options, correctIndex } = makeNumberOptions(hr, 1, 12);
      const labelOpts = options.map((h) => `${h} giờ`);
      questions.push({
        id: `g-math-clk-${Date.now()}-${i}`,
        subject: 'math',
        prompt: 'Đồng hồ đang chỉ mấy giờ đúng?',
        speechText: 'Con nhìn đồng hồ xem đang là mấy giờ đúng nào?',
        clockTime: { hours: hr, minutes: 0 },
        options: labelOpts,
        correctIndex,
        hint: 'Kim dài chỉ số 12 là giờ đúng, con xem kim ngắn chỉ số mấy nhé!',
        explanation: `Kim ngắn chỉ số ${hr}, kim dài chỉ số 12 nên là ${hr} giờ đúng!`,
      });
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

export function getGirlQuestions(subject: SubjectId, count = 6): QuizQuestion[] {
  if (subject === 'math') {
    return generateMathGirl(count);
  }
  const source =
    subject === 'vietnamese'
      ? VIETNAMESE_GIRL_BANK
      : subject === 'english'
      ? ENGLISH_GIRL_BANK
      : LOGIC_GIRL_BANK;

  return shuffle(source)
    .slice(0, count)
    .map((item, idx) =>
      shuffleQuestionOptions({
        ...item,
        id: `g-${subject}-${Date.now()}-${idx}`,
        subject,
      })
    );
}
