import { QuizQuestion } from '../../types';
import { detectVietnameseTone, shuffle } from './utils';

interface LetterItem {
  lower: string;
  upper: string;
  readName: string;
  example: string;
  emoji: string;
  clue: string;
}

const VI_ALPHABET_29: LetterItem[] = [
  { lower: 'a', upper: 'A', readName: 'a', example: 'con cá', emoji: '🐟', clue: 'chữ cái đầu tiên trong bảng chữ cái' },
  { lower: 'ă', upper: 'Ă', readName: 'á', example: 'mặt trăng', emoji: '🌙', clue: 'chữ a có chiếc trăng khuyết nhỏ trên đầu' },
  { lower: 'â', upper: 'Â', readName: 'ớ', example: 'con gấu', emoji: '🐻', clue: 'chữ a đội chiếc mũ nón trên đầu' },
  { lower: 'b', upper: 'B', readName: 'bờ', example: 'quả bóng', emoji: '🎈', clue: 'bờ trong từ quả bóng, búp bê' },
  { lower: 'c', upper: 'C', readName: 'cờ', example: 'con cá', emoji: '🐟', clue: 'cờ trong từ con cá, quả cam' },
  { lower: 'd', upper: 'D', readName: 'dờ', example: 'quả dâu', emoji: '🍓', clue: 'dờ trong từ quả dâu, dưa hấu' },
  { lower: 'đ', upper: 'Đ', readName: 'đờ', example: 'đám mây', emoji: '☁️', clue: 'giống chữ d nhưng có nét gạch ngang ở trên' },
  { lower: 'e', upper: 'E', readName: 'e', example: 'em bé', emoji: '👶', clue: 'e trong từ em bé, que kem' },
  { lower: 'ê', upper: 'Ê', readName: 'ê', example: 'con ếch', emoji: '🐸', clue: 'chữ e đội thêm chiếc mũ nón xinh' },
  { lower: 'g', upper: 'G', readName: 'gờ', example: 'con gà', emoji: '🐔', clue: 'gờ trong từ con gà, con gấu' },
  { lower: 'h', upper: 'H', readName: 'hờ', example: 'bông hoa', emoji: '🌸', clue: 'hờ trong từ bông hoa, con hổ' },
  { lower: 'i', upper: 'I', readName: 'i ngắn', example: 'bánh mì', emoji: '🍞', clue: 'chữ thẳng ngắn có dấu chấm tròn trên đầu' },
  { lower: 'k', upper: 'K', readName: 'ca', example: 'cái kẹo', emoji: '🍬', clue: 'ca trong từ cái kẹo, que kem' },
  { lower: 'l', upper: 'L', readName: 'lờ', example: 'chiếc lá', emoji: '🍃', clue: 'lờ trong từ chiếc lá, quả lê' },
  { lower: 'm', upper: 'M', readName: 'mờ', example: 'con mèo', emoji: '🐱', clue: 'mờ trong từ con mèo, mẹ yêu' },
  { lower: 'n', upper: 'N', readName: 'nờ', example: 'chiếc nơ', emoji: '🎀', clue: 'nờ trong từ chiếc nơ, cây nấm' },
  { lower: 'o', upper: 'O', readName: 'o', example: 'con ong', emoji: '🐝', clue: 'O tròn như quả trứng gà' },
  { lower: 'ô', upper: 'Ô', readName: 'ô', example: 'cái ô', emoji: '☂️', clue: 'Ô thì đội mũ' },
  { lower: 'ơ', upper: 'Ơ', readName: 'ơ', example: 'quả bơ', emoji: '🥑', clue: 'Ơ thì thêm râu' },
  { lower: 'p', upper: 'P', readName: 'pờ', example: 'đèn pin', emoji: '🔦', clue: 'pờ trong từ đèn pin' },
  { lower: 'q', upper: 'Q', readName: 'cu', example: 'hộp quà', emoji: '🎁', clue: 'cu trong từ hộp quà' },
  { lower: 'r', upper: 'R', readName: 'rờ', example: 'con rùa', emoji: '🐢', clue: 'rờ trong từ con rùa' },
  { lower: 's', upper: 'S', readName: 'sờ', example: 'ngôi sao', emoji: '⭐', clue: 'sờ trong từ ngôi sao, sữa tươi' },
  { lower: 't', upper: 'T', readName: 'tờ', example: 'quả táo', emoji: '🍎', clue: 'tờ trong từ quả táo, con tôm' },
  { lower: 'u', upper: 'U', readName: 'u', example: 'đu đủ', emoji: '🍈', clue: 'u trong từ đu đủ, con cừu' },
  { lower: 'ư', upper: 'Ư', readName: 'ư', example: 'sư tử', emoji: '🦁', clue: 'chữ u thêm râu xinh ở góc trên' },
  { lower: 'v', upper: 'V', readName: 'vờ', example: 'con voi', emoji: '🐘', clue: 'vờ trong từ con voi, con vịt' },
  { lower: 'x', upper: 'X', readName: 'xờ', example: 'xe đạp', emoji: '🚲', clue: 'xờ trong từ xe đạp, quả xoài' },
  { lower: 'y', upper: 'Y', readName: 'i dài', example: 'cô y tá', emoji: '👩‍⚕️', clue: 'i dài trong từ cô y tá' },
];

interface PrePrimaryWord {
  full: string;
  keySyllable: string;
  emoji: string;
  cat: 'Con vật' | 'Trái cây & Đồ ăn' | 'Thiên nhiên' | 'Đồ vật';
  firstChar?: { masked: string; answer: string; distractors: [string, string, string] };
}

