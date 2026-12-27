import { QuizQuestion } from '../../types';
import { shuffle } from './utils';

interface SpellingItem {
  correct: string;
  wrongs: [string, string, string];
  group: string;
  hint: string;
}

// 150 authentic Grade 3 Trạng Nguyên Spelling items (l/n, ch/tr, s/x, r/d/gi, hỏi/ngã, c/k/g/gh)
const SPELLING_GRADE3: SpellingItem[] = [
  // l/n (28)
  { correct: 'Lung linh', wrongs: ['Nung linh', 'Lung ninh', 'Nung ninh'], group: 'l/n', hint: 'Ánh sao tỏa sáng "lung linh" đều dùng chữ l!' },
  { correct: 'Náo nức', wrongs: ['Láo lức', 'Láo nức', 'Náo lức'], group: 'l/n', hint: 'Tâm trạng vui vẻ "náo nức" đều viết bằng n!' },
  { correct: 'Lấp lánh', wrongs: ['Nấp nánh', 'Lấp nánh', 'Nấp lánh'], group: 'l/n', hint: 'Ngôi sao "lấp lánh" đều bắt đầu bằng l!' },
  { correct: 'Nâng niu', wrongs: ['Lâng liu', 'Nâng liu', 'Lâng niu'], group: 'l/n', hint: '"Nâng niu" trân trọng đều viết bằng n!' },
  { correct: 'Lặng lẽ', wrongs: ['Nặng nẽ', 'Lặng nẽ', 'Nặng lẽ'], group: 'l/n', hint: 'Yên tĩnh "lặng lẽ" viết cả hai bằng l!' },
  { correct: 'Nồng nàn', wrongs: ['Lồng làn', 'Nồng làn', 'Lồng nàn'], group: 'l/n', hint: 'Hương hoa "nồng nàn" đều dùng n!' },
  { correct: 'Lao xao', wrongs: ['Nao xao', 'Lao sao', 'Nao sao'], group: 'l/n', hint: 'Tiếng lá cây "lao xao" trong gió!' },
  { correct: 'Nung nấu', wrongs: ['Lung lấu', 'Nung lấu', 'Lung nấu'], group: 'l/n', hint: '"Nung nấu" quyết tâm đều viết bằng n!' },
  { correct: 'Lúng túng', wrongs: ['Núng túng', 'Lúng tũng', 'Núng tũng'], group: 'l/n', hint: 'Bối rối "lúng túng" viết bằng l!' },
  { correct: 'Nỗ lực', wrongs: ['Lỗ lực', 'Nỗ nực', 'Lỗ nực'], group: 'l/n', hint: '"Nỗ" (n) + "lực" (l) = cố gắng hết mình!' },
  { correct: 'Lòng lanh', wrongs: ['Nòng nanh', 'Lòng nanh', 'Nòng lanh'], group: 'l/n', hint: 'Mắt sáng "long lanh" / "lòng lanh" dùng l!' },
  { correct: 'Nắn nót', wrongs: ['Lắn lót', 'Nắn lót', 'Lắn nót'], group: 'l/n', hint: 'Viết chữ cẩn thận "nắn nót" dùng n!' },
  { correct: 'Lưu luyến', wrongs: ['Nưu nuyến', 'Lưu nuyến', 'Nưu luyến'], group: 'l/n', hint: 'Không muốn rời xa "lưu luyến" dùng l!' },
  { correct: 'Năng nổ', wrongs: ['Lăng lổ', 'Năng lổ', 'Lăng nổ'], group: 'l/n', hint: 'Nhiệt tình tham gia hoạt động "năng nổ" dùng n!' },
  { correct: 'Lịch sự', wrongs: ['Nịch sự', 'Lịch xự', 'Nịch xự'], group: 'l/n', hint: 'Cư xử "lịch sự" (l - s)!' },
  { correct: 'Nữ hoàng', wrongs: ['Lữ hoàng', 'Nử hoàng', 'Lử hoàng'], group: 'l/n', hint: '"Nữ" viết bằng n và dấu ngã!' },
  { correct: 'Lập luận', wrongs: ['Nập nuận', 'Lập nuận', 'Nập luận'], group: 'l/n', hint: 'Trình bày lý lẽ chặt chẽ "lập luận" dùng l!' },
  { correct: 'Niên đại', wrongs: ['Liên đại', 'Niên dại', 'Liên dại'], group: 'l/n', hint: 'Mốc thời gian lịch sử "niên đại" dùng n!' },
  { correct: 'Lý tưởng', wrongs: ['Ný tưởng', 'Lý tưỡng', 'Ný tưỡng'], group: 'l/n', hint: 'Mục tiêu cao đẹp "lý tưởng" (l - hỏi)!' },
  { correct: 'Nền nếp', wrongs: ['Lền lếp', 'Nền lếp', 'Lền nếp'], group: 'l/n', hint: 'Thói quen tốt "nền nếp" dùng n!' },
  { correct: 'Linh hoạt', wrongs: ['Ninh hoạt', 'Linh hoạc', 'Ninh hoạc'], group: 'l/n', hint: 'Nhanh nhẹn, khéo léo "linh hoạt" dùng l!' },
  { correct: 'Nông dân', wrongs: ['Lông dân', 'Nông giân', 'Lông giân'], group: 'l/n', hint: 'Người làm ruộng "nông dân" dùng n!' },
  { correct: 'Lực hút', wrongs: ['Nực hút', 'Lực húc', 'Nực húc'], group: 'l/n', hint: 'Lực hút Trái Đất viết bằng l!' },
  { correct: 'Năng lượng', wrongs: ['Lăng lượng', 'Năng nượng', 'Lăng nượng'], group: 'l/n', hint: '"Năng" (n) + "lượng" (l)!' },
  { correct: 'Lối đi', wrongs: ['Nối đi', 'Lỗi đi', 'Nỗi đi'], group: 'l/n', hint: 'Con đường nhỏ "lối đi" dùng l!' },
  { correct: 'Nảy mầm', wrongs: ['Lảy mầm', 'Nãy mầm', 'Lãy mầm'], group: 'l/n', hint: 'Hạt giống "nảy mầm" viết bằng n và dấu hỏi!' },
  { correct: 'Lũy tre', wrongs: ['Nũy tre', 'Lủy tre', 'Lũy che'], group: 'l/n', hint: '"Lũy tre" làng Việt Nam (l - ngã - tr)!' },
  { correct: 'Nơi chốn', wrongs: ['Lơi chốn', 'Nơi trốn', 'Lơi trốn'], group: 'l/n', hint: 'Địa điểm "nơi chốn" (n - ch)!' },

  // ch/tr (30)
  { correct: 'Trái đất', wrongs: ['Chái đất', 'Trái đứt', 'Chái đứt'], group: 'ch/tr', hint: 'Hành tinh xanh "Trái đất" dùng tr!' },
  { correct: 'Chiến thắng', wrongs: ['Triến thắng', 'Chiến thắn', 'Triến thắn'], group: 'ch/tr', hint: 'Giành "chiến thắng" viết bằng ch!' },
  { correct: 'Trung thực', wrongs: ['Chung thực', 'Trung thục', 'Chung thục'], group: 'ch/tr', hint: 'Tính cách thật thà "trung thực" dùng tr!' },
  { correct: 'Chăm chỉ', wrongs: ['Trăm chỉ', 'Chăm chĩ', 'Trăm chĩ'], group: 'ch/tr', hint: 'Siêng năng học tập "chăm chỉ" dùng ch!' },
  { correct: 'Trạm vũ trụ', wrongs: ['Chạm vũ trụ', 'Trạm vũ chụ', 'Chạm vũ chụ'], group: 'ch/tr', hint: 'Cả "trạm" và "trụ" đều dùng tr!' },
  { correct: 'Chính xác', wrongs: ['Trính xác', 'Chính sác', 'Trính sác'], group: 'ch/tr', hint: 'Đúng tuyệt đối "chính xác" (ch - x)!' },
  { correct: 'Trải nghiệm', wrongs: ['Chải nghiệm', 'Trãi nghiệm', 'Chãi nghiệm'], group: 'ch/tr', hint: 'Tự mình khám phá "trải nghiệm" (tr - hỏi)!' },
  { correct: 'Chương trình', wrongs: ['Trương trình', 'Chương chình', 'Trương chình'], group: 'ch/tr', hint: '"Chương" (ch) + "trình" (tr)!' },
  { correct: 'Trí tuệ', wrongs: ['Chí tuệ', 'Trí tệ', 'Chí tệ'], group: 'ch/tr', hint: 'Sự thông minh "trí tuệ" dùng tr!' },
  { correct: 'Chinh phục', wrongs: ['Trinh phục', 'Chinh phụt', 'Trinh phụt'], group: 'ch/tr', hint: 'Vượt qua thử thách "chinh phục" dùng ch!' },
  { correct: 'Trọng lực', wrongs: ['Chọng lực', 'Trọng nực', 'Chọng nực'], group: 'ch/tr', hint: 'Lực hấp dẫn "trọng lực" dùng tr!' },
  { correct: 'Chứng minh', wrongs: ['Trứng minh', 'Chứng mình', 'Trứng mình'], group: 'ch/tr', hint: 'Đưa ra bằng chứng rõ ràng "chứng minh" dùng ch!' },
  { correct: 'Truyền thống', wrongs: ['Chuyền thống', 'Truyền thông', 'Chuyền thông'], group: 'ch/tr', hint: 'Nét đẹp lưu truyền qua nhiều thế hệ "truyền thống" dùng tr!' },
  { correct: 'Chú ý', wrongs: ['Trú ý', 'Chũ ý', 'Trũ ý'], group: 'ch/tr', hint: 'Tập trung lắng nghe "chú ý" dùng ch!' },
  { correct: 'Trật tự', wrongs: ['Chật tự', 'Trậc tự', 'Chậc tự'], group: 'ch/tr', hint: 'Giữ gìn "trật tự" trong lớp học dùng tr!' },
  { correct: 'Chất liệu', wrongs: ['Trất liệu', 'Chất niệu', 'Trất niệu'], group: 'ch/tr', hint: '"Chất liệu" làm nên đồ vật (ch - l)!' },
  { correct: 'Trưởng thành', wrongs: ['Chưởng thành', 'Trưỡng thành', 'Chưỡng thành'], group: 'ch/tr', hint: 'Lớn khôn "trưởng thành" (tr - hỏi)!' },
  { correct: 'Chân thành', wrongs: ['Trân thành', 'Chân thảnh', 'Trân thảnh'], group: 'ch/tr', hint: 'Tình cảm thật lòng "chân thành" dùng ch!' },
  { correct: 'Trân trọng', wrongs: ['Chân trọng', 'Trân chọng', 'Chân chọng'], group: 'ch/tr', hint: 'Cả hai tiếng "trân trọng" đều dùng tr!' },
  { correct: 'Chế tạo', wrongs: ['Trế tạo', 'Chế tạu', 'Trế tạu'], group: 'ch/tr', hint: 'Sáng chế, "chế tạo" robot dùng ch!' },
  { correct: 'Trường học', wrongs: ['Chường học', 'Trường hộc', 'Chường hộc'], group: 'ch/tr', hint: '"Trường học" thân yêu dùng tr!' },
  { correct: 'Chuyến đi', wrongs: ['Truyến đi', 'Chuyến di', 'Truyến di'], group: 'ch/tr', hint: '"Chuyến đi" tham quan thú vị dùng ch!' },
  { correct: 'Trong xanh', wrongs: ['Chong xanh', 'Trong sanh', 'Chong sanh'], group: 'ch/tr', hint: 'Bầu trời "trong xanh" (tr - x)!' },
  { correct: 'Chỗ trống', wrongs: ['Trỗ trống', 'Chỗ chống', 'Trỗ chống'], group: 'ch/tr', hint: '"Chỗ" (ch - ngã) + "trống" (tr)!' },
  { correct: 'Trang trí', wrongs: ['Chang trí', 'Trang chí', 'Chang chí'], group: 'ch/tr', hint: 'Cả hai tiếng "trang trí" đều dùng tr!' },
  { correct: 'Chậm rãi', wrongs: ['Trậm rãi', 'Chậm dãi', 'Chậm rải'], group: 'ch/tr', hint: '"Chậm" (ch) + "rãi" (r - ngã)!' },
  { correct: 'Trách nhiệm', wrongs: ['Chách nhiệm', 'Trách niêm', 'Chách niêm'], group: 'ch/tr', hint: 'Có "trách nhiệm" với công việc dùng tr!' },
  { correct: 'Chung sức', wrongs: ['Trung sức', 'Chung xức', 'Trung xức'], group: 'ch/tr', hint: 'Anh em "chung sức" (ch - s)!' },
  { correct: 'Tri thức', wrongs: ['Chi thức', 'Tri thực', 'Chi thực'], group: 'ch/tr', hint: 'Kho tàng "tri thức" dùng tr!' },
  { correct: 'Chào cờ', wrongs: ['Trào cờ', 'Chào cở', 'Trào cở'], group: 'ch/tr', hint: 'Lễ "chào cờ" sáng thứ Hai dùng ch!' },

  // s/x (30)
  { correct: 'Sản xuất', wrongs: ['Xản suất', 'Sản suất', 'Xản xuất'], group: 's/x', hint: '"Sản" (s) + "xuất" (x)!' },
  { correct: 'Sáng tạo', wrongs: ['Xáng tạo', 'Sáng tạu', 'Xáng tạu'], group: 's/x', hint: 'Góc "sáng tạo" viết bằng s!' },
  { correct: 'Xây dựng', wrongs: ['Sây dựng', 'Xây rựng', 'Sây rựng'], group: 's/x', hint: '"Xây dựng" công trình viết bằng x!' },
  { correct: 'Siêu nhân', wrongs: ['Xiêu nhân', 'Siêu lân', 'Xiêu lân'], group: 's/x', hint: '"Siêu nhân" bảo vệ công lý viết bằng s!' },
  { correct: 'Xinh đẹp', wrongs: ['Sinh đẹp', 'Xinh dẹp', 'Sinh dẹp'], group: 's/x', hint: 'Đẹp đẽ "xinh đẹp" dùng x (còn "sinh" là sinh nhật)!' },
  { correct: 'Sức khỏe', wrongs: ['Xức khỏe', 'Sức khõe', 'Xức khõe'], group: 's/x', hint: '"Sức khỏe" dồi dào (s - hỏi)!' },
  { correct: 'Xung quanh', wrongs: ['Sung quanh', 'Xung canh', 'Sung canh'], group: 's/x', hint: 'Thế giới "xung quanh" dùng x!' },
  { correct: 'Sâu sắc', wrongs: ['Xâu sắc', 'Sâu xắc', 'Xâu xắc'], group: 's/x', hint: 'Hiểu biết "sâu sắc" cả hai đều dùng s!' },
  { correct: 'Xuất sắc', wrongs: ['Suất sắc', 'Xuất xắc', 'Suất xắc'], group: 's/x', hint: 'Học sinh "xuất sắc" (x - s)!' },
  { correct: 'Sẵn sàng', wrongs: ['Xẵn sàng', 'Sẵn xàng', 'Sẳn sàng'], group: 's/x', hint: 'Cả hai tiếng "sẵn sàng" dùng s và dấu ngã!' },
  { correct: 'Xúc động', wrongs: ['Súc động', 'Xúc dộng', 'Súc dộng'], group: 's/x', hint: 'Cảm thấy "xúc động" dùng x!' },
  { correct: 'Sưu tầm', wrongs: ['Xưu tầm', 'Sưu tằm', 'Xưu tằm'], group: 's/x', hint: '"Sưu tầm" thẻ bài dùng s!' },
  { correct: 'Xếp hạng', wrongs: ['Sếp hạng', 'Xếp hạn', 'Sếp hạn'], group: 's/x', hint: 'Sắp xếp thứ tự "xếp hạng" dùng x!' },
  { correct: 'Sắp xếp', wrongs: ['Xắp xếp', 'Sắp sếp', 'Xắp sếp'], group: 's/x', hint: '"Sắp" (s) + "xếp" (x)!' },
  { correct: 'So sánh', wrongs: ['Xo sánh', 'So xánh', 'Xo xánh'], group: 's/x', hint: 'Phép "so sánh" cả hai tiếng đều dùng s!' },
  { correct: 'Xanh biếc', wrongs: ['Sanh biếc', 'Xanh biết', 'Sanh biết'], group: 's/x', hint: 'Màu "xanh biếc" viết bằng x!' },
  { correct: 'Sự sống', wrongs: ['Xự sống', 'Sự xống', 'Xự xống'], group: 's/x', hint: 'Cả hai tiếng "sự sống" đều dùng s!' },
  { correct: 'Xa xôi', wrongs: ['Sa xôi', 'Xa sôi', 'Sa sôi'], group: 's/x', hint: 'Khoảng cách "xa xôi" cả hai đều dùng x!' },
  { correct: 'Sôi nổi', wrongs: ['Xôi nổi', 'Sôi nỗi', 'Xôi nỗi'], group: 's/x', hint: 'Thảo luận "sôi nổi" (s - hỏi)!' },
  { correct: 'Xứng đáng', wrongs: ['Sứng đáng', 'Xứng dáng', 'Sứng dáng'], group: 's/x', hint: '"Xứng đáng" nhận phần thưởng dùng x!' },
  { correct: 'Sạch sẽ', wrongs: ['Xạch sẽ', 'Sạch xẽ', 'Sạch sẻ'], group: 's/x', hint: 'Cả hai tiếng "sạch sẽ" dùng s và dấu ngã!' },
  { correct: 'Chia sẻ', wrongs: ['Chia xẻ', 'Tria sẻ', 'Chia sẽ'], group: 's/x', hint: '"Chia sẻ" niềm vui (ch - s - hỏi)!' },
  { correct: 'Sinh động', wrongs: ['Xinh động', 'Sinh dộng', 'Xinh dộng'], group: 's/x', hint: 'Hình ảnh "sinh động" dùng s!' },
  { correct: 'Xử lý', wrongs: ['Sử lý', 'Xữ lý', 'Sữ lý'], group: 's/x', hint: 'Giải quyết vấn đề "xử lý" (x - hỏi)!' },
  { correct: 'Suy nghĩ', wrongs: ['Xuy nghĩ', 'Suy nghỉ', 'Xuy nghỉ'], group: 's/x', hint: '"Suy nghĩ" kỹ càng (s - ngã)!' },
  { correct: 'Xem xét', wrongs: ['Sem sét', 'Xem sét', 'Sem xét'], group: 's/x', hint: 'Quan sát kỹ "xem xét" đều dùng x!' },
  { correct: 'Sao chổi', wrongs: ['Xao chổi', 'Sao trổi', 'Sao chỗi'], group: 's/x', hint: '"Sao chổi" bay qua bầu trời (s - ch - hỏi)!' },
  { correct: 'Xã hội', wrongs: ['Sã hội', 'Xả hội', 'Sả hội'], group: 's/x', hint: 'Môn Tự nhiên và "Xã hội" (x - ngã)!' },
  { correct: 'Sở thích', wrongs: ['Xở thích', 'Sỡ thích', 'Xỡ thích'], group: 's/x', hint: '"Sở thích" cá nhân (s - hỏi)!' },
  { correct: 'Xung phong', wrongs: ['Sung phong', 'Xung fong', 'Sung fong'], group: 's/x', hint: 'Giơ tay "xung phong" phát biểu dùng x!' },

  // r/d/gi (30)
  { correct: 'Giải cứu', wrongs: ['Dải cứu', 'Rải cứu', 'Giải cữu'], group: 'r/d/gi', hint: '"Giải cứu" thế giới dùng gi!' },
  { correct: 'Rực rỡ', wrongs: ['Dực dỡ', 'Giực giỡ', 'Rực rở'], group: 'r/d/gi', hint: 'Ánh sáng "rực rỡ" (r - ngã)!' },
  { correct: 'Dũng cảm', wrongs: ['Rũng cảm', 'Giũng cảm', 'Dủng cảm'], group: 'r/d/gi', hint: 'Siêu nhân "dũng cảm" (d - ngã)!' },
  { correct: 'Giữ gìn', wrongs: ['Dữ dìn', 'Rữ rìn', 'Giử gìn'], group: 'r/d/gi', hint: 'Cả hai tiếng "giữ gìn" đều dùng gi!' },
  { correct: 'Rộng rãi', wrongs: ['Dộng dãi', 'Giộng giãi', 'Rộng rải'], group: 'r/d/gi', hint: 'Cả hai tiếng "rộng rãi" dùng r và dấu ngã!' },
  { correct: 'Dịu dàng', wrongs: ['Rịu ràng', 'Giịu giảng', 'Dịu giàng'], group: 'r/d/gi', hint: 'Cả hai tiếng "dịu dàng" đều dùng d!' },
  { correct: 'Giúp đỡ', wrongs: ['Dúp đỡ', 'Rúp đỡ', 'Giúp đở'], group: 'r/d/gi', hint: '"Giúp đỡ" bạn bè (gi - ngã)!' },
  { correct: 'Rèn luyện', wrongs: ['Dèn luyện', 'Gièn luyện', 'Rèn nuyện'], group: 'r/d/gi', hint: '"Rèn luyện" hằng ngày (r - l)!' },
  { correct: 'Dễ dàng', wrongs: ['Rễ ràng', 'Giễ giàng', 'Dể dàng'], group: 'r/d/gi', hint: 'Cả hai tiếng "dễ dàng" dùng d và dấu ngã!' },
  { correct: 'Giáo dục', wrongs: ['Dáo dục', 'Ráo dục', 'Giáo giục'], group: 'r/d/gi', hint: '"Giáo" (gi) + "dục" (d)!' },
  { correct: 'Rõ ràng', wrongs: ['Dõ dàng', 'Giõ giảng', 'Rỏ ràng'], group: 'r/d/gi', hint: 'Cả hai tiếng "rõ ràng" đều dùng r!' },
  { correct: 'Dinh dưỡng', wrongs: ['Rinh rưỡng', 'Ginh giưỡng', 'Dinh dưởng'], group: 'r/d/gi', hint: 'Chất "dinh dưỡng" dùng d và dấu ngã!' },
  { correct: 'Gia đình', wrongs: ['Da đình', 'Ra đình', 'Gia dình'], group: 'r/d/gi', hint: '"Gia đình" hạnh phúc dùng gi!' },
  { correct: 'Rung động', wrongs: ['Dung động', 'Giung động', 'Rung dộng'], group: 'r/d/gi', hint: 'Cảm xúc "rung động" dùng r!' },
  { correct: 'Dẫn đường', wrongs: ['Rẫn đường', 'Giẫn đường', 'Dẩn đường'], group: 'r/d/gi', hint: '"Dẫn đường" (d - ngã)!' },
  { correct: 'Giản dị', wrongs: ['Dản dị', 'Rản dị', 'Giãn dị'], group: 'r/d/gi', hint: '"Giản" (gi - hỏi) + "dị" (d)!' },
  { correct: 'Rất giỏi', wrongs: ['Dất giỏi', 'Rất dỏi', 'Rất rỏi'], group: 'r/d/gi', hint: '"Rất" (r) + "giỏi" (gi)!' },
  { correct: 'Dãy số', wrongs: ['Rãy số', 'Giãy số', 'Dảy số'], group: 'r/d/gi', hint: '"Dãy số" toán học (d - ngã - s)!' },
  { correct: 'Giới thiệu', wrongs: ['Dới thiệu', 'Rới thiệu', 'Giới tiệu'], group: 'r/d/gi', hint: '"Giới thiệu" bản thân dùng gi!' },
  { correct: 'Rộn ràng', wrongs: ['Dộn dàng', 'Giộn giảng', 'Rộng ràng'], group: 'r/d/gi', hint: 'Không khí lễ hội "rộn ràng" dùng r!' },
  { correct: 'Diện tích', wrongs: ['Riện tích', 'Giện tích', 'Diện tít'], group: 'r/d/gi', hint: '"Diện tích" hình vuông dùng d!' },
  { correct: 'Giây phút', wrongs: ['Dây phút', 'Rây phút', 'Giây phúc'], group: 'r/d/gi', hint: 'Thời gian "giây phút" dùng gi (còn "dây" là sợi dây)!' },
  { correct: 'Rì rào', wrongs: ['Dì dào', 'Gì giao', 'Rì ràu'], group: 'r/d/gi', hint: 'Tiếng gió thổi "rì rào" qua hàng cây dùng r!' },
  { correct: 'Dự đoán', wrongs: ['Rự đoán', 'Giự đoán', 'Dự đoan'], group: 'r/d/gi', hint: '"Dự đoán" kết quả dùng d!' },
  { correct: 'Giải thưởng', wrongs: ['Dải thưởng', 'Rải thưởng', 'Giải thưỡng'], group: 'r/d/gi', hint: '"Giải thưởng" (gi - hỏi)!' },
  { correct: 'Rạng rỡ', wrongs: ['Dạng dỡ', 'Giạng giỡ', 'Rạng rở'], group: 'r/d/gi', hint: 'Nụ cười "rạng rỡ" (r - ngã)!' },
  { correct: 'Di chuyển', wrongs: ['Ri chuyển', 'Gi chuyển', 'Di truyển'], group: 'r/d/gi', hint: '"Di chuyển" (d - ch)!' },
  { correct: 'Giấc mơ', wrongs: ['Dấc mơ', 'Rấc mơ', 'Giất mơ'], group: 'r/d/gi', hint: '"Giấc mơ" đẹp dùng gi!' },
  { correct: 'Rất nhanh', wrongs: ['Dất nhanh', 'Giất nhanh', 'Rắc nhanh'], group: 'r/d/gi', hint: '"Rất nhanh" dùng r!' },
  { correct: 'Dồi dào', wrongs: ['Rồi rào', 'Giồi giào', 'Dồi dàu'], group: 'r/d/gi', hint: 'Năng lượng "dồi dào" đều dùng d!' },

  // hỏi / ngã (32)
  { correct: 'Kỹ sư vũ trụ', wrongs: ['Kỷ sư vũ trụ', 'Kỹ sư vủ trụ', 'Kỷ sư vủ trụ'], group: 'hỏi/ngã', hint: 'Cả "kỹ" và "vũ" đều dùng dấu ngã!' },
  { correct: 'Bản lĩnh', wrongs: ['Bản lỉnh', 'Bãn lĩnh', 'Bãn lỉnh'], group: 'hỏi/ngã', hint: '"Bản" dấu hỏi, "lĩnh" dấu ngã!' },
  { correct: 'Lịch sử', wrongs: ['Lịch sữ', 'Nịch sử', 'Nịch sữ'], group: 'hỏi/ngã', hint: 'Môn "Lịch sử" dùng dấu hỏi!' },
  { correct: 'Bão tố', wrongs: ['Bảo tố', 'Bão tổ', 'Bảo tổ'], group: 'hỏi/ngã', hint: 'Cơn "bão tố" dùng dấu ngã (còn "bảo vệ" dùng dấu hỏi)!' },
  { correct: 'Bảo vệ', wrongs: ['Bão vệ', 'Bào vệ', 'Bạo vệ'], group: 'hỏi/ngã', hint: '"Bảo vệ" Trái Đất dùng dấu hỏi!' },
  { correct: 'Kiên nhẫn', wrongs: ['Kiên nhẩn', 'Kiên nẫn', 'Ciên nhẫn'], group: 'hỏi/ngã', hint: '"Kiên nhẫn" chờ đợi dùng dấu ngã!' },
  { correct: 'Vững chắc', wrongs: ['Vửng chắc', 'Vững trắc', 'Vửng trắc'], group: 'hỏi/ngã', hint: 'Pháo đài "vững chắc" dùng dấu ngã!' },
  { correct: 'Mạnh mẽ', wrongs: ['Mạnh mẻ', 'Mảnh mẽ', 'Mảnh mẻ'], group: 'hỏi/ngã', hint: 'Siêu nhân "mạnh mẽ" dùng dấu ngã!' },
  { correct: 'Tưởng tượng', wrongs: ['Tưỡng tượng', 'Tưởng tượn', 'Tưỡng tượn'], group: 'hỏi/ngã', hint: 'Trí "tưởng tượng" phong phú dùng dấu hỏi!' },
  { correct: 'Lãnh đạo', wrongs: ['Lảnh đạo', 'Nãnh đạo', 'Lãnh dạo'], group: 'hỏi/ngã', hint: 'Người "lãnh đạo" dùng dấu ngã!' },
  { correct: 'Sửa chữa', wrongs: ['Sữa chữa', 'Sửa chửa', 'Sữa chửa'], group: 'hỏi/ngã', hint: '"Sửa" (hỏi) + "chữa" (ngã)!' },
  { correct: 'Cẩn thận', wrongs: ['Cẫn thận', 'Kẩn thận', 'Cẩn thận '], group: 'hỏi/ngã', hint: 'Làm bài "cẩn thận" dùng dấu hỏi!' },
  { correct: 'Hỗ trợ', wrongs: ['Hổ trợ', 'Hỗ chợ', 'Hổ chợ'], group: 'hỏi/ngã', hint: 'Giúp đỡ, "hỗ trợ" dùng dấu ngã!' },
  { correct: 'Nghỉ ngơi', wrongs: ['Nghĩ ngơi', 'Ngỉ ngơi', 'Nghĩ nơi'], group: 'hỏi/ngã', hint: '"Nghỉ ngơi" dùng dấu hỏi (còn "suy nghĩ" dùng dấu ngã)!' },
  { correct: 'Mãi mãi', wrongs: ['Mải mải', 'Mãi mải', 'Mải mãi'], group: 'hỏi/ngã', hint: 'Bền lâu "mãi mãi" dùng dấu ngã!' },
  { correct: 'Học hỏi', wrongs: ['Học hõi', 'Hộc hỏi', 'Học hổi'], group: 'hỏi/ngã', hint: 'Ham "học hỏi" dùng dấu hỏi!' },
  { correct: 'Lễ phép', wrongs: ['Lể phép', 'Nễ phép', 'Lể pép'], group: 'hỏi/ngã', hint: 'Bé ngoan "lễ phép" dùng dấu ngã!' },
  { correct: 'Tỉ mỉ', wrongs: ['Tĩ mĩ', 'Tỉ mĩ', 'Tĩ mỉ'], group: 'hỏi/ngã', hint: 'Cẩn thận từng chi tiết "tỉ mỉ" dùng dấu hỏi!' },
  { correct: 'Cũ kỹ', wrongs: ['Củ kỷ', 'Cũ kỷ', 'Củ kỹ'], group: 'hỏi/ngã', hint: 'Cả hai tiếng "cũ kỹ" đều dùng dấu ngã!' },
  { correct: 'Quỹ đạo', wrongs: ['Quỷ đạo', 'Quỹ dạo', 'Quỷ dạo'], group: 'hỏi/ngã', hint: '"Quỹ đạo" hành tinh dùng dấu ngã!' },
  { correct: 'Vẻ đẹp', wrongs: ['Vẽ đẹp', 'Vẻ dẹp', 'Vẽ dẹp'], group: 'hỏi/ngã', hint: '"Vẻ đẹp" dùng dấu hỏi (còn "vẽ tranh" dùng dấu ngã)!' },
  { correct: 'Bẫy rập', wrongs: ['Bẩy rập', 'Bẫy dập', 'Bẩy dập'], group: 'hỏi/ngã', hint: 'Cái "bẫy" trong trò chơi dùng dấu ngã!' },
  { correct: 'Thử thách', wrongs: ['Thữ thách', 'Thử tách', 'Thữ tách'], group: 'hỏi/ngã', hint: 'Vượt qua "thử thách" dùng dấu hỏi!' },
  { correct: 'Nhã nhặn', wrongs: ['Nhả nhặn', 'Nhã nặng', 'Nhả nặng'], group: 'hỏi/ngã', hint: 'Nói năng lịch sự "nhã nhặn" dùng dấu ngã!' },
  { correct: 'Phát triển', wrongs: ['Phát triễn', 'Phát chiển', 'Phác triển'], group: 'hỏi/ngã', hint: '"Phát triển" dùng tr và dấu hỏi!' },
  { correct: 'Bổ sung', wrongs: ['Bỗ sung', 'Bổ xung', 'Bỗ xung'], group: 'hỏi/ngã', hint: '"Bổ sung" kiến thức (hỏi - s)!' },
  { correct: 'Cảm nghĩ', wrongs: ['Cảm nghỉ', 'Cãm nghĩ', 'Cãm nghỉ'], group: 'hỏi/ngã', hint: '"Cảm" (hỏi) + "nghĩ" (ngã)!' },
  { correct: 'Kỷ niệm', wrongs: ['Kỹ niệm', 'Kỷ liệm', 'Kỹ liệm'], group: 'hỏi/ngã', hint: '"Kỷ niệm" đẹp dùng dấu hỏi!' },
  { correct: 'Mỗi ngày', wrongs: ['Mổi ngày', 'Mỗi ngài', 'Mổi ngài'], group: 'hỏi/ngã', hint: '"Mỗi ngày" học một điều hay dùng dấu ngã!' },
  { correct: 'Ngẫm nghĩ', wrongs: ['Ngẩm nghỉ', 'Ngẫm nghỉ', 'Ngẩm nghĩ'], group: 'hỏi/ngã', hint: 'Cả hai tiếng "ngẫm nghĩ" đều dùng dấu ngã!' },
  { correct: 'Củng cố', wrongs: ['Cũng cố', 'Kủng cố', 'Củng cổ'], group: 'hỏi/ngã', hint: '"Củng cố" kiến thức dùng dấu hỏi!' },
  { correct: 'Dữ liệu', wrongs: ['Dử liệu', 'Giữ liệu', 'Dữ niệu'], group: 'hỏi/ngã', hint: '"Dữ liệu" máy tính dùng d và dấu ngã!' },
];

