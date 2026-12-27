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

function makeNumericOptions(answer: number, spread = 8, min = 0): { options: string[]; correctIndex: number } {
  const set = new Set<number>([answer]);
  let attempts = 0;
  while (set.size < 4 && attempts < 40) {
    attempts++;
    const delta = randInt(-spread, spread);
    const val = answer + delta;
    if (val >= min && val !== answer) {
      set.add(val);
    }
  }
  while (set.size < 4) {
    set.add(answer + set.size + 1);
  }
  const opts = shuffle(Array.from(set)).map(String);
  return { options: opts, correctIndex: opts.indexOf(String(answer)) };
}

function generateMathBoy(count: number): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const kind = i % 6;
    if (kind === 0) {
      // Multiplication table 3..9
      const a = randInt(3, 9);
      const b = randInt(3, 9);
      const ans = a * b;
      const { options, correctIndex } = makeNumericOptions(ans, 9, 6);
      questions.push({
        id: `b-math-mul-${Date.now()}-${i}`,
        subject: 'math',
        prompt: `Tính nhẩm nhanh bảng nhân: ${a} × ${b} = ?`,
        options,
        correctIndex,
        hint: `Nhớ lại bảng nhân ${a}: ${a} × ${b - 1} = ${a * (b - 1)}, cộng thêm ${a} nữa!`,
        explanation: `${a} × ${b} = ${ans}. Phản xạ siêu nhanh!`,
      });
    } else if (kind === 1) {
      // Division table
      const divisor = randInt(3, 9);
      const quotient = randInt(3, 9);
      const dividend = divisor * quotient;
      const { options, correctIndex } = makeNumericOptions(quotient, 4, 1);
      questions.push({
        id: `b-math-div-${Date.now()}-${i}`,
        subject: 'math',
        prompt: `Tính phép chia: ${dividend} : ${divisor} = ?`,
        options,
        correctIndex,
        hint: `Hỏi ngược lại: ${divisor} nhân mấy thì bằng ${dividend}?`,
        explanation: `Vì ${divisor} × ${quotient} = ${dividend} nên ${dividend} : ${divisor} = ${quotient}!`,
      });
    } else if (kind === 2) {
      // Solve for x
      const mode = randInt(0, 2);
      if (mode === 0) {
        const x = randInt(4, 9);
        const factor = randInt(3, 8);
        const prod = x * factor;
        const { options, correctIndex } = makeNumericOptions(x, 4, 1);
        questions.push({
          id: `b-math-x1-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Tìm x biết: x × ${factor} = ${prod}`,
          options: options.map((o) => `x = ${o}`),
          correctIndex,
          hint: 'Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số đã biết!',
          explanation: `x = ${prod} : ${factor} = ${x}. Chuẩn xác!`,
        });
      } else if (mode === 1) {
        const x = randInt(120, 480);
        const b = randInt(110, 350);
        const total = x + b;
        const { options, correctIndex } = makeNumericOptions(x, 30, 10);
        questions.push({
          id: `b-math-x2-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Tìm x biết: x + ${b} = ${total}`,
          options: options.map((o) => `x = ${o}`),
          correctIndex,
          hint: 'Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết!',
          explanation: `x = ${total} − ${b} = ${x}. Xuất sắc!`,
        });
      } else {
        const sub = randInt(150, 340);
        const rem = randInt(120, 420);
        const x = sub + rem;
        const { options, correctIndex } = makeNumericOptions(x, 40, 100);
        questions.push({
          id: `b-math-x3-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Tìm x biết: x − ${sub} = ${rem}`,
          options: options.map((o) => `x = ${o}`),
          correctIndex,
          hint: 'Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ!',
          explanation: `x = ${rem} + ${sub} = ${x}. Chính xác!`,
        });
      }
    } else if (kind === 3) {
      // Perimeter or Area of rectangle / square
      const isSquare = Math.random() < 0.5;
      if (isSquare) {
        const side = randInt(4, 9);
        const askArea = Math.random() < 0.5;
        const ans = askArea ? side * side : side * 4;
        const unit = askArea ? 'cm²' : 'cm';
        const { options, correctIndex } = makeNumericOptions(ans, 10, 8);
        questions.push({
          id: `b-math-sq-${Date.now()}-${i}`,
          subject: 'math',
          prompt: askArea
            ? `Một khối vuông Minecraft có cạnh ${side} cm. Diện tích một mặt của khối đó là bao nhiêu?`
            : `Một căn cứ hình vuông có cạnh dài ${side} cm. Chu vi căn cứ đó là bao nhiêu?`,
          shapeVisual: 'square',
          options: options.map((o) => `${o} ${unit}`),
          correctIndex,
          hint: askArea
            ? 'Diện tích hình vuông = cạnh × cạnh!'
            : 'Chu vi hình vuông = cạnh × 4!',
          explanation: askArea
            ? `Diện tích = ${side} × ${side} = ${ans} cm².`
            : `Chu vi = ${side} × 4 = ${ans} cm.`,
        });
      } else {
        const w = randInt(3, 7);
        const l = w + randInt(2, 6);
        const ans = (l + w) * 2;
        const { options, correctIndex } = makeNumericOptions(ans, 8, 10);
        questions.push({
          id: `b-math-rect-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Sân đáp tàu vũ trụ hình chữ nhật dài ${l} m, rộng ${w} m. Chu vi sân đáp là bao nhiêu?`,
          shapeVisual: 'rectangle',
          options: options.map((o) => `${o} m`),
          correctIndex,
          hint: 'Chu vi hình chữ nhật = (chiều dài + chiều rộng) × 2!',
          explanation: `Chu vi = (${l} + ${w}) × 2 = ${ans} m.`,
        });
      }
    } else if (kind === 4) {
      // Grade 3 word problem (Minecraft / Space flavored)
      const crates = randInt(4, 8);
      const perCrate = randInt(6, 9);
      const extra = randInt(5, 18);
      const ans = crates * perCrate + extra;
      const { options, correctIndex } = makeNumericOptions(ans, 12, 10);
      questions.push({
        id: `b-math-word-${Date.now()}-${i}`,
        subject: 'math',
        prompt: `Chỉ huy nhặt được ${crates} rương kim cương, mỗi rương có ${perCrate} viên, và tìm thêm ${extra} viên rời ngoài hang. Hỏi có tất cả bao nhiêu viên kim cương?`,
        options: options.map((o) => `${o} viên`),
        correctIndex,
        hint: `Tính số viên trong ${crates} rương trước (${crates} × ${perCrate}), rồi cộng thêm ${extra}!`,
        explanation: `${crates} × ${perCrate} + ${extra} = ${crates * perCrate} + ${extra} = ${ans} viên kim cương!`,
      });
    } else {
      // Exact minute clock (multiples of 5)
      const hr = randInt(1, 11);
      const min = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50][randInt(0, 9)];
      const formatTime = (h: number, m: number) => `${h} giờ ${m} phút`;
      const correct = formatTime(hr, min);
      const set = new Set<string>([correct]);
      while (set.size < 4) {
        const fakeM = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55][randInt(0, 10)];
        const fakeH = Math.random() < 0.4 ? (hr % 12) + 1 : hr;
        set.add(formatTime(fakeH, fakeM));
      }
      const opts = shuffle(Array.from(set));
      questions.push({
        id: `b-math-clk-${Date.now()}-${i}`,
        subject: 'math',
        prompt: 'Đồng hồ trên trạm vũ trụ đang chỉ mấy giờ mấy phút?',
        clockTime: { hours: hr, minutes: min },
        options: opts,
        correctIndex: opts.indexOf(correct),
        hint: 'Mỗi số trên đồng hồ ứng với 5 phút (kim dài chỉ số 3 là 15 phút, số 6 là 30 phút)!',
        explanation: `Kim ngắn qua số ${hr}, kim dài chỉ ${min} phút → ${correct}!`,
      });
    }
  }
  return questions;
}

