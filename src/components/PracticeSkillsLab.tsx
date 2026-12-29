import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  Volume2,
  Zap,
} from 'lucide-react';
import { ChildProfile } from '../types';
import {
  DOT_TO_DOT_PUZZLES,
  generateSprintQuestion,
  matchSpeechResult,
  ROOM_TIDY_ITEMS,
  ROOM_ZONES,
  RoomZoneId,
  SPEECH_AGE5_EN,
  SPEECH_AGE5_VI,
  SPEECH_GRADE3_EN,
  SpeechPromptItem,
  SprintQuestion,
} from '../data/practiceLabData';
import { playClick, playCorrect, playFanfare, playWrong, speakText, stopSpeaking } from '../utils/sound';

interface PracticeSkillsLabProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onAwardLearning: (correct: number, total: number, earned: number) => void;
}

type LabTab = 'speech' | 'lifesim' | 'reflex';

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function createSpeechRecognition(): BrowserSpeechRecognition | null {
  const w = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognition;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
  };
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

export const PracticeSkillsLab: React.FC<PracticeSkillsLabProps> = ({
  child,
  soundEnabled,
  onBack,
  onAwardLearning,
}) => {
  const isSpace = child.theme === 'space';
  const isAge5 = child.ageTrack === 'age6';
  const currencyEmoji = isSpace ? '💎' : '⭐';

  const [tab, setTab] = useState<LabTab>('speech');
  const [sessionToast, setSessionToast] = useState('');

  const showToast = (msg: string) => {
    setSessionToast(msg);
    window.setTimeout(() => setSessionToast(''), 3500);
  };

  // ==========================================================================
  // TAB 1: MICROPHONE SPEECH PRACTICE
  // ==========================================================================
  const [speechSub, setSpeechSub] = useState<'vi' | 'en'>(isAge5 ? 'vi' : 'en');
  const speechDeck: SpeechPromptItem[] = isAge5
    ? speechSub === 'vi'
      ? SPEECH_AGE5_VI
      : SPEECH_AGE5_EN
    : SPEECH_GRADE3_EN;

  const [spIdx, setSpIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [heardText, setHeardText] = useState('');
  const [spStatus, setSpStatus] = useState<'idle' | 'pass' | 'retry' | 'unsupported'>('idle');
  const [spScore, setSpScore] = useState(0);
  const recRef = useRef<BrowserSpeechRecognition | null>(null);

  const curSpeech = speechDeck[spIdx % speechDeck.length];

  useEffect(() => {
    setSpIdx(0);
    setHeardText('');
    setSpStatus('idle');
    setListening(false);
  }, [speechSub, isAge5]);

  useEffect(() => {
    return () => {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
      stopSpeaking();
    };
  }, []);

  const handleStartMic = () => {
    if (listening) {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
      setListening(false);
      return;
    }
    const rec = createSpeechRecognition();
    if (!rec) {
      setSpStatus('unsupported');
      return;
    }
    playClick(soundEnabled);
    recRef.current = rec;
    rec.lang = curSpeech.lang;
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    setListening(true);
    setHeardText('');
    setSpStatus('idle');

    rec.onresult = (e) => {
      let matched = false;
      let bestTranscript = '';
      const firstResult = e.results?.[0];
      if (firstResult) {
        for (let i = 0; i < firstResult.length; i++) {
          const t = firstResult[i]?.transcript || '';
          if (!bestTranscript) bestTranscript = t;
          if (matchSpeechResult(t, curSpeech)) {
            matched = true;
            bestTranscript = t;
            break;
          }
        }
      }
      setHeardText(bestTranscript);
      setListening(false);
      if (matched) {
        playCorrect(soundEnabled);
        setSpStatus('pass');
        setSpScore((s) => s + 1);
        onAwardLearning(1, 1, 4);
      } else {
        playWrong(soundEnabled);
        setSpStatus('retry');
      }
    };

    rec.onerror = () => {
      setListening(false);
      setSpStatus('unsupported');
    };

    rec.onend = () => {
      setListening(false);
    };

    try {
      rec.start();
    } catch {
      setListening(false);
      setSpStatus('unsupported');
    }
  };

  const handleSelfConfirmSpeech = () => {
    playCorrect(soundEnabled);
    setSpStatus('pass');
    setSpScore((s) => s + 1);
    onAwardLearning(1, 1, 3);
  };

  const handleNextSpeech = () => {
    playClick(soundEnabled);
    setSpIdx((i) => (i + 1) % speechDeck.length);
    setHeardText('');
    setSpStatus('idle');
  };

  // ==========================================================================
  // TAB 2: LIFE SKILLS INTERACTIVE SIMULATIONS
  // ==========================================================================
  const [simMode, setSimMode] = useState<'wash' | 'brush' | 'tidy'>('wash');

  // 2A. Handwashing 5-Step Simulation
  const [washStep, setWashStep] = useState(0); // 0..4 steps, 5 = done
  const [germsLeft, setGermsLeft] = useState<number[]>([0, 1, 2, 3, 4, 5, 6, 7]);
  const WASH_STEPS = [
    { icon: '💧', title: 'Bước 1: Làm ướt tay dưới vòi nước sạch', btn: 'Mở vòi làm ướt tay 💧' },
    { icon: '🧼', title: 'Bước 2: Lấy xà phòng thơm thoa tạo bọt', btn: 'Xoa xà phòng tạo bọt 🫧' },
    { icon: '🦠', title: 'Bước 3: Chạm chà sạch hết 8 bạn vi khuẩn xanh trên tay!', btn: '' },
    { icon: '🚿', title: 'Bước 4: Xả sạch hết bọt xà phòng dưới vòi nước', btn: 'Xả sạch dưới vòi nước 🚿' },
    { icon: '🧻', title: 'Bước 5: Lau khô tay bằng khăn sạch tinh tươm', btn: 'Lau khô bằng khăn sạch 🧻' },
  ];

  const resetWash = () => {
    setWashStep(0);
    setGermsLeft([0, 1, 2, 3, 4, 5, 6, 7]);
  };

  const handleScrubGerm = (germId: number) => {
    if (washStep !== 2) return;
    playCorrect(soundEnabled);
    setGermsLeft((prev) => {
      const next = prev.filter((g) => g !== germId);
      if (next.length === 0) {
        setWashStep(3);
        speakText('Tuyệt quá! Vi khuẩn đã bị đánh bay hết rồi! Giờ con xả nước sạch nhé!', 'vi-VN', soundEnabled);
      }
      return next;
    });
  };

  const advanceWashStep = () => {
    playCorrect(soundEnabled);
    if (washStep === 4) {
      setWashStep(5);
      playFanfare(soundEnabled);
      onAwardLearning(3, 3, 10);
      showToast(`🧼 Hoàn thành 5 bước rửa tay! +10 ${currencyEmoji}`);
    } else {
      setWashStep((s) => s + 1);
    }
  };

  // 2B. Tooth Brushing Simulation (8 dirty teeth -> scrub clean!)
  const [dirtyTeeth, setDirtyTeeth] = useState<number[]>([0, 1, 2, 3, 4, 5, 6, 7]);
  const [brushDone, setBrushDone] = useState(false);

  const handleBrushTooth = (toothIdx: number) => {
    if (!dirtyTeeth.includes(toothIdx)) return;
    playCorrect(soundEnabled);
    setDirtyTeeth((prev) => {
      const next = prev.filter((t) => t !== toothIdx);
      if (next.length === 0 && !brushDone) {
        setBrushDone(true);
        playFanfare(soundEnabled);
        onAwardLearning(3, 3, 10);
        showToast(`🦷 Hàm răng trắng sáng không sâu răng! +10 ${currencyEmoji}`);
      }
      return next;
    });
  };

  // 2C. Room Tidying Simulation
  const [tidyRemaining, setTidyRemaining] = useState(ROOM_TIDY_ITEMS);
  const [pickedItemId, setPickedItemId] = useState<string | null>(ROOM_TIDY_ITEMS[0].id);
  const [tidyFeedback, setTidyFeedback] = useState('');

  const handleDropToZone = (zoneId: RoomZoneId) => {
    if (!pickedItemId) return;
    const item = tidyRemaining.find((i) => i.id === pickedItemId);
    if (!item) return;
    if (item.zone === zoneId) {
      playCorrect(soundEnabled);
      const nextList = tidyRemaining.filter((i) => i.id !== item.id);
      setTidyRemaining(nextList);
      setPickedItemId(nextList[0]?.id || null);
      setTidyFeedback(`✅ Chuẩn quá! Đã cất ${item.emoji} ${item.name} đúng chỗ!`);
      if (nextList.length === 0) {
        playFanfare(soundEnabled);
        onAwardLearning(4, 4, 12);
        showToast(`🧹 Căn phòng sạch bong gọn gàng! +12 ${currencyEmoji}`);
      }
    } else {
      playWrong(soundEnabled);
      setTidyFeedback(`Ồ! ${item.emoji} ${item.name} chưa đúng ngăn đó, con chọn chỗ khác nhé!`);
    }
  };

  // ==========================================================================
  // TAB 3A (5yo): DOT-TO-DOT 1 -> 10
  // ==========================================================================
  const [dotIdx, setDotIdx] = useState(0);
  const curDot = DOT_TO_DOT_PUZZLES[dotIdx];
  const [dotStep, setDotStep] = useState(1); // next number to tap (1..points.length)
  const [dotDone, setDotDone] = useState(false);

  const handleTapDot = (num: number) => {
    if (dotDone) return;
    if (num === dotStep) {
      playCorrect(soundEnabled);
      speakText(`Số ${num}`, 'vi-VN', soundEnabled);
      if (num === curDot.points.length) {
        setDotDone(true);
        playFanfare(soundEnabled);
        onAwardLearning(3, 3, 10);
        showToast(`⭐ Tuyệt vời! Con đã vẽ xong ${curDot.emoji} ${curDot.title}! +10 ${currencyEmoji}`);
      } else {
        setDotStep(num + 1);
      }
    } else {
      playWrong(soundEnabled);
    }
  };

  // ==========================================================================
  // TAB 3B (Grade 3): 60-SECOND MENTAL MATH SPRINT ("NHANH NHƯ CHỚP")
  // ==========================================================================
  const [sprintRunning, setSprintRunning] = useState(false);
  const [sprintTime, setSprintTime] = useState(60);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintStreak, setSprintStreak] = useState(0);
  const [sprintBest, setSprintBest] = useState(0);
  const [sprintQ, setSprintQ] = useState<SprintQuestion>(() => generateSprintQuestion(0));
  const [sprintSeq, setSprintSeq] = useState(1);
  const [sprintFinished, setSprintFinished] = useState(false);

  useEffect(() => {
    if (!sprintRunning) return;
    const t = window.setInterval(() => {
      setSprintTime((sec) => {
        if (sec <= 1) {
          window.clearInterval(t);
          setSprintRunning(false);
          setSprintFinished(true);
          return 0;
        }
        return sec - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [sprintRunning]);

  useEffect(() => {
    if (sprintFinished && sprintScore > 0) {
      playFanfare(soundEnabled);
      setSprintBest((b) => Math.max(b, sprintScore));
      const earned = Math.min(40, sprintScore * 2 + 5);
      onAwardLearning(Math.min(15, sprintScore), Math.min(15, sprintScore), earned);
      showToast(`⚡ Nhanh Như Chớp: Đúng ${sprintScore} câu trong 60s! +${earned} ${currencyEmoji}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sprintFinished]);

  const startSprint = () => {
    playClick(soundEnabled);
    setSprintScore(0);
    setSprintStreak(0);
    setSprintTime(60);
    setSprintFinished(false);
    setSprintRunning(true);
    setSprintQ(generateSprintQuestion(sprintSeq));
    setSprintSeq((s) => s + 1);
  };

  const handleSprintPick = (val: number) => {
    if (!sprintRunning) return;
    if (val === sprintQ.answer) {
      playCorrect(soundEnabled);
      setSprintScore((s) => s + 1);
      setSprintStreak((st) => st + 1);
    } else {
      playWrong(soundEnabled);
      setSprintStreak(0);
    }
    setSprintQ(generateSprintQuestion(sprintSeq));
    setSprintSeq((s) => s + 1);
  };

  return (
    <div className={`quiz-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="quiz-topbar">
        <button id="btn-practice-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <div className="quiz-progress-wrap">
          <div className="quiz-progress-label">
            <span>🎙️ Phòng Thực Hành Nói, Kỹ Năng &amp; Phản Xạ</span>
            <span>{isAge5 ? '5 tuổi • Tiền tiểu học' : 'Lớp 3 • 8–9 tuổi'}</span>
          </div>
        </div>
        <div className="combo-pill">✨ Học + Thưởng {currencyEmoji}</div>
      </header>

      {sessionToast && <div className="practice-toast">{sessionToast}</div>}

      <div className="plab-container">
        {/* 3 Clean Tabs */}
        <div className="plab-tabs">
          <button
            id="tab-plab-speech"
            type="button"
            className={`plab-tab ${tab === 'speech' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('speech');
            }}
          >
            🎙️ Luyện Nói Micro
          </button>
          <button
            id="tab-plab-lifesim"
            type="button"
            className={`plab-tab ${tab === 'lifesim' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('lifesim');
            }}
          >
            🧼 Thực Hành Kỹ Năng
          </button>
          <button
            id="tab-plab-reflex"
            type="button"
            className={`plab-tab ${tab === 'reflex' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('reflex');
            }}
          >
            {isAge5 ? '⭐ Nối Số 1 → 10' : '⚡ Nhanh Như Chớp 60s'}
          </button>
        </div>

        {/* === TAB 1: MICROPHONE SPEECH PRACTICE === */}
        {tab === 'speech' && (
          <section className="tm-stage-card">
            <div className="tm-stage-top">
              <span className="tm-pill">
                🎙️ {isAge5 ? 'Bé Tập Nói Qua Micro' : 'Phát Âm Tiếng Anh Global Success'} • Đã đạt: {spScore}
              </span>
              {isAge5 && (
                <div className="plab-subswitch">
                  <button
                    type="button"
                    className={`mini-chip-btn ${speechSub === 'vi' ? 'active' : ''}`}
                    onClick={() => setSpeechSub('vi')}
                  >
                    🇻🇳 Tiếng Việt
                  </button>
                  <button
                    type="button"
                    className={`mini-chip-btn ${speechSub === 'en' ? 'active' : ''}`}
                    onClick={() => setSpeechSub('en')}
                  >
                    🇬🇧 Tiếng Anh
                  </button>
                </div>
              )}
            </div>

            <div className="speech-card-center">
              <div className="speech-big-emoji">{curSpeech.emoji}</div>
              <h2 className="speech-target-phrase">"{curSpeech.targetText}"</h2>
              {curSpeech.meaningVi && <p className="speech-meaning">({curSpeech.meaningVi})</p>}

              <div className="speech-btn-row">
                <button
                  type="button"
                  className="btn-speak"
                  onClick={() => speakText(curSpeech.targetText, curSpeech.lang, true)}
                >
                  <Volume2 size={20} /> Nghe đọc mẫu
                </button>

                <button
                  id="btn-mic-record"
                  type="button"
                  className={`btn-mic-main ${listening ? 'recording' : ''}`}
                  onClick={handleStartMic}
                >
                  {listening ? <MicOff size={20} /> : <Mic size={20} />}
                  <span>{listening ? 'Đang nghe... (Nói to nào!)' : 'Bấm Micro để đọc'}</span>
                </button>
              </div>

              {heardText && (
                <div className="heard-chip">
                  🎧 Máy nghe được: <strong>"{heardText}"</strong>
                </div>
              )}

              {spStatus === 'pass' && (
                <div className="tm-feedback correct">
                  <CheckCircle2 size={22} />
                  <span>Tuyệt vời! Con phát âm rõ ràng lắm! +4 {currencyEmoji}</span>
                </div>
              )}

              {spStatus === 'retry' && (
                <div className="tm-feedback wrong">
                  <span>Gần đúng rồi! Bấm "Nghe đọc mẫu" rồi đọc chậm, rõ từng tiếng lại nhé!</span>
                </div>
              )}

              {spStatus === 'unsupported' && (
                <div className="hint-bubble">
                  💡 Trình duyệt hoặc thiết bị hiện chưa cấp quyền Micro. Con cứ bấm <strong>Nghe đọc mẫu</strong> rồi đọc to cùng bố mẹ và bấm nút xác nhận bên dưới nhé!
                </div>
              )}

              <div className="tm-action-row" style={{ justifyContent: 'center' }}>
                {spStatus !== 'pass' && (
                  <button
                    id="btn-speech-self-ok"
                    type="button"
                    className="btn-secondary-sm"
                    onClick={handleSelfConfirmSpeech}
                  >
                    ✅ Con đã đọc to rồi (+3 {currencyEmoji})
                  </button>
                )}
                <button id="btn-speech-next" type="button" className="btn-primary" onClick={handleNextSpeech}>
                  Từ tiếp theo <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* === TAB 2: LIFE SKILLS INTERACTIVE SIMULATIONS === */}
        {tab === 'lifesim' && (
          <section className="tm-stage-card">
            <div className="plab-subswitch" style={{ justifyContent: 'center' }}>
              <button
                id="sim-wash"
                type="button"
                className={`mini-chip-btn ${simMode === 'wash' ? 'active' : ''}`}
                onClick={() => setSimMode('wash')}
              >
                🧼 Rửa Tay 5 Bước
              </button>
              <button
                id="sim-brush"
                type="button"
                className={`mini-chip-btn ${simMode === 'brush' ? 'active' : ''}`}
                onClick={() => setSimMode('brush')}
              >
                🦷 Đánh Răng Sạch Sâu
              </button>
              <button
                id="sim-tidy"
                type="button"
                className={`mini-chip-btn ${simMode === 'tidy' ? 'active' : ''}`}
                onClick={() => setSimMode('tidy')}
              >
                🧹 Dọn Phòng Gọn Gàng
              </button>
            </div>

            {simMode === 'wash' && (
              <div className="sim-panel">
                <div className="wash-steps-bar">
                  {WASH_STEPS.map((st, i) => (
                    <span
                      key={i}
                      className={`wash-step-dot ${i < washStep ? 'done' : i === washStep ? 'active' : ''}`}
                    >
                      {st.icon} B{i + 1}
                    </span>
                  ))}
                </div>

                {washStep < 5 ? (
                  <>
                    <h3 className="tm-prompt" style={{ textAlign: 'center' }}>
                      {WASH_STEPS[washStep].title}
                    </h3>

                    <div className={`hand-wash-stage step-${washStep}`}>
                      <div className="big-hand-emoji" aria-hidden="true">
                        🖐️
                      </div>
                      {washStep >= 1 && washStep <= 3 && (
                        <div className="soap-bubbles-overlay" aria-hidden="true">
                          🫧 🫧 🫧
                        </div>
                      )}
                      {washStep === 2 && (
                        <div className="germs-grid">
                          {germsLeft.map((gid) => (
                            <button
                              key={gid}
                              id={`germ-btn-${gid}`}
                              type="button"
                              className="germ-blob-btn"
                              onClick={() => handleScrubGerm(gid)}
                              aria-label="Chà sạch vi khuẩn"
                            >
                              🦠
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {washStep !== 2 && (
                      <div className="tm-action-row" style={{ justifyContent: 'center' }}>
                        <button
                          id="btn-wash-step"
                          type="button"
                          className="btn-primary"
                          onClick={advanceWashStep}
                        >
                          {WASH_STEPS[washStep].btn}
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="sim-victory-box">
                    <div className="big-hand-emoji">✨🖐️✨</div>
                    <h3>Tuyệt vời! Đôi bàn tay sạch thơm không còn vi khuẩn!</h3>
                    <button type="button" className="btn-secondary-sm" onClick={resetWash}>
                      <RotateCcw size={16} /> Thực hành lại
                    </button>
                  </div>
                )}
              </div>
            )}

            {simMode === 'brush' && (
              <div className="sim-panel">
                <h3 className="tm-prompt" style={{ textAlign: 'center' }}>
                  {brushDone
                    ? '✨ Nụ cười trắng sáng không còn sâu răng!'
                    : `Chạm chải sạch toàn bộ ${dirtyTeeth.length} chiếc răng bị mảng bám vàng nhé!`}
                </h3>
                <div className="mouth-sim-box">
                  <div className="teeth-row">
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((ti) => {
                      const isDirty = dirtyTeeth.includes(ti);
                      return (
                        <button
                          key={ti}
                          id={`tooth-btn-${ti}`}
                          type="button"
                          className={`tooth-tile ${isDirty ? 'dirty' : 'clean'}`}
                          onClick={() => handleBrushTooth(ti)}
                        >
                          <span>{isDirty ? '🦠' : '✨'}</span>
                          <small>{isDirty ? 'Chải!' : 'Sạch'}</small>
                        </button>
                      );
                    })}
                  </div>
                </div>
                {brushDone && (
                  <div className="tm-action-row" style={{ justifyContent: 'center' }}>
                    <button
                      type="button"
                      className="btn-secondary-sm"
                      onClick={() => {
                        setDirtyTeeth([0, 1, 2, 3, 4, 5, 6, 7]);
                        setBrushDone(false);
                      }}
                    >
                      <RotateCcw size={16} /> Chải răng lại
                    </button>
                  </div>
                )}
              </div>
            )}

            {simMode === 'tidy' && (
              <div className="sim-panel">
                <h3 className="tm-prompt" style={{ textAlign: 'center' }}>
                  {tidyRemaining.length === 0
                    ? '🎉 Hoan hô! Căn phòng ngăn nắp gọn gàng quá!'
                    : 'Chọn 1 đồ vật bên trên rồi bấm vào đúng chỗ cất ở bên dưới nhé!'}
                </h3>

                {tidyRemaining.length > 0 && (
                  <div className="tidy-items-tray">
                    {tidyRemaining.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`tidy-item-chip ${pickedItemId === item.id ? 'selected' : ''}`}
                        onClick={() => {
                          playClick(soundEnabled);
                          setPickedItemId(item.id);
                        }}
                      >
                        <span>{item.emoji}</span>
                        <small>{item.name}</small>
                      </button>
                    ))}
                  </div>
                )}

                <div className="tidy-zones-grid">
                  {ROOM_ZONES.map((z) => (
                    <button
                      key={z.id}
                      id={`tidy-zone-${z.id}`}
                      type="button"
                      className="tidy-zone-btn"
                      style={{ borderColor: z.color }}
                      onClick={() => handleDropToZone(z.id)}
                      disabled={tidyRemaining.length === 0}
                    >
                      <span className="tidy-zone-emoji">{z.emoji}</span>
                      <strong>{z.name}</strong>
                    </button>
                  ))}
                </div>

                {tidyFeedback && <div className="hint-bubble">{tidyFeedback}</div>}

                {tidyRemaining.length === 0 && (
                  <div className="tm-action-row" style={{ justifyContent: 'center' }}>
                    <button
                      type="button"
                      className="btn-secondary-sm"
                      onClick={() => {
                        setTidyRemaining(ROOM_TIDY_ITEMS);
                        setPickedItemId(ROOM_TIDY_ITEMS[0].id);
                        setTidyFeedback('');
                      }}
                    >
                      <RotateCcw size={16} /> Chơi dọn phòng lại
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* === TAB 3A (5yo): DOT-TO-DOT 1 -> 10 === */}
        {tab === 'reflex' && isAge5 && (
          <section className="tm-stage-card">
            <div className="tm-stage-top">
              <span className="tm-pill">
                ⭐ Hình {dotIdx + 1}/{DOT_TO_DOT_PUZZLES.length}: {curDot.emoji} {curDot.title}
              </span>
              <span className="tm-pill accent">
                {dotDone ? '🎉 Hoàn thành!' : `Chạm chấm số: ${dotStep}`}
              </span>
            </div>

            <p className="tm-sub-hint">
              Con hãy chạm lần lượt từng chấm tròn từ <strong>1 đến {curDot.points.length}</strong> để nối thành bức tranh bí mật nhé!
            </p>

            <div className="dot-canvas-wrap">
              <svg viewBox="0 0 320 260" className="dot-svg">
                {/* Filled completed shape */}
                {dotDone && (
                  <polygon
                    points={curDot.points.map(([x, y]) => `${x},${y}`).join(' ')}
                    fill={curDot.fillColor}
                    stroke={curDot.strokeColor}
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />
                )}

                {/* Connected segments so far */}
                {curDot.points.map(([x, y], i) => {
                  const num = i + 1;
                  if (num >= dotStep && !dotDone) return null;
                  if (i === 0) return null;
                  const [px, py] = curDot.points[i - 1];
                  return (
                    <line
                      key={`ln-${i}`}
                      x1={px}
                      y1={py}
                      x2={x}
                      y2={y}
                      stroke={curDot.strokeColor}
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* Interactive numbered dots */}
                {curDot.points.map(([x, y], i) => {
                  const num = i + 1;
                  const isDoneDot = dotDone || num < dotStep;
                  const isNextDot = !dotDone && num === dotStep;
                  return (
                    <g
                      key={`dot-${num}`}
                      id={`dot-node-${num}`}
                      onClick={() => handleTapDot(num)}
                      style={{ cursor: 'pointer' }}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isNextDot ? 18 : 14}
                        fill={isDoneDot ? curDot.strokeColor : isNextDot ? '#ec4899' : '#ffffff'}
                        stroke={isNextDot ? '#fde047' : '#be185d'}
                        strokeWidth={isNextDot ? 4 : 2.5}
                      />
                      <text
                        x={x}
                        y={y + 5}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="900"
                        fill={isDoneDot || isNextDot ? '#ffffff' : '#831843'}
                      >
                        {num}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="tm-action-row" style={{ justifyContent: 'center' }}>
              <button
                type="button"
                className="btn-secondary-sm"
                onClick={() => {
                  setDotStep(1);
                  setDotDone(false);
                }}
              >
                <RotateCcw size={16} /> Vẽ lại
              </button>
              <button
                id="btn-dot-next"
                type="button"
                className="btn-primary"
                onClick={() => {
                  playClick(soundEnabled);
                  setDotIdx((i) => (i + 1) % DOT_TO_DOT_PUZZLES.length);
                  setDotStep(1);
                  setDotDone(false);
                }}
              >
                Bức tranh tiếp theo <ArrowRight size={18} />
              </button>
            </div>
          </section>
        )}

        {/* === TAB 3B (Grade 3): 60-SECOND MENTAL MATH SPRINT === */}
        {tab === 'reflex' && !isAge5 && (
          <section className="tm-stage-card">
            <div className="tm-stage-top">
              <span className="tm-pill">
                <Zap size={16} /> Nhanh Như Chớp • Tính Nhẩm Bảng Nhân Chia &amp; Cộng Trừ
              </span>
              <span className="tm-pill accent">🏆 Kỷ lục phiên: {sprintBest} câu</span>
            </div>

            {!sprintRunning && !sprintFinished ? (
              <div className="sprint-intro-box">
                <div className="speech-big-emoji">⚡</div>
                <h3>Thử Thách 60 Giây Tính Nhẩm Siêu Tốc!</h3>
                <p>
                  Trả lời nhanh nhất có thể các phép nhân chia bảng 2–9 và cộng trừ trong 100. Trả lời càng nhiều, thưởng càng lớn!
                </p>
                <button id="btn-sprint-start" type="button" className="btn-primary" onClick={startSprint}>
                  <Sparkles size={18} /> Bắt đầu 60 giây!
                </button>
              </div>
            ) : sprintRunning ? (
              <div className="sprint-live-box">
                <div className="sprint-hud">
                  <span className="sprint-timer">
                    <Timer size={18} /> {sprintTime}s
                  </span>
                  <span className="sprint-score">✅ Đúng: {sprintScore}</span>
                  <span className="sprint-streak">🔥 Chuỗi: {sprintStreak}</span>
                </div>

                <div className="sprint-equation">{sprintQ.prompt}</div>

                <div className="sprint-options-grid">
                  {sprintQ.options.map((opt, oi) => (
                    <button
                      key={oi}
                      id={`sprint-opt-${oi}`}
                      type="button"
                      className="sprint-opt-btn"
                      onClick={() => handleSprintPick(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="sprint-intro-box">
                <Trophy size={54} color="#f59e0b" />
                <h3>Hết giờ! Con trả lời đúng {sprintScore} phép tính trong 60 giây!</h3>
                <button type="button" className="btn-primary" onClick={startSprint}>
                  <RotateCcw size={18} /> Phá kỷ lục lần nữa!
                </button>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};
