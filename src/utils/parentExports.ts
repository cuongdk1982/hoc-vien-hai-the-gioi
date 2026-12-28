import { AgeTrack, ChildProfile, CustomQuestionItem, FamilyState, QuizQuestion, SubjectId } from '../types';
import { ALL_SUBJECTS, SUBJECT_META, getChildTotalCorrect } from '../data/defaultState';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function triggerCanvasDownload(canvas: HTMLCanvasElement, filename: string) {
  const url = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
}

export function downloadWeeklyReportPng(state: FamilyState) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Warm cream background
  ctx.fillStyle = '#fff9f2';
  ctx.fillRect(0, 0, 1080, 1350);

  // Header Banner
  const headerGrad = ctx.createLinearGradient(0, 0, 1080, 210);
  headerGrad.addColorStop(0, '#0ea5e9');
  headerGrad.addColorStop(1, '#ec4899');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(0, 0, 1080, 210);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 48px "Nunito", "Baloo 2", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PHIẾU LIÊN LẠC TUẦN — HỌC VIỆN HAI THẾ GIỚI', 540, 88);

  ctx.font = '600 28px "Nunito", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  const dateStr = new Date().toLocaleDateString('vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  ctx.fillText(`Ngày tổng kết: ${dateStr} • Hợp sức thắng: ${state.coopWins} trận`, 540, 146);

  // Draw each child card
  state.children.slice(0, 2).forEach((child, idx) => {
    const topY = 250 + idx * 515;
    const isSpace = child.theme === 'space';
    const cardBg = isSpace ? '#0f172a' : '#ffffff';
    const textPrimary = isSpace ? '#f8fafc' : '#1e293b';
    const textMuted = isSpace ? '#94a3b8' : '#64748b';
    const borderCol = isSpace ? '#38bdf8' : '#f472b6';

    ctx.fillStyle = cardBg;
    drawRoundedRect(ctx, 52, topY, 976, 480, 28);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = borderCol;
    ctx.stroke();

    // Child Header
    ctx.textAlign = 'left';
    ctx.fillStyle = textPrimary;
    ctx.font = '800 36px "Nunito", sans-serif';
    ctx.fillText(`${isSpace ? '🚀' : '👑'} ${child.name}`, 92, topY + 62);

    ctx.fillStyle = textMuted;
    ctx.font = '600 23px "Nunito", sans-serif';
    const totalCorrect = getChildTotalCorrect(child);
    ctx.fillText(
      `${child.ageLabel}  •  Tổng đúng: ${totalCorrect} câu  •  Chuỗi ${child.streakDays} ngày  •  ${child.currency} ${isSpace ? '💎' : '⭐'}`,
      92,
      topY + 102
    );

    ctx.fillStyle = isSpace ? '#fbbf24' : '#db2777';
    ctx.font = '700 22px "Nunito", sans-serif';
    ctx.fillText(
      `🧠 Câu hay sai cần ôn: ${child.mistakes.length} câu   |   🏅 Huy hiệu: ${child.badges.length}   |   🏆 Thi cuối tuần đạt: ${child.weeklyExamsPassed}`,
      92,
      topY + 140
    );

    // 5 Subject accuracy bars
    ALL_SUBJECTS.forEach((sub, sIdx) => {
      const rowY = topY + 188 + sIdx * 54;
      const st = child.subjectStats[sub] || { attempted: 0, correct: 0, lessonsCompleted: 0 };
      const pct = st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : 0;

      ctx.fillStyle = textPrimary;
      ctx.font = '700 23px "Nunito", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`${SUBJECT_META[sub].emoji} ${SUBJECT_META[sub].name}`, 92, rowY);

      ctx.textAlign = 'right';
      ctx.fillStyle = textMuted;
      ctx.font = '600 21px "Nunito", sans-serif';
      ctx.fillText(`${st.correct}/${st.attempted} đúng (${pct}%) • ${st.lessonsCompleted} bài`, 988, rowY);

      // Bar track
      ctx.fillStyle = isSpace ? '#1e293b' : '#f1f5f9';
      drawRoundedRect(ctx, 92, rowY + 10, 896, 16, 8);
      ctx.fill();

      // Bar fill
      const fillW = Math.max(pct > 0 ? 18 : 0, Math.round((896 * pct) / 100));
      if (fillW > 0) {
        ctx.fillStyle = SUBJECT_META[sub].accentColor;
        drawRoundedRect(ctx, 92, rowY + 10, fillW, 16, 8);
        ctx.fill();
      }
    });
  });

  // Footer
  ctx.textAlign = 'center';
  ctx.fillStyle = '#475569';
  ctx.font = '700 24px "Nunito", sans-serif';
  ctx.fillText('🌟 Tự hào về sự cố gắng mỗi ngày của hai con! — Học Viện Hai Thế Giới 🌟', 540, 1315);

  triggerCanvasDownload(
    canvas,
    `phieu-lien-lac-tuan-${new Date().toISOString().slice(0, 10)}.png`
  );
}