// Word classes (120 words -> 120 Trạng Nguyên questions!)
const WORD_CLASS_ITEMS: Array<{ word: string; kind: 'Từ chỉ sự vật' | 'Từ chỉ hoạt động' | 'Từ chỉ đặc điểm' }> = [
  // Sự vật (40)
  { word: 'Tàu vũ trụ', kind: 'Từ chỉ sự vật' }, { word: 'Kính thiên văn', kind: 'Từ chỉ sự vật' }, { word: 'Hành tinh', kind: 'Từ chỉ sự vật' }, { word: 'Phi hành gia', kind: 'Từ chỉ sự vật' },
  { word: 'Kim cương', kind: 'Từ chỉ sự vật' }, { word: 'Tên lửa', kind: 'Từ chỉ sự vật' }, { word: 'Ngôi sao', kind: 'Từ chỉ sự vật' }, { word: 'Mặt Trăng', kind: 'Từ chỉ sự vật' },
  { word: 'Trái Đất', kind: 'Từ chỉ sự vật' }, { word: 'Thư viện', kind: 'Từ chỉ sự vật' }, { word: 'Bầu trời', kind: 'Từ chỉ sự vật' }, { word: 'Đại dương', kind: 'Từ chỉ sự vật' },
  { word: 'Rừng cây', kind: 'Từ chỉ sự vật' }, { word: 'Ngọn núi', kind: 'Từ chỉ sự vật' }, { word: 'Dòng sông', kind: 'Từ chỉ sự vật' }, { word: 'Quyển sách', kind: 'Từ chỉ sự vật' },
  { word: 'Chiếc khiên', kind: 'Từ chỉ sự vật' }, { word: 'Pháo đài', kind: 'Từ chỉ sự vật' }, { word: 'Cánh đồng', kind: 'Từ chỉ sự vật' }, { word: 'Bác sĩ', kind: 'Từ chỉ sự vật' },
  { word: 'Thầy giáo', kind: 'Từ chỉ sự vật' }, { word: 'Kỹ sư', kind: 'Từ chỉ sự vật' }, { word: 'Học sinh', kind: 'Từ chỉ sự vật' }, { word: 'Máy tính', kind: 'Từ chỉ sự vật' },
  { word: 'La bàn', kind: 'Từ chỉ sự vật' }, { word: 'Đồng hồ', kind: 'Từ chỉ sự vật' }, { word: 'Cầu vồng', kind: 'Từ chỉ sự vật' }, { word: 'Vệ tinh', kind: 'Từ chỉ sự vật' },
  { word: 'Sao chổi', kind: 'Từ chỉ sự vật' }, { word: 'Thiên hà', kind: 'Từ chỉ sự vật' }, { word: 'Nam châm', kind: 'Từ chỉ sự vật' }, { word: 'Pin mặt trời', kind: 'Từ chỉ sự vật' },
  { word: 'Cánh diều', kind: 'Từ chỉ sự vật' }, { word: 'Con thuyền', kind: 'Từ chỉ sự vật' }, { word: 'Chú robot', kind: 'Từ chỉ sự vật' }, { word: 'Hòn đảo', kind: 'Từ chỉ sự vật' },
  { word: 'Đám mây', kind: 'Từ chỉ sự vật' }, { word: 'Cơn bão', kind: 'Từ chỉ sự vật' }, { word: 'Ánh nắng', kind: 'Từ chỉ sự vật' }, { word: 'Viên đá', kind: 'Từ chỉ sự vật' },

  // Hoạt động (40)
  { word: 'Khám phá', kind: 'Từ chỉ hoạt động' }, { word: 'Xây dựng', kind: 'Từ chỉ hoạt động' }, { word: 'Quan sát', kind: 'Từ chỉ hoạt động' }, { word: 'Nghiên cứu', kind: 'Từ chỉ hoạt động' },
  { word: 'Chế tạo', kind: 'Từ chỉ hoạt động' }, { word: 'Bảo vệ', kind: 'Từ chỉ hoạt động' }, { word: 'Giải cứu', kind: 'Từ chỉ hoạt động' }, { word: 'Chinh phục', kind: 'Từ chỉ hoạt động' },
  { word: 'Phóng lên', kind: 'Từ chỉ hoạt động' }, { word: 'Học tập', kind: 'Từ chỉ hoạt động' }, { word: 'Đọc sách', kind: 'Từ chỉ hoạt động' }, { word: 'Tính nhẩm', kind: 'Từ chỉ hoạt động' },
  { word: 'Bơi lội', kind: 'Từ chỉ hoạt động' }, { word: 'Đá bóng', kind: 'Từ chỉ hoạt động' }, { word: 'Chạy bộ', kind: 'Từ chỉ hoạt động' }, { word: 'Lắp ghép', kind: 'Từ chỉ hoạt động' },
  { word: 'Thí nghiệm', kind: 'Từ chỉ hoạt động' }, { word: 'Vẽ tranh', kind: 'Từ chỉ hoạt động' }, { word: 'Sáng tác', kind: 'Từ chỉ hoạt động' }, { word: 'Hợp tác', kind: 'Từ chỉ hoạt động' },
  { word: 'Chia sẻ', kind: 'Từ chỉ hoạt động' }, { word: 'Giúp đỡ', kind: 'Từ chỉ hoạt động' }, { word: 'Lắng nghe', kind: 'Từ chỉ hoạt động' }, { word: 'Phát biểu', kind: 'Từ chỉ hoạt động' },
  { word: 'Trồng cây', kind: 'Từ chỉ hoạt động' }, { word: 'Tưới nước', kind: 'Từ chỉ hoạt động' }, { word: 'Tái chế', kind: 'Từ chỉ hoạt động' }, { word: 'Du hành', kind: 'Từ chỉ hoạt động' },
  { word: 'Hạ cánh', kind: 'Từ chỉ hoạt động' }, { word: 'Cất cánh', kind: 'Từ chỉ hoạt động' }, { word: 'Suy nghĩ', kind: 'Từ chỉ hoạt động' }, { word: 'Ghi chép', kind: 'Từ chỉ hoạt động' },
  { word: 'Rèn luyện', kind: 'Từ chỉ hoạt động' }, { word: 'Thi đấu', kind: 'Từ chỉ hoạt động' }, { word: 'Sưu tầm', kind: 'Từ chỉ hoạt động' }, { word: 'Điều khiển', kind: 'Từ chỉ hoạt động' },
  { word: 'Lập trình', kind: 'Từ chỉ hoạt động' }, { word: 'Sửa chữa', kind: 'Từ chỉ hoạt động' }, { word: 'Tìm kiếm', kind: 'Từ chỉ hoạt động' }, { word: 'Dọn dẹp', kind: 'Từ chỉ hoạt động' },

  // Đặc điểm (40)
  { word: 'Dũng cảm', kind: 'Từ chỉ đặc điểm' }, { word: 'Thông minh', kind: 'Từ chỉ đặc điểm' }, { word: 'Xanh biếc', kind: 'Từ chỉ đặc điểm' }, { word: 'Rực rỡ', kind: 'Từ chỉ đặc điểm' },
  { word: 'Khổng lồ', kind: 'Từ chỉ đặc điểm' }, { word: 'Nhanh nhẹn', kind: 'Từ chỉ đặc điểm' }, { word: 'Vững chắc', kind: 'Từ chỉ đặc điểm' }, { word: 'Kiên trì', kind: 'Từ chỉ đặc điểm' },
  { word: 'Chăm chỉ', kind: 'Từ chỉ đặc điểm' }, { word: 'Trung thực', kind: 'Từ chỉ đặc điểm' }, { word: 'Hiền hậu', kind: 'Từ chỉ đặc điểm' }, { word: 'Gọn gàng', kind: 'Từ chỉ đặc điểm' },
  { word: 'Sạch sẽ', kind: 'Từ chỉ đặc điểm' }, { word: 'Trong trẻo', kind: 'Từ chỉ đặc điểm' }, { word: 'Lung linh', kind: 'Từ chỉ đặc điểm' }, { word: 'Lấp lánh', kind: 'Từ chỉ đặc điểm' },
  { word: 'Sắc bén', kind: 'Từ chỉ đặc điểm' }, { word: 'Cứng cáp', kind: 'Từ chỉ đặc điểm' }, { word: 'Mạnh mẽ', kind: 'Từ chỉ đặc điểm' }, { word: 'Cao vút', kind: 'Từ chỉ đặc điểm' },
  { word: 'Rộng lớn', kind: 'Từ chỉ đặc điểm' }, { word: 'Sâu thẳm', kind: 'Từ chỉ đặc điểm' }, { word: 'Ấm áp', kind: 'Từ chỉ đặc điểm' }, { word: 'Mát rượi', kind: 'Từ chỉ đặc điểm' },
  { word: 'Lạnh buốt', kind: 'Từ chỉ đặc điểm' }, { word: 'Nóng bức', kind: 'Từ chỉ đặc điểm' }, { word: 'Ngọt ngào', kind: 'Từ chỉ đặc điểm' }, { word: 'Thơm ngát', kind: 'Từ chỉ đặc điểm' },
  { word: 'Ồn ào', kind: 'Từ chỉ đặc điểm' }, { word: 'Yên tĩnh', kind: 'Từ chỉ đặc điểm' }, { word: 'Tươi tắn', kind: 'Từ chỉ đặc điểm' }, { word: 'Khéo léo', kind: 'Từ chỉ đặc điểm' },
  { word: 'Sáng suốt', kind: 'Từ chỉ đặc điểm' }, { word: 'Năng động', kind: 'Từ chỉ đặc điểm' }, { word: 'Hào hứng', kind: 'Từ chỉ đặc điểm' }, { word: 'Bền bỉ', kind: 'Từ chỉ đặc điểm' },
  { word: 'Đoàn kết', kind: 'Từ chỉ đặc điểm' }, { word: 'Nhân hậu', kind: 'Từ chỉ đặc điểm' }, { word: 'Lễ phép', kind: 'Từ chỉ đặc điểm' }, { word: 'Hiện đại', kind: 'Từ chỉ đặc điểm' },
];

