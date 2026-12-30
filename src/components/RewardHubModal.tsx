import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, ChevronLeft, ChevronRight, Clock, Gift, Sparkles, Volume2, X } from 'lucide-react';
import { ChildProfile } from '../types';
import { getChildTotalCorrect } from '../data/defaultState';
import {
  AVATAR_HATS,
  BADGE_CATALOG,
  PET_CATALOG,
  PLUSHIE_CATALOG,
  PlushieItem,
  STUDY_TIME_MILESTONES,
  StudyTimeMilestone,
  VIETNAM_POSTCARDS,
  WEEKLY_CHEST_MILESTONES,
  WeeklyChestMilestone,
  WHEEL_SEGMENTS,
  WheelSegment,
  evaluateDailyMissions,
  getPetStage,
} from '../data/gamificationData';
import { playClick, playCorrect, playFanfare, speakText } from '../utils/sound';
import { StreakPodiumPanel } from './StreakPodiumPanel';

export type RewardHubTab = 'missions' | 'podium' | 'claw' | 'postcards' | 'pet' | 'wheel' | 'badges';

interface RewardHubModalProps {
  child: ChildProfile;
  allChildren: ChildProfile[];
  initialTab?: RewardHubTab;
  soundEnabled: boolean;
  onClose: () => void;
  onClaimDailyChest: () => void;
  onClaimTimeMilestone: (m: StudyTimeMilestone) => void;
  onClaimWeeklyChest: (c: WeeklyChestMilestone) => void;
  onClawGrabResult: (plushie: PlushieItem, isDuplicate: boolean, usedCurrencyCost?: number) => void;
  onFeedPet: () => void;
  onSwitchPetSpecies: (speciesId: string, defaultName: string) => void;
  onSpinWheelResult: (seg: WheelSegment, unlockedHatId?: string) => void;
  onEquipHat: (hatId: string) => void;
  onBuyHat: (hatId: string, cost: number) => void;
  onCompleteStreakRescue: () => void;
}

