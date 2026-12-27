import React, { useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Check,
  Cloud,
  Copy,
  Download,
  ExternalLink,
  Gift,
  KeyRound,
  LogOut,
  Plus,
  Trash2,
  Upload,
  Users,
  Volume2,
} from 'lucide-react';
import { ChildProfile, FamilyReward, FamilyState, FirebaseWebConfig, SubjectId } from '../types';
import { LOCK_EMOJI_CHOICES, SUBJECT_META } from '../data/defaultState';
import { parseFirebaseConfigInput } from '../services/firebaseSync';
import {
  VoiceMode,
  getVietnameseVoiceSummary,
  playClick,
  setVoiceMode,
  speakText,
} from '../utils/sound';

interface ParentCornerProps {
  state: FamilyState;
  cloudConfig: FirebaseWebConfig | null;
  cloudUserEmail: string | null;
  cloudStatusMsg: string;
  needsStandaloneBrowser: boolean;
  onBack: () => void;
  onUpdateState: (updater: (prev: FamilyState) => FamilyState) => void;
  onSaveFirebaseConfig: (cfg: FirebaseWebConfig | null) => Promise<void>;
  onGoogleSignIn: () => Promise<void>;
  onGoogleSignOut: () => Promise<void>;
}

const FIRESTORE_RULES_SNIPPET = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /families/{userId} {
      allow get, create, update, delete: if request.auth != null && request.auth.uid == userId;
      allow list: if false;
    }
  }
}`;

export const ParentCorner: React.FC<ParentCornerProps> = ({
  state,
  cloudConfig,
  cloudUserEmail,
  cloudStatusMsg,
  needsStandaloneBrowser,
  onBack,
  onUpdateState,
  onSaveFirebaseConfig,
  onGoogleSignIn,
  onGoogleSignOut,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [tab, setTab] = useState<'stats' | 'profiles' | 'rewards' | 'cloud'>('stats');

  // New reward form
  const [newRewardTitle, setNewRewardTitle] = useState('');
  const [newRewardIcon, setNewRewardIcon] = useState('🍦');
  const [newRewardCost, setNewRewardCost] = useState(30);
  const [newRewardDesc, setNewRewardDesc] = useState('');

  // PIN change
  const [newPin, setNewPin] = useState(state.parentPin);
  const [voiceSummary, setVoiceSummary] = useState(() => getVietnameseVoiceSummary());

  // Cloud config form
  const [configText, setConfigText] = useState(
    cloudConfig ? JSON.stringify(cloudConfig, null, 2) : ''
  );
  const [configNotice, setConfigNotice] = useState('');
  const [copiedRules, setCopiedRules] = useState(false);

  const handlePinDigit = (digit: string) => {
    playClick(state.soundEnabled);
    if (pinInput.length >= 4) return;
    const next = pinInput + digit;
    setPinInput(next);
    setPinError(false);
    if (next.length === 4) {
      if (next === state.parentPin) {
        setUnlocked(true);
      } else {
        setPinError(true);
        setTimeout(() => setPinInput(''), 550);
      }
    }
  };

  const updateChild = (childId: string, updater: (c: ChildProfile) => ChildProfile) => {
    onUpdateState((prev) => ({
      ...prev,
      children: prev.children.map((c) => (c.id === childId ? updater(c) : c)),
    }));
  };

  const handleAddReward = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRewardTitle.trim()) return;
    const item: FamilyReward = {
      id: `rew-${Date.now()}`,
      title: newRewardTitle.trim(),
      icon: newRewardIcon || '🎁',
      cost: Math.max(5, Number(newRewardCost) || 30),
      description: newRewardDesc.trim() || 'Phần thưởng khích lệ từ Bố Mẹ!',
    };
    onUpdateState((prev) => ({ ...prev, rewards: [...prev.rewards, item] }));
    setNewRewardTitle('');
    setNewRewardDesc('');
  };

  const handleApproveRedemption = (redemptionId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      redemptions: prev.redemptions.map((r) =>
        r.id === redemptionId ? { ...r, status: 'approved' } : r
      ),
    }));
  };

  const handleSaveCloudCfg = async () => {
    const parsed = parseFirebaseConfigInput(configText);
    if (!parsed) {
      setConfigNotice('❌ Không đọc được cấu hình! Hãy dán đoạn firebaseConfig từ Firebase Console (có apiKey, authDomain, projectId, appId).');
      return;
    }
    await onSaveFirebaseConfig(parsed);
    setConfigNotice('✅ Đã lưu cấu hình Firebase thành công! Bây giờ bạn có thể bấm "Đăng nhập bằng Google" bên dưới.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hoc-vien-hai-the-gioi-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as FamilyState;
        if (parsed && Array.isArray(parsed.children) && parsed.children.length > 0) {
          onUpdateState(() => ({ ...parsed, updatedAt: Date.now() }));
          setConfigNotice('✅ Đã khôi phục dữ liệu gia đình từ file sao lưu!');
        }
      } catch {
        setConfigNotice('❌ File sao lưu không hợp lệ.');
      }
    };
    reader.readAsText(file);
  };

  if (!unlocked) {
    return (
      <div className="parent-pin-screen">
        <div className="parent-pin-card">
          <button className="btn-ghost pin-back" onClick={onBack}>
            <ArrowLeft size={18} /> Quay lại
          </button>
          <div className="pin-icon-circle">
            <KeyRound size={32} />
          </div>
          <h2>Góc Bố Mẹ</h2>
          <p>Nhập mã PIN 4 số để quản lý hồ sơ, quà thưởng và đồng bộ đám mây.</p>
          <p className="pin-default-hint">Mã PIN mặc định lần đầu: <strong>1234</strong></p>

          <div className={`pin-dots ${pinError ? 'shake' : ''}`}>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`pin-dot ${pinInput.length > i ? 'filled' : ''}`} />
            ))}
          </div>
          {pinError && <p className="error-text">Mã PIN chưa đúng, vui lòng thử lại!</p>}

          <div className="pin-keypad">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((k) => (
              <button
                key={k}
                id={`pin-key-${k}`}
                className="pin-key"
                onClick={() => {
                  if (k === 'C') setPinInput('');
                  else if (k === '⌫') setPinInput((p) => p.slice(0, -1));
                  else handlePinDigit(k);
                }}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="parent-shell">
      <header className="parent-topbar">
        <button id="btn-parent-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Về màn hình bé</span>
        </button>
        <h2>👨‍👩‍👧‍👦 Góc Bố Mẹ — Quản Lý Gia Đình</h2>
        <div className="parent-cloud-badge">
          <Cloud size={16} />
          <span>{cloudUserEmail ? `Đang đồng bộ: ${cloudUserEmail}` : 'Chế độ lưu trên máy'}</span>
        </div>
      </header>

      <nav className="parent-tabs">
        <button id="tab-parent-stats" className={`parent-tab ${tab === 'stats' ? 'active' : ''}`} onClick={() => setTab('stats')}>
          <BarChart3 size={18} /> Thống kê học tập
        </button>
        <button id="tab-parent-profiles" className={`parent-tab ${tab === 'profiles' ? 'active' : ''}`} onClick={() => setTab('profiles')}>
          <Users size={18} /> Hồ sơ & Bảo vệ mắt
        </button>
        <button id="tab-parent-rewards" className={`parent-tab ${tab === 'rewards' ? 'active' : ''}`} onClick={() => setTab('rewards')}>
          <Gift size={18} /> Kho quà gia đình
          {state.redemptions.filter((r) => r.status === 'pending').length > 0 && (
            <span className="pending-dot">
              {state.redemptions.filter((r) => r.status === 'pending').length}
            </span>
          )}
        </button>
        <button id="tab-parent-cloud" className={`parent-tab ${tab === 'cloud' ? 'active' : ''}`} onClick={() => setTab('cloud')}>
          <Cloud size={18} /> Đồng bộ đám mây (Miễn phí)
        </button>
      </nav>

      <main className="parent-content">
        {/* TAB 1: STATS */}
        {tab === 'stats' && (
          <div className="parent-section-stack">
            <div className="parent-two-col">
              {state.children.map((child) => {
                const subjects: SubjectId[] = ['math', 'vietnamese', 'english', 'logic'];
                return (
                  <div key={child.id} className="parent-card">
                    <div className="parent-child-head">
                      <img src={child.avatarUrl} alt={child.name} className="parent-mini-avatar" />
                      <div>
                        <h3>{child.name}</h3>
                        <p>{child.ageLabel} • Hiện có {child.currency} {child.theme === 'space' ? '💎' : '⭐'} • Chuỗi {child.streakDays} ngày</p>
                      </div>
                    </div>

                    <div className="subject-stat-list">
                      {subjects.map((sub) => {
                        const st = child.subjectStats[sub];
                        const pct = st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : 0;
                        return (
                          <div key={sub} className="stat-row">
                            <div className="stat-row-top">
                              <span>
                                {SUBJECT_META[sub].emoji} {SUBJECT_META[sub].name}
                              </span>
                              <span>
                                {st.lessonsCompleted} bài • {st.correct}/{st.attempted} đúng ({pct}%)
                              </span>
                            </div>
                            <div className="stat-bar">
                              <div className="stat-bar-fill" style={{ width: `${pct}%`, backgroundColor: SUBJECT_META[sub].accentColor }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="parent-card">
              <h3>📝 Lịch sử học gần đây</h3>
              {state.sessions.length === 0 ? (
                <p className="muted-text">Chưa có phiên học nào được ghi lại. Khi hai bé làm bài, kết quả sẽ hiển thị chi tiết tại đây.</p>
              ) : (
                <div className="session-list">
                  {state.sessions.slice(0, 12).map((s) => (
                    <div key={s.id} className="session-row">
                      <strong>{s.childName}</strong>
                      <span>
                        {s.subject === 'coop' ? '⚔️ Anh Em Hợp Sức' : `${SUBJECT_META[s.subject].emoji} ${SUBJECT_META[s.subject].name}`}
                      </span>
                      <span>
                        Đúng {s.correct}/{s.total} (+{s.earned})
                      </span>
                      <small>{new Date(s.timestamp).toLocaleString('vi-VN')}</small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PROFILES & SETTINGS */}
        {tab === 'profiles' && (
          <div className="parent-section-stack">
            <div className="parent-two-col">
              {state.children.map((child) => (
                <div key={child.id} className="parent-card">
                  <div className="parent-child-head">
                    <img src={child.avatarUrl} alt={child.name} className="parent-mini-avatar" />
                    <h3>Hồ sơ: {child.name}</h3>
                  </div>

                  <label className="form-field">
                    <span>Tên hiển thị trên màn hình "Con tên gì?"</span>
                    <input
                      type="text"
                      value={child.name}
                      maxLength={24}
                      onChange={(e) => updateChild(child.id, (c) => ({ ...c, name: e.target.value }))}
                    />
                  </label>

                  <label className="form-field">
                    <span>Nhãn độ tuổi / lớp</span>
                    <input
                      type="text"
                      value={child.ageLabel}
                      maxLength={32}
                      onChange={(e) => updateChild(child.id, (c) => ({ ...c, ageLabel: e.target.value }))}
                    />
                  </label>

                  <label className="form-field">
                    <span>Chương trình học</span>
                    <select
                      value={child.ageTrack}
                      onChange={(e) =>
                        updateChild(child.id, (c) => ({
                          ...c,
                          ageTrack: e.target.value as 'age6' | 'grade3',
                        }))
                      }
                    >
                      <option value="age6">Chương trình 6 tuổi (Tiền tiểu học / Lớp 1)</option>
                      <option value="grade3">Chương trình 8–9 tuổi (Lớp 3)</option>
                    </select>
                  </label>

                  <div className="toggle-row">
                    <label>
                      <input
                        type="checkbox"
                        checked={child.secretLockEnabled}
                        onChange={(e) =>
                          updateChild(child.id, (c) => ({ ...c, secretLockEnabled: e.target.checked }))
                        }
                      />
                      <span>Bật mật mã 2 hình bí mật (tránh anh/em vào nhầm)</span>
                    </label>
                  </div>

                  {child.secretLockEnabled && (
                    <div className="secret-config-box">
                      <span>Mật mã hiện tại: {child.secretEmojis.join(' + ')}</span>
                      <div className="mini-emoji-picker">
                        {LOCK_EMOJI_CHOICES.map((em) => (
                          <button
                            key={em}
                            type="button"
                            className="mini-emoji-btn"
                            onClick={() =>
                              updateChild(child.id, (c) => ({
                                ...c,
                                secretEmojis: [c.secretEmojis[1] || '⭐', em],
                              }))
                            }
                          >
                            {em}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="parent-card">
              <h3>🎯 Cấu hình Học tập &amp; Khóa Góc Sáng Tạo (kiểu vượt ải)</h3>
              <p className="muted-text" style={{ marginTop: 0 }}>
                Thiết lập số câu hỏi mỗi bài học và số câu trả lời đúng cần thiết để mở khóa dần 4 chặng của Góc Sáng Tạo.
              </p>

              <div className="settings-inline-grid">
                <label className="form-field">
                  <span>📝 Số câu hỏi mỗi bài học (5 – 30 câu)</span>
                  <div className="preset-number-row">
                    {[10, 15, 20, 25, 30].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`preset-num-btn ${state.questionsPerLesson === n ? 'active' : ''}`}
                        onClick={() =>
                          onUpdateState((prev) => ({ ...prev, questionsPerLesson: n }))
                        }
                      >
                        {n}
                      </button>
                    ))}
                    <input
                      id="input-questions-per-lesson"
                      type="number"
                      min={5}
                      max={30}
                      value={state.questionsPerLesson}
                      onChange={(e) => {
                        const v = Math.max(5, Math.min(30, Number(e.target.value) || 20));
                        onUpdateState((prev) => ({ ...prev, questionsPerLesson: v }));
                      }}
                      className="small-num-input"
                    />
                  </div>
                </label>

                <label className="form-field">
                  <span>🔐 Số câu ĐÚNG để mở khóa mỗi Chặng Góc Sáng Tạo</span>
                  <div className="preset-number-row">
                    {[10, 15, 20, 25, 30].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`preset-num-btn ${state.unlockCorrectStep === n ? 'active' : ''}`}
                        onClick={() =>
                          onUpdateState((prev) => ({ ...prev, unlockCorrectStep: n }))
                        }
                      >
                        {n}
                      </button>
                    ))}
                    <input
                      id="input-unlock-step"
                      type="number"
                      min={5}
                      max={50}
                      value={state.unlockCorrectStep}
                      onChange={(e) => {
                        const v = Math.max(5, Math.min(50, Number(e.target.value) || 20));
                        onUpdateState((prev) => ({ ...prev, unlockCorrectStep: v }));
                      }}
                      className="small-num-input"
                    />
                  </div>
                  <small className="muted-text">
                    Mốc mở khóa: Chặng 1 ({state.unlockCorrectStep} câu) → Chặng 2 ({state.unlockCorrectStep * 2} câu) → Chặng 3 ({state.unlockCorrectStep * 3} câu) → Chặng 4 ({state.unlockCorrectStep * 4} câu).
                  </small>
                </label>
              </div>

              <div className="toggle-row" style={{ marginTop: 8 }}>
                <label>
                  <input
                    id="chk-lock-creative"
                    type="checkbox"
                    checked={state.lockCreativeByLearning}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        lockCreativeByLearning: e.target.checked,
                      }))
                    }
                  />
                  <span>
                    Khóa Góc Sáng Tạo theo tiến độ học (bé phải trả lời đúng đủ câu mới được mở khóa từng chặng)
                  </span>
                </label>
              </div>
            </div>

            <div className="parent-card">
              <h3>🛡️ Bảo vệ mắt, Giọng đọc &amp; Mã PIN Bố Mẹ</h3>
              <div className="settings-inline-grid">
                <label className="form-field">
                  <span>Nhắc nghỉ mắt sau mỗi (phút)</span>
                  <select
                    value={state.eyeTimerMinutes}
                    onChange={(e) =>
                      onUpdateState((prev) => ({ ...prev, eyeTimerMinutes: Number(e.target.value) }))
                    }
                  >
                    <option value={15}>15 phút (Khuyên dùng cho bé 6 tuổi)</option>
                    <option value={20}>20 phút (Tiêu chuẩn)</option>
                    <option value={30}>30 phút</option>
                  </select>
                </label>

                <div className="form-field">
                  <span>Đổi mã PIN Góc Bố Mẹ (4 chữ số)</span>
                  <div className="inline-input-btn">
                    <input
                      type="text"
                      maxLength={4}
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    />
                    <button
                      className="btn-primary-sm"
                      disabled={newPin.length !== 4}
                      onClick={() => {
                        onUpdateState((prev) => ({ ...prev, parentPin: newPin }));
                      }}
                    >
                      Lưu PIN
                    </button>
                  </div>
                </div>
              </div>

              <div className="voice-setting-box">
                <div className="form-field" style={{ marginBottom: 0 }}>
                  <span>🗣️ Giọng đọc Tiếng Việt</span>
                  <div className="inline-input-btn">
                    <select
                      value={voiceSummary.mode}
                      onChange={(e) => {
                        const mode = e.target.value as VoiceMode;
                        setVoiceMode(mode);
                        setVoiceSummary(getVietnameseVoiceSummary());
                      }}
                    >
                      <option value="auto">
                        Tự động (Âm thanh Tiếng Việt tích hợp sẵn + Giọng Việt Online)
                      </option>
                      <option value="online">
                        Luôn dùng âm thanh Tiếng Việt chuẩn (Tích hợp + Online)
                      </option>
                      <option value="device">Ưu tiên giọng Tiếng Việt cài sẵn trên máy</option>
                    </select>
                    <button
                      type="button"
                      className="btn-secondary-sm"
                      onClick={() =>
                        speakText(
                          'Xin chào hai anh em! Đây là giọng đọc tiếng Việt của Học Viện Hai Thế Giới!',
                          'vi-VN',
                          true
                        )
                      }
                    >
                      <Volume2 size={16} /> Nghe thử
                    </button>
                  </div>
                  <small className="muted-text">
                    ✅ Đã tích hợp sẵn {voiceSummary.bundledClipCount} file giọng đọc Tiếng Việt &amp; Tiếng Anh chuẩn ngay trong ứng dụng.{' '}
                    {voiceSummary.hasDeviceViVoice
                      ? `(Thiết bị cũng có giọng Việt: ${voiceSummary.deviceVoiceName})`
                      : '(Các câu động tự động dùng giọng Tiếng Việt trực tuyến.)'}
                  </small>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FAMILY REWARDS */}
        {tab === 'rewards' && (
          <div className="parent-section-stack">
            {state.redemptions.length > 0 && (
              <div className="parent-card">
                <h3>🎟️ Phiếu đổi quà từ 2 bé</h3>
                <div className="redemption-list">
                  {state.redemptions.map((rd) => (
                    <div key={rd.id} className="redemption-row">
                      <div>
                        <strong>
                          {rd.rewardIcon} {rd.childName} muốn đổi "{rd.rewardTitle}"
                        </strong>
                        <small>
                          ({rd.cost} điểm • {new Date(rd.createdAt).toLocaleString('vi-VN')})
                        </small>
                      </div>
                      {rd.status === 'pending' ? (
                        <button
                          className="btn-primary-sm"
                          onClick={() => handleApproveRedemption(rd.id)}
                        >
                          <Check size={16} /> Đánh dấu đã thưởng
                        </button>
                      ) : (
                        <span className="status-tag approved">✅ Đã thưởng</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="parent-card">
              <h3>🎁 Danh sách phần thưởng gia đình</h3>
              <div className="reward-manage-list">
                {state.rewards.map((r) => (
                  <div key={r.id} className="reward-manage-row">
                    <span className="shop-item-icon">{r.icon}</span>
                    <div className="reward-manage-info">
                      <strong>{r.title}</strong>
                      <small>{r.description} • Giá: {r.cost} ⭐/💎</small>
                    </div>
                    <button
                      className="btn-tool btn-danger-soft"
                      onClick={() =>
                        onUpdateState((prev) => ({
                          ...prev,
                          rewards: prev.rewards.filter((item) => item.id !== r.id),
                        }))
                      }
                    >
                      <Trash2 size={15} /> Xóa
                    </button>
                  </div>
                ))}
              </div>

              <form className="add-reward-form" onSubmit={handleAddReward}>
                <h4>Thêm phần thưởng mới</h4>
                <div className="add-reward-grid">
                  <input
                    type="text"
                    placeholder="Biểu tượng (vd: 🍦)"
                    value={newRewardIcon}
                    onChange={(e) => setNewRewardIcon(e.target.value)}
                    className="icon-input"
                  />
                  <input
                    type="text"
                    placeholder="Tên phần thưởng (vd: Đi ăn kem tối thứ 6)"
                    value={newRewardTitle}
                    onChange={(e) => setNewRewardTitle(e.target.value)}
                    required
                  />
                  <input
                    type="number"
                    min={5}
                    max={500}
                    value={newRewardCost}
                    onChange={(e) => setNewRewardCost(Number(e.target.value))}
                    placeholder="Điểm"
                  />
                  <button type="submit" className="btn-primary-sm">
                    <Plus size={16} /> Thêm quà
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* TAB 4: CLOUD SYNC (FIREBASE SPARK FREE) */}
        {tab === 'cloud' && (
          <div className="parent-section-stack">
            <div className="parent-card">
              <h3>☁️ Đồng bộ đám mây bằng tài khoản Google (Firebase gói Spark — Miễn phí 100%)</h3>
              <p className="muted-text">
                Kết nối với dự án Firebase gói Spark (không cần thẻ tín dụng) để lưu tự động điểm thưởng, kho sticker, tranh tô màu và công trình xây khối giữa điện thoại, iPad và máy tính.
              </p>

              {cloudStatusMsg && <div className="cloud-status-banner">{cloudStatusMsg}</div>}

              {cloudConfig && (
                <div className="google-auth-box">
                  {cloudUserEmail ? (
                    <div className="signed-in-row">
                      <div>
                        <strong>✅ Đã đăng nhập: {cloudUserEmail}</strong>
                        <p>Dữ liệu hai bé đang được tự động sao lưu thời gian thực lên đám mây.</p>
                      </div>
                      <button className="btn-tool" onClick={onGoogleSignOut}>
                        <LogOut size={16} /> Đăng xuất
                      </button>
                    </div>
                  ) : (
                    <div className="signed-out-row">
                      <button id="btn-parent-google-signin" className="btn-primary" onClick={onGoogleSignIn}>
                        <Cloud size={18} /> Đăng nhập bằng Google để đồng bộ ngay
                      </button>
                      {needsStandaloneBrowser && (
                        <a
                          href={window.location.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary-sm"
                        >
                          <ExternalLink size={16} /> Mở trên trình duyệt để đăng nhập
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="firebase-setup-steps">
                <h4>Hướng dẫn nhanh 3 bước lấy mã Firebase Spark (1 phút, không cần thẻ):</h4>
                <ol>
                  <li>
                    Mở{' '}
                    <a
                      href="https://console.firebase.google.com/?utm_source=antigravity"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Firebase Console
                    </a>{' '}
                    → bấm <strong>Create a project</strong> (gói miễn phí Spark) → thêm ứng dụng <strong>Web (&lt;/&gt;)</strong> rồi copy đoạn <code>firebaseConfig</code> dán vào ô bên dưới.
                  </li>
                  <li>
                    Trong Firebase Console, vào <strong>Authentication → Sign-in method</strong> → bật <strong>Google</strong> (và thêm tên miền trang web vào mục Authorized domains).
                  </li>
                  <li>
                    Vào <strong>Firestore Database → Create database</strong> (chọn khu vực gần Việt Nam như <code>asia-southeast1</code>) → mở tab <strong>Rules</strong> và dán đoạn quy tắc bảo mật bên dưới để chỉ tài khoản của gia đình bạn mới đọc/ghi được dữ liệu.
                  </li>
                </ol>
              </div>

              <label className="form-field">
                <span>Dán đoạn cấu hình Firebase Web App (JSON hoặc mã JS firebaseConfig):</span>
                <textarea
                  rows={7}
                  placeholder={`{\n  "apiKey": "...",\n  "authDomain": "your-app.firebaseapp.com",\n  "projectId": "your-app",\n  "appId": "1:...:web:..."\n}`}
                  value={configText}
                  onChange={(e) => setConfigText(e.target.value)}
                />
              </label>

              {configNotice && <p className="config-notice">{configNotice}</p>}

              <div className="cloud-btn-row">
                <button id="btn-save-firebase-config" className="btn-primary-sm" onClick={handleSaveCloudCfg}>
                  Lưu cấu hình đám mây
                </button>
                {cloudConfig && (
                  <button
                    className="btn-tool btn-danger-soft"
                    onClick={async () => {
                      await onSaveFirebaseConfig(null);
                      setConfigText('');
                      setConfigNotice('Đã ngắt cấu hình đám mây, chuyển về lưu trên máy.');
                    }}
                  >
                    Ngắt kết nối
                  </button>
                )}
              </div>

              <div className="rules-copy-box">
                <div className="rules-copy-head">
                  <strong>🔒 Quy tắc bảo mật Firestore (dán vào tab Firestore → Rules):</strong>
                  <button
                    className="btn-tool"
                    onClick={() => {
                      navigator.clipboard?.writeText(FIRESTORE_RULES_SNIPPET);
                      setCopiedRules(true);
                      setTimeout(() => setCopiedRules(false), 2000);
                    }}
                  >
                    <Copy size={14} /> {copiedRules ? 'Đã chép!' : 'Sao chép Rules'}
                  </button>
                </div>
                <pre>{FIRESTORE_RULES_SNIPPET}</pre>
              </div>
            </div>

            <div className="parent-card">
              <h3>💾 Sao lưu thủ công (File JSON)</h3>
              <p className="muted-text">
                Bạn cũng có thể tải về file sao lưu hoặc nạp sang máy khác ngay lập tức mà không cần thiết lập gì thêm.
              </p>
              <div className="cloud-btn-row">
                <button className="btn-tool" onClick={handleExportJson}>
                  <Download size={16} /> Tải file sao lưu
                </button>
                <label className="btn-tool file-upload-label">
                  <Upload size={16} /> Nạp file sao lưu
                  <input type="file" accept="application/json" onChange={handleImportJson} hidden />
                </label>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
