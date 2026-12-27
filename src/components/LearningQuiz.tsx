import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, HelpCircle, Sparkles, Volume2, Trophy, ArrowRight } from 'lucide-react';
import { ChildProfile, QuizQuestion, SubjectId } from '../types';
import { SUBJECT_META } from '../data/defaultState';
import { getGirlQuestions } from '../data/questionsGirl';
import { getBoyQuestions } from '../data/questionsBoy';
import { ClockSvg } from './ClockSvg';
import { ShapeSvg } from './ShapeSvg';
import { playClick, playCorrect, playFanfare, playWrong, speakText, stopSpeaking } from '../utils/sound';

interface LearningQuizProps {
  child: ChildProfile;
  subject: SubjectId;
  soundEnabled: boolean;
  onBack: () => void;
  onComplete: (correct: number, total: number, earned: number) => void;
}

export const LearningQuiz: React.FC<LearningQuizProps> = ({
  child,
  subject,
  soundEnabled,
  onBack,
  onComplete,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const currencyName = isSpace ? 'Kim Cương' : 'Ngôi Sao';
  const totalQuestions = 6;

  const questions: QuizQuestion[] = useMemo(() => {
    return child.ageTrack === 'age6'
      ? getGirlQuestions(subject, totalQuestions)
      : getBoyQuestions(subject, totalQuestions);
  }, [child.ageTrack, subject]);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  // Auto-read aloud for 6yo child or English pronunciation
  useEffect(() => {
    if (!current || finished) return;
    if (current.englishSpeech) {
      speakText(current.englishSpeech, 'en-US', soundEnabled);
    } else if (child.ageTrack === 'age6' && current.speechText) {
      speakText(current.speechText, 'vi-VN', soundEnabled);
    }
    return () => stopSpeaking();
  }, [current, finished, child.ageTrack, soundEnabled]);

  const handleReadAloud = () => {
    if (!current) return;
    if (current.englishSpeech) {
      speakText(current.englishSpeech, 'en-US', soundEnabled);
    } else {
      speakText(current.speechText || current.prompt, 'vi-VN', soundEnabled);
    }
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
      const earned = correctCount * 3 + (correctCount === questions.length ? 6 : 2);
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
    const earned = correctCount * 3 + (correctCount === questions.length ? 6 : 2);
    const perfect = correctCount === questions.length;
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
            <p className="bonus-note">Thưởng thêm +6 {currencyEmoji} vì đúng 100% nhé!</p>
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
              Câu {index + 1}/{questions.length}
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
        <div className="quiz-prompt-row">
          <h2 className="quiz-prompt">{current.prompt}</h2>
          <button
            id="btn-quiz-speak"
            className="btn-speak"
            onClick={handleReadAloud}
            title={current.englishSpeech ? 'Nghe phát âm tiếng Anh' : 'Nghe đọc câu hỏi'}
          >
            <Volume2 size={22} />
            <span>{current.englishSpeech ? 'Nghe tiếng Anh' : 'Đọc câu hỏi'}</span>
          </button>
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
