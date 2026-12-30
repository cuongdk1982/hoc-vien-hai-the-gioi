export interface PhonicsLetterItem {
  letter: string;
  letterName: string;
  phonicsSymbol: string;
  phonicsHintVi: string;
  exampleWord: string;
  exampleVi: string;
  emoji: string;
  sentenceEn: string;
  sentenceVi: string;
}

export const PHONICS_ALPHABET_26: PhonicsLetterItem[] = [
  { letter: 'A', letterName: 'ây (/eɪ/)', phonicsSymbol: '/æ/', phonicsHintVi: 'Tên chữ là "ây", âm ghép trong từ là /æ/ (a-bẹt).', exampleWord: 'apple', exampleVi: 'quả táo', emoji: '🍎', sentenceEn: 'A is for apple. I eat a red apple.', sentenceVi: 'Chữ A cho quả táo. Tớ ăn một quả táo đỏ.' },
  { letter: 'B', letterName: 'bi (/biː/)', phonicsSymbol: '/b/', phonicsHintVi: 'Tên chữ là "bi", âm ghép trong từ bật môi nhẹ /b/ (bờ).', exampleWord: 'ball', exampleVi: 'quả bóng', emoji: '⚽', sentenceEn: 'B is for ball. Kick the big ball!', sentenceVi: 'Chữ B cho quả bóng. Đá quả bóng to nào!' },
  { letter: 'C', letterName: 'xi (/siː/)', phonicsSymbol: '/k/', phonicsHintVi: 'Tên chữ là "xi", nhưng khi ghép từ thường đọc bật hơi /k/ (cờ).', exampleWord: 'cat', exampleVi: 'con mèo', emoji: '🐱', sentenceEn: 'C is for cat. The cute cat sleeps.', sentenceVi: 'Chữ C cho con mèo. Chú mèo dễ thương đang ngủ.' },
  { letter: 'D', letterName: 'đi (/diː/)', phonicsSymbol: '/d/', phonicsHintVi: 'Tên chữ là "đi", âm ghép là /d/ (đờ) chạm đầu lưỡi lên lợi trên.', exampleWord: 'dog', exampleVi: 'con chó', emoji: '🐶', sentenceEn: 'D is for dog. My dog is happy.', sentenceVi: 'Chữ D cho con chó. Chú chó của tớ rất vui.' },
  { letter: 'E', letterName: 'i (/iː/)', phonicsSymbol: '/e/', phonicsHintVi: 'Tên chữ là "i", nhưng âm ghép ngắn là /e/ như chữ e tiếng Việt.', exampleWord: 'egg', exampleVi: 'quả trứng', emoji: '🥚', sentenceEn: 'E is for egg. One fresh egg.', sentenceVi: 'Chữ E cho quả trứng. Một quả trứng tươi.' },
  { letter: 'F', letterName: 'ép (/ef/)', phonicsSymbol: '/f/', phonicsHintVi: 'Răng trên chạm nhẹ môi dưới rồi thổi hơi nhẹ /f/ (phờ).', exampleWord: 'fish', exampleVi: 'con cá', emoji: '🐟', sentenceEn: 'F is for fish. The fish can swim.', sentenceVi: 'Chữ F cho con cá. Chú cá biết bơi.' },
  { letter: 'G', letterName: 'gi (/dʒiː/)', phonicsSymbol: '/g/', phonicsHintVi: 'Tên chữ là "gi", nhưng âm ghép cơ bản là /g/ (gờ).', exampleWord: 'goat', exampleVi: 'con dê', emoji: '🐐', sentenceEn: 'G is for goat. The goat eats grass.', sentenceVi: 'Chữ G cho con dê. Chú dê ăn cỏ.' },
  { letter: 'H', letterName: 'ếch (/eɪtʃ/)', phonicsSymbol: '/h/', phonicsHintVi: 'Thổi hơi ấm nhẹ từ cổ họng ra ngoài như tiếng thở /h/.', exampleWord: 'hat', exampleVi: 'cái mũ', emoji: '👒', sentenceEn: 'H is for hat. Put on your hat!', sentenceVi: 'Chữ H cho cái mũ. Đội mũ lên nào!' },
  { letter: 'I', letterName: 'ai (/aɪ/)', phonicsSymbol: '/ɪ/', phonicsHintVi: 'Tên chữ là "ai", nhưng âm ngắn trong từ đọc gọn là /ɪ/ (i ngắn).', exampleWord: 'igloo', exampleVi: 'lều tuyết', emoji: '🧊', sentenceEn: 'I is for igloo. It is cold inside.', sentenceVi: 'Chữ I cho lều tuyết. Bên trong rất lạnh.' },
  { letter: 'J', letterName: 'giây (/dʒeɪ/)', phonicsSymbol: '/dʒ/', phonicsHintVi: 'Chu môi bật âm /dʒ/ mạnh và rung cổ họng.', exampleWord: 'jam', exampleVi: 'mứt trái cây', emoji: '🍓', sentenceEn: 'J is for jam. Sweet berry jam!', sentenceVi: 'Chữ J cho mứt trái cây. Mứt dâu ngọt ngào!' },
  { letter: 'K', letterName: 'kây (/keɪ/)', phonicsSymbol: '/k/', phonicsHintVi: 'Bật hơi gió rõ từ cuống họng /k/ (giống âm C).', exampleWord: 'kite', exampleVi: 'con diều', emoji: '🪁', sentenceEn: 'K is for kite. Fly your kite high!', sentenceVi: 'Chữ K cho con diều. Thả diều bay cao nào!' },
  { letter: 'L', letterName: 'eo (/el/)', phonicsSymbol: '/l/', phonicsHintVi: 'Đầu lưỡi cong chạm chân răng trên, đọc /l/ (lờ).', exampleWord: 'lion', exampleVi: 'sư tử', emoji: '🦁', sentenceEn: 'L is for lion. The lion is strong.', sentenceVi: 'Chữ L cho sư tử. Chú sư tử rất khỏe.' },
  { letter: 'M', letterName: 'em (/em/)', phonicsSymbol: '/m/', phonicsHintVi: 'Mím hai môi lại và ngân nhẹ /m/ (mờ).', exampleWord: 'moon', exampleVi: 'Mặt Trăng', emoji: '🌕', sentenceEn: 'M is for moon. Look at the bright moon.', sentenceVi: 'Chữ M cho Mặt Trăng. Nhìn Mặt Trăng sáng kìa.' },
  { letter: 'N', letterName: 'en (/en/)', phonicsSymbol: '/n/', phonicsHintVi: 'Đầu lưỡi chạm lợi trên, hơi đi ra mũi /n/ (nờ).', exampleWord: 'nest', exampleVi: 'tổ chim', emoji: '🪺', sentenceEn: 'N is for nest. Three eggs in the nest.', sentenceVi: 'Chữ N cho tổ chim. Ba quả trứng trong tổ.' },
  { letter: 'O', letterName: 'âu (/əʊ/)', phonicsSymbol: '/ɒ/', phonicsHintVi: 'Tên chữ là "âu", âm ghép ngắn tròn miệng /ɒ/ (o).', exampleWord: 'orange', exampleVi: 'quả cam', emoji: '🍊', sentenceEn: 'O is for orange. Juicy orange!', sentenceVi: 'Chữ O cho quả cam. Quả cam mọng nước!' },
  { letter: 'P', letterName: 'pi (/piː/)', phonicsSymbol: '/p/', phonicsHintVi: 'Mím môi rồi bật luồng hơi gió mạnh /p/ (không rung cổ).', exampleWord: 'pig', exampleVi: 'con heo', emoji: '🐷', sentenceEn: 'P is for pig. A pink little pig.', sentenceVi: 'Chữ P cho con heo. Một chú heo hồng nhỏ.' },
  { letter: 'Q', letterName: 'kiu (/kjuː/)', phonicsSymbol: '/kw/', phonicsHintVi: 'Chữ Q luôn đi cùng U tạo thành âm /kw/ (quờ).', exampleWord: 'queen', exampleVi: 'nữ hoàng', emoji: '👑', sentenceEn: 'Q is for queen. The queen wears a crown.', sentenceVi: 'Chữ Q cho nữ hoàng. Nữ hoàng đội vương miện.' },
  { letter: 'R', letterName: 'a (/ɑːr/)', phonicsSymbol: '/r/', phonicsHintVi: 'Cong đầu lưỡi vào trong (không chạm vòm miệng) và chu nhẹ môi /r/.', exampleWord: 'rabbit', exampleVi: 'con thỏ', emoji: '🐰', sentenceEn: 'R is for rabbit. The rabbit can hop.', sentenceVi: 'Chữ R cho con thỏ. Bạn thỏ biết nhảy.' },
  { letter: 'S', letterName: 'ét (/es/)', phonicsSymbol: '/s/', phonicsHintVi: 'Khép nhẹ răng và xì hơi dài giống tiếng rắn "xììì" /s/.', exampleWord: 'sun', exampleVi: 'Mặt Trời', emoji: '☀️', sentenceEn: 'S is for sun. The sun is warm.', sentenceVi: 'Chữ S cho Mặt Trời. Ông Mặt Trời ấm áp.' },
  { letter: 'T', letterName: 'ti (/tiː/)', phonicsSymbol: '/t/', phonicsHintVi: 'Đầu lưỡi chạm lợi trên bật hơi gió rõ /t/ (khác chữ T tiếng Việt).', exampleWord: 'tiger', exampleVi: 'con hổ', emoji: '🐯', sentenceEn: 'T is for tiger. The tiger runs fast.', sentenceVi: 'Chữ T cho con hổ. Chú hổ chạy rất nhanh.' },
  { letter: 'U', letterName: 'iu (/juː/)', phonicsSymbol: '/ʌ/', phonicsHintVi: 'Tên chữ là "iu", nhưng âm ngắn trong từ đọc gọn /ʌ/ (ă/â).', exampleWord: 'umbrella', exampleVi: 'cái ô', emoji: '☂️', sentenceEn: 'U is for umbrella. Open your umbrella!', sentenceVi: 'Chữ U cho cái ô. Mở chiếc ô ra nào!' },
  { letter: 'V', letterName: 'vi (/viː/)', phonicsSymbol: '/v/', phonicsHintVi: 'Giống khẩu hình chữ F nhưng làm RUNG cổ họng /v/.', exampleWord: 'van', exampleVi: 'xe tải nhỏ', emoji: '🚐', sentenceEn: 'V is for van. A blue van goes by.', sentenceVi: 'Chữ V cho xe tải nhỏ. Một chiếc xe xanh đi qua.' },
  { letter: 'W', letterName: 'đáp-liu', phonicsSymbol: '/w/', phonicsHintVi: 'Chu môi tròn như chữ "u" rồi mở nhanh sang âm tiếp theo /w/.', exampleWord: 'whale', exampleVi: 'cá voi', emoji: '🐳', sentenceEn: 'W is for whale. The whale is huge!', sentenceVi: 'Chữ W cho cá voi. Chú cá voi khổng lồ!' },
  { letter: 'X', letterName: 'ếch-x (/eks/)', phonicsSymbol: '/ks/', phonicsHintVi: 'Thường đứng cuối từ và đọc ghép nhanh 2 âm /k/ + /s/.', exampleWord: 'box', exampleVi: 'chiếc hộp', emoji: '📦', sentenceEn: 'X is in box. What is in the box?', sentenceVi: 'Chữ X trong từ box. Có gì trong chiếc hộp nhỉ?' },
  { letter: 'Y', letterName: 'oai (/waɪ/)', phonicsSymbol: '/j/', phonicsHintVi: 'Âm đầu từ đọc lướt nhẹ giống "dờ/i-ờ" /j/.', exampleWord: 'yellow', exampleVi: 'màu vàng', emoji: '💛', sentenceEn: 'Y is for yellow. A bright yellow star.', sentenceVi: 'Chữ Y cho màu vàng. Ngôi sao vàng rực rỡ.' },
  { letter: 'Z', letterName: 'di / dét', phonicsSymbol: '/z/', phonicsHintVi: 'Giống chữ S nhưng làm RUNG cổ họng như tiếng ong bay "zzzz"!', exampleWord: 'zebra', exampleVi: 'ngựa vằn', emoji: '🦓', sentenceEn: 'Z is for zebra. Zebras have stripes.', sentenceVi: 'Chữ Z cho ngựa vằn. Ngựa vằn có những vằn sọc.' },
];