export function downloadCertificatePng(
  child: ChildProfile,
  certificateTitle: string,
  praiseNote: string
) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 850;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isSpace = child.theme === 'space';

  // Background
  const bgGrad = ctx.createLinearGradient(0, 0, 1200, 850);
  if (isSpace) {
    bgGrad.addColorStop(0, '#0b1930');
    bgGrad.addColorStop(1, '#102a43');
  } else {
    bgGrad.addColorStop(0, '#fff7ed');
    bgGrad.addColorStop(1, '#fdf2f8');
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1200, 850);

  // Double gold frame
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 14;
  drawRoundedRect(ctx, 32, 32, 1136, 786, 26);
  ctx.stroke();

  ctx.strokeStyle = isSpace ? '#38bdf8' : '#f472b6';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 56, 56, 1088, 738, 18);
  ctx.stroke();

  // Top emblem
  ctx.textAlign = 'center';
  ctx.font = '72px sans-serif';
  ctx.fillText(isSpace ? '🏆🚀🌟' : '👑🏆🌸', 600, 150);

  ctx.fillStyle = isSpace ? '#fbbf24' : '#b45309';
  ctx.font = '800 54px "Nunito", "Baloo 2", sans-serif';
  ctx.fillText('GIẤY KHEN THÀNH TÍCH HỌC TẬP', 600, 228);

  ctx.fillStyle = isSpace ? '#7dd3fc' : '#db2777';
  ctx.font = '700 30px "Nunito", sans-serif';
  ctx.fillText(certificateTitle || 'TRAO TẶNG BÉ NGOAN CHĂM CHỈ', 600, 286);

  // Child Name Highlight
  ctx.fillStyle = isSpace ? '#ffffff' : '#1e293b';
  ctx.font = '800 66px "Nunito", "Baloo 2", sans-serif';
  ctx.fillText(child.name.toUpperCase(), 600, 392);

  // Underline
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(320, 416);
  ctx.lineTo(880, 416);
  ctx.stroke();

  // Stats summary
  const totalCorrect = getChildTotalCorrect(child);
  ctx.fillStyle = isSpace ? '#e2e8f0' : '#334155';
  ctx.font = '700 28px "Nunito", sans-serif';
  ctx.fillText(
    `${child.ageLabel}  •  Đã trả lời đúng ${totalCorrect} câu hỏi  •  Chuỗi ${child.streakDays} ngày chăm ngoan`,
    600,
    480
  );

  // Praise note (wrap to 2 lines if long)
  ctx.fillStyle = isSpace ? '#a7f3d0' : '#9d174d';
  ctx.font = 'italic 700 29px "Nunito", sans-serif';
  const note = praiseNote.trim() || 'Bố Mẹ rất tự hào về sự kiên trì và tinh thần ham học hỏi của con!';
  if (note.length > 62) {
    const mid = note.lastIndexOf(' ', 62);
    const cut = mid > 20 ? mid : 62;
    ctx.fillText(`"${note.slice(0, cut)}`, 600, 558);
    ctx.fillText(`${note.slice(cut).trim()}"`, 600, 602);
  } else {
    ctx.fillText(`"${note}"`, 600, 575);
  }

  // Footer signature
  const dateStr = new Date().toLocaleDateString('vi-VN');
  ctx.fillStyle = isSpace ? '#94a3b8' : '#64748b';
  ctx.font = '600 24px "Nunito", sans-serif';
  ctx.fillText(`Ngày khen thưởng: ${dateStr}`, 300, 725);
  ctx.fillText('Chữ ký Bố Mẹ: ___________________', 870, 725);

  triggerCanvasDownload(
    canvas,
    `giay-khen-${child.id}-${new Date().toISOString().slice(0, 10)}.png`
  );
}

