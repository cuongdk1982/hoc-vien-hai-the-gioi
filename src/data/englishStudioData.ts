import { WorldTheme } from '../types';

export interface BilingualComicPage {
  sceneEmojis: string;
  bgGradient: string;
  enSentence: string;
  viSentence: string;
}

export interface BilingualComic {
  id: string;
  title: string;
  subtitle: string;
  theme: WorldTheme;
  coverEmoji: string;
  wordDict: Record<string, string>; // lowercase word -> Vietnamese meaning
  pages: BilingualComicPage[];
}

export const BILINGUAL_COMICS: BilingualComic[] = [
  {
    id: 'comic-tea-party',
    title: "Lily's Princess Tea Party",
    subtitle: 'Tiệc trà của công chúa Lily (5 tuổi)',
    theme: 'princess',
    coverEmoji: '🫖',
    wordDict: {
      hello: 'xin chào',
      i: 'tớ / mình',
      am: 'là',
      lily: 'Lily',
      this: 'đây',
      is: 'là',
      my: 'của tớ',
      pink: 'màu hồng',
      castle: 'lâu đài',
      look: 'nhìn kìa',
      a: 'một',
      cute: 'dễ thương',
      cat: 'con mèo',
      and: 'và',
      rabbit: 'con thỏ',
      come: 'đến',
      to: 'tới',
      the: '(mạo từ)',
      party: 'bữa tiệc',
      we: 'chúng tớ',
      have: 'có',
      sweet: 'ngọt ngào',
      cake: 'bánh kem',
      red: 'màu đỏ',
      apples: 'những quả táo',
      please: 'xin mời / làm ơn',
      drink: 'uống',
      warm: 'ấm áp',
      milk: 'sữa',
      thank: 'cảm ơn',
      you: 'bạn',
      so: 'rất',
      much: 'nhiều',
      happy: 'vui vẻ',
      friends: 'những người bạn',
      together: 'cùng nhau',
    },
    pages: [
      {
        sceneEmojis: '👸🏰🌸✨',
        bgGradient: 'linear-gradient(135deg, #fce7f3, #fef3c7)',
        enSentence: 'Hello! I am Lily. This is my pink castle.',
        viSentence: 'Xin chào! Tớ là Lily. Đây là lâu đài màu hồng của tớ.',
      },
      {
        sceneEmojis: '🐱🐰🎀🏡',
        bgGradient: 'linear-gradient(135deg, #dcfce7, #fef9c3)',
        enSentence: 'Look! A cute cat and a rabbit come to the party.',
        viSentence: 'Nhìn kìa! Một chú mèo dễ thương và một chú thỏ đến dự tiệc.',
      },
      {
        sceneEmojis: '🎂🍎🍓🧁',
        bgGradient: 'linear-gradient(135deg, #ffedd5, #fce7f3)',
        enSentence: 'We have sweet cake and red apples.',
        viSentence: 'Chúng tớ có bánh kem ngọt ngào và những quả táo đỏ.',
      },
      {
        sceneEmojis: '🫖🥛😊💖',
        bgGradient: 'linear-gradient(135deg, #e0f2fe, #fce7f3)',
        enSentence: 'Please drink warm milk! Thank you so much!',
        viSentence: 'Mời bạn uống sữa ấm nhé! Cảm ơn bạn rất nhiều!',
      },
      {
        sceneEmojis: '👑🐱🐰🎉',
        bgGradient: 'linear-gradient(135deg, #fef3c7, #dcfce7)',
        enSentence: 'We are happy friends together!',
        viSentence: 'Chúng tớ là những người bạn vui vẻ bên nhau!',
      },
    ],
  },
  {
    id: 'comic-magic-star',
    title: 'Pip and the Magic Star',
    subtitle: 'Chú chim Pip và Ngôi sao phép thuật (5 tuổi)',
    theme: 'princess',
    coverEmoji: '⭐',
    wordDict: {
      pip: 'Pip',
      is: 'là',
      a: 'một',
      small: 'nhỏ bé',
      blue: 'màu xanh dương',
      bird: 'chú chim',
      one: 'một',
      night: 'buổi tối',
      sees: 'nhìn thấy',
      bright: 'sáng rực',
      yellow: 'màu vàng',
      star: 'ngôi sao',
      in: 'ở trong / trên',
      the: '(mạo từ)',
      sky: 'bầu trời',
      flies: 'bay',
      up: 'lên',
      high: 'cao',
      with: 'cùng với',
      big: 'to lớn',
      wings: 'đôi cánh',
      hello: 'xin chào',
      little: 'bé nhỏ',
      says: 'nói',
      can: 'có thể',
      we: 'chúng ta',
      play: 'chơi',
      yes: 'có / vâng',
      they: 'họ',
      dance: 'nhảy múa',
      near: 'gần',
      moon: 'Mặt Trăng',
      good: 'chúc ngon',
      sleep: 'ngủ',
      well: 'ngon giấc',
    },
    pages: [
      {
        sceneEmojis: '🐦💙🌿🏡',
        bgGradient: 'linear-gradient(135deg, #e0f2fe, #dcfce7)',
        enSentence: 'Pip is a small blue bird.',
        viSentence: 'Pip là một chú chim nhỏ màu xanh dương.',
      },
      {
        sceneEmojis: '🌙⭐✨👀',
        bgGradient: 'linear-gradient(135deg, #dbeafe, #fef9c3)',
        enSentence: 'One night, Pip sees a bright yellow star in the sky.',
        viSentence: 'Một buổi tối nọ, Pip nhìn thấy một ngôi sao vàng sáng rực trên bầu trời.',
      },
      {
        sceneEmojis: '🐦💨☁️⭐',
        bgGradient: 'linear-gradient(135deg, #e0f2fe, #fce7f3)',
        enSentence: 'Pip flies up high with big wings.',
        viSentence: 'Pip bay lên thật cao với đôi cánh rộng.',
      },
      {
        sceneEmojis: '⭐💬🐦🎶',
        bgGradient: 'linear-gradient(135deg, #fef3c7, #fce7f3)',
        enSentence: 'Hello little star! Can we play? Yes!',
        viSentence: 'Xin chào ngôi sao nhỏ! Chúng mình chơi cùng nhau nhé? Vâng!',
      },
      {
        sceneEmojis: '🌕⭐🐦💤',
        bgGradient: 'linear-gradient(135deg, #e0e7ff, #fef3c7)',
        enSentence: 'They dance near the moon. Good night!',
        viSentence: 'Họ nhảy múa gần Mặt Trăng. Chúc ngủ ngon!',
      },
    ],
  },
  {
    id: 'comic-mars-mission',
    title: 'Max Goes to Mars',
    subtitle: 'Chỉ huy Max bay lên Sao Hỏa (Lớp 3)',
    theme: 'space',
    coverEmoji: '🚀',
    wordDict: {
      captain: 'thuyền trưởng',
      max: 'Max',
      puts: 'đội / mặc',
      on: 'lên',
      his: 'của cậu ấy',
      space: 'vũ trụ',
      helmet: 'mũ bảo hiểm',
      today: 'hôm nay',
      he: 'cậu ấy',
      will: 'sẽ',
      fly: 'bay',
      red: 'màu đỏ',
      rocket: 'tên lửa',
      to: 'tới',
      mars: 'Sao Hỏa',
      three: 'ba',
      two: 'hai',
      one: 'một',
      blast: 'phóng',
      off: 'cất cánh',
      look: 'nhìn kìa',
      out: 'ra ngoài',
      the: '(mạo từ)',
      window: 'cửa sổ',
      earth: 'Trái Đất',
      looks: 'trông có vẻ',
      like: 'giống như',
      a: 'một',
      blue: 'xanh dương',
      ball: 'quả bóng',
      lands: 'hạ cánh',
      safely: 'an toàn',
      and: 'và',
      meets: 'gặp',
      friendly: 'thân thiện',
      robot: 'người máy',
      they: 'họ',
      collect: 'thu thập',
      shiny: 'lấp lánh',
      rocks: 'những viên đá',
      for: 'cho',
      science: 'khoa học',
      great: 'tuyệt vời',
      job: 'công việc / nhiệm vụ',
    },
    pages: [
      {
        sceneEmojis: '👨‍🚀🪖🚀⚡',
        bgGradient: 'linear-gradient(135deg, #0f172a, #1e3a8a)',
        enSentence: 'Captain Max puts on his space helmet. Today he will fly to Mars.',
        viSentence: 'Thuyền trưởng Max đội mũ phi hành gia. Hôm nay cậu ấy sẽ bay tới Sao Hỏa.',
      },
      {
        sceneEmojis: '🚀🔥3️⃣2️⃣1️⃣',
        bgGradient: 'linear-gradient(135deg, #7c2d12, #0f172a)',
        enSentence: 'Three, two, one, blast off!',
        viSentence: 'Ba, hai, một, phóng tên lửa!',
      },
      {
        sceneEmojis: '🪟🌍✨🛰️',
        bgGradient: 'linear-gradient(135deg, #082f49, #0f172a)',
        enSentence: 'Look out the window! Earth looks like a blue ball.',
        viSentence: 'Nhìn ra ngoài cửa sổ kìa! Trái Đất trông giống như một quả bóng xanh.',
      },
      {
        sceneEmojis: '🔴🛸🤖👋',
        bgGradient: 'linear-gradient(135deg, #7f1d1d, #1e293b)',
        enSentence: 'Max lands safely and meets a friendly robot.',
        viSentence: 'Max hạ cánh an toàn và gặp một chú robot thân thiện.',
      },
      {
        sceneEmojis: '💎🪨🔬🏆',
        bgGradient: 'linear-gradient(135deg, #064e3b, #0f172a)',
        enSentence: 'They collect shiny rocks for science. Great job!',
        viSentence: 'Họ thu thập những viên đá lấp lánh cho khoa học. Làm tốt lắm!',
      },
    ],
  },
  {
    id: 'comic-robot-school',
    title: 'Super Robot at School',
    subtitle: 'Chú Robot siêu thông minh đi học (Lớp 3)',
    theme: 'space',
    coverEmoji: '🤖',
    wordDict: {
      robo: 'Robo',
      is: 'là',
      a: 'một',
      smart: 'thông minh',
      robot: 'người máy',
      in: 'ở trong',
      grade: 'lớp',
      three: 'ba',
      every: 'mỗi',
      morning: 'buổi sáng',
      he: 'cậu ấy',
      packs: 'xếp vào cặp',
      his: 'của cậu ấy',
      notebook: 'quyển vở',
      and: 'và',
      pencil: 'bút chì',
      at: 'tại',
      school: 'trường học',
      loves: 'yêu thích',
      math: 'môn Toán',
      english: 'Tiếng Anh',
      during: 'trong lúc',
      break: 'giờ ra chơi',
      time: 'thời gian',
      plays: 'chơi',
      football: 'bóng đá',
      with: 'cùng với',
      friends: 'bạn bè',
      when: 'khi',
      classmates: 'các bạn cùng lớp',
      need: 'cần',
      help: 'giúp đỡ',
      always: 'luôn luôn',
      smiles: 'mỉm cười',
      helps: 'giúp đỡ',
      everyone: 'mọi người',
    },
    pages: [
      {
        sceneEmojis: '🤖🎒📓✏️',
        bgGradient: 'linear-gradient(135deg, #0f172a, #0369a1)',
        enSentence: 'Robo is a smart robot in grade three.',
        viSentence: 'Robo là một chú robot thông minh học lớp ba.',
      },
      {
        sceneEmojis: '🌅🎒📚✨',
        bgGradient: 'linear-gradient(135deg, #1e3a5f, #065f46)',
        enSentence: 'Every morning he packs his notebook and pencil.',
        viSentence: 'Mỗi buổi sáng cậu ấy tự xếp vở và bút chì vào cặp.',
      },
      {
        sceneEmojis: '🏫🧮🗣️💡',
        bgGradient: 'linear-gradient(135deg, #0f172a, #0e7490)',
        enSentence: 'At school he loves math and English.',
        viSentence: 'Ở trường cậu ấy rất yêu thích môn Toán và Tiếng Anh.',
      },
      {
        sceneEmojis: '⚽🏃‍♂️🤖😄',
        bgGradient: 'linear-gradient(135deg, #064e3b, #1e293b)',
        enSentence: 'During break time he plays football with friends.',
        viSentence: 'Vào giờ ra chơi cậu ấy đá bóng cùng bạn bè.',
      },
      {
        sceneEmojis: '🤝💖🤖🏆',
        bgGradient: 'linear-gradient(135deg, #1e293b, #0369a1)',
        enSentence: 'Robo always smiles and helps his classmates!',
        viSentence: 'Robo luôn mỉm cười và giúp đỡ các bạn cùng lớp!',
      },
    ],
  },
];

