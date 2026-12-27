import { QuizQuestion } from '../../types';
import { shuffle } from './utils';

interface EnWordItem {
  word: string;
  vi: string;
  emoji: string;
  cat: 'Màu sắc' | 'Động vật' | 'Trái cây & Món ăn' | 'Số đếm' | 'Gia đình & Người' | 'Thiên nhiên' | 'Đồ vật & Học tập' | 'Cơ thể';
  colorHex?: string;
}

// 136 authentic IOE Grade 1–2 English words -> generates 550+ IOE-style questions!
const IOE_GIRL_WORDS: EnWordItem[] = [
  // Màu sắc (11)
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
  { word: 'Gray', vi: 'Màu xám', emoji: '🩶', cat: 'Màu sắc', colorHex: '#94a3b8' },

  // Động vật (28)
  { word: 'Cat', vi: 'Con mèo', emoji: '🐱', cat: 'Động vật' },
  { word: 'Dog', vi: 'Con chó', emoji: '🐶', cat: 'Động vật' },
  { word: 'Duck', vi: 'Con vịt', emoji: '🦆', cat: 'Động vật' },
  { word: 'Fish', vi: 'Con cá', emoji: '🐟', cat: 'Động vật' },
  { word: 'Bird', vi: 'Con chim', emoji: '🐦', cat: 'Động vật' },
  { word: 'Rabbit', vi: 'Con thỏ', emoji: '🐰', cat: 'Động vật' },
  { word: 'Butterfly', vi: 'Con bướm', emoji: '🦋', cat: 'Động vật' },
  { word: 'Bee', vi: 'Con ong', emoji: '🐝', cat: 'Động vật' },
  { word: 'Elephant', vi: 'Con voi', emoji: '🐘', cat: 'Động vật' },
  { word: 'Lion', vi: 'Con sư tử', emoji: '🦁', cat: 'Động vật' },
  { word: 'Tiger', vi: 'Con hổ', emoji: '🐯', cat: 'Động vật' },
  { word: 'Monkey', vi: 'Con khỉ', emoji: '🐒', cat: 'Động vật' },
  { word: 'Bear', vi: 'Con gấu', emoji: '🐻', cat: 'Động vật' },
  { word: 'Panda', vi: 'Gấu trúc', emoji: '🐼', cat: 'Động vật' },
  { word: 'Cow', vi: 'Con bò', emoji: '🐮', cat: 'Động vật' },
  { word: 'Pig', vi: 'Con lợn', emoji: '🐷', cat: 'Động vật' },
  { word: 'Sheep', vi: 'Con cừu', emoji: '🐑', cat: 'Động vật' },
  { word: 'Horse', vi: 'Con ngựa', emoji: '🐴', cat: 'Động vật' },
  { word: 'Chicken', vi: 'Con gà', emoji: '🐔', cat: 'Động vật' },
  { word: 'Frog', vi: 'Con ếch', emoji: '🐸', cat: 'Động vật' },
  { word: 'Turtle', vi: 'Con rùa', emoji: '🐢', cat: 'Động vật' },
  { word: 'Mouse', vi: 'Con chuột', emoji: '🐭', cat: 'Động vật' },
  { word: 'Fox', vi: 'Con cáo', emoji: '🦊', cat: 'Động vật' },
  { word: 'Giraffe', vi: 'Hươu cao cổ', emoji: '🦒', cat: 'Động vật' },
  { word: 'Dolphin', vi: 'Cá heo', emoji: '🐬', cat: 'Động vật' },
  { word: 'Whale', vi: 'Cá voi', emoji: '🐋', cat: 'Động vật' },
  { word: 'Unicorn', vi: 'Kỳ lân', emoji: '🦄', cat: 'Động vật' },
  { word: 'Penguin', vi: 'Chim cánh cụt', emoji: '🐧', cat: 'Động vật' },

  // Trái cây & Món ăn (24)
  { word: 'Apple', vi: 'Quả táo', emoji: '🍎', cat: 'Trái cây & Món ăn' },
  { word: 'Banana', vi: 'Quả chuối', emoji: '🍌', cat: 'Trái cây & Món ăn' },
  { word: 'Grape', vi: 'Quả nho', emoji: '🍇', cat: 'Trái cây & Món ăn' },
  { word: 'Strawberry', vi: 'Quả dâu tây', emoji: '🍓', cat: 'Trái cây & Món ăn' },
  { word: 'Watermelon', vi: 'Quả dưa hấu', emoji: '🍉', cat: 'Trái cây & Món ăn' },
  { word: 'Peach', vi: 'Quả đào', emoji: '🍑', cat: 'Trái cây & Món ăn' },
  { word: 'Pear', vi: 'Quả lê', emoji: '🍐', cat: 'Trái cây & Món ăn' },
  { word: 'Mango', vi: 'Quả xoài', emoji: '🥭', cat: 'Trái cây & Món ăn' },
  { word: 'Lemon', vi: 'Quả chanh', emoji: '🍋', cat: 'Trái cây & Món ăn' },
  { word: 'Cherry', vi: 'Quả anh đào', emoji: '🍒', cat: 'Trái cây & Món ăn' },
  { word: 'Carrot', vi: 'Củ cà rốt', emoji: '🥕', cat: 'Trái cây & Món ăn' },
  { word: 'Corn', vi: 'Bắp ngô', emoji: '🌽', cat: 'Trái cây & Món ăn' },
  { word: 'Tomato', vi: 'Quả cà chua', emoji: '🍅', cat: 'Trái cây & Món ăn' },
  { word: 'Cake', vi: 'Bánh kem', emoji: '🎂', cat: 'Trái cây & Món ăn' },
  { word: 'Candy', vi: 'Cái kẹo', emoji: '🍬', cat: 'Trái cây & Món ăn' },
  { word: 'Milk', vi: 'Sữa tươi', emoji: '🥛', cat: 'Trái cây & Món ăn' },
  { word: 'Bread', vi: 'Bánh mì', emoji: '🍞', cat: 'Trái cây & Món ăn' },
  { word: 'Rice', vi: 'Cơm trắng', emoji: '🍚', cat: 'Trái cây & Món ăn' },
  { word: 'Egg', vi: 'Quả trứng', emoji: '🥚', cat: 'Trái cây & Món ăn' },
  { word: 'Cookie', vi: 'Bánh quy', emoji: '🍪', cat: 'Trái cây & Món ăn' },
  { word: 'Honey', vi: 'Mật ong', emoji: '🍯', cat: 'Trái cây & Món ăn' },
  { word: 'Water', vi: 'Nước uống', emoji: '💧', cat: 'Trái cây & Món ăn' },
  { word: 'Cheese', vi: 'Phô mai', emoji: '🧀', cat: 'Trái cây & Món ăn' },
  { word: 'Pizza', vi: 'Bánh pizza', emoji: '🍕', cat: 'Trái cây & Món ăn' },

  // Số đếm (12)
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
  { word: 'Eleven', vi: 'Số 11', emoji: '🔢', cat: 'Số đếm' },
  { word: 'Twelve', vi: 'Số 12', emoji: '🔢', cat: 'Số đếm' },

  // Gia đình & Người (13)
  { word: 'Mother', vi: 'Mẹ', emoji: '👩', cat: 'Gia đình & Người' },
  { word: 'Father', vi: 'Bố', emoji: '👨', cat: 'Gia đình & Người' },
  { word: 'Sister', vi: 'Chị / Em gái', emoji: '👧', cat: 'Gia đình & Người' },
  { word: 'Brother', vi: 'Anh / Em trai', emoji: '👦', cat: 'Gia đình & Người' },
  { word: 'Baby', vi: 'Em bé', emoji: '👶', cat: 'Gia đình & Người' },
  { word: 'Grandma', vi: 'Bà', emoji: '👵', cat: 'Gia đình & Người' },
  { word: 'Grandpa', vi: 'Ông', emoji: '👴', cat: 'Gia đình & Người' },
  { word: 'Princess', vi: 'Công chúa', emoji: '👸', cat: 'Gia đình & Người' },
  { word: 'Queen', vi: 'Nữ hoàng', emoji: '👑', cat: 'Gia đình & Người' },
  { word: 'King', vi: 'Nhà vua', emoji: '🤴', cat: 'Gia đình & Người' },
  { word: 'Teacher', vi: 'Cô giáo / Thầy giáo', emoji: '👩‍🏫', cat: 'Gia đình & Người' },
  { word: 'Doctor', vi: 'Bác sĩ', emoji: '👩‍⚕️', cat: 'Gia đình & Người' },
  { word: 'Friend', vi: 'Người bạn', emoji: '🤝', cat: 'Gia đình & Người' },

  // Thiên nhiên (15)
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
  { word: 'River', vi: 'Dòng sông', emoji: '🏞️', cat: 'Thiên nhiên' },
  { word: 'Mountain', vi: 'Ngọn núi', emoji: '⛰️', cat: 'Thiên nhiên' },
  { word: 'Rose', vi: 'Hoa hồng', emoji: '🌹', cat: 'Thiên nhiên' },
  { word: 'Fire', vi: 'Ngọn lửa', emoji: '🔥', cat: 'Thiên nhiên' },

  // Đồ vật & Học tập (20)
  { word: 'Book', vi: 'Quyển sách', emoji: '📖', cat: 'Đồ vật & Học tập' },
  { word: 'Pen', vi: 'Cái bút mực', emoji: '🖊️', cat: 'Đồ vật & Học tập' },
  { word: 'Pencil', vi: 'Bút chì', emoji: '✏️', cat: 'Đồ vật & Học tập' },
  { word: 'Ruler', vi: 'Thước kẻ', emoji: '📏', cat: 'Đồ vật & Học tập' },
  { word: 'Bag', vi: 'Cái cặp sách', emoji: '🎒', cat: 'Đồ vật & Học tập' },
  { word: 'Chair', vi: 'Cái ghế', emoji: '🪑', cat: 'Đồ vật & Học tập' },
  { word: 'Table', vi: 'Cái bàn', emoji: '🪵', cat: 'Đồ vật & Học tập' },
  { word: 'Clock', vi: 'Đồng hồ', emoji: '⏰', cat: 'Đồ vật & Học tập' },
  { word: 'Crown', vi: 'Vương miện', emoji: '👑', cat: 'Đồ vật & Học tập' },
  { word: 'Dress', vi: 'Chiếc váy', emoji: '👗', cat: 'Đồ vật & Học tập' },
  { word: 'Hat', vi: 'Chiếc mũ', emoji: '👒', cat: 'Đồ vật & Học tập' },
  { word: 'Shoe', vi: 'Chiếc giày', emoji: '👟', cat: 'Đồ vật & Học tập' },
  { word: 'Ball', vi: 'Quả bóng', emoji: '⚽', cat: 'Đồ vật & Học tập' },
  { word: 'Balloon', vi: 'Bóng bay', emoji: '🎈', cat: 'Đồ vật & Học tập' },
  { word: 'Gift', vi: 'Hộp quà', emoji: '🎁', cat: 'Đồ vật & Học tập' },
  { word: 'Castle', vi: 'Lâu đài', emoji: '🏰', cat: 'Đồ vật & Học tập' },
  { word: 'House', vi: 'Ngôi nhà', emoji: '🏠', cat: 'Đồ vật & Học tập' },
  { word: 'Car', vi: 'Xe ô tô', emoji: '🚗', cat: 'Đồ vật & Học tập' },
  { word: 'Bike', vi: 'Xe đạp', emoji: '🚲', cat: 'Đồ vật & Học tập' },
  { word: 'Umbrella', vi: 'Cái ô', emoji: '☂️', cat: 'Đồ vật & Học tập' },

  // Cơ thể (13)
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
  { word: 'Finger', vi: 'Ngón tay', emoji: '☝️', cat: 'Cơ thể' },
  { word: 'Arm', vi: 'Cánh tay', emoji: '💪', cat: 'Cơ thể' },
];

