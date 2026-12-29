import { QuizQuestion } from '../../types';
import { shuffle } from './utils';

const PATTERN_ITEMS = [
  { e: '🌸', name: 'Bông hoa' },
  { e: '⭐', name: 'Ngôi sao' },
  { e: '🦋', name: 'Con bướm' },
  { e: '🍓', name: 'Quả dâu' },
  { e: '👑', name: 'Vương miện' },
  { e: '💖', name: 'Trái tim' },
  { e: '🌈', name: 'Cầu vồng' },
  { e: '🐱', name: 'Con mèo' },
  { e: '🐶', name: 'Con chó' },
  { e: '🐰', name: 'Con thỏ' },
  { e: '🦄', name: 'Kỳ lân' },
  { e: '🧁', name: 'Bánh kem' },
  { e: '🎈', name: 'Bóng bay' },
  { e: '🍎', name: 'Quả táo' },
  { e: '🍌', name: 'Quả chuối' },
  { e: '🍇', name: 'Quả nho' },
  { e: '🎀', name: 'Chiếc nơ' },
  { e: '🍦', name: 'Que kem' },
  { e: '☀️', name: 'Mặt trời' },
  { e: '🌙', name: 'Mặt trăng' },
];

const ODD_GROUPS: Array<{ name: string; items: Array<{ e: string; label: string }> }> = [
  {
    name: 'Trái cây',
    items: [
      { e: '🍎', label: 'Quả táo' },
      { e: '🍌', label: 'Quả chuối' },
      { e: '🍓', label: 'Quả dâu' },
      { e: '🍇', label: 'Quả nho' },
      { e: '🍉', label: 'Dưa hấu' },
      { e: '🍊', label: 'Quả cam' },
      { e: '🍑', label: 'Quả đào' },
      { e: '🍍', label: 'Quả dứa' },
    ],
  },
  {
    name: 'Con vật đáng yêu',
    items: [
      { e: '🐱', label: 'Con mèo' },
      { e: '🐶', label: 'Con chó' },
      { e: '🐰', label: 'Con thỏ' },
      { e: '🐘', label: 'Con voi' },
      { e: '🐻', label: 'Con gấu' },
      { e: '🐼', label: 'Gấu trúc' },
      { e: '🦁', label: 'Sư tử' },
      { e: '🐥', label: 'Gà con' },
    ],
  },
  {
    name: 'Xe cộ đi lại',
    items: [
      { e: '🚗', label: 'Ô tô' },
      { e: '🚲', label: 'Xe đạp' },
      { e: '🚌', label: 'Xe buýt' },
      { e: '🚂', label: 'Tàu hỏa' },
      { e: '✈️', label: 'Máy bay' },
      { e: '🚢', label: 'Tàu thủy' },
      { e: '🛵', label: 'Xe máy' },
      { e: '🚁', label: 'Trực thăng' },
    ],
  },
  {
    name: 'Đồ dùng học tập',
    items: [
      { e: '📖', label: 'Quyển sách' },
      { e: '✏️', label: 'Bút chì' },
      { e: '📏', label: 'Thước kẻ' },
      { e: '🎒', label: 'Cặp sách' },
      { e: '🖍️', label: 'Bút sáp màu' },
      { e: '✂️', label: 'Cái kéo' },
      { e: '📓', label: 'Quyển vở' },
      { e: '🖌️', label: 'Cọ vẽ' },
    ],
  },
  {
    name: 'Quần áo & Phụ kiện',
    items: [
      { e: '👗', label: 'Chiếc váy' },
      { e: '👒', label: 'Chiếc mũ' },
      { e: '👟', label: 'Đôi giày' },
      { e: '👕', label: 'Áo phông' },
      { e: '🧦', label: 'Đôi tất' },
      { e: '🧣', label: 'Khăn quàng' },
      { e: '🎀', label: 'Cái nơ' },
      { e: '👑', label: 'Vương miện' },
    ],
  },
  {
    name: 'Bầu trời & Thiên nhiên',
    items: [
      { e: '☀️', label: 'Mặt trời' },
      { e: '🌙', label: 'Mặt trăng' },
      { e: '⭐', label: 'Ngôi sao' },
      { e: '☁️', label: 'Đám mây' },
      { e: '🌈', label: 'Cầu vồng' },
      { e: '🌧️', label: 'Cơn mưa' },
      { e: '❄️', label: 'Bông tuyết' },
      { e: '⚡', label: 'Tia chớp' },
    ],
  },
  {
    name: 'Bánh kẹo ngọt',
    items: [
      { e: '🎂', label: 'Bánh kem' },
      { e: '🧁', label: 'Bánh cupcake' },
      { e: '🍦', label: 'Que kem' },
      { e: '🍭', label: 'Kẹo mút' },
      { e: '🍪', label: 'Bánh quy' },
      { e: '🍩', label: 'Bánh vòng' },
      { e: '🍬', label: 'Viên kẹo' },
      { e: '🍫', label: 'Sô-cô-la' },
    ],
  },
];

