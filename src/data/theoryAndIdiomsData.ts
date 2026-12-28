import { AgeTrack, SubjectId } from '../types';

export interface DailyIdiom {
  phrase: string;
  emoji: string;
  meaning: string;
  example: string;
}

export const DAILY_IDIOMS: DailyIdiom[] = [
  { phrase: 'Có công mài sắt, có ngày nên kim', emoji: '✨', meaning: 'Kiên trì chăm chỉ luyện tập mỗi ngày thì việc khó mấy cũng thành công!', example: 'Mỗi ngày tập viết và làm Toán đều đặn, con sẽ giỏi lên từng ngày!' },
  { phrase: 'Học ăn, học nói, học gói, học mở', emoji: '🌸', meaning: 'Rèn luyện từ những điều nhỏ bé hằng ngày như lễ phép, nói năng dịu dàng và gọn gàng.', example: 'Biết cảm ơn, xin lỗi và tự xếp cặp sách là đã thực hành câu tục ngữ này rồi!' },
  { phrase: 'Uống nước nhớ nguồn', emoji: '💧', meaning: 'Luôn ghi nhớ công ơn của ông bà, bố mẹ, thầy cô và những người giúp đỡ mình.', example: 'Chúc mừng ngày 20/11 thầy cô và lễ phép với ông bà.' },
  { phrase: 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao', emoji: '⛰️', meaning: 'Đoàn kết, hợp sức cùng nhau sẽ tạo nên sức mạnh to lớn!', example: 'Hai anh em cùng hợp sức đánh Boss là ví dụ tuyệt vời!' },
  { phrase: 'Thất bại là mẹ thành công', emoji: '🚀', meaning: 'Đừng buồn khi làm sai — mỗi lần sửa lỗi giúp bộ não thông minh hơn!', example: 'Ôn lại câu sai trong Sổ Tay giúp con lần sau làm đúng 100%!' },
  { phrase: 'Đi một ngày đàng, học một sàng khôn', emoji: '🌍', meaning: 'Chịu khó quan sát, đọc sách và khám phá thế giới sẽ học được rất nhiều điều hay.', example: 'Mở Quả Địa Cầu khám phá các nước là đang học thêm một sàng khôn đấy!' },
  { phrase: 'Lá lành đùm lá rách', emoji: '🍃', meaning: 'Người may mắn, khỏe mạnh hãy yêu thương, chia sẻ và giúp đỡ người gặp khó khăn.', example: 'Chia sẻ sách truyện, đồ chơi với các bạn có hoàn cảnh khó khăn.' },
  { phrase: 'Lời nói chẳng mất tiền mua, lựa lời mà nói cho vừa lòng nhau', emoji: '💬', meaning: 'Nói chuyện dịu dàng, lịch sự sẽ khiến mọi người đều vui vẻ, yêu quý nhau hơn.', example: 'Khi muốn mượn đồ của anh/em, hãy nói nhẹ nhàng: "Cho em mượn nhé!"' },
  { phrase: 'Kiến tha lâu cũng đầy tổ', emoji: '🐜', meaning: 'Tích lũy từng chút kiến thức mỗi ngày, lâu dần sẽ có kho tri thức khổng lồ!', example: 'Chỉ cần đúng 20 câu mỗi ngày, một tháng con đã giỏi thêm 600 câu hỏi!' },
  { phrase: 'Gần mực thì đen, gần đèn thì rạng', emoji: '💡', meaning: 'Chơi với bạn chăm ngoan, học hỏi thói quen tốt sẽ giúp ta ngày càng tiến bộ.', example: 'Cùng bạn rủ nhau đọc sách và tập thể thao mỗi chiều.' },
  { phrase: 'Ăn quả nhớ kẻ trồng cây', emoji: '🌳', meaning: 'Khi hưởng thành quả ngọt ngào, hãy biết ơn người đã vất vả tạo ra nó.', example: 'Ăn cơm ngon không bỏ thừa để trân trọng công sức bác nông dân và bố mẹ.' },
  { phrase: 'Tiên học lễ, hậu học văn', emoji: '🏫', meaning: 'Trước hết hãy học cách làm người lễ phép, ngoan ngoãn, rồi học giỏi tri thức.', example: 'Khoanh tay chào người lớn và lắng nghe khi thầy cô giảng bài.' },
  { phrase: 'Chậm mà chắc', emoji: '🐢', meaning: 'Làm cẩn thận, đọc kỹ đề bài sẽ chính xác hơn là làm vội vàng hấp tấp!', example: 'Như bác Rùa thắng Thỏ — đọc kỹ câu hỏi sẽ tránh bị mất điểm oan.' },
  { phrase: 'Ở hiền gặp lành', emoji: '🌈', meaning: 'Sống lương thiện, tốt bụng sẽ luôn gặp được những điều tốt đẹp và may mắn.', example: 'Giống như người em hiền lành trong truyện Cây Khế Thần Kỳ.' },
];

export function getTodayIdiom(offset = 0): DailyIdiom {
  const now = new Date();
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  );
  const idx = ((dayOfYear + offset) % DAILY_IDIOMS.length + DAILY_IDIOMS.length) % DAILY_IDIOMS.length;
  return DAILY_IDIOMS[idx];
}