// 96 familiar, kid-friendly everyday words for 5-year-olds (clear single-letter beginnings, NO tricky Grade 2 spelling traps!)
const PRE_PRIMARY_WORDS: PrePrimaryWord[] = [
  // Con vật (26)
  { full: 'Con mèo', keySyllable: 'mèo', emoji: '🐱', cat: 'Con vật', firstChar: { masked: 'Con __èo', answer: 'm', distractors: ['b', 'c', 't'] } },
  { full: 'Con chó', keySyllable: 'chó', emoji: '🐶', cat: 'Con vật' },
  { full: 'Con thỏ', keySyllable: 'thỏ', emoji: '🐰', cat: 'Con vật' },
  { full: 'Con cá', keySyllable: 'cá', emoji: '🐟', cat: 'Con vật', firstChar: { masked: 'Con __á', answer: 'c', distractors: ['b', 'm', 'l'] } },
  { full: 'Con gà', keySyllable: 'gà', emoji: '🐔', cat: 'Con vật', firstChar: { masked: 'Con __à', answer: 'g', distractors: ['m', 'b', 't'] } },
  { full: 'Con vịt', keySyllable: 'vịt', emoji: '🦆', cat: 'Con vật', firstChar: { masked: 'Con __ịt', answer: 'v', distractors: ['m', 'c', 'h'] } },
  { full: 'Con ong', keySyllable: 'ong', emoji: '🐝', cat: 'Con vật', firstChar: { masked: 'Con __ng', answer: 'o', distractors: ['a', 'u', 'i'] } },
  { full: 'Con voi', keySyllable: 'voi', emoji: '🐘', cat: 'Con vật', firstChar: { masked: 'Con __oi', answer: 'v', distractors: ['b', 'c', 'm'] } },
  { full: 'Con rùa', keySyllable: 'rùa', emoji: '🐢', cat: 'Con vật', firstChar: { masked: 'Con __ùa', answer: 'r', distractors: ['m', 'b', 'c'] } },
  { full: 'Con gấu', keySyllable: 'gấu', emoji: '🐻', cat: 'Con vật', firstChar: { masked: 'Con __ấu', answer: 'g', distractors: ['m', 'c', 't'] } },
  { full: 'Con hổ', keySyllable: 'hổ', emoji: '🐯', cat: 'Con vật', firstChar: { masked: 'Con __ổ', answer: 'h', distractors: ['b', 'm', 'c'] } },
  { full: 'Con bò', keySyllable: 'bò', emoji: '🐮', cat: 'Con vật', firstChar: { masked: 'Con __ò', answer: 'b', distractors: ['m', 'c', 't'] } },
  { full: 'Con lợn', keySyllable: 'lợn', emoji: '🐷', cat: 'Con vật', firstChar: { masked: 'Con __ợn', answer: 'l', distractors: ['b', 'c', 'h'] } },
  { full: 'Con ếch', keySyllable: 'ếch', emoji: '🐸', cat: 'Con vật', firstChar: { masked: 'Con __ch', answer: 'ế', distractors: ['a', 'o', 'u'] } },
  { full: 'Con cua', keySyllable: 'cua', emoji: '🦀', cat: 'Con vật', firstChar: { masked: 'Con __ua', answer: 'c', distractors: ['b', 'm', 't'] } },
  { full: 'Con tôm', keySyllable: 'tôm', emoji: '🦐', cat: 'Con vật', firstChar: { masked: 'Con __ôm', answer: 't', distractors: ['b', 'm', 'h'] } },
  { full: 'Con ốc', keySyllable: 'ốc', emoji: '🐌', cat: 'Con vật', firstChar: { masked: 'Con __c', answer: 'ố', distractors: ['a', 'e', 'i'] } },
  { full: 'Con cáo', keySyllable: 'cáo', emoji: '🦊', cat: 'Con vật', firstChar: { masked: 'Con __áo', answer: 'c', distractors: ['m', 'b', 'h'] } },
  { full: 'Con sóc', keySyllable: 'sóc', emoji: '🐿️', cat: 'Con vật', firstChar: { masked: 'Con __óc', answer: 's', distractors: ['b', 'm', 'h'] } },
  { full: 'Con bướm', keySyllable: 'bướm', emoji: '🦋', cat: 'Con vật', firstChar: { masked: 'Con __ướm', answer: 'b', distractors: ['c', 'm', 'h'] } },
  { full: 'Con chim', keySyllable: 'chim', emoji: '🐦', cat: 'Con vật' },
  { full: 'Con khỉ', keySyllable: 'khỉ', emoji: '🐒', cat: 'Con vật' },
  { full: 'Con ngựa', keySyllable: 'ngựa', emoji: '🐴', cat: 'Con vật' },
  { full: 'Cá heo', keySyllable: 'heo', emoji: '🐬', cat: 'Con vật', firstChar: { masked: 'Cá __eo', answer: 'h', distractors: ['b', 't', 'c'] } },
  { full: 'Kỳ lân', keySyllable: 'lân', emoji: '🦄', cat: 'Con vật', firstChar: { masked: 'Kỳ __ân', answer: 'l', distractors: ['b', 'm', 'c'] } },
  { full: 'Chim cú', keySyllable: 'cú', emoji: '🦉', cat: 'Con vật', firstChar: { masked: 'Chim __ú', answer: 'c', distractors: ['b', 'm', 'h'] } },

  // Trái cây & Đồ ăn (24)
  { full: 'Quả táo', keySyllable: 'táo', emoji: '🍎', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __áo', answer: 't', distractors: ['b', 'm', 'h'] } },
  { full: 'Quả cam', keySyllable: 'cam', emoji: '🍊', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __am', answer: 'c', distractors: ['b', 'm', 't'] } },
  { full: 'Quả dâu', keySyllable: 'dâu', emoji: '🍓', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __âu', answer: 'd', distractors: ['b', 'm', 'c'] } },
  { full: 'Quả đào', keySyllable: 'đào', emoji: '🍑', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __ào', answer: 'đ', distractors: ['b', 'm', 'c'] } },
  { full: 'Quả lê', keySyllable: 'lê', emoji: '🍐', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __ê', answer: 'l', distractors: ['b', 'c', 'h'] } },
  { full: 'Quả bơ', keySyllable: 'bơ', emoji: '🥑', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __ơ', answer: 'b', distractors: ['c', 'm', 't'] } },
  { full: 'Quả nho', keySyllable: 'nho', emoji: '🍇', cat: 'Trái cây & Đồ ăn' },
  { full: 'Quả chuối', keySyllable: 'chuối', emoji: '🍌', cat: 'Trái cây & Đồ ăn' },
  { full: 'Dưa hấu', keySyllable: 'hấu', emoji: '🍉', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Dưa __ấu', answer: 'h', distractors: ['b', 'm', 'c'] } },
  { full: 'Quả dứa', keySyllable: 'dứa', emoji: '🍍', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __ứa', answer: 'd', distractors: ['b', 'm', 'c'] } },
  { full: 'Quả dừa', keySyllable: 'dừa', emoji: '🥥', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __ừa', answer: 'd', distractors: ['b', 'm', 'h'] } },
  { full: 'Quả xoài', keySyllable: 'xoài', emoji: '🥭', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __oài', answer: 'x', distractors: ['b', 'm', 'h'] } },
  { full: 'Quả mít', keySyllable: 'mít', emoji: '🍈', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __ít', answer: 'm', distractors: ['b', 'c', 'h'] } },
  { full: 'Quả ớt', keySyllable: 'ớt', emoji: '🌶️', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Quả __t', answer: 'ớ', distractors: ['a', 'u', 'i'] } },
  { full: 'Bánh kem', keySyllable: 'kem', emoji: '🎂', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Bánh __em', answer: 'k', distractors: ['b', 'm', 'h'] } },
  { full: 'Cái kẹo', keySyllable: 'kẹo', emoji: '🍬', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Cái __ẹo', answer: 'k', distractors: ['b', 'm', 't'] } },
  { full: 'Hộp sữa', keySyllable: 'sữa', emoji: '🥛', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Hộp __ữa', answer: 's', distractors: ['b', 'm', 't'] } },
  { full: 'Bánh mì', keySyllable: 'mì', emoji: '🍞', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Bánh __ì', answer: 'm', distractors: ['b', 'c', 'h'] } },
  { full: 'Bát cơm', keySyllable: 'cơm', emoji: '🍚', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Bát __ơm', answer: 'c', distractors: ['b', 'm', 'h'] } },
  { full: 'Cây nấm', keySyllable: 'nấm', emoji: '🍄', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Cây __ấm', answer: 'n', distractors: ['b', 'c', 't'] } },
  { full: 'Bánh bao', keySyllable: 'bao', emoji: '🥟', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Bánh __ao', answer: 'b', distractors: ['m', 'c', 't'] } },
  { full: 'Mật ong', keySyllable: 'mật', emoji: '🍯', cat: 'Trái cây & Đồ ăn', firstChar: { masked: '__ật ong', answer: 'M', distractors: ['B', 'C', 'H'] } },
  { full: 'Que kem', keySyllable: 'kem', emoji: '🍦', cat: 'Trái cây & Đồ ăn', firstChar: { masked: 'Que __em', answer: 'k', distractors: ['b', 'm', 't'] } },
  { full: 'Quả trứng', keySyllable: 'trứng', emoji: '🥚', cat: 'Trái cây & Đồ ăn' },

  // Thiên nhiên (22)
  { full: 'Bông hoa', keySyllable: 'hoa', emoji: '🌸', cat: 'Thiên nhiên', firstChar: { masked: 'Bông __oa', answer: 'h', distractors: ['b', 'm', 'c'] } },
  { full: 'Ngôi sao', keySyllable: 'sao', emoji: '⭐', cat: 'Thiên nhiên', firstChar: { masked: 'Ngôi __ao', answer: 's', distractors: ['b', 'm', 'h'] } },
  { full: 'Cầu vồng', keySyllable: 'vồng', emoji: '🌈', cat: 'Thiên nhiên', firstChar: { masked: 'Cầu __ồng', answer: 'v', distractors: ['m', 'c', 't'] } },
  { full: 'Mặt trời', keySyllable: 'trời', emoji: '☀️', cat: 'Thiên nhiên' },
  { full: 'Mặt trăng', keySyllable: 'trăng', emoji: '🌙', cat: 'Thiên nhiên' },
  { full: 'Đám mây', keySyllable: 'mây', emoji: '☁️', cat: 'Thiên nhiên', firstChar: { masked: 'Đám __ây', answer: 'm', distractors: ['b', 'c', 'h'] } },
  { full: 'Cơn mưa', keySyllable: 'mưa', emoji: '🌧️', cat: 'Thiên nhiên', firstChar: { masked: 'Cơn __ưa', answer: 'm', distractors: ['b', 'c', 't'] } },
  { full: 'Hoa hồng', keySyllable: 'hồng', emoji: '🌹', cat: 'Thiên nhiên', firstChar: { masked: 'Hoa __ồng', answer: 'h', distractors: ['b', 'm', 't'] } },
  { full: 'Hoa cúc', keySyllable: 'cúc', emoji: '🌼', cat: 'Thiên nhiên', firstChar: { masked: 'Hoa __úc', answer: 'c', distractors: ['b', 'm', 'h'] } },
  { full: 'Chiếc lá', keySyllable: 'lá', emoji: '🍃', cat: 'Thiên nhiên', firstChar: { masked: 'Chiếc __á', answer: 'l', distractors: ['b', 'm', 't'] } },
  { full: 'Ngọn núi', keySyllable: 'núi', emoji: '⛰️', cat: 'Thiên nhiên', firstChar: { masked: 'Ngọn __úi', answer: 'n', distractors: ['b', 'c', 'h'] } },
  { full: 'Bông sen', keySyllable: 'sen', emoji: '🪷', cat: 'Thiên nhiên', firstChar: { masked: 'Bông __en', answer: 's', distractors: ['b', 'm', 't'] } },
  { full: 'Bãi biển', keySyllable: 'biển', emoji: '🏖️', cat: 'Thiên nhiên', firstChar: { masked: 'Bãi __iển', answer: 'b', distractors: ['m', 'c', 'h'] } },
  { full: 'Tia nắng', keySyllable: 'nắng', emoji: '🌤️', cat: 'Thiên nhiên', firstChar: { masked: 'Tia __ắng', answer: 'n', distractors: ['b', 'c', 't'] } },
  { full: 'Cây xanh', keySyllable: 'cây', emoji: '🌳', cat: 'Thiên nhiên', firstChar: { masked: '__ây xanh', answer: 'C', distractors: ['B', 'M', 'H'] } },
  { full: 'Bãi cỏ', keySyllable: 'cỏ', emoji: '🌱', cat: 'Thiên nhiên', firstChar: { masked: 'Bãi __ỏ', answer: 'c', distractors: ['b', 'm', 't'] } },
  { full: 'Ngọn lửa', keySyllable: 'lửa', emoji: '🔥', cat: 'Thiên nhiên', firstChar: { masked: 'Ngọn __ửa', answer: 'l', distractors: ['b', 'c', 'h'] } },
  { full: 'Hoa mai', keySyllable: 'mai', emoji: '🌼', cat: 'Thiên nhiên', firstChar: { masked: 'Hoa __ai', answer: 'm', distractors: ['b', 'c', 't'] } },
  { full: 'Viên đá', keySyllable: 'đá', emoji: '🪨', cat: 'Thiên nhiên', firstChar: { masked: 'Viên __á', answer: 'đ', distractors: ['b', 'm', 'c'] } },
  { full: 'Khu rừng', keySyllable: 'rừng', emoji: '🌲', cat: 'Thiên nhiên', firstChar: { masked: 'Khu __ừng', answer: 'r', distractors: ['b', 'm', 'c'] } },
  { full: 'Dòng sông', keySyllable: 'sông', emoji: '🏞️', cat: 'Thiên nhiên', firstChar: { masked: 'Dòng __ông', answer: 's', distractors: ['b', 'm', 't'] } },
  { full: 'Bông tuyết', keySyllable: 'tuyết', emoji: '❄️', cat: 'Thiên nhiên', firstChar: { masked: 'Bông __uyết', answer: 't', distractors: ['b', 'm', 'c'] } },

  // Đồ vật (24)
  { full: 'Chiếc váy', keySyllable: 'váy', emoji: '👗', cat: 'Đồ vật', firstChar: { masked: 'Chiếc __áy', answer: 'v', distractors: ['b', 'm', 'c'] } },
  { full: 'Cái bút', keySyllable: 'bút', emoji: '✏️', cat: 'Đồ vật', firstChar: { masked: 'Cái __út', answer: 'b', distractors: ['m', 'c', 'h'] } },
  { full: 'Cái ô', keySyllable: 'ô', emoji: '☂️', cat: 'Đồ vật', firstChar: { masked: 'Cái __', answer: 'ô', distractors: ['a', 'u', 'i'] } },
  { full: 'Bóng bay', keySyllable: 'bay', emoji: '🎈', cat: 'Đồ vật', firstChar: { masked: 'Bóng __ay', answer: 'b', distractors: ['m', 'c', 't'] } },
  { full: 'Gấu bông', keySyllable: 'bông', emoji: '🧸', cat: 'Đồ vật', firstChar: { masked: 'Gấu __ông', answer: 'b', distractors: ['m', 'c', 'h'] } },
  { full: 'Chiếc mũ', keySyllable: 'mũ', emoji: '👒', cat: 'Đồ vật', firstChar: { masked: 'Chiếc __ũ', answer: 'm', distractors: ['b', 'c', 't'] } },
  { full: 'Xe đạp', keySyllable: 'xe', emoji: '🚲', cat: 'Đồ vật', firstChar: { masked: '__e đạp', answer: 'X', distractors: ['B', 'M', 'H'] } },
  { full: 'Ô tô', keySyllable: 'tô', emoji: '🚗', cat: 'Đồ vật', firstChar: { masked: 'Ô __ô', answer: 't', distractors: ['b', 'm', 'h'] } },
  { full: 'Máy bay', keySyllable: 'máy', emoji: '✈️', cat: 'Đồ vật', firstChar: { masked: '__áy bay', answer: 'M', distractors: ['B', 'C', 'H'] } },
  { full: 'Cái nơ', keySyllable: 'nơ', emoji: '🎀', cat: 'Đồ vật', firstChar: { masked: 'Cái __ơ', answer: 'n', distractors: ['b', 'c', 't'] } },
  { full: 'Cái cốc', keySyllable: 'cốc', emoji: '🥛', cat: 'Đồ vật', firstChar: { masked: 'Cái __ốc', answer: 'c', distractors: ['b', 'm', 'h'] } },
  { full: 'Cái kéo', keySyllable: 'kéo', emoji: '✂️', cat: 'Đồ vật', firstChar: { masked: 'Cái __éo', answer: 'k', distractors: ['b', 'm', 't'] } },
  { full: 'Đồng hồ', keySyllable: 'hồ', emoji: '⏰', cat: 'Đồ vật', firstChar: { masked: 'Đồng __ồ', answer: 'h', distractors: ['b', 'm', 'c'] } },
  { full: 'Đèn lồng', keySyllable: 'lồng', emoji: '🏮', cat: 'Đồ vật', firstChar: { masked: 'Đèn __ồng', answer: 'l', distractors: ['b', 'm', 'c'] } },
  { full: 'Lâu đài', keySyllable: 'đài', emoji: '🏰', cat: 'Đồ vật', firstChar: { masked: 'Lâu __ài', answer: 'đ', distractors: ['b', 'm', 'c'] } },
  { full: 'Hộp quà', keySyllable: 'quà', emoji: '🎁', cat: 'Đồ vật' },
  { full: 'Ngôi nhà', keySyllable: 'nhà', emoji: '🏠', cat: 'Đồ vật' },
  { full: 'Cái ghế', keySyllable: 'ghế', emoji: '🪑', cat: 'Đồ vật' },
  { full: 'Quyển sách', keySyllable: 'sách', emoji: '📖', cat: 'Đồ vật', firstChar: { masked: 'Quyển __ách', answer: 's', distractors: ['b', 'm', 'h'] } },
  { full: 'Cặp sách', keySyllable: 'cặp', emoji: '🎒', cat: 'Đồ vật', firstChar: { masked: '__ặp sách', answer: 'C', distractors: ['B', 'M', 'H'] } },
  { full: 'Vương miện', keySyllable: 'miện', emoji: '👑', cat: 'Đồ vật', firstChar: { masked: 'Vương __iện', answer: 'm', distractors: ['b', 'c', 't'] } },
  { full: 'Đôi giày', keySyllable: 'giày', emoji: '👟', cat: 'Đồ vật' },
  { full: 'Cái bát', keySyllable: 'bát', emoji: '🥣', cat: 'Đồ vật', firstChar: { masked: 'Cái __át', answer: 'b', distractors: ['m', 'c', 'h'] } },
  { full: 'Cái bàn', keySyllable: 'bàn', emoji: '🪵', cat: 'Đồ vật', firstChar: { masked: 'Cái __àn', answer: 'b', distractors: ['m', 'c', 't'] } },
];

// Gentle single-consonant + single-vowel syllable blending (Ghép vần đơn Tiền Tiểu Học!)
const SIMPLE_BLENDS: Array<{
  parts: string;
  result: string;
  fakes: [string, string, string];
  emoji: string;
}> = [
  { parts: 'b + a', result: 'ba', fakes: ['ca', 'ma', 'la'], emoji: '👨' },
  { parts: 'b + à', result: 'bà', fakes: ['cà', 'mà', 'là'], emoji: '👵' },
  { parts: 'c + á', result: 'cá', fakes: ['bá', 'lá', 'má'], emoji: '🐟' },
  { parts: 'g + à', result: 'gà', fakes: ['cà', 'bà', 'là'], emoji: '🐔' },
  { parts: 'l + á', result: 'lá', fakes: ['cá', 'bá', 'đá'], emoji: '🍃' },
  { parts: 'b + é', result: 'bé', fakes: ['mé', 'lé', 'vé'], emoji: '👶' },
  { parts: 'm + ẹ', result: 'mẹ', fakes: ['bẹ', 'lẹ', 'vẹ'], emoji: '👩' },
  { parts: 'b + ò', result: 'bò', fakes: ['cò', 'hò', 'mò'], emoji: '🐮' },
  { parts: 'c + ô', result: 'cô', fakes: ['bô', 'tô', 'hô'], emoji: '👩‍🏫' },
  { parts: 'b + ơ', result: 'bơ', fakes: ['cơ', 'mơ', 'nơ'], emoji: '🥑' },
  { parts: 'n + ơ', result: 'nơ', fakes: ['bơ', 'cơ', 'tơ'], emoji: '🎀' },
  { parts: 'm + ũ', result: 'mũ', fakes: ['cũ', 'bũ', 'tũ'], emoji: '👒' },
  { parts: 'đ + á', result: 'đá', fakes: ['cá', 'lá', 'bá'], emoji: '🪨' },
  { parts: 'c + ỏ', result: 'cỏ', fakes: ['bỏ', 'hỏ', 'mỏ'], emoji: '🌱' },
  { parts: 'h + ổ', result: 'hổ', fakes: ['cổ', 'bổ', 'tổ'], emoji: '🐯' },
  { parts: 'l + ê', result: 'lê', fakes: ['bê', 'mê', 'kê'], emoji: '🍐' },
  { parts: 'x + e', result: 'xe', fakes: ['be', 'me', 'le'], emoji: '🚲' },
  { parts: 't + ô', result: 'tô', fakes: ['bô', 'cô', 'hô'], emoji: '🚗' },
  { parts: 'm + ì', result: 'mì', fakes: ['bì', 'cì', 'tì'], emoji: '🍞' },
  { parts: 'c + ú', result: 'cú', fakes: ['bú', 'mú', 'tú'], emoji: '🦉' },
  { parts: 'b + ố', result: 'bố', fakes: ['cố', 'tố', 'hố'], emoji: '👨' },
  { parts: 'b + í', result: 'bí', fakes: ['mí', 'tí', 'ví'], emoji: '🎃' },
  { parts: 'm + e', result: 'me', fakes: ['be', 'xe', 'le'], emoji: '🌿' },
  { parts: 'd + ê', result: 'dê', fakes: ['bê', 'lê', 'mê'], emoji: '🐐' },
  { parts: 'c + ò', result: 'cò', fakes: ['bò', 'hò', 'mò'], emoji: '🦢' },
  { parts: 't + ổ', result: 'tổ', fakes: ['cổ', 'hổ', 'bổ'], emoji: '🪺' },
  { parts: 'n + ụ', result: 'nụ', fakes: ['cụ', 'vụ', 'mụ'], emoji: '🌷' },
  { parts: 'v + ẽ', result: 'vẽ', fakes: ['bẽ', 'sẽ', 'mẽ'], emoji: '🎨' },
  { parts: 'đ + ỏ', result: 'đỏ', fakes: ['cỏ', 'bỏ', 'mỏ'], emoji: '❤️' },
  { parts: 'b + ế', result: 'bế', fakes: ['kế', 'tế', 'mế'], emoji: '🤱' },
];

const PRE_PRIMARY_RIDDLES: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  { prompt: 'Con gì kêu "meo meo" và thích bắt chuột?', speechText: 'Con gì kêu meo meo và thích bắt chuột?', options: ['Con mèo 🐱', 'Con vịt 🦆', 'Con bò 🐮', 'Con voi 🐘'], correctIndex: 0, hint: 'Bạn nuôi trong nhà có ria mép dài!', explanation: 'Đó là Con mèo 🐱!' },
  { prompt: 'Con gì kêu "gâu gâu" trông giữ nhà?', speechText: 'Con gì kêu gâu gâu trông giữ nhà?', options: ['Con chó 🐶', 'Con mèo 🐱', 'Con thỏ 🐰', 'Con gà 🐔'], correctIndex: 0, hint: 'Người bạn nhỏ trung thành của gia đình!', explanation: 'Đó là Con chó 🐶!' },
  { prompt: 'Con gì kêu "cạp cạp" bơi dưới ao?', speechText: 'Con gì kêu cạp cạp bơi dưới ao?', options: ['Con vịt 🦆', 'Con lợn 🐷', 'Con khỉ 🐒', 'Con hổ 🐯'], correctIndex: 0, hint: 'Bạn có mỏ dẹt bơi rất giỏi!', explanation: 'Đó là Con vịt 🦆!' },
  { prompt: 'Con gì gáy "ò ó o" mỗi sáng sớm?', speechText: 'Con gì gáy ò ó o mỗi sáng sớm?', options: ['Con gà trống 🐓', 'Con mèo 🐱', 'Con rùa 🐢', 'Con cá 🐟'], correctIndex: 0, hint: 'Gọi ông Mặt Trời thức dậy!', explanation: 'Đó là Con gà trống 🐓!' },
  { prompt: 'Con gì kêu "ủn ỉn" có cái mũi tròn hồng?', speechText: 'Con gì kêu ủn ỉn có cái mũi tròn hồng?', options: ['Con lợn 🐷', 'Con chim 🐦', 'Con cá 🐟', 'Con ong 🐝'], correctIndex: 0, hint: 'Bạn nhỏ hồng hào mũm mĩm!', explanation: 'Đó là Con lợn 🐷!' },
  { prompt: 'Con gì hai tai dài thích ăn củ cà rốt?', speechText: 'Con gì hai tai dài thích ăn củ cà rốt?', options: ['Con thỏ 🐰', 'Con cua 🦀', 'Con cá 🐟', 'Con ong 🐝'], correctIndex: 0, hint: 'Bộ lông trắng muốt nhảy lò cò!', explanation: 'Đó là bạn Thỏ trắng 🐰!' },
  { prompt: 'Quả gì vỏ xanh, ruột đỏ, hạt đen, ăn rất mát?', speechText: 'Quả gì vỏ xanh, ruột đỏ, ăn rất mát mùa hè?', options: ['Quả dưa hấu 🍉', 'Quả chuối 🍌', 'Quả cam 🍊', 'Quả nho 🍇'], correctIndex: 0, hint: 'Quả to tròn hay ăn mùa hè!', explanation: 'Đó là Quả dưa hấu 🍉!' },
  { prompt: 'Hoàn thành đồng dao: "Rồng rắn lên ___"', speechText: 'Hoàn thành tên trò chơi: Rồng rắn lên gì?', options: ['mây ☁️', 'cây 🌳', 'nhà 🏠', 'bàn 🪵'], correctIndex: 0, hint: 'Đám ... trắng bay trên trời!', explanation: '"Rồng rắn lên mây"!' },
  { prompt: 'Hoàn thành đồng dao: "Dung dăng dung ___ dắt trẻ đi chơi"', speechText: 'Dung dăng dung gì dắt trẻ đi chơi?', options: ['dẻ', 'vẻ', 'kẻ', 'bẻ'], correctIndex: 0, hint: 'Bài đồng dao mầm non siêu quen thuộc!', explanation: '"Dung dăng dung dẻ, dắt trẻ đi chơi"!' },
  { prompt: 'Hoàn thành bài hát: "Cháu yêu bà lắm, tóc bà ___"', speechText: 'Cháu yêu bà lắm, tóc bà màu gì nhỉ?', options: ['trắng 🤍', 'xanh 💙', 'đỏ ❤️', 'vàng 💛'], correctIndex: 0, hint: 'Tóc bà trắng như mây đấy con!', explanation: '"Cháu yêu bà lắm, tóc bà trắng màu trắng như mây!"' },
  { prompt: 'Trái nghĩa với "TO" là gì nhỉ?', speechText: 'Con voi to, còn con kiến thì thế nào?', visualEmojis: ['🐘', '🐜'], options: ['Nhỏ', 'Cao', 'Dài', 'Nặng'], correctIndex: 0, hint: 'Con voi to, con kiến ...!', explanation: 'Trái nghĩa với "to" là "nhỏ"!' },
  { prompt: 'Trái nghĩa với "CAO" là gì nhỉ?', speechText: 'Hươu cao cổ cao, còn chú mèo thì thế nào?', visualEmojis: ['🦒', '🐱'], options: ['Thấp', 'To', 'Dài', 'Nhanh'], correctIndex: 0, hint: 'Cây cao và cây ...!', explanation: 'Trái nghĩa với "cao" là "thấp"!' },
  { prompt: 'Trái nghĩa với "NÓNG" là gì nhỉ?', speechText: 'Mùa hè trời nóng, còn que kem thì thế nào?', visualEmojis: ['☀️', '🍦'], options: ['Lạnh', 'Ấm', 'Sáng', 'Đẹp'], correctIndex: 0, hint: 'Ăn que kem mát ...!', explanation: 'Trái nghĩa với "nóng" là "lạnh"!' },
  { prompt: 'Trái nghĩa với "NHANH" là gì nhỉ?', speechText: 'Thỏ chạy nhanh, còn bác rùa đi thế nào?', visualEmojis: ['🐇', '🐢'], options: ['Chậm', 'Mạnh', 'Vui', 'Gần'], correctIndex: 0, hint: 'Thỏ chạy nhanh, rùa bò ...!', explanation: 'Trái nghĩa với "nhanh" là "chậm"!' },
  { prompt: 'Trái nghĩa với "BAN NGÀY" là gì nhỉ?', speechText: 'Trái nghĩa với ban ngày có Mặt Trời là gì?', visualEmojis: ['☀️', '🌙'], options: ['Ban đêm 🌙', 'Buổi trưa', 'Buổi sáng', 'Mùa hè'], correctIndex: 0, hint: 'Lúc có Mặt Trăng và ngôi sao!', explanation: 'Trái nghĩa với ban ngày là ban đêm!' },
  { prompt: 'Trái nghĩa với "VUI" là gì nhỉ?', speechText: 'Trái nghĩa với vui vẻ là gì?', visualEmojis: ['😊', '😢'], options: ['Buồn 😢', 'Cười', 'Khỏe', 'Ngoan'], correctIndex: 0, hint: 'Khi khóc nhè là đang ...!', explanation: 'Trái nghĩa với "vui" là "buồn"!' },
  { prompt: 'Chữ cái nào đội chiếc mũ nón nhỏ trên đầu?', speechText: 'Trong 4 chữ dưới đây, chữ nào đội chiếc mũ nón?', options: ['ô', 'o', 'a', 'u'], correctIndex: 0, hint: 'Ô thì đội mũ!', explanation: 'Chữ "ô" có chiếc mũ nón trên đầu!' },
  { prompt: 'Chữ cái nào có thêm nét râu xinh bên phải?', speechText: 'Trong 4 chữ dưới đây, chữ nào có thêm nét râu?', options: ['ơ', 'o', 'a', 'e'], correctIndex: 0, hint: 'Ơ thì thêm râu!', explanation: 'Chữ "ơ" có thêm chiếc râu xinh!' },
  { prompt: 'Chữ cái nào tròn xoe như quả trứng gà?', speechText: 'Chữ nào tròn như quả trứng gà?', options: ['o', 'l', 't', 'm'], correctIndex: 0, hint: 'O tròn như quả trứng gà!', explanation: 'Đó là chữ "o"!' },
  { prompt: 'Chữ cái nào có dấu chấm tròn xinh trên đầu?', speechText: 'Chữ nào có dấu chấm tròn nhỏ trên đầu?', options: ['i', 'l', 'n', 'c'], correctIndex: 0, hint: 'Chữ i ngắn có chấm tròn trên đầu!', explanation: 'Đó là chữ "i"!' },
];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 515+ gentle, audio-supported Pre-Primary (5yo Tiền Tiểu Học) Vietnamese questions!
 */
export function getGirlVietnameseBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. 29 Vietnamese Letters Recognition: Listen & Pick lowercase + Uppercase->Lowercase + Picture Clue (116 unique questions)
  for (let i = 0; i < VI_ALPHABET_29.length; i++) {
    const lt = VI_ALPHABET_29[i];
    const otherLowers = shuffle(
      VI_ALPHABET_29.filter((x) => x.lower !== lt.lower).map((x) => x.lower)
    ).slice(0, 3);
    const opts1 = shuffle([lt.lower, ...otherLowers]);
    bank.push({
      id: `gv-let-listen-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Tiếng Việt 5 tuổi • Chữ cái',
      prompt: `Nghe đọc và chọn đúng chữ cái "${lt.lower}" nhé!`,
      speechText: `Con hãy chọn chữ ${lt.readName}, trong từ ${lt.example} nhé!`,
      visualEmojis: [lt.emoji],
      options: opts1,
      correctIndex: opts1.indexOf(lt.lower),
      hint: `Gợi ý: ${lt.clue}!`,
      explanation: `Đúng rồi! Đây là chữ "${lt.lower}" (trong từ ${lt.example})!`,
    });

    const opts2 = shuffle([lt.lower, ...otherLowers]);
    bank.push({
      id: `gv-let-case-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Tiếng Việt 5 tuổi • Chữ hoa - thường',
      prompt: `Tìm chữ in thường giống với chữ in hoa "${lt.upper}":`,
      speechText: `Tìm chữ in thường của chữ ${lt.readName} nhé!`,
      visualEmojis: [lt.emoji],
      options: opts2,
      correctIndex: opts2.indexOf(lt.lower),
      hint: `Chữ in hoa "${lt.upper}" đọc là ${lt.readName}!`,
      explanation: `Chữ hoa "${lt.upper}" đi cùng chữ thường "${lt.lower}"!`,
    });

    const otherUppers = shuffle(
      VI_ALPHABET_29.filter((x) => x.upper !== lt.upper).map((x) => x.upper)
    ).slice(0, 3);
    const opts3 = shuffle([lt.upper, ...otherUppers]);
    bank.push({
      id: `gv-let-up-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Tiếng Việt 5 tuổi • Chữ hoa - thường',
      prompt: `Tìm chữ in HOA của chữ "${lt.lower}":`,
      speechText: `Tìm chữ in hoa của chữ ${lt.readName} nhé!`,
      options: opts3,
      correctIndex: opts3.indexOf(lt.upper),
      hint: `Đây là chữ ${lt.readName} trong từ ${lt.example}!`,
      explanation: `Chữ in hoa của "${lt.lower}" là "${lt.upper}"!`,
    });
  }

  // 2. Picture -> Word recognition (distinct, non-tricky options with emojis!) (96 unique questions)
  for (const w of PRE_PRIMARY_WORDS) {
    const distractors = shuffle(
      PRE_PRIMARY_WORDS.filter((x) => x.full !== w.full && x.cat === w.cat)
    )
      .slice(0, 3)
      .map((x) => x.full);
    const opts = shuffle([w.full, ...distractors]);
    bank.push({
      id: `gv-pic-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Tiếng Việt 5 tuổi • Nhìn hình đọc từ',
      prompt: 'Hình bên dưới gọi tên là gì nhỉ?',
      speechText: 'Con nhìn hình vẽ và chọn tên gọi đúng nhé!',
      visualEmojis: [w.emoji],
      options: opts,
      correctIndex: opts.indexOf(w.full),
      hint: `Đây là một ${w.cat.toLowerCase()} rất quen thuộc!`,
      explanation: `Đúng rồi! Hình này là "${w.full}" ${w.emoji}!`,
    });
  }

  // 3. Simple single-letter missing beginning (no hard digraph traps!) (80+ unique questions)
  for (const w of PRE_PRIMARY_WORDS) {
    if (!w.firstChar) continue;
    const opts = shuffle([w.firstChar.answer, ...w.firstChar.distractors]);
    bank.push({
      id: `gv-miss-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Tiếng Việt 5 tuổi • Điền chữ cái',
      prompt: `Điền 1 chữ cái vào chỗ trống: "${w.firstChar.masked}"`,
      speechText: `Điền chữ cái còn thiếu cho từ ${w.full} nhé!`,
      visualEmojis: [w.emoji],
      options: opts,
      correctIndex: opts.indexOf(w.firstChar.answer),
      hint: `Con đọc chậm tiếng "${w.keySyllable}" để nghe chữ đầu tiên nhé!`,
      explanation: `Điền chữ "${w.firstChar.answer}" ta được "${w.full}"!`,
    });
  }

  // 4. Gentle Tone Identification with visual mark symbols (96 unique questions)
  const TONE_LABELS: Record<string, string> = {
    'Dấu sắc': 'Dấu sắc (´)',
    'Dấu huyền': 'Dấu huyền (`)',
    'Dấu hỏi': 'Dấu hỏi (ˀ)',
    'Dấu ngã': 'Dấu ngã (~)',
    'Dấu nặng': 'Dấu nặng (.)',
    'Thanh ngang (không dấu)': 'Không dấu',
  };
  const ALL_TONE_LABELS = Object.values(TONE_LABELS);
  for (const w of PRE_PRIMARY_WORDS) {
    const rawTone = detectVietnameseTone(w.keySyllable);
    const label = TONE_LABELS[rawTone] || rawTone;
    const others = shuffle(ALL_TONE_LABELS.filter((t) => t !== label)).slice(0, 3);
    const opts = shuffle([label, ...others]);
    bank.push({
      id: `gv-tone-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Tiếng Việt 5 tuổi • Dấu thanh',
      prompt: `Tiếng "${w.keySyllable}" có dấu thanh gì nhỉ?`,
      speechText: `Con nhìn tiếng ${w.keySyllable} xem có dấu thanh gì nhé!`,
      visualEmojis: [w.emoji],
      options: opts,
      correctIndex: opts.indexOf(label),
      hint: `Nhìn phía trên hoặc phía dưới chữ trong tiếng "${w.keySyllable}"!`,
      explanation: `Tiếng "${w.keySyllable}" có ${label}!`,
    });
  }

  // 5. Simple 1-Syllable Blending (Ghép vần đơn Tiền Tiểu Học — 60 unique questions: 30 forward + 30 reverse)
  for (const bl of SIMPLE_BLENDS) {
    const opts = shuffle([bl.result, ...bl.fakes]);
    bank.push({
      id: `gv-blend-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Tiếng Việt 5 tuổi • Ghép vần dễ',
      prompt: `Ghép vần:  ${bl.parts}  =  ?`,
      speechText: `Ghép vần ${bl.parts.replace('+', 'với')} đọc thành tiếng gì nhỉ?`,
      visualEmojis: [bl.emoji],
      options: opts,
      correctIndex: opts.indexOf(bl.result),
      hint: `Đọc nối nhanh ${bl.parts} lại với nhau nhé!`,
      explanation: `${bl.parts} ghép lại đọc là "${bl.result}" ${bl.emoji}!`,
    });

    const optsRev = shuffle([bl.result, ...bl.fakes]);
    bank.push({
      id: `gv-hear-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Tiếng Việt 5 tuổi • Nghe tìm tiếng',
      prompt: `Nghe giọng đọc và chọn đúng tiếng "${bl.result}":`,
      speechText: `Con hãy chọn đúng chữ ${bl.result} nhé!`,
      visualEmojis: [bl.emoji],
      options: optsRev,
      correctIndex: optsRev.indexOf(bl.result),
      hint: `Nhìn hình ${bl.emoji} và đánh vần từng đáp án nhé!`,
      explanation: `Chính xác! Đó là tiếng "${bl.result}"!`,
    });
  }

  // 6. Curated Preschool Riddles, Nursery Rhymes & Easy Opposites (20 unique questions)
  for (const item of PRE_PRIMARY_RIDDLES) {
    const correctVal = item.options[item.correctIndex];
    const shuffledOpts = shuffle(item.options);
    bank.push({
      ...item,
      id: `gv-rid-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Tiếng Việt 5 tuổi • Đố vui',
      options: shuffledOpts,
      correctIndex: shuffledOpts.indexOf(correctVal),
    });
  }

  // 7. Visual Word -> Matching Picture & First Letter Recognition (80+ unique questions -> total 520+)
  for (const w of PRE_PRIMARY_WORDS) {
    if (!w.firstChar) continue;
    const ansLetter = w.firstChar.answer.toLowerCase();
    const wrongWords = shuffle(
      PRE_PRIMARY_WORDS.filter(
        (x) =>
          x.full !== w.full &&
          x.emoji !== w.emoji &&
          (!x.firstChar || x.firstChar.answer.toLowerCase() !== ansLetter)
      )
    ).slice(0, 3);
    if (wrongWords.length === 3) {
      const correctOpt = `${w.emoji} ${w.full}`;
      const opts = shuffle([
        correctOpt,
        ...wrongWords.map((x) => `${x.emoji} ${x.full}`),
      ]);
      bank.push({
        id: `gv-letpic-${seq++}`,
        subject: 'vietnamese',
        sourceTag: 'Tiếng Việt 5 tuổi • Chữ cái & Hình ảnh',
        prompt: `Trong các hình sau, tiếng "${w.keySyllable}" bắt đầu bằng chữ "${ansLetter}". Chọn đúng hình nhé!`,
        speechText: `Con hãy chọn đúng hình ${w.full} nhé!`,
        options: opts,
        correctIndex: opts.indexOf(correctOpt),
        hint: `Tìm hình ${w.cat.toLowerCase()} có tên chứa tiếng "${w.keySyllable}"!`,
        explanation: `Đúng rồi! ${w.emoji} ${w.full} có tiếng "${w.keySyllable}" bắt đầu bằng chữ "${ansLetter}"!`,
      });
    }
  }

  cachedBank = bank;
  return bank;
}