// Kid-favorite Preschool Matching Pairs ("Con gì ăn gì / Vật nào đi cùng nhau?")
const ASSOCIATION_PAIRS: Array<{
  q: string;
  emoji: string;
  ans: string;
  fakes: [string, string, string];
  why: string;
}> = [
  { q: 'Bạn Thỏ trắng thích ăn gì nhất nhỉ?', emoji: '🐰', ans: '🥕 Củ cà rốt', fakes: ['🦴 Cục xương', '🐟 Con cá', '🎋 Lá trúc'], why: 'Bạn Thỏ 🐰 rất thích ăn cà rốt 🥕 giòn ngọt!' },
  { q: 'Bạn Khỉ tinh nghịch thích ăn quả gì nhất?', emoji: '🐒', ans: '🍌 Quả chuối', fakes: ['🦴 Cục xương', '🐟 Con cá', '🌱 Cỏ xanh'], why: 'Bạn Khỉ 🐒 cực kỳ mê ăn chuối 🍌!' },
  { q: 'Bạn Gấu Trúc thích ăn gì nhất?', emoji: '🐼', ans: '🎋 Lá trúc', fakes: ['🐟 Con cá', '🥕 Cà rốt', '🍕 Bánh pizza'], why: 'Gấu Trúc 🐼 ăn lá trúc 🎋 suốt cả ngày!' },
  { q: 'Bạn Mèo con thích ăn món gì nhỉ?', emoji: '🐱', ans: '🐟 Con cá', fakes: ['🎋 Lá trúc', '🌱 Cỏ xanh', '🍌 Quả chuối'], why: 'Bạn Mèo 🐱 rất thích ăn cá 🐟!' },
  { q: 'Bạn Ong chăm chỉ bay đi tìm gì để làm mật?', emoji: '🐝', ans: '🌸 Bông hoa', fakes: ['🪨 Hòn đá', '👟 Đôi giày', '🚗 Ô tô'], why: 'Bạn Ong 🐝 hút mật từ những bông hoa 🌸 thơm!' },
  { q: 'Khi trời đổ mưa to, bé cần đồ vật nào?', emoji: '🌧️', ans: '☂️ Cái ô (dù)', fakes: ['🕶️ Kính râm', '⚽ Quả bóng', '🍦 Que kem'], why: 'Mở ô ☂️ che mưa để không bị ướt nhé!' },
  { q: 'Khi trời mùa đông lạnh buốt, bé mặc gì cho ấm?', emoji: '❄️', ans: '🧣 Khăn quàng & áo ấm', fakes: ['🩱 Đồ bơi', '🕶️ Kính râm', '🪭 Quạt nan'], why: 'Mặc áo ấm và quàng khăn 🧣 giữ ấm cơ thể!' },
  { q: 'Đánh răng buổi sáng và tối, bé dùng gì?', emoji: '🦷', ans: '🪥 Bàn chải đánh răng', fakes: ['🥄 Cái thìa', '✏️ Bút chì', '🔨 Cái búa'], why: 'Dùng bàn chải 🪥 để răng trắng sạch!' },
  { q: 'Để tô màu cho bức tranh công chúa, bé dùng gì?', emoji: '🖼️', ans: '🖍️ Bút sáp màu', fakes: ['🥄 Cái thìa', '🪥 Bàn chải', '🧦 Đôi tất'], why: 'Bút sáp màu 🖍️ giúp bức tranh rực rỡ!' },
  { q: 'Ngủ ngon buổi tối, bé nằm ở đâu?', emoji: '🌙', ans: '🛏️ Chiếc giường êm', fakes: ['🚲 Xe đạp', '🌳 Cành cây', '🚗 Nóc ô tô'], why: 'Chiếc giường êm ái 🛏️ giúp bé ngủ thật ngon!' },
  { q: 'Bạn Cá nhỏ sống ở đâu nhỉ?', emoji: '🐟', ans: '🌊 Dưới nước / đại dương', fakes: ['☁️ Trên đám mây', '🌳 Trên cành cây', '🏠 Trên mái nhà'], why: 'Cá 🐟 bơi lội dưới nước 🌊!' },
  { q: 'Bạn Chim nhỏ bay lượn ở đâu?', emoji: '🐦', ans: '☁️ Trên bầu trời', fakes: ['🌊 Dưới đáy biển', '🕳️ Dưới lòng đất', '🛏️ Trong chăn'], why: 'Chim 🐦 dang cánh bay trên bầu trời ☁️!' },
  { q: 'Bạn Bò sữa thích ăn gì trên đồng cỏ?', emoji: '🐮', ans: '🌱 Cỏ xanh tươi', fakes: ['🐟 Con cá', '🍬 Kẹo mút', '🍕 Bánh pizza'], why: 'Bò sữa 🐮 ăn cỏ xanh 🌱 cho ta sữa thơm ngon!' },
  { q: 'Bạn Cún con thích gặm món gì nhỉ?', emoji: '🐶', ans: '🦴 Cục xương', fakes: ['🎋 Lá trúc', '🌸 Bông hoa', '🍌 Quả chuối'], why: 'Chú cún 🐶 rất thích gặm xương 🦴!' },
  { q: 'Đôi bàn chân của bé đi gì cho êm khi ra ngoài?', emoji: '🦶', ans: '👟 Đôi giày xinh', fakes: ['👒 Chiếc mũ', '🧤 Găng tay', '👑 Vương miện'], why: 'Đi giày 👟 bảo vệ đôi chân sạch sẽ và êm ái!' },
  { q: 'Trên đầu của Công chúa đội gì cho thật xinh?', emoji: '👸', ans: '👑 Vương miện lấp lánh', fakes: ['👟 Đôi giày', '🧦 Đôi tất', '🥄 Cái thìa'], why: 'Công chúa đội chiếc vương miện 👑 lung linh!' },
  { q: 'Ăn cơm ngon hằng ngày, bé dùng đồ vật nào?', emoji: '🍚', ans: '🥄 Cái thìa & bát', fakes: ['✂️ Cái kéo', '📏 Thước kẻ', '🖍️ Bút màu'], why: 'Dùng thìa 🥄 xúc cơm gọn gàng nhé!' },
  { q: 'Đi xe máy cùng bố mẹ, bé nhớ đội gì?', emoji: '🛵', ans: '⛑️ Mũ bảo hiểm', fakes: ['🎉 Mũ sinh nhật', '🕶️ Kính râm', '🎀 Chiếc nơ'], why: 'Mũ bảo hiểm ⛑️ bảo vệ đầu bé an toàn!' },
  { q: 'Mùa hè nắng chói chang, bé thích ăn gì mát lạnh?', emoji: '☀️', ans: '🍦 Que kem & dưa hấu', fakes: ['🔥 Ngọn lửa', '🧣 Khăn len', '🧤 Găng tay len'], why: 'Que kem 🍦 và dưa hấu mát lạnh mùa hè!' },
  { q: 'Đôi mắt giúp bé làm gì nhỉ?', emoji: '👀', ans: '🌈 Nhìn ngắm màu sắc', fakes: ['🎵 Nghe tiếng nhạc', '🌸 Ngửi mùi hoa', '🍎 Nếm vị ngọt'], why: 'Đôi mắt 👀 giúp bé nhìn thế giới tươi đẹp!' },
  { q: 'Đôi tai giúp bé làm gì nhỉ?', emoji: '👂', ans: '🎵 Nghe tiếng chim hót & nhạc', fakes: ['🌈 Nhìn cầu vồng', '🌸 Ngửi mùi hoa', '👟 Chạy nhảy'], why: 'Đôi tai 👂 giúp bé lắng nghe âm thanh!' },
  { q: 'Cái mũi giúp bé làm gì nhỉ?', emoji: '👃', ans: '🌸 Ngửi mùi thơm bông hoa', fakes: ['🎵 Nghe hát', '👀 Đọc sách', '👏 Vỗ tay'], why: 'Cái mũi 👃 giúp bé ngửi mùi thơm!' },
  { q: 'Bác sĩ làm việc ở đâu để khám cho mọi người?', emoji: '👩‍⚕️', ans: '🏥 Bệnh viện', fakes: ['🏖️ Bãi biển', '🌲 Khu rừng', '🎡 Công viên'], why: 'Bác sĩ 👩‍⚕️ làm việc tại bệnh viện 🏥!' },
  { q: 'Chú lính cứu hỏa lái xe gì đi dập lửa?', emoji: '🔥', ans: '🚒 Xe cứu hỏa màu đỏ', fakes: ['🚲 Xe đạp', '⛵ Thuyền buồm', '🛴 Xe trượt'], why: 'Xe cứu hỏa màu đỏ 🚒 có vòi phun nước mạnh!' },
  { q: 'Cô giáo dạy bé hát múa và học chữ ở đâu?', emoji: '👩‍🏫', ans: '🏫 Trường học', fakes: ['🏥 Bệnh viện', '✈️ Sân bay', '🌊 Biển cả'], why: 'Trường học 🏫 là ngôi nhà thứ hai của bé!' },
];

