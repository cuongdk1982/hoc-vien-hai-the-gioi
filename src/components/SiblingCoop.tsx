import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Shield, Sparkles, Swords, Trophy, Volume2 } from 'lucide-react';
import { ChildProfile, CustomQuestionItem, QuizQuestion, SubjectId } from '../types';
import { getGirlQuestions } from '../data/questionsGirl';
import { getBoyQuestions } from '../data/questionsBoy';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

interface SiblingCoopProps {
  childrenProfiles: ChildProfile[];
  customQuestions: CustomQuestionItem[];
  antiGuessingEnabled: boolean;
  soundEnabled: boolean;
  onBack: () => void;
  onVictory: (bonusEach: number) => void;
  onPkVictory: (winner: 'girl' | 'boy', winnerBonus: number, runnerUpBonus: number) => void;
}

type ArenaMode = 'boss' | 'tug' | 'rocket';

const MAX_BOSS_HP = 100;
const DAMAGE_PER_HIT = 20;
const TUG_WIN_SCORE = 5; // -5 = girl wins, +5 = boy wins
const ROCKET_WIN_SCORE = 5; // 5 boosts = 100%

export const SiblingCoop: React.FC<SiblingCoopProps> = ({
  childrenProfiles,
  customQuestions,
  antiGuessingEnabled,
  soundEnabled,
  onBack,
  onVictory,
  onPkVictory,
}) => {
  const girl = childrenProfiles.find((c) => c.ageTrack === 'age6') || childrenProfiles[0];
  const boy =
    childrenProfiles.find((c) => c.ageTrack === 'grade3') ||
    childrenProfiles[1] ||
    childrenProfiles[0];

  const [arenaMode, setArenaMode] = useState<ArenaMode>('boss');
  const [layoutMode, setLayoutMode] = useState<'split' | 'turns'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 820 ? 'turns' : 'split'
  );
  const [activeTurn, setActiveTurn] = useState<'girl' | 'boy'>('girl');

  // Boss Co-op state
  const [bossHp, setBossHp] = useState(MAX_BOSS_HP);
  const [bossHitAnim, setBossHitAnim] = useState(false);

  // 1v1 Tug-of-War & Rocket Race state
  const [tugPos, setTugPos] = useState(0); // -5 (girl) .. 0 .. +5 (boy)
  const [girlRocket, setGirlRocket] = useState(0);
  const [boyRocket, setBoyRocket] = useState(0);
  const [pkWinner, setPkWinner] = useState<'girl' | 'boy' | null>(null);

  const subjects: SubjectId[] = ['math', 'vietnamese', 'english', 'logic', 'lifeskills'];

  const [deckSeed, setDeckSeed] = useState(0);
  const girlDeck = useMemo<QuizQuestion[]>(() => {
    return subjects.flatMap((s) => getGirlQuestions(s, 4, customQuestions));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckSeed]);

  const boyDeck = useMemo<QuizQuestion[]>(() => {
    return subjects.flatMap((s) => getBoyQuestions(s, 4, customQuestions));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckSeed]);

  const [girlIdx, setGirlIdx] = useState(0);
  const [boyIdx, setBoyIdx] = useState(0);
  const [girlHits, setGirlHits] = useState(0);
  const [boyHits, setBoyHits] = useState(0);
  const [girlFeedback, setGirlFeedback] = useState<'good' | 'wrong' | null>(null);
  const [boyFeedback, setBoyFeedback] = useState<'good' | 'wrong' | null>(null);
  const [girlFreezeSec, setGirlFreezeSec] = useState(0);
  const [boyFreezeSec, setBoyFreezeSec] = useState(0);
  const [wonBoss, setWonBoss] = useState(false);

  // Anti-guessing freeze timers
  useEffect(() => {
    if (girlFreezeSec <= 0) return;
    const t = window.setInterval(() => setGirlFreezeSec((s) => (s <= 1 ? 0 : s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [girlFreezeSec]);

  useEffect(() => {
    if (boyFreezeSec <= 0) return;
    const t = window.setInterval(() => setBoyFreezeSec((s) => (s <= 1 ? 0 : s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [boyFreezeSec]);

  const resetMatch = (nextArena?: ArenaMode) => {
    playClick(soundEnabled);
    if (nextArena) setArenaMode(nextArena);
    setBossHp(MAX_BOSS_HP);
    setWonBoss(false);
    setTugPos(0);
    setGirlRocket(0);
    setBoyRocket(0);
    setPkWinner(null);
    setGirlHits(0);
    setBoyHits(0);
    setGirlFeedback(null);
    setBoyFeedback(null);
    setGirlFreezeSec(0);
    setBoyFreezeSec(0);
    setGirlIdx(0);
    setBoyIdx(0);
    setDeckSeed((s) => s + 1);
  };

  const girlQ = girlDeck[girlIdx % girlDeck.length];
  const boyQ = boyDeck[boyIdx % boyDeck.length];
  const matchOver = wonBoss || pkWinner !== null;

  const triggerCorrect = (who: 'girl' | 'boy') => {
    playCorrect(soundEnabled);
    if (who === 'girl') setGirlHits((n) => n + 1);
    else setBoyHits((n) => n + 1);

    if (arenaMode === 'boss') {
      setBossHitAnim(true);
      setTimeout(() => setBossHitAnim(false), 380);
      setBossHp((hp) => {
        const next = Math.max(0, hp - DAMAGE_PER_HIT);
        if (next === 0 && !wonBoss) {
          setWonBoss(true);
          playFanfare(soundEnabled);
          onVictory(15);
        }
        return next;
      });
    } else if (arenaMode === 'tug') {
      setTugPos((pos) => {
        const next = who === 'girl' ? Math.max(-TUG_WIN_SCORE, pos - 1) : Math.min(TUG_WIN_SCORE, pos + 1);
        if (next <= -TUG_WIN_SCORE && !pkWinner) {
          setPkWinner('girl');
          playFanfare(soundEnabled);
          onPkVictory('girl', 20, 10);
        } else if (next >= TUG_WIN_SCORE && !pkWinner) {
          setPkWinner('boy');
          playFanfare(soundEnabled);
          onPkVictory('boy', 20, 10);
        }
        return next;
      });
    } else if (arenaMode === 'rocket') {
      if (who === 'girl') {
        setGirlRocket((r) => {
          const next = Math.min(ROCKET_WIN_SCORE, r + 1);
          if (next >= ROCKET_WIN_SCORE && !pkWinner) {
            setPkWinner('girl');
            playFanfare(soundEnabled);
            onPkVictory('girl', 20, 10);
          }
          return next;
        });
      } else {
        setBoyRocket((r) => {
          const next = Math.min(ROCKET_WIN_SCORE, r + 1);
          if (next >= ROCKET_WIN_SCORE && !pkWinner) {
            setPkWinner('boy');
            playFanfare(soundEnabled);
            onPkVictory('boy', 20, 10);
          }
          return next;
        });
      }
    }
  };

  const handleAnswerGirl = (optIdx: number) => {
    if (matchOver || girlFeedback || girlFreezeSec > 0) return;
    if (optIdx === girlQ.correctIndex) {
      setGirlFeedback('good');
      triggerCorrect('girl');
      setTimeout(() => {
        setGirlFeedback(null);
        setGirlIdx((i) => i + 1);
        if (layoutMode === 'turns') setActiveTurn('boy');
      }, 650);
    } else {
      playWrong(soundEnabled);
      setGirlFeedback('wrong');
      if (antiGuessingEnabled) setGirlFreezeSec(3);
      setTimeout(() => setGirlFeedback(null), 700);
    }
  };

  const handleAnswerBoy = (optIdx: number) => {
    if (matchOver || boyFeedback || boyFreezeSec > 0) return;
    if (optIdx === boyQ.correctIndex) {
      setBoyFeedback('good');
      triggerCorrect('boy');
      setTimeout(() => {
        setBoyFeedback(null);
        setBoyIdx((i) => i + 1);
        if (layoutMode === 'turns') setActiveTurn('girl');
      }, 650);
    } else {
      playWrong(soundEnabled);
      setBoyFeedback('wrong');
      if (antiGuessingEnabled) setBoyFreezeSec(3);
      setTimeout(() => setBoyFeedback(null), 700);
    }
  };

  // Tug marker percentage (0% = girl wins left, 50% = center, 100% = boy wins right)
  const tugPct = Math.round(((tugPos + TUG_WIN_SCORE) / (TUG_WIN_SCORE * 2)) * 100);

  return (
    <div className="coop-shell">
      <header className="coop-topbar">
        <button id="btn-coop-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2 className="coop-title">
          <Swords size={22} /> Đấu Trường Hai Anh Em
        </h2>
        <div className="coop-mode-switch">
          <button
            className={`pill-tab ${layoutMode === 'split' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setLayoutMode('split');
            }}
          >
            Chia đôi (iPad/PC)
          </button>
          <button
            className={`pill-tab ${layoutMode === 'turns' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setLayoutMode('turns');
            }}
          >
            Thay phiên (ĐT)
          </button>
        </div>
      </header>

      {/* Arena Game Type Selector */}
      <div className="arena-selector-bar">
        <button
          id="arena-mode-boss"
          className={`arena-mode-btn ${arenaMode === 'boss' ? 'active' : ''}`}
          onClick={() => resetMatch('boss')}
        >
          🛡️ Hợp Sức Đánh Boss
        </button>
        <button
          id="arena-mode-tug"
          className={`arena-mode-btn ${arenaMode === 'tug' ? 'active' : ''}`}
          onClick={() => resetMatch('tug')}
        >
          🪢 Kéo Co 1v1 Công Bằng
        </button>
        <button
          id="arena-mode-rocket"
          className={`arena-mode-btn ${arenaMode === 'rocket' ? 'active' : ''}`}
          onClick={() => resetMatch('rocket')}
        >
          🚀 Đua Tên Lửa 1v1
        </button>
      </div>

      {/* ARENA STATUS BANNER */}
      {arenaMode === 'boss' && (
        <section className="boss-arena-banner">
          <div className={`boss-avatar-box ${bossHitAnim ? 'boss-hit' : ''}`}>
            <span className="boss-emoji">{wonBoss ? '😵‍💫' : '👾'}</span>
          </div>
          <div className="boss-status-col">
            <div className="boss-header-row">
              <strong>
                {wonBoss
                  ? 'Quái Vật Lười Biếng đã đầu hàng!'
                  : 'Quái Vật Lười Biếng Đánh Cắp Ngôi Sao'}
              </strong>
              <span className="boss-hp-text">
                HP: {bossHp} / {MAX_BOSS_HP}
              </span>
            </div>
            <div className="boss-hp-track">
              <div className="boss-hp-fill" style={{ width: `${(bossHp / MAX_BOSS_HP) * 100}%` }} />
            </div>
            <div className="coop-scoreboard">
              <span>👑 {girl.name}: {girlHits} đòn phép thuật</span>
              <span>🚀 {boy.name}: {boyHits} tia năng lượng</span>
            </div>
          </div>
        </section>
      )}

      {arenaMode === 'tug' && (
        <section className="pk-stage-banner">
          <div className="pk-stage-top">
            <span className="pk-side-label girl">👑 {girl.name} (Câu 6 tuổi)</span>
            <span className="pk-vs-pill">🪢 KÉO CO CÔNG BẰNG • Chạm mốc 5 để thắng!</span>
            <span className="pk-side-label boy">🚀 {boy.name} (Câu lớp 3)</span>
          </div>
          <div className="tug-rope-track">
            <div className="tug-zone-girl" />
            <div className="tug-zone-boy" />
            <div className="tug-center-line" />
            <div className="tug-knot" style={{ left: `${tugPct}%` }}>
              🚩
            </div>
          </div>
          <div className="coop-scoreboard">
            <span>👑 {girl.name}: {girlHits} lần kéo</span>
            <span>{antiGuessingEnabled ? '❄️ Chọn sai đóng băng 3 giây chống đoán bừa!' : '⚡ Thi tài tốc độ & chính xác!'}</span>
            <span>🚀 {boy.name}: {boyHits} lần kéo</span>
          </div>
        </section>
      )}

      {arenaMode === 'rocket' && (
        <section className="pk-stage-banner">
          <div className="pk-stage-top">
            <span className="pk-side-label girl">🦄 {girl.name}: {girlRocket}/{ROCKET_WIN_SCORE}</span>
            <span className="pk-vs-pill">🚀 ĐUA TÊN LỬA LÊN MẶT TRĂNG 🌕</span>
            <span className="pk-side-label boy">🚀 {boy.name}: {boyRocket}/{ROCKET_WIN_SCORE}</span>
          </div>
          <div className="rocket-lanes">
            <div className="rocket-lane-bar girl">
              <div
                className="rocket-fill-girl"
                style={{ width: `${Math.round((girlRocket / ROCKET_WIN_SCORE) * 100)}%` }}
              />
              <span
                className="rocket-ship-icon"
                style={{ left: `${Math.min(92, Math.round((girlRocket / ROCKET_WIN_SCORE) * 90) + 2)}%` }}
              >
                🦄🚀
              </span>
              <span className="rocket-moon">🌕</span>
            </div>
            <div className="rocket-lane-bar boy">
              <div
                className="rocket-fill-boy"
                style={{ width: `${Math.round((boyRocket / ROCKET_WIN_SCORE) * 100)}%` }}
              />
              <span
                className="rocket-ship-icon"
                style={{ left: `${Math.min(92, Math.round((boyRocket / ROCKET_WIN_SCORE) * 90) + 2)}%` }}
              >
                🚀⚡
              </span>
              <span className="rocket-moon">🌕</span>
            </div>
          </div>
        </section>
      )}

      {matchOver ? (
        <div className="coop-victory-card">
          <Trophy size={60} className="victory-trophy" />
          <h2>
            {wonBoss
              ? '🎉 CHIẾN THẮNG RỰC RỠ!'
              : pkWinner === 'girl'
              ? `👑 ${girl.name} CHIẾN THẮNG ĐẤU TRƯỜNG!`
              : `🚀 ${boy.name} CHIẾN THẮNG ĐẤU TRƯỜNG!`}
          </h2>
          <p>
            {wonBoss ? (
              <>
                Hai anh em <strong>{girl.name}</strong> &amp; <strong>{boy.name}</strong> đã hợp sức đánh bại Quái Vật Lười Biếng!
              </>
            ) : (
              <>
                Trận thi đua công bằng theo đúng độ tuổi quá hấp dẫn! Cả hai anh em đều được thưởng khích lệ nhé!
              </>
            )}
          </p>
          <div className="victory-rewards-row">
            <span className="reward-burst">
              <Sparkles size={20} /> {girl.name} +{wonBoss ? 15 : pkWinner === 'girl' ? 20 : 10} ⭐
            </span>
            <span className="reward-burst">
              <Shield size={20} /> {boy.name} +{wonBoss ? 15 : pkWinner === 'boy' ? 20 : 10} 💎
            </span>
          </div>
          <div className="complete-actions">
            <button className="btn-secondary-sm" onClick={() => resetMatch()}>
              🔄 Đấu tiếp ván mới
            </button>
            <button id="btn-coop-finish" className="btn-primary btn-lg" onClick={onBack}>
              Quay về màn hình chính
            </button>
          </div>
        </div>
      ) : (
        <div className={`coop-panels ${layoutMode === 'turns' ? 'turns-mode' : 'split-mode'}`}>
          {/* Girl Panel */}
          {(layoutMode === 'split' || activeTurn === 'girl') && girlQ && (
            <section className="coop-player-card panel-princess">
              <div className="coop-player-header">
                <img src={girl.avatarUrl} alt={girl.name} className="coop-mini-avatar" />
                <div>
                  <h3>👑 {girl.name}</h3>
                  <small>{girl.ageLabel}</small>
                </div>
                <button
                  className="btn-speak-mini"
                  onClick={() =>
                    speakText(
                      girlQ.englishSpeech || girlQ.speechText || girlQ.prompt,
                      girlQ.englishSpeech ? 'en-US' : 'vi-VN',
                      soundEnabled
                    )
                  }
                  title="Đọc câu hỏi"
                >
                  <Volume2 size={18} />
                </button>
              </div>

              <div className="coop-q-prompt">{girlQ.prompt}</div>
              {girlQ.visualEmojis && (
                <div className="coop-emojis">
                  {girlQ.visualEmojis.map((e, i) => (
                    <span key={i}>{e}</span>
                  ))}
                </div>
              )}
              {girlQ.visualGroupA && girlQ.visualGroupB && (
                <div className="coop-emojis">
                  <span>{girlQ.visualGroupA.join('')}</span>
                  <strong>{girlQ.visualOperator || '+'}</strong>
                  <span>{girlQ.visualGroupB.join('')}</span>
                </div>
              )}

              <div className="coop-options">
                {girlQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    className="coop-opt-btn"
                    onClick={() => handleAnswerGirl(idx)}
                    disabled={girlFreezeSec > 0}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {girlFreezeSec > 0 && (
                <div className="coop-inline-fb wrong">
                  ❄️ Đóng băng suy nghĩ {girlFreezeSec} giây…
                </div>
              )}
              {girlFreezeSec === 0 && girlFeedback && (
                <div className={`coop-inline-fb ${girlFeedback}`}>
                  {girlFeedback === 'good'
                    ? arenaMode === 'boss'
                      ? '✨ Đúng rồi! Bắn tia phép thuật -20 HP!'
                      : arenaMode === 'tug'
                      ? '🪢 Tuyệt vời! Kéo dây mạnh về phía Công chúa!'
                      : '🚀 Phóng tên lửa Kỳ Lân lên cao!'
                    : '💪 Chưa đúng, thử chọn lại nhé!'}
                </div>
              )}
            </section>
          )}

          {/* Boy Panel */}
          {(layoutMode === 'split' || activeTurn === 'boy') && boyQ && (
            <section className="coop-player-card panel-space">
              <div className="coop-player-header">
                <img src={boy.avatarUrl} alt={boy.name} className="coop-mini-avatar" />
                <div>
                  <h3>🚀 {boy.name}</h3>
                  <small>{boy.ageLabel}</small>
                </div>
                {boyQ.englishSpeech && (
                  <button
                    className="btn-speak-mini"
                    onClick={() => speakText(boyQ.englishSpeech!, 'en-US', soundEnabled)}
                    title="Nghe tiếng Anh"
                  >
                    <Volume2 size={18} />
                  </button>
                )}
              </div>

              <div className="coop-q-prompt">{boyQ.prompt}</div>
              {boyQ.visualEmojis && (
                <div className="coop-emojis">
                  {boyQ.visualEmojis.map((e, i) => (
                    <span key={i}>{e}</span>
                  ))}
                </div>
              )}

              <div className="coop-options">
                {boyQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    className="coop-opt-btn"
                    onClick={() => handleAnswerBoy(idx)}
                    disabled={boyFreezeSec > 0}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {boyFreezeSec > 0 && (
                <div className="coop-inline-fb wrong">
                  ❄️ Đóng băng suy nghĩ {boyFreezeSec} giây…
                </div>
              )}
              {boyFreezeSec === 0 && boyFeedback && (
                <div className={`coop-inline-fb ${boyFeedback}`}>
                  {boyFeedback === 'good'
                    ? arenaMode === 'boss'
                      ? '⚡ Chuẩn xác! Phóng tia năng lượng -20 HP!'
                      : arenaMode === 'tug'
                      ? '🪢 Chuẩn rồi! Kéo dây mạnh về phía Chỉ Huy!'
                      : '🚀 Kích hoạt động cơ Tên Lửa Vũ Trụ!'
                    : '🛡️ Chưa đúng, thử lại nào Chỉ huy!'}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