export interface TheoryCard {
  title: string;
  emoji: string;
  bullets: string[];
  example: string;
}

export const THEORY_BY_TRACK: Record<AgeTrack, Record<SubjectId, TheoryCard[]>> = {
  age6: {
    math: [
      {
        title: 'Mẹo Cộng – Trừ Nhanh Trong 20',
        emoji: '➕',
        bullets: [
          'Cộng thêm: Đếm tiến bắt đầu từ số lớn hơn (vd: 8 + 3 → đếm tiếp 9, 10, 11).',
          'Tạo nhóm 10 thần kỳ: 9 + 4 = (9 + 1) + 3 = 10 + 3 = 13.',
          'Số liền sau = số đó + 1; Số liền trước = số đó − 1.',
        ],
        example: 'Ví dụ: 7 + 5 = (7 + 3) + 2 = 10 + 2 = 12.',
      },
      {
        title: 'So Sánh Số (<, >, =) & Xem Đồng Hồ',
        emoji: '⏰',
        bullets: [
          'Dấu miệng cá sấu (>, <) luôn há miệng về phía số LỚN HƠN!',
          'Xem giờ đúng: Kim dài (phút) chỉ đúng số 12, kim ngắn (giờ) chỉ số nào là mấy giờ đó.',
        ],
        example: 'Ví dụ: 15 > 9 (15 lớn hơn 9); Kim ngắn chỉ số 8, kim dài chỉ 12 → 8 giờ đúng.',
      },
      {
        title: 'Nhận Biết Hình Học Cơ Bản',
        emoji: '🔺',
        bullets: [
          'Hình tròn: Không có cạnh thẳng, lăn tròn được (như chiếc bánh, mặt trời).',
          'Hình tam giác: Có 3 cạnh và 3 góc nhọn.',
          'Hình vuông: 4 cạnh bằng nhau; Hình chữ nhật: 2 cạnh dài và 2 cạnh ngắn.',
        ],
        example: 'Ví dụ: Mặt đồng hồ hình tròn, chiếc bảng lớp hình chữ nhật.',
      },
    ],
    vietnamese: [
      {
        title: 'Luật Chính Tả Vàng: c / k / q & g / gh & ng / ngh',
        emoji: '✨',
        bullets: [
          'Chữ k, gh, ngh CHỈ đứng trước 3 bạn: i, e, ê (vd: kiến, kẻ, kể; ghi, ghế; nghỉ, nghe, nghệ).',
          'Chữ c, g, ng đứng trước các nguyên âm còn lại (a, ă, â, o, ô, ơ, u, ư).',
          'Chữ q luôn đi cặp thân thiết với u → qu (quả, quê, quần).',
        ],
        example: 'Mẹo nhớ: "Em i, e, ê thích đi cùng k, gh, ngh!"',
      },
      {
        title: '5 Dấu Thanh Trong Tiếng Việt',
        emoji: '🎵',
        bullets: [
          'Sắc (´): đi lên (cá, lá). Huyền (`): đi xuống (bà, gà).',
          'Hỏi (ˀ): cong hỏi (thỏ, cỏ). Ngã (~): lượn sóng (gỗ, sữa).',
          'Nặng (.): chấm dưới chân (mẹ, vịt). Không dấu là thanh ngang (ba, hoa).',
        ],
        example: 'Ví dụ: ma – má – mà – mả – mã – mạ.',
      },
    ],
    english: [
      {
        title: 'Chào Hỏi & Màu Sắc Quen Thuộc',
        emoji: '🌈',
        bullets: [
          'Hello / Hi (Xin chào) • Goodbye / Bye (Tạm biệt) • Thank you (Cảm ơn).',
          'Red (đỏ), Blue (xanh dương), Yellow (vàng), Green (xanh lá), Pink (hồng), Orange (cam).',
        ],
        example: 'Mẫu câu: "It is a pink flower." (Đó là một bông hoa màu hồng).',
      },
      {
        title: 'Số Đếm 1–10 & Con Vật Đáng Yêu',
        emoji: '🐱',
        bullets: [
          '1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten.',
          'Cat (mèo), Dog (chó), Bird (chim), Fish (cá), Duck (vịt), Rabbit (thỏ).',
        ],
        example: 'Mẫu câu: "I have two cats." (Tớ có hai chú mèo).',
      },
    ],
    logic: [
      {
        title: 'Mẹo Tìm Quy Luật & So Sánh Nhanh',
        emoji: '🧠',
        bullets: [
          'Quy luật lặp lại: Đọc to dãy hình (vd: 🌸 ⭐ 🌸 ⭐ → tiếp theo là 🌸!).',
          'Tìm vật khác loại: Chia nhóm theo công dụng (đồ ăn / đồ chơi / con vật / phương tiện).',
        ],
        example: 'Ví dụ: Trong "Táo, Chuối, Cam, Xe đạp" → Xe đạp khác loại vì không ăn được!',
      },
    ],
    lifeskills: [
      {
        title: '3 Số Điện Thoại Khẩn Cấp & Quy Tắc An Toàn',
        emoji: '🛡️',
        bullets: [
          '113: Công an • 114: Cứu hỏa • 115: Cấp cứu • 111: Bảo vệ trẻ em.',
          'Không nhận quà, không mở cửa, không đi theo người lạ mặt.',
          'Đèn đỏ dừng lại, đèn xanh được đi; luôn đội mũ bảo hiểm khi ngồi xe máy.',
        ],
        example: 'Nếu bị lạc ở siêu thị: Đứng yên nơi sáng và nhờ bác bảo vệ / nhân viên mặc đồng phục!',
      },
    ],
  },
  grade3: {
    math: [
      {
        title: 'Thứ Tự Thực Hiện Phép Tính & Tìm X',
        emoji: '🧮',
        bullets: [
          'Có ngoặc ( ) → tính trong ngoặc trước!',
          'Không có ngoặc → Nhân (×), Chia (÷) làm TRƯỚC; Cộng (+), Trừ (−) làm SAU (từ trái sang phải).',
          'Tìm số hạng chưa biết = Tổng − số hạng đã biết; Tìm thừa số = Tích ÷ thừa số đã biết.',
        ],
        example: 'Ví dụ: 24 + 6 × 5 = 24 + 30 = 54 (KHÔNG lấy 24 + 6 trước!).',
      },
      {
        title: 'Công Thức Chu Vi & Diện Tích Lớp 3',
        emoji: '📐',
        bullets: [
          'Chu vi hình chữ nhật: P = (Chiều dài + Chiều rộng) × 2 (cùng đơn vị đo!).',
          'Diện tích hình chữ nhật: S = Chiều dài × Chiều rộng.',
          'Hình vuông cạnh a: Chu vi P = a × 4; Diện tích S = a × a.',
        ],
        example: 'HCN dài 8 cm, rộng 5 cm → Chu vi = (8 + 5) × 2 = 26 cm; Diện tích = 8 × 5 = 40 cm².',
      },
      {
        title: 'Đổi Đơn Vị Đo Độ Dài, Khối Lượng & Thời Gian',
        emoji: '📏',
        bullets: [
          '1 km = 1.000 m • 1 m = 10 dm = 100 cm = 1.000 mm • 1 cm = 10 mm.',
          '1 kg = 1.000 g • 1 lít = 1.000 ml • 1 giờ = 60 phút • 1 năm = 12 tháng.',
          'Gấp lên n lần → nhân n; Giảm đi n lần → chia n.',
        ],
        example: 'Ví dụ: 2 m 35 cm = 235 cm; 1/4 của 36 là 36 : 4 = 9.',
      },
    ],
    vietnamese: [
      {
        title: 'Biện Pháp So Sánh & Nhân Hóa',
        emoji: '🎨',
        bullets: [
          'So sánh: Dùng từ "như, là, giống như, tựa như" để ví sự vật A với B (vd: Trăng tròn NHƯ chiếc đĩa bạc).',
          'Nhân hóa: Gọi hoặc tả con vật, cây cối bằng từ ngữ của người (vd: Ông Mặt Trời thức dậy, chị Gió thì thầm).',
        ],
        example: 'Mẹo nhớ: Có "như/tựa" → So sánh; Vật biết nói, cười, mặc áo → Nhân hóa!',
      },
      {
        title: '4 Kiểu Câu & Mẹo Chính Tả Hay Nhầm',
        emoji: '📖',
        bullets: [
          'Câu kể (.) • Câu hỏi (?) • Câu cảm (!) thể hiện cảm xúc • Câu khiến (! / .) nhờ vả, đề nghị.',
          'Chú ý phân biệt l/n (nồi cơm / lời nói), ch/tr (con trâu / chú chó), s/x (ngôi sao / xe đạp), dấu hỏi/ngã.',
        ],
        example: 'Ví dụ: "Đẹp quá đi mất!" → Câu cảm; "Bạn đi đâu thế?" → Câu hỏi.',
      },
    ],
    english: [
      {
        title: 'Động Từ To Be (am / is / are) & Mạo Từ (a / an)',
        emoji: '🗣️',
        bullets: [
          'I → am • He / She / It / 1 vật → is • You / We / They / nhiều vật → are.',
          'Dùng "an" trước từ bắt đầu bằng 5 nguyên âm U, E, O, A, I (uể oải!): an apple, an orange, an umbrella.',
          'Dùng "a" trước phụ âm: a book, a rocket, a robot.',
        ],
        example: 'Ví dụ: "She is my sister." • "There are three planets." • "I have an apple."',
      },
      {
        title: 'Từ Để Hỏi Wh-Questions Quan Trọng (IOE Lớp 3)',
        emoji: '❓',
        bullets: [
          'What (Cái gì) • Who (Ai) • Where (Ở đâu) • When (Khi nào) • How old (Mấy tuổi) • How many (Bao nhiêu).',
          'Like + V-ing / Danh từ: "I like playing football / I like science."',
        ],
        example: 'Ví dụ: "Where is the library?" (Thư viện ở đâu?) — "It is on the second floor."',
      },
    ],
    logic: [
      {
        title: 'Tư Duy Dãy Số, Rút Về Đơn Vị & Khoa Học Vũ Trụ',
        emoji: '🪐',
        bullets: [
          'Dãy số thông minh: Kiểm tra hiệu giữa 2 số liên tiếp (+2, +3, +5...) hoặc nhân đôi (×2).',
          'Bài toán rút về đơn vị: Bước 1 tìm giá trị 1 phần (chia) → Bước 2 tìm nhiều phần (nhân).',
          '8 hành tinh theo thứ tự gần Mặt Trời: Thủy – Kim – Trái Đất – Hỏa – Mộc – Thổ – Thiên Vương – Hải Vương.',
        ],
        example: 'Ví dụ: 5 hộp có 40 bút → 1 hộp có 40 : 5 = 8 bút → 3 hộp có 8 × 3 = 24 bút.',
      },
    ],
    lifeskills: [
      {
        title: 'An Toàn Mạng, Phòng Cháy & Nguyên Tắc 3R',
        emoji: '🛡️',
        bullets: [
          'An toàn mạng: Không gửi mật khẩu, địa chỉ nhà hay bấm link nhận quà miễn phí từ người lạ.',
          'Thoát hiểm cháy: Dùng khăn ướt che mũi, cúi thấp đi cầu thang bộ (KHÔNG dùng thang máy), gọi 114.',
          '3R bảo vệ Trái Đất: Reduce (Giảm thiểu) – Reuse (Tái sử dụng) – Recycle (Tái chế).',
        ],
        example: 'Quy tắc 20-20-20: Cứ 20 phút dùng máy tính, nhìn xa 6 mét trong 20 giây!',
      },
    ],
  },
};