const VIETNAMESE_BOY_BANK: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  {
    prompt: 'Chọn từ viết ĐÚNG chính tả (l/n):',
    options: ['Lung linh', 'Nung linh', 'Lung ninh', 'Nung ninh'],
    correctIndex: 0,
    hint: 'Những ngôi sao tỏa sáng "lung linh" trên bầu trời!',
    explanation: '"Lung linh" cả hai tiếng đều bắt đầu bằng chữ l.',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG chính tả (ch/tr):',
    options: ['Trái đất', 'Chái đất', 'Chái đứt', 'Trái đứt'],
    correctIndex: 0,
    hint: 'Hành tinh xanh của chúng ta viết với âm đầu "tr"!',
    explanation: 'Đúng rồi! "Trái đất" viết bằng tr.',
  },
  {
    prompt: 'Từ nào sau đây là từ chỉ HOẠT ĐỘNG?',
    options: ['Khám phá', 'Tàu vũ trụ', 'Xanh biếc', 'Ngôi sao'],
    correctIndex: 0,
    hint: 'Từ chỉ hoạt động là từ nói về việc mình làm được.',
    explanation: '"Khám phá" là từ chỉ hoạt động; "Tàu vũ trụ", "Ngôi sao" là sự vật; "Xanh biếc" là đặc điểm.',
  },
  {
    prompt: 'Trong câu "Mặt trăng tròn như chiếc đĩa bạc", hai sự vật nào được so sánh với nhau?',
    options: ['Mặt trăng và chiếc đĩa bạc', 'Mặt trăng và bầu trời', 'Chiếc đĩa và ngôi sao', 'Bầu trời và ánh bạc'],
    correctIndex: 0,
    hint: 'Nhìn hai vế đứng trước và sau từ so sánh "như"!',
    explanation: 'Tác giả so sánh "Mặt trăng" với "chiếc đĩa bạc" qua từ so sánh "như".',
  },
  {
    prompt: 'Điền tiếng đúng chính tả (s/x): "Bầu trời đầy ___ao lấp lánh"',
    options: ['sao', 'xao', 'sâu', 'xâu'],
    correctIndex: 0,
    hint: 'Ngôi sao trên trời viết bằng chữ s (sờ nặng).',
    explanation: '"Ngôi sao" viết là "sao" (s)!',
  },
  {
    prompt: 'Từ nào sau đây là từ chỉ ĐẶC ĐIỂM?',
    options: ['Dũng cảm', 'Siêu nhân', 'Tên lửa', 'Xây dựng'],
    correctIndex: 0,
    hint: 'Từ chỉ đặc điểm trả lời cho câu hỏi "Như thế nào?"',
    explanation: '"Dũng cảm" chỉ tính cách/đặc điểm của siêu nhân!',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG dấu hỏi / ngã:',
    options: ['Kỹ sư vũ trụ', 'Kỷ sư vũ trụ', 'Kỹ sư vủ trụ', 'Kỷ sư vủ trụ'],
    correctIndex: 0,
    hint: 'Cả "kỹ sư" và "vũ trụ" đều dùng dấu ngã!',
    explanation: 'Chính xác! "Kỹ sư vũ trụ" viết với dấu ngã ở cả "kỹ" và "vũ".',
  },
  {
    prompt: 'Hoàn thành câu tục ngữ quen thuộc: "Có công mài sắt, có ngày nên ___"',
    options: ['kim', 'kiếm', 'vàng', 'sao'],
    correctIndex: 0,
    hint: 'Kiên trì rèn luyện thì thỏi sắt to cũng mài thành vật nhỏ sắc bén!',
    explanation: '"Có công mài sắt, có ngày nên kim" khuyên chúng ta kiên trì học tập!',
  },
  {
    prompt: 'Bộ phận trả lời cho câu hỏi "Làm gì?" trong câu "Siêu nhân đang bảo vệ Trái Đất" là:',
    options: ['đang bảo vệ Trái Đất', 'Siêu nhân', 'Trái Đất', 'Siêu nhân đang'],
    correctIndex: 0,
    hint: 'Siêu nhân làm gì? Hãy chọn cả cụm hành động nhé!',
    explanation: 'Bộ phận trả lời câu hỏi "Làm gì?" là "đang bảo vệ Trái Đất".',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG chính tả (r/d/gi):',
    options: ['Giải cứu thế giới', 'Dải cứu thế giới', 'Rải cứu thế giới', 'Giải cứu thế dới'],
    correctIndex: 0,
    hint: 'Cả "giải cứu" và "thế giới" đều bắt đầu bằng "gi"!',
    explanation: 'Tuyệt vời! "Giải cứu thế giới" đều viết bằng âm đầu "gi".',
  },
  {
    prompt: 'Tìm từ CÙNG NGHĨA với từ "gan dạ":',
    options: ['Dũng cảm', 'Nhút nhát', 'Lười biếng', 'Chậm chạp'],
    correctIndex: 0,
    hint: 'Một phẩm chất đáng quý của các anh hùng!',
    explanation: '"Gan dạ" đồng nghĩa với "dũng cảm"!',
  },
];

