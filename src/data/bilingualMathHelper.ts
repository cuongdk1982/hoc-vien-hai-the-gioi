import { QuizQuestion } from '../types';

export interface BilingualTerm {
  vi: string;
  en: string;
  ipa?: string;
}

export const TIMO_MATH_GLOSSARY: BilingualTerm[] = [
  { vi: 'Chu vi', en: 'Perimeter' },
  { vi: 'Diện tích', en: 'Area' },
  { vi: 'Hình vuông', en: 'Square' },
  { vi: 'Hình chữ nhật', en: 'Rectangle' },
  { vi: 'Cạnh', en: 'Side' },
  { vi: 'Chiều dài / Chiều rộng', en: 'Length / Width' },
  { vi: 'Số dư', en: 'Remainder' },
  { vi: 'Gấp 2 lần / Gấp 3 lần', en: 'Twice / Three times' },
  { vi: 'Tổng', en: 'Total / Sum' },
  { vi: 'Hiệu', en: 'Difference' },
  { vi: 'Tích', en: 'Product' },
  { vi: 'Thương', en: 'Quotient' },
  { vi: 'Chia đều', en: 'Divide equally' },
  { vi: 'Quy luật / Chu kỳ', en: 'Pattern / Cycle' },
  { vi: 'Trồng cây', en: 'Tree-planting problem' },
  { vi: 'Giả thiết tạm', en: 'Assumption method' },
  { vi: 'Ít nhất / Trường hợp xấu nhất', en: 'At least / Worst-case (Pigeonhole)' },
  { vi: 'Tìm X', en: 'Find X (Unknown)' },
  { vi: 'Số La Mã', en: 'Roman numeral' },
  { vi: 'Một phần mấy', en: 'Fraction (1/n)' },
];

/**
 * Generates an English TIMO-style translation + matched math vocabulary chips
 * for any Grade 3 Math question.
 */
export function buildBilingualMathOverlay(q: QuizQuestion): {
  englishPrompt: string;
  matchedTerms: BilingualTerm[];
} {
  const p = q.prompt;
  const lower = p.toLowerCase();

  // Match relevant math terms
  const matchedTerms: BilingualTerm[] = [];
  const rules: Array<[RegExp, BilingualTerm]> = [
    [/chu vi/, { vi: 'Chu vi', en: 'Perimeter' }],
    [/diện tích/, { vi: 'Diện tích', en: 'Area' }],
    [/hình vuông/, { vi: 'Hình vuông', en: 'Square' }],
    [/hình chữ nhật/, { vi: 'Hình chữ nhật', en: 'Rectangle' }],
    [/số dư|dư mấy|phép chia có dư/, { vi: 'Số dư', en: 'Remainder' }],
    [/trồng cây|trồng hoa|cây xanh/, { vi: 'Bài toán trồng cây', en: 'Tree-planting' }],
    [/gà.*chó|chân|giả thiết tạm|xe máy.*ô tô/, { vi: 'Giả thiết tạm', en: 'Assumption method' }],
    [/chu kỳ|lặp lại|thứ \d+/, { vi: 'Dãy lặp chu kỳ', en: 'Periodic pattern' }],
    [/ít nhất.*chắc chắn|xấu nhất|không nhìn/, { vi: 'Trường hợp xấu nhất', en: 'Worst-case (Pigeonhole)' }],
    [/tìm x|x =/, { vi: 'Tìm ẩn X', en: 'Find unknown X' }],
    [/la mã/, { vi: 'Số La Mã', en: 'Roman numeral' }],
    [/gấp/, { vi: 'Gấp nhiều lần', en: 'Times as many' }],
    [/chia đều|mỗi khoang|mỗi hộp/, { vi: 'Chia đều', en: 'Divide equally' }],
    [/tổng|tất cả/, { vi: 'Tổng cộng', en: 'In total / Sum' }],
    [/đồng hồ|giờ|phút/, { vi: 'Thời gian', en: 'Time / Clock' }],
  ];

  for (const [re, term] of rules) {
    if (re.test(lower) && matchedTerms.length < 4) {
      matchedTerms.push(term);
    }
  }
  if (matchedTerms.length === 0) {
    matchedTerms.push(
      { vi: 'Tính giá trị', en: 'Calculate / Find the value' },
      { vi: 'Đáp án đúng', en: 'Correct answer' }
    );
  }

  // Construct clean TIMO-style English rendering
  const divToSymbol = (s: string) => s.replace(/(\d)\s*:\s*(\d)/g, '$1 ÷ $2');
  let en = p;
  if (q.englishSpeech) {
    en = q.englishSpeech;
  } else if (/^tính/i.test(p)) {
    const colonIdx = p.indexOf(':');
    const expr = colonIdx >= 0 ? p.slice(colonIdx + 1).trim() : p.replace(/^tính\s*/i, '').trim();
    en = `Calculate: ${divToSymbol(expr)}`;
  } else if (/tìm x/i.test(p)) {
    const colonIdx = p.indexOf(':');
    const expr = colonIdx >= 0 ? p.slice(colonIdx + 1).trim() : p.replace(/^tìm x[^:]*[:\s]*/i, '').trim();
    en = `Find the value of X: ${divToSymbol(expr)}`;
  } else if (/chu vi.*hình vuông.*cạnh (\d+)/i.test(p)) {
    const m = p.match(/cạnh (\d+)/i);
    en = `A square has side length ${m?.[1] || ''} cm. What is its perimeter?`;
  } else if (/diện tích.*hình vuông.*cạnh (\d+)/i.test(p)) {
    const m = p.match(/cạnh (\d+)/i);
    en = `A square has side length ${m?.[1] || ''} cm. What is its area?`;
  } else if (/hình chữ nhật dài (\d+) m, rộng (\d+) m.*diện tích/i.test(p)) {
    const m = p.match(/dài (\d+) m, rộng (\d+) m/i);
    en = `A rectangle is ${m?.[1]} m long and ${m?.[2]} m wide. Find its area.`;
  } else if (/hình chữ nhật dài (\d+) m, rộng (\d+) m.*chu vi/i.test(p)) {
    const m = p.match(/dài (\d+) m, rộng (\d+) m/i);
    en = `A rectangle is ${m?.[1]} m long and ${m?.[2]} m wide. Find its perimeter.`;
  } else {
    // General phrase-assisted TIMO gloss for word problems
    en = `TIMO Bilingual Key: ${matchedTerms.map((t) => t.en).join(' • ')} — Find the correct answer for: "${p}"`;
  }

  return { englishPrompt: en, matchedTerms };
}

