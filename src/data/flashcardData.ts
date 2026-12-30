import { AgeTrack } from '../types';

export interface FlashcardItem {
  id: string;
  word: string;
  ipa: string;
  vi: string;
  emoji: string;
  exampleEn: string;
  exampleVi: string;
  deckId: string;
  track: 'age6' | 'grade3' | 'both';
}

export interface FlashcardDeckMeta {
  id: string;
  titleVi: string;
  emoji: string;
  badge: string;
  track: 'age6' | 'grade3' | 'both';
}

export const FLASHCARD_DECKS: FlashcardDeckMeta[] = [
  { id: 'animals', titleVi: 'Động vật dễ thương', emoji: '🐾', badge: '5 tuổi & Lớp 3', track: 'both' },
  { id: 'colors-fruits', titleVi: 'Màu sắc & Trái cây', emoji: '🍓', badge: '5 tuổi & Lớp 3', track: 'both' },
  { id: 'family-home', titleVi: 'Gia đình & Đồ vật', emoji: '🏡', badge: 'Cơ bản', track: 'both' },
  { id: 'school-g3', titleVi: 'Trường học Lớp 3', emoji: '🏫', badge: 'Lớp 3', track: 'grade3' },
  { id: 'actions-sports', titleVi: 'Hoạt động & Thể thao', emoji: '⚽', badge: 'Lớp 3', track: 'grade3' },
  { id: 'space-nature', titleVi: 'Vũ trụ & Thiên nhiên', emoji: '🚀', badge: 'Lớp 3', track: 'grade3' },
];

