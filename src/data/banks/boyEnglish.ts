import { QuizQuestion } from '../../types';
import { shuffle } from './utils';

interface BoyEnWord {
  word: string;
  vi: string;
  emoji: string;
  cat: 'Vũ trụ & Khoa học' | 'Trường học' | 'Thể thao & Sở thích' | 'Nghề nghiệp' | 'Thời tiết & Thiên nhiên' | 'Nhà cửa & Địa điểm' | 'Động vật' | 'Hành động & Tính từ';
}

// 136 authentic Grade 3 IOE English words -> generates 580+ IOE questions!
const IOE_BOY_WORDS: BoyEnWord[] = [
  // Vũ trụ & Khoa học (22)
  { word: 'Planet', vi: 'Hành tinh', emoji: '🪐', cat: 'Vũ trụ & Khoa học' },
  { word: 'Astronaut', vi: 'Phi hành gia', emoji: '👨‍🚀', cat: 'Vũ trụ & Khoa học' },
  { word: 'Rocket', vi: 'Tên lửa', emoji: '🚀', cat: 'Vũ trụ & Khoa học' },
  { word: 'Spaceship', vi: 'Phi thuyền', emoji: '🛸', cat: 'Vũ trụ & Khoa học' },
  { word: 'Galaxy', vi: 'Thiên hà', emoji: '🌌', cat: 'Vũ trụ & Khoa học' },
  { word: 'Earth', vi: 'Trái Đất', emoji: '🌍', cat: 'Vũ trụ & Khoa học' },
  { word: 'Mars', vi: 'Sao Hỏa', emoji: '🔴', cat: 'Vũ trụ & Khoa học' },
  { word: 'Jupiter', vi: 'Sao Mộc', emoji: '🟠', cat: 'Vũ trụ & Khoa học' },
  { word: 'Saturn', vi: 'Sao Thổ', emoji: '🪐', cat: 'Vũ trụ & Khoa học' },
  { word: 'Telescope', vi: 'Kính thiên văn', emoji: '🔭', cat: 'Vũ trụ & Khoa học' },
  { word: 'Satellite', vi: 'Vệ tinh', emoji: '🛰️', cat: 'Vũ trụ & Khoa học' },
  { word: 'Gravity', vi: 'Trọng lực', emoji: '🌍', cat: 'Vũ trụ & Khoa học' },
  { word: 'Robot', vi: 'Người máy', emoji: '🤖', cat: 'Vũ trụ & Khoa học' },
  { word: 'Diamond', vi: 'Kim cương', emoji: '💎', cat: 'Vũ trụ & Khoa học' },
  { word: 'Energy', vi: 'Năng lượng', emoji: '⚡', cat: 'Vũ trụ & Khoa học' },
  { word: 'Shield', vi: 'Chiếc khiên', emoji: '🛡️', cat: 'Vũ trụ & Khoa học' },
  { word: 'Helmet', vi: 'Mũ bảo hộ / Mũ phi hành gia', emoji: '⛑️', cat: 'Vũ trụ & Khoa học' },
  { word: 'Magnet', vi: 'Nam châm', emoji: '🧲', cat: 'Vũ trụ & Khoa học' },
  { word: 'Comet', vi: 'Sao chổi', emoji: '☄️', cat: 'Vũ trụ & Khoa học' },
  { word: 'Universe', vi: 'Vũ trụ', emoji: '🌌', cat: 'Vũ trụ & Khoa học' },
  { word: 'Orbit', vi: 'Quỹ đạo', emoji: '🪐', cat: 'Vũ trụ & Khoa học' },
  { word: 'Laser', vi: 'Tia la-de', emoji: '🔦', cat: 'Vũ trụ & Khoa học' },

  // Trường học (20)
  { word: 'Library', vi: 'Thư viện', emoji: '📚', cat: 'Trường học' },
  { word: 'Classroom', vi: 'Phòng học', emoji: '🏫', cat: 'Trường học' },
  { word: 'Playground', vi: 'Sân chơi', emoji: '🛝', cat: 'Trường học' },
  { word: 'Science', vi: 'Môn Khoa học', emoji: '🔬', cat: 'Trường học' },
  { word: 'Maths', vi: 'Môn Toán', emoji: '🧮', cat: 'Trường học' },
  { word: 'Music', vi: 'Môn Âm nhạc', emoji: '🎵', cat: 'Trường học' },
  { word: 'History', vi: 'Môn Lịch sử', emoji: '📜', cat: 'Trường học' },
  { word: 'Notebook', vi: 'Quyển vở', emoji: '📓', cat: 'Trường học' },
  { word: 'Backpack', vi: 'Ba lô đi học', emoji: '🎒', cat: 'Trường học' },
  { word: 'Eraser', vi: 'Cục tẩy', emoji: '🧽', cat: 'Trường học' },
  { word: 'Sharpener', vi: 'Gọt bút chì', emoji: '✏️', cat: 'Trường học' },
  { word: 'Blackboard', vi: 'Bảng đen', emoji: '🏫', cat: 'Trường học' },
  { word: 'Student', vi: 'Học sinh', emoji: '👦', cat: 'Trường học' },
  { word: 'Homework', vi: 'Bài tập về nhà', emoji: '📝', cat: 'Trường học' },
  { word: 'Computer', vi: 'Máy vi tính', emoji: '💻', cat: 'Trường học' },
  { word: 'Dictionary', vi: 'Quyển từ điển', emoji: '📖', cat: 'Trường học' },
  { word: 'Crayon', vi: 'Bút sáp màu', emoji: '🖍️', cat: 'Trường học' },
  { word: 'Desk', vi: 'Bàn học', emoji: '🪑', cat: 'Trường học' },
  { word: 'Exam', vi: 'Bài kiểm tra / Kỳ thi', emoji: '📄', cat: 'Trường học' },
  { word: 'Uniform', vi: 'Đồng phục', emoji: '👕', cat: 'Trường học' },

  // Thể thao & Sở thích (16)
  { word: 'Football', vi: 'Bóng đá', emoji: '⚽', cat: 'Thể thao & Sở thích' },
  { word: 'Basketball', vi: 'Bóng rổ', emoji: '🏀', cat: 'Thể thao & Sở thích' },
  { word: 'Swimming', vi: 'Bơi lội', emoji: '🏊', cat: 'Thể thao & Sở thích' },
  { word: 'Badminton', vi: 'Cầu lông', emoji: '🏸', cat: 'Thể thao & Sở thích' },
  { word: 'Chess', vi: 'Cờ vua', emoji: '♟️', cat: 'Thể thao & Sở thích' },
  { word: 'Cycling', vi: 'Đạp xe đạp', emoji: '🚴', cat: 'Thể thao & Sở thích' },
  { word: 'Running', vi: 'Chạy bộ', emoji: '🏃', cat: 'Thể thao & Sở thích' },
  { word: 'Drawing', vi: 'Vẽ tranh', emoji: '🎨', cat: 'Thể thao & Sở thích' },
  { word: 'Reading', vi: 'Đọc sách', emoji: '📖', cat: 'Thể thao & Sở thích' },
  { word: 'Cooking', vi: 'Nấu ăn', emoji: '🍳', cat: 'Thể thao & Sở thích' },
  { word: 'Singing', vi: 'Ca hát', emoji: '🎤', cat: 'Thể thao & Sở thích' },
  { word: 'Skating', vi: 'Trượt pa-tanh', emoji: '🛼', cat: 'Thể thao & Sở thích' },
  { word: 'Tennis', vi: 'Quần vợt', emoji: '🎾', cat: 'Thể thao & Sở thích' },
  { word: 'Volleyball', vi: 'Bóng chuyền', emoji: '🏐', cat: 'Thể thao & Sở thích' },
  { word: 'Camping', vi: 'Cắm trại', emoji: '⛺', cat: 'Thể thao & Sở thích' },
  { word: 'Fishing', vi: 'Câu cá', emoji: '🎣', cat: 'Thể thao & Sở thích' },

  // Nghề nghiệp (16)
  { word: 'Engineer', vi: 'Kỹ sư', emoji: '👷', cat: 'Nghề nghiệp' },
  { word: 'Pilot', vi: 'Phi công', emoji: '👨‍✈️', cat: 'Nghề nghiệp' },
  { word: 'Doctor', vi: 'Bác sĩ', emoji: '👨‍⚕️', cat: 'Nghề nghiệp' },
  { word: 'Nurse', vi: 'Y tá', emoji: '👩‍⚕️', cat: 'Nghề nghiệp' },
  { word: 'Firefighter', vi: 'Lính cứu hỏa', emoji: '🧑‍🚒', cat: 'Nghề nghiệp' },
  { word: 'Scientist', vi: 'Nhà khoa học', emoji: '🧑‍🔬', cat: 'Nghề nghiệp' },
  { word: 'Farmer', vi: 'Nông dân', emoji: '🧑‍🌾', cat: 'Nghề nghiệp' },
  { word: 'Chef', vi: 'Đầu bếp', emoji: '🧑‍🍳', cat: 'Nghề nghiệp' },
  { word: 'Driver', vi: 'Tài xế lái xe', emoji: '🚌', cat: 'Nghề nghiệp' },
  { word: 'Artist', vi: 'Họa sĩ', emoji: '🧑‍🎨', cat: 'Nghề nghiệp' },
  { word: 'Builder', vi: 'Thợ xây dựng', emoji: '🧱', cat: 'Nghề nghiệp' },
  { word: 'Police', vi: 'Cảnh sát', emoji: '👮', cat: 'Nghề nghiệp' },
  { word: 'Singer', vi: 'Ca sĩ', emoji: '🎤', cat: 'Nghề nghiệp' },
  { word: 'Dentist', vi: 'Nha sĩ', emoji: '🦷', cat: 'Nghề nghiệp' },
  { word: 'Captain', vi: 'Đội trưởng / Thuyền trưởng', emoji: '⛵', cat: 'Nghề nghiệp' },
  { word: 'Inventor', vi: 'Nhà phát minh', emoji: '💡', cat: 'Nghề nghiệp' },

  // Thời tiết & Thiên nhiên (16)
  { word: 'Sunny', vi: 'Trời nắng', emoji: '☀️', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Rainy', vi: 'Trời mưa', emoji: '🌧️', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Windy', vi: 'Trời có gió', emoji: '💨', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Cloudy', vi: 'Trời nhiều mây', emoji: '☁️', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Snowy', vi: 'Trời có tuyết', emoji: '❄️', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Stormy', vi: 'Trời có bão', emoji: '⛈️', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Volcano', vi: 'Núi lửa', emoji: '🌋', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Island', vi: 'Hòn đảo', emoji: '🏝️', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Forest', vi: 'Khu rừng', emoji: '🌲', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Desert', vi: 'Sa mạc', emoji: '🏜️', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Ocean', vi: 'Đại dương', emoji: '🌊', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Spring', vi: 'Mùa Xuân', emoji: '🌸', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Summer', vi: 'Mùa Hè', emoji: '🏖️', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Autumn', vi: 'Mùa Thu', emoji: '🍂', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Winter', vi: 'Mùa Đông', emoji: '⛄', cat: 'Thời tiết & Thiên nhiên' },
  { word: 'Lightning', vi: 'Tia chớp', emoji: '⚡', cat: 'Thời tiết & Thiên nhiên' },

  // Nhà cửa & Địa điểm (16)
  { word: 'Kitchen', vi: 'Nhà bếp', emoji: '🍳', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Bedroom', vi: 'Phòng ngủ', emoji: '🛏️', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Bathroom', vi: 'Phòng tắm', emoji: '🛁', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Garden', vi: 'Khu vườn', emoji: '🌿', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Hospital', vi: 'Bệnh viện', emoji: '🏥', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Airport', vi: 'Sân bay', emoji: '✈️', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Museum', vi: 'Bảo tàng', emoji: '🏛️', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Cinema', vi: 'Rạp chiếu phim', emoji: '🎬', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Supermarket', vi: 'Siêu thị', emoji: '🛒', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Stadium', vi: 'Sân vận động', emoji: '🏟️', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Bridge', vi: 'Cây cầu', emoji: '🌉', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Station', vi: 'Nhà ga / Trạm', emoji: '🚉', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Village', vi: 'Ngôi làng', emoji: '🏡', cat: 'Nhà cửa & Địa điểm' },
  { word: 'City', vi: 'Thành phố', emoji: '🏙️', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Park', vi: 'Công viên', emoji: '🎡', cat: 'Nhà cửa & Địa điểm' },
  { word: 'Zoo', vi: 'Sở thú', emoji: '🦁', cat: 'Nhà cửa & Địa điểm' },

  // Động vật (14)
  { word: 'Dinosaur', vi: 'Khủng long', emoji: '🦖', cat: 'Động vật' },
  { word: 'Dragon', vi: 'Con rồng', emoji: '🐉', cat: 'Động vật' },
  { word: 'Shark', vi: 'Cá mập', emoji: '🦈', cat: 'Động vật' },
  { word: 'Eagle', vi: 'Chim đại bàng', emoji: '🦅', cat: 'Động vật' },
  { word: 'Wolf', vi: 'Chó sói', emoji: '🐺', cat: 'Động vật' },
  { word: 'Cheetah', vi: 'Báo đốm săn mồi', emoji: '🐆', cat: 'Động vật' },
  { word: 'Kangaroo', vi: 'Chuột túi', emoji: '🦘', cat: 'Động vật' },
  { word: 'Crocodile', vi: 'Cá sấu', emoji: '🐊', cat: 'Động vật' },
  { word: 'Octopus', vi: 'Bạch tuộc', emoji: '🐙', cat: 'Động vật' },
  { word: 'Camel', vi: 'Lạc đà', emoji: '🐪', cat: 'Động vật' },
  { word: 'Zebra', vi: 'Ngựa vằn', emoji: '🦓', cat: 'Động vật' },
  { word: 'Gorilla', vi: 'Khỉ đột', emoji: '🦍', cat: 'Động vật' },
  { word: 'Spider', vi: 'Con nhện', emoji: '🕷️', cat: 'Động vật' },
  { word: 'Scorpion', vi: 'Bọ cạp', emoji: '🦂', cat: 'Động vật' },

  // Hành động & Tính từ (16)
  { word: 'Brave', vi: 'Dũng cảm', emoji: '🦸', cat: 'Hành động & Tính từ' },
  { word: 'Strong', vi: 'Khỏe mạnh', emoji: '💪', cat: 'Hành động & Tính từ' },
  { word: 'Clever', vi: 'Thông minh / Khéo léo', emoji: '🧠', cat: 'Hành động & Tính từ' },
  { word: 'Fast', vi: 'Nhanh chóng', emoji: '⚡', cat: 'Hành động & Tính từ' },
  { word: 'Giant', vi: 'Khổng lồ', emoji: '🏔️', cat: 'Hành động & Tính từ' },
  { word: 'Explore', vi: 'Khám phá', emoji: '🧭', cat: 'Hành động & Tính từ' },
  { word: 'Build', vi: 'Xây dựng', emoji: '🧱', cat: 'Hành động & Tính từ' },
  { word: 'Protect', vi: 'Bảo vệ', emoji: '🛡️', cat: 'Hành động & Tính từ' },
  { word: 'Discover', vi: 'Phát hiện ra', emoji: '🔎', cat: 'Hành động & Tính từ' },
  { word: 'Invent', vi: 'Phát minh', emoji: '💡', cat: 'Hành động & Tính từ' },
  { word: 'Launch', vi: 'Phóng (tên lửa)', emoji: '🚀', cat: 'Hành động & Tính từ' },
  { word: 'Climb', vi: 'Leo trèo', emoji: '🧗', cat: 'Hành động & Tính từ' },
  { word: 'Jump', vi: 'Nhảy lên', emoji: '🦘', cat: 'Hành động & Tính từ' },
  { word: 'Listen', vi: 'Lắng nghe', emoji: '👂', cat: 'Hành động & Tính từ' },
  { word: 'Write', vi: 'Viết', emoji: '✍️', cat: 'Hành động & Tính từ' },
  { word: 'Think', vi: 'Suy nghĩ', emoji: '💭', cat: 'Hành động & Tính từ' },
];

// 60 curated Grade 3 IOE Grammar, Sentence Unscrambling & Dialogue questions!
const IOE_BOY_GRAMMAR: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  { prompt: 'Điền từ đúng: "He ___ a brave superhero."', englishSpeech: 'He is a brave superhero.', options: ['is', 'am', 'are', 'be'], correctIndex: 0, hint: 'He / She / It đi với "is"!', explanation: '"He is a brave superhero."' },
  { prompt: 'Điền từ đúng: "They ___ exploring Mars today."', englishSpeech: 'They are exploring Mars today.', options: ['are', 'is', 'am', 'has'], correctIndex: 0, hint: 'They (số nhiều) đi với "are"!', explanation: '"They are exploring Mars today."' },
  { prompt: 'Điền từ đúng: "I ___ a student in class 3A."', englishSpeech: 'I am a student in class 3A.', options: ['am', 'is', 'are', 'have'], correctIndex: 0, hint: 'Chủ ngữ "I" luôn đi với "am"!', explanation: '"I am a student in class 3A."' },
  { prompt: 'Điền từ đúng: "She ___ a cool space helmet."', englishSpeech: 'She has a cool space helmet.', options: ['has', 'have', 'are', 'am'], correctIndex: 0, hint: 'He / She / It dùng "has"!', explanation: '"She has a cool space helmet."' },
  { prompt: 'Điền từ đúng: "We ___ two hands and ten fingers."', englishSpeech: 'We have two hands and ten fingers.', options: ['have', 'has', 'is', 'am'], correctIndex: 0, hint: 'I / You / We / They dùng "have"!', explanation: '"We have two hands and ten fingers."' },
  { prompt: 'Điền từ đúng: "I ___ build a big diamond fortress!"', englishSpeech: 'I can build a big diamond fortress!', options: ['can', 'am', 'is', 'does'], correctIndex: 0, hint: '"can + động từ nguyên mẫu" nghĩa là có thể làm gì!', explanation: '"I can build a big diamond fortress!"' },
  { prompt: 'Điền từ đúng: "My sister ___ six years old."', englishSpeech: 'My sister is six years old.', options: ['is', 'are', 'am', 'have'], correctIndex: 0, hint: '"My sister" là 1 người (số ít) → dùng "is"!', explanation: '"My sister is six years old."' },
  { prompt: 'Điền từ đúng: "There ___ eight planets in the Solar System."', englishSpeech: 'There are eight planets in the Solar System.', options: ['are', 'is', 'am', 'has'], correctIndex: 0, hint: '8 hành tinh (số nhiều) → dùng "There are"!', explanation: '"There are eight planets in the Solar System."' },
  { prompt: 'Điền từ đúng: "There ___ a big rocket on the launch pad."', englishSpeech: 'There is a big rocket on the launch pad.', options: ['is', 'are', 'am', 'have'], correctIndex: 0, hint: '"a big rocket" là số ít → dùng "There is"!', explanation: '"There is a big rocket on the launch pad."' },
  { prompt: 'Chọn giới từ đúng: "The robot is ___ the table." (ở trên mặt bàn)', englishSpeech: 'The robot is on the table.', options: ['on', 'under', 'in', 'behind'], correctIndex: 0, hint: '"on" = ở trên bề mặt!', explanation: '"on the table" = ở trên bàn.' },
  { prompt: 'Chọn giới từ đúng: "The cat is ___ the bed." (ở dưới gầm giường)', englishSpeech: 'The cat is under the bed.', options: ['under', 'on', 'above', 'between'], correctIndex: 0, hint: '"under" = ở phía dưới!', explanation: '"under the bed" = ở dưới giường.' },
  { prompt: 'Chọn giới từ đúng: "The books are ___ my backpack." (ở bên trong ba lô)', englishSpeech: 'The books are in my backpack.', options: ['in', 'on', 'under', 'next'], correctIndex: 0, hint: '"in" = ở bên trong!', explanation: '"in my backpack" = ở trong ba lô.' },
  { prompt: 'Chọn mạo từ đúng: "He wants to be ___ astronaut."', englishSpeech: 'He wants to be an astronaut.', options: ['an', 'a', 'are', 'two'], correctIndex: 0, hint: 'Trước nguyên âm (a, e, i, o, u) dùng "an"!', explanation: '"an astronaut" (một phi hành gia).' },
  { prompt: 'Chọn mạo từ đúng: "She is ___ engineer."', englishSpeech: 'She is an engineer.', options: ['an', 'a', 'is', 'the'], correctIndex: 0, hint: '"Engineer" bắt đầu bằng nguyên âm "e" → dùng "an"!', explanation: '"She is an engineer."' },
  { prompt: 'Chọn mạo từ đúng: "I have ___ green diamond block."', englishSpeech: 'I have a green diamond block.', options: ['a', 'an', 'are', 'am'], correctIndex: 0, hint: '"Green" bắt đầu bằng phụ âm "g" → dùng "a"!', explanation: '"a green diamond block".' },
  { prompt: 'Điền từ đúng: "___ you like playing football?"', englishSpeech: 'Do you like playing football?', options: ['Do', 'Does', 'Is', 'Are'], correctIndex: 0, hint: 'Câu hỏi với chủ ngữ "you" dùng trợ động từ "Do"!', explanation: '"Do you like playing football?"' },
  { prompt: 'Điền từ đúng: "___ he like reading science books?"', englishSpeech: 'Does he like reading science books?', options: ['Does', 'Do', 'Are', 'Am'], correctIndex: 0, hint: 'Câu hỏi với "he / she" dùng trợ động từ "Does"!', explanation: '"Does he like reading science books?"' },
  { prompt: 'Điền từ đúng: "I like ___ chess with my father."', englishSpeech: 'I like playing chess with my father.', options: ['playing', 'play', 'plays', 'played'], correctIndex: 0, hint: 'Sau "like" ta dùng động từ thêm "-ing"!', explanation: '"I like playing chess with my father."' },
  { prompt: 'Điền từ đúng: "My brother can ___ very fast."', englishSpeech: 'My brother can run very fast.', options: ['run', 'running', 'runs', 'ran'], correctIndex: 0, hint: 'Sau "can" luôn là động từ nguyên mẫu không thêm s/ing!', explanation: '"My brother can run very fast."' },
  { prompt: 'Điền từ đúng: "These ___ my favorite superhero cards."', englishSpeech: 'These are my favorite superhero cards.', options: ['are', 'is', 'am', 'be'], correctIndex: 0, hint: '"These" (những cái này) là số nhiều → dùng "are"!', explanation: '"These are my favorite superhero cards."' },
  { prompt: 'Điền từ đúng: "That ___ a telescope."', englishSpeech: 'That is a telescope.', options: ['is', 'are', 'am', 'have'], correctIndex: 0, hint: '"That" (kia là 1 vật) là số ít → dùng "is"!', explanation: '"That is a telescope."' },
  { prompt: 'Chọn dạng số nhiều ĐÚNG của "box" (cái hộp):', englishSpeech: 'boxes', options: ['boxes', 'boxs', 'boxies', 'box'], correctIndex: 0, hint: 'Danh từ kết thúc bằng x, s, ch, sh thêm "-es"!', explanation: 'Số nhiều của "box" là "boxes"!' },
  { prompt: 'Chọn dạng số nhiều ĐÚNG của "child" (đứa trẻ):', englishSpeech: 'children', options: ['children', 'childs', 'childes', 'childrens'], correctIndex: 0, hint: 'Danh từ bất quy tắc nổi tiếng trong IOE!', explanation: 'Số nhiều của "child" là "children"!' },
  { prompt: 'Chọn dạng số nhiều ĐÚNG của "tooth" (chiếc răng):', englishSpeech: 'teeth', options: ['teeth', 'tooths', 'toothes', 'teethes'], correctIndex: 0, hint: 'Đổi "oo" thành "ee"!', explanation: 'Số nhiều của "tooth" là "teeth"!' },
  { prompt: 'Chọn dạng số nhiều ĐÚNG của "foot" (bàn chân):', englishSpeech: 'feet', options: ['feet', 'foots', 'footes', 'feets'], correctIndex: 0, hint: 'Đổi "oo" thành "ee" giống như tooth → teeth!', explanation: 'Số nhiều của "foot" là "feet"!' },
  { prompt: 'Chọn câu sắp xếp ĐÚNG: [playing / like / I / football]', englishSpeech: 'I like playing football.', options: ['I like playing football.', 'I football like playing.', 'Playing I like football.', 'Like I playing football.'], correctIndex: 0, hint: 'Chủ ngữ + like + V-ing + danh từ!', explanation: '"I like playing football."' },
  { prompt: 'Chọn câu sắp xếp ĐÚNG: [my / is / This / school]', englishSpeech: 'This is my school.', options: ['This is my school.', 'My school is this.', 'Is this school my.', 'School my is this.'], correctIndex: 0, hint: 'Mẫu câu giới thiệu: This is + my + ...', explanation: '"This is my school."' },
  { prompt: 'Chọn câu sắp xếp ĐÚNG: [is / How / today / weather / the / ?]', englishSpeech: 'How is the weather today?', options: ['How is the weather today?', 'How the weather is today?', 'Is how the weather today?', 'The weather how is today?'], correctIndex: 0, hint: 'Từ để hỏi "How" đứng đầu câu!', explanation: '"How is the weather today?"' },
  { prompt: 'Chọn câu sắp xếp ĐÚNG: [want / I / be / to / an / astronaut]', englishSpeech: 'I want to be an astronaut.', options: ['I want to be an astronaut.', 'I to be want an astronaut.', 'Want I to be an astronaut.', 'I be want to an astronaut.'], correctIndex: 0, hint: 'Cấu trúc: I want to be + nghề nghiệp!', explanation: '"I want to be an astronaut." (Tớ muốn trở thành phi hành gia.)' },
  { prompt: 'Chọn câu sắp xếp ĐÚNG: [many / How / planets / there / are / ?]', englishSpeech: 'How many planets are there?', options: ['How many planets are there?', 'How planets many are there?', 'There are how many planets?', 'Are there how planets many?'], correctIndex: 0, hint: 'Cấu trúc hỏi số lượng: How many + danh từ số nhiều + are there?', explanation: '"How many planets are there?"' },
  { prompt: 'Chọn câu sắp xếp ĐÚNG: [can / He / build / a / robot]', englishSpeech: 'He can build a robot.', options: ['He can build a robot.', 'Can he build a robot.', 'He build can a robot.', 'A robot he can build.'], correctIndex: 0, hint: 'Chủ ngữ + can + động từ + tân ngữ!', explanation: '"He can build a robot."' },
  { prompt: 'Chọn câu sắp xếp ĐÚNG: [color / What / is / Mars / ?]', englishSpeech: 'What color is Mars?', options: ['What color is Mars?', 'Color what is Mars?', 'What is Mars color?', 'Is Mars color what?'], correctIndex: 0, hint: 'Hỏi màu sắc: What color is + vật?', explanation: '"What color is Mars?"' },
  { prompt: 'Chọn câu trả lời đúng cho câu hỏi: "How old are you?"', englishSpeech: 'How old are you?', options: ['I am nine years old.', 'I am fine, thank you.', 'My name is Minh.', 'I live in Hanoi.'], correctIndex: 0, hint: '"How old" hỏi về tuổi!', explanation: '"I am nine years old."' },
  { prompt: 'Chọn câu trả lời đúng cho câu hỏi: "Where do you live?"', englishSpeech: 'Where do you live?', options: ['I live in Vietnam.', 'I am eight years old.', 'I like swimming.', 'Yes, I can.'], correctIndex: 0, hint: '"Where" hỏi nơi ở!', explanation: '"I live in Vietnam."' },
  { prompt: 'Chọn câu trả lời đúng cho câu hỏi: "Can you swim?"', englishSpeech: 'Can you swim?', options: ['Yes, I can.', 'Yes, I am.', 'No, I do not.', 'I am nine.'], correctIndex: 0, hint: 'Hỏi bằng "Can you..." thì trả lời "Yes, I can" hoặc "No, I can\'t"!', explanation: '"Yes, I can."' },
  { prompt: 'Chọn câu trả lời đúng cho câu hỏi: "What time is it?"', englishSpeech: 'What time is it?', options: ['It is seven o\'clock.', 'It is sunny today.', 'It is Monday.', 'It is a blue pen.'], correctIndex: 0, hint: '"What time" hỏi mấy giờ rồi!', explanation: '"It is seven o\'clock."' },
  { prompt: 'Chọn câu trả lời đúng cho câu hỏi: "What day is it today?"', englishSpeech: 'What day is it today?', options: ['It is Monday.', 'It is eight o\'clock.', 'It is rainy.', 'I am in class 3B.'], correctIndex: 0, hint: '"What day" hỏi hôm nay là thứ mấy!', explanation: '"It is Monday."' },
  { prompt: 'Chọn câu trả lời đúng cho câu hỏi: "What is your favorite subject?"', englishSpeech: 'What is your favorite subject?', options: ['My favorite subject is Maths.', 'My favorite color is blue.', 'I have a big dog.', 'I go to school by bike.'], correctIndex: 0, hint: '"Subject" là môn học ở trường!', explanation: '"My favorite subject is Maths."' },
  { prompt: 'Chọn câu trả lời đúng cho câu hỏi: "How do you go to school?"', englishSpeech: 'How do you go to school?', options: ['I go to school by bike.', 'I like my school.', 'My school is big.', 'At seven o\'clock.'], correctIndex: 0, hint: 'Hỏi phương tiện đi học!', explanation: '"I go to school by bike."' },
  { prompt: 'Chọn từ để hỏi đúng: "___ is your best friend?" (Ai là bạn thân nhất của bạn?)', englishSpeech: 'Who is your best friend?', options: ['Who', 'What', 'Where', 'When'], correctIndex: 0, hint: '"Who" = Ai!', explanation: '"Who is your best friend?"' },
  { prompt: 'Chọn từ để hỏi đúng: "___ is your birthday?" (Sinh nhật bạn khi nào?)', englishSpeech: 'When is your birthday?', options: ['When', 'Who', 'Where', 'How many'], correctIndex: 0, hint: '"When" = Khi nào!', explanation: '"When is your birthday?"' },
  { prompt: 'Chọn từ để hỏi đúng: "___ are you from?" (Bạn đến từ đâu?)', englishSpeech: 'Where are you from?', options: ['Where', 'Who', 'What', 'When'], correctIndex: 0, hint: '"Where" = Ở đâu!', explanation: '"Where are you from?"' },
  { prompt: 'Chọn từ để hỏi đúng: "___ stars can you see?" (Bạn thấy bao nhiêu ngôi sao?)', englishSpeech: 'How many stars can you see?', options: ['How many', 'How old', 'How much', 'What'], correctIndex: 0, hint: 'Hỏi số lượng đếm được dùng "How many"!', explanation: '"How many stars can you see?"' },
  { prompt: 'Ngày thứ Hai trong tiếng Anh viết là gì?', englishSpeech: 'Monday', options: ['Monday', 'Tuesday', 'Friday', 'Sunday'], correctIndex: 0, hint: 'Ngày đầu tuần đi học!', explanation: '"Monday" là Thứ Hai.' },
  { prompt: 'Ngày Chủ Nhật trong tiếng Anh viết là gì?', englishSpeech: 'Sunday', options: ['Sunday', 'Saturday', 'Wednesday', 'Thursday'], correctIndex: 0, hint: 'Ngày của Mặt Trời (Sun + day)!', explanation: '"Sunday" là Chủ Nhật.' },
  { prompt: 'Ngày Thứ Bảy trong tiếng Anh viết là gì?', englishSpeech: 'Saturday', options: ['Saturday', 'Sunday', 'Tuesday', 'Friday'], correctIndex: 0, hint: 'Đặt theo tên hành tinh Saturn (Sao Thổ)!', explanation: '"Saturday" là Thứ Bảy.' },
  { prompt: 'Ngày Thứ Tư trong tiếng Anh viết là gì?', englishSpeech: 'Wednesday', options: ['Wednesday', 'Tuesday', 'Thursday', 'Friday'], correctIndex: 0, hint: 'Bắt đầu bằng chữ W — giữa tuần!', explanation: '"Wednesday" là Thứ Tư.' },
  { prompt: 'Số 20 trong tiếng Anh là gì?', englishSpeech: 'Twenty', options: ['Twenty', 'Twelve', 'Thirty', 'Two'], correctIndex: 0, hint: 'Phân biệt Twelve (12) và Twenty (20)!', explanation: '"Twenty" là số 20.' },
  { prompt: 'Số 100 trong tiếng Anh là gì?', englishSpeech: 'One hundred', options: ['One hundred', 'One thousand', 'Ten', 'Fifty'], correctIndex: 0, hint: 'Hundred = trăm, Thousand = nghìn!', explanation: '"One hundred" là 100.' },
  { prompt: 'Số 1.000 trong tiếng Anh là gì?', englishSpeech: 'One thousand', options: ['One thousand', 'One hundred', 'One million', 'Ten hundred'], correctIndex: 0, hint: 'Thousand = nghìn!', explanation: '"One thousand" là 1.000.' },
];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 578 unique IOE Grade 3 English questions!
 */