const IOE_GIRL_DIALOGUES: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  { prompt: 'Khi gặp bạn mới, bé nói "Hello!" nghĩa là gì?', englishSpeech: 'Hello!', options: ['Xin chào!', 'Tạm biệt!', 'Cảm ơn!', 'Xin lỗi!'], correctIndex: 0, hint: 'Lời chào vui vẻ khi gặp nhau!', explanation: '"Hello!" nghĩa là Xin chào!' },
  { prompt: 'Khi ra về, bé vẫy tay nói "Goodbye!" nghĩa là gì?', englishSpeech: 'Goodbye!', options: ['Tạm biệt!', 'Xin chào!', 'Chúc ngủ ngon!', 'Ngồi xuống!'], correctIndex: 0, hint: 'Bye bye = Tạm biệt!', explanation: '"Goodbye!" nghĩa là Tạm biệt!' },
  { prompt: 'Khi nhận được quà, bé nói "Thank you!" nghĩa là gì?', englishSpeech: 'Thank you!', options: ['Cảm ơn bạn!', 'Xin lỗi!', 'Không có gì!', 'Tôi đói bụng!'], correctIndex: 0, hint: 'Lời lịch sự khi được ai giúp đỡ hay tặng quà!', explanation: '"Thank you!" nghĩa là Cảm ơn!' },
  { prompt: 'Buổi sáng gặp cô giáo, bé nói lời chào tiếng Anh nào?', englishSpeech: 'Good morning!', options: ['Good morning!', 'Good night!', 'Good afternoon!', 'See you!'], correctIndex: 0, hint: '"Morning" là buổi sáng!', explanation: '"Good morning!" = Chào buổi sáng!' },
  { prompt: 'Trước khi đi ngủ buổi tối, bé chúc bố mẹ câu nào?', englishSpeech: 'Good night!', options: ['Good night!', 'Good morning!', 'Stand up!', 'Open your book!'], correctIndex: 0, hint: '"Night" là ban đêm!', explanation: '"Good night!" = Chúc ngủ ngon!' },
  { prompt: 'Khi lỡ làm rơi đồ của bạn, bé nói "I am sorry" nghĩa là gì?', englishSpeech: 'I am sorry.', options: ['Tớ xin lỗi', 'Tớ cảm ơn', 'Tớ rất vui', 'Tớ đi học'], correctIndex: 0, hint: '"Sorry" là xin lỗi!', explanation: '"I am sorry" nghĩa là Tớ xin lỗi!' },
  { prompt: 'Câu "My name is Hoa." nghĩa là gì?', englishSpeech: 'My name is Hoa.', options: ['Tên tớ là Hoa.', 'Tớ thích hoa.', 'Tớ 6 tuổi.', 'Đây là mẹ tớ.'], correctIndex: 0, hint: '"Name" là tên!', explanation: '"My name is Hoa." = Tên tớ là Hoa.' },
  { prompt: 'Câu "I am six years old." nghĩa là gì?', englishSpeech: 'I am six years old.', options: ['Tớ 6 tuổi.', 'Tớ có 6 quả táo.', 'Tớ học lớp 6.', 'Bây giờ là 6 giờ.'], correctIndex: 0, hint: '"years old" dùng để nói tuổi!', explanation: '"I am six years old." = Tớ 6 tuổi!' },
  { prompt: 'Điền từ đúng: "This ___ a pink flower." 🌸', englishSpeech: 'This is a pink flower.', options: ['is', 'are', 'am', 'be'], correctIndex: 0, hint: '"This" là 1 vật nên đi với "is"!', explanation: '"This is a pink flower." (Đây là một bông hoa màu hồng.)' },
  { prompt: 'Điền từ đúng: "I ___ a cute cat." 🐱', englishSpeech: 'I have a cute cat.', options: ['have', 'is', 'am', 'are'], correctIndex: 0, hint: '"I have..." nghĩa là "Tớ có..."!', explanation: '"I have a cute cat." (Tớ có một chú mèo dễ thương.)' },
  { prompt: 'Điền từ đúng: "I ___ apples." 🍎 (Tớ thích táo)', englishSpeech: 'I like apples.', options: ['like', 'am', 'is', 'sit'], correctIndex: 0, hint: '"like" nghĩa là thích!', explanation: '"I like apples." (Tớ thích táo.)' },
  { prompt: 'Câu "Sit down, please!" cô giáo bảo bé làm gì?', englishSpeech: 'Sit down, please!', options: ['Mời con ngồi xuống!', 'Mời con đứng lên!', 'Mở sách ra!', 'Đi ngủ đi!'], correctIndex: 0, hint: '"Sit down" = ngồi xuống!', explanation: '"Sit down, please!" = Mời con ngồi xuống!' },
  { prompt: 'Câu "Stand up, please!" nghĩa là gì?', englishSpeech: 'Stand up, please!', options: ['Mời con đứng lên!', 'Mời con ngồi xuống!', 'Đóng sách lại!', 'Vỗ tay nào!'], correctIndex: 0, hint: '"Stand up" = đứng lên!', explanation: '"Stand up, please!" = Mời con đứng lên!' },
  { prompt: 'Câu "Open your book!" nghĩa là gì?', englishSpeech: 'Open your book!', options: ['Hãy mở sách ra!', 'Hãy đóng sách lại!', 'Hãy đứng lên!', 'Hãy hát lên!'], correctIndex: 0, hint: '"Open" = mở, "book" = quyển sách!', explanation: '"Open your book!" = Hãy mở sách của con ra!' },
  { prompt: 'Câu "Close your book!" nghĩa là gì?', englishSpeech: 'Close your book!', options: ['Hãy gấp sách lại!', 'Hãy mở sách ra!', 'Hãy vẽ tranh!', 'Hãy nghe nhạc!'], correctIndex: 0, hint: '"Close" = đóng / gấp lại!', explanation: '"Close your book!" = Hãy gấp sách lại!' },
  { prompt: 'Câu "What color is it?" hỏi về điều gì?', englishSpeech: 'What color is it?', options: ['Nó màu gì thế?', 'Nó tên là gì?', 'Có mấy cái?', 'Nó ở đâu?'], correctIndex: 0, hint: '"Color" là màu sắc!', explanation: '"What color is it?" = Nó có màu gì thế?' },
  { prompt: 'Câu "How are you?" hỏi bạn điều gì?', englishSpeech: 'How are you?', options: ['Bạn có khỏe không?', 'Bạn mấy tuổi?', 'Bạn tên gì?', 'Bạn thích màu gì?'], correctIndex: 0, hint: 'Thường trả lời: "I am fine, thank you!"', explanation: '"How are you?" = Bạn có khỏe không?' },
  { prompt: 'Câu "I love my family!" nghĩa là gì?', englishSpeech: 'I love my family!', options: ['Con yêu gia đình con!', 'Con thích đi công viên!', 'Con thích ăn kem!', 'Con đi học đây!'], correctIndex: 0, hint: '"Love" = yêu, "family" = gia đình!', explanation: '"I love my family!" = Con yêu gia đình của con!' },
  { prompt: 'Chọn từ đúng: "It is ___ apple." 🍎', englishSpeech: 'It is an apple.', options: ['an', 'a', 'two', 'are'], correctIndex: 0, hint: 'Trước chữ "a" (nguyên âm) ta dùng "an"!', explanation: '"It is an apple." (Đó là một quả táo.)' },
  { prompt: 'Chọn từ đúng: "It is ___ banana." 🍌', englishSpeech: 'It is a banana.', options: ['a', 'an', 'am', 'are'], correctIndex: 0, hint: 'Trước chữ "b" (phụ âm) ta dùng "a"!', explanation: '"It is a banana." (Đó là một quả chuối.)' },
];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 560+ unique IOE Grade 1–2 English questions!
 */