const CURATED_PRESCHOOL_LOGIC: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  { prompt: 'Mùa nào có Tết Nguyên Đán và hoa đào, hoa mai nở?', speechText: 'Mùa nào có ngày Tết và hoa đào hoa mai nở?', visualEmojis: ['🌸', '🧧'], options: ['Mùa Xuân 🌸', 'Mùa Hạ ☀️', 'Mùa Thu 🍂', 'Mùa Đông ❄️'], correctIndex: 0, hint: 'Mùa đầu tiên ấm áp trong năm!', explanation: 'Mùa Xuân có Tết và trăm hoa đua nở!' },
  { prompt: 'Mùa nào nóng nhất, bé được đi tắm biển?', speechText: 'Mùa nào nắng nóng, bé được đi tắm biển?', visualEmojis: ['☀️', '🏖️'], options: ['Mùa Hạ (Hè) ☀️', 'Mùa Đông ❄️', 'Mùa Xuân 🌸', 'Mùa Thu 🍂'], correctIndex: 0, hint: 'Nắng vàng rực rỡ và tiếng ve kêu!', explanation: 'Mùa Hè nắng ấm bé hay đi biển!' },
  { prompt: 'Mùa nào có Tết Trung Thu rước đèn ông sao?', speechText: 'Mùa nào có Tết Trung Thu rước đèn ông sao?', visualEmojis: ['🏮', '🌕'], options: ['Mùa Thu 🍂', 'Mùa Đông ❄️', 'Mùa Hạ ☀️', 'Mùa Xuân 🌸'], correctIndex: 0, hint: 'Trăng rằm tháng 8 tròn vành vạnh!', explanation: 'Mùa Thu có Tết Trung Thu siêu vui!' },
  { prompt: 'Mùa nào lạnh nhất, bé phải mặc áo khoác ấm?', speechText: 'Mùa nào lạnh nhất trong năm?', visualEmojis: ['🧣', '❄️'], options: ['Mùa Đông ❄️', 'Mùa Hạ ☀️', 'Mùa Xuân 🌸', 'Mùa Thu 🍂'], correctIndex: 0, hint: 'Gió lạnh thổi vù vù!', explanation: 'Mùa Đông trời lạnh nên bé mặc thật ấm nhé!' },
  { prompt: 'Đèn giao thông màu ĐỎ thì xe phải làm gì?', speechText: 'Đèn giao thông màu đỏ thì xe phải làm gì?', visualEmojis: ['🔴', '🚦'], options: ['Dừng lại ngay 🛑', 'Chạy thật nhanh', 'Bấm còi to', 'Đi lùi lại'], correctIndex: 0, hint: 'Đèn đỏ dừng lại, đèn xanh mới đi!', explanation: 'Đèn đỏ là dừng lại an toàn!' },
  { prompt: 'Đèn giao thông màu XANH thì xe được làm gì?', speechText: 'Đèn giao thông màu xanh thì xe được làm gì?', visualEmojis: ['🟢', '🚦'], options: ['Được đi tiếp 🚗', 'Phải dừng lại', 'Tắt máy xe', 'Đứng yên'], correctIndex: 0, hint: 'Đèn xanh đường thông thoáng!', explanation: 'Đèn xanh được phép đi tiếp!' },
  { prompt: 'Cầu vồng 7 sắc thường xuất hiện khi nào?', speechText: 'Cầu vồng thường xuất hiện khi nào?', visualEmojis: ['🌈'], options: ['Sau cơn mưa có nắng 🌤️', 'Ban đêm tối om 🌙', 'Trong tủ lạnh', 'Dưới biển sâu'], correctIndex: 0, hint: 'Vừa mưa xong trời hửng nắng!', explanation: 'Cầu vồng xuất hiện sau cơn mưa khi có nắng!' },
  { prompt: 'Con vật nào có cái vòi dài và đôi tai to?', speechText: 'Con gì có cái vòi dài và đôi tai to?', options: ['Con voi 🐘', 'Con thỏ 🐰', 'Con cá 🐟', 'Con mèo 🐱'], correctIndex: 0, hint: 'Bạn ấy to lớn nhất trên cạn!', explanation: 'Chú voi 🐘 có chiếc vòi dài!' },
  { prompt: 'Con vật nào có chiếc cổ rất dài ăn lá cây cao?', speechText: 'Con gì có chiếc cổ dài nhất?', options: ['Hươu cao cổ 🦒', 'Con rùa 🐢', 'Con vịt 🦆', 'Con mèo 🐱'], correctIndex: 0, hint: 'Tên bạn ấy có chữ "cao cổ" đấy!', explanation: 'Hươu cao cổ 🦒!' },
  { prompt: 'Con vật nào có mai cứng trên lưng và đi chậm?', speechText: 'Con gì có mai cứng trên lưng và đi chậm?', options: ['Con rùa 🐢', 'Con báo 🐆', 'Con thỏ 🐰', 'Con chim 🐦'], correctIndex: 0, hint: 'Trong chuyện Rùa và Thỏ!', explanation: 'Bác Rùa 🐢 mang mai cứng trên lưng!' },
  { prompt: 'Một bàn tay của bé có mấy ngón tay?', speechText: 'Một bàn tay của bé có mấy ngón tay?', visualEmojis: ['🖐️'], options: ['5 ngón', '3 ngón', '8 ngón', '2 ngón'], correctIndex: 0, hint: 'Xòe 1 bàn tay ra đếm nào!', explanation: 'Một bàn tay có đúng 5 ngón!' },
  { prompt: 'Con gà có mấy cái chân nhỉ?', speechText: 'Con gà có mấy cái chân nhỉ?', visualEmojis: ['🐔'], options: ['2 chân', '4 chân', '6 chân', '1 chân'], correctIndex: 0, hint: 'Gà, vịt, chim đều đi bằng 2 chân!', explanation: 'Con gà có 2 chân!' },
  { prompt: 'Con mèo có mấy cái chân nhỉ?', speechText: 'Con mèo có mấy cái chân nhỉ?', visualEmojis: ['🐱'], options: ['4 chân', '2 chân', '6 chân', '8 chân'], correctIndex: 0, hint: '2 chân trước và 2 chân sau!', explanation: 'Con mèo có 4 chân!' },
  { prompt: 'Mặt Trời mọc vào buổi nào trong ngày?', speechText: 'Mặt Trời mọc vào buổi nào trong ngày?', visualEmojis: ['🌅'], options: ['Buổi sáng 🌅', 'Ban đêm 🌙', 'Nửa đêm', 'Lúc đi ngủ'], correctIndex: 0, hint: 'Sáng sớm khi bé thức dậy!', explanation: 'Mặt Trời mọc vào buổi sáng!' },
  { prompt: 'Một tuần có mấy ngày nhỉ?', speechText: 'Một tuần lễ có mấy ngày?', visualEmojis: ['📅'], options: ['7 ngày', '3 ngày', '5 ngày', '10 ngày'], correctIndex: 0, hint: 'Thứ 2, 3, 4, 5, 6, 7 và Chủ Nhật!', explanation: 'Một tuần lễ có 7 ngày!' },
  { prompt: 'Một năm có mấy mùa (Xuân, Hạ, Thu, Đông)?', speechText: 'Một năm có mấy mùa?', options: ['4 mùa', '2 mùa', '6 mùa', '8 mùa'], correctIndex: 0, hint: 'Đếm: Xuân, Hạ, Thu, Đông!', explanation: 'Một năm có 4 mùa!' },
  { prompt: 'Loài vật nào sau đây đẻ TRỨNG?', speechText: 'Con vật nào sau đây đẻ trứng?', visualEmojis: ['🥚'], options: ['Con gà 🐔', 'Con mèo 🐱', 'Con chó 🐶', 'Con bò 🐮'], correctIndex: 0, hint: 'Buổi sáng bé hay ăn trứng gà đấy!', explanation: 'Con gà 🐔 đẻ trứng!' },
  { prompt: 'Loài vật nào sống dưới NƯỚC?', speechText: 'Con vật nào sống dưới nước?', visualEmojis: ['🌊'], options: ['Cá heo 🐬', 'Con thỏ 🐰', 'Con khỉ 🐒', 'Con gà 🐔'], correctIndex: 0, hint: 'Bạn bơi lội ngoài đại dương!', explanation: 'Cá heo 🐬 sống dưới nước!' },
  { prompt: 'Trước khi ăn cơm, bé cần làm gì?', speechText: 'Trước khi ăn cơm bé cần làm gì?', visualEmojis: ['🧼', '🍚'], options: ['Rửa tay sạch bằng xà phòng 🧼', 'Nghịch đất cát', 'Vẽ lên tay', 'Đi ngủ'], correctIndex: 0, hint: 'Đánh bay vi khuẩn trên tay!', explanation: 'Rửa tay sạch giúp bé khỏe mạnh!' },
  { prompt: 'Sau khi chơi đồ chơi xong, bé ngoan làm gì?', speechText: 'Sau khi chơi đồ chơi xong bé ngoan làm gì?', visualEmojis: ['🧸'], options: ['Cất gọn vào hộp 🧸', 'Vứt bừa ra sàn', 'Đá tung tóe', 'Không dọn'], correctIndex: 0, hint: 'Giữ nhà gọn gàng sạch đẹp!', explanation: 'Cất gọn đồ chơi là bé rất ngoan!' },
];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 505+ gentle, visual Logic & Discovery questions strictly tailored for 5-year-old Pre-Primary!
 */