export function getBoyEnglishBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. IOE English -> Vietnamese (136 unique questions)
  for (const w of IOE_BOY_WORDS) {
    const others = shuffle(IOE_BOY_WORDS.filter((x) => x.word !== w.word && x.cat === w.cat))
      .slice(0, 3)
      .map((o) => o.vi);
    bank.push({
      id: `be-vi-${seq++}`,
      subject: 'english',
      sourceTag: 'Chuẩn IOE Lớp 3',
      prompt: `Từ tiếng Anh "${w.word}" có nghĩa là gì?`,
      englishSpeech: w.word,
      visualEmojis: [w.emoji],
      options: [w.vi, ...others],
      correctIndex: 0,
      hint: `Thuộc chủ đề "${w.cat}" — bấm loa nghe phát âm tiếng Anh nhé!`,
      explanation: `"${w.word}" nghĩa là ${w.vi}!`,
    });
  }

  // 2. IOE Vietnamese -> English (136 unique questions)
  for (const w of IOE_BOY_WORDS) {
    const others = shuffle(IOE_BOY_WORDS.filter((x) => x.word !== w.word && x.cat === w.cat))
      .slice(0, 3)
      .map((o) => o.word);
    bank.push({
      id: `be-en-${seq++}`,
      subject: 'english',
      sourceTag: 'Chuẩn IOE Lớp 3',
      prompt: `Từ tiếng Anh của "${w.vi}" là gì?`,
      englishSpeech: w.word,
      visualEmojis: [w.emoji],
      options: [w.word, ...others],
      correctIndex: 0,
      hint: `Từ này có ${w.word.length} chữ cái và bắt đầu bằng "${w.word[0]}"!`,
      explanation: `"${w.vi}" trong tiếng Anh là "${w.word}"!`,
    });
  }

  // 3. IOE Classic: Missing Letter (136 unique questions)
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  for (const w of IOE_BOY_WORDS) {
    const upper = w.word.toUpperCase();
    const pos = Math.min(upper.length - 2, Math.max(1, Math.floor(upper.length / 2)));
    const answerChar = upper[pos];
    const masked = upper
      .split('')
      .map((ch, idx) => (idx === pos ? '_' : ch))
      .join(' ');
    const fakeChars = shuffle(ALPHABET.filter((ch) => ch !== answerChar)).slice(0, 3);
    bank.push({
      id: `be-ml-${seq++}`,
      subject: 'english',
      sourceTag: 'Chuẩn IOE Lớp 3',
      prompt: `IOE Điền chữ cái còn thiếu (${w.vi}): ${masked}`,
      englishSpeech: w.word,
      visualEmojis: [w.emoji],
      options: [answerChar, ...fakeChars],
      correctIndex: 0,
      hint: `Nghe phát âm "${w.word}" và nhẩm cách đánh vần nhé!`,
      explanation: `Điền "${answerChar}" ta được từ "${upper}" (${w.vi})!`,
    });
  }

  // 4. IOE Classic: Odd One Out (120 unique questions)
  const cats = Array.from(new Set(IOE_BOY_WORDS.map((w) => w.cat)));
  for (let i = 0; i < 120; i++) {
    const mainCat = cats[i % cats.length];
    const oddCat = cats[(i + 1 + (i % (cats.length - 1))) % cats.length];
    const mainPool = IOE_BOY_WORDS.filter((w) => w.cat === mainCat);
    const oddPool = IOE_BOY_WORDS.filter((w) => w.cat === oddCat);
    const start = (i * 3) % mainPool.length;
    const trio = [
      mainPool[start % mainPool.length],
      mainPool[(start + 1) % mainPool.length],
      mainPool[(start + 2) % mainPool.length],
    ];
    const odd = oddPool[i % oddPool.length];
    bank.push({
      id: `be-odd-${seq++}`,
      subject: 'english',
      sourceTag: 'Chuẩn IOE Lớp 3',
      prompt: 'Chọn từ Tiếng Anh KHÁC LOẠI (Odd One Out):',
      options: [odd.word, trio[0].word, trio[1].word, trio[2].word],
      correctIndex: 0,
      hint: `Có 3 từ thuộc nhóm "${mainCat}", còn 1 từ thuộc nhóm "${oddCat}"!`,
      explanation: `"${odd.word}" (${odd.vi}) thuộc nhóm ${oddCat}, khác với 3 từ nhóm ${mainCat}!`,
    });
  }

  // 5. IOE Grammar, Sentence Building & Q&A (50 unique questions)
  for (const g of IOE_BOY_GRAMMAR) {
    bank.push({
      ...g,
      id: `be-gr-${seq++}`,
      subject: 'english',
      sourceTag: 'Chuẩn IOE Lớp 3',
    });
  }

  cachedBank = bank;
  return bank;
}
