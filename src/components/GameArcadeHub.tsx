import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Keyboard,
  PhoneCall,
  Puzzle,
  RotateCcw,
  Sparkles,
  Trophy,
  Users,
  Volume2,
} from 'lucide-react';
import { ChildProfile, CustomQuestionItem, QuizQuestion, SubjectId } from '../types';
import { getGirlQuestions } from '../data/questionsGirl';
import { getBoyQuestions } from '../data/questionsBoy';
import {
  KEYBOARD_ROWS,
  REBUS_PUZZLES,
  TYPING_PACKS,
  UNSCRAMBLE_WORDS,
  getFingerZone,
} from '../data/arcadeGamesData';
import { StrategyQuizGames } from './StrategyQuizGames';
import { BrainPuzzlesArcade } from './BrainPuzzlesArcade';
import { playClick, playCorrect, playFanfare, playPop, playWrong, speakText } from '../utils/sound';

interface GameArcadeHubProps {
  child: ChildProfile;
  customQuestions: CustomQuestionItem[];
  soundEnabled: boolean;
  onBack: () => void;
  onAwardLearning: (correct: number, total: number, earned: number, label: string) => void;
}

const MILLIONAIRE_PRIZES = [2, 4, 6, 8, 12, 16, 20, 25, 30, 40, 50, 60, 75, 90, 120];

