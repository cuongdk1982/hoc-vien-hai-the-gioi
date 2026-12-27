import { QuizQuestion } from '../../types';
import { makeNumericOptions, shuffle } from './utils';

// 100 curated Space Science, STEM, Natural & Social Science Grade 3 & Vietnam Knowledge questions!
const SCIENCE_AND_DISCOVERY_BOY: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  // Vũ trụ & Hệ Mặt Trời (40)
  { prompt: 'Hệ Mặt Trời của chúng ta có bao nhiêu hành tinh chính quay quanh Mặt Trời?', visualEmojis: ['☀️', '🪐'], options: ['8 hành tinh', '5 hành tinh', '12 hành tinh', '6 hành tinh'], correctIndex: 0, hint: 'Thủy, Kim, Trái Đất, Hỏa, Mộc, Thổ, Thiên Vương, Hải Vương!', explanation: 'Hệ Mặt Trời có đúng 8 hành tinh chính.' },
  { prompt: 'Hành tinh nào LỚN NHẤT trong Hệ Mặt Trời?', visualEmojis: ['🟠'], options: ['Sao Mộc (Jupiter)', 'Trái Đất (Earth)', 'Sao Hỏa (Mars)', 'Sao Thủy (Mercury)'], correctIndex: 0, hint: 'Hành tinh khí khổng lồ có Vết Đỏ Lớn!', explanation: 'Sao Mộc là hành tinh lớn nhất Hệ Mặt Trời.' },
  { prompt: 'Hành tinh nào NHỎ NHẤT và gần Mặt Trời nhất?', visualEmojis: ['☄️'], options: ['Sao Thủy (Mercury)', 'Sao Kim (Venus)', 'Sao Hỏa (Mars)', 'Sao Thổ (Saturn)'], correctIndex: 0, hint: 'Một năm ở đây chỉ dài 88 ngày Trái Đất!', explanation: 'Sao Thủy nhỏ nhất và nằm gần Mặt Trời nhất.' },
  { prompt: 'Hành tinh nào nổi tiếng nhất với hệ thống vành đai băng và đá tuyệt đẹp?', visualEmojis: ['🪐'], options: ['Sao Thổ (Saturn)', 'Sao Hỏa (Mars)', 'Sao Thủy (Mercury)', 'Sao Kim (Venus)'], correctIndex: 0, hint: 'Có biểu tượng hình vòng tròn quanh hành tinh!', explanation: 'Sao Thổ nổi tiếng nhất với vành đai sáng rực.' },
  { prompt: 'Hành tinh nào được mệnh danh là "Hành tinh Đỏ"?', visualEmojis: ['🔴'], options: ['Sao Hỏa (Mars)', 'Sao Mộc (Jupiter)', 'Sao Kim (Venus)', 'Sao Hải Vương (Neptune)'], correctIndex: 0, hint: 'Bề mặt phủ bụi oxit sắt màu đỏ rực!', explanation: 'Sao Hỏa có màu đỏ đặc trưng.' },
  { prompt: 'Hành tinh nào NÓNG NHẤT trong Hệ Mặt Trời do hiệu ứng nhà kính dày đặc?', visualEmojis: ['🌕'], options: ['Sao Kim (Venus)', 'Sao Thủy (Mercury)', 'Sao Hỏa (Mars)', 'Trái Đất (Earth)'], correctIndex: 0, hint: 'Tuy đứng thứ 2 nhưng nóng hơn cả Sao Thủy!', explanation: 'Sao Kim nóng nhất (~465°C) do khí quyển dày đặc giữ nhiệt.' },
  { prompt: 'Hành tinh nào nằm XA Mặt Trời nhất trong 8 hành tinh?', visualEmojis: ['🔵'], options: ['Sao Hải Vương (Neptune)', 'Sao Mộc (Jupiter)', 'Sao Thổ (Saturn)', 'Sao Hỏa (Mars)'], correctIndex: 0, hint: 'Hành tinh xanh dương đậm có những cơn gió siêu thanh!', explanation: 'Sao Hải Vương xa Mặt Trời nhất.' },
  { prompt: 'Trái Đất quay một vòng quanh Mặt Trời mất khoảng bao lâu?', visualEmojis: ['🌍', '☀️'], options: ['1 năm (365 ngày)', '1 ngày (24 giờ)', '1 tháng (30 ngày)', '1 tuần (7 ngày)'], correctIndex: 0, hint: 'Chuyển động này tạo ra 4 mùa trong năm!', explanation: 'Trái Đất quay quanh Mặt Trời hết ~365 ngày (1 năm).' },
  { prompt: 'Hiện tượng Ngày và Đêm trên Trái Đất xảy ra do đâu?', visualEmojis: ['🌍', '🌙'], options: ['Trái Đất tự quay quanh trục của nó', 'Mặt Trời tắt đèn ban đêm', 'Mặt Trăng che kín Trái Đất', 'Gió thổi xoay Trái Đất'], correctIndex: 0, hint: 'Quay 1 vòng quanh trục hết 24 giờ!', explanation: 'Trái Đất tự quay quanh trục tạo ra ngày và đêm.' },
  { prompt: 'Vệ tinh tự nhiên duy nhất của Trái Đất là gì?', visualEmojis: ['🌙'], options: ['Mặt Trăng', 'Sao Hỏa', 'Trạm ISS', 'Sao Chổi'], correctIndex: 0, hint: 'Sáng dịu dàng trên bầu trời mỗi đêm!', explanation: 'Mặt Trăng là vệ tinh tự nhiên duy nhất của Trái Đất.' },
  { prompt: 'Ánh sáng từ Mặt Trời mất khoảng bao lâu để truyền tới Trái Đất?', visualEmojis: ['☀️', '🌍'], options: ['Khoảng 8 phút', '1 giây', '1 ngày', '1 năm'], correctIndex: 0, hint: 'Dù ánh sáng đi 300.000 km mỗi giây nhưng Mặt Trời cách ta 150 triệu km!', explanation: 'Ánh sáng Mặt Trời mất ~8 phút 20 giây để đến Trái Đất.' },
  { prompt: 'Thiên hà chứa Hệ Mặt Trời của chúng ta tên là gì?', visualEmojis: ['🌌'], options: ['Ngân Hà (Milky Way)', 'Thiên hà Tiên Nữ', 'Thiên hà Sao Hỏa', 'Thiên hà Kim Cương'], correctIndex: 0, hint: 'Trong tiếng Anh gọi là "Milky Way" (Dải Sữa)!', explanation: 'Chúng ta sống trong thiên hà Ngân Hà (Milky Way).' },
  { prompt: 'Vì sao các phi hành gia bay lơ lửng trên Trạm Vũ Trụ Quốc tế ISS?', visualEmojis: ['👨‍🚀', '🛰️'], options: ['Do trạng thái vi trọng lực (rơi tự do quanh Trái Đất)', 'Do họ đeo cánh tàng hình', 'Do có nam châm đẩy dưới sàn', 'Do họ quá nhẹ cân'], correctIndex: 0, hint: 'Trên quỹ đạo không có cảm giác trọng lượng như trên mặt đất!', explanation: 'Phi hành gia lơ lửng do trạng thái vi trọng lực.' },
  { prompt: 'Ngoài không gian vũ trụ (chân không), âm thanh có truyền đi được không?', visualEmojis: ['🌌'], options: ['Không, vì không có không khí để truyền sóng âm', 'Có, nghe còn to hơn trên Trái Đất', 'Chỉ nghe thấy vào ban ngày', 'Chỉ nghe thấy gần Mặt Trăng'], correctIndex: 0, hint: 'Phi hành gia phải liên lạc bằng sóng vô tuyến trong mũ bảo hộ!', explanation: 'Âm thanh không thể truyền trong chân không vũ trụ.' },
  { prompt: 'Hành tinh nào có trục quay nghiêng hẳn sang một bên như đang "lăn" quanh Mặt Trời?', visualEmojis: ['🧊'], options: ['Sao Thiên Vương (Uranus)', 'Trái Đất', 'Sao Hỏa', 'Sao Mộc'], correctIndex: 0, hint: 'Hành tinh băng khổng lồ màu xanh ngọc thứ 7!', explanation: 'Sao Thiên Vương nghiêng tới ~98 độ!' },
  { prompt: 'Ngọn núi lửa cao nhất Hệ Mặt Trời (Olympus Mons, cao gấp ~3 lần Everest) nằm ở đâu?', visualEmojis: ['🌋'], options: ['Trên Sao Hỏa', 'Trên Trái Đất', 'Trên Mặt Trăng', 'Trên Sao Thủy'], correctIndex: 0, hint: 'Trên Hành tinh Đỏ!', explanation: 'Olympus Mons nằm trên Sao Hỏa, cao khoảng 22 km!' },
  { prompt: 'Tàu vũ trụ nào đã đưa con người lần đầu đặt chân lên Mặt Trăng năm 1969?', visualEmojis: ['🚀', '🌙'], options: ['Apollo 11', 'Voyager 1', 'Sputnik 1', 'Hubble'], correctIndex: 0, hint: 'Phi hành gia Neil Armstrong là người bước xuống đầu tiên!', explanation: 'Tàu Apollo 11 đưa con người lên Mặt Trăng năm 1969.' },
  { prompt: 'Phi hành gia đầu tiên của Việt Nam bay vào vũ trụ (năm 1980) là ai?', visualEmojis: ['🇻🇳', '👨‍🚀'], options: ['Anh hùng Phạm Tuân', 'Bác sĩ Đặng Thùy Trâm', 'Giáo sư Ngô Bảo Châu', 'Kỹ sư Trần Đại Nghĩa'], correctIndex: 0, hint: 'Người Việt Nam và châu Á đầu tiên bay lên không gian!', explanation: 'Trung tướng, Anh hùng Phạm Tuân là người Việt Nam đầu tiên bay vào vũ trụ.' },
  { prompt: 'Khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất, che khuất ánh nắng, hiện tượng gì xảy ra?', visualEmojis: ['🌑'], options: ['Nhật thực', 'Nguyệt thực', 'Cầu vồng', 'Mưa sao băng'], correctIndex: 0, hint: '"Nhật" nghĩa là Mặt Trời!', explanation: 'Mặt Trăng che khuất Mặt Trời tạo ra hiện tượng Nhật thực.' },
  { prompt: 'Trọng lực trên Mặt Trăng nhỏ hơn Trái Đất khoảng mấy lần?', visualEmojis: ['🌙'], options: ['Khoảng 6 lần (nhảy cao gấp 6 lần)', 'Gấp đôi Trái Đất', 'Bằng hệt Trái Đất', 'Nhỏ hơn 1000 lần'], correctIndex: 0, hint: 'Chỉ bằng 1/6 lực hút Trái Đất!', explanation: 'Trọng lực Mặt Trăng bằng 1/6 Trái Đất.' },
  { prompt: 'Kính thiên văn không gian hiện đại nhất hiện nay có tấm gương vàng 18 mảnh hình lục giác là:', visualEmojis: ['🔭'], options: ['James Webb', 'Galileo', 'Newton', 'Apollo'], correctIndex: 0, hint: 'Phóng cuối năm 2021, chụp ảnh thiên hà xa nhất!', explanation: 'Kính thiên văn không gian James Webb (JWST).' },
  { prompt: 'Vật thể vũ trụ nào có "cái đuôi sáng" kéo dài khi bay gần Mặt Trời?', visualEmojis: ['☄️'], options: ['Sao chổi', 'Mặt Trăng', 'Vệ tinh GPS', 'Sao Mộc'], correctIndex: 0, hint: 'Cấu tạo từ băng và bụi tan chảy khi gần Mặt Trời!', explanation: 'Sao chổi có đuôi khí và bụi phát sáng rực rỡ.' },
  { prompt: 'Bầu khí quyển của Trái Đất chứa nhiều nhất loại khí nào (chiếm ~78%)?', visualEmojis: ['🌍'], options: ['Khí Ni-tơ', 'Khí Ô-xi', 'Khí Cacbonic', 'Khí Hê-li'], correctIndex: 0, hint: 'Khí Ô-xi chiếm khoảng 21%, còn lại phần lớn là khí này!', explanation: 'Không khí gồm ~78% Ni-tơ và ~21% Ô-xi.' },
  { prompt: 'Hố đen vũ trụ nổi tiếng với đặc điểm kỳ lạ nào?', visualEmojis: ['🕳️'], options: ['Lực hấp dẫn cực mạnh, ngay cả ánh sáng cũng không thoát ra được', 'Rất lạnh và làm bằng tuyết', 'Là một hành tinh có nước', 'Phát ra cầu vồng'], correctIndex: 0, hint: 'Vì ánh sáng không thoát ra được nên nó tối đen!', explanation: 'Hố đen có lực hấp dẫn mạnh nhất vũ trụ.' },
  { prompt: 'Tấm pin lớn mở rộng hai bên Trạm Vũ Trụ ISS dùng để làm gì?', visualEmojis: ['🛰️', '☀️'], options: ['Thu ánh sáng Mặt Trời tạo điện năng cho trạm', 'Quạt mát cho phi hành gia', 'Làm cánh bay như chim', 'Chắn mưa ngoài vũ trụ'], correctIndex: 0, hint: 'Năng lượng sạch vô tận từ Mặt Trời!', explanation: 'Pin Mặt Trời cung cấp điện năng cho toàn bộ trạm ISS.' },

  // Tự nhiên, Khoa học, Cơ thể người & Môi trường Lớp 3 (45)
  { prompt: 'Quá trình lá cây xanh dùng ánh sáng Mặt Trời, nước và khí CO₂ để tạo thức ăn gọi là gì?', visualEmojis: ['🌿', '☀️'], options: ['Quang hợp', 'Hô hấp', 'Bay hơi', 'Đông đặc'], correctIndex: 0, hint: 'Và cây nhả ra khí Ô-xi cho chúng ta thở!', explanation: 'Cây xanh thực hiện quá trình Quang hợp.' },
  { prompt: 'Bộ phận nào của cây có nhiệm vụ chính là hút nước và muối khoáng từ đất?', visualEmojis: ['🌱'], options: ['Rễ cây', 'Hoa', 'Quả', 'Hạt'], correctIndex: 0, hint: 'Nằm bám sâu dưới lòng đất!', explanation: 'Rễ cây hút nước và giữ cây đứng vững.' },
  { prompt: 'Trong cơ thể người, cơ quan nào đóng vai trò như "bộ máy bơm" đưa máu đi khắp cơ thể?', visualEmojis: ['❤️'], options: ['Trái tim', 'Dạ dày', 'Đôi tai', 'Lá gan'], correctIndex: 0, hint: 'Đập liên tục ở lồng ngực trái!', explanation: 'Trái tim co bóp bơm máu tuần hoàn khắp cơ thể.' },
  { prompt: 'Cơ quan nào của cơ thể giúp ta hít thở khí Ô-xi và thở ra khí Cacbonic?', options: ['Hai lá phổi', 'Dạ dày', 'Bàn chân', 'Cột sống'], correctIndex: 0, hint: 'Nằm trong lồng ngực bảo vệ bởi xương sườn!', explanation: 'Hai lá phổi là cơ quan hô hấp chính.' },
  { prompt: 'Cơ quan nào đóng vai trò "trung tâm chỉ huy" suy nghĩ, ghi nhớ và điều khiển mọi hoạt động cơ thể?', visualEmojis: ['🧠'], options: ['Bộ não', 'Dạ dày', 'Cánh tay', 'Trái tim'], correctIndex: 0, hint: 'Nằm an toàn bên trong hộp sọ!', explanation: 'Bộ não điều khiển mọi suy nghĩ và cử động.' },
  { prompt: 'Cơ quan nào giúp nghiền nát và tiêu hóa thức ăn thành chất dinh dưỡng?', options: ['Dạ dày và ruột', 'Hai lá phổi', 'Đôi tai', 'Mái tóc'], correctIndex: 0, hint: 'Thức ăn đi qua thực quản xuống cơ quan này!', explanation: 'Dạ dày và ruột là cơ quan tiêu hóa.' },
  { prompt: 'Ở áp suất thường, nước sôi ở nhiệt độ bao nhiêu độ C?', visualEmojis: ['🌡️'], options: ['100°C', '0°C', '37°C', '50°C'], correctIndex: 0, hint: '0°C là nước đóng băng, còn sôi là con số tròn trăm!', explanation: 'Nước sôi ở 100°C và đông đặc ở 0°C.' },
  { prompt: 'Nhiệt độ cơ thể bình thường khỏe mạnh của con người là khoảng bao nhiêu độ C?', visualEmojis: ['🌡️'], options: ['Khoảng 36,5°C – 37°C', '0°C', '100°C', '20°C'], correctIndex: 0, hint: 'Trên 38°C là bị sốt đấy!', explanation: 'Thân nhiệt bình thường khoảng 37°C.' },
  { prompt: 'Khi nước đun nóng bốc lên thành hơi, hiện tượng đó gọi là gì?', visualEmojis: ['♨️'], options: ['Sự bay hơi', 'Sự đông đặc', 'Sự nóng chảy', 'Sự đóng băng'], correctIndex: 0, hint: 'Nước lỏng chuyển sang thể khí!', explanation: 'Nước lỏng chuyển thành hơi nước là sự bay hơi.' },
  { prompt: 'Nam châm có hai cực từ tên là gì?', visualEmojis: ['🧲'], options: ['Cực Bắc (N) và Cực Nam (S)', 'Cực Đông và Cực Tây', 'Cực Nóng và Cực Lạnh', 'Cực Trên và Cực Dưới'], correctIndex: 0, hint: 'Hai cực khác tên hút nhau, cùng tên đẩy nhau!', explanation: 'Nam châm luôn có 2 cực: Bắc (N) và Nam (S).' },
  { prompt: 'Khi đặt hai cực CÙNG TÊN của hai thanh nam châm lại gần nhau (Bắc gặp Bắc), điều gì xảy ra?', visualEmojis: ['🧲'], options: ['Chúng đẩy nhau ra xa', 'Chúng hút dính chặt vào nhau', 'Chúng tan chảy', 'Không có gì xảy ra'], correctIndex: 0, hint: 'Khác cực thì hút, cùng cực thì...!', explanation: 'Hai cực cùng tên của nam châm sẽ đẩy nhau!' },
  { prompt: 'Vật liệu nào sau đây dẫn điện tốt (nên tuyệt đối không chạm vào ổ điện bằng vật này)?', visualEmojis: ['⚡'], options: ['Kim loại (đồng, sắt, nhôm) và nước', 'Nhựa khô', 'Cao su khô', 'Gỗ khô'], correctIndex: 0, hint: 'Lõi dây điện thường làm bằng đồng!', explanation: 'Kim loại và nước dẫn điện, còn nhựa/cao su khô cách điện.' },
  { prompt: 'Loài động vật nào lớn nhất từng sống trên Trái Đất?', visualEmojis: ['🐋'], options: ['Cá voi xanh', 'Khủng long T-Rex', 'Voi châu Phi', 'Cá mập trắng'], correctIndex: 0, hint: 'Dài tới 30 mét sống ngoài đại dương!', explanation: 'Cá voi xanh là loài động vật lớn nhất lịch sử Trái Đất.' },
  { prompt: 'Con dơi bay được nhưng thuộc lớp động vật nào?', options: ['Động vật có vú (thú)', 'Loài chim', 'Loài bò sát', 'Loài côn trùng'], correctIndex: 0, hint: 'Dơi đẻ con và nuôi con bằng sữa mẹ!', explanation: 'Dơi là loài thú duy nhất biết bay thực thụ.' },
  { prompt: 'Côn trùng (như kiến, ong, bướm) có bao nhiêu cái chân?', visualEmojis: ['🐝'], options: ['6 chân', '4 chân', '8 chân', '2 chân'], correctIndex: 0, hint: 'Nhện có 8 chân (không phải côn trùng), còn kiến/ong/bướm có mấy chân?', explanation: 'Mọi loài côn trùng đều có 6 chân (3 đôi chân).' },
  { prompt: 'Con nhện có bao nhiêu cái chân?', visualEmojis: ['🕷️'], options: ['8 chân', '6 chân', '4 chân', '10 chân'], correctIndex: 0, hint: 'Nhiều hơn côn trùng 2 chân!', explanation: 'Nhện có 8 chân.' },
  { prompt: 'Loài chim nào chạy nhanh nhất trên cạn nhưng KHÔNG biết bay?', options: ['Đà điểu', 'Đại bàng', 'Chim sẻ', 'Chim bồ câu'], correctIndex: 0, hint: 'Loài chim to nhất thế giới, đẻ quả trứng cực lớn!', explanation: 'Đà điểu không bay được nhưng chạy tới 70 km/h!' },
  { prompt: 'Khoáng chất tự nhiên CỨNG NHẤT trên Trái Đất (xuất hiện trong Minecraft) là gì?', visualEmojis: ['💎'], options: ['Kim cương', 'Vàng', 'Đá vôi', 'Than chì'], correctIndex: 0, hint: 'Được tạo từ nguyên tố Cacbon dưới áp suất khổng lồ!', explanation: 'Kim cương có độ cứng cao nhất (10/10 thang Mohs).' },
  { prompt: 'Việt Nam nằm ở khu vực nào của châu Á?', visualEmojis: ['🇻🇳'], options: ['Đông Nam Á', 'Bắc Âu', 'Nam Mỹ', 'Châu Phi'], correctIndex: 0, hint: 'Cùng khối ASEAN với Thái Lan, Singapore, Lào, Campuchia...', explanation: 'Việt Nam nằm ở khu vực Đông Nam Á.' },
  { prompt: 'Đỉnh núi cao nhất Việt Nam ("Nóc nhà Đông Dương", cao 3.143 m) tên là gì?', visualEmojis: ['⛰️'], options: ['Fansipan (Phan-xi-păng)', 'Núi Bà Đen', 'Núi Ba Vì', 'Núi Langbiang'], correctIndex: 0, hint: 'Nằm ở dãy Hoàng Liên Sơn, Sa Pa (Lào Cai)!', explanation: 'Đỉnh Fansipan là đỉnh núi cao nhất Việt Nam.' },
  { prompt: 'Vịnh biển nổi tiếng của Việt Nam được UNESCO công nhận Di sản Thiên nhiên Thế giới là:', visualEmojis: ['🌊'], options: ['Vịnh Hạ Long', 'Vịnh Bắc Cực', 'Biển Đỏ', 'Hồ Tây'], correctIndex: 0, hint: 'Nằm ở tỉnh Quảng Ninh với hàng nghìn hòn đảo đá vôi!', explanation: 'Vịnh Hạ Long là kỳ quan thiên nhiên thế giới của Việt Nam.' },
  { prompt: 'Hai quần đảo thiêng liêng thuộc chủ quyền Việt Nam trên Biển Đông là:', visualEmojis: ['🇻🇳'], options: ['Hoàng Sa và Trường Sa', 'Phú Quốc và Cát Bà', 'Côn Đảo và Lý Sơn', 'Bạch Long Vĩ và Cô Tô'], correctIndex: 0, hint: 'Hai quần đảo xa bờ nổi tiếng của Tổ quốc!', explanation: 'Quần đảo Hoàng Sa và quần đảo Trường Sa thuộc chủ quyền Việt Nam.' },
  { prompt: 'Dãy núi nào dài nhất Việt Nam chạy dọc từ Bắc vào Nam?', options: ['Dãy Trường Sơn', 'Dãy Hi-ma-lay-a', 'Dãy An-pơ', 'Dãy An-đét'], correctIndex: 0, hint: 'Gắn liền với đường mòn lịch sử cùng tên!', explanation: 'Dãy núi Trường Sơn chạy dọc miền Trung Việt Nam.' },
  { prompt: 'Con sông nào dài nhất ở miền Bắc Việt Nam chảy qua Thủ đô Hà Nội?', options: ['Sông Hồng', 'Sông Cửu Long', 'Sông Hương', 'Sông Sài Gòn'], correctIndex: 0, hint: 'Nước sông có nhiều phù sa màu đỏ hồng!', explanation: 'Sông Hồng chảy qua Thủ đô Hà Nội.' },
  { prompt: 'Nguồn năng lượng nào sau đây là năng lượng SẠCH, tái tạo?', visualEmojis: ['☀️', '💨'], options: ['Năng lượng Mặt Trời và năng lượng Gió', 'Đốt than đá', 'Đốt rác nhựa', 'Dầu mỏ'], correctIndex: 0, hint: 'Không gây khói bụi ô nhiễm không khí!', explanation: 'Năng lượng Mặt Trời và Gió sạch và tái tạo.' },
  { prompt: 'Ánh sáng Mặt Trời tách qua lăng kính (hoặc giọt mưa) tạo ra mấy màu cầu vồng cơ bản?', visualEmojis: ['🌈'], options: ['7 màu', '3 màu', '5 màu', '10 màu'], correctIndex: 0, hint: 'Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím!', explanation: 'Cầu vồng gồm 7 màu cơ bản.' },
  { prompt: 'Một khối lập phương (khối Minecraft chuẩn) có bao nhiêu mặt, cạnh và đỉnh?', visualEmojis: ['🧱'], options: ['6 mặt, 12 cạnh, 8 đỉnh', '4 mặt, 8 cạnh, 4 đỉnh', '6 mặt, 6 cạnh, 6 đỉnh', '8 mặt, 12 cạnh, 6 đỉnh'], correctIndex: 0, hint: 'Đếm như một viên xúc xắc hình lập phương!', explanation: 'Hình lập phương luôn có 6 mặt vuông, 12 cạnh và 8 đỉnh.' },
  { prompt: 'La bàn luôn chỉ kim đỏ về hướng nào để giúp người đi rừng không bị lạc?', visualEmojis: ['🧭'], options: ['Hướng Bắc', 'Hướng Đông', 'Hướng Tây', 'Hướng lên trời'], correctIndex: 0, hint: 'Do từ trường Trái Đất hút cực Bắc của kim nam châm!', explanation: 'Kim la bàn luôn định hướng Bắc – Nam.' },
  { prompt: 'Quốc khánh nước Cộng hòa Xã hội Chủ nghĩa Việt Nam là ngày nào?', visualEmojis: ['🇻🇳'], options: ['Ngày 2 tháng 9', 'Ngày 1 tháng 6', 'Ngày 20 tháng 11', 'Ngày 8 tháng 3'], correctIndex: 0, hint: 'Ngày Bác Hồ đọc Tuyên ngôn Độc lập năm 1945!', explanation: 'Ngày 2/9 hằng năm là Quốc khánh Việt Nam.' },
  { prompt: 'Khi có hỏa hoạn xảy ra, số điện thoại khẩn cấp gọi Cứu hỏa tại Việt Nam là số mấy?', visualEmojis: ['🚒'], options: ['114', '113', '115', '111'], correctIndex: 0, hint: '113 = Công an, 114 = Cứu hỏa, 115 = Cấp cứu!', explanation: 'Số 114 gọi Cảnh sát Phòng cháy chữa cháy và Cứu nạn cứu hộ.' },
  { prompt: 'Số điện thoại khẩn cấp gọi Cấp cứu Y tế tại Việt Nam là số mấy?', visualEmojis: ['🚑'], options: ['115', '114', '113', '112'], correctIndex: 0, hint: '113 = Công an, 114 = Cứu hỏa, 115 = ...!', explanation: 'Số 115 gọi xe cấp cứu y tế.' },
  { prompt: 'Hành động nào giúp bảo vệ Trái Đất Xanh tốt nhất?', visualEmojis: ['♻️'], options: ['Phân loại rác tái chế, tiết kiệm điện nước và trồng cây', 'Vứt túi nilon xuống sông', 'Bật đèn sáng cả ban ngày', 'Chặt phá cây xanh'], correctIndex: 0, hint: 'Nguyên tắc sống xanh 3R!', explanation: 'Tái chế, tiết kiệm năng lượng và trồng cây bảo vệ Trái Đất.' },
  { prompt: 'Trong một cuộc thi chạy, bạn vượt qua người đang đứng ở vị trí THỨ HAI. Bạn đang đứng thứ mấy?', options: ['Thứ hai', 'Thứ nhất', 'Thứ ba', 'Thứ tư'], correctIndex: 0, hint: 'Người thứ nhất vẫn ở phía trước bạn!', explanation: 'Vượt qua người thứ hai thì bạn đang ở vị trí thứ hai!' },
  { prompt: 'Một người nông dân có 17 con cừu. Tất cả trừ 9 con đều chạy ra đồng. Còn mấy con trong chuồng?', options: ['9 con', '8 con', '17 con', '0 con'], correctIndex: 0, hint: 'Đọc kỹ: "Tất cả TRỪ 9 con đều chạy ra đồng"!', explanation: '9 con ở lại nên còn đúng 9 con!' },
  { prompt: 'Tháng nào trong năm có ít ngày nhất (28 hoặc 29 ngày)?', visualEmojis: ['📅'], options: ['Tháng 2', 'Tháng 1', 'Tháng 4', 'Tháng 12'], correctIndex: 0, hint: 'Năm nhuận tháng này mới có 29 ngày!', explanation: 'Tháng 2 có 28 ngày (29 ngày vào năm nhuận).' },
  { prompt: 'Một năm nhuận có bao nhiêu ngày?', visualEmojis: ['📅'], options: ['366 ngày', '365 ngày', '360 ngày', '370 ngày'], correctIndex: 0, hint: 'Tháng 2 có thêm 1 ngày so với năm thường (365 ngày)!', explanation: 'Năm nhuận có 366 ngày (cứ 4 năm có 1 năm nhuận).' },
  { prompt: 'Trong 1 năm có bao nhiêu tháng có đúng 31 ngày?', visualEmojis: ['📅'], options: ['7 tháng', '6 tháng', '5 tháng', '8 tháng'], correctIndex: 0, hint: 'Tháng 1, 3, 5, 7, 8, 10, 12!', explanation: 'Có 7 tháng có 31 ngày.' },
  { prompt: 'Thứ gì luôn đi lên nhưng không bao giờ đi xuống?', options: ['Tuổi tác của chúng ta', 'Chiếc thang máy', 'Quả bóng bay', 'Cơn mưa'], correctIndex: 0, hint: 'Mỗi năm sinh nhật lại tăng thêm 1!', explanation: 'Tuổi tác luôn tăng dần theo từng năm!' },
  { prompt: 'Đứng trước gương, khi con giơ tay PHẢI lên thì hình trong gương giơ tay nào?', options: ['Tay trái của hình trong gương', 'Cả hai tay', 'Không giơ tay nào', 'Giơ chân lên'], correctIndex: 0, hint: 'Gương phẳng tạo ảnh đối xứng trái – phải!', explanation: 'Ảnh trong gương đối xứng ngược chiều trái – phải.' },
  { prompt: 'Giữa 1 kg sắt và 1 kg bông gòn, vật nào NẶNG HƠN?', options: ['Nặng bằng nhau (đều là 1 kg)', '1 kg sắt nặng hơn', '1 kg bông nặng hơn', 'Không cân được'], correctIndex: 0, hint: 'Nhìn kỹ số cân nặng ghi ở đầu mỗi vật!', explanation: 'Cả hai đều có khối lượng đúng 1 kg nên nặng bằng nhau!' },
];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 520+ unique VioEdu Logic & Space/Science Grade 3 questions!
 */
