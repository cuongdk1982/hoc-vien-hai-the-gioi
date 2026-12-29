import { QuizQuestion } from '../../types';
import { shuffle } from './utils';

interface EnWordItem {
  word: string;
  vi: string;
  emoji: string;
  cat: 'Màu sắc' | 'Con vật' | 'Trái cây & Món ăn' | 'Số đếm' | 'Gia đình' | 'Thiên nhiên' | 'Đồ vật' | 'Cơ thể';
  colorHex?: string;
}

// 116 familiar, easy-to-pronounce English words for 5-year-old pre-primary learners!
const PRE_PRIMARY_EN_WORDS: EnWordItem[] = [
  // Màu sắc (10)
  { word: 'Pink', vi: 'Màu hồng', emoji: '🩷', cat: 'Màu sắc', colorHex: '#f472b6' },
  { word: 'Red', vi: 'Màu đỏ', emoji: '❤️', cat: 'Màu sắc', colorHex: '#ef4444' },
  { word: 'Yellow', vi: 'Màu vàng', emoji: '💛', cat: 'Màu sắc', colorHex: '#facc15' },
  { word: 'Blue', vi: 'Màu xanh dương', emoji: '💙', cat: 'Màu sắc', colorHex: '#38bdf8' },
  { word: 'Green', vi: 'Màu xanh lá', emoji: '💚', cat: 'Màu sắc', colorHex: '#22c55e' },
  { word: 'Orange', vi: 'Màu cam', emoji: '🧡', cat: 'Màu sắc', colorHex: '#fb923c' },
  { word: 'Purple', vi: 'Màu tím', emoji: '💜', cat: 'Màu sắc', colorHex: '#a855f7' },
  { word: 'White', vi: 'Màu trắng', emoji: '🤍', cat: 'Màu sắc', colorHex: '#f8fafc' },
  { word: 'Black', vi: 'Màu đen', emoji: '🖤', cat: 'Màu sắc', colorHex: '#1e293b' },
  { word: 'Brown', vi: 'Màu nâu', emoji: '🤎', cat: 'Màu sắc', colorHex: '#92400e' },

  // Con vật (24)
  { word: 'Cat', vi: 'Con mèo', emoji: '🐱', cat: 'Con vật' },
  { word: 'Dog', vi: 'Con chó', emoji: '🐶', cat: 'Con vật' },
  { word: 'Duck', vi: 'Con vịt', emoji: '🦆', cat: 'Con vật' },
  { word: 'Fish', vi: 'Con cá', emoji: '🐟', cat: 'Con vật' },
  { word: 'Bird', vi: 'Con chim', emoji: '🐦', cat: 'Con vật' },
  { word: 'Rabbit', vi: 'Con thỏ', emoji: '🐰', cat: 'Con vật' },
  { word: 'Bee', vi: 'Con ong', emoji: '🐝', cat: 'Con vật' },
  { word: 'Lion', vi: 'Con sư tử', emoji: '🦁', cat: 'Con vật' },
  { word: 'Tiger', vi: 'Con hổ', emoji: '🐯', cat: 'Con vật' },
  { word: 'Monkey', vi: 'Con khỉ', emoji: '🐒', cat: 'Con vật' },
  { word: 'Bear', vi: 'Con gấu', emoji: '🐻', cat: 'Con vật' },
  { word: 'Panda', vi: 'Gấu trúc', emoji: '🐼', cat: 'Con vật' },
  { word: 'Cow', vi: 'Con bò', emoji: '🐮', cat: 'Con vật' },
  { word: 'Pig', vi: 'Con lợn', emoji: '🐷', cat: 'Con vật' },
  { word: 'Sheep', vi: 'Con cừu', emoji: '🐑', cat: 'Con vật' },
  { word: 'Horse', vi: 'Con ngựa', emoji: '🐴', cat: 'Con vật' },
  { word: 'Frog', vi: 'Con ếch', emoji: '🐸', cat: 'Con vật' },
  { word: 'Turtle', vi: 'Con rùa', emoji: '🐢', cat: 'Con vật' },
  { word: 'Mouse', vi: 'Con chuột', emoji: '🐭', cat: 'Con vật' },
  { word: 'Fox', vi: 'Con cáo', emoji: '🦊', cat: 'Con vật' },
  { word: 'Elephant', vi: 'Con voi', emoji: '🐘', cat: 'Con vật' },
  { word: 'Whale', vi: 'Cá voi', emoji: '🐋', cat: 'Con vật' },
  { word: 'Unicorn', vi: 'Kỳ lân', emoji: '🦄', cat: 'Con vật' },
  { word: 'Chicken', vi: 'Con gà', emoji: '🐔', cat: 'Con vật' },

  // Trái cây & Món ăn (20)
  { word: 'Apple', vi: 'Quả táo', emoji: '🍎', cat: 'Trái cây & Món ăn' },
  { word: 'Banana', vi: 'Quả chuối', emoji: '🍌', cat: 'Trái cây & Món ăn' },
  { word: 'Grape', vi: 'Quả nho', emoji: '🍇', cat: 'Trái cây & Món ăn' },
  { word: 'Peach', vi: 'Quả đào', emoji: '🍑', cat: 'Trái cây & Món ăn' },
  { word: 'Pear', vi: 'Quả lê', emoji: '🍐', cat: 'Trái cây & Món ăn' },
  { word: 'Mango', vi: 'Quả xoài', emoji: '🥭', cat: 'Trái cây & Món ăn' },
  { word: 'Lemon', vi: 'Quả chanh', emoji: '🍋', cat: 'Trái cây & Món ăn' },
  { word: 'Cherry', vi: 'Quả anh đào', emoji: '🍒', cat: 'Trái cây & Món ăn' },
  { word: 'Carrot', vi: 'Củ cà rốt', emoji: '🥕', cat: 'Trái cây & Món ăn' },
  { word: 'Corn', vi: 'Bắp ngô', emoji: '🌽', cat: 'Trái cây & Món ăn' },
  { word: 'Cake', vi: 'Bánh kem', emoji: '🎂', cat: 'Trái cây & Món ăn' },
  { word: 'Candy', vi: 'Cái kẹo', emoji: '🍬', cat: 'Trái cây & Món ăn' },
  { word: 'Milk', vi: 'Sữa tươi', emoji: '🥛', cat: 'Trái cây & Món ăn' },
  { word: 'Bread', vi: 'Bánh mì', emoji: '🍞', cat: 'Trái cây & Món ăn' },
  { word: 'Rice', vi: 'Cơm trắng', emoji: '🍚', cat: 'Trái cây & Món ăn' },
  { word: 'Egg', vi: 'Quả trứng', emoji: '🥚', cat: 'Trái cây & Món ăn' },
  { word: 'Cookie', vi: 'Bánh quy', emoji: '🍪', cat: 'Trái cây & Món ăn' },
  { word: 'Honey', vi: 'Mật ong', emoji: '🍯', cat: 'Trái cây & Món ăn' },
  { word: 'Water', vi: 'Nước uống', emoji: '💧', cat: 'Trái cây & Món ăn' },
  { word: 'Pizza', vi: 'Bánh pizza', emoji: '🍕', cat: 'Trái cây & Món ăn' },

  // Số đếm 1-10 (10)
  { word: 'One', vi: 'Số 1', emoji: '1️⃣', cat: 'Số đếm' },
  { word: 'Two', vi: 'Số 2', emoji: '2️⃣', cat: 'Số đếm' },
  { word: 'Three', vi: 'Số 3', emoji: '3️⃣', cat: 'Số đếm' },
  { word: 'Four', vi: 'Số 4', emoji: '4️⃣', cat: 'Số đếm' },
  { word: 'Five', vi: 'Số 5', emoji: '5️⃣', cat: 'Số đếm' },
  { word: 'Six', vi: 'Số 6', emoji: '6️⃣', cat: 'Số đếm' },
  { word: 'Seven', vi: 'Số 7', emoji: '7️⃣', cat: 'Số đếm' },
  { word: 'Eight', vi: 'Số 8', emoji: '8️⃣', cat: 'Số đếm' },
  { word: 'Nine', vi: 'Số 9', emoji: '9️⃣', cat: 'Số đếm' },
  { word: 'Ten', vi: 'Số 10', emoji: '🔟', cat: 'Số đếm' },

  // Gia đình (10)
  { word: 'Mom', vi: 'Mẹ', emoji: '👩', cat: 'Gia đình' },
  { word: 'Dad', vi: 'Bố', emoji: '👨', cat: 'Gia đình' },
  { word: 'Sister', vi: 'Chị / Em gái', emoji: '👧', cat: 'Gia đình' },
  { word: 'Brother', vi: 'Anh / Em trai', emoji: '👦', cat: 'Gia đình' },
  { word: 'Baby', vi: 'Em bé', emoji: '👶', cat: 'Gia đình' },
  { word: 'Grandma', vi: 'Bà', emoji: '👵', cat: 'Gia đình' },
  { word: 'Grandpa', vi: 'Ông', emoji: '👴', cat: 'Gia đình' },
  { word: 'Princess', vi: 'Công chúa', emoji: '👸', cat: 'Gia đình' },
  { word: 'King', vi: 'Nhà vua', emoji: '🤴', cat: 'Gia đình' },
  { word: 'Teacher', vi: 'Cô giáo', emoji: '👩‍🏫', cat: 'Gia đình' },

  // Thiên nhiên (12)
  { word: 'Sun', vi: 'Mặt trời', emoji: '☀️', cat: 'Thiên nhiên' },
  { word: 'Moon', vi: 'Mặt trăng', emoji: '🌙', cat: 'Thiên nhiên' },
  { word: 'Star', vi: 'Ngôi sao', emoji: '⭐', cat: 'Thiên nhiên' },
  { word: 'Cloud', vi: 'Đám mây', emoji: '☁️', cat: 'Thiên nhiên' },
  { word: 'Rain', vi: 'Cơn mưa', emoji: '🌧️', cat: 'Thiên nhiên' },
  { word: 'Rainbow', vi: 'Cầu vồng', emoji: '🌈', cat: 'Thiên nhiên' },
  { word: 'Flower', vi: 'Bông hoa', emoji: '🌸', cat: 'Thiên nhiên' },
  { word: 'Tree', vi: 'Cái cây', emoji: '🌳', cat: 'Thiên nhiên' },
  { word: 'Leaf', vi: 'Chiếc lá', emoji: '🍃', cat: 'Thiên nhiên' },
  { word: 'Snow', vi: 'Tuyết rơi', emoji: '❄️', cat: 'Thiên nhiên' },
  { word: 'Sea', vi: 'Biển cả', emoji: '🌊', cat: 'Thiên nhiên' },
  { word: 'Rose', vi: 'Hoa hồng', emoji: '🌹', cat: 'Thiên nhiên' },

  // Đồ vật (18)
  { word: 'Book', vi: 'Quyển sách', emoji: '📖', cat: 'Đồ vật' },
  { word: 'Pen', vi: 'Cái bút', emoji: '🖊️', cat: 'Đồ vật' },
  { word: 'Bag', vi: 'Cái cặp', emoji: '🎒', cat: 'Đồ vật' },
  { word: 'Chair', vi: 'Cái ghế', emoji: '🪑', cat: 'Đồ vật' },
  { word: 'Clock', vi: 'Đồng hồ', emoji: '⏰', cat: 'Đồ vật' },
  { word: 'Crown', vi: 'Vương miện', emoji: '👑', cat: 'Đồ vật' },
  { word: 'Dress', vi: 'Chiếc váy', emoji: '👗', cat: 'Đồ vật' },
  { word: 'Hat', vi: 'Chiếc mũ', emoji: '👒', cat: 'Đồ vật' },
  { word: 'Shoe', vi: 'Chiếc giày', emoji: '👟', cat: 'Đồ vật' },
  { word: 'Ball', vi: 'Quả bóng', emoji: '⚽', cat: 'Đồ vật' },
  { word: 'Balloon', vi: 'Bóng bay', emoji: '🎈', cat: 'Đồ vật' },
  { word: 'Gift', vi: 'Hộp quà', emoji: '🎁', cat: 'Đồ vật' },
  { word: 'Castle', vi: 'Lâu đài', emoji: '🏰', cat: 'Đồ vật' },
  { word: 'House', vi: 'Ngôi nhà', emoji: '🏠', cat: 'Đồ vật' },
  { word: 'Car', vi: 'Xe ô tô', emoji: '🚗', cat: 'Đồ vật' },
  { word: 'Bike', vi: 'Xe đạp', emoji: '🚲', cat: 'Đồ vật' },
  { word: 'Bed', vi: 'Cái giường', emoji: '🛏️', cat: 'Đồ vật' },
  { word: 'Cup', vi: 'Cái cốc', emoji: '☕', cat: 'Đồ vật' },

  // Cơ thể (12)
  { word: 'Eye', vi: 'Đôi mắt', emoji: '👀', cat: 'Cơ thể' },
  { word: 'Ear', vi: 'Cái tai', emoji: '👂', cat: 'Cơ thể' },
  { word: 'Nose', vi: 'Cái mũi', emoji: '👃', cat: 'Cơ thể' },
  { word: 'Mouth', vi: 'Cái miệng', emoji: '👄', cat: 'Cơ thể' },
  { word: 'Hand', vi: 'Bàn tay', emoji: '🖐️', cat: 'Cơ thể' },
  { word: 'Foot', vi: 'Bàn chân', emoji: '🦶', cat: 'Cơ thể' },
  { word: 'Head', vi: 'Cái đầu', emoji: '🙂', cat: 'Cơ thể' },
  { word: 'Hair', vi: 'Mái tóc', emoji: '💇‍♀️', cat: 'Cơ thể' },
  { word: 'Heart', vi: 'Trái tim', emoji: '💖', cat: 'Cơ thể' },
  { word: 'Face', vi: 'Khuôn mặt', emoji: '😊', cat: 'Cơ thể' },
  { word: 'Tooth', vi: 'Chiếc răng', emoji: '🦷', cat: 'Cơ thể' },
  { word: 'Arm', vi: 'Cánh tay', emoji: '💪', cat: 'Cơ thể' },
];