export const FLASHCARD_ITEMS: FlashcardItem[] = [
  // 1. Animals (8)
  { id: 'fc-cat', word: 'cat', ipa: '/kæt/', vi: 'con mèo', emoji: '🐱', exampleEn: 'The cat is cute.', exampleVi: 'Chú mèo thật dễ thương.', deckId: 'animals', track: 'both' },
  { id: 'fc-dog', word: 'dog', ipa: '/dɒɡ/', vi: 'con chó', emoji: '🐶', exampleEn: 'My dog can run fast.', exampleVi: 'Chú chó của con chạy rất nhanh.', deckId: 'animals', track: 'both' },
  { id: 'fc-duck', word: 'duck', ipa: '/dʌk/', vi: 'con vịt', emoji: '🦆', exampleEn: 'A yellow duck swims.', exampleVi: 'Một chú vịt vàng đang bơi.', deckId: 'animals', track: 'both' },
  { id: 'fc-fish', word: 'fish', ipa: '/fɪʃ/', vi: 'con cá', emoji: '🐟', exampleEn: 'The fish lives in water.', exampleVi: 'Con cá sống ở dưới nước.', deckId: 'animals', track: 'both' },
  { id: 'fc-bird', word: 'bird', ipa: '/bɜːd/', vi: 'con chim', emoji: '🐦', exampleEn: 'The bird can fly high.', exampleVi: 'Chú chim có thể bay cao.', deckId: 'animals', track: 'both' },
  { id: 'fc-rabbit', word: 'rabbit', ipa: '/ˈræb.ɪt/', vi: 'con thỏ', emoji: '🐰', exampleEn: 'The white rabbit jumps.', exampleVi: 'Chú thỏ trắng đang nhảy.', deckId: 'animals', track: 'both' },
  { id: 'fc-lion', word: 'lion', ipa: '/ˈlaɪ.ən/', vi: 'sư tử', emoji: '🦁', exampleEn: 'The lion is strong.', exampleVi: 'Chú sư tử rất khỏe mạnh.', deckId: 'animals', track: 'both' },
  { id: 'fc-monkey', word: 'monkey', ipa: '/ˈmʌŋ.ki/', vi: 'con khỉ', emoji: '🐵', exampleEn: 'The monkey likes bananas.', exampleVi: 'Chú khỉ thích ăn chuối.', deckId: 'animals', track: 'both' },

  // 2. Colors & Fruits (8)
  { id: 'fc-apple', word: 'apple', ipa: '/ˈæp.əl/', vi: 'quả táo', emoji: '🍎', exampleEn: 'I eat a red apple.', exampleVi: 'Con ăn một quả táo đỏ.', deckId: 'colors-fruits', track: 'both' },
  { id: 'fc-banana', word: 'banana', ipa: '/bəˈnɑː.nə/', vi: 'quả chuối', emoji: '🍌', exampleEn: 'The banana is yellow.', exampleVi: 'Quả chuối có màu vàng.', deckId: 'colors-fruits', track: 'both' },
  { id: 'fc-orange', word: 'orange', ipa: '/ˈɒr.ɪndʒ/', vi: 'quả cam', emoji: '🍊', exampleEn: 'This orange is sweet.', exampleVi: 'Quả cam này rất ngọt.', deckId: 'colors-fruits', track: 'both' },
  { id: 'fc-grape', word: 'grape', ipa: '/ɡreɪp/', vi: 'quả nho', emoji: '🍇', exampleEn: 'I like purple grapes.', exampleVi: 'Con thích những quả nho tím.', deckId: 'colors-fruits', track: 'both' },
  { id: 'fc-pink', word: 'pink', ipa: '/pɪŋk/', vi: 'màu hồng', emoji: '🌸', exampleEn: 'She has a pink dress.', exampleVi: 'Bé có một chiếc váy màu hồng.', deckId: 'colors-fruits', track: 'both' },
  { id: 'fc-blue', word: 'blue', ipa: '/bluː/', vi: 'màu xanh dương', emoji: '💙', exampleEn: 'The sky is blue today.', exampleVi: 'Hôm nay bầu trời xanh ngắt.', deckId: 'colors-fruits', track: 'both' },
  { id: 'fc-green', word: 'green', ipa: '/ɡriːn/', vi: 'màu xanh lá', emoji: '🍃', exampleEn: 'The grass is green.', exampleVi: 'Cỏ có màu xanh lá.', deckId: 'colors-fruits', track: 'both' },
  { id: 'fc-star', word: 'star', ipa: '/stɑːr/', vi: 'ngôi sao', emoji: '⭐', exampleEn: 'Look at the bright star!', exampleVi: 'Nhìn ngôi sao sáng kìa!', deckId: 'colors-fruits', track: 'both' },

  // 3. Family & Home (8)
  { id: 'fc-mother', word: 'mother', ipa: '/ˈmʌð.ər/', vi: 'mẹ', emoji: '👩', exampleEn: 'I love my mother.', exampleVi: 'Con yêu mẹ của con.', deckId: 'family-home', track: 'both' },
  { id: 'fc-father', word: 'father', ipa: '/ˈfɑː.ðər/', vi: 'bố', emoji: '👨', exampleEn: 'My father is tall.', exampleVi: 'Bố của con rất cao.', deckId: 'family-home', track: 'both' },
  { id: 'fc-sister', word: 'sister', ipa: '/ˈsɪs.tər/', vi: 'chị / em gái', emoji: '👧', exampleEn: 'My sister likes drawing.', exampleVi: 'Em gái con thích vẽ tranh.', deckId: 'family-home', track: 'both' },
  { id: 'fc-brother', word: 'brother', ipa: '/ˈbrʌð.ər/', vi: 'anh / em trai', emoji: '👦', exampleEn: 'My brother plays football.', exampleVi: 'Anh trai con chơi bóng đá.', deckId: 'family-home', track: 'both' },
  { id: 'fc-bed', word: 'bed', ipa: '/bed/', vi: 'cái giường', emoji: '🛏️', exampleEn: 'Go to bed early.', exampleVi: 'Đi ngủ sớm nhé.', deckId: 'family-home', track: 'both' },
  { id: 'fc-chair', word: 'chair', ipa: '/tʃeər/', vi: 'cái ghế', emoji: '🪑', exampleEn: 'Sit on the chair.', exampleVi: 'Ngồi xuống ghế nào.', deckId: 'family-home', track: 'both' },
  { id: 'fc-clock', word: 'clock', ipa: '/klɒk/', vi: 'đồng hồ', emoji: '⏰', exampleEn: 'The clock is on the wall.', exampleVi: 'Chiếc đồng hồ ở trên tường.', deckId: 'family-home', track: 'both' },
  { id: 'fc-house', word: 'house', ipa: '/haʊs/', vi: 'ngôi nhà', emoji: '🏠', exampleEn: 'Our house is warm.', exampleVi: 'Ngôi nhà của chúng ta thật ấm áp.', deckId: 'family-home', track: 'both' },

  // 4. School Grade 3 (8)
  { id: 'fc-book', word: 'book', ipa: '/bʊk/', vi: 'quyển sách', emoji: '📘', exampleEn: 'Open your book, please.', exampleVi: 'Mở sách ra nhé.', deckId: 'school-g3', track: 'grade3' },
  { id: 'fc-ruler', word: 'ruler', ipa: '/ˈruː.lər/', vi: 'thước kẻ', emoji: '📏', exampleEn: 'I have a long ruler.', exampleVi: 'Mình có một chiếc thước dài.', deckId: 'school-g3', track: 'grade3' },
  { id: 'fc-pencil', word: 'pencil', ipa: '/ˈpen.səl/', vi: 'bút chì', emoji: '✏️', exampleEn: 'Write with a pencil.', exampleVi: 'Viết bằng bút chì.', deckId: 'school-g3', track: 'grade3' },
  { id: 'fc-eraser', word: 'eraser', ipa: '/ɪˈreɪ.zər/', vi: 'cục tẩy', emoji: '🧽', exampleEn: 'May I borrow your eraser?', exampleVi: 'Mình mượn cục tẩy được không?', deckId: 'school-g3', track: 'grade3' },
  { id: 'fc-library', word: 'library', ipa: '/ˈlaɪ.brər.i/', vi: 'thư viện', emoji: '📚', exampleEn: 'We read in the library.', exampleVi: 'Chúng mình đọc sách ở thư viện.', deckId: 'school-g3', track: 'grade3' },
  { id: 'fc-teacher', word: 'teacher', ipa: '/ˈtiː.tʃər/', vi: 'giáo viên', emoji: '👩‍🏫', exampleEn: 'My teacher is very kind.', exampleVi: 'Cô giáo của mình rất tốt bụng.', deckId: 'school-g3', track: 'grade3' },
  { id: 'fc-notebook', word: 'notebook', ipa: '/ˈnəʊt.bʊk/', vi: 'quyển vở', emoji: '📓', exampleEn: 'This is my new notebook.', exampleVi: 'Đây là quyển vở mới của mình.', deckId: 'school-g3', track: 'grade3' },
  { id: 'fc-backpack', word: 'backpack', ipa: '/ˈbæk.pæk/', vi: 'ba lô', emoji: '🎒', exampleEn: 'Pack your backpack for school.', exampleVi: 'Xếp cặp sách đi học nào.', deckId: 'school-g3', track: 'grade3' },

  // 5. Actions & Sports (8)
  { id: 'fc-swim', word: 'swim', ipa: '/swɪm/', vi: 'bơi lội', emoji: '🏊', exampleEn: 'I can swim very well.', exampleVi: 'Mình có thể bơi rất giỏi.', deckId: 'actions-sports', track: 'grade3' },
  { id: 'fc-sing', word: 'sing', ipa: '/sɪŋ/', vi: 'ca hát', emoji: '🎤', exampleEn: 'Let us sing a happy song.', exampleVi: 'Cùng hát một bài thật vui nào.', deckId: 'actions-sports', track: 'grade3' },
  { id: 'fc-dance', word: 'dance', ipa: '/dɑːns/', vi: 'nhảy múa', emoji: '💃', exampleEn: 'She likes to dance.', exampleVi: 'Bạn ấy thích nhảy múa.', deckId: 'actions-sports', track: 'grade3' },
  { id: 'fc-draw', word: 'draw', ipa: '/drɔː/', vi: 'vẽ tranh', emoji: '🎨', exampleEn: 'I draw a space rocket.', exampleVi: 'Mình vẽ một chiếc tên lửa vũ trụ.', deckId: 'actions-sports', track: 'grade3' },
  { id: 'fc-chess', word: 'chess', ipa: '/tʃes/', vi: 'cờ vua', emoji: '♟️', exampleEn: 'He plays chess with Dad.', exampleVi: 'Bạn ấy chơi cờ vua cùng Bố.', deckId: 'actions-sports', track: 'grade3' },
  { id: 'fc-football', word: 'football', ipa: '/ˈfʊt.bɔːl/', vi: 'bóng đá', emoji: '⚽', exampleEn: 'They play football at break time.', exampleVi: 'Các bạn chơi bóng đá giờ ra chơi.', deckId: 'actions-sports', track: 'grade3' },
  { id: 'fc-cooking', word: 'cooking', ipa: '/ˈkʊk.ɪŋ/', vi: 'nấu ăn', emoji: '🍳', exampleEn: 'My hobby is cooking.', exampleVi: 'Sở thích của mình là nấu ăn.', deckId: 'actions-sports', track: 'grade3' },
  { id: 'fc-cycling', word: 'cycling', ipa: '/ˈsaɪ.klɪŋ/', vi: 'đạp xe', emoji: '🚲', exampleEn: 'We go cycling in the park.', exampleVi: 'Chúng mình đi đạp xe ở công viên.', deckId: 'actions-sports', track: 'grade3' },

  // 6. Space & Nature (8)
  { id: 'fc-planet', word: 'planet', ipa: '/ˈplæn.ɪt/', vi: 'hành tinh', emoji: '🪐', exampleEn: 'Earth is a green planet.', exampleVi: 'Trái Đất là một hành tinh xanh.', deckId: 'space-nature', track: 'grade3' },
  { id: 'fc-rocket', word: 'rocket', ipa: '/ˈrɒk.ɪt/', vi: 'tên lửa', emoji: '🚀', exampleEn: 'The rocket flies to the moon.', exampleVi: 'Tên lửa bay lên Mặt Trăng.', deckId: 'space-nature', track: 'grade3' },
  { id: 'fc-moon', word: 'moon', ipa: '/muːn/', vi: 'mặt trăng', emoji: '🌙', exampleEn: 'The moon shines at night.', exampleVi: 'Mặt trăng tỏa sáng ban đêm.', deckId: 'space-nature', track: 'grade3' },
  { id: 'fc-cloud', word: 'cloud', ipa: '/klaʊd/', vi: 'đám mây', emoji: '☁️', exampleEn: 'Look at that white cloud.', exampleVi: 'Nhìn đám mây trắng kia kìa.', deckId: 'space-nature', track: 'grade3' },
  { id: 'fc-flower', word: 'flower', ipa: '/ˈflaʊ.ər/', vi: 'bông hoa', emoji: '🌸', exampleEn: 'This flower smells nice.', exampleVi: 'Bông hoa này thơm quá.', deckId: 'space-nature', track: 'grade3' },
  { id: 'fc-forest', word: 'forest', ipa: '/ˈfɒr.ɪst/', vi: 'khu rừng', emoji: '🌲', exampleEn: 'Many animals live in the forest.', exampleVi: 'Nhiều loài vật sống trong rừng.', deckId: 'space-nature', track: 'grade3' },
  { id: 'fc-ocean', word: 'ocean', ipa: '/ˈəʊ.ʃən/', vi: 'đại dương', emoji: '🌊', exampleEn: 'Whales swim in the deep ocean.', exampleVi: 'Cá voi bơi dưới đại dương sâu.', deckId: 'space-nature', track: 'grade3' },
  { id: 'fc-rainbow', word: 'rainbow', ipa: '/ˈreɪn.bəʊ/', vi: 'cầu vồng', emoji: '🌈', exampleEn: 'A rainbow has seven colors.', exampleVi: 'Cầu vồng có bảy sắc màu.', deckId: 'space-nature', track: 'grade3' },
];

