import React, { useState } from 'react';
import { ArrowLeft, Lock, Sparkles, Zap } from 'lucide-react';
import { ChildProfile } from '../types';
import { COLLECTIBLE_CARDS, CollectibleCard } from '../data/creativeAssets';
import { playClick, playFanfare } from '../utils/sound';

interface HeroCardsProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onUnlockCard: (cardId: string, cost: number) => void;
}

const CAPSULE_COST = 12;

export const HeroCards: React.FC<HeroCardsProps> = ({
  child,
  soundEnabled,
  onBack,
  onUnlockCard,
}) => {
  const [newlyUnlocked, setNewlyUnlocked] = useState<CollectibleCard | null>(null);
  const [selectedCard, setSelectedCard] = useState<CollectibleCard | null>(null);
  const [toast, setToast] = useState('');

  const uncollected = COLLECTIBLE_CARDS.filter((c) => !child.collectedCards.includes(c.id));

  const handleOpenCapsule = () => {
    if (uncollected.length === 0) {
      setToast('🏆 Tuyệt đỉnh! Chỉ huy đã sưu tầm trọn bộ 12 thẻ bài!');
      setTimeout(() => setToast(''), 2500);
      return;
    }
    if (child.currency < CAPSULE_COST) {
      setToast(`Cần ${CAPSULE_COST} 💎 để mở Hộp Năng Lượng! Làm thêm bài tập nhé!`);
      setTimeout(() => setToast(''), 2500);
      return;
    }
    const pick = uncollected[Math.floor(Math.random() * uncollected.length)];
    playFanfare(soundEnabled);
    onUnlockCard(pick.id, CAPSULE_COST);
    setNewlyUnlocked(pick);
  };

  return (
    <div className="studio-shell theme-space">
      <header className="studio-topbar">
        <button id="btn-cards-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2 className="studio-title">⚡ Bộ Sưu Tập Siêu Nhân & Hành Tinh</h2>
        <div className="studio-header-right">
          <span className="currency-badge">💎 {child.currency}</span>
          <span className="count-pill">
            {child.collectedCards.length}/{COLLECTIBLE_CARDS.length} thẻ
          </span>
        </div>
      </header>

      {toast && <div className="studio-toast">{toast}</div>}

      <div className="capsule-banner">
        <div>
          <h3>🎁 Hộp Năng Lượng Bí Ẩn</h3>
          <p>
            Dùng <strong>{CAPSULE_COST} 💎</strong> để mở khóa 1 thẻ Siêu Nhân hoặc Hành Tinh mới kèm sự thật khoa học cực hay!
          </p>
        </div>
        <button
          id="btn-open-capsule"
          className="btn-primary btn-lg"
          onClick={handleOpenCapsule}
          disabled={uncollected.length === 0}
        >
          <Sparkles size={20} />
          <span>
            {uncollected.length === 0
              ? 'Đã đủ 12/12 thẻ!'
              : `Mở Hộp (${CAPSULE_COST} 💎)`}
          </span>
        </button>
      </div>

      {/* Reveal Modal */}
      {(newlyUnlocked || selectedCard) && (
        <div
          className="modal-overlay"
          onClick={() => {
            setNewlyUnlocked(null);
            setSelectedCard(null);
          }}
        >
          {(() => {
            const card = newlyUnlocked || selectedCard!;
            return (
              <div className="card-reveal-modal" onClick={(e) => e.stopPropagation()}>
                {newlyUnlocked && <div className="reveal-tag">✨ THẺ MỚI ĐƯỢC MỞ KHÓA!</div>}
                <div className="reveal-emoji" style={{ borderColor: card.accent }}>
                  {card.emoji}
                </div>
                <span className="rarity-pill" style={{ backgroundColor: card.accent }}>
                  {card.category} • {card.rarity}
                </span>
                <h3>{card.name}</h3>
                <div className="power-meter">
                  <Zap size={16} /> Chỉ số sức mạnh: <strong>{card.power}/100</strong>
                </div>
                <div className="science-fact-box">
                  <strong>🔬 Bí mật khoa học:</strong>
                  <p>{card.fact}</p>
                </div>
                <button
                  className="btn-primary"
                  onClick={() => {
                    playClick(soundEnabled);
                    setNewlyUnlocked(null);
                    setSelectedCard(null);
                  }}
                >
                  Cất vào kho thẻ
                </button>
              </div>
            );
          })()}
        </div>
      )}

      <div className="cards-album-grid">
        {COLLECTIBLE_CARDS.map((card) => {
          const owned = child.collectedCards.includes(card.id);
          return (
            <button
              key={card.id}
              id={`hero-card-${card.id}`}
              className={`album-card ${owned ? 'owned' : 'unowned'}`}
              onClick={() => {
                if (owned) {
                  playClick(soundEnabled);
                  setSelectedCard(card);
                }
              }}
              disabled={!owned}
            >
              {owned ? (
                <>
                  <span className="card-rarity-dot" style={{ backgroundColor: card.accent }}>
                    {card.rarity}
                  </span>
                  <div className="card-big-emoji">{card.emoji}</div>
                  <h4>{card.name}</h4>
                  <span className="card-cat">{card.category}</span>
                  <span className="card-power">⚡ {card.power}</span>
                </>
              ) : (
                <>
                  <div className="card-locked-icon">
                    <Lock size={30} />
                  </div>
                  <h4>???</h4>
                  <span className="card-cat">{card.category} bí ẩn</span>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
