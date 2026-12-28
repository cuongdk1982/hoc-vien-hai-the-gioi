import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eraser,
  Eye,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ChildProfile } from '../types';
import { WRITING_DIGITS, WRITING_LETTERS, WritingGlyph } from '../data/writingData';
import {
  OLY_MARGIN,
  OLY_SIZE,
  OLY_UNIT,
  SampledStroke,
  buildPartialPolylinePath,
  getGlyphStrokes,
  getStrokeChevrons,
} from '../data/vietnameseStrokes';
import {
  playClick,
  playCorrect,
  playFanfare,
  playPop,
  speakText,
} from '../utils/sound';

interface WritingStudioProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onCompleteGlyph: (glyphId: string, earned: number) => void;
}

const PEN_COLORS = ['#1d4ed8', '#ec4899', '#059669', '#ea580c', '#7c3aed', '#0f172a'];
const HIT_RADIUS = 50; // Generous corridor radius (in 400x400 SVG space) for small kids' fingers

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
  const [penColor, setPenColor] = useState(isSpace ? '#0284c7' : '#1d4ed8');

  // Stroke-by-stroke tracing state
  const [activeStrokeIdx, setActiveStrokeIdx] = useState(0);
  const [waypointIdx, setWaypointIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [rawTrail, setRawTrail] = useState<{ x: number; y: number }[]>([]);
  const [guideHint, setGuideHint] = useState('');
  const [morphedDone, setMorphedDone] = useState(false);
  const [justDoneMsg, setJustDoneMsg] = useState('');

  // Demo playback state ("Xem viết mẫu")
  const [demoRunning, setDemoRunning] = useState(false);
  const [demoStrokeIdx, setDemoStrokeIdx] = useState(0);
  const [demoProgress, setDemoProgress] = useState(0); // 0..1

  const svgRef = useRef<SVGSVGElement | null>(null);
  const demoRafRef = useRef<number | null>(null);

  const current: WritingGlyph = list[glyphIdx % list.length];
  const strokes: SampledStroke[] = useMemo(() => getGlyphStrokes(current.id), [current.id]);
  const activeStroke = strokes[Math.min(activeStrokeIdx, strokes.length - 1)];
  const activeChevrons = useMemo(
    () => (activeStroke ? getStrokeChevrons(activeStroke, 44) : []),
    [activeStroke]
  );

  const doneIds = child.writingDoneIds || [];
  const isCurrentAlreadyDone = doneIds.includes(current.id);

  const stopDemo = () => {
    if (demoRafRef.current !== null) {
      cancelAnimationFrame(demoRafRef.current);
      demoRafRef.current = null;
    }
    setDemoRunning(false);
  };

  const resetLetter = () => {
    stopDemo();
    setActiveStrokeIdx(0);
    setWaypointIdx(0);
    setIsDragging(false);
    setRawTrail([]);
    setGuideHint('');
    setMorphedDone(false);
    setJustDoneMsg('');
  };

  useEffect(() => {
    resetLetter();
    speakText(current.speechText, 'vi-VN', soundEnabled);
    return () => stopDemo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current.id]);

  // Run animated pen demo ("Xem viết mẫu")
  const runDemo = () => {
    stopDemo();
    playClick(soundEnabled);
    setDemoRunning(true);
    setDemoStrokeIdx(0);
    setDemoProgress(0);

    let sIdx = 0;
    let startTime = performance.now();

    const tick = (now: number) => {
      const s = strokes[sIdx];
      if (!s) {
        setDemoRunning(false);
        return;
      }
      const durationMs = s.isDot ? 360 : Math.max(700, Math.min(1800, s.length * 3.8));
      const elapsed = now - startTime;
      const p = Math.min(1, elapsed / durationMs);
      setDemoStrokeIdx(sIdx);
      setDemoProgress(p);

      if (p < 1) {
        demoRafRef.current = requestAnimationFrame(tick);
      } else {
        sIdx += 1;
        if (sIdx < strokes.length) {
          startTime = now + 220;
          setTimeout(() => {
            if (demoRafRef.current !== null) {
              startTime = performance.now();
              demoRafRef.current = requestAnimationFrame(tick);
            }
          }, 220);
        } else {
          setTimeout(() => setDemoRunning(false), 650);
        }
      }
    };

    demoRafRef.current = requestAnimationFrame(tick);
  };

  const clientToSvgPoint = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current!;
    const rect = svg.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * OLY_SIZE,
      y: ((e.clientY - rect.top) / rect.height) * OLY_SIZE,
    };
  };

  const completeCurrentStroke = () => {
    setIsDragging(false);
    setRawTrail([]);
    setGuideHint('');

    if (activeStrokeIdx + 1 < strokes.length) {
      playPop(soundEnabled);
      setActiveStrokeIdx((idx) => idx + 1);
      setWaypointIdx(0);
    } else {
      // ALL STROKES COMPLETE -> Automatically morph into clean standard Vietnamese letter!
      setMorphedDone(true);
      const reward = isCurrentAlreadyDone ? 2 : 5;
      if (isCurrentAlreadyDone) {
        playCorrect(soundEnabled);
      } else {
        playFanfare(soundEnabled);
      }
      onCompleteGlyph(current.id, reward);
      setJustDoneMsg(
        `⭐ Chuẩn đẹp quá! Con đã viết xong ${current.name} (+${reward} ${currencyEmoji} & +1 câu đúng)`
      );
      speakText(`Giỏi quá! Con viết ${current.name} chuẩn và đẹp quá!`, 'vi-VN', soundEnabled);
    }
  };

  const advanceAlongStroke = (pt: { x: number; y: number }, currentIdx: number): number => {
    const pts = activeStroke.points;
    // Look ahead along a window so crossing loops (b, e, g, k, 8) never jump prematurely!
    const maxLookahead = Math.min(pts.length - 1, currentIdx + 18);
    let bestIdx = currentIdx;
    let bestDist = HIT_RADIUS;

    for (let i = currentIdx; i <= maxLookahead; i++) {
      const d = Math.hypot(pt.x - pts[i].x, pt.y - pts[i].y);
      if (d <= bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    return bestIdx;
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (morphedDone || demoRunning || !activeStroke) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = clientToSvgPoint(e);

    // Special instant tap for tiny dot strokes (e.g., dot of letter 'i')
    if (activeStroke.isDot) {
      const target = activeStroke.points[0];
      if (Math.hypot(pt.x - target.x, pt.y - target.y) <= HIT_RADIUS * 1.1) {
        completeCurrentStroke();
      } else {
        setGuideHint(`🟢 Con chấm bút vào chấm tròn xanh số ${activeStrokeIdx + 1} nhé!`);
      }
      return;
    }

    // Check if touching near current resume waypoint (start dot or where they paused)
    const resumePt = activeStroke.points[waypointIdx];
    const distToResume = Math.hypot(pt.x - resumePt.x, pt.y - resumePt.y);

    if (distToResume <= HIT_RADIUS * 1.15) {
      setIsDragging(true);
      setGuideHint('');
      setRawTrail([pt]);
      const nextIdx = advanceAlongStroke(pt, waypointIdx);
      setWaypointIdx(nextIdx);
      if (nextIdx >= activeStroke.points.length - 2) {
        completeCurrentStroke();
      }
    } else {
      setGuideHint(
        `🟢 Con hãy đặt bút vào chấm tròn xanh số ${activeStrokeIdx + 1} rồi kéo theo mũi tên nhé!`
      );
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging || morphedDone || !activeStroke) return;
    const pt = clientToSvgPoint(e);
    setRawTrail((prev) => (prev.length > 80 ? [...prev.slice(-60), pt] : [...prev, pt]));

    const nextIdx = advanceAlongStroke(pt, waypointIdx);
    if (nextIdx > waypointIdx) {
      setWaypointIdx(nextIdx);
    }

    // Auto-snap when reaching >= 90% of the stroke (or last 2 waypoints)
    const lastIdx = activeStroke.points.length - 1;
    const endPt = activeStroke.points[lastIdx];
    const nearEnd =
      nextIdx >= Math.max(lastIdx - 2, Math.floor(lastIdx * 0.92)) &&
      Math.hypot(pt.x - endPt.x, pt.y - endPt.y) <= HIT_RADIUS * 1.05;

    if (nextIdx >= lastIdx || nearEnd) {
      completeCurrentStroke();
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    setRawTrail([]);
  };

  // Grid line indices 0..8
  const gridLines = [0, 1, 2, 3, 4, 5, 6, 7, 8];

  // Current start & end points for active stroke markers
  const activeStartPt = activeStroke?.points[waypointIdx] || activeStroke?.points[0];
  const activeEndPt = activeStroke?.points[activeStroke.points.length - 1];

  // Demo pen head position
  const demoPenPt = useMemo(() => {
    if (!demoRunning) return null;
    const s = strokes[demoStrokeIdx];
    if (!s || s.points.length === 0) return null;
    const idx = Math.min(s.points.length - 1, Math.floor(demoProgress * (s.points.length - 1)));
    return s.points[idx];
  }, [demoRunning, demoStrokeIdx, demoProgress, strokes]);

  return (
    <div className={`studio-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="studio-topbar">
        <button id="btn-writing-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2>✍️ Tập Viết Ô Ly Chuẩn Tiểu Học (5 Ô Ly)</h2>
        <div className="metric-pill highlight-currency">
          <span>✅</span>
          <strong>
            {doneIds.length}/{WRITING_LETTERS.length + WRITING_DIGITS.length}
          </strong>
        </div>
      </header>

      <div className="writing-layout">
        {/* Left: Authentic 8x8 Primary-School Vở Ô Ly Tracing Board */}
        <div className="writing-board-card">
          <div className="writing-glyph-head">
            <div className="writing-example-badge">
              <span className="writing-example-emoji">{current.exampleEmoji}</span>
              <div>
                <div className="writing-title-line">
                  <strong>{current.name}</strong>
                  <span className="stroke-step-badge">
                    {morphedDone
                      ? '✨ Hoàn thành chuẩn nét!'
                      : `Nét ${activeStrokeIdx + 1}/${strokes.length}`}
                  </span>
                </div>
                <small>
                  Ví dụ: <em>{current.exampleWord}</em> • {current.strokeTip}
                </small>
              </div>
            </div>
            <div className="writing-head-btns">
              <button
                id="btn-writing-demo"
                type="button"
                className="btn-tool"
                onClick={runDemo}
                disabled={demoRunning}
              >
                <Eye size={16} /> Xem viết mẫu
              </button>
              <button
                type="button"
                className="btn-speak"
                onClick={() => speakText(current.speechText, 'vi-VN', soundEnabled)}
              >
                <Volume2 size={18} />
                <span>Nghe đọc</span>
              </button>
            </div>
          </div>

          <div className={`oly-canvas-wrapper ${morphedDone ? 'oly-morphed-done' : ''}`}>
            <svg
              ref={svgRef}
              className="oly-interactive-svg"
              viewBox={`0 0 ${OLY_SIZE} ${OLY_SIZE}`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              {/* Crisp white primary notebook paper */}
              <rect x="0" y="0" width={OLY_SIZE} height={OLY_SIZE} fill="#ffffff" />

              {/* 8x8 Authentic Vietnamese Ô Ly Grid (5 ô ly above bold baseline + 3 ô ly below) */}
              {gridLines.map((c) => {
                const x = OLY_MARGIN + c * OLY_UNIT;
                const isOuter = c === 0 || c === 8;
                const isMajor = c === 4;
                return (
                  <line
                    key={`vc-${c}`}
                    x1={x}
                    y1={OLY_MARGIN}
                    x2={x}
                    y2={OLY_MARGIN + 8 * OLY_UNIT}
                    stroke={isOuter ? '#3b82f6' : isMajor ? '#93c5fd' : '#dbeafe'}
                    strokeWidth={isOuter ? 2 : isMajor ? 1.3 : 1}
                  />
                );
              })}
              {gridLines.map((r) => {
                const y = OLY_MARGIN + r * OLY_UNIT;
                const isOuter = r === 0 || r === 8;
                const isBaseline = r === 5; // Đường kẻ ngang số 1 (đậm)
                const isBodyTop = r === 3; // Độ cao 2 ô ly (chữ thường chuẩn)
                return (
                  <line
                    key={`hr-${r}`}
                    x1={OLY_MARGIN}
                    y1={y}
                    x2={OLY_MARGIN + 8 * OLY_UNIT}
                    y2={y}
                    stroke={
                      isBaseline
                        ? '#1d4ed8'
                        : isOuter
                        ? '#3b82f6'
                        : isBodyTop
                        ? '#60a5fa'
                        : '#dbeafe'
                    }
                    strokeWidth={isBaseline ? 3.2 : isOuter ? 2 : isBodyTop ? 1.5 : 1}
                    strokeDasharray={isBodyTop ? '6 4' : undefined}
                  />
                );
              })}

              {/* Small row height markers on left margin (1, 2, 3, 4, 5 ô ly) */}
              {[1, 2, 3, 4, 5].map((h) => (
                <text
                  key={`m-${h}`}
                  x={OLY_MARGIN - 12}
                  y={OLY_MARGIN + (5 - h) * OLY_UNIT + 4}
                  fontSize="10"
                  fontWeight="700"
                  fill="#94a3b8"
                  textAnchor="middle"
                >
                  {h}
                </text>
              ))}

              {/* LAYER 1: Guide Grooves (hidden once morphed into final clean letter!) */}
              {!morphedDone &&
                strokes.map((s, idx) => {
                  const isCurrent = idx === activeStrokeIdx && !demoRunning;
                  return (
                    <g key={`guide-${idx}`}>
                      {/* Soft track groove */}
                      <path
                        d={s.svgPath}
                        fill="none"
                        stroke={isCurrent ? '#efe7da' : '#f1f5f9'}
                        strokeWidth={s.isDot ? 22 : 24}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Inner dashed centerline */}
                      {!s.isDot && (
                        <path
                          d={s.svgPath}
                          fill="none"
                          stroke={isCurrent ? 'rgba(71, 85, 105, 0.55)' : 'rgba(148, 163, 184, 0.45)'}
                          strokeWidth={2.4}
                          strokeDasharray="3 8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                    </g>
                  );
                })}

              {/* LAYER 2: Directional Chevrons along active stroke */}
              {!morphedDone &&
                !demoRunning &&
                activeChevrons.map((ch, idx) => (
                  <path
                    key={`chev-${idx}`}
                    d="M -4 -5 L 3 0 L -4 5"
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    transform={`translate(${ch.x.toFixed(1)}, ${ch.y.toFixed(1)}) rotate(${ch.angleDeg.toFixed(1)})`}
                  />
                ))}

              {/* LAYER 3: Subtle soft raw ink feedback while dragging (vanishes on snap!) */}
              {!morphedDone && rawTrail.length > 1 && (
                <path
                  d={rawTrail
                    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
                    .join(' ')}
                  fill="none"
                  stroke={penColor}
                  strokeOpacity="0.22"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* LAYER 4: Already-completed clean standard strokes */}
              {!demoRunning &&
                !morphedDone &&
                strokes.slice(0, activeStrokeIdx).map((s, idx) => (
                  <path
                    key={`done-s-${idx}`}
                    d={s.svgPath}
                    fill="none"
                    stroke={penColor}
                    strokeWidth={s.isDot ? 15 : 13}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}

              {/* LAYER 5: Active stroke progressively snapped to the clean standard path */}
              {!demoRunning && !morphedDone && activeStroke && waypointIdx > 0 && (
                <path
                  d={buildPartialPolylinePath(activeStroke.points, waypointIdx)}
                  fill="none"
                  stroke={penColor}
                  strokeWidth={activeStroke.isDot ? 15 : 13}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* LAYER 6: Demo animated strokes ("Xem viết mẫu") */}
              {demoRunning &&
                strokes.map((s, idx) => {
                  if (idx < demoStrokeIdx) {
                    return (
                      <path
                        key={`demo-done-${idx}`}
                        d={s.svgPath}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth={s.isDot ? 15 : 13}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    );
                  }
                  if (idx === demoStrokeIdx) {
                    const endIdx = Math.floor(demoProgress * (s.points.length - 1));
                    return (
                      <path
                        key={`demo-cur-${idx}`}
                        d={buildPartialPolylinePath(s.points, endIdx)}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth={s.isDot ? 15 : 13}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    );
                  }
                  return null;
                })}

              {demoRunning && demoPenPt && (
                <g transform={`translate(${demoPenPt.x}, ${demoPenPt.y})`}>
                  <circle r="13" fill="#ffffff" stroke="#f59e0b" strokeWidth="4" />
                  <circle r="4.5" fill="#f59e0b" />
                </g>
              )}

              {/* LAYER 7: Pulsing Green Start Dot + Gold Star End Target */}
              {!demoRunning && !morphedDone && activeStroke && activeStartPt && activeEndPt && (
                <>
                  {!activeStroke.isDot && (
                    <text
                      x={activeEndPt.x}
                      y={activeEndPt.y + 6}
                      textAnchor="middle"
                      fontSize="20"
                      className="oly-end-star"
                    >
                      ⭐
                    </text>
                  )}
                  <g className="oly-start-group" transform={`translate(${activeStartPt.x}, ${activeStartPt.y})`}>
                    <circle r="18" fill="rgba(16, 185, 129, 0.25)" className="oly-start-halo" />
                    <circle r="12" fill="#10b981" stroke="#ffffff" strokeWidth="2.5" />
                    <text
                      x="0"
                      y="4.5"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="900"
                      fill="#ffffff"
                    >
                      {activeStrokeIdx + 1}
                    </text>
                  </g>
                </>
              )}

              {/* LAYER 8: AUTO-MORPHED FINAL CRISP STANDARD VIETNAMESE HANDWRITTEN LETTER! */}
              {morphedDone && (
                <g className="oly-morphed-letter">
                  {/* Soft golden celebratory halo behind the clean letter */}
                  {strokes.map((s, idx) => (
                    <path
                      key={`halo-${idx}`}
                      d={s.svgPath}
                      fill="none"
                      stroke="#fbbf24"
                      strokeOpacity="0.45"
                      strokeWidth={s.isDot ? 24 : 22}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                  {/* Razor-sharp standard primary-school calligraphic strokes */}
                  {strokes.map((s, idx) => (
                    <path
                      key={`final-${idx}`}
                      d={s.svgPath}
                      fill="none"
                      stroke={penColor}
                      strokeWidth={s.isDot ? 15 : 13.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                </g>
              )}
            </svg>

            {morphedDone && (
              <div className="oly-celebration-pill">
                <Sparkles size={16} /> Chữ mẫu chuẩn đẹp quá!
              </div>
            )}
          </div>

          {guideHint && !morphedDone && <div className="writing-guide-hint">{guideHint}</div>}
          {justDoneMsg && <div className="writing-toast">{justDoneMsg}</div>}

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
              <button type="button" className="btn-tool" onClick={resetLetter}>
                <Eraser size={16} /> Viết lại
              </button>
              <button
                id="btn-writing-next"
                type="button"
                className="btn-primary-sm"
                onClick={() => {
                  playClick(soundEnabled);
                  setGlyphIdx((i) => (i + 1) % list.length);
                }}
              >
                <span>Chữ tiếp theo</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Alphabet & Digit Picker with Authentic Mini Cursive SVG Previews */}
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
              🔤 29 Chữ Viết Thường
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

          <p className="muted-text" style={{ margin: '0 0 12px', fontSize: '0.84rem' }}>
            ✨ Kéo theo chấm xanh số 1 → mũi tên → ngôi sao. Viết xong chữ sẽ <strong>tự động hoàn thiện thành chữ viết tay chuẩn tiểu học</strong>!
          </p>

          <div className="glyph-picker-grid">
            {list.map((g, i) => {
              const done = doneIds.includes(g.id);
              const miniStrokes = getGlyphStrokes(g.id);
              return (
                <button
                  key={g.id}
                  id={`glyph-btn-${g.id}`}
                  className={`glyph-tile ${i === glyphIdx ? 'active' : ''} ${done ? 'done' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setGlyphIdx(i);
                  }}
                  title={g.name}
                >
                  <svg viewBox="40 0 320 400" className="glyph-mini-svg" aria-hidden="true">
                    {miniStrokes.map((ms, si) => (
                      <path
                        key={si}
                        d={ms.svgPath}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={ms.isDot ? 28 : 22}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ))}
                  </svg>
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