const COUNT_WORDS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const COUNT_EMOJIS = [
  { e: '🍎', name: 'quả táo' },
  { e: '🌸', name: 'bông hoa' },
  { e: '⭐', name: 'ngôi sao' },
  { e: '🐱', name: 'chú mèo' },
  { e: '🍓', name: 'quả dâu' },
  { e: '🎈', name: 'quả bóng bay' },
];

const PRE_PRIMARY_GREETINGS: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  { prompt: 'Nghe "Hello!" — từ này nghĩa là gì nhỉ?', englishSpeech: 'Hello!', visualEmojis: ['👋'], options: ['Xin chào! 👋', 'Tạm biệt! 🚶', 'Cảm ơn! 🙏', 'Đi ngủ! 😴'], correctIndex: 0, hint: 'Lời chào vui vẻ khi gặp nhau!', explanation: '"Hello!" nghĩa là Xin chào!' },
  { prompt: 'Nghe "Goodbye!" — từ này nghĩa là gì nhỉ?', englishSpeech: 'Goodbye!', visualEmojis: ['👋'], options: ['Tạm biệt! 👋', 'Xin chào! 😊', 'Chúc ngủ ngon! 🌙', 'Bánh kem! 🎂'], correctIndex: 0, hint: 'Bye bye = Tạm biệt!', explanation: '"Goodbye!" nghĩa là Tạm biệt!' },
  { prompt: 'Nghe "Thank you!" — bé nói khi nhận quà nghĩa là gì?', englishSpeech: 'Thank you!', visualEmojis: ['🎁'], options: ['Cảm ơn bạn! 💖', 'Xin lỗi! 😢', 'Xin chào! 👋', 'Tôi buồn ngủ! 😴'], correctIndex: 0, hint: 'Lời lịch sự khi được tặng quà!', explanation: '"Thank you!" nghĩa là Cảm ơn!' },
  { prompt: 'Buổi sáng thức dậy, bé chào "Good morning!" nghĩa là gì?', englishSpeech: 'Good morning!', visualEmojis: ['🌅'], options: ['Chào buổi sáng! 🌅', 'Chúc ngủ ngon! 🌙', 'Tạm biệt! 👋', 'Đứng lên!'], correctIndex: 0, hint: 'Có ông Mặt Trời mọc buổi sáng!', explanation: '"Good morning!" = Chào buổi sáng!' },
  { prompt: 'Trước khi đi ngủ, bé nói "Good night!" nghĩa là gì?', englishSpeech: 'Good night!', visualEmojis: ['🌙'], options: ['Chúc ngủ ngon! 🌙', 'Chào buổi sáng! ☀️', 'Xin chào! 👋', 'Cảm ơn! 🙏'], correctIndex: 0, hint: 'Có Mặt Trăng buổi tối!', explanation: '"Good night!" = Chúc ngủ ngon!' },
  { prompt: 'Nghe "Happy!" — bạn nhỏ đang cảm thấy thế nào?', englishSpeech: 'Happy!', visualEmojis: ['😊'], options: ['Rất vui vẻ 😊', 'Đang buồn 😢', 'Đang giận 😡', 'Đang ngủ 😴'], correctIndex: 0, hint: 'Mỉm cười thật tươi!', explanation: '"Happy" nghĩa là Vui vẻ!' },
  { prompt: 'Nghe "Yes!" nghĩa là gì nhỉ?', englishSpeech: 'Yes!', visualEmojis: ['✅'], options: ['Đúng / Có ạ ✅', 'Không ❌', 'Tạm biệt 👋', 'Xin lỗi 🙏'], correctIndex: 0, hint: 'Gật đầu đồng ý!', explanation: '"Yes!" nghĩa là Có / Đúng!' },
  { prompt: 'Nghe "No!" nghĩa là gì nhỉ?', englishSpeech: 'No!', visualEmojis: ['❌'], options: ['Không ❌', 'Có ạ ✅', 'Xin chào 👋', 'Vui vẻ 😊'], correctIndex: 0, hint: 'Lắc đầu từ chối!', explanation: '"No!" nghĩa là Không!' },
  { prompt: 'Nghe "Sorry!" — bé nói khi lỡ làm rơi đồ bạn nghĩa là gì?', englishSpeech: 'Sorry!', visualEmojis: ['🙏'], options: ['Tớ xin lỗi 🙏', 'Tớ cảm ơn 💖', 'Tớ vui quá 😊', 'Tạm biệt 👋'], correctIndex: 0, hint: 'Lời xin lỗi đáng yêu!', explanation: '"Sorry!" nghĩa là Xin lỗi!' },
  { prompt: 'Nghe "I love Mom!" nghĩa là gì nhỉ?', englishSpeech: 'I love Mom!', visualEmojis: ['👩', '💖'], options: ['Con yêu Mẹ! 💖', 'Con yêu Bố! 💙', 'Con đi học! 🎒', 'Con ăn táo! 🍎'], correctIndex: 0, hint: '"Mom" là Mẹ, "Love" là yêu!', explanation: '"I love Mom!" = Con yêu Mẹ!' },
  { prompt: 'Nghe "I love Dad!" nghĩa là gì nhỉ?', englishSpeech: 'I love Dad!', visualEmojis: ['👨', '💖'], options: ['Con yêu Bố! 💖', 'Con yêu Mẹ! 🩷', 'Con thích mèo! 🐱', 'Chúc ngủ ngon! 🌙'], correctIndex: 0, hint: '"Dad" là Bố, "Love" là yêu!', explanation: '"I love Dad!" = Con yêu Bố!' },
  { prompt: 'Nghe "Clap your hands!" nghĩa là làm gì nhỉ?', englishSpeech: 'Clap your hands!', visualEmojis: ['👏'], options: ['Vỗ tay nào! 👏', 'Đi ngủ nào! 😴', 'Ăn cơm nào! 🍚', 'Vẽ tranh nào! 🎨'], correctIndex: 0, hint: '"Hands" là đôi bàn tay!', explanation: '"Clap your hands!" = Vỗ tay nào!' },
];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 510+ gentle, visual, audio-first English questions for 5-year-old pre-primary learners!
 */
