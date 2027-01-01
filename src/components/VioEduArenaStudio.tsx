import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  Printer,
  RotateCcw,
  Send,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ChildProfile } from '../types';
import {
  ALL_VIOEDU_QUESTIONS,
  VIOEDU_GRADE3_EXAMS,
  VIO_TOPICS,
  VioEduExam,
  VioEduQuestion,
  buildCustomFilteredVioEduExam,
  buildRandomVioEduExam,
  buildTopicPracticeExam,
  getVioMedal,
} from '../data/vioEduGrade3Exams';
import { playClick, playCorrect, playFanfare } from '../utils/sound';

interface VioEduArenaStudioProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onFinishExam: (payload: {
    examId: string;
    correct: number;
    total: number;
    elapsedSeconds: number;
    earned: number;
  }) => void;
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function isAnswerCorrect(q: VioEduQuestion, ans: string | number | undefined): boolean {
  if (ans === undefined || ans === '') return false;
  if (q.kind === 'mcq') {
    return Number(ans) === q.correctIndex;
  }
  const cleanUser = String(ans).trim().replace(/\s+/g, '').replace(/,/g, '.').toLowerCase();
  const cleanTarget = (q.fillAnswer || '').trim().replace(/\s+/g, '').toLowerCase();
  return cleanUser === cleanTarget;
}

function formatUserAnswer(q: VioEduQuestion, ans: string | number | undefined): string {
  if (ans === undefined || ans === '') return '(Chưa trả lời)';
  if (q.kind === 'mcq') {
    const i = Number(ans);
    const letter = ['A', 'B', 'C', 'D'][i] || '';
    return `${letter}. ${q.options?.[i] ?? ''}`;
  }
  return q.fillUnit ? `${ans} ${q.fillUnit}` : String(ans);
}