export interface ProgressTreeStage {
  stageIdx: number;
  minXp: number;
  emoji: string;
  nameVi: string;
  mascotMsg: string;
}

export const PROGRESS_TREE_STAGES: ProgressTreeStage[] = [
  { stageIdx: 0, minXp: 0, emoji: '🌰', nameVi: 'Hạt Mầm Từ Vựng', mascotMsg: 'Cùng gieo những từ tiếng Anh đầu tiên nào!' },
  { stageIdx: 1, minXp: 25, emoji: '🌱', nameVi: 'Chồi Non Xanh Mướt', mascotMsg: 'Woa! Chồi non đã nhú lên rồi, giỏi quá!' },
  { stageIdx: 2, minXp: 60, emoji: '🪴', nameVi: 'Cây Con Khỏe Mạnh', mascotMsg: 'Cây của con đang lớn vù vù mỗi ngày!' },
  { stageIdx: 3, minXp: 110, emoji: '🌸', nameVi: 'Cây Nở Hoa Rực Rỡ', mascotMsg: 'Ôi đẹp quá! Những bông hoa từ vựng đang nở rộ!' },
  { stageIdx: 4, minXp: 170, emoji: '🍎', nameVi: 'Cây Tri Thức Đơm Quả', mascotMsg: 'Cây đầy quả ngọt rồi — con nhớ siêu nhiều từ!' },
  { stageIdx: 5, minXp: 250, emoji: '🌈🌳', nameVi: 'Khu Vườn Kỳ Diệu', mascotMsg: 'Huyền thoại! Khu vườn từ vựng của con tỏa sáng rực rỡ!' },
];

