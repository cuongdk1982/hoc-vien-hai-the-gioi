import React, { useState } from 'react';
import {
  Blocks,
  Clock,
  Gift,
  Palette,
  Sparkles,
  Sticker,
  Swords,
  Users,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { ChildProfile, FamilyReward, RewardRedemption, SubjectId } from '../types';
import { SUBJECT_META } from '../data/defaultState';
import { playClick, playFanfare } from '../utils/sound';

interface ChildDashboardProps {
  child: ChildProfile;
  rewards: FamilyReward[];
  redemptions: RewardRedemption[];
  soundEnabled: boolean;
  eyeMinutesLeft: number;
  onToggleSound: () => void;
  onSwitchChild: () => void;
  onStartSubject: (subject: SubjectId) => void;
  onOpenStudio: (studio: 'sticker' | 'coloring' | 'voxel' | 'cards') => void;
  onOpenCoop: () => void;
  onRedeemReward: (reward: FamilyReward) => void;
}

export const ChildDashboard: React.FC<ChildDashboardProps> = ({
  child,
  rewards,
  redemptions,
  soundEnabled,
  eyeMinutesLeft,
  onToggleSound,
  onSwitchChild,
  onStartSubject,
  onOpenStudio,
  onOpenCoop,
  onRedeemReward,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const currencyLabel = isSpace ? 'Kim Cương' : 'Ngôi Sao';

  const [showShop, setShowShop] = useState(false);
  const [shopMsg, setShopMsg] = useState('');

  const subjects: SubjectId[] = ['math', 'vietnamese', 'english', 'logic'];
  const totalLessons = Object.values(child.subjectStats).reduce((s, v) => s + v.lessonsCompleted, 0);
  const dailyGoal = 3;
  const myRedemptions = redemptions.filter((r) => r.childId === child.id).slice(0, 6);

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

  return (
    <div className={`dashboard-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      {/* Top Bar */}
      <header className="dash-topbar">
        <div className="dash-user-chip">
          <img src={child.avatarUrl} alt={child.name} className="dash-avatar" />
          <div>
            <div className="dash-greeting">
              {(() => {
                const prefix = isSpace ? 'Chỉ huy' : 'Công chúa';
                return child.name.toLowerCase().startsWith(prefix.toLowerCase())
                  ? child.name
                  : `${prefix} ${child.name}`;
              })()}
            </div>
            <div className="dash-sublabel">{child.ageLabel}</div>
          </div>
        </div>

        <div className="dash-metrics">
          <div className="metric-pill highlight-currency">
            <span>{currencyEmoji}</span>
            <strong>{child.currency}</strong>
            <small>{currencyLabel}</small>
          </div>
          <div className="metric-pill" title="Chuỗi ngày học liên tiếp">
            <span>🔥</span>
            <strong>{child.streakDays}</strong>
            <small>ngày</small>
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
            <span>Đổi quà gia đình</span>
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
        {/* Welcome Mission Hero */}
        <section className="mission-banner">
          <div className="mission-banner-text">
            <h1>
              {isSpace
                ? `🚀 Chào mừng tới Trạm Vũ Trụ, ${child.name}!`
                : `👑 Chào mừng tới Lâu Đài Phép Thuật, ${child.name}!`}
            </h1>
            <p>
              {isSpace
                ? 'Hoàn thành nhiệm vụ 4 môn học để thu thập Kim Cương xây căn cứ và mở thẻ Siêu Nhân!'
                : 'Hoàn thành bài học vui để nhận Ngôi Sao mở khóa Sticker và Tranh Tô Màu lung linh nhé!'}
            </p>
          </div>
          <div className="mission-progress-box">
            <div className="mission-goal-row">
              <span>🎯 Nhiệm vụ đã xong</span>
              <strong>{totalLessons} bài</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${Math.min(100, (totalLessons / dailyGoal) * 100)}%` }}
              />
            </div>
            <small>
              Mỗi bài học 6 câu thưởng tới 24 {currencyEmoji}!
            </small>
          </div>
        </section>

        {/* 4 Learning Subjects */}
        <section className="dash-section">
          <div className="section-heading-row">
            <h2>📚 Chọn Môn Học Hôm Nay</h2>
          </div>
          <div className="subjects-grid">
            {subjects.map((sub) => {
              const meta = SUBJECT_META[sub];
              const st = child.subjectStats[sub];
              const acc = st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : null;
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
                  <div className="subject-icon-box" style={{ backgroundColor: `${meta.accentColor}22`, color: meta.accentColor }}>
                    <span>{meta.emoji}</span>
                  </div>
                  <div className="subject-card-content">
                    <h3>{meta.name}</h3>
                    <p>{child.ageTrack === 'age6' ? meta.shortDescGirl : meta.shortDescBoy}</p>
                    <div className="subject-meta-row">
                      <span>{st.lessonsCompleted} bài xong</span>
                      {acc !== null && <span>• Đúng {acc}%</span>}
                    </div>
                  </div>
                  <span className="subject-go-btn">Học ngay →</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Creative Studios Section */}
        <section className="dash-section">
          <div className="section-heading-row">
            <h2>
              {isSpace
                ? '🎮 Góc Sáng Tạo & Bộ Sưu Tập Vũ Trụ'
                : '✨ Góc Sáng Tạo Của Công Chúa'}
            </h2>
          </div>

          <div className="studios-grid">
            {!isSpace ? (
              <>
                <button
                  id="btn-studio-sticker"
                  className="studio-feature-card card-accent-pink"
                  onClick={() => {
                    playClick(soundEnabled);
                    onOpenStudio('sticker');
                  }}
                >
                  <div className="studio-feature-icon">
                    <Sticker size={34} />
                  </div>
                  <div className="studio-feature-body">
                    <h3>Sổ Dán Sticker Công Chúa</h3>
                    <p>
                      Dán công chúa, kỳ lân, lâu đài lên bức tranh diệu kỳ và lưu vào bộ sưu tập ({child.stickerScenes.length} tranh đã lưu).
                    </p>
                  </div>
                  <span className="studio-cta">Mở Sổ Sticker →</span>
                </button>

                <button
                  id="btn-studio-coloring"
                  className="studio-feature-card card-accent-gold"
                  onClick={() => {
                    playClick(soundEnabled);
                    onOpenStudio('coloring');
                  }}
                >
                  <div className="studio-feature-icon">
                    <Palette size={34} />
                  </div>
                  <div className="studio-feature-body">
                    <h3>Góc Tô Màu Phép Thuật</h3>
                    <p>
                      Chạm tô màu công chúa, bướm hoa, kỳ lân với bảng màu lung linh ({child.coloringWorks.length} tác phẩm).
                    </p>
                  </div>
                  <span className="studio-cta">Tô Màu Ngay →</span>
                </button>
              </>
            ) : (
              <>
                <button
                  id="btn-studio-voxel"
                  className="studio-feature-card card-accent-emerald"
                  onClick={() => {
                    playClick(soundEnabled);
                    onOpenStudio('voxel');
                  }}
                >
                  <div className="studio-feature-icon">
                    <Blocks size={34} />
                  </div>
                  <div className="studio-feature-body">
                    <h3>Xưởng Xây Khối Vũ Trụ</h3>
                    <p>
                      Xếp khối cỏ, đá, kim cương, dung nham tạo tên lửa và căn cứ siêu nhân ({child.voxelBuilds.length} công trình).
                    </p>
                  </div>
                  <span className="studio-cta">Vào Xưởng Xây →</span>
                </button>

                <button
                  id="btn-studio-cards"
                  className="studio-feature-card card-accent-cyan"
                  onClick={() => {
                    playClick(soundEnabled);
                    onOpenStudio('cards');
                  }}
                >
                  <div className="studio-feature-icon">
                    <Zap size={34} />
                  </div>
                  <div className="studio-feature-body">
                    <h3>Bộ Sưu Tập Siêu Nhân & Hành Tinh</h3>
                    <p>
                      Mở Hộp Năng Lượng sưu tầm 12 thẻ bài và khám phá bí mật Hệ Mặt Trời ({child.collectedCards.length}/12 thẻ).
                    </p>
                  </div>
                  <span className="studio-cta">Mở Kho Thẻ →</span>
                </button>
              </>
            )}

            {/* Quick Co-op card */}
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
                <h3>Anh Em Hợp Sức</h3>
                <p>Rủ anh/em cùng hợp sức giải cứu Lâu Đài & Trạm Vũ Trụ để nhận thưởng chung!</p>
              </div>
              <span className="studio-cta">Chơi 2 Người →</span>
            </button>
          </div>
        </section>
      </main>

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
