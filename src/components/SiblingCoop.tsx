import React, { useMemo, useState } from 'react';
import { ArrowLeft, Shield, Sparkles, Swords, Trophy, Volume2 } from 'lucide-react';
import { ChildProfile, QuizQuestion, SubjectId } from '../types';
import { getGirlQuestions } from '../data/questionsGirl';
import { getBoyQuestions } from '../data/questionsBoy';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

interface SiblingCoopProps {
  childrenProfiles: ChildProfile[];
  soundEnabled: boolean;
  onBack: () => void;
  onVictory: (bonusEach: number) => void;
}

const MAX_BOSS_HP = 100;
const DAMAGE_PER_HIT = 20;

export const SiblingCoop: React.FC<SiblingCoopProps> = ({
  childrenProfiles,
  soundEnabled,
  onBack,
  onVictory,
}) => {
  const girl = childrenProfiles.find((c) => c.ageTrack === 'age6') || childrenProfiles[0];
  const boy = childrenProfiles.find((c) => c.ageTrack === 'grade3') || childrenProfiles[1] || childrenProfiles[0];

  const [layoutMode, setLayoutMode] = useState<'split' | 'turns'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 820 ? 'turns' : 'split'
  );
  const [bossHp, setBossHp] = useState(MAX_BOSS_HP);
  const [bossHitAnim, setBossHitAnim] = useState(false);
  const [activeTurn, setActiveTurn] = useState<'girl' | 'boy'>('girl');

  const subjects: SubjectId[] = ['math', 'vietnamese', 'english', 'logic'];

  const girlDeck = useMemo<QuizQuestion[]>(() => {
    return subjects.flatMap((s) => getGirlQuestions(s, 3));
  }, []);

  const boyDeck = useMemo<QuizQuestion[]>(() => {
    return subjects.flatMap((s) => getBoyQuestions(s, 3));
  }, []);

  const [girlIdx, setGirlIdx] = useState(0);
  const [boyIdx, setBoyIdx] = useState(0);
  const [girlHits, setGirlHits] = useState(0);
  const [boyHits, setBoyHits] = useState(0);
  const [girlFeedback, setGirlFeedback] = useState<'good' | 'wrong' | null>(null);
  const [boyFeedback, setBoyFeedback] = useState<'good' | 'wrong' | null>(null);
  const [won, setWon] = useState(false);

  const girlQ = girlDeck[girlIdx % girlDeck.length];
  const boyQ = boyDeck[boyIdx % boyDeck.length];

  const triggerHit = (who: 'girl' | 'boy') => {
    playCorrect(soundEnabled);
    setBossHitAnim(true);
    setTimeout(() => setBossHitAnim(false), 380);
    if (who === 'girl') setGirlHits((n) => n + 1);
    else setBoyHits((n) => n + 1);

    setBossHp((hp) => {
      const next = Math.max(0, hp - DAMAGE_PER_HIT);
      if (next === 0 && !won) {
        setWon(true);
        playFanfare(soundEnabled);
        onVictory(15);
      }
      return next;
    });
  };

  const handleAnswerGirl = (optIdx: number) => {
    if (won || girlFeedback) return;
    if (optIdx === girlQ.correctIndex) {
      setGirlFeedback('good');
      triggerHit('girl');
      setTimeout(() => {
        setGirlFeedback(null);
        setGirlIdx((i) => i + 1);
        if (layoutMode === 'turns') setActiveTurn('boy');
      }, 700);
    } else {
      playWrong(soundEnabled);
      setGirlFeedback('wrong');
      setTimeout(() => setGirlFeedback(null), 650);
    }
  };

  const handleAnswerBoy = (optIdx: number) => {
    if (won || boyFeedback) return;
    if (optIdx === boyQ.correctIndex) {
      setBoyFeedback('good');
      triggerHit('boy');
      setTimeout(() => {
        setBoyFeedback(null);
        setBoyIdx((i) => i + 1);
        if (layoutMode === 'turns') setActiveTurn('girl');
      }, 700);
    } else {
      playWrong(soundEnabled);
      setBoyFeedback('wrong');
      setTimeout(() => setBoyFeedback(null), 650);
    }
  };

  return (
    <div className="coop-shell">
      <header className="coop-topbar">
        <button id="btn-coop-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2 className="coop-title">
          <Swords size={22} /> Anh Em Hợp Sức Giải Cứu!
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
            Thay phiên (Điện thoại)
          </button>
        </div>
      </header>

      {/* Boss Arena Bar */}
      <section className="boss-arena-banner">
        <div className={`boss-avatar-box ${bossHitAnim ? 'boss-hit' : ''}`}>
          <span className="boss-emoji">{won ? '😵‍💫' : '👾'}</span>
        </div>
        <div className="boss-status-col">
          <div className="boss-header-row">
            <strong>
              {won ? 'Quái Vật Lười Biếng đã đầu hàng!' : 'Quái Vật Lười Biếng Đánh Cắp Ngôi Sao'}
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

      {won ? (
        <div className="coop-victory-card">
          <Trophy size={60} className="victory-trophy" />
          <h2>🎉 CHIẾN THẮNG RỰC RỠ!</h2>
          <p>
            Hai anh em <strong>{girl.name}</strong> &amp; <strong>{boy.name}</strong> đã hợp sức đánh bại Quái Vật Lười Biếng và giải cứu thành công Lâu Đài &amp; Trạm Vũ Trụ!
          </p>
          <div className="victory-rewards-row">
            <span className="reward-burst">
              <Sparkles size={20} /> {girl.name} +15 ⭐
            </span>
            <span className="reward-burst">
              <Shield size={20} /> {boy.name} +15 💎
            </span>
          </div>
          <button id="btn-coop-finish" className="btn-primary btn-lg" onClick={onBack}>
            Quay về màn hình chính
          </button>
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
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {girlFeedback && (
                <div className={`coop-inline-fb ${girlFeedback}`}>
                  {girlFeedback === 'good'
                    ? '✨ Đúng rồi! Bắn tia phép thuật -20 HP!'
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
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {boyFeedback && (
                <div className={`coop-inline-fb ${boyFeedback}`}>
                  {boyFeedback === 'good'
                    ? '⚡ Chuẩn xác! Phóng tia năng lượng -20 HP!'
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
