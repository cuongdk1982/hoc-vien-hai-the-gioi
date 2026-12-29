import React, { useRef, useState } from 'react';
import { ArrowLeft, FlaskConical, Music, RotateCcw, Sparkles } from 'lucide-react';
import { ChildProfile } from '../types';
import { playClick, playFanfare, speakText } from '../utils/sound';

interface MusicColorLabProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onDiscoverColor: (colorKey: string) => void;
}

// ============================================================================
// 8-KEY RAINBOW PIANO (WEB AUDIO API SYNTH — 100% FREE & OFFLINE)
// ============================================================================
const PIANO_KEYS = [
  { note: 'C4', label: 'Đô', freq: 261.63, color: '#ef4444' },
  { note: 'D4', label: 'Rê', freq: 293.66, color: '#f97316' },
  { note: 'E4', label: 'Mi', freq: 329.63, color: '#eab308' },
  { note: 'F4', label: 'Fa', freq: 349.23, color: '#22c55e' },
  { note: 'G4', label: 'Son', freq: 392.0, color: '#06b6d4' },
  { note: 'A4', label: 'La', freq: 440.0, color: '#3b82f6' },
  { note: 'B4', label: 'Si', freq: 493.88, color: '#8b5cf6' },
  { note: 'C5', label: 'Đô↑', freq: 523.25, color: '#ec4899' },
];

interface PianoSong {
  id: string;
  title: string;
  emoji: string;
  notes: string[];
}

const PIANO_SONGS: PianoSong[] = [
  {
    id: 'twinkle',
    title: 'Twinkle Little Star',
    emoji: '⭐',
    notes: ['C4', 'C4', 'G4', 'G4', 'A4', 'A4', 'G4', 'F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4'],
  },
  {
    id: 'happy-bday',
    title: 'Happy Birthday',
    emoji: '🎂',
    notes: ['C4', 'C4', 'D4', 'C4', 'F4', 'E4', 'C4', 'C4', 'D4', 'C4', 'G4', 'F4'],
  },
  {
    id: 'mot-con-vit',
    title: 'Một Con Vịt (Nhịp vui)',
    emoji: '🐥',
    notes: ['C4', 'E4', 'G4', 'G4', 'A4', 'G4', 'E4', 'C4', 'D4', 'E4', 'D4', 'C4'],
  },
  {
    id: 'chau-len-ba',
    title: 'Cháu Lên Ba (Giai điệu nhí)',
    emoji: '👧',
    notes: ['G4', 'A4', 'G4', 'E4', 'C4', 'D4', 'E4', 'G4', 'E4', 'D4', 'C4'],
  },
];

// ============================================================================
// COLOR MIXING SCIENCE LAB (10 REAL MIXTURES)
// ============================================================================
interface BaseColor {
  id: string;
  name: string;
  hex: string;
  emoji: string;
}

const BASE_COLORS: BaseColor[] = [
  { id: 'red', name: 'Đỏ', hex: '#ef4444', emoji: '🔴' },
  { id: 'yellow', name: 'Vàng', hex: '#facc15', emoji: '🟡' },
  { id: 'blue', name: 'Xanh dương', hex: '#2563eb', emoji: '🔵' },
  { id: 'white', name: 'Trắng', hex: '#f8fafc', emoji: '⚪' },
  { id: 'black', name: 'Đen', hex: '#1e293b', emoji: '⚫' },
  { id: 'orange', name: 'Cam', hex: '#f97316', emoji: '🟠' },
];

interface MixRecipe {
  key: string; // sorted pair e.g. 'blue+red'
  name: string;
  hex: string;
  emoji: string;
  fact: string;
}