function formatCorrectAnswer(q: VioEduQuestion): string {
  if (q.kind === 'mcq' && q.options && q.correctIndex !== undefined) {
    const letter = ['A', 'B', 'C', 'D'][q.correctIndex] || '';
    return `${letter}. ${q.options[q.correctIndex]}`;
  }
  return q.fillUnit ? `${q.fillAnswer} ${q.fillUnit}` : String(q.fillAnswer || '');
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function printVioEduExamSheet(exam: VioEduExam): void {
  const win = window.open('', '_blank', 'width=920,height=740');
  if (!win) {
    window.alert('Trình duyệt đang chặn cửa sổ bật lên (pop-up). Bố mẹ cho phép mở cửa sổ in để in đề ra giấy nhé!');
    return;
  }
  const letters = ['A', 'B', 'C', 'D'];
  const qRows = exam.questions
    .map((q, idx) => {
      const secTag =
        q.section === 'math-vi'
          ? 'Toán TV'
          : q.section === 'math-en'
          ? 'Math EN'
          : 'Tiếng Việt';
      const body =
        q.kind === 'mcq' && q.options
          ? `<div class="opts">${q.options
              .map((o, i) => `<span><strong>${letters[i]}.</strong> ${escapeHtml(o)}</span>`)
              .join('')}</div>`
          : `<div class="fill-line">👉 Đáp số: .................................... ${escapeHtml(q.fillUnit || '')}</div>`;
      return `<div class="q-item">
        <div class="q-title"><strong>Câu ${idx + 1}</strong> <em>[${secTag}]</em>: ${escapeHtml(q.prompt)}</div>
        ${body}
      </div>`;
    })
    .join('');

  const ansRows = exam.questions
    .map(
      (q, idx) => `<tr>
        <td><strong>Câu ${idx + 1}</strong></td>
        <td><strong>${escapeHtml(formatCorrectAnswer(q))}</strong></td>
        <td>${escapeHtml(q.explanation)}</td>
      </tr>`
    )
    .join('');

  win.document.write(`<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <title>In Đề Thi — ${escapeHtml(exam.title)}</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #111827; padding: 20px 28px; line-height: 1.45; font-size: 13.5px; }
    .hdr { border-bottom: 2px solid #1e3a8a; padding-bottom: 10px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
    .hdr h1 { margin: 0 0 4px; font-size: 18px; color: #1e3a8a; }
    .meta-box { border: 1.5px solid #475569; padding: 8px 12px; border-radius: 8px; min-width: 220px; font-size: 12.5px; }
    .q-item { margin-bottom: 11px; page-break-inside: avoid; }
    .q-title em { color: #475569; font-style: normal; font-size: 11.5px; }
    .opts { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 18px; margin-top: 4px; padding-left: 14px; }
    .fill-line { margin-top: 5px; padding-left: 14px; font-weight: 600; color: #1f2937; }
    .ans-page { page-break-before: always; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12.5px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; vertical-align: top; }
    th { background: #eff6ff; color: #1e3a8a; }
    .no-print { margin-bottom: 14px; }
    .no-print button { background: #2563eb; color: #fff; border: none; padding: 9px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 14px; }
    @media print { .no-print { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print">
    <button onclick="window.print()">🖨️ Bấm để In Đề Thi (A4)</button>
  </div>
  <div class="hdr">
    <div>
      <h1>PHIẾU THI THỬ VIOEDU CẤP TRƯỜNG — LỚP 3</h1>
      <div><strong>${escapeHtml(exam.title)}</strong> (${exam.questions.length} câu • Thời gian: 30 phút)</div>
      <div style="color:#475569;font-size:12px;">Học Viện Hai Thế Giới — Kho ôn luyện chuẩn cấu trúc vio.edu.vn</div>
    </div>
    <div class="meta-box">
      <div>Họ và tên: .....................................</div>
      <div>Ngày làm: ....../....../202....</div>
      <div>Điểm số: ........... / ${exam.questions.length}</div>
    </div>
  </div>
  ${qRows}
  <div class="ans-page">
    <h2 style="color:#1e3a8a;margin-top:0;">🔑 TỜ ĐÁP ÁN &amp; LỜI GIẢI CHI TIẾT — ${escapeHtml(exam.title)}</h2>
    <table>
      <thead><tr><th style="width:65px;">Câu</th><th style="width:150px;">Đáp án đúng</th><th>Lời giải hướng dẫn cho bé</th></tr></thead>
      <tbody>${ansRows}</tbody>
    </table>
  </div>
</body>
</html>`);
  win.document.close();
}

export const VioEduArenaStudio: React.FC<VioEduArenaStudioProps> = ({
  child,
  soundEnabled,
  onBack,
  onFinishExam,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const savedScores = child.vioEduScores || {};

  // Lobby state
  const [lobbyTab, setLobbyTab] = useState<'exams' | 'topics'>('exams');
  const [timerMinutes, setTimerMinutes] = useState<20 | 30 | 0>(30);
  const [showTopicFilter, setShowTopicFilter] = useState(false);
  const [includedTopics, setIncludedTopics] = useState<string[]>([...VIO_TOPICS]);

  // Active exam state
  const [phase, setPhase] = useState<'lobby' | 'taking' | 'result'>('lobby');
  const [activeExam, setActiveExam] = useState<VioEduExam | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  // Result review filter
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('wrong');

  const completedExamsCount = useMemo(
    () => VIOEDU_GRADE3_EXAMS.filter((ex) => Boolean(savedScores[ex.id])).length,
    [savedScores]
  );

  // Start an exam
  const startExam = (exam: VioEduExam) => {
    playClick(soundEnabled);
    setActiveExam(exam);
    setQIdx(0);
    setAnswers({});
    setFlagged({});
    setElapsedSeconds(0);
    setSecondsLeft(timerMinutes * 60);
    setConfirmSubmit(false);
    setPhase('taking');
  };

  // Submit & grade
  const submitExam = (exam: VioEduExam, currentAnswers: Record<string, string | number>, spentSec: number) => {
    let correct = 0;
    for (const q of exam.questions) {
      if (isAnswerCorrect(q, currentAnswers[q.id])) correct += 1;
    }
    const earned = correct * 2 + (correct >= Math.ceil(exam.questions.length * 0.8) ? 15 : 5);
    playFanfare(soundEnabled);
    setConfirmSubmit(false);
    setReviewFilter(correct === exam.questions.length ? 'all' : 'wrong');
    setPhase('result');
    onFinishExam({
      examId: exam.id,
      correct,
      total: exam.questions.length,
      elapsedSeconds: spentSec,
      earned,
    });
  };

  // Exam timer tick (only counts time, never changes question)
  useEffect(() => {
    if (phase !== 'taking' || !activeExam) return;
    const t = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (timerMinutes > 0) {
        setSecondsLeft((left) => {
          if (left <= 1) {
            return 0;
          }
          return left - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(t);
  }, [phase, activeExam, timerMinutes]);

  // Auto-submit ONLY when countdown reaches 0 in timed mode
  useEffect(() => {
    if (phase === 'taking' && activeExam && timerMinutes > 0 && secondsLeft === 0 && elapsedSeconds > 0) {
      submitExam(activeExam, answers, elapsedSeconds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase, timerMinutes]);

  const currentQ = activeExam?.questions[qIdx];

  const answeredCount = useMemo(() => {
    if (!activeExam) return 0;
    return activeExam.questions.filter((q) => {
      const a = answers[q.id];
      return a !== undefined && String(a).trim() !== '';
    }).length;
  }, [activeExam, answers]);

  // Result stats
  const resultStats = useMemo(() => {
    if (!activeExam || phase !== 'result') return null;
    const items = activeExam.questions.map((q, idx) => ({
      q,
      idx,
      userAns: answers[q.id],
      ok: isAnswerCorrect(q, answers[q.id]),
    }));
    const correct = items.filter((i) => i.ok).length;
    const wrongItems = items.filter((i) => !i.ok);
    const bySection = {
      mathVi: {
        ok: items.filter((i) => i.q.section === 'math-vi' && i.ok).length,
        total: items.filter((i) => i.q.section === 'math-vi').length,
      },
      mathEn: {
        ok: items.filter((i) => i.q.section === 'math-en' && i.ok).length,
        total: items.filter((i) => i.q.section === 'math-en').length,
      },
      vn: {
        ok: items.filter((i) => i.q.section === 'vietnamese' && i.ok).length,
        total: items.filter((i) => i.q.section === 'vietnamese').length,
      },
    };
    return { items, correct, wrongItems, bySection };
  }, [activeExam, phase, answers]);

  const handleDigitPad = (d: string) => {
    if (!currentQ) return;
    playClick(soundEnabled);
    const prev = String(answers[currentQ.id] ?? '');
    if (d === 'BK') {
      setAnswers((m) => ({ ...m, [currentQ.id]: prev.slice(0, -1) }));
    } else if (prev.length < 7) {
      setAnswers((m) => ({ ...m, [currentQ.id]: prev + d }));
    }
  };

  return (
    <div className={`studio-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="studio-topbar">
        <button
          id="btn-vioedu-back"
          className="btn-icon-text"
          onClick={() => {
            playClick(soundEnabled);
            if (phase === 'taking') {
              if (answeredCount > 0 && !window.confirm('Con đang làm dở đề thi! Chắc chắn muốn thoát ra sảnh chọn đề?')) {
                return;
              }
              setPhase('lobby');
              setActiveExam(null);
            } else if (phase === 'result') {
              setPhase('lobby');
              setActiveExam(null);
            } else {
              onBack();
            }
          }}
        >
          <ArrowLeft size={20} />
          <span>{phase === 'lobby' ? 'Quay lại' : 'Sảnh Đề Thi'}</span>
        </button>

        <h2>🏆 Đấu Trường VioEdu Cấp Trường — Lớp 3</h2>

        <div className="metric-pill highlight-currency">
          <span>{currencyEmoji}</span>
          <strong>{child.currency}</strong>
        </div>
      </header>

      {/* ==================== PHASE 1: EXAM LOBBY ==================== */}
      {phase === 'lobby' && (
        <main className="lab-main-wrap">
          <div className="vio-hero-banner">
            <div>
              <span className="vio-official-pill">🎯 Chuẩn cấu trúc VioEdu Chung kết Cấp Trường 2025–2026</span>
              <h3>Bộ 10 Đề Thi Thử Toàn Diện ({ALL_VIOEDU_QUESTIONS.length} câu hỏi có lời giải chi tiết)</h3>
              <p>
                Mỗi đề gồm đúng <strong>30 câu</strong>: <strong>24 Toán Tiếng Việt</strong> +{' '}
                <strong>3 Toán Tiếng Anh</strong> + <strong>3 Tiếng Việt</strong> (gồm cả Trắc nghiệm &amp; Điền số vào ô trống giống hệt phòng thi thật <code>vio.edu.vn</code>).
              </p>
              <div className="vio-progress-pill-row">
                <span>🏅 Đã luyện: <strong>{completedExamsCount}/10 đề</strong></span>
                <span>📚 Kho ôn: <strong>10 chuyên đề trọng tâm</strong></span>
              </div>
            </div>

            <div className="vio-timer-picker">
              <strong>⏱️ Chọn thời gian thi:</strong>
              <div className="vio-timer-btns">
                {([30, 20, 0] as const).map((mins) => (
                  <button
                    key={mins}
                    id={`vio-timer-${mins}`}
                    type="button"
                    className={`mini-chip-btn ${timerMinutes === mins ? 'active' : ''}`}
                    onClick={() => {
                      playClick(soundEnabled);
                      setTimerMinutes(mins);
                    }}
                  >
                    {mins === 30 ? '⏱️ 30 phút (Chuẩn)' : mins === 20 ? '⚡ 20 phút (Tốc độ)' : '🧘 Không bấm giờ'}
                  </button>
                ))}
              </div>
              <button
                id="btn-vio-random-exam"
                type="button"
                className="btn-primary-sm"
                style={{ marginTop: 8, width: '100%', justifyContent: 'center' }}
                onClick={() => startExam(buildRandomVioEduExam())}
              >
                <Shuffle size={16} /> Bốc Đề Thi Thử Ngẫu Nhiên (30 câu)
              </button>
              <button
                id="btn-vio-toggle-filter"
                type="button"
                className="btn-secondary-sm"
                style={{ marginTop: 6, width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  playClick(soundEnabled);
                  setShowTopicFilter((v) => !v);
                }}
              >
                <SlidersHorizontal size={15} /> Bỏ bớt chuyên đề lớp chưa học ({includedTopics.length}/10)
              </button>
            </div>
          </div>

          {showTopicFilter && (
            <div className="hz-filter-drawer" id="vio-topic-filter-drawer">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                <strong>✅ Chọn các chuyên đề trên lớp con ĐÃ HỌC (bỏ tích phần chưa học):</strong>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="mini-chip-btn"
                    onClick={() => setIncludedTopics([...VIO_TOPICS])}
                  >
                    Chọn tất cả
                  </button>
                  <button
                    type="button"
                    className="mini-chip-btn"
                    onClick={() => setIncludedTopics(VIO_TOPICS.slice(0, 5))}
                  >
                    Chỉ 5 phần cơ bản
                  </button>
                </div>
              </div>
              <div className="hz-filter-checks">
                {VIO_TOPICS.map((t, ti) => {
                  const checked = includedTopics.includes(t);
                  return (
                    <label key={t} className={`hz-check-pill ${checked ? 'checked' : ''}`}>
                      <input
                        id={`vio-filter-chk-${ti}`}
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          playClick(soundEnabled);
                          setIncludedTopics((prev) =>
                            prev.includes(t)
                              ? prev.length > 1
                                ? prev.filter((x) => x !== t)
                                : prev
                              : [...prev, t]
                          );
                        }}
                      />
                      <span>{t}</span>
                    </label>
                  );
                })}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
                <button
                  id="btn-vio-filtered-exam"
                  type="button"
                  className="btn-primary-sm"
                  onClick={() => startExam(buildCustomFilteredVioEduExam(includedTopics, 30))}
                >
                  🚀 Tạo Đề Thi Theo {includedTopics.length} Chuyên Đề Đã Chọn →
                </button>
                <button
                  id="btn-vio-print-filtered"
                  type="button"
                  className="btn-secondary-sm"
                  onClick={() =>
                    printVioEduExamSheet(buildCustomFilteredVioEduExam(includedTopics, 30))
                  }
                >
                  <Printer size={15} /> In Đề Tự Chọn Ra Giấy
                </button>
              </div>
            </div>
          )}

          <div className="lab-subbar">
            <div className="continent-chips">
              <button
                id="vio-lobby-exams"
                type="button"
                className={`pill-tab ${lobbyTab === 'exams' ? 'active' : ''}`}
                onClick={() => {
                  playClick(soundEnabled);
                  setLobbyTab('exams');
                }}
              >
                📝 10 Bộ Đề Thi Cấp Trường (30 câu/đề)
              </button>
              <button
                id="vio-lobby-topics"
                type="button"
                className={`pill-tab ${lobbyTab === 'topics' ? 'active' : ''}`}
                onClick={() => {
                  playClick(soundEnabled);
                  setLobbyTab('topics');
                }}
              >
                📚 Luyện Theo 10 Chuyên Đề Trọng Tâm
              </button>
            </div>
          </div>

          {lobbyTab === 'exams' ? (
            <div className="vio-exams-grid">
              {VIOEDU_GRADE3_EXAMS.map((ex) => {
                const rec = savedScores[ex.id];
                const medal = rec ? getVioMedal(rec.bestScore, rec.total) : null;
                return (
                  <div key={ex.id} className={`vio-exam-card ${rec ? 'done' : ''}`}>
                    <div className="vio-exam-top">
                      <span className="vio-exam-num">ĐỀ {String(ex.number).padStart(2, '0')}</span>
                      <span className="vio-exam-diff">{ex.difficultyLabel}</span>
                    </div>
                    <h4>{ex.title}</h4>
                    <p>{ex.subtitle}</p>
                    <div className="vio-exam-meta">
                      <span>📋 30 câu (24 Toán • 3 EN • 3 TV)</span>
                      {rec && medal ? (
                        <span className={`vio-score-chip ${medal.colorClass}`}>
                          {medal.emoji} Cao nhất: {rec.bestScore}/{rec.total} ({formatClock(rec.bestSeconds)})
                        </span>
                      ) : (
                        <span className="vio-score-chip pending">Chưa thi thử</span>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        id={`btn-start-${ex.id}`}
                        type="button"
                        className="btn-primary-sm"
                        style={{ flex: 1, justifyContent: 'center' }}
                        onClick={() => startExam(ex)}
                      >
                        {rec ? '🔁 Thi lại →' : '🚀 Làm đề →'}
                      </button>
                      <button
                        id={`btn-print-${ex.id}`}
                        type="button"
                        className="btn-secondary-sm"
                        title="In đề thi ra giấy A4 kèm tờ đáp án"
                        onClick={() => {
                          playClick(soundEnabled);
                          printVioEduExamSheet(ex);
                        }}
                      >
                        <Printer size={15} /> In đề
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="vio-topics-grid">
              {VIO_TOPICS.map((topic, ti) => {
                const count = ALL_VIOEDU_QUESTIONS.filter((q) => q.topic === topic).length;
                return (
                  <button
                    key={topic}
                    id={`btn-vio-topic-${ti}`}
                    type="button"
                    className="vio-topic-card"
                    onClick={() => startExam(buildTopicPracticeExam(topic))}
                  >
                    <div className="vio-topic-top">
                      <BookOpen size={18} />
                      <span>{count} câu hỏi</span>
                    </div>
                    <strong>{topic}</strong>
                    <small>Luyện chuyên sâu &amp; xem lời giải chi tiết →</small>
                  </button>
                );
              })}
            </div>
          )}
        </main>
      )}

      {/* ==================== PHASE 2: ACTIVE EXAM ROOM ==================== */}
      {phase === 'taking' && activeExam && currentQ && (
        <main className="lab-main-wrap">
          <div className="vio-exam-topbar">
            <div>
              <strong>{activeExam.title}</strong>
              <small style={{ display: 'block', opacity: 0.8 }}>
                Đã trả lời: <strong>{answeredCount}/{activeExam.questions.length}</strong> câu
              </small>
            </div>

            <div className="vio-topbar-right">
              <div
                className={`vio-clock-pill ${
                  timerMinutes > 0 && secondsLeft <= 120
                    ? 'danger'
                    : timerMinutes > 0 && secondsLeft <= 300
                    ? 'warn'
                    : ''
                }`}
              >
                <Clock size={17} />
                <strong>
                  {timerMinutes > 0 ? formatClock(secondsLeft) : `∞ ${formatClock(elapsedSeconds)}`}
                </strong>
              </div>
              <button
                id="btn-vio-submit"
                type="button"
                className="btn-primary-sm"
                onClick={() => {
                  playClick(soundEnabled);
                  setConfirmSubmit(true);
                }}
              >
                <Send size={15} /> Nộp bài
              </button>
            </div>
          </div>

          <div className="vio-room-layout">
            {/* LEFT: QUESTION CARD */}
            <div className="tm-stage-card vio-q-card">
              <div className="tm-stage-top">
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className="tm-pill">
                    Câu {qIdx + 1}/{activeExam.questions.length}
                  </span>
                  <span className={`vio-sec-badge sec-${currentQ.section}`}>
                    {currentQ.section === 'math-vi'
                      ? '🧮 Toán Tiếng Việt'
                      : currentQ.section === 'math-en'
                      ? '🇬🇧 Toán Tiếng Anh'
                      : '📖 Tiếng Việt'}
                  </span>
                  <span className="tm-pill accent">{currentQ.topic}</span>
                </div>

                <button
                  id="btn-vio-flag"
                  type="button"
                  className={`btn-tool ${flagged[currentQ.id] ? 'flagged-on' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setFlagged((f) => ({ ...f, [currentQ.id]: !f[currentQ.id] }));
                  }}
                >
                  <Flag size={14} /> {flagged[currentQ.id] ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}
                </button>
              </div>

              <div className="vio-prompt-box">
                <p>{currentQ.prompt}</p>
              </div>

              {currentQ.kind === 'mcq' && currentQ.options ? (
                <div className="vio-mcq-grid">
                  {currentQ.options.map((opt, oi) => {
                    const chosen = answers[currentQ.id] === oi;
                    const letter = ['A', 'B', 'C', 'D'][oi];
                    return (
                      <button
                        key={oi}
                        id={`vio-opt-${oi}`}
                        type="button"
                        className={`vio-opt-btn ${chosen ? 'selected' : ''}`}
                        onClick={() => {
                          playClick(soundEnabled);
                          setAnswers((prev) => ({ ...prev, [currentQ.id]: oi }));
                        }}
                      >
                        <span className="vio-opt-letter">{letter}</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="vio-fill-area">
                  <label className="vio-fill-label">✏️ Nhập đáp án số vào ô trống (giống VioEdu):</label>
                  <div className="vio-fill-input-row">
                    <input
                      id="vio-fill-input"
                      type="text"
                      inputMode="numeric"
                      className="fc-type-input"
                      placeholder="Nhập số..."
                      value={String(answers[currentQ.id] ?? '')}
                      onChange={(e) =>
                        setAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))
                      }
                    />
                    {currentQ.fillUnit && <span className="vio-fill-unit">{currentQ.fillUnit}</span>}
                  </div>
                  <div className="vio-touch-pad">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'BK'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        className="vio-pad-btn"
                        onClick={() => handleDigitPad(d)}
                      >
                        {d === 'BK' ? '⌫' : d}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="vio-q-nav-row">
                <button
                  id="btn-vio-prev"
                  type="button"
                  className="btn-secondary-sm"
                  disabled={qIdx === 0}
                  onClick={() => {
                    playClick(soundEnabled);
                    setQIdx((i) => Math.max(0, i - 1));
                  }}
                >
                  <ArrowLeft size={16} /> Câu trước
                </button>

                {qIdx + 1 < activeExam.questions.length ? (
                  <button
                    id="btn-vio-next"
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      playClick(soundEnabled);
                      setQIdx((i) => i + 1);
                    }}
                  >
                    Câu tiếp theo <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      playClick(soundEnabled);
                      setConfirmSubmit(true);
                    }}
                  >
                    <Send size={16} /> Hoàn thành &amp; Nộp bài
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT: 30-QUESTION NAVIGATOR GRID */}
            <aside className="tm-stage-card vio-nav-sidebar">
              <h4>📋 Bảng {activeExam.questions.length} câu hỏi</h4>
              <div className="vio-nav-grid">
                {activeExam.questions.map((q, qi) => {
                  const hasAns =
                    answers[q.id] !== undefined && String(answers[q.id]).trim() !== '';
                  const isFlag = Boolean(flagged[q.id]);
                  return (
                    <button
                      key={q.id}
                      id={`vio-nav-${qi + 1}`}
                      type="button"
                      className={`vio-nav-cell ${qi === qIdx ? 'current' : ''} ${
                        hasAns ? 'answered' : ''
                      } ${isFlag ? 'flagged' : ''}`}
                      onClick={() => {
                        playClick(soundEnabled);
                        setQIdx(qi);
                      }}
                    >
                      {qi + 1}
                    </button>
                  );
                })}
              </div>
              <div className="vio-nav-legend">
                <span><i className="leg-dot ans" /> Đã làm</span>
                <span><i className="leg-dot flg" /> Đánh dấu</span>
                <span><i className="leg-dot cur" /> Đang xem</span>
              </div>
            </aside>
          </div>

          {/* Confirm Submit Modal */}
          {confirmSubmit && (
            <div className="modal-overlay" onClick={() => setConfirmSubmit(false)}>
              <div className="eye-break-modal" onClick={(e) => e.stopPropagation()}>
                <h3>📤 Xác nhận nộp bài thi VioEdu</h3>
                <p>
                  Con đã trả lời <strong>{answeredCount}/{activeExam.questions.length}</strong> câu hỏi.
                  {answeredCount < activeExam.questions.length
                    ? ` Vẫn còn ${activeExam.questions.length - answeredCount} câu chưa làm — con có muốn kiểm tra lại không?`
                    : ' Con đã làm đủ tất cả các câu, sẵn sàng chấm điểm ngay nào!'}
                </p>
                <div className="complete-actions">
                  <button
                    type="button"
                    className="btn-secondary-sm"
                    onClick={() => setConfirmSubmit(false)}
                  >
                    Quay lại kiểm tra
                  </button>
                  <button
                    id="btn-vio-confirm-submit"
                    type="button"
                    className="btn-primary"
                    onClick={() => submitExam(activeExam, answers, elapsedSeconds)}
                  >
                    <CheckCircle2 size={17} /> Chấm điểm ngay!
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ==================== PHASE 3: RESULT & FULL SOLUTION REVIEW ==================== */}
      {phase === 'result' && activeExam && resultStats && (
        <main className="lab-main-wrap">
          {(() => {
            const medal = getVioMedal(resultStats.correct, activeExam.questions.length);
            const earned =
              resultStats.correct * 2 +
              (resultStats.correct >= Math.ceil(activeExam.questions.length * 0.8) ? 15 : 5);
            const shownItems =
              reviewFilter === 'wrong' ? resultStats.wrongItems : resultStats.items;

            return (
              <>
                <div className="tm-stage-card vio-result-hero">
                  <div className="vio-medal-big">{medal.emoji}</div>
                  <h2>
                    Kết quả: {resultStats.correct}/{activeExam.questions.length} điểm!
                  </h2>
                  <p className={`vio-medal-label ${medal.colorClass}`}>
                    <Award size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    {medal.label}
                  </p>

                  <div className="vio-breakdown-row">
                    {resultStats.bySection.mathVi.total > 0 && (
                      <div className="vio-bd-pill">
                        🧮 Toán Tiếng Việt: <strong>{resultStats.bySection.mathVi.ok}/{resultStats.bySection.mathVi.total}</strong>
                      </div>
                    )}
                    {resultStats.bySection.mathEn.total > 0 && (
                      <div className="vio-bd-pill">
                        🇬🇧 Toán Tiếng Anh: <strong>{resultStats.bySection.mathEn.ok}/{resultStats.bySection.mathEn.total}</strong>
                      </div>
                    )}
                    {resultStats.bySection.vn.total > 0 && (
                      <div className="vio-bd-pill">
                        📖 Tiếng Việt: <strong>{resultStats.bySection.vn.ok}/{resultStats.bySection.vn.total}</strong>
                      </div>
                    )}
                    <div className="vio-bd-pill">
                      ⏱️ Thời gian: <strong>{formatClock(elapsedSeconds)}</strong>
                    </div>
                    <div className="vio-bd-pill reward">
                      <Sparkles size={14} /> +{earned} {currencyEmoji}
                    </div>
                  </div>

                  <div className="tm-action-row" style={{ marginTop: 14 }}>
                    {resultStats.wrongItems.length > 0 && (
                      <button
                        id="btn-vio-retry-wrong"
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          playCorrect(soundEnabled);
                          startExam({
                            id: `${activeExam.id}-retry`,
                            number: 0,
                            title: `Ôn lại ${resultStats.wrongItems.length} câu sai — ${activeExam.title}`,
                            subtitle: 'Làm lại đúng các câu vừa nhầm để thuộc chắc 100%!',
                            difficultyLabel: 'Sửa Lỗi Sai',
                            questions: resultStats.wrongItems.map((w) => w.q),
                          });
                        }}
                      >
                        <RotateCcw size={16} /> Làm lại ngay {resultStats.wrongItems.length} câu sai!
                      </button>
                    )}
                    <button
                      id="btn-vio-print-result"
                      type="button"
                      className="btn-secondary-sm"
                      onClick={() => {
                        playClick(soundEnabled);
                        printVioEduExamSheet(activeExam);
                      }}
                    >
                      <Printer size={16} /> In đề &amp; đáp án
                    </button>
                    <button
                      type="button"
                      className="btn-secondary-sm"
                      onClick={() => {
                        playClick(soundEnabled);
                        setPhase('lobby');
                        setActiveExam(null);
                      }}
                    >
                      Chọn đề thi khác
                    </button>
                  </div>
                </div>

                {/* Detailed Solutions List */}
                <div className="tm-stage-card" style={{ marginTop: 16 }}>
                  <div className="tm-stage-top">
                    <h3>📖 Xem lại bài làm &amp; Lời giải chi tiết</h3>
                    <div className="plab-subswitch">
                      <button
                        id="vio-review-wrong"
                        type="button"
                        className={`mini-chip-btn ${reviewFilter === 'wrong' ? 'active' : ''}`}
                        onClick={() => setReviewFilter('wrong')}
                      >
                        ❌ Chỉ xem câu sai ({resultStats.wrongItems.length})
                      </button>
                      <button
                        id="vio-review-all"
                        type="button"
                        className={`mini-chip-btn ${reviewFilter === 'all' ? 'active' : ''}`}
                        onClick={() => setReviewFilter('all')}
                      >
                        📋 Xem cả {resultStats.items.length} câu
                      </button>
                    </div>
                  </div>

                  {shownItems.length === 0 ? (
                    <div className="tm-feedback correct" style={{ marginTop: 12 }}>
                      <CheckCircle2 size={22} /> Tuyệt đối 100%! Con không sai câu nào trong đề này!
                    </div>
                  ) : (
                    <div className="vio-review-list">
                      {shownItems.map(({ q, idx, userAns, ok }) => (
                        <div key={q.id} className={`vio-review-item ${ok ? 'ok' : 'err'}`}>
                          <div className="vio-review-head">
                            <strong>
                              {ok ? (
                                <CheckCircle2 size={16} color="#10b981" />
                              ) : (
                                <XCircle size={16} color="#ef4444" />
                              )}{' '}
                              Câu {idx + 1} ({q.topic})
                            </strong>
                            <span className={`vio-sec-badge sec-${q.section}`}>
                              {q.section === 'math-vi'
                                ? 'Toán TV'
                                : q.section === 'math-en'
                                ? 'Toán EN'
                                : 'Tiếng Việt'}
                            </span>
                          </div>
                          <p className="vio-review-prompt">{q.prompt}</p>
                          <div className="vio-review-answers">
                            <span>
                              Con chọn: <strong>{formatUserAnswer(q, userAns)}</strong>
                            </span>
                            {!ok && (
                              <span className="vio-correct-ans">
                                ✅ Đáp án đúng: <strong>{formatCorrectAnswer(q)}</strong>
                              </span>
                            )}
                          </div>
                          <div className="vio-review-exp">💡 Lời giải: {q.explanation}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            );
          })()}
        </main>
      )}
    </div>
  );
};