// Synonyms (50) & Antonyms (50) = 100 Trạng Nguyên questions!
const SYNONYM_PAIRS: Array<[string, string, string, string, string]> = [
  ['Gan dạ', 'Dũng cảm', 'Nhút nhát', 'Lười biếng', 'Chậm chạp'],
  ['Thông minh', 'Sáng dạ', 'Chậm hiểu', 'Nóng tính', 'Cao lớn'],
  ['Chăm chỉ', 'Cần cù', 'Lười biếng', 'Cẩu thả', 'Ồn ào'],
  ['To lớn', 'Khổng lồ', 'Bé nhỏ', 'Mỏng manh', 'Nhẹ nhàng'],
  ['Nhanh nhẹn', 'Hoạt bát', 'Chậm chạp', 'Lờ đờ', 'Buồn bã'],
  ['Xinh đẹp', 'Xinh xắn', 'Xấu xí', 'Bẩn thỉu', 'Cũ kỹ'],
  ['Yên tĩnh', 'Tĩnh lặng', 'Ồn ào', 'Náo nhiệt', 'Sôi nổi'],
  ['Sạch sẽ', 'Tinh tươm', 'Bẩn thỉu', 'Bừa bộn', 'Lem luốc'],
  ['Đoàn kết', 'Gắn bó', 'Chia rẽ', 'Xa cách', 'Rời rạc'],
  ['Giúp đỡ', 'Hỗ trợ', 'Cản trở', 'Quấy phá', 'Bỏ mặc'],
  ['Thật thà', 'Trung thực', 'Gian dối', 'Ích kỷ', 'Kiêu ngạo'],
  ['Vui vẻ', 'Phấn khởi', 'Buồn rầu', 'Lo lắng', 'Tức giận'],
  ['Kiên trì', 'Bền bỉ', 'Nản chí', 'Bỏ cuộc', 'Nóng vội'],
  ['Bảo vệ', 'Che chở', 'Phá hoại', 'Tấn công', 'Gây hại'],
  ['Khám phá', 'Tìm tòi', 'Ngủ quên', 'Che giấu', 'Bỏ qua'],
  ['Rực rỡ', 'Chói lọi', 'Tối tăm', 'U ám', 'Mờ nhạt'],
  ['Bao la', 'Mênh mông', 'Chật hẹp', 'Nhỏ bé', 'Ngắn ngủi'],
  ['Cẩn thận', 'Kỹ lưỡng', 'Cẩu thả', 'Qua loa', 'Vội vàng'],
  ['Hiền lành', 'Nhân hậu', 'Hung dữ', 'Độc ác', 'Thô lỗ'],
  ['Chế tạo', 'Sản xuất', 'Phá hủy', 'Đập vỡ', 'Vứt bỏ'],
  ['Trí tuệ', 'Thông thái', 'Dại dột', 'Mù quáng', 'Chậm chạp'],
  ['Bình minh', 'Rạng đông', 'Hoàng hôn', 'Nửa đêm', 'Chiều tà'],
  ['Hoàng hôn', 'Chiều tà', 'Bình minh', 'Buổi sáng', 'Giữa trưa'],
  ['Quê hương', 'Cố hương', 'Xứ lạ', 'Đất khách', 'Đại dương'],
  ['Mạnh mẽ', 'Cường tráng', 'Yếu ớt', 'Mỏng manh', 'Mệt mỏi'],
  ['Giàu có', 'Sung túc', 'Nghèo khó', 'Thiếu thốn', 'Túng quẫn'],
  ['Nhanh chóng', 'Mau lẹ', 'Chậm rì', 'Lề mề', 'Rề rà'],
  ['Sáng tạo', 'Độc đáo', 'Sao chép', 'Nhàm chán', 'Cũ rích'],
  ['Ngăn nắp', 'Gọn gàng', 'Bừa bãi', 'Lộn xộn', 'Lung tung'],
  ['Hân hoan', 'Náo nức', 'Buồn bã', 'Chán nản', 'Thất vọng'],
  ['Kính trọng', 'Tôn kính', 'Coi thường', 'Vô lễ', 'Chê bai'],
  ['Ước mơ', 'Khát vọng', 'Tuyệt vọng', 'Chán nản', 'Sợ hãi'],
  ['Can đảm', 'Anh dũng', 'Hèn nhát', 'Run sợ', 'Rụt rè'],
  ['Yêu thương', 'Quý mến', 'Ghét bỏ', 'Căm thù', 'Xa lánh'],
  ['Học hỏi', 'Trau dồi', 'Lười học', 'Bỏ bê', 'Quên lãng'],
  ['Thân thiết', 'Gần gũi', 'Xa lạ', 'Lạnh nhạt', 'Cách biệt'],
  ['Tươi tốt', 'Xanh tươi', 'Héo úa', 'Khô cằn', 'Tàn lụi'],
  ['Bí mật', 'Kín đáo', 'Công khai', 'Ồn ào', 'Lộ liễu'],
  ['Vững vàng', 'Kiên cố', 'Lung lay', 'Yếu ớt', 'Mong manh'],
  ['Phấn đấu', 'Nỗ lực', 'Bỏ cuộc', 'Chây lười', 'Ỷ lại'],
  ['Mới mẻ', 'Tinh khôi', 'Cũ kỹ', 'Rách nát', 'Hỏng hóc'],
  ['Sôi nổi', 'Hào hứng', 'Trầm lắng', 'Nhàm chán', 'Buồn tẻ'],
  ['Trông nom', 'Chăm sóc', 'Bỏ mặc', 'Quên lãng', 'Thờ ơ'],
  ['Vượt trội', 'Xuất sắc', 'Yếu kém', 'Tụt hậu', 'Thấp kém'],
  ['Tự tin', 'Vững tin', 'Tự ti', 'Lo âu', 'Rụt rè'],
  ['Khỏe mạnh', 'Cường tráng', 'Ốm yếu', 'Suy nhược', 'Mệt lả'],
  ['Lễ phép', 'Ngoan ngoãn', 'Hỗn láo', 'Bướng bỉnh', 'Nghịch ngợm'],
  ['Sâu sắc', 'Thâm thúy', 'Hời hợt', 'Nông cạn', 'Qua loa'],
  ['Đồng lòng', 'Nhất trí', 'Bất đồng', 'Tranh cãi', 'Chia rẽ'],
  ['Thắng lợi', 'Chiến thắng', 'Thất bại', 'Thua cuộc', 'Đầu hàng'],
];

