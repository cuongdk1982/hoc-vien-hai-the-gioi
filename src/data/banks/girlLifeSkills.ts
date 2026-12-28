import { QuizQuestion } from '../../types';

interface BehaviorItem {
  action: string;
  good: boolean;
  emoji: string;
  reason: string;
  topic: string;
}

const GIRL_BEHAVIORS: BehaviorItem[] = [
  { action: 'Rửa tay bằng xà phòng trước khi ăn cơm', good: true, emoji: '🧼', reason: 'Rửa tay sạch giúp diệt vi khuẩn, bảo vệ bụng không bị đau!', topic: 'Vệ sinh' },
  { action: 'Rửa tay sạch sau khi đi vệ sinh', good: true, emoji: '🚰', reason: 'Rửa tay sau khi đi vệ sinh giúp cơ thể luôn sạch khỏe.', topic: 'Vệ sinh' },
  { action: 'Đánh răng sáng và tối trước khi đi ngủ', good: true, emoji: '🪥', reason: 'Đánh răng 2 lần mỗi ngày giúp răng trắng sáng, không bị sâu răng!', topic: 'Vệ sinh' },
  { action: 'Bỏ rác vào đúng thùng rác', good: true, emoji: '🗑️', reason: 'Bỏ rác đúng nơi quy định giúp nhà cửa và công viên sạch đẹp.', topic: 'Môi trường' },
  { action: 'Nói lời "Cảm ơn" khi được giúp đỡ hoặc tặng quà', good: true, emoji: '🙏', reason: 'Nói cảm ơn thể hiện sự lễ phép và lòng biết ơn.', topic: 'Lễ phép' },
  { action: 'Nói lời "Xin lỗi" khi lỡ làm sai hoặc va vào bạn', good: true, emoji: '💐', reason: 'Biết nhận lỗi và xin lỗi là em bé rất dũng cảm và ngoan ngoãn.', topic: 'Lễ phép' },
  { action: 'Khoanh tay chào ông bà, bố mẹ khi đi học về', good: true, emoji: '👋', reason: 'Chào hỏi người lớn là nét đẹp lễ phép của bé ngoan.', topic: 'Lễ phép' },
  { action: 'Đội mũ bảo hiểm và cài quai khi ngồi xe máy', good: true, emoji: '⛑️', reason: 'Mũ bảo hiểm bảo vệ đầu của bé luôn an toàn trên đường.', topic: 'Giao thông' },
  { action: 'Dừng lại ngay khi thấy đèn giao thông màu đỏ', good: true, emoji: '🚦', reason: 'Đèn đỏ là tín hiệu dừng lại để đảm bảo an toàn giao thông.', topic: 'Giao thông' },
  { action: 'Nắm tay bố mẹ khi qua đường ở vạch kẻ trắng', good: true, emoji: '🚸', reason: 'Đi cùng người lớn ở vạch kẻ đường giúp bé qua đường an toàn.', topic: 'Giao thông' },
  { action: 'Cất gọn đồ chơi vào hộp sau khi chơi xong', good: true, emoji: '🧸', reason: 'Cất đồ chơi gọn gàng giúp phòng sạch đẹp và không bị vấp ngã.', topic: 'Tự lập' },
  { action: 'Ăn nhiều rau xanh và uống đủ nước lọc mỗi ngày', good: true, emoji: '🥦', reason: 'Rau xanh và nước lọc giúp bé cao lớn và ít bị ốm.', topic: 'Sức khỏe' },
  { action: 'Che miệng bằng khuỷu tay hoặc khăn giấy khi ho, hắt hơi', good: true, emoji: '🤧', reason: 'Che miệng khi ho giúp không lây vi khuẩn sang người khác.', topic: 'Vệ sinh' },
  { action: 'Xếp hàng ngay ngắn chờ đến lượt mình ở cầu trượt', good: true, emoji: '🎢', reason: 'Xếp hàng giúp các bạn chơi vui vẻ và không xô đẩy nhau.', topic: 'Giao tiếp' },
  { action: 'Chia sẻ đồ chơi với bạn bè và anh chị em', good: true, emoji: '🤝', reason: 'Chia sẻ giúp tình bạn và tình anh em thêm gắn bó, vui vẻ.', topic: 'Giao tiếp' },
  { action: 'Tắt đèn, tắt quạt khi ra khỏi phòng', good: true, emoji: '💡', reason: 'Tắt điện khi không dùng giúp tiết kiệm điện và bảo vệ Trái Đất.', topic: 'Môi trường' },
  { action: 'Khóa vòi nước chặt sau khi rửa tay xong', good: true, emoji: '💧', reason: 'Tiết kiệm nước sạch là việc làm rất tốt!', topic: 'Môi trường' },
  { action: 'Từ chối nhận kẹo bánh từ người lạ mặt', good: true, emoji: '🛡️', reason: 'Không nhận đồ ăn hay đi theo người lạ để giữ an toàn cho bản thân.', topic: 'An toàn' },
  { action: 'Gọi bố mẹ giúp khi muốn lấy đồ ở trên cao', good: true, emoji: '🪜', reason: 'Không tự leo trèo cao sẽ tránh bị ngã đau.', topic: 'An toàn' },
  { action: 'Ngồi thẳng lưng, giữ mắt cách sách vừa đủ khi học bài', good: true, emoji: '🪑', reason: 'Ngồi đúng tư thế giúp bảo vệ đôi mắt sáng và cột sống khỏe.', topic: 'Sức khỏe' },
  { action: 'Chọc tay hoặc que kim loại vào ổ cắm điện', good: false, emoji: '⚡', reason: 'Ổ điện cực kỳ nguy hiểm, có thể gây điện giật — tuyệt đối không chạm vào!', topic: 'An toàn' },
  { action: 'Chạy nhảy nghịch ngợm gần bếp đang nấu nóng', good: false, emoji: '🔥', reason: 'Gần bếp nóng rất dễ bị bỏng, bé cần tránh xa khu vực nấu nướng.', topic: 'An toàn' },
  { action: 'Đi theo người lạ khi họ rủ đi mua đồ chơi', good: false, emoji: '🚨', reason: 'Tuyệt đối không bao giờ đi theo người lạ mà không có bố mẹ đồng ý!', topic: 'An toàn' },
  { action: 'Vứt vỏ bánh kẹo bừa bãi xuống sân công viên', good: false, emoji: '🍬', reason: 'Vứt rác bừa bãi làm bẩn môi trường, bé hãy bỏ vào thùng rác nhé.', topic: 'Môi trường' },
  { action: 'Ngậm đồ chơi nhỏ hoặc đồng xu vào miệng', good: false, emoji: '⚠️', reason: 'Đồ chơi nhỏ có nhiều vi khuẩn và rất dễ gây hóc, nghẹn nguy hiểm.', topic: 'An toàn' },
  { action: 'Vừa ăn cơm vừa chạy nhảy nô đùa', good: false, emoji: '🍚', reason: 'Chạy nhảy khi ăn rất dễ bị sặc hoặc đau bụng.', topic: 'Sức khỏe' },
  { action: 'Cắt ngang hàng, chen lấn xô đẩy các bạn', good: false, emoji: '🙅', reason: 'Chen lấn có thể làm bạn bị ngã và không lịch sự.', topic: 'Giao tiếp' },
  { action: 'Nói dối bố mẹ khi lỡ làm vỡ cốc', good: false, emoji: '💔', reason: 'Bé ngoan hãy trung thực nhận lỗi để bố mẹ hướng dẫn và dọn mảnh vỡ an toàn.', topic: 'Trung thực' },
  { action: 'Chơi dao, kéo sắc nhọn một mình', good: false, emoji: '✂️', reason: 'Dao kéo sắc rất dễ làm đứt tay, chỉ dùng kéo đầu tròn khi có người lớn bên cạnh.', topic: 'An toàn' },
  { action: 'Dụi tay bẩn trực tiếp lên mắt', good: false, emoji: '👀', reason: 'Tay bẩn có vi khuẩn dễ làm đỏ mắt, đau mắt.', topic: 'Vệ sinh' },
  { action: 'Leo trèo lên lan can ban công hoặc cửa sổ cao', good: false, emoji: '🏢', reason: 'Ban công và cửa sổ cao rất nguy hiểm, tuyệt đối không leo trèo!', topic: 'An toàn' },
  { action: 'Đánh nhau hoặc trêu chọc làm bạn khóc', good: false, emoji: '😢', reason: 'Chúng ta cần yêu thương, giúp đỡ bạn bè chứ không làm bạn buồn.', topic: 'Giao tiếp' },
  { action: 'Uống nước ngọt có ga thay hoàn toàn nước lọc', good: false, emoji: '🥤', reason: 'Nước ngọt nhiều đường dễ sâu răng, nước lọc mới tốt nhất cho bé.', topic: 'Sức khỏe' },
  { action: 'Ăn nhiều kẹo ngọt xong đi ngủ không đánh răng', good: false, emoji: '🍭', reason: 'Đường bám trên răng qua đêm sẽ làm sâu răng đau nhức lắm.', topic: 'Vệ sinh' },
  { action: 'Tự ý mở cửa cho người lạ khi chỉ có bé ở nhà', good: false, emoji: '🚪', reason: 'Không mở cửa cho người lạ khi bố mẹ không có nhà để đảm bảo an toàn.', topic: 'An toàn' },
  { action: 'Bẻ cành cây, ngắt hoa trong công viên', good: false, emoji: '🌺', reason: 'Hoa lá trong công viên là để mọi người cùng ngắm, không nên ngắt phá.', topic: 'Môi trường' },
  { action: 'La hét ồn ào trong thư viện hoặc rạp chiếu phim', good: false, emoji: '🤫', reason: 'Nơi công cộng cần giữ trật tự để tôn trọng mọi người xung quanh.', topic: 'Lễ phép' },
  { action: 'Ném đồ chơi mạnh vào người khác khi tức giận', good: false, emoji: '😡', reason: 'Khi giận, bé hãy hít thở sâu và nói cảm xúc của mình chứ không ném đồ.', topic: 'Cảm xúc' },
  { action: 'Chơi gần ao hồ, sông suối sâu mà không có người lớn', good: false, emoji: '🌊', reason: 'Nước sâu rất nguy hiểm, bé chỉ bơi ở bể bơi an toàn có bố mẹ đi cùng.', topic: 'An toàn' },
  { action: 'Xem điện thoại quá gần mắt trong phòng tối', good: false, emoji: '📱', reason: 'Nhìn màn hình quá gần trong bóng tối dễ gây cận thị và mỏi mắt.', topic: 'Sức khỏe' },
];

