import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  BookPlus,
  Check,
  Cloud,
  Copy,
  Download,
  ExternalLink,
  Gift,
  Image as ImageIcon,
  KeyRound,
  LogOut,
  Plus,
  Printer,
  Trash2,
  Trophy,
  Upload,
  Users,
  Volume2,
} from 'lucide-react';
import {
  AgeTrack,
  ChildProfile,
  CustomQuestionItem,
  FamilyReward,
  FamilyState,
  FirebaseWebConfig,
  SubjectId,
} from '../types';
import { ALL_SUBJECTS, LOCK_EMOJI_CHOICES, SUBJECT_META } from '../data/defaultState';
import { getGirlQuestions } from '../data/questionsGirl';
import { getBoyQuestions } from '../data/questionsBoy';
import { parseFirebaseConfigInput } from '../services/firebaseSync';
import {
  SAMPLE_CUSTOM_CSV,
  downloadCertificatePng,
  downloadWeeklyReportPng,
  parseCsvCustomQuestions,
  printA4Worksheet,
} from '../utils/parentExports';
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
  onStartWeeklyExamForChild: (childId: string) => void;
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
  onStartWeeklyExamForChild,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [tab, setTab] = useState<'stats' | 'profiles' | 'custom' | 'rewards' | 'cloud'>('stats');

  // Certificate & A4 Worksheet forms
  const [certChildId, setCertChildId] = useState(state.children[0]?.id || 'girl-6');
  const [certTitle, setCertTitle] = useState('BÉ CHĂM NGOAN HỌC GIỎI TUẦN NÀY');
  const [certPraise, setCertPraise] = useState(
    'Bố Mẹ rất tự hào vì con đã chăm chỉ luyện tập và vượt qua mọi thử thách!'
  );
  const [printChildId, setPrintChildId] = useState(state.children[0]?.id || 'girl-6');
  const [printSubject, setPrintSubject] = useState<SubjectId>('math');
  const [printCount, setPrintCount] = useState(15);

  // Custom question editor form
  const [cqTrack, setCqTrack] = useState<AgeTrack>('age6');
  const [cqSubject, setCqSubject] = useState<SubjectId>('math');
  const [cqPrompt, setCqPrompt] = useState('');
  const [cqOptA, setCqOptA] = useState('');
  const [cqOptB, setCqOptB] = useState('');
  const [cqOptC, setCqOptC] = useState('');
  const [cqOptD, setCqOptD] = useState('');
  const [cqCorrect, setCqCorrect] = useState(0);
  const [cqExplain, setCqExplain] = useState('');
  const [cqNotice, setCqNotice] = useState('');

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

  const handleAddCustomQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const opts = [cqOptA.trim(), cqOptB.trim(), cqOptC.trim(), cqOptD.trim()].filter(Boolean);
    if (!cqPrompt.trim() || opts.length < 2) {
      setCqNotice('⚠️ Hãy nhập nội dung câu hỏi và ít nhất 2 đáp án nhé!');
      return;
    }
    const safeCorrect = Math.min(opts.length - 1, cqCorrect);
    const newQ: CustomQuestionItem = {
      id: `custom-${Date.now()}`,
      subject: cqSubject,
      targetTrack: cqTrack,
      sourceTag: 'Đề Bố Mẹ Soạn',
      prompt: cqPrompt.trim(),
      options: opts,
      correctIndex: safeCorrect,
      hint: 'Đọc kỹ câu hỏi bố mẹ biên soạn nhé!',
      explanation: cqExplain.trim() || `Đáp án đúng là: ${opts[safeCorrect]}.`,
      createdAt: Date.now(),
    };
    onUpdateState((prev) => ({
      ...prev,
      customQuestions: [newQ, ...(prev.customQuestions || [])],
    }));
    setCqPrompt('');
    setCqOptA('');
    setCqOptB('');
    setCqOptC('');
    setCqOptD('');
    setCqExplain('');
    setCqNotice('✅ Đã thêm câu hỏi riêng! Câu này sẽ xuất hiện trong bài học của bé ngay.');
  };

  const handleImportCsv = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      let imported: CustomQuestionItem[] = [];
      if (file.name.endsWith('.json')) {
        try {
          const arr = JSON.parse(text);
          if (Array.isArray(arr)) {
            imported = arr
              .filter((x) => x && x.prompt && Array.isArray(x.options))
              .map((x, idx) => ({
                ...x,
                id: `custom-json-${Date.now()}-${idx}`,
                targetTrack: x.targetTrack || cqTrack,
                sourceTag: 'Đề Bố Mẹ Soạn',
                createdAt: Date.now(),
              }));
          }
        } catch {
          setCqNotice('❌ File JSON không hợp lệ.');
          return;
        }
      } else {
        imported = parseCsvCustomQuestions(text, cqTrack);
      }

      if (imported.length === 0) {
        setCqNotice('⚠️ Không đọc được câu hỏi nào từ file. Hãy tải file mẫu CSV để xem đúng định dạng.');
        return;
      }
      onUpdateState((prev) => ({
        ...prev,
        customQuestions: [...imported, ...(prev.customQuestions || [])],
      }));
      setCqNotice(`✅ Đã nhập thành công ${imported.length} câu hỏi vào kho đề riêng!`);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownloadSampleCsv = () => {
    const blob = new Blob(['\uFEFF' + SAMPLE_CUSTOM_CSV], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mau-cau-hoi-bo-me.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintA4 = () => {
    const targetChild = state.children.find((c) => c.id === printChildId) || state.children[0];
    if (!targetChild) return;
    const qs =
      targetChild.ageTrack === 'age6'
        ? getGirlQuestions(printSubject, printCount, state.customQuestions)
        : getBoyQuestions(printSubject, printCount, state.customQuestions);
    printA4Worksheet(targetChild, printSubject, qs);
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
      setConfigNotice('❌ Không đọc được cấu hình! Hãy dán đoạn firebaseConfig từ Firebase Console.');
      return;
    }
    await onSaveFirebaseConfig(parsed);
    setConfigNotice('✅ Đã lưu cấu hình Firebase thành công! Hãy bấm "Đăng nhập bằng Google" bên dưới.');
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
          <p>Nhập mã PIN 4 số để quản lý hồ sơ, đề thi, phiếu liên lạc và đồng bộ đám mây.</p>
          <p className="pin-default-hint">
            Mã PIN mặc định lần đầu: <strong>1234</strong>
          </p>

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

  const sessionLabel = (sub: string) => {
    if (sub === 'coop') return '🛡️ Hợp Sức Đánh Boss';
    if (sub === 'pk') return '⚔️ Đấu Trường 1v1';
    if (sub === 'writing') return '✍️ Tập Viết Ô Ly';
    if (sub === 'balance') return '⚖️ So Sánh Trực Quan';
    if (sub === 'exam') return '🏆 Kiểm Tra Cuối Tuần';
    if (sub === 'mistake-review') return '🧠 Ôn Câu Hay Sai';
    if (sub === 'honeycomb') return '🐝 Tổ Ong Tư Duy';
    if (sub === 'thinking-math') return '🧠 Xưởng Toán Tư Duy';
    if (sub === 'stem-coding') return '🤖 Đảo Lập Trình Robot & STEM';
    if (sub === 'vioedu-arena') return '🏆 Đấu Trường VioEdu Lớp 3';
    if (sub === 'practice-lab') return '🎙️ Thực Hành Nói & Kỹ Năng';
    if (sub === 'discovery') return '🌍 Phòng Lab Khám Phá';
    if (sub === 'english-studio') return '🗣️ Tiếng Anh Chuẩn (IPA/Truyện)';
    if (sub === 'arcade') return '🎮 Trò Chơi Trí Tuệ';
    const meta = SUBJECT_META[sub as SubjectId];
    return meta ? `${meta.emoji} ${meta.name}` : sub;
  };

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
        <button
          id="tab-parent-stats"
          className={`parent-tab ${tab === 'stats' ? 'active' : ''}`}
          onClick={() => setTab('stats')}
        >
          <BarChart3 size={18} /> Thống kê &amp; Xuất Phiếu
        </button>
        <button
          id="tab-parent-profiles"
          className={`parent-tab ${tab === 'profiles' ? 'active' : ''}`}
          onClick={() => setTab('profiles')}
        >
          <Users size={18} /> Hồ sơ &amp; Cài đặt học
        </button>
        <button
          id="tab-parent-custom"
          className={`parent-tab ${tab === 'custom' ? 'active' : ''}`}
          onClick={() => setTab('custom')}
        >
          <BookPlus size={18} /> Tự soạn đề &amp; Kiểm tra ({state.customQuestions.length})
        </button>
        <button
          id="tab-parent-rewards"
          className={`parent-tab ${tab === 'rewards' ? 'active' : ''}`}
          onClick={() => setTab('rewards')}
        >
          <Gift size={18} /> Kho quà gia đình
          {state.redemptions.filter((r) => r.status === 'pending').length > 0 && (
            <span className="pending-dot">
              {state.redemptions.filter((r) => r.status === 'pending').length}
            </span>
          )}
        </button>
        <button
          id="tab-parent-cloud"
          className={`parent-tab ${tab === 'cloud' ? 'active' : ''}`}
          onClick={() => setTab('cloud')}
        >
          <Cloud size={18} /> Đám mây (Miễn phí)
        </button>
      </nav>

      <main className="parent-content">
        {/* TAB 1: STATS, ZALO REPORT CARD, CERTIFICATE & A4 PRINT */}
        {tab === 'stats' && (
          <div className="parent-section-stack">
            <div className="parent-two-col">
              {state.children.map((child) => (
                <div key={child.id} className="parent-card">
                  <div className="parent-child-head">
                    <img src={child.avatarUrl} alt={child.name} className="parent-mini-avatar" />
                    <div>
                      <h3>{child.name}</h3>
                      <p>
                        {child.ageLabel} • {child.currency} {child.theme === 'space' ? '💎' : '⭐'} • Chuỗi {child.streakDays} ngày • 🧠 {child.mistakes.length} câu cần ôn
                      </p>
                    </div>
                  </div>

                  <div className="subject-stat-list">
                    {ALL_SUBJECTS.map((sub) => {
                      const st = child.subjectStats[sub] || {
                        attempted: 0,
                        correct: 0,
                        lessonsCompleted: 0,
                      };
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
                            <div
                              className="stat-bar-fill"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: SUBJECT_META[sub].accentColor,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Export Zalo Weekly Report, HD Certificate & A4 Worksheet */}
            <div className="parent-card">
              <h3>📸 Xuất Ảnh Phiếu Liên Lạc Zalo, Giấy Khen HD &amp; In Phiếu A4</h3>
              <div className="export-tools-grid">
                {/* Tool 1: Zalo Weekly Report */}
                <div className="export-tool-box">
                  <h4>📋 Phiếu Liên Lạc Tuần (Gửi Zalo)</h4>
                  <p className="muted-text">
                    Tổng hợp đầy đủ 5 môn học, tỷ lệ đúng, chuỗi ngày học và số câu hay sai của cả 2 bé thành 1 ảnh PNG sắc nét.
                  </p>
                  <button
                    id="btn-download-zalo-report"
                    className="btn-primary-sm"
                    onClick={() => downloadWeeklyReportPng(state)}
                  >
                    <ImageIcon size={16} /> Tải Ảnh Phiếu Liên Lạc Tuần
                  </button>
                </div>

                {/* Tool 2: HD Certificate */}
                <div className="export-tool-box">
                  <h4>🏅 Xuất Ảnh Giấy Khen Bé Ngoan (HD)</h4>
                  <div className="mini-form-stack">
                    <select value={certChildId} onChange={(e) => setCertChildId(e.target.value)}>
                      {state.children.map((c) => (
                        <option key={c.id} value={c.id}>
                          Tặng cho: {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={certTitle}
                      onChange={(e) => setCertTitle(e.target.value)}
                      placeholder="Danh hiệu (vd: Bé Chăm Ngoan Học Giỏi)"
                    />
                    <input
                      type="text"
                      value={certPraise}
                      onChange={(e) => setCertPraise(e.target.value)}
                      placeholder="Lời khen của Bố Mẹ..."
                    />
                    <button
                      id="btn-download-certificate"
                      className="btn-primary-sm"
                      onClick={() => {
                        const target =
                          state.children.find((c) => c.id === certChildId) || state.children[0];
                        if (target) downloadCertificatePng(target, certTitle, certPraise);
                      }}
                    >
                      <Award size={16} /> Tải Ảnh Giấy Khen HD
                    </button>
                  </div>
                </div>

                {/* Tool 3: Print A4 Worksheet */}
                <div className="export-tool-box">
                  <h4>🖨️ In Phiếu Bài Tập A4 Ra Giấy</h4>
                  <p className="muted-text">
                    Lấy ngẫu nhiên từ ngân hàng 4.700+ câu hỏi + kèm trang Đáp án riêng cho bố mẹ chấm!
                  </p>
                  <div className="mini-form-stack">
                    <select value={printChildId} onChange={(e) => setPrintChildId(e.target.value)}>
                      {state.children.map((c) => (
                        <option key={c.id} value={c.id}>
                          Học sinh: {c.name} ({c.ageLabel})
                        </option>
                      ))}
                    </select>
                    <div className="inline-two-selects">
                      <select
                        value={printSubject}
                        onChange={(e) => setPrintSubject(e.target.value as SubjectId)}
                      >
                        {ALL_SUBJECTS.map((s) => (
                          <option key={s} value={s}>
                            {SUBJECT_META[s].emoji} {SUBJECT_META[s].name}
                          </option>
                        ))}
                      </select>
                      <select
                        value={printCount}
                        onChange={(e) => setPrintCount(Number(e.target.value))}
                      >
                        <option value={10}>10 câu</option>
                        <option value={15}>15 câu</option>
                        <option value={20}>20 câu</option>
                      </select>
                    </div>
                    <button
                      id="btn-print-a4"
                      className="btn-secondary-sm"
                      onClick={handlePrintA4}
                    >
                      <Printer size={16} /> Mở Trang In Phiếu A4
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="parent-card">
              <h3>📝 Lịch sử học gần đây</h3>
              {state.sessions.length === 0 ? (
                <p className="muted-text">
                  Chưa có phiên học nào được ghi lại. Khi hai bé làm bài, kết quả sẽ hiển thị chi tiết tại đây.
                </p>
              ) : (
                <div className="session-list">
                  {state.sessions.slice(0, 15).map((s) => (
                    <div key={s.id} className="session-row">
                      <strong>{s.childName}</strong>
                      <span>{sessionLabel(s.subject)}</span>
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
                      onChange={(e) =>
                        updateChild(child.id, (c) => ({ ...c, ageLabel: e.target.value }))
                      }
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
                      <option value="age6">Chương trình 5 tuổi (Tiền tiểu học)</option>
                      <option value="grade3">Chương trình 8–9 tuổi (Lớp 3)</option>
                    </select>
                  </label>

                  <div className="toggle-row">
                    <label>
                      <input
                        type="checkbox"
                        checked={child.secretLockEnabled}
                        onChange={(e) =>
                          updateChild(child.id, (c) => ({
                            ...c,
                            secretLockEnabled: e.target.checked,
                          }))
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
              <h3>🎯 Cấu hình Học tập, Chống Bấm Bừa &amp; Khóa Góc Sáng Tạo</h3>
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
                    Chặng 1 ({state.unlockCorrectStep} câu) → Chặng 2 ({state.unlockCorrectStep * 2}) → Chặng 3 ({state.unlockCorrectStep * 3}) → Chặng 4 ({state.unlockCorrectStep * 4}).
                  </small>
                </label>
              </div>

              <div className="toggle-row" style={{ marginTop: 10 }}>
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
                    Khóa Góc Sáng Tạo &amp; Thư Viện Truyện theo tiến độ học (vượt ải như Candy Crush)
                  </span>
                </label>
              </div>

              <div className="toggle-row" style={{ marginTop: 8 }}>
                <label>
                  <input
                    id="chk-anti-guessing"
                    type="checkbox"
                    checked={state.antiGuessingEnabled}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        antiGuessingEnabled: e.target.checked,
                      }))
                    }
                  />
                  <span>
                    🛡️ Bật chế độ Chống Bấm Bừa (chờ 2–3 giây khi chọn sai trong bài học &amp; Đấu trường 1v1)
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
                    <option value={15}>15 phút (Khuyên dùng cho bé 5 tuổi)</option>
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
                      onClick={() => onUpdateState((prev) => ({ ...prev, parentPin: newPin }))}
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
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CUSTOM QUESTIONS & WEEKLY EXAMS */}
        {tab === 'custom' && (
          <div className="parent-section-stack">
            {/* Weekly Exam Launcher & Config */}
            <div className="parent-card">
              <h3>🏆 Bài Kiểm Tra Cuối Tuần (15 câu tổng hợp cả 5 môn)</h3>
              <p className="muted-text" style={{ marginTop: 0 }}>
                Nếu bé đạt từ mốc điểm quy định trở lên, bé sẽ nhận thưởng nóng <strong>+20 ⭐/💎</strong> và <strong>+1 🎟️ Vé Vòng Quay May Mắn</strong>!
              </p>

              <div className="exam-config-row">
                <div className="form-field" style={{ marginBottom: 0 }}>
                  <span>Mốc điểm đạt (mở vé Vòng Quay):</span>
                  <div className="preset-number-row">
                    {[60, 70, 80, 90].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        className={`preset-num-btn ${state.weeklyExamPassPercent === pct ? 'active' : ''}`}
                        onClick={() =>
                          onUpdateState((prev) => ({ ...prev, weeklyExamPassPercent: pct }))
                        }
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>
                </div>

                <div className="exam-launch-group">
                  {state.children.map((c) => (
                    <button
                      key={c.id}
                      className="btn-primary-sm"
                      onClick={() => onStartWeeklyExamForChild(c.id)}
                    >
                      <Trophy size={16} /> Cho {c.name} thi ngay
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Parent Custom Question Creator */}
            <div className="parent-card">
              <div className="custom-q-header">
                <div>
                  <h3>📝 Bố Mẹ Tự Soạn Câu Hỏi Riêng (Ôn đề trên lớp)</h3>
                  <p className="muted-text" style={{ margin: '4px 0 0' }}>
                    Câu hỏi bố mẹ thêm sẽ tự động xuất hiện ưu tiên trong bài học của bé và đồng bộ lên mây!
                  </p>
                </div>
                <div className="cloud-btn-row">
                  <button type="button" className="btn-tool" onClick={handleDownloadSampleCsv}>
                    <Download size={15} /> Tải file mẫu CSV
                  </button>
                  <label className="btn-tool file-upload-label">
                    <Upload size={15} /> Nhập CSV / JSON
                    <input
                      type="file"
                      accept=".csv,.json,text/csv,application/json"
                      onChange={handleImportCsv}
                      hidden
                    />
                  </label>
                </div>
              </div>

              <form className="custom-q-form" onSubmit={handleAddCustomQuestion}>
                <div className="settings-inline-grid">
                  <label className="form-field">
                    <span>Dành cho bé:</span>
                    <select
                      value={cqTrack}
                      onChange={(e) => setCqTrack(e.target.value as AgeTrack)}
                    >
                      <option value="age6">Bé 5 tuổi (Tiền tiểu học)</option>
                      <option value="grade3">Bé 8–9 tuổi (Lớp 3)</option>
                    </select>
                  </label>
                  <label className="form-field">
                    <span>Môn học:</span>
                    <select
                      value={cqSubject}
                      onChange={(e) => setCqSubject(e.target.value as SubjectId)}
                    >
                      {ALL_SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {SUBJECT_META[s].emoji} {SUBJECT_META[s].name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="form-field">
                  <span>Nội dung câu hỏi:</span>
                  <input
                    type="text"
                    placeholder="Ví dụ: Một hình chữ nhật có chiều dài 8cm, chiều rộng 5cm. Chu vi là bao nhiêu?"
                    value={cqPrompt}
                    onChange={(e) => setCqPrompt(e.target.value)}
                    required
                  />
                </label>

                <div className="custom-opts-grid">
                  <input
                    type="text"
                    placeholder="Đáp án A *"
                    value={cqOptA}
                    onChange={(e) => setCqOptA(e.target.value)}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Đáp án B *"
                    value={cqOptB}
                    onChange={(e) => setCqOptB(e.target.value)}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Đáp án C (tùy chọn)"
                    value={cqOptC}
                    onChange={(e) => setCqOptC(e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Đáp án D (tùy chọn)"
                    value={cqOptD}
                    onChange={(e) => setCqOptD(e.target.value)}
                  />
                </div>

                <div className="settings-inline-grid">
                  <label className="form-field">
                    <span>Đáp án đúng là:</span>
                    <select
                      value={cqCorrect}
                      onChange={(e) => setCqCorrect(Number(e.target.value))}
                    >
                      <option value={0}>Đáp án A</option>
                      <option value={1}>Đáp án B</option>
                      <option value={2}>Đáp án C</option>
                      <option value={3}>Đáp án D</option>
                    </select>
                  </label>
                  <label className="form-field">
                    <span>Giải thích ngắn (hiển thị sau khi bé chọn):</span>
                    <input
                      type="text"
                      placeholder="Ví dụ: Chu vi = (8 + 5) × 2 = 26 cm."
                      value={cqExplain}
                      onChange={(e) => setCqExplain(e.target.value)}
                    />
                  </label>
                </div>

                {cqNotice && <p className="config-notice">{cqNotice}</p>}

                <button id="btn-add-custom-q" type="submit" className="btn-primary-sm">
                  <Plus size={16} /> Lưu câu hỏi vào kho đề gia đình
                </button>
              </form>

              {state.customQuestions.length > 0 && (
                <div className="custom-q-list">
                  <h4>Danh sách câu hỏi bố mẹ đã soạn ({state.customQuestions.length}):</h4>
                  {state.customQuestions.map((q) => (
                    <div key={q.id} className="reward-manage-row">
                      <span className="shop-item-icon">{SUBJECT_META[q.subject]?.emoji || '📝'}</span>
                      <div className="reward-manage-info">
                        <strong>
                          [{q.targetTrack === 'age6' ? '5 tuổi' : 'Lớp 3'}] {q.prompt}
                        </strong>
                        <small>
                          Đáp án đúng: <strong>{q.options[q.correctIndex]}</strong> • {q.explanation}
                        </small>
                      </div>
                      <button
                        className="btn-tool btn-danger-soft"
                        onClick={() =>
                          onUpdateState((prev) => ({
                            ...prev,
                            customQuestions: prev.customQuestions.filter((item) => item.id !== q.id),
                          }))
                        }
                      >
                        <Trash2 size={15} /> Xóa
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: FAMILY REWARDS */}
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
                      <small>
                        {r.description} • Giá: {r.cost} ⭐/💎
                      </small>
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

        {/* TAB 5: CLOUD SYNC (FIREBASE SPARK FREE) */}
        {tab === 'cloud' && (
          <div className="parent-section-stack">
            <div className="parent-card">
              <h3>☁️ Đồng bộ đám mây bằng tài khoản Google (Firebase gói Spark — Miễn phí 100%)</h3>
              <p className="muted-text">
                Kết nối với dự án Firebase gói Spark (không cần thẻ tín dụng) để lưu tự động điểm thưởng, thú cưng, câu hỏi tự soạn, kho sticker và công trình xây khối giữa điện thoại, iPad và máy tính.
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
                      <button
                        id="btn-parent-google-signin"
                        className="btn-primary"
                        onClick={onGoogleSignIn}
                      >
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
                    Vào <strong>Firestore Database → Create database</strong> → mở tab <strong>Rules</strong> và dán quy tắc bảo mật bên dưới.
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
                <button
                  id="btn-save-firebase-config"
                  className="btn-primary-sm"
                  onClick={handleSaveCloudCfg}
                >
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
                Bạn cũng có thể tải về file sao lưu hoặc nạp sang máy khác ngay lập tức.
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
