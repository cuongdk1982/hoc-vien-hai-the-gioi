import { AgeTrack } from '../types';

export interface HoneycombPuzzle {
  id: string;
  topic: string;
  prompt: string;
  answer: number;
  hint: string;
  solution: string;
  /** Optional caterpillar sequence visual (null = missing box '?') */
  sequence?: (number | null)[];
  /** Optional emoji clusters for visual counting */
  visualBadge?: string;
}

export function generateHoneycombStage(track: AgeTrack, seed = 0): HoneycombPuzzle[] {
  const puzzles: HoneycombPuzzle[] = [];
  const rand = (n: number, salt: number) => ((seed * 17 + salt * 31 + 13) % n + n) % n;

  if (track === 'age6') {
    // 1–3: Sâu bướm đếm thứ tự số 1..10 (Tiền tiểu học 5 tuổi)
    for (let i = 0; i < 3; i++) {
      const start = 1 + rand(6, i + 1); // 1..6 so max value <= 10!
      const missingPos = 1 + (i % 3);
      const seq: (number | null)[] = [0, 1, 2, 3, 4].map((k) =>
        k === missingPos ? null : start + k
      );
      const ans = start + missingPos;
      puzzles.push({
        id: `hc6-seq-${i}-${seed}`,
        topic: 'Sâu bướm đếm số 1–10',
        prompt: 'Điền số còn thiếu trên thân bạn Sâu Bướm nhé!',
        sequence: seq,
        answer: ans,
        hint: 'Con đếm tăng dần từng số một: 1, 2, 3... đến 10 nhé!',
        solution: `Đếm lần lượt từng bước +1 → số còn thiếu là ${ans}.`,
      });
    }

    // 4–6: Cộng trừ nhẹ trong phạm vi 10 (có hình Emoji đếm trực tiếp!)
    const emojis = ['🍓', '🌸', '⭐'];
    for (let i = 0; i < 3; i++) {
      const isSub = i === 1;
      const a = isSub ? 4 + rand(5, i + 10) : 2 + rand(4, i + 10);
      const b = isSub ? 1 + rand(Math.min(3, a - 1), i + 20) : 1 + rand(Math.min(4, 10 - a), i + 20);
      const ans = isSub ? a - b : a + b;
      const em = emojis[i];
      puzzles.push({
        id: `hc6-calc-${i}-${seed}`,
        topic: isSub ? 'Trừ nhẹ trong 10' : 'Cộng vui trong 10',
        prompt: isSub ? `Tính: ${a} − ${b} = ?` : `Đếm gộp: ${a} + ${b} = ?`,
        visualBadge: isSub ? `${em.repeat(a)}  (bớt ${b})` : `${em.repeat(a)}  +  ${em.repeat(b)}`,
        answer: ans,
        hint: isSub ? `Xòe ${a} ngón tay rồi gập bớt ${b} ngón lại nhé!` : `Con đếm hết số hình ở trên nhé!`,
        solution: isSub ? `${a} − ${b} = ${ans}.` : `${a} + ${b} = ${ans}.`,
      });
    }

    // 7–9: Tách gộp số nhỏ trong phạm vi 5..9 (? + b = total)
    for (let i = 0; i < 3; i++) {
      const ans = 1 + rand(4, i + 30); // 1..4
      const b = 1 + rand(4, i + 40); // 1..4
      const total = ans + b; // <= 8
      puzzles.push({
        id: `hc6-miss-${i}-${seed}`,
        topic: 'Tách gộp trong 10',
        prompt: `Số mấy cộng ${b} bằng ${total}?   (? + ${b} = ${total})`,
        visualBadge: '🌸'.repeat(total),
        answer: ans,
        hint: `Có ${total} bông hoa, đếm từ ${b} thêm mấy nữa để đủ ${total} nhé!`,
        solution: `${ans} + ${b} = ${total}, vậy điền số ${ans}!`,
      });
    }

    // 10–12: Toán đố 1 câu siêu ngắn trong phạm vi 10
    const storyItems = [
      { item: 'quả dâu', emoji: '🍓', a: 2 + rand(4, 51), b: 1 + rand(3, 52), mode: 'add' as const },
      { item: 'bông hoa', emoji: '🌸', a: 5 + rand(4, 53), b: 1 + rand(3, 54), mode: 'sub' as const },
      { item: 'viên kẹo', emoji: '🍬', a: 3 + rand(3, 55), b: 1 + rand(3, 56), mode: 'add' as const },
    ];
    storyItems.forEach((st, i) => {
      const ans = st.mode === 'add' ? st.a + st.b : st.a - st.b;
      puzzles.push({
        id: `hc6-word-${i}-${seed}`,
        topic: 'Toán đố 5 tuổi',
        prompt:
          st.mode === 'add'
            ? `Công chúa có ${st.a} ${st.item}, thêm ${st.b} cái nữa. Tất cả có mấy cái?`
            : `Trong giỏ có ${st.a} ${st.item}, tặng bạn ${st.b} cái. Còn lại mấy cái?`,
        visualBadge: st.mode === 'add' ? `${st.emoji.repeat(st.a)} + ${st.emoji.repeat(st.b)}` : st.emoji.repeat(st.a),
        answer: ans,
        hint: st.mode === 'add' ? 'Đếm gộp tất cả lại nhé!' : `Có ${st.a}, bớt đi ${st.b} cái!`,
        solution: st.mode === 'add' ? `${st.a} + ${st.b} = ${ans} (${st.item}).` : `${st.a} − ${st.b} = ${ans} (${st.item}).`,
      });
    });

    return puzzles;
  }

  // GRADE 3 (Tổ Ong Tư Duy Lớp 3 — 12 puzzles)
  // 1–3: Giá trị biểu thức (nhân chia trước cộng trừ sau)
  for (let i = 0; i < 3; i++) {
    const a = 15 + rand(40, i + 1);
    const b = 3 + rand(7, i + 5);
    const c = 4 + rand(6, i + 9);
    const ans = i === 1 ? a + b * c : b * c + a;
    puzzles.push({
      id: `hc3-expr-${i}-${seed}`,
      topic: 'Giá trị biểu thức',
      prompt: i === 1 ? `Tính giá trị biểu thức: ${a} + ${b} × ${c} = ?` : `Tính giá trị biểu thức: ${b} × ${c} + ${a} = ?`,
      visualBadge: '🧮',
      answer: ans,
      hint: 'Nhớ quy tắc: Nhân chia TRƯỚC, cộng trừ SAU!',
      solution: `${b} × ${c} = ${b * c}, sau đó cộng ${a} = ${ans}.`,
    });
  }

  // 4–6: Tìm X nâng cao
  for (let i = 0; i < 3; i++) {
    const x = 4 + rand(12, i + 15);
    const k = 3 + rand(6, i + 22);
    const prod = x * k;
    puzzles.push({
      id: `hc3-x-${i}-${seed}`,
      topic: 'Tìm X thông minh',
      prompt: i === 0 ? `Tìm X biết: X × ${k} = ${prod}` : i === 1 ? `Tìm X biết: ${prod} : X = ${k}` : `Tìm X biết: X + ${k * 4} = ${x + k * 4}`,
      visualBadge: '❓',
      answer: x,
      hint: i < 2 ? `Lấy ${prod} chia cho ${k}.` : `Lấy tổng trừ đi số hạng đã biết.`,
      solution: i < 2 ? `X = ${prod} : ${k} = ${x}.` : `X = ${x + k * 4} − ${k * 4} = ${x}.`,
    });
  }

  // 7–8: Rút về đơn vị
  for (let i = 0; i < 2; i++) {
    const perUnit = 6 + rand(8, i + 30);
    const boxesA = 4 + rand(4, i + 35);
    const boxesB = 3 + rand(5, i + 40);
    const totalA = perUnit * boxesA;
    const ans = perUnit * boxesB;
    puzzles.push({
      id: `hc3-unit-${i}-${seed}`,
      topic: 'Rút về đơn vị',
      prompt: `Có ${totalA} viên kim cương xếp đều vào ${boxesA} hộp. Hỏi ${boxesB} hộp như thế có bao nhiêu viên kim cương?`,
      visualBadge: '💎',
      answer: ans,
      hint: `Bước 1: Tìm số viên trong 1 hộp (${totalA} : ${boxesA}). Bước 2: Nhân với ${boxesB}.`,
      solution: `1 hộp có: ${totalA} : ${boxesA} = ${perUnit} viên. Vậy ${boxesB} hộp có: ${perUnit} × ${boxesB} = ${ans} viên.`,
    });
  }

  // 9–10: Chu vi & Diện tích hình chữ nhật / hình vuông
  const len = 8 + rand(8, 60);
  const wid = 4 + rand(4, 65);
  puzzles.push({
    id: `hc3-peri-${seed}`,
    topic: 'Chu vi hình chữ nhật',
    prompt: `Một sân trạm vũ trụ hình chữ nhật có chiều dài ${len} m, chiều rộng ${wid} m. Chu vi là bao nhiêu mét?`,
    visualBadge: '📐',
    answer: (len + wid) * 2,
    hint: 'Chu vi HCN = (Chiều dài + Chiều rộng) × 2.',
    solution: `(${len} + ${wid}) × 2 = ${len + wid} × 2 = ${(len + wid) * 2} m.`,
  });

  const side = 5 + rand(6, 70);
  puzzles.push({
    id: `hc3-area-${seed}`,
    topic: 'Diện tích hình vuông',
    prompt: `Một khối vuông năng lượng có cạnh ${side} cm. Diện tích một mặt là bao nhiêu cm²?`,
    visualBadge: '🧱',
    answer: side * side,
    hint: 'Diện tích hình vuông = Cạnh × Cạnh.',
    solution: `${side} × ${side} = ${side * side} cm².`,
  });

  // 11–12: Dãy số thông minh & Tính ngược từ cuối
  const dStart = 4 + rand(10, 80);
  const dStep = 5 + rand(6, 85);
  puzzles.push({
    id: `hc3-seq-${seed}`,
    topic: 'Dãy số thông minh',
    prompt: 'Tìm số còn thiếu trong dãy số Tổ Ong:',
    sequence: [dStart, dStart + dStep, dStart + dStep * 2, null, dStart + dStep * 4],
    answer: dStart + dStep * 3,
    hint: `Mỗi số đứng sau hơn số đứng trước ${dStep} đơn vị.`,
    solution: `${dStart + dStep * 2} + ${dStep} = ${dStart + dStep * 3}.`,
  });

  const orig = 7 + rand(9, 90);
  const res = orig * 3 + 5;
  puzzles.push({
    id: `hc3-rev-${seed}`,
    topic: 'Tính ngược từ cuối',
    prompt: `Một số bí mật đem nhân với 3 rồi cộng thêm 5 thì được kết quả là ${res}. Tìm số bí mật đó!`,
    visualBadge: '🔄',
    answer: orig,
    hint: `Tính ngược từ cuối: Lấy ${res} trừ đi 5 trước, rồi chia cho 3!`,
    solution: `(${res} − 5) : 3 = ${res - 5} : 3 = ${orig}.`,
  });

  return puzzles;
}