export interface DialogueReflexItem {
  id: string;
  topic: string;
  speakerEmoji: string;
  promptEn: string;
  promptVi: string;
  modelReplyEn: string;
  modelReplyVi: string;
  optionsEn: string[];
  correctIndex: number;
}

export const DIALOGUE_REFLEXES: DialogueReflexItem[] = [
  {
    id: 'dlg-1',
    topic: 'Chào hỏi',
    speakerEmoji: '👩‍🏫',
    promptEn: 'Hello! How are you today?',
    promptVi: 'Xin chào! Hôm nay con có khỏe không?',
    modelReplyEn: "I'm great, thank you!",
    modelReplyVi: 'Con rất khỏe, cảm ơn cô ạ!',
    optionsEn: ["I'm great, thank you!", 'It is a red pen.', 'My cat is sleeping.', 'Five apples.'],
    correctIndex: 0,
  },
  {
    id: 'dlg-2',
    topic: 'Giới thiệu tuổi',
    speakerEmoji: '🦊',
    promptEn: 'How old are you?',
    promptVi: 'Bạn bao nhiêu tuổi rồi?',
    modelReplyEn: "I'm eight years old.",
    modelReplyVi: 'Tớ tám tuổi rồi.',
    optionsEn: ['My name is Blue.', "I'm eight years old.", 'Yes, I like milk.', 'See you tomorrow!'],
    correctIndex: 1,
  },
  {
    id: 'dlg-3',
    topic: 'Màu sắc yêu thích',
    speakerEmoji: '🎨',
    promptEn: 'What color do you like?',
    promptVi: 'Con thích màu gì nhất?',
    modelReplyEn: 'I like pink and blue.',
    modelReplyVi: 'Con thích màu hồng và màu xanh dương.',
    optionsEn: ['I like pink and blue.', 'I go to school by bike.', 'It is seven o clock.', 'No, thank you.'],
    correctIndex: 0,
  },
  {
    id: 'dlg-4',
    topic: 'Lịch sự cảm ơn',
    speakerEmoji: '🎁',
    promptEn: 'Here is a gift for you!',
    promptVi: 'Tặng con một món quà này!',
    modelReplyEn: 'Thank you very much!',
    modelReplyVi: 'Con cảm ơn rất nhiều ạ!',
    optionsEn: ['Good morning!', 'Thank you very much!', 'Where is the book?', 'I have two dogs.'],
    correctIndex: 1,
  },
  {
    id: 'dlg-5',
    topic: 'Đồ ăn yêu thích',
    speakerEmoji: '🍕',
    promptEn: 'Would you like some orange juice?',
    promptVi: 'Con có muốn uống một chút nước cam không?',
    modelReplyEn: 'Yes, please!',
    modelReplyVi: 'Dạ có, cảm ơn ạ!',
    optionsEn: ['It is sunny.', 'My sister is six.', 'Yes, please!', 'Open your book.'],
    correctIndex: 2,
  },
  {
    id: 'dlg-6',
    topic: 'Thời tiết',
    speakerEmoji: '☀️',
    promptEn: "What's the weather like today?",
    promptVi: 'Thời tiết hôm nay thế nào?',
    modelReplyEn: "It's sunny and warm!",
    modelReplyVi: 'Trời nắng và ấm áp!',
    optionsEn: ["It's sunny and warm!", 'I like football.', 'This is my ruler.', 'She is a doctor.'],
    correctIndex: 0,
  },
  {
    id: 'dlg-7',
    topic: 'Sở thích',
    speakerEmoji: '⚽',
    promptEn: 'What do you do at break time?',
    promptVi: 'Giờ ra chơi con thường làm gì?',
    modelReplyEn: 'I play football with my friends.',
    modelReplyVi: 'Con đá bóng cùng các bạn.',
    optionsEn: ['It is a pencil case.', 'I play football with my friends.', 'Happy birthday!', 'Goodbye!'],
    correctIndex: 1,
  },
  {
    id: 'dlg-8',
    topic: 'Tạm biệt',
    speakerEmoji: '👋',
    promptEn: 'Goodbye! See you tomorrow!',
    promptVi: 'Tạm biệt! Hẹn gặp lại ngày mai nhé!',
    modelReplyEn: 'Bye! See you soon!',
    modelReplyVi: 'Tạm biệt! Hẹn sớm gặp lại!',
    optionsEn: ['My favorite pet is a dog.', 'It is on the table.', 'Bye! See you soon!', 'I am hungry.'],
    correctIndex: 2,
  },
];

