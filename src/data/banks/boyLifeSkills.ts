import { QuizQuestion } from '../../types';

interface BoyBehavior {
  action: string;
  good: boolean;
  emoji: string;
  reason: string;
  topic: string;
}

const BOY_BEHAVIORS: BoyBehavior[] = [
  { action: 'Giữ bí mật mật khẩu, địa chỉ nhà và số điện thoại khi dùng Internet', good: true, emoji: '🔐', reason: 'Không chia sẻ thông tin cá nhân trên mạng giúp bảo vệ an toàn cho cả gia đình.', topic: 'An toàn mạng' },
  { action: 'Hỏi ý kiến bố mẹ trước khi tải trò chơi hoặc bấm vào đường link lạ', good: true, emoji: '💻', reason: 'Link lạ có thể chứa virus hoặc lừa đảo; hỏi bố mẹ trước là cách làm thông minh.', topic: 'An toàn mạng' },
  { action: 'Đội mũ bảo hiểm chuẩn và cài quai chắc chắn khi đi xe đạp/xe máy', good: true, emoji: '🪖', reason: 'Mũ bảo hiểm bảo vệ não bộ cực kỳ hiệu quả khi tham gia giao thông.', topic: 'Giao thông' },
  { action: 'Nhường ghế cho người già, phụ nữ mang thai và em nhỏ trên xe buýt', good: true, emoji: '🚌', reason: 'Nhường ghế là hành động văn minh, nhân ái đáng tự hào.', topic: 'Ứng xử' },
  { action: 'Phân loại rác hữu cơ và rác tái chế (giấy, lon, chai nhựa)', good: true, emoji: '♻️', reason: 'Phân loại rác giúp tái chế tài nguyên và giảm ô nhiễm Trái Đất.', topic: 'Môi trường' },
  { action: 'Lập thời khóa biểu cân bằng giữa học tập, vận động thể thao và nghỉ ngơi', good: true, emoji: '📅', reason: 'Quản lý thời gian tốt giúp học hiệu quả mà vẫn có thời gian vui chơi.', topic: 'Tự lập' },
  { action: 'Nhặt đồ rơi và trả lại người đánh mất hoặc giao cho thầy cô/bảo vệ', good: true, emoji: '🏅', reason: 'Trung thực và nhặt được của rơi trả người đánh mất là phẩm chất quý giá.', topic: 'Trung thực' },
  { action: 'Giúp đỡ em nhỏ và chia sẻ công việc nhà vừa sức (quét nhà, tưới cây)', good: true, emoji: '🧹', reason: 'Làm việc nhà giúp con rèn tính tự lập và yêu thương gia đình hơn.', topic: 'Gia đình' },
  { action: 'Kiểm tra kỹ phích cắm, tắt các thiết bị điện không dùng trước khi ra ngoài', good: true, emoji: '🔌', reason: 'Vừa tiết kiệm điện vừa phòng chống nguy cơ chập cháy.', topic: 'Phòng cháy' },
  { action: 'Uống đủ nước và khởi động kỹ trước khi đá bóng hoặc bơi lội', good: true, emoji: '⚽', reason: 'Khởi động giúp cơ bắp dẻo dai, tránh bị chuột rút và chấn thương.', topic: 'Sức khỏe' },
  { action: 'Lắng nghe ý kiến của các bạn khi làm việc nhóm trên lớp', good: true, emoji: '🤝', reason: 'Tôn trọng và lắng nghe nhau giúp nhóm hoàn thành nhiệm vụ xuất sắc.', topic: 'Làm việc nhóm' },
  { action: 'Báo ngay cho bố mẹ hoặc thầy cô nếu thấy bạn bị bắt nạt', good: true, emoji: '🛡️', reason: 'Lên tiếng nhờ người lớn can thiệp giúp bảo vệ bạn bè an toàn.', topic: 'Ứng xử' },
  { action: 'Ghi nhớ số điện thoại của bố mẹ và địa chỉ nhà mình', good: true, emoji: '📱', reason: 'Rất cần thiết trong tình huống khẩn cấp hoặc khi bị lạc.', topic: 'An toàn' },
  { action: 'Nghỉ mắt 20 giây nhìn ra xa sau mỗi 20 phút dùng máy tính/máy tính bảng', good: true, emoji: '👀', reason: 'Quy tắc 20-20-20 giúp chống mỏi mắt và ngăn ngừa cận thị!', topic: 'Sức khỏe' },
  { action: 'Tự dọn góc học tập gọn gàng và kiểm tra bài tập trước khi đi ngủ', good: true, emoji: '📚', reason: 'Góc học tập ngăn nắp giúp tập trung cao hơn và không quên đồ dùng.', topic: 'Tự lập' },
  { action: 'Nói cảm ơn bác bảo vệ, cô lao công và chú giao hàng', good: true, emoji: '🌟', reason: 'Mọi nghề nghiệp đều đáng quý và xứng đáng được tôn trọng.', topic: 'Ứng xử' },
  { action: 'Tiết kiệm tiền mừng tuổi vào ống heo cho mục tiêu có ích', good: true, emoji: '🐷', reason: 'Học cách tiết kiệm từ nhỏ giúp rèn tư duy tài chính thông minh.', topic: 'Tự lập' },
  { action: 'Đứng tránh sang một bên nhường đường khi nghe còi xe cứu thương, cứu hỏa', good: true, emoji: '🚑', reason: 'Xe ưu tiên đang làm nhiệm vụ cứu người khẩn cấp, luôn phải nhường đường!', topic: 'Giao thông' },
  { action: 'Chụp ảnh thẻ căn cước của bố mẹ hoặc địa chỉ nhà gửi cho người lạ quen qua game', good: false, emoji: '🚨', reason: 'Rất nguy hiểm! Tuyệt đối không gửi ảnh giấy tờ hay địa chỉ cho người lạ trên mạng.', topic: 'An toàn mạng' },
  { action: 'Đi xe đạp dàn hàng ba, thả hai tay đùa giỡn trên đường', good: false, emoji: '🚲', reason: 'Dàn hàng và thả tay rất dễ gây tai nạn giao thông nghiêm trọng.', topic: 'Giao thông' },
  { action: 'Chế giễu, đặt biệt danh xấu cho bạn trên lớp hoặc trên mạng', good: false, emoji: '🚫', reason: 'Trêu chọc ngoại hình hay bắt nạt làm tổn thương sâu sắc đến bạn bè.', topic: 'Ứng xử' },
  { action: 'Tự ý dùng tay ướt rút phích cắm điện hoặc bật công tắc', good: false, emoji: '⚡', reason: 'Nước dẫn điện! Tay ướt chạm vào đồ điện cực kỳ dễ bị điện giật.', topic: 'An toàn điện' },
  { action: 'Dùng nước dội trực tiếp vào đám cháy do chập điện', good: false, emoji: '🔥', reason: 'Nước dẫn điện làm điện giật nguy hiểm hơn! Phải ngắt cầu dao và gọi 114.', topic: 'Phòng cháy' },
  { action: 'Rủ bạn ra sông, hồ sâu hoặc công trình xây dựng chơi một mình', good: false, emoji: '🌊', reason: 'Ao hồ sâu và công trường tiềm ẩn nguy cơ đuối nước, sập đổ rất nguy hiểm.', topic: 'An toàn' },
  { action: 'Lén lấy tiền hoặc đồ dùng của người khác không xin phép', good: false, emoji: '❌', reason: 'Lấy đồ không xin phép là hành vi không trung thực, vi phạm quy tắc đạo đức.', topic: 'Trung thực' },
  { action: 'Vừa sạc điện thoại/máy tính bảng vừa chơi game liên tục', good: false, emoji: '🔋', reason: 'Vừa sạc vừa dùng làm máy nóng dễ gây chai pin hoặc cháy nổ nguy hiểm.', topic: 'An toàn điện' },
  { action: 'Bấm vào quảng cáo "Nhận 9999 kim cương miễn phí" và nhập tài khoản của bố mẹ', good: false, emoji: '🎣', reason: 'Đó là bẫy lừa đảo (phishing) đánh cắp tài khoản trên mạng!', topic: 'An toàn mạng' },
  { action: 'Tự ý uống thuốc của người lớn khi thấy hơi mệt', good: false, emoji: '💊', reason: 'Thuốc cần uống đúng liều theo chỉ định của bác sĩ và bố mẹ, không tự ý uống.', topic: 'Sức khỏe' },
  { action: 'Đùa nghịch bấm chuông báo cháy giả hoặc gọi đùa số 113/114/115', good: false, emoji: '📢', reason: 'Gọi đùa số khẩn cấp làm cản trở việc cứu người thật và là hành vi vi phạm pháp luật.', topic: 'Pháp luật' },
  { action: 'Bỏ bữa sáng thường xuyên để ngủ nướng', good: false, emoji: '🥐', reason: 'Bữa sáng cung cấp năng lượng quan trọng nhất cho não bộ học tập cả buổi sáng.', topic: 'Sức khỏe' },
  { action: 'Thấy rác nhựa trên bãi biển nhưng lại vứt thêm vỏ lon xuống cát', good: false, emoji: '🏖️', reason: 'Rác nhựa trôi ra biển gây hại cho cá, rùa biển và làm ô nhiễm đại dương.', topic: 'Môi trường' },
  { action: 'Nói chuyện riêng, cười đùa ồn ào khi đang chào cờ hoặc trong giờ học', good: false, emoji: '🏫', reason: 'Cần giữ thái độ nghiêm trang khi chào cờ và tập trung trong giờ học.', topic: 'Ứng xử' },
  { action: 'Đi thang máy một mình mà nhảy mạnh hoặc cạy cửa thang máy', good: false, emoji: '🛗', reason: 'Nhảy trong thang máy dễ làm kẹt thang hoặc kích hoạt phanh khẩn cấp rất nguy hiểm.', topic: 'An toàn' },
  { action: 'Đổ lỗi cho em nhỏ khi mình lỡ làm hỏng đồ đạc', good: false, emoji: '😔', reason: 'Anh lớn gương mẫu cần dũng cảm nhận lỗi và cùng khắc phục.', topic: 'Trung thực' },
  { action: 'Thức đến nửa đêm chơi điện tử làm sáng hôm sau mệt mỏi', good: false, emoji: '🌙', reason: 'Thiếu ngủ làm giảm trí nhớ, hại mắt và chậm phát triển chiều cao.', topic: 'Sức khỏe' },
  { action: 'Đốt giấy, đốt lá khô gần khu vực có đồ dễ cháy', good: false, emoji: '🧯', reason: 'Lửa nhỏ có thể lan nhanh thành hỏa hoạn lớn, trẻ em tuyệt đối không nghịch lửa.', topic: 'Phòng cháy' },
];