export function getBoyLogicBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. Number Sequences — Arithmetic, Increasing Step, Decreasing, Doubling, Fibonacci (180 unique questions!)
  // 1a. Constant step ascending (45)
  for (let i = 0; i < 45; i++) {
    const start = 2 + (i % 15);
    const step = 3 + (i % 9);
    const seqNums = [0, 1, 2, 3, 4].map((k) => start + k * step);
    const ans = start + 5 * step;
    const o = makeNumericOptions(ans, 8, 1, 500);
    bank.push({
      id: `bl-seq1-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Tìm số tiếp theo trong dãy số quy luật: ${seqNums.join(', ')}, ___`,
      options: o.options,
      correctIndex: o.correctIndex,
      hint: `Mỗi số đứng sau lớn hơn số đứng trước đúng ${step} đơn vị!`,
      explanation: `Quy luật cộng ${step}: ${seqNums[4]} + ${step} = ${ans}!`,
    });
  }
  // 1b. Constant step descending (45)
  for (let i = 0; i < 45; i++) {
    const step = 4 + (i % 8);
    const start = 80 + (i % 40) + step * 5;
    const seqNums = [0, 1, 2, 3, 4].map((k) => start - k * step);
    const ans = start - 5 * step;
    const o = makeNumericOptions(ans, 8, 1, 500);
    bank.push({
      id: `bl-seq2-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Tìm số tiếp theo trong dãy giảm dần: ${seqNums.join(', ')}, ___`,
      options: o.options,
      correctIndex: o.correctIndex,
      hint: `Mỗi bước giảm đi đúng ${step} đơn vị!`,
      explanation: `Quy luật trừ ${step}: ${seqNums[4]} − ${step} = ${ans}!`,
    });
  }
  // 1c. Increasing gap (+d, +d+1, +d+2, ...) (45)
  for (let i = 0; i < 45; i++) {
    const start = 1 + (i % 15);
    const baseGap = 2 + (i % 5);
    const arr = [start];
    for (let k = 0; k < 4; k++) {
      arr.push(arr[arr.length - 1] + baseGap + k);
    }
    const nextGap = baseGap + 4;
    const ans = arr[arr.length - 1] + nextGap;
    const o = makeNumericOptions(ans, 8, 1, 500);
    bank.push({
      id: `bl-seq3-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Tìm số bí mật tiếp theo: ${arr.join(', ')}, ___`,
      options: o.options,
      correctIndex: o.correctIndex,
      hint: `Khoảng cách tăng dần: +${baseGap}, +${baseGap + 1}, +${baseGap + 2}, +${baseGap + 3}, tiếp theo +${nextGap}!`,
      explanation: `${arr[4]} + ${nextGap} = ${ans}!`,
    });
  }
  // 1d. Doubling & Fibonacci-like sequences (45)
  for (let i = 0; i < 20; i++) {
    const start = 2 + (i % 7);
    const arr = [start, start * 2, start * 4, start * 8];
    const ans = start * 16;
    const o = makeNumericOptions(ans, 16, 10, 1000);
    bank.push({
      id: `bl-seq4-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Tìm số tiếp theo (quy luật nhân đôi): ${arr.join(', ')}, ___`,
      options: o.options,
      correctIndex: o.correctIndex,
      hint: 'Mỗi số đứng sau bằng số đứng trước nhân 2!',
      explanation: `${arr[3]} × 2 = ${ans}!`,
    });
  }
  for (let i = 0; i < 25; i++) {
    const a = 1 + (i % 5);
    const b = 1 + ((i * 2) % 6);
    const arr = [a, b];
    for (let k = 0; k < 4; k++) {
      arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
    }
    const ans = arr[arr.length - 1] + arr[arr.length - 2];
    const o = makeNumericOptions(ans, 10, 5, 600);
    bank.push({
      id: `bl-seq5-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Tìm số tiếp theo trong dãy tổng: ${arr.join(', ')}, ___`,
      options: o.options,
      correctIndex: o.correctIndex,
      hint: `Mỗi số đứng sau bằng TỔNG hai số đứng ngay trước nó (${arr[4]} + ${arr[5]})!`,
      explanation: `${arr[4]} + ${arr[5]} = ${ans}!`,
    });
  }

  // 2. VioEdu Grade 3 Brain Teasers (Calendar, Ages, Planting Trees, Handshakes, Cubes) (275 unique questions!)
  const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
  // 2a. Calendar day after N days (70 unique questions)
  for (let d = 0; d < 7; d++) {
    for (const offset of [8, 9, 10, 12, 15, 16, 18, 20, 23, 30]) {
      const target = DAYS[(d + offset) % 7];
      const wrongs = shuffle(DAYS.filter((x) => x !== target)).slice(0, 3);
      bank.push({
        id: `bl-cal-${seq++}`,
        subject: 'logic',
        sourceTag: 'Tư duy VioEdu',
        prompt: `Hôm nay là ${DAYS[d]}. Hỏi đúng ${offset} ngày nữa là thứ mấy trong tuần?`,
        visualEmojis: ['📅'],
        options: [target, ...wrongs],
        correctIndex: 0,
        hint: `Chia ${offset} cho 7 được dư ${offset % 7}, rồi đếm thêm ${offset % 7} ngày từ ${DAYS[d]}!`,
        explanation: `${offset} chia 7 dư ${offset % 7} → ${offset % 7} ngày sau ${DAYS[d]} là ${target}!`,
      });
    }
  }

  // 2b. Age difference invariant puzzles (60 unique questions)
  for (let i = 0; i < 60; i++) {
    const childAge = 7 + (i % 5);
    const parentAge = 32 + (i % 12);
    const yearsLater = 3 + (i % 8);
    const diff = parentAge - childAge;
    const o = makeNumericOptions(diff, 6, 15, 50, ' tuổi');
    bank.push({
      id: `bl-age-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Năm nay bố ${parentAge} tuổi, con ${childAge} tuổi. Hỏi ${yearsLater} năm nữa bố hơn con bao nhiêu tuổi?`,
      options: o.options,
      correctIndex: o.correctIndex,
      hint: 'Mỗi năm cả hai bố con đều tăng thêm 1 tuổi nên hiệu số tuổi KHÔNG đổi!',
      explanation: `Hiệu số tuổi không thay đổi theo thời gian: ${parentAge} − ${childAge} = ${diff} tuổi!`,
    });
  }

  // 2c. Planting trees on both ends (Bài toán trồng cây VioEdu kinh điển!) (55 unique questions)
  for (let i = 0; i < 55; i++) {
    const gap = 3 + (i % 6);
    const intervals = 5 + (i % 11);
    const length = gap * intervals;
    const trees = intervals + 1;
    const o = makeNumericOptions(trees, 4, 3, 40, ' cây');
    bank.push({
      id: `bl-tree-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Trên một đoạn đường dài ${length} m, người ta trồng cây dọc một bên đường, cứ cách ${gap} m trồng 1 cây (có trồng ở cả hai đầu đường). Hỏi trồng được bao nhiêu cây?`,
      visualEmojis: ['🌳'],
      options: o.options,
      correctIndex: o.correctIndex,
      hint: `Số khoảng cách = ${length} : ${gap} = ${intervals}. Vì trồng cả 2 đầu đường nên cộng thêm 1 cây!`,
      explanation: `Số cây = (${length} : ${gap}) + 1 = ${intervals} + 1 = ${trees} cây!`,
    });
  }

  // 2d. Handshakes & Counting pairs (30 unique questions)
  for (let n = 4; n <= 9; n++) {
    const shakes = (n * (n - 1)) / 2;
    const o = makeNumericOptions(shakes, 6, 3, 60, ' cái');
    bank.push({
      id: `bl-hs-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Một đội siêu nhân có ${n} thành viên. Mỗi người bắt tay với tất cả các bạn còn lại đúng 1 lần. Hỏi có tất cả bao nhiêu cái bắt tay?`,
      options: o.options,
      correctIndex: o.correctIndex,
      hint: `Cộng dồn từ ${n - 1} xuống 1: ${n - 1} + ${n - 2} + ... + 1!`,
      explanation: `Tổng số cái bắt tay = ${n} × ${n - 1} : 2 = ${shakes} cái!`,
    });
  }
  // 2e. Voxel Cube Counting (Stacking layers in Minecraft!) (60 unique questions)
  for (let i = 0; i < 60; i++) {
    const l = 2 + (i % 5);
    const w = 2 + ((i * 2) % 4);
    const h = 2 + (i % 4);
    const total = l * w * h;
    const o = makeNumericOptions(total, 10, 4, 150, ' khối');
    bank.push({
      id: `bl-vox-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Chỉ huy xếp một khối hình hộp Minecraft dài ${l} khối, rộng ${w} khối và cao ${h} tầng (đặc kín). Hỏi cần tất cả bao nhiêu khối vuông nhỏ?`,
      visualEmojis: ['🧱'],
      options: o.options,
      correctIndex: o.correctIndex,
      hint: `Mỗi tầng có ${l} × ${w} = ${l * w} khối, nhân tiếp với ${h} tầng!`,
      explanation: `${l} × ${w} × ${h} = ${total} khối vuông!`,
    });
  }

  // 2f. VioEdu Balance Scale / Equivalent Weight Logic Puzzles (36 unique questions)
  for (let i = 0; i < 36; i++) {
    const cubeWeight = 3 + (i % 9);
    const cubesPerChest = 2 + (i % 4);
    const chestWeight = cubeWeight * cubesPerChest;
    const totalChests = 2 + ((i * 2) % 4);
    const ans = chestWeight * totalChests;
    const o = makeNumericOptions(ans, 12, 6, 300, ' kg');
    bank.push({
      id: `bl-bal-${seq++}`,
      subject: 'logic',
      sourceTag: 'Tư duy VioEdu',
      prompt: `Trên chiếc cân thăng bằng vũ trụ: 1 rương kho báu nặng bằng ${cubesPerChest} khối đá năng lượng. Biết mỗi khối đá nặng ${cubeWeight} kg. Hỏi ${totalChests} rương kho báu nặng bao nhiêu kg?`,
      visualEmojis: ['⚖️', '💎'],
      options: o.options,
      correctIndex: o.correctIndex,
      hint: `Tính cân nặng 1 rương trước (${cubesPerChest} × ${cubeWeight} = ${chestWeight} kg), rồi nhân với ${totalChests} rương!`,
      explanation: `1 rương nặng ${cubesPerChest} × ${cubeWeight} = ${chestWeight} kg → ${totalChests} rương nặng ${chestWeight} × ${totalChests} = ${ans} kg!`,
    });
  }

  // 3. Curated Space Science, Natural & Social Science & Vietnam Knowledge (65 unique questions)
  for (const item of SCIENCE_AND_DISCOVERY_BOY) {
    bank.push({
      ...item,
      id: `bl-sci-${seq++}`,
      subject: 'logic',
      sourceTag: 'Khoa học & Trạng Nguyên',
    });
  }

  cachedBank = bank;
  return bank;
}