export interface IpaSoundCard {
  symbol: string;
  group: 'Nguyên âm đơn' | 'Nguyên âm đôi' | 'Phụ âm hay nhầm';
  tipVi: string;
  examples: { word: string; vi: string; emoji: string }[];
}

export const IPA_SOUNDS: IpaSoundCard[] = [
  {
    symbol: '/iː/',
    group: 'Nguyên âm đơn',
    tipVi: 'Cười tươi kéo khóe miệng sang hai bên, đọc âm "i" kéo dài.',
    examples: [
      { word: 'sheep', vi: 'con cừu', emoji: '🐑' },
      { word: 'tree', vi: 'cái cây', emoji: '🌳' },
    ],
  },
  {
    symbol: '/ɪ/',
    group: 'Nguyên âm đơn',
    tipVi: 'Miệng thả lỏng, đọc âm "i" thật ngắn và gọn.',
    examples: [
      { word: 'ship', vi: 'con tàu', emoji: '🚢' },
      { word: 'fish', vi: 'con cá', emoji: '🐟' },
    ],
  },
  {
    symbol: '/æ/',
    group: 'Nguyên âm đơn',
    tipVi: 'Mở miệng rộng như chữ "a" nhưng phát âm hơi nghiêng sang "e" (a-bẹt).',
    examples: [
      { word: 'cat', vi: 'con mèo', emoji: '🐱' },
      { word: 'apple', vi: 'quả táo', emoji: '🍎' },
    ],
  },
  {
    symbol: '/ʌ/',
    group: 'Nguyên âm đơn',
    tipVi: 'Miệng mở vừa, phát âm ngắn giống chữ "â/ă" tiếng Việt.',
    examples: [
      { word: 'sun', vi: 'Mặt Trời', emoji: '☀️' },
      { word: 'cup', vi: 'cái cốc', emoji: '☕' },
    ],
  },
  {
    symbol: '/uː/',
    group: 'Nguyên âm đơn',
    tipVi: 'Chu môi tròn nhỏ như huýt sáo, đọc âm "u" kéo dài.',
    examples: [
      { word: 'moon', vi: 'Mặt Trăng', emoji: '🌕' },
      { word: 'blue', vi: 'xanh dương', emoji: '🔵' },
    ],
  },
  {
    symbol: '/ɑː/',
    group: 'Nguyên âm đơn',
    tipVi: 'Há miệng to và sâu, kéo dài âm "a" trầm.',
    examples: [
      { word: 'star', vi: 'ngôi sao', emoji: '⭐' },
      { word: 'car', vi: 'ô tô', emoji: '🚗' },
    ],
  },
  {
    symbol: '/eɪ/',
    group: 'Nguyên âm đôi',
    tipVi: 'Đọc nối mượt từ "ê" sang "i" (ây).',
    examples: [
      { word: 'cake', vi: 'bánh kem', emoji: '🎂' },
      { word: 'rain', vi: 'cơn mưa', emoji: '🌧️' },
    ],
  },
  {
    symbol: '/aɪ/',
    group: 'Nguyên âm đôi',
    tipVi: 'Đọc nối mượt từ "a" sang "i" (ai).',
    examples: [
      { word: 'kite', vi: 'con diều', emoji: '🪁' },
      { word: 'sky', vi: 'bầu trời', emoji: '🌌' },
    ],
  },
  {
    symbol: '/aʊ/',
    group: 'Nguyên âm đôi',
    tipVi: 'Mở miệng chữ "a" rồi chu tròn về "u" (ao).',
    examples: [
      { word: 'house', vi: 'ngôi nhà', emoji: '🏠' },
      { word: 'cloud', vi: 'đám mây', emoji: '☁️' },
    ],
  },
  {
    symbol: '/θ/',
    group: 'Phụ âm hay nhầm',
    tipVi: 'Đặt nhẹ đầu lưỡi giữa hai hàm răng rồi thổi hơi nhẹ (không rung cổ họng).',
    examples: [
      { word: 'three', vi: 'số 3', emoji: '3️⃣' },
      { word: 'thank', vi: 'cảm ơn', emoji: '🙏' },
    ],
  },
  {
    symbol: '/ʃ/',
    group: 'Phụ âm hay nhầm',
    tipVi: 'Chu môi tròn và đẩy hơi nhẹ giống như ra hiệu "Suỵt!".',
    examples: [
      { word: 'shoe', vi: 'chiếc giày', emoji: '👟' },
      { word: 'shark', vi: 'cá mập', emoji: '🦈' },
    ],
  },
  {
    symbol: '/tʃ/',
    group: 'Phụ âm hay nhầm',
    tipVi: 'Chu môi bật hơi mạnh như tiếng tàu hỏa "chờ-chờ!".',
    examples: [
      { word: 'cheese', vi: 'phô mai', emoji: '🧀' },
      { word: 'chair', vi: 'cái ghế', emoji: '🪑' },
    ],
  },
];

