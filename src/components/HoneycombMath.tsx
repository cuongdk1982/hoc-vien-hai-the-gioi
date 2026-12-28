import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Delete, HelpCircle, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { ChildProfile } from '../types';
import { generateHoneycombStage } from '../data/arcadeGamesData';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

interface HoneycombMathProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onComplete: (correct: number, total: number, earned: number) => void;
}

export const HoneycombMath: React.FC<HoneycombMathProps> = ({
  child,
  soundEnabled,
  onBack,
  onComplete,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';

  const [seed, setSeed] = useState(0);
  const puzzles = useMemo(() => generateHoneycombStage(child.ageTrack, seed), [child.ageTrack, seed]);
  const [idx, setIdx] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [statuses, setStatuses] = useState<Record<number, 'correct' | 'wrong'>>({});
  const [checked, setChecked] = useState<'correct' | 'wrong' | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const current = puzzles[idx];
  const correctCount = Object.values(statuses).filter((s) => s === 'correct').length;

  const handleDigit = (d: string) => {
    if (checked !== null) return;
    playClick(soundEnabled);
    if (inputVal.length >= 6) return;
    setInputVal((v) => v + d);
  };

  const handleSubmit = () => {
    if (!inputVal.trim() || checked !== null || !current) return;
    const num = Number(inputVal);
    const isRight = num === current.answer;
    setChecked(isRight ? 'correct' : 'wrong');
    setStatuses((prev) => ({ ...prev, [idx]: isRight ? 'correct' : 'wrong' }));
    if (isRight) {
      playCorrect(soundEnabled);
    } else {
      playWrong(soundEnabled);
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= puzzles.length) {
      const finalCorrect = Object.values(statuses).filter((s) => s === 'correct').length;
      const earned = finalCorrect * 4 + (finalCorrect === puzzles.length ? 12 : 4);
      playFanfare(soundEnabled);
      setFinished(true);
      onComplete(finalCorrect, puzzles.length, earned);
    } else {
      setIdx((i) => i + 1);
      setInputVal('');
      setChecked(null);
      setShowHint(false);
    }
  };

  if (finished) {
    const earned = correctCount * 4 + (correctCount === puzzles.length ? 12 : 4);
    return (
      <div className={`quiz-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
        <div className="quiz-complete-card">
          <div className="complete-trophy">
            <Trophy size={56} />
          </div>
          <h2>🐝 Hoàn Thành Chặng Tổ Ong Tư Duy!</h2>
          <p className="complete-score">
            Con tự tính &amp; điền đúng <strong>{correctCount}/{puzzles.length}</strong> câu (không hề đoán mò A/B/C/D!)
          </p>
          <div className="reward-burst">
            <Sparkles size={20} /> +{earned} {currencyEmoji}
          </div>
          <div className="complete-actions">
            <button
              className="btn-secondary-sm"
              onClick={() => {
                setSeed((s) => s + 1);
                setIdx(0);
                setInputVal('');
                setStatuses({});
                setChecked(null);
                setShowHint(false);
                setFinished(false);
              }}
            >
              Chơi chặng mới
            </button>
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
        <button id="btn-honeycomb-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <div className="quiz-progress-wrap">
          <div className="quiz-progress-label">
            <span>🐝 Tổ Ong Tư Duy (Điền Số Chống Đoán Mò)</span>
            <span>
              Ô {idx + 1}/{puzzles.length} • 🍯 {correctCount} giọt mật
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${Math.round(((idx + (checked ? 1 : 0)) / puzzles.length) * 100)}%` }}
            />
          </div>
        </div>
        <div className="combo-pill">
          🍯 {correctCount}/{puzzles.length}
        </div>
      </header>

      {/* Hexagonal Honeycomb Step Navigator */}
      <div className="honeycomb-nav">
        {puzzles.map((p, i) => {
          const st = statuses[i];
          return (
            <div
              key={p.id}
              className={`hex-cell ${i === idx ? 'current' : ''} ${st || ''}`}
              title={p.topic}
            >
              {st === 'correct' ? '🍯' : st === 'wrong' ? '✕' : i + 1}
            </div>
          );
        })}
      </div>

      {current && (
        <main className="quiz-card">
          <div className="exam-source-row">
            <span className="exam-source-badge">🐝 Chuyên đề: {current.topic}</span>
          </div>

          <div className="quiz-prompt-row">
            <h2 className="quiz-prompt">{current.prompt}</h2>
            <button
              className="btn-speak"
              onClick={() => speakText(current.prompt, 'vi-VN', soundEnabled)}
            >
              <Volume2 size={18} /> Đọc đề
            </button>
          </div>

          {/* Caterpillar sequence visual or badge */}
          {current.sequence ? (
            <div className="caterpillar-row">
              <span className="caterpillar-head">🐛</span>
              {current.sequence.map((val, sIdx) => (
                <div
                  key={sIdx}
                  className={`caterpillar-node ${val === null ? 'missing-node' : ''}`}
                >
                  {val === null ? (inputVal || '?') : val}
                </div>
              ))}
            </div>
          ) : (
            current.visualBadge && (
              <div className="honeycomb-badge-stage">{current.visualBadge}</div>
            )
          )}

          {/* Answer Input Display + Large Kid-Friendly On-Screen Numeric Keypad */}
          <div className="keypad-workspace">
            <div className={`keypad-display ${checked || ''}`}>
              <span>Đáp án của con:</span>
              <strong id="honeycomb-answer-display">{inputVal || '___'}</strong>
            </div>

            <div className="honeycomb-keypad">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((k) => (
                <button
                  key={k}
                  id={`hc-key-${k}`}
                  type="button"
                  className="hc-key-btn"
                  disabled={checked !== null}
                  onClick={() => {
                    if (k === 'C') setInputVal('');
                    else if (k === '⌫') setInputVal((v) => v.slice(0, -1));
                    else handleDigit(k);
                  }}
                >
                  {k === '⌫' ? <Delete size={20} /> : k}
                </button>
              ))}
            </div>

            {checked === null && (
              <div className="keypad-submit-row">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    playClick(soundEnabled);
                    setShowHint(true);
                  }}
                >
                  <HelpCircle size={18} /> Gợi ý
                </button>
                <button
                  id="btn-honeycomb-submit"
                  type="button"
                  className="btn-primary btn-lg"
                  disabled={!inputVal.trim()}
                  onClick={handleSubmit}
                >
                  ✓ Kiểm tra đáp án
                </button>
              </div>
            )}

            {showHint && checked === null && <div className="hint-bubble">💡 {current.hint}</div>}
          </div>

          {checked !== null && (
            <div className={`feedback-bar ${checked === 'correct' ? 'fb-good' : 'fb-try'}`}>
              <div className="feedback-text">
                <strong>
                  {checked === 'correct'
                    ? `🍯 Chính xác tuyệt đối! +4 ${currencyEmoji}`
                    : `💪 Đáp án đúng là ${current.answer} nhé!`}
                </strong>
                <p>{current.solution}</p>
              </div>
              <button id="btn-honeycomb-next" className="btn-primary" onClick={handleNext}>
                <span>{idx + 1 >= puzzles.length ? 'Nhận thưởng' : 'Ô tiếp theo'}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </main>
      )}
    </div>
  );
};