export const GameArcadeHub: React.FC<GameArcadeHubProps> = ({
  child,
  customQuestions,
  soundEnabled,
  onBack,
  onAwardLearning,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';

  const [tab, setTab] = useState<'strategy' | 'brain' | 'millionaire' | 'wordplay' | 'typing'>('strategy');

  // ===== 1. AI LÀ TRIỆU PHÚ NHÍ =====
  const [mSeed, setMSeed] = useState(0);
  const millionaireDeck = useMemo<QuizQuestion[]>(() => {
    const subjects: SubjectId[] = ['math', 'vietnamese', 'english', 'logic', 'lifeskills'];
    const all = subjects.flatMap((s) =>
      child.ageTrack === 'age6'
        ? getGirlQuestions(s, 3, customQuestions)
        : getBoyQuestions(s, 3, customQuestions)
    );
    return all.filter((q) => q.options.length >= 4).slice(0, 15);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [child.ageTrack, mSeed]);

  const [mIdx, setMIdx] = useState(0);
  const [mPick, setMPick] = useState<number | null>(null);
  const [mOver, setMOver] = useState<'won' | 'lost' | 'stopped' | null>(null);
  const [used5050, setUsed5050] = useState(false);
  const [hiddenOpts, setHiddenOpts] = useState<number[]>([]);
  const [usedAudience, setUsedAudience] = useState(false);
  const [audienceChart, setAudienceChart] = useState<number[] | null>(null);
  const [usedBuddy, setUsedBuddy] = useState(false);
  const [buddyHint, setBuddyHint] = useState('');

  const curM = millionaireDeck[mIdx];

  const resetMillionaire = () => {
    playClick(soundEnabled);
    setMSeed((s) => s + 1);
    setMIdx(0);
    setMPick(null);
    setMOver(null);
    setUsed5050(false);
    setHiddenOpts([]);
    setUsedAudience(false);
    setAudienceChart(null);
    setUsedBuddy(false);
    setBuddyHint('');
  };

  const handle5050 = () => {
    if (used5050 || !curM || mPick !== null) return;
    playPop(soundEnabled);
    const wrongs = curM.options
      .map((_, i) => i)
      .filter((i) => i !== curM.correctIndex)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    setHiddenOpts(wrongs);
    setUsed5050(true);
  };

  const handleAudience = () => {
    if (usedAudience || !curM || mPick !== null) return;
    playPop(soundEnabled);
    const pcts = [0, 0, 0, 0];
    const correctPct = 56 + Math.floor(Math.random() * 20);
    let rem = 100 - correctPct;
    pcts[curM.correctIndex] = correctPct;
    const others = [0, 1, 2, 3].filter((i) => i !== curM.correctIndex);
    others.forEach((o, idx) => {
      const part = idx === others.length - 1 ? rem : Math.floor(Math.random() * (rem + 1));
      pcts[o] = part;
      rem -= part;
    });
    setAudienceChart(pcts);
    setUsedAudience(true);
  };

  const handleBuddy = () => {
    if (usedBuddy || !curM || mPick !== null) return;
    playPop(soundEnabled);
    setBuddyHint(`🦉 Trợ lý Cú Mèo mách nhỏ: "${curM.hint}"`);
    setUsedBuddy(true);
  };

  const handleMillionaireAnswer = (optIdx: number) => {
    if (mPick !== null || !curM || mOver) return;
    setMPick(optIdx);
    if (optIdx === curM.correctIndex) {
      playCorrect(soundEnabled);
      if (mIdx + 1 >= millionaireDeck.length) {
        setTimeout(() => {
          playFanfare(soundEnabled);
          setMOver('won');
          onAwardLearning(15, 15, MILLIONAIRE_PRIZES[14], 'Ai Là Triệu Phú Nhí');
        }, 700);
      } else {
        setTimeout(() => {
          setMIdx((i) => i + 1);
          setMPick(null);
          setHiddenOpts([]);
          setAudienceChart(null);
          setBuddyHint('');
        }, 900);
      }
    } else {
      playWrong(soundEnabled);
      setTimeout(() => {
        const safePrize = mIdx >= 10 ? MILLIONAIRE_PRIZES[9] : mIdx >= 5 ? MILLIONAIRE_PRIZES[4] : Math.max(2, mIdx * 2);
        setMOver('lost');
        onAwardLearning(mIdx, mIdx + 1, safePrize, 'Ai Là Triệu Phú Nhí');
      }, 1100);
    }
  };

  // ===== 2. ĐUỔI HÌNH BẮT CHỮ & GHÉP CHỮ =====
  const [wordMode, setWordMode] = useState<'rebus' | 'unscramble'>('rebus');
  const [rebusIdx, setRebusIdx] = useState(0);
  const [rebusPick, setRebusPick] = useState<string | null>(null);
  const [rebusScore, setRebusScore] = useState(0);

  const unscrambleList = useMemo(
    () => UNSCRAMBLE_WORDS.filter((w) => w.track === child.ageTrack),
    [child.ageTrack]
  );
  const [usIdx, setUsIdx] = useState(0);
  const curUs = unscrambleList[usIdx % unscrambleList.length];
  const scrambledLetters = useMemo(() => {
    if (!curUs) return [];
    const arr = curUs.word.split('').map((ch, i) => ({ id: `${curUs.id}-${i}`, ch }));
    // Deterministic scramble that differs from original
    return arr.sort((a, b) => ((a.ch.charCodeAt(0) * 7 + a.id.length) % 13) - ((b.ch.charCodeAt(0) * 5 + b.id.length) % 13));
  }, [curUs]);
  const [chosenTileIds, setChosenTileIds] = useState<string[]>([]);
  const [usStatus, setUsStatus] = useState<'correct' | 'wrong' | null>(null);

  const builtWord = chosenTileIds
    .map((id) => scrambledLetters.find((t) => t.id === id)?.ch || '')
    .join('');

  const handlePickLetterTile = (tileId: string) => {
    if (usStatus === 'correct' || chosenTileIds.includes(tileId) || !curUs) return;
    playPop(soundEnabled);
    const next = [...chosenTileIds, tileId];
    setChosenTileIds(next);
    setUsStatus(null);
    if (next.length === curUs.word.length) {
      const assembled = next.map((id) => scrambledLetters.find((t) => t.id === id)?.ch || '').join('');
      if (assembled === curUs.word) {
        playCorrect(soundEnabled);
        setUsStatus('correct');
        speakText(curUs.word, 'en-US', soundEnabled);
        onAwardLearning(1, 1, 5, 'Ghép chữ Tiếng Anh');
      } else {
        playWrong(soundEnabled);
        setUsStatus('wrong');
      }
    }
  };

  // ===== 3. LUYỆN GÕ 10 NGÓN =====
  const [packIdx, setPackIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [typingErrors, setTypingErrors] = useState(0);
  const [typingStart, setTypingStart] = useState<number | null>(null);
  const [typingDoneMsg, setTypingDoneMsg] = useState('');

  const activePack = TYPING_PACKS[packIdx];
  const targetLine = activePack.lines[lineIdx % activePack.lines.length];
  const nextChar = targetLine[typed.length] || '';
  const fingerInfo = nextChar ? getFingerZone(nextChar) : null;

  const processKeyInput = (ch: string) => {
    if (!targetLine || typed.length >= targetLine.length) return;
    if (!typingStart) setTypingStart(Date.now());
    const expected = targetLine[typed.length];
    if (ch.toLowerCase() === expected.toLowerCase()) {
      playPop(soundEnabled);
      const nextTyped = typed + expected;
      setTyped(nextTyped);
      if (nextTyped.length === targetLine.length) {
        const mins = Math.max(0.05, (Date.now() - (typingStart || Date.now())) / 60000);
        const wpm = Math.round(targetLine.split(' ').length / mins);
        const acc = Math.max(
          50,
          Math.round((targetLine.length / Math.max(1, targetLine.length + typingErrors)) * 100)
        );
        playFanfare(soundEnabled);
        setTypingDoneMsg(`🎉 Tuyệt vời! Tốc độ ${wpm} từ/phút • Chính xác ${acc}% (+6 ${currencyEmoji})`);
        onAwardLearning(2, 2, 6, 'Luyện gõ 10 ngón');
      }
    } else {
      playWrong(soundEnabled);
      setTypingErrors((e) => e + 1);
    }
  };

  useEffect(() => {
    if (tab !== 'typing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        processKeyInput(e.key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, typed, targetLine, typingStart, typingErrors, soundEnabled]);

  const resetTypingLine = (nextLine = lineIdx) => {
    setLineIdx(nextLine);
    setTyped('');
    setTypingErrors(0);
    setTypingStart(null);
    setTypingDoneMsg('');
  };

  return (
    <div className={`studio-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="studio-topbar">
        <button id="btn-arcade-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2>🎮 Trò Chơi Trí Tuệ &amp; Kỹ Năng</h2>
        <div className="metric-pill highlight-currency">
          <span>{currencyEmoji}</span>
          <strong>{child.currency}</strong>
        </div>
      </header>

      <div className="lab-tabs-bar">
        <button
          id="arcade-tab-strategy"
          className={`mode-pill-btn ${tab === 'strategy' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('strategy');
          }}
        >
          🏰 Thủ Thành &amp; {isSpace ? 'Thiên Thạch' : 'Nốt Nhạc'}
        </button>
        <button
          id="arcade-tab-brain"
          className={`mode-pill-btn ${tab === 'brain' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('brain');
          }}
        >
          🧠 Rót Nước • Sudoku • 2048
        </button>
        <button
          id="arcade-tab-millionaire"
          className={`mode-pill-btn ${tab === 'millionaire' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('millionaire');
          }}
        >
          <Trophy size={16} /> 💰 Triệu Phú Nhí
        </button>
        <button
          id="arcade-tab-wordplay"
          className={`mode-pill-btn ${tab === 'wordplay' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('wordplay');
          }}
        >
          <Puzzle size={16} /> 🧩 Đuổi Hình &amp; Ghép Chữ
        </button>
        <button
          id="arcade-tab-typing"
          className={`mode-pill-btn ${tab === 'typing' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('typing');
          }}
        >
          <Keyboard size={16} /> ⌨️ Gõ 10 Ngón
        </button>
      </div>

      {/* NEW GAME: TOWER DEFENSE & METEOR/PIANO QUIZ */}
      {tab === 'strategy' && (
        <main className="lab-main-wrap">
          <StrategyQuizGames
            child={child}
            customQuestions={customQuestions}
            soundEnabled={soundEnabled}
            onAwardLearning={onAwardLearning}
          />
        </main>
      )}

      {/* NEW GAME: BRAIN PUZZLES (WATER SORT, SUDOKU, 2048) */}
      {tab === 'brain' && (
        <main className="lab-main-wrap">
          <BrainPuzzlesArcade
            ageTrack={child.ageTrack}
            isSpace={isSpace}
            soundEnabled={soundEnabled}
            onAwardLearning={onAwardLearning}
          />
        </main>
      )}

      {/* GAME 1: AI LÀ TRIỆU PHÚ NHÍ */}
      {tab === 'millionaire' && (
        <main className="lab-main-wrap">
          {mOver ? (
            <div className="quiz-complete-card" style={{ margin: '0 auto' }}>
              <div className="complete-trophy">
                <Trophy size={56} />
              </div>
              <h2>
                {mOver === 'won'
                  ? '👑 TRIỆU PHÚ NHÍ ĐỈNH CAO!'
                  : `🎉 Con đã vượt qua ${mIdx} câu hỏi Triệu Phú!`}
              </h2>
              <p className="complete-score">
                {mOver === 'won'
                  ? `Xuất sắc! Chinh phục trọn vẹn 15/15 câu nhận +${MILLIONAIRE_PRIZES[14]} ${currencyEmoji}!`
                  : `Con nhận được mốc thưởng an toàn +${
                      mIdx >= 10
                        ? MILLIONAIRE_PRIZES[9]
                        : mIdx >= 5
                        ? MILLIONAIRE_PRIZES[4]
                        : Math.max(2, mIdx * 2)
                    } ${currencyEmoji}!`}
              </p>
              <button className="btn-primary btn-lg" onClick={resetMillionaire}>
                <RotateCcw size={18} /> Chơi ván Triệu Phú mới
              </button>
            </div>
          ) : (
            curM && (
              <div className="millionaire-layout">
                <div className="millionaire-main-card">
                  <div className="lifelines-row">
                    <button
                      id="btn-lifeline-5050"
                      className={`lifeline-btn ${used5050 ? 'used' : ''}`}
                      disabled={used5050 || mPick !== null}
                      onClick={handle5050}
                    >
                      ✂️ 50:50
                    </button>
                    <button
                      id="btn-lifeline-audience"
                      className={`lifeline-btn ${usedAudience ? 'used' : ''}`}
                      disabled={usedAudience || mPick !== null}
                      onClick={handleAudience}
                    >
                      <Users size={15} /> Khán giả
                    </button>
                    <button
                      id="btn-lifeline-buddy"
                      className={`lifeline-btn ${usedBuddy ? 'used' : ''}`}
                      disabled={usedBuddy || mPick !== null}
                      onClick={handleBuddy}
                    >
                      <PhoneCall size={15} /> Trợ lý Cú Mèo
                    </button>
                  </div>

                  <div className="millionaire-q-box">
                    <span className="exam-source-badge">
                      Câu {mIdx + 1}/15 • Thưởng bậc này: {MILLIONAIRE_PRIZES[mIdx]} {currencyEmoji}
                    </span>
                    <h3>{curM.prompt}</h3>
                  </div>

                  {buddyHint && <div className="hint-bubble" style={{ marginBottom: 12 }}>{buddyHint}</div>}

                  {audienceChart && (
                    <div className="audience-poll-box">
                      {['A', 'B', 'C', 'D'].map((ltr, i) => (
                        <div key={ltr} className="poll-col">
                          <span>{audienceChart[i]}%</span>
                          <div className="poll-bar-bg">
                            <div className="poll-bar-fill" style={{ height: `${audienceChart[i]}%` }} />
                          </div>
                          <strong>{ltr}</strong>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="quiz-options-grid">
                    {curM.options.map((opt, optIdx) => {
                      const isHidden = hiddenOpts.includes(optIdx);
                      const isCorrect = optIdx === curM.correctIndex;
                      const cls =
                        mPick !== null
                          ? isCorrect
                            ? 'opt-correct'
                            : mPick === optIdx
                            ? 'opt-wrong'
                            : 'opt-dim'
                          : '';
                      return (
                        <button
                          key={optIdx}
                          className={`quiz-option-btn ${cls}`}
                          disabled={isHidden || mPick !== null}
                          style={isHidden ? { opacity: 0.15, pointerEvents: 'none' } : undefined}
                          onClick={() => handleMillionaireAnswer(optIdx)}
                        >
                          <span className="option-badge">{['A', 'B', 'C', 'D'][optIdx]}</span>
                          <span className="option-text">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <aside className="millionaire-ladder">
                  <h4>🏆 Thang Thưởng</h4>
                  {[...MILLIONAIRE_PRIZES].reverse().map((prize, revIdx) => {
                    const qNum = 15 - revIdx;
                    const isCur = qNum === mIdx + 1;
                    const isDone = qNum <= mIdx;
                    const isSafe = qNum === 5 || qNum === 10 || qNum === 15;
                    return (
                      <div
                        key={qNum}
                        className={`ladder-step ${isCur ? 'current' : ''} ${isDone ? 'done' : ''} ${
                          isSafe ? 'safe' : ''
                        }`}
                      >
                        <span>Câu {qNum}</span>
                        <strong>
                          {prize} {currencyEmoji}
                        </strong>
                      </div>
                    );
                  })}
                </aside>
              </div>
            )
          )}
        </main>
      )}

      {/* GAME 2: ĐUỔI HÌNH BẮT CHỮ & GHÉP CHỮ */}
      {tab === 'wordplay' && (
        <main className="lab-main-wrap">
          <div className="lab-subbar">
            <div className="continent-chips">
              <button
                className={`pill-tab ${wordMode === 'rebus' ? 'active' : ''}`}
                onClick={() => setWordMode('rebus')}
              >
                🖼️ Đuổi Hình Bắt Chữ ({REBUS_PUZZLES.length} câu)
              </button>
              <button
                className={`pill-tab ${wordMode === 'unscramble' ? 'active' : ''}`}
                onClick={() => {
                  setWordMode('unscramble');
                  setChosenTileIds([]);
                  setUsStatus(null);
                }}
              >
                🔤 Ghép Chữ Tiếng Anh ({unscrambleList.length} từ)
              </button>
            </div>
          </div>

          {wordMode === 'rebus' ? (
            <div className="lab-quiz-card">
              {(() => {
                const rb = REBUS_PUZZLES[rebusIdx % REBUS_PUZZLES.length];
                return (
                  <div>
                    <div className="mission-row-top">
                      <span className="exam-source-badge">🖼️ {rb.category}</span>
                      <strong>
                        Câu {(rebusIdx % REBUS_PUZZLES.length) + 1}/{REBUS_PUZZLES.length} • Đúng {rebusScore}
                      </strong>
                    </div>
                    <div className="rebus-emoji-stage">{rb.emojis}</div>
                    <p style={{ textAlign: 'center', fontWeight: 700, opacity: 0.85 }}>
                      💡 Gợi ý: {rb.hint}
                    </p>
                    <div className="quiz-options-grid">
                      {rb.options.map((opt) => {
                        const isRight = opt === rb.answer;
                        const cls = rebusPick
                          ? isRight
                            ? 'opt-correct'
                            : rebusPick === opt
                            ? 'opt-wrong'
                            : 'opt-dim'
                          : '';
                        return (
                          <button
                            key={opt}
                            className={`quiz-option-btn ${cls}`}
                            disabled={rebusPick !== null}
                            onClick={() => {
                              setRebusPick(opt);
                              if (isRight) {
                                playCorrect(soundEnabled);
                                setRebusScore((s) => s + 1);
                                onAwardLearning(1, 1, 4, 'Đuổi hình bắt chữ');
                              } else {
                                playWrong(soundEnabled);
                              }
                            }}
                          >
                            <span className="option-text">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {rebusPick && (
                      <div className="lab-next-row">
                        <strong>
                          {rebusPick === rb.answer
                            ? `🎉 Chuẩn luôn! "${rb.answer}" (+4 ${currencyEmoji})`
                            : `Đáp án đúng là: "${rb.answer}" nhé!`}
                        </strong>
                        <button
                          className="btn-primary-sm"
                          onClick={() => {
                            playClick(soundEnabled);
                            setRebusIdx((i) => (i + 1) % REBUS_PUZZLES.length);
                            setRebusPick(null);
                          }}
                        >
                          Hình tiếp theo →
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          ) : (
            curUs && (
              <div className="lab-quiz-card" style={{ textAlign: 'center' }}>
                <div className="mission-row-top">
                  <span className="exam-source-badge">🔤 Ghép chữ chuẩn chính tả</span>
                  <button
                    className="btn-speak btn-speak-en"
                    onClick={() => speakText(curUs.word, 'en-US', soundEnabled)}
                  >
                    <Volume2 size={16} /> Nghe phát âm
                  </button>
                </div>

                <div className="rebus-emoji-stage">{curUs.emoji}</div>
                <p style={{ fontWeight: 800, marginBottom: 14 }}>{curUs.hint}</p>

                {/* Answer Slots */}
                <div className="unscramble-slots">
                  {curUs.word.split('').map((_, i) => (
                    <div
                      key={i}
                      className={`letter-slot ${usStatus === 'correct' ? 'slot-ok' : usStatus === 'wrong' ? 'slot-bad' : ''}`}
                    >
                      {builtWord[i] || ''}
                    </div>
                  ))}
                </div>

                {/* Scrambled Letter Tiles */}
                <div className="unscramble-bank">
                  {scrambledLetters.map((tile) => {
                    const used = chosenTileIds.includes(tile.id);
                    return (
                      <button
                        key={tile.id}
                        className={`letter-tile-btn ${used ? 'used' : ''}`}
                        disabled={used || usStatus === 'correct'}
                        onClick={() => handlePickLetterTile(tile.id)}
                      >
                        {tile.ch}
                      </button>
                    );
                  })}
                </div>

                <div className="complete-actions" style={{ marginTop: 16 }}>
                  <button
                    className="btn-tool"
                    onClick={() => {
                      playClick(soundEnabled);
                      setChosenTileIds([]);
                      setUsStatus(null);
                    }}
                  >
                    <RotateCcw size={15} /> Xếp lại
                  </button>
                  {usStatus === 'correct' && (
                    <button
                      className="btn-primary-sm"
                      onClick={() => {
                        playClick(soundEnabled);
                        setUsIdx((i) => (i + 1) % unscrambleList.length);
                        setChosenTileIds([]);
                        setUsStatus(null);
                      }}
                    >
                      <Sparkles size={15} /> Chính xác! Từ tiếp theo →
                    </button>
                  )}
                </div>
              </div>
            )
          )}
        </main>
      )}

      {/* GAME 3: LUYỆN GÕ 10 NGÓN VUI NHỘN */}
      {tab === 'typing' && (
        <main className="lab-main-wrap">
          <div className="lab-quiz-card">
            <div className="lab-subbar" style={{ marginBottom: 14 }}>
              <div className="continent-chips">
                {TYPING_PACKS.map((pk, idx) => (
                  <button
                    key={pk.id}
                    className={`pill-tab ${packIdx === idx ? 'active' : ''}`}
                    onClick={() => {
                      playClick(soundEnabled);
                      setPackIdx(idx);
                      resetTypingLine(0);
                    }}
                  >
                    {pk.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="typing-prompt-box">
              {targetLine.split('').map((ch, i) => {
                const cls =
                  i < typed.length
                    ? 'ch-done'
                    : i === typed.length
                    ? 'ch-current'
                    : 'ch-pending';
                return (
                  <span key={i} className={`typing-char ${cls}`}>
                    {ch === ' ' ? '␣' : ch}
                  </span>
                );
              })}
            </div>

            {fingerInfo && !typingDoneMsg && (
              <div className="finger-guide-pill" style={{ borderColor: fingerInfo.color }}>
                <span>👆 Phím tiếp theo: </span>
                <strong style={{ color: fingerInfo.color }}>
                  {nextChar === ' ' ? 'PHÍM CÁCH (Space)' : nextChar.toUpperCase()}
                </strong>
                <span> — Dùng </span>
                <strong>{fingerInfo.label}</strong>
              </div>
            )}

            {typingDoneMsg && (
              <div className="writing-toast" style={{ marginBottom: 14 }}>
                {typingDoneMsg}{' '}
                <button
                  className="btn-primary-sm"
                  style={{ marginLeft: 10 }}
                  onClick={() => resetTypingLine((lineIdx + 1) % activePack.lines.length)}
                >
                  Câu tiếp →
                </button>
              </div>
            )}

            {/* Color-Coded Interactive On-Screen QWERTY Keyboard (works on PC keyboard + iPad touch!) */}
            <div className="virtual-keyboard">
              {KEYBOARD_ROWS.map((row, rIdx) => (
                <div key={rIdx} className="vk-row">
                  {row.map((k) => {
                    const isTarget = nextChar.toLowerCase() === k;
                    const zone = getFingerZone(k);
                    return (
                      <button
                        key={k}
                        type="button"
                        className={`vk-key ${isTarget ? 'vk-target' : ''}`}
                        style={{ '--zone-color': zone.color } as React.CSSProperties}
                        onClick={() => processKeyInput(k)}
                      >
                        {k.toUpperCase()}
                      </button>
                    );
                  })}
                </div>
              ))}
              <div className="vk-row">
                <button
                  type="button"
                  className={`vk-key vk-space ${nextChar === ' ' ? 'vk-target' : ''}`}
                  style={{ '--zone-color': '#64748b' } as React.CSSProperties}
                  onClick={() => processKeyInput(' ')}
                >
                  PHÍM CÁCH (SPACE)
                </button>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};
