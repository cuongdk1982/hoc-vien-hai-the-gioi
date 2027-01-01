import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Heart,
  RotateCcw,
  Sparkles,
  Trophy,
  Unlock,
  Volume2,
} from 'lucide-react';
import {
  ChildProfile,
  CustomQuestionItem,
  QuizPlayMode,
  QuizQuestion,
  SubjectId,
} from '../types';
import {
  SUBJECT_META,
  getChildTotalCorrect,
  getUnlockedCreativeTier,
} from '../data/defaultState';
import {
  buildBilingualMathOverlay,
  buildThreeLayerScaffold,
} from '../data/bilingualMathHelper';
import { getGirlBank, getGirlQuestions, getGirlWeeklyExam } from '../data/questionsGirl';
import { getBoyBank, getBoyQuestions, getBoyWeeklyExam } from '../data/questionsBoy';
import { ClockSvg } from './ClockSvg';
import { ShapeSvg } from './ShapeSvg';
import { TheoryModal } from './TheoryModal';
import {
  playClick,
  playCorrect,
  playFanfare,
  playPop,
  playWrong,
  speakText,
  stopSpeaking,
} from '../utils/sound';

export interface QuizAnswerResult {
  question: QuizQuestion;
  isCorrect: boolean;
}

interface LearningQuizProps {
  child: ChildProfile;
  subject: SubjectId;
  initialPlayMode?: QuizPlayMode;
  specialSession?: 'mistake-review' | 'weekly-exam';
  weaknessTopic?: string;
  customQuestions: CustomQuestionItem[];
  questionCount: number;
  unlockCorrectStep: number;
  lockCreativeByLearning: boolean;
  antiGuessingEnabled: boolean;
  weeklyExamPassPercent: number;
  soundEnabled: boolean;
  onBack: () => void;
  onComplete: (payload: {
    subject: SubjectId;
    specialSession?: 'mistake-review' | 'weekly-exam';
    correct: number;
    total: number;
    earned: number;
    maxCombo: number;
    results: QuizAnswerResult[];
    passedExam?: boolean;
  }) => void;
}

interface MemoryCard {
  uid: string;
  pairId: string;
  kind: 'prompt' | 'answer';
  text: string;
  emoji?: string;
  question: QuizQuestion;
}

const BALLOON_COLORS_PRINCESS = ['#f472b6', '#fb7185', '#f59e0b', '#38bdf8'];
const BALLOON_COLORS_SPACE = ['#0ea5e9', '#10b981', '#f59e0b', '#06b6d4'];

function isAdvancedQuestion(q: QuizQuestion): boolean {
  const tag = (q.sourceTag || '').toLowerCase();
  const pr = q.prompt.toLowerCase();
  return (
    tag.includes('hsg') ||
    tag.includes('timo') ||
    tag.includes('tư duy') ||
    tag.includes('vận dụng') ||
    tag.includes('tìm x') ||
    tag.includes('cân') ||
    tag.includes('biểu thức') ||
    tag.includes('chu vi') ||
    tag.includes('nhân hóa') ||
    pr.length > 72
  );
}