const ENGLISH_BOY_BANK: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  {
    prompt: 'Từ tiếng Anh "Planet" có nghĩa là gì?',
    englishSpeech: 'Planet',
    visualEmojis: ['🪐'],
    options: ['Hành tinh', 'Phi hành gia', 'Tên lửa', 'Thiên thạch'],
    correctIndex: 0,
    hint: 'Trái Đất, Sao Hỏa, Sao Thổ đều gọi là Planet!',
    explanation: '"Planet" nghĩa là Hành tinh!',
  },
  {
    prompt: 'Điền từ đúng vào chỗ trống: "He ___ a brave superhero."',
    englishSpeech: 'He is a brave superhero.',
    options: ['is', 'am', 'are', 'be'],
    correctIndex: 0,
    hint: 'Đi với chủ ngữ số ít "He / She / It" ta dùng động từ to-be nào?',
    explanation: 'Với "He", ta dùng "is" → "He is a brave superhero."',
  },
  {
    prompt: 'Nghe và chọn đúng nghĩa của từ "Astronaut":',
    englishSpeech: 'Astronaut',
    visualEmojis: ['👨‍🚀'],
    options: ['Phi hành gia', 'Phi công', 'Kỹ sư xây dựng', 'Cầu thủ bóng đá'],
    correctIndex: 0,
    hint: 'Người bay vào không gian trên tàu vũ trụ!',
    explanation: '"Astronaut" nghĩa là Phi hành gia!',
  },
  {
    prompt: 'Từ tiếng Anh của "Tên lửa" là gì?',
    englishSpeech: 'Rocket',
    visualEmojis: ['🚀'],
    options: ['Rocket', 'Robot', 'Castle', 'Bicycle'],
    correctIndex: 0,
    hint: 'Phát âm bắt đầu bằng chữ R — phóng vút lên vũ trụ!',
    explanation: '"Rocket" là tên lửa!',
  },
  {
    prompt: 'Điền từ đúng: "I ___ build a big diamond house!"',
    englishSpeech: 'I can build a big diamond house!',
    options: ['can', 'am', 'is', 'does'],
    correctIndex: 0,
    hint: '"Tôi có thể xây một ngôi nhà kim cương lớn!"',
    explanation: '"can" + động từ nguyên mẫu ("build") nghĩa là "có thể làm gì".',
  },
  {
    prompt: 'Chọn câu sắp xếp ĐÚNG: [playing / like / I / football]',
    englishSpeech: 'I like playing football.',
    options: [
      'I like playing football.',
      'I football like playing.',
      'Playing I like football.',
      'Like I playing football.',
    ],
    correctIndex: 0,
    hint: 'Cấu trúc: Chủ ngữ (I) + like + V-ing + môn thể thao!',
    explanation: '"I like playing football." (Tớ thích chơi bóng đá.)',
  },
  {
    prompt: 'Nghe từ "Diamond" và chọn nghĩa đúng:',
    englishSpeech: 'Diamond',
    visualEmojis: ['💎'],
    options: ['Kim cương', 'Vàng ròng', 'Khối đá', 'Than đá'],
    correctIndex: 0,
    hint: 'Kho báu quý hiếm màu xanh ngọc trong Minecraft!',
    explanation: '"Diamond" nghĩa là Kim cương!',
  },
  {
    prompt: 'Điền từ đúng: "They ___ exploring Mars today."',
    englishSpeech: 'They are exploring Mars today.',
    options: ['are', 'is', 'am', 'has'],
    correctIndex: 0,
    hint: '"They" là số nhiều nên đi với "are"!',
    explanation: '"They are exploring Mars today." (Họ đang khám phá Sao Hỏa hôm nay.)',
  },
  {
    prompt: 'Hành tinh "Mars" là sao nào trong Hệ Mặt Trời?',
    englishSpeech: 'Mars',
    options: ['Sao Hỏa (hành tinh đỏ)', 'Sao Thổ', 'Trái Đất', 'Mặt Trăng'],
    correctIndex: 0,
    hint: 'Hành tinh có bề mặt đất đá màu đỏ rực!',
    explanation: '"Mars" là Sao Hỏa!',
  },
  {
    prompt: 'Câu hỏi "What is the weather like?" hỏi về điều gì?',
    englishSpeech: 'What is the weather like?',
    options: ['Thời tiết hôm nay thế nào?', 'Bạn bao nhiêu tuổi?', 'Bạn thích môn học nào?', 'Mấy giờ rồi?'],
    correctIndex: 0,
    hint: '"Weather" là thời tiết (sunny, rainy, windy)!',
    explanation: '"What is the weather like?" dùng để hỏi về thời tiết!',
  },
];