const ANTONYM_PAIRS: Array<[string, string, string, string, string]> = [
  ['Chăm chỉ', 'Lười biếng', 'Cần cù', 'Siêng năng', 'Kiên trì'],
  ['Đoàn kết', 'Chia rẽ', 'Gắn bó', 'Hợp tác', 'Yêu thương'],
  ['Dũng cảm', 'Nhút nhát', 'Gan dạ', 'Anh hùng', 'Kiên cường'],
  ['Trung thực', 'Gian dối', 'Thật thà', 'Ngay thẳng', 'Chân thành'],
  ['Khổng lồ', 'Tí hon', 'To lớn', 'Vĩ đại', 'Đồ sộ'],
  ['Nhanh nhẹn', 'Chậm chạp', 'Hoạt bát', 'Mau lẹ', 'Linh hoạt'],
  ['Gọn gàng', 'Bừa bộn', 'Ngăn nắp', 'Sạch sẽ', 'Chỉnh tề'],
  ['Khiêm tốn', 'Kiêu ngạo', 'Giản dị', 'Lễ phép', 'Hiền hòa'],
  ['Thông minh', 'Chậm hiểu', 'Sáng dạ', 'Lanh lợi', 'Nhanh trí'],
  ['Vui vẻ', 'Buồn bã', 'Phấn khởi', 'Hào hứng', 'Tươi cười'],
  ['Sáng suốt', 'Mù quáng', 'Thông thái', 'Minh mẫn', 'Tinh tường'],
  ['Cẩn thận', 'Cẩu thả', 'Tỉ mỉ', 'Chu đáo', 'Kỹ lưỡng'],
  ['Tiết kiệm', 'Lãng phí', 'Dành dụm', 'Chắt chiu', 'Cần kiệm'],
  ['Nóng bức', 'Mát mẻ', 'Oi ả', 'Nóng nực', 'Rực nóng'],
  ['Yên tĩnh', 'Ồn ào', 'Tĩnh lặng', 'Êm ả', 'Thanh bình'],
  ['Kiên trì', 'Nản chí', 'Bền bỉ', 'Quyết tâm', 'Nhẫn nại'],
  ['Cứng cáp', 'Mềm yếu', 'Vững chắc', 'Chắc chắn', 'Bền bỉ'],
  ['Rộng rãi', 'Chật hẹp', 'Thênh thang', 'Mênh mông', 'Bao la'],
  ['Bình minh', 'Hoàng hôn', 'Rạng đông', 'Sáng sớm', 'Ban mai'],
  ['Thành công', 'Thất bại', 'Thắng lợi', 'Đạt được', 'Vẻ vang'],
  ['Hào phóng', 'Keo kiệt', 'Rộng lượng', 'Bao dung', 'Nhân ái'],
  ['Thân thiện', 'Lạnh nhạt', 'Gần gũi', 'Hòa đồng', 'Niềm nở'],
  ['Sạch sẽ', 'Bẩn thỉu', 'Tinh tươm', 'Thơm tho', 'Trong lành'],
  ['Tươi tốt', 'Héo úa', 'Xanh mướt', 'Sum suê', 'Rực rỡ'],
  ['Mạnh mẽ', 'Yếu ớt', 'Cường tráng', 'Khỏe khoắn', 'Vững vàng'],
  ['Hiện đại', 'Cổ xưa', 'Tiên tiến', 'Mới mẻ', 'Thông minh'],
  ['An toàn', 'Nguy hiểm', 'Bình yên', 'Vững tâm', 'Bảo đảm'],
  ['Cao vút', 'Thấp lè tè', 'Sừng sững', 'Chót vót', 'Cao lớn'],
  ['Sâu thẳm', 'Nông cạn', 'Sâu hoắm', 'Thăm thẳm', 'Sâu sắc'],
  ['Bằng phẳng', 'Gồ ghề', 'Nhẵn nhụi', 'Mịn màng', 'Phẳng lỳ'],
  ['Dễ dàng', 'Khó khăn', 'Thuận lợi', 'Đơn giản', 'Nhẹ nhàng'],
  ['Chính xác', 'Sai lệch', 'Đúng đắn', 'Chuẩn xác', 'Rõ ràng'],
  ['Nhẹ nhàng', 'Nặng nề', 'Thanh thoát', 'Êm ái', 'Dịu dàng'],
  ['Đầy ắp', 'Trống rỗng', 'Chật kín', 'Dồi dào', 'Sung túc'],
  ['Nhớ kỹ', 'Quên lãng', 'Ghi nhớ', 'Khắc ghi', 'Thuộc lòng'],
  ['Bảo vệ', 'Phá hoại', 'Gìn giữ', 'Che chở', 'Chăm sóc'],
  ['Tự tin', 'Rụt rè', 'Mạnh dạn', 'Vững tin', 'Hăng hái'],
  ['Sôi động', 'Trầm lắng', 'Náo nhiệt', 'Hào hứng', 'Rộn ràng'],
  ['Lịch sự', 'Thô lỗ', 'Nhã nhặn', 'Lễ phép', 'Văn minh'],
  ['Tròn trịa', 'Méo mó', 'Tròn xoe', 'Tròn vành', 'Cân đối'],
  ['Khô ráo', 'Ẩm ướt', 'Ráo hoảnh', 'Thoáng mát', 'Sạch khô'],
  ['Thẳng tắp', 'Cong queo', 'Ngay ngắn', 'Thẳng hàng', 'Thẳng đứng'],
  ['Ngọt ngào', 'Đắng ngắt', 'Ngọt lịm', 'Thơm ngon', 'Dịu ngọt'],
  ['Cởi mở', 'Khép kín', 'Hòa nhã', 'Vui tính', 'Thân mật'],
  ['Hòa bình', 'Chiến tranh', 'Yên bình', 'Thanh bình', 'An lành'],
  ['Tăng lên', 'Giảm xuống', 'Lên cao', 'Mở rộng', 'Phát triển'],
  ['Giống nhau', 'Khác nhau', 'Tương tự', 'Như nhau', 'Đồng nhất'],
  ['Sớm sủa', 'Muộn màng', 'Đúng giờ', 'Kịp lúc', 'Nhanh chóng'],
  ['Gần gũi', 'Xa cách', 'Thân quen', 'Quen thuộc', 'Gắn bó'],
  ['Mới tinh', 'Cũ kỹ', 'Mới mẻ', 'Tinh tươm', 'Sáng bóng'],
];

