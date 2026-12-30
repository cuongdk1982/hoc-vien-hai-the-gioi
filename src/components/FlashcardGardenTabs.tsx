import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ChildProfile } from '../types';
import {
  FLASHCARD_DECKS,
  FLASHCARD_ITEMS,
  FlashcardItem,
  getTreeStageForXp,
} from '../data/flashcardData';
import { SIGHT_WORDS_60 } from '../data/englishPhonicsData';
import { BILINGUAL_COMICS } from '../data/englishStudioData';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

function resolveSavedWordToCard(word: string): FlashcardItem {
  const lower = word.toLowerCase();
  const exact = FLASHCARD_ITEMS.find((c) => c.word.toLowerCase() === lower);
  if (exact) return exact;

  const sight = SIGHT_WORDS_60.find((w) => w.word.toLowerCase() === lower);
  if (sight) {
    return {
      id: `saved-sw-${lower}`,
      word: sight.word,
      ipa: 'Sight Word',
      vi: sight.vi,
      emoji: '⚡',
      exampleEn: sight.sentenceEn,
      exampleVi: sight.sentenceVi,
      deckId: 'saved',
      track: 'both',
    };
  }

  for (const comic of BILINGUAL_COMICS) {
    if (comic.wordDict[lower]) {
      return {
        id: `saved-cm-${lower}`,
        word: lower,
        ipa: 'Từ trong truyện',
        vi: comic.wordDict[lower],
        emoji: comic.coverEmoji,
        exampleEn: `Word from "${comic.title}"`,
        exampleVi: `Từ bé lưu trong truyện "${comic.title}"`,
        deckId: 'saved',
        track: 'both',
      };
    }
  }

  return {
    id: `saved-${lower}`,
    word: lower,
    ipa: 'Từ đã lưu',
    vi: 'Từ vựng bé đã lưu',
    emoji: '⭐',
    exampleEn: `Let us practice "${lower}"!`,
    exampleVi: `Cùng ôn từ "${lower}" nhé!`,
    deckId: 'saved',
    track: 'both',
  };
}

