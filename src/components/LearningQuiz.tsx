import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, HelpCircle, Sparkles, Volume2, Trophy, ArrowRight, Unlock } from 'lucide-react';
import { ChildProfile, QuizQuestion, SubjectId } from '../types';
import {
  SUBJECT_META,
  getChildTotalCorrect,
  getUnlockedCreativeTier,
} from '../data/defaultState';
import { getGirlQuestions } from '../data/questionsGirl';
import { getBoyQuestions } from '../data/questionsBoy';
import { ClockSvg } from './ClockSvg';
import { ShapeSvg } from './ShapeSvg';
import {
  playClick,
  playCorrect,
  playFanfare,
  playWrong,
  speakText,
  stopSpeaking,
} from '../utils/sound';

interface LearningQuizProps {
  child: ChildProfile;
  subject: SubjectId;
  questionCount: number;
  unlockCorrectStep: number;
  lockCreativeByLearning: boolean;
  soundEnabled: boolean;
  onBack: () => void;
  onComplete: (correct: number, total: number, earned: number) => void;
}

export const LearningQuiz: React.FC<LearningQuizProps> = ({
  child,
  subject,
  questionCount,
  unlockCorrectStep,
  lockCreativeByLearning,
  soundEnabled,
  onBack,
  onComplete,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const currencyName = isSpace ? 'Kim Cương' : 'Ngôi Sao';
  const totalQuestions = Math.max(5, Math.min(30, questionCount || 20));

  const tierBefore = useMemo(
    () => getUnlockedCreativeTier(child, unlockCorrectStep, lockCreativeByLearning),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const totalCorrectBefore = useMemo(
    () => getChildTotalCorrect(child),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const questions: QuizQuestion[] = useMemo(() => {
    return child.ageTrack === 'age6'
      ? getGirlQuestions(subject, totalQuestions)
      : getBoyQuestions(subject, totalQuestions);
  }, [child.ageTrack, subject, totalQuestions]);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  // Auto-read aloud in Vietnamese for 6yo child (and English word for English vocab)
  useEffect(() => {
    if (!current || finished) return;
    if (child.ageTrack === 'age6') {
      if (current.englishSpeech) {
        speakText(current.englishSpeech, 'en-US', soundEnabled);
      } else {
        speakText(current.speechText || current.prompt, 'vi-VN', soundEnabled);
      }
    }
    return () => stopSpeaking();
  }, [current, finished, child.ageTrack, soundEnabled]);

  const handleReadVietnamese = () => {
    if (!current) return;
    speakText(current.speechText || current.prompt, 'vi-VN', soundEnabled);
  };

  const handleReadEnglish = () => {
    if (!current?.englishSpeech) return;
    speakText(current.englishSpeech, 'en-US', soundEnabled);
  };

  const handleSelect = (optIdx: number) => {
    if (selected !== null || !current) return;
    setSelected(optIdx);
    const isRight = optIdx === current.correctIndex;
    if (isRight) {
      playCorrect(soundEnabled);
      setCorrectCount((c) => c + 1);
      setCombo((cb) => cb + 1);
    } else {
      playWrong(soundEnabled);
      setCombo(0);
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (index + 1 >= questions.length) {
      const earned = correctCount * 3 + (correctCount === questions.length ? 10 : 3);
      playFanfare(soundEnabled);
      setFinished(true);
      onComplete(correctCount, questions.length, earned);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setShowHint(false);
    }
  };

  if (finished) {
    const earned = correctCount * 3 + (correctCount === questions.length ? 10 : 3);
    const perfect = correctCount === questions.length;
    const totalCorrectAfter = totalCorrectBefore + correctCount;
    const tierAfter = lockCreativeByLearning
      ? Math.min(4, Math.floor(totalCorrectAfter / Math.max(5, unlockCorrectStep)))
      : 4;
    const unlockedNewTier = lockCreativeByLearning && tierAfter > tierBefore;
    const nextTierTarget = (tierAfter + 1) * Math.max(5, unlockCorrectStep);
    const remainingToNext = Math.max(0, nextTierTarget - totalCorrectAfter);

    return (
      <div className={`quiz-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
        <div className="quiz-complete-card">
          <div className="complete-trophy">
            <Trophy size={56} />
          </div>
          <h2>
            {perfect
              ? isSpace
                ? 'NHIỆM VỤ HOÀN HẢO!'
                : 'Tuyệt vời quá, Công chúa ơi!'
              : isSpace
              ? 'HOÀN THÀNH NHIỆM VỤ!'
              : 'Con làm giỏi lắm!'}
          </h2>
          <p className="complete-score">
            Con trả lời đúng <strong>{correctCount} / {questions.length}</strong> câu môn{' '}
            <strong>{SUBJECT_META[subject].name}</strong>
          </p>
          <div className="reward-burst">
            <Sparkles size={22} />
            <span>
              +{earned} {currencyEmoji} {currencyName}
            </span>
          </div>
          {perfect && (
            <p className="bonus-note">Thưởng thêm +10 {currencyEmoji} vì đúng 100% nhé!</p>
          )}

          {lockCreativeByLearning && (
            <div className={`unlock-result-banner ${unlockedNewTier ? 'unlocked-now' : ''}`}>
              {unlockedNewTier ? (
                <>
                  <Unlock size={22} />
                  <span>
                    🎉 CHÚC MỪNG! Con vừa mở khóa <strong>Góc Sáng Tạo Chặng {tierAfter}</strong> (đạt {totalCorrectAfter} câu đúng)!
                  </span>
                </>
              ) : tierAfter < 4 ? (
                <span>
                  🗺️ Tổng câu đúng: <strong>{totalCorrectAfter}</strong> • Trả lời đúng thêm{' '}
                  <strong>{remainingToNext} câu</strong> nữa để mở khóa Góc Sáng Tạo Chặng {tierAfter + 1}!
                </span>
              ) : (
                <span>🏆 Tuyệt đỉnh! Con đã mở khóa toàn bộ 4 chặng Góc Sáng Tạo!</span>
              )}
            </div>
          )}

          <div className="complete-actions">
            <button
              id="btn-quiz-finish-home"
              className="btn-primary btn-lg"
              onClick={() => {
                playClick(soundEnabled);
                onBack();
              }}
            >
              Về Thế Giới Của Con
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!current) return null;

  const progressPct = Math.round(((index + (selected !== null ? 1 : 0)) / questions.length) * 100);

  return (
    <div className={`quiz-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="quiz-topbar">
        <button
          id="btn-quiz-back"
          className="btn-icon-text"
          onClick={() => {
            stopSpeaking();
            playClick(soundEnabled);
            onBack();
          }}
        >
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>

        <div className="quiz-progress-wrap">
          <div className="quiz-progress-label">
            <span>
              {SUBJECT_META[subject].emoji} {SUBJECT_META[subject].name}
            </span>
            <span>
              Câu {index + 1}/{questions.length} • Đúng {correctCount}
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="combo-pill">
          {combo >= 2 ? `🔥 Combo x${combo}` : `${currencyEmoji} ${child.currency}`}
        </div>
      </header>

      <main className="quiz-card">
        {current.sourceTag && (
          <div className="exam-source-row">
            <span className="exam-source-badge">🏅 Dạng đề: {current.sourceTag}</span>
          </div>
        )}
        <div className="quiz-prompt-row">
          <h2 className="quiz-prompt">{current.prompt}</h2>
          <div className="speak-btn-group">
            <button
              id="btn-quiz-speak"
              className="btn-speak"
              onClick={handleReadVietnamese}
              title="Nghe đọc câu hỏi bằng tiếng Việt"
            >
              <Volume2 size={20} />
              <span>Đọc Tiếng Việt</span>
            </button>
            {current.englishSpeech && (
              <button
                id="btn-quiz-speak-en"
                className="btn-speak btn-speak-en"
                onClick={handleReadEnglish}
                title="Nghe phát âm từ tiếng Anh"
              >
                <Volume2 size={20} />
                <span>Nghe Tiếng Anh</span>
              </button>
            )}
          </div>
        </div>

        {/* Visual helpers */}
        {(current.visualEmojis ||
          current.visualGroupA ||
          current.clockTime ||
          current.shapeVisual ||
          current.colorSwatch) && (
          <div className="quiz-visual-stage">
            {current.visualEmojis && (
              <div className="emoji-cluster">
                {current.visualEmojis.map((em, idx) => (
                  <span key={idx} className="cluster-emoji">
                    {em}
                  </span>
                ))}
              </div>
            )}
            {current.visualGroupA && current.visualGroupB && (
              <div className="math-group-stage">
                <div className="math-group-box">
                  {current.visualGroupA.map((em, i) => (
                    <span key={i} className="cluster-emoji">
                      {em}
                    </span>
                  ))}
                </div>
                <span className="math-op-sign">{current.visualOperator || '+'}</span>
                <div className="math-group-box">
                  {current.visualGroupB.map((em, i) => (
                    <span key={i} className="cluster-emoji">
                      {em}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {current.clockTime && (
              <ClockSvg
                hours={current.clockTime.hours}
                minutes={current.clockTime.minutes}
                dark={isSpace}
              />
            )}
            {current.shapeVisual && <ShapeSvg shape={current.shapeVisual} dark={isSpace} />}
            {current.colorSwatch && (
              <div
                className="color-swatch-circle"
                style={{ backgroundColor: current.colorSwatch }}
                aria-label="Màu sắc minh họa"
              />
            )}
          </div>
        )}

        {/* Answer Options */}
        <div className="quiz-options-grid">
          {current.options.map((opt, optIdx) => {
            const isChosen = selected === optIdx;
            const isCorrect = optIdx === current.correctIndex;
            let stateClass = '';
            if (selected !== null) {
              if (isCorrect) stateClass = 'opt-correct';
              else if (isChosen) stateClass = 'opt-wrong';
              else stateClass = 'opt-dim';
            }
            const letter = ['A', 'B', 'C', 'D'][optIdx] || '';
            return (
              <button
                key={optIdx}
                id={`quiz-option-${optIdx}`}
                className={`quiz-option-btn ${stateClass}`}
                onClick={() => handleSelect(optIdx)}
                disabled={selected !== null}
              >
                <span className="option-badge">{letter}</span>
                <span className="option-text">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Hint & Feedback */}
        <div className="quiz-footer">
          {selected === null ? (
            <div className="hint-area">
              {!showHint ? (
                <button
                  id="btn-quiz-hint"
                  className="btn-ghost"
                  onClick={() => {
                    playClick(soundEnabled);
                    setShowHint(true);
                  }}
                >
                  <HelpCircle size={18} />
                  <span>Gợi ý nhỏ</span>
                </button>
              ) : (
                <div className="hint-bubble">💡 {current.hint}</div>
              )}
            </div>
          ) : (
            <div className={`feedback-bar ${selected === current.correctIndex ? 'fb-good' : 'fb-try'}`}>
              <div className="feedback-text">
                <strong>
                  {selected === current.correctIndex
                    ? `🎉 Chính xác! +3 ${currencyEmoji}`
                    : '💪 Gần đúng rồi, cố lên nhé!'}
                </strong>
                <p>{current.explanation}</p>
              </div>
              <button id="btn-quiz-next" className="btn-primary" onClick={handleNext}>
                <span>{index + 1 >= questions.length ? 'Nhận thưởng' : 'Câu tiếp theo'}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
