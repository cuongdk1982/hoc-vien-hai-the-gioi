import { AgeTrack } from '../types';

// ============================================================================
// GROUP 2A: INTERACTIVE SENTENCE BUILDER (XẾP TỪ THÀNH CÂU)
// ============================================================================
export interface SentenceBuilderItem {
  id: string;
  track: AgeTrack;
  emoji: string;
  grammarTag: string;
  meaningVi: string;
  words: string[]; // correct order
  grammarTipVi: string;
}

export const SENTENCE_BUILDER_ITEMS: SentenceBuilderItem[] = [
  // === 5 TUỔI (8 câu ngắn 3–4 từ siêu dễ) ===
  {
    id: 'sb5-1',
    track: 'age6',
    emoji: '🐱',
    grammarTag: 'Mạo từ a / an',
    meaningVi: 'Nó là một chú mèo.',
    words: ['It', 'is', 'a', 'cat.'],
    grammarTipVi: 'Dùng "a" trước từ bắt đầu bằng phụ âm (a cat, a dog).',
  },
  {
    id: 'sb5-2',
    track: 'age6',
    emoji: '🍎',
    grammarTag: 'Mạo từ a / an',
    meaningVi: 'Tớ thích một quả táo.',
    words: ['I', 'like', 'an', 'apple.'],
    grammarTipVi: 'Dùng "an" trước nguyên âm u-e-o-a-i (an apple, an egg)!',
  },
  {
    id: 'sb5-3',
    track: 'age6',
    emoji: '🌟',
    grammarTag: 'Tính từ + Danh từ',
    meaningVi: 'Đây là ngôi sao màu vàng.',
    words: ['This', 'is', 'a', 'yellow', 'star.'],
    grammarTipVi: 'Trong tiếng Anh, màu sắc (yellow) luôn đứng TRƯỚC đồ vật (star)!',
  },
  {
    id: 'sb5-4',
    track: 'age6',
    emoji: '🐶',
    grammarTag: 'Động từ have',
    meaningVi: 'Tớ có một chú chó.',
    words: ['I', 'have', 'a', 'dog.'],
    grammarTipVi: 'Mẫu câu "I have..." dùng để nói mình có đồ vật hoặc thú cưng gì.',
  },
  {
    id: 'sb5-5',
    track: 'age6',
    emoji: '😊',
    grammarTag: 'Cảm xúc (I am...)',
    meaningVi: 'Tớ rất vui vẻ!',
    words: ['I', 'am', 'very', 'happy!'],
    grammarTipVi: '"I" luôn đi cùng "am" (I am happy!).',
  },
  {
    id: 'sb5-6',
    track: 'age6',
    emoji: '🐦',
    grammarTag: 'Động từ can',
    meaningVi: 'Chú chim biết bay.',
    words: ['The', 'bird', 'can', 'fly.'],
    grammarTipVi: 'Sau "can" (có thể/biết làm gì) động từ giữ nguyên (can fly, can jump).',
  },
  {
    id: 'sb5-7',
    track: 'age6',
    emoji: '👑',
    grammarTag: 'Giới thiệu bản thân',
    meaningVi: 'Đây là chiếc vương miện của tớ.',
    words: ['This', 'is', 'my', 'crown.'],
    grammarTipVi: '"This is my..." dùng để giới thiệu đồ vật ở ngay gần mình.',
  },
  {
    id: 'sb5-8',
    track: 'age6',
    emoji: '🐟',
    grammarTag: 'Nhìn thấy (I see...)',
    meaningVi: 'Tớ nhìn thấy một chú cá xanh.',
    words: ['I', 'see', 'a', 'blue', 'fish.'],
    grammarTipVi: 'Màu xanh (blue) đặt ngay trước con cá (fish) → blue fish!',
  },

  // === LỚP 3 — GLOBAL SUCCESS (10 câu ngữ pháp trọng tâm) ===
  {
    id: 'sb3-1',
    track: 'grade3',
    emoji: '📦',
    grammarTag: 'Giới từ vị trí (on / in / under)',
    meaningVi: 'Quyển sách ở trên chiếc bàn học.',
    words: ['The', 'book', 'is', 'on', 'the', 'desk.'],
    grammarTipVi: 'Giới từ "on" = ở trên bề mặt; "in" = ở trong; "under" = ở dưới.',
  },
  {
    id: 'sb3-2',
    track: 'grade3',
    emoji: '🖍️',
    grammarTag: 'Số nhiều (These are...)',
    meaningVi: 'Đây là những cây bút chì của mình.',
    words: ['These', 'are', 'my', 'pencils.'],
    grammarTipVi: 'Số nhiều (từ 2 cái trở lên) dùng "These are..." và thêm "s" vào cuối danh từ!',
  },
  {
    id: 'sb3-3',
    track: 'grade3',
    emoji: '⚽',
    grammarTag: 'Sở thích (like + V-ing)',
    meaningVi: 'Mình thích chơi bóng đá vào giờ ra chơi.',
    words: ['I', 'like', 'playing', 'football.'],
    grammarTipVi: 'Trong Tiếng Anh Lớp 3: sau "like" động từ thêm đuôi "-ing" (like playing, like drawing)!',
  },
  {
    id: 'sb3-4',
    track: 'grade3',
    emoji: '👩‍🏫',
    grammarTag: 'Nghề nghiệp gia đình',
    meaningVi: 'Mẹ của mình là một giáo viên.',
    words: ['My', 'mother', 'is', 'a', 'teacher.'],
    grammarTipVi: 'Trước tên nghề nghiệp số ít nhớ dùng "a" hoặc "an" (a teacher, an engineer).',
  },
  {
    id: 'sb3-5',
    track: 'grade3',
    emoji: '🐈',
    grammarTag: 'Giới từ under',
    meaningVi: 'Chú mèo đang ở dưới cái ghế.',
    words: ['The', 'cat', 'is', 'under', 'the', 'chair.'],
    grammarTipVi: 'Cấu trúc tả vị trí: [Vật/Con vật] + is + in/on/under + [Nơi chốn].',
  },
  {
    id: 'sb3-6',
    track: 'grade3',
    emoji: '🏫',
    grammarTag: 'Hỏi đáp (Is that...?)',
    meaningVi: 'Kia có phải là thư viện trường bạn không?',
    words: ['Is', 'that', 'your', 'school', 'library?'],
    grammarTipVi: 'Khi đặt câu hỏi Yes/No với "is", đảo "Is" lên đầu câu!',
  },
  {
    id: 'sb3-7',
    track: 'grade3',
    emoji: '🦁',
    grammarTag: 'Đang làm gì (Present Continuous)',
    meaningVi: 'Chú sư tử đang chạy rất nhanh.',
    words: ['The', 'lion', 'is', 'running', 'fast.'],
    grammarTipVi: 'Thì Hiện tại tiếp diễn (đang làm gì): is/are + V-ing!',
  },
  {
    id: 'sb3-8',
    track: 'grade3',
    emoji: '🎨',
    grammarTag: 'Hỏi màu sắc số nhiều',
    meaningVi: 'Những hộp bút đó màu gì vậy?',
    words: ['What', 'colour', 'are', 'those', 'boxes?'],
    grammarTipVi: 'Hỏi màu 1 vật dùng "What colour is it?", hỏi nhiều vật dùng "What colour are they/those...?"',
  },
  {
    id: 'sb3-9',
    track: 'grade3',
    emoji: '🧸',
    grammarTag: 'Hỏi số lượng (How many...)',
    meaningVi: 'Bạn có bao nhiêu món đồ chơi?',
    words: ['How', 'many', 'toys', 'do', 'you', 'have?'],
    grammarTipVi: 'Sau "How many" danh từ luôn ở dạng số nhiều (toys, books, cats)!',
  },
  {
    id: 'sb3-10',
    track: 'grade3',
    emoji: '🏸',
    grammarTag: 'Rủ rê (Let us...)',
    meaningVi: 'Chúng mình cùng chơi cầu lông nhé!',
    words: ['Let', 'us', 'play', 'badminton', 'together!'],
    grammarTipVi: '"Let us / Let\'s + động từ nguyên thể" dùng để rủ bạn bè cùng làm gì đó.',
  },
];