export function getTreeStageForXp(xp: number): {
  current: ProgressTreeStage;
  next: ProgressTreeStage | null;
  progressPct: number;
} {
  let idx = 0;
  for (let i = PROGRESS_TREE_STAGES.length - 1; i >= 0; i--) {
    if (xp >= PROGRESS_TREE_STAGES[i].minXp) {
      idx = i;
      break;
    }
  }
  const current = PROGRESS_TREE_STAGES[idx];
  const next = PROGRESS_TREE_STAGES[idx + 1] || null;
  const progressPct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, progressPct };
}

export interface RescueQuizItem {
  id: string;
  prompt: string;
  emoji: string;
  options: string[];
  correctIndex: number;
  tipVi: string;
}

export const RESCUE_QUIZ_AGE5: RescueQuizItem[] = [
  { id: 'rq5-1', prompt: 'Đếm xem có mấy quả dâu tây? 🍓🍓🍓🍓', emoji: '🍓', options: ['3', '4', '5', '6'], correctIndex: 1, tipVi: 'Đếm từng quả: 1, 2, 3, 4!' },
  { id: 'rq5-2', prompt: 'Từ tiếng Anh của "con mèo" là gì?', emoji: '🐱', options: ['dog', 'cat', 'duck', 'fish'], correctIndex: 1, tipVi: 'Cat là con mèo đó bé!' },
  { id: 'rq5-3', prompt: '2 quả táo 🍎🍎 thêm 3 quả táo 🍎🍎🍎 là mấy quả?', emoji: '🍎', options: ['4', '5', '6', '7'], correctIndex: 1, tipVi: '2 + 3 = 5 quả táo!' },
  { id: 'rq5-4', prompt: 'Màu "blue" trong tiếng Anh là màu gì?', emoji: '💙', options: ['Màu đỏ', 'Màu vàng', 'Màu xanh dương', 'Màu hồng'], correctIndex: 2, tipVi: 'Blue là màu xanh dương!' },
  { id: 'rq5-5', prompt: 'Khi đèn giao thông bật màu ĐỎ 🔴, bé cần làm gì?', emoji: '🚦', options: ['Chạy thật nhanh', 'Dừng lại ngay', 'Nhảy múa', 'Nhắm mắt'], correctIndex: 1, tipVi: 'Đèn đỏ dừng lại, đèn xanh mới đi!' },
  { id: 'rq5-6', prompt: 'Số nào LỚN HƠN giữa 7 và 4?', emoji: '🔢', options: ['Số 4', 'Số 7', 'Bằng nhau', 'Số 2'], correctIndex: 1, tipVi: '7 lớn hơn 4!' },
  { id: 'rq5-7', prompt: 'Từ tiếng Anh của "ngôi sao" là gì?', emoji: '⭐', options: ['sun', 'moon', 'star', 'tree'], correctIndex: 2, tipVi: 'Star là ngôi sao sáng!' },
  { id: 'rq5-8', prompt: 'Trước khi ăn cơm, bé nhớ làm gì để tay sạch?', emoji: '🧼', options: ['Rửa tay với xà phòng', 'Nghịch đất', 'Chơi bóng', 'Vẽ màu'], correctIndex: 0, tipVi: 'Rửa tay sạch bằng xà phòng trước khi ăn!' },
];

