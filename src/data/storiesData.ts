import { WorldTheme } from '../types';

export interface StoryPage {
  sceneEmojis: string;
  bgGradient: string;
  text: string;
}

export interface NarratedStory {
  id: string;
  title: string;
  theme: WorldTheme;
  coverEmoji: string;
  requiredTier: number; // Candy-Crush tier 1..4
  tag: string;
  moral: string;
  pages: StoryPage[];
}

export const STORY_LIBRARY: NarratedStory[] = [
  // PRINCESS WORLD: 5 FAIRY TALES
  {
    id: 'story-red-hood',
    title: 'Cô Bé Quàng Khăn Đỏ',
    theme: 'princess',
    coverEmoji: '🧣',
    requiredTier: 1,
    tag: 'Cổ tích kinh điển',
    moral: 'Luôn nghe lời mẹ dặn, không la cà dọc đường và tuyệt đối không tin lời người lạ!',
    pages: [
      {
        sceneEmojis: '👧🧣🧺🏡',
        bgGradient: 'linear-gradient(135deg, #ffe4e6, #fef3c7)',
        text: 'Ngày xửa ngày xưa, có một cô bé xinh xắn lúc nào cũng đội chiếc khăn choàng màu đỏ tươi bà ngoại tặng, nên ai cũng gọi em là Cô Bé Quàng Khăn Đỏ.',
      },
      {
        sceneEmojis: '🍰🥛🌲🛤️',
        bgGradient: 'linear-gradient(135deg, #dcfce7, #fef9c3)',
        text: 'Một sáng nắng đẹp, mẹ nhờ Khăn Đỏ mang giỏ bánh thơm và sữa sang thăm bà bị ốm. Mẹ dặn kỹ: "Con đi thẳng đường lớn, đừng nói chuyện với người lạ nhé!"',
      },
      {
        sceneEmojis: '🐺🌸🦋🌲',
        bgGradient: 'linear-gradient(135deg, #fce7f3, #e0f2fe)',
        text: 'Vào rừng, một con Sói gian ác giả vờ ngọt ngào hỏi thăm đường tới nhà bà, rồi rủ Khăn Đỏ hái hoa dọc đường để nó chạy tắt đến nhà bà trước.',
      },
      {
        sceneEmojis: '🏠🛏️🐺❗',
        bgGradient: 'linear-gradient(135deg, #fee2e2, #ffedd5)',
        text: 'Đến nhà bà, Khăn Đỏ tinh mắt nhận ra tai to, mắt to và răng sắc nhọn lạ thường! Cô bé vội chạy ra cửa hô to gọi bác thợ săn gần đó.',
      },
      {
        sceneEmojis: '🪓🦸‍♀️👵🎉',
        bgGradient: 'linear-gradient(135deg, #fef3c7, #dcfce7)',
        text: 'Bác thợ săn dũng cảm chạy tới đuổi Sói đi và cứu được hai bà cháu an toàn. Từ đó, Khăn Đỏ luôn ghi nhớ lời mẹ dặn và cảnh giác trước người lạ!',
      },
    ],
  },
  {
    id: 'story-turtle-rabbit',
    title: 'Rùa Và Thỏ Thi Chạy',
    theme: 'princess',
    coverEmoji: '🐢',
    requiredTier: 1,
    tag: 'Ngụ ngôn hay nhất',
    moral: 'Chậm mà chắc, kiên trì không bỏ cuộc sẽ chiến thắng tính kiêu ngạo, chủ quan!',
    pages: [
      {
        sceneEmojis: '🐇💨🐢🌿',
        bgGradient: 'linear-gradient(135deg, #ecfccb, #fef9c3)',
        text: 'Trong khu rừng xanh mát, Thỏ nổi tiếng chạy nhanh như gió nên hay khoe khoang, trêu chọc bác Rùa bước đi chậm rãi.',
      },
      {
        sceneEmojis: '🏁🦊📣🌳',
        bgGradient: 'linear-gradient(135deg, #e0f2fe, #fce7f3)',
        text: 'Rùa mỉm cười hiền hòa rủ Thỏ thi chạy tới gốc cây cổ thụ. Các bạn trong rừng hò reo cổ vũ khi trọng tài Cáo hô: "Một, hai, ba… Bắt đầu!"',
      },
      {
        sceneEmojis: '🐇😴🌳🌸',
        bgGradient: 'linear-gradient(135deg, #fef3c7, #fde68a)',
        text: 'Thỏ phóng vút đi bỏ xa Rùa. Nghĩ mình chắc chắn thắng, Thỏ nằm dưới bóng cây râm mát đánh một giấc ngủ trưa ngon lành.',
      },
      {
        sceneEmojis: '🐢💦👣☀️',
        bgGradient: 'linear-gradient(135deg, #dcfce7, #d1fae5)',
        text: 'Còn bác Rùa chẳng hề nản chí, từng bước từng bước kiên trì tiến về phía trước, không nghỉ một giây nào, lặng lẽ vượt qua Thỏ đang ngủ say.',
      },
      {
        sceneEmojis: '🏆🐢👏🐇',
        bgGradient: 'linear-gradient(135deg, #fce7f3, #fef08a)',
        text: 'Khi Thỏ giật mình tỉnh dậy chạy thục mạng thì Rùa đã chạm đích trước trong tiếng vỗ tay vang dội! Thỏ xấu hổ xin lỗi và học được bài học về sự khiêm tốn.',
      },
    ],
  },
  {
    id: 'story-son-tinh',
    title: 'Sơn Tinh Và Thủy Tinh',
    theme: 'princess',
    coverEmoji: '⛰️',
    requiredTier: 2,
    tag: 'Truyền thuyết Việt Nam',
    moral: 'Sức mạnh của lòng kiên trì, sự chuẩn bị chu đáo và ý chí bảo vệ nhân dân!',
    pages: [
      {
        sceneEmojis: '👑👸🏯🌸',
        bgGradient: 'linear-gradient(135deg, #fef3c7, #fce7f3)',
        text: 'Thời vua Hùng Vương thứ mười tám, công chúa Mị Nương xinh đẹp, nết na đến tuổi kén chồng. Có hai chàng trai tài giỏi cùng đến cầu hôn.',
      },
      {
        sceneEmojis: '⛰️✨🌊⚡',
        bgGradient: 'linear-gradient(135deg, #d1fae5, #e0f2fe)',
        text: 'Một người là Sơn Tinh ở vùng núi Tản Viên, vẫy tay hóa ra núi đồi. Người kia là Thủy Tinh ở biển sâu, gọi gió hô mưa làm dâng sóng lớn.',
      },
      {
        sceneEmojis: '🐘🐓🐎🌅',
        bgGradient: 'linear-gradient(135deg, #ffedd5, #fef9c3)',
        text: 'Vua Hùng ra điều kiện ai mang đủ lễ vật quý sớm nhất vào sáng hôm sau sẽ cưới công chúa. Tờ mờ sáng, Sơn Tinh đã chuẩn bị đầy đủ lễ vật đến trước!',
      },
      {
        sceneEmojis: '🌊🌧️⛰️🛡️',
        bgGradient: 'linear-gradient(135deg, #bae6fd, #dcfce7)',
        text: 'Thủy Tinh đến sau tức giận dâng nước đánh Sơn Tinh. Nước dâng lên bao nhiêu, Sơn Tinh lại bình tĩnh dâng núi cao bấy nhiêu bảo vệ dân lành.',
      },
      {
        sceneEmojis: '🌈⛰️🏡💖',
        bgGradient: 'linear-gradient(135deg, #fef3c7, #dcfce7)',
        text: 'Cuối cùng Thủy Tinh kiệt sức đành rút quân. Câu chuyện ca ngợi tinh thần kiên cường trị thủy và giữ gìn quê hương của cha ông ta!',
      },
    ],
  },
  {
    id: 'story-starfruit',
    title: 'Cây Khế Thần Kỳ',
    theme: 'princess',
    coverEmoji: '⭐',
    requiredTier: 3,
    tag: 'Cổ tích Việt Nam',
    moral: 'Ở hiền gặp lành! Sống lương thiện, không tham lam sẽ luôn nhận được hạnh phúc bền lâu.',
    pages: [
      {
        sceneEmojis: '🌳⭐🏡💛',
        bgGradient: 'linear-gradient(135deg, #ecfccb, #fef3c7)',
        text: 'Ngày xưa có hai anh em. Người anh tham lam lấy hết ruộng vườn, chỉ chia cho người em hiền lành một túp lều nhỏ và cây khế ngọt trước sân.',
      },
      {
        sceneEmojis: '🦅⭐✨💬',
        bgGradient: 'linear-gradient(135deg, #e0f2fe, #fef9c3)',
        text: 'Mùa khế chín vàng, một con chim Phượng Hoàng lớn bay đến ăn khế và nói: "Ăn một quả, trả cục vàng, may túi ba gang mang đi mà đựng!"',
      },
      {
        sceneEmojis: '👜🏝️💎🦅',
        bgGradient: 'linear-gradient(135deg, #fef3c7, #fce7f3)',
        text: 'Người em thật thà may đúng chiếc túi ba gang. Chim chở anh ra đảo vàng, anh chỉ lấy vừa đủ túi rồi cảm ơn chim, từ đó gia đình ấm no và hay giúp người nghèo.',
      },
      {
        sceneEmojis: '🎒🎒🎒🦅🌊',
        bgGradient: 'linear-gradient(135deg, #fee2e2, #e0f2fe)',
        text: 'Người anh biết chuyện liền đổi hết nhà lấy cây khế, nhưng lại tham lam may chiếc túi to gấp bốn lần và nhét vàng nặng trĩu khiến chim bay nghiêng ngả.',
      },
      {
        sceneEmojis: '🌈💖🏡🌻',
        bgGradient: 'linear-gradient(135deg, #dcfce7, #fef3c7)',
        text: 'Người anh bị rơi hết túi vàng xuống biển, từ đó nhận ra bài học quý giá: tham lam chỉ mang lại rắc rối, còn sống nhân hậu mới thật sự giàu sang!',
      },
    ],
  },
  {
    id: 'story-tam-cam',
    title: 'Cô Tấm Hiền Lành',
    theme: 'princess',
    coverEmoji: '👠',
    requiredTier: 4,
    tag: 'Cổ tích Hoàng Gia',
    moral: 'Chăm chỉ, hiền hậu và biết yêu thương vạn vật sẽ luôn nhận được phép màu tốt đẹp!',
    pages: [
      {
        sceneEmojis: '👧🐟💧🌿',
        bgGradient: 'linear-gradient(135deg, #fce7f3, #e0f2fe)',
        text: 'Cô Tấm mồ côi mẹ từ nhỏ, rất chăm chỉ và dịu dàng. Tấm nuôi một chú cá Bống nhỏ trong giếng nước, ngày nào cũng để dành cơm gọi: "Bống bống bang bang!"',
      },
      {
        sceneEmojis: '🕊️🍚✨🧚',
        bgGradient: 'linear-gradient(135deg, #fef3c7, #fce7f3)',
        text: 'Đến ngày trẩy hội, mẹ kế bắt Tấm nhặt riêng một thúng thóc trộn gạo mới cho đi. Ông Bụt hiện lên gọi đàn chim sẻ xuống giúp Tấm nhặt xong trong chớp mắt!',
      },
      {
        sceneEmojis: '👗👠🐎🏰',
        bgGradient: 'linear-gradient(135deg, #fbcfe8, #fef08a)',
        text: 'Tấm mặc chiếc áo dài rực rỡ và đôi hài thêu lấp lánh đi dự hội. Lúc qua cầu, cô lỡ đánh rơi một chiếc hài xinh xắn xuống dòng suối.',
      },
      {
        sceneEmojis: '🤴👑👠✨',
        bgGradient: 'linear-gradient(135deg, #fef9c3, #e0f2fe)',
        text: 'Hoàng tử nhặt được chiếc hài tuyệt đẹp liền truyền lệnh ai đi vừa chiếc hài sẽ trở thành hoàng hậu. Bao người thử đều không vừa, chỉ duy nhất cô Tấm đi vừa in!',
      },
      {
        sceneEmojis: '🏰👑💐🎉',
        bgGradient: 'linear-gradient(135deg, #fce7f3, #dcfce7)',
        text: 'Cô Tấm vào cung sống hạnh phúc, luôn yêu thương muôn dân và giữ mãi tấm lòng nhân hậu, chăm chỉ như thuở ban đầu.',
      },
    ],
  },

  // SPACE WORLD: 5 SCIENCE & UNIVERSE ADVENTURES
  {
    id: 'story-apollo11',
    title: 'Hành Trình Lên Mặt Trăng',
    theme: 'space',
    coverEmoji: '🚀',
    requiredTier: 1,
    tag: 'Lịch sử Vũ Trụ',
    moral: 'Ước mơ lớn kết hợp với tri thức Toán học và Khoa học có thể đưa con người chạm tới các vì sao!',
    pages: [
      {
        sceneEmojis: '🚀🔥🌍✨',
        bgGradient: 'linear-gradient(135deg, #0f172a, #1e3a5f)',
        text: 'Tháng 7 năm 1969, tên lửa khổng lồ Saturn V cao bằng tòa nhà 36 tầng gầm vang, đưa tàu vũ trụ Apollo 11 rời khỏi Trái Đất hướng thẳng về Mặt Trăng!',
      },
      {
        sceneEmojis: '👨‍🚀👨‍🚀👨‍🚀🛰️',
        bgGradient: 'linear-gradient(135deg, #102a43, #134e4a)',
        text: 'Trên tàu có ba phi hành gia dũng cảm: Neil Armstrong, Buzz Aldrin và Michael Collins. Họ phải vượt qua quãng đường dài hơn 384.000 km giữa không gian tối đen.',
      },
      {
        sceneEmojis: '🌕🛸⚡📡',
        bgGradient: 'linear-gradient(135deg, #0f172a, #1e293b)',
        text: 'Khi tàu đổ bộ Eagle hạ cánh xuống Biển Tĩnh Lặng trên Mặt Trăng, nhiên liệu chỉ còn đủ cho chưa đầy 30 giây! Nhưng bằng sự bình tĩnh tuyệt vời, họ đã đáp xuống an toàn.',
      },
      {
        sceneEmojis: '👨‍🚀👣🌕🏳️',
        bgGradient: 'linear-gradient(135deg, #0b2545, #1e3a8a)',
        text: 'Neil Armstrong bước chân xuống bề mặt Mặt Trăng và nói câu nổi tiếng: "Đây là bước đi nhỏ của một con người, nhưng là bước tiến khổng lồ của nhân loại!"',
      },
      {
        sceneEmojis: '🪨🔬🌍🏆',
        bgGradient: 'linear-gradient(135deg, #064e3b, #0f172a)',
        text: 'Các phi hành gia mang về 21 kg đá Mặt Trăng quý giá giúp các nhà khoa học hiểu thêm về lịch sử Hệ Mặt Trời. Biết đâu lớn lên, Chỉ Huy cũng sẽ khám phá Sao Hỏa đấy!',
      },
    ],
  },
  {
    id: 'story-solar-tour',
    title: 'Chuyến Du Hành Hệ Mặt Trời',
    theme: 'space',
    coverEmoji: '🪐',
    requiredTier: 1,
    tag: 'Khoa học Vũ Trụ',
    moral: 'Trái Đất là hành tinh xanh duy nhất có sự sống mà ta biết — hãy yêu quý và bảo vệ Trái Đất!',
    pages: [
      {
        sceneEmojis: '☀️🔥🌟🚀',
        bgGradient: 'linear-gradient(135deg, #7c2d12, #1e293b)',
        text: 'Khởi động động cơ ánh sáng! Trung tâm Hệ Mặt Trời là ngôi sao Mặt Trời rực lửa, to đến mức có thể chứa vừa hơn 1 triệu Trái Đất bên trong!',
      },
      {
        sceneEmojis: '☿️♀️🌍♂️',
        bgGradient: 'linear-gradient(135deg, #0f172a, #1d4ed8)',
        text: 'Bốn hành tinh đất đá gần Mặt Trời nhất là Sao Thủy bé nhỏ, Sao Kim nóng rực, Trái Đất xanh ngát đầy sự sống và Sao Hỏa đỏ rực với ngọn núi lửa cao nhất Hệ Mặt Trời.',
      },
      {
        sceneEmojis: '🪐🌪️⚡🧊',
        bgGradient: 'linear-gradient(135deg, #1e293b, #0e7490)',
        text: 'Bay xa hơn nữa, ta gặp hai gã khổng lồ khí là Sao Mộc (hành tinh lớn nhất có cơn bão Đốm Đỏ Lớn) và Sao Thổ nổi tiếng với chiếc vành đai băng đá lấp lánh tuyệt đẹp.',
      },
      {
        sceneEmojis: '🔵❄️🌬️🌌',
        bgGradient: 'linear-gradient(135deg, #082f49, #172554)',
        text: 'Ngoài cùng là Sao Thiên Vương nghiêng mình quay ngang và Sao Hải Vương xanh thẳm với những cơn gió siêu thanh mạnh hơn 2.000 km/giờ!',
      },
      {
        sceneEmojis: '🌍💚🌳🌊',
        bgGradient: 'linear-gradient(135deg, #065f46, #0f172a)',
        text: 'Đi khắp 8 hành tinh kỳ thú, ta càng thấy Trái Đất thật kỳ diệu vì có bầu khí quyển, nước lỏng và rừng cây xanh mát nuôi dưỡng tất cả chúng ta!',
      },
    ],
  },
  {
    id: 'story-dinosaurs',
    title: 'Bí Ẩn Loài Khủng Long',
    theme: 'space',
    coverEmoji: '🦖',
    requiredTier: 2,
    tag: 'Khám phá Trái Đất',
    moral: 'Khoa học giúp ta giải mã quá khứ hàng triệu năm trước từ những manh mối hóa thạch nhỏ nhất!',
    pages: [
      {
        sceneEmojis: '🦖🦕🌋🌿',
        bgGradient: 'linear-gradient(135deg, #064e3b, #1e293b)',
        text: 'Cách đây hơn 66 triệu năm, trước khi con người xuất hiện, Trái Đất là vương quốc của loài Khủng Long — từ T-Rex dũng mãnh đến Brachiosaurus cổ dài cao như tòa nhà 4 tầng.',
      },
      {
        sceneEmojis: '☄️🔥🌌💥',
        bgGradient: 'linear-gradient(135deg, #7f1d1d, #0f172a)',
        text: 'Một ngày nọ, một tiểu hành tinh khổng lồ rộng hơn 10 km lao từ vũ trụ xuống vùng biển Mexico ngày nay, tạo ra vụ nổ rung chuyển cả hành tinh.',
      },
      {
        sceneEmojis: '☁️❄️🌑🌱',
        bgGradient: 'linear-gradient(135deg, #1e293b, #334155)',
        text: 'Bụi dày đặc bay lên che kín ánh nắng Mặt Trời suốt nhiều năm. Trái Đất lạnh giá, cây cối héo úa khiến những loài khủng long khổng lồ không còn đủ thức ăn.',
      },
      {
        sceneEmojis: '🐦🦅🦜✨',
        bgGradient: 'linear-gradient(135deg, #0f766e, #1e3a8a)',
        text: 'Nhưng điều kỳ diệu là một nhánh khủng long nhỏ có lông vũ đã sống sót và tiến hóa qua hàng triệu năm — chính là các loài CHIM đang bay lượn quanh ta hôm nay!',
      },
      {
        sceneEmojis: '🦴🔍🏛️🧠',
        bgGradient: 'linear-gradient(135deg, #1e293b, #065f46)',
        text: 'Nhờ các nhà cổ sinh vật học kiên trì đào tìm hóa thạch, chúng ta mới biết được câu chuyện kỳ vĩ về thế giới cổ đại của Trái Đất.',
      },
    ],
  },
  {
    id: 'story-iss',
    title: 'Một Ngày Trên Trạm Vũ Trụ ISS',
    theme: 'space',
    coverEmoji: '🛰️',
    requiredTier: 3,
    tag: 'Công nghệ Không Gian',
    moral: 'Hợp tác quốc tế và rèn luyện sức khỏe mỗi ngày giúp con người sống và làm việc ngay ngoài vũ trụ!',
    pages: [
      {
        sceneEmojis: '🛰️🌍⚡☀️',
        bgGradient: 'linear-gradient(135deg, #0f172a, #0369a1)',
        text: 'Trạm Vũ Trụ Quốc Tế ISS bay cách mặt đất 400 km với tốc độ 28.000 km/giờ — cứ mỗi 90 phút lại bay trọn một vòng quanh Trái Đất và ngắm 16 lần mặt trời mọc mỗi ngày!',
      },
      {
        sceneEmojis: '👨‍🚀🎈💧🍎',
        bgGradient: 'linear-gradient(135deg, #1e293b, #0f766e)',
        text: 'Trong môi trường không trọng lực, mọi thứ đều bay lơ lửng! Nước biến thành những quả cầu tròn lấp lánh trôi giữa không trung, phi hành gia hút nước bằng ống hút đặc biệt.',
      },
      {
        sceneEmojis: '🏃‍♂️💪🏋️🛰️',
        bgGradient: 'linear-gradient(135deg, #0b2545, #065f46)',
        text: 'Vì không phải bước đi trên mặt đất, cơ bắp và xương sẽ yếu đi rất nhanh. Nên các phi hành gia phải buộc dây đai chạy bộ và tập thể dục suốt 2 giờ mỗi ngày!',
      },
      {
        sceneEmojis: '🌱🔬🧪✨',
        bgGradient: 'linear-gradient(135deg, #134e4a, #1e293b)',
        text: 'Trên trạm ISS, họ còn trồng rau xà lách ngoài vũ trụ và làm hàng trăm thí nghiệm y học, vật liệu mới để phục vụ cuộc sống trên Trái Đất.',
      },
      {
        sceneEmojis: '😴🛌🌌🛰️',
        bgGradient: 'linear-gradient(135deg, #0f172a, #1e1b4b)',
        text: 'Tối đến, phi hành gia chui vào túi ngủ gắn trên tường để không bị trôi va vào bảng điều khiển, mơ những giấc mơ tuyệt đẹp giữa dải ngân hà!',
      },
    ],
  },
  {
    id: 'story-edison',
    title: 'Thomas Edison & Chiếc Bóng Đèn',
    theme: 'space',
    coverEmoji: '💡',
    requiredTier: 4,
    tag: 'Danh nhân Khoa học',
    moral: 'Thất bại chỉ là bước đệm! Kiên trì thử nghiệm và không bỏ cuộc sẽ tạo ra phát minh kỳ diệu!',
    pages: [
      {
        sceneEmojis: '👦❓🔍📚',
        bgGradient: 'linear-gradient(135deg, #1e293b, #92400e)',
        text: 'Từ nhỏ, cậu bé Thomas Edison đã cực kỳ tò mò và luôn đặt câu hỏi "Tại sao?". Cậu lập hẳn một phòng thí nghiệm nhỏ trong tầng hầm nhà mình để tự khám phá khoa học.',
      },
      {
        sceneEmojis: '🕯️🌙🏠💡',
        bgGradient: 'linear-gradient(135deg, #0f172a, #78350f)',
        text: 'Hơn 140 năm trước, buổi tối mọi nhà đều phải thắp nến hoặc đèn dầu vừa tối vừa dễ cháy. Edison ước mơ tạo ra chiếc bóng đèn điện an toàn, sáng rực cho mọi gia đình.',
      },
      {
        sceneEmojis: '🧪❌🔥🔄',
        bgGradient: 'linear-gradient(135deg, #1e293b, #7f1d1d)',
        text: 'Edison cùng cộng sự đã thử nghiệm hàng nghìn loại dây tóc khác nhau nhưng hết lần này đến lần khác sợi dây đều cháy đứt chỉ sau vài phút.',
      },
      {
        sceneEmojis: '🎋⚡💡✨',
        bgGradient: 'linear-gradient(135deg, #064e3b, #ca8a04)',
        text: 'Không hề bỏ cuộc, ông thử sợi tre cacbon hóa trong bóng thủy tinh hút chân không — và kỳ tích đã xảy ra: bóng đèn phát sáng rực rỡ suốt hàng trăm giờ liền!',
      },
      {
        sceneEmojis: '🏙️💡🌟🏆',
        bgGradient: 'linear-gradient(135deg, #0f172a, #0369a1)',
        text: 'Edison cười nói: "Tôi không thất bại 1.000 lần, tôi chỉ vừa tìm ra 1.000 cách chưa hiệu quả!" Tinh thần ấy đã thắp sáng cả thế giới cho tới ngày nay.',
      },
    ],
  },
];