const LOGIC_BOY_BANK: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  {
    prompt: 'Tìm số tiếp theo trong dãy số bí mật: 3, 6, 12, 24, ___',
    options: ['48', '30', '36', '42'],
    correctIndex: 0,
    hint: 'Mỗi số đứng sau gấp ĐÔI số đứng trước nó!',
    explanation: 'Quy luật nhân 2: 24 × 2 = 48. Trí tuệ siêu việt!',
  },
  {
    prompt: 'Hành tinh nào LỚN NHẤT trong Hệ Mặt Trời của chúng ta?',
    visualEmojis: ['🪐'],
    options: ['Sao Mộc (Jupiter)', 'Trái Đất (Earth)', 'Sao Hỏa (Mars)', 'Sao Thủy (Mercury)'],
    correctIndex: 0,
    hint: 'Hành tinh khí khổng lồ có Vết Đỏ Lớn nổi tiếng!',
    explanation: 'Sao Mộc (Jupiter) là hành tinh lớn nhất Hệ Mặt Trời, to gấp hơn 1.300 lần Trái Đất về thể tích!',
  },
  {
    prompt: 'Hành tinh nào nổi tiếng với hệ thống vành đai băng và đá tuyệt đẹp quanh mình?',
    visualEmojis: ['🪐'],
    options: ['Sao Thổ (Saturn)', 'Sao Kim (Venus)', 'Sao Thủy (Mercury)', 'Sao Hỏa (Mars)'],
    correctIndex: 0,
    hint: 'Biểu tượng hành tinh có chiếc vòng tròn bao quanh đấy!',
    explanation: 'Đúng rồi! Sao Thổ (Saturn) nổi tiếng nhất với vành đai rực rỡ.',
  },
  {
    prompt: 'Tìm số tiếp theo trong dãy: 5, 10, 16, 23, 31, ___',
    options: ['40', '38', '39', '42'],
    correctIndex: 0,
    hint: 'Xem khoảng cách giữa hai số liên tiếp: +5, +6, +7, +8, tiếp theo cộng mấy?',
    explanation: 'Khoảng cách tăng dần (+5, +6, +7, +8, +9) nên 31 + 9 = 40!',
  },
  {
    prompt: 'Trái Đất quay một vòng quanh Mặt Trời mất khoảng bao lâu?',
    visualEmojis: ['🌍', '☀️'],
    options: ['1 năm (365 ngày)', '1 ngày (24 giờ)', '1 tuần (7 ngày)', '1 tháng (30 ngày)'],
    correctIndex: 0,
    hint: 'Tự quay quanh trục là 1 ngày, còn đi hết 1 vòng lớn quanh Mặt Trời là...?',
    explanation: 'Trái Đất quay quanh Mặt Trời hết khoảng 365 ngày (1 năm)!',
  },
  {
    prompt: 'Trong tự nhiên, cây xanh cần gì từ ánh nắng Mặt Trời để tự tạo thức ăn (quang hợp)?',
    visualEmojis: ['🌿', '☀️'],
    options: ['Ánh sáng, nước và khí cacbonic', 'Chỉ cần cát và đá', 'Chỉ cần bóng tối', 'Chỉ cần tiếng nhạc'],
    correctIndex: 0,
    hint: 'Lá cây màu xanh hấp thụ ánh sáng Mặt Trời cùng nước và khí CO₂!',
    explanation: 'Cây xanh dùng ánh sáng, nước và khí cacbonic để quang hợp và nhả ra khí ô-xi cho chúng ta thở!',
  },
  {
    prompt: 'Một đội siêu nhân có 5 người. Mỗi người bắt tay với tất cả những người còn lại đúng 1 lần. Hỏi có tất cả bao nhiêu cái bắt tay?',
    options: ['10 cái', '5 cái', '20 cái', '15 cái'],
    correctIndex: 0,
    hint: 'Người thứ 1 bắt 4 cái, người thứ 2 bắt thêm 3 cái, rồi +2, +1!',
    explanation: '4 + 3 + 2 + 1 = 10 cái bắt tay. Đỉnh cao tư duy!',
  },
  {
    prompt: 'Vật thể nào là vệ tinh tự nhiên duy nhất quay quanh Trái Đất?',
    visualEmojis: ['🌙', '🌍'],
    options: ['Mặt Trăng', 'Sao Hỏa', 'Sao Chổi', 'Trạm Vũ Trụ ISS'],
    correctIndex: 0,
    hint: 'Buổi tối chúng ta thường ngắm thấy tròn vằng vặc hoặc hình lưỡi liềm!',
    explanation: 'Mặt Trăng là vệ tinh tự nhiên duy nhất của Trái Đất.',
  },
  {
    prompt: 'Trong cơ thể người, cơ quan nào đóng vai trò như "bộ máy bơm" đưa máu đi khắp cơ thể?',
    visualEmojis: ['❤️'],
    options: ['Trái tim', 'Dạ dày', 'Đôi tai', 'Bàn tay'],
    correctIndex: 0,
    hint: 'Nằm ở ngực trái và đập thình thịch mỗi giây!',
    explanation: 'Trái tim co bóp liên tục để bơm máu nuôi toàn bộ cơ thể.',
  },
  {
    prompt: 'Tìm số còn thiếu: 100, 91, 82, 73, ___',
    options: ['64', '65', '63', '62'],
    correctIndex: 0,
    hint: 'Mỗi bước giảm đi đúng 9 đơn vị!',
    explanation: '73 − 9 = 64. Quá chuẩn!',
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

export function getBoyQuestions(subject: SubjectId, count = 6): QuizQuestion[] {
  if (subject === 'math') {
    return generateMathBoy(count);
  }
  const source =
    subject === 'vietnamese'
      ? VIETNAMESE_BOY_BANK
      : subject === 'english'
      ? ENGLISH_BOY_BANK
      : LOGIC_BOY_BANK;

  return shuffle(source)
    .slice(0, count)
    .map((item, idx) =>
      shuffleQuestionOptions({
        ...item,
        id: `b-${subject}-${Date.now()}-${idx}`,
        subject,
      })
    );
}
