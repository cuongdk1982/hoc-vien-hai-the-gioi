import React, { useState } from 'react';
import { ArrowLeft, Lock, Sparkles, Zap } from 'lucide-react';
import { ChildProfile } from '../types';
import { COLLECTIBLE_CARDS, CollectibleCard } from '../data/creativeAssets';
import { getRequiredCorrectForTier } from '../data/defaultState';
import { playClick, playFanfare } from '../utils/sound';

interface HeroCardsProps {
  child: ChildProfile;
  unlockedTier: number;
  unlockCorrectStep: number;
  soundEnabled: boolean;
  onBack: () => void;
  onUnlockCard: (cardId: string, cost: number) => void;
}

const CAPSULE_COST = 12;

export const HeroCards: React.FC<HeroCardsProps> = ({
  child,
  unlockedTier,
  unlockCorrectStep,
  soundEnabled,
  onBack,
  onUnlockCard,
}) => {
  const [newlyUnlocked, setNewlyUnlocked] = useState<CollectibleCard | null>(null);
  const [selectedCard, setSelectedCard] = useState<CollectibleCard | null>(null);
  const [toast, setToast] = useState('');

  const availableUncollected = COLLECTIBLE_CARDS.filter(
    (c) => c.requiredTier <= unlockedTier && !child.collectedCards.includes(c.id)
  );
  const allUncollected = COLLECTIBLE_CARDS.filter((c) => !child.collectedCards.includes(c.id));

  const handleOpenCapsule = () => {
    if (allUncollected.length === 0) {
      setToast(`🏆 Tuyệt đỉnh! Chỉ huy đã sưu tầm trọn bộ ${COLLECTIBLE_CARDS.length} thẻ bài!`);
      setTimeout(() => setToast(''), 2600);
      return;
    }
    if (availableUncollected.length === 0) {
      const nextTier = Math.min(4, unlockedTier + 1);
      const req = getRequiredCorrectForTier(nextTier, unlockCorrectStep);
      setToast(
        `🔒 Con đã mở hết thẻ của Chặng ${unlockedTier}! Trả lời đúng tổng cộng ${req} câu để mở kho thẻ Chặng ${nextTier} nhé!`
      );
      setTimeout(() => setToast(''), 3000);
      return;
    }
    if (child.currency < CAPSULE_COST) {
      setToast(`Cần ${CAPSULE_COST} 💎 để mở Hộp Năng Lượng! Làm thêm bài tập nhé!`);
      setTimeout(() => setToast(''), 2500);
      return;
    }
    const pick = availableUncollected[Math.floor(Math.random() * availableUncollected.length)];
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
        <h2 className="studio-title">⚡ Bộ Sưu Tập Siêu Nhân &amp; Hành Tinh</h2>
        <div className="studio-header-right">
          <span className="currency-badge">💎 {child.currency}</span>
          <span className="count-pill">
            {child.collectedCards.length}/{COLLECTIBLE_CARDS.length} thẻ • Chặng {unlockedTier}/4
          </span>
        </div>
      </header>

      {toast && <div className="studio-toast">{toast}</div>}

      <div className="capsule-banner">
        <div>
          <h3>🎁 Hộp Năng Lượng Bí Ẩn (Chặng 1–{unlockedTier})</h3>
          <p>
            Dùng <strong>{CAPSULE_COST} 💎</strong> để mở khóa 1 thẻ mới trong các chặng đã mở! Học thêm để mở khóa thẻ Huyền Thoại ở Chặng 3 &amp; 4.
          </p>
        </div>
        <button
          id="btn-open-capsule"
          className="btn-primary btn-lg"
          onClick={handleOpenCapsule}
          disabled={allUncollected.length === 0}
        >
          <Sparkles size={20} />
          <span>
            {allUncollected.length === 0
              ? `Đã đủ ${COLLECTIBLE_CARDS.length}/${COLLECTIBLE_CARDS.length} thẻ!`
              : availableUncollected.length === 0
              ? `Học để mở Chặng ${Math.min(4, unlockedTier + 1)}`
              : `Mở Hộp (${CAPSULE_COST} 💎)`}
          </span>
        </button>
      </div>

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
          const tierLocked = unlockedTier < card.requiredTier;
          return (
            <button
              key={card.id}
              id={`hero-card-${card.id}`}
              className={`album-card ${owned ? 'owned' : 'unowned'}`}
              onClick={() => {
                if (owned) {
                  playClick(soundEnabled);
                  setSelectedCard(card);
                } else if (tierLocked) {
                  const req = getRequiredCorrectForTier(card.requiredTier, unlockCorrectStep);
                  setToast(`🔒 Trả lời đúng tổng cộng ${req} câu để mở khóa thẻ Chặng ${card.requiredTier} này!`);
                  setTimeout(() => setToast(''), 2600);
                }
              }}
              disabled={!owned && !tierLocked}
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
                    <Lock size={28} />
                  </div>
                  <h4>???</h4>
                  <span className="card-cat">
                    {tierLocked
                      ? `Mở ở Chặng ${card.requiredTier} (${getRequiredCorrectForTier(card.requiredTier, unlockCorrectStep)} câu)`
                      : `${card.category} • Chặng ${card.requiredTier}`}
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
