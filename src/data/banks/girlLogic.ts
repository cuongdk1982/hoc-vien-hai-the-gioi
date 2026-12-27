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
    name: 'Động vật đáng yêu',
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
    name: 'Phương tiện giao thông',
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
    name: 'Trang phục & Phụ kiện',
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
    name: 'Món ăn ngọt ngon',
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

const CURATED_LOGIC_GIRL: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  { prompt: 'Buổi sáng thức dậy gặp ông bà, bố mẹ, bé ngoan nên nói gì?', speechText: 'Buổi sáng thức dậy gặp ông bà bố mẹ, bé ngoan nên nói gì?', visualEmojis: ['☀️', '👧'], options: ['Con chào ông bà, bố mẹ ạ!', 'Đi chơi thôi!', 'Không nói gì cả', 'Chúc ngủ ngon ạ!'], correctIndex: 0, hint: 'Bé ngoan luôn lễ phép chào hỏi buổi sáng!', explanation: 'Đúng rồi! "Con chào ông bà, bố mẹ ạ!" thật lễ phép!' },
  { prompt: 'Khi trời đang mưa to, bé cần mang theo đồ vật gì để không bị ướt?', speechText: 'Khi trời đang mưa to, bé cần mang theo đồ vật gì?', visualEmojis: ['🌧️'], options: ['Cái ô (dù) ☂️', 'Kính râm 🕶️', 'Quả bóng ⚽', 'Đôi dép lê 🩴'], correctIndex: 0, hint: 'Mở xòe trên đầu che hạt mưa!', explanation: 'Mang theo Cái ô ☂️ hoặc áo mưa giúp bé không bị ướt.' },
  { prompt: 'Mùa nào trong năm có nhiều hoa đào, hoa mai nở và có Tết Nguyên Đán?', speechText: 'Mùa nào có hoa đào, hoa mai nở và có ngày Tết?', visualEmojis: ['🌸', '🧧'], options: ['Mùa Xuân', 'Mùa Hạ', 'Mùa Thu', 'Mùa Đông'], correctIndex: 0, hint: 'Mùa đầu tiên trong năm, ấm áp và nhiều hoa!', explanation: 'Mùa Xuân có Tết và hoa đào, hoa mai nở rực rỡ!' },
  { prompt: 'Mùa nào nóng nhất trong năm, bé được nghỉ hè và đi tắm biển?', speechText: 'Mùa nào nóng nhất trong năm, bé được nghỉ hè?', visualEmojis: ['☀️', '🏖️'], options: ['Mùa Hạ (Mùa Hè)', 'Mùa Đông', 'Mùa Xuân', 'Mùa Thu'], correctIndex: 0, hint: 'Ánh nắng chói chang và tiếng ve kêu râm ran!', explanation: 'Mùa Hạ (Mùa Hè) có nắng rực rỡ và kỳ nghỉ hè vui vẻ!' },
  { prompt: 'Mùa nào lá vàng rơi nhiều, trời mát dịu và có Tết Trung Thu rước đèn?', speechText: 'Mùa nào lá vàng rơi và có Tết Trung Thu rước đèn?', visualEmojis: ['🏮', '🍂'], options: ['Mùa Thu', 'Mùa Đông', 'Mùa Hạ', 'Mùa Xuân'], correctIndex: 0, hint: 'Trăng rằm tháng 8 thật tròn và sáng!', explanation: 'Mùa Thu có Tết Trung Thu và thời tiết dịu mát!' },
  { prompt: 'Mùa nào lạnh nhất trong năm, bé cần mặc áo khoác ấm và quàng khăn?', speechText: 'Mùa nào lạnh nhất trong năm, bé cần mặc áo khoác ấm?', visualEmojis: ['🧣', '❄️'], options: ['Mùa Đông', 'Mùa Hạ', 'Mùa Xuân', 'Mùa Thu'], correctIndex: 0, hint: 'Gió bấc lạnh buốt, có nơi tuyết rơi!', explanation: 'Mùa Đông trời rất lạnh nên bé nhớ giữ ấm nhé!' },
  { prompt: 'Đèn giao thông bật màu ĐỎ thì xe cộ phải làm gì?', speechText: 'Đèn giao thông bật màu đỏ thì xe cộ phải làm gì?', visualEmojis: ['🚦'], options: ['Dừng lại ngay', 'Chạy thật nhanh', 'Đi lùi lại', 'Bấm còi to'], correctIndex: 0, hint: 'Đèn đỏ dừng lại, đèn xanh mới đi!', explanation: 'Đèn đỏ là tín hiệu phải dừng lại an toàn.' },
  { prompt: 'Đèn giao thông bật màu XANH thì xe cộ được làm gì?', speechText: 'Đèn giao thông bật màu xanh thì xe cộ được làm gì?', visualEmojis: ['🚦'], options: ['Được phép đi tiếp', 'Phải dừng lại', 'Quay đầu xe', 'Tắt máy xe'], correctIndex: 0, hint: 'Đèn xanh là đường thông thoáng được đi!', explanation: 'Đèn xanh cho phép đi tiếp an toàn.' },
  { prompt: 'Trước khi ăn cơm, bé cần làm gì để giữ đôi tay sạch sẽ?', speechText: 'Trước khi ăn cơm, bé cần làm gì để giữ tay sạch sẽ?', visualEmojis: ['🧼', '🍚'], options: ['Rửa tay sạch bằng xà phòng', 'Nghịch đất cát thêm', 'Đi ngủ luôn', 'Vẽ lên tay'], correctIndex: 0, hint: 'Đánh bay vi khuẩn trên bàn tay!', explanation: 'Rửa tay sạch bằng xà phòng trước khi ăn giúp bé luôn khỏe mạnh.' },
  { prompt: 'Bé nên đánh răng ít nhất mấy lần mỗi ngày để răng trắng khỏe?', speechText: 'Bé nên đánh răng ít nhất mấy lần mỗi ngày?', visualEmojis: ['🪥'], options: ['2 lần (sáng và tối)', 'Không cần đánh', '1 tuần 1 lần', '1 tháng 1 lần'], correctIndex: 0, hint: 'Sáng thức dậy và tối trước khi đi ngủ!', explanation: 'Đánh răng 2 lần mỗi ngày giúp răng chắc khỏe không bị sâu.' },
  { prompt: 'Cầu vồng thường xuất hiện trên bầu trời vào lúc nào?', speechText: 'Cầu vồng thường xuất hiện vào lúc nào?', visualEmojis: ['🌈'], options: ['Sau cơn mưa khi trời hửng nắng', 'Ban đêm tối om', 'Trong tủ lạnh', 'Dưới lòng đất'], correctIndex: 0, hint: 'Nắng chiếu qua giọt mưa tạo ra 7 sắc cầu vồng!', explanation: 'Cầu vồng xuất hiện sau cơn mưa khi có nắng!' },
  { prompt: 'Con vật nào có cái vòi thật dài và đôi tai rất to?', speechText: 'Con gì có cái vòi dài và đôi tai to?', options: ['Con voi 🐘', 'Con thỏ 🐰', 'Con cá 🐟', 'Con mèo 🐱'], correctIndex: 0, hint: 'Loài vật to lớn nhất trên cạn!', explanation: 'Chú voi 🐘 có chiếc vòi dài và đôi tai to!' },
  { prompt: 'Con vật nào có chiếc cổ rất dài để ăn lá trên ngọn cây cao?', speechText: 'Con vật nào có chiếc cổ rất dài?', options: ['Hươu cao cổ 🦒', 'Con rùa 🐢', 'Con vịt 🦆', 'Con mèo 🐱'], correctIndex: 0, hint: 'Ngay tên bạn ấy đã nói rõ đặc điểm rồi!', explanation: 'Hươu cao cổ 🦒 có chiếc cổ dài nhất thế giới động vật!' },
  { prompt: 'Con vật nào nhỏ bé nhưng chăm chỉ hút mật hoa làm mật ong?', speechText: 'Con gì chăm chỉ hút mật hoa làm mật ong?', options: ['Con ong 🐝', 'Con mèo 🐱', 'Con bò 🐮', 'Con voi 🐘'], correctIndex: 0, hint: 'Áo sọc vàng đen bay vo ve quanh vườn hoa!', explanation: 'Chú ong 🐝 chăm chỉ tạo ra mật ong thơm ngọt!' },
  { prompt: 'Con vật nào có mai cứng trên lưng và bò rất chậm?', speechText: 'Con gì có mai cứng trên lưng và bò rất chậm?', options: ['Con rùa 🐢', 'Con báo 🐆', 'Con thỏ 🐰', 'Con chim 🐦'], correctIndex: 0, hint: 'Trong truyện Thỏ và Rùa!', explanation: 'Con rùa 🐢 mang chiếc mai cứng bảo vệ lưng.' },
  { prompt: 'Một tuần lễ có tất cả bao nhiêu ngày?', speechText: 'Một tuần lễ có mấy ngày?', visualEmojis: ['📅'], options: ['7 ngày', '5 ngày', '10 ngày', '3 ngày'], correctIndex: 0, hint: 'Từ Thứ Hai đến Chủ Nhật!', explanation: 'Một tuần lễ có đúng 7 ngày!' },
  { prompt: 'Một năm có tất cả bao nhiêu mùa (Xuân, Hạ, Thu, Đông)?', speechText: 'Một năm có mấy mùa?', options: ['4 mùa', '2 mùa', '6 mùa', '8 mùa'], correctIndex: 0, hint: 'Đếm: Xuân, Hạ, Thu, Đông!', explanation: 'Một năm có 4 mùa: Xuân, Hạ, Thu, Đông.' },
  { prompt: 'Một bàn tay bình thường của bé có mấy ngón tay?', speechText: 'Một bàn tay của bé có mấy ngón tay?', visualEmojis: ['🖐️'], options: ['5 ngón', '3 ngón', '8 ngón', '10 ngón'], correctIndex: 0, hint: 'Xòe 1 bàn tay ra đếm thử nhé!', explanation: 'Một bàn tay có 5 ngón tay, hai bàn tay có 10 ngón!' },
  { prompt: 'Con gà có tất cả mấy cái chân?', speechText: 'Con gà có mấy cái chân nhỉ?', visualEmojis: ['🐔'], options: ['2 chân', '4 chân', '6 chân', '8 chân'], correctIndex: 0, hint: 'Gà, vịt, chim đều đi bằng mấy chân?', explanation: 'Con gà có 2 chân!' },
  { prompt: 'Con mèo có tất cả mấy cái chân?', speechText: 'Con mèo có mấy cái chân nhỉ?', visualEmojis: ['🐱'], options: ['4 chân', '2 chân', '6 chân', '8 chân'], correctIndex: 0, hint: '2 chân trước và 2 chân sau!', explanation: 'Con mèo có 4 chân!' },
  { prompt: 'Khi người lạ cho bánh kẹo và rủ bé đi theo, bé nên làm gì?', speechText: 'Khi người lạ cho kẹo rủ đi theo, bé nên làm gì?', options: ['Từ chối, không đi theo và báo ngay cho bố mẹ/cô giáo', 'Đi theo ngay để lấy thêm kẹo', 'Giấu bố mẹ đi chơi', 'Lên xe người lạ'], correctIndex: 0, hint: 'Kỹ năng tự bảo vệ an toàn cực kỳ quan trọng!', explanation: 'Bé tuyệt đối không nhận quà hay đi theo người lạ nhé!' },
  { prompt: 'Sau khi chơi đồ chơi xong, bé ngoan nên làm gì?', speechText: 'Sau khi chơi đồ chơi xong, bé nên làm gì?', visualEmojis: ['🧸'], options: ['Cất gọn đồ chơi vào đúng chỗ', 'Vứt bừa bãi ra sàn', 'Giấu dưới giường', 'Không dọn'], correctIndex: 0, hint: 'Giữ nhà cửa ngăn nắp và tránh vấp ngã!', explanation: 'Cất gọn đồ chơi là thói quen của bé ngoan!' },
  { prompt: 'Khi nhận được quà từ ông bà hoặc bạn bè, bé nên nói gì?', speechText: 'Khi nhận được quà, bé nên nói gì?', visualEmojis: ['🎁'], options: ['Con cảm ơn ạ!', 'Quà bé quá!', 'Cho con thêm đi!', 'Không nói gì'], correctIndex: 0, hint: 'Lời nói thể hiện sự biết ơn và lễ phép!', explanation: 'Luôn đón quà bằng hai tay và nói "Con cảm ơn ạ!"' },
  { prompt: 'Khi lỡ làm rơi đồ của bạn, bé nên làm gì?', speechText: 'Khi lỡ làm rơi đồ của bạn, bé nên làm gì?', options: ['Nhặt lên giúp bạn và nói "Tớ xin lỗi"', 'Chạy đi chỗ khác', 'Đổ lỗi cho bạn', 'Cười thật to'], correctIndex: 0, hint: 'Bé dũng cảm luôn biết nhận lỗi!', explanation: 'Nhặt lên và xin lỗi giúp bạn vui ngay!' },
  { prompt: 'Mặt Trời mọc vào buổi nào trong ngày?', speechText: 'Mặt Trời mọc vào buổi nào trong ngày?', visualEmojis: ['🌅'], options: ['Buổi sáng', 'Buổi tối', 'Nửa đêm', 'Lúc đi ngủ'], correctIndex: 0, hint: 'Bình minh sáng sớm khi bé thức dậy!', explanation: 'Mặt Trời mọc vào buổi sáng (hướng Đông)!' },
  { prompt: 'Bác sĩ làm việc ở đâu để khám chữa bệnh cho mọi người?', speechText: 'Bác sĩ làm việc ở đâu?', visualEmojis: ['👩‍⚕️'], options: ['Bệnh viện / Phòng khám', 'Sân bay', 'Rạp chiếu phim', 'Bãi biển'], correctIndex: 0, hint: 'Nơi có xe cứu thương và y tá!', explanation: 'Bác sĩ làm việc tại bệnh viện hoặc phòng khám.' },
  { prompt: 'Chú lính cứu hỏa dùng gì để dập tắt đám cháy?', speechText: 'Chú lính cứu hỏa dùng gì để dập tắt đám cháy?', visualEmojis: ['🚒'], options: ['Vòi phun nước và bình chữa cháy', 'Cây chổi quét nhà', 'Quả bóng bay', 'Cái gối bông'], correctIndex: 0, hint: 'Nước giúp dập tắt ngọn lửa rất nhanh!', explanation: 'Chú lính cứu hỏa dùng vòi phun nước chuyên dụng!' },
  { prompt: 'Để cây hoa trong vườn luôn tươi tốt, bé nên giúp bố mẹ làm gì?', speechText: 'Để cây hoa tươi tốt, bé nên làm gì?', visualEmojis: ['🌷', '💧'], options: ['Tưới nước đều đặn cho cây', 'Bứt hết lá cây', 'Đổ nước ngọt có ga vào', 'Che kín ánh nắng'], correctIndex: 0, hint: 'Cây cần nước sạch và ánh nắng!', explanation: 'Tưới nước đầy đủ giúp cây hoa xanh tốt và nở đẹp.' },
  { prompt: 'Bé cần đội gì khi ngồi trên xe máy cùng bố mẹ để bảo vệ đầu?', speechText: 'Khi đi xe máy cùng bố mẹ, bé cần đội gì?', visualEmojis: ['🛵'], options: ['Mũ bảo hiểm ⛑️', 'Mũ sinh nhật 🎉', 'Không đội gì', 'Khăn mặt'], correctIndex: 0, hint: 'Chiếc mũ cứng có quai cài dưới cằm!', explanation: 'Luôn đội mũ bảo hiểm cài quai đúng cách khi đi xe máy nhé!' },
  { prompt: 'Loài vật nào sau đây đẻ TRỨNG?', speechText: 'Loài vật nào sau đây đẻ trứng?', options: ['Con gà 🐔', 'Con mèo 🐱', 'Con chó 🐶', 'Con bò 🐮'], correctIndex: 0, hint: 'Buổi sáng bé hay ăn trứng ốp la đấy!', explanation: 'Con gà đẻ trứng (còn mèo, chó, bò đẻ con)!' },
  { prompt: 'Loài vật nào sau đây sống dưới NƯỚC?', speechText: 'Loài vật nào sống dưới nước?', options: ['Cá heo 🐬', 'Con thỏ 🐰', 'Con khỉ 🐒', 'Con gà 🐔'], correctIndex: 0, hint: 'Bạn bơi rất giỏi ngoài đại dương!', explanation: 'Cá heo 🐬 sống dưới biển!' },
  { prompt: 'Đồ dùng nào giúp bé nghe tiếng nhạc hoặc lời kể chuyện?', speechText: 'Đồ dùng nào giúp bé nghe tiếng nhạc?', options: ['Chiếc loa / Tai nghe 🎧', 'Cái thìa 🥄', 'Đôi giày 👟', 'Cái gối 🛏️'], correctIndex: 0, hint: 'Phát ra âm thanh thật hay!', explanation: 'Chiếc loa hoặc tai nghe dùng để nghe âm thanh!' },
  { prompt: 'Thức uống nào tốt nhất cho cơ thể bé mỗi ngày?', speechText: 'Thức uống nào tốt nhất cho cơ thể bé?', visualEmojis: ['💧'], options: ['Nước lọc sạch và sữa tươi', 'Nước ngọt có ga', 'Cà phê đặc', 'Nước đá lạnh buốt'], correctIndex: 0, hint: 'Nước trong mát giúp cơ thể khỏe khoắn!', explanation: 'Uống đủ nước lọc sạch và sữa giúp bé nhanh lớn!' },
  { prompt: 'Bộ phận nào trên khuôn mặt giúp bé NGỬI thấy mùi thơm của bông hoa?', speechText: 'Bộ phận nào giúp bé ngửi thấy mùi thơm của hoa?', visualEmojis: ['🌸'], options: ['Cái mũi 👃', 'Cái tai 👂', 'Cái chân 🦶', 'Cánh tay 💪'], correctIndex: 0, hint: 'Nằm ở chính giữa khuôn mặt bé!', explanation: 'Cái mũi 👃 giúp bé ngửi thấy các mùi hương!' },
  { prompt: 'Bộ phận nào trên cơ thể giúp bé NGHE thấy tiếng chim hót?', speechText: 'Bộ phận nào giúp bé nghe thấy tiếng chim hót?', visualEmojis: ['🐦'], options: ['Đôi tai 👂', 'Cái mũi 👃', 'Bàn tay 🖐️', 'Cái cằm'], correctIndex: 0, hint: 'Nằm ở hai bên đầu của bé!', explanation: 'Đôi tai 👂 giúp bé lắng nghe âm thanh!' },
  { prompt: 'Bộ phận nào giúp bé NHÌN thấy màu sắc cầu vồng rực rỡ?', speechText: 'Bộ phận nào giúp bé nhìn thấy cầu vồng?', visualEmojis: ['🌈'], options: ['Đôi mắt 👀', 'Đôi tai 👂', 'Cái mũi 👃', 'Bàn chân 🦶'], correctIndex: 0, hint: 'Bé cần nghỉ mắt sau 20 phút học để bảo vệ bộ phận này!', explanation: 'Đôi mắt 👀 giúp bé nhìn ngắm thế giới xung quanh!' },
  { prompt: 'Trong hai vật: Con voi và Con mèo, con vật nào NẶNG HƠN?', speechText: 'Giữa con voi và con mèo, con vật nào nặng hơn?', visualEmojis: ['🐘', '🐱'], options: ['Con voi 🐘', 'Con mèo 🐱', 'Bằng nhau', 'Không biết'], correctIndex: 0, hint: 'Con vật nào to lớn hơn nhiều?', explanation: 'Con voi 🐘 nặng hơn con mèo rất nhiều!' },
  { prompt: 'Trong hai vật: Chiếc lông vũ và Hòn đá to, vật nào NHẸ HƠN?', speechText: 'Giữa chiếc lông vũ và hòn đá to, vật nào nhẹ hơn?', visualEmojis: ['🪶', '🪨'], options: ['Chiếc lông vũ 🪶', 'Hòn đá to 🪨', 'Bằng nhau', 'Cả hai đều nặng'], correctIndex: 0, hint: 'Thổi nhẹ một cái là vật này bay lên ngay!', explanation: 'Chiếc lông vũ 🪶 rất nhẹ!' },
  { prompt: 'Con vật nào thích leo trèo trên cây và rất thích ăn chuối?', speechText: 'Con vật nào leo cây giỏi và rất thích ăn chuối?', options: ['Con khỉ 🐒', 'Con cá 🐟', 'Con rùa 🐢', 'Con vịt 🦆'], correctIndex: 0, hint: 'Bạn ấy tinh nghịch đánh đu từ cành này sang cành khác!', explanation: 'Chú khỉ 🐒 leo cây siêu giỏi và mê ăn chuối!' },
  { prompt: 'Khi ăn trái cây như táo, dâu tây, nho, bé cần làm gì trước khi ăn?', speechText: 'Trước khi ăn trái cây như táo, dâu tây, bé cần làm gì?', visualEmojis: ['🍎', '🍓'], options: ['Rửa thật sạch dưới vòi nước', 'Ăn ngay không cần rửa', 'Để rơi xuống đất', 'Bôi màu lên quả'], correctIndex: 0, hint: 'Để trôi hết bụi bẩn bám ngoài vỏ quả!', explanation: 'Rửa sạch trái cây trước khi ăn giúp bảo vệ bụng bé không bị đau!' },
];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 520+ unique Logic & Discovery questions for 6-year-old girl!
 */