export interface CvcWordBox {
  id: string;
  word: string;
  vi: string;
  emoji: string;
  boxes: [string, string, string];
  boxSounds: [string, string, string]; // spoken cue for TTS
  ipa: string;
  family: string;
}

export const CVC_SOUND_BOXES: CvcWordBox[] = [
  { id: 'cvc-cat', word: 'cat', vi: 'con mèo', emoji: '🐱', boxes: ['c', 'a', 't'], boxSounds: ['kuh', 'ah', 'tuh'], ipa: '/kæt/', family: '-at' },
  { id: 'cvc-hat', word: 'hat', vi: 'cái mũ', emoji: '👒', boxes: ['h', 'a', 't'], boxSounds: ['huh', 'ah', 'tuh'], ipa: '/hæt/', family: '-at' },
  { id: 'cvc-bat', word: 'bat', vi: 'con dơi', emoji: '🦇', boxes: ['b', 'a', 't'], boxSounds: ['buh', 'ah', 'tuh'], ipa: '/bæt/', family: '-at' },
  { id: 'cvc-dog', word: 'dog', vi: 'con chó', emoji: '🐶', boxes: ['d', 'o', 'g'], boxSounds: ['duh', 'aw', 'guh'], ipa: '/dɒg/', family: '-og' },
  { id: 'cvc-fox', word: 'fox', vi: 'con cáo', emoji: '🦊', boxes: ['f', 'o', 'x'], boxSounds: ['fuh', 'aw', 'ks'], ipa: '/fɒks/', family: '-ox' },
  { id: 'cvc-box', word: 'box', vi: 'cái hộp', emoji: '📦', boxes: ['b', 'o', 'x'], boxSounds: ['buh', 'aw', 'ks'], ipa: '/bɒks/', family: '-ox' },
  { id: 'cvc-sun', word: 'sun', vi: 'Mặt Trời', emoji: '☀️', boxes: ['s', 'u', 'n'], boxSounds: ['sss', 'uh', 'nnn'], ipa: '/sʌn/', family: '-un' },
  { id: 'cvc-bus', word: 'bus', vi: 'xe buýt', emoji: '🚌', boxes: ['b', 'u', 's'], boxSounds: ['buh', 'uh', 'sss'], ipa: '/bʌs/', family: '-us' },
  { id: 'cvc-cup', word: 'cup', vi: 'cái cốc', emoji: '☕', boxes: ['c', 'u', 'p'], boxSounds: ['kuh', 'uh', 'puh'], ipa: '/kʌp/', family: '-up' },
  { id: 'cvc-bug', word: 'bug', vi: 'bọ rùa', emoji: '🐞', boxes: ['b', 'u', 'g'], boxSounds: ['buh', 'uh', 'guh'], ipa: '/bʌg/', family: '-ug' },
  { id: 'cvc-pig', word: 'pig', vi: 'con heo', emoji: '🐷', boxes: ['p', 'i', 'g'], boxSounds: ['puh', 'ih', 'guh'], ipa: '/pɪg/', family: '-ig' },
  { id: 'cvc-bed', word: 'bed', vi: 'cái giường', emoji: '🛏️', boxes: ['b', 'e', 'd'], boxSounds: ['buh', 'eh', 'duh'], ipa: '/bed/', family: '-ed' },
  { id: 'cvc-red', word: 'red', vi: 'màu đỏ', emoji: '🔴', boxes: ['r', 'e', 'd'], boxSounds: ['rrr', 'eh', 'duh'], ipa: '/red/', family: '-ed' },
  { id: 'cvc-pen', word: 'pen', vi: 'bút mực', emoji: '🖊️', boxes: ['p', 'e', 'n'], boxSounds: ['puh', 'eh', 'nnn'], ipa: '/pen/', family: '-en' },
  { id: 'cvc-hen', word: 'hen', vi: 'gà mái', emoji: '🐔', boxes: ['h', 'e', 'n'], boxSounds: ['huh', 'eh', 'nnn'], ipa: '/hen/', family: '-en' },
  { id: 'cvc-bag', word: 'bag', vi: 'cái cặp', emoji: '🎒', boxes: ['b', 'a', 'g'], boxSounds: ['buh', 'ah', 'guh'], ipa: '/bæg/', family: '-ag' },
];

