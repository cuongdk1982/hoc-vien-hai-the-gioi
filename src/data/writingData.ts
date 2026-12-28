export interface WritingGlyph {
  id: string;
  char: string;
  category: 'letter' | 'digit';
  name: string;
  exampleWord: string;
  exampleEmoji: string;
  speechText: string;
  /** Approximate normalized start point (0..100 in 360x360 box) for animated pulsing dot */
  startX: number;
  startY: number;
  strokeTip: string;
}

export const WRITING_LETTERS: WritingGlyph[] = [
  { id: 'l-a', char: 'a', category: 'letter', name: 'Chữ a', exampleWord: 'cá', exampleEmoji: '🐟', speechText: 'Chữ a. A trong từ con cá.', startX: 60, startY: 44, strokeTip: 'Nét cong kín trước, rồi nét móc ngược bên phải' },
  { id: 'l-aw', char: 'ă', category: 'letter', name: 'Chữ ă', exampleWord: 'mặt trăng', exampleEmoji: '🌙', speechText: 'Chữ á. Á trong từ mặt trăng.', startX: 60, startY: 46, strokeTip: 'Viết chữ a trước, thêm dấu mũ cong ngửa lên trên' },
  { id: 'l-aa', char: 'â', category: 'letter', name: 'Chữ â', exampleWord: 'con gấu', exampleEmoji: '🐻', speechText: 'Chữ ớ. Ớ trong từ con gấu.', startX: 60, startY: 46, strokeTip: 'Viết chữ a trước, đội thêm chiếc mũ nón lên trên' },
  { id: 'l-b', char: 'b', category: 'letter', name: 'Chữ b', exampleWord: 'búp bê', exampleEmoji: '🪆', speechText: 'Chữ bờ. Bờ trong từ búp bê.', startX: 38, startY: 20, strokeTip: 'Nét khuyết trên cao 5 ô ly, vòng bụng tròn rồi thắt nét xinh ở trên' },
  { id: 'l-c', char: 'c', category: 'letter', name: 'Chữ c', exampleWord: 'con mèo', exampleEmoji: '🐱', speechText: 'Chữ cờ. Cờ trong từ con cá, con cò.', startX: 64, startY: 44, strokeTip: 'Một nét cong hở phải cao 2 ô ly như vầng trăng khuyết' },
  { id: 'l-d', char: 'd', category: 'letter', name: 'Chữ d', exampleWord: 'dưa hấu', exampleEmoji: '🍉', speechText: 'Chữ giờ. Giờ trong từ quả dưa hấu.', startX: 56, startY: 46, strokeTip: 'Nét cong kín cao 2 ô ly trước, rồi nét móc ngược cao 4 ô ly bên phải' },
  { id: 'l-dd', char: 'đ', category: 'letter', name: 'Chữ đ', exampleWord: 'đám mây', exampleEmoji: '☁️', speechText: 'Chữ đờ. Đờ trong từ đám mây.', startX: 56, startY: 46, strokeTip: 'Viết chữ d cao 4 ô ly rồi thêm nét ngang ngắn trên thân' },
  { id: 'l-e', char: 'e', category: 'letter', name: 'Chữ e', exampleWord: 'em bé', exampleEmoji: '👶', speechText: 'Chữ e. E trong từ em bé.', startX: 38, startY: 56, strokeTip: 'Đưa nét xiên cong từ dưới lên rồi vòng khuyết nhỏ tạo chữ e cao 2 ô ly' },
  { id: 'l-ee', char: 'ê', category: 'letter', name: 'Chữ ê', exampleWord: 'con ếch', exampleEmoji: '🐸', speechText: 'Chữ ê. Ê trong từ con ếch.', startX: 38, startY: 56, strokeTip: 'Viết chữ e xong đội thêm chiếc mũ nón ở dòng kẻ 3' },
  { id: 'l-g', char: 'g', category: 'letter', name: 'Chữ g', exampleWord: 'con gà', exampleEmoji: '🐔', speechText: 'Chữ gờ. Gờ trong từ con gà.', startX: 60, startY: 44, strokeTip: 'Nét cong kín 2 ô ly trước, rồi nét khuyết dưới kéo sâu 3 ô ly dưới dòng đậm' },
  { id: 'l-h', char: 'h', category: 'letter', name: 'Chữ h', exampleWord: 'bông hoa', exampleEmoji: '🌸', speechText: 'Chữ hờ. Hờ trong từ bông hoa.', startX: 36, startY: 20, strokeTip: 'Nét khuyết trên cao 5 ô ly trước, rồi nét móc hai đầu cao 2 ô ly' },
  { id: 'l-i', char: 'i', category: 'letter', name: 'Chữ i', exampleWord: 'bánh mì', exampleEmoji: '🥖', speechText: 'Chữ i ngắn. I trong từ bánh mì.', startX: 50, startY: 42, strokeTip: 'Nét hất lên rồi móc ngược xuống dòng đậm, thêm dấu chấm tròn phía trên' },
  { id: 'l-k', char: 'k', category: 'letter', name: 'Chữ k', exampleWord: 'kẹo ngọt', exampleEmoji: '🍬', speechText: 'Chữ ca. Ca trong từ cái kéo, kẹo ngọt.', startX: 36, startY: 20, strokeTip: 'Nét khuyết trên cao 5 ô ly, rồi nét thắt giữa mềm mại cao 2 ô ly' },
  { id: 'l-l', char: 'l', category: 'letter', name: 'Chữ l', exampleWord: 'chiếc lá', exampleEmoji: '🍃', speechText: 'Chữ lờ. Lờ trong từ chiếc lá.', startX: 50, startY: 20, strokeTip: 'Một nét khuyết trên cao 5 ô ly thon dài rồi móc chân sang phải' },
  { id: 'l-m', char: 'm', category: 'letter', name: 'Chữ m', exampleWord: 'con mèo', exampleEmoji: '🐱', speechText: 'Chữ mờ. Mờ trong từ con mèo.', startX: 28, startY: 44, strokeTip: 'Hai nét móc xuôi nối tiếp với nét móc hai đầu đều nhau 2 ô ly' },
  { id: 'l-n', char: 'n', category: 'letter', name: 'Chữ n', exampleWord: 'nơ hồng', exampleEmoji: '🎀', speechText: 'Chữ nờ. Nờ trong từ chiếc nơ.', startX: 36, startY: 44, strokeTip: 'Một nét móc xuôi trước rồi nối nét móc hai đầu cao 2 ô ly' },
  { id: 'l-o', char: 'o', category: 'letter', name: 'Chữ o', exampleWord: 'con ong', exampleEmoji: '🐝', speechText: 'Chữ o. O tròn như quả trứng gà.', startX: 54, startY: 42, strokeTip: 'Nét cong kín đều đặn cao 2 ô ly như quả trứng gà' },
  { id: 'l-oo', char: 'ô', category: 'letter', name: 'Chữ ô', exampleWord: 'cái ô', exampleEmoji: '☂️', speechText: 'Chữ ô. Ô thì đội mũ.', startX: 54, startY: 44, strokeTip: 'Viết chữ o tròn rồi đội thêm chiếc mũ nón lên trên' },
  { id: 'l-ow', char: 'ơ', category: 'letter', name: 'Chữ ơ', exampleWord: 'quả bơ', exampleEmoji: '🥑', speechText: 'Chữ ơ. Ơ thì thêm râu.', startX: 54, startY: 44, strokeTip: 'Viết chữ o tròn rồi thêm nét râu cong bên phải' },
  { id: 'l-p', char: 'p', category: 'letter', name: 'Chữ p', exampleWord: 'đèn pin', exampleEmoji: '🔦', speechText: 'Chữ pờ. Pờ trong từ đèn pin.', startX: 38, startY: 42, strokeTip: 'Nét hất và sổ thẳng xuống 2 ô ly dưới dòng đậm, rồi nét móc hai đầu' },
  { id: 'l-q', char: 'q', category: 'letter', name: 'Chữ q', exampleWord: 'hộp quà', exampleEmoji: '🎁', speechText: 'Chữ cu. Cu trong từ hộp quà.', startX: 58, startY: 44, strokeTip: 'Nét cong kín 2 ô ly bên trái, rồi nét sổ thẳng kéo xuống 2 ô ly dưới' },
  { id: 'l-r', char: 'r', category: 'letter', name: 'Chữ r', exampleWord: 'con rùa', exampleEmoji: '🐢', speechText: 'Chữ rờ. Rờ trong từ con rùa.', startX: 42, startY: 44, strokeTip: 'Đưa xiên lên tạo vòng thắt nhỏ trên đầu rồi vòng móc ngược sang phải' },
  { id: 'l-s', char: 's', category: 'letter', name: 'Chữ s', exampleWord: 'ngôi sao', exampleEmoji: '⭐', speechText: 'Chữ sờ. Sờ trong từ ngôi sao.', startX: 60, startY: 44, strokeTip: 'Đưa nét xiên lên thắt nhỏ trên đầu rồi uốn bụng tròn mềm mại' },
  { id: 'l-t', char: 't', category: 'letter', name: 'Chữ t', exampleWord: 'quả táo', exampleEmoji: '🍎', speechText: 'Chữ tờ. Tờ trong từ quả táo.', startX: 48, startY: 28, strokeTip: 'Nét hất và móc ngược cao 3 ô ly, thêm gạch ngang ở đường kẻ 3' },
  { id: 'l-u', char: 'u', category: 'letter', name: 'Chữ u', exampleWord: 'củ su hào', exampleEmoji: '🥬', speechText: 'Chữ u. U trong từ đu đủ.', startX: 36, startY: 44, strokeTip: 'Nét hất và hai nét móc ngược nối liền cao 2 ô ly' },
  { id: 'l-uw', char: 'ư', category: 'letter', name: 'Chữ ư', exampleWord: 'sư tử', exampleEmoji: '🦁', speechText: 'Chữ ư. Ư trong từ sư tử.', startX: 36, startY: 44, strokeTip: 'Viết chữ u rồi thêm nét râu xinh ở góc trên bên phải' },
  { id: 'l-v', char: 'v', category: 'letter', name: 'Chữ v', exampleWord: 'con voi', exampleEmoji: '🐘', speechText: 'Chữ vờ. Vờ trong từ con voi.', startX: 34, startY: 44, strokeTip: 'Nét móc hai đầu uốn tròn đáy rồi thắt nét nhỏ ở phía trên bên phải' },
  { id: 'l-x', char: 'x', category: 'letter', name: 'Chữ x', exampleWord: 'xe đạp', exampleEmoji: '🚲', speechText: 'Chữ xờ. Xờ trong từ xe đạp.', startX: 36, startY: 44, strokeTip: 'Nét cong hở trái chạm lưng vào nét cong hở phải cao 2 ô ly' },
  { id: 'l-y', char: 'y', category: 'letter', name: 'Chữ y', exampleWord: 'y tá', exampleEmoji: '👩‍⚕️', speechText: 'Chữ i dài. I dài trong từ cô y tá.', startX: 36, startY: 44, strokeTip: 'Nét hất và móc ngược 2 ô ly trước, rồi nét khuyết dưới kéo sâu 3 ô ly' },
];