export interface ThreeLayerScaffold {
  summary: string;
  steps: string[];
  rememberRule: string;
  whatIsAsked: string;
  whereToStart: string;
}

/**
 * Generates iMath-style 3-layer pedagogical scaffolding:
 * 1) Tóm tắt, 2) Các bước giải, 3) Em cần nhớ + "Con vẫn chưa hiểu?" quick answers.
 */
export function buildThreeLayerScaffold(q: QuizQuestion): ThreeLayerScaffold {
  const lower = `${q.prompt} ${q.sourceTag || ''}`.toLowerCase();
  const correctAns = q.options[q.correctIndex] || '';

  // Extract question clause (usually after "Hỏi" or last sentence with "?")
  const askMatch = q.prompt.match(/(Hỏi[^?]+\?|[^.!?]+\?)$/);
  const whatIsAsked = askMatch
    ? askMatch[1].trim()
    : 'Tìm kết quả chính xác điền vào dấu ? của phép tính / đề bài.';

  // Extract numbers & key facts for Summary
  const nums = q.prompt.match(/\d+/g);
  const summary =
    nums && nums.length > 0
      ? `Dữ kiện đã cho: các số ${nums.join(', ')} • Yêu cầu: ${whatIsAsked}`
      : `Yêu cầu đề bài: ${whatIsAsked}`;

  // Topic-specific rule box ("Em cần nhớ")
  let rememberRule = 'Đọc kỹ dữ kiện đề bài, tính cẩn thận từng bước rồi kiểm tra ngược lại kết quả!';
  if (/chu vi.*hình vuông/.test(lower)) {
    rememberRule = 'Chu vi hình vuông = Độ dài 1 cạnh × 4.';
  } else if (/diện tích.*hình vuông/.test(lower)) {
    rememberRule = 'Diện tích hình vuông = Cạnh × Cạnh (đơn vị có mũ ², ví dụ cm²).';
  } else if (/chu vi.*hình chữ nhật/.test(lower)) {
    rememberRule = 'Chu vi hình chữ nhật = (Chiều dài + Chiều rộng) × 2 (cùng đơn vị đo).';
  } else if (/diện tích.*hình chữ nhật/.test(lower)) {
    rememberRule = 'Diện tích hình chữ nhật = Chiều dài × Chiều rộng.';
  } else if (/trồng cây|trồng hoa/.test(lower)) {
    rememberRule = 'Trồng cây: Trồng cả 2 đầu = Số khoảng + 1 | Không trồng 2 đầu = Số khoảng − 1 | Vòng tròn khép kín = Số khoảng!';
  } else if (/giả thiết tạm|gà.*chó|xe máy.*ô tô/.test(lower)) {
    rememberRule = 'Giả thiết tạm: Giả sử tất cả là loại ít chân hơn → Tính số chân thiếu → Chia cho hiệu số chân giữa 2 loại!';
  } else if (/chu kỳ|lặp lại/.test(lower)) {
    rememberRule = 'Dãy lặp chu kỳ: Lấy vị trí N chia cho độ dài 1 chu kỳ → Số dư cho biết chính xác phần tử tương ứng (dư 0 là phần tử cuối chu kỳ)!';
  } else if (/xấu nhất|ít nhất.*chắc chắn|dirichlet/.test(lower)) {
    rememberRule = 'Trường hợp xấu nhất (Dirichlet): Luôn tính tình huống "xui nhất" (lấy hết các màu khác / mỗi loại 1 ít trước) rồi cộng thêm 1!';
  } else if (/dư/.test(lower)) {
    rememberRule = 'Trong phép chia có dư: Số dư LUÔN BÉ HƠN số chia (0 < dư < số chia).';
  } else if (/tìm x/.test(lower)) {
    rememberRule = 'Tìm X: Cộng ↔ Trừ (ngược dấu), Nhân ↔ Chia. Luôn thay X tìm được vào thử lại!';
  } else if (/la mã/.test(lower)) {
    rememberRule = 'Số La Mã cơ bản: I = 1, V = 5, X = 10. Chữ nhỏ đứng TRƯỚC chữ lớn thì TRỪ (IV = 4, IX = 9), đứng SAU thì CỘNG!';
  }

  const steps: string[] = [
    `Bước 1 (Xác định hướng làm): ${q.hint}`,
    `Bước 2 (Thực hiện tính toán): ${q.explanation}`,
    `Bước 3 (Kết luận): Vậy đáp án chính xác là "${correctAns}".`,
  ];

  return {
    summary,
    steps,
    rememberRule,
    whatIsAsked,
    whereToStart: q.hint,
  };
}
