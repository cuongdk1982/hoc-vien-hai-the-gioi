import React, { useState } from 'react';
import { Award, CheckCircle2, Gift, Sparkles, X } from 'lucide-react';
import { ChildProfile } from '../types';
import {
  AVATAR_HATS,
  BADGE_CATALOG,
  PET_CATALOG,
  WHEEL_SEGMENTS,
  WheelSegment,
  evaluateDailyMissions,
  getPetStage,
} from '../data/gamificationData';
import { playClick, playCorrect, playFanfare, speakText } from '../utils/sound';

interface RewardHubModalProps {
  child: ChildProfile;
  initialTab?: 'missions' | 'pet' | 'wheel' | 'badges';
  soundEnabled: boolean;
  onClose: () => void;
  onClaimDailyChest: () => void;
  onFeedPet: () => void;
  onSwitchPetSpecies: (speciesId: string, defaultName: string) => void;
  onSpinWheelResult: (seg: WheelSegment, unlockedHatId?: string) => void;
  onEquipHat: (hatId: string) => void;
  onBuyHat: (hatId: string, cost: number) => void;
}

export const RewardHubModal: React.FC<RewardHubModalProps> = ({
  child,
  initialTab = 'missions',
  soundEnabled,
  onClose,
  onClaimDailyChest,
  onFeedPet,
  onSwitchPetSpecies,
  onSpinWheelResult,
  onEquipHat,
  onBuyHat,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const [tab, setTab] = useState<'missions' | 'pet' | 'wheel' | 'badges'>(initialTab);

  // Lucky Wheel state
  const [spinning, setSpinning] = useState(false);
  const [wheelDeg, setWheelDeg] = useState(0);
  const [spinMessage, setSpinMessage] = useState('');
  const [petBounce, setPetBounce] = useState(false);

  const missionEval = evaluateDailyMissions(child.dailyMission);
  const petInfo = getPetStage(child.pet.speciesId, child.pet.xp);
  const themedPets = PET_CATALOG.filter((p) => p.theme === child.theme);
  const availableHats = AVATAR_HATS.filter((h) => h.theme === 'both' || h.theme === child.theme);

  const handleFeed = () => {
    if (child.pet.food <= 0) return;
    playCorrect(soundEnabled);
    setPetBounce(true);
    setTimeout(() => setPetBounce(false), 550);
    onFeedPet();
    const nextXp = child.pet.xp + 2;
    const nextStage = getPetStage(child.pet.speciesId, nextXp);
    if (nextStage.stageIdx > petInfo.stageIdx) {
      playFanfare(soundEnabled);
      speakText(`Tuyệt vời! ${child.pet.name} vừa tiến hóa thành ${nextStage.current.stageName}!`, 'vi-VN', soundEnabled);
    }
  };

  const handleSpin = () => {
    if (spinning || child.spinTickets <= 0) return;
    playClick(soundEnabled);
    setSpinning(true);
    setSpinMessage('');

    const idx = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const seg = WHEEL_SEGMENTS[idx];
    const segAngle = 360 / WHEEL_SEGMENTS.length;
    // Align chosen segment under the top pointer (0 deg)
    const targetOffset = 360 - (idx * segAngle + segAngle / 2);
    const spins = 5 * 360;
    const nextDeg = wheelDeg - (wheelDeg % 360) + spins + targetOffset;
    setWheelDeg(nextDeg);

    setTimeout(() => {
      setSpinning(false);
      playFanfare(soundEnabled);

      let unlockedHatId: string | undefined;
      if (seg.type === 'hat') {
        const lockedHats = availableHats.filter((h) => !child.unlockedHats.includes(h.id));
        if (lockedHats.length > 0) {
          unlockedHatId = lockedHats[Math.floor(Math.random() * lockedHats.length)].id;
          const hObj = lockedHats.find((h) => h.id === unlockedHatId)!;
          setSpinMessage(`🎉 Chúc mừng! Con quay trúng Mũ mới: ${hObj.emoji} ${hObj.name}!`);
        } else {
          setSpinMessage(`🎉 Con đã sưu tầm đủ mũ! Tặng đổi sang +20 ${currencyEmoji} nhé!`);
        }
      } else if (seg.type === 'food') {
        setSpinMessage(`🎉 Trúng +${seg.amount} 🍎 Thức ăn cho thú cưng ${child.pet.name}!`);
      } else {
        setSpinMessage(`🎉 Chúc mừng! Con quay trúng +${seg.amount} ${currencyEmoji}!`);
      }

      onSpinWheelResult(seg, unlockedHatId);
    }, 3300);
  };

  const conicGradient = WHEEL_SEGMENTS.map((s, i) => {
    const start = (i / WHEEL_SEGMENTS.length) * 100;
    const end = ((i + 1) / WHEEL_SEGMENTS.length) * 100;
    return `${s.color} ${start}% ${end}%`;
  }).join(', ');

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`hub-modal ${isSpace ? 'theme-space' : 'theme-princess'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="hub-header">
          <div>
            <h3>🌟 Trung Tâm Phần Thưởng &amp; Thú Cưng</h3>
            <small>
              {currencyEmoji} {child.currency} • 🎟️ {child.spinTickets} vé quay • 🍎 {child.pet.food} thức ăn • 🔥 Chuỗi {child.streakDays} ngày
            </small>
          </div>
          <button className="btn-icon-circle" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>

        <div className="hub-tabs">
          <button
            id="hub-tab-missions"
            className={`hub-tab-btn ${tab === 'missions' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('missions');
            }}
          >
            🎯 Nhiệm vụ ({missionEval.completedCount}/3)
          </button>
          <button
            id="hub-tab-pet"
            className={`hub-tab-btn ${tab === 'pet' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('pet');
            }}
          >
            🐣 Thú cưng
          </button>
          <button
            id="hub-tab-wheel"
            className={`hub-tab-btn ${tab === 'wheel' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('wheel');
            }}
          >
            🎡 Vòng quay &amp; Mũ ({child.spinTickets})
          </button>
          <button
            id="hub-tab-badges"
            className={`hub-tab-btn ${tab === 'badges' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('badges');
            }}
          >
            🏅 Huy hiệu ({child.badges.length}/{BADGE_CATALOG.length})
          </button>
        </div>

        <div className="hub-body">
          {/* TAB 1: DAILY MISSIONS */}
          {tab === 'missions' && (
            <div className="hub-stack">
              <div className="mission-chest-banner">
                <div className="chest-icon-big">{child.dailyMission.chestClaimed ? '📭' : '🧰'}</div>
                <div className="chest-info">
                  <h4>Rương Vàng Hằng Ngày</h4>
                  <p>
                    Hoàn thành cả 3 nhiệm vụ hôm nay để mở Rương nhận <strong>+15 {currencyEmoji}</strong>,{' '}
                    <strong>+1 🎟️ Vé Vòng Quay</strong> và <strong>+3 🍎 Thức ăn thú cưng</strong>!
                  </p>
                </div>
                <button
                  id="btn-claim-daily-chest"
                  className="btn-primary-sm"
                  disabled={!missionEval.allDone || child.dailyMission.chestClaimed}
                  onClick={() => {
                    playFanfare(soundEnabled);
                    onClaimDailyChest();
                  }}
                >
                  {child.dailyMission.chestClaimed
                    ? '✅ Đã nhận hôm nay'
                    : missionEval.allDone
                    ? '🎁 Mở Rương Ngay!'
                    : `Còn ${3 - missionEval.completedCount} mục`}
                </button>
              </div>

              <div className="mission-list">
                {missionEval.items.map((m) => (
                  <div key={m.id} className={`mission-row-card ${m.done ? 'done' : ''}`}>
                    <span className="mission-row-emoji">{m.emoji}</span>
                    <div className="mission-row-main">
                      <div className="mission-row-top">
                        <strong>{m.title}</strong>
                        <span>
                          {m.current}/{m.target}
                        </span>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${Math.min(100, Math.round((m.current / m.target) * 100))}%` }}
                        />
                      </div>
                    </div>
                    {m.done && <CheckCircle2 size={22} className="mission-check-icon" />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: VIRTUAL PET (TAMAGOTCHI) */}
          {tab === 'pet' && (
            <div className="hub-stack">
              <div className="pet-stage-card" style={{ '--pet-aura': petInfo.current.aura } as React.CSSProperties}>
                <div className={`pet-avatar-glow ${petBounce ? 'pet-bounce' : ''}`}>
                  <span>{petInfo.current.emoji}</span>
                </div>
                <h3>{child.pet.name}</h3>
                <div className="pet-stage-pill">
                  Cấp {petInfo.stageIdx + 1}/4 • {petInfo.current.stageName}
                </div>
                <p className="pet-blurb">{petInfo.current.blurb}</p>

                <div className="pet-xp-wrap">
                  <div className="mission-row-top">
                    <span>Kinh nghiệm thú cưng: <strong>{child.pet.xp} XP</strong></span>
                    <span>
                      {petInfo.next
                        ? `Cần ${petInfo.next.minXp} XP để tiến hóa thành ${petInfo.next.stageName}`
                        : '🏆 Đã đạt cấp Huyền Thoại!'}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${
                          petInfo.next
                            ? Math.min(100, Math.round((child.pet.xp / petInfo.next.minXp) * 100))
                            : 100
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div className="pet-action-row">
                  <button
                    id="btn-feed-pet"
                    className="btn-primary"
                    disabled={child.pet.food <= 0}
                    onClick={handleFeed}
                  >
                    <Sparkles size={18} />
                    <span>
                      Cho ăn 🍎 (+2 XP • Còn {child.pet.food})
                    </span>
                  </button>
                </div>
                <small className="muted-text">
                  💡 Mẹo: Cứ trả lời đúng 5 câu hỏi con sẽ tự động nhận thêm +1 🍎 Thức ăn thú cưng!
                </small>
              </div>

              <div className="pet-species-picker">
                <h4>Đổi bạn thú cưng đồng hành (giữ nguyên cấp XP):</h4>
                <div className="pet-species-grid">
                  {themedPets.map((sp) => (
                    <button
                      key={sp.id}
                      className={`pet-species-btn ${child.pet.speciesId === sp.id ? 'active' : ''}`}
                      onClick={() => {
                        playClick(soundEnabled);
                        onSwitchPetSpecies(sp.id, sp.defaultName);
                      }}
                    >
                      <span>{sp.stages[2].emoji}</span>
                      <strong>{sp.defaultName}</strong>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: LUCKY WHEEL & AVATAR HATS */}
          {tab === 'wheel' && (
            <div className="hub-stack">
              <div className="wheel-section">
                <div className="wheel-stage">
                  <div className="wheel-pointer">🔻</div>
                  <div
                    className="lucky-wheel-disc"
                    style={{
                      background: `conic-gradient(${conicGradient})`,
                      transform: `rotate(${wheelDeg}deg)`,
                    }}
                  >
                    {WHEEL_SEGMENTS.map((seg, idx) => {
                      const angle = idx * (360 / WHEEL_SEGMENTS.length) + 360 / WHEEL_SEGMENTS.length / 2;
                      return (
                        <div
                          key={seg.id}
                          className="wheel-label-spoke"
                          style={{ transform: `rotate(${angle}deg)` }}
                        >
                          <span>{seg.emoji}</span>
                        </div>
                      );
                    })}
                    <div className="wheel-center-cap">🎁</div>
                  </div>
                </div>

                <div className="wheel-controls">
                  <h4>🎡 Vòng Quay May Mắn</h4>
                  <p>
                    Kiếm <strong>🎟️ Vé Quay</strong> bằng cách hoàn thành Nhiệm Vụ Hằng Ngày, vượt qua Kiểm Tra Cuối Tuần hoặc cứ mỗi 20 câu đúng!
                  </p>
                  <button
                    id="btn-spin-wheel"
                    className="btn-primary btn-lg"
                    disabled={spinning || child.spinTickets <= 0}
                    onClick={handleSpin}
                  >
                    <Gift size={20} />
                    <span>
                      {spinning
                        ? 'Đang quay…'
                        : child.spinTickets > 0
                        ? `Quay Ngay! (Còn ${child.spinTickets} 🎟️)`
                        : 'Hết vé — Hãy học để kiếm vé nhé!'}
                    </span>
                  </button>
                  {spinMessage && <div className="spin-result-banner">{spinMessage}</div>}
                </div>
              </div>

              <div className="hats-closet">
                <h4>👒 Tủ Mũ Trang Trí Avatar (đội lên ảnh đại diện của con!)</h4>
                <div className="hats-grid">
                  <button
                    className={`hat-tile ${!child.equippedHatId ? 'equipped' : ''}`}
                    onClick={() => {
                      playClick(soundEnabled);
                      onEquipHat('');
                    }}
                  >
                    <span className="hat-emoji">🚫</span>
                    <strong>Không đội</strong>
                    <small>{!child.equippedHatId ? 'Đang chọn' : 'Bỏ mũ'}</small>
                  </button>
                  {availableHats.map((hat) => {
                    const owned = child.unlockedHats.includes(hat.id);
                    const equipped = child.equippedHatId === hat.id;
                    return (
                      <button
                        key={hat.id}
                        className={`hat-tile ${equipped ? 'equipped' : ''} ${!owned ? 'locked' : ''}`}
                        onClick={() => {
                          playClick(soundEnabled);
                          if (owned) {
                            onEquipHat(hat.id);
                          } else if (child.currency >= hat.cost) {
                            playFanfare(soundEnabled);
                            onBuyHat(hat.id, hat.cost);
                          }
                        }}
                      >
                        <span className="hat-emoji">{hat.emoji}</span>
                        <strong>{hat.name}</strong>
                        <small>
                          {equipped
                            ? '✅ Đang đội'
                            : owned
                            ? 'Bấm để đội'
                            : `Mở (${hat.cost} ${currencyEmoji})`}
                        </small>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: BADGES */}
          {tab === 'badges' && (
            <div className="badges-grid">
              {BADGE_CATALOG.map((b) => {
                const earned = child.badges.includes(b.id);
                return (
                  <div key={b.id} className={`badge-card ${earned ? 'earned' : 'locked'}`}>
                    <div className="badge-emoji-circle">
                      {earned ? b.emoji : <Award size={24} />}
                    </div>
                    <strong>{b.name}</strong>
                    <small>{b.description}</small>
                    <span className={`badge-status ${earned ? 'ok' : ''}`}>
                      {earned ? '✅ Đã đạt' : '🔒 Chưa mở'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