export function printA4Worksheet(
  child: ChildProfile,
  subject: SubjectId,
  questions: QuizQuestion[]
) {
  const win = window.open('', '_blank', 'width=900,height=1000');
  if (!win) {
    alert('Trình duyệt đang chặn cửa sổ in. Hãy cho phép bật popup để in Phiếu A4 nhé!');
    return;
  }

  const escapeHtml = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const letters = ['A', 'B', 'C', 'D'];
  const qRows = questions
    .map(
      (q, i) => `
      <div class="q-item">
        <div class="q-title"><strong>Câu ${i + 1}:</strong> ${escapeHtml(q.prompt)}</div>
        <div class="q-opts">
          ${q.options
            .map((opt, oi) => `<div class="q-opt"><span class="bubble">${letters[oi] || ''}</span> ${escapeHtml(opt)}</div>`)
            .join('')}
        </div>
      </div>`
    )
    .join('');

  const answerRows = questions
    .map(
      (q, i) =>
        `<li><strong>Câu ${i + 1}:</strong> ${letters[q.correctIndex] || ''} — ${escapeHtml(
          q.options[q.correctIndex] || ''
        )} <em>(${escapeHtml(q.explanation)})</em></li>`
    )
    .join('');

  win.document.write(`<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <title>Phiếu Bài Tập A4 — ${escapeHtml(child.name)}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: Arial, 'Segoe UI', sans-serif; color: #0f172a; line-height: 1.45; margin: 0; padding: 16px; }
    .sheet-head { border: 2px solid #0f172a; border-radius: 10px; padding: 12px 16px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; }
    .sheet-head h1 { margin: 0 0 4px; font-size: 18px; }
    .sheet-meta { font-size: 13px; color: #334155; }
    .score-box { border: 2px dashed #64748b; border-radius: 8px; padding: 8px 18px; text-align: center; font-weight: 700; font-size: 13px; }
    .q-item { margin-bottom: 12px; page-break-inside: avoid; border-bottom: 1px dashed #cbd5e1; padding-bottom: 10px; }
    .q-title { font-size: 14px; margin-bottom: 6px; white-space: pre-line; }
    .q-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 14px; font-size: 13.5px; }
    .q-opt { display: flex; align-items: center; gap: 6px; }
    .bubble { display: inline-flex; width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid #334155; align-items: center; justify-content: center; font-weight: 700; font-size: 11px; flex-shrink: 0; }
    .answer-page { page-break-before: always; }
    .answer-list { font-size: 13px; padding-left: 20px; }
    .answer-list li { margin-bottom: 5px; }
    .no-print { text-align: right; margin-bottom: 12px; }
    .no-print button { background: #0ea5e9; color: #fff; border: 0; border-radius: 8px; padding: 8px 16px; font-weight: 700; cursor: pointer; }
    @media print { .no-print { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print"><button onclick="window.print()">🖨️ In Phiếu A4 Ngay</button></div>
  <div class="sheet-head">
    <div>
      <h1>PHIẾU LUYỆN TẬP — ${escapeHtml(SUBJECT_META[subject].name.toUpperCase())}</h1>
      <div class="sheet-meta">
        Họ tên bé: <strong>${escapeHtml(child.name)}</strong> (${escapeHtml(child.ageLabel)}) • Ngày: ${new Date().toLocaleDateString('vi-VN')}
      </div>
    </div>
    <div class="score-box">ĐIỂM<br/>____ / ${questions.length}</div>
  </div>
  ${qRows}
  <div class="answer-page">
    <h2>🔑 ĐÁP ÁN DÀNH CHO BỐ MẸ CHẤM BÀI</h2>
    <ol class="answer-list">${answerRows}</ol>
  </div>
</body>
</html>`);
  win.document.close();
  setTimeout(() => win.print(), 350);
}

export const SAMPLE_CUSTOM_CSV = `subject,prompt,optA,optB,optC,optD,correct,explanation
math,5 + 7 bằng mấy?,11,12,13,14,B,5 cộng 7 bằng 12 nhé!
vietnamese,Từ nào viết ĐÚNG chính tả?,con trâu,con châu,con sâu trâu,con trâu sừng,A,Con trâu viết bằng âm tr.
english,Quả táo trong tiếng Anh là gì?,Banana,Apple,Orange,Grape,B,Apple nghĩa là quả táo!
lifeskills,Số điện thoại gọi cứu hỏa là số nào?,113,114,115,111,B,114 là số gọi xe Cứu Hỏa!`;

function splitCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

export function parseCsvCustomQuestions(
  rawText: string,
  targetTrack: AgeTrack
): CustomQuestionItem[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const items: CustomQuestionItem[] = [];
  const validSubjects: SubjectId[] = ['math', 'vietnamese', 'english', 'logic', 'lifeskills'];

  lines.forEach((line, idx) => {
    if (idx === 0 && line.toLowerCase().startsWith('subject,')) return;
    const cols = splitCsvLine(line);
    if (cols.length < 7) return;
    const rawSub = cols[0].toLowerCase() as SubjectId;
    const subject: SubjectId = validSubjects.includes(rawSub) ? rawSub : 'math';
    const prompt = cols[1];
    const options = [cols[2], cols[3], cols[4], cols[5]].filter(Boolean);
    if (!prompt || options.length < 2) return;
    const corRaw = (cols[6] || 'A').toUpperCase();
    const mapIdx: Record<string, number> = { A: 0, B: 1, C: 2, D: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    const correctIndex = Math.min(options.length - 1, mapIdx[corRaw] ?? 0);
    const explanation = cols[7] || `Đáp án đúng là "${options[correctIndex]}".`;

    items.push({
      id: `custom-csv-${Date.now()}-${idx}`,
      subject,
      targetTrack,
      sourceTag: 'Đề Bố Mẹ Soạn',
      prompt,
      options,
      correctIndex,
      hint: 'Đọc kỹ câu hỏi bố mẹ soạn nhé!',
      explanation,
      createdAt: Date.now(),
    });
  });

  return items;
}
