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
  while (set.size < 4 && attempts < 50) {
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
    const kind = i % 9;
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
      // Solve for x (+, -, *, :)
      const mode = randInt(0, 3);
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
      } else if (mode === 2) {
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
      } else {
        const d = randInt(3, 8);
        const q = randInt(5, 12);
        const x = d * q;
        const { options, correctIndex } = makeNumericOptions(x, 12, 10);
        questions.push({
          id: `b-math-x4-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Tìm x biết: x : ${d} = ${q}`,
          options: options.map((o) => `x = ${o}`),
          correctIndex,
          hint: 'Muốn tìm số bị chia, ta lấy thương nhân với số chia!',
          explanation: `x = ${q} × ${d} = ${x}. Rất tốt!`,
        });
      }
    } else if (kind === 3) {
      // Order of operations (biểu thức lớp 3)
      const a = randInt(12, 45);
      const b = randInt(3, 8);
      const c = randInt(3, 8);
      const ans = a + b * c;
      const { options, correctIndex } = makeNumericOptions(ans, 14, 10);
      questions.push({
        id: `b-math-expr-${Date.now()}-${i}`,
        subject: 'math',
        prompt: `Tính giá trị biểu thức: ${a} + ${b} × ${c} = ?`,
        options,
        correctIndex,
        hint: 'Quy tắc vàng: Thực hiện phép NHÂN trước, rồi mới CỘNG sau nhé!',
        explanation: `${a} + (${b} × ${c}) = ${a} + ${b * c} = ${ans}!`,
      });
    } else if (kind === 4) {
      // 3-4 digit addition or subtraction within 10,000
      const isAdd = Math.random() < 0.5;
      if (isAdd) {
        const a = randInt(1100, 4800);
        const b = randInt(1100, 4200);
        const ans = a + b;
        const { options, correctIndex } = makeNumericOptions(ans, 120, 1000);
        questions.push({
          id: `b-math-add4-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Tính tổng: ${a} + ${b} = ?`,
          options,
          correctIndex,
          hint: 'Đặt tính thẳng hàng đơn vị, chục, trăm, nghìn rồi cộng từ phải sang trái!',
          explanation: `${a} + ${b} = ${ans}. Quá chuẩn!`,
        });
      } else {
        const a = randInt(3500, 8900);
        const b = randInt(1100, 3200);
        const ans = a - b;
        const { options, correctIndex } = makeNumericOptions(ans, 120, 100);
        questions.push({
          id: `b-math-sub4-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Tính hiệu: ${a} − ${b} = ?`,
          options,
          correctIndex,
          hint: 'Trừ lần lượt từ hàng đơn vị sang hàng nghìn, nhớ mượn nếu cần!',
          explanation: `${a} − ${b} = ${ans}. Tuyệt vời!`,
        });
      }
    } else if (kind === 5) {
      // Unit conversion (m/cm, kg/g, hours/minutes)
      const uType = randInt(0, 2);
      if (uType === 0) {
        const m = randInt(2, 9);
        const cm = randInt(5, 85);
        const ans = m * 100 + cm;
        const { options, correctIndex } = makeNumericOptions(ans, 30, 100);
        questions.push({
          id: `b-math-u1-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Đổi đơn vị đo: ${m} m ${cm} cm = ___ cm`,
          options: options.map((o) => `${o} cm`),
          correctIndex,
          hint: 'Nhớ rằng 1 m = 100 cm!',
          explanation: `${m} m = ${m * 100} cm, cộng thêm ${cm} cm = ${ans} cm.`,
        });
      } else if (uType === 1) {
        const kg = randInt(2, 7);
        const ans = kg * 1000;
        const opts = shuffle([`${ans} g`, `${kg * 100} g`, `${kg * 10} g`, `${ans + 500} g`]);
        questions.push({
          id: `b-math-u2-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Đổi khối lượng: ${kg} kg = ___ g`,
          options: opts,
          correctIndex: opts.indexOf(`${ans} g`),
          hint: '1 kg bằng đúng 1000 gam!',
          explanation: `${kg} kg = ${kg} × 1000 g = ${ans} g.`,
        });
      } else {
        const hrs = randInt(2, 5);
        const extra = [10, 15, 20, 30][randInt(0, 3)];
        const ans = hrs * 60 + extra;
        const { options, correctIndex } = makeNumericOptions(ans, 25, 60);
        questions.push({
          id: `b-math-u3-${Date.now()}-${i}`,
          subject: 'math',
          prompt: `Đổi thời gian: ${hrs} giờ ${extra} phút = ___ phút`,
          options: options.map((o) => `${o} phút`),
          correctIndex,
          hint: '1 giờ có 60 phút!',
          explanation: `${hrs} giờ = ${hrs * 60} phút, cộng ${extra} phút = ${ans} phút.`,
        });
      }
    } else if (kind === 6) {
      // Perimeter or Area of square / rectangle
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
        const w = randInt(3, 8);
        const l = w + randInt(2, 6);
        const askArea = Math.random() < 0.5;
        const ans = askArea ? l * w : (l + w) * 2;
        const unit = askArea ? 'm²' : 'm';
        const { options, correctIndex } = makeNumericOptions(ans, 10, 10);
        questions.push({
          id: `b-math-rect-${Date.now()}-${i}`,
          subject: 'math',
          prompt: askArea
            ? `Sân đáp tàu vũ trụ hình chữ nhật dài ${l} m, rộng ${w} m. Diện tích sân đáp là bao nhiêu?`
            : `Sân đáp tàu vũ trụ hình chữ nhật dài ${l} m, rộng ${w} m. Chu vi sân đáp là bao nhiêu?`,
          shapeVisual: 'rectangle',
          options: options.map((o) => `${o} ${unit}`),
          correctIndex,
          hint: askArea
            ? 'Diện tích hình chữ nhật = chiều dài × chiều rộng!'
            : 'Chu vi hình chữ nhật = (chiều dài + chiều rộng) × 2!',
          explanation: askArea
            ? `Diện tích = ${l} × ${w} = ${ans} m².`
            : `Chu vi = (${l} + ${w}) × 2 = ${ans} m.`,
        });
      }
    } else if (kind === 7) {
      // Grade 3 2-step word problem (Minecraft / Space themed)
      const crates = randInt(4, 9);
      const perCrate = randInt(6, 9);
      const extra = randInt(5, 22);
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
      // Exact minute clock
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
  {
    prompt: 'Tìm từ TRÁI NGHĨA với từ "chăm chỉ":',
    options: ['Lười biếng', 'Cần cù', 'Thông minh', 'Nhanh nhẹn'],
    correctIndex: 0,
    hint: 'Người không chịu học tập, làm việc gọi là gì?',
    explanation: '"Chăm chỉ" trái nghĩa với "lười biếng".',
  },
  {
    prompt: 'Câu văn nào sau đây có sử dụng biện pháp NHÂN HÓA?',
    options: [
      'Ông Mặt Trời thức dậy mỉm cười tỏa nắng.',
      'Mặt Trời nằm ở trung tâm Hệ Mặt Trời.',
      'Hôm nay trời rất nắng và nóng.',
      'Tên lửa bay lên không trung.',
    ],
    correctIndex: 0,
    hint: 'Nhân hóa là gọi hoặc tả vật bằng từ ngữ vốn dùng cho con người!',
    explanation: 'Gọi Mặt Trời là "Ông" và tả "thức dậy mỉm cười" chính là biện pháp nhân hóa.',
  },
  {
    prompt: 'Điền từ đúng chính tả (l/n): "Con tàu vũ trụ cất cánh bay ___ên cao"',
    options: ['lên', 'nên', 'nêm', 'lêm'],
    correctIndex: 0,
    hint: 'Bay lên trời viết bằng chữ l (còn "nên" là "nên làm gì").',
    explanation: '"Bay lên cao" viết bằng chữ l!',
  },
  {
    prompt: 'Từ nào là từ chỉ SỰ VẬT trong các từ sau?',
    options: ['Kính thiên văn', 'Quan sát', 'Sáng rực', 'Phóng đi'],
    correctIndex: 0,
    hint: 'Từ chỉ sự vật là tên người, con vật, đồ vật, cây cối...',
    explanation: '"Kính thiên văn" là đồ vật (từ chỉ sự vật).',
  },
  {
    prompt: 'Trong câu "Trên bầu trời đêm, những vì sao lấp lánh", bộ phận "Trên bầu trời đêm" trả lời cho câu hỏi nào?',
    options: ['Ở đâu?', 'Khi nào?', 'Làm gì?', 'Vì sao?'],
    correctIndex: 0,
    hint: 'Cụm từ này chỉ địa điểm, nơi chốn của các vì sao!',
    explanation: '"Trên bầu trời đêm" chỉ địa điểm, trả lời câu hỏi "Ở đâu?".',
  },
  {
    prompt: 'Hoàn thành câu tục ngữ: "Đi một ngày đàng, học một sàng ___"',
    options: ['khôn', 'vàng', 'sách', 'vui'],
    correctIndex: 0,
    hint: 'Đi nhiều, trải nghiệm nhiều sẽ học được nhiều điều hiểu biết!',
    explanation: '"Đi một ngày đàng, học một sàng khôn" khuyên ta ham học hỏi và khám phá.',
  },
  {
    prompt: 'Cuối câu hỏi "Bạn có muốn thám hiểm Sao Hỏa không" cần đặt dấu câu gì?',
    options: ['Dấu chấm hỏi (?)', 'Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu gạch ngang (-)'],
    correctIndex: 0,
    hint: 'Câu dùng để hỏi điều chưa biết luôn kết thúc bằng dấu gì?',
    explanation: 'Câu hỏi luôn kết thúc bằng dấu chấm hỏi (?)!',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG chính tả (s/x):',
    options: ['Sản xuất', 'Xản suất', 'Sản suất', 'Xản xuất'],
    correctIndex: 0,
    hint: '"Sản" viết bằng s (sờ nặng), "xuất" viết bằng x (xờ nhẹ)!',
    explanation: 'Chính xác! "Sản xuất" là cách viết đúng chính tả.',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG chính tả (ch/tr):',
    options: ['Chiến thắng', 'Triến thắng', 'Chiến thắn', 'Triến thắn'],
    correctIndex: 0,
    hint: 'Chiến sĩ, chiến thắng đều viết bằng "ch"!',
    explanation: 'Đúng rồi! "Chiến thắng" viết với âm đầu "ch".',
  },
  {
    prompt: 'Tìm từ TRÁI NGHĨA với từ "đoàn kết":',
    options: ['Chia rẽ', 'Gắn bó', 'Hợp tác', 'Yêu thương'],
    correctIndex: 0,
    hint: 'Trái với cùng nhau hợp sức là tách rời nhau ra!',
    explanation: '"Đoàn kết" trái nghĩa với "chia rẽ".',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG dấu hỏi / ngã:',
    options: ['Bản lĩnh', 'Bản lỉnh', 'Bãn lĩnh', 'Bãn lỉnh'],
    correctIndex: 0,
    hint: '"Bản" dấu hỏi, "lĩnh" dấu ngã!',
    explanation: 'Chuẩn xác! "Bản lĩnh" viết đúng là bản (hỏi) – lĩnh (ngã).',
  },
  {
    prompt: 'Câu "Con tàu vũ trụ mới hiện đại làm sao!" thuộc kiểu câu nào?',
    options: ['Câu cảm (bộc lộ cảm xúc)', 'Câu hỏi', 'Câu kể', 'Câu đố'],
    correctIndex: 0,
    hint: 'Câu có từ "làm sao" và kết thúc bằng dấu chấm than (!) thể hiện sự ngạc nhiên, khen ngợi!',
    explanation: 'Đây là câu cảm dùng để bộc lộ cảm xúc ngưỡng mộ!',
  },
  {
    prompt: 'Hoàn thành thành ngữ nói về tình anh em: "Anh em như thể tay ___"',
    options: ['chân', 'mắt', 'vai', 'đầu'],
    correctIndex: 0,
    hint: 'Anh em luôn gắn bó, giúp đỡ nhau như hai bộ phận quan trọng trên cơ thể!',
    explanation: '"Anh em như thể tay chân, rách lành đùm bọc dở hay đỡ đần".',
  },
  {
    prompt: 'Trong câu "Mùa hè, bầu trời cao và xanh ngắt", bộ phận trả lời cho câu hỏi "Khi nào?" là:',
    options: ['Mùa hè', 'bầu trời', 'cao và xanh ngắt', 'xanh ngắt'],
    correctIndex: 0,
    hint: 'Tìm cụm từ chỉ thời gian trong câu nhé!',
    explanation: '"Mùa hè" chỉ thời gian, trả lời cho câu hỏi "Khi nào?".',
  },
  {
    prompt: 'Chọn từ viết ĐÚNG chính tả (r/d/gi):',
    options: ['Rực rỡ', 'Dực dỡ', 'Giực giỡ', 'Rực dỡ'],
    correctIndex: 0,
    hint: 'Ánh nắng chói chang "rực rỡ" viết cả hai tiếng bằng chữ r!',
    explanation: 'Chính xác! "Rực rỡ" đều bắt đầu bằng âm r.',
  },
  {
    prompt: 'Tìm từ CÙNG NGHĨA với từ "thông minh":',
    options: ['Sáng dạ', 'Chậm hiểu', 'Nóng tính', 'Cao lớn'],
    correctIndex: 0,
    hint: 'Người học nhanh, hiểu bài rất giỏi gọi là gì?',
    explanation: '"Sáng dạ" cùng nghĩa với "thông minh"!',
  },
  {
    prompt: 'Từ "xây dựng" trong câu "Hai anh em cùng xây dựng căn cứ" thuộc nhóm từ nào?',
    options: ['Từ chỉ hoạt động', 'Từ chỉ sự vật', 'Từ chỉ đặc điểm', 'Từ chỉ màu sắc'],
    correctIndex: 0,
    hint: 'Xây dựng là việc làm mà hai anh em đang thực hiện!',
    explanation: '"Xây dựng" là từ chỉ hoạt động.',
  },
  {
    prompt: 'Chọn câu viết ĐÚNG quy tắc viết hoa tên riêng:',
    options: ['Hà Nội là thủ đô của Việt Nam.', 'hà nội là thủ đô của việt nam.', 'Hà nội là thủ đô của Việt nam.', 'Hà Nội là Thủ Đô của việt Nam.'],
    correctIndex: 0,
    hint: 'Tên riêng địa lý như Hà Nội, Việt Nam cần viết hoa chữ cái đầu của mỗi tiếng!',
    explanation: 'Đúng rồi! "Hà Nội" và "Việt Nam" đều phải viết hoa đủ hai tiếng.',
  },
  {
    prompt: 'Trong câu "Ngôi nhà khối vuông vững chắc như một pháo đài", từ so sánh là từ nào?',
    options: ['như', 'vững chắc', 'pháo đài', 'khối vuông'],
    correctIndex: 0,
    hint: 'Từ nối giữa hai sự vật được so sánh với nhau!',
    explanation: 'Từ "như" là từ dùng để so sánh trong câu.',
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
  {
    prompt: 'Nghe từ "Galaxy" và chọn nghĩa đúng:',
    englishSpeech: 'Galaxy',
    visualEmojis: ['🌌'],
    options: ['Thiên hà', 'Đám mây', 'Ngọn núi', 'Đại dương'],
    correctIndex: 0,
    hint: 'Nơi chứa hàng tỷ ngôi sao và các hệ hành tinh!',
    explanation: '"Galaxy" nghĩa là Thiên hà!',
  },
  {
    prompt: 'Điền từ đúng: "She ___ a cool space helmet."',
    englishSpeech: 'She has a cool space helmet.',
    options: ['has', 'have', 'are', 'am'],
    correctIndex: 0,
    hint: 'Với chủ ngữ số ít "He / She / It", ta dùng "has" thay vì "have"!',
    explanation: '"She has a cool space helmet." (Cô ấy có chiếc mũ vũ trụ rất ngầu.)',
  },
  {
    prompt: 'Môn "Science" ở trường là môn học nào?',
    englishSpeech: 'Science',
    visualEmojis: ['🔬'],
    options: ['Khoa học', 'Âm nhạc', 'Mỹ thuật', 'Thể dục'],
    correctIndex: 0,
    hint: 'Môn học khám phá tự nhiên, thí nghiệm và vũ trụ!',
    explanation: '"Science" là môn Khoa học!',
  },
  {
    prompt: 'Môn "Mathematics" (viết tắt "Maths") là môn nào?',
    englishSpeech: 'Maths',
    visualEmojis: ['🧮'],
    options: ['Toán học', 'Lịch sử', 'Địa lý', 'Tiếng Anh'],
    correctIndex: 0,
    hint: 'Môn học về các con số và phép tính!',
    explanation: '"Maths" là môn Toán học!',
  },
  {
    prompt: 'Chọn giới từ đúng: "The robot is ___ the table." (ở trên bàn)',
    englishSpeech: 'The robot is on the table.',
    options: ['on', 'under', 'in', 'behind'],
    correctIndex: 0,
    hint: '"on" = ở trên bề mặt; "under" = ở dưới; "in" = ở trong!',
    explanation: '"on the table" nghĩa là ở trên bàn!',
  },
  {
    prompt: 'Chọn giới từ đúng: "The cat is ___ the bed." (ở dưới gầm giường)',
    englishSpeech: 'The cat is under the bed.',
    options: ['under', 'on', 'above', 'near'],
    correctIndex: 0,
    hint: 'Ở phía dưới là "under"!',
    explanation: '"under the bed" nghĩa là ở dưới gầm giường!',
  },
  {
    prompt: 'Nghe từ "Telescope" nghĩa là gì?',
    englishSpeech: 'Telescope',
    visualEmojis: ['🔭'],
    options: ['Kính thiên văn', 'Kính râm', 'Đồng hồ', 'La bàn'],
    correctIndex: 0,
    hint: 'Dụng cụ giúp phi hành gia và nhà khoa học ngắm các vì sao xa xôi!',
    explanation: '"Telescope" là Kính thiên văn!',
  },
  {
    prompt: 'Nghe từ "Engineer" nghĩa là nghề nghiệp nào?',
    englishSpeech: 'Engineer',
    options: ['Kỹ sư', 'Bác sĩ', 'Đầu bếp', 'Ca sĩ'],
    correctIndex: 0,
    hint: 'Người thiết kế và chế tạo tàu vũ trụ, cầu đường, robot!',
    explanation: '"Engineer" nghĩa là Kỹ sư!',
  },
  {
    prompt: 'Từ tiếng Anh của "Trời nắng" là gì?',
    englishSpeech: 'Sunny',
    visualEmojis: ['☀️'],
    options: ['Sunny', 'Rainy', 'Snowy', 'Windy'],
    correctIndex: 0,
    hint: 'Xuất phát từ từ "Sun" (Mặt trời)!',
    explanation: '"Sunny" là trời nắng!',
  },
  {
    prompt: 'Từ tiếng Anh của "Trời mưa" là gì?',
    englishSpeech: 'Rainy',
    visualEmojis: ['🌧️'],
    options: ['Rainy', 'Sunny', 'Hot', 'Dry'],
    correctIndex: 0,
    hint: 'Xuất phát từ từ "Rain" (mưa)!',
    explanation: '"Rainy" là trời mưa!',
  },
  {
    prompt: 'Trả lời câu hỏi "How old are you?" sao cho đúng:',
    englishSpeech: 'How old are you?',
    options: ['I am nine years old.', 'I am fine, thank you.', 'My name is Nam.', 'I like swimming.'],
    correctIndex: 0,
    hint: '"How old" dùng để hỏi tuổi của bạn!',
    explanation: '"I am nine years old." (Tớ 9 tuổi.)',
  },
  {
    prompt: 'Chọn câu sắp xếp ĐÚNG: [my / is / This / school]',
    englishSpeech: 'This is my school.',
    options: [
      'This is my school.',
      'My school is this.',
      'Is this school my.',
      'School my is this.',
    ],
    correctIndex: 0,
    hint: 'Mẫu câu giới thiệu: This is + my + danh từ!',
    explanation: '"This is my school." (Đây là trường học của tớ.)',
  },
  {
    prompt: 'Nghe từ "Swimming" là môn thể thao nào?',
    englishSpeech: 'Swimming',
    options: ['Bơi lội 🏊', 'Bóng rổ 🏀', 'Đá bóng ⚽', 'Cầu lông 🏸'],
    correctIndex: 0,
    hint: 'Môn thể thao dưới nước giúp tăng chiều cao rất tốt!',
    explanation: '"Swimming" là môn Bơi lội!',
  },
  {
    prompt: 'Nghe từ "Shield" nghĩa là gì?',
    englishSpeech: 'Shield',
    visualEmojis: ['🛡️'],
    options: ['Chiếc khiên bảo vệ', 'Thanh kiếm', 'Đôi cánh', 'Áo choàng'],
    correctIndex: 0,
    hint: 'Vũ khí phòng thủ nổi tiếng của siêu nhân Captain America!',
    explanation: '"Shield" là Chiếc khiên!',
  },
  {
    prompt: 'Điền từ đúng: "We ___ two hands and ten fingers."',
    englishSpeech: 'We have two hands and ten fingers.',
    options: ['have', 'has', 'is', 'am'],
    correctIndex: 0,
    hint: 'Với chủ ngữ "I / You / We / They", ta dùng "have"!',
    explanation: '"We have two hands and ten fingers."',
  },
  {
    prompt: 'Nghe từ "Gravity" nghĩa là gì trong khoa học vũ trụ?',
    englishSpeech: 'Gravity',
    options: ['Trọng lực (lực hút)', 'Tốc độ ánh sáng', 'Nhiệt độ', 'Âm thanh'],
    correctIndex: 0,
    hint: 'Lực giữ chúng ta đứng vững trên Trái Đất thay vì bay lơ lửng!',
    explanation: '"Gravity" nghĩa là Trọng lực!',
  },
  {
    prompt: 'Nghe từ "Library" là nơi nào trong trường học?',
    englishSpeech: 'Library',
    visualEmojis: ['📚'],
    options: ['Thư viện', 'Sân bóng', 'Nhà ăn', 'Phòng nhạc'],
    correctIndex: 0,
    hint: 'Nơi có hàng nghìn cuốn sách hay để học sinh đọc và mượn!',
    explanation: '"Library" là Thư viện!',
  },
  {
    prompt: 'Chọn câu hỏi đúng để hỏi tên một người bạn mới:',
    englishSpeech: 'What is your name?',
    options: ['What is your name?', 'Where are you from?', 'How are you?', 'What time is it?'],
    correctIndex: 0,
    hint: '"Name" nghĩa là tên!',
    explanation: '"What is your name?" (Tên bạn là gì?)',
  },
  {
    prompt: 'Nghe từ "Spaceship" nghĩa là gì?',
    englishSpeech: 'Spaceship',
    visualEmojis: ['🛸'],
    options: ['Phi thuyền (tàu vũ trụ)', 'Tàu thủy', 'Xe cứu hỏa', 'Tàu hỏa'],
    correctIndex: 0,
    hint: 'Space (vũ trụ) + Ship (con tàu)!',
    explanation: '"Spaceship" là Phi thuyền / Tàu vũ trụ!',
  },
  {
    prompt: 'Điền từ đúng: "My sister ___ six years old."',
    englishSpeech: 'My sister is six years old.',
    options: ['is', 'are', 'am', 'have'],
    correctIndex: 0,
    hint: '"My sister" (em gái tôi) là 1 người (số ít) nên dùng "is"!',
    explanation: '"My sister is six years old." (Em gái tớ 6 tuổi.)',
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
  {
    prompt: 'Hệ Mặt Trời của chúng ta có bao nhiêu hành tinh chính quay quanh Mặt Trời?',
    visualEmojis: ['☀️', '🪐'],
    options: ['8 hành tinh', '5 hành tinh', '12 hành tinh', '6 hành tinh'],
    correctIndex: 0,
    hint: 'Sao Thủy, Sao Kim, Trái Đất, Sao Hỏa, Sao Mộc, Sao Thổ, Sao Thiên Vương và Sao Hải Vương!',
    explanation: 'Hệ Mặt Trời có đúng 8 hành tinh chính.',
  },
  {
    prompt: 'Hành tinh nào ở GẦN Mặt Trời nhất?',
    options: ['Sao Thủy (Mercury)', 'Sao Hỏa (Mars)', 'Trái Đất (Earth)', 'Sao Thổ (Saturn)'],
    correctIndex: 0,
    hint: 'Hành tinh nhỏ nhất và chạy vòng quanh Mặt Trời nhanh nhất!',
    explanation: 'Sao Thủy là hành tinh gần Mặt Trời nhất.',
  },
  {
    prompt: 'Tìm số tiếp theo trong dãy Fibonacci kỳ diệu: 1, 1, 2, 3, 5, 8, 13, ___',
    options: ['21', '18', '20', '24'],
    correctIndex: 0,
    hint: 'Mỗi số đứng sau bằng TỔNG của hai số đứng ngay trước nó (8 + 13)!',
    explanation: '8 + 13 = 21. Dãy số Fibonacci xuất hiện rất nhiều trong tự nhiên!',
  },
  {
    prompt: 'Hiện tượng Ngày và Đêm trên Trái Đất xảy ra do đâu?',
    visualEmojis: ['🌍', '☀️'],
    options: ['Trái Đất tự quay quanh trục của nó', 'Mặt Trời tắt đèn vào buổi tối', 'Mây che kín bầu trời', 'Gió thổi xoay Trái Đất'],
    correctIndex: 0,
    hint: 'Phần Trái Đất hướng về Mặt Trời là ban ngày, phần khuất là ban đêm!',
    explanation: 'Trái Đất tự quay 1 vòng quanh trục hết 24 giờ tạo ra ngày và đêm.',
  },
  {
    prompt: 'Nam châm có thể hút được vật làm bằng chất liệu nào sau đây?',
    visualEmojis: ['🧲'],
    options: ['Sắt và thép', 'Nhựa và gỗ', 'Giấy và vải', 'Thủy tinh và cao su'],
    correctIndex: 0,
    hint: 'Những chiếc đinh sắt hay kẹp giấy kim loại dính chặt vào nam châm!',
    explanation: 'Nam châm có từ tính hút mạnh các vật bằng sắt, thép.',
  },
  {
    prompt: 'Hôm nay là Thứ Ba. Hỏi 10 ngày nữa là thứ mấy trong tuần?',
    options: ['Thứ Sáu', 'Thứ Năm', 'Thứ Bảy', 'Chủ Nhật'],
    correctIndex: 0,
    hint: '7 ngày nữa lại quay về đúng Thứ Ba, cộng thêm 3 ngày nữa là...!',
    explanation: '7 ngày là Thứ Ba → thêm 3 ngày nữa (Tư, Năm, Sáu) là Thứ Sáu!',
  },
  {
    prompt: 'Nước ở thể RẮN khi nhiệt độ xuống từ 0°C trở xuống gọi là gì?',
    visualEmojis: ['🧊'],
    options: ['Nước đá (băng)', 'Hơi nước', 'Sương mù', 'Nước sôi'],
    correctIndex: 0,
    hint: 'Món mát lạnh có trong ngăn đá tủ lạnh nhà mình!',
    explanation: 'Nước đông đặc ở 0°C tạo thành nước đá (thể rắn).',
  },
  {
    prompt: 'Một khối lập phương (khối Minecraft chuẩn) có bao nhiêu mặt hình vuông?',
    visualEmojis: ['🧱'],
    options: ['6 mặt', '4 mặt', '8 mặt', '12 mặt'],
    correctIndex: 0,
    hint: 'Giống như một viên xúc xắc được đánh số từ 1 đến...!',
    explanation: 'Khối lập phương luôn có 6 mặt vuông, 12 cạnh và 8 đỉnh!',
  },
  {
    prompt: 'Bác An năm nay 36 tuổi, con trai bác năm nay 9 tuổi. Hỏi 5 năm nữa bác An hơn con trai bao nhiêu tuổi?',
    options: ['27 tuổi', '32 tuổi', '22 tuổi', '30 tuổi'],
    correctIndex: 0,
    hint: 'Mỗi năm cả hai bố con đều tăng thêm 1 tuổi, vậy hiệu số tuổi có thay đổi không?',
    explanation: 'Hiệu số tuổi không bao giờ thay đổi: 36 − 9 = 27 tuổi!',
  },
  {
    prompt: 'Bộ phận nào của cơ thể giúp chúng ta hít thở khí ô-xi và thở ra khí cacbonic?',
    options: ['Hai lá phổi', 'Dạ dày', 'Xương tay', 'Mái tóc'],
    correctIndex: 0,
    hint: 'Nằm trong lồng ngực và phồng lên mỗi khi ta hít sâu!',
    explanation: 'Hai lá phổi là cơ quan hô hấp chính của cơ thể người.',
  },
  {
    prompt: 'Hành động nào sau đây giúp bảo vệ Trái Đất Xanh tốt nhất?',
    visualEmojis: ['🌍', '♻️'],
    options: ['Phân loại rác tái chế, tắt điện khi không dùng và trồng cây xanh', 'Vứt chai nhựa ra sông', 'Để nước chảy suốt ngày', 'Bật mọi bóng đèn cả ban ngày'],
    correctIndex: 0,
    hint: 'Nguyên tắc 3R: Giảm thiểu – Tái sử dụng – Tái chế!',
    explanation: 'Tiết kiệm điện nước, tái chế và trồng cây giúp Trái Đất luôn xanh sạch.',
  },
  {
    prompt: 'Tìm số tiếp theo trong dãy: 2, 5, 10, 17, 26, ___',
    options: ['37', '35', '36', '38'],
    correctIndex: 0,
    hint: 'Khoảng cách tăng theo các số lẻ: +3, +5, +7, +9, tiếp theo +11!',
    explanation: '26 + 11 = 37. Tư duy toán học siêu đỉnh!',
  },
  {
    prompt: 'Loài động vật nào lớn nhất từng sống trên Trái Đất (cả hiện tại và thời khủng long)?',
    visualEmojis: ['🐋'],
    options: ['Cá voi xanh', 'Khủng long bạo chúa T-Rex', 'Voi châu Phi', 'Cá mập trắng'],
    correctIndex: 0,
    hint: 'Sống dưới đại dương và dài tới hơn 30 mét!',
    explanation: 'Cá voi xanh là loài động vật lớn nhất lịch sử Trái Đất!',
  },
  {
    prompt: 'Âm thanh truyền đi được trong môi trường nào sau đây?',
    options: ['Không khí, nước và chất rắn (không truyền trong chân không vũ trụ)', 'Chỉ truyền trong chân không vũ trụ', 'Chỉ truyền trong bóng tối', 'Không truyền qua nước được'],
    correctIndex: 0,
    hint: 'Ngoài vũ trụ không có không khí nên phi hành gia phải dùng bộ đàm sóng vô tuyến!',
    explanation: 'Âm thanh cần vật chất (khí, lỏng, rắn) để lan truyền; ngoài vũ trụ hoàn toàn im lặng!',
  },
  {
    prompt: 'Con dơi bay được nhưng nó thuộc lớp động vật nào?',
    options: ['Động vật có vú (thú)', 'Loài chim', 'Loài bò sát', 'Loài cá'],
    correctIndex: 0,
    hint: 'Dơi đẻ con và nuôi con bằng sữa mẹ đấy!',
    explanation: 'Dơi là loài thú (động vật có vú) duy nhất có khả năng bay lượn thực sự!',
  },
  {
    prompt: 'Trong một cuộc thi chạy, bạn vượt qua người đang đứng ở vị trí THỨ HAI. Hỏi bây giờ bạn đang đứng thứ mấy?',
    options: ['Thứ hai', 'Thứ nhất', 'Thứ ba', 'Thứ tư'],
    correctIndex: 0,
    hint: 'Nghĩ kỹ nhé! Bạn vừa chiếm lấy vị trí của người thứ hai, người thứ nhất vẫn đang ở phía trước!',
    explanation: 'Vượt qua người thứ hai thì bạn đang ở vị trí thứ hai! Câu đố mẹo cực hay!',
  },
  {
    prompt: 'Nguồn năng lượng nào sau đây là năng lượng SẠCH, tái tạo vô tận?',
    visualEmojis: ['☀️', '💨'],
    options: ['Năng lượng Mặt Trời và năng lượng Gió', 'Đốt than đá', 'Đốt rác nhựa', 'Xăng dầu hóa thạch'],
    correctIndex: 0,
    hint: 'Tàu vũ trụ thường bung hai tấm pin lớn để thu nguồn năng lượng này!',
    explanation: 'Năng lượng Mặt Trời và năng lượng Gió sạch và không gây ô nhiễm môi trường.',
  },
  {
    prompt: 'Ánh sáng Mặt Trời đi qua lăng kính (hoặc giọt mưa) sẽ tách ra mấy màu sắc cơ bản của cầu vồng?',
    visualEmojis: ['🌈'],
    options: ['7 màu', '3 màu', '5 màu', '10 màu'],
    correctIndex: 0,
    hint: 'Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím!',
    explanation: 'Cầu vồng gồm 7 màu cơ bản: Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím.',
  },
  {
    prompt: 'Một người nông dân có 17 con cừu. Tất cả trừ 9 con đều chạy ra đồng. Hỏi còn lại mấy con trong chuồng?',
    options: ['9 con', '8 con', '17 con', '0 con'],
    correctIndex: 0,
    hint: 'Đọc thật kỹ cụm từ "Tất cả TRỪ 9 con đều chạy ra đồng"!',
    explanation: '9 con không chạy ra đồng nên vẫn còn đúng 9 con trong chuồng!',
  },
  {
    prompt: 'Hành tinh nào được mệnh danh là "Hành tinh Đỏ" do bề mặt có nhiều bụi oxit sắt?',
    visualEmojis: ['🔴'],
    options: ['Sao Hỏa (Mars)', 'Sao Kim (Venus)', 'Sao Hải Vương (Neptune)', 'Sao Mộc (Jupiter)'],
    correctIndex: 0,
    hint: 'Các robot thám hiểm như Curiosity và Perseverance đang thám hiểm hành tinh này!',
    explanation: 'Sao Hỏa có màu đỏ đặc trưng do lớp bụi oxit sắt phủ khắp bề mặt.',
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

export function getBoyQuestions(subject: SubjectId, count = 20): QuizQuestion[] {
  const safeCount = Math.max(5, Math.min(30, count));
  if (subject === 'math') {
    return generateMathBoy(safeCount);
  }
  const source =
    subject === 'vietnamese'
      ? VIETNAMESE_BOY_BANK
      : subject === 'english'
      ? ENGLISH_BOY_BANK
      : LOGIC_BOY_BANK;

  return shuffle(source)
    .slice(0, Math.min(safeCount, source.length))
    .map((item, idx) =>
      shuffleQuestionOptions({
        ...item,
        id: `b-${subject}-${Date.now()}-${idx}`,
        subject,
      })
    );
}