// ============================================================================
// GROUP 2B: ENHANCED IPA ARTICULATION & VIETNAMESE MISTAKE CALLOUTS
// ============================================================================
export interface IpaArticulationMeta {
  mouthVi: string;
  tongueVi: string;
  airflowVi: string;
  voicedLabel: 'Hữu thanh (Rung cổ)' | 'Vô thanh (Thổi hơi)';
  vnMistakeVi: string;
}

export const IPA_ARTICULATION_MAP: Record<string, IpaArticulationMeta> = {
  '/iː/': {
    mouthVi: 'Khóe miệng căng rộng sang hai bên như đang cười tươi.',
    tongueVi: 'Đầu lưỡi nâng cao sát vòm miệng trên.',
    airflowVi: 'Kéo dài hơi đều khoảng 1 giây.',
    voicedLabel: 'Hữu thanh (Rung cổ)',
    vnMistakeVi: 'Lỗi người Việt hay gặp: đọc quá ngắn thành /ɪ/ khiến "sheep" (cừu) nghe nhầm thành "ship" (tàu)!',
  },
  '/ɪ/': {
    mouthVi: 'Miệng thả lỏng tự nhiên, không kéo căng.',
    tongueVi: 'Lưỡi hơi hạ thấp hơn âm /iː/.',
    airflowVi: 'Bật ngắn, dứt khoát, hơi nghiêng nhẹ giữa i và ê.',
    voicedLabel: 'Hữu thanh (Rung cổ)',
    vnMistakeVi: 'Đừng kéo dài như chữ "i" tiếng Việt — hãy đọc thật gọn "fish", "ship"!',
  },
  '/æ/': {
    mouthVi: 'Há miệng to cả chiều dọc lẫn chiều ngang.',
    tongueVi: 'Hạ thấp mặt lưỡi sát đáy miệng.',
    airflowVi: 'Đọc nhanh pha giữa "a" và "e" (a-bẹt).',
    voicedLabel: 'Hữu thanh (Rung cổ)',
    vnMistakeVi: 'Hay đọc nhầm thành "e" thường khiến "bad" nghe giống "bed" hoặc "pan" giống "pen"!',
  },
  '/ʌ/': {
    mouthVi: 'Miệng mở vừa phải, thả lỏng cằm.',
    tongueVi: 'Lưỡi nằm tự nhiên ở giữa khoang miệng.',
    airflowVi: 'Phát âm ngắn, gọn như "ă/â".',
    voicedLabel: 'Hữu thanh (Rung cổ)',
    vnMistakeVi: 'Hay đọc nhầm thành "a" mở rộng khiến "cut" nghe giống "cat" hoặc "cup" giống "cap"!',
  },
  '/uː/': {
    mouthVi: 'Chu hai môi tròn nhỏ lại như đang huýt sáo.',
    tongueVi: 'Kéo nhẹ phần gốc lưỡi lùi về phía sau.',
    airflowVi: 'Kéo dài đều âm "u" tròn trịa.',
    voicedLabel: 'Hữu thanh (Rung cổ)',
    vnMistakeVi: 'Nhớ chu tròn môi rõ ràng — tránh để môi bẹt làm âm "moon", "blue" bị cứng!',
  },
  '/ɑː/': {
    mouthVi: 'Há miệng rộng như khi bác sĩ khám họng nói "Aaa".',
    tongueVi: 'Lưỡi hạ thấp sâu về phía sau.',
    airflowVi: 'Giữ âm trầm, sâu và kéo dài.',
    voicedLabel: 'Hữu thanh (Rung cổ)',
    vnMistakeVi: 'Đừng đọc ngắn cộc lốc — kéo dài rõ âm /ɑː/ trong "star", "car"!',
  },
  '/eɪ/': {
    mouthVi: 'Bắt đầu ở khẩu hình chữ "ê" rồi khép nhẹ sang "i".',
    tongueVi: 'Lưỡi trượt nâng nhẹ từ giữa lên cao.',
    airflowVi: 'Nối liền 2 âm mượt mà không ngắt quãng.',
    voicedLabel: 'Hữu thanh (Rung cổ)',
    vnMistakeVi: 'Hay đọc cứng thành "ê" đơn (ví dụ "cake" đọc thành "kếc") — nhớ lướt nhẹ đuôi "-i"!',
  },
  '/aɪ/': {
    mouthVi: 'Mở miệng chữ "a" rồi thu nhẹ sang "i".',
    tongueVi: 'Lưỡi trượt nhanh từ thấp lên cao.',
    airflowVi: 'Giữ âm đầu rõ rồi nối mượt sang /ɪ/.',
    voicedLabel: 'Hữu thanh (Rung cổ)',
    vnMistakeVi: 'Nhớ bật thêm âm cuối (như /t/ trong "kite") để không bị thiếu đuôi từ!',
  },
  '/aʊ/': {
    mouthVi: 'Mở miệng rộng chữ "a" rồi chu tròn môi về "u".',
    tongueVi: 'Lưỡi lùi nhẹ về sau khi chu môi.',
    airflowVi: 'Chuyển khẩu hình tròn rõ ràng (ao-u).',
    voicedLabel: 'Hữu thanh (Rung cổ)',
    vnMistakeVi: 'Đừng quên âm gió cuối /s/ trong "house" hoặc /d/ trong "cloud"!',
  },
  '/θ/': {
    mouthVi: 'Hé nhẹ hai hàm răng vừa đủ đặt chóp lưỡi.',
    tongueVi: 'Đặt nhẹ đầu lưỡi thò ra giữa 2 hàm răng trên – dưới.',
    airflowVi: 'Thổi luồng gió nhẹ qua kẽ răng, KHÔNG rung cổ họng.',
    voicedLabel: 'Vô thanh (Thổi hơi)',
    vnMistakeVi: 'Lỗi kinh điển nhất: đọc thành "thờ" tiếng Việt khiến "three" (số 3) biến thành "tree" (cái cây)!',
  },
  '/ʃ/': {
    mouthVi: 'Chu môi tròn hướng về phía trước như ra hiệu "Suỵt!".',
    tongueVi: 'Nâng thân lưỡi gần vòm miệng (không chạm kín).',
    airflowVi: 'Đẩy luồng gió đều, mượt và mạnh.',
    voicedLabel: 'Vô thanh (Thổi hơi)',
    vnMistakeVi: 'Hay đọc thành /s/ bẹt môi khiến "she" giống "see" hoặc "shoe" giống "Sue"!',
  },
  '/tʃ/': {
    mouthVi: 'Chu tròn môi giống /ʃ/ nhưng khép chặn hơi trước khi bật.',
    tongueVi: 'Đầu lưỡi chạm lợi trên rồi bật nhanh xuống.',
    airflowVi: 'Bật luồng gió mạnh dứt khoát (không rung cổ).',
    voicedLabel: 'Vô thanh (Thổi hơi)',
    vnMistakeVi: 'Khác chữ "ch" tiếng Việt ở chỗ có lực chu môi và bật hơi gió rõ ("chair", "cheese")!',
  },
};