const MIX_RECIPES: MixRecipe[] = [
  { key: 'red+yellow', name: 'Màu Cam', hex: '#f97316', emoji: '🍊', fact: 'Đỏ + Vàng tạo thành Màu Cam rực rỡ như quả cam chín!' },
  { key: 'blue+yellow', name: 'Màu Xanh Lá', hex: '#22c55e', emoji: '🍃', fact: 'Xanh dương + Vàng hòa quyện thành Màu Xanh Lá cây mát mẻ!' },
  { key: 'blue+red', name: 'Màu Tím', hex: '#9333ea', emoji: '🍇', fact: 'Đỏ + Xanh dương tạo nên Màu Tím mộng mơ như chùm nho!' },
  { key: 'red+white', name: 'Màu Hồng', hex: '#f472b6', emoji: '🌸', fact: 'Đỏ + Trắng làm dịu lại thành Màu Hồng công chúa xinh xắn!' },
  { key: 'blue+white', name: 'Xanh Da Trời', hex: '#7dd3fc', emoji: '☁️', fact: 'Xanh dương + Trắng tạo thành Màu Xanh Da Trời trong vắt!' },
  { key: 'black+white', name: 'Màu Xám', hex: '#94a3b8', emoji: '🐘', fact: 'Trắng + Đen pha ra Màu Xám giống chú voi con!' },
  { key: 'black+orange', name: 'Màu Nâu Sô-cô-la', hex: '#92400e', emoji: '🍫', fact: 'Cam + Đen tạo thành Màu Nâu đậm như thanh sô-cô-la!' },
  { key: 'black+red', name: 'Đỏ Đô (Cherry)', hex: '#991b1b', emoji: '🍒', fact: 'Đỏ + Đen biến thành Màu Đỏ Đô sang trọng như quả cherry!' },
  { key: 'white+yellow', name: 'Vàng Kem Bơ', hex: '#fef08a', emoji: '🧈', fact: 'Vàng + Trắng tạo ra Màu Vàng Kem ngọt ngào!' },
  { key: 'black+blue', name: 'Xanh Vũ Trụ', hex: '#1e3a8a', emoji: '🌌', fact: 'Xanh dương + Đen tạo nên Màu Xanh Đêm Vũ Trụ huyền bí!' },
];