export const RewardHubModal: React.FC<RewardHubModalProps> = ({
  child,
  allChildren,
  initialTab = 'missions',
  soundEnabled,
  onClose,
  onClaimDailyChest,
  onClaimTimeMilestone,
  onClaimWeeklyChest,
  onClawGrabResult,
  onFeedPet,
  onSwitchPetSpecies,
  onSpinWheelResult,
  onEquipHat,
  onBuyHat,
  onCompleteStreakRescue,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const [tab, setTab] = useState<RewardHubTab>(initialTab);

  // Lucky Wheel state
  const [spinning, setSpinning] = useState(false);
  const [wheelDeg, setWheelDeg] = useState(0);
  const [spinMessage, setSpinMessage] = useState('');
  const [petBounce, setPetBounce] = useState(false);

  // Claw Machine state (6 visible plushie slots in the glass cabinet)
  const [clawSlot, setClawSlot] = useState(2); // 0..5
  const [clawPhase, setClawPhase] = useState<'idle' | 'drop' | 'lift'>('idle');
  const [clawMsg, setClawMsg] = useState('');
  const [clawSeed, setClawSeed] = useState(0);

  const collectedPlushies = child.collectedPlushies || [];
  const cabinetPlushies = useMemo(() => {
    // Show 6 plushies in the cabinet, prioritizing uncollected ones!
    const unowned = PLUSHIE_CATALOG.filter((p) => !collectedPlushies.includes(p.id));
    const pool = unowned.length >= 6 ? unowned : PLUSHIE_CATALOG;
    const picked: PlushieItem[] = [];
    for (let i = 0; i < 6; i++) {
      picked.push(pool[(clawSeed * 3 + i * 2) % pool.length]);
    }
    return picked;
  }, [collectedPlushies, clawSeed]);

  const handleClawDrop = (useCurrency = false) => {
    if (clawPhase !== 'idle') return;
    if (!useCurrency && (child.clawTickets || 0) <= 0) return;
    if (useCurrency && child.currency < 15) return;

    playClick(soundEnabled);
    setClawMsg('');
    setClawPhase('drop');

    window.setTimeout(() => {
      setClawPhase('lift');
    }, 650);

    window.setTimeout(() => {
      const won = cabinetPlushies[clawSlot] || PLUSHIE_CATALOG[0];
      const isDuplicate = collectedPlushies.includes(won.id);
      setClawPhase('idle');
      playFanfare(soundEnabled);
      if (isDuplicate) {
        setClawMsg(`🎉 Gắp trúng ${won.emoji} ${won.name} (đã có trên kệ) → Đổi ngay +6 ${currencyEmoji}!`);
      } else {
        setClawMsg(`🎉 Hoan hô! Con gắp trúng thú bông mới: ${won.emoji} ${won.name}! Đã xếp lên kệ!`);
        speakText(`Chúc mừng con gắp trúng ${won.name}!`, 'vi-VN', soundEnabled);
      }
      onClawGrabResult(won, isDuplicate, useCurrency ? 15 : 0);
      setClawSeed((s) => s + 1);
    }, 1450);
  };

  const missionEval = evaluateDailyMissions(child.dailyMission);
  const petInfo = getPetStage(child.pet.speciesId, child.pet.xp);
  const themedPets = PET_CATALOG.filter((p) => p.theme === child.theme);
  const availableHats = AVATAR_HATS.filter((h) => h.theme === 'both' || h.theme === child.theme);

  const studyMinutesToday = Math.floor((child.studySecondsToday || 0) / 60);
  const claimedTime = child.claimedTimeMilestones || [];
  const weeklyPts = child.weeklyActivityPoints || 0;
  const claimedWeekly = child.claimedWeeklyChests || [];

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
            <h3>🌟 Trung Tâm Phần Thưởng, Gắp Thú &amp; Thú Cưng</h3>
            <small>
              {currencyEmoji} {child.currency} • 🎟️ {child.spinTickets} vé quay • 🧸 {child.clawTickets || 0} vé gắp thú • ⚡ {weeklyPts} năng động tuần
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
            🎯 Nhiệm vụ &amp; Rương
          </button>
          <button
            id="hub-tab-podium"
            className={`hub-tab-btn ${tab === 'podium' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('podium');
            }}
          >
            🏆 Bục Gia Đình &amp; Cứu Chuỗi
          </button>
          <button
            id="hub-tab-claw"
            className={`hub-tab-btn ${tab === 'claw' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('claw');
            }}
          >
            🧸 Gắp Thú ({child.clawTickets || 0})
          </button>
          <button
            id="hub-tab-postcards"
            className={`hub-tab-btn ${tab === 'postcards' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('postcards');
            }}
          >
            🗺️ Bưu Thiếp VN ({VIETNAM_POSTCARDS.filter((p) => getChildTotalCorrect(child) >= p.requiredCorrect).length}/5)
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
          {/* FORUMFLASH GROUP 3: FAMILY PODIUM & STREAK RESCUE */}
          {tab === 'podium' && (
            <StreakPodiumPanel
              child={child}
              allChildren={allChildren}
              soundEnabled={soundEnabled}
              onCompleteStreakRescue={onCompleteStreakRescue}
            />
          )}

          {/* TAB 1: DAILY MISSIONS + STUDY TIME MILESTONES + WEEKLY CHESTS */}
          {tab === 'missions' && (
            <div className="hub-stack">
              <div className="mission-chest-banner">
                <div className="chest-icon-big">{child.dailyMission.chestClaimed ? '📭' : '🧰'}</div>
                <div className="chest-info">
                  <h4>Rương Vàng Hằng Ngày</h4>
                  <p>
                    Hoàn thành cả 3 nhiệm vụ hôm nay để mở Rương nhận <strong>+15 {currencyEmoji}</strong>,{' '}
                    <strong>+1 🎟️ Vé Quay</strong>, <strong>+1 🧸 Vé Gắp Thú</strong> và <strong>+3 🍎 Thức ăn</strong>!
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

              {/* STUDY TIME MILESTONES (5 / 10 / 15 MINUTES) */}
              <div className="milestone-bonus-card">
                <div className="milestone-bonus-head">
                  <h4>
                    <Clock size={17} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    Quà Mốc Thời Gian Học Hôm Nay ({studyMinutesToday} phút)
                  </h4>
                  <small>Học tập trung đủ mốc là có thưởng ngay!</small>
                </div>
                <div className="milestone-trio-grid">
                  {STUDY_TIME_MILESTONES.map((ms) => {
                    const reached = studyMinutesToday >= ms.minutes;
                    const claimed = claimedTime.includes(ms.minutes);
                    return (
                      <div key={ms.minutes} className={`milestone-trio-item ${claimed ? 'claimed' : reached ? 'ready' : ''}`}>
                        <span className="ms-emoji">{ms.badgeEmoji}</span>
                        <strong>{ms.label}</strong>
                        <small>
                          +{ms.currencyReward} {currencyEmoji} • +{ms.clawTicketReward} 🧸
                          {ms.spinTicketReward > 0 ? ` • +${ms.spinTicketReward} 🎡` : ''}
                        </small>
                        <button
                          type="button"
                          className="btn-primary-sm"
                          disabled={!reached || claimed}
                          onClick={() => {
                            playFanfare(soundEnabled);
                            onClaimTimeMilestone(ms);
                          }}
                        >
                          {claimed ? '✅ Đã nhận' : reached ? 'Nhận quà!' : `${studyMinutesToday}/${ms.minutes} phút`}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* WEEKLY ACTIVITY CHESTS (50 / 100 / 150 ⚡) */}
              <div className="milestone-bonus-card">
                <div className="milestone-bonus-head">
                  <h4>🗓️ Rương Năng Động Cả Tuần (⚡ {weeklyPts}/150 điểm)</h4>
                  <small>Mỗi câu trả lời đúng +2 ⚡ năng động tuần!</small>
                </div>
                <div className="progress-track" style={{ marginBottom: 10 }}>
                  <div
                    className="progress-fill"
                    style={{ width: `${Math.min(100, Math.round((weeklyPts / 150) * 100))}%` }}
                  />
                </div>
                <div className="milestone-trio-grid">
                  {WEEKLY_CHEST_MILESTONES.map((wc) => {
                    const reached = weeklyPts >= wc.points;
                    const claimed = claimedWeekly.includes(wc.points);
                    return (
                      <div key={wc.points} className={`milestone-trio-item ${claimed ? 'claimed' : reached ? 'ready' : ''}`}>
                        <span className="ms-emoji">{wc.emoji}</span>
                        <strong>{wc.title}</strong>
                        <small>
                          +{wc.currencyReward} {currencyEmoji} • +{wc.clawTicketReward} 🧸
                          {wc.spinTicketReward > 0 ? ` • +${wc.spinTicketReward} 🎡` : ''}
                        </small>
                        <button
                          type="button"
                          className="btn-primary-sm"
                          disabled={!reached || claimed}
                          onClick={() => {
                            playFanfare(soundEnabled);
                            onClaimWeeklyChest(wc);
                          }}
                        >
                          {claimed ? '✅ Đã mở' : reached ? 'Mở Rương!' : `Cần ${wc.points} ⚡`}
                        </button>
                      </div>
                    );
                  })}
                </div>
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

          {/* TAB: INTERACTIVE CLAW MACHINE & 24-PLUSHIE SHELF */}
          {tab === 'claw' && (
            <div className="hub-stack">
              <div className="claw-cabinet">
                <div className="claw-top-marquee">
                  <span>🧸 MÁY GẮP THÚ BÔNG PHÉP THUẬT</span>
                  <span className="claw-ticket-pill">🎟️ {child.clawTickets || 0} vé gắp</span>
                </div>

                <div className="claw-glass-window">
                  <div
                    className={`claw-gantry phase-${clawPhase}`}
                    style={{ left: `${(clawSlot + 0.5) * (100 / 6)}%` }}
                  >
                    <div className="claw-rod" />
                    <div className="claw-hook">
                      {clawPhase === 'lift' ? cabinetPlushies[clawSlot]?.emoji : '🦾'}
                    </div>
                  </div>

                  <div className="claw-plush-row">
                    {cabinetPlushies.map((pl, si) => (
                      <div
                        key={`${pl.id}-${si}`}
                        className={`claw-plush-slot ${clawSlot === si ? 'targeted' : ''} ${
                          clawPhase === 'lift' && clawSlot === si ? 'grabbed' : ''
                        }`}
                        style={{ backgroundColor: pl.color }}
                      >
                        <span className="claw-plush-emoji">{pl.emoji}</span>
                        <small>{pl.rarity === 'legendary' ? '★' : pl.rarity === 'rare' ? '◆' : '●'}</small>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="claw-controls-bar">
                  <button
                    id="btn-claw-left"
                    type="button"
                    className="btn-secondary-sm"
                    disabled={clawPhase !== 'idle' || clawSlot <= 0}
                    onClick={() => {
                      playClick(soundEnabled);
                      setClawSlot((s) => Math.max(0, s - 1));
                    }}
                  >
                    <ChevronLeft size={18} /> Sang trái
                  </button>

                  {(child.clawTickets || 0) > 0 ? (
                    <button
                      id="btn-claw-drop"
                      type="button"
                      className="btn-primary"
                      disabled={clawPhase !== 'idle'}
                      onClick={() => handleClawDrop(false)}
                    >
                      🎯 THẢ CÀNG GẮP! (1 vé)
                    </button>
                  ) : (
                    <button
                      id="btn-claw-drop-buy"
                      type="button"
                      className="btn-primary"
                      disabled={clawPhase !== 'idle' || child.currency < 15}
                      onClick={() => handleClawDrop(true)}
                    >
                      🎯 Gắp bằng 15 {currencyEmoji}
                    </button>
                  )}

                  <button
                    id="btn-claw-right"
                    type="button"
                    className="btn-secondary-sm"
                    disabled={clawPhase !== 'idle' || clawSlot >= 5}
                    onClick={() => {
                      playClick(soundEnabled);
                      setClawSlot((s) => Math.min(5, s + 1));
                    }}
                  >
                    Sang phải <ChevronRight size={18} />
                  </button>
                </div>

                {clawMsg && <div className="tm-feedback correct" style={{ marginTop: 10 }}>{clawMsg}</div>}
              </div>

              <div className="plushie-shelf-box">
                <h4>
                  🎁 Kệ Sưu Tầm Thú Bông ({collectedPlushies.length}/{PLUSHIE_CATALOG.length})
                </h4>
                <div className="plushie-shelf-grid">
                  {PLUSHIE_CATALOG.map((pl) => {
                    const owned = collectedPlushies.includes(pl.id);
                    return (
                      <div
                        key={pl.id}
                        className={`plushie-card ${owned ? 'owned' : 'locked'} rarity-${pl.rarity}`}
                        title={pl.name}
                      >
                        <span className="plushie-emoji">{owned ? pl.emoji : '❓'}</span>
                        <small>{owned ? pl.name : 'Chưa gắp'}</small>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB: VIETNAM LANDMARK POSTCARD JOURNEY */}
          {tab === 'postcards' && (() => {
            const totalCorrect = getChildTotalCorrect(child);
            return (
              <div className="hub-stack">
                <div className="mission-chest-banner">
                  <div className="chest-icon-big">🗺️</div>
                  <div className="chest-info">
                    <h4>Hành Trình Bưu Thiếp Danh Lam Việt Nam</h4>
                    <p>
                      Mỗi khi bé tích lũy đủ câu trả lời đúng (hiện có <strong>{totalCorrect} câu đúng</strong>), bé sẽ mở khóa vĩnh viễn Bưu Thiếp từ Bắc vào Nam!
                    </p>
                  </div>
                </div>

                <div className="postcards-grid">
                  {VIETNAM_POSTCARDS.map((pc, idx) => {
                    const unlocked = totalCorrect >= pc.requiredCorrect;
                    return (
                      <div key={pc.id} className={`vn-postcard ${unlocked ? 'unlocked' : 'locked'}`}>
                        <div className="vn-pc-banner" style={{ background: pc.gradient }}>
                          <span className="vn-pc-emoji">{unlocked ? pc.emoji : '🔒'}</span>
                          <span className="vn-pc-stamp">CHẶNG {idx + 1}</span>
                        </div>
                        <div className="vn-pc-body">
                          <h4>{pc.title}</h4>
                          <small>{pc.region}</small>
                          <p>
                            {unlocked
                              ? pc.story
                              : `Cần tích lũy ${pc.requiredCorrect} câu đúng để mở khóa Bưu Thiếp này (${totalCorrect}/${pc.requiredCorrect}).`}
                          </p>
                          {unlocked && (
                            <button
                              type="button"
                              className="btn-secondary-sm"
                              onClick={() => speakText(`${pc.title}, ${pc.region}. ${pc.story}`, 'vi-VN', true)}
                            >
                              <Volume2 size={15} /> Nghe thuyết minh
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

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
