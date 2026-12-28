import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { ChildProfile } from '../types';
import { BalanceMode, generateBalanceRound } from '../data/writingData';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

interface CompareBalanceGameProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onComplete: (correct: number, total: number, earned: number) => void;
}

const MODE_LABELS: { id: BalanceMode; label: string; emoji: string }[] = [
  { id: 'quantity', label: 'Nhiều hay Ít (Cân)', emoji: '⚖️' },
  { id: 'height', label: 'Cao hay Thấp', emoji: '🦒' },
  { id: 'size', label: 'To hay Nhỏ', emoji: '🍉' },
  { id: 'length', label: 'Dài hay Ngắn', emoji: '🚆' },
  { id: 'weight', label: 'Nặng hay Nhẹ', emoji: '🐘' },
];

export const CompareBalanceGame: React.FC<CompareBalanceGameProps> = ({
  child,
  soundEnabled,
  onBack,
  onComplete,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';

  const [mode, setMode] = useState<BalanceMode>('quantity');
  const [roundSeed, setRoundSeed] = useState(0);
  const questions = useMemo(() => generateBalanceRound(mode, 8), [mode, roundSeed]);
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState<'left' | 'right' | 'equal' | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[idx];

  const handleSwitchMode = (next: BalanceMode) => {
    playClick(soundEnabled);
    setMode(next);
    setRoundSeed((s) => s + 1);
    setIdx(0);
    setChoice(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const handlePick = (pick: 'left' | 'right' | 'equal') => {
    if (choice !== null || !current) return;
    setChoice(pick);
    if (pick === current.correct) {
      playCorrect(soundEnabled);
      setCorrectCount((c) => c + 1);
    } else {
      playWrong(soundEnabled);
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= questions.length) {
      const earned = correctCount * 3 + (correctCount === questions.length ? 8 : 3);
      playFanfare(soundEnabled);
      setFinished(true);
      onComplete(correctCount, questions.length, earned);
    } else {
      setIdx((i) => i + 1);
      setChoice(null);
    }
  };

  const tiltDeg =
    current && current.mode === 'quantity'
      ? (current.leftCount || 0) > (current.rightCount || 0)
        ? -5
        : (current.rightCount || 0) > (current.leftCount || 0)
        ? 5
        : 0
      : 0;

  if (finished) {
    const earned = correctCount * 3 + (correctCount === questions.length ? 8 : 3);
    return (
      <div className={`quiz-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
        <div className="quiz-complete-card">
          <div className="complete-trophy">
            <Trophy size={56} />
          </div>
          <h2>⚖️ Hoàn Thành Thử Thách So Sánh!</h2>
          <p className="complete-score">
            Con đã trả lời đúng <strong>{correctCount} / {questions.length}</strong> câu!
          </p>
          <div className="reward-burst">
            <Sparkles size={20} /> +{earned} {currencyEmoji}
          </div>
          <div className="complete-actions">
            <button className="btn-primary btn-lg" onClick={onBack}>
              Về Thế Giới Của Con
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`quiz-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="quiz-topbar">
        <button id="btn-balance-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <div className="quiz-progress-wrap">
          <div className="quiz-progress-label">
            <span>⚖️ Cân Thăng Bằng &amp; So Sánh Trực Quan</span>
            <span>
              Câu {idx + 1}/{questions.length} • Đúng {correctCount}
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${Math.round(((idx + (choice ? 1 : 0)) / questions.length) * 100)}%` }}
            />
          </div>
        </div>
        <div className="combo-pill">
          {currencyEmoji} {child.currency}
        </div>
      </header>

      <div className="quiz-mode-bar">
        {MODE_LABELS.map((m) => (
          <button
            key={m.id}
            className={`mode-pill-btn ${mode === m.id ? 'active' : ''}`}
            onClick={() => handleSwitchMode(m.id)}
          >
            {m.emoji} {m.label}
          </button>
        ))}
      </div>

      {current && (
        <main className="quiz-card">
          <div className="quiz-prompt-row">
            <h2 className="quiz-prompt">{current.prompt}</h2>
            <button
              className="btn-speak"
              onClick={() => speakText(current.prompt, 'vi-VN', soundEnabled)}
            >
              <Volume2 size={18} />
              <span>Đọc câu hỏi</span>
            </button>
          </div>

          <div className="balance-stage">
            <div
              className="balance-beam"
              style={{ transform: `rotate(${tiltDeg}deg)` }}
            >
              <button
                className={`balance-pan ${
                  choice !== null && current.correct === 'left'
                    ? 'opt-correct'
                    : choice === 'left'
                    ? 'opt-wrong'
                    : ''
                }`}
                onClick={() => handlePick('left')}
                disabled={choice !== null}
              >
                <div className="pan-items">
                  {current.mode === 'quantity' ? (
                    Array.from({ length: current.leftCount || 1 }).map((_, i) => (
                      <span key={i} className="pan-emoji">
                        {current.leftEmoji}
                      </span>
                    ))
                  ) : (
                    <span
                      className="pan-big-emoji"
                      style={{ transform: `scale(${current.leftScale || 1})` }}
                    >
                      {current.leftEmoji}
                    </span>
                  )}
                </div>
                <strong className="pan-label">
                  {current.mode === 'quantity' ? 'Bên Trái' : current.leftLabel}
                </strong>
              </button>

              <div className="balance-fulcrum">🔺</div>

              <button
                className={`balance-pan ${
                  choice !== null && current.correct === 'right'
                    ? 'opt-correct'
                    : choice === 'right'
                    ? 'opt-wrong'
                    : ''
                }`}
                onClick={() => handlePick('right')}
                disabled={choice !== null}
              >
                <div className="pan-items">
                  {current.mode === 'quantity' ? (
                    Array.from({ length: current.rightCount || 1 }).map((_, i) => (
                      <span key={i} className="pan-emoji">
                        {current.rightEmoji}
                      </span>
                    ))
                  ) : (
                    <span
                      className="pan-big-emoji"
                      style={{ transform: `scale(${current.rightScale || 1})` }}
                    >
                      {current.rightEmoji}
                    </span>
                  )}
                </div>
                <strong className="pan-label">
                  {current.mode === 'quantity' ? 'Bên Phải' : current.rightLabel}
                </strong>
              </button>
            </div>

            {current.mode === 'quantity' && (
              <button
                className={`btn-equal-pill ${
                  choice !== null && current.correct === 'equal'
                    ? 'opt-correct'
                    : choice === 'equal'
                    ? 'opt-wrong'
                    : ''
                }`}
                onClick={() => handlePick('equal')}
                disabled={choice !== null}
              >
                = Hai bên BẰNG NHAU
              </button>
            )}
          </div>

          {choice !== null && (
            <div className={`feedback-bar ${choice === current.correct ? 'fb-good' : 'fb-try'}`}>
              <div className="feedback-text">
                <strong>
                  {choice === current.correct ? `🎉 Chính xác! +3 ${currencyEmoji}` : '💪 Nhìn kỹ lại một chút nhé!'}
                </strong>
                <p>{current.explanation}</p>
              </div>
              <button className="btn-primary" onClick={handleNext}>
                <span>{idx + 1 >= questions.length ? 'Nhận thưởng' : 'Câu tiếp theo'}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </main>
      )}
    </div>
  );
};