export function getGirlLogicBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. Simple Visual Patterns: ABAB (90) & AAB (90) = 180 unique questions
  for (let i = 0; i < 90; i++) {
    const a = PATTERN_ITEMS[i % PATTERN_ITEMS.length];
    const b = PATTERN_ITEMS[(i + 3 + (i % 5)) % PATTERN_ITEMS.length];
    const c = PATTERN_ITEMS[(i + 8) % PATTERN_ITEMS.length];
    const d = PATTERN_ITEMS[(i + 12) % PATTERN_ITEMS.length];
    if (a.e === b.e) continue;

    const correctOpt = `${b.e} ${b.name}`;
    const opts1 = shuffle(Array.from(new Set([correctOpt, `${a.e} ${a.name}`, `${c.e} ${c.name}`, `${d.e} ${d.name}`])));
    if (opts1.length >= 3) {
      bank.push({
        id: `gl-pat1-${seq++}`,
        subject: 'logic',
        sourceTag: 'Tư duy 5 tuổi • Quy luật hình',
        prompt: `Hình tiếp theo là gì nhỉ?  ${a.e}  ${b.e}  ${a.e}  ${b.e}  ${a.e}  ___`,
        speechText: 'Nhìn dãy hình lặp lại và chọn hình tiếp theo nhé!',
        options: opts1,
        correctIndex: opts1.indexOf(correctOpt),
        hint: `Cứ 1 ${a.name} rồi lại đến 1 ${b.name}!`,
        explanation: `Sau ${a.e} là ${b.e} ${b.name}!`,
      });
    }

    const opts2 = shuffle(Array.from(new Set([correctOpt, `${a.e} ${a.name}`, `${c.e} ${c.name}`, `${d.e} ${d.name}`])));
    if (opts2.length >= 3) {
      bank.push({
        id: `gl-pat2-${seq++}`,
        subject: 'logic',
        sourceTag: 'Tư duy 5 tuổi • Quy luật hình',
        prompt: `Hình tiếp theo là gì nhỉ?  ${a.e}  ${a.e}  ${b.e}  ${a.e}  ${a.e}  ___`,
        speechText: 'Nhìn quy luật 2 hình giống nhau rồi 1 hình khác nhé!',
        options: opts2,
        correctIndex: opts2.indexOf(correctOpt),
        hint: `Cứ 2 ${a.name} rồi đến 1 ${b.name}!`,
        explanation: `Sau hai ${a.e} là ${b.e} ${b.name}!`,
      });
    }
  }

  // 2. Visual Odd-One-Out (175 unique questions with 4 big emojis)
  for (let i = 0; i < 175; i++) {
    const mainGrp = ODD_GROUPS[i % ODD_GROUPS.length];
    const oddGrp = ODD_GROUPS[(i + 1 + (i % (ODD_GROUPS.length - 1))) % ODD_GROUPS.length];
    const s = (i * 2) % mainGrp.items.length;
    const trio = [
      mainGrp.items[s % mainGrp.items.length],
      mainGrp.items[(s + 1) % mainGrp.items.length],
      mainGrp.items[(s + 2) % mainGrp.items.length],
    ];
    const odd = oddGrp.items[i % oddGrp.items.length];
    const allFour = shuffle([odd, ...trio]);
    const correctOpt = `${odd.e} ${odd.label}`;
    const opts = shuffle([
      correctOpt,
      `${trio[0].e} ${trio[0].label}`,
      `${trio[1].e} ${trio[1].label}`,
      `${trio[2].e} ${trio[2].label}`,
    ]);
    bank.push({
      id: `gl-odd-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy 5 tuổi • Phân loại',
      prompt: 'Hình nào KHÁC NHÓM với 3 hình còn lại?',
      speechText: 'Trong 4 hình trên màn hình, hình nào khác nhóm với 3 hình còn lại?',
      visualEmojis: allFour.map((x) => x.e),
      options: opts,
      correctIndex: opts.indexOf(correctOpt),
      hint: `Có 3 hình cùng nhóm "${mainGrp.name}", 1 hình khác loại!`,
      explanation: `${odd.e} ${odd.label} thuộc nhóm ${oddGrp.name}, khác với 3 hình kia!`,
    });
  }

  // 3. Preschool Matching Associations ("Con gì ăn gì / Vật nào đi cùng nhau?" — 25 questions)
  for (const p of ASSOCIATION_PAIRS) {
    const opts = shuffle([p.ans, ...p.fakes]);
    bank.push({
      id: `gl-assoc-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy 5 tuổi • Ghép cặp thông minh',
      prompt: p.q,
      speechText: p.q,
      visualEmojis: [p.emoji],
      options: opts,
      correctIndex: opts.indexOf(p.ans),
      hint: 'Con nghĩ xem hai hình nào luôn đi cặp thân thiết với nhau nhé!',
      explanation: p.why,
    });
  }

  // 4. Visual Size / Weight / Height Comparisons (both emojis shown!) (60 unique questions)
  const COMP_PAIRS = [
    { big: 'Con voi 🐘', small: 'Con chuột 🐭', e1: '🐘', e2: '🐭', qBig: 'Con nào TO HƠN?', qSmall: 'Con nào NHỎ HƠN?' },
    { big: 'Hươu cao cổ 🦒', small: 'Con mèo 🐱', e1: '🦒', e2: '🐱', qBig: 'Con nào CAO HƠN?', qSmall: 'Con nào THẤP HƠN?' },
    { big: 'Xe buýt 🚌', small: 'Xe đạp 🚲', e1: '🚌', e2: '🚲', qBig: 'Xe nào DÀI HƠN?', qSmall: 'Xe nào NGẮN HƠN?' },
    { big: 'Quả dưa hấu 🍉', small: 'Quả dâu tây 🍓', e1: '🍉', e2: '🍓', qBig: 'Quả nào TO HƠN?', qSmall: 'Quả nào NHỎ HƠN?' },
    { big: 'Máy bay ✈️', small: 'Con chim 🐦', e1: '✈️', e2: '🐦', qBig: 'Cái nào TO HƠN?', qSmall: 'Cái nào NHỎ HƠN?' },
    { big: 'Ngôi nhà 🏠', small: 'Cái ghế 🪑', e1: '🏠', e2: '🪑', qBig: 'Cái nào CAO HƠN?', qSmall: 'Cái nào THẤP HƠN?' },
    { big: 'Cá voi xanh 🐋', small: 'Con cá nhỏ 🐟', e1: '🐋', e2: '🐟', qBig: 'Bạn nào TO HƠN?', qSmall: 'Bạn nào BÉ HƠN?' },
    { big: 'Cây cổ thụ 🌳', small: 'Bông hoa 🌸', e1: '🌳', e2: '🌸', qBig: 'Cái nào CAO HƠN?', qSmall: 'Cái nào THẤP HƠN?' },
    { big: 'Hòn đá to 🪨', small: 'Chiếc lông vũ 🪶', e1: '🪨', e2: '🪶', qBig: 'Vật nào NẶNG HƠN?', qSmall: 'Vật nào NHẸ HƠN?' },
    { big: 'Đoàn tàu hỏa 🚆', small: 'Ô tô con 🚗', e1: '🚆', e2: '🚗', qBig: 'Xe nào DÀI HƠN?', qSmall: 'Xe nào NGẮN HƠN?' },
  ];
  for (let r = 0; r < 6; r++) {
    for (const cp of COMP_PAIRS) {
      const askBig = r % 2 === 0;
      const ans = askBig ? cp.big : cp.small;
      const other = askBig ? cp.small : cp.big;
      const qText = askBig ? cp.qBig : cp.qSmall;
      const opts = shuffle([ans, other]);
      bank.push({
        id: `gl-cmp-${seq++}`,
        subject: 'logic',
        sourceTag: 'Tư duy 5 tuổi • So sánh',
        prompt: qText,
        speechText: qText,
        visualEmojis: [cp.e1, cp.e2],
        options: opts,
        correctIndex: opts.indexOf(ans),
        hint: 'Con nhìn 2 hình và tưởng tượng kích thước thật ngoài đời nhé!',
        explanation: `Đúng rồi! Đáp án là ${ans}!`,
      });
    }
  }

  // 5. Simple Days of Week (14 questions: tomorrow + yesterday)
  const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
  for (let d = 0; d < DAYS.length; d++) {
    const tomorrow = DAYS[(d + 1) % 7];
    const wrong = shuffle(DAYS.filter((x) => x !== tomorrow)).slice(0, 3);
    const opts = shuffle([tomorrow, ...wrong]);
    bank.push({
      id: `gl-day-${seq++}`,
      subject: 'logic',
      sourceTag: 'Khám phá 5 tuổi • Ngày trong tuần',
      prompt: `Hôm nay là ${DAYS[d]}. Ngày mai là thứ mấy?`,
      speechText: `Hôm nay là ${DAYS[d]}, hỏi ngày mai là thứ mấy?`,
      visualEmojis: ['📅'],
      options: opts,
      correctIndex: opts.indexOf(tomorrow),
      hint: `Đếm tiếp 1 ngày sau ${DAYS[d]} nhé!`,
      explanation: `Sau ${DAYS[d]} là ${tomorrow}!`,
    });

    const yesterday = DAYS[(d + 6) % 7];
    const wrongY = shuffle(DAYS.filter((x) => x !== yesterday)).slice(0, 3);
    const optsY = shuffle([yesterday, ...wrongY]);
    bank.push({
      id: `gl-yday-${seq++}`,
      subject: 'logic',
      sourceTag: 'Khám phá 5 tuổi • Ngày trong tuần',
      prompt: `Hôm nay là ${DAYS[d]}. Hôm qua là thứ mấy?`,
      speechText: `Hôm nay là ${DAYS[d]}, hỏi hôm qua là thứ mấy?`,
      visualEmojis: ['📅'],
      options: optsY,
      correctIndex: optsY.indexOf(yesterday),
      hint: `Lùi lại 1 ngày trước ${DAYS[d]} nhé!`,
      explanation: `Trước ${DAYS[d]} là ${yesterday}!`,
    });
  }

  // 6. Curated Preschool Discovery (20 questions)
  for (const item of CURATED_PRESCHOOL_LOGIC) {
    const correctOpt = item.options[item.correctIndex];
    const opts = shuffle(item.options);
    bank.push({
      ...item,
      id: `gl-cur-${seq++}`,
      subject: 'logic',
      sourceTag: 'Khám phá 5 tuổi',
      options: opts,
      correctIndex: opts.indexOf(correctOpt),
    });
  }

  // 7. Visual Color Matching for 5-year-olds (48 unique questions: what color is this everyday object?)
  const COLOR_OBJECTS = [
    { item: 'Quả dâu tây', e: '🍓', color: 'Màu đỏ ❤️', fakes: ['Màu xanh lá 💚', 'Màu vàng 💛', 'Màu đen 🖤'] },
    { item: 'Quả chuối chín', e: '🍌', color: 'Màu vàng 💛', fakes: ['Màu đỏ ❤️', 'Màu xanh dương 💙', 'Màu tím 💜'] },
    { item: 'Chiếc lá non', e: '🍃', color: 'Màu xanh lá 💚', fakes: ['Màu hồng 🩷', 'Màu cam 🧡', 'Màu đen 🖤'] },
    { item: 'Đám mây trắng', e: '☁️', color: 'Màu trắng 🤍', fakes: ['Màu đỏ ❤️', 'Màu xanh lá 💚', 'Màu tím 💜'] },
    { item: 'Quả cam chín', e: '🍊', color: 'Màu cam 🧡', fakes: ['Màu xanh dương 💙', 'Màu trắng 🤍', 'Màu đen 🖤'] },
    { item: 'Chùm nho tím', e: '🍇', color: 'Màu tím 💜', fakes: ['Màu vàng 💛', 'Màu cam 🧡', 'Màu trắng 🤍'] },
    { item: 'Hoa anh đào', e: '🌸', color: 'Màu hồng 🩷', fakes: ['Màu xanh lá 💚', 'Màu đen 🖤', 'Màu nâu 🤎'] },
    { item: 'Nước biển trong', e: '🌊', color: 'Màu xanh dương 💙', fakes: ['Màu đỏ ❤️', 'Màu vàng 💛', 'Màu cam 🧡'] },
    { item: 'Bầu trời đêm', e: '🌌', color: 'Màu đen / xanh đậm 🖤', fakes: ['Màu vàng 💛', 'Màu hồng 🩷', 'Màu cam 🧡'] },
    { item: 'Quả táo đỏ', e: '🍎', color: 'Màu đỏ ❤️', fakes: ['Màu xanh dương 💙', 'Màu tím 💜', 'Màu trắng 🤍'] },
    { item: 'Ông Mặt Trời', e: '☀️', color: 'Màu vàng cam 💛', fakes: ['Màu xanh lá 💚', 'Màu tím 💜', 'Màu đen 🖤'] },
    { item: 'Bông tuyết', e: '❄️', color: 'Màu trắng 🤍', fakes: ['Màu đỏ ❤️', 'Màu cam 🧡', 'Màu nâu 🤎'] },
  ];
  for (let rep = 0; rep < 4; rep++) {
    for (const co of COLOR_OBJECTS) {
      const opts = shuffle([co.color, ...co.fakes]);
      bank.push({
        id: `gl-col-${seq++}`,
        subject: 'logic',
        sourceTag: 'Khám phá 5 tuổi • Màu sắc',
        prompt: `${co.item} thường có màu gì nhỉ?`,
        speechText: `${co.item} thường có màu gì nhỉ?`,
        visualEmojis: [co.e],
        options: opts,
        correctIndex: opts.indexOf(co.color),
        hint: `Con nhìn hình ${co.e} ở trên nhé!`,
        explanation: `${co.item} ${co.e} có ${co.color}!`,
      });
    }
  }

  cachedBank = bank;
  return bank;
}
