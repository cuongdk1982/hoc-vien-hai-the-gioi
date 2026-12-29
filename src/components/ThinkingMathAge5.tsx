import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import {
  getVerifiedMazes,
  SUDOKU4_PUZZLES,
  SYMMETRY_PUZZLES,
  TEN_FRAME_PUZZLES,
} from '../data/thinkingMathData';
import { playClick, playCorrect, playFanfare, playWrong, speakText, stopSpeaking } from '../utils/sound';

export interface ThinkingModuleRunProps {
  soundEnabled: boolean;
  onFinishModule: (correct: number, total: number, earned: number, title: string) => void;
}

// ============================================================================
// 1. KHUNG 10 Ô & TÁCH–GỘP SỐ (TEN-FRAME & NUMBER BONDS)
// ============================================================================
export const TenFrameModule: React.FC<ThinkingModuleRunProps> = ({
  soundEnabled,
  onFinishModule,
}) => {
  const [idx, setIdx] = useState(0);
  const puzzle = TEN_FRAME_PUZZLES[idx];

  const [cells, setCells] = useState<boolean[]>(() =>
    Array.from({ length: 10 }, (_, i) => i < puzzle.initialCount)
  );
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [showHint, setShowHint] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    const p = TEN_FRAME_PUZZLES[idx];
    setCells(Array.from({ length: 10 }, (_, i) => i < p.initialCount));
    setStatus('playing');
    setShowHint(false);
    speakText(p.speechText, 'vi-VN', soundEnabled);
    return () => stopSpeaking();
  }, [idx, soundEnabled]);

  const filledCount = cells.filter(Boolean).length;

  const toggleCell = (cellIdx: number) => {
    if (status === 'correct') return;
    // In 'add' or 'bond' modes, keep initial cells locked so child adds new items clearly
    if ((puzzle.mode === 'add' || puzzle.mode === 'bond') && cellIdx < puzzle.initialCount) {
      playClick(soundEnabled);
      return;
    }
    playClick(soundEnabled);
    setStatus('playing');
    setCells((prev) => prev.map((v, i) => (i === cellIdx ? !v : v)));
  };

  const handleCheck = () => {
    if (filledCount === puzzle.targetCount) {
      playCorrect(soundEnabled);
      setStatus('correct');
      setCorrectCount((c) => c + 1);
      speakText(puzzle.explanation, 'vi-VN', soundEnabled);
    } else {
      playWrong(soundEnabled);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= TEN_FRAME_PUZZLES.length) {
      playFanfare(soundEnabled);
      const total = TEN_FRAME_PUZZLES.length;
      onFinishModule(correctCount, total, correctCount * 4 + 10, 'Khung 10 Ô & Tách–Gộp Số');
    } else {
      setIdx((i) => i + 1);
    }
  };

  const addedPart = Math.max(0, filledCount - puzzle.initialCount);

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">Thử thách {idx + 1}/{TEN_FRAME_PUZZLES.length}</span>
        <button
          type="button"
          className="btn-speak"
          onClick={() => speakText(puzzle.speechText, 'vi-VN', true)}
        >
          <Volume2 size={18} /> Nghe đọc
        </button>
      </div>

      <h3 className="tm-prompt">{puzzle.prompt}</h3>

      {/* Interactive 2x5 Ten-Frame */}
      <div className="tenframe-layout">
        <div className="tenframe-board" role="group" aria-label="Khung 10 ô">
          {cells.map((filled, ci) => {
            const isLocked =
              (puzzle.mode === 'add' || puzzle.mode === 'bond') && ci < puzzle.initialCount;
            return (
              <button
                key={ci}
                id={`tenframe-cell-${ci}`}
                type="button"
                className={`tenframe-cell ${filled ? 'filled' : ''} ${isLocked ? 'locked' : ''}`}
                onClick={() => toggleCell(ci)}
                aria-label={`Ô số ${ci + 1} ${filled ? 'có hình' : 'trống'}`}
              >
                <span className="tf-num">{ci + 1}</span>
                {filled && <span className="tf-emoji">{puzzle.emoji}</span>}
              </button>
            );
          })}
        </div>

        {/* Live Singapore Number Bond Diagram */}
        <div className="number-bond-box">
          <div className="bond-title">Sơ đồ Tách – Gộp</div>
          <div className="bond-whole">
            <span>Tổng hiện có</span>
            <strong>{filledCount}</strong>
          </div>
          <div className="bond-lines" aria-hidden="true">
            <span>↙</span>
            <span>↘</span>
          </div>
          <div className="bond-parts">
            <div className="bond-part locked-part">
              <small>{puzzle.mode === 'sub' ? 'Ban đầu' : 'Có sẵn'}</small>
              <strong>{puzzle.initialCount}</strong>
            </div>
            <div className="bond-part added-part">
              <small>{puzzle.mode === 'sub' ? 'Đã bớt' : 'Bé thêm'}</small>
              <strong>
                {puzzle.mode === 'sub'
                  ? Math.max(0, puzzle.initialCount - filledCount)
                  : addedPart}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {showHint && <div className="hint-bubble">💡 {puzzle.hint}</div>}

      {status === 'wrong' && (
        <div className="tm-feedback wrong">
          <span>
            Ồ! Trong khung đang có <strong>{filledCount}</strong> {puzzle.itemName}. Con đếm lại và chạm thêm hoặc bớt cho đúng nhé!
          </span>
        </div>
      )}

      {status === 'correct' && (
        <div className="tm-feedback correct">
          <CheckCircle2 size={22} />
          <span>{puzzle.explanation}</span>
        </div>
      )}

      <div className="tm-action-row">
        {status !== 'correct' ? (
          <>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => {
                playClick(soundEnabled);
                setShowHint((h) => !h);
              }}
            >
              <HelpCircle size={17} /> Gợi ý
            </button>
            <button
              id="btn-tm-check"
              type="button"
              className="btn-primary"
              onClick={handleCheck}
            >
              <Sparkles size={18} /> Kiểm tra kết quả
            </button>
          </>
        ) : (
          <button
            id="btn-tm-next"
            type="button"
            className="btn-primary"
            onClick={handleNext}
          >
            {idx + 1 >= TEN_FRAME_PUZZLES.length ? 'Hoàn thành & Nhận thưởng 🎉' : 'Thử thách tiếp theo'}{' '}
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 2. SUDOKU HÌNH ẢNH 4x4 (EMOJI SUDOKU FOR AGE 5)
// ============================================================================
export const Sudoku4Module: React.FC<ThinkingModuleRunProps> = ({
  soundEnabled,
  onFinishModule,
}) => {
  const [idx, setIdx] = useState(0);
  const puzzle = SUDOKU4_PUZZLES[idx];

  const [grid, setGrid] = useState<number[][]>(() => puzzle.initial.map((r) => [...r]));
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [conflictMsg, setConflictMsg] = useState('');
  const [solved, setSolved] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);

  useEffect(() => {
    const p = SUDOKU4_PUZZLES[idx];
    const cloned = p.initial.map((r) => [...r]);
    setGrid(cloned);
    setConflictMsg('');
    setSolved(false);
    // Auto-select first empty cell for effortless tapping
    let firstEmpty: [number, number] | null = null;
    for (let r = 0; r < 4 && !firstEmpty; r++) {
      for (let c = 0; c < 4 && !firstEmpty; c++) {
        if (cloned[r][c] === -1) firstEmpty = [r, c];
      }
    }
    setSelectedCell(firstEmpty);
    speakText(
      'Con hãy chọn ô trống rồi chạm vào hình phù hợp, sao cho mỗi hàng và mỗi cột không có 2 hình giống nhau nhé!',
      'vi-VN',
      soundEnabled
    );
    return () => stopSpeaking();
  }, [idx, soundEnabled]);

  const checkSolved = (nextGrid: number[][]) => {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (nextGrid[r][c] !== puzzle.solution[r][c]) return false;
      }
    }
    return true;
  };

  const handleStamp = (symIdx: number) => {
    if (solved || !selectedCell) return;
    const [r, c] = selectedCell;
    if (puzzle.initial[r][c] !== -1) return;

    // Gentle live conflict check (row, col, or 2x2 sub-box)
    const rowDup = grid[r].some((v, cc) => cc !== c && v === symIdx);
    const colDup = grid.some((row, rr) => rr !== r && row[c] === symIdx);
    const br = Math.floor(r / 2) * 2;
    const bc = Math.floor(c / 2) * 2;
    let boxDup = false;
    for (let rr = br; rr < br + 2; rr++) {
      for (let cc = bc; cc < bc + 2; cc++) {
        if ((rr !== r || cc !== c) && grid[rr][cc] === symIdx) boxDup = true;
      }
    }

    const nextGrid = grid.map((row, rr) =>
      row.map((val, cc) => (rr === r && cc === c ? symIdx : val))
    );
    setGrid(nextGrid);

    if (rowDup || colDup || boxDup) {
      playWrong(soundEnabled);
      setConflictMsg(
        `Chú ý nhẹ: ${puzzle.symbols[symIdx]} đã có sẵn ở cùng ${
          rowDup ? 'hàng ngang' : colDup ? 'cột dọc' : 'ô vuông nhỏ 2×2'
        } rồi — con thử hình khác nhé!`
      );
      return;
    }

    setConflictMsg('');
    playCorrect(soundEnabled);

    if (checkSolved(nextGrid)) {
      setSolved(true);
      setSolvedCount((s) => s + 1);
      speakText('Hoan hô! Con giải xong bảng Sudoku công chúa rồi!', 'vi-VN', soundEnabled);
    } else {
      // Auto-advance cursor to next empty cell
      for (let rr = 0; rr < 4; rr++) {
        for (let cc = 0; cc < 4; cc++) {
          if (nextGrid[rr][cc] === -1) {
            setSelectedCell([rr, cc]);
            return;
          }
        }
      }
    }
  };

  const handleHintOneCell = () => {
    if (solved) return;
    playClick(soundEnabled);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (grid[r][c] !== puzzle.solution[r][c]) {
          const rightSym = puzzle.solution[r][c];
          const nextGrid = grid.map((row, rr) =>
            row.map((v, cc) => (rr === r && cc === c ? rightSym : v))
          );
          setGrid(nextGrid);
          setSelectedCell([r, c]);
          setConflictMsg(
            `💡 Gợi ý: Ô hàng ${r + 1}, cột ${c + 1} cần hình ${puzzle.symbols[rightSym]} (${puzzle.symbolNames[rightSym]})!`
          );
          if (checkSolved(nextGrid)) {
            setSolved(true);
            setSolvedCount((s) => s + 1);
          }
          return;
        }
      }
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= SUDOKU4_PUZZLES.length) {
      playFanfare(soundEnabled);
      const total = SUDOKU4_PUZZLES.length;
      onFinishModule(solvedCount, total, solvedCount * 5 + 12, 'Sudoku Hình Ảnh 4×4');
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">Bảng {idx + 1}/{SUDOKU4_PUZZLES.length} • {puzzle.title}</span>
        <button
          type="button"
          className="btn-secondary-sm"
          onClick={handleHintOneCell}
          disabled={solved}
        >
          <HelpCircle size={16} /> Gợi ý 1 ô
        </button>
      </div>

      <p className="tm-sub-hint">
        Chạm vào ô có dấu <strong>?</strong> rồi chọn 1 trong 4 hình bên dưới — mỗi hàng ngang, cột dọc và ô 2×2 có đủ 4 hình khác nhau!
      </p>

      <div className="sudoku4-grid" role="grid" aria-label="Bảng Sudoku 4x4">
        {grid.map((row, r) =>
          row.map((val, c) => {
            const isFixed = puzzle.initial[r][c] !== -1;
            const isSelected = selectedCell?.[0] === r && selectedCell?.[1] === c;
            const boxBorderRight = c === 1 ? 'sd-box-right' : '';
            const boxBorderBottom = r === 1 ? 'sd-box-bottom' : '';
            return (
              <button
                key={`${r}-${c}`}
                type="button"
                className={`sd4-cell ${isFixed ? 'fixed' : 'editable'} ${
                  isSelected ? 'selected' : ''
                } ${boxBorderRight} ${boxBorderBottom}`}
                onClick={() => {
                  if (!isFixed && !solved) {
                    playClick(soundEnabled);
                    setSelectedCell([r, c]);
                  }
                }}
              >
                {val >= 0 ? puzzle.symbols[val] : <span className="sd4-q">?</span>}
              </button>
            );
          })
        )}
      </div>

      {/* 4 Big Emoji Stamp Buttons */}
      <div className="sd4-palette">
        {puzzle.symbols.map((sym, si) => (
          <button
            key={si}
            id={`sd4-stamp-${si}`}
            type="button"
            className="sd4-stamp-btn"
            onClick={() => handleStamp(si)}
            disabled={solved || !selectedCell}
          >
            <span className="sd4-stamp-emoji">{sym}</span>
            <small>{puzzle.symbolNames[si]}</small>
          </button>
        ))}
      </div>

      {conflictMsg && <div className="hint-bubble">{conflictMsg}</div>}

      {solved && (
        <div className="tm-feedback correct">
          <CheckCircle2 size={22} />
          <span>Tuyệt vời! Mọi hàng, cột và ô vuông 2×2 đều chuẩn xác không trùng nhau!</span>
        </div>
      )}

      {solved && (
        <div className="tm-action-row">
          <button id="btn-tm-next" type="button" className="btn-primary" onClick={handleNext}>
            {idx + 1 >= SUDOKU4_PUZZLES.length ? 'Hoàn thành & Nhận thưởng 🎉' : 'Bảng tiếp theo'}{' '}
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 3. GƯƠNG THẦN ĐỐI XỨNG 6x6 (MIRROR SYMMETRY GRID)
// ============================================================================
export const SymmetryModule: React.FC<ThinkingModuleRunProps> = ({
  soundEnabled,
  onFinishModule,
}) => {
  const [idx, setIdx] = useState(0);
  const puzzle = SYMMETRY_PUZZLES[idx];

  const [rightGrid, setRightGrid] = useState<number[][]>(() =>
    Array.from({ length: 6 }, () => [0, 0, 0])
  );
  const [hintCell, setHintCell] = useState<string | null>(null);
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [solvedCount, setSolvedCount] = useState(0);

  useEffect(() => {
    setRightGrid(Array.from({ length: 6 }, () => [0, 0, 0]));
    setHintCell(null);
    setStatus('playing');
    speakText(
      `Con hãy chạm tô các ô bên phải tấm gương sao cho đối xứng giống hệt hình ${SYMMETRY_PUZZLES[idx].title} bên trái nhé!`,
      'vi-VN',
      soundEnabled
    );
    return () => stopSpeaking();
  }, [idx, soundEnabled]);

  const toggleRightCell = (r: number, c: number) => {
    if (status === 'correct') return;
    playClick(soundEnabled);
    setHintCell(null);
    setStatus('playing');
    setRightGrid((prev) =>
      prev.map((row, rr) => row.map((v, cc) => (rr === r && cc === c ? (v ? 0 : 1) : v)))
    );
  };

  const getExpectedRight = (r: number, c: number) => puzzle.leftHalf[r][2 - c];

  const handleCheck = () => {
    let allMatch = true;
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 3; c++) {
        if (rightGrid[r][c] !== getExpectedRight(r, c)) {
          allMatch = false;
        }
      }
    }
    if (allMatch) {
      playCorrect(soundEnabled);
      setStatus('correct');
      setSolvedCount((s) => s + 1);
      speakText(`Xuất sắc! Bức tranh ${puzzle.title} đối xứng đẹp lung linh!`, 'vi-VN', soundEnabled);
    } else {
      playWrong(soundEnabled);
      setStatus('wrong');
    }
  };

  const handleHint = () => {
    playClick(soundEnabled);
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 3; c++) {
        if (rightGrid[r][c] !== getExpectedRight(r, c)) {
          setHintCell(`${r}-${c}`);
          return;
        }
      }
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= SYMMETRY_PUZZLES.length) {
      playFanfare(soundEnabled);
      const total = SYMMETRY_PUZZLES.length;
      onFinishModule(solvedCount, total, solvedCount * 5 + 10, 'Gương Thần Đối Xứng');
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">
          Hình {idx + 1}/{SYMMETRY_PUZZLES.length} • {puzzle.emoji} {puzzle.title}
        </span>
        <button
          type="button"
          className="btn-secondary-sm"
          onClick={() => {
            playClick(soundEnabled);
            setRightGrid(Array.from({ length: 6 }, () => [0, 0, 0]));
            setStatus('playing');
          }}
        >
          <RotateCcw size={15} /> Tô lại
        </button>
      </div>

      <p className="tm-sub-hint">
        Nhìn mẫu bên trái đường gương màu vàng ✨ rồi chạm tô các ô đối xứng ở bên phải nhé!
      </p>

      <div className="symmetry-stage">
        <div className="sym-side">
          <div className="sym-side-label">Mẫu bên trái</div>
          <div className="sym-half-grid">
            {puzzle.leftHalf.map((row, r) =>
              row.map((val, c) => (
                <div
                  key={`L-${r}-${c}`}
                  className={`sym-cell locked ${val ? 'filled' : ''}`}
                  style={val ? { backgroundColor: puzzle.color } : undefined}
                />
              ))
            )}
          </div>
        </div>

        <div className="sym-mirror-axis" aria-hidden="true">
          <span>🪞</span>
        </div>

        <div className="sym-side">
          <div className="sym-side-label">Bé tô bên phải</div>
          <div className="sym-half-grid">
            {rightGrid.map((row, r) =>
              row.map((val, c) => {
                const isHinted = hintCell === `${r}-${c}`;
                return (
                  <button
                    key={`R-${r}-${c}`}
                    id={`sym-r-${r}-${c}`}
                    type="button"
                    className={`sym-cell editable ${val ? 'filled' : ''} ${
                      isHinted ? 'hint-pulse' : ''
                    }`}
                    style={val ? { backgroundColor: puzzle.color } : undefined}
                    onClick={() => toggleRightCell(r, c)}
                    aria-label={`Ô phải hàng ${r + 1} cột ${c + 1}`}
                  />
                );
              })
            )}
          </div>
        </div>
      </div>

      {status === 'wrong' && (
        <div className="tm-feedback wrong">
          <span>Gần đúng rồi! Bấm nút "Gợi ý ô sai" để chiếc gương chớp sáng chỉ chỗ cần sửa nhé!</span>
        </div>
      )}

      {status === 'correct' && (
        <div className="tm-feedback correct">
          <CheckCircle2 size={22} />
          <span>Tuyệt vời! Hình {puzzle.emoji} {puzzle.title} đối xứng chuẩn 100%!</span>
        </div>
      )}

      <div className="tm-action-row">
        {status !== 'correct' ? (
          <>
            <button type="button" className="btn-secondary-sm" onClick={handleHint}>
              <HelpCircle size={17} /> Gợi ý ô cần sửa
            </button>
            <button id="btn-tm-check" type="button" className="btn-primary" onClick={handleCheck}>
              <Sparkles size={18} /> Soi Gương Kiểm Tra
            </button>
          </>
        ) : (
          <button id="btn-tm-next" type="button" className="btn-primary" onClick={handleNext}>
            {idx + 1 >= SYMMETRY_PUZZLES.length ? 'Hoàn thành & Nhận thưởng 🎉' : 'Bức tranh tiếp theo'}{' '}
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 4. MÊ CUNG ĐẾM SỐ 1 -> 10 (NUMBER PATH MAZE)
// ============================================================================
export const NumberMazeModule: React.FC<ThinkingModuleRunProps> = ({
  soundEnabled,
  onFinishModule,
}) => {
  const mazes = useMemo(() => getVerifiedMazes(), []);
  const [idx, setIdx] = useState(0);
  const maze = mazes[idx];

  const [step, setStep] = useState(1); // currently standing on step 1 (index 0 of maze.path)
  const [wrongKey, setWrongKey] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);

  useEffect(() => {
    setStep(1);
    setWrongKey(null);
    setSolved(false);
    const m = mazes[idx];
    speakText(
      `Con hãy chạm lần lượt các ô liền kề theo đúng thứ tự từ số 1 đến số ${m.maxNum} nhé!`,
      'vi-VN',
      soundEnabled
    );
    return () => stopSpeaking();
  }, [idx, mazes, soundEnabled]);

  const visitedSet = useMemo(() => {
    const s = new Set<string>();
    for (let i = 0; i < step; i++) {
      const [r, c] = maze.path[i];
      s.add(`${r},${c}`);
    }
    return s;
  }, [maze.path, step]);

  const currentPos = maze.path[step - 1];
  const goalPos = maze.path[maze.path.length - 1];

  const handleCellClick = (r: number, c: number) => {
    if (solved) return;
    const isNeighbor =
      Math.abs(r - currentPos[0]) + Math.abs(c - currentPos[1]) === 1;
    const nextExpected = step + 1;
    const val = maze.grid[r][c];
    const [expR, expC] = maze.path[step];

    if (isNeighbor && val === nextExpected && r === expR && c === expC) {
      playCorrect(soundEnabled);
      setWrongKey(null);
      setStep(nextExpected);
      if (nextExpected === maze.maxNum) {
        setSolved(true);
        setSolvedCount((s) => s + 1);
        speakText('Hoan hô! Con đã về tới đích rồi!', 'vi-VN', soundEnabled);
      } else {
        speakText(`Số ${nextExpected}!`, 'vi-VN', soundEnabled);
      }
    } else {
      playWrong(soundEnabled);
      setWrongKey(`${r},${c}`);
      window.setTimeout(() => setWrongKey(null), 500);
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= mazes.length) {
      playFanfare(soundEnabled);
      onFinishModule(solvedCount, mazes.length, solvedCount * 5 + 10, 'Mê Cung Đếm Số 1 → 10');
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">Màn {idx + 1}/{mazes.length} • {maze.title}</span>
        <span className="tm-pill accent">
          {solved ? '🎉 Đã tới đích!' : `Tìm số tiếp theo: ${step + 1}`}
        </span>
      </div>

      <p className="tm-sub-hint">
        Đang ở số <strong>{step}</strong> ({maze.startEmoji}). Chạm vào ô <strong>liền cạnh</strong> mang số <strong>{Math.min(step + 1, maze.maxNum)}</strong> để đi tiếp!
      </p>

      <div className="maze-grid" role="grid" aria-label="Mê cung đếm số">
        {maze.grid.map((row, r) =>
          row.map((num, c) => {
            const key = `${r},${c}`;
            const isVisited = visitedSet.has(key);
            const isCurrent = currentPos[0] === r && currentPos[1] === c;
            const isGoal = goalPos[0] === r && goalPos[1] === c;
            const isWrong = wrongKey === key;
            return (
              <button
                key={key}
                id={`maze-cell-${r}-${c}`}
                type="button"
                className={`maze-cell ${isVisited ? 'visited' : ''} ${
                  isCurrent ? 'current' : ''
                } ${isGoal ? 'goal' : ''} ${isWrong ? 'shake-wrong' : ''}`}
                onClick={() => handleCellClick(r, c)}
              >
                <span className="maze-num">{num}</span>
                {isCurrent && <span className="maze-actor">{maze.startEmoji}</span>}
                {!isCurrent && isGoal && <span className="maze-actor">{maze.goalEmoji}</span>}
              </button>
            );
          })
        )}
      </div>

      {solved && (
        <>
          <div className="tm-feedback correct">
            <CheckCircle2 size={22} />
            <span>
              Giỏi quá! Con đã dẫn {maze.startEmoji} đi đúng thứ tự 1 → {maze.maxNum} tới {maze.goalEmoji}!
            </span>
          </div>
          <div className="tm-action-row">
            <button id="btn-tm-next" type="button" className="btn-primary" onClick={handleNext}>
              {idx + 1 >= mazes.length ? 'Hoàn thành & Nhận thưởng 🎉' : 'Mê cung tiếp theo'}{' '}
              <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
