import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { AgeTrack } from '../types';
import {
  CPA_AGE5_LESSONS,
  CPA_GRADE3_LESSONS,
  getSpiralChapters,
  getUdscProblems,
} from '../data/sparkMathData';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

interface SparkModuleProps {
  track: AgeTrack;
  soundEnabled: boolean;
  onFinishModule: (correct: number, total: number, earned: number, title: string) => void;
}

// ============================================================================
// MODULE 1: CPA 3-STEP LAB (CONCRETE -> PICTORIAL -> ABSTRACT)
// ============================================================================
export const CpaLabModule: React.FC<SparkModuleProps> = ({
  track,
  soundEnabled,
  onFinishModule,
}) => {
  const isAge5 = track === 'age6';

  // --- AGE 5 CPA STATE ---
  const [idx5, setIdx5] = useState(0);
  const [stage5, setStage5] = useState<'C' | 'P' | 'A'>('C');
  const [addedCount, setAddedCount] = useState(0);
  const [crossedIndices, setCrossedIndices] = useState<number[]>([]);
  const [picked5, setPicked5] = useState<number | null>(null);
  const [wrong5, setWrong5] = useState(false);

  const l5 = CPA_AGE5_LESSONS[idx5];
  const concreteDone5 =
    l5.op === '+' ? addedCount === l5.partB : crossedIndices.length === l5.partB;

  const resetLesson5 = (nextIndex: number) => {
    setIdx5(nextIndex);
    setStage5('C');
    setAddedCount(0);
    setCrossedIndices([]);
    setPicked5(null);
    setWrong5(false);
  };

  // --- GRADE 3 CPA ARRAY STATE ---
  const [idx3, setIdx3] = useState(0);
  const [stage3, setStage3] = useState<'C' | 'P' | 'A'>('C');
  const [filledGroups, setFilledGroups] = useState(0);
  const [ansInput3, setAnsInput3] = useState('');
  const [eqSolved3, setEqSolved3] = useState(false);
  const [eqWrong3, setEqWrong3] = useState(false);
  const [bonusPick3, setBonusPick3] = useState<number | null>(null);

  const l3 = CPA_GRADE3_LESSONS[idx3];
  const concreteDone3 = filledGroups >= l3.rows;

  const resetLesson3 = (nextIndex: number) => {
    setIdx3(nextIndex);
    setStage3('C');
    setFilledGroups(0);
    setAnsInput3('');
    setEqSolved3(false);
    setEqWrong3(false);
    setBonusPick3(null);
  };

  if (isAge5) {
    return (
      <div className="tm-stage-card">
        <div className="tm-stage-top">
          <span className="tm-pill">
            🧱 Bài CPA {idx5 + 1}/{CPA_AGE5_LESSONS.length}: {l5.title}
          </span>
          <button
            type="button"
            className="btn-secondary-sm"
            onClick={() => speakText(l5.storyVi, 'vi-VN', true)}
          >
            <Volume2 size={15} /> Nghe đọc đề
          </button>
        </div>

        {/* 3-Step CPA Stepper */}
        <div className="spark-stepper">
          <div className={`spark-step-pill ${stage5 === 'C' ? 'active' : 'done'}`}>
            1️⃣ C • Cụ thể (Đồ vật)
          </div>
          <div className={`spark-step-pill ${stage5 === 'P' ? 'active' : stage5 === 'A' ? 'done' : ''}`}>
            2️⃣ P • Hình ảnh (Sơ đồ)
          </div>
          <div className={`spark-step-pill ${stage5 === 'A' ? 'active' : ''}`}>
            3️⃣ A • Trừu tượng (Phép tính)
          </div>
        </div>

        <div className="spark-story-box">
          <span className="spark-story-emoji">{l5.emoji}</span>
          <p>{l5.storyVi}</p>
        </div>

        {/* STEP C: CONCRETE */}
        {stage5 === 'C' && (
          <div className="cpa-work-area">
            <p className="cpa-guide-line">🖐️ {l5.concreteInstructionVi}</p>

            {l5.op === '+' ? (
              <>
                <div className="cpa-mat-row">
                  <div className="cpa-group-box">
                    <small>Có sẵn ({l5.partA})</small>
                    <div className="cpa-items-flex">
                      {Array.from({ length: l5.partA }).map((_, i) => (
                        <span key={i} className="cpa-item-token">
                          {l5.emoji}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="cpa-op-big">+</span>
                  <div className="cpa-group-box added-zone">
                    <small>
                      Thêm vào ({addedCount}/{l5.partB})
                    </small>
                    <div className="cpa-items-flex">
                      {Array.from({ length: addedCount }).map((_, i) => (
                        <span key={i} className="cpa-item-token pop-in">
                          {l5.emoji}
                        </span>
                      ))}
                      {addedCount === 0 && <span className="cpa-empty-hint">Chạm nút dưới để thêm!</span>}
                    </div>
                  </div>
                </div>

                <div className="tm-action-row">
                  {!concreteDone5 ? (
                    <button
                      id="btn-cpa-add"
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        playClick(soundEnabled);
                        const next = addedCount + 1;
                        setAddedCount(next);
                        if (next === l5.partB) playCorrect(soundEnabled);
                      }}
                    >
                      + Thêm 1 {l5.emoji} ({addedCount}/{l5.partB})
                    </button>
                  ) : (
                    <button
                      id="btn-cpa-to-p"
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        playClick(soundEnabled);
                        setStage5('P');
                      }}
                    >
                      Tuyệt quá! Sang Bước P (Sơ đồ Hình ảnh) <ArrowRight size={17} />
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="cpa-subtract-grid">
                  {Array.from({ length: l5.partA }).map((_, i) => {
                    const isCrossed = crossedIndices.includes(i);
                    return (
                      <button
                        key={i}
                        id={`cpa-obj-${i}`}
                        type="button"
                        className={`cpa-tap-obj ${isCrossed ? 'crossed' : ''}`}
                        onClick={() => {
                          playClick(soundEnabled);
                          if (isCrossed) {
                            setCrossedIndices((prev) => prev.filter((x) => x !== i));
                          } else if (crossedIndices.length < l5.partB) {
                            const next = [...crossedIndices, i];
                            setCrossedIndices(next);
                            if (next.length === l5.partB) playCorrect(soundEnabled);
                          }
                        }}
                      >
                        <span>{l5.emoji}</span>
                        {isCrossed && <span className="cpa-cross-mark">✕</span>}
                      </button>
                    );
                  })}
                </div>
                <p style={{ textAlign: 'center', fontWeight: 800 }}>
                  Đã gạch bớt: {crossedIndices.length}/{l5.partB}
                </p>
                {concreteDone5 && (
                  <div className="tm-action-row">
                    <button
                      id="btn-cpa-to-p"
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        playClick(soundEnabled);
                        setStage5('P');
                      }}
                    >
                      Giỏi quá! Sang Bước P (Sơ đồ Tách–Gộp) <ArrowRight size={17} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* STEP P: PICTORIAL NUMBER BOND */}
        {stage5 === 'P' && (
          <div className="cpa-work-area">
            <p className="cpa-guide-line">🖼️ {l5.pictorialHintVi}</p>
            <div className="cpa-bond-diagram">
              <div className="cpa-bond-whole">
                <small>{l5.op === '+' ? 'TẤT CẢ (?)' : `TỔNG (${l5.partA})`}</small>
                <div className="cpa-dots-wrap">
                  {Array.from({ length: l5.op === '+' ? l5.answer : l5.partA }).map((_, i) => (
                    <span
                      key={i}
                      className={`cpa-dot ${
                        l5.op === '+'
                          ? i < l5.partA
                            ? 'dot-a'
                            : 'dot-b'
                          : i < l5.answer
                          ? 'dot-keep'
                          : 'dot-cut'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="cpa-bond-branches">
                <div className="cpa-bond-part">
                  <small>{l5.op === '+' ? `Nhánh 1: ${l5.partA}` : `Còn lại: ?`}</small>
                  <strong>{l5.op === '+' ? l5.partA : '?'}</strong>
                </div>
                <div className="cpa-bond-part">
                  <small>{l5.op === '+' ? `Nhánh 2: ${l5.partB}` : `Bớt đi: ${l5.partB}`}</small>
                  <strong>{l5.partB}</strong>
                </div>
              </div>
            </div>
            <div className="tm-action-row">
              <button
                id="btn-cpa-to-a"
                type="button"
                className="btn-primary"
                onClick={() => {
                  playClick(soundEnabled);
                  setStage5('A');
                }}
              >
                Con hiểu rồi! Sang Bước A (Chốt Phép Tính) <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}

        {/* STEP A: ABSTRACT EQUATION */}
        {stage5 === 'A' && (
          <div className="cpa-work-area">
            <div className="cpa-equation-banner">
              <span>{l5.partA}</span>
              <span className="cpa-eq-op">{l5.op === '+' ? '+' : '−'}</span>
              <span>{l5.partB}</span>
              <span className="cpa-eq-op">=</span>
              <span className={`cpa-eq-slot ${picked5 === l5.answer ? 'solved' : ''}`}>
                {picked5 === l5.answer ? l5.answer : '?'}
              </span>
            </div>

            {picked5 !== l5.answer ? (
              <>
                <div className="cpa-keypad-10">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <button
                      key={num}
                      id={`cpa-num-${num}`}
                      type="button"
                      className="cpa-num-btn"
                      onClick={() => {
                        if (num === l5.answer) {
                          playCorrect(soundEnabled);
                          setPicked5(num);
                          setWrong5(false);
                          speakText(l5.takeawayVi, 'vi-VN', soundEnabled);
                        } else {
                          playWrong(soundEnabled);
                          setWrong5(true);
                        }
                      }}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                {wrong5 && (
                  <div className="tm-feedback wrong">
                    Chưa đúng rồi! Bé đếm lại số chấm ở sơ đồ nhé!
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="tm-feedback correct">
                  <CheckCircle2 size={22} />
                  <span>🎉 {l5.takeawayVi}</span>
                </div>
                <div className="tm-action-row">
                  <button
                    id="btn-cpa-next"
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      playClick(soundEnabled);
                      if (idx5 + 1 >= CPA_AGE5_LESSONS.length) {
                        playFanfare(soundEnabled);
                        onFinishModule(
                          CPA_AGE5_LESSONS.length,
                          CPA_AGE5_LESSONS.length,
                          24,
                          'Phòng Khám Phá CPA 3 Bước'
                        );
                      } else {
                        resetLesson5(idx5 + 1);
                      }
                    }}
                  >
                    {idx5 + 1 >= CPA_AGE5_LESSONS.length
                      ? 'Hoàn thành Xưởng CPA 🎉'
                      : 'Bài CPA tiếp theo →'}
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    );
  }

  // === GRADE 3 CPA MULTIPLICATION & DIVISION ARRAY LAB ===
  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">
          🧱 Bài CPA {idx3 + 1}/{CPA_GRADE3_LESSONS.length}: {l3.title}
        </span>
        <span className="tm-pill accent">
          {l3.mode === 'multiply' ? 'Phép Nhân • Bản chất nhóm' : 'Phép Chia • Chia đều nhóm'}
        </span>
      </div>

      <div className="spark-stepper">
        <div className={`spark-step-pill ${stage3 === 'C' ? 'active' : 'done'}`}>
          1️⃣ C • Xếp nhóm cụ thể
        </div>
        <div className={`spark-step-pill ${stage3 === 'P' ? 'active' : stage3 === 'A' ? 'done' : ''}`}>
          2️⃣ P • Mảng lưới (Array)
        </div>
        <div className={`spark-step-pill ${stage3 === 'A' ? 'active' : ''}`}>
          3️⃣ A • Phép tính &amp; Tự suy ra
        </div>
      </div>

      <div className="spark-story-box">
        <span className="spark-story-emoji">{l3.emoji}</span>
        <p>{l3.storyVi}</p>
      </div>

      {/* STEP C: CONCRETE GROUPS */}
      {stage3 === 'C' && (
        <div className="cpa-work-area">
          <p className="cpa-guide-line">
            🖐️ Bấm nút bên dưới để xếp lần lượt từng nhóm ({l3.cols} {l3.emoji}/nhóm) vào đủ {l3.rows} khoang!
          </p>
          <div className="cpa3-groups-grid">
            {Array.from({ length: l3.rows }).map((_, gi) => {
              const isFilled = gi < filledGroups;
              return (
                <div key={gi} className={`cpa3-group-card ${isFilled ? 'filled' : ''}`}>
                  <small>Nhóm {gi + 1}</small>
                  <div className="cpa3-group-items">
                    {isFilled
                      ? Array.from({ length: l3.cols }).map((__, ci) => (
                          <span key={ci}>{l3.emoji}</span>
                        ))
                      : 'Trống'}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="tm-action-row">
            {!concreteDone3 ? (
              <button
                id="btn-cpa-fill-group"
                type="button"
                className="btn-primary"
                onClick={() => {
                  playClick(soundEnabled);
                  const next = filledGroups + 1;
                  setFilledGroups(next);
                  if (next >= l3.rows) playCorrect(soundEnabled);
                }}
              >
                + Xếp Nhóm {filledGroups + 1}/{l3.rows} (+{l3.cols} {l3.emoji})
              </button>
            ) : (
              <button
                id="btn-cpa-to-p"
                type="button"
                className="btn-primary"
                onClick={() => {
                  playClick(soundEnabled);
                  setStage3('P');
                }}
              >
                Đủ {l3.rows} nhóm = {l3.total} {l3.emoji}! Xem Mảng Lưới (P) <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* STEP P: PICTORIAL RECTANGULAR ARRAY */}
      {stage3 === 'P' && (
        <div className="cpa-work-area">
          <p className="cpa-guide-line">
            🖼️ Xếp thẳng hàng thành <strong>Mảng lưới {l3.rows} hàng × {l3.cols} cột</strong> (
            {l3.rows === 7 ? 'tách màu 5 hàng + 2 hàng để tính nhẩm siêu nhanh!' : 'mỗi hàng có đúng ' + l3.cols + ' ô bằng nhau!'}):
          </p>
          <div className="cpa3-array-wrap">
            {Array.from({ length: l3.rows }).map((_, r) => (
              <div key={r} className="cpa3-array-row">
                <span className="cpa3-row-idx">Hàng {r + 1}</span>
                {Array.from({ length: l3.cols }).map((__, c) => (
                  <div
                    key={c}
                    className={`cpa3-array-cell ${l3.rows === 7 && r >= 5 ? 'split-highlight' : ''}`}
                  >
                    {l3.emoji}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="tm-action-row">
            <button
              id="btn-cpa-to-a"
              type="button"
              className="btn-primary"
              onClick={() => {
                playClick(soundEnabled);
                setStage3('A');
              }}
            >
              Chốt Phép Tính &amp; Tự Suy Bảng Nhân (A) <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      {/* STEP A: ABSTRACT + DERIVED INSIGHT */}
      {stage3 === 'A' && (
        <div className="cpa-work-area">
          <div className="cpa-equation-banner">
            <span>{l3.equationTemplate.replace('?', eqSolved3 ? String(l3.answer) : '?')}</span>
          </div>

          {!eqSolved3 ? (
            <div className="fc-type-input-row">
              <input
                id="cpa3-ans-input"
                type="number"
                className="fc-type-input"
                placeholder="Nhập kết quả..."
                value={ansInput3}
                onChange={(e) => {
                  setAnsInput3(e.target.value);
                  setEqWrong3(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && ansInput3.trim()) {
                    if (Number(ansInput3) === l3.answer) {
                      playCorrect(soundEnabled);
                      setEqSolved3(true);
                    } else {
                      playWrong(soundEnabled);
                      setEqWrong3(true);
                    }
                  }
                }}
              />
              <button
                id="btn-cpa3-check"
                type="button"
                className="btn-primary"
                disabled={!ansInput3.trim()}
                onClick={() => {
                  if (Number(ansInput3) === l3.answer) {
                    playCorrect(soundEnabled);
                    setEqSolved3(true);
                  } else {
                    playWrong(soundEnabled);
                    setEqWrong3(true);
                  }
                }}
              >
                <Sparkles size={16} /> Kiểm tra
              </button>
              {eqWrong3 && (
                <div className="tm-feedback wrong" style={{ width: '100%' }}>
                  Chưa khớp mảng lưới {l3.rows} hàng × {l3.cols} cột! Thử đếm lại nhé!
                </div>
              )}
            </div>
          ) : (
            <div className="cpa3-bonus-card">
              <div className="tm-feedback correct" style={{ marginBottom: 12 }}>
                <CheckCircle2 size={20} /> Chính xác!{' '}
                <strong>{l3.equationTemplate.replace('?', String(l3.answer))}</strong>
              </div>
              <h4>🧠 Thử thách Spark Math (Tự suy ra không học vẹt):</h4>
              <p>{l3.bonusQuestionVi}</p>
              <div className="sp-rescue-options">
                {l3.bonusOptions.map((opt, oi) => {
                  const isRight = oi === l3.bonusCorrectIndex;
                  const cls =
                    bonusPick3 !== null
                      ? isRight
                        ? 'opt-correct'
                        : bonusPick3 === oi
                        ? 'opt-wrong'
                        : 'opt-dim'
                      : '';
                  return (
                    <button
                      key={oi}
                      id={`cpa3-bonus-opt-${oi}`}
                      type="button"
                      disabled={bonusPick3 !== null}
                      className={`sp-opt-btn ${cls}`}
                      onClick={() => {
                        setBonusPick3(oi);
                        if (isRight) playCorrect(soundEnabled);
                        else playWrong(soundEnabled);
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {bonusPick3 !== null && (
                <>
                  <div className="tm-feedback correct" style={{ marginTop: 12 }}>
                    <Lightbulb size={20} /> <span>{l3.bonusTipVi}</span>
                  </div>
                  <div className="tm-action-row">
                    <button
                      id="btn-cpa-next"
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        playClick(soundEnabled);
                        if (idx3 + 1 >= CPA_GRADE3_LESSONS.length) {
                          playFanfare(soundEnabled);
                          onFinishModule(
                            CPA_GRADE3_LESSONS.length,
                            CPA_GRADE3_LESSONS.length,
                            28,
                            'Xưởng CPA Bảng Nhân & Chia'
                          );
                        } else {
                          resetLesson3(idx3 + 1);
                        }
                      }}
                    >
                      {idx3 + 1 >= CPA_GRADE3_LESSONS.length
                        ? 'Hoàn thành Xưởng CPA 🎉'
                        : 'Bài CPA tiếp theo →'}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MODULE 2: UDSC 4-STEP WORD PROBLEM WORKSHOP
// (Understand -> Decide -> Solve -> Check)
// ============================================================================
export const UdscWorkshopModule: React.FC<SparkModuleProps> = ({
  track,
  soundEnabled,
  onFinishModule,
}) => {
  const problems = useMemo(() => getUdscProblems(track), [track]);
  const isAge5 = track === 'age6';

  const [pIdx, setPIdx] = useState(0);
  const [step, setStep] = useState<'U' | 'D' | 'S' | 'C'>('U');
  const [wrongMsg, setWrongMsg] = useState('');
  const [solveInput, setSolveInput] = useState('');
  const [checkDone, setCheckDone] = useState(false);

  const prob = problems[pIdx];

  const advanceProblem = () => {
    playClick(soundEnabled);
    if (pIdx + 1 >= problems.length) {
      playFanfare(soundEnabled);
      onFinishModule(
        problems.length,
        problems.length,
        isAge5 ? 24 : 28,
        'Xưởng Giải Toán 4 Bước UDSC'
      );
    } else {
      setPIdx((i) => i + 1);
      setStep('U');
      setWrongMsg('');
      setSolveInput('');
      setCheckDone(false);
    }
  };

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">
          🧭 Bài UDSC {pIdx + 1}/{problems.length} • {prob.categoryVi}
        </span>
        <button
          type="button"
          className="btn-secondary-sm"
          onClick={() => speakText(prob.storyVi, 'vi-VN', true)}
        >
          <Volume2 size={15} /> Nghe đọc đề bài
        </button>
      </div>

      {/* 4-Step UDSC Closed-Loop Stepper */}
      <div className="spark-stepper udsc-4">
        <div className={`spark-step-pill ${step === 'U' ? 'active' : 'done'}`}>U • Hiểu đề</div>
        <div
          className={`spark-step-pill ${
            step === 'D' ? 'active' : step === 'S' || step === 'C' ? 'done' : ''
          }`}
        >
          D • Chọn cách
        </div>
        <div className={`spark-step-pill ${step === 'S' ? 'active' : step === 'C' ? 'done' : ''}`}>
          S • Giải toán
        </div>
        <div className={`spark-step-pill ${step === 'C' ? 'active' : ''}`}>C • Kiểm tra</div>
      </div>

      {/* Story Card */}
      <div className="spark-story-box">
        <span className="spark-story-emoji">{prob.emoji}</span>
        <p>{prob.storyVi}</p>
      </div>

      {/* STEP U: UNDERSTAND */}
      {step === 'U' && (
        <div className="udsc-step-box">
          <h4>🔎 {prob.uQuestionVi}</h4>
          <div className="udsc-choices-stack">
            {prob.uOptions.map((opt, oi) => (
              <button
                key={oi}
                id={`udsc-u-opt-${oi}`}
                type="button"
                className="sp-opt-btn"
                onClick={() => {
                  if (oi === prob.uCorrectIndex) {
                    playCorrect(soundEnabled);
                    setWrongMsg('');
                    setStep('D');
                  } else {
                    playWrong(soundEnabled);
                    setWrongMsg('Đọc kỹ lại câu chuyện ở khung trên một chút nhé con!');
                  }
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP D: DECIDE STRATEGY */}
      {step === 'D' && (
        <div className="udsc-step-box">
          <h4>🧭 {prob.dQuestionVi}</h4>
          <div className="udsc-choices-stack">
            {prob.dOptions.map((opt, oi) => (
              <button
                key={oi}
                id={`udsc-d-opt-${oi}`}
                type="button"
                className="sp-opt-btn"
                onClick={() => {
                  if (oi === prob.dCorrectIndex) {
                    playCorrect(soundEnabled);
                    setWrongMsg('');
                    setStep('S');
                  } else {
                    playWrong(soundEnabled);
                    setWrongMsg('Thử suy nghĩ lại từ khóa chính trong đề xem nên chọn chiến lược nào nhé!');
                  }
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP S: SOLVE */}
      {step === 'S' && (
        <div className="udsc-step-box">
          <div className="udsc-visual-hint">💡 Sơ đồ gợi ý: {prob.dVisualHintVi}</div>
          <h4>✏️ {prob.sPromptVi}</h4>

          {isAge5 ? (
            <div className="cpa-keypad-10">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <button
                  key={num}
                  id={`udsc-s-num-${num}`}
                  type="button"
                  className="cpa-num-btn"
                  onClick={() => {
                    if (num === prob.sAnswer) {
                      playCorrect(soundEnabled);
                      setWrongMsg('');
                      setStep('C');
                    } else {
                      playWrong(soundEnabled);
                      setWrongMsg(`Thử tính lại nhé! ${prob.sStepGuideVi}`);
                    }
                  }}
                >
                  {num}
                </button>
              ))}
            </div>
          ) : (
            <div className="fc-type-input-row">
              <input
                id="udsc-s-input"
                type="number"
                className="fc-type-input"
                placeholder={`Nhập số (${prob.sUnitVi || 'kết quả'})...`}
                value={solveInput}
                onChange={(e) => {
                  setSolveInput(e.target.value);
                  setWrongMsg('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && solveInput.trim()) {
                    if (Number(solveInput) === prob.sAnswer) {
                      playCorrect(soundEnabled);
                      setWrongMsg('');
                      setStep('C');
                    } else {
                      playWrong(soundEnabled);
                      setWrongMsg(`Gợi ý từng bước: ${prob.sStepGuideVi}`);
                    }
                  }
                }}
              />
              <button
                id="btn-udsc-s-check"
                type="button"
                className="btn-primary"
                disabled={!solveInput.trim()}
                onClick={() => {
                  if (Number(solveInput) === prob.sAnswer) {
                    playCorrect(soundEnabled);
                    setWrongMsg('');
                    setStep('C');
                  } else {
                    playWrong(soundEnabled);
                    setWrongMsg(`Gợi ý từng bước: ${prob.sStepGuideVi}`);
                  }
                }}
              >
                <Sparkles size={16} /> Chốt đáp án
              </button>
            </div>
          )}
        </div>
      )}

      {/* STEP C: CHECK BACKWARDS */}
      {step === 'C' && (
        <div className="udsc-step-box">
          <div className="tm-feedback correct" style={{ marginBottom: 12 }}>
            <CheckCircle2 size={20} />
            <span>
              Đáp số bước S: <strong>{prob.sAnswer} {prob.sUnitVi}</strong> ({prob.sStepGuideVi})
            </span>
          </div>
          <h4>✅ {prob.cQuestionVi}</h4>

          {!checkDone ? (
            <div className="udsc-choices-stack">
              {prob.cOptions.map((opt, oi) => (
                <button
                  key={oi}
                  id={`udsc-c-opt-${oi}`}
                  type="button"
                  className="sp-opt-btn"
                  onClick={() => {
                    if (oi === prob.cCorrectIndex) {
                      playCorrect(soundEnabled);
                      setWrongMsg('');
                      setCheckDone(true);
                    } else {
                      playWrong(soundEnabled);
                      setWrongMsg('Thử thay ngược kết quả vào câu chuyện xem có khớp không nhé!');
                    }
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className="tm-feedback correct" style={{ marginTop: 10 }}>
                <Sparkles size={20} /> <span>{prob.cPraiseVi}</span>
              </div>
              <div className="tm-action-row">
                <button id="btn-udsc-next" type="button" className="btn-primary" onClick={advanceProblem}>
                  {pIdx + 1 >= problems.length ? 'Hoàn thành Xưởng UDSC 🎉' : 'Bài toán tiếp theo →'}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {wrongMsg && (
        <div className="tm-feedback wrong" style={{ marginTop: 12 }}>
          {wrongMsg}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MODULE 3: SPIRAL STORY ADVENTURE (3 LEVELS × 4-PHASE CLOSED LOOP)
// ============================================================================
export const SpiralStoryModule: React.FC<SparkModuleProps> = ({
  track,
  soundEnabled,
  onFinishModule,
}) => {
  const chapters = useMemo(() => getSpiralChapters(track), [track]);
  const [chapIdx, setChapIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [doneChapters, setDoneChapters] = useState<string[]>([]);
  const [showChapterSummary, setShowChapterSummary] = useState(false);

  const chapter = chapters[chapIdx];
  const curStep = chapter.steps[stepIdx];

  const handleSelectChapter = (i: number) => {
    playClick(soundEnabled);
    setChapIdx(i);
    setStepIdx(0);
    setPicked(null);
    setShowChapterSummary(false);
  };

  const handlePickOption = (oi: number) => {
    if (picked !== null) return;
    setPicked(oi);
    if (oi === curStep.correctIndex) {
      playCorrect(soundEnabled);
    } else {
      playWrong(soundEnabled);
    }
  };

  const handleNextStep = () => {
    playClick(soundEnabled);
    if (stepIdx + 1 >= chapter.steps.length) {
      playFanfare(soundEnabled);
      setDoneChapters((prev) => Array.from(new Set([...prev, chapter.id])));
      setShowChapterSummary(true);
    } else {
      setStepIdx((i) => i + 1);
      setPicked(null);
    }
  };

  return (
    <div className="tm-stage-card">
      {/* 3-Level Spiral Mastery Selector */}
      <div className="spiral-chapters-bar">
        {chapters.map((ch, ci) => {
          const isDone = doneChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              id={`spiral-chap-${ci}`}
              type="button"
              className={`spiral-chap-pill ${chapIdx === ci ? 'active' : ''} ${isDone ? 'done' : ''}`}
              onClick={() => handleSelectChapter(ci)}
            >
              <span>{ch.emoji}</span>
              <div>
                <strong>{ch.levelTag}</strong>
                <small>{isDone ? '✅ Đã mở khóa' : ch.conceptVi}</small>
              </div>
            </button>
          );
        })}
      </div>

      {showChapterSummary ? (
        <div className="spiral-summary-card">
          <div className="fc-big-emoji">{chapter.emoji}</div>
          <h3>🎉 Hoàn thành {chapter.titleVi}!</h3>
          <div className="spiral-takeaway-box">
            <strong>🧠 Bí kíp nhớ lâu (Spark Math):</strong>
            <p>{chapter.takeawayVi}</p>
          </div>
          <div className="tm-action-row">
            {chapIdx + 1 < chapters.length ? (
              <button
                id="btn-spiral-next-chap"
                type="button"
                className="btn-primary"
                onClick={() => handleSelectChapter(chapIdx + 1)}
              >
                Lên Xoắn Ốc Cấp {chapIdx + 2} <ArrowRight size={17} />
              </button>
            ) : (
              <button
                id="btn-spiral-claim"
                type="button"
                className="btn-primary"
                onClick={() =>
                  onFinishModule(
                    12,
                    12,
                    track === 'age6' ? 24 : 30,
                    'Hành Trình Toán Xoắn Ốc 3 Cấp'
                  )
                }
              >
                <Sparkles size={17} /> Nhận Thưởng Chinh Phục 3 Cấp Xoắn Ốc 🎉
              </button>
            )}
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => handleSelectChapter(chapIdx)}
            >
              <RotateCcw size={15} /> Ôn lại chặng này
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="tm-stage-top">
            <span className="tm-pill">
              {chapter.emoji} {chapter.titleVi}
            </span>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => speakText(`${curStep.storyLineVi} ${curStep.questionVi}`, 'vi-VN', true)}
            >
              <Volume2 size={15} /> Nghe đọc
            </button>
          </div>

          {/* 4-Phase Closed Learning Loop Bar */}
          <div className="spark-stepper udsc-4">
            {chapter.steps.map((st, si) => (
              <div
                key={si}
                className={`spark-step-pill ${
                  si === stepIdx ? 'active' : si < stepIdx ? 'done' : ''
                }`}
              >
                {st.phaseLabel}
              </div>
            ))}
          </div>

          <div className="spark-story-box">
            <span className="spark-story-emoji">{curStep.emoji}</span>
            <div>
              <small style={{ fontWeight: 800, opacity: 0.8 }}>{curStep.storyLineVi}</small>
              <p style={{ marginTop: 4 }}>{curStep.questionVi}</p>
            </div>
          </div>

          <div className="udsc-choices-stack">
            {curStep.options.map((opt, oi) => {
              const isRight = oi === curStep.correctIndex;
              const cls =
                picked !== null
                  ? isRight
                    ? 'opt-correct'
                    : picked === oi
                    ? 'opt-wrong'
                    : 'opt-dim'
                  : '';
              return (
                <button
                  key={oi}
                  id={`spiral-opt-${oi}`}
                  type="button"
                  disabled={picked !== null}
                  className={`sp-opt-btn ${cls}`}
                  onClick={() => handlePickOption(oi)}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <>
              <div
                className={`tm-feedback ${picked === curStep.correctIndex ? 'correct' : 'wrong'}`}
                style={{ marginTop: 12 }}
              >
                <Lightbulb size={20} /> <span>{curStep.explanationVi}</span>
              </div>
              <div className="tm-action-row">
                <button id="btn-spiral-next" type="button" className="btn-primary" onClick={handleNextStep}>
                  {stepIdx + 1 >= chapter.steps.length ? 'Xem Bí Kíp Tổng Kết 🏆' : 'Chặng tiếp theo →'}
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};