const BOY_SCENARIOS: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  {
    sourceTag: 'Kỹ Năng Sống • Phòng cháy',
    prompt: 'Khi phát hiện hỏa hoạn có nhiều khói trong tòa nhà, cách thoát hiểm ĐÚNG là gì?',
    visualEmojis: ['🔥', '🧯', '🚪'],
    options: [
      'Dùng khăn ướt che mũi miệng, cúi thấp người men theo tường ra cầu thang bộ',
      'Chạy ngay vào thang máy bấm xuống tầng 1',
      'Quay lại phòng lấy đồ chơi và sách vở',
      'Mở toang tất cả cửa sổ để gió thổi mạnh vào đám cháy',
    ],
    correctIndex: 0,
    hint: 'Tuyệt đối không dùng thang máy khi cháy vì có thể mất điện bị kẹt!',
    explanation: 'Khi cháy luôn dùng cầu thang bộ, che mũi bằng khăn ướt và cúi thấp tránh khí độc.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • An toàn mạng',
    prompt: 'Một người lạ trong game nhắn tin: "Cho anh tên trường và mật khẩu để anh nạp quà miễn phí nhé!". Con nên làm gì?',
    visualEmojis: ['🎮', '🛡️', '💬'],
    options: [
      'Từ chối ngay, chặn người đó và báo cho bố mẹ biết',
      'Gửi ngay mật khẩu để nhận quà',
      'Chỉ gửi tên trường và giờ tan học',
      'Hẹn gặp người đó ngoài cổng trường',
    ],
    correctIndex: 0,
    hint: 'Quà miễn phí đổi lấy thông tin cá nhân luôn là chiêu trò lừa đảo!',
    explanation: 'Tuyệt đối không cung cấp mật khẩu, trường học hay hẹn gặp người lạ quen qua mạng.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Sơ cứu',
    prompt: 'Nếu lỡ bị bỏng nhẹ do chạm vào nắp nồi nóng, việc đầu tiên cần làm là gì?',
    visualEmojis: ['💧', '🩹'],
    options: [
      'Xả nhẹ nước mát sạch lên vết bỏng 10–15 phút và báo bố mẹ',
      'Bôi kem đánh răng hoặc nước mắm lên vết bỏng',
      'Chườm đá lạnh trực tiếp thật lâu',
      'Chọc vỡ vết phồng rộp ngay',
    ],
    correctIndex: 0,
    hint: 'Nước mát sạch là cách làm dịu vết bỏng chuẩn y khoa nhất!',
    explanation: 'Xả nước mát sạch 10–15 phút giúp hạ nhiệt da; không bôi kem đánh răng hay nước mắm vì dễ nhiễm trùng.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Sơ cứu',
    prompt: 'Khi bạn bị chảy máu cam nhẹ, tư thế sơ cứu đúng là gì?',
    visualEmojis: ['🩸', '🪑'],
    options: [
      'Ngồi hơi cúi đầu về phía trước, bóp nhẹ hai cánh mũi và thở bằng miệng',
      'Ngửa cổ thật mạnh ra phía sau',
      'Nằm ngửa xuống sàn nhà',
      'Chạy thật nhanh ra sân',
    ],
    correctIndex: 0,
    hint: 'Ngửa cổ ra sau sẽ làm máu chảy ngược xuống họng gây sặc!',
    explanation: 'Hơi cúi đầu về trước và ấn nhẹ cánh mũi 5–10 phút giúp cầm máu an toàn.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • An toàn điện',
    prompt: 'Khi thấy dây điện bị đứt rơi xuống vũng nước ngoài đường sau cơn bão, con cần làm gì?',
    visualEmojis: ['⚡', '⛈️', '🚧'],
    options: [
      'Tránh xa ít nhất 10 mét, cảnh báo mọi người và nhờ người lớn gọi điện lực',
      'Bước qua vũng nước thật nhanh',
      'Lấy cành cây tươi gạt dây điện sang một bên',
      'Cầm dây điện bỏ lên vỉa hè',
    ],
    correctIndex: 0,
    hint: 'Nước và cành cây tươi đều dẫn điện rất mạnh!',
    explanation: 'Phải tránh xa khu vực dây điện đứt ít nhất 10m và báo ngay người lớn xử lý.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Giao thông',
    prompt: 'Đi xe đạp trên đường phố Việt Nam, con phải đi ở phần đường nào?',
    visualEmojis: ['🚲', '🛣️'],
    options: ['Đi sát mép đường bên phải hoặc làn dành cho xe thô sơ', 'Đi bên trái cho dễ nhìn xe đối diện', 'Đi vào làn ô tô cho rộng', 'Đi ngược chiều để nhanh hơn'],
    correctIndex: 0,
    hint: 'Luật giao thông Việt Nam quy định đi về phía tay nào?',
    explanation: 'Ở Việt Nam, mọi phương tiện luôn đi về bên phải theo chiều đi của mình.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Giao thông',
    prompt: 'Biển báo hình tròn, viền đỏ, nền trắng là nhóm biển báo gì?',
    visualEmojis: ['🚫', '🚦'],
    options: ['Biển báo Cấm', 'Biển báo Chỉ dẫn', 'Biển báo Nguy hiểm', 'Biển báo Hiệu lệnh'],
    correctIndex: 0,
    hint: 'Ví dụ biển cấm đi ngược chiều, cấm rẽ trái có hình tròn viền đỏ.',
    explanation: 'Hình tròn viền đỏ là biển báo Cấm; tam giác viền đỏ nền vàng là biển Nguy hiểm!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Giao thông',
    prompt: 'Biển báo hình tam giác đều, viền đỏ, nền vàng là nhóm biển báo gì?',
    visualEmojis: ['⚠️', '🚸'],
    options: ['Biển báo Nguy hiểm (cảnh báo)', 'Biển báo Cấm', 'Biển báo Chỉ dẫn', 'Biển báo Quán ăn'],
    correctIndex: 0,
    hint: 'Ví dụ biển cảnh báo trẻ em qua đường, đường trơn trượt.',
    explanation: 'Tam giác viền đỏ nền vàng cảnh báo các tình huống nguy hiểm phía trước để chú ý quan sát.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Phòng chống đuối nước',
    prompt: 'Nếu thấy bạn bị trượt chân rơi xuống ao sâu, học sinh lớp 3 KHÔNG NÊN làm gì?',
    visualEmojis: ['🏊', '🛟', '📢'],
    options: [
      'Tự nhảy ngay xuống nước cứu khi chưa đủ sức và kỹ năng cứu hộ',
      'Hô hoán thật to gọi người lớn gần đó đến cứu ngay',
      'Ném phao, can nhựa rỗng hoặc đưa sào dài từ trên bờ an toàn cho bạn bám',
      'Gọi cấp cứu 115 khi cần thiết',
    ],
    correctIndex: 0,
    hint: 'Trẻ em tự nhảy xuống dễ bị người đuối nước kéo chìm cùng rất nguy hiểm!',
    explanation: 'Hãy hô gọi người lớn ngay lập tức và ném vật nổi/đưa sào dài từ vị trí an toàn trên bờ!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Môi trường',
    prompt: 'Nguyên tắc 3R bảo vệ môi trường gồm 3 chữ tiếng Anh nào?',
    visualEmojis: ['♻️', '🌍', '🌱'],
    options: [
      'Reduce (Giảm thiểu) – Reuse (Tái sử dụng) – Recycle (Tái chế)',
      'Run – Rest – Read',
      'Red – Rose – Rain',
      'Right – Round – Road',
    ],
    correctIndex: 0,
    hint: 'Giảm rác nhựa, dùng lại túi vải và tái chế giấy/nhựa!',
    explanation: '3R là Reduce (Giảm thiểu), Reuse (Tái sử dụng), Recycle (Tái chế) giúp Trái Đất luôn xanh!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Bảo vệ trẻ em',
    prompt: 'Tổng đài Quốc gia Bảo vệ Trẻ em miễn phí 24/7 tại Việt Nam là số nào?',
    visualEmojis: ['📞', '🛡️', '🇻🇳'],
    options: ['111', '112', '116', '119'],
    correctIndex: 0,
    hint: 'Ba chữ số 1 đứng cạnh nhau!',
    explanation: 'Tổng đài 111 hoạt động miễn phí 24/7 để hỗ trợ và bảo vệ trẻ em trên toàn quốc.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Thang máy',
    prompt: 'Nếu đang đi thang máy mà bất ngờ mất điện bị kẹt bên trong, con cần làm gì?',
    visualEmojis: ['🛗', '🔔'],
    options: [
      'Bình tĩnh bấm nút chuông khẩn cấp / nút gọi cứu hộ và chờ nhân viên kỹ thuật mở cửa',
      'Cố sức cạy mở cửa thang máy rồi trèo ra ngoài',
      'Nhảy thật mạnh cho thang máy chạy tiếp',
      'Đập vỡ đèn bên trong thang máy',
    ],
    correctIndex: 0,
    hint: 'Trong thang máy luôn có nút chuông 🔔 hoặc biểu tượng điện thoại gọi bảo vệ.',
    explanation: 'Giữ bình tĩnh, bấm chuông báo động và tuyệt đối không tự cạy cửa thang máy.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Mắt & Công nghệ',
    prompt: 'Quy tắc 20-20-20 bảo vệ mắt khi dùng máy tính/iPad có nghĩa là gì?',
    visualEmojis: ['👀', '⏱️', '🌿'],
    options: [
      'Sau mỗi 20 phút nhìn màn hình, nhìn ra xa 20 feet (~6 mét) trong ít nhất 20 giây',
      'Chơi 20 tiếng nghỉ 20 phút',
      'Ngồi cách màn hình 20 milimét',
      'Chớp mắt 20 lần rồi thôi',
    ],
    correctIndex: 0,
    hint: 'Nhìn xa giúp cơ mắt được thư giãn sau khi nhìn gần!',
    explanation: 'Cứ 20 phút nhìn xa 6 mét trong 20 giây giúp giảm mỏi mắt và phòng cận thị rất hiệu quả.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Cảm xúc',
    prompt: 'Khi tranh luận với em gái và cả hai đều đang nóng giận, người anh lớp 3 nên làm gì?',
    visualEmojis: ['👫', '💬', '💖'],
    options: [
      'Hít thở bình tĩnh, lắng nghe em nói và cùng tìm cách chia sẻ công bằng',
      'Quát to hơn để em sợ',
      'Giật đồ của em rồi chạy đi',
      'Không nói chuyện với em cả tuần',
    ],
    correctIndex: 0,
    hint: 'Chỉ huy thực thụ luôn biết kiểm soát cảm xúc và giải quyết công bằng!',
    explanation: 'Bình tĩnh lắng nghe và thỏa thuận công bằng giúp hai anh em luôn hòa thuận, vui vẻ.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Học tập',
    prompt: 'Khi gặp một bài Toán lớp 3 rất khó mà làm mãi chưa ra, thái độ nào là đúng nhất?',
    visualEmojis: ['🧠', '📝', '🚀'],
    options: [
      'Đọc kỹ lại đề, thử vẽ sơ đồ tóm tắt hoặc nhờ bố mẹ/thầy cô gợi ý cách hiểu',
      'Chép luôn đáp án của bạn mà không cần hiểu',
      'Xé vở bỏ cuộc không làm nữa',
      'Giấu bài tập không cho ai xem',
    ],
    correctIndex: 0,
    hint: 'Tư duy phát triển: sai hay khó là cơ hội để bộ não mạnh hơn!',
    explanation: 'Kiên trì tóm tắt đề và hỏi gợi ý giúp con thật sự hiểu bản chất bài toán.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Tài chính nhí',
    prompt: 'Con có 50.000đ tiền tiết kiệm và muốn mua một cuốn sách khoa học giá 70.000đ. Con nên làm gì?',
    visualEmojis: ['🐷', '📖', '💰'],
    options: [
      'Tiếp tục tiết kiệm thêm 20.000đ rồi mua món đồ mình thật sự thích',
      'Mua đại món đồ chơi không cần thiết cho hết tiền ngay',
      'Vay tiền bạn mà không có kế hoạch trả',
      'Bỏ cuộc luôn',
    ],
    correctIndex: 0,
    hint: 'Kiên nhẫn tiết kiệm giúp đạt được mục tiêu lớn hơn!',
    explanation: 'Biết lập kế hoạch tiết kiệm là kỹ năng quản lý tài chính cực kỳ hữu ích.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Sức khỏe',
    prompt: 'Nhóm thực phẩm nào cung cấp nhiều vitamin giúp tăng sức đề kháng và sáng mắt?',
    visualEmojis: ['🥕', '🍊', '🥦'],
    options: ['Rau xanh và hoa quả tươi (cà rốt, cam, súp lơ…)', 'Kẹo dẻo và nước ngọt có ga', 'Khoai tây chiên nhiều dầu mỡ', 'Mì gói ăn sống'],
    correctIndex: 0,
    hint: 'Cà rốt có nhiều vitamin A, cam có nhiều vitamin C!',
    explanation: 'Rau củ quả tươi giàu vitamin A, C và chất xơ giúp cơ thể khỏe mạnh, sáng mắt.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Nơi công cộng',
    prompt: 'Khi đi tham quan bảo tàng hoặc khu di tích lịch sử, chúng ta cần tuân thủ điều gì?',
    visualEmojis: ['🏛️', '🤫'],
    options: [
      'Đi nhẹ, nói khẽ, không chạm tay vào hiện vật trưng bày và giữ vệ sinh chung',
      'Chạy đuổi nhau và sờ vào tất cả hiện vật cổ',
      'Vẽ bậy tên mình lên tường làm kỷ niệm',
      'Mang đồ ăn bốc mùi vào ăn ngay cạnh tủ kính',
    ],
    correctIndex: 0,
    hint: 'Hiện vật bảo tàng rất quý giá và dễ hư hỏng nếu bị chạm vào.',
    explanation: 'Tôn trọng quy định bảo tàng thể hiện văn hóa ứng xử văn minh của học sinh.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • An toàn',
    prompt: 'Trước khi ăn một hộp sữa chua hoặc bánh đóng gói, con nên kiểm tra thông tin gì trên bao bì?',
    visualEmojis: ['🥛', '📆'],
    options: ['Hạn sử dụng (HSD/EXP) và tình trạng bao bì còn nguyên vẹn', 'Chỉ cần xem hình vẽ có đẹp không', 'Xem giá tiền có đắt không', 'Không cần xem gì cả'],
    correctIndex: 0,
    hint: 'Đồ ăn hết hạn có thể gây đau bụng, ngộ độc thực phẩm!',
    explanation: 'Luôn kiểm tra hạn sử dụng và bao bì nguyên vẹn giúp bảo vệ sức khỏe hệ tiêu hóa.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Mật khẩu an toàn',
    prompt: 'Trong các mật khẩu sau, mật khẩu nào AN TOÀN hơn cho tài khoản học tập?',
    visualEmojis: ['🔑', '🛡️'],
    options: ['Kết hợp chữ hoa, chữ thường, số và ký hiệu khó đoán (do bố mẹ giữ cùng)', '123456', 'Tên của mình + năm sinh', '000000'],
    correctIndex: 0,
    hint: 'Mật khẩu quá đơn giản như 123456 rất dễ bị đoán trúng.',
    explanation: 'Mật khẩu mạnh kết hợp nhiều loại ký tự giúp bảo vệ tài khoản an toàn trước kẻ xấu.',
  },
];

