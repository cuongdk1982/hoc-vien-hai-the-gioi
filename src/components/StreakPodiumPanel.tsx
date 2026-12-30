import React, { useMemo, useState } from 'react';
import { Flame, Heart, Shield, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { ChildProfile } from '../types';
import { getRescueQuizDeck } from '../data/flashcardData';
import { isStreakBroken, todayKey } from '../data/defaultState';
import { AVATAR_HATS } from '../data/gamificationData';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

interface StreakPodiumPanelProps {
  child: ChildProfile;
  allChildren: ChildProfile[];
  soundEnabled: boolean;
  onCompleteStreakRescue: () => void;
}

export const StreakPodiumPanel: React.FC<StreakPodiumPanelProps> = ({
  child,
  allChildren,
  soundEnabled,
  onCompleteStreakRescue,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const broken = isStreakBroken(child.lastStudyDate, child.streakDays);
  const rescuedToday = child.lastStreakRescueDate === todayKey();

  // Podium metric tab
  const [podiumMetric, setPodiumMetric] = useState<'today' | 'weekly' | 'streak'>('weekly');

  const ranked = useMemo(() => {
    const scoreOf = (c: ChildProfile) => {
      if (podiumMetric === 'today') return (c.dailyMission?.correctToday || 0) * 5;
      if (podiumMetric === 'weekly') return (c.weeklyActivityPoints || 0) + (c.vocabXp || 0);
      return c.streakDays || 0;
    };
    return [...allChildren]
      .map((c) => ({ child: c, score: scoreOf(c) }))
      .sort((a, b) => b.score - a.score);
  }, [allChildren, podiumMetric]);

  const unitLabel =
    podiumMetric === 'today' ? 'XP hôm nay' : podiumMetric === 'weekly' ? 'điểm tuần' : 'ngày chuỗi';

  // Sudden-death 5-question Streak Rescue Show
  const deck = useMemo(() => getRescueQuizDeck(child.ageTrack), [child.ageTrack]);
  const [rescuePhase, setRescuePhase] = useState<'intro' | 'playing' | 'won' | 'lost'>('intro');
  const [qIdx, setQIdx] = useState(0);
  const [seed, setSeed] = useState(0);
  const [lastTip, setLastTip] = useState('');

  const curQ = deck[(qIdx + seed) % deck.length];

  const handleStartRescue = () => {
    playClick(soundEnabled);
    setQIdx(0);
    setLastTip('');
    setRescuePhase('playing');
  };

  const handlePickRescueOpt = (optIdx: number) => {
    if (rescuePhase !== 'playing' || !curQ) return;
    if (optIdx === curQ.correctIndex) {
      playCorrect(soundEnabled);
      if (qIdx + 1 >= 5) {
        playFanfare(soundEnabled);
        setRescuePhase('won');
        onCompleteStreakRescue();
        speakText(
          'Xuất sắc! Con đã vượt qua thử thách giải cứu chuỗi 5 câu liên tiếp!',
          'vi-VN',
          soundEnabled
        );
      } else {
        setQIdx((i) => i + 1);
      }
    } else {
      playWrong(soundEnabled);
      setLastTip(curQ.tipVi);
      setRescuePhase('lost');
    }
  };

  return (
    <div className="sp-panel-wrap">
      {/* SECTION 1: FAMILY PODIUM LEADERBOARD */}
      <section className="sp-card">
        <div className="sp-card-head">
          <div>
            <h3>
              <Trophy size={18} /> 🏆 Bục Vinh Danh Gia Đình
            </h3>
            <small>Thi đua vui vẻ giữa hai anh em — không bảng xếp hạng người lạ, an toàn 100%!</small>
          </div>
          <div className="plab-subswitch">
            <button
              id="podium-tab-today"
              type="button"
              className={`mini-chip-btn ${podiumMetric === 'today' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setPodiumMetric('today');
              }}
            >
              ⚡ Hôm nay
            </button>
            <button
              id="podium-tab-weekly"
              type="button"
              className={`mini-chip-btn ${podiumMetric === 'weekly' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setPodiumMetric('weekly');
              }}
            >
              📅 Tuần này
            </button>
            <button
              id="podium-tab-streak"
              type="button"
              className={`mini-chip-btn ${podiumMetric === 'streak' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setPodiumMetric('streak');
              }}
            >
              🔥 Chuỗi ngày
            </button>
          </div>
        </div>

        <div className="sp-podium-stage">
          {ranked.map((entry, rankIdx) => {
            const c = entry.child;
            const hat = AVATAR_HATS.find((h) => h.id === c.equippedHatId);
            const isMe = c.id === child.id;
            const isFirst = rankIdx === 0;
            return (
              <div
                key={c.id}
                className={`sp-podium-col ${isFirst ? 'rank-1' : 'rank-2'} ${isMe ? 'is-me' : ''}`}
              >
                <div className="sp-medal">{isFirst ? '🥇' : '🥈'}</div>
                <div className="sp-avatar-box">
                  <img src={c.avatarUrl} alt={c.name} className="sp-avatar-img" />
                  {hat && <span className="sp-hat-mini">{hat.emoji}</span>}
                </div>
                <strong className="sp-child-name">
                  {c.name} {isMe ? '(Con)' : ''}
                </strong>
                <div className="sp-pillar">
                  <strong>{entry.score}</strong>
                  <small>{unitLabel}</small>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: ONE-SHOT SUDDEN-DEATH STREAK RESCUE QUIZ SHOW */}
      <section className={`sp-card rescue-card ${broken ? 'streak-alert' : ''}`}>
        <div className="sp-card-head">
          <div>
            <h3>
              <Flame size={18} /> 🛟 Thử Thách Giải Cứu Chuỗi (5 Câu 1 Mạng)
            </h3>
            <small>
              Chuỗi hiện tại: <strong>🔥 {child.streakDays} ngày</strong> • Khiên bảo vệ:{' '}
              <strong>🛡️ {child.streakShields || 0}</strong>
            </small>
          </div>
          <span className="sp-shield-pill">
            <Shield size={14} /> {broken ? '⚠️ Chuỗi cần cứu!' : '❤️ 1 Mạng duy nhất'}
          </span>
        </div>

        {rescuePhase === 'intro' && (
          <div className="sp-rescue-intro">
            <p>
              {broken
                ? '🔥 Ôi không, bé vừa lỡ 1 ngày làm chuỗi bị đứt! Vượt qua 5 câu hỏi nhanh không sai câu nào để KHÔI PHỤC ngay chuỗi ngày học nhé!'
                : '🎯 Trả lời đúng liên tiếp 5 câu hỏi siêu tốc (sai 1 câu là dừng ngay!) để nhận 🛡️ +1 Khiên Bảo Vệ Chuỗi & +10 ' +
                  currencyEmoji +
                  '!'}
            </p>
            <button
              id="btn-start-streak-rescue"
              type="button"
              className="btn-primary"
              onClick={handleStartRescue}
            >
              <Sparkles size={17} /> {broken ? '🛟 Cứu Chuỗi Ngay!' : '🔥 Bắt Đầu Thử Thách 5 Câu!'}
            </button>
            {rescuedToday && (
              <small style={{ display: 'block', marginTop: 8, opacity: 0.8 }}>
                ✅ Hôm nay bé đã nhận thưởng Cứu Chuỗi rồi — vẫn có thể chơi luyện phản xạ thoải mái nhé!
              </small>
            )}
          </div>
        )}

        {rescuePhase === 'playing' && curQ && (
          <div className="sp-rescue-play">
            <div className="sp-rescue-bar">
              <span className="tm-pill">Câu {qIdx + 1}/5</span>
              <span className="sp-life-pill">
                <Heart size={15} fill="#ef4444" color="#ef4444" /> 1 Mạng duy nhất
              </span>
              <button
                type="button"
                className="btn-tool"
                onClick={() => speakText(curQ.prompt, 'vi-VN', true)}
              >
                <Volume2 size={14} /> Đọc câu hỏi
              </button>
            </div>

            <div className="sp-rescue-question">
              <span className="sp-q-emoji">{curQ.emoji}</span>
              <h4>{curQ.prompt}</h4>
            </div>

            <div className="sp-rescue-options">
              {curQ.options.map((opt, oi) => (
                <button
                  key={oi}
                  id={`rescue-opt-${oi}`}
                  type="button"
                  className="sp-opt-btn"
                  onClick={() => handlePickRescueOpt(oi)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {rescuePhase === 'won' && (
          <div className="sp-rescue-result won">
            <h4>🎉 SIÊU ĐỈNH! Vượt qua 5/5 câu không sai phát nào!</h4>
            <p>
              {rescuedToday
                ? 'Con giữ phong độ quá xuất sắc! Tiếp tục duy trì chuỗi học mỗi ngày nhé!'
                : `🔥 Chuỗi ngày học đã được bảo vệ & nâng lên ${child.streakDays} ngày • Nhận 🛡️ +1 Khiên & +10 ${currencyEmoji}!`}
            </p>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => {
                setSeed((s) => s + 3);
                setRescuePhase('intro');
              }}
            >
              Chơi thêm lượt luyện tập
            </button>
          </div>
        )}

        {rescuePhase === 'lost' && (
          <div className="sp-rescue-result lost">
            <h4>💥 Ôi suýt nữa là thắng rồi! (Đúng {qIdx}/5 câu)</h4>
            {lastTip && <p>💡 Mẹo nhỏ: {lastTip}</p>}
            <button
              id="btn-retry-streak-rescue"
              type="button"
              className="btn-primary-sm"
              onClick={() => {
                setSeed((s) => s + 2);
                setQIdx(0);
                setRescuePhase('playing');
              }}
            >
              🔄 Thử sức lại bộ câu mới!
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