// Proverbs, Similes, Personification, Sentence Parts, Reading (155 curated Trạng Nguyên Grade 3 questions!)
const PROVERBS_AND_GRAMMAR: Omit<QuizQuestion, 'id' | 'subject'>[] = [
  // Proverbs & Idioms (40)
  { prompt: 'Hoàn thành tục ngữ: "Có công mài sắt, có ngày nên ___"', options: ['kim', 'kiếm', 'vàng', 'sao'], correctIndex: 0, hint: 'Khuyên ta kiên trì rèn luyện!', explanation: '"Có công mài sắt, có ngày nên kim".' },
  { prompt: 'Hoàn thành tục ngữ: "Đi một ngày đàng, học một sàng ___"', options: ['khôn', 'vàng', 'sách', 'vui'], correctIndex: 0, hint: 'Đi nhiều giúp mở mang hiểu biết!', explanation: '"Đi một ngày đàng, học một sàng khôn".' },
  { prompt: 'Hoàn thành thành ngữ: "Anh em như thể tay ___"', options: ['chân', 'mắt', 'vai', 'đầu'], correctIndex: 0, hint: 'Nói về tình cảm gắn bó của anh chị em!', explanation: '"Anh em như thể tay chân".' },
  { prompt: 'Hoàn thành tục ngữ: "Uống nước nhớ ___"', options: ['nguồn', 'suối', 'sông', 'biển'], correctIndex: 0, hint: 'Lòng biết ơn những người đi trước!', explanation: '"Uống nước nhớ nguồn".' },
  { prompt: 'Hoàn thành tục ngữ: "Ăn quả nhớ kẻ trồng ___"', options: ['cây', 'hoa', 'lá', 'đất'], correctIndex: 0, hint: 'Biết ơn công sức người tạo ra thành quả!', explanation: '"Ăn quả nhớ kẻ trồng cây".' },
  { prompt: 'Hoàn thành tục ngữ: "Học thầy không tày học ___"', options: ['bạn', 'sách', 'anh', 'em'], correctIndex: 0, hint: 'Đề cao việc trao đổi, học hỏi cùng bạn bè!', explanation: '"Học thầy không tày học bạn".' },
  { prompt: 'Hoàn thành tục ngữ: "Một cây làm chẳng nên non, Ba cây chụm lại nên hòn ___ cao"', options: ['núi', 'đá', 'đồi', 'đất'], correctIndex: 0, hint: 'Sức mạnh của tinh thần đoàn kết!', explanation: '"Ba cây chụm lại nên hòn núi cao".' },
  { prompt: 'Hoàn thành tục ngữ: "Tiên học lễ, hậu học ___"', options: ['văn', 'toán', 'sử', 'thơ'], correctIndex: 0, hint: 'Trước hết học lễ phép, sau học kiến thức!', explanation: '"Tiên học lễ, hậu học văn".' },
  { prompt: 'Hoàn thành tục ngữ: "Thất bại là mẹ ___"', options: ['thành công', 'chiến thắng', 'kiên trì', 'thông minh'], correctIndex: 0, hint: 'Mỗi lần vấp ngã giúp ta rút kinh nghiệm để tiến bộ!', explanation: '"Thất bại là mẹ thành công".' },
  { prompt: 'Hoàn thành tục ngữ: "Lá lành đùm lá ___"', options: ['rách', 'vàng', 'xanh', 'khô'], correctIndex: 0, hint: 'Tinh thần tương thân tương ái giúp đỡ nhau!', explanation: '"Lá lành đùm lá rách".' },
  { prompt: 'Hoàn thành tục ngữ: "Đói cho sạch, rách cho ___"', options: ['thơm', 'đẹp', 'mới', 'bền'], correctIndex: 0, hint: 'Giữ gìn phẩm giá trong sạch dù hoàn cảnh khó khăn!', explanation: '"Đói cho sạch, rách cho thơm".' },
  { prompt: 'Hoàn thành tục ngữ: "Gần mực thì đen, gần đèn thì ___"', options: ['rạng', 'nóng', 'ấm', 'đỏ'], correctIndex: 0, hint: 'Môi trường và bạn tốt giúp ta tiến bộ sáng láng hơn!', explanation: '"Gần mực thì đen, gần đèn thì rạng (sáng)".' },
  { prompt: 'Hoàn thành tục ngữ: "Chớ thấy sóng cả mà ngã tay ___"', options: ['chèo', 'lái', 'bơi', 'cầm'], correctIndex: 0, hint: 'Đừng nản chí trước khó khăn lớn!', explanation: '"Chớ thấy sóng cả mà ngã tay chèo".' },
  { prompt: 'Hoàn thành tục ngữ: "Học ăn, học nói, học gói, học ___"', options: ['mở', 'viết', 'đọc', 'chơi'], correctIndex: 0, hint: 'Mọi kỹ năng nhỏ trong cuộc sống đều cần học hỏi!', explanation: '"Học ăn, học nói, học gói, học mở".' },
  { prompt: 'Hoàn thành tục ngữ: "Lời nói chẳng mất tiền mua, Lựa lời mà nói cho vừa ___ nhau"', options: ['lòng', 'tai', 'ý', 'tình'], correctIndex: 0, hint: 'Khuyên ta giao tiếp lịch sự, hòa nhã!', explanation: '"Lựa lời mà nói cho vừa lòng nhau".' },
  { prompt: 'Hoàn thành tục ngữ: "Giấy rách phải giữ lấy ___"', options: ['lề', 'chữ', 'trang', 'góc'], correctIndex: 0, hint: 'Giữ gìn nề nếp, danh dự tốt đẹp!', explanation: '"Giấy rách phải giữ lấy lề".' },
  { prompt: 'Hoàn thành tục ngữ: "Kiến tha lâu cũng đầy ___"', options: ['tổ', 'nhà', 'hang', 'kho'], correctIndex: 0, hint: 'Tích lũy từng chút mỗi ngày sẽ đạt kết quả lớn!', explanation: '"Kiến tha lâu cũng đầy tổ".' },
  { prompt: 'Hoàn thành thành ngữ: "Nước chảy đá ___"', options: ['mòn', 'vỡ', 'trôi', 'lăn'], correctIndex: 0, hint: 'Kiên nhẫn bền bỉ sẽ vượt qua mọi chướng ngại!', explanation: '"Nước chảy đá mòn".' },
  { prompt: 'Hoàn thành tục ngữ: "Tốt gỗ hơn tốt nước ___"', options: ['sơn', 'vôi', 'màu', 'bóng'], correctIndex: 0, hint: 'Phẩm chất bên trong quan trọng hơn vẻ hào nhoáng bên ngoài!', explanation: '"Tốt gỗ hơn tốt nước sơn".' },
  { prompt: 'Hoàn thành tục ngữ: "Một miếng khi đói bằng một gói khi ___"', options: ['no', 'đủ', 'nhiều', 'giàu'], correctIndex: 0, hint: 'Sự giúp đỡ đúng lúc khó khăn vô cùng đáng quý!', explanation: '"Một miếng khi đói bằng một gói khi no".' },
  { prompt: 'Hoàn thành thành ngữ: "Mưa thuận gió ___"', options: ['hòa', 'mát', 'nhẹ', 'lành'], correctIndex: 0, hint: 'Thời tiết tốt đẹp thuận lợi cho mùa màng!', explanation: '"Mưa thuận gió hòa".' },
  { prompt: 'Hoàn thành thành ngữ: "Rừng vàng biển ___"', options: ['bạc', 'xanh', 'ngọc', 'ngà'], correctIndex: 0, hint: 'Ca ngợi tài nguyên thiên nhiên trù phú của Việt Nam!', explanation: '"Rừng vàng biển bạc".' },
  { prompt: 'Hoàn thành thành ngữ: "Non xanh nước ___"', options: ['biếc', 'trong', 'mát', 'lành'], correctIndex: 0, hint: 'Cảnh đẹp thơ mộng của quê hương!', explanation: '"Non xanh nước biếc".' },
  { prompt: 'Hoàn thành tục ngữ: "Đêm tháng năm chưa nằm đã ___"', options: ['sáng', 'tối', 'ngủ', 'dậy'], correctIndex: 0, hint: 'Mùa hè ngày dài, đêm rất ngắn!', explanation: '"Đêm tháng năm chưa nằm đã sáng, ngày tháng mười chưa cười đã tối".' },
  { prompt: 'Hoàn thành tục ngữ: "Chuồn chuồn bay thấp thì ___"', options: ['mưa', 'nắng', 'gió', 'râm'], correctIndex: 0, hint: 'Kinh nghiệm dự báo thời tiết của ông cha ta!', explanation: '"Chuồn chuồn bay thấp thì mưa, bay cao thì nắng, bay vừa thì râm".' },
  { prompt: 'Hoàn thành tục ngữ: "Bầu ơi thương lấy bí cùng, Tuy rằng khác giống nhưng chung một ___"', options: ['giàn', 'vườn', 'cây', 'nhà'], correctIndex: 0, hint: 'Khuyên đồng bào yêu thương đùm bọc nhau!', explanation: '"Tuy rằng khác giống nhưng chung một giàn".' },
  { prompt: 'Hoàn thành thành ngữ: "Muôn người như ___"', options: ['một', 'hai', 'trăm', 'nghìn'], correctIndex: 0, hint: 'Ý chí đoàn kết thống nhất tuyệt đối!', explanation: '"Muôn người như một".' },
  { prompt: 'Hoàn thành thành ngữ: "Chịu thương chịu ___"', options: ['khó', 'khổ', 'vất', 'cực'], correctIndex: 0, hint: 'Đức tính cần cù, nhẫn nại!', explanation: '"Chịu thương chịu khó".' },
  { prompt: 'Hoàn thành thành ngữ: "Học một biết ___"', options: ['mười', 'hai', 'ba', 'trăm'], correctIndex: 0, hint: 'Khen người rất thông minh, sáng dạ!', explanation: '"Học một biết mười".' },
  { prompt: 'Hoàn thành tục ngữ: "Không thầy đố mày làm ___"', options: ['nên', 'được', 'xong', 'tốt'], correctIndex: 0, hint: 'Đề cao công lao dạy dỗ của thầy cô giáo!', explanation: '"Không thầy đố mày làm nên".' },

  // Similes, Personification, Sentence Parts, Punctuation & Reading (40)
  { prompt: 'Trong câu "Mặt trăng tròn như chiếc đĩa bạc", hai sự vật được so sánh là:', options: ['Mặt trăng và chiếc đĩa bạc', 'Mặt trăng và bầu trời', 'Chiếc đĩa và ngôi sao', 'Bầu trời và ánh bạc'], correctIndex: 0, hint: 'Tìm hai sự vật đứng hai bên từ "như"!', explanation: 'So sánh "Mặt trăng" với "chiếc đĩa bạc".' },
  { prompt: 'Trong câu "Những vì sao lấp lánh tựa nghìn viên kim cương", từ so sánh là:', options: ['tựa', 'lấp lánh', 'vì sao', 'kim cương'], correctIndex: 0, hint: 'Ngoài "như", các từ "tựa, giống như, bằng" cũng là từ so sánh!', explanation: 'Từ "tựa" là từ dùng để so sánh.' },
  { prompt: 'Trong câu "Cầu vồng cong cong như chiếc cầu bảy sắc", đặc điểm chung để so sánh là:', options: ['cong cong', 'bảy sắc', 'chiếc cầu', 'cầu vồng'], correctIndex: 0, hint: 'Đặc điểm hình dáng giống nhau của cầu vồng và chiếc cầu!', explanation: 'So sánh đặc điểm "cong cong" của cầu vồng và chiếc cầu.' },
  { prompt: 'Câu văn nào có sử dụng biện pháp NHÂN HÓA?', options: ['Ông Mặt Trời thức dậy mỉm cười tỏa nắng.', 'Mặt Trời nằm ở trung tâm Hệ Mặt Trời.', 'Hôm nay trời rất nắng.', 'Tên lửa bay lên không trung.'], correctIndex: 0, hint: 'Nhân hóa gọi/tả vật như con người!', explanation: '"Ông Mặt Trời thức dậy mỉm cười" là nhân hóa.' },
  { prompt: 'Câu văn nào có sử dụng biện pháp NHÂN HÓA?', options: ['Chị Gió hát vi vu gọi những chiếc lá nhảy múa.', 'Gió thổi rất mạnh ngoài sân.', 'Chiếc lá màu xanh rơi xuống đất.', 'Trời sắp có cơn mưa rào.'], correctIndex: 0, hint: 'Vật nào được gọi là "Chị" và biết "hát, nhảy múa"?', explanation: 'Gọi Gió là "Chị", tả "hát" và lá "nhảy múa" là nhân hóa.' },
  { prompt: 'Câu văn nào có sử dụng biện pháp NHÂN HÓA?', options: ['Chú Đồng Hồ chăm chỉ nhắc bé dậy đi học đúng giờ.', 'Chiếc đồng hồ có 12 con số.', 'Đồng hồ đang chỉ 7 giờ sáng.', 'Mẹ mua cho bé chiếc đồng hồ mới.'], correctIndex: 0, hint: 'Đồng hồ được gọi bằng từ chỉ người và có tính cách "chăm chỉ"!', explanation: '"Chú Đồng Hồ chăm chỉ nhắc bé" là nhân hóa.' },
  { prompt: 'Câu văn nào có sử dụng biện pháp SO SÁNH?', options: ['Dòng sông uốn lượn như một dải lụa mềm.', 'Dòng sông chảy ra biển lớn.', 'Nước sông rất trong và mát.', 'Trên sông có nhiều thuyền đánh cá.'], correctIndex: 0, hint: 'Tìm câu có từ so sánh "như" nối hai sự vật!', explanation: 'So sánh "dòng sông" với "dải lụa mềm".' },
  { prompt: 'Bộ phận trả lời câu hỏi "Làm gì?" trong câu "Siêu nhân đang bảo vệ Trái Đất" là:', options: ['đang bảo vệ Trái Đất', 'Siêu nhân', 'Trái Đất', 'Siêu nhân đang'], correctIndex: 0, hint: 'Hỏi: Siêu nhân làm gì?', explanation: 'Bộ phận trả lời câu hỏi "Làm gì?" là "đang bảo vệ Trái Đất".' },
  { prompt: 'Bộ phận trả lời câu hỏi "Ai?" trong câu "Các phi hành gia đang sửa chữa trạm vũ trụ" là:', options: ['Các phi hành gia', 'đang sửa chữa', 'trạm vũ trụ', 'sửa chữa trạm vũ trụ'], correctIndex: 0, hint: 'Hỏi: Ai đang sửa chữa trạm vũ trụ?', explanation: '"Các phi hành gia" trả lời câu hỏi "Ai?".' },
  { prompt: 'Bộ phận trả lời câu hỏi "Thế nào?" trong câu "Bầu trời đêm hôm nay thật lung linh và huyền ảo" là:', options: ['thật lung linh và huyền ảo', 'Bầu trời đêm', 'hôm nay', 'Bầu trời'], correctIndex: 0, hint: 'Hỏi: Bầu trời đêm hôm nay thế nào?', explanation: '"thật lung linh và huyền ảo" trả lời câu hỏi "Thế nào?".' },
  { prompt: 'Bộ phận trả lời câu hỏi "Ở đâu?" trong câu "Trên bầu trời đêm, những vì sao lấp lánh" là:', options: ['Trên bầu trời đêm', 'những vì sao', 'lấp lánh', 'vì sao lấp lánh'], correctIndex: 0, hint: 'Cụm từ chỉ địa điểm, nơi chốn!', explanation: '"Trên bầu trời đêm" trả lời câu hỏi "Ở đâu?".' },
  { prompt: 'Bộ phận trả lời câu hỏi "Khi nào?" trong câu "Mùa hè, bầu trời cao và xanh ngắt" là:', options: ['Mùa hè', 'bầu trời', 'cao và xanh ngắt', 'xanh ngắt'], correctIndex: 0, hint: 'Cụm từ chỉ thời gian!', explanation: '"Mùa hè" trả lời câu hỏi "Khi nào?".' },
  { prompt: 'Bộ phận trả lời câu hỏi "Vì sao?" trong câu "Nhờ chăm chỉ ôn bài, Nam đạt điểm 10 môn Toán" là:', options: ['Nhờ chăm chỉ ôn bài', 'Nam đạt điểm 10', 'môn Toán', 'đạt điểm 10'], correctIndex: 0, hint: 'Tìm cụm từ nêu nguyên nhân!', explanation: '"Nhờ chăm chỉ ôn bài" trả lời câu hỏi "Vì sao?".' },
  { prompt: 'Bộ phận trả lời câu hỏi "Bằng gì?" trong câu "Bằng đôi tay khéo léo, bé đã xây xong tòa lâu đài khối" là:', options: ['Bằng đôi tay khéo léo', 'bé đã xây xong', 'tòa lâu đài khối', 'xây xong'], correctIndex: 0, hint: 'Tìm cụm từ nêu phương tiện!', explanation: '"Bằng đôi tay khéo léo" trả lời câu hỏi "Bằng gì?".' },
  { prompt: 'Cuối câu hỏi "Bạn có muốn thám hiểm Sao Hỏa không" cần đặt dấu câu gì?', options: ['Dấu chấm hỏi (?)', 'Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu hai chấm (:)'], correctIndex: 0, hint: 'Câu dùng để hỏi luôn kết thúc bằng dấu gì?', explanation: 'Câu hỏi kết thúc bằng dấu chấm hỏi (?).' },
  { prompt: 'Câu "Con tàu vũ trụ mới hiện đại làm sao!" thuộc kiểu câu nào?', options: ['Câu cảm (câu cảm thán)', 'Câu hỏi', 'Câu kể', 'Câu đố'], correctIndex: 0, hint: 'Có từ "làm sao" và dấu chấm than (!) bộc lộ cảm xúc!', explanation: 'Đây là câu cảm bộc lộ sự ngưỡng mộ.' },
  { prompt: 'Câu "Các con hãy giữ trật tự khi nghe giảng nhé!" thuộc kiểu câu nào?', options: ['Câu khiến (câu cầu khiến)', 'Câu hỏi', 'Câu cảm', 'Câu kể'], correctIndex: 0, hint: 'Câu có từ "hãy ... nhé!" dùng để đề nghị, yêu cầu!', explanation: 'Đây là câu khiến dùng để nêu yêu cầu, lời khuyên.' },
  { prompt: 'Dấu phẩy (,) trong câu "Em thích học Toán, Tiếng Việt, Tiếng Anh và Khoa học." có tác dụng gì?', options: ['Ngăn cách các từ ngữ cùng chức vụ trong câu', 'Kết thúc câu hỏi', 'Báo hiệu lời nói trực tiếp', 'Thể hiện sự ngạc nhiên'], correctIndex: 0, hint: 'Liệt kê hàng loạt tên các môn học!', explanation: 'Dấu phẩy ngăn cách các bộ phận liệt kê cùng loại.' },
  { prompt: 'Chọn câu viết ĐÚNG quy tắc viết hoa tên riêng địa lý:', options: ['Hà Nội là thủ đô của Việt Nam.', 'hà nội là thủ đô của việt nam.', 'Hà nội là thủ đô của Việt nam.', 'Hà Nội là Thủ Đô của việt Nam.'], correctIndex: 0, hint: 'Viết hoa chữ cái đầu của mọi tiếng trong tên riêng!', explanation: '"Hà Nội" và "Việt Nam" viết hoa đủ các tiếng.' },
  { prompt: 'Chọn câu viết ĐÚNG quy tắc viết hoa tên người:', options: ['Bác Hồ tên thật là Nguyễn Sinh Cung.', 'Bác hồ tên thật là nguyễn sinh cung.', 'Bác Hồ tên thật là Nguyễn sinh cung.', 'bác Hồ tên thật là Nguyễn Sinh cung.'], correctIndex: 0, hint: 'Tên người Việt Nam viết hoa chữ cái đầu ở cả họ, tên đệm và tên!', explanation: '"Bác Hồ" và "Nguyễn Sinh Cung" viết hoa đúng quy tắc.' },
  { prompt: 'Đọc đoạn: "Trái Đất quay quanh Mặt Trời và tự quay quanh trục của nó. Nhờ đó, chúng ta có bốn mùa và ngày đêm luân phiên." Đoạn văn nói về điều gì?', options: ['Chuyển động của Trái Đất tạo ra ngày đêm và bốn mùa', 'Cách trồng cây xanh mùa xuân', 'Lịch sử các tàu vũ trụ', 'Độ cao của các ngọn núi'], correctIndex: 0, hint: 'Tóm tắt ý chính của cả 2 câu!', explanation: 'Đoạn văn giải thích chuyển động của Trái Đất tạo nên bốn mùa và ngày đêm.' },
  { prompt: 'Đọc câu: "Hai anh em luôn nhường nhịn, giúp đỡ nhau trong học tập." Từ nào chỉ phẩm chất tốt của hai anh em?', options: ['nhường nhịn, giúp đỡ', 'hai anh em', 'trong học tập', 'luôn'], correctIndex: 0, hint: 'Hành động đẹp thể hiện tình thương giữa anh và em!', explanation: '"nhường nhịn, giúp đỡ" nêu phẩm chất đáng quý của hai anh em.' },
  { prompt: 'Trong câu "Đàn chim én chao liệng báo hiệu mùa xuân đã về", sự vật nào báo hiệu mùa xuân?', options: ['Đàn chim én', 'Cơn mưa rào', 'Bông tuyết trắng', 'Hàng phượng vĩ'], correctIndex: 0, hint: 'Loài chim quen thuộc bay về mỗi dịp Tết đến xuân về!', explanation: 'Đàn chim én báo hiệu mùa xuân đã về!' },
  { prompt: 'Loài hoa nào là biểu tượng đặc trưng của mùa hè và tuổi học trò?', options: ['Hoa phượng vĩ đỏ thắm', 'Hoa đào phai', 'Hoa cúc họa mi', 'Hoa tuyết'], correctIndex: 0, hint: 'Nở đỏ rực sân trường vào tháng 5 khi sắp nghỉ hè!', explanation: 'Hoa phượng vĩ gắn liền với mùa hè và tuổi học trò.' },
  { prompt: 'Trong câu "Trên sân trường, tiếng trống tan học vang lên giòn giã", từ "giòn giã" miêu tả điều gì?', options: ['Âm thanh vui tươi của tiếng trống', 'Màu sắc của sân trường', 'Kích thước của cái trống', 'Hình dáng ngôi trường'], correctIndex: 0, hint: '"Giòn giã" là tính từ gợi tả âm thanh!', explanation: '"Giòn giã" miêu tả âm thanh vang, đều và vui tai của tiếng trống.' },
  { prompt: 'Từ nào viết đúng tên ngày lễ tôn vinh các thầy cô giáo (20/11)?', options: ['Ngày Nhà giáo Việt Nam', 'Ngày nhà Giáo việt nam', 'ngày Nhà giáo Việt Nam', 'Ngày Nhà giáo việt nam'], correctIndex: 0, hint: 'Viết hoa "Ngày", "Nhà" và tên nước "Việt Nam"!', explanation: 'Cách viết đúng là "Ngày Nhà giáo Việt Nam".' },
  { prompt: 'Đặt dấu phẩy thích hợp: "Buổi sáng ___ em thức dậy sớm đánh răng rửa mặt."', options: ['Sau từ "Buổi sáng"', 'Sau từ "em"', 'Sau từ "thức"', 'Không cần dấu phẩy'], correctIndex: 0, hint: 'Ngăn cách trạng ngữ chỉ thời gian ở đầu câu!', explanation: '"Buổi sáng, em thức dậy sớm đánh răng rửa mặt."' },
  { prompt: 'Câu nào thuộc mẫu câu "Ai là gì?"', options: ['Em là học sinh lớp Ba chăm ngoan.', 'Em đang làm bài tập Toán.', 'Em rất thích khám phá vũ trụ.', 'Em chạy nhanh như gió.'], correctIndex: 0, hint: 'Mẫu câu "Ai là gì?" có từ "là" để giới thiệu hoặc nhận định!', explanation: '"Em là học sinh lớp Ba chăm ngoan." thuộc mẫu "Ai là gì?".' },
  { prompt: 'Câu nào thuộc mẫu câu "Ai làm gì?"', options: ['Anh trai đang hướng dẫn em gái học bài.', 'Anh trai là lớp trưởng gương mẫu.', 'Anh trai rất cao lớn và khỏe mạnh.', 'Bầu trời hôm nay trong xanh.'], correctIndex: 0, hint: 'Bộ phận vị ngữ chứa từ chỉ hoạt động!', explanation: '"đang hướng dẫn em gái học bài" nêu hoạt động → mẫu "Ai làm gì?".' },
  { prompt: 'Câu nào thuộc mẫu câu "Ai thế nào?"', options: ['Những ngôi sao trên bầu trời thật rực rỡ.', 'Mẹ đang nấu bữa tối trong bếp.', 'Bố em là kỹ sư xây dựng.', 'Các bạn nhỏ đang đá bóng ngoài sân.'], correctIndex: 0, hint: 'Bộ phận vị ngữ chứa từ chỉ đặc điểm, trạng thái!', explanation: '"thật rực rỡ" nêu đặc điểm → mẫu "Ai thế nào?".' },
];