let cachedBank: QuizQuestion[] | null = null;

export function getBoyLifeSkillsBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const list: QuizQuestion[] = [];
  let idx = 1;

  for (const s of BOY_SCENARIOS) {
    list.push({ id: `bl-s-${idx++}`, subject: 'lifeskills', ...s });
  }

  for (const b of BOY_BEHAVIORS) {
    list.push({
      id: `bl-b-${idx++}`,
      subject: 'lifeskills',
      sourceTag: `Kỹ Năng Sống • ${b.topic}`,
      prompt: `Đánh giá hành vi sau (Nên làm hay Không nên làm):\n"${b.action}"`,
      speechText: `Hành vi: ${b.action}. Theo con, điều này nên làm hay không nên làm?`,
      visualEmojis: [b.emoji],
      options: ['✅ Nên làm (An toàn, văn minh)', '❌ Không nên làm (Nguy hiểm / Sai quy tắc)'],
      correctIndex: b.good ? 0 : 1,
      hint: b.good ? 'Hành động này thể hiện sự văn minh hoặc bảo vệ an toàn.' : 'Hãy chú ý nguy cơ mất an toàn hoặc vi phạm quy tắc ứng xử!',
      explanation: b.reason,
    });
  }

  const goodOnes = BOY_BEHAVIORS.filter((b) => b.good);
  const badOnes = BOY_BEHAVIORS.filter((b) => !b.good);

  for (let i = 0; i < goodOnes.length; i++) {
    const g = goodOnes[i];
    const b1 = badOnes[i % badOnes.length];
    const b2 = badOnes[(i + 4) % badOnes.length];
    const b3 = badOnes[(i + 9) % badOnes.length];
    const rawOpts = [g.action, b1.action, b2.action, b3.action];
    const shift = i % 4;
    const rotated = rawOpts.map((_, k) => rawOpts[(k + shift) % 4]);
    const correctIndex = rotated.indexOf(g.action);
    list.push({
      id: `bl-good-${idx++}`,
      subject: 'lifeskills',
      sourceTag: `Kỹ Năng Sống • ${g.topic}`,
      prompt: 'Hành vi nào sau đây thể hiện bạn nhỏ thông minh, an toàn và văn minh?',
      visualEmojis: [g.emoji, '🛡️'],
      options: rotated,
      correctIndex,
      hint: `Tìm đáp án tích cực thuộc chủ đề "${g.topic}".`,
      explanation: `${g.action} — ${g.reason}`,
    });
  }

  for (let i = 0; i < badOnes.length; i++) {
    const bad = badOnes[i];
    const g1 = goodOnes[i % goodOnes.length];
    const g2 = goodOnes[(i + 3) % goodOnes.length];
    const g3 = goodOnes[(i + 7) % goodOnes.length];
    const rawOpts = [bad.action, g1.action, g2.action, g3.action];
    const shift = (i + 2) % 4;
    const rotated = rawOpts.map((_, k) => rawOpts[(k + shift) % 4]);
    const correctIndex = rotated.indexOf(bad.action);
    list.push({
      id: `bl-avoid-${idx++}`,
      subject: 'lifeskills',
      sourceTag: `Kỹ Năng Sống • Cảnh báo`,
      prompt: 'Hành vi nào sau đây TIỀM ẨN NGUY HIỂM hoặc KHÔNG NÊN LÀM?',
      visualEmojis: ['🚨', bad.emoji],
      options: rotated,
      correctIndex,
      hint: 'Có 3 hành vi tốt và 1 hành vi nguy hiểm/sai quy tắc.',
      explanation: `Cần tránh "${bad.action}" vì: ${bad.reason}`,
    });
  }

  cachedBank = list;
  return list;
}