export const WRITING_DIGITS: WritingGlyph[] = [
  { id: 'd-0', char: '0', category: 'digit', name: 'Số 0', exampleWord: 'không có quả nào', exampleEmoji: '⭕', speechText: 'Số không.', startX: 52, startY: 26, strokeTip: 'Nét cong kín hình bầu dục từ trên xuống rồi vòng lên' },
  { id: 'd-1', char: '1', category: 'digit', name: 'Số 1', exampleWord: '1 ngôi sao', exampleEmoji: '⭐', speechText: 'Số một.', startX: 46, startY: 32, strokeTip: 'Nét hất ngắn lên rồi kéo thẳng từ trên xuống' },
  { id: 'd-2', char: '2', category: 'digit', name: 'Số 2', exampleWord: '2 chú vịt', exampleEmoji: '🦆🦆', speechText: 'Số hai.', startX: 36, startY: 34, strokeTip: 'Vòng cong đầu chú vịt, kéo xiên xuống rồi gạch ngang đáy' },
  { id: 'd-3', char: '3', category: 'digit', name: 'Số 3', exampleWord: '3 quả táo', exampleEmoji: '🍎🍎🍎', speechText: 'Số ba.', startX: 36, startY: 32, strokeTip: 'Hai nét cong nối tiếp nhau như hai chiếc bụng tròn' },
  { id: 'd-4', char: '4', category: 'digit', name: 'Số 4', exampleWord: '4 bông hoa', exampleEmoji: '🌸🌸🌸🌸', speechText: 'Số bốn.', startX: 54, startY: 26, strokeTip: 'Nét xiên trái, nét ngang phải, rồi nét sổ thẳng cắt qua' },
  { id: 'd-5', char: '5', category: 'digit', name: 'Số 5', exampleWord: '5 ngón tay', exampleEmoji: '🖐️', speechText: 'Số năm.', startX: 60, startY: 28, strokeTip: 'Nét thẳng ngắn xuống, bụng cong bên phải, rồi mũ ngang trên đầu' },
  { id: 'd-6', char: '6', category: 'digit', name: 'Số 6', exampleWord: '6 trái dâu', exampleEmoji: '🍓', speechText: 'Số sáu.', startX: 58, startY: 26, strokeTip: 'Kéo cong từ trên xuống rồi cuộn tròn bụng bên dưới' },
  { id: 'd-7', char: '7', category: 'digit', name: 'Số 7', exampleWord: '7 sắc cầu vồng', exampleEmoji: '🌈', speechText: 'Số bảy.', startX: 34, startY: 28, strokeTip: 'Nét ngang trên đầu rồi kéo xiên thẳng xuống dưới' },
  { id: 'd-8', char: '8', category: 'digit', name: 'Số 8', exampleWord: '8 chú bướm', exampleEmoji: '🦋', speechText: 'Số tám.', startX: 52, startY: 28, strokeTip: 'Uốn cong như chữ S rồi vòng khép kín tạo 2 vòng tròn' },
  { id: 'd-9', char: '9', category: 'digit', name: 'Số 9', exampleWord: '9 trái tim', exampleEmoji: '💖', speechText: 'Số chín.', startX: 58, startY: 36, strokeTip: 'Vòng tròn bên trên trước rồi kéo nét cong xuống dưới' },
];

