import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Delete, Eye, HelpCircle, Layers, Sparkles } from 'lucide-react';
import {
  BAR_MODEL_PUZZLES,
  countCube3DTotal,
  CUBE3D_PUZZLES,
  getCube3DLayers,
  PYRAMID_MAGIC_PUZZLES,
  VISUAL_ALGEBRA_PUZZLES,
} from '../data/thinkingMathData';
import { ThinkingModuleRunProps } from './ThinkingMathAge5';
import { playClick, playCorrect, playFanfare, playWrong } from '../utils/sound';

// Shared sleek numeric keypad for Grade 3 Thinking Math (prevents random A/B/C/D guessing)
const MiniKeypad: React.FC<{
  value: string;
  onDigit: (d: string) => void;
  onBackspace: () => void;
  onSubmit: () => void;
  disabled?: boolean;
  submitDisabled?: boolean;
  submitLabel?: string;
}> = ({
  value,
  onDigit,
  onBackspace,
  onSubmit,
  disabled,
  submitDisabled,
  submitLabel = 'Gửi ✓',
}) => (
  <div className="tm-keypad">
    {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
      <button
        key={d}
        type="button"
        className="tm-key-btn"
        onClick={() => onDigit(d)}
        disabled={disabled}
      >
        {d}
      </button>
    ))}
    <button
      type="button"
      className="tm-key-btn key-del"
      onClick={onBackspace}
      disabled={disabled || !value}
      aria-label="Xóa số"
    >
      <Delete size={18} />
    </button>
    <button
      type="button"
      className="tm-key-btn"
      onClick={() => onDigit('0')}
      disabled={disabled}
    >
      0
    </button>
    <button
      id="btn-tm-submit"
      type="button"
      className="tm-key-btn key-go"
      onClick={onSubmit}
      disabled={disabled || submitDisabled || !value.trim()}
    >
      {submitLabel}
    </button>
  </div>
);

// ============================================================================
// 5. ĐẾM KHỐI LẬP PHƯƠNG 3D (ISOMETRIC MINECRAFT / KANGAROO 3D)
// ============================================================================
const CUBE_PALETTES = {
  grass: { top: '#4ade80', left: '#92400e', right: '#78350f', stroke: '#14532d' },
  diamond: { top: '#67e8f9', left: '#0284c7', right: '#0369a1', stroke: '#082f49' },
  gold: { top: '#fde047', left: '#eab308', right: '#ca8a04', stroke: '#713f12' },
  amethyst: { top: '#d8b4fe', left: '#9333ea', right: '#7e22ce', stroke: '#3b0764' },
};

const IsometricCubeSvg: React.FC<{
  heightMap: number[][];
  palette: keyof typeof CUBE_PALETTES;
  xray: boolean;
}> = ({ heightMap, palette, xray }) => {
  const colors = CUBE_PALETTES[palette];
  const tileW = 36;
  const tileH = 20;
  const cubeH = 28;
  const originX = 160;
  const originY = 128;

  // Painter's algorithm: draw back-to-front (increasing r + c), then bottom-to-top (increasing z)
  const cubes: Array<{ r: number; c: number; z: number }> = [];
  for (let r = 0; r < heightMap.length; r++) {
    for (let c = 0; c < heightMap[r].length; c++) {
      const h = heightMap[r][c];
      for (let z = 0; z < h; z++) {
        cubes.push({ r, c, z });
      }
    }
  }
  cubes.sort((a, b) => a.r + a.c - (b.r + b.c) || a.z - b.z);

  return (
    <svg
      viewBox="0 0 320 235"
      className="iso-cube-svg"
      role="img"
      aria-label="Mô hình khối lập phương 3D"
    >
      {/* Ground 3x3 isometric baseplate */}
      {heightMap.map((row, r) =>
        row.map((_, c) => {
          const cx = originX + (c - r) * tileW;
          const cy = originY + (c + r) * tileH;
          const pts = `${cx},${cy - tileH} ${cx + tileW},${cy} ${cx},${cy + tileH} ${cx - tileW},${cy}`;
          return (
            <polygon
              key={`base-${r}-${c}`}
              points={pts}
              fill="rgba(148,163,184,0.14)"
              stroke="rgba(148,163,184,0.45)"
              strokeWidth="1.2"
            />
          );
        })
      )}

      {/* 3D Isometric Cubes */}
      {cubes.map(({ r, c, z }) => {
        const cx = originX + (c - r) * tileW;
        const cy = originY + (c + r) * tileH - z * cubeH;
        const topPts = `${cx},${cy - tileH - cubeH} ${cx + tileW},${cy - cubeH} ${cx},${cy + tileH - cubeH} ${cx - tileW},${cy - cubeH}`;
        const leftPts = `${cx - tileW},${cy - cubeH} ${cx},${cy + tileH - cubeH} ${cx},${cy + tileH} ${cx - tileW},${cy}`;
        const rightPts = `${cx + tileW},${cy - cubeH} ${cx},${cy + tileH - cubeH} ${cx},${cy + tileH} ${cx + tileW},${cy}`;
        const op = xray ? 0.52 : 1;
        return (
          <g key={`cube-${r}-${c}-${z}`} opacity={op}>
            <polygon points={leftPts} fill={colors.left} stroke={colors.stroke} strokeWidth="1.5" />
            <polygon points={rightPts} fill={colors.right} stroke={colors.stroke} strokeWidth="1.5" />
            <polygon points={topPts} fill={colors.top} stroke={colors.stroke} strokeWidth="1.5" />
          </g>
        );
      })}
    </svg>
  );
};

