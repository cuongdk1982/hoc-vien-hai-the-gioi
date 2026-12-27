import React, { useState } from 'react';
import { Cloud, CloudOff, Lock, Settings, ShieldCheck, Swords, Volume2, VolumeX } from 'lucide-react';
import { ChildProfile } from '../types';
import { LOCK_EMOJI_CHOICES } from '../data/defaultState';
import { playClick, playCorrect, playWrong, speakText } from '../utils/sound';

interface WelcomeScreenProps {
  childrenProfiles: ChildProfile[];
  soundEnabled: boolean;
  cloudUserEmail: string | null;
  cloudConfigured: boolean;
  coopWins: number;
  onToggleSound: () => void;
  onSelectChild: (childId: string) => void;
  onStartCoop: () => void;
  onOpenParent: () => void;
  onQuickGoogleSignIn: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  childrenProfiles,
  soundEnabled,
  cloudUserEmail,
  cloudConfigured,
  coopWins,
  onToggleSound,
  onSelectChild,
  onStartCoop,
  onOpenParent,
  onQuickGoogleSignIn,
}) => {
  const [unlockingChild, setUnlockingChild] = useState<ChildProfile | null>(null);
  const [enteredEmojis, setEnteredEmojis] = useState<string[]>([]);
  const [lockError, setLockError] = useState(false);

  const handleCardClick = (child: ChildProfile) => {
    playClick(soundEnabled);
    if (child.secretLockEnabled && child.secretEmojis.length === 2) {
      setUnlockingChild(child);
      setEnteredEmojis([]);
      setLockError(false);
      speakText(`Chào ${child.name}! Bấm 2 biểu tượng bí mật để mở cửa nhé!`, 'vi-VN', soundEnabled);
      return;
    }
    const greeting =
      child.theme === 'princess'
        ? `Chào ${child.greetingTitle} ${child.name}! Chúng mình vào Vương Quốc Công Chúa học thôi nào!`
        : `Chào ${child.greetingTitle} ${child.name}! Trạm Vũ Trụ Khối Vuông đã sẵn sàng!`;
    speakText(greeting, 'vi-VN', soundEnabled);
    onSelectChild(child.id);
  };

  const handlePickLockEmoji = (em: string) => {
    if (!unlockingChild) return;
    playClick(soundEnabled);
    const next = [...enteredEmojis, em];
    setEnteredEmojis(next);
    setLockError(false);

    if (next.length === 2) {
      const ok =
        next[0] === unlockingChild.secretEmojis[0] && next[1] === unlockingChild.secretEmojis[1];
      if (ok) {
        playCorrect(soundEnabled);
        const targetId = unlockingChild.id;
        setUnlockingChild(null);
        setEnteredEmojis([]);
        onSelectChild(targetId);
      } else {
        playWrong(soundEnabled);
        setLockError(true);
        setTimeout(() => {
          setEnteredEmojis([]);
        }, 650);
      }
    }
  };

  return (
    <div className="welcome-page">
      <header className="welcome-topbar">
        <div className="brand-mark">
          <span className="brand-icon">🌟</span>
          <span className="brand-name">Học Viện Hai Thế Giới</span>
        </div>

        <div className="welcome-top-actions">
          <button
            id="btn-welcome-speak"
            className="btn-top-pill"
            onClick={() => {
              speakText('Xin chào! Hôm nay bạn nào học thế nhỉ? Con hãy chạm vào tên của mình nhé!', 'vi-VN', true);
            }}
            title="Nghe lời chào"
          >
            <Volume2 size={18} />
            <span>Nghe chào</span>
          </button>

          <button
            id="btn-toggle-sound"
            className="btn-top-pill"
            onClick={onToggleSound}
            title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            <span>{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
          </button>

          <button
            id="btn-cloud-pill"
            className={`btn-top-pill ${cloudUserEmail ? 'cloud-on' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              if (cloudConfigured && !cloudUserEmail) {
                onQuickGoogleSignIn();
              } else {
                onOpenParent();
              }
            }}
          >
            {cloudUserEmail ? <Cloud size={18} /> : <CloudOff size={18} />}
            <span>
              {cloudUserEmail
                ? 'Đã đồng bộ mây'
                : cloudConfigured
                ? 'Đăng nhập Google'
                : 'Lưu trên máy'}
            </span>
          </button>
        </div>
      </header>

      <main className="welcome-main">
        <div className="welcome-hero-heading">
          <h1>Xin chào! Con tên gì nào?</h1>
          <p>Chạm vào hình của con để bước vào thế giới học tập riêng nhé!</p>
        </div>

        <section className="profile-cards-row" aria-label="Chọn hồ sơ bé">
          {childrenProfiles.map((child) => {
            const isSpace = child.theme === 'space';
            const totalLessons = Object.values(child.subjectStats).reduce(
              (acc, s) => acc + s.lessonsCompleted,
              0
            );
            return (
              <button
                key={child.id}
                id={`profile-card-${child.id}`}
                className={`profile-pick-card ${isSpace ? 'card-space' : 'card-princess'}`}
                onClick={() => handleCardClick(child)}
              >
                <div className="profile-avatar-ring">
                  <img src={child.avatarUrl} alt={child.name} className="profile-avatar-img" />
                  {child.secretLockEnabled && (
                    <span className="profile-lock-badge" title="Có mật mã hình ảnh">
                      <Lock size={14} />
                    </span>
                  )}
                </div>

                <div className="profile-card-body">
                  <span className="profile-world-tag">
                    {isSpace ? '🚀 Trạm Vũ Trụ Khối Vuông' : '👑 Vương Quốc Công Chúa'}
                  </span>
                  <h2 className="profile-child-name">{child.name}</h2>
                  <p className="profile-age-label">{child.ageLabel}</p>

                  <div className="profile-stats-strip">
                    <span>
                      {isSpace ? '💎' : '⭐'} <strong>{child.currency}</strong>
                    </span>
                    <span>
                      🔥 <strong>{child.streakDays}</strong> ngày
                    </span>
                    <span>
                      🏅 <strong>{totalLessons}</strong> bài
                    </span>
                  </div>
                </div>

                <div className="profile-enter-cta">
                  {isSpace ? 'Vào Trạm Vũ Trụ →' : 'Vào Lâu Đài Học →'}
                </div>
              </button>
            );
          })}
        </section>

        {/* Sibling Co-op Banner */}
        <section className="coop-entry-card">
          <div className="coop-entry-info">
            <div className="coop-entry-icon">
              <Swords size={28} />
            </div>
            <div>
              <h3>Chế độ Anh Em Hợp Sức!</h3>
              <p>
                Hai anh em cùng trả lời câu hỏi đúng lứa tuổi để đánh bại Quái Vật Lười Biếng và nhận thưởng chung!
                {coopWins > 0 && ` (Đã chiến thắng ${coopWins} lần 🏆)`}
              </p>
            </div>
          </div>
          <button
            id="btn-start-coop"
            className="btn-coop-launch"
            onClick={() => {
              playClick(soundEnabled);
              onStartCoop();
            }}
          >
            Chơi cùng nhau ngay!
          </button>
        </section>
      </main>

      <footer className="welcome-footer">
        <button
          id="btn-open-parent"
          className="btn-parent-corner"
          onClick={() => {
            playClick(soundEnabled);
            onOpenParent();
          }}
        >
          <Settings size={18} />
          <span>Góc Bố Mẹ (Đổi tên bé, Xem tiến độ & Đồng bộ mây)</span>
          <ShieldCheck size={16} />
        </button>
      </footer>

      {/* Optional 2-Emoji Secret Picture Lock Modal */}
      {unlockingChild && (
        <div className="modal-overlay" onClick={() => setUnlockingChild(null)}>
          <div className="secret-lock-modal" onClick={(e) => e.stopPropagation()}>
            <h3>🔐 Mật mã bí mật của {unlockingChild.name}</h3>
            <p>Bấm đúng 2 hình bí mật để mở khóa nhé!</p>
            <div className={`secret-slots ${lockError ? 'shake' : ''}`}>
              <span className="secret-slot">{enteredEmojis[0] || '?'}</span>
              <span className="secret-slot">{enteredEmojis[1] || '?'}</span>
            </div>
            {lockError && <p className="error-text">Chưa đúng rồi, thử bấm lại nhé!</p>}
            <div className="secret-emoji-grid">
              {LOCK_EMOJI_CHOICES.map((em) => (
                <button key={em} className="secret-emoji-btn" onClick={() => handlePickLockEmoji(em)}>
                  {em}
                </button>
              ))}
            </div>
            <button className="btn-ghost" onClick={() => setUnlockingChild(null)}>
              Đổi bạn khác
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