export function getGirlEnglishBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. IOE Listen & Choose Vietnamese meaning (136 unique questions)
  for (const w of IOE_GIRL_WORDS) {
    const others = shuffle(IOE_GIRL_WORDS.filter((x) => x.word !== w.word && x.cat === w.cat))
      .slice(0, 3)
      .map((o) => `${o.vi} ${o.emoji}`);
    bank.push({
      id: `ge-vi-${seq++}`,
      subject: 'english',
      sourceTag: 'Chuẩn IOE',
      prompt: `Nghe từ tiếng Anh "${w.word}" và chọn nghĩa đúng nhé!`,
      speechText: `Từ ${w.word} trong tiếng Anh nghĩa là gì nhỉ?`,
      englishSpeech: w.word,
      ...(w.colorHex ? { colorSwatch: w.colorHex } : { visualEmojis: [w.emoji] }),
      options: [`${w.vi} ${w.emoji}`, ...others],
      correctIndex: 0,
      hint: `Con bấm nút "Nghe Tiếng Anh" và nhìn hình minh họa nhé!`,
      explanation: `"${w.word}" nghĩa là ${w.vi}!`,
    });
  }

  // 2. IOE Picture/Vietnamese -> Choose English word (136 unique questions)
  for (const w of IOE_GIRL_WORDS) {
    const others = shuffle(IOE_GIRL_WORDS.filter((x) => x.word !== w.word && x.cat === w.cat))
      .slice(0, 3)
      .map((o) => o.word);
    bank.push({
      id: `ge-en-${seq++}`,
      subject: 'english',
      sourceTag: 'Chuẩn IOE',
      prompt: `"${w.vi}" trong tiếng Anh là từ nào?`,
      speechText: `${w.vi} trong tiếng Anh là từ nào nhỉ?`,
      englishSpeech: w.word,
      ...(w.colorHex ? { colorSwatch: w.colorHex } : { visualEmojis: [w.emoji] }),
      options: [w.word, ...others],
      correctIndex: 0,
      hint: `Bắt đầu bằng chữ cái "${w.word[0].toUpperCase()}" đấy!`,
      explanation: `${w.vi} trong tiếng Anh là "${w.word}"!`,
    });
  }

  // 3. IOE Classic: Missing Letter in English word! (136 unique questions)
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  for (const w of IOE_GIRL_WORDS) {
    const upper = w.word.toUpperCase();
    const pos = upper.length > 3 ? Math.floor(upper.length / 2) : upper.length - 1;
    const answerChar = upper[pos];
    const masked = upper
      .split('')
      .map((ch, idx) => (idx === pos ? '_' : ch))
      .join(' ');
    const fakeChars = shuffle(ALPHABET.filter((ch) => ch !== answerChar)).slice(0, 3);
    bank.push({
      id: `ge-ml-${seq++}`,
      subject: 'english',
      sourceTag: 'Chuẩn IOE',
      prompt: `Điền chữ cái tiếng Anh còn thiếu (${w.vi}): ${masked}`,
      speechText: `Điền chữ cái còn thiếu cho từ ${w.vi}`,
      englishSpeech: w.word,
      ...(w.colorHex ? { colorSwatch: w.colorHex } : { visualEmojis: [w.emoji] }),
      options: [answerChar, ...fakeChars],
      correctIndex: 0,
      hint: `Bấm nghe phát âm từ "${w.word}" để đoán chữ cái bị thiếu nhé!`,
      explanation: `Điền chữ "${answerChar}" ta được từ "${upper}" (${w.vi})!`,
    });
  }

  // 4. IOE Classic: Odd One Out (Chọn từ khác loại) (120 unique questions)
  const cats = Array.from(new Set(IOE_GIRL_WORDS.map((w) => w.cat)));
  for (let i = 0; i < 120; i++) {
    const mainCat = cats[i % cats.length];
    const oddCat = cats[(i + 1 + (i % (cats.length - 1))) % cats.length];
    const mainPool = IOE_GIRL_WORDS.filter((w) => w.cat === mainCat);
    const oddPool = IOE_GIRL_WORDS.filter((w) => w.cat === oddCat);
    const start = (i * 3) % mainPool.length;
    const trio = [
      mainPool[start % mainPool.length],
      mainPool[(start + 1) % mainPool.length],
      mainPool[(start + 2) % mainPool.length],
    ];
    const odd = oddPool[i % oddPool.length];
    bank.push({
      id: `ge-odd-${seq++}`,
      subject: 'english',
      sourceTag: 'Chuẩn IOE',
      prompt: 'Chọn từ Tiếng Anh KHÁC LOẠI (Odd one out):',
      speechText: 'Trong 4 từ tiếng Anh sau, từ nào khác loại với 3 từ còn lại?',
      options: [
        `${odd.word} (${odd.emoji})`,
        `${trio[0].word} (${trio[0].emoji})`,
        `${trio[1].word} (${trio[1].emoji})`,
        `${trio[2].word} (${trio[2].emoji})`,
      ],
      correctIndex: 0,
      hint: `Có 3 từ cùng thuộc nhóm "${mainCat}", còn 1 từ thuộc nhóm "${oddCat}"!`,
      explanation: `"${odd.word}" (${odd.vi}) thuộc nhóm ${oddCat}, khác với 3 từ thuộc nhóm ${mainCat}!`,
    });
  }

  // 5. IOE Basic Dialogues & Sentences (20 questions)
  for (const d of IOE_GIRL_DIALOGUES) {
    bank.push({
      ...d,
      id: `ge-dlg-${seq++}`,
      subject: 'english',
      sourceTag: 'Chuẩn IOE',
    });
  }

  cachedBank = bank;
  return bank;
}