const GIRL_SCENARIOS: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  {
    sourceTag: 'Kỹ Năng Sống • An toàn',
    prompt: 'Nếu bị lạc bố mẹ trong siêu thị, con nên làm gì trước tiên?',
    visualEmojis: ['🏬', '👮', '📢'],
    options: [
      'Đứng yên tại chỗ an toàn và nhờ cô chú mặc đồng phục siêu thị / bảo vệ giúp',
      'Đi theo một người lạ ngoài đường',
      'Tự chạy ra ngoài đường lớn tìm',
      'Trốn vào gầm kệ hàng không nói với ai',
    ],
    correctIndex: 0,
    hint: 'Ai là người mặc đồng phục làm việc ở siêu thị?',
    explanation: 'Khi bị lạc, con hãy bình tĩnh đứng ở nơi sáng, nhờ nhân viên mặc đồng phục hoặc bảo vệ siêu thị gọi loa cho bố mẹ!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Giao thông',
    prompt: 'Khi đèn giao thông chuyển sang MÀU XANH, xe cộ sẽ làm gì?',
    visualEmojis: ['🟢', '🚗', '🚲'],
    options: ['Được phép đi tiếp', 'Phải dừng lại ngay', 'Quay đầu lại', 'Bấm còi thật to'],
    correctIndex: 0,
    hint: 'Đèn đỏ dừng lại, đèn xanh thì sao nhỉ?',
    explanation: 'Đèn đỏ dừng lại, đèn vàng đi chậm chuẩn bị dừng, đèn xanh được đi!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Giao thông',
    prompt: 'Khi muốn sang đường, bé cần đi ở đâu cùng bố mẹ?',
    visualEmojis: ['🚸', '🚶‍♀️'],
    options: ['Trên vạch kẻ trắng dành cho người đi bộ', 'Chạy cắt ngang bất cứ chỗ nào', 'Đi giữa lòng đường', 'Chạy thật nhanh sau đuôi xe tải'],
    correctIndex: 0,
    hint: 'Trên đường có những vạch sơn trắng xếp song song.',
    explanation: 'Vạch kẻ trắng (vạch ngựa vằn) là lối đi an toàn dành riêng cho người đi bộ!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Vệ sinh',
    prompt: 'Rửa tay đúng cách bằng xà phòng nên kéo dài ít nhất bao lâu?',
    visualEmojis: ['🧼', '🙌', '⏱️'],
    options: ['Khoảng 20–30 giây (bằng hát 2 lần bài Chúc mừng sinh nhật)', '1 giây là đủ', 'Chỉ cần nhúng nước không cần xà phòng', 'Không cần rửa tay'],
    correctIndex: 0,
    hint: 'Đủ thời gian chà sạch lòng bàn tay, mu bàn tay và các kẽ ngón tay.',
    explanation: 'Rửa tay đủ 6 bước với xà phòng trong 20–30 giây giúp đánh bay vi khuẩn!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Sức khỏe',
    prompt: 'Số điện thoại khẩn cấp gọi Cứu Hỏa khi có cháy ở Việt Nam là số nào?',
    visualEmojis: ['🚒', '🔥', '📞'],
    options: ['114', '111', '999', '100'],
    correctIndex: 0,
    hint: '113 Công an, 114 Cứu hỏa, 115 Cấp cứu.',
    explanation: 'Hãy ghi nhớ: 113 gọi Công an, 114 gọi Cứu hỏa, 115 gọi Cấp cứu!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • An toàn',
    prompt: 'Số điện thoại khẩn cấp gọi Công An ở Việt Nam là số nào?',
    visualEmojis: ['🚓', '👮', '📞'],
    options: ['113', '114', '115', '123'],
    correctIndex: 0,
    hint: 'Số đầu tiên trong bộ ba 113 - 114 - 115.',
    explanation: '113 là số điện thoại khẩn cấp gọi lực lượng Công an bảo vệ!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Sức khỏe',
    prompt: 'Số điện thoại khẩn cấp gọi Xe Cấp Cứu ở Việt Nam là số nào?',
    visualEmojis: ['🚑', '🏥', '📞'],
    options: ['115', '113', '114', '108'],
    correctIndex: 0,
    hint: 'Số cuối trong bộ ba 113 - 114 - 115.',
    explanation: '115 là số gọi Xe Cấp Cứu y tế khẩn cấp!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • An toàn',
    prompt: 'Khi trời có sấm sét và mưa giông lớn, bé nên ở đâu để an toàn?',
    visualEmojis: ['⛈️', '⚡', '🏠'],
    options: ['Vào trong nhà kín và tránh xa cửa sổ', 'Đứng trú dưới gốc cây to ngoài đồng', 'Chạy ra sân tắm mưa', 'Cầm ô sắt đi giữa bãi đất trống'],
    correctIndex: 0,
    hint: 'Sét rất dễ đánh vào cây cao ngoài trời!',
    explanation: 'Trong nhà kín là nơi an toàn nhất khi có sấm sét; tuyệt đối không trú dưới gốc cây to.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Lễ phép',
    prompt: 'Khi người lớn đưa cho con một món quà bằng hai tay, con nên nhận như thế nào?',
    visualEmojis: ['🎁', '🙌'],
    options: ['Đón nhận bằng hai tay và nói "Con cảm ơn ạ!"', 'Giật lấy bằng một tay rồi chạy đi', 'Không nói gì cả', 'Ném xuống đất'],
    correctIndex: 0,
    hint: 'Bé ngoan luôn nhận bằng hai tay và lễ phép cảm ơn.',
    explanation: 'Nhận quà bằng hai tay kèm lời cảm ơn thật lễ phép và đáng yêu!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Cảm xúc',
    prompt: 'Khi con cảm thấy rất tức giận vì đồ chơi bị rơi hỏng, cách nào giúp con bình tĩnh nhất?',
    visualEmojis: ['😌', '🌬️', '💖'],
    options: ['Hít thở thật sâu 3 lần rồi nhờ bố mẹ xem giúp', 'Khóc la và đập phá thêm đồ chơi', 'Đổ lỗi cho bạn khác', 'Đấm vào tường'],
    correctIndex: 0,
    hint: 'Hít thở sâu giúp trái tim dịu lại ngay!',
    explanation: 'Hít thở sâu 3 lần giúp con bình tĩnh và dễ tìm cách sửa lại đồ chơi hơn.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Bảo vệ bản thân',
    prompt: 'Quy tắc đồ lót dạy bé điều gì?',
    visualEmojis: ['🛡️', '🩱', '💖'],
    options: [
      'Không ai được phép chạm vào vùng riêng tư được che bởi đồ lót của bé (trừ bố mẹ/bác sĩ khi khám có bố mẹ bên cạnh)',
      'Ai chạm vào cũng được',
      'Chỉ cần giữ bí mật không nói với bố mẹ',
      'Phải mặc đồ lót đi học',
    ],
    correctIndex: 0,
    hint: 'Cơ thể của con là của riêng con, cần được tôn trọng và bảo vệ.',
    explanation: 'Quy tắc đồ lót giúp bé bảo vệ vùng riêng tư và luôn kể ngay cho bố mẹ nếu có ai làm bé khó chịu!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Môi trường',
    prompt: 'Chai nhựa uống hết nước nên bỏ vào thùng rác loại nào để tái chế?',
    visualEmojis: ['🧴', '♻️'],
    options: ['Thùng rác tái chế', 'Vứt xuống sông', 'Đốt ngoài sân', 'Vứt ra bãi cỏ'],
    correctIndex: 0,
    hint: 'Chai nhựa có thể tái chế thành đồ dùng mới đấy!',
    explanation: 'Phân loại chai nhựa vào thùng rác tái chế giúp bảo vệ Trái Đất xanh sạch.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Tự lập',
    prompt: 'Buổi tối trước khi đi ngủ, bé lớp 1 nên tự làm việc nào giúp bố mẹ?',
    visualEmojis: ['🎒', '📚', '🌙'],
    options: ['Xếp sách vở, hộp bút vào cặp sẵn sàng cho ngày mai', 'Vứt sách vở bừa khắp sàn', 'Chờ sáng mai cuống cuồng tìm cặp', 'Thức thật khuya xem tivi'],
    correctIndex: 0,
    hint: 'Chuẩn bị từ tối giúp buổi sáng đi học thật vui vẻ!',
    explanation: 'Tự soạn cặp sách từ tối hôm trước là thói quen tự lập siêu giỏi của học sinh lớp 1!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Sức khỏe',
    prompt: 'Khi bị muỗi đốt hoặc côn trùng cắn ngứa, bé nên làm gì?',
    visualEmojis: ['🦟', '🧴'],
    options: ['Rửa sạch nhẹ và nhờ bố mẹ bôi kem dịu ngứa', 'Gãi thật mạnh đến chảy máu', 'Bôi bùn đất lên', 'Không nói cho ai biết'],
    correctIndex: 0,
    hint: 'Gãi mạnh sẽ làm xước da và đau rát.',
    explanation: 'Nhờ bố mẹ bôi kem dịu vết đốt giúp hết ngứa nhanh và không làm trầy xước da.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • An toàn',
    prompt: 'Khi thấy một chú chó lạ không có chủ đang gầm gừ, con nên làm gì?',
    visualEmojis: ['🐕', '⚠️'],
    options: ['Bình tĩnh đi tránh ra xa, không trêu chọc hay chạy hoảng loạn', 'Chạy lại kéo đuôi chú chó', 'Ném đá vào chú chó', 'Hét to sát mặt chú chó'],
    correctIndex: 0,
    hint: 'Không làm chó lạ giật mình hay tức giận.',
    explanation: 'Giữ khoảng cách an toàn và không trêu chọc chó lạ giúp bé không bị cắn.',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Giao tiếp',
    prompt: 'Khi thấy bạn cùng lớp bị ngã ở sân trường, con nên làm gì?',
    visualEmojis: ['🤝', '💖', '🏫'],
    options: ['Chạy lại đỡ bạn dậy, hỏi thăm và gọi cô giáo nếu bạn đau', 'Cười nhạo bạn', 'Bỏ chạy đi chỗ khác', 'Đứng nhìn không giúp'],
    correctIndex: 0,
    hint: 'Bạn bè tốt luôn quan tâm và giúp đỡ nhau.',
    explanation: 'Đỡ bạn dậy và báo cô giáo thể hiện tấm lòng nhân ái và tinh thần đoàn kết!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Vệ sinh',
    prompt: 'Trước khi ăn táo hoặc nho tươi, chúng ta cần làm gì?',
    visualEmojis: ['🍎', '🍇', '💧'],
    options: ['Rửa thật sạch dưới vòi nước sạch', 'Ăn luôn không cần rửa', 'Chùi vào áo rồi ăn', 'Thả xuống sàn rồi nhặt lên'],
    correctIndex: 0,
    hint: 'Trái cây có thể dính bụi bẩn từ ngoài chợ hoặc vườn.',
    explanation: 'Rửa sạch hoa quả dưới vòi nước giúp loại bỏ bụi bẩn, ăn vừa ngon vừa sạch!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Gia đình',
    prompt: 'Khi bố mẹ đang bận nấu cơm, bé 6 tuổi có thể giúp việc gì an toàn?',
    visualEmojis: ['🍽️', '🏠', '💖'],
    options: ['Xếp đũa, khăn ăn lên bàn hoặc nhặt rau cùng mẹ', 'Tự bật bếp ga đun nước sôi', 'Dùng dao to thái thịt', 'Nghịch bật lửa trong bếp'],
    correctIndex: 0,
    hint: 'Chọn việc nhẹ nhàng, không đụng vào lửa hay dao sắc nhé.',
    explanation: 'Xếp bát đũa, nhặt rau giúp bố mẹ vừa an toàn vừa rèn sự khéo léo!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • An toàn',
    prompt: 'Nếu thấy khói bốc lên trong nhà có mùi khét, con cần làm gì?',
    visualEmojis: ['💨', '🚪', '🏃‍♀️'],
    options: ['Báo ngay cho người lớn, cúi thấp người thoát ra ngoài và gọi 114', 'Trốn vào trong tủ quần áo', 'Ngồi yên xem chuyện gì xảy ra', 'Lấy chăn phủ lên đầu ngồi trong phòng'],
    correctIndex: 0,
    hint: 'Khói thường bay lên cao, ở sát mặt đất sẽ dễ thở hơn.',
    explanation: 'Báo người lớn ngay, cúi thấp tránh khói và chạy ra nơi an toàn ngoài trời!',
  },
  {
    sourceTag: 'Kỹ Năng Sống • Giấc ngủ',
    prompt: 'Bé 6 tuổi nên đi ngủ vào khoảng mấy giờ tối để khỏe mạnh và cao lớn?',
    visualEmojis: ['🌙', '🛏️', '😴'],
    options: ['Khoảng 21 giờ (9 giờ tối)', '12 giờ đêm', '2 giờ sáng', 'Không cần ngủ'],
    correctIndex: 0,
    hint: 'Ngủ sớm giúp não bộ thông minh và cơ thể mau lớn!',
    explanation: 'Đi ngủ sớm khoảng 21 giờ giúp bé ngủ đủ 10 tiếng, sáng dậy tỉnh táo học giỏi!',
  },
];