export const Cube3DModule: React.FC<ThinkingModuleRunProps> = ({
  soundEnabled,
  onFinishModule,
}) => {
  const [idx, setIdx] = useState(0);
  const puzzle = CUBE3D_PUZZLES[idx];
  const answer = countCube3DTotal(puzzle.heightMap);
  const layers = getCube3DLayers(puzzle.heightMap);

  const [inputVal, setInputVal] = useState('');
  const [xray, setXray] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    setInputVal('');
    setXray(false);
    setShowHint(false);
    setStatus('playing');
  }, [idx]);

  const handleSubmit = () => {
    if (!inputVal.trim() || status === 'correct') return;
    if (Number(inputVal) === answer) {
      playCorrect(soundEnabled);
      setStatus('correct');
      setCorrectCount((c) => c + 1);
    } else {
      playWrong(soundEnabled);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= CUBE3D_PUZZLES.length) {
      playFanfare(soundEnabled);
      const total = CUBE3D_PUZZLES.length;
      onFinishModule(correctCount, total, correctCount * 5 + 12, 'Đếm Khối Lập Phương 3D');
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">
          Mô hình {idx + 1}/{CUBE3D_PUZZLES.length} • 🧊 {puzzle.title}
        </span>
        <button
          type="button"
          className={`btn-secondary-sm ${xray ? 'active-toggle' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setXray((x) => !x);
          }}
        >
          <Eye size={16} /> {xray ? 'Tắt X-Ray' : 'X-Ray Tách Tầng'}
        </button>
      </div>

      <h3 className="tm-prompt">
        Có tất cả bao nhiêu khối lập phương nhỏ (kể cả những khối ẩn đỡ ở tầng dưới)?
      </h3>

      <div className="cube3d-layout">
        <div className="cube3d-canvas-wrap">
          <IsometricCubeSvg heightMap={puzzle.heightMap} palette={puzzle.palette} xray={xray} />
          {xray && (
            <div className="xray-blueprint">
              <div className="xray-title">
                <Layers size={15} /> Bản đồ độ cao từng cột (nhìn từ trên xuống):
              </div>
              <div className="xray-mini-grid">
                {puzzle.heightMap.map((row, r) =>
                  row.map((h, c) => (
                    <span key={`${r}-${c}`} className={`xray-cell ${h > 0 ? 'has-h' : ''}`}>
                      {h}
                    </span>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="tm-answer-panel">
          <div className="tm-answer-readout">
            <span>Tổng số khối:</span>
            <strong id="tm-answer-val">{inputVal || '___'}</strong>
          </div>
          <MiniKeypad
            value={inputVal}
            onDigit={(d) => {
              playClick(soundEnabled);
              setStatus('playing');
              setInputVal((v) => (v.length < 4 ? v + d : v));
            }}
            onBackspace={() => {
              playClick(soundEnabled);
              setInputVal((v) => v.slice(0, -1));
            }}
            onSubmit={handleSubmit}
            disabled={status === 'correct'}
          />
        </div>
      </div>

      {showHint && <div className="hint-bubble">💡 {puzzle.hint}</div>}

      {status === 'wrong' && (
        <div className="tm-feedback wrong">
          <span>
            Chưa chính xác! Hãy thử bật <strong>X-Ray Tách Tầng</strong> để cộng độ cao từng cột hoặc đếm theo từng tầng nhé!
          </span>
        </div>
      )}

      {status === 'correct' && (
        <div className="tm-feedback correct">
          <CheckCircle2 size={22} />
          <span>
            Chính xác <strong>{answer} khối</strong>! Tách tầng: {layers.map((cnt, i) => `Tầng ${i + 1}: ${cnt}`).join(' + ')} = {answer} khối!
          </span>
        </div>
      )}

      <div className="tm-action-row">
        {status !== 'correct' ? (
          <button
            type="button"
            className="btn-secondary-sm"
            onClick={() => {
              playClick(soundEnabled);
              setShowHint((h) => !h);
            }}
          >
            <HelpCircle size={17} /> Xem gợi ý cách đếm
          </button>
        ) : (
          <button id="btn-tm-next" type="button" className="btn-primary" onClick={handleNext}>
            {idx + 1 >= CUBE3D_PUZZLES.length ? 'Hoàn thành & Nhận thưởng 🎉' : 'Mô hình tiếp theo'}{' '}
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 6. CÂN ĐẠI SỐ HÌNH ẢNH (VISUAL ALGEBRA • KANGAROO / TIMO)
// ============================================================================
export const VisualAlgebraModule: React.FC<ThinkingModuleRunProps> = ({
  soundEnabled,
  onFinishModule,
}) => {
  const [idx, setIdx] = useState(0);
  const puzzle = VISUAL_ALGEBRA_PUZZLES[idx];

  const [inputVal, setInputVal] = useState('');
  const [hintStep, setHintStep] = useState(0); // 0 = none, 1..steps.length
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    setInputVal('');
    setHintStep(0);
    setStatus('playing');
  }, [idx]);

  const handleSubmit = () => {
    if (!inputVal.trim() || status === 'correct') return;
    if (Number(inputVal) === puzzle.answer) {
      playCorrect(soundEnabled);
      setStatus('correct');
      setCorrectCount((c) => c + 1);
    } else {
      playWrong(soundEnabled);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= VISUAL_ALGEBRA_PUZZLES.length) {
      playFanfare(soundEnabled);
      const total = VISUAL_ALGEBRA_PUZZLES.length;
      onFinishModule(correctCount, total, correctCount * 5 + 12, 'Cân Đại Số Hình Ảnh');
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">
          Bài {idx + 1}/{VISUAL_ALGEBRA_PUZZLES.length} • ⚖️ {puzzle.title}
        </span>
        <button
          type="button"
          className="btn-secondary-sm"
          disabled={hintStep >= puzzle.steps.length || status === 'correct'}
          onClick={() => {
            playClick(soundEnabled);
            setHintStep((s) => Math.min(puzzle.steps.length, s + 1));
          }}
        >
          <HelpCircle size={16} /> Mở gợi ý bước {Math.min(hintStep + 1, puzzle.steps.length)}/{puzzle.steps.length}
        </button>
      </div>

      <div className="algebra-layout">
        <div className="algebra-board">
          {puzzle.clues.map((clue, ci) => (
            <div key={ci} className="algebra-row">
              <div className="algebra-side left">
                {clue.left.map((tok, ti) => (
                  <span
                    key={ti}
                    className={tok === '+' || tok === '-' || tok === '×' ? 'alg-op' : 'alg-icon'}
                  >
                    {tok}
                  </span>
                ))}
              </div>
              <span className="alg-eq">=</span>
              <div className="algebra-side right">{clue.rightText}</div>
            </div>
          ))}

          <div className="algebra-question-bar">
            <span>🎯 {puzzle.questionPrompt}</span>
          </div>

          {hintStep > 0 && (
            <div className="step-hints-list">
              {puzzle.steps.slice(0, hintStep).map((st, si) => (
                <div key={si} className="hint-bubble">
                  💡 {st}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="tm-answer-panel">
          <div className="tm-answer-readout">
            <span>{puzzle.targetEmoji} =</span>
            <strong id="tm-answer-val">{inputVal || '___'}</strong>
          </div>
          <MiniKeypad
            value={inputVal}
            onDigit={(d) => {
              playClick(soundEnabled);
              setStatus('playing');
              setInputVal((v) => (v.length < 4 ? v + d : v));
            }}
            onBackspace={() => {
              playClick(soundEnabled);
              setInputVal((v) => v.slice(0, -1));
            }}
            onSubmit={handleSubmit}
            disabled={status === 'correct'}
          />
        </div>
      </div>

      {status === 'wrong' && (
        <div className="tm-feedback wrong">
          <span>Chưa đúng rồi! Con bấm nút "Mở gợi ý từng bước" để phân tích từ dòng đầu tiên nhé!</span>
        </div>
      )}

      {status === 'correct' && (
        <>
          <div className="tm-feedback correct">
            <CheckCircle2 size={22} />
            <span>Chính xác! {puzzle.explanation}</span>
          </div>
          <div className="tm-action-row">
            <button id="btn-tm-next" type="button" className="btn-primary" onClick={handleNext}>
              {idx + 1 >= VISUAL_ALGEBRA_PUZZLES.length
                ? 'Hoàn thành & Nhận thưởng 🎉'
                : 'Bài đại số tiếp theo'}{' '}
              <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// ============================================================================
// 7. SƠ ĐỒ ĐOẠN THẲNG SINGAPORE (SINGAPORE BAR MODEL)
// ============================================================================
export const BarModelModule: React.FC<ThinkingModuleRunProps> = ({
  soundEnabled,
  onFinishModule,
}) => {
  const [idx, setIdx] = useState(0);
  const puzzle = BAR_MODEL_PUZZLES[idx];

  const [inputVal, setInputVal] = useState('');
  const [hintStep, setHintStep] = useState(0);
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    setInputVal('');
    setHintStep(0);
    setStatus('playing');
  }, [idx]);

  const handleSubmit = () => {
    if (!inputVal.trim() || status === 'correct') return;
    if (Number(inputVal) === puzzle.answer) {
      playCorrect(soundEnabled);
      setStatus('correct');
      setCorrectCount((c) => c + 1);
    } else {
      playWrong(soundEnabled);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= BAR_MODEL_PUZZLES.length) {
      playFanfare(soundEnabled);
      const total = BAR_MODEL_PUZZLES.length;
      onFinishModule(correctCount, total, correctCount * 5 + 12, 'Sơ Đồ Đoạn Thẳng Singapore');
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">
          Bài {idx + 1}/{BAR_MODEL_PUZZLES.length} • 📐 {puzzle.typeTag}
        </span>
        <button
          type="button"
          className="btn-secondary-sm"
          disabled={hintStep >= puzzle.steps.length || status === 'correct'}
          onClick={() => {
            playClick(soundEnabled);
            setHintStep((s) => Math.min(puzzle.steps.length, s + 1));
          }}
        >
          <HelpCircle size={16} /> Phân tích bước {Math.min(hintStep + 1, puzzle.steps.length)}/{puzzle.steps.length}
        </button>
      </div>

      <h3 className="tm-prompt">{puzzle.problem}</h3>

      <div className="barmodel-layout">
        <div className="barmodel-diagram">
          <div className="bm-diagram-title">📐 Sơ đồ đoạn thẳng trực quan (Singapore Math)</div>
          <div className="bm-rows">
            {puzzle.bars.map((bar, bi) => (
              <div key={bi} className="bm-row">
                <div className="bm-label">
                  <span>{bar.emoji}</span> {bar.label}
                </div>
                <div className="bm-segments-wrap">
                  {Array.from({ length: bar.segments }, (_, si) => (
                    <div
                      key={si}
                      className={`bm-segment ${hintStep > 0 && si === 0 ? 'highlight-unit' : ''}`}
                      style={{ backgroundColor: bar.color }}
                    >
                      {bar.segments > 1 ? `1 phần` : bar.valueLabel || '1 phần'}
                    </div>
                  ))}
                  {bar.extraLabel && (
                    <div className="bm-segment extra-seg">{bar.extraLabel}</div>
                  )}
                  {bar.valueLabel && bar.segments > 1 && (
                    <span className="bm-val-tag">({bar.valueLabel})</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          {puzzle.totalBracket && <div className="bm-total-pill">🔗 {puzzle.totalBracket}</div>}

          {hintStep > 0 && (
            <div className="step-hints-list">
              {puzzle.steps.slice(0, hintStep).map((st, si) => (
                <div key={si} className="hint-bubble">
                  💡 {st}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="tm-answer-panel">
          <div className="tm-answer-readout">
            <span>{puzzle.unitQuestion}</span>
            <strong id="tm-answer-val">
              {inputVal || '___'} <small>{puzzle.unitSuffix}</small>
            </strong>
          </div>
          <MiniKeypad
            value={inputVal}
            onDigit={(d) => {
              playClick(soundEnabled);
              setStatus('playing');
              setInputVal((v) => (v.length < 4 ? v + d : v));
            }}
            onBackspace={() => {
              playClick(soundEnabled);
              setInputVal((v) => v.slice(0, -1));
            }}
            onSubmit={handleSubmit}
            disabled={status === 'correct'}
          />
        </div>
      </div>

      {status === 'wrong' && (
        <div className="tm-feedback wrong">
          <span>Chưa chuẩn lắm! Bấm "Phân tích từng bước" để nhìn xem 1 phần bằng bao nhiêu nhé!</span>
        </div>
      )}

      {status === 'correct' && (
        <>
          <div className="tm-feedback correct">
            <CheckCircle2 size={22} />
            <span>Xuất sắc! {puzzle.explanation}</span>
          </div>
          <div className="tm-action-row">
            <button id="btn-tm-next" type="button" className="btn-primary" onClick={handleNext}>
              {idx + 1 >= BAR_MODEL_PUZZLES.length
                ? 'Hoàn thành & Nhận thưởng 🎉'
                : 'Bài sơ đồ tiếp theo'}{' '}
              <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// ============================================================================
// 8. KIM TỰ THÁP SỐ & MA PHƯƠNG 3x3 (PYRAMID & MAGIC SQUARE)
// ============================================================================
export const PyramidMagicModule: React.FC<ThinkingModuleRunProps> = ({
  soundEnabled,
  onFinishModule,
}) => {
  const [idx, setIdx] = useState(0);
  const puzzle = PYRAMID_MAGIC_PUZZLES[idx];

  const [values, setValues] = useState<Record<string, string>>({});
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    const p = PYRAMID_MAGIC_PUZZLES[idx];
    const blanks: Record<string, string> = {};
    let firstKey: string | null = null;
    p.initial.forEach((row, r) => {
      row.forEach((cell, c) => {
        if (cell === null) {
          const k = `${r}-${c}`;
          blanks[k] = '';
          if (!firstKey) firstKey = k;
        }
      });
    });
    setValues(blanks);
    setActiveKey(firstKey);
    setShowHint(false);
    setStatus('playing');
  }, [idx]);

  const handleDigit = (d: string) => {
    if (!activeKey || status === 'correct') return;
    playClick(soundEnabled);
    setStatus('playing');
    setValues((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || '').length < 3 ? (prev[activeKey] || '') + d : prev[activeKey],
    }));
  };

  const handleBackspace = () => {
    if (!activeKey || status === 'correct') return;
    playClick(soundEnabled);
    setValues((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || '').slice(0, -1),
    }));
  };

  const handleCheck = () => {
    let allRight = true;
    puzzle.initial.forEach((row, r) => {
      row.forEach((cell, c) => {
        if (cell === null) {
          const k = `${r}-${c}`;
          if (Number(values[k]) !== puzzle.solution[r][c]) {
            allRight = false;
          }
        }
      });
    });

    if (allRight) {
      playCorrect(soundEnabled);
      setStatus('correct');
      setCorrectCount((c) => c + 1);
    } else {
      playWrong(soundEnabled);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= PYRAMID_MAGIC_PUZZLES.length) {
      playFanfare(soundEnabled);
      const total = PYRAMID_MAGIC_PUZZLES.length;
      onFinishModule(correctCount, total, correctCount * 6 + 12, 'Kim Tự Tháp & Ma Phương 3×3');
    } else {
      setIdx((i) => i + 1);
    }
  };

  const allFilled = Object.values(values).every((v) => v.trim().length > 0);

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">
          Thử thách {idx + 1}/{PYRAMID_MAGIC_PUZZLES.length} • {puzzle.kind === 'pyramid' ? '🔺' : '✨'} {puzzle.title}
        </span>
        <button
          type="button"
          className="btn-secondary-sm"
          onClick={() => {
            playClick(soundEnabled);
            setShowHint((h) => !h);
          }}
        >
          <HelpCircle size={16} /> Gợi ý
        </button>
      </div>

      <p className="tm-sub-hint">{puzzle.ruleText} Chạm vào ô có dấu <strong>?</strong> rồi gõ số bằng bàn phím bên cạnh!</p>

      <div className="pyramid-layout">
        <div className="pyramid-board-wrap">
          {puzzle.kind === 'pyramid' ? (
            <div className="pyramid-stack">
              {puzzle.initial.map((row, r) => (
                <div key={r} className="pyramid-row">
                  {row.map((cell, c) => {
                    const k = `${r}-${c}`;
                    const isBlank = cell === null;
                    const isActive = activeKey === k;
                    const userVal = values[k] || '';
                    const isWrongCell =
                      status === 'wrong' && isBlank && Number(userVal) !== puzzle.solution[r][c];
                    return isBlank ? (
                      <button
                        key={k}
                        id={`pyr-cell-${k}`}
                        type="button"
                        className={`pyr-brick editable ${isActive ? 'active' : ''} ${
                          isWrongCell ? 'wrong-cell' : ''
                        } ${status === 'correct' ? 'right-cell' : ''}`}
                        onClick={() => {
                          playClick(soundEnabled);
                          setActiveKey(k);
                        }}
                      >
                        {userVal || '?'}
                      </button>
                    ) : (
                      <div key={k} className="pyr-brick fixed">
                        {cell}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            <div className="magic3-wrap">
              <div className="magic-sum-badge">🎯 Tổng mỗi hàng / cột / chéo = {puzzle.magicSum}</div>
              <div className="magic3-grid">
                {puzzle.initial.map((row, r) =>
                  row.map((cell, c) => {
                    const k = `${r}-${c}`;
                    const isBlank = cell === null;
                    const isActive = activeKey === k;
                    const userVal = values[k] || '';
                    const isWrongCell =
                      status === 'wrong' && isBlank && Number(userVal) !== puzzle.solution[r][c];
                    return isBlank ? (
                      <button
                        key={k}
                        id={`pyr-cell-${k}`}
                        type="button"
                        className={`magic3-cell editable ${isActive ? 'active' : ''} ${
                          isWrongCell ? 'wrong-cell' : ''
                        } ${status === 'correct' ? 'right-cell' : ''}`}
                        onClick={() => {
                          playClick(soundEnabled);
                          setActiveKey(k);
                        }}
                      >
                        {userVal || '?'}
                      </button>
                    ) : (
                      <div key={k} className="magic3-cell fixed">
                        {cell}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        <div className="tm-answer-panel">
          <div className="tm-answer-readout">
            <span>Đang điền ô đang sáng:</span>
            <strong id="tm-answer-val">{activeKey ? values[activeKey] || '?' : '✓'}</strong>
          </div>
          <MiniKeypad
            value={activeKey ? values[activeKey] || '' : ''}
            onDigit={handleDigit}
            onBackspace={handleBackspace}
            onSubmit={handleCheck}
            disabled={status === 'correct'}
            submitDisabled={!allFilled}
            submitLabel="Gửi ✓"
          />
        </div>
      </div>

      {showHint && <div className="hint-bubble">💡 {puzzle.hint}</div>}

      {status === 'wrong' && (
        <div className="tm-feedback wrong">
          <span>Có ô viền đỏ chưa khớp quy luật — con chạm vào ô đó để tính lại nhé!</span>
        </div>
      )}

      {status === 'correct' && (
        <>
          <div className="tm-feedback correct">
            <CheckCircle2 size={22} />
            <span>
              <Sparkles size={16} style={{ verticalAlign: 'middle' }} /> Tuyệt đỉnh! Tất cả các ô đều chính xác 100%!
            </span>
          </div>
          <div className="tm-action-row">
            <button id="btn-tm-next" type="button" className="btn-primary" onClick={handleNext}>
              {idx + 1 >= PYRAMID_MAGIC_PUZZLES.length
                ? 'Hoàn thành & Nhận thưởng 🎉'
                : 'Thử thách tiếp theo'}{' '}
              <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