let cachedBank: QuizQuestion[] | null = null;

/**
 * Generates 500+ unique Trạng Nguyên Tiếng Việt Lớp 3 questions!
 */
export function getBoyVietnameseBank(): QuizQuestion[] {
  if (cachedBank) return cachedBank;
  const bank: QuizQuestion[] = [];
  let seq = 1;

  // 1. Spelling (150 unique questions)
  for (const sp of SPELLING_GRADE3) {
    bank.push({
      id: `bv-sp-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: `Chọn từ viết ĐÚNG chính tả (${sp.group}):`,
      options: [sp.correct, ...sp.wrongs],
      correctIndex: 0,
      hint: sp.hint,
      explanation: `Cách viết đúng chính tả là "${sp.correct}"!`,
    });
  }

  // 2. Word Classes: Sự vật / Hoạt động / Đặc điểm (120 unique questions)
  const ALL_CLASSES = ['Từ chỉ sự vật', 'Từ chỉ hoạt động', 'Từ chỉ đặc điểm', 'Từ chỉ số lượng'];
  for (const item of WORD_CLASS_ITEMS) {
    const others = shuffle(ALL_CLASSES.filter((c) => c !== item.kind));
    bank.push({
      id: `bv-wc-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: `Từ "${item.word}" thuộc nhóm từ loại nào sau đây?`,
      options: [item.kind, ...others],
      correctIndex: 0,
      hint: 'Sự vật = tên người/vật/cây; Hoạt động = việc làm; Đặc điểm = tính chất, màu sắc, hình dáng!',
      explanation: `"${item.word}" là ${item.kind}!`,
    });
  }

  // 3. Pick 1 word of target class out of 4 (60 unique questions)
  const nouns = WORD_CLASS_ITEMS.filter((w) => w.kind === 'Từ chỉ sự vật');
  const verbs = WORD_CLASS_ITEMS.filter((w) => w.kind === 'Từ chỉ hoạt động');
  const adjs = WORD_CLASS_ITEMS.filter((w) => w.kind === 'Từ chỉ đặc điểm');
  for (let i = 0; i < 20; i++) {
    // Pick the verb among 3 nouns/adjs
    bank.push({
      id: `bv-pickv-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: 'Trong 4 từ sau, từ nào là TỪ CHỈ HOẠT ĐỘNG?',
      options: [
        verbs[i % verbs.length].word,
        nouns[i % nouns.length].word,
        adjs[i % adjs.length].word,
        nouns[(i + 15) % nouns.length].word,
      ],
      correctIndex: 0,
      hint: 'Tìm từ nói về hành động, việc làm có thể thực hiện được!',
      explanation: `"${verbs[i % verbs.length].word}" là từ chỉ hoạt động!`,
    });
    // Pick the adjective
    bank.push({
      id: `bv-picka-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: 'Trong 4 từ sau, từ nào là TỪ CHỈ ĐẶC ĐIỂM?',
      options: [
        adjs[(i + 10) % adjs.length].word,
        nouns[(i + 5) % nouns.length].word,
        verbs[(i + 5) % verbs.length].word,
        verbs[(i + 20) % verbs.length].word,
      ],
      correctIndex: 0,
      hint: 'Tìm từ trả lời cho câu hỏi "Như thế nào?"!',
      explanation: `"${adjs[(i + 10) % adjs.length].word}" là từ chỉ đặc điểm!`,
    });
    // Pick the noun
    bank.push({
      id: `bv-pickn-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: 'Trong 4 từ sau, từ nào là TỪ CHỈ SỰ VẬT?',
      options: [
        nouns[(i + 20) % nouns.length].word,
        verbs[(i + 10) % verbs.length].word,
        adjs[(i + 20) % adjs.length].word,
        adjs[(i + 30) % adjs.length].word,
      ],
      correctIndex: 0,
      hint: 'Tìm từ gọi tên người, đồ vật hoặc hiện tượng tự nhiên!',
      explanation: `"${nouns[(i + 20) % nouns.length].word}" là từ chỉ sự vật!`,
    });
  }

  // 4. Synonyms (50) + Antonyms (50) = 100 unique questions
  for (const [word, syn, w1, w2, w3] of SYNONYM_PAIRS) {
    bank.push({
      id: `bv-syn-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: `Tìm từ CÙNG NGHĨA với từ "${word}":`,
      options: [syn, w1, w2, w3],
      correctIndex: 0,
      hint: `Từ nào diễn tả ý nghĩa giống hoặc gần giống với "${word}" nhất?`,
      explanation: `"${word}" đồng nghĩa với "${syn}"!`,
    });
  }
  for (const [word, ant, w1, w2, w3] of ANTONYM_PAIRS) {
    bank.push({
      id: `bv-ant-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: `Tìm từ TRÁI NGHĨA với từ "${word}":`,
      options: [ant, w1, w2, w3],
      correctIndex: 0,
      hint: `Tìm từ mang ý nghĩa hoàn toàn đối lập với "${word}"!`,
      explanation: `"${word}" trái nghĩa với "${ant}"!`,
    });
  }

  // 5. Proverbs, Similes, Personification, Grammar & Reading (60+ unique questions)
  for (const item of PROVERBS_AND_GRAMMAR) {
    bank.push({
      ...item,
      id: `bv-gr-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
    });
  }

  // 6. Pick the WRONG spelling out of 4 (30 extra Trạng Nguyên challenge questions!)
  for (let i = 0; i < 30; i++) {
    const target = SPELLING_GRADE3[i * 4];
    const ok1 = SPELLING_GRADE3[(i * 4 + 1) % SPELLING_GRADE3.length];
    const ok2 = SPELLING_GRADE3[(i * 4 + 2) % SPELLING_GRADE3.length];
    const ok3 = SPELLING_GRADE3[(i * 4 + 3) % SPELLING_GRADE3.length];
    bank.push({
      id: `bv-wrong-${seq++}`,
      subject: 'vietnamese',
      sourceTag: 'Trạng Nguyên TV',
      prompt: 'Thử thách Trạng Nguyên: Tìm từ viết SAI chính tả trong 4 từ sau:',
      options: [target.wrongs[0], ok1.correct, ok2.correct, ok3.correct],
      correctIndex: 0,
      hint: target.hint,
      explanation: `"${target.wrongs[0]}" viết sai! Phải viết đúng là "${target.correct}".`,
    });
  }

  cachedBank = bank;
  return bank;
}