let cachedBank: QuizQuestion[] | null = null;

export function getGirlLifeSkillsBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const list: QuizQuestion[] = [];
  let idx = 1;

  // 1. Direct scenarios
  for (const s of GIRL_SCENARIOS) {
    list.push({ id: `gl-s-${idx++}`, subject: 'lifeskills', ...s });
  }

  // 2. Behavior sorting (Nên làm vs Không nên làm)
  for (const b of GIRL_BEHAVIORS) {
    list.push({
      id: `gl-b-${idx++}`,
      subject: 'lifeskills',
      sourceTag: `Kỹ Năng Sống • ${b.topic}`,
      prompt: `Hành vi sau đây là NÊN LÀM hay KHÔNG NÊN LÀM?\n"${b.action}"`,
      speechText: `Hành vi: ${b.action}. Theo con, điều này nên làm hay không nên làm?`,
      visualEmojis: [b.emoji],
      options: ['✅ Nên làm (Việc tốt, an toàn)', '❌ Không nên làm (Nguy hiểm / Chưa ngoan)'],
      correctIndex: b.good ? 0 : 1,
      hint: b.good ? 'Việc này giúp bé ngoan, khỏe mạnh và an toàn đấy!' : 'Hãy nghĩ xem việc này có gây nguy hiểm hay làm ai buồn không?',
      explanation: b.reason,
    });
  }

  // 3. Pick the GOOD habit among 3 bad habits (40 generated combos)
  const goodOnes = GIRL_BEHAVIORS.filter((b) => b.good);
  const badOnes = GIRL_BEHAVIORS.filter((b) => !b.good);
  for (let i = 0; i < goodOnes.length; i++) {
    const g = goodOnes[i];
    const b1 = badOnes[i % badOnes.length];
    const b2 = badOnes[(i + 5) % badOnes.length];
    const b3 = badOnes[(i + 11) % badOnes.length];
    const rawOpts = [g.action, b1.action, b2.action, b3.action];
    const shift = i % 4;
    const rotated = rawOpts.map((_, k) => rawOpts[(k + shift) % 4]);
    const correctIndex = rotated.indexOf(g.action);
    list.push({
      id: `gl-good-${idx++}`,
      subject: 'lifeskills',
      sourceTag: `Kỹ Năng Sống • ${g.topic}`,
      prompt: 'Chọn hành vi ĐÚNG và NGOAN trong các việc sau nhé:',
      visualEmojis: [g.emoji, '🌟'],
      options: rotated,
      correctIndex,
      hint: `Hãy tìm việc làm tốt liên quan đến "${g.topic.toLowerCase()}" nhé!`,
      explanation: `${g.action} — ${g.reason}`,
    });
  }

  // 4. Pick the UNSAFE / BAD habit to avoid (20 combos)
  for (let i = 0; i < badOnes.length; i++) {
    const bad = badOnes[i];
    const g1 = goodOnes[i % goodOnes.length];
    const g2 = goodOnes[(i + 4) % goodOnes.length];
    const g3 = goodOnes[(i + 9) % goodOnes.length];
    const rawOpts = [bad.action, g1.action, g2.action, g3.action];
    const shift = (i + 1) % 4;
    const rotated = rawOpts.map((_, k) => rawOpts[(k + shift) % 4]);
    const correctIndex = rotated.indexOf(bad.action);
    list.push({
      id: `gl-avoid-${idx++}`,
      subject: 'lifeskills',
      sourceTag: `Kỹ Năng Sống • Phòng tránh`,
      prompt: 'Việc làm nào sau đây bé CẦN TRÁNH (không nên làm)?',
      visualEmojis: ['⚠️', bad.emoji],
      options: rotated,
      correctIndex,
      hint: 'Có 3 việc tốt và 1 việc nguy hiểm/chưa ngoan. Hãy tìm việc cần tránh!',
      explanation: `Cần tránh "${bad.action}" vì: ${bad.reason}`,
    });
  }

  cachedBank = list;
  return list;
}
