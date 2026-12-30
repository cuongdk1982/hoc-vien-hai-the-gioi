import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  Headphones,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ChildProfile } from '../types';
import {
  BILINGUAL_COMICS,
  BilingualComic,
  DIALOGUE_REFLEXES,
  IPA_SOUNDS,
  MINIMAL_PAIRS,
} from '../data/englishStudioData';
import { IPA_ARTICULATION_MAP } from '../data/englishExtraData';
import {
  FamilyRoleplayTab,
  PhonicsSightWordsTab,
  SentenceBuilderTab,
} from './EnglishUpgradesTabs';
import { FlashcardStudioTab, VocabGardenGamesTab } from './FlashcardGardenTabs';
import { playClick, playCorrect, playFanfare, playWrong, speakText, stopSpeaking } from '../utils/sound';

interface EnglishStudioProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onAwardLearning: (correct: number, total: number, earned: number, label: string) => void;
  onToggleSaveWord?: (word: string) => void;
  onEarnVocabXp?: (xp: number) => void;
}

export const EnglishStudio: React.FC<EnglishStudioProps> = ({
  child,
  soundEnabled,
  onBack,
  onAwardLearning,
  onToggleSaveWord,
  onEarnVocabXp,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';

  const [tab, setTab] = useState<
    'flashcards' | 'garden' | 'phonics' | 'builder' | 'comics' | 'reflex' | 'ipa' | 'family'
  >('flashcards');

  // Comics state
  const [activeComic, setActiveComic] = useState<BilingualComic | null>(null);
  const [comicPageIdx, setComicPageIdx] = useState(0);
  const [showViSub, setShowViSub] = useState(true);
  const [tappedWord, setTappedWord] = useState<{ word: string; vi: string } | null>(null);
  const [highlightWordIdx, setHighlightWordIdx] = useState<number>(-1);

  // Dialogue Reflex state
  const [dlgIdx, setDlgIdx] = useState(0);
  const [showDlgVi, setShowDlgVi] = useState(true);
  const [dlgPick, setDlgPick] = useState<number | null>(null);
  const [dlgScore, setDlgScore] = useState(0);
  const [dlgDone, setDlgDone] = useState(false);

  // IPA & Minimal Pairs state
  const [ipaSub, setIpaSub] = useState<'chart' | 'pairs'>('chart');
  const [selectedIpa, setSelectedIpa] = useState(IPA_SOUNDS[0]);
  const [pairIdx, setPairIdx] = useState(0);
  const [pairPick, setPairPick] = useState<'target' | 'distractor' | null>(null);
  const [pairScore, setPairScore] = useState(0);
  const [pairStreak, setPairStreak] = useState(0);
  const [pairBestStreak, setPairBestStreak] = useState(0);
  const [pairDone, setPairDone] = useState(false);

  useEffect(() => () => stopSpeaking(), []);

  const openComic = (comic: BilingualComic) => {
    playClick(soundEnabled);
    setActiveComic(comic);
    setComicPageIdx(0);
    setTappedWord(null);
    setHighlightWordIdx(-1);
  };

  const handlePlayComicSentence = () => {
    if (!activeComic) return;
    const page = activeComic.pages[comicPageIdx];
    const words = page.enSentence.split(/\s+/);
    speakText(page.enSentence, 'en-US', soundEnabled);
    setHighlightWordIdx(0);
    words.forEach((_, idx) => {
      window.setTimeout(() => {
        setHighlightWordIdx(idx);
      }, idx * 380);
    });
    window.setTimeout(() => setHighlightWordIdx(-1), words.length * 380 + 500);
  };

  const handleTapComicWord = (rawToken: string) => {
    if (!activeComic) return;
    const clean = rawToken.replace(/[^a-zA-Z']/g, '').toLowerCase();
    if (!clean) return;
    playClick(soundEnabled);
    speakText(clean, 'en-US', soundEnabled);
    const meaning = activeComic.wordDict[clean] || 'Từ tiếng Anh trong câu truyện';
    setTappedWord({ word: clean, vi: meaning });
  };

  const currentDlg = DIALOGUE_REFLEXES[dlgIdx];

  const handleDlgSelect = (optIdx: number) => {
    if (dlgPick !== null || !currentDlg) return;
    setDlgPick(optIdx);
    if (optIdx === currentDlg.correctIndex) {
      playCorrect(soundEnabled);
      setDlgScore((s) => s + 1);
      speakText(currentDlg.optionsEn[optIdx], 'en-US', soundEnabled);
    } else {
      playWrong(soundEnabled);
    }
  };

  const handleNextDlg = () => {
    playClick(soundEnabled);
    if (dlgIdx + 1 >= DIALOGUE_REFLEXES.length) {
      const earned = dlgScore * 3 + 6;
      playFanfare(soundEnabled);
      setDlgDone(true);
      onAwardLearning(dlgScore, DIALOGUE_REFLEXES.length, earned, 'Phản xạ Tiếng Anh');
    } else {
      setDlgIdx((i) => i + 1);
      setDlgPick(null);
    }
  };

  const currentPair = MINIMAL_PAIRS[pairIdx];
  const swapPairOrder = pairIdx % 2 === 1;

  const handlePairAnswer = (isTarget: boolean) => {
    if (pairPick !== null) return;
    setPairPick(isTarget ? 'target' : 'distractor');
    if (isTarget) {
      playCorrect(soundEnabled);
      setPairScore((s) => s + 1);
      setPairStreak((st) => {
        const next = st + 1;
        setPairBestStreak((best) => Math.max(best, next));
        return next;
      });
    } else {
      playWrong(soundEnabled);
      setPairStreak(0);
    }
  };

  const handleNextPair = () => {
    playClick(soundEnabled);
    if (pairIdx + 1 >= MINIMAL_PAIRS.length) {
      const earned = pairScore * 3 + 5;
      playFanfare(soundEnabled);
      setPairDone(true);
      onAwardLearning(pairScore, MINIMAL_PAIRS.length, earned, 'Phân biệt âm IPA');
    } else {
      setPairIdx((i) => i + 1);
      setPairPick(null);
    }
  };

  const selectedIpaMeta = IPA_ARTICULATION_MAP[selectedIpa.symbol];
  const savedFlashcards = child.savedFlashcards || [];

  return (
    <div className={`studio-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="studio-topbar">
        <button
          id="btn-english-studio-back"
          className="btn-icon-text"
          onClick={() => {
            stopSpeaking();
            onBack();
          }}
        >
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2>🗣️ Góc Tiếng Anh Chuẩn (Flashcard, Vườn Từ, Phonics &amp; IPA)</h2>
        <div className="metric-pill highlight-currency">
          <span>{currencyEmoji}</span>
          <strong>{child.currency}</strong>
        </div>
      </header>

      <div className="lab-tabs-bar">
        <button
          id="en-tab-flashcards"
          className={`mode-pill-btn ${tab === 'flashcards' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('flashcards');
          }}
        >
          🃏 Thẻ Lật Flashcard
        </button>
        <button
          id="en-tab-garden"
          className={`mode-pill-btn ${tab === 'garden' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('garden');
          }}
        >
          🌸 Vườn Từ &amp; Game
        </button>
        <button
          id="en-tab-phonics"
          className={`mode-pill-btn ${tab === 'phonics' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('phonics');
          }}
        >
          🔤 Phonics A–Z &amp; Sight Words
        </button>
        <button
          id="en-tab-builder"
          className={`mode-pill-btn ${tab === 'builder' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('builder');
          }}
        >
          🧩 Ghép Câu Chuẩn
        </button>
        <button
          id="en-tab-comics"
          className={`mode-pill-btn ${tab === 'comics' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('comics');
          }}
        >
          <BookOpen size={16} /> 📖 Truyện Chạm-Đọc
        </button>
        <button
          id="en-tab-reflex"
          className={`mode-pill-btn ${tab === 'reflex' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('reflex');
          }}
        >
          <Headphones size={16} /> 🎙️ Phản Xạ
        </button>
        <button
          id="en-tab-ipa"
          className={`mode-pill-btn ${tab === 'ipa' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('ipa');
          }}
        >
          🎧 IPA &amp; Luyện Tai
        </button>
        <button
          id="en-tab-family"
          className={`mode-pill-btn ${tab === 'family' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('family');
          }}
        >
          👨‍👩‍👧‍👦 Học Cùng Con
        </button>
      </div>

      {/* FORUMFLASH GROUP 1: SMART 3D FLASHCARDS */}
      {tab === 'flashcards' && (
        <FlashcardStudioTab
          child={child}
          soundEnabled={soundEnabled}
          onToggleSaveWord={(w) => onToggleSaveWord?.(w)}
          onEarnVocabXp={(xp) => onEarnVocabXp?.(xp)}
          onAwardLearning={onAwardLearning}
        />
      )}

      {/* FORUMFLASH GROUP 2: 3 VOCAB GAMES + PROGRESS TREE */}
      {tab === 'garden' && (
        <VocabGardenGamesTab
          child={child}
          soundEnabled={soundEnabled}
          onEarnVocabXp={(xp) => onEarnVocabXp?.(xp)}
          onAwardLearning={onAwardLearning}
        />
      )}

      {/* NEW TAB A: PHONICS A-Z + CVC SOUND BOXES + 60 SIGHT WORDS */}
      {tab === 'phonics' && (
        <PhonicsSightWordsTab
          child={child}
          soundEnabled={soundEnabled}
          onToggleSaveWord={onToggleSaveWord}
        />
      )}

      {/* NEW TAB B: SENTENCE BUILDER */}
      {tab === 'builder' && (
        <SentenceBuilderTab
          child={child}
          soundEnabled={soundEnabled}
          onAwardLearning={onAwardLearning}
        />
      )}

      {/* NEW TAB C: FAMILY ROLEPLAY (10 MIN/DAY) */}
      {tab === 'family' && <FamilyRoleplayTab soundEnabled={soundEnabled} />}

      {/* TAB 1: TAP-TO-READ BILINGUAL COMICS */}
      {tab === 'comics' && (
        <main className="lab-main-wrap">
          {!activeComic ? (
            <div className="story-cards-grid">
              {BILINGUAL_COMICS.map((comic) => (
                <button
                  key={comic.id}
                  id={`comic-card-${comic.id}`}
                  className="story-book-card"
                  onClick={() => openComic(comic)}
                >
                  <div className="story-cover-circle">
                    <span>{comic.coverEmoji}</span>
                  </div>
                  <div className="story-book-info">
                    <span className="story-tag-chip">
                      {comic.theme === 'princess' ? '👑 5 tuổi • Dễ nghe' : '🚀 Lớp 3 • Giao tiếp'}
                    </span>
                    <h3>{comic.title}</h3>
                    <small>{comic.subtitle} • {comic.pages.length} trang</small>
                  </div>
                  <span className="story-go-pill">Đọc &amp; Chạm →</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="story-reader-card">
              <div className="comic-top-row">
                <button
                  className="btn-tool"
                  onClick={() => {
                    stopSpeaking();
                    setActiveComic(null);
                  }}
                >
                  <ArrowLeft size={15} /> Chọn truyện khác
                </button>
                <strong>
                  {activeComic.coverEmoji} {activeComic.title} ({comicPageIdx + 1}/{activeComic.pages.length})
                </strong>
                <button className="btn-tool" onClick={() => setShowViSub((s) => !s)}>
                  {showViSub ? <EyeOff size={15} /> : <Eye size={15} />}
                  <span>{showViSub ? 'Ẩn dịch Việt' : 'Hiện dịch Việt'}</span>
                </button>
              </div>

              <div
                className="story-scene-stage"
                style={{ background: activeComic.pages[comicPageIdx].bgGradient }}
              >
                <div className="story-scene-emojis">
                  {activeComic.pages[comicPageIdx].sceneEmojis}
                </div>
              </div>

              <div className="comic-tap-instruction">
                👆 Bấm vào <strong>bất kỳ từ tiếng Anh nào</strong> bên dưới để nghe phát âm &amp; xem nghĩa ngay!
              </div>

              <div className="comic-word-line">
                {activeComic.pages[comicPageIdx].enSentence.split(/\s+/).map((tok, i) => (
                  <button
                    key={i}
                    className={`comic-word-chip ${highlightWordIdx === i ? 'word-glow' : ''}`}
                    onClick={() => handleTapComicWord(tok)}
                  >
                    {tok}
                  </button>
                ))}
              </div>

              {tappedWord && (
                <div className="tapped-word-banner">
                  <span>
                    🔊 <strong>{tappedWord.word}</strong> = <span>{tappedWord.vi}</span>
                  </span>
                  {onToggleSaveWord && (
                    <button
                      type="button"
                      className="btn-tool"
                      style={{ marginLeft: 10 }}
                      onClick={() => {
                        playClick(soundEnabled);
                        onToggleSaveWord(tappedWord.word);
                      }}
                    >
                      {savedFlashcards.some(
                        (w) => w.toLowerCase() === tappedWord.word.toLowerCase()
                      )
                        ? '✅ Đã lưu vào Bộ Thẻ'
                        : '⭐ Lưu vào Bộ Thẻ'}
                    </button>
                  )}
                </div>
              )}

              {showViSub && (
                <p className="comic-vi-translation">
                  🇻🇳 {activeComic.pages[comicPageIdx].viSentence}
                </p>
              )}

              <div className="story-controls-bar">
                <button
                  className="btn-secondary-sm"
                  disabled={comicPageIdx === 0}
                  onClick={() => {
                    playClick(soundEnabled);
                    setTappedWord(null);
                    setComicPageIdx((p) => Math.max(0, p - 1));
                  }}
                >
                  <ArrowLeft size={16} /> Trang trước
                </button>

                <button className="btn-speak btn-speak-en" onClick={handlePlayComicSentence}>
                  <Volume2 size={18} /> Nghe đọc cả câu (English)
                </button>

                {comicPageIdx + 1 < activeComic.pages.length ? (
                  <button
                    className="btn-primary-sm"
                    onClick={() => {
                      playClick(soundEnabled);
                      setTappedWord(null);
                      setComicPageIdx((p) => p + 1);
                    }}
                  >
                    Trang sau <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    className="btn-primary-sm"
                    onClick={() => {
                      playFanfare(soundEnabled);
                      onAwardLearning(3, 3, 10, `Đọc truyện ${activeComic.title}`);
                      setActiveComic(null);
                    }}
                  >
                    <Sparkles size={16} /> Hoàn thành (+10 {currencyEmoji})
                  </button>
                )}
              </div>
            </div>
          )}
        </main>
      )}

      {/* TAB 2: DIALOGUE SHADOWING & REFLEX */}
      {tab === 'reflex' && (
        <main className="lab-main-wrap">
          <div className="lab-quiz-card">
            {dlgDone ? (
              <div style={{ textAlign: 'center' }}>
                <h3>🎙️ Xuất sắc! Hoàn thành Phản Xạ Giao Tiếp!</h3>
                <p>
                  Con trả lời tự nhiên <strong>{dlgScore}/{DIALOGUE_REFLEXES.length}</strong> tình huống (+{dlgScore * 3 + 6} {currencyEmoji})!
                </p>
                <button
                  className="btn-primary-sm"
                  onClick={() => {
                    setDlgIdx(0);
                    setDlgPick(null);
                    setDlgScore(0);
                    setDlgDone(false);
                  }}
                >
                  Luyện lại vòng mới
                </button>
              </div>
            ) : (
              currentDlg && (
                <div>
                  <div className="mission-row-top">
                    <span className="exam-source-badge">💬 Chủ đề: {currentDlg.topic}</span>
                    <button className="btn-tool" onClick={() => setShowDlgVi((v) => !v)}>
                      {showDlgVi ? 'Ẩn nghĩa Việt' : 'Xem nghĩa Việt'}
                    </button>
                  </div>

                  <div className="dialogue-bubble-box">
                    <span className="dialogue-speaker">{currentDlg.speakerEmoji}</span>
                    <div className="dialogue-texts">
                      <strong>"{currentDlg.promptEn}"</strong>
                      {showDlgVi && <small>🇻🇳 {currentDlg.promptVi}</small>}
                    </div>
                    <button
                      className="btn-speak btn-speak-en"
                      onClick={() => speakText(currentDlg.promptEn, 'en-US', soundEnabled)}
                    >
                      <Volume2 size={18} /> Nghe hỏi
                    </button>
                  </div>

                  <p style={{ fontWeight: 800, margin: '14px 0 10px' }}>
                    ⚡ Phản xạ nhanh — Con sẽ đáp lại câu nào?
                  </p>

                  <div className="quiz-options-grid">
                    {currentDlg.optionsEn.map((opt, idx) => {
                      const isCorrect = idx === currentDlg.correctIndex;
                      const cls =
                        dlgPick !== null
                          ? isCorrect
                            ? 'opt-correct'
                            : dlgPick === idx
                            ? 'opt-wrong'
                            : 'opt-dim'
                          : '';
                      return (
                        <button
                          key={idx}
                          className={`quiz-option-btn ${cls}`}
                          disabled={dlgPick !== null}
                          onClick={() => handleDlgSelect(idx)}
                        >
                          <span className="option-text">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {dlgPick !== null && (
                    <div className="lab-next-row">
                      <p>
                        🗣️ Đọc theo mẫu: <strong>"{currentDlg.modelReplyEn}"</strong> ({currentDlg.modelReplyVi})
                      </p>
                      <button className="btn-primary-sm" onClick={handleNextDlg}>
                        {dlgIdx + 1 >= DIALOGUE_REFLEXES.length ? 'Nhận thưởng' : 'Tình huống tiếp →'}
                      </button>
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        </main>
      )}

      {/* TAB 3: IPA CHART & MINIMAL PAIRS (ENHANCED ARTICULATION & EAR TRAINING) */}
      {tab === 'ipa' && (
        <main className="lab-main-wrap">
          <div className="lab-subbar">
            <div className="continent-chips">
              <button
                id="ipa-sub-chart"
                className={`pill-tab ${ipaSub === 'chart' ? 'active' : ''}`}
                onClick={() => setIpaSub('chart')}
              >
                🔤 Bảng Âm Chuẩn IPA (12 âm cốt lõi)
              </button>
              <button
                id="ipa-sub-pairs"
                className={`pill-tab ${ipaSub === 'pairs' ? 'active' : ''}`}
                onClick={() => {
                  setIpaSub('pairs');
                  setPairIdx(0);
                  setPairPick(null);
                  setPairScore(0);
                  setPairStreak(0);
                  setPairDone(false);
                }}
              >
                🎧 Luyện Tai Phân Biệt Cặp Âm ({MINIMAL_PAIRS.length} câu)
              </button>
            </div>
          </div>

          {ipaSub === 'chart' ? (
            <div className="ipa-layout">
              <div className="ipa-grid">
                {IPA_SOUNDS.map((card) => (
                  <button
                    key={card.symbol}
                    className={`ipa-tile ${selectedIpa.symbol === card.symbol ? 'active' : ''}`}
                    onClick={() => {
                      playClick(soundEnabled);
                      setSelectedIpa(card);
                      speakText(card.examples[0].word, 'en-US', soundEnabled);
                    }}
                  >
                    <span className="ipa-symbol">{card.symbol}</span>
                    <small>{card.examples[0].word}</small>
                  </button>
                ))}
              </div>

              <aside className="country-detail-card">
                <div className="country-head-row">
                  <span className="ipa-big-badge">{selectedIpa.symbol}</span>
                  <div>
                    <h3>Âm {selectedIpa.symbol}</h3>
                    <small>{selectedIpa.group}</small>
                    {selectedIpaMeta && (
                      <div>
                        <span className="ipa-voiced-pill">🎙️ {selectedIpaMeta.voicedLabel}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="country-fun-fact" style={{ marginBottom: 12 }}>
                  👄 <strong>Mẹo nhanh:</strong> {selectedIpa.tipVi}
                </div>

                {selectedIpaMeta && (
                  <>
                    <div className="ipa-articulation-grid">
                      <div className="ipa-art-card">
                        <strong>👄 Khẩu hình</strong>
                        <span>{selectedIpaMeta.mouthVi}</span>
                      </div>
                      <div className="ipa-art-card">
                        <strong>👅 Vị trí lưỡi</strong>
                        <span>{selectedIpaMeta.tongueVi}</span>
                      </div>
                      <div className="ipa-art-card">
                        <strong>💨 Luồng hơi</strong>
                        <span>{selectedIpaMeta.airflowVi}</span>
                      </div>
                    </div>
                    <div className="ipa-vn-warning">
                      ⚠️ <strong>Lưu ý cho người Việt:</strong> {selectedIpaMeta.vnMistakeVi}
                    </div>
                  </>
                )}

                <div className="ipa-examples-row">
                  {selectedIpa.examples.map((ex) => (
                    <div key={ex.word} className="ipa-example-btn">
                      <span style={{ fontSize: '1.8rem' }}>{ex.emoji}</span>
                      <strong>{ex.word}</strong>
                      <small>{ex.vi}</small>
                      <div className="ipa-example-actions">
                        <button
                          type="button"
                          className="ipa-listen-tag"
                          onClick={() => speakText(ex.word, 'en-US', true, 0.92)}
                        >
                          🔊 Nghe
                        </button>
                        <button
                          type="button"
                          className="ipa-slow-tag"
                          onClick={() => speakText(ex.word, 'en-US', true, 0.65)}
                        >
                          🐢 0.7x
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          ) : (
            <div className="lab-quiz-card">
              {pairDone ? (
                <div style={{ textAlign: 'center' }}>
                  <h3>🎧 Đôi Tai Siêu Thính!</h3>
                  <p>
                    Con phân biệt đúng <strong>{pairScore}/{MINIMAL_PAIRS.length}</strong> cặp âm (+{pairScore * 3 + 5} {currencyEmoji}) • 🔥 Chuỗi kỷ lục: <strong>{pairBestStreak}</strong>!
                  </p>
                  <button
                    className="btn-primary-sm"
                    onClick={() => {
                      setPairIdx(0);
                      setPairPick(null);
                      setPairScore(0);
                      setPairStreak(0);
                      setPairDone(false);
                    }}
                  >
                    Nghe lại vòng mới
                  </button>
                </div>
              ) : (
                currentPair && (
                  <div style={{ textAlign: 'center' }}>
                    <div className="mission-row-top">
                      <strong>
                        Câu {pairIdx + 1}/{MINIMAL_PAIRS.length} • Đúng {pairScore}
                      </strong>
                      <span className="ear-streak-badge">
                        🔥 Chuỗi đúng: {pairStreak} (Kỷ lục: {pairBestStreak})
                      </span>
                    </div>
                    <div className="ear-audio-controls">
                      <button
                        className="btn-primary btn-lg"
                        onClick={() => speakText(currentPair.targetWord, 'en-US', true, 0.92)}
                      >
                        <Volume2 size={22} /> 🔊 Nghe từ tiếng Anh
                      </button>
                      <button
                        id="btn-ear-slow"
                        className="btn-secondary-sm"
                        onClick={() => speakText(currentPair.targetWord, 'en-US', true, 0.65)}
                      >
                        🐢 Nghe chậm (0.7x)
                      </button>
                    </div>

                    <div className="size-compare-grid">
                      {(swapPairOrder
                        ? [
                            { isTarget: false, word: currentPair.distractorWord, vi: currentPair.distractorVi, emoji: currentPair.distractorEmoji },
                            { isTarget: true, word: currentPair.targetWord, vi: currentPair.targetVi, emoji: currentPair.targetEmoji },
                          ]
                        : [
                            { isTarget: true, word: currentPair.targetWord, vi: currentPair.targetVi, emoji: currentPair.targetEmoji },
                            { isTarget: false, word: currentPair.distractorWord, vi: currentPair.distractorVi, emoji: currentPair.distractorEmoji },
                          ]
                      ).map((opt) => {
                        const cls =
                          pairPick !== null
                            ? opt.isTarget
                              ? 'opt-correct'
                              : pairPick === 'distractor'
                              ? 'opt-wrong'
                              : 'opt-dim'
                            : '';
                        return (
                          <button
                            key={opt.word}
                            className={`size-compare-card ${cls}`}
                            disabled={pairPick !== null}
                            onClick={() => handlePairAnswer(opt.isTarget)}
                          >
                            <span className="size-card-emoji">{opt.emoji}</span>
                            <strong style={{ fontSize: '1.35rem' }}>{opt.word}</strong>
                            <small>{opt.vi}</small>
                          </button>
                        );
                      })}
                    </div>

                    {pairPick && (
                      <div className="lab-next-row">
                        <p>💡 {currentPair.soundNote}</p>
                        <button className="btn-primary-sm" onClick={handleNextPair}>
                          {pairIdx + 1 >= MINIMAL_PAIRS.length ? 'Nhận thưởng' : 'Cặp tiếp theo →'}
                        </button>
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          )}
        </main>
      )}
    </div>
  );
};