export const MusicColorLab: React.FC<MusicColorLabProps> = ({
  child,
  soundEnabled,
  onBack,
  onDiscoverColor,
}) => {
  const isSpace = child.theme === 'space';
  const [tab, setTab] = useState<'piano' | 'colormix'>('piano');

  // --- PIANO STATE ---
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [selectedSongId, setSelectedSongId] = useState<string>('free');
  const [songStep, setSongStep] = useState(0);
  const [songFinished, setSongFinished] = useState(false);

  const selectedSong = PIANO_SONGS.find((s) => s.id === selectedSongId) || null;
  const expectedNote = selectedSong && !songFinished ? selectedSong.notes[songStep] : null;

  const playPianoFreq = (freq: number) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.32, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.58);
    } catch {
      // ignore audio context errors
    }
  };

  const handlePressKey = (note: string, freq: number) => {
    playPianoFreq(freq);
    setActiveNote(note);
    window.setTimeout(() => setActiveNote((cur) => (cur === note ? null : cur)), 200);

    if (selectedSong && !songFinished && note === expectedNote) {
      if (songStep + 1 >= selectedSong.notes.length) {
        setSongFinished(true);
        playFanfare(soundEnabled);
        speakText(`Tuyệt vời! Con vừa đánh xong bản nhạc ${selectedSong.title}!`, 'vi-VN', soundEnabled);
      } else {
        setSongStep((s) => s + 1);
      }
    }
  };

  // --- COLOR MIXING STATE ---
  const [flaskA, setFlaskA] = useState<string | null>(null);
  const [flaskB, setFlaskB] = useState<string | null>(null);
  const [mixResult, setMixResult] = useState<MixRecipe | null>(null);
  const [mixNotice, setMixNotice] = useState('');

  const handlePickBottle = (colorId: string) => {
    playClick(soundEnabled);
    setMixResult(null);
    setMixNotice('');
    if (!flaskA) {
      setFlaskA(colorId);
    } else if (!flaskB) {
      setFlaskB(colorId);
    } else {
      setFlaskA(colorId);
      setFlaskB(null);
    }
  };

  const handleMixColors = () => {
    if (!flaskA || !flaskB) return;
    if (flaskA === flaskB) {
      const same = BASE_COLORS.find((c) => c.id === flaskA)!;
      setMixNotice(`Hai giọt cùng là màu ${same.name} nên vẫn ra màu ${same.name}! Con thử chọn 2 màu khác nhau nhé!`);
      return;
    }
    const pairKey = [flaskA, flaskB].sort().join('+');
    const recipe = MIX_RECIPES.find((r) => r.key === pairKey);
    if (recipe) {
      playFanfare(soundEnabled);
      setMixResult(recipe);
      setMixNotice('');
      onDiscoverColor(recipe.key);
      speakText(recipe.fact, 'vi-VN', soundEnabled);
    } else {
      playClick(soundEnabled);
      setMixNotice('Hỗn hợp màu này rất lạ mắt! Con thử kết hợp với Đỏ, Vàng, Xanh dương, Trắng hoặc Đen để mở khóa 10 công thức chuẩn nhé!');
    }
  };

  const discovered = child.discoveredColors || [];

  return (
    <div className={`quiz-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="quiz-topbar">
        <button id="btn-musiccolor-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <div className="quiz-progress-wrap">
          <div className="quiz-progress-label">
            <span>🎹 Đàn Piano Cầu Vồng &amp; 🧪 Thí Nghiệm Pha Màu</span>
            <span>Bộ sưu tập màu: {discovered.length}/{MIX_RECIPES.length}</span>
          </div>
        </div>
        <div className="combo-pill">🎨 {discovered.length}/{MIX_RECIPES.length} màu</div>
      </header>

      <div className="plab-container">
        <div className="plab-tabs">
          <button
            id="tab-mc-piano"
            type="button"
            className={`plab-tab ${tab === 'piano' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('piano');
            }}
          >
            <Music size={17} /> Đàn Piano Cầu Vồng
          </button>
          <button
            id="tab-mc-colormix"
            type="button"
            className={`plab-tab ${tab === 'colormix' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('colormix');
            }}
          >
            <FlaskConical size={17} /> Thí Nghiệm Pha Màu
          </button>
        </div>

        {/* === TAB 1: RAINBOW PIANO === */}
        {tab === 'piano' && (
          <section className="tm-stage-card">
            <div className="tm-stage-top">
              <span className="tm-pill">🎹 Chọn bài nhạc đánh theo đèn sáng hoặc chơi tự do!</span>
              {selectedSong && (
                <button
                  type="button"
                  className="btn-secondary-sm"
                  onClick={() => {
                    setSongStep(0);
                    setSongFinished(false);
                  }}
                >
                  <RotateCcw size={15} /> Chơi lại bài
                </button>
              )}
            </div>

            <div className="piano-song-pills">
              <button
                type="button"
                className={`mini-chip-btn ${selectedSongId === 'free' ? 'active' : ''}`}
                onClick={() => {
                  setSelectedSongId('free');
                  setSongStep(0);
                  setSongFinished(false);
                }}
              >
                🎵 Tự do sáng tác
              </button>
              {PIANO_SONGS.map((s) => (
                <button
                  key={s.id}
                  id={`song-btn-${s.id}`}
                  type="button"
                  className={`mini-chip-btn ${selectedSongId === s.id ? 'active' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setSelectedSongId(s.id);
                    setSongStep(0);
                    setSongFinished(false);
                  }}
                >
                  {s.emoji} {s.title}
                </button>
              ))}
            </div>

            {selectedSong && (
              <div className="piano-guide-bar">
                {songFinished ? (
                  <strong>🎉 Tuyệt vời! Con đã hoàn thành bản nhạc {selectedSong.emoji} {selectedSong.title}!</strong>
                ) : (
                  <span>
                    Tiến độ: <strong>{songStep}/{selectedSong.notes.length}</strong> nốt — Hãy bấm phím có ngôi sao ⭐ đang nhấp nháy!
                  </span>
                )}
              </div>
            )}

            <div className="rainbow-piano-keys">
              {PIANO_KEYS.map((k) => {
                const isGuided = expectedNote === k.note;
                const isPressed = activeNote === k.note;
                return (
                  <button
                    key={k.note}
                    id={`piano-key-${k.note}`}
                    type="button"
                    className={`piano-key-bar ${isGuided ? 'guided-glow' : ''} ${isPressed ? 'pressed' : ''}`}
                    style={{ backgroundColor: k.color }}
                    onClick={() => handlePressKey(k.note, k.freq)}
                  >
                    {isGuided && <span className="piano-star-cue">⭐</span>}
                    <strong className="piano-note-lbl">{k.label}</strong>
                    <small>{k.note}</small>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* === TAB 2: COLOR MIXING SCIENCE LAB === */}
        {tab === 'colormix' && (
          <section className="tm-stage-card">
            <div className="tm-stage-top">
              <span className="tm-pill">🧪 Chọn 2 lọ màu bên dưới rồi trộn vào cốc thí nghiệm!</span>
              <span className="tm-pill accent">Đã khám phá: {discovered.length}/{MIX_RECIPES.length}</span>
            </div>

            <div className="color-bottles-row">
              {BASE_COLORS.map((bc) => {
                const picked = flaskA === bc.id || flaskB === bc.id;
                return (
                  <button
                    key={bc.id}
                    id={`color-bottle-${bc.id}`}
                    type="button"
                    className={`color-bottle-btn ${picked ? 'picked' : ''}`}
                    onClick={() => handlePickBottle(bc.id)}
                  >
                    <span
                      className="bottle-swatch"
                      style={{ backgroundColor: bc.hex }}
                    />
                    <strong>{bc.name}</strong>
                  </button>
                );
              })}
            </div>

            <div className="mix-beaker-stage">
              <div className="mix-slot">
                <span>Màu 1</span>
                <div
                  className="mix-dot"
                  style={{
                    backgroundColor:
                      BASE_COLORS.find((c) => c.id === flaskA)?.hex || 'transparent',
                  }}
                >
                  {!flaskA && '?'}
                </div>
              </div>
              <span className="mix-plus">+</span>
              <div className="mix-slot">
                <span>Màu 2</span>
                <div
                  className="mix-dot"
                  style={{
                    backgroundColor:
                      BASE_COLORS.find((c) => c.id === flaskB)?.hex || 'transparent',
                  }}
                >
                  {!flaskB && '?'}
                </div>
              </div>
              <span className="mix-plus">=</span>
              <div className="mix-slot result-slot">
                <span>Kết quả</span>
                <div
                  className="mix-dot big-result"
                  style={{ backgroundColor: mixResult?.hex || 'transparent' }}
                >
                  {mixResult ? mixResult.emoji : '🧪'}
                </div>
              </div>
            </div>

            <div className="tm-action-row" style={{ justifyContent: 'center' }}>
              <button
                id="btn-mix-colors"
                type="button"
                className="btn-primary"
                disabled={!flaskA || !flaskB}
                onClick={handleMixColors}
              >
                <Sparkles size={18} /> Trộn Màu Phép Thuật!
              </button>
            </div>

            {mixResult && (
              <div className="tm-feedback correct">
                <span>
                  {mixResult.emoji} <strong>{mixResult.name}!</strong> {mixResult.fact}
                </span>
              </div>
            )}

            {mixNotice && <div className="hint-bubble">{mixNotice}</div>}

            {/* Formula Discovery Book */}
            <div className="color-book-grid">
              {MIX_RECIPES.map((r) => {
                const found = discovered.includes(r.key);
                return (
                  <div key={r.key} className={`color-book-chip ${found ? 'found' : 'locked'}`}>
                    <span
                      className="book-swatch"
                      style={{ backgroundColor: found ? r.hex : '#cbd5e1' }}
                    >
                      {found ? r.emoji : '?'}
                    </span>
                    <small>{found ? r.name : 'Chưa khám phá'}</small>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