// ============================================================================
// GROUP 3: "HỌC TIẾNG ANH CÙNG CON" — 6 FAMILY ROLEPLAY SCRIPTS (10 MIN/DAY)
// ============================================================================
export interface RoleplayLine {
  role: 'parent' | 'child';
  en: string;
  vi: string;
  gestureVi: string;
}

export interface FamilyRoleplayScript {
  id: string;
  emoji: string;
  titleVi: string;
  titleEn: string;
  durationVi: string;
  propVi: string;
  lines: RoleplayLine[];
}

export const FAMILY_ROLEPLAY_SCRIPTS: FamilyRoleplayScript[] = [
  {
    id: 'fr-morning',
    emoji: '🌅',
    titleVi: 'Ngày 1: Chào Buổi Sáng Vui Vẻ',
    titleEn: 'Good Morning Sunshine!',
    durationVi: '10 phút • Cả nhà cùng đóng vai',
    propVi: 'Chiếc gối bông hoặc khăn mặt nhỏ',
    lines: [
      { role: 'parent', en: 'Good morning, sweetheart! Time to wake up!', vi: 'Chào buổi sáng con yêu! Đến giờ thức dậy rồi!', gestureVi: '🙌 Dang hai tay vươn vai thật cao và mỉm cười' },
      { role: 'child', en: 'Good morning, Mom and Dad! I am ready!', vi: 'Con chào bố mẹ buổi sáng! Con sẵn sàng rồi ạ!', gestureVi: '👋 Vẫy tay chào thật tươi' },
      { role: 'parent', en: 'Let us brush our teeth and wash our face.', vi: 'Chúng mình cùng đánh răng và rửa mặt nào.', gestureVi: '🪥 Giả vờ cầm bàn chải chải răng vui nhộn' },
      { role: 'child', en: 'Yes! Look at my shiny white teeth!', vi: 'Vâng ạ! Nhìn hàm răng trắng sáng của con nè!', gestureVi: '😁 Cười khoe hàm răng thật tươi' },
      { role: 'parent', en: 'Good job! Have a wonderful day!', vi: 'Giỏi lắm! Chúc con một ngày tuyệt vời!', gestureVi: '👏 Đập tay High-Five thật kêu!' },
    ],
  },
  {
    id: 'fr-toys',
    emoji: '🧸',
    titleVi: 'Ngày 2: Chơi Trốn Tìm Với Thú Bông',
    titleEn: 'Peek-a-Boo with Teddy!',
    durationVi: '10 phút • Hợp cả bé 5 tuổi & Lớp 3',
    propVi: 'Một chú thú bông (gấu/thỏ/mèo) và chiếc túi vải',
    lines: [
      { role: 'parent', en: 'Close your eyes! I have a surprise in this bag.', vi: 'Nhắm mắt lại nào! Bố/Mẹ có bất ngờ trong túi này.', gestureVi: '🙈 Lấy 2 tay che mắt rồi lắc nhẹ chiếc túi' },
      { role: 'child', en: 'Ooh! What is inside the bag?', vi: 'Ôi! Có gì ở bên trong chiếc túi thế ạ?', gestureVi: '🤔 Nghiêng đầu tò mò đặt tay lên cằm' },
      { role: 'parent', en: 'Peek-a-boo! It is a cute teddy bear!', vi: 'Ú òa! Là một chú gấu bông dễ thương!', gestureVi: '🧸 Giơ chú thú bông nhảy ra bất ngờ!' },
      { role: 'child', en: 'Hello Teddy! I love my soft bear!', vi: 'Chào bạn Gấu! Tớ yêu chú gấu mềm mại quá!', gestureVi: '🤗 Ôm chặt chú thú bông vào lòng' },
      { role: 'parent', en: 'What colour is your teddy bear?', vi: 'Chú gấu bông của con màu gì thế?', gestureVi: '👉 Chỉ tay vào chú thú bông' },
      { role: 'child', en: 'It is brown and very cute!', vi: 'Bạn ấy màu nâu và siêu dễ thương ạ!', gestureVi: '💖 Tạo hình trái tim bằng hai tay' },
    ],
  },
  {
    id: 'fr-breakfast',
    emoji: '🥛',
    titleVi: 'Ngày 3: Bữa Sáng Dinh Dưỡng',
    titleEn: 'Yummy Breakfast Together',
    durationVi: '10 phút • Thực hành ngay tại bàn ăn',
    propVi: 'Cốc sữa, quả chuối hoặc lát bánh mì thật',
    lines: [
      { role: 'parent', en: 'Are you hungry? Breakfast is ready!', vi: 'Con đói bụng chưa? Bữa sáng xong rồi nè!', gestureVi: '🍽️ Xoa nhẹ bụng tỏ vẻ đói bụng' },
      { role: 'child', en: 'Yes, I am hungry! What do we have today?', vi: 'Dạ con đói rồi! Hôm nay nhà mình ăn gì ạ?', gestureVi: '😋 Liếm môi hào hứng' },
      { role: 'parent', en: 'We have warm milk, bread, and sweet bananas.', vi: 'Chúng ta có sữa ấm, bánh mì và chuối ngọt.', gestureVi: '🥛 Chỉ lần lượt vào từng món trên bàn' },
      { role: 'child', en: 'Please give me some milk. Thank you!', vi: 'Cho con xin một ít sữa ạ. Con cảm ơn!', gestureVi: '🙏 Đưa hai tay lễ phép nhận cốc sữa' },
      { role: 'parent', en: 'You are welcome! Eat well and grow tall!', vi: 'Không có chi! Ăn ngon chóng lớn nhé!', gestureVi: '💪 Giơ cánh tay thể hiện siêu khỏe' },
    ],
  },
  {
    id: 'fr-colors',
    emoji: '🎨',
    titleVi: 'Ngày 4: Thám Tử Săn Màu Quanh Nhà',
    titleEn: 'Color Detective at Home',
    durationVi: '10 phút • Vận động vui trong phòng',
    propVi: 'Đồ vật màu Đỏ, Xanh, Vàng có sẵn trong nhà',
    lines: [
      { role: 'parent', en: 'Let us play Color Detective! Can you find something red?', vi: 'Chơi Thám Tử Màu Sắc nào! Con tìm giúp vật màu đỏ nhé?', gestureVi: '🔍 Khum tay làm kính lúp soi quanh phòng' },
      { role: 'child', en: 'Look! This apple is red!', vi: 'Nhìn kìa! Quả táo này màu đỏ ạ!', gestureVi: '🏃 Chạy chạm vào 1 đồ vật màu đỏ thật' },
      { role: 'parent', en: 'Awesome! Now touch something blue!', vi: 'Tuyệt vời! Giờ chạm vào một vật màu xanh dương nào!', gestureVi: '🔵 Vỗ tay cổ vũ bé' },
      { role: 'child', en: 'Here it is! My blue cup!', vi: 'Đây rồi ạ! Chiếc cốc màu xanh của con!', gestureVi: '🎉 Giơ cao đồ vật vừa tìm được' },
      { role: 'parent', en: 'You are a super color detective!', vi: 'Con đúng là siêu thám tử màu sắc!', gestureVi: '🏆 Khen thưởng cái ôm thật ấm áp' },
    ],
  },
  {
    id: 'fr-park',
    emoji: '🌳',
    titleVi: 'Ngày 5: Đi Công Viên Cuối Tuần',
    titleEn: 'Fun Time at the Park',
    durationVi: '10 phút • Hội thoại ngoài trời',
    propVi: 'Một quả bóng nhỏ hoặc chiếc mũ',
    lines: [
      { role: 'parent', en: 'The weather is sunny today! Shall we go to the park?', vi: 'Hôm nay trời nắng đẹp quá! Mình đi công viên nhé?', gestureVi: '☀️ Nhìn lên bầu trời và che nắng' },
      { role: 'child', en: 'Hooray! Can I bring my ball?', vi: 'Hoan hô! Con mang theo quả bóng được không ạ?', gestureVi: '🙌 Nhảy lên reo vui' },
      { role: 'parent', en: 'Sure! Put on your hat and shoes first.', vi: 'Chắc chắn rồi! Con đội mũ và đi giày trước nhé.', gestureVi: '👒 Giả vờ đội mũ lên đầu' },
      { role: 'child', en: 'Let us kick the ball together! Catch it!', vi: 'Cùng đá bóng nào! Bắt lấy bóng nè!', gestureVi: '⚽ Làm động tác chuyền bóng vui nhộn' },
      { role: 'parent', en: 'Nice pass! Playing together is so fun!', vi: 'Đường chuyền đẹp quá! Chơi cùng nhau thật vui!', gestureVi: '👏 Vỗ tay hoan hô!' },
    ],
  },
  {
    id: 'fr-bedtime',
    emoji: '🌙',
    titleVi: 'Ngày 6: Chúc Ngủ Ngon & Đọc Truyện',
    titleEn: 'Sweet Dreams at Bedtime',
    durationVi: '10 phút • Gắn kết trước giờ đi ngủ',
    propVi: 'Chăn ấm và 1 cuốn truyện tranh',
    lines: [
      { role: 'parent', en: 'Look outside! The moon and stars are shining.', vi: 'Nhìn ra ngoài kìa! Mặt Trăng và ngôi sao đang tỏa sáng.', gestureVi: '✨ Chỉ tay lên cửa sổ và vẫy nhẹ ngón tay như sao lấp lánh' },
      { role: 'child', en: 'Can we read a bedtime story, please?', vi: 'Mình đọc một câu chuyện trước khi ngủ được không ạ?', gestureVi: '📖 Mở hai lòng bàn tay như cuốn sách' },
      { role: 'parent', en: 'Of course! Which story do you want tonight?', vi: 'Tất nhiên rồi! Tối nay con muốn nghe truyện nào?', gestureVi: '🤗 Vòng tay ôm bé ngồi cạnh' },
      { role: 'child', en: 'I love you so much! Good night!', vi: 'Con yêu bố mẹ rất nhiều! Chúc ngủ ngon ạ!', gestureVi: '💋 Gửi một nụ hôn gió thật ngọt ngào' },
      { role: 'parent', en: 'I love you too! Sweet dreams, my superstar!', vi: 'Bố mẹ cũng yêu con! Ngủ ngon mơ đẹp nhé siêu sao!', gestureVi: '🌙 Đắp chăn nhẹ nhàng và tắt đèn' },
    ],
  },
];