export const RESCUE_QUIZ_GRADE3: RescueQuizItem[] = [
  { id: 'rq3-1', prompt: 'Tính nhanh: 7 × 8 = ?', emoji: '🧮', options: ['54', '56', '58', '64'], correctIndex: 1, tipVi: '7 × 8 = 56!' },
  { id: 'rq3-2', prompt: 'Từ tiếng Anh nào có nghĩa là "thư viện"?', emoji: '📚', options: ['classroom', 'library', 'backpack', 'notebook'], correctIndex: 1, tipVi: 'Library = thư viện!' },
  { id: 'rq3-3', prompt: 'Tìm x biết: x + 25 = 100', emoji: '🔍', options: ['65', '70', '75', '85'], correctIndex: 2, tipVi: 'x = 100 - 25 = 75!' },
  { id: 'rq3-4', prompt: 'Chọn câu tiếng Anh ĐÚNG ngữ pháp:', emoji: '✏️', options: ['She like apples.', 'She likes apples.', 'She liking apples.', 'She is like apples.'], correctIndex: 1, tipVi: 'Chủ ngữ She/He/It thêm "s" vào động từ: likes!' },
  { id: 'rq3-5', prompt: '1 giờ 15 phút bằng bao nhiêu phút?', emoji: '⏰', options: ['65 phút', '70 phút', '75 phút', '85 phút'], correctIndex: 2, tipVi: '1 giờ = 60 phút → 60 + 15 = 75 phút!' },
  { id: 'rq3-6', prompt: 'Hành tinh nào được gọi là "Hành tinh Đỏ"?', emoji: '🪐', options: ['Sao Kim', 'Sao Hỏa', 'Sao Mộc', 'Sao Thổ'], correctIndex: 1, tipVi: 'Sao Hỏa (Mars) là Hành tinh Đỏ!' },
  { id: 'rq3-7', prompt: 'Điền tiếp dãy số: 3, 6, 12, 24, ...', emoji: '🚀', options: ['36', '42', '48', '50'], correctIndex: 2, tipVi: 'Mỗi số gấp đôi số trước: 24 × 2 = 48!' },
  { id: 'rq3-8', prompt: 'Từ tiếng Anh "planet" có nghĩa là gì?', emoji: '🌍', options: ['Tên lửa', 'Hành tinh', 'Cầu vồng', 'Đại dương'], correctIndex: 1, tipVi: 'Planet = hành tinh!' },
];

export function getRescueQuizDeck(track: AgeTrack): RescueQuizItem[] {
  return track === 'age6' ? RESCUE_QUIZ_AGE5 : RESCUE_QUIZ_GRADE3;
}