export interface MinimalPairQuiz {
  id: string;
  targetWord: string;
  targetVi: string;
  targetEmoji: string;
  distractorWord: string;
  distractorVi: string;
  distractorEmoji: string;
  soundNote: string;
}

export const MINIMAL_PAIRS: MinimalPairQuiz[] = [
  { id: 'mp-1', targetWord: 'sheep', targetVi: 'con cừu', targetEmoji: '🐑', distractorWord: 'ship', distractorVi: 'con tàu', distractorEmoji: '🚢', soundNote: 'sheep (/iː/ dài) vs ship (/ɪ/ ngắn)' },
  { id: 'mp-2', targetWord: 'cat', targetVi: 'con mèo', targetEmoji: '🐱', distractorWord: 'cut', distractorVi: 'cắt', distractorEmoji: '✂️', soundNote: 'cat (/æ/ mở rộng) vs cut (/ʌ/ ngắn)' },
  { id: 'mp-3', targetWord: 'three', targetVi: 'số ba', targetEmoji: '3️⃣', distractorWord: 'tree', distractorVi: 'cái cây', distractorEmoji: '🌳', soundNote: 'three (/θ/ đặt lưỡi giữa răng) vs tree (/tr/)' },
  { id: 'mp-4', targetWord: 'hat', targetVi: 'cái mũ', targetEmoji: '👒', distractorWord: 'hot', distractorVi: 'nóng', distractorEmoji: '🔥', soundNote: 'hat (/æ/) vs hot (/ɒ/ tròn miệng)' },
  { id: 'mp-5', targetWord: 'pen', targetVi: 'bút mực', targetEmoji: '🖊️', distractorWord: 'pan', distractorVi: 'cái chảo', distractorEmoji: '🍳', soundNote: 'pen (/e/) vs pan (/æ/)' },
  { id: 'mp-6', targetWord: 'rice', targetVi: 'cơm / gạo', targetEmoji: '🍚', distractorWord: 'ice', distractorVi: 'nước đá', distractorEmoji: '🧊', soundNote: 'rice (có âm /r/ đầu) vs ice' },
  { id: 'mp-7', targetWord: 'sun', targetVi: 'Mặt Trời', targetEmoji: '☀️', distractorWord: 'son', distractorVi: 'con trai', distractorEmoji: '👦', soundNote: 'sun và son đồng âm /sʌn/ — chú ý nghĩa từ nhé!' },
  { id: 'mp-8', targetWord: 'fan', targetVi: 'cái quạt', targetEmoji: '🪭', distractorWord: 'van', distractorVi: 'xe tải nhỏ', distractorEmoji: '🚐', soundNote: 'fan (/f/ thổi hơi) vs van (/v/ rung cổ họng)' },
  { id: 'mp-9', targetWord: 'bed', targetVi: 'cái giường', targetEmoji: '🛏️', distractorWord: 'bad', distractorVi: 'xấu / tệ', distractorEmoji: '👎', soundNote: 'bed (/e/ gọn) vs bad (/æ/ mở miệng rộng)' },
  { id: 'mp-10', targetWord: 'cup', targetVi: 'cái cốc', targetEmoji: '☕', distractorWord: 'cap', distractorVi: 'mũ lưỡi trai', distractorEmoji: '🧢', soundNote: 'cup (/ʌ/) vs cap (/æ/)' },
];