export type BalanceMode = 'quantity' | 'height' | 'size' | 'length' | 'weight';

export interface BalanceQuestion {
  id: string;
  mode: BalanceMode;
  prompt: string;
  leftLabel: string;
  rightLabel: string;
  leftEmoji: string;
  rightEmoji: string;
  leftCount?: number;
  rightCount?: number;
  leftScale?: number;
  rightScale?: number;
  correct: 'left' | 'right' | 'equal';
  explanation: string;
}

const COMPARE_EMOJIS = ['🧁', '🍓', '🍎', '⭐', '🦋', '🌸', '🍪', '🐥', '🎈', '💎'];

export function generateBalanceRound(mode: BalanceMode, count = 10): BalanceQuestion[] {
  const qs: BalanceQuestion[] = [];
  if (mode === 'quantity') {
    for (let i = 0; i < count; i++) {
      const em = COMPARE_EMOJIS[i % COMPARE_EMOJIS.length];
      const left = 1 + ((i * 3 + Math.floor(Math.random() * 5)) % 8);
      let right = 1 + ((i * 5 + Math.floor(Math.random() * 6)) % 8);
      if (i % 4 === 2) right = left; // include equal cases
      const correct = left > right ? 'left' : right > left ? 'right' : 'equal';
      qs.push({
        id: `bal-q-${i}`,
        mode,
        prompt: 'Đĩa cân bên nào có NHIỀU hơn (hay hai bên bằng nhau)?',
        leftLabel: `Bên Trái (${left})`,
        rightLabel: `Bên Phải (${right})`,
        leftEmoji: em,
        rightEmoji: em,
        leftCount: left,
        rightCount: right,
        correct,
        explanation:
          correct === 'equal'
            ? `Cả hai bên đều có ${left} cái nên bằng nhau nhé!`
            : `Bên ${correct === 'left' ? 'Trái' : 'Phải'} có ${Math.max(left, right)} nhiều hơn ${Math.min(left, right)}!`,
      });
    }
    return qs;
  }

  const presets: Record<Exclude<BalanceMode, 'quantity'>, Omit<BalanceQuestion, 'id' | 'mode'>[]> = {
    height: [
      { prompt: 'Con vật nào CAO HƠN?', leftLabel: 'Hươu cao cổ', rightLabel: 'Chú mèo', leftEmoji: '🦒', rightEmoji: '🐱', leftScale: 1.5, rightScale: 0.85, correct: 'left', explanation: 'Hươu cao cổ cao hơn chú mèo rất nhiều!' },
      { prompt: 'Vật nào CAO HƠN?', leftLabel: 'Bông hoa', rightLabel: 'Cây thông', leftEmoji: '🌷', rightEmoji: '🌲', leftScale: 0.8, rightScale: 1.5, correct: 'right', explanation: 'Cây thông cao hơn bông hoa!' },
      { prompt: 'Công trình nào CAO HƠN?', leftLabel: 'Tòa nhà cao tầng', rightLabel: 'Ngôi nhà nhỏ', leftEmoji: '🏢', rightEmoji: '🏠', leftScale: 1.5, rightScale: 0.9, correct: 'left', explanation: 'Tòa nhà cao tầng có nhiều tầng nên cao hơn!' },
      { prompt: 'Bạn nào THẤP HƠN?', leftLabel: 'Chú voi', rightLabel: 'Chú gà con', leftEmoji: '🐘', rightEmoji: '🐥', leftScale: 1.45, rightScale: 0.75, correct: 'right', explanation: 'Chú gà con nhỏ bé và thấp hơn chú voi!' },
      { prompt: 'Vật nào CAO HƠN?', leftLabel: 'Cây nấm nhỏ', rightLabel: 'Lâu đài công chúa', leftEmoji: '🍄', rightEmoji: '🏰', leftScale: 0.75, rightScale: 1.55, correct: 'right', explanation: 'Lâu đài công chúa có tháp rất cao!' },
    ],
    size: [
      { prompt: 'Quả nào TO HƠN?', leftLabel: 'Quả dưa hấu', rightLabel: 'Quả dâu tây', leftEmoji: '🍉', rightEmoji: '🍓', leftScale: 1.5, rightScale: 0.8, correct: 'left', explanation: 'Quả dưa hấu to hơn quả dâu tây nhiều lắm!' },
      { prompt: 'Con vật nào NHỎ HƠN?', leftLabel: 'Cá voi xanh', rightLabel: 'Chú kiến nhỏ', leftEmoji: '🐋', rightEmoji: '🐜', leftScale: 1.55, rightScale: 0.7, correct: 'right', explanation: 'Chú kiến tí hon nhỏ hơn cá voi khổng lồ!' },
      { prompt: 'Phương tiện nào TO HƠN?', leftLabel: 'Xe đạp', rightLabel: 'Máy bay', leftEmoji: '🚲', rightEmoji: '✈️', leftScale: 0.85, rightScale: 1.5, correct: 'right', explanation: 'Máy bay chở hàng trăm người nên to hơn xe đạp!' },
      { prompt: 'Quả nào NHỎ HƠN?', leftLabel: 'Quả bí ngô', rightLabel: 'Quả anh đào', leftEmoji: '🎃', rightEmoji: '🍒', leftScale: 1.45, rightScale: 0.75, correct: 'right', explanation: 'Quả anh đào bé xíu nhỏ hơn quả bí ngô!' },
      { prompt: 'Hành tinh nào TO HƠN?', leftLabel: 'Mặt Trời', rightLabel: 'Mặt Trăng', leftEmoji: '☀️', rightEmoji: '🌙', leftScale: 1.55, rightScale: 0.85, correct: 'left', explanation: 'Mặt Trời khổng lồ to gấp hàng trăm lần Mặt Trăng!' },
    ],
    length: [
      { prompt: 'Phương tiện nào DÀI HƠN?', leftLabel: 'Đoàn tàu hỏa', rightLabel: 'Ô tô con', leftEmoji: '🚆', rightEmoji: '🚗', leftScale: 1.5, rightScale: 0.9, correct: 'left', explanation: 'Đoàn tàu hỏa có nhiều toa nối nhau nên dài hơn ô tô!' },
      { prompt: 'Đồ vật nào NGẮN HƠN?', leftLabel: 'Cục tẩy nhỏ', rightLabel: 'Cây thước kẻ dài', leftEmoji: '🧽', rightEmoji: '📏', leftScale: 0.8, rightScale: 1.45, correct: 'left', explanation: 'Cục tẩy ngắn hơn cây thước kẻ!' },
      { prompt: 'Con vật nào DÀI HƠN?', leftLabel: 'Chú sâu nhỏ', rightLabel: 'Con cá sấu', leftEmoji: '🐛', rightEmoji: '🐊', leftScale: 0.75, rightScale: 1.5, correct: 'right', explanation: 'Cá sấu dài hơn chú sâu nhỏ rất nhiều!' },
      { prompt: 'Đồ dùng nào DÀI HƠN?', leftLabel: 'Chiếc chổi lau nhà', rightLabel: 'Chiếc thìa ăn cơm', leftEmoji: '🧹', rightEmoji: '🥄', leftScale: 1.45, rightScale: 0.8, correct: 'left', explanation: 'Cây chổi dài hơn chiếc thìa!' },
      { prompt: 'Con vật nào NGẮN HƠN?', leftLabel: 'Con rắn dài', rightLabel: 'Chú rùa nhỏ', leftEmoji: '🐍', rightEmoji: '🐢', leftScale: 1.45, rightScale: 0.85, correct: 'right', explanation: 'Chú rùa thân ngắn hơn con rắn!' },
    ],
    weight: [
      { prompt: 'Vật nào NẶNG HƠN trên chiếc cân?', leftLabel: 'Chú voi to', rightLabel: 'Chiếc lông vũ', leftEmoji: '🐘', rightEmoji: '🪶', leftScale: 1.5, rightScale: 0.85, correct: 'left', explanation: 'Chú voi nặng hơn chiếc lông vũ nhẹ bẫng!' },
      { prompt: 'Vật nào NHẸ HƠN?', leftLabel: 'Tảng đá lớn', rightLabel: 'Quả bóng bay', leftEmoji: '🪨', rightEmoji: '🎈', leftScale: 1.45, rightScale: 0.9, correct: 'right', explanation: 'Quả bóng bay rất nhẹ, còn bay lên trời được!' },
      { prompt: 'Vật nào NẶNG HƠN?', leftLabel: 'Bông hoa nhỏ', rightLabel: 'Quả dưa hấu', leftEmoji: '🌼', rightEmoji: '🍉', leftScale: 0.8, rightScale: 1.45, correct: 'right', explanation: 'Quả dưa hấu mọng nước nặng hơn bông hoa!' },
      { prompt: 'Vật nào NẶNG HƠN?', leftLabel: 'Chiếc xe tải', rightLabel: 'Con bướm xinh', leftEmoji: '🚚', rightEmoji: '🦋', leftScale: 1.5, rightScale: 0.8, correct: 'left', explanation: 'Xe tải bằng sắt thép nặng hơn con bướm rất nhiều!' },
      { prompt: 'Vật nào NHẸ HƠN?', leftLabel: 'Chiếc lá khô', rightLabel: 'Ba lô đầy sách', leftEmoji: '🍂', rightEmoji: '🎒', leftScale: 0.8, rightScale: 1.45, correct: 'left', explanation: 'Chiếc lá nhẹ bẫng, bay theo gió dễ dàng!' },
    ],
  };

  const base = presets[mode];
  for (let i = 0; i < Math.min(count, base.length * 2); i++) {
    const item = base[i % base.length];
    qs.push({ id: `bal-${mode}-${i}`, mode, ...item });
  }
  return qs.slice(0, Math.min(count, 8));
}
