import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Eraser, Sparkles, Volume2 } from 'lucide-react';
import { ChildProfile } from '../types';
import { WRITING_DIGITS, WRITING_LETTERS, WritingGlyph } from '../data/writingData';
import { playClick, playCorrect, playFanfare, speakText } from '../utils/sound';

interface WritingStudioProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onCompleteGlyph: (glyphId: string, earned: number) => void;
}

const PEN_COLORS = ['#ec4899', '#2563eb', '#059669', '#f59e0b', '#7c3aed', '#1e293b'];

export const WritingStudio: React.FC<WritingStudioProps> = ({
  child,
  soundEnabled,
  onBack,
  onCompleteGlyph,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';

  const [category, setCategory] = useState<'letter' | 'digit'>('letter');
  const list = category === 'letter' ? WRITING_LETTERS : WRITING_DIGITS;
  const [glyphIdx, setGlyphIdx] = useState(0);
  const [penColor, setPenColor] = useState(isSpace ? '#0ea5e9' : '#ec4899');
  const [strokePoints, setStrokePoints] = useState(0);
  const [justDoneMsg, setJustDoneMsg] = useState('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  const current: WritingGlyph = list[glyphIdx % list.length];
  const doneIds = child.writingDoneIds || [];
  const isCurrentDone = doneIds.includes(current.id);

  useEffect(() => {
    clearCanvas();
    speakText(current.speechText, 'vi-VN', soundEnabled);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current.id]);

  const clearCanvas = () => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    setStrokePoints(0);
    setJustDoneMsg('');
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cv = canvasRef.current!;
    const rect = cv.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * cv.width,
      y: ((e.clientY - rect.top) / rect.height) * cv.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pos = getCanvasPoint(e);
    lastPosRef.current = pos;
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.fillStyle = penColor;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    setStrokePoints((p) => p + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPosRef.current) return;
    const pos = getCanvasPoint(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.strokeStyle = penColor;
      ctx.lineWidth = 16;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
    lastPosRef.current = pos;
    setStrokePoints((p) => p + 1);
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPosRef.current = null;
  };

  const handleComplete = () => {
    if (strokePoints < 14) {
      setJustDoneMsg('✍️ Con hãy tô theo nét chữ đứt trên vở ô ly trước nhé!');
      return;
    }
    const reward = isCurrentDone ? 2 : 5;
    if (isCurrentDone) {
      playCorrect(soundEnabled);
    } else {
      playFanfare(soundEnabled);
    }
    onCompleteGlyph(current.id, reward);
    setJustDoneMsg(`🎉 Tuyệt đẹp! Con viết xong ${current.name} (+${reward} ${currencyEmoji} & +1 câu đúng)!`);
    speakText(`Hoan hô! Con viết ${current.name} đẹp quá!`, 'vi-VN', soundEnabled);
  };

  return (
    <div className={`studio-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="studio-topbar">
        <button id="btn-writing-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2>✍️ Tập Viết Ô Ly Chuẩn Tiểu Học</h2>
        <div className="metric-pill highlight-currency">
          <span>✅</span>
          <strong>
            {doneIds.length}/{WRITING_LETTERS.length + WRITING_DIGITS.length}
          </strong>
        </div>
      </header>

      <div className="writing-layout">
        {/* Left: Primary-school 4-line Vở Ô Ly Canvas */}
        <div className="writing-board-card">
          <div className="writing-glyph-head">
            <div className="writing-example-badge">
              <span className="writing-example-emoji">{current.exampleEmoji}</span>
              <div>
                <strong>{current.name}</strong>
                <small>
                  Ví dụ: <em>{current.exampleWord}</em> • {current.strokeTip}
                </small>
              </div>
            </div>
            <button
              className="btn-speak"
              onClick={() => speakText(current.speechText, 'vi-VN', soundEnabled)}
            >
              <Volume2 size={18} />
              <span>Nghe đọc</span>
            </button>
          </div>

          <div className="oly-canvas-wrapper">
            {/* Authentic Vietnamese 4-line Vở Ô Ly SVG Background + Dashed Guide Letter */}
            <svg className="oly-grid-svg" viewBox="0 0 360 360" aria-hidden="true">
              {/* Vertical grid lines */}
              {[45, 90, 135, 180, 225, 270, 315].map((x) => (
                <line key={`vx-${x}`} x1={x} y1={0} x2={x} y2={360} stroke="#bae6fd" strokeWidth={x % 90 === 0 ? 1.4 : 0.8} />
              ))}
              {/* Horizontal 4-line primary grid */}
              {[45, 90, 135, 180, 225, 270, 315].map((y) => (
                <line
                  key={`hy-${y}`}
                  x1={0}
                  y1={y}
                  x2={360}
                  y2={y}
                  stroke={y === 270 ? '#fb7185' : '#bae6fd'}
                  strokeWidth={y === 270 ? 2.2 : y % 90 === 0 ? 1.4 : 0.9}
                  strokeDasharray={y === 180 ? '6 4' : undefined}
                />
              ))}
              {/* Dashed guide glyph */}
              <text
                x="180"
                y="264"
                textAnchor="middle"
                fontFamily="'Nunito', 'Baloo 2', sans-serif"
                fontWeight="800"
                fontSize="218"
                fill="rgba(148, 163, 184, 0.18)"
                stroke="#64748b"
                strokeWidth="3.5"
                strokeDasharray="10 8"
              >
                {current.char}
              </text>
              {/* Animated Green Start Dot */}
              <circle
                cx={(current.startX / 100) * 360}
                cy={(current.startY / 100) * 360}
                r="10"
                fill="#10b981"
                className="oly-start-dot"
              />
              <text
                x={(current.startX / 100) * 360}
                y={(current.startY / 100) * 360 + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill="#ffffff"
              >
                1
              </text>
            </svg>

            <canvas
              ref={canvasRef}
              width={360}
              height={360}
              className="oly-draw-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            />
          </div>

          <div className="writing-toolbar">
            <div className="pen-palette">
              {PEN_COLORS.map((col) => (
                <button
                  key={col}
                  type="button"
                  className={`pen-swatch ${penColor === col ? 'active' : ''}`}
                  style={{ backgroundColor: col }}
                  onClick={() => {
                    playClick(soundEnabled);
                    setPenColor(col);
                  }}
                  aria-label="Chọn màu bút"
                />
              ))}
            </div>
            <div className="writing-btn-group">
              <button type="button" className="btn-tool" onClick={clearCanvas}>
                <Eraser size={16} /> Tô lại
              </button>
              <button
                id="btn-writing-done"
                type="button"
                className="btn-primary-sm"
                onClick={handleComplete}
              >
                <Sparkles size={16} /> Chấm điểm chữ này
              </button>
              <button
                type="button"
                className="btn-secondary-sm"
                onClick={() => {
                  playClick(soundEnabled);
                  setGlyphIdx((i) => (i + 1) % list.length);
                }}
              >
                Chữ tiếp →
              </button>
            </div>
          </div>

          {justDoneMsg && <div className="writing-toast">{justDoneMsg}</div>}
        </div>

        {/* Right: Alphabet & Digit Picker */}
        <aside className="writing-sidebar-card">
          <div className="writing-tab-row">
            <button
              className={`pill-tab ${category === 'letter' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setCategory('letter');
                setGlyphIdx(0);
              }}
            >
              🔤 29 Chữ Cái
            </button>
            <button
              className={`pill-tab ${category === 'digit' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setCategory('digit');
                setGlyphIdx(0);
              }}
            >
              🔢 Số 0 – 9
            </button>
          </div>

          <div className="glyph-picker-grid">
            {list.map((g, i) => {
              const done = doneIds.includes(g.id);
              return (
                <button
                  key={g.id}
                  className={`glyph-tile ${i === glyphIdx ? 'active' : ''} ${done ? 'done' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setGlyphIdx(i);
                  }}
                >
                  <span>{g.char}</span>
                  {done && <CheckCircle2 size={13} className="glyph-done-icon" />}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