export interface SightWordItem {
  word: string;
  vi: string;
  level: 1 | 2 | 3;
  sentenceEn: string;
  sentenceVi: string;
}

export const SIGHT_WORDS_60: SightWordItem[] = [
  // Level 1: 20 Starter Sight Words (5 tuổi)
  { word: 'I', vi: 'tớ / mình', level: 1, sentenceEn: 'I am happy.', sentenceVi: 'Mình rất vui.' },
  { word: 'a', vi: 'một', level: 1, sentenceEn: 'I see a cat.', sentenceVi: 'Tớ thấy một chú mèo.' },
  { word: 'the', vi: '(mạo từ chỉ định)', level: 1, sentenceEn: 'The sun is yellow.', sentenceVi: 'Ông Mặt Trời màu vàng.' },
  { word: 'is', vi: 'là / thì', level: 1, sentenceEn: 'She is my friend.', sentenceVi: 'Bạn ấy là bạn của tớ.' },
  { word: 'it', vi: 'nó', level: 1, sentenceEn: 'It is a red ball.', sentenceVi: 'Nó là quả bóng đỏ.' },
  { word: 'you', vi: 'bạn', level: 1, sentenceEn: 'Thank you so much!', sentenceVi: 'Cảm ơn bạn rất nhiều!' },
  { word: 'we', vi: 'chúng tớ', level: 1, sentenceEn: 'We play together.', sentenceVi: 'Chúng tớ chơi cùng nhau.' },
  { word: 'my', vi: 'của tớ', level: 1, sentenceEn: 'This is my mom.', sentenceVi: 'Đây là mẹ của tớ.' },
  { word: 'and', vi: 'và', level: 1, sentenceEn: 'Cats and dogs are cute.', sentenceVi: 'Mèo và chó rất dễ thương.' },
  { word: 'to', vi: 'đến / tới', level: 1, sentenceEn: 'I go to school.', sentenceVi: 'Tớ đi tới trường.' },
  { word: 'in', vi: 'ở trong', level: 1, sentenceEn: 'The fish is in the water.', sentenceVi: 'Chú cá ở trong nước.' },
  { word: 'on', vi: 'ở trên', level: 1, sentenceEn: 'The book is on the desk.', sentenceVi: 'Quyển sách ở trên bàn.' },
  { word: 'see', vi: 'nhìn thấy', level: 1, sentenceEn: 'I see a bright star.', sentenceVi: 'Tớ thấy một ngôi sao sáng.' },
  { word: 'can', vi: 'có thể / biết', level: 1, sentenceEn: 'I can jump high!', sentenceVi: 'Tớ có thể nhảy cao!' },
  { word: 'like', vi: 'thích', level: 1, sentenceEn: 'I like sweet apples.', sentenceVi: 'Tớ thích những quả táo ngọt.' },
  { word: 'go', vi: 'đi', level: 1, sentenceEn: 'Let us go outside!', sentenceVi: 'Chúng mình ra ngoài chơi nào!' },
  { word: 'big', vi: 'to lớn', level: 1, sentenceEn: 'The elephant is big.', sentenceVi: 'Chú voi thật to lớn.' },
  { word: 'look', vi: 'nhìn kìa', level: 1, sentenceEn: 'Look at the rainbow!', sentenceVi: 'Nhìn cầu vồng kìa!' },
  { word: 'yes', vi: 'vâng / đúng', level: 1, sentenceEn: 'Yes, I love ice cream!', sentenceVi: 'Vâng, tớ mê kem lắm!' },
  { word: 'no', vi: 'không', level: 1, sentenceEn: 'No, it is not rain.', sentenceVi: 'Không, trời không mưa đâu.' },

  // Level 2: 20 Building Sight Words
  { word: 'this', vi: 'cái này', level: 2, sentenceEn: 'This is my pink bag.', sentenceVi: 'Đây là chiếc cặp hồng của tớ.' },
  { word: 'that', vi: 'cái kia', level: 2, sentenceEn: 'Look at that blue bird.', sentenceVi: 'Nhìn chú chim xanh kia kìa.' },
  { word: 'he', vi: 'anh ấy / bạn nam', level: 2, sentenceEn: 'He is my brother.', sentenceVi: 'Anh ấy là anh trai của tớ.' },
  { word: 'she', vi: 'chị ấy / bạn nữ', level: 2, sentenceEn: 'She has a pretty dress.', sentenceVi: 'Bạn ấy có chiếc váy xinh.' },
  { word: 'they', vi: 'họ / chúng nó', level: 2, sentenceEn: 'They are my classmates.', sentenceVi: 'Họ là bạn cùng lớp của tớ.' },
  { word: 'are', vi: 'là (số nhiều)', level: 2, sentenceEn: 'We are good friends.', sentenceVi: 'Chúng ta là bạn tốt.' },
  { word: 'have', vi: 'có', level: 2, sentenceEn: 'I have two cute rabbits.', sentenceVi: 'Tớ có hai chú thỏ xinh.' },
  { word: 'play', vi: 'chơi', level: 2, sentenceEn: 'Let us play football!', sentenceVi: 'Cùng chơi bóng đá nào!' },
  { word: 'come', vi: 'đến đây', level: 2, sentenceEn: 'Come and sit with me.', sentenceVi: 'Đến ngồi cùng tớ nhé.' },
  { word: 'here', vi: 'ở đây', level: 2, sentenceEn: 'My toys are right here.', sentenceVi: 'Đồ chơi của tớ ở ngay đây.' },
  { word: 'with', vi: 'cùng với', level: 2, sentenceEn: 'I draw with crayons.', sentenceVi: 'Tớ vẽ bằng bút sáp màu.' },
  { word: 'for', vi: 'dành cho', level: 2, sentenceEn: 'This gift is for you.', sentenceVi: 'Món quà này dành cho bạn.' },
  { word: 'little', vi: 'nhỏ bé', level: 2, sentenceEn: 'A little duck swims.', sentenceVi: 'Một chú vịt nhỏ đang bơi.' },
  { word: 'good', vi: 'tốt / giỏi', level: 2, sentenceEn: 'Good job, superstar!', sentenceVi: 'Làm tốt lắm, siêu sao!' },
  { word: 'what', vi: 'cái gì', level: 2, sentenceEn: 'What is your name?', sentenceVi: 'Tên bạn là gì vậy?' },
  { word: 'where', vi: 'ở đâu', level: 2, sentenceEn: 'Where is my pencil?', sentenceVi: 'Bút chì của tớ ở đâu nhỉ?' },
  { word: 'who', vi: 'ai', level: 2, sentenceEn: 'Who is your teacher?', sentenceVi: 'Cô giáo của bạn là ai?' },
  { word: 'help', vi: 'giúp đỡ', level: 2, sentenceEn: 'Please help me, Mom!', sentenceVi: 'Mẹ ơi giúp con với!' },
  { word: 'make', vi: 'làm / tạo ra', level: 2, sentenceEn: 'We make a paper boat.', sentenceVi: 'Chúng mình gấp thuyền giấy.' },
  { word: 'jump', vi: 'nhảy lên', level: 2, sentenceEn: 'Frogs can jump far.', sentenceVi: 'Ếch có thể nhảy rất xa.' },

  // Level 3: 20 Grade 3 Fluency Sight Words
  { word: 'because', vi: 'bởi vì', level: 3, sentenceEn: 'I smile because I am happy.', sentenceVi: 'Mình cười bởi vì mình vui.' },
  { word: 'always', vi: 'luôn luôn', level: 3, sentenceEn: 'I always brush my teeth.', sentenceVi: 'Mình luôn đánh răng sạch sẽ.' },
  { word: 'around', vi: 'xung quanh', level: 3, sentenceEn: 'The Earth goes around the Sun.', sentenceVi: 'Trái Đất quay quanh Mặt Trời.' },
  { word: 'before', vi: 'trước khi', level: 3, sentenceEn: 'Wash your hands before lunch.', sentenceVi: 'Rửa tay trước bữa trưa nhé.' },
  { word: 'after', vi: 'sau khi', level: 3, sentenceEn: 'We play games after school.', sentenceVi: 'Chúng mình chơi sau giờ học.' },
  { word: 'every', vi: 'mỗi / mọi', level: 3, sentenceEn: 'I read a story every night.', sentenceVi: 'Mình đọc truyện mỗi tối.' },
  { word: 'first', vi: 'đầu tiên', level: 3, sentenceEn: 'First, open your notebook.', sentenceVi: 'Đầu tiên, hãy mở vở ra.' },
  { word: 'found', vi: 'tìm thấy', level: 3, sentenceEn: 'I found my missing ruler!', sentenceVi: 'Mình tìm thấy thước kẻ rồi!' },
  { word: 'many', vi: 'rất nhiều', level: 3, sentenceEn: 'There are many stars tonight.', sentenceVi: 'Tối nay có rất nhiều sao.' },
  { word: 'never', vi: 'không bao giờ', level: 3, sentenceEn: 'Never give up when learning!', sentenceVi: 'Không bao giờ bỏ cuộc khi học!' },
  { word: 'please', vi: 'làm ơn / xin mời', level: 3, sentenceEn: 'Please close the door.', sentenceVi: 'Làm ơn đóng cửa giúp mình.' },
  { word: 'pretty', vi: 'xinh đẹp', level: 3, sentenceEn: 'Look at those pretty flowers.', sentenceVi: 'Nhìn những bông hoa xinh kia.' },
  { word: 'thank', vi: 'cảm ơn', level: 3, sentenceEn: 'Thank you for helping me!', sentenceVi: 'Cảm ơn bạn đã giúp mình!' },
  { word: 'their', vi: 'của họ', level: 3, sentenceEn: 'They love their new school.', sentenceVi: 'Họ yêu ngôi trường mới của họ.' },
  { word: 'there', vi: 'ở kia / có', level: 3, sentenceEn: 'There is a library over there.', sentenceVi: 'Có một thư viện ở đằng kia.' },
  { word: 'these', vi: 'những cái này', level: 3, sentenceEn: 'These are my coloured pencils.', sentenceVi: 'Đây là những cây bút chì màu.' },
  { word: 'those', vi: 'những cái kia', level: 3, sentenceEn: 'Those are tall trees.', sentenceVi: 'Kia là những cái cây cao.' },
  { word: 'under', vi: 'ở bên dưới', level: 3, sentenceEn: 'The cat hides under the chair.', sentenceVi: 'Chú mèo trốn dưới ghế.' },
  { word: 'which', vi: 'cái nào', level: 3, sentenceEn: 'Which colour do you like best?', sentenceVi: 'Bạn thích màu nào nhất?' },
  { word: 'write', vi: 'viết', level: 3, sentenceEn: 'Write your name neatly here.', sentenceVi: 'Viết tên bạn thật đẹp vào đây.' },
];