export interface RebusPuzzle {
  id: string;
  emojis: string;
  answer: string;
  options: string[];
  hint: string;
  category: string;
}

export const REBUS_PUZZLES: RebusPuzzle[] = [
  { id: 'rb-1', emojis: '🐟 + 🐴', answer: 'Cá ngựa', options: ['Cá ngựa', 'Cá mập', 'Ngựa vằn', 'Cá vàng'], hint: 'Loài sinh vật biển nhỏ xinh có đầu giống chú ngựa!', category: 'Động vật' },
  { id: 'rb-2', emojis: '⭐ + 🌊', answer: 'Sao biển', options: ['Sao băng', 'Sao biển', 'Sóng biển', 'Biển xanh'], hint: 'Loài vật 5 cánh sống dưới đáy đại dương.', category: 'Động vật' },
  { id: 'rb-3', emojis: '☀️ + 🌻', answer: 'Hoa hướng dương', options: ['Hoa hồng', 'Hoa mặt trăng', 'Hoa hướng dương', 'Hoa sen'], hint: 'Loài hoa màu vàng rực luôn hướng về Mặt Trời!', category: 'Thực vật' },
  { id: 'rb-4', emojis: '🌧️ + 🌈', answer: 'Cầu vồng sau mưa', options: ['Mây đen', 'Cầu vồng sau mưa', 'Bão tuyết', 'Sấm sét'], hint: 'Hiện tượng 7 sắc rực rỡ xuất hiện khi mưa vừa tạnh.', category: 'Thiên nhiên' },
  { id: 'rb-5', emojis: '🦁 + 🌊', answer: 'Sư tử biển', options: ['Cá voi', 'Sư tử biển', 'Hổ vằn', 'Bạch tuộc'], hint: 'Loài vật hay biểu diễn tung bóng ở công viên nước.', category: 'Động vật' },
  { id: 'rb-6', emojis: '🐉 + 🍎', answer: 'Quả thanh long', options: ['Quả dưa hấu', 'Quả thanh long', 'Quả dâu tây', 'Quả xoài'], hint: 'Tiếng Hán "long" nghĩa là con rồng — loại quả ruột trắng/đỏ có tai xanh!', category: 'Trái cây' },
  { id: 'rb-7', emojis: '🐻 + 🎋', answer: 'Gấu trúc', options: ['Gấu Bắc Cực', 'Gấu trúc', 'Gấu nâu', 'Hươu cao cổ'], hint: 'Bạn gấu đen trắng cực thích ăn lá trúc!', category: 'Động vật' },
  { id: 'rb-8', emojis: '🔥 + ⛰️', answer: 'Núi lửa', options: ['Núi tuyết', 'Núi lửa', 'Thác nước', 'Sa mạc'], hint: 'Ngọn núi phun ra dung nham nóng rực.', category: 'Thiên nhiên' },
  { id: 'rb-9', emojis: '❄️ + ⛄', answer: 'Người tuyết', options: ['Bông tuyết', 'Người tuyết', 'Cây thông', 'Ông già Noel'], hint: 'Được nặn từ tuyết trắng vào mùa đông có mũi cà rốt!', category: 'Mùa đông' },
  { id: 'rb-10', emojis: '🚀 + 🌕', answer: 'Tàu lên Mặt Trăng', options: ['Tàu ngầm', 'Tàu lên Mặt Trăng', 'Tàu hỏa', 'Xe buýt'], hint: 'Chuyến thám hiểm lịch sử Apollo 11!', category: 'Vũ trụ' },
  { id: 'rb-11', emojis: '🍉 + ❄️', answer: 'Kem dưa hấu', options: ['Bánh mì', 'Kem dưa hấu', 'Nước cam', 'Kẹo mút'], hint: 'Món giải khát mát lạnh mùa hè!', category: 'Ẩm thực' },
  { id: 'rb-12', emojis: '🐝 + 🍯', answer: 'Mật ong', options: ['Mật ong', 'Đường cát', 'Sữa tươi', 'Bánh quy'], hint: 'Thứ ngọt thơm do các chú ong chăm chỉ tạo ra.', category: 'Thiên nhiên' },
  { id: 'rb-13', emojis: '🦉 + 📚', answer: 'Thông thái / Ham học', options: ['Buồn ngủ', 'Thông thái / Ham học', 'Đói bụng', 'Chạy nhanh'], hint: 'Chú cú đeo kính đọc sách tượng trưng cho sự thông minh!', category: 'Tư duy' },
  { id: 'rb-14', emojis: '🎂 + 🕯️', answer: 'Tiệc sinh nhật', options: ['Tết Trung Thu', 'Tiệc sinh nhật', 'Khai giảng', 'Đi biển'], hint: 'Thổi nến và ước điều ước thật đẹp!', category: 'Lễ hội' },
  { id: 'rb-15', emojis: '🐢 + 🐇', answer: 'Rùa và Thỏ', options: ['Tấm Cám', 'Sơn Tinh Thủy Tinh', 'Rùa và Thỏ', 'Cây khế'], hint: 'Câu chuyện ngụ ngôn nổi tiếng dạy ta "chậm mà chắc"!', category: 'Truyện hay' },
];

