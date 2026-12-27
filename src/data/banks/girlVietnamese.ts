import { QuizQuestion } from '../../types';
import { detectVietnameseTone, shuffle } from './utils';

interface ViWordEntry {
  full: string;
  keySyllable: string;
  emoji: string;
  category: 'Con vật' | 'Trái cây & Món ăn' | 'Thiên nhiên' | 'Đồ vật';
  missingStart?: { masked: string; answer: string; distractors: [string, string, string]; rule: string };
  typoDistractors: [string, string, string];
}

// 132 authentic Vietnamese Grade 1 vocabulary words -> generates 520+ Trạng Nguyên questions!
const VI_GRADE1_VOCAB: ViWordEntry[] = [
  // Con vật (34)
  { full: 'Con mèo', keySyllable: 'mèo', emoji: '🐱', category: 'Con vật', missingStart: { masked: 'Con __èo', answer: 'm', distractors: ['n', 'l', 'b'], rule: 'Mờ - eo - meo - huyền - mèo!' }, typoDistractors: ['Con meò', 'Con nèo', 'Con mều'] },
  { full: 'Con chó', keySyllable: 'chó', emoji: '🐶', category: 'Con vật', missingStart: { masked: 'Con __ó', answer: 'ch', distractors: ['tr', 'c', 't'], rule: 'Chờ - o - cho - sắc - chó!' }, typoDistractors: ['Con tró', 'Con chỏ', 'Con có'] },
  { full: 'Con thỏ', keySyllable: 'thỏ', emoji: '🐰', category: 'Con vật', missingStart: { masked: 'Con __ỏ', answer: 'th', distractors: ['t', 'ch', 'ph'], rule: 'Thờ - o - tho - hỏi - thỏ!' }, typoDistractors: ['Con thõ', 'Con tỏ', 'Con chỏ'] },
  { full: 'Con bướm', keySyllable: 'bướm', emoji: '🦋', category: 'Con vật', missingStart: { masked: 'Con __ướm', answer: 'b', distractors: ['p', 'm', 'v'], rule: 'Bờ - ươm - bươm - sắc - bướm!' }, typoDistractors: ['Con bớm', 'Con mướm', 'Con búm'] },
  { full: 'Con cá', keySyllable: 'cá', emoji: '🐟', category: 'Con vật', missingStart: { masked: 'Con __á', answer: 'c', distractors: ['k', 'q', 'g'], rule: 'Trước chữ a viết chữ c!' }, typoDistractors: ['Con ká', 'Con cả', 'Con gá'] },
  { full: 'Con gà', keySyllable: 'gà', emoji: '🐔', category: 'Con vật', missingStart: { masked: 'Con __à', answer: 'g', distractors: ['gh', 'c', 'ng'], rule: 'Trước chữ a viết g đơn!' }, typoDistractors: ['Con ghà', 'Con gả', 'Con cà'] },
  { full: 'Con vịt', keySyllable: 'vịt', emoji: '🦆', category: 'Con vật', missingStart: { masked: 'Con __ịt', answer: 'v', distractors: ['d', 'b', 'm'], rule: 'Vờ - it - vit - nặng - vịt!' }, typoDistractors: ['Con dịt', 'Con vịch', 'Con bịt'] },
  { full: 'Con ong', keySyllable: 'ong', emoji: '🐝', category: 'Con vật', typoDistractors: ['Con ông', 'Con ưng', 'Con ăn'] },
  { full: 'Con voi', keySyllable: 'voi', emoji: '🐘', category: 'Con vật', missingStart: { masked: 'Con __oi', answer: 'v', distractors: ['d', 'r', 'b'], rule: 'Vờ - oi - voi!' }, typoDistractors: ['Con doi', 'Con vôi', 'Con vơi'] },
  { full: 'Con khỉ', keySyllable: 'khỉ', emoji: '🐒', category: 'Con vật', missingStart: { masked: 'Con __ỉ', answer: 'kh', distractors: ['k', 'h', 'ch'], rule: 'Khờ - i - khi - hỏi - khỉ!' }, typoDistractors: ['Con khĩ', 'Con kỉ', 'Con hỉ'] },
  { full: 'Con ngựa', keySyllable: 'ngựa', emoji: '🐴', category: 'Con vật', missingStart: { masked: 'Con __ựa', answer: 'ng', distractors: ['ngh', 'nh', 'g'], rule: 'Trước chữ ư viết ng đơn!' }, typoDistractors: ['Con nghựa', 'Con ngữa', 'Con nhựa'] },
  { full: 'Con rùa', keySyllable: 'rùa', emoji: '🐢', category: 'Con vật', missingStart: { masked: 'Con __ùa', answer: 'r', distractors: ['d', 'gi', 'l'], rule: 'Rờ - ua - rua - huyền - rùa!' }, typoDistractors: ['Con dùa', 'Con giùa', 'Con rủa'] },
  { full: 'Con gấu', keySyllable: 'gấu', emoji: '🐻', category: 'Con vật', missingStart: { masked: 'Con __ấu', answer: 'g', distractors: ['gh', 'c', 'k'], rule: 'Trước chữ â viết g đơn!' }, typoDistractors: ['Con ghấu', 'Con gáu', 'Con cấu'] },
  { full: 'Con chim', keySyllable: 'chim', emoji: '🐦', category: 'Con vật', missingStart: { masked: 'Con __im', answer: 'ch', distractors: ['tr', 't', 'nh'], rule: 'Chờ - im - chim!' }, typoDistractors: ['Con trim', 'Con chiêm', 'Con tim'] },
  { full: 'Con nhím', keySyllable: 'nhím', emoji: '🦔', category: 'Con vật', missingStart: { masked: 'Con __ím', answer: 'nh', distractors: ['ng', 'n', 'm'], rule: 'Nhờ - im - nhim - sắc - nhím!' }, typoDistractors: ['Con ním', 'Con ngím', 'Con nhĩm'] },
  { full: 'Con hổ', keySyllable: 'hổ', emoji: '🐯', category: 'Con vật', missingStart: { masked: 'Con __ổ', answer: 'h', distractors: ['kh', 'c', 't'], rule: 'Hờ - ô - hô - hỏi - hổ!' }, typoDistractors: ['Con hỗ', 'Con hỏ', 'Con cổ'] },
  { full: 'Con bò', keySyllable: 'bò', emoji: '🐮', category: 'Con vật', missingStart: { masked: 'Con __ò', answer: 'b', distractors: ['p', 'd', 'm'], rule: 'Bờ - o - bo - huyền - bò!' }, typoDistractors: ['Con bỏ', 'Con pờ', 'Con dò'] },
  { full: 'Con lợn', keySyllable: 'lợn', emoji: '🐷', category: 'Con vật', missingStart: { masked: 'Con __ợn', answer: 'l', distractors: ['n', 'm', 'r'], rule: 'Lờ - ơn - lơn - nặng - lợn!' }, typoDistractors: ['Con nợn', 'Con lận', 'Con lỡn'] },
  { full: 'Con cừu', keySyllable: 'cừu', emoji: '🐑', category: 'Con vật', missingStart: { masked: 'Con __ừu', answer: 'c', distractors: ['k', 'q', 'g'], rule: 'Trước chữ ư viết c!' }, typoDistractors: ['Con kừu', 'Con cùi', 'Con cửu'] },
  { full: 'Con ếch', keySyllable: 'ếch', emoji: '🐸', category: 'Con vật', typoDistractors: ['Con ếc', 'Con ệch', 'Con ích'] },
  { full: 'Con cua', keySyllable: 'cua', emoji: '🦀', category: 'Con vật', missingStart: { masked: 'Con __ua', answer: 'c', distractors: ['k', 'q', 'g'], rule: 'Trước chữ u viết c!' }, typoDistractors: ['Con kua', 'Con của', 'Con qua'] },
  { full: 'Con tôm', keySyllable: 'tôm', emoji: '🦐', category: 'Con vật', missingStart: { masked: 'Con __ôm', answer: 't', distractors: ['th', 'tr', 'c'], rule: 'Tờ - ôm - tôm!' }, typoDistractors: ['Con thơm', 'Con tơm', 'Con trôm'] },
  { full: 'Con ốc', keySyllable: 'ốc', emoji: '🐌', category: 'Con vật', typoDistractors: ['Con ộc', 'Con óc', 'Con ức'] },
  { full: 'Con sư tử', keySyllable: 'tử', emoji: '🦁', category: 'Con vật', missingStart: { masked: 'Con __ư tử', answer: 's', distractors: ['x', 'ch', 't'], rule: 'Sư tử viết bằng chữ s!' }, typoDistractors: ['Con xư tử', 'Con sư tữ', 'Con xư tữ'] },
  { full: 'Con hươu', keySyllable: 'hươu', emoji: '🦌', category: 'Con vật', missingStart: { masked: 'Con __ươu', answer: 'h', distractors: ['kh', 'n', 'm'], rule: 'Hờ - ươu - hươu!' }, typoDistractors: ['Con hưu', 'Con hươn', 'Con khươu'] },
  { full: 'Con cáo', keySyllable: 'cáo', emoji: '🦊', category: 'Con vật', missingStart: { masked: 'Con __áo', answer: 'c', distractors: ['k', 'g', 't'], rule: 'Cờ - ao - cao - sắc - cáo!' }, typoDistractors: ['Con káo', 'Con cáu', 'Con cạo'] },
  { full: 'Con sóc', keySyllable: 'sóc', emoji: '🐿️', category: 'Con vật', missingStart: { masked: 'Con __óc', answer: 's', distractors: ['x', 'ch', 'c'], rule: 'Sờ - oc - soc - sắc - sóc!' }, typoDistractors: ['Con xóc', 'Con sốc', 'Con sọc'] },
  { full: 'Cá heo', keySyllable: 'heo', emoji: '🐬', category: 'Con vật', missingStart: { masked: 'Cá __eo', answer: 'h', distractors: ['k', 'm', 'l'], rule: 'Hờ - eo - heo!' }, typoDistractors: ['Cá hêu', 'Cá hẻo', 'Cá keo'] },
  { full: 'Bạch tuộc', keySyllable: 'tuộc', emoji: '🐙', category: 'Con vật', missingStart: { masked: 'Bạch __uộc', answer: 't', distractors: ['th', 'c', 'tr'], rule: 'Tờ - uôc - tuôc - nặng - tuộc!' }, typoDistractors: ['Bạch tột', 'Bạch buộc', 'Bạch thuộc'] },
  { full: 'Thiên nga', keySyllable: 'nga', emoji: '🦢', category: 'Con vật', missingStart: { masked: 'Thiên __a', answer: 'ng', distractors: ['ngh', 'nh', 'g'], rule: 'Trước chữ a viết ng đơn!' }, typoDistractors: ['Thiên ngha', 'Thiên nha', 'Thiêng nga'] },
  { full: 'Gấu trúc', keySyllable: 'trúc', emoji: '🐼', category: 'Con vật', missingStart: { masked: 'Gấu __úc', answer: 'tr', distractors: ['ch', 't', 'c'], rule: 'Gấu trúc ăn lá trúc viết bằng tr!' }, typoDistractors: ['Gấu chúc', 'Gấu túc', 'Gáu trúc'] },
  { full: 'Kỳ lân', keySyllable: 'lân', emoji: '🦄', category: 'Con vật', missingStart: { masked: 'Kỳ __ân', answer: 'l', distractors: ['n', 'm', 'v'], rule: 'Lờ - ân - lân!' }, typoDistractors: ['Kỳ nân', 'Cỳ lân', 'Kỳ lăng'] },
  { full: 'Chim cú', keySyllable: 'cú', emoji: '🦉', category: 'Con vật', missingStart: { masked: 'Chim __ú', answer: 'c', distractors: ['k', 'q', 'g'], rule: 'Trước chữ u viết c!' }, typoDistractors: ['Chim kú', 'Chim cũ', 'Trim cú'] },
  { full: 'Chim công', keySyllable: 'công', emoji: '🦚', category: 'Con vật', missingStart: { masked: 'Chim __ông', answer: 'c', distractors: ['k', 'g', 't'], rule: 'Cờ - ông - công!' }, typoDistractors: ['Chim kông', 'Chim côn', 'Trim công'] },

  // Trái cây & Món ăn (34)
  { full: 'Quả táo', keySyllable: 'táo', emoji: '🍎', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __áo', answer: 't', distractors: ['th', 'tr', 'c'], rule: 'Tờ - ao - tao - sắc - táo!' }, typoDistractors: ['Quả táu', 'Quả tháo', 'Quả tạo'] },
  { full: 'Quả cam', keySyllable: 'cam', emoji: '🍊', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __am', answer: 'c', distractors: ['k', 'q', 'g'], rule: 'Trước chữ a viết c!' }, typoDistractors: ['Quả kam', 'Quả căm', 'Quả gam'] },
  { full: 'Quả dâu', keySyllable: 'dâu', emoji: '🍓', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __âu', answer: 'd', distractors: ['r', 'gi', 'đ'], rule: 'Dờ - âu - dâu!' }, typoDistractors: ['Quả râu', 'Quả giâu', 'Quả đau'] },
  { full: 'Quả chuối', keySyllable: 'chuối', emoji: '🍌', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __uối', answer: 'ch', distractors: ['tr', 't', 'c'], rule: 'Chờ - uôi - chuôi - sắc - chuối!' }, typoDistractors: ['Quả truối', 'Quả chối', 'Quả chúi'] },
  { full: 'Quả nho', keySyllable: 'nho', emoji: '🍇', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __o', answer: 'nh', distractors: ['ng', 'n', 'ch'], rule: 'Nhờ - o - nho!' }, typoDistractors: ['Quả ngo', 'Quả no', 'Quả nhỏ'] },
  { full: 'Dưa hấu', keySyllable: 'hấu', emoji: '🍉', category: 'Trái cây & Món ăn', missingStart: { masked: '__ưa hấu', answer: 'D', distractors: ['Đ', 'R', 'Gi'], rule: 'Dưa hấu viết bằng chữ D!' }, typoDistractors: ['Đưa hấu', 'Dưa háu', 'Rưa hấu'] },
  { full: 'Quả đào', keySyllable: 'đào', emoji: '🍑', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __ào', answer: 'đ', distractors: ['d', 't', 'b'], rule: 'Đờ - ao - đao - huyền - đào!' }, typoDistractors: ['Quả dào', 'Quả đàu', 'Quả đảo'] },
  { full: 'Quả lê', keySyllable: 'lê', emoji: '🍐', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __ê', answer: 'l', distractors: ['n', 'm', 'r'], rule: 'Lờ - ê - lê!' }, typoDistractors: ['Quả nê', 'Quả lể', 'Quả lề'] },
  { full: 'Quả dứa', keySyllable: 'dứa', emoji: '🍍', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __ứa', answer: 'd', distractors: ['đ', 'r', 'gi'], rule: 'Dờ - ưa - dưa - sắc - dứa!' }, typoDistractors: ['Quả đứa', 'Quả rứa', 'Quả dữa'] },
  { full: 'Quả chanh', keySyllable: 'chanh', emoji: '🍋', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __anh', answer: 'ch', distractors: ['tr', 'c', 't'], rule: 'Chờ - anh - chanh!' }, typoDistractors: ['Quả tranh', 'Quả căn', 'Quả chảnh'] },
  { full: 'Quả xoài', keySyllable: 'xoài', emoji: '🥭', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __oài', answer: 'x', distractors: ['s', 'ch', 'th'], rule: 'Quả xoài viết bằng chữ x!' }, typoDistractors: ['Quả soài', 'Quả xoày', 'Quả xòi'] },
  { full: 'Quả dừa', keySyllable: 'dừa', emoji: '🥥', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __ừa', answer: 'd', distractors: ['đ', 'r', 'gi'], rule: 'Dờ - ưa - dưa - huyền - dừa!' }, typoDistractors: ['Quả đừa', 'Quả rừa', 'Quả dửa'] },
  { full: 'Củ cà rốt', keySyllable: 'rốt', emoji: '🥕', category: 'Trái cây & Món ăn', missingStart: { masked: 'Củ __à rốt', answer: 'c', distractors: ['k', 'q', 'g'], rule: 'Trước chữ a viết c!' }, typoDistractors: ['Củ kà rốt', 'Củ cà dốt', 'Củ cà rốc'] },
  { full: 'Bắp ngô', keySyllable: 'ngô', emoji: '🌽', category: 'Trái cây & Món ăn', missingStart: { masked: 'Bắp __ô', answer: 'ng', distractors: ['ngh', 'nh', 'g'], rule: 'Trước chữ ô viết ng đơn!' }, typoDistractors: ['Bắp nghô', 'Bắp nhô', 'Bắc ngô'] },
  { full: 'Cà chua', keySyllable: 'chua', emoji: '🍅', category: 'Trái cây & Món ăn', missingStart: { masked: 'Cà __ua', answer: 'ch', distractors: ['tr', 'c', 't'], rule: 'Chờ - ua - chua!' }, typoDistractors: ['Cà trua', 'Kà chua', 'Cà chưa'] },
  { full: 'Bánh kem', keySyllable: 'bánh', emoji: '🎂', category: 'Trái cây & Món ăn', missingStart: { masked: 'Bánh __em', answer: 'k', distractors: ['c', 'q', 'g'], rule: 'Trước chữ e viết k!' }, typoDistractors: ['Bánh cem', 'Bánh kêm', 'Bảnh kem'] },
  { full: 'Cái kẹo', keySyllable: 'kẹo', emoji: '🍬', category: 'Trái cây & Món ăn', missingStart: { masked: 'Cái __ẹo', answer: 'k', distractors: ['c', 'q', 'h'], rule: 'Trước chữ e viết k!' }, typoDistractors: ['Cái cẹo', 'Cái kệu', 'Cái kẻo'] },
  { full: 'Hộp sữa', keySyllable: 'sữa', emoji: '🥛', category: 'Trái cây & Món ăn', missingStart: { masked: 'Hộp __ữa', answer: 's', distractors: ['x', 'ch', 'th'], rule: 'Hộp sữa viết bằng chữ s và dấu ngã!' }, typoDistractors: ['Hộp xữa', 'Hộp sửa', 'Hộp sứa'] },
  { full: 'Que kem', keySyllable: 'kem', emoji: '🍦', category: 'Trái cây & Món ăn', missingStart: { masked: 'Que __em', answer: 'k', distractors: ['c', 'q', 'g'], rule: 'Trước chữ e viết k!' }, typoDistractors: ['Que cem', 'Que kêm', 'Quê kem'] },
  { full: 'Bánh mì', keySyllable: 'mì', emoji: '🍞', category: 'Trái cây & Món ăn', missingStart: { masked: 'Bánh __ì', answer: 'm', distractors: ['n', 'l', 'b'], rule: 'Mờ - i - mi - huyền - mì!' }, typoDistractors: ['Bánh nì', 'Bánh mỳ', 'Bảnh mì'] },
  { full: 'Bát cơm', keySyllable: 'cơm', emoji: '🍚', category: 'Trái cây & Món ăn', missingStart: { masked: 'Bát __ơm', answer: 'c', distractors: ['k', 'g', 't'], rule: 'Trước chữ ơ viết c!' }, typoDistractors: ['Bát kơm', 'Bác cơm', 'Bát cớm'] },
  { full: 'Quả trứng', keySyllable: 'trứng', emoji: '🥚', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __ứng', answer: 'tr', distractors: ['ch', 't', 'c'], rule: 'Trờ - ưng - trưng - sắc - trứng!' }, typoDistractors: ['Quả chứng', 'Quả tứng', 'Quả trững'] },
  { full: 'Mật ong', keySyllable: 'mật', emoji: '🍯', category: 'Trái cây & Món ăn', missingStart: { masked: '__ật ong', answer: 'M', distractors: ['N', 'L', 'B'], rule: 'Mờ - ât - mât - nặng - mật!' }, typoDistractors: ['Nật ong', 'Mậc ong', 'Mật ông'] },
  { full: 'Kẹo mút', keySyllable: 'mút', emoji: '🍭', category: 'Trái cây & Món ăn', missingStart: { masked: 'Kẹo __út', answer: 'm', distractors: ['n', 'b', 'v'], rule: 'Mờ - ut - mut - sắc - mút!' }, typoDistractors: ['Cẹo mút', 'Kẹo múc', 'Kẹo nút'] },
  { full: 'Bánh quy', keySyllable: 'quy', emoji: '🍪', category: 'Trái cây & Món ăn', missingStart: { masked: 'Bánh __uy', answer: 'q', distractors: ['c', 'k', 'g'], rule: 'Quờ - uy - quy!' }, typoDistractors: ['Bánh cui', 'Bánh kuy', 'Bánh quý'] },
  { full: 'Quả bơ', keySyllable: 'bơ', emoji: '🥑', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __ơ', answer: 'b', distractors: ['p', 'd', 'v'], rule: 'Bờ - ơ - bơ!' }, typoDistractors: ['Quả pơ', 'Quả bờ', 'Quả bỏ'] },
  { full: 'Quả ớt', keySyllable: 'ớt', emoji: '🌶️', category: 'Trái cây & Món ăn', typoDistractors: ['Quả ớc', 'Quả ợt', 'Quả ất'] },
  { full: 'Củ khoai', keySyllable: 'khoai', emoji: '🍠', category: 'Trái cây & Món ăn', missingStart: { masked: 'Củ __oai', answer: 'kh', distractors: ['k', 'h', 'ch'], rule: 'Khờ - oai - khoai!' }, typoDistractors: ['Củ koai', 'Củ hoai', 'Củ khoay'] },
  { full: 'Cây nấm', keySyllable: 'nấm', emoji: '🍄', category: 'Trái cây & Món ăn', missingStart: { masked: 'Cây __ấm', answer: 'n', distractors: ['l', 'm', 'nh'], rule: 'Nờ - âm - nâm - sắc - nấm!' }, typoDistractors: ['Cây lắm', 'Cây nầm', 'Cây nẩm'] },
  { full: 'Bánh chưng', keySyllable: 'chưng', emoji: '🟩', category: 'Trái cây & Món ăn', missingStart: { masked: 'Bánh __ưng', answer: 'ch', distractors: ['tr', 't', 'c'], rule: 'Bánh chưng ngày Tết viết bằng ch!' }, typoDistractors: ['Bánh trưng', 'Bánh chừng', 'Bảnh chưng'] },
  { full: 'Quả nhãn', keySyllable: 'nhãn', emoji: '🟤', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __ãn', answer: 'nh', distractors: ['n', 'ng', 'm'], rule: 'Nhờ - an - nhan - ngã - nhãn!' }, typoDistractors: ['Quả nhản', 'Quả nãn', 'Quả ngãn'] },
  { full: 'Quả vải', keySyllable: 'vải', emoji: '🍒', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __ải', answer: 'v', distractors: ['d', 'b', 'm'], rule: 'Vờ - ai - vai - hỏi - vải!' }, typoDistractors: ['Quả vãi', 'Quả dải', 'Quả bải'] },
  { full: 'Quả mít', keySyllable: 'mít', emoji: '🍈', category: 'Trái cây & Món ăn', missingStart: { masked: 'Quả __ít', answer: 'm', distractors: ['n', 'b', 'v'], rule: 'Mờ - it - mit - sắc - mít!' }, typoDistractors: ['Quả nít', 'Quả mích', 'Quả mịt'] },
  { full: 'Bánh bao', keySyllable: 'bao', emoji: '🥟', category: 'Trái cây & Món ăn', missingStart: { masked: 'Bánh __ao', answer: 'b', distractors: ['p', 'd', 'v'], rule: 'Bờ - ao - bao!' }, typoDistractors: ['Bánh pau', 'Bánh bau', 'Bánh báo'] },

  // Thiên nhiên (32)
  { full: 'Cây hoa', keySyllable: 'hoa', emoji: '🌸', category: 'Thiên nhiên', missingStart: { masked: 'Cây __oa', answer: 'h', distractors: ['k', 'm', 'n'], rule: 'Hờ - oa - hoa!' }, typoDistractors: ['Cây khoa', 'Cây họa', 'Cây hoan'] },
  { full: 'Ngôi sao', keySyllable: 'sao', emoji: '⭐', category: 'Thiên nhiên', missingStart: { masked: 'Ngôi __ao', answer: 's', distractors: ['x', 'ch', 't'], rule: 'Ngôi sao trên trời viết bằng s!' }, typoDistractors: ['Ngôi xao', 'Ngôi sau', 'Ngôi sáo'] },
  { full: 'Cầu vồng', keySyllable: 'vồng', emoji: '🌈', category: 'Thiên nhiên', missingStart: { masked: 'Cầu __ồng', answer: 'v', distractors: ['b', 'd', 'ph'], rule: 'Vờ - ông - vông - huyền - vồng!' }, typoDistractors: ['Cầu vòng', 'Cầu bồng', 'Càu vồng'] },
  { full: 'Mặt trời', keySyllable: 'trời', emoji: '☀️', category: 'Thiên nhiên', missingStart: { masked: 'Mặt __ời', answer: 'tr', distractors: ['ch', 't', 'c'], rule: 'Trờ - ơi - trơi - huyền - trời!' }, typoDistractors: ['Mặt chời', 'Mặc trời', 'Mặt trơi'] },
  { full: 'Mặt trăng', keySyllable: 'trăng', emoji: '🌙', category: 'Thiên nhiên', missingStart: { masked: 'Mặt __ăng', answer: 'tr', distractors: ['ch', 't', 'c'], rule: 'Trờ - ăng - trăng!' }, typoDistractors: ['Mặt chăng', 'Mặt trăn', 'Mặc trăng'] },
  { full: 'Đám mây', keySyllable: 'mây', emoji: '☁️', category: 'Thiên nhiên', missingStart: { masked: 'Đám __ây', answer: 'm', distractors: ['n', 'l', 'b'], rule: 'Mờ - ây - mây!' }, typoDistractors: ['Đám nây', 'Đám máy', 'Đám mơi'] },
  { full: 'Cơn mưa', keySyllable: 'mưa', emoji: '🌧️', category: 'Thiên nhiên', missingStart: { masked: 'Cơn __ưa', answer: 'm', distractors: ['n', 'b', 'v'], rule: 'Mờ - ưa - mưa!' }, typoDistractors: ['Cơn nưa', 'Cơn mừa', 'Cơn mía'] },
  { full: 'Bông sen', keySyllable: 'sen', emoji: '🪷', category: 'Thiên nhiên', missingStart: { masked: 'Bông __en', answer: 's', distractors: ['x', 'ch', 't'], rule: 'Hoa sen viết bằng chữ s!' }, typoDistractors: ['Bông xen', 'Bông sên', 'Bông sẹn'] },
  { full: 'Hoa hồng', keySyllable: 'hồng', emoji: '🌹', category: 'Thiên nhiên', missingStart: { masked: 'Hoa __ồng', answer: 'h', distractors: ['kh', 'c', 'm'], rule: 'Hờ - ông - hông - huyền - hồng!' }, typoDistractors: ['Hoa hòng', 'Hoa khồng', 'Hoa hổng'] },
  { full: 'Hoa cúc', keySyllable: 'cúc', emoji: '🌼', category: 'Thiên nhiên', missingStart: { masked: 'Hoa __úc', answer: 'c', distractors: ['k', 'q', 'g'], rule: 'Trước chữ u viết c!' }, typoDistractors: ['Hoa kúc', 'Hoa cút', 'Hoa cục'] },
  { full: 'Chiếc lá', keySyllable: 'lá', emoji: '🍃', category: 'Thiên nhiên', missingStart: { masked: 'Chiếc __á', answer: 'l', distractors: ['n', 'm', 'r'], rule: 'Lờ - a - la - sắc - lá!' }, typoDistractors: ['Chiếc ná', 'Triếc lá', 'Chiếc lạ'] },
  { full: 'Ngọn núi', keySyllable: 'núi', emoji: '⛰️', category: 'Thiên nhiên', missingStart: { masked: 'Ngọn __úi', answer: 'n', distractors: ['l', 'm', 'nh'], rule: 'Nờ - ui - nui - sắc - núi!' }, typoDistractors: ['Ngọn lúi', 'Ngọn nủi', 'Nghọn núi'] },
  { full: 'Dòng sông', keySyllable: 'sông', emoji: '🏞️', category: 'Thiên nhiên', missingStart: { masked: 'Dòng __ông', answer: 's', distractors: ['x', 'ch', 't'], rule: 'Dòng sông viết bằng chữ s!' }, typoDistractors: ['Dòng xông', 'Ròng sông', 'Dòng sống'] },
  { full: 'Bãi biển', keySyllable: 'biển', emoji: '🏖️', category: 'Thiên nhiên', missingStart: { masked: 'Bãi __iển', answer: 'b', distractors: ['p', 'd', 'v'], rule: 'Bờ - iên - biên - hỏi - biển!' }, typoDistractors: ['Bải biển', 'Bãi biễn', 'Bãi piển'] },
  { full: 'Bông tuyết', keySyllable: 'tuyết', emoji: '❄️', category: 'Thiên nhiên', missingStart: { masked: 'Bông __uyết', answer: 't', distractors: ['th', 'tr', 'ch'], rule: 'Tờ - uyêt - tuyêt - sắc - tuyết!' }, typoDistractors: ['Bông thuyết', 'Bông tiếc', 'Bông tuyệt'] },
  { full: 'Tia nắng', keySyllable: 'nắng', emoji: '🌤️', category: 'Thiên nhiên', missingStart: { masked: 'Tia __ắng', answer: 'n', distractors: ['l', 'm', 'nh'], rule: 'Nờ - ăng - năng - sắc - nắng!' }, typoDistractors: ['Tia lắng', 'Tia nắn', 'Tia nặng'] },
  { full: 'Làn gió', keySyllable: 'gió', emoji: '💨', category: 'Thiên nhiên', missingStart: { masked: 'Làn __ó', answer: 'gi', distractors: ['d', 'r', 'ch'], rule: 'Làn gió viết bằng gi!' }, typoDistractors: ['Làn dó', 'Làn ró', 'Nàn gió'] },
  { full: 'Cây xanh', keySyllable: 'xanh', emoji: '🌳', category: 'Thiên nhiên', missingStart: { masked: 'Cây __anh', answer: 'x', distractors: ['s', 'ch', 'th'], rule: 'Màu xanh viết bằng chữ x!' }, typoDistractors: ['Cây sanh', 'Cây xảnh', 'Cây xăng'] },
  { full: 'Hạt mưa', keySyllable: 'hạt', emoji: '💧', category: 'Thiên nhiên', missingStart: { masked: '__ạt mưa', answer: 'H', distractors: ['Kh', 'C', 'M'], rule: 'Hờ - at - hat - nặng - hạt!' }, typoDistractors: ['Hạc mưa', 'Hát mưa', 'Hạt nưa'] },
  { full: 'Khu rừng', keySyllable: 'rừng', emoji: '🌲', category: 'Thiên nhiên', missingStart: { masked: 'Khu __ừng', answer: 'r', distractors: ['d', 'gi', 'l'], rule: 'Rờ - ưng - rưng - huyền - rừng!' }, typoDistractors: ['Khu dừng', 'Khu giừng', 'Khu rững'] },
  { full: 'Bãi cỏ', keySyllable: 'cỏ', emoji: '🌱', category: 'Thiên nhiên', missingStart: { masked: 'Bãi __ỏ', answer: 'c', distractors: ['k', 'g', 't'], rule: 'Trước chữ o viết c!' }, typoDistractors: ['Bải cỏ', 'Bãi cõ', 'Bãi kỏ'] },
  { full: 'Sóng biển', keySyllable: 'sóng', emoji: '🌊', category: 'Thiên nhiên', missingStart: { masked: '__óng biển', answer: 'S', distractors: ['X', 'Ch', 'T'], rule: 'Sóng biển viết bằng chữ s!' }, typoDistractors: ['Xóng biển', 'Sóng biễn', 'Sống biển'] },
  { full: 'Ngọn lửa', keySyllable: 'lửa', emoji: '🔥', category: 'Thiên nhiên', missingStart: { masked: 'Ngọn __ửa', answer: 'l', distractors: ['n', 'r', 'm'], rule: 'Lờ - ưa - lưa - hỏi - lửa!' }, typoDistractors: ['Ngọn nửa', 'Ngọn lữa', 'Nghọn lửa'] },
  { full: 'Cây tre', keySyllable: 'tre', emoji: '🎋', category: 'Thiên nhiên', missingStart: { masked: 'Cây __e', answer: 'tr', distractors: ['ch', 't', 'c'], rule: 'Cây tre Việt Nam viết bằng tr!' }, typoDistractors: ['Cây che', 'Cây te', 'Cây trê'] },
  { full: 'Hoa đào', keySyllable: 'đào', emoji: '🌺', category: 'Thiên nhiên', missingStart: { masked: 'Hoa __ào', answer: 'đ', distractors: ['d', 't', 'b'], rule: 'Hoa đào nở ngày Tết viết bằng đ!' }, typoDistractors: ['Hoa dào', 'Hoa đảo', 'Hoa đàu'] },
  { full: 'Hoa mai', keySyllable: 'mai', emoji: '🌼', category: 'Thiên nhiên', missingStart: { masked: 'Hoa __ai', answer: 'm', distractors: ['n', 'l', 'b'], rule: 'Mờ - ai - mai!' }, typoDistractors: ['Hoa nai', 'Hoa may', 'Hoa mãi'] },
  { full: 'Viên đá', keySyllable: 'đá', emoji: '🪨', category: 'Thiên nhiên', missingStart: { masked: 'Viên __á', answer: 'đ', distractors: ['d', 't', 'b'], rule: 'Đờ - a - đa - sắc - đá!' }, typoDistractors: ['Viên dá', 'Viên đả', 'Duyên đá'] },
  { full: 'Cành cây', keySyllable: 'cành', emoji: '🌿', category: 'Thiên nhiên', missingStart: { masked: '__ành cây', answer: 'C', distractors: ['K', 'G', 'T'], rule: 'Trước chữ a viết c!' }, typoDistractors: ['Kành cây', 'Cảnh cây', 'Cành cầy'] },
  { full: 'Vườn hoa', keySyllable: 'vườn', emoji: '🌷', category: 'Thiên nhiên', missingStart: { masked: '__ườn hoa', answer: 'V', distractors: ['D', 'B', 'M'], rule: 'Vờ - ươn - vươn - huyền - vườn!' }, typoDistractors: ['Dườn hoa', 'Vường hoa', 'Vượn hoa'] },
  { full: 'Hồ nước', keySyllable: 'nước', emoji: '💧', category: 'Thiên nhiên', missingStart: { masked: 'Hồ __ước', answer: 'n', distractors: ['l', 'm', 'nh'], rule: 'Nờ - ươc - nươc - sắc - nước!' }, typoDistractors: ['Hồ lước', 'Hồ nướt', 'Hổ nước'] },
  { full: 'Tia chớp', keySyllable: 'chớp', emoji: '⚡', category: 'Thiên nhiên', missingStart: { masked: 'Tia __ớp', answer: 'ch', distractors: ['tr', 't', 'c'], rule: 'Chờ - ơp - chơp - sắc - chớp!' }, typoDistractors: ['Tia trớp', 'Tia chớc', 'Tia chợp'] },
  { full: 'Giọt sương', keySyllable: 'sương', emoji: '💦', category: 'Thiên nhiên', missingStart: { masked: 'Giọt __ương', answer: 's', distractors: ['x', 'ch', 't'], rule: 'Giọt sương mai viết bằng chữ s!' }, typoDistractors: ['Giọt xương', 'Dọt sương', 'Rọt sương'] },

  // Đồ vật (32)
  { full: 'Vương miện', keySyllable: 'miện', emoji: '👑', category: 'Đồ vật', missingStart: { masked: 'Vương __iện', answer: 'm', distractors: ['n', 'l', 'b'], rule: 'Mờ - iên - miên - nặng - miện!' }, typoDistractors: ['Vương niện', 'Vương miệt', 'Dương miện'] },
  { full: 'Cái ghế', keySyllable: 'ghế', emoji: '🪑', category: 'Đồ vật', missingStart: { masked: 'Cái __ế', answer: 'gh', distractors: ['g', 'c', 'k'], rule: 'Trước chữ ê viết gh (gờ kép)!' }, typoDistractors: ['Cái gế', 'Cái ghể', 'Cái kế'] },
  { full: 'Chiếc váy', keySyllable: 'váy', emoji: '👗', category: 'Đồ vật', missingStart: { masked: 'Chiếc __áy', answer: 'v', distractors: ['d', 'b', 'm'], rule: 'Vờ - ay - vay - sắc - váy!' }, typoDistractors: ['Chiếc dáy', 'Chiếc vái', 'Triếc váy'] },
  { full: 'Quyển sách', keySyllable: 'sách', emoji: '📖', category: 'Đồ vật', missingStart: { masked: 'Quyển __ách', answer: 's', distractors: ['x', 'ch', 't'], rule: 'Quyển sách viết bằng chữ s!' }, typoDistractors: ['Quyển xách', 'Quyễn sách', 'Cuyển sách'] },
  { full: 'Cái bút', keySyllable: 'bút', emoji: '✏️', category: 'Đồ vật', missingStart: { masked: 'Cái __út', answer: 'b', distractors: ['p', 'd', 'v'], rule: 'Bờ - ut - but - sắc - bút!' }, typoDistractors: ['Cái búc', 'Cái pút', 'Cái bụt'] },
  { full: 'Cặp sách', keySyllable: 'cặp', emoji: '🎒', category: 'Đồ vật', missingStart: { masked: '__ặp sách', answer: 'C', distractors: ['K', 'G', 'Q'], rule: 'Trước chữ ă viết c!' }, typoDistractors: ['Kặp sách', 'Cặp xách', 'Cập sách'] },
  { full: 'Chiếc ô', keySyllable: 'ô', emoji: '☂️', category: 'Đồ vật', typoDistractors: ['Triếc ô', 'Chiếc ổ', 'Chiếc ồ'] },
  { full: 'Bóng bay', keySyllable: 'bay', emoji: '🎈', category: 'Đồ vật', missingStart: { masked: 'Bóng __ay', answer: 'b', distractors: ['p', 'v', 'd'], rule: 'Bờ - ay - bay!' }, typoDistractors: ['Bóng bai', 'Bổng bay', 'Póng bay'] },
  { full: 'Gấu bông', keySyllable: 'bông', emoji: '🧸', category: 'Đồ vật', missingStart: { masked: 'Gấu __ông', answer: 'b', distractors: ['p', 'm', 'v'], rule: 'Bờ - ông - bông!' }, typoDistractors: ['Gáu bông', 'Gấu bòng', 'Ghấu bông'] },
  { full: 'Hộp quà', keySyllable: 'quà', emoji: '🎁', category: 'Đồ vật', missingStart: { masked: 'Hộp __à', answer: 'qu', distractors: ['c', 'k', 'g'], rule: 'Quờ - a - qua - huyền - quà!' }, typoDistractors: ['Hộp kà', 'Hộp quả', 'Hộc quà'] },
  { full: 'Chiếc mũ', keySyllable: 'mũ', emoji: '👒', category: 'Đồ vật', missingStart: { masked: 'Chiếc __ũ', answer: 'm', distractors: ['n', 'l', 'b'], rule: 'Mờ - u - mu - ngã - mũ!' }, typoDistractors: ['Chiếc mủ', 'Chiếc nũ', 'Triếc mũ'] },
  { full: 'Đôi giày', keySyllable: 'giày', emoji: '👟', category: 'Đồ vật', missingStart: { masked: 'Đôi __ày', answer: 'gi', distractors: ['d', 'r', 'ch'], rule: 'Đôi giày viết bằng gi!' }, typoDistractors: ['Đôi dày', 'Đôi giầy', 'Đôi rày'] },
  { full: 'Đồng hồ', keySyllable: 'hồ', emoji: '⏰', category: 'Đồ vật', missingStart: { masked: 'Đồng __ồ', answer: 'h', distractors: ['kh', 'c', 'm'], rule: 'Hờ - ô - hô - huyền - hồ!' }, typoDistractors: ['Đòng hồ', 'Đồng hổ', 'Dồng hồ'] },
  { full: 'Xe đạp', keySyllable: 'đạp', emoji: '🚲', category: 'Đồ vật', missingStart: { masked: '__e đạp', answer: 'X', distractors: ['S', 'Ch', 'T'], rule: 'Xe đạp viết bằng chữ x!' }, typoDistractors: ['Se đạp', 'Xe dạp', 'Xe đạc'] },
  { full: 'Ô tô', keySyllable: 'tô', emoji: '🚗', category: 'Đồ vật', missingStart: { masked: 'Ô __ô', answer: 't', distractors: ['th', 'tr', 'c'], rule: 'Tờ - ô - tô!' }, typoDistractors: ['Ô thô', 'Ô tổ', 'Ổ tô'] },
  { full: 'Máy bay', keySyllable: 'máy', emoji: '✈️', category: 'Đồ vật', missingStart: { masked: '__áy bay', answer: 'M', distractors: ['N', 'L', 'B'], rule: 'Mờ - ay - may - sắc - máy!' }, typoDistractors: ['Mái bay', 'Máy bai', 'Náy bay'] },
  { full: 'Tàu thủy', keySyllable: 'thủy', emoji: '🚢', category: 'Đồ vật', missingStart: { masked: 'Tàu __ủy', answer: 'th', distractors: ['t', 'tr', 'ch'], rule: 'Thờ - uy - thuy - hỏi - thủy!' }, typoDistractors: ['Tàu thũy', 'Tào thủy', 'Tàu tủi'] },
  { full: 'Cái kéo', keySyllable: 'kéo', emoji: '✂️', category: 'Đồ vật', missingStart: { masked: 'Cái __éo', answer: 'k', distractors: ['c', 'q', 'g'], rule: 'Trước chữ e viết k!' }, typoDistractors: ['Cái céo', 'Cái kếu', 'Cái kẻo'] },
  { full: 'Thước kẻ', keySyllable: 'kẻ', emoji: '📏', category: 'Đồ vật', missingStart: { masked: 'Thước __ẻ', answer: 'k', distractors: ['c', 'q', 'g'], rule: 'Trước chữ e viết k!' }, typoDistractors: ['Thước cẻ', 'Thước kẽ', 'Thướt kẻ'] },
  { full: 'Cái nơ', keySyllable: 'nơ', emoji: '🎀', category: 'Đồ vật', missingStart: { masked: 'Cái __ơ', answer: 'n', distractors: ['l', 'm', 'nh'], rule: 'Nờ - ơ - nơ!' }, typoDistractors: ['Cái lơ', 'Cái nở', 'Cái nợ'] },
  { full: 'Đèn lồng', keySyllable: 'lồng', emoji: '🏮', category: 'Đồ vật', missingStart: { masked: 'Đèn __ồng', answer: 'l', distractors: ['n', 'm', 'r'], rule: 'Lờ - ông - lông - huyền - lồng!' }, typoDistractors: ['Đèn nồng', 'Đèn lòng', 'Dèn lồng'] },
  { full: 'Cái giường', keySyllable: 'giường', emoji: '🛏️', category: 'Đồ vật', missingStart: { masked: 'Cái __ường', answer: 'gi', distractors: ['d', 'r', 'ch'], rule: 'Cái giường viết bằng gi!' }, typoDistractors: ['Cái dương', 'Cái dường', 'Cái rường'] },
  { full: 'Bàn chải', keySyllable: 'chải', emoji: '🪥', category: 'Đồ vật', missingStart: { masked: 'Bàn __ải', answer: 'ch', distractors: ['tr', 't', 'c'], rule: 'Chờ - ai - chai - hỏi - chải!' }, typoDistractors: ['Bàn trải', 'Bàn chãi', 'Bàng chải'] },
  { full: 'Chiếc cốc', keySyllable: 'cốc', emoji: '🥛', category: 'Đồ vật', missingStart: { masked: 'Chiếc __ốc', answer: 'c', distractors: ['k', 'q', 'g'], rule: 'Trước chữ ô viết c!' }, typoDistractors: ['Chiếc kốc', 'Chiếc cốt', 'Triếc cốc'] },
  { full: 'Cái thìa', keySyllable: 'thìa', emoji: '🥄', category: 'Đồ vật', missingStart: { masked: 'Cái __ìa', answer: 'th', distractors: ['t', 'tr', 'ch'], rule: 'Thờ - ia - thia - huyền - thìa!' }, typoDistractors: ['Cái tìa', 'Cái thỉa', 'Cái thìa '] },
  { full: 'Cái gương', keySyllable: 'gương', emoji: '🪞', category: 'Đồ vật', missingStart: { masked: 'Cái __ương', answer: 'g', distractors: ['gh', 'c', 'ng'], rule: 'Trước chữ ư viết g đơn!' }, typoDistractors: ['Cái ghương', 'Cái gươm', 'Cái cươn'] },
  { full: 'Cái quạt', keySyllable: 'quạt', emoji: '🪭', category: 'Đồ vật', missingStart: { masked: 'Cái __ạt', answer: 'qu', distractors: ['c', 'k', 'g'], rule: 'Quờ - at - quat - nặng - quạt!' }, typoDistractors: ['Cái cạt', 'Cái quạc', 'Cái quát'] },
  { full: 'Lâu đài', keySyllable: 'đài', emoji: '🏰', category: 'Đồ vật', missingStart: { masked: 'Lâu __ài', answer: 'đ', distractors: ['d', 't', 'b'], rule: 'Đờ - ai - đai - huyền - đài!' }, typoDistractors: ['Lâu dài', 'Nâu đài', 'Lâu đày'] },
  { full: 'Đũa phép', keySyllable: 'phép', emoji: '🪄', category: 'Đồ vật', missingStart: { masked: 'Đũa __ép', answer: 'ph', distractors: ['p', 'f', 'v'], rule: 'Phờ - ep - phep - sắc - phép!' }, typoDistractors: ['Đủa phép', 'Đũa pép', 'Dũa phép'] },
  { full: 'Chiếc nhẫn', keySyllable: 'nhẫn', emoji: '💍', category: 'Đồ vật', missingStart: { masked: 'Chiếc __ẫn', answer: 'nh', distractors: ['n', 'ng', 'm'], rule: 'Nhờ - ân - nhân - ngã - nhẫn!' }, typoDistractors: ['Chiếc nhẩn', 'Chiếc nẫn', 'Triếc nhẫn'] },
  { full: 'Ngôi nhà', keySyllable: 'nhà', emoji: '🏠', category: 'Đồ vật', missingStart: { masked: 'Ngôi __à', answer: 'nh', distractors: ['n', 'ng', 'm'], rule: 'Nhờ - a - nha - huyền - nhà!' }, typoDistractors: ['Ngôi nà', 'Ngôi ngà', 'Nghôi nhà'] },
  { full: 'Cái trống', keySyllable: 'trống', emoji: '🥁', category: 'Đồ vật', missingStart: { masked: 'Cái __ống', answer: 'tr', distractors: ['ch', 't', 'c'], rule: 'Cái trống trường viết bằng tr!' }, typoDistractors: ['Cái chống', 'Cái tốn', 'Cái trồng'] },
];

// Curated Trạng Nguyên Tiếng Việt Lớp 1 Riddles, Sentences & Reading Comprehension (50 questions)
const TRANG_NGUYEN_GIRL_EXTRA: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  { prompt: 'Đọc câu: "Bé Lan cho mèo uống sữa." Hỏi bé Lan cho ai uống sữa?', speechText: 'Bé Lan cho mèo uống sữa. Hỏi bé Lan cho ai uống sữa?', visualEmojis: ['👧', '🐱', '🥛'], options: ['Cho mèo', 'Cho cá', 'Cho chim', 'Cho gấu'], correctIndex: 0, hint: 'Đọc thật kỹ câu chuyện nhé!', explanation: 'Bé Lan cho mèo uống sữa.' },
  { prompt: 'Đọc câu: "Bố đưa bé Mai đi công viên chơi cầu trượt." Bé Mai đi đâu?', speechText: 'Bố đưa bé Mai đi công viên chơi cầu trượt. Hỏi bé Mai đi đâu?', visualEmojis: ['🎡'], options: ['Đi công viên', 'Đi chợ', 'Đi biển', 'Đi bệnh viện'], correctIndex: 0, hint: 'Tìm nơi có cầu trượt trong câu!', explanation: 'Bố đưa bé Mai đi công viên.' },
  { prompt: 'Đọc câu: "Chú gà trống gáy vang gọi ông Mặt Trời dậy." Con gì gáy vang?', speechText: 'Chú gà trống gáy vang gọi ông Mặt Trời dậy. Hỏi con gì gáy vang?', visualEmojis: ['🐓'], options: ['Chú gà trống', 'Chú vịt con', 'Chú mèo mướp', 'Chú cún con'], correctIndex: 0, hint: 'Bạn nào gáy ò ó o mỗi sáng sớm?', explanation: 'Chú gà trống gáy vang!' },
  { prompt: 'Điền từ đúng vào câu: "Bé đi học ở ___" 🏫', speechText: 'Bé đi học ở đâu nhỉ?', visualEmojis: ['🏫'], options: ['trường học', 'nhà bếp', 'bãi biển', 'vườn rau'], correctIndex: 0, hint: 'Nơi có cô giáo và các bạn nhỏ!', explanation: 'Bé đi học ở trường học.' },
  { prompt: 'Điền từ đúng vào câu: "Cô giáo đang viết phấn lên ___"', speechText: 'Cô giáo đang viết phấn lên cái gì?', options: ['bảng đen', 'chiếc gối', 'cái bát', 'đôi dép'], correctIndex: 0, hint: 'Đồ vật to treo ở đầu lớp học!', explanation: 'Cô giáo viết phấn lên bảng đen.' },
  { prompt: 'Điền từ đúng vào câu: "Mẹ nấu cơm ngon trong ___"', speechText: 'Mẹ nấu cơm ngon trong phòng nào?', options: ['nhà bếp', 'phòng tắm', 'sân bóng', 'thư viện'], correctIndex: 0, hint: 'Nơi có bếp nấu và nồi cơm điện!', explanation: 'Mẹ nấu cơm ngon trong nhà bếp.' },
  { prompt: 'Câu đố Trạng Nguyên: "Con gì kêu meo meo, thích bắt chuột?"', speechText: 'Con gì kêu meo meo và rất thích bắt chuột?', options: ['Con mèo 🐱', 'Con vịt 🦆', 'Con bò 🐮', 'Con voi 🐘'], correctIndex: 0, hint: 'Bạn nuôi trong nhà có ria mép dài!', explanation: 'Đó là Con mèo 🐱!' },
  { prompt: 'Câu đố Trạng Nguyên: "Con gì kêu gâu gâu, giỏi trông giữ nhà?"', speechText: 'Con gì kêu gâu gâu, rất giỏi trông giữ nhà?', options: ['Con chó 🐶', 'Con mèo 🐱', 'Con thỏ 🐰', 'Con gà 🐔'], correctIndex: 0, hint: 'Người bạn trung thành của gia đình!', explanation: 'Đó là Con chó 🐶!' },
  { prompt: 'Câu đố Trạng Nguyên: "Con gì kêu cạp cạp, hay bơi lội dưới ao?"', speechText: 'Con gì kêu cạp cạp, hay bơi lội dưới ao?', options: ['Con vịt 🦆', 'Con lợn 🐷', 'Con khỉ 🐒', 'Con hổ 🐯'], correctIndex: 0, hint: 'Bạn có mỏ dẹt và chân có màng bơi!', explanation: 'Đó là Con vịt 🦆!' },
  { prompt: 'Câu đố Trạng Nguyên: "Quả gì vỏ xanh, ruột đỏ, hạt đen, ăn rất mát?"', speechText: 'Quả gì vỏ xanh, ruột đỏ, hạt đen, ăn rất mát mùa hè?', options: ['Quả dưa hấu 🍉', 'Quả chuối 🍌', 'Quả cam 🍊', 'Quả nho 🍇'], correctIndex: 0, hint: 'Quả to tròn thường ăn vào mùa hè nóng!', explanation: 'Đó là Quả dưa hấu 🍉!' },
  { prompt: 'Câu đố Trạng Nguyên: "Con gì hai tai rất dài, thích ăn củ cà rốt?"', speechText: 'Con gì hai tai rất dài và rất thích ăn củ cà rốt?', options: ['Con thỏ 🐰', 'Con cua 🦀', 'Con cá 🐟', 'Con ong 🐝'], correctIndex: 0, hint: 'Bạn có bộ lông trắng muốt nhảy lò cò!', explanation: 'Đó là bạn Thỏ trắng 🐰!' },
  { prompt: 'Câu đố Trạng Nguyên: "Cái gì tích tắc suốt ngày, giúp bé biết mấy giờ đi học?"', speechText: 'Cái gì tích tắc suốt ngày, giúp bé biết mấy giờ đi học?', options: ['Đồng hồ ⏰', 'Cái lược 🪮', 'Cái bát 🥣', 'Chiếc ô ☂️'], correctIndex: 0, hint: 'Có kim ngắn và kim dài quay tròn!', explanation: 'Đó là chiếc Đồng hồ ⏰!' },
  { prompt: 'Tìm từ CHỈ NGƯỜI trong các từ sau:', speechText: 'Tìm từ chỉ người trong 4 đáp án dưới đây nhé!', options: ['Cô giáo 👩‍🏫', 'Bông hoa 🌸', 'Con mèo 🐱', 'Cái bàn 🪑'], correctIndex: 0, hint: 'Ai là người dạy bé tập đọc, tập viết?', explanation: 'Cô giáo là từ chỉ người!' },
  { prompt: 'Tìm từ CHỈ NGƯỜI trong các từ sau:', speechText: 'Trong các từ sau, từ nào chỉ người?', options: ['Bác sĩ 👩‍⚕️', 'Quả táo 🍎', 'Xe đạp 🚲', 'Đám mây ☁️'], correctIndex: 0, hint: 'Người khám bệnh cho mọi người!', explanation: 'Bác sĩ là từ chỉ người!' },
  { prompt: 'Tìm từ CHỈ HOẠT ĐỘNG của bé:', speechText: 'Tìm từ chỉ hoạt động của bé nhé!', options: ['Tập vẽ 🎨', 'Cái ghế 🪑', 'Quả cam 🍊', 'Con gà 🐔'], correctIndex: 0, hint: 'Việc làm mà bé tự tay thực hiện được!', explanation: '"Tập vẽ" là từ chỉ hoạt động!' },
  { prompt: 'Tìm từ CHỈ HOẠT ĐỘNG của bé:', speechText: 'Từ nào sau đây chỉ hoạt động?', options: ['Đọc sách 📖', 'Bông hoa 🌸', 'Ngôi sao ⭐', 'Chiếc mũ 👒'], correctIndex: 0, hint: 'Hành động mở sách ra đọc từng chữ!', explanation: '"Đọc sách" là từ chỉ hoạt động!' },
  { prompt: 'Tìm từ CHỈ MÀU SẮC trong các từ sau:', speechText: 'Từ nào sau đây chỉ màu sắc?', options: ['Đỏ thắm', 'Chạy nhảy', 'Bánh kem', 'Mèo con'], correctIndex: 0, hint: 'Màu của hoa hồng và quả dâu tây!', explanation: '"Đỏ thắm" là từ chỉ màu sắc!' },
  { prompt: 'Tìm từ CHỈ MÀU SẮC trong các từ sau:', speechText: 'Từ nào dưới đây chỉ màu sắc?', options: ['Vàng tươi', 'Bông lúa', 'Cái bút', 'Bơi lội'], correctIndex: 0, hint: 'Màu của hoa mai và ánh nắng!', explanation: '"Vàng tươi" là từ chỉ màu sắc!' },
  { prompt: 'Hoàn thành câu thơ quen thuộc: "Công cha như núi Thái Sơn, Nghĩa mẹ như nước trong nguồn ___ ra."', speechText: 'Công cha như núi Thái Sơn, Nghĩa mẹ như nước trong nguồn gì ra?', options: ['chảy', 'bay', 'nhảy', 'chạy'], correctIndex: 0, hint: 'Nước trong dòng suối luôn ... ra biển!', explanation: 'Nghĩa mẹ như nước trong nguồn chảy ra.' },
  { prompt: 'Hoàn thành câu đồng dao: "Rồng rắn lên ___"', speechText: 'Hoàn thành tên trò chơi dân gian: Rồng rắn lên gì?', options: ['mây', 'cây', 'nhà', 'bàn'], correctIndex: 0, hint: 'Đám ... trắng bay trên bầu trời!', explanation: 'Trò chơi dân gian "Rồng rắn lên mây"!' },
  { prompt: 'Hoàn thành câu đồng dao: "Dung dăng dung ___ dắt trẻ đi chơi"', speechText: 'Dung dăng dung gì dắt trẻ đi chơi?', options: ['dẻ', 'vẻ', 'kẻ', 'bẻ'], correctIndex: 0, hint: 'Bài hát đồng dao nổi tiếng ở trường mầm non!', explanation: '"Dung dăng dung dẻ, dắt trẻ đi chơi"!' },
  { prompt: 'Hoàn thành bài hát: "Cháu yêu bà lắm, tóc bà ___"', speechText: 'Cháu yêu bà lắm, tóc bà màu gì nhỉ?', options: ['trắng', 'xanh', 'đỏ', 'vàng'], correctIndex: 0, hint: 'Tóc bà trắng như mây đấy con!', explanation: '"Cháu yêu bà lắm, tóc bà trắng màu trắng như mây!"' },
  { prompt: 'Từ nào TRÁI NGHĨA với từ "cao"?', speechText: 'Từ nào trái nghĩa với từ cao?', options: ['Thấp', 'Dài', 'Lớn', 'Đẹp'], correctIndex: 0, hint: 'Cây cao và cây ...!', explanation: 'Trái nghĩa với "cao" là "thấp"!' },
  { prompt: 'Từ nào TRÁI NGHĨA với từ "nóng"?', speechText: 'Từ nào trái nghĩa với từ nóng?', options: ['Lạnh', 'Ấm', 'Sáng', 'Nhanh'], correctIndex: 0, hint: 'Mùa hè trời nóng, mùa đông trời ...!', explanation: 'Trái nghĩa với "nóng" là "lạnh"!' },
  { prompt: 'Từ nào TRÁI NGHĨA với từ "to"?', speechText: 'Từ nào trái nghĩa với từ to?', options: ['Nhỏ', 'Rộng', 'Cao', 'Nặng'], correctIndex: 0, hint: 'Con voi to, con kiến ...!', explanation: 'Trái nghĩa với "to" là "nhỏ"!' },
  { prompt: 'Từ nào TRÁI NGHĨA với từ "nhanh"?', speechText: 'Từ nào trái nghĩa với từ nhanh?', options: ['Chậm', 'Mạnh', 'Vui', 'Gần'], correctIndex: 0, hint: 'Thỏ chạy nhanh, rùa bò ...!', explanation: 'Trái nghĩa với "nhanh" là "chậm"!' },
  { prompt: 'Từ nào TRÁI NGHĨA với từ "sạch sẽ"?', speechText: 'Từ nào trái nghĩa với từ sạch sẽ?', options: ['Bẩn thỉu', 'Thơm tho', 'Gọn gàng', 'Xinh đẹp'], correctIndex: 0, hint: 'Tay rửa xà phòng thì sạch sẽ, nghịch bùn đất thì ...!', explanation: 'Trái nghĩa với "sạch sẽ" là "bẩn thỉu"!' },
  { prompt: 'Từ nào TRÁI NGHĨA với từ "vui vẻ"?', speechText: 'Từ nào trái nghĩa với từ vui vẻ?', options: ['Buồn bã', 'Hạnh phúc', 'Ngoan ngoãn', 'Xinh xắn'], correctIndex: 0, hint: 'Khi cười là vui vẻ, khi khóc là ...!', explanation: 'Trái nghĩa với "vui vẻ" là "buồn bã"!' },
  { prompt: 'Từ nào TRÁI NGHĨA với từ "sáng"?', speechText: 'Từ nào trái nghĩa với từ sáng?', options: ['Tối', 'Trắng', 'Ấm', 'Cao'], correctIndex: 0, hint: 'Ban ngày trời sáng, ban đêm trời ...!', explanation: 'Trái nghĩa với "sáng" là "tối"!' },
  { prompt: 'Từ nào TRÁI NGHĨA với từ "dài"?', speechText: 'Từ nào trái nghĩa với từ dài?', options: ['Ngắn', 'Rộng', 'Dày', 'Xa'], correctIndex: 0, hint: 'Thước dài và bút chì ...!', explanation: 'Trái nghĩa với "dài" là "ngắn"!' },
  { prompt: 'Chọn tiếng có vần "oa":', speechText: 'Chọn tiếng có chứa vần oa nhé!', options: ['Hoa 🌸', 'Hồ 🏞️', 'Hổ 🐯', 'Hạt 💧'], correctIndex: 0, hint: 'Hờ - oa - hoa!', explanation: 'Tiếng "Hoa" chứa vần "oa"!' },
  { prompt: 'Chọn tiếng có vần "ươm":', speechText: 'Chọn tiếng có chứa vần ươm nhé!', options: ['Bướm 🦋', 'Bóng 🎈', 'Bánh 🎂', 'Bút ✏️'], correctIndex: 0, hint: 'Bờ - ươm - bươm - sắc - bướm!', explanation: 'Tiếng "Bướm" chứa vần "ươm"!' },
  { prompt: 'Chọn tiếng có vần "ông":', speechText: 'Chọn tiếng có chứa vần ông nhé!', options: ['Bông 🌸', 'Bàn 🪑', 'Bát 🍚', 'Bơ 🥑'], correctIndex: 0, hint: 'Bờ - ông - bông!', explanation: 'Tiếng "Bông" chứa vần "ông"!' },
  { prompt: 'Chọn tiếng có vần "ao":', speechText: 'Chọn tiếng có chứa vần ao nhé!', options: ['Sao ⭐', 'Sen 🪷', 'Sữa 🥛', 'Sóc 🐿️'], correctIndex: 0, hint: 'Sờ - ao - sao!', explanation: 'Tiếng "Sao" chứa vần "ao"!' },
  { prompt: 'Chọn tiếng có vần "âu":', speechText: 'Chọn tiếng có chứa vần âu nhé!', options: ['Gấu 🐻', 'Gà 🐔', 'Ghế 🪑', 'Gương 🪞'], correctIndex: 0, hint: 'Gờ - âu - gâu - sắc - gấu!', explanation: 'Tiếng "Gấu" chứa vần "âu"!' },
  { prompt: 'Chọn tiếng có vần "uôi":', speechText: 'Chọn tiếng có chứa vần uôi nhé!', options: ['Chuối 🍌', 'Chó 🐶', 'Chim 🐦', 'Chanh 🍋'], correctIndex: 0, hint: 'Chờ - uôi - chuôi - sắc - chuối!', explanation: 'Tiếng "Chuối" chứa vần "uôi"!' },
  { prompt: 'Chọn tiếng có vần "ay":', speechText: 'Chọn tiếng có chứa vần ay nhé!', options: ['Bay 🎈', 'Bò 🐮', 'Bánh 🎂', 'Bút ✏️'], correctIndex: 0, hint: 'Bờ - ay - bay!', explanation: 'Tiếng "Bay" chứa vần "ay"!' },
  { prompt: 'Chọn tiếng có vần "im":', speechText: 'Chọn tiếng có chứa vần im nhé!', options: ['Chim 🐦', 'Chanh 🍋', 'Chua 🍅', 'Cháu 👧'], correctIndex: 0, hint: 'Chờ - im - chim!', explanation: 'Tiếng "Chim" chứa vần "im"!' },
  { prompt: 'Đọc câu: "Con mèo nằm phơi nắng trên thềm nhà." Con mèo đang làm gì?', speechText: 'Con mèo nằm phơi nắng trên thềm nhà. Hỏi con mèo đang làm gì?', visualEmojis: ['🐱', '☀️'], options: ['Nằm phơi nắng', 'Đi bắt cá', 'Leo cây cau', 'Đi học'], correctIndex: 0, hint: 'Đọc kỹ phần hành động của chú mèo nhé!', explanation: 'Con mèo đang nằm phơi nắng trên thềm nhà!' },
  { prompt: 'Đọc câu: "Em bé rất thích ăn kem dâu và bánh ngọt." Em bé thích ăn gì?', speechText: 'Em bé rất thích ăn kem dâu và bánh ngọt. Hỏi em bé thích ăn gì?', visualEmojis: ['🍦', '🧁'], options: ['Kem dâu và bánh ngọt', 'Củ hành và ớt cay', 'Lá cây', 'Cơm cháy'], correctIndex: 0, hint: 'Hai món ngọt mát trong câu!', explanation: 'Em bé thích ăn kem dâu và bánh ngọt!' },
];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 540+ unique Trạng Nguyên Tiếng Việt Lớp 1 questions!
 */
export function getGirlVietnameseBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. Picture -> Word (132 unique questions)
  for (const w of VI_GRADE1_VOCAB) {
    const sameCat = VI_GRADE1_VOCAB.filter((x) => x.full !== w.full && x.category === w.category);
    const distractors = shuffle(sameCat).slice(0, 3).map((d) => d.full);
    bank.push({
      id: `gv-pic-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: 'Hình bên dưới gọi tên là gì nhỉ?',
      speechText: 'Con nhìn hình và chọn tên gọi đúng nhé!',
      visualEmojis: [w.emoji],
      options: [w.full, ...distractors],
      correctIndex: 0,
      hint: `Đây thuộc nhóm ${w.category} rất quen thuộc với bé!`,
      explanation: `Đúng rồi! Hình này là "${w.full}".`,
    });
  }

  // 2. Tone mark identification (132 unique questions)
  const ALL_TONES = ['Dấu sắc', 'Dấu huyền', 'Dấu hỏi', 'Dấu ngã', 'Dấu nặng', 'Thanh ngang (không dấu)'];
  for (const w of VI_GRADE1_VOCAB) {
    const tone = detectVietnameseTone(w.keySyllable);
    const others = shuffle(ALL_TONES.filter((t) => t !== tone)).slice(0, 3);
    bank.push({
      id: `gv-tone-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: `Tiếng "${w.keySyllable}" (trong "${w.full}") có dấu thanh gì?`,
      speechText: `Tiếng ${w.keySyllable} có dấu thanh gì nhỉ?`,
      visualEmojis: [w.emoji],
      options: [tone, ...others],
      correctIndex: 0,
      hint: `Nhìn kỹ trên hoặc dưới nguyên âm của tiếng "${w.keySyllable}" nhé!`,
      explanation: `Tiếng "${w.keySyllable}" mang ${tone}!`,
    });
  }

  // 3. Missing initial letter / consonant (125+ unique questions)
  for (const w of VI_GRADE1_VOCAB) {
    if (!w.missingStart) continue;
    bank.push({
      id: `gv-miss-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: `Điền chữ cái còn thiếu: "${w.missingStart.masked}"`,
      speechText: `Điền chữ cái còn thiếu vào từ ${w.full}`,
      visualEmojis: [w.emoji],
      options: [w.missingStart.answer, ...w.missingStart.distractors],
      correctIndex: 0,
      hint: w.missingStart.rule,
      explanation: `Điền "${w.missingStart.answer}" ta được từ đúng là "${w.full}"!`,
    });
  }

  // 4. Correct Spelling Choice (132 unique questions)
  for (const w of VI_GRADE1_VOCAB) {
    bank.push({
      id: `gv-spell-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: `Chọn từ viết ĐÚNG chính tả cho hình này:`,
      speechText: `Chọn từ viết đúng chính tả cho ${w.full} nhé!`,
      visualEmojis: [w.emoji],
      options: [w.full, ...w.typoDistractors],
      correctIndex: 0,
      hint: `Đọc chậm từng tiếng và kiểm tra âm đầu, vần và dấu thanh của "${w.full}"!`,
      explanation: `Cách viết đúng chính tả là "${w.full}"!`,
    });
  }

  // 5. Curated Trạng Nguyên riddles, rhymes, opposites & reading (40 questions)
  for (const item of TRANG_NGUYEN_GIRL_EXTRA) {
    bank.push({
      ...item,
      id: `gv-tn-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
    });
  }

  cachedBank = bank;
  return bank;
}