// ============================================================================
// GROUP 1: SMART 3D FLASHCARDS (4 MODES + AUDIO AUTO-READ + PERSONAL DECK)
// ============================================================================
export const FlashcardStudioTab: React.FC<{
  child: ChildProfile;
  soundEnabled: boolean;
  onToggleSaveWord: (word: string) => void;
  onEarnVocabXp: (xp: number) => void;
  onAwardLearning: (correct: number, total: number, earned: number, label: string) => void;
}> = ({ child, soundEnabled, onToggleSaveWord, onEarnVocabXp, onAwardLearning }) => {
  const isAge5 = child.ageTrack === 'age6';
  const savedWords = child.savedFlashcards || [];

  const [deckId, setDeckId] = useState<string>(isAge5 ? 'animals' : 'school-g3');
  const [reviewMode, setReviewMode] = useState<'flip' | 'listen-pick' | 'type-en' | 'mix'>('flip');
  const [audioAuto, setAudioAuto] = useState<'on-front' | 'on-flip' | 'manual'>('on-front');

  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredCount, setMasteredCount] = useState(0);

  // Pick & Typing state
  const [pickChoice, setPickChoice] = useState<string | null>(null);
  const [typedText, setTypedText] = useState('');
  const [typeStatus, setTypeStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);

  const deckCards: FlashcardItem[] = useMemo(() => {
    if (deckId === 'saved') {
      return savedWords.length > 0
        ? savedWords.map(resolveSavedWordToCard)
        : FLASHCARD_ITEMS.slice(0, 6);
    }
    return FLASHCARD_ITEMS.filter((c) => c.deckId === deckId);
  }, [deckId, savedWords]);

  const card = deckCards[idx % deckCards.length] || FLASHCARD_ITEMS[0];
  const isSaved = savedWords.some((w) => w.toLowerCase() === card.word.toLowerCase());

  // Determine effective mode when 'mix' is selected
  const effectiveMode: 'flip' | 'listen-pick' | 'type-en' = useMemo(() => {
    if (reviewMode !== 'mix') return reviewMode;
    if (isAge5) return idx % 2 === 0 ? 'flip' : 'listen-pick';
    const cycle: ('flip' | 'listen-pick' | 'type-en')[] = ['flip', 'listen-pick', 'type-en'];
    return cycle[idx % 3];
  }, [reviewMode, idx, isAge5]);

  // Auto-read audio when card changes
  useEffect(() => {
    if (audioAuto === 'on-front' && card) {
      speakText(card.word, 'en-US', soundEnabled, 0.9);
    }
  }, [card?.id, deckId, reviewMode, audioAuto]);

  // 4 choices for listen-pick mode
  const pickOptions = useMemo(() => {
    const others = FLASHCARD_ITEMS.filter((c) => c.word !== card.word);
    const step = (idx + 3) % Math.max(1, others.length - 3);
    const distractors = [others[step], others[(step + 5) % others.length], others[(step + 11) % others.length]];
    const combined = [card, ...distractors];
    // deterministic rotation
    const rot = idx % 4;
    return combined.map((_, i) => combined[(i + rot) % 4]);
  }, [card, idx]);

  const advanceCard = (wasCorrect: boolean) => {
    if (wasCorrect) {
      onEarnVocabXp(5);
      const nextMastered = masteredCount + 1;
      setMasteredCount(nextMastered);
      if (nextMastered % 5 === 0) {
        playFanfare(soundEnabled);
        onAwardLearning(5, 5, 10, 'Ôn thẻ Flashcard Tiếng Anh');
      }
    }
    setFlipped(false);
    setPickChoice(null);
    setTypedText('');
    setTypeStatus('idle');
    setShowHint(false);
    setIdx((i) => (i + 1) % deckCards.length);
  };

  const handleFlipToggle = () => {
    playClick(soundEnabled);
    const nextFlipped = !flipped;
    setFlipped(nextFlipped);
    if (nextFlipped && audioAuto === 'on-flip') {
      speakText(card.exampleEn, 'en-US', soundEnabled, 0.88);
    }
  };

  const handlePickAnswer = (chosenWord: string) => {
    if (pickChoice !== null) return;
    setPickChoice(chosenWord);
    if (chosenWord === card.word) {
      playCorrect(soundEnabled);
      speakText(card.word, 'en-US', soundEnabled, 0.9);
    } else {
      playWrong(soundEnabled);
    }
  };

  const handleCheckTyping = () => {
    const clean = typedText.trim().toLowerCase();
    if (!clean) return;
    if (clean === card.word.toLowerCase()) {
      playCorrect(soundEnabled);
      setTypeStatus('correct');
      speakText(card.word, 'en-US', soundEnabled, 0.9);
    } else {
      playWrong(soundEnabled);
      setTypeStatus('wrong');
    }
  };

  return (
    <main className="lab-main-wrap">
      <div className="tm-stage-card">
        {/* Deck Picker Row */}
        <div className="fc-deck-pills">
          <button
            id="fc-deck-saved"
            type="button"
            className={`mini-chip-btn ${deckId === 'saved' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setDeckId('saved');
              setIdx(0);
              setFlipped(false);
              setPickChoice(null);
              setTypedText('');
              setTypeStatus('idle');
            }}
          >
            ⭐ Bộ Thẻ Của Con ({savedWords.length})
          </button>
          {FLASHCARD_DECKS.map((dk) => (
            <button
              key={dk.id}
              id={`fc-deck-${dk.id}`}
              type="button"
              className={`mini-chip-btn ${deckId === dk.id ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setDeckId(dk.id);
                setIdx(0);
                setFlipped(false);
                setPickChoice(null);
                setTypedText('');
                setTypeStatus('idle');
              }}
            >
              {dk.emoji} {dk.titleVi}
            </button>
          ))}
        </div>

        {/* Mode + Audio Auto-Read Bar */}
        <div className="fc-controls-bar">
          <div className="plab-subswitch">
            <button
              id="fc-mode-flip"
              type="button"
              className={`mini-chip-btn ${reviewMode === 'flip' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setReviewMode('flip');
                setFlipped(false);
              }}
            >
              🃏 Lật thẻ 3D
            </button>
            <button
              id="fc-mode-pick"
              type="button"
              className={`mini-chip-btn ${reviewMode === 'listen-pick' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setReviewMode('listen-pick');
                setPickChoice(null);
              }}
            >
              👂 Nghe &amp; Chọn
            </button>
            <button
              id="fc-mode-type"
              type="button"
              className={`mini-chip-btn ${reviewMode === 'type-en' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setReviewMode('type-en');
                setTypedText('');
                setTypeStatus('idle');
              }}
            >
              ⌨️ Gõ từ {isAge5 ? '(Nâng cao)' : 'Chính tả'}
            </button>
            <button
              id="fc-mode-mix"
              type="button"
              className={`mini-chip-btn ${reviewMode === 'mix' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setReviewMode('mix');
                setFlipped(false);
                setPickChoice(null);
              }}
            >
              🎲 Trộn chế độ
            </button>
          </div>

          <div className="fc-audio-pref">
            <span>🔊 Đọc:</span>
            <select
              id="fc-audio-auto-select"
              value={audioAuto}
              onChange={(e) => setAudioAuto(e.target.value as 'on-front' | 'on-flip' | 'manual')}
            >
              <option value="on-front">Tự đọc khi mở thẻ</option>
              <option value="on-flip">Đọc câu khi lật sau</option>
              <option value="manual">Bấm thủ công</option>
            </select>
          </div>
        </div>

        <div className="tm-stage-top" style={{ marginTop: 8 }}>
          <span className="tm-pill">
            Thẻ {(idx % deckCards.length) + 1}/{deckCards.length} • Đã thuộc phiên này: {masteredCount}
          </span>
          <button
            id="btn-fc-save-word"
            type="button"
            className={`btn-secondary-sm ${isSaved ? 'active-toggle' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              onToggleSaveWord(card.word);
            }}
          >
            {isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}{' '}
            {isSaved ? 'Đã lưu vào Bộ Thẻ' : '⭐ Lưu vào Bộ Thẻ'}
          </button>
        </div>

        {/* MODE 1: 3D FLIP CARD */}
        {effectiveMode === 'flip' && (
          <div className="fc-flip-stage">
            <div
              id="fc-card-3d"
              className={`fc-card-scene ${flipped ? 'is-flipped' : ''}`}
              onClick={handleFlipToggle}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleFlipToggle();
              }}
            >
              <div className="fc-card-inner">
                {/* Front */}
                <div className="fc-face fc-front">
                  <span className="fc-tap-hint">👆 Chạm vào thẻ để lật xem nghĩa!</span>
                  <div className="fc-big-emoji">{card.emoji}</div>
                  <h2 className="fc-word-main">{card.word}</h2>
                  <span className="fc-ipa-tag">{card.ipa}</span>
                  <div
                    className="phonics-audio-row"
                    style={{ justifyContent: 'center', marginTop: 12 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      className="btn-primary-sm"
                      onClick={() => speakText(card.word, 'en-US', true, 0.92)}
                    >
                      <Volume2 size={16} /> Nghe phát âm
                    </button>
                    <button
                      type="button"
                      className="btn-secondary-sm"
                      onClick={() => speakText(card.word, 'en-US', true, 0.65)}
                    >
                      🐢 Chậm 0.7x
                    </button>
                  </div>
                </div>

                {/* Back */}
                <div className="fc-face fc-back">
                  <span className="fc-tap-hint">🔄 Mặt sau • Nghĩa &amp; Câu ví dụ</span>
                  <div className="fc-big-emoji">{card.emoji}</div>
                  <h2 className="fc-vi-main">{card.vi}</h2>
                  <div className="fc-example-box">
                    <strong>🗣️ {card.exampleEn}</strong>
                    <small>🇻🇳 {card.exampleVi}</small>
                  </div>
                  <div
                    className="phonics-audio-row"
                    style={{ justifyContent: 'center', marginTop: 10 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      className="btn-secondary-sm"
                      onClick={() => speakText(card.exampleEn, 'en-US', true, 0.88)}
                    >
                      <Volume2 size={15} /> Nghe câu ví dụ
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="tm-action-row">
              <button
                type="button"
                className="btn-secondary-sm"
                onClick={() => {
                  playClick(soundEnabled);
                  advanceCard(false);
                }}
              >
                <RotateCcw size={15} /> Ôn lại sau →
              </button>
              <button
                id="btn-fc-mastered"
                type="button"
                className="btn-primary"
                onClick={() => {
                  playCorrect(soundEnabled);
                  advanceCard(true);
                }}
              >
                <CheckCircle2 size={18} /> Đã thuộc từ này! (+5 XP 🌳)
              </button>
            </div>
          </div>
        )}

        {/* MODE 2: LISTEN & PICK */}
        {effectiveMode === 'listen-pick' && (
          <div className="fc-quiz-wrap">
            <div className="sb-prompt-card" style={{ justifyContent: 'space-between' }}>
              <div>
                <small>Nghe phát âm và chọn đúng thẻ hình &amp; nghĩa tương ứng:</small>
                <h3>
                  🔊 Từ đang hỏi: <strong>{pickChoice ? card.word : '??? (Bấm loa để nghe)'}</strong>
                </h3>
              </div>
              <div className="phonics-audio-row">
                <button
                  type="button"
                  className="btn-primary-sm"
                  onClick={() => speakText(card.word, 'en-US', true, 0.9)}
                >
                  <Volume2 size={16} /> Nghe từ
                </button>
                <button
                  type="button"
                  className="btn-secondary-sm"
                  onClick={() => speakText(card.word, 'en-US', true, 0.65)}
                >
                  🐢 0.7x
                </button>
              </div>
            </div>

            <div className="fc-pick-grid">
              {pickOptions.map((opt, oi) => {
                const isRight = opt.word === card.word;
                const cls =
                  pickChoice !== null
                    ? isRight
                      ? 'opt-correct'
                      : pickChoice === opt.word
                      ? 'opt-wrong'
                      : 'opt-dim'
                    : '';
                return (
                  <button
                    key={opt.id}
                    id={`fc-pick-opt-${oi}`}
                    type="button"
                    className={`fc-pick-card ${cls}`}
                    disabled={pickChoice !== null}
                    onClick={() => handlePickAnswer(opt.word)}
                  >
                    <span className="fc-pick-emoji">{opt.emoji}</span>
                    <strong>{opt.vi}</strong>
                    <small>{opt.word}</small>
                  </button>
                );
              })}
            </div>

            {pickChoice !== null && (
              <div className="tm-action-row">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => advanceCard(pickChoice === card.word)}
                >
                  Thẻ tiếp theo <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* MODE 3: TYPE ENGLISH SPELLING */}
        {effectiveMode === 'type-en' && (
          <div className="fc-quiz-wrap">
            <div className="fc-type-prompt">
              <span className="fc-big-emoji">{card.emoji}</span>
              <h3>Gõ từ tiếng Anh có nghĩa: "{card.vi}"</h3>
              <div className="phonics-audio-row" style={{ justifyContent: 'center' }}>
                <button
                  type="button"
                  className="btn-secondary-sm"
                  onClick={() => speakText(card.word, 'en-US', true, 0.88)}
                >
                  <Volume2 size={15} /> Nghe phát âm
                </button>
                <button
                  type="button"
                  className="btn-secondary-sm"
                  onClick={() => {
                    playClick(soundEnabled);
                    setShowHint(true);
                  }}
                >
                  💡 Gợi ý chữ đầu
                </button>
              </div>
              {showHint && (
                <div className="fc-hint-pill">
                  Gợi ý: <strong>{card.word[0].toUpperCase()}</strong>
                  {' _ '.repeat(Math.max(0, card.word.length - 1))} ({card.word.length} chữ cái)
                </div>
              )}

              <div className="fc-type-input-row">
                <input
                  id="fc-type-input"
                  type="text"
                  className="fc-type-input"
                  placeholder="Gõ từ tiếng Anh..."
                  value={typedText}
                  disabled={typeStatus === 'correct'}
                  onChange={(e) => {
                    setTypedText(e.target.value);
                    if (typeStatus === 'wrong') setTypeStatus('idle');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && typeStatus !== 'correct') handleCheckTyping();
                  }}
                />
                {typeStatus !== 'correct' ? (
                  <button
                    id="btn-fc-type-check"
                    type="button"
                    className="btn-primary"
                    disabled={!typedText.trim()}
                    onClick={handleCheckTyping}
                  >
                    <Sparkles size={16} /> Kiểm tra
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => advanceCard(true)}
                  >
                    Thẻ tiếp <ArrowRight size={16} />
                  </button>
                )}
              </div>

              {typeStatus === 'wrong' && (
                <div className="tm-feedback wrong" style={{ marginTop: 10 }}>
                  Chưa đúng chính tả rồi! Thử nghe lại hoặc bấm "💡 Gợi ý chữ đầu" nhé!
                </div>
              )}
              {typeStatus === 'correct' && (
                <div className="tm-feedback correct" style={{ marginTop: 10 }}>
                  <CheckCircle2 size={20} /> Chính xác: <strong>{card.word}</strong> ({card.ipa}) — +5 XP cho Cây Tiến Bộ!
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

// ============================================================================
// GROUP 2: 3 VOCABULARY MINI-GAMES + PROGRESS TREE & SEASONAL GARDEN
// ============================================================================
const SEASONS = [
  { id: 'spring', label: '🌸 Mùa Xuân', bg: 'linear-gradient(135deg, #fce7f3, #dcfce7)' },
  { id: 'summer', label: '☀️ Mùa Hạ', bg: 'linear-gradient(135deg, #fef9c3, #bae6fd)' },
  { id: 'autumn', label: '🍂 Mùa Thu', bg: 'linear-gradient(135deg, #ffedd5, #fef3c7)' },
  { id: 'winter', label: '❄️ Mùa Đông', bg: 'linear-gradient(135deg, #e0f2fe, #e0e7ff)' },
] as const;

const BLOOM_FLOWERS = ['🌷', '🌻', '🌸', '🌺', '🌼', '🪷'];

export const VocabGardenGamesTab: React.FC<{
  child: ChildProfile;
  soundEnabled: boolean;
  onEarnVocabXp: (xp: number) => void;
  onAwardLearning: (correct: number, total: number, earned: number, label: string) => void;
}> = ({ child, soundEnabled, onEarnVocabXp, onAwardLearning }) => {
  const isAge5 = child.ageTrack === 'age6';
  const currencyEmoji = child.theme === 'space' ? '💎' : '⭐';
  const mascotEmoji = child.theme === 'space' ? '🐉' : '🦄';

  const [seasonIdx, setSeasonIdx] = useState(0);
  const [activeGame, setActiveGame] = useState<'bubbles' | 'clouds' | 'flower'>('bubbles');
  const [mascotLine, setMascotLine] = useState<string>('');

  const treeInfo = getTreeStageForXp(child.vocabXp || 0);
  const season = SEASONS[seasonIdx];

  const pool = useMemo(
    () =>
      isAge5
        ? FLASHCARD_ITEMS.filter((c) => c.track === 'both' && c.word.length <= 6)
        : FLASHCARD_ITEMS,
    [isAge5]
  );

  // --- GAME 1: POP BUBBLES ---
  const [bubRound, setBubRound] = useState(0);
  const [bubCombo, setBubCombo] = useState(0);
  const [bubPoppedId, setBubPoppedId] = useState<string | null>(null);
  const [bubWrongId, setBubWrongId] = useState<string | null>(null);

  const bubTarget = pool[(bubRound * 3 + 1) % pool.length];
  const bubChoices = useMemo(() => {
    const others = pool.filter((c) => c.id !== bubTarget.id);
    const picks = [bubTarget];
    for (let i = 0; i < 5; i++) {
      picks.push(others[(bubRound * 2 + i * 3) % others.length]);
    }
    const rot = (bubRound * 5 + 2) % 6;
    return picks.map((_, i) => picks[(i + rot) % 6]);
  }, [pool, bubTarget, bubRound]);

  const handlePopBubble = (item: FlashcardItem) => {
    if (bubPoppedId) return;
    if (item.id === bubTarget.id) {
      playCorrect(soundEnabled);
      setBubPoppedId(item.id);
      setBubWrongId(null);
      const nextCombo = bubCombo + 1;
      setBubCombo(nextCombo);
      onEarnVocabXp(6);
      setMascotLine(`💥 Bùm! Chuẩn xác "${item.word}" (+6 XP • Combo x${nextCombo})!`);
      speakText(item.word, 'en-US', soundEnabled, 0.92);

      window.setTimeout(() => {
        setBubPoppedId(null);
        const nextR = bubRound + 1;
        setBubRound(nextR);
        if (nextR % 6 === 0) {
          playFanfare(soundEnabled);
          onAwardLearning(6, 6, 12, 'Phá Bong Bóng Từ Vựng');
          setMascotLine(`🎉 Xuất sắc! Bé phá vỡ 6 bong bóng liên tiếp (+12 ${currencyEmoji})!`);
        }
      }, 750);
    } else {
      playWrong(soundEnabled);
      setBubWrongId(item.id);
      setBubCombo(0);
      setMascotLine(`🫧 Ồ, đó là "${item.word}" (${item.vi})! Tìm bóng "${bubTarget.vi}" nhé!`);
    }
  };

  // --- GAME 2: CLOUD PATH (6 steps to castle/rocket) ---
  const [cloudStep, setCloudStep] = useState(0);
  const [cloudSeed, setCloudSeed] = useState(0);
  const [cloudBounceWrong, setCloudBounceWrong] = useState(false);

  const cloudTarget = pool[(cloudStep * 4 + cloudSeed * 3 + 2) % pool.length];
  const cloudDistractor = useMemo(() => {
    const others = pool.filter((c) => c.id !== cloudTarget.id);
    return others[(cloudStep * 5 + cloudSeed + 1) % others.length];
  }, [pool, cloudTarget, cloudStep, cloudSeed]);

  const cloudOptions = useMemo(() => {
    const flip = (cloudStep + cloudSeed) % 2 === 1;
    return flip ? [cloudDistractor, cloudTarget] : [cloudTarget, cloudDistractor];
  }, [cloudTarget, cloudDistractor, cloudStep, cloudSeed]);

  const handleCloudJump = (picked: FlashcardItem) => {
    if (picked.id === cloudTarget.id) {
      playCorrect(soundEnabled);
      setCloudBounceWrong(false);
      onEarnVocabXp(6);
      speakText(picked.word, 'en-US', soundEnabled, 0.92);
      if (cloudStep + 1 >= 6) {
        playFanfare(soundEnabled);
        onAwardLearning(6, 6, 14, 'Vượt Đường Mây Từ Vựng');
        setMascotLine(`☁️🏆 Tuyệt vời! Con đã nhảy qua 6 tầng mây tới đích (+14 ${currencyEmoji})!`);
        setCloudStep(0);
        setCloudSeed((s) => s + 1);
      } else {
        setCloudStep((s) => s + 1);
        setMascotLine(`☁️ Nhảy chuẩn! Còn ${5 - cloudStep} đám mây nữa là tới đích!`);
      }
    } else {
      playWrong(soundEnabled);
      setCloudBounceWrong(true);
      setMascotLine(`💨 Mây "${picked.word}" hơi lung lay rồi! Bấm đám mây còn lại nhé!`);
    }
  };

  // --- GAME 3: BLOOMING WORD GARDEN (Tap flower petals to spell word) ---
  const flowerPool = useMemo(
    () => pool.filter((c) => c.word.length >= 3 && c.word.length <= (isAge5 ? 5 : 7)),
    [pool, isAge5]
  );
  const [flIdx, setFlIdx] = useState(0);
  const [flPickedIndices, setFlPickedIndices] = useState<number[]>([]);
  const [bloomedFlowers, setBloomedFlowers] = useState<string[]>([]);
  const [flWrongShake, setFlWrongShake] = useState(false);

  const flTarget = flowerPool[flIdx % flowerPool.length] || pool[0];
  const flLetters = useMemo(() => {
    const chars = flTarget.word.toUpperCase().split('');
    const items = chars.map((ch, i) => ({ ch, orig: i }));
    const shifted = items.map((_, i) => items[(i + 2) % items.length]);
    if (shifted.every((x, i) => x.orig === i) && shifted.length > 1) {
      [shifted[0], shifted[1]] = [shifted[1], shifted[0]];
    }
    return shifted;
  }, [flTarget]);

  const handleTapPetal = (petalIndex: number) => {
    if (flPickedIndices.includes(petalIndex)) return;
    const nextPos = flPickedIndices.length;
    const expectedChar = flTarget.word[nextPos]?.toUpperCase();
    const tappedChar = flLetters[petalIndex]?.ch;

    if (tappedChar === expectedChar) {
      playClick(soundEnabled);
      setFlWrongShake(false);
      const nextPicked = [...flPickedIndices, petalIndex];
      setFlPickedIndices(nextPicked);

      if (nextPicked.length === flTarget.word.length) {
        playCorrect(soundEnabled);
        onEarnVocabXp(8);
        speakText(flTarget.word, 'en-US', soundEnabled, 0.9);
        const newFlower = BLOOM_FLOWERS[bloomedFlowers.length % BLOOM_FLOWERS.length];
        const nextBloomed = [...bloomedFlowers, newFlower];
        setBloomedFlowers(nextBloomed);
        setMascotLine(`🌸 Hoa nở rộ! Con vừa ghép chuẩn từ "${flTarget.word.toUpperCase()}" (+8 XP)!`);

        if (nextBloomed.length % 4 === 0) {
          playFanfare(soundEnabled);
          onAwardLearning(4, 4, 12, 'Vườn Chữ Nở Hoa');
        }

        window.setTimeout(() => {
          setFlPickedIndices([]);
          setFlIdx((i) => i + 1);
        }, 850);
      }
    } else {
      playWrong(soundEnabled);
      setFlWrongShake(true);
      setMascotLine(`🌼 Chữ tiếp theo phải là "${expectedChar}" nhé con!`);
    }
  };

  return (
    <main className="lab-main-wrap">
      {/* SEASONAL LEARNING GARDEN & PROGRESS TREE HEADER */}
      <div className="vg-garden-banner" style={{ background: season.bg }}>
        <div className="vg-tree-left">
          <div className="vg-tree-orb">
            <span>{treeInfo.current.emoji}</span>
          </div>
          <div>
            <div className="vg-tree-title">
              🌳 <strong>{treeInfo.current.nameVi}</strong> • ⚡ {child.vocabXp || 0} XP Từ Vựng
            </div>
            <div className="vg-xp-bar-track">
              <div className="vg-xp-bar-fill" style={{ width: `${treeInfo.progressPct}%` }} />
            </div>
            <small className="vg-xp-sub">
              {treeInfo.next
                ? `Còn ${Math.max(0, treeInfo.next.minXp - (child.vocabXp || 0))} XP để lớn thành "${treeInfo.next.nameVi}" ${treeInfo.next.emoji}`
                : '🏆 Khu vườn đã đạt cấp tối đa siêu rực rỡ!'}
            </small>
            <div className="vg-mascot-bubble">
              <span>{mascotEmoji}</span> {mascotLine || treeInfo.current.mascotMsg}
            </div>
          </div>
        </div>

        <div className="vg-season-switcher">
          {SEASONS.map((s, si) => (
            <button
              key={s.id}
              type="button"
              className={`vg-season-pill ${seasonIdx === si ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setSeasonIdx(si);
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3 MINI-GAME SELECTOR */}
      <div className="lab-subbar">
        <div className="continent-chips">
          <button
            id="vg-game-bubbles"
            type="button"
            className={`pill-tab ${activeGame === 'bubbles' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setActiveGame('bubbles');
            }}
          >
            🫧 Phá Bong Bóng Từ Vựng
          </button>
          <button
            id="vg-game-clouds"
            type="button"
            className={`pill-tab ${activeGame === 'clouds' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setActiveGame('clouds');
            }}
          >
            ☁️ Vượt Đường Mây
          </button>
          <button
            id="vg-game-flower"
            type="button"
            className={`pill-tab ${activeGame === 'flower' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setActiveGame('flower');
            }}
          >
            🌸 Vườn Chữ Nở Hoa
          </button>
        </div>
      </div>

      {/* GAME 1: POP BUBBLES */}
      {activeGame === 'bubbles' && (
        <div className="tm-stage-card">
          <div className="tm-stage-top">
            <span className="tm-pill">🫧 Vòng {(bubRound % 6) + 1}/6 • 🔥 Combo x{bubCombo}</span>
            <button
              type="button"
              className="btn-primary-sm"
              onClick={() => speakText(bubTarget.word, 'en-US', true, 0.9)}
            >
              <Volume2 size={15} /> Nghe từ cần tìm
            </button>
          </div>

          <div className="vg-target-box">
            <span className="vg-target-emoji">{bubTarget.emoji}</span>
            <div>
              <small>Chạm nổ bong bóng tiếng Anh có nghĩa:</small>
              <h3>"{bubTarget.vi}"</h3>
            </div>
          </div>

          <div className="vg-bubble-arena">
            {bubChoices.map((item, bi) => {
              const popped = bubPoppedId === item.id;
              const wrong = bubWrongId === item.id;
              return (
                <button
                  key={`${item.id}-${bi}`}
                  id={`vg-bubble-${bi}`}
                  type="button"
                  className={`vg-bubble-btn color-${bi % 6} ${popped ? 'popped' : ''} ${wrong ? 'wrong' : ''}`}
                  onClick={() => handlePopBubble(item)}
                >
                  <span>{popped ? '💥' : item.word}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* GAME 2: CLOUD PATH */}
      {activeGame === 'clouds' && (
        <div className="tm-stage-card">
          <div className="tm-stage-top">
            <span className="tm-pill">☁️ Đường Mây: Bậc {cloudStep}/6</span>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => speakText(cloudTarget.word, 'en-US', true, 0.9)}
            >
              <Volume2 size={15} /> Nghe từ trên mây
            </button>
          </div>

          {/* Visual Cloud Progress Trail */}
          <div className="vg-cloud-trail">
            {Array.from({ length: 6 }).map((_, si) => (
              <div
                key={si}
                className={`vg-cloud-node ${si < cloudStep ? 'passed' : si === cloudStep ? 'current' : ''}`}
              >
                {si === cloudStep ? mascotEmoji : si < cloudStep ? '⭐' : '☁️'}
              </div>
            ))}
            <div className="vg-cloud-node goal">🏆</div>
          </div>

          <div className="vg-target-box">
            <span className="vg-target-emoji">{cloudTarget.emoji}</span>
            <div>
              <small>Nhảy lên đám mây ghi đúng tiếng Anh của:</small>
              <h3>"{cloudTarget.vi}"</h3>
            </div>
          </div>

          <div className="vg-cloud-choices">
            {cloudOptions.map((opt, ci) => (
              <button
                key={opt.id}
                id={`vg-cloud-${ci}`}
                type="button"
                className={`vg-cloud-btn ${cloudBounceWrong && opt.id !== cloudTarget.id ? 'wobble' : ''}`}
                onClick={() => handleCloudJump(opt)}
              >
                <span className="vg-cloud-icon">☁️</span>
                <strong>{opt.word}</strong>
                <small>{opt.ipa}</small>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* GAME 3: BLOOMING WORD GARDEN */}
      {activeGame === 'flower' && (
        <div className="tm-stage-card">
          <div className="tm-stage-top">
            <span className="tm-pill">🌸 Hoa đã nở hôm nay: {bloomedFlowers.length} bông</span>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => speakText(flTarget.word, 'en-US', true, 0.88)}
            >
              <Volume2 size={15} /> Nghe gợi ý
            </button>
          </div>

          <div className="vg-target-box">
            <span className="vg-target-emoji">{flTarget.emoji}</span>
            <div>
              <small>Chạm lần lượt các cánh hoa chữ cái để ghép từ tiếng Anh:</small>
              <h3>"{flTarget.vi}"</h3>
            </div>
          </div>

          {/* Spelling Slots */}
          <div className={`vg-spell-slots ${flWrongShake ? 'shake' : ''}`}>
            {flTarget.word.split('').map((_, si) => {
              const pIdx = flPickedIndices[si];
              const letter = pIdx !== undefined ? flLetters[pIdx]?.ch : '';
              return (
                <div key={si} className={`vg-spell-slot ${letter ? 'filled' : ''}`}>
                  {letter || '_'}
                </div>
              );
            })}
          </div>

          {/* Scrambled Petals */}
          <div className="vg-petals-row">
            {flLetters.map((item, pi) => {
              const used = flPickedIndices.includes(pi);
              return (
                <button
                  key={`${flTarget.id}-${pi}`}
                  id={`vg-petal-${pi}`}
                  type="button"
                  disabled={used}
                  className={`vg-petal-btn ${used ? 'used' : ''}`}
                  onClick={() => handleTapPetal(pi)}
                >
                  🌸 <span>{item.ch}</span>
                </button>
              );
            })}
          </div>

          {bloomedFlowers.length > 0 && (
            <div className="vg-bloom-bed">
              <span>🏡 Vườn hoa của bé:</span>
              <div className="vg-bloom-icons">{bloomedFlowers.join(' ')}</div>
            </div>
          )}
        </div>
      )}
    </main>
  );
};