export interface UnscrambleWord {
  id: string;
  word: string;
  lang: 'en' | 'vi';
  emoji: string;
  hint: string;
  track: AgeTrack;
}

export const UNSCRAMBLE_WORDS: UnscrambleWord[] = [
  // Age 5 (Tiền tiểu học — từ siêu ngắn 3 chữ cái!)
  { id: 'us-1', word: 'CAT', lang: 'en', emoji: '🐱', hint: 'Con mèo trong tiếng Anh (3 chữ)', track: 'age6' },
  { id: 'us-2', word: 'DOG', lang: 'en', emoji: '🐶', hint: 'Con chó trong tiếng Anh (3 chữ)', track: 'age6' },
  { id: 'us-3', word: 'SUN', lang: 'en', emoji: '☀️', hint: 'Mặt Trời trong tiếng Anh (3 chữ)', track: 'age6' },
  { id: 'us-4', word: 'BEE', lang: 'en', emoji: '🐝', hint: 'Con ong trong tiếng Anh (3 chữ)', track: 'age6' },
  { id: 'us-5', word: 'PIG', lang: 'en', emoji: '🐷', hint: 'Con lợn trong tiếng Anh (3 chữ)', track: 'age6' },
  { id: 'us-6', word: 'COW', lang: 'en', emoji: '🐮', hint: 'Con bò trong tiếng Anh (3 chữ)', track: 'age6' },
  { id: 'us-7', word: 'HAT', lang: 'en', emoji: '👒', hint: 'Cái mũ trong tiếng Anh (3 chữ)', track: 'age6' },
  { id: 'us-8', word: 'RED', lang: 'en', emoji: '❤️', hint: 'Màu đỏ trong tiếng Anh (3 chữ)', track: 'age6' },
  { id: 'us-9', word: 'ONE', lang: 'en', emoji: '1️⃣', hint: 'Số 1 trong tiếng Anh (3 chữ)', track: 'age6' },
  { id: 'us-10', word: 'TWO', lang: 'en', emoji: '2️⃣', hint: 'Số 2 trong tiếng Anh (3 chữ)', track: 'age6' },
  // Grade 3
  { id: 'us-11', word: 'PLANET', lang: 'en', emoji: '🪐', hint: 'Hành tinh trong tiếng Anh', track: 'grade3' },
  { id: 'us-12', word: 'ROCKET', lang: 'en', emoji: '🚀', hint: 'Tên lửa trong tiếng Anh', track: 'grade3' },
  { id: 'us-13', word: 'ROBOT', lang: 'en', emoji: '🤖', hint: 'Người máy trong tiếng Anh', track: 'grade3' },
  { id: 'us-14', word: 'EARTH', lang: 'en', emoji: '🌍', hint: 'Trái Đất trong tiếng Anh', track: 'grade3' },
  { id: 'us-15', word: 'SCHOOL', lang: 'en', emoji: '🏫', hint: 'Trường học trong tiếng Anh', track: 'grade3' },
  { id: 'us-16', word: 'FRIEND', lang: 'en', emoji: '🤝', hint: 'Người bạn trong tiếng Anh', track: 'grade3' },
  { id: 'us-17', word: 'GALAXY', lang: 'en', emoji: '🌌', hint: 'Thiên hà trong tiếng Anh', track: 'grade3' },
  { id: 'us-18', word: 'ENERGY', lang: 'en', emoji: '⚡', hint: 'Năng lượng trong tiếng Anh', track: 'grade3' },
  { id: 'us-19', word: 'SCIENCE', lang: 'en', emoji: '🔬', hint: 'Khoa học trong tiếng Anh', track: 'grade3' },
  { id: 'us-20', word: 'VICTORY', lang: 'en', emoji: '🏆', hint: 'Chiến thắng trong tiếng Anh', track: 'grade3' },
];