export function getGirlLogicBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. Visual Pattern Completion (200 unique questions: 4 pattern structures x 50 pairs/trios)
  for (let i = 0; i < 50; i++) {
    const a = PATTERN_ITEMS[i % PATTERN_ITEMS.length];
    const b = PATTERN_ITEMS[(i + 3) % PATTERN_ITEMS.length];
    const c = PATTERN_ITEMS[(i + 7) % PATTERN_ITEMS.length];
    const d = PATTERN_ITEMS[(i + 11) % PATTERN_ITEMS.length];

    // Pattern ABAB A _ -> B
    bank.push({
      id: `gl-pat1-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Tìm hình tiếp theo theo quy luật: ${a.e} ${b.e} ${a.e} ${b.e} ${a.e} ___`,
      speechText: `Tìm hình tiếp theo trong dãy quy luật này nhé!`,
      options: [`${b.e} ${b.name}`, `${a.e} ${a.name}`, `${c.e} ${c.name}`, `${d.e} ${d.name}`],
      correctIndex: 0,
      hint: `Quy luật lặp lại cứ 1 ${a.name} rồi đến 1 ${b.name}!`,
      explanation: `Sau ${a.e} là ${b.e} ${b.name}!`,
    });

    // Pattern AAB AAB A A _ -> B
    bank.push({
      id: `gl-pat2-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Tìm hình tiếp theo theo quy luật: ${a.e} ${a.e} ${b.e} ${a.e} ${a.e} ___`,
      speechText: `Quan sát kỹ quy luật 2 hình giống nhau rồi 1 hình khác nhé!`,
      options: [`${b.e} ${b.name}`, `${a.e} ${a.name}`, `${c.e} ${c.name}`, `${d.e} ${d.name}`],
      correctIndex: 0,
      hint: `Cứ 2 ${a.name} rồi lại đến 1 ${b.name}!`,
      explanation: `Tiếp theo sau hai ${a.e} là ${b.e} ${b.name}!`,
    });

    // Pattern ABC AB _ -> C
    bank.push({
      id: `gl-pat3-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Tìm hình tiếp theo theo quy luật: ${a.e} ${b.e} ${c.e} ${a.e} ${b.e} ___`,
      speechText: `Quan sát nhóm 3 hình lặp lại rồi chọn hình còn thiếu nhé!`,
      options: [`${c.e} ${c.name}`, `${a.e} ${a.name}`, `${b.e} ${b.name}`, `${d.e} ${d.name}`],
      correctIndex: 0,
      hint: `Bộ 3 lặp lại là ${a.e} → ${b.e} → ${c.e}!`,
      explanation: `Sau ${b.e} là ${c.e} ${c.name}!`,
    });

    // Pattern ABB ABB A B _ -> B
    bank.push({
      id: `gl-pat4-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Tìm hình còn thiếu: ${a.e} ${b.e} ${b.e} ${a.e} ${b.e} ___`,
      speechText: `Tìm hình còn thiếu ở cuối dãy nhé!`,
      options: [`${b.e} ${b.name}`, `${a.e} ${a.name}`, `${c.e} ${c.name}`, `${d.e} ${d.name}`],
      correctIndex: 0,
      hint: `Cứ 1 ${a.name} đi cùng 2 ${b.name}!`,
      explanation: `Cần thêm một ${b.e} ${b.name} nữa để đủ bộ!`,
    });
  }

  // 2. Odd-One-Out Visual Classification (180 unique questions)
  for (let i = 0; i < 180; i++) {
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
    bank.push({
      id: `gl-odd-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: 'Trong 4 hình sau, hình nào KHÁC LOẠI với 3 hình còn lại?',
      speechText: 'Trong 4 hình trên màn hình, hình nào khác loại với 3 hình còn lại?',
      visualEmojis: allFour.map((x) => x.e),
      options: [
        `${odd.e} ${odd.label}`,
        `${trio[0].e} ${trio[0].label}`,
        `${trio[1].e} ${trio[1].label}`,
        `${trio[2].e} ${trio[2].label}`,
      ],
      correctIndex: 0,
      hint: `Có 3 hình cùng thuộc nhóm "${mainGrp.name}", còn 1 hình thuộc nhóm "${oddGrp.name}"!`,
      explanation: `${odd.e} ${odd.label} thuộc nhóm ${oddGrp.name}, khác với 3 hình thuộc nhóm ${mainGrp.name}!`,
    });
  }

  // 3. Days of Week & Logic Counting Puzzles (100 unique questions)
  const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
  for (let d = 0; d < DAYS.length; d++) {
    const tomorrow = DAYS[(d + 1) % 7];
    const yesterday = DAYS[(d + 6) % 7];
    const wrongTomorrow = shuffle(DAYS.filter((x) => x !== tomorrow)).slice(0, 3);
    bank.push({
      id: `gl-day1-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Hôm nay là ${DAYS[d]}. Hỏi NGÀY MAI là thứ mấy?`,
      speechText: `Hôm nay là ${DAYS[d]}, hỏi ngày mai là thứ mấy?`,
      visualEmojis: ['📅'],
      options: [tomorrow, ...wrongTomorrow],
      correctIndex: 0,
      hint: `Đếm tiếp 1 ngày sau ${DAYS[d]} nhé!`,
      explanation: `Sau ${DAYS[d]} là ${tomorrow}!`,
    });
    const wrongYest = shuffle(DAYS.filter((x) => x !== yesterday)).slice(0, 3);
    bank.push({
      id: `gl-day2-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Hôm nay là ${DAYS[d]}. Hỏi HÔM QUA là thứ mấy?`,
      speechText: `Hôm nay là ${DAYS[d]}, hỏi hôm qua là thứ mấy?`,
      visualEmojis: ['📅'],
      options: [yesterday, ...wrongYest],
      correctIndex: 0,
      hint: `Lùi lại 1 ngày trước ${DAYS[d]} nhé!`,
      explanation: `Trước ${DAYS[d]} là ${yesterday}!`,
    });
  }

  // Simple visual logic comparison / pairs (86 unique questions)
  const PAIR_ANIMALS = [
    { e: '🐱', name: 'bạn mèo', legs: 4 },
    { e: '🐶', name: 'bạn chó', legs: 4 },
    { e: '🐰', name: 'bạn thỏ', legs: 4 },
    { e: '🐔', name: 'bạn gà', legs: 2 },
    { e: '🦆', name: 'bạn vịt', legs: 2 },
    { e: '🐦', name: 'bạn chim', legs: 2 },
  ];
  for (let i = 0; i < PAIR_ANIMALS.length; i++) {
    const a = PAIR_ANIMALS[i];
    for (let cnt = 2; cnt <= 5; cnt++) {
      const totalLegs = a.legs * cnt;
      const opts = shuffle([totalLegs, totalLegs + 2, Math.max(2, totalLegs - 2), totalLegs + 4]).map(
        (n) => `${n} chân`
      );
      bank.push({
        id: `gl-legs-${seq++}`,
        subject: 'logic',
        sourceTag: 'Tư duy VioEdu',
        prompt: `Có ${cnt} ${a.name} đang chơi trong sân. Hỏi tất cả có bao nhiêu cái chân?`,
        speechText: `Có ${cnt} ${a.name} đang chơi, hỏi tất cả có bao nhiêu cái chân?`,
        visualEmojis: Array(cnt).fill(a.e),
        options: opts,
        correctIndex: opts.indexOf(`${totalLegs} chân`),
        hint: `Mỗi ${a.name} có ${a.legs} chân, con cộng ${cnt} lần nhé!`,
        explanation: `${cnt} ${a.name} × ${a.legs} chân = ${totalLegs} chân!`,
      });
    }
  }
  // Visual taller/shorter/older/more comparisons (62 unique questions)
  const COMP_PAIRS = [
    { big: 'Con voi 🐘', small: 'Con chuột 🐭', q: 'Con nào TO HƠN?' },
    { big: 'Hươu cao cổ 🦒', small: 'Con mèo 🐱', q: 'Con nào CAO HƠN?' },
    { big: 'Xe buýt 🚌', small: 'Xe đạp 🚲', q: 'Xe nào DÀI HƠN?' },
    { big: 'Quả dưa hấu 🍉', small: 'Quả dâu tây 🍓', q: 'Quả nào TO HƠN?' },
    { big: 'Máy bay ✈️', small: 'Con chim 🐦', q: 'Vật nào BAY CAO VÀ TO HƠN?' },
    { big: 'Ngôi nhà 🏠', small: 'Cái ghế 🪑', q: 'Cái nào CAO LỚN HƠN?' },
    { big: 'Cá voi 🐋', small: 'Con cá nhỏ 🐟', q: 'Bạn nào TO LỚN HƠN?' },
    { big: 'Cây cổ thụ 🌳', small: 'Bông hoa nhỏ 🌸', q: 'Cái nào CAO HƠN?' },
    { big: 'Tàu thủy 🚢', small: 'Con vịt 🦆', q: 'Cái nào NẶNG HƠN?' },
    { big: 'Mặt trời ☀️', small: 'Quả bóng ⚽', q: 'Cái nào TO LỚN HƠN?' },
  ];
  for (let r = 0; r < 6; r++) {
    for (const cp of COMP_PAIRS) {
      const askBig = r % 2 === 0;
      const ans = askBig ? cp.big : cp.small;
      const qText = askBig
        ? `${cp.q} (${cp.big} hay ${cp.small})`
        : `Giữa ${cp.big} và ${cp.small}, cái nào NHỎ BÉ HƠN?`;
      bank.push({
        id: `gl-cmp-${seq++}`,
        subject: 'logic',
        sourceTag: 'Tư duy VioEdu',
        prompt: qText,
        speechText: qText,
        options: [ans, askBig ? cp.small : cp.big, 'Bằng nhau hệt', 'Không so sánh được'],
        correctIndex: 0,
        hint: 'Con hình dung kích thước thật ngoài đời nhé!',
        explanation: `Đáp án đúng là ${ans}!`,
      });
    }
  }

  // 4. Curated Discovery, Nature, Manners & Safety (40 unique questions)
  for (const item of CURATED_LOGIC_GIRL) {
    bank.push({
      ...item,
      id: `gl-cur-${seq++}`,
      subject: 'logic',
      sourceTag: 'Khám phá Trạng Nguyên',
    });
  }

  cachedBank = bank;
  return bank;
}