export function getGirlEnglishBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. Listen English -> Choose Vietnamese + Emoji (116 unique questions)
  for (const w of PRE_PRIMARY_EN_WORDS) {
    const others = shuffle(
      PRE_PRIMARY_EN_WORDS.filter((x) => x.word !== w.word && x.cat === w.cat)
    )
      .slice(0, 3)
      .map((o) => `${o.vi} ${o.emoji}`);
    const correctOpt = `${w.vi} ${w.emoji}`;
    const opts = shuffle([correctOpt, ...others]);
    bank.push({
      id: `ge-vi-${seq++}`,
      subject: 'english',
      sourceTag: 'Tiếng Anh 5 tuổi • Nghe & Chọn',
      prompt: `Nghe từ "${w.word}" và chọn đúng hình nhé!`,
      speechText: `Từ ${w.word} nghĩa là gì nhỉ?`,
      englishSpeech: w.word,
      ...(w.colorHex ? { colorSwatch: w.colorHex } : { visualEmojis: [w.emoji] }),
      options: opts,
      correctIndex: opts.indexOf(correctOpt),
      hint: `Bấm "Nghe Tiếng Anh" và nhìn hình minh họa ở trên nhé!`,
      explanation: `"${w.word}" nghĩa là ${w.vi} ${w.emoji}!`,
    });
  }

  // 2. Picture + Audio -> Pick English word (116 unique questions)
  for (const w of PRE_PRIMARY_EN_WORDS) {
    const others = shuffle(
      PRE_PRIMARY_EN_WORDS.filter((x) => x.word !== w.word && x.cat === w.cat)
    )
      .slice(0, 3)
      .map((o) => o.word);
    const opts = shuffle([w.word, ...others]);
    bank.push({
      id: `ge-en-${seq++}`,
      subject: 'english',
      sourceTag: 'Tiếng Anh 5 tuổi • Từ vựng',
      prompt: `"${w.vi}" trong tiếng Anh là từ nào?`,
      speechText: `${w.vi} trong tiếng Anh là từ nào nhỉ?`,
      englishSpeech: w.word,
      ...(w.colorHex ? { colorSwatch: w.colorHex } : { visualEmojis: [w.emoji] }),
      options: opts,
      correctIndex: opts.indexOf(w.word),
      hint: `Bấm "Nghe Tiếng Anh" — bắt đầu bằng chữ "${w.word[0]}"!`,
      explanation: `${w.vi} ${w.emoji} trong tiếng Anh là "${w.word}"!`,
    });
  }

  // 3. Phonics First Letter A-Z (Super friendly for 5-year-olds!) (116 unique questions)
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  for (const w of PRE_PRIMARY_EN_WORDS) {
    const first = w.word[0].toUpperCase();
    const fakes = shuffle(ALPHABET.filter((ch) => ch !== first)).slice(0, 3);
    const opts = shuffle([first, ...fakes]);
    bank.push({
      id: `ge-abc-${seq++}`,
      subject: 'english',
      sourceTag: 'Tiếng Anh 5 tuổi • Chữ cái ABC',
      prompt: `Từ "${w.word}" (${w.vi}) bắt đầu bằng chữ cái nào?`,
      speechText: `Từ ${w.word} bắt đầu bằng chữ cái nào nhỉ?`,
      englishSpeech: w.word,
      ...(w.colorHex ? { colorSwatch: w.colorHex } : { visualEmojis: [w.emoji] }),
      options: opts,
      correctIndex: opts.indexOf(first),
      hint: `Nhìn chữ cái ĐẦU TIÊN đứng bên trái của từ "${w.word}" nhé!`,
      explanation: `"${w.word}" bắt đầu bằng chữ "${first}"!`,
    });
  }

  // 4. Visual Counting 1..10 in English! (60 unique questions: 6 emojis x 10 numbers)
  for (const item of COUNT_EMOJIS) {
    for (let n = 1; n <= 10; n++) {
      const correctWord = COUNT_WORDS[n - 1];
      const wrongWords = shuffle(COUNT_WORDS.filter((cw) => cw !== correctWord)).slice(0, 3);
      const opts = shuffle([correctWord, ...wrongWords]);
      bank.push({
        id: `ge-cnt-${seq++}`,
        subject: 'english',
        sourceTag: 'Tiếng Anh 5 tuổi • Đếm số 1–10',
        prompt: `Đếm số ${item.name} và chọn số tiếng Anh đúng nhé!`,
        speechText: `Con đếm xem có mấy ${item.name} và chọn số tiếng Anh đúng nhé!`,
        englishSpeech: correctWord,
        visualEmojis: Array(n).fill(item.e),
        options: opts,
        correctIndex: opts.indexOf(correctWord),
        hint: `Có ${n} ${item.name}! Bấm "Nghe Tiếng Anh" để nghe số ${n} nhé!`,
        explanation: `Có ${n} ${item.name} → "${correctWord}"!`,
      });
    }
  }

  // 5. Visual Odd One Out with Emojis (90 unique questions)
  const cats = Array.from(new Set(PRE_PRIMARY_EN_WORDS.map((w) => w.cat)));
  for (let i = 0; i < 90; i++) {
    const mainCat = cats[i % cats.length];
    const oddCat = cats[(i + 1 + (i % (cats.length - 1))) % cats.length];
    const mainPool = PRE_PRIMARY_EN_WORDS.filter((w) => w.cat === mainCat);
    const oddPool = PRE_PRIMARY_EN_WORDS.filter((w) => w.cat === oddCat);
    const start = (i * 3) % mainPool.length;
    const trio = [
      mainPool[start % mainPool.length],
      mainPool[(start + 1) % mainPool.length],
      mainPool[(start + 2) % mainPool.length],
    ];
    const odd = oddPool[i % oddPool.length];
    const correctOpt = `${odd.emoji} ${odd.word}`;
    const opts = shuffle([
      correctOpt,
      `${trio[0].emoji} ${trio[0].word}`,
      `${trio[1].emoji} ${trio[1].word}`,
      `${trio[2].emoji} ${trio[2].word}`,
    ]);
    bank.push({
      id: `ge-odd-${seq++}`,
      subject: 'english',
      sourceTag: 'Tiếng Anh 5 tuổi • Tìm hình khác',
      prompt: 'Chọn hình & từ Tiếng Anh KHÁC NHÓM nhé:',
      speechText: 'Trong 4 hình sau, hình nào khác nhóm với 3 hình còn lại?',
      options: opts,
      correctIndex: opts.indexOf(correctOpt),
      hint: `Có 3 hình cùng nhóm "${mainCat}", chỉ 1 hình thuộc nhóm "${oddCat}"!`,
      explanation: `${odd.emoji} ${odd.word} (${odd.vi}) thuộc nhóm ${oddCat}!`,
    });
  }

  // 6. Preschool Greetings (12 questions)
  for (const g of PRE_PRIMARY_GREETINGS) {
    const correctOpt = g.options[g.correctIndex];
    const opts = shuffle(g.options);
    bank.push({
      ...g,
      id: `ge-grt-${seq++}`,
      subject: 'english',
      sourceTag: 'Tiếng Anh 5 tuổi • Chào hỏi',
      options: opts,
      correctIndex: opts.indexOf(correctOpt),
    });
  }

  cachedBank = bank;
  return bank;
}
