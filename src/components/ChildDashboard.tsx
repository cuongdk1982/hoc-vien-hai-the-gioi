import React, { useState } from 'react';
import {
  Blocks,
  BookOpen,
  Brain,
  Clock,
  Gift,
  Lock,
  Palette,
  PenTool,
  Scale,
  Sparkles,
  Sticker,
  Swords,
  Trophy,
  Unlock,
  Users,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import {
  ChildProfile,
  CustomQuestionItem,
  FamilyReward,
  RewardRedemption,
  SubjectId,
} from '../types';
import {
  ALL_SUBJECTS,
  SUBJECT_META,
  getChildTotalCorrect,
  getRequiredCorrectForTier,
  getUnlockedCreativeTier,
} from '../data/defaultState';
import {
  AVATAR_HATS,
  WheelSegment,
  evaluateDailyMissions,
  getPetStage,
} from '../data/gamificationData';
import { getGirlBankCount } from '../data/questionsGirl';
import { getBoyBankCount } from '../data/questionsBoy';
import { RewardHubModal } from './RewardHubModal';
import { playClick, playFanfare } from '../utils/sound';

interface ChildDashboardProps {
  child: ChildProfile;
  rewards: FamilyReward[];
  redemptions: RewardRedemption[];
  customQuestions: CustomQuestionItem[];
  questionsPerLesson: number;
  unlockCorrectStep: number;
  lockCreativeByLearning: boolean;
  weeklyExamPassPercent: number;
  soundEnabled: boolean;
  eyeMinutesLeft: number;
  onToggleSound: () => void;
  onSwitchChild: () => void;
  onStartSubject: (subject: SubjectId) => void;
  onStartMistakeReview: () => void;
  onStartWeeklyExam: () => void;
  onOpenWriting: () => void;
  onOpenBalance: () => void;
  onOpenStudio: (studio: 'sticker' | 'coloring' | 'voxel' | 'cards' | 'stories') => void;
  onOpenCoop: () => void;
  onRedeemReward: (reward: FamilyReward) => void;
  onClaimDailyChest: () => void;
  onFeedPet: () => void;
  onSwitchPetSpecies: (speciesId: string, defaultName: string) => void;
  onSpinWheelResult: (seg: WheelSegment, unlockedHatId?: string) => void;
  onEquipHat: (hatId: string) => void;
  onBuyHat: (hatId: string, cost: number) => void;
}

export const ChildDashboard: React.FC<ChildDashboardProps> = ({
  child,
  rewards,
  redemptions,
  customQuestions,
  questionsPerLesson,
  unlockCorrectStep,
  lockCreativeByLearning,
  weeklyExamPassPercent,
  soundEnabled,
  eyeMinutesLeft,
  onToggleSound,
  onSwitchChild,
  onStartSubject,
  onStartMistakeReview,
  onStartWeeklyExam,
  onOpenWriting,
  onOpenBalance,
  onOpenStudio,
  onOpenCoop,
  onRedeemReward,
  onClaimDailyChest,
  onFeedPet,
  onSwitchPetSpecies,
  onSpinWheelResult,
  onEquipHat,
  onBuyHat,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const currencyLabel = isSpace ? 'Kim Cương' : 'Ngôi Sao';

  const [showShop, setShowShop] = useState(false);
  const [shopMsg, setShopMsg] = useState('');
  const [lockedModalStudio, setLockedModalStudio] = useState<string | null>(null);
  const [hubModalTab, setHubModalTab] = useState<'missions' | 'pet' | 'wheel' | 'badges' | null>(
    null
  );

  const totalCorrect = getChildTotalCorrect(child);
  const unlockedTier = getUnlockedCreativeTier(child, unlockCorrectStep, lockCreativeByLearning);
  const isCreativeLocked = lockCreativeByLearning && unlockedTier < 1;
  const firstUnlockTarget = getRequiredCorrectForTier(1, unlockCorrectStep);
  const nextTier = Math.min(4, unlockedTier + 1);
  const nextTierTarget = getRequiredCorrectForTier(nextTier, unlockCorrectStep);
  const remainingForUnlock = Math.max(0, firstUnlockTarget - totalCorrect);
  const remainingForNextTier = Math.max(0, nextTierTarget - totalCorrect);

  const missionEval = evaluateDailyMissions(child.dailyMission);
  const petInfo = getPetStage(child.pet.speciesId, child.pet.xp);
  const equippedHat = AVATAR_HATS.find((h) => h.id === child.equippedHatId);
  const mistakeCount = (child.mistakes || []).length;

  const myRedemptions = redemptions.filter((r) => r.childId === child.id).slice(0, 6);

  const handleStudioClick = (
    studio: 'sticker' | 'coloring' | 'voxel' | 'cards' | 'stories',
    studioName: string
  ) => {
    playClick(soundEnabled);
    if (isCreativeLocked) {
      setLockedModalStudio(studioName);
      return;
    }
    onOpenStudio(studio);
  };

  const handleBuyReward = (r: FamilyReward) => {
    if (child.currency < r.cost) {
      setShopMsg(`Cần ${r.cost} ${currencyEmoji} để đổi quà này. Con làm thêm bài tập nhé!`);
      setTimeout(() => setShopMsg(''), 2500);
      return;
    }
    playFanfare(soundEnabled);
    onRedeemReward(r);
    setShopMsg(`🎉 Đã gửi phiếu đổi "${r.title}" cho Bố Mẹ duyệt rồi nhé!`);
    setTimeout(() => setShopMsg(''), 3000);
  };

  const tierLabels = isSpace
    ? ['Mở Xưởng, Thẻ & Truyện', 'Gói Vàng & Sao Hỏa', 'Kim Cương & Robot', 'Huyền Thoại Vũ Trụ']
    : ['Mở Sticker, Tô Màu & Truyện', 'Kỳ Lân & Bánh Kem', 'Tiên Cá & Cung Băng', 'Kho Báu Hoàng Gia'];

  return (
    <div className={`dashboard-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="dash-topbar">
        <div className="dash-user-chip">
          <div className="dash-avatar-wrap">
            <img src={child.avatarUrl} alt={child.name} className="dash-avatar" />
            {equippedHat && (
              <span className="avatar-hat-badge" title={equippedHat.name}>
                {equippedHat.emoji}
              </span>
            )}
          </div>
          <div>
            <div className="dash-greeting">
              {(() => {
                const prefix = isSpace ? 'Chỉ huy' : 'Công chúa';
                return child.name.toLowerCase().startsWith(prefix.toLowerCase())
                  ? child.name
                  : `${prefix} ${child.name}`;
              })()}
            </div>
            <div className="dash-sublabel">
              {child.ageLabel} • 🔥 {child.streakDays} ngày
            </div>
          </div>
        </div>

        <div className="dash-metrics">
          <div className="metric-pill highlight-currency">
            <span>{currencyEmoji}</span>
            <strong>{child.currency}</strong>
            <small>{currencyLabel}</small>
          </div>
          <div className="metric-pill" title="Tổng câu trả lời đúng">
            <span>✅</span>
            <strong>{totalCorrect}</strong>
            <small>câu đúng</small>
          </div>
          <div className="metric-pill" title="Nhắc bảo vệ mắt">
            <Clock size={15} />
            <strong>{eyeMinutesLeft}p</strong>
          </div>
        </div>

        <div className="dash-actions">
          <button
            id="btn-dash-sound"
            className="btn-icon-circle"
            onClick={onToggleSound}
            title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button
            id="btn-dash-shop"
            className="btn-reward-pill"
            onClick={() => {
              playClick(soundEnabled);
              setShowShop(true);
            }}
          >
            <Gift size={18} />
            <span>Đổi quà</span>
          </button>
          <button
            id="btn-switch-child"
            className="btn-switch-pill"
            onClick={() => {
              playClick(soundEnabled);
              onSwitchChild();
            }}
          >
            <Users size={18} />
            <span>Đổi bạn</span>
          </button>
        </div>
      </header>

      <main className="dash-main">
        {/* Compact Daily Mission + Virtual Pet + Lucky Wheel Strip */}
        <section className="daily-companion-strip">
          <button
            id="btn-open-missions"
            className={`companion-pill-card ${missionEval.allDone && !child.dailyMission.chestClaimed ? 'pulse-ready' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setHubModalTab('missions');
            }}
          >
            <span className="companion-icon">🎯</span>
            <div className="companion-text">
              <strong>Nhiệm vụ hôm nay ({missionEval.completedCount}/3)</strong>
              <small>
                {child.dailyMission.chestClaimed
                  ? '✅ Đã mở Rương Vàng hôm nay!'
                  : missionEval.allDone
                  ? '🎁 Bấm mở Rương Vàng (+15⭐ +1🎟️)!'
                  : `Đúng ${child.dailyMission.correctToday}/10 câu hôm nay`}
              </small>
            </div>
          </button>

          <button
            id="btn-open-pet"
            className="companion-pill-card"
            onClick={() => {
              playClick(soundEnabled);
              setHubModalTab('pet');
            }}
          >
            <span className="companion-icon">{petInfo.current.emoji}</span>
            <div className="companion-text">
              <strong>{child.pet.name}</strong>
              <small>
                {petInfo.current.stageName} • 🍎 {child.pet.food} thức ăn
              </small>
            </div>
          </button>

          <button
            id="btn-open-wheel"
            className={`companion-pill-card ${child.spinTickets > 0 ? 'pulse-ready' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setHubModalTab('wheel');
            }}
          >
            <span className="companion-icon">🎡</span>
            <div className="companion-text">
              <strong>Vòng Quay &amp; Tủ Mũ</strong>
              <small>
                🎟️ {child.spinTickets} vé quay • 🏅 {child.badges.length} huy hiệu
              </small>
            </div>
          </button>
        </section>

        {/* Step 1 Highlight: Learning Subjects FIRST (5 Subjects + Special Practice Tools) */}
        <section id="section-subjects" className="dash-section">
          <div className="section-heading-row">
            <h1>
              {isSpace
                ? `📚 Nhiệm Vụ Học Tập Hôm Nay (${questionsPerLesson} câu/bài)`
                : `📚 Chọn Môn Học Hôm Nay (${questionsPerLesson} câu/bài)`}
            </h1>
            <p className="section-subtitle">
              {isCreativeLocked
                ? `Trả lời đúng ${remainingForUnlock} câu nữa để mở khóa Góc Sáng Tạo & Thư Viện Truyện nhé! (Trong mỗi môn có 4 kiểu chơi siêu vui!)`
                : unlockedTier < 4
                ? `Đang ở Chặng ${unlockedTier}/4 — trả lời đúng thêm ${remainingForNextTier} câu để mở khóa Chặng ${nextTier}!`
                : '🏆 Tuyệt vời! Con đã mở khóa trọn bộ 4 chặng Góc Sáng Tạo & Thư Viện Truyện!'}
            </p>
          </div>

          <div className="subjects-grid">
            {ALL_SUBJECTS.map((sub) => {
              const meta = SUBJECT_META[sub];
              const st = child.subjectStats[sub] || {
                attempted: 0,
                correct: 0,
                lessonsCompleted: 0,
              };
              const acc = st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : null;
              const bankCount =
                child.ageTrack === 'age6'
                  ? getGirlBankCount(sub, customQuestions)
                  : getBoyBankCount(sub, customQuestions);
              const examLabel =
                sub === 'math'
                  ? 'VioEdu'
                  : sub === 'vietnamese'
                  ? 'Trạng Nguyên'
                  : sub === 'english'
                  ? 'IOE'
                  : sub === 'logic'
                  ? 'VioEdu & Khám phá'
                  : 'An toàn & Ứng xử';
              return (
                <button
                  key={sub}
                  id={`subject-card-${sub}`}
                  className="subject-card"
                  onClick={() => {
                    playClick(soundEnabled);
                    onStartSubject(sub);
                  }}
                >
                  <div
                    className="subject-icon-box"
                    style={{ backgroundColor: `${meta.accentColor}22`, color: meta.accentColor }}
                  >
                    <span>{meta.emoji}</span>
                  </div>
                  <div className="subject-card-content">
                    <div className="subject-title-row">
                      <h3>{meta.name}</h3>
                      <span className="bank-count-chip">
                        {bankCount} câu • {examLabel}
                      </span>
                    </div>
                    <p>{child.ageTrack === 'age6' ? meta.shortDescGirl : meta.shortDescBoy}</p>
                    <div className="subject-meta-row">
                      <span>✅ {st.correct} câu đúng</span>
                      <span>• {st.lessonsCompleted} bài</span>
                      {acc !== null && <span>• {acc}%</span>}
                    </div>
                  </div>
                  <span className="subject-go-btn">Học ngay →</span>
                </button>
              );
            })}
          </div>

          {/* Special Practice Row: Mistake Notebook, Weekly Exam, Writing Ô Ly & Balance Scale */}
          <div className="practice-tools-grid">
            <button
              id="btn-mistake-notebook"
              className={`practice-card ${mistakeCount > 0 ? 'has-mistakes' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                onStartMistakeReview();
              }}
            >
              <div className="practice-icon">
                <Brain size={24} />
              </div>
              <div className="practice-body">
                <strong>
                  🧠 Sổ Tay Câu Hay Sai {mistakeCount > 0 ? `(${mistakeCount} câu)` : '(Sạch bóng!)'}
                </strong>
                <small>
                  {mistakeCount > 0
                    ? 'Ôn lại nhận x2 thưởng! Làm đúng 2 lần liên tiếp để xóa lỗi.'
                    : 'Tuyệt vời! Con chưa có câu sai nào cần ôn lại.'}
                </small>
              </div>
            </button>

            <button
              id="btn-weekly-exam"
              className="practice-card exam-accent"
              onClick={() => {
                playClick(soundEnabled);
                onStartWeeklyExam();
              }}
            >
              <div className="practice-icon">
                <Trophy size={24} />
              </div>
              <div className="practice-body">
                <strong>🏆 Kiểm Tra Cuối Tuần (15 câu)</strong>
                <small>
                  Đạt ≥ {weeklyExamPassPercent}% nhận +20 {currencyEmoji} &amp; +1 🎟️ Vé Quay! (Đã vượt {child.weeklyExamsPassed} lần)
                </small>
              </div>
            </button>

            <button
              id="btn-writing-studio"
              className="practice-card writing-accent"
              onClick={() => {
                playClick(soundEnabled);
                onOpenWriting();
              }}
            >
              <div className="practice-icon">
                <PenTool size={24} />
              </div>
              <div className="practice-body">
                <strong>✍️ Tập Viết Vở 4 Ô Ly Chuẩn</strong>
                <small>
                  Luyện viết 29 chữ cái &amp; số 0–9 có nét đứt hướng dẫn ({(child.writingDoneIds || []).length}/39 chữ).
                </small>
              </div>
            </button>

            {child.ageTrack === 'age6' && (
              <button
                id="btn-balance-game"
                className="practice-card balance-accent"
                onClick={() => {
                  playClick(soundEnabled);
                  onOpenBalance();
                }}
              >
                <div className="practice-icon">
                  <Scale size={24} />
                </div>
                <div className="practice-body">
                  <strong>⚖️ Cân Thăng Bằng &amp; So Sánh</strong>
                  <small>Nhiều–ít, Cao–thấp, To–nhỏ, Dài–ngắn, Nặng–nhẹ trực quan cho bé 6 tuổi!</small>
                </div>
              </button>
            )}
          </div>
        </section>

        {/* Candy-Crush Style Unlock Milestone Roadmap */}
        {lockCreativeByLearning && (
          <section className="milestone-roadmap-card">
            <div className="roadmap-header">
              <div>
                <h2>🗺️ Hành Trình Mở Khóa Góc Sáng Tạo &amp; Thư Viện Truyện</h2>
                <p>
                  Trả lời đúng mỗi <strong>{unlockCorrectStep} câu</strong> để mở khóa thêm Sticker, Tranh tô màu, Khối xây dựng, Thẻ bài và Truyện kể có giọng đọc!
                </p>
              </div>
              <div className="roadmap-counter">
                <strong>{totalCorrect}</strong>
                <span>/ {getRequiredCorrectForTier(4, unlockCorrectStep)} câu đúng</span>
              </div>
            </div>

            <div className="roadmap-steps">
              {[1, 2, 3, 4].map((tier) => {
                const req = getRequiredCorrectForTier(tier, unlockCorrectStep);
                const reached = totalCorrect >= req;
                const prevReq = getRequiredCorrectForTier(tier - 1, unlockCorrectStep);
                const isCurrent = !reached && totalCorrect >= prevReq;
                const stepPct = reached
                  ? 100
                  : isCurrent
                  ? Math.min(100, Math.round(((totalCorrect - prevReq) / Math.max(1, req - prevReq)) * 100))
                  : 0;
                return (
                  <div
                    key={tier}
                    className={`roadmap-node ${reached ? 'reached' : ''} ${isCurrent ? 'current' : ''}`}
                  >
                    <div className="node-badge">
                      {reached ? <Unlock size={18} /> : <Lock size={18} />}
                      <span>Chặng {tier}</span>
                    </div>
                    <strong>{tierLabels[tier - 1]}</strong>
                    <small>{req} câu đúng</small>
                    <div className="node-mini-bar">
                      <div className="node-mini-fill" style={{ width: `${stepPct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Creative Studios & Story Library (Locked until Tier 1 reached when lockCreativeByLearning=true) */}
        <section className="dash-section">
          <div className="section-heading-row">
            <h2>
              {isSpace
                ? '🎮 Góc Sáng Tạo, Truyện Khoa Học & Đấu Trường'
                : '✨ Góc Sáng Tạo, Cổ Tích & Đấu Trường'}
            </h2>
          </div>

          <div className="studios-grid">
            {!isSpace ? (
              <>
                <button
                  id="btn-studio-sticker"
                  className={`studio-feature-card card-accent-pink ${isCreativeLocked ? 'studio-locked' : ''}`}
                  onClick={() => handleStudioClick('sticker', 'Sổ Dán Sticker Công Chúa')}
                >
                  {isCreativeLocked && (
                    <div className="studio-lock-chip">
                      <Lock size={14} /> Cần {remainingForUnlock} câu đúng nữa
                    </div>
                  )}
                  <div className="studio-feature-icon">
                    {isCreativeLocked ? <Lock size={32} /> : <Sticker size={34} />}
                  </div>
                  <div className="studio-feature-body">
                    <h3>Sổ Dán Sticker Công Chúa</h3>
                    <p>
                      40 sticker lung linh &amp; 6 khung cảnh cổ tích mở khóa qua 4 chặng ({child.stickerScenes.length} tranh đã lưu).
                    </p>
                  </div>
                  <span className="studio-cta">
                    {isCreativeLocked
                      ? `🔒 Đúng ${totalCorrect}/${firstUnlockTarget} câu để mở`
                      : `Mở Sổ Sticker (Chặng ${unlockedTier}/4) →`}
                  </span>
                </button>

                <button
                  id="btn-studio-coloring"
                  className={`studio-feature-card card-accent-gold ${isCreativeLocked ? 'studio-locked' : ''}`}
                  onClick={() => handleStudioClick('coloring', 'Góc Tô Màu Phép Thuật')}
                >
                  {isCreativeLocked && (
                    <div className="studio-lock-chip">
                      <Lock size={14} /> Cần {remainingForUnlock} câu đúng nữa
                    </div>
                  )}
                  <div className="studio-feature-icon">
                    {isCreativeLocked ? <Lock size={32} /> : <Palette size={34} />}
                  </div>
                  <div className="studio-feature-body">
                    <h3>Góc Tô Màu Phép Thuật</h3>
                    <p>
                      10 bức tranh tuyệt đẹp &amp; 20 màu vẽ ({child.coloringWorks.length} tác phẩm).
                    </p>
                  </div>
                  <span className="studio-cta">
                    {isCreativeLocked
                      ? `🔒 Đúng ${totalCorrect}/${firstUnlockTarget} câu để mở`
                      : `Tô Màu Ngay (Chặng ${unlockedTier}/4) →`}
                  </span>
                </button>
              </>
            ) : (
              <>
                <button
                  id="btn-studio-voxel"
                  className={`studio-feature-card card-accent-emerald ${isCreativeLocked ? 'studio-locked' : ''}`}
                  onClick={() => handleStudioClick('voxel', 'Xưởng Xây Khối Vũ Trụ')}
                >
                  {isCreativeLocked && (
                    <div className="studio-lock-chip">
                      <Lock size={14} /> Cần {remainingForUnlock} câu đúng nữa
                    </div>
                  )}
                  <div className="studio-feature-icon">
                    {isCreativeLocked ? <Lock size={32} /> : <Blocks size={34} />}
                  </div>
                  <div className="studio-feature-body">
                    <h3>Xưởng Xây Khối Vũ Trụ</h3>
                    <p>
                      24 loại khối Minecraft, 6 thế giới &amp; 6 mẫu công trình ({child.voxelBuilds.length} đã lưu).
                    </p>
                  </div>
                  <span className="studio-cta">
                    {isCreativeLocked
                      ? `🔒 Đúng ${totalCorrect}/${firstUnlockTarget} câu để mở`
                      : `Vào Xưởng Xây (Chặng ${unlockedTier}/4) →`}
                  </span>
                </button>

                <button
                  id="btn-studio-cards"
                  className={`studio-feature-card card-accent-cyan ${isCreativeLocked ? 'studio-locked' : ''}`}
                  onClick={() => handleStudioClick('cards', 'Bộ Sưu Tập Siêu Nhân & Hành Tinh')}
                >
                  {isCreativeLocked && (
                    <div className="studio-lock-chip">
                      <Lock size={14} /> Cần {remainingForUnlock} câu đúng nữa
                    </div>
                  )}
                  <div className="studio-feature-icon">
                    {isCreativeLocked ? <Lock size={32} /> : <Zap size={34} />}
                  </div>
                  <div className="studio-feature-body">
                    <h3>Bộ Sưu Tập Siêu Nhân &amp; Hành Tinh</h3>
                    <p>
                      24 thẻ bài Huyền Thoại (đã sưu tầm {child.collectedCards.length}/24 thẻ).
                    </p>
                  </div>
                  <span className="studio-cta">
                    {isCreativeLocked
                      ? `🔒 Đúng ${totalCorrect}/${firstUnlockTarget} câu để mở`
                      : `Mở Kho Thẻ (Chặng ${unlockedTier}/4) →`}
                  </span>
                </button>
              </>
            )}

            {/* Narrated Story Library Card */}
            <button
              id="btn-studio-stories"
              className={`studio-feature-card card-accent-story ${isCreativeLocked ? 'studio-locked' : ''}`}
              onClick={() =>
                handleStudioClick(
                  'stories',
                  isSpace ? 'Thư Viện Khoa Học & Vũ Trụ' : 'Thư Viện Cổ Tích Có Giọng Đọc'
                )
              }
            >
              {isCreativeLocked && (
                <div className="studio-lock-chip">
                  <Lock size={14} /> Cần {remainingForUnlock} câu đúng nữa
                </div>
              )}
              <div className="studio-feature-icon">
                {isCreativeLocked ? <Lock size={32} /> : <BookOpen size={34} />}
              </div>
              <div className="studio-feature-body">
                <h3>{isSpace ? 'Thư Viện Khoa Học & Vũ Trụ' : 'Thư Viện Truyện Cổ Tích'}</h3>
                <p>
                  10 câu chuyện sinh động có giọng đọc tiếng Việt từng trang (đã đọc {(child.storiesReadIds || []).length}/10).
                </p>
              </div>
              <span className="studio-cta">
                {isCreativeLocked
                  ? `🔒 Đúng ${totalCorrect}/${firstUnlockTarget} câu để mở`
                  : `Đọc & Nghe Truyện (Chặng ${unlockedTier}/4) →`}
              </span>
            </button>

            <button
              id="btn-dash-coop"
              className="studio-feature-card card-accent-coop"
              onClick={() => {
                playClick(soundEnabled);
                onOpenCoop();
              }}
            >
              <div className="studio-feature-icon">
                <Swords size={34} />
              </div>
              <div className="studio-feature-body">
                <h3>Đấu Trường 2 Anh Em</h3>
                <p>Hợp sức Đánh Boss, Kéo Co 1v1 Công Bằng &amp; Đua Tên Lửa trên cùng 1 máy!</p>
              </div>
              <span className="studio-cta">Vào Đấu Trường →</span>
            </button>
          </div>
        </section>
      </main>

      {/* Reward / Missions / Pet / Wheel / Badges Hub Modal */}
      {hubModalTab && (
        <RewardHubModal
          child={child}
          initialTab={hubModalTab}
          soundEnabled={soundEnabled}
          onClose={() => setHubModalTab(null)}
          onClaimDailyChest={onClaimDailyChest}
          onFeedPet={onFeedPet}
          onSwitchPetSpecies={onSwitchPetSpecies}
          onSpinWheelResult={onSpinWheelResult}
          onEquipHat={onEquipHat}
          onBuyHat={onBuyHat}
        />
      )}

      {/* Encouraging Modal when child taps a Locked Creative Studio */}
      {lockedModalStudio && (
        <div className="modal-overlay" onClick={() => setLockedModalStudio(null)}>
          <div className="eye-break-modal" onClick={(e) => e.stopPropagation()}>
            <div className="eye-break-emoji">🔐✨</div>
            <h2>{lockedModalStudio} đang khóa!</h2>
            <p>
              Giống như trò chơi vượt ải, con cần trả lời đúng{' '}
              <strong>{firstUnlockTarget} câu hỏi</strong> để mở khóa Chặng 1 nhé!
            </p>
            <div className="locked-modal-progress">
              <div className="mission-goal-row">
                <span>Tiến độ hiện tại</span>
                <strong>
                  {totalCorrect} / {firstUnlockTarget} câu đúng
                </strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${Math.min(100, Math.round((totalCorrect / Math.max(1, firstUnlockTarget)) * 100))}%`,
                  }}
                />
              </div>
              <small>Chỉ còn {remainingForUnlock} câu đúng nữa thôi, cố lên nào!</small>
            </div>
            <div className="locked-modal-actions">
              <button
                className="btn-primary btn-lg"
                onClick={() => {
                  setLockedModalStudio(null);
                  document.getElementById('section-subjects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <BookOpen size={20} /> Chọn Môn Học Ngay!
              </button>
              <button className="btn-ghost" onClick={() => setLockedModalStudio(null)}>
                Để sau
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Family Real-life Reward Shop Modal */}
      {showShop && (
        <div className="modal-overlay" onClick={() => setShowShop(false)}>
          <div className="shop-modal" onClick={(e) => e.stopPropagation()}>
            <div className="shop-header">
              <h3>🎁 Kho Quà Đổi Thưởng Gia Đình</h3>
              <span className="currency-badge">
                {currencyEmoji} {child.currency}
              </span>
            </div>
            <p className="shop-desc">
              Dùng {currencyLabel} kiếm được từ việc học để đổi phiếu quà thật từ Bố Mẹ nhé!
            </p>
            {shopMsg && <div className="shop-toast">{shopMsg}</div>}
            <div className="shop-list">
              {rewards.map((r) => (
                <div key={r.id} className="shop-item">
                  <span className="shop-item-icon">{r.icon}</span>
                  <div className="shop-item-info">
                    <strong>{r.title}</strong>
                    <p>{r.description}</p>
                  </div>
                  <button
                    className="btn-primary-sm"
                    onClick={() => handleBuyReward(r)}
                    disabled={child.currency < r.cost}
                  >
                    <Sparkles size={14} /> Đổi ({r.cost} {currencyEmoji})
                  </button>
                </div>
              ))}
            </div>

            {myRedemptions.length > 0 && (
              <div className="shop-history">
                <h4>Phiếu quà đã đổi của {child.name}:</h4>
                {myRedemptions.map((rd) => (
                  <div key={rd.id} className="redemption-mini-row">
                    <span>
                      {rd.rewardIcon} {rd.rewardTitle}
                    </span>
                    <span className={`status-tag ${rd.status}`}>
                      {rd.status === 'approved' ? '✅ Bố mẹ đã thưởng' : '⏳ Chờ bố mẹ duyệt'}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <button className="btn-ghost" onClick={() => setShowShop(false)}>
              Đóng cửa sổ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