export const LearningQuiz: React.FC<LearningQuizProps> = ({
  child,
  subject,
  initialPlayMode = 'classic',
  specialSession,
  weaknessTopic,
  customQuestions,
  questionCount,
  unlockCorrectStep,
  lockCreativeByLearning,
  antiGuessingEnabled,
  weeklyExamPassPercent,
  soundEnabled,
  onBack,
  onComplete,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const currencyName = isSpace ? 'Kim Cương' : 'Ngôi Sao';
  const totalQuestions = Math.max(5, Math.min(30, questionCount || 20));

  const [playMode, setPlayMode] = useState<QuizPlayMode>(
    specialSession ? 'classic' : initialPlayMode
  );
  const [difficulty, setDifficulty] = useState<'all' | 'basic' | 'advanced'>('all');
  const [showTheory, setShowTheory] = useState(false);
  const [karaokeEnabled, setKaraokeEnabled] = useState<boolean>(child.ageTrack === 'age6');
  const [karaokeWordIdx, setKaraokeWordIdx] = useState<number>(-1);
  const karaokeTimerRef = useRef<number | null>(null);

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
    if (weaknessTopic) {
      const fromMistakes = (child.mistakes || [])
        .filter((m) => (m.question.sourceTag || SUBJECT_META[m.subject].name) === weaknessTopic)
        .map((m) => m.question);
      const bank =
        child.ageTrack === 'age6'
          ? getGirlBank(subject, customQuestions)
          : getBoyBank(subject, customQuestions);
      const matchingBank = bank.filter(
        (q) =>
          (q.sourceTag || SUBJECT_META[q.subject].name) === weaknessTopic &&
          !fromMistakes.some((m) => m.id === q.id)
      );
      const combined = [...fromMistakes, ...matchingBank];
      if (combined.length >= 5) return combined.slice(0, Math.min(12, combined.length));
    }
    if (specialSession === 'mistake-review') {
      const pool = (child.mistakes || []).map((m) => m.question);
      return pool.slice(0, Math.min(15, pool.length));
    }
    if (specialSession === 'weekly-exam') {
      return child.ageTrack === 'age6'
        ? getGirlWeeklyExam(customQuestions)
        : getBoyWeeklyExam(customQuestions);
    }
    const desiredCount = playMode === 'memory' ? 6 : totalQuestions;
    if (difficulty !== 'all') {
      const fullBank =
        child.ageTrack === 'age6'
          ? getGirlBank(subject, customQuestions)
          : getBoyBank(subject, customQuestions);
      const filtered = fullBank.filter((q) =>
        difficulty === 'advanced' ? isAdvancedQuestion(q) : !isAdvancedQuestion(q)
      );
      if (filtered.length >= desiredCount) {
        return [...filtered].sort(() => Math.random() - 0.5).slice(0, desiredCount);
      }
    }
    return child.ageTrack === 'age6'
      ? getGirlQuestions(subject, desiredCount, customQuestions)
      : getBoyQuestions(subject, desiredCount, customQuestions);
    // Lock generated question deck for the current session so background study-time ticks
    // or cloud sync snapshots never reshuffle and replace the question while the child is thinking.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    child.ageTrack,
    difficulty,
    playMode,
    specialSession,
    subject,
    totalQuestions,
    weaknessTopic,
  ]);

  // Classic / Balloon / Racing states
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState<QuizAnswerResult[]>([]);
  const [bilingualTimo, setBilingualTimo] = useState(false);
  const [showThreeLayer, setShowThreeLayer] = useState(false);
  const [confusedChip, setConfusedChip] = useState<'ask' | 'start' | 'rule' | null>(null);

  // Anti-guessing cooldown
  const [cooldownSec, setCooldownSec] = useState(0);

  // Racing mode states (3 lanes: 0, 1, 2)
  const [raceSpeed, setRaceSpeed] = useState<'slow' | 'medium' | 'fast'>('medium');
  const [playerLane, setPlayerLane] = useState(1);
  const [gateY, setGateY] = useState(0); // 0..100%
  const [raceHearts, setRaceHearts] = useState(3);
  const [racePaused, setRacePaused] = useState(false);
  const raceTriggeredRef = useRef(false);

  // Memory mode states
  const memoryCards = useMemo<MemoryCard[]>(() => {
    if (playMode !== 'memory') return [];
    const usable = questions.slice(0, 6);
    const deck: MemoryCard[] = [];
    usable.forEach((q, idx) => {
      const shortPrompt = q.prompt.length > 52 ? `${q.prompt.slice(0, 49)}…` : q.prompt;
      const ans = q.options[q.correctIndex] || '';
      deck.push({
        uid: `p-${idx}`,
        pairId: q.id,
        kind: 'prompt',
        text: shortPrompt,
        emoji: q.visualEmojis?.[0],
        question: q,
      });
      deck.push({
        uid: `a-${idx}`,
        pairId: q.id,
        kind: 'answer',
        text: ans,
        question: q,
      });
    });
    // Deterministic Fisher-Yates shuffle
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }, [playMode, questions]);

  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [memoryMistakes, setMemoryMistakes] = useState(0);
  const [memoryBusy, setMemoryBusy] = useState(false);

  const current = questions[index];

  // Reset state when playMode switches
  const switchPlayMode = (nextMode: QuizPlayMode) => {
    if (specialSession || nextMode === playMode) return;
    playClick(soundEnabled);
    stopSpeaking();
    setPlayMode(nextMode);
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setCombo(0);
    setMaxCombo(0);
    setShowHint(false);
    setFinished(false);
    setResults([]);
    setCooldownSec(0);
    setPlayerLane(1);
    setGateY(0);
    setRaceHearts(3);
    setRacePaused(false);
    raceTriggeredRef.current = false;
    setFlippedUids([]);
    setMatchedPairs([]);
    setMemoryMistakes(0);
    setMemoryBusy(false);
  };

  // Cooldown countdown
  useEffect(() => {
    if (cooldownSec <= 0) return;
    const t = window.setInterval(() => {
      setCooldownSec((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [cooldownSec]);

  const clearKaraoke = () => {
    if (karaokeTimerRef.current !== null) {
      window.clearInterval(karaokeTimerRef.current);
      karaokeTimerRef.current = null;
    }
    setKaraokeWordIdx(-1);
  };

  const triggerKaraokeRead = (promptText: string) => {
    clearKaraoke();
    if (!karaokeEnabled) return;
    const words = promptText.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return;
    let idx = 0;
    setKaraokeWordIdx(0);
    karaokeTimerRef.current = window.setInterval(() => {
      idx += 1;
      if (idx >= words.length) {
        if (karaokeTimerRef.current !== null) {
          window.clearInterval(karaokeTimerRef.current);
          karaokeTimerRef.current = null;
        }
        setKaraokeWordIdx(words.length - 1);
      } else {
        setKaraokeWordIdx(idx);
      }
    }, 290);
  };

  // Auto-read aloud for 6yo child (and English vocab) + Karaoke highlight
  useEffect(() => {
    clearKaraoke();
    if (!current || finished || playMode === 'memory') return;
    if (child.ageTrack === 'age6') {
      if (current.englishSpeech) {
        speakText(current.englishSpeech, 'en-US', soundEnabled);
        triggerKaraokeRead(current.prompt);
      } else {
        speakText(current.speechText || current.prompt, 'vi-VN', soundEnabled);
        triggerKaraokeRead(current.prompt);
      }
    }
    return () => {
      clearKaraoke();
      stopSpeaking();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id, finished, child.ageTrack, soundEnabled, playMode, karaokeEnabled]);

  // Build 3-lane options for Racing mode (always includes the correct option + 2 distractors)
  const raceLaneOptions = useMemo(() => {
    if (!current || playMode !== 'racing') return [];
    const correctText = current.options[current.correctIndex];
    const wrongOpts = current.options
      .map((text, origIdx) => ({ text, origIdx }))
      .filter((o) => o.origIdx !== current.correctIndex)
      .slice(0, 2);
    const items = [
      { text: correctText, origIdx: current.correctIndex },
      ...wrongOpts,
    ];
    // Rotate position based on index so correct lane varies naturally
    const shift = index % items.length;
    return items.map((_, i) => items[(i + shift) % items.length]);
  }, [current, index, playMode]);

  // Keyboard steering for Racing mode
  useEffect(() => {
    if (playMode !== 'racing' || finished) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setPlayerLane((l) => Math.max(0, l - 1));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setPlayerLane((l) => Math.min(2, l + 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playMode, finished]);

  // Racing animation tick
  useEffect(() => {
    if (playMode !== 'racing' || finished || selected !== null || racePaused || !current) return;
    raceTriggeredRef.current = false;
    const step = raceSpeed === 'slow' ? 1.15 : raceSpeed === 'medium' ? 1.85 : 2.65;
    const timer = window.setInterval(() => {
      setGateY((y) => {
        const next = y + step;
        if (next >= 82 && !raceTriggeredRef.current) {
          raceTriggeredRef.current = true;
          const chosenLane = raceLaneOptions[playerLane] || raceLaneOptions[0];
          if (chosenLane) {
            handleSelect(chosenLane.origIdx);
          }
          return 82;
        }
        return next;
      });
    }, 60);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playMode, finished, selected, racePaused, current, raceSpeed, playerLane, raceLaneOptions]);

  const finishSession = (finalCorrect: number, finalTotal: number, finalResults: QuizAnswerResult[], finalMaxCombo: number) => {
    const isMistakeMode = specialSession === 'mistake-review';
    const isExamMode = specialSession === 'weekly-exam';
    const passPct = finalTotal > 0 ? Math.round((finalCorrect / finalTotal) * 100) : 0;
    const passedExam = isExamMode ? passPct >= weeklyExamPassPercent : undefined;

    let earned = finalCorrect * (isMistakeMode ? 6 : 3) + (finalCorrect === finalTotal ? 10 : 3);
    if (isExamMode && passedExam) {
      earned += 20;
    }

    playFanfare(soundEnabled);
    setFinished(true);
    onComplete({
      subject,
      specialSession,
      correct: finalCorrect,
      total: finalTotal,
      earned,
      maxCombo: finalMaxCombo,
      results: finalResults,
      passedExam,
    });
  };

  const handleSelect = (optIdx: number) => {
    if (selected !== null || !current || cooldownSec > 0) return;
    setSelected(optIdx);
    const isRight = optIdx === current.correctIndex;
    const nextResults = [...results, { question: current, isCorrect: isRight }];
    setResults(nextResults);

    if (isRight) {
      playCorrect(soundEnabled);
      setCorrectCount((c) => c + 1);
      setCombo((cb) => {
        const nextCb = cb + 1;
        setMaxCombo((m) => Math.max(m, nextCb));
        return nextCb;
      });
    } else {
      playWrong(soundEnabled);
      setCombo(0);
      if (playMode === 'racing') {
        setRaceHearts((h) => Math.max(0, h - 1));
      }
      if (antiGuessingEnabled) {
        setCooldownSec(2);
      }
    }
  };

  const handleNext = () => {
    if (cooldownSec > 0) return;
    playClick(soundEnabled);
    const outOfHearts = playMode === 'racing' && raceHearts <= 0;
    if (index + 1 >= questions.length || outOfHearts) {
      finishSession(correctCount, questions.length, results, maxCombo);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setShowHint(false);
      setShowThreeLayer(false);
      setConfusedChip(null);
      setGateY(0);
      raceTriggeredRef.current = false;
    }
  };

  // Memory card click handler
  const handleMemoryCardClick = (card: MemoryCard) => {
    if (memoryBusy || finished) return;
    if (matchedPairs.includes(card.pairId) || flippedUids.includes(card.uid)) return;
    playPop(soundEnabled);
    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemoryBusy(true);
      const first = memoryCards.find((c) => c.uid === nextFlipped[0]);
      const second = memoryCards.find((c) => c.uid === nextFlipped[1]);
      if (first && second && first.pairId === second.pairId && first.kind !== second.kind) {
        setTimeout(() => {
          playCorrect(soundEnabled);
          const nextMatched = [...matchedPairs, first.pairId];
          setMatchedPairs(nextMatched);
          setFlippedUids([]);
          setMemoryBusy(false);
          const nextCorrect = correctCount + 1;
          setCorrectCount(nextCorrect);
          setCombo((cb) => {
            const ncb = cb + 1;
            setMaxCombo((m) => Math.max(m, ncb));
            return ncb;
          });
          const nextResults = [...results, { question: first.question, isCorrect: true }];
          setResults(nextResults);

          if (nextMatched.length >= Math.min(6, questions.length)) {
            setTimeout(() => {
              finishSession(nextCorrect, Math.min(6, questions.length), nextResults, Math.max(maxCombo, combo + 1));
            }, 450);
          }
        }, 420);
      } else {
        setTimeout(() => {
          playWrong(soundEnabled);
          setMemoryMistakes((m) => m + 1);
          setCombo(0);
          setFlippedUids([]);
          setMemoryBusy(false);
        }, 850);
      }
    }
  };

  const handleReadVietnamese = () => {
    if (!current) return;
    speakText(current.speechText || current.prompt, 'vi-VN', soundEnabled);
    triggerKaraokeRead(current.prompt);
  };

  const handleReadEnglish = () => {
    if (!current?.englishSpeech) return;
    speakText(current.englishSpeech, 'en-US', soundEnabled);
  };

  // Empty mistake notebook edge case
  if (specialSession === 'mistake-review' && questions.length === 0) {
    return (
      <div className={`quiz-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
        <div className="quiz-complete-card">
          <div className="complete-trophy">
            <Trophy size={56} />
          </div>
          <h2>🎉 Sổ Tay Lỗi Sai Đã Trống Sạch!</h2>
          <p className="complete-score">
            Tuyệt vời quá! Con không còn câu nào bị sai cần ôn lại nữa đâu!
          </p>
          <button className="btn-primary btn-lg" onClick={onBack}>
            Về Thế Giới Của Con
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    const totalCount = playMode === 'memory' ? Math.min(6, questions.length) : questions.length;
    const isMistakeMode = specialSession === 'mistake-review';
    const isExamMode = specialSession === 'weekly-exam';
    const pct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const passedExam = isExamMode && pct >= weeklyExamPassPercent;
    let earned = correctCount * (isMistakeMode ? 6 : 3) + (correctCount === totalCount ? 10 : 3);
    if (passedExam) earned += 20;
    const perfect = correctCount === totalCount;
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
            {isExamMode
              ? passedExam
                ? '🏆 VƯỢT QUA BÀI KIỂM TRA CUỐI TUẦN!'
                : '💪 Cố lên! Lần sau con sẽ vượt qua!'
              : isMistakeMode
              ? '🧠 Ôn Lỗi Sai Siêu Đỉnh!'
              : perfect
              ? isSpace
                ? 'NHIỆM VỤ HOÀN HẢO!'
                : 'Tuyệt vời quá, Công chúa ơi!'
              : isSpace
              ? 'HOÀN THÀNH NHIỆM VỤ!'
              : 'Con làm giỏi lắm!'}
          </h2>
          <p className="complete-score">
            Con trả lời đúng <strong>{correctCount} / {totalCount}</strong> câu ({pct}%)
            {!specialSession && (
              <>
                {' '}môn <strong>{SUBJECT_META[subject].name}</strong>
              </>
            )}
          </p>
          <div className="reward-burst">
            <Sparkles size={22} />
            <span>
              +{earned} {currencyEmoji} {currencyName}
            </span>
          </div>
          {passedExam && (
            <p className="bonus-note">
              🎟️ Đạt ≥ {weeklyExamPassPercent}%! Tặng thêm +20 {currencyEmoji} và +1 Vé Vòng Quay May Mắn!
            </p>
          )}
          {isMistakeMode && (
            <p className="bonus-note">
              🌟 Thưởng x2 vì tinh thần chữa lỗi! Câu nào đúng 2 lần liên tiếp sẽ tự động xóa khỏi Sổ Tay nhé!
            </p>
          )}
          {!isExamMode && !isMistakeMode && perfect && (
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

  const headerTitle =
    specialSession === 'mistake-review'
      ? '🧠 Ôn Tập Câu Hay Sai (x2 Thưởng)'
      : specialSession === 'weekly-exam'
      ? `🏆 Kiểm Tra Cuối Tuần (Cần ≥ ${weeklyExamPassPercent}%)`
      : `${SUBJECT_META[subject].emoji} ${SUBJECT_META[subject].name}`;

  const progressPct =
    playMode === 'memory'
      ? Math.round((matchedPairs.length / Math.max(1, Math.min(6, questions.length))) * 100)
      : Math.round(((index + (selected !== null ? 1 : 0)) / Math.max(1, questions.length)) * 100);

  const balloonColors = isSpace ? BALLOON_COLORS_SPACE : BALLOON_COLORS_PRINCESS;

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
            <span>{headerTitle}</span>
            <span>
              {playMode === 'memory'
                ? `Đã ghép ${matchedPairs.length}/${Math.min(6, questions.length)} cặp`
                : child.ageTrack === 'age6'
                  ? `Câu ${index + 1}/${questions.length}`
                  : `Câu ${index + 1}/${questions.length} • Đúng ${correctCount}`}
            </span>
          </div>
          {child.ageTrack === 'age6' ? (
            <div className="smiling-stars-bar compact" aria-label="Thanh ngôi sao cười">
              {Array.from({ length: 8 }, (_, si) => {
                const litCount = Math.round((progressPct / 100) * 8);
                return (
                  <span key={si} className={`sm-star ${si < litCount ? 'lit' : ''}`}>
                    {si < litCount ? '🌟' : '⭐'}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          )}
        </div>

        <div className="combo-pill">
          {combo >= 2 ? `🔥 Combo x${combo}` : `${currencyEmoji} ${child.currency}`}
        </div>
      </header>

      {/* Play Mode & Difficulty Selector Bar (for regular subject lessons) */}
      {!specialSession && (
        <div className="quiz-mode-bar">
          <span className="quiz-mode-label">Kiểu chơi:</span>
          <button
            id="mode-classic"
            className={`mode-pill-btn ${playMode === 'classic' ? 'active' : ''}`}
            onClick={() => switchPlayMode('classic')}
          >
            📝 Trắc nghiệm
          </button>
          <button
            id="mode-balloon"
            className={`mode-pill-btn ${playMode === 'balloon' ? 'active' : ''}`}
            onClick={() => switchPlayMode('balloon')}
          >
            {isSpace ? '☄️ Bắn Thiên Thạch' : '🎈 Bắn Bóng Bay'}
          </button>
          <button
            id="mode-racing"
            className={`mode-pill-btn ${playMode === 'racing' ? 'active' : ''}`}
            onClick={() => switchPlayMode('racing')}
          >
            {isSpace ? '🚀 Đua Phi Thuyền' : '🦄 Đua Kỳ Lân'}
          </button>
          <button
            id="mode-memory"
            className={`mode-pill-btn ${playMode === 'memory' ? 'active' : ''}`}
            onClick={() => switchPlayMode('memory')}
          >
            🃏 Lật Thẻ Ghép Đôi
          </button>

          {!weaknessTopic && (
            <div className="difficulty-pills">
              <button
                className={`diff-chip ${difficulty === 'all' ? 'active' : ''}`}
                onClick={() => {
                  playClick(soundEnabled);
                  setDifficulty('all');
                  setIndex(0);
                  setSelected(null);
                }}
              >
                Tổng hợp
              </button>
              <button
                className={`diff-chip ${difficulty === 'basic' ? 'active' : ''}`}
                onClick={() => {
                  playClick(soundEnabled);
                  setDifficulty('basic');
                  setIndex(0);
                  setSelected(null);
                }}
              >
                Cơ bản
              </button>
              <button
                className={`diff-chip ${difficulty === 'advanced' ? 'active' : ''}`}
                onClick={() => {
                  playClick(soundEnabled);
                  setDifficulty('advanced');
                  setIndex(0);
                  setSelected(null);
                }}
              >
                Nâng cao (HSG/TIMO)
              </button>
            </div>
          )}

          {child.ageTrack === 'grade3' && subject === 'math' && (
            <button
              id="btn-toggle-timo-bilingual"
              className={`mode-pill-btn ${bilingualTimo ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setBilingualTimo((b) => !b);
              }}
            >
              🌐 {bilingualTimo ? 'Đang bật Song ngữ TIMO' : 'Song ngữ Anh–Việt (TIMO)'}
            </button>
          )}

          <button
            id="btn-quiz-theory"
            className="btn-theory-pill"
            onClick={() => {
              playClick(soundEnabled);
              setShowTheory(true);
            }}
          >
            <BookOpen size={15} /> Ôn nhanh 1 phút
          </button>
        </div>
      )}

      {showTheory && (
        <TheoryModal
          ageTrack={child.ageTrack}
          theme={child.theme}
          subject={subject}
          onClose={() => setShowTheory(false)}
        />
      )}

      {/* MEMORY CARD MATCHING MODE */}
      {playMode === 'memory' ? (
        <main className="quiz-card">
          <div className="memory-header-row">
            <div>
              <h2>🃏 Lật Thẻ Ghép Đôi — {SUBJECT_META[subject].name}</h2>
              <p className="muted-text" style={{ margin: '4px 0 0' }}>
                Lật 1 thẻ <strong>Câu hỏi (❓)</strong> và 1 thẻ <strong>Đáp án đúng (✨)</strong> tương ứng để ghi điểm!
              </p>
            </div>
            <div className="memory-stats">
              <span>✅ {matchedPairs.length}/{Math.min(6, questions.length)} cặp</span>
              <span>• Lật nhầm: {memoryMistakes}</span>
            </div>
          </div>

          <div className="memory-grid">
            {memoryCards.map((card) => {
              const isMatched = matchedPairs.includes(card.pairId);
              const isFlipped = isMatched || flippedUids.includes(card.uid);
              return (
                <button
                  key={card.uid}
                  className={`memory-card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''} ${card.kind}`}
                  onClick={() => handleMemoryCardClick(card)}
                  disabled={isMatched}
                >
                  {!isFlipped ? (
                    <div className="memory-card-back">
                      <span>{card.kind === 'prompt' ? '❓' : '✨'}</span>
                      <small>{card.kind === 'prompt' ? 'Câu hỏi' : 'Đáp án'}</small>
                    </div>
                  ) : (
                    <div className="memory-card-front">
                      <span className="memory-kind-tag">
                        {card.kind === 'prompt' ? '❓ Hỏi' : '✨ Đáp án'}
                      </span>
                      {card.emoji && <div className="memory-emoji">{card.emoji}</div>}
                      <div className="memory-text">{card.text}</div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </main>
      ) : (
        current && (
          <main className="quiz-card">
            {current.sourceTag && (
              <div className="exam-source-row">
                <span className="exam-source-badge">🏅 Dạng đề: {current.sourceTag}</span>
                {antiGuessingEnabled && (
                  <span className="anti-guess-chip">🛡️ Chống bấm bừa: Đang bật</span>
                )}
              </div>
            )}

            <div className="quiz-prompt-row">
              <h2 className="quiz-prompt">
                {karaokeEnabled && karaokeWordIdx >= 0
                  ? current.prompt
                      .trim()
                      .split(/\s+/)
                      .map((word, wi) => (
                        <span
                          key={wi}
                          className={`karaoke-word ${
                            wi < karaokeWordIdx
                              ? 'spoken'
                              : wi === karaokeWordIdx
                              ? 'active'
                              : 'upcoming'
                          }`}
                        >
                          {word}{' '}
                        </span>
                      ))
                  : current.prompt}
              </h2>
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
                <button
                  id="btn-toggle-karaoke"
                  type="button"
                  className={`mini-chip-btn ${karaokeEnabled ? 'active' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setKaraokeEnabled((v) => {
                      const next = !v;
                      if (!next) clearKaraoke();
                      return next;
                    });
                  }}
                  title="Chữ tự động sáng chạy theo giọng đọc"
                >
                  🎤 {karaokeEnabled ? 'Chữ sáng: BẬT' : 'Chữ sáng: TẮT'}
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

            {bilingualTimo && child.ageTrack === 'grade3' && subject === 'math' && (() => {
              const bi = buildBilingualMathOverlay(current);
              return (
                <div className="timo-bilingual-box">
                  <div className="timo-bi-top">
                    <span>🌐 English (TIMO Bilingual):</span>
                    <button
                      type="button"
                      className="btn-tool"
                      onClick={() => speakText(bi.englishPrompt, 'en-US', true)}
                    >
                      <Volume2 size={14} /> Read aloud
                    </button>
                  </div>
                  <p className="timo-bi-text">{bi.englishPrompt}</p>
                  <div className="timo-terms-row">
                    {bi.matchedTerms.map((t, ti) => (
                      <span key={ti} className="timo-term-chip">
                        <strong>{t.en}</strong> = {t.vi}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })()}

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

            {/* PLAY MODE SPECIFIC ANSWER STAGE */}
            {playMode === 'classic' && (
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
                  const speakOption = () => {
                    const plain = opt.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim();
                    if (!plain) return;
                    const isPureEnglish =
                      subject === 'english' && /^[A-Za-z0-9\s!?.,'-]+$/.test(plain);
                    speakText(plain, isPureEnglish ? 'en-US' : 'vi-VN', true);
                  };
                  return (
                    <div key={optIdx} className="quiz-option-wrap">
                      <button
                        id={`quiz-option-${optIdx}`}
                        className={`quiz-option-btn ${stateClass}`}
                        onClick={() => handleSelect(optIdx)}
                        disabled={selected !== null || cooldownSec > 0}
                      >
                        <span className="option-badge">{letter}</span>
                        <span className="option-text">{opt}</span>
                      </button>
                      {child.ageTrack === 'age6' && (
                        <button
                          type="button"
                          className="opt-speak-btn"
                          onClick={speakOption}
                          title={`Nghe đọc đáp án ${letter}`}
                          aria-label={`Nghe đọc đáp án ${letter}: ${opt}`}
                        >
                          <Volume2 size={18} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {playMode === 'balloon' && (
              <div className={`arcade-sky-stage ${isSpace ? 'sky-space' : 'sky-princess'}`}>
                <div className="arcade-tip">
                  {isSpace
                    ? '☄️ Bấm vào Thiên Thạch mang đáp án ĐÚNG để bắn tia laser!'
                    : '🎈 Chạm vào Quả Bóng Bay mang đáp án ĐÚNG để thả pháo hoa!'}
                </div>
                <div className="balloon-field">
                  {current.options.map((opt, optIdx) => {
                    const isChosen = selected === optIdx;
                    const isCorrect = optIdx === current.correctIndex;
                    const bg = balloonColors[optIdx % balloonColors.length];
                    let cls = '';
                    if (selected !== null) {
                      if (isCorrect) cls = 'balloon-hit-good';
                      else if (isChosen) cls = 'balloon-hit-wrong';
                      else cls = 'balloon-dim';
                    }
                    return (
                      <button
                        key={optIdx}
                        className={`floating-target float-delay-${optIdx} ${cls}`}
                        style={{ '--target-bg': bg } as React.CSSProperties}
                        onClick={() => handleSelect(optIdx)}
                        disabled={selected !== null || cooldownSec > 0}
                      >
                        <span className="target-icon">{isSpace ? '☄️' : '🎈'}</span>
                        <span className="target-text">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {playMode === 'racing' && (
              <div className={`racing-stage ${isSpace ? 'race-space' : 'race-princess'}`}>
                <div className="racing-hud">
                  <div className="racing-hearts">
                    {[0, 1, 2].map((h) => (
                      <Heart
                        key={h}
                        size={18}
                        fill={h < raceHearts ? '#ef4444' : 'none'}
                        color={h < raceHearts ? '#ef4444' : '#94a3b8'}
                      />
                    ))}
                  </div>
                  <div className="racing-speed-group">
                    <span>Tốc độ:</span>
                    {(['slow', 'medium', 'fast'] as const).map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        className={`speed-chip ${raceSpeed === sp ? 'active' : ''}`}
                        onClick={() => setRaceSpeed(sp)}
                      >
                        {sp === 'slow' ? 'Chậm' : sp === 'medium' ? 'Vừa' : 'Nhanh'}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="speed-chip"
                      onClick={() => setRacePaused((p) => !p)}
                    >
                      {racePaused ? '▶ Tiếp' : '⏸ Dừng'}
                    </button>
                  </div>
                </div>

                <div className="racing-track">
                  {[0, 1, 2].map((laneIdx) => {
                    const laneOpt = raceLaneOptions[laneIdx];
                    const isPlayerHere = playerLane === laneIdx;
                    return (
                      <div
                        key={laneIdx}
                        className={`racing-lane ${isPlayerHere ? 'lane-active' : ''}`}
                        onClick={() => setPlayerLane(laneIdx)}
                      >
                        {laneOpt && (
                          <div
                            className={`racing-gate ${
                              selected !== null && laneOpt.origIdx === current.correctIndex
                                ? 'gate-good'
                                : selected === laneOpt.origIdx
                                ? 'gate-wrong'
                                : ''
                            }`}
                            style={{ top: `${Math.min(76, gateY)}%` }}
                          >
                            {laneOpt.text}
                          </div>
                        )}
                        {isPlayerHere && (
                          <div className="racing-player">
                            <span>{isSpace ? '🚀' : '🦄'}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="racing-controls">
                  <button
                    type="button"
                    className="btn-secondary-sm"
                    onClick={() => setPlayerLane((l) => Math.max(0, l - 1))}
                  >
                    ⬅ Sang Trái
                  </button>
                  <button
                    type="button"
                    className="btn-primary-sm"
                    disabled={selected !== null || cooldownSec > 0}
                    onClick={() => {
                      const chosen = raceLaneOptions[playerLane];
                      if (chosen) handleSelect(chosen.origIdx);
                    }}
                  >
                    ⚡ Tăng Tốc Chọn Làn Này!
                  </button>
                  <button
                    type="button"
                    className="btn-secondary-sm"
                    onClick={() => setPlayerLane((l) => Math.min(2, l + 1))}
                  >
                    Sang Phải ➡
                  </button>
                </div>
              </div>
            )}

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
                <div
                  className={`feedback-bar ${
                    selected === current.correctIndex ? 'fb-good' : 'fb-try'
                  }`}
                >
                  <div className="feedback-text">
                    <strong>
                      {selected === current.correctIndex
                        ? `🎉 Chính xác! +${specialSession === 'mistake-review' ? 6 : 3} ${currencyEmoji}`
                        : '💪 Gần đúng rồi, câu này đã lưu vào Sổ Tay Ôn Lại nhé!'}
                    </strong>
                    <p>{current.explanation}</p>

                    {child.ageTrack === 'grade3' && (subject === 'math' || subject === 'logic') && (() => {
                      const sc = buildThreeLayerScaffold(current);
                      return (
                        <div className="imath-coach-wrap">
                          <div className="imath-coach-btns">
                            <button
                              id="btn-coach-3layer"
                              type="button"
                              className={`coach-chip-btn ${showThreeLayer ? 'active' : ''}`}
                              onClick={() => {
                                playClick(soundEnabled);
                                setShowThreeLayer((v) => !v);
                              }}
                            >
                              📋 {showThreeLayer ? 'Ẩn lời giải 3 bước' : 'Xem giải bài 3 tầng (Tóm tắt → Bước giải → Ghi nhớ)'}
                            </button>
                            <button
                              id="btn-coach-confused"
                              type="button"
                              className={`coach-chip-btn owl-btn ${confusedChip ? 'active' : ''}`}
                              onClick={() => {
                                playClick(soundEnabled);
                                setConfusedChip((c) => (c ? null : 'ask'));
                              }}
                            >
                              🦉 Con vẫn chưa hiểu?
                            </button>
                          </div>

                          {showThreeLayer && (
                            <div className="coach-3layer-box">
                              <div><strong>📋 Tóm tắt:</strong> {sc.summary}</div>
                              <div>
                                <strong>✏️ Các bước giải:</strong>
                                <ul className="coach-steps-ul">
                                  {sc.steps.map((s, si) => (
                                    <li key={si}>{s}</li>
                                  ))}
                                </ul>
                              </div>
                              <div className="coach-rule-pill">
                                <strong>📘 Em cần nhớ:</strong> {sc.rememberRule}
                              </div>
                            </div>
                          )}

                          {confusedChip && (
                            <div className="owl-confused-box">
                              <div className="owl-chip-row">
                                <button
                                  type="button"
                                  className={`mini-chip-btn ${confusedChip === 'ask' ? 'active' : ''}`}
                                  onClick={() => setConfusedChip('ask')}
                                >
                                  ❓ Đề bài hỏi gì?
                                </button>
                                <button
                                  type="button"
                                  className={`mini-chip-btn ${confusedChip === 'start' ? 'active' : ''}`}
                                  onClick={() => setConfusedChip('start')}
                                >
                                  🧭 Bắt đầu từ đâu?
                                </button>
                                <button
                                  type="button"
                                  className={`mini-chip-btn ${confusedChip === 'rule' ? 'active' : ''}`}
                                  onClick={() => setConfusedChip('rule')}
                                >
                                  📘 Quy tắc cần nhớ?
                                </button>
                              </div>
                              <p className="owl-answer-text">
                                🦉{' '}
                                {confusedChip === 'ask'
                                  ? `Trọng tâm cần tìm: ${sc.whatIsAsked}`
                                  : confusedChip === 'start'
                                    ? `Bước đầu tiên con cần làm: ${sc.whereToStart}`
                                    : `Bí kíp áp dụng cho mọi bài cùng dạng: ${sc.rememberRule}`}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                  <button
                    id="btn-quiz-next"
                    className="btn-primary"
                    onClick={handleNext}
                    disabled={cooldownSec > 0}
                  >
                    {cooldownSec > 0 ? (
                      <>
                        <RotateCcw size={16} />
                        <span>Nghĩ kỹ ({cooldownSec}s)…</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {index + 1 >= questions.length ? 'Nhận thưởng' : 'Câu tiếp theo'}
                        </span>
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </main>
        )
      )}
    </div>
  );
};
