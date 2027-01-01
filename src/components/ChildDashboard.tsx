import React, { useMemo, useState } from 'react';
import {
  Blocks,
  BookOpen,
  Brain,
  Clock,
  Cpu,
  Gamepad2,
  Gift,
  Globe2,
  Headphones,
  Hexagon,
  Lock,
  Mic,
  Music,
  Palette,
  PenTool,
  RefreshCw,
  Scale,
  Sparkles,
  Sticker,
  Swords,
  Target,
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
  isStreakBroken,
} from '../data/defaultState';
import {
  AVATAR_HATS,
  PlushieItem,
  StudyTimeMilestone,
  WeeklyChestMilestone,
  WheelSegment,
  evaluateDailyMissions,
  getPetStage,
} from '../data/gamificationData';
import { getTodayIdiom } from '../data/theoryAndIdiomsData';
import { getGirlBankCount } from '../data/questionsGirl';
import { getBoyBankCount } from '../data/questionsBoy';
import { RewardHubModal, RewardHubTab } from './RewardHubModal';
import { TheoryModal } from './TheoryModal';
import { playClick, playFanfare, speakText } from '../utils/sound';

interface ChildDashboardProps {
  child: ChildProfile;
  allChildren: ChildProfile[];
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
  onStartSubject: (subject: SubjectId, weaknessTopic?: string) => void;
  onStartMistakeReview: () => void;
  onStartWeeklyExam: () => void;
  onOpenWriting: () => void;
  onOpenBalance: () => void;
  onOpenHoneycomb: () => void;
  onOpenThinkingMath: () => void;
  onOpenStemCoding: () => void;
  onOpenVioEduArena: () => void;
  onOpenPracticeLab: () => void;
  onOpenEnglishStudio: () => void;
  onOpenDiscovery: () => void;
  onOpenArcade: () => void;
  onOpenStudio: (
    studio: 'sticker' | 'coloring' | 'voxel' | 'cards' | 'stories' | 'folk-games' | 'music-color'
  ) => void;
  onOpenCoop: () => void;
  onRedeemReward: (reward: FamilyReward) => void;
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

export const ChildDashboard: React.FC<ChildDashboardProps> = ({
  child,
  allChildren,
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
  onOpenHoneycomb,
  onOpenThinkingMath,
  onOpenStemCoding,
  onOpenVioEduArena,
  onOpenPracticeLab,
  onOpenEnglishStudio,
  onOpenDiscovery,
  onOpenArcade,
  onOpenStudio,
  onOpenCoop,
  onRedeemReward,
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
  const currencyLabel = isSpace ? 'Kim Cương' : 'Ngôi Sao';
  const streakAtRisk = isStreakBroken(child.lastStudyDate, child.streakDays);

  const [showShop, setShowShop] = useState(false);
  const [shopMsg, setShopMsg] = useState('');
  const [lockedModalStudio, setLockedModalStudio] = useState<string | null>(null);
  const [hubModalTab, setHubModalTab] = useState<RewardHubTab | null>(null);
  const [idiomOffset, setIdiomOffset] = useState(0);
  const [theorySubject, setTheorySubject] = useState<SubjectId | null>(null);

  const todayIdiom = useMemo(() => getTodayIdiom(idiomOffset), [idiomOffset]);

  // Compute top weak topic from child's mistake notebook
  const topWeakness = useMemo(() => {
    const mistakes = child.mistakes || [];
    if (mistakes.length === 0) return null;
    const counts = new Map<string, { topic: string; subject: SubjectId; count: number }>();
    for (const m of mistakes) {
      const topic = m.question.sourceTag || SUBJECT_META[m.subject].name;
      const cur = counts.get(topic);
      counts.set(topic, {
        topic,
        subject: m.subject,
        count: (cur?.count || 0) + m.wrongCount,
      });
    }
    return Array.from(counts.values()).sort((a, b) => b.count - a.count)[0] || null;
  }, [child.mistakes]);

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
    studio: 'sticker' | 'coloring' | 'voxel' | 'cards' | 'stories' | 'folk-games' | 'music-color',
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
        {/* Daily Vietnamese Idiom Banner */}
        <section id="banner-daily-idiom" className="idiom-banner">
          <div className="idiom-left">
            <span className="idiom-emoji">{todayIdiom.emoji}</span>
            <div>
              <div className="idiom-tag">📜 Thành ngữ hay hôm nay</div>
              <strong className="idiom-phrase">"{todayIdiom.phrase}"</strong>
              <p className="idiom-meaning">
                {todayIdiom.meaning} <em>({todayIdiom.example})</em>
              </p>
            </div>
          </div>
          <div className="idiom-actions">
            <button
              className="btn-tool"
              onClick={() =>
                speakText(`${todayIdiom.phrase}. ${todayIdiom.meaning}`, 'vi-VN', soundEnabled)
              }
              title="Nghe giải thích thành ngữ"
            >
              <Volume2 size={15} /> Nghe
            </button>
            <button
              className="btn-tool"
              onClick={() => {
                playClick(soundEnabled);
                setIdiomOffset((o) => o + 1);
              }}
              title="Xem câu thành ngữ khác"
            >
              <RefreshCw size={15} /> Câu khác
            </button>
          </div>
        </section>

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

          <button
            id="btn-open-claw"
            className={`companion-pill-card ${(child.clawTickets || 0) > 0 ? 'pulse-ready' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setHubModalTab('claw');
            }}
          >
            <span className="companion-icon">🧸</span>
            <div className="companion-text">
              <strong>Máy Gắp Thú Bông</strong>
              <small>
                🎟️ {child.clawTickets || 0} vé gắp • {(child.collectedPlushies || []).length}/24 thú
              </small>
            </div>
          </button>

          <button
            id="btn-open-podium"
            className={`companion-pill-card ${streakAtRisk ? 'pulse-ready' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setHubModalTab('podium');
            }}
          >
            <span className="companion-icon">{streakAtRisk ? '🛟' : '🏆'}</span>
            <div className="companion-text">
              <strong>Bục Gia Đình &amp; Cứu Chuỗi</strong>
              <small>
                {streakAtRisk
                  ? '⚠️ Cứu chuỗi ngay (5 câu 1 mạng)!'
                  : `🔥 ${child.streakDays} ngày • 🛡️ ${child.streakShields || 0} khiên`}
              </small>
            </div>
          </button>
        </section>

        {/* Featured Grade 3 Exam Prep: Đấu Trường VioEdu Cấp Trường Lớp 3 */}
        {child.ageTrack === 'grade3' && (
          <section className="vio-dash-spotlight" aria-label="Ôn thi VioEdu Cấp Trường Lớp 3">
            <div className="vio-dash-spotlight-left">
              <div className="vio-dash-trophy">🏆</div>
              <div>
                <span className="vio-official-pill">
                  ⚡ Sắp thi Cấp Trường • Đã luyện{' '}
                  {
                    Object.keys(child.vioEduScores || {}).filter((k) =>
                      k.startsWith('vio3-de-')
                    ).length
                  }
                  /10 đề chuẩn
                </span>
                <h3>Đấu Trường VioEdu Cấp Trường — Lớp 3 (Trọn Bộ 10 Đề / 300 Câu)</h3>
                <p>
                  Chuẩn cấu trúc <strong>vio.edu.vn</strong>: 24 Toán Tiếng Việt + 3 Toán Tiếng Anh + 3 Tiếng Việt • Có trắc nghiệm, điền đáp số, bảng số câu, lời giải chi tiết &amp; làm lại câu sai!
                </p>
              </div>
            </div>
            <button
              id="btn-vioedu-arena"
              className="btn-primary"
              onClick={() => {
                playClick(soundEnabled);
                onOpenVioEduArena();
              }}
            >
              🚀 Vào Phòng Thi VioEdu →
            </button>
          </section>
        )}

        {/* Step 1 Highlight: Learning Subjects FIRST (5 Subjects + Quick Theory) */}
        <section id="section-subjects" className="dash-section">
          <div className="section-heading-row">
            <div>
              <h1>
                {isSpace
                  ? `📚 Nhiệm Vụ Học Tập Hôm Nay (${questionsPerLesson} câu/bài)`
                  : `📚 Chọn Môn Học Hôm Nay (${questionsPerLesson} câu/bài)`}
              </h1>
              <p className="section-subtitle">
                {isCreativeLocked
                  ? `Trả lời đúng ${remainingForUnlock} câu nữa để mở khóa Góc Sáng Tạo & Thư Viện Truyện nhé!`
                  : unlockedTier < 4
                  ? `Đang ở Chặng ${unlockedTier}/4 — trả lời đúng thêm ${remainingForNextTier} câu để mở khóa Chặng ${nextTier}!`
                  : '🏆 Tuyệt vời! Con đã mở khóa trọn bộ 4 chặng Góc Sáng Tạo & Thư Viện Truyện!'}
              </p>
            </div>
            <div className="quick-theory-bar">
              <span>📘 Ôn nhanh 1 phút:</span>
              {ALL_SUBJECTS.map((s) => {
                const shortLabel =
                  s === 'math'
                    ? 'Toán'
                    : s === 'vietnamese'
                    ? 'T.Việt'
                    : s === 'english'
                    ? 'T.Anh'
                    : s === 'logic'
                    ? 'Tư duy'
                    : 'Kỹ năng';
                return (
                  <button
                    key={s}
                    id={`btn-theory-${s}`}
                    className="mini-theory-btn"
                    onClick={() => {
                      playClick(soundEnabled);
                      setTheorySubject(s);
                    }}
                  >
                    {SUBJECT_META[s].emoji} {shortLabel}
                  </button>
                );
              })}
            </div>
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

          {/* Targeted Weakness Drill Banner (appears automatically if child has mistakes) */}
          {topWeakness && (
            <div className="weakness-alert-bar">
              <div className="weakness-info">
                <Target size={22} />
                <div>
                  <strong>🎯 Phân tích Điểm Yếu cần ôn: {topWeakness.topic}</strong>
                  <small>
                    Bé từng nhầm {topWeakness.count} lần ở chuyên đề này — luyện tập trung ngay để nắm vững 100%!
                  </small>
                </div>
              </div>
              <button
                className="btn-primary-sm"
                onClick={() => {
                  playClick(soundEnabled);
                  onStartSubject(topWeakness.subject, topWeakness.topic);
                }}
              >
                Luyện chuyên đề này →
              </button>
            </div>
          )}

          {/* Special Practice & Interactive Labs Row */}
          <div className="practice-tools-grid">
            <button
              id="btn-stem-coding"
              className="practice-card stem-accent"
              onClick={() => {
                playClick(soundEnabled);
                onOpenStemCoding();
              }}
            >
              <div className="practice-icon">
                <Cpu size={24} />
              </div>
              <div className="practice-body">
                <strong>🤖 Đảo Robot, AI Nhí &amp; STEM</strong>
                <small>
                  {child.ageTrack === 'age6'
                    ? 'Lập trình Robot, Bé Vẽ – AI Đoán, Tìm Thẻ Dạy Sai, Cân Khoa Học & Tàu Bắn Bóng!'
                    : 'Lập trình Robot + Sửa lỗi, Học AI Nhí (Vẽ & Dạy Robot), Cân Khoa Học & Chuỗi Hạt DOK 4!'}
                </small>
              </div>
            </button>

            <button
              id="btn-thinking-math"
              className="practice-card thinking-accent"
              onClick={() => {
                playClick(soundEnabled);
                onOpenThinkingMath();
              }}
            >
              <div className="practice-icon">
                <Brain size={24} />
              </div>
              <div className="practice-body">
                <strong>🧠 Xưởng Toán Tư Duy (CPA • UDSC • Xoắn Ốc)</strong>
                <small>
                  {child.ageTrack === 'age6'
                    ? 'CPA 3 bước, Toán truyện UDSC 4 bước, Tiệc trà Xoắn ốc, Khung 10 ô, Ngôi nhà số & Sudoku!'
                    : 'CPA Bảng Nhân/Chia, Toán đố 4 bước UDSC, Sao Hỏa Xoắn ốc, Khối 3D, Cân Đại Số & Bar Model!'}
                </small>
              </div>
            </button>

            <button
              id="btn-practice-lab"
              className="practice-card practice-accent"
              onClick={() => {
                playClick(soundEnabled);
                onOpenPracticeLab();
              }}
            >
              <div className="practice-icon">
                <Mic size={24} />
              </div>
              <div className="practice-body">
                <strong>🎙️ Thực Hành Nói, Kỹ Năng &amp; Phản Xạ</strong>
                <small>
                  {child.ageTrack === 'age6'
                    ? 'Luyện nói Micro, Rửa tay–Đánh răng–Dọn phòng & Nối số tạo hình 1–10!'
                    : 'Phát âm Tiếng Anh Micro, Thực hành kỹ năng & Nhanh như chớp 60s!'}
                </small>
              </div>
            </button>

            <button
              id="btn-honeycomb-math"
              className="practice-card honeycomb-accent"
              onClick={() => {
                playClick(soundEnabled);
                onOpenHoneycomb();
              }}
            >
              <div className="practice-icon">
                <Hexagon size={24} />
              </div>
              <div className="practice-body">
                <strong>🐝 Tổ Ong Tư Duy (Điền Số)</strong>
                <small>
                  {child.ageTrack === 'age6'
                    ? 'Bàn phím số to 0–9 • Sâu bướm đếm 1–10, cộng trừ có hình & tách gộp vui!'
                    : 'Bàn phím số to chống đoán mò A/B/C/D • Dãy số, Tìm X, Rút về đơn vị!'}
                </small>
              </div>
            </button>

            <button
              id="btn-english-studio"
              className="practice-card english-accent"
              onClick={() => {
                playClick(soundEnabled);
                onOpenEnglishStudio();
              }}
            >
              <div className="practice-icon">
                <Headphones size={24} />
              </div>
              <div className="practice-body">
                <strong>🗣️ Tiếng Anh Chuẩn (Flashcard, Vườn Từ &amp; IPA)</strong>
                <small>
                  Thẻ lật 3D 4 chế độ, 3 game Vườn Từ &amp; Cây Tiến Bộ, Phonics A–Z, Sight Words, Ghép câu &amp; Học cùng con!
                </small>
              </div>
            </button>

            <button
              id="btn-discovery-lab"
              className="practice-card discovery-accent"
              onClick={() => {
                playClick(soundEnabled);
                onOpenDiscovery();
              }}
            >
              <div className="practice-icon">
                <Globe2 size={24} />
              </div>
              <div className="practice-body">
                <strong>🔬 Phòng Thí Nghiệm Ảo &amp; Du Lịch Thế Giới</strong>
                <small>6 thí nghiệm (Nổi-Chìm, Nam châm, Mạch điện, Cắt bánh, Ngày-Đêm, Đá-Nước-Hơi), Du lịch &amp; Album Ảnh!</small>
              </div>
            </button>

            <button
              id="btn-arcade-hub"
              className="practice-card arcade-accent"
              onClick={() => {
                playClick(soundEnabled);
                onOpenArcade();
              }}
            >
              <div className="practice-icon">
                <Gamepad2 size={24} />
              </div>
              <div className="practice-body">
                <strong>🏰 Thủ Thành, Trí Não &amp; Triệu Phú Nhí</strong>
                <small>Thủ Thành Học Bài, Bắn Thiên Thạch/Nốt Nhạc, Rót Nước Màu, Sudoku Nhí, 2048 &amp; Gõ 10 Ngón!</small>
              </div>
            </button>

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
                  Đạt ≥ {weeklyExamPassPercent}% nhận +20 {currencyEmoji} &amp; +1 🎟️ Vé Quay!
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
                <strong>✍️ Tập Viết Ô Ly Chuẩn (5 Ô Ly)</strong>
                <small>
                  29 chữ viết thường &amp; số 0–9 chuẩn tiểu học, tự động nắn nét ({(child.writingDoneIds || []).length}/39).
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
                  <small>Nhiều–ít, Cao–thấp, To–nhỏ, Dài–ngắn, Nặng–nhẹ trực quan cho bé 5 tuổi!</small>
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

        {/* Creative Studios & Story Library */}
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
              id="btn-studio-music-color"
              className={`studio-feature-card card-accent-pink ${isCreativeLocked ? 'studio-locked' : ''}`}
              onClick={() => handleStudioClick('music-color', 'Đàn Piano Cầu Vồng & Pha Màu')}
            >
              {isCreativeLocked && (
                <div className="studio-lock-chip">
                  <Lock size={14} /> Cần {remainingForUnlock} câu đúng nữa
                </div>
              )}
              <div className="studio-feature-icon">
                {isCreativeLocked ? <Lock size={32} /> : <Music size={34} />}
              </div>
              <div className="studio-feature-body">
                <h3>🎹 Piano Cầu Vồng &amp; 🧪 Pha Màu</h3>
                <p>
                  Đàn Piano 8 phím đánh theo đèn sáng (4 bài nhạc) &amp; Thí nghiệm trộn 10 công thức màu ({(child.discoveredColors || []).length}/10)!
                </p>
              </div>
              <span className="studio-cta">
                {isCreativeLocked
                  ? `🔒 Đúng ${totalCorrect}/${firstUnlockTarget} câu để mở`
                  : 'Chơi Nhạc & Pha Màu →'}
              </span>
            </button>

            <button
              id="btn-studio-folk-games"
              className={`studio-feature-card card-accent-gold ${isCreativeLocked ? 'studio-locked' : ''}`}
              onClick={() => handleStudioClick('folk-games', 'Cờ Ca Rô, Ô Ăn Quan & Cờ Vua')}
            >
              {isCreativeLocked && (
                <div className="studio-lock-chip">
                  <Lock size={14} /> Cần {remainingForUnlock} câu đúng nữa
                </div>
              )}
              <div className="studio-feature-icon">
                {isCreativeLocked ? <Lock size={32} /> : <Trophy size={34} />}
              </div>
              <div className="studio-feature-body">
                <h3>🏮 Cờ Ca Rô, Ô Ăn Quan &amp; ♟️ Cờ Vua</h3>
                <p>
                  Cờ Ca Rô 13×13, Ô Ăn Quan dân gian (đấu Máy/2 người) &amp; Cờ Vua nhập môn 6 quân + 8 thế chiếu bí 1 nước!
                </p>
              </div>
              <span className="studio-cta">
                {isCreativeLocked
                  ? `🔒 Đúng ${totalCorrect}/${firstUnlockTarget} câu để mở`
                  : 'Vào Bàn Cờ Trí Tuệ →'}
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

      {/* 1-Minute Quick Theory Modal */}
      {theorySubject && (
        <TheoryModal
          ageTrack={child.ageTrack}
          theme={child.theme}
          subject={theorySubject}
          onClose={() => setTheorySubject(null)}
        />
      )}

      {/* Reward / Missions / Claw / Pet / Wheel / Badges Hub Modal */}
      {hubModalTab && (
        <RewardHubModal
          child={child}
          allChildren={allChildren}
          initialTab={hubModalTab}
          soundEnabled={soundEnabled}
          onClose={() => setHubModalTab(null)}
          onClaimDailyChest={onClaimDailyChest}
          onClaimTimeMilestone={onClaimTimeMilestone}
          onClaimWeeklyChest={onClaimWeeklyChest}
          onClawGrabResult={onClawGrabResult}
          onFeedPet={onFeedPet}
          onSwitchPetSpecies={onSwitchPetSpecies}
          onSpinWheelResult={onSpinWheelResult}
          onEquipHat={onEquipHat}
          onBuyHat={onBuyHat}
          onCompleteStreakRescue={onCompleteStreakRescue}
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