export interface TypingPack {
  id: string;
  name: string;
  desc: string;
  lines: string[];
}

export const TYPING_PACKS: TypingPack[] = [
  {
    id: 'home-row',
    name: 'Hàng phím cơ sở (A S D F J K L)',
    desc: 'Làm quen đặt 8 ngón tay chuẩn lên hàng giữa',
    lines: ['asdf jkl', 'dad sad ask', 'fall lad flask', 'as df jk kl'],
  },
  {
    id: 'en-words',
    name: 'Từ vựng Tiếng Anh vui',
    desc: 'Luyện gõ nhanh từ tiếng Anh quen thuộc',
    lines: [
      'star moon sun earth',
      'cat dog fish bird',
      'rocket robot planet space',
      'princess castle rainbow flower',
    ],
  },
  {
    id: 'vi-proverbs',
    name: 'Ca dao & Thành ngữ (không dấu / chuẩn)',
    desc: 'Luyện tốc độ gõ câu ngắn cực vui',
    lines: [
      'co cong mai sat co ngay nen kim',
      'uong nuoc nho nguon',
      'di mot ngay dang hoc mot sang khon',
      'kien tha lau cung day to',
    ],
  },
];

export const KEYBOARD_ROWS: string[][] = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

export function getFingerZone(ch: string): { label: string; color: string } {
  const c = ch.toLowerCase();
  if (c === ' ') return { label: 'Ngón cái (Phím Cách)', color: '#64748b' };
  if ('qaz'.includes(c)) return { label: 'Ngón út trái', color: '#ec4899' };
  if ('wsx'.includes(c)) return { label: 'Ngón áp út trái', color: '#f97316' };
  if ('edc'.includes(c)) return { label: 'Ngón giữa trái', color: '#eab308' };
  if ('rfvtgb'.includes(c)) return { label: 'Ngón trỏ trái', color: '#10b981' };
  if ('yhnujm'.includes(c)) return { label: 'Ngón trỏ phải', color: '#0ea5e9' };
  if ('ik'.includes(c)) return { label: 'Ngón giữa phải', color: '#6366f1' };
  if ('ol'.includes(c)) return { label: 'Ngón áp út phải', color: '#a855f7' };
  return { label: 'Ngón út phải', color: '#f43f5e' };
}
