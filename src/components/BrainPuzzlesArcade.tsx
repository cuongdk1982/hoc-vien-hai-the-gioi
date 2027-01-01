import React, { useEffect, useState } from 'react';
import { Lightbulb, RotateCcw, Sparkles, Undo2 } from 'lucide-react';
import { AgeTrack } from '../types';
import { playClick, playCorrect, playFanfare, playPop, playWrong } from '../utils/sound';

interface BrainPuzzlesArcadeProps {
  ageTrack: AgeTrack;
  isSpace: boolean;
  soundEnabled: boolean;
  onAwardLearning: (correct: number, total: number, earned: number, label: string) => void;
}

type PuzzleTab = 'watersort' | 'sudoku' | 'merge2048';

// ==================== 1. WATER SORT LEVELS ====================
const COLOR_HEX: Record<string, string> = {
  R: '#ef4444',
  B: '#3b82f6',
  Y: '#facc15',
  G: '#22c55e',
  P: '#a855f7',
};
const TUBE_CAP = 4;

// Guaranteed solvable levels (bottom -> top array order)
const WATER_LEVELS: { name: string; tubes: string[][] }[] = [
  {
    name: 'Màn 1 — Khởi Động (3 màu)',
    tubes: [
      ['R', 'B', 'R', 'B'],
      ['B', 'Y', 'B', 'Y'],
      ['Y', 'R', 'Y', 'R'],
      [],
      [],
    ],
  },
  {
    name: 'Màn 2 — Cầu Vồng (3 màu)',
    tubes: [
      ['Y', 'R', 'B', 'R'],
      ['R', 'B', 'Y', 'B'],
      ['B', 'Y', 'R', 'Y'],
      [],
      [],
    ],
  },
  {
    name: 'Màn 3 — Thử Thách 4 Màu',
    tubes: [
      ['R', 'G', 'B', 'Y'],
      ['Y', 'B', 'G', 'R'],
      ['G', 'R', 'Y', 'B'],
      ['B', 'Y', 'R', 'G'],
      [],
      [],
    ],
  },
  {
    name: 'Màn 4 — Phòng Thí Nghiệm (4 màu)',
    tubes: [
      ['B', 'R', 'G', 'B'],
      ['Y', 'G', 'R', 'Y'],
      ['R', 'Y', 'B', 'G'],
      ['G', 'B', 'Y', 'R'],
      [],
      [],
    ],
  },
  {
    name: 'Màn 5 — Cao Thủ 5 Màu',
    tubes: [
      ['P', 'R', 'B', 'G'],
      ['Y', 'P', 'G', 'R'],
      ['B', 'Y', 'R', 'P'],
      ['G', 'B', 'P', 'Y'],
      ['R', 'G', 'Y', 'B'],
      [],
      [],
    ],
  },
];

function isWaterSolved(tubes: string[][]): boolean {
  return tubes.every(
    (t) => t.length === 0 || (t.length === TUBE_CAP && t.every((c) => c === t[0]))
  );
}

// ==================== 2. SUDOKU NHÍ PUZZLES ====================
interface SudokuPuzzle {
  id: string;
  title: string;
  size: 4 | 6;
  boxR: number;
  boxC: number;
  mode: 'emoji' | 'num';
  puzzle: number[][]; // 0 = empty
  solution: number[][];
}

const SUDOKU_EMOJIS = ['', '🌸', '⭐', '🦋', '🍓'];

const SUDOKU_PUZZLES: SudokuPuzzle[] = [
  {
    id: 'su-em-1',
    title: 'Sudoku Hình 4×4 — Dễ (5 tuổi)',
    size: 4,
    boxR: 2,
    boxC: 2,
    mode: 'emoji',
    puzzle: [
      [1, 0, 3, 4],
      [3, 4, 0, 2],
      [2, 1, 4, 0],
      [0, 3, 2, 1],
    ],
    solution: [
      [1, 2, 3, 4],
      [3, 4, 1, 2],
      [2, 1, 4, 3],
      [4, 3, 2, 1],
    ],
  },
  {
    id: 'su-em-2',
    title: 'Sudoku Hình 4×4 — Vườn Hoa',
    size: 4,
    boxR: 2,
    boxC: 2,
    mode: 'emoji',
    puzzle: [
      [0, 3, 0, 1],
      [1, 0, 3, 4],
      [3, 4, 1, 0],
      [0, 1, 4, 3],
    ],
    solution: [
      [4, 3, 2, 1],
      [1, 2, 3, 4],
      [3, 4, 1, 2],
      [2, 1, 4, 3],
    ],
  },
  {
    id: 'su-num4-1',
    title: 'Sudoku Số 4×4 — Khởi Động',
    size: 4,
    boxR: 2,
    boxC: 2,
    mode: 'num',
    puzzle: [
      [0, 2, 0, 4],
      [3, 0, 1, 2],
      [2, 1, 0, 3],
      [4, 0, 2, 0],
    ],
    solution: [
      [1, 2, 3, 4],
      [3, 4, 1, 2],
      [2, 1, 4, 3],
      [4, 3, 2, 1],
    ],
  },
  {
    id: 'su-num6-1',
    title: 'Sudoku Số 6×6 — Siêu Trí Tuệ Lớp 3',
    size: 6,
    boxR: 2,
    boxC: 3,
    mode: 'num',
    puzzle: [
      [1, 2, 0, 4, 5, 6],
      [4, 5, 6, 1, 0, 3],
      [2, 0, 1, 5, 6, 4],
      [5, 6, 4, 0, 3, 1],
      [3, 1, 2, 6, 4, 0],
      [6, 4, 5, 3, 1, 2],
    ],
    solution: [
      [1, 2, 3, 4, 5, 6],
      [4, 5, 6, 1, 2, 3],
      [2, 3, 1, 5, 6, 4],
      [5, 6, 4, 2, 3, 1],
      [3, 1, 2, 6, 4, 5],
      [6, 4, 5, 3, 1, 2],
    ],
  },
];

// ==================== 3. 2048 HELPERS ====================
function spawnTile(grid: number[][]): number[][] {
  const next = grid.map((r) => [...r]);
  const empties: [number, number][] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (next[r][c] === 0) empties.push([r, c]);
    }
  }
  if (empties.length === 0) return next;
  const [rr, cc] = empties[Math.floor(Math.random() * empties.length)];
  next[rr][cc] = Math.random() < 0.85 ? 2 : 4;
  return next;
}

function init2048(): number[][] {
  const empty = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];
  return spawnTile(spawnTile(empty));
}

function slideRowLeft(row: number[]): { row: number[]; gained: number; moved: boolean } {
  const nonZero = row.filter((v) => v !== 0);
  const out: number[] = [];
  let gained = 0;
  for (let i = 0; i < nonZero.length; i++) {
    if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
      const merged = nonZero[i] * 2;
      out.push(merged);
      gained += merged;
      i++;
    } else {
      out.push(nonZero[i]);
    }
  }
  while (out.length < 4) out.push(0);
  const moved = out.some((v, idx) => v !== row[idx]);
  return { row: out, gained, moved };
}

function move2048(
  grid: number[][],
  dir: 'left' | 'right' | 'up' | 'down'
): { next: number[][]; gained: number; moved: boolean } {
  let work = grid.map((r) => [...r]);
  const rotateCW = (m: number[][]) =>
    m[0].map((_, c) => m.map((row) => row[c]).reverse());
  const rotations = dir === 'left' ? 0 : dir === 'down' ? 1 : dir === 'right' ? 2 : 3;
  for (let i = 0; i < rotations; i++) work = rotateCW(work);

  let gained = 0;
  let moved = false;
  work = work.map((r) => {
    const res = slideRowLeft(r);
    gained += res.gained;
    if (res.moved) moved = true;
    return res.row;
  });

  for (let i = 0; i < (4 - rotations) % 4; i++) work = rotateCW(work);
  if (moved) work = spawnTile(work);
  return { next: work, gained, moved };
}

const TILE_COLORS: Record<number, { bg: string; fg: string }> = {
  0: { bg: 'rgba(148,163,184,0.16)', fg: 'transparent' },
  2: { bg: '#fef3c7', fg: '#78350f' },
  4: { bg: '#fde68a', fg: '#78350f' },
  8: { bg: '#fdba74', fg: '#ffffff' },
  16: { bg: '#fb923c', fg: '#ffffff' },
  32: { bg: '#f87171', fg: '#ffffff' },
  64: { bg: '#ef4444', fg: '#ffffff' },
  128: { bg: '#a78bfa', fg: '#ffffff' },
  256: { bg: '#8b5cf6', fg: '#ffffff' },
  512: { bg: '#38bdf8', fg: '#ffffff' },
  1024: { bg: '#10b981', fg: '#ffffff' },
  2048: { bg: '#f59e0b', fg: '#ffffff' },
};

export const BrainPuzzlesArcade: React.FC<BrainPuzzlesArcadeProps> = ({
  ageTrack,
  isSpace,
  soundEnabled,
  onAwardLearning,
}) => {
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const [puzzleTab, setPuzzleTab] = useState<PuzzleTab>('watersort');

  // ===== 1. WATER SORT STATE =====
  const [wsLevelIdx, setWsLevelIdx] = useState(0);
  const [wsTubes, setWsTubes] = useState<string[][]>(() =>
    WATER_LEVELS[0].tubes.map((t) => [...t])
  );
  const [wsHistory, setWsHistory] = useState<string[][][]>([]);
  const [wsSelected, setWsSelected] = useState<number | null>(null);
  const [wsWon, setWsWon] = useState(false);

  const loadWaterLevel = (idx: number) => {
    playClick(soundEnabled);
    setWsLevelIdx(idx);
    setWsTubes(WATER_LEVELS[idx].tubes.map((t) => [...t]));
    setWsHistory([]);
    setWsSelected(null);
    setWsWon(false);
  };

  const handleTapTube = (idx: number) => {
    if (wsWon) return;
    if (wsSelected === null) {
      if (wsTubes[idx].length === 0) return;
      playClick(soundEnabled);
      setWsSelected(idx);
      return;
    }
    if (wsSelected === idx) {
      setWsSelected(null);
      return;
    }
    const from = wsTubes[wsSelected];
    const to = wsTubes[idx];
    const topColor = from[from.length - 1];
    const canPour =
      from.length > 0 &&
      to.length < TUBE_CAP &&
      (to.length === 0 || to[to.length - 1] === topColor);

    if (!canPour) {
      playWrong(soundEnabled);
      setWsSelected(null);
      return;
    }

    const prevSnapshot = wsTubes.map((t) => [...t]);
    const next = wsTubes.map((t) => [...t]);
    while (
      next[wsSelected].length > 0 &&
      next[wsSelected][next[wsSelected].length - 1] === topColor &&
      next[idx].length < TUBE_CAP
    ) {
      next[idx].push(next[wsSelected].pop()!);
    }
    playPop(soundEnabled);
    setWsHistory((h) => [...h, prevSnapshot]);
    setWsTubes(next);
    setWsSelected(null);

    if (isWaterSolved(next)) {
      playFanfare(soundEnabled);
      setWsWon(true);
      onAwardLearning(1, 1, 12 + wsLevelIdx * 2, `Rót Nước Màu — Màn ${wsLevelIdx + 1}`);
    }
  };

  const undoWater = () => {
    if (wsHistory.length === 0 || wsWon) return;
    playClick(soundEnabled);
    const prev = wsHistory[wsHistory.length - 1];
    setWsTubes(prev);
    setWsHistory((h) => h.slice(0, -1));
    setWsSelected(null);
  };

  // ===== 2. SUDOKU STATE =====
  const defaultSudokuIdx = ageTrack === 'age6' ? 0 : 2;
  const [suIdx, setSuIdx] = useState(defaultSudokuIdx);
  const curSudoku = SUDOKU_PUZZLES[suIdx];
  const [suGrid, setSuGrid] = useState<number[][]>(() =>
    SUDOKU_PUZZLES[defaultSudokuIdx].puzzle.map((r) => [...r])
  );
  const [suSel, setSuSel] = useState<[number, number] | null>(null);
  const [suMsg, setSuMsg] = useState('');
  const [suWon, setSuWon] = useState(false);

  const loadSudoku = (idx: number) => {
    playClick(soundEnabled);
    setSuIdx(idx);
    setSuGrid(SUDOKU_PUZZLES[idx].puzzle.map((r) => [...r]));
    setSuSel(null);
    setSuMsg('');
    setSuWon(false);
  };

  const placeSudokuVal = (val: number) => {
    if (!suSel || suWon) return;
    const [r, c] = suSel;
    if (curSudoku.puzzle[r][c] !== 0) return; // fixed clue
    const next = suGrid.map((row) => [...row]);
    next[r][c] = val;
    setSuGrid(next);

    if (val === curSudoku.solution[r][c]) {
      playCorrect(soundEnabled);
      setSuMsg('✅ Chuẩn không cần chỉnh!');
      const allDone = next.every((row, ri) =>
        row.every((cell, ci) => cell === curSudoku.solution[ri][ci])
      );
      if (allDone) {
        playFanfare(soundEnabled);
        setSuWon(true);
        setSuMsg(`🏆 TUYỆT VỜI! Con đã giải xong ${curSudoku.title}! (+15 ${currencyEmoji})`);
        onAwardLearning(1, 1, 15, curSudoku.title);
      }
    } else if (val === 0) {
      playClick(soundEnabled);
      setSuMsg('');
    } else {
      playWrong(soundEnabled);
      setSuMsg('⚠️ Ô này bị trùng hàng/cột hoặc ô vuông rồi — thử hình/số khác nhé!');
    }
  };

  const hintSudoku = () => {
    if (suWon) return;
    for (let r = 0; r < curSudoku.size; r++) {
      for (let c = 0; c < curSudoku.size; c++) {
        if (suGrid[r][c] !== curSudoku.solution[r][c]) {
          const next = suGrid.map((row) => [...row]);
          next[r][c] = curSudoku.solution[r][c];
          setSuGrid(next);
          setSuSel([r, c]);
          playPop(soundEnabled);
          setSuMsg('💡 Đã mở gợi ý 1 ô cho con rồi nhé!');
          const allDone = next.every((row, ri) =>
            row.every((cell, ci) => cell === curSudoku.solution[ri][ci])
          );
          if (allDone) {
            playFanfare(soundEnabled);
            setSuWon(true);
            onAwardLearning(1, 1, 12, curSudoku.title);
          }
          return;
        }
      }
    }
  };

  // ===== 3. 2048 STATE =====
  const [grid2048, setGrid2048] = useState<number[][]>(() => init2048());
  const [score2048, setScore2048] = useState(0);
  const [claimed2048Milestone, setClaimed2048Milestone] = useState(false);
  const maxTile2048 = Math.max(...grid2048.flat());
  const goalTile2048 = ageTrack === 'age6' ? 64 : 256;

  const doMove2048 = (dir: 'left' | 'right' | 'up' | 'down') => {
    const res = move2048(grid2048, dir);
    if (!res.moved) return;
    playPop(soundEnabled);
    setGrid2048(res.next);
    setScore2048((s) => s + res.gained);
    const newMax = Math.max(...res.next.flat());
    if (newMax >= goalTile2048 && !claimed2048Milestone) {
      setClaimed2048Milestone(true);
      playFanfare(soundEnabled);
      onAwardLearning(1, 1, 18, `Gộp Số 2048 (đạt ô ${newMax})`);
    }
  };

  useEffect(() => {
    if (puzzleTab !== 'merge2048') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); doMove2048('left'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); doMove2048('right'); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); doMove2048('up'); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); doMove2048('down'); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="hz-brain-wrap">
      <div className="hz-lab-pills">
        <button
          id="btn-brain-watersort"
          type="button"
          className={`pill-tab ${puzzleTab === 'watersort' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setPuzzleTab('watersort');
          }}
        >
          🧪 Rót Nước Màu (Water Sort)
        </button>
        <button
          id="btn-brain-sudoku"
          type="button"
          className={`pill-tab ${puzzleTab === 'sudoku' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setPuzzleTab('sudoku');
          }}
        >
          🧩 Sudoku Nhí (Hình &amp; Số)
        </button>
        <button
          id="btn-brain-2048"
          type="button"
          className={`pill-tab ${puzzleTab === 'merge2048' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setPuzzleTab('merge2048');
          }}
        >
          🔢 Gộp Số 2048 Nhí
        </button>
      </div>

      {/* 1. WATER SORT */}
      {puzzleTab === 'watersort' && (
        <div className="hz-lab-card">
          <div className="hz-lab-head">
            <div>
              <h3>🧪 Rót Nước Màu — {WATER_LEVELS[wsLevelIdx].name}</h3>
              <p>Chạm 1 ống để chọn rồi chạm ống khác để rót nước cùng màu. Xếp mỗi ống thành 1 màu duy nhất để thắng!</p>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button type="button" className="mini-chip-btn" disabled={wsHistory.length === 0} onClick={undoWater}>
                <Undo2 size={14} /> Đi lại
              </button>
              <button type="button" className="mini-chip-btn" onClick={() => loadWaterLevel(wsLevelIdx)}>
                <RotateCcw size={14} /> Xếp lại
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
            {WATER_LEVELS.map((lv, idx) => (
              <button
                key={lv.name}
                type="button"
                className={`mini-chip-btn ${wsLevelIdx === idx ? 'active' : ''}`}
                onClick={() => loadWaterLevel(idx)}
              >
                Màn {idx + 1}
              </button>
            ))}
          </div>

          <div className="hz-tubes-stage">
            {wsTubes.map((tube, idx) => {
              const isSel = wsSelected === idx;
              const isComplete = tube.length === TUBE_CAP && tube.every((c) => c === tube[0]);
              return (
                <button
                  key={idx}
                  id={`btn-tube-${idx}`}
                  type="button"
                  className={`hz-tube ${isSel ? 'selected' : ''} ${isComplete ? 'done' : ''}`}
                  onClick={() => handleTapTube(idx)}
                >
                  {Array.from({ length: TUBE_CAP }).map((_, layerIdx) => {
                    const colorKey = tube[layerIdx];
                    return (
                      <div
                        key={layerIdx}
                        className="hz-tube-layer"
                        style={{ backgroundColor: colorKey ? COLOR_HEX[colorKey] : 'transparent' }}
                      />
                    );
                  })}
                  {isComplete && <span className="hz-tube-star">✨</span>}
                </button>
              );
            })}
          </div>

          {wsWon && (
            <div className="hz-explain-box ok" style={{ marginTop: 14 }}>
              <strong>🎉 Xuất sắc! Con đã phân loại hoàn hảo {WATER_LEVELS[wsLevelIdx].name} (+{12 + wsLevelIdx * 2} {currencyEmoji})!</strong>
              {wsLevelIdx + 1 < WATER_LEVELS.length && (
                <button type="button" className="btn-primary-sm" onClick={() => loadWaterLevel(wsLevelIdx + 1)}>
                  Sang Màn {wsLevelIdx + 2} →
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* 2. SUDOKU NHÍ */}
      {puzzleTab === 'sudoku' && (
        <div className="hz-lab-card">
          <div className="hz-lab-head">
            <div>
              <h3>🧩 {curSudoku.title}</h3>
              <p>Điền hình/số vào ô trống sao cho <strong>mỗi hàng, mỗi cột và mỗi khung vuông</strong> không có hình/số nào trùng nhau!</p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button id="btn-sudoku-hint" type="button" className="mini-chip-btn" onClick={hintSudoku}>
                <Lightbulb size={14} /> Gợi ý 1 ô
              </button>
              <button type="button" className="mini-chip-btn" onClick={() => loadSudoku(suIdx)}>
                <RotateCcw size={14} /> Làm lại
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
            {SUDOKU_PUZZLES.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`mini-chip-btn ${suIdx === idx ? 'active' : ''}`}
                onClick={() => loadSudoku(idx)}
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="hz-sudoku-layout">
            <div
              className="hz-sudoku-grid"
              style={{ gridTemplateColumns: `repeat(${curSudoku.size}, 1fr)` }}
            >
              {suGrid.map((row, r) =>
                row.map((val, c) => {
                  const isFixed = curSudoku.puzzle[r][c] !== 0;
                  const isSelected = suSel?.[0] === r && suSel?.[1] === c;
                  const isWrong = val !== 0 && val !== curSudoku.solution[r][c];
                  const boxBorderRight = (c + 1) % curSudoku.boxC === 0 && c + 1 < curSudoku.size;
                  const boxBorderBottom = (r + 1) % curSudoku.boxR === 0 && r + 1 < curSudoku.size;
                  return (
                    <button
                      key={`${r}-${c}`}
                      id={`su-cell-${r}-${c}`}
                      type="button"
                      className={`hz-su-cell ${isFixed ? 'fixed' : ''} ${isSelected ? 'selected' : ''} ${isWrong ? 'wrong' : ''}`}
                      style={{
                        borderRightWidth: boxBorderRight ? 3 : 1,
                        borderBottomWidth: boxBorderBottom ? 3 : 1,
                      }}
                      onClick={() => {
                        if (!isFixed) {
                          playClick(soundEnabled);
                          setSuSel([r, c]);
                        }
                      }}
                    >
                      {val === 0
                        ? ''
                        : curSudoku.mode === 'emoji'
                        ? SUDOKU_EMOJIS[val]
                        : val}
                    </button>
                  );
                })
              )}
            </div>

            <div className="hz-sudoku-picker">
              <strong>👆 Chạm ô trống rồi chọn {curSudoku.mode === 'emoji' ? 'hình' : 'số'}:</strong>
              <div className="hz-su-pad">
                {Array.from({ length: curSudoku.size }).map((_, i) => {
                  const v = i + 1;
                  return (
                    <button
                      key={v}
                      id={`su-pick-${v}`}
                      type="button"
                      className="hz-su-pick-btn"
                      onClick={() => placeSudokuVal(v)}
                    >
                      {curSudoku.mode === 'emoji' ? SUDOKU_EMOJIS[v] : v}
                    </button>
                  );
                })}
                <button type="button" className="hz-su-pick-btn clear" onClick={() => placeSudokuVal(0)}>
                  ⌫
                </button>
              </div>
              {suMsg && <div className="hz-inline-msg">{suMsg}</div>}
            </div>
          </div>
        </div>
      )}

      {/* 3. 2048 NHÍ */}
      {puzzleTab === 'merge2048' && (
        <div className="hz-lab-card">
          <div className="hz-lab-head">
            <div>
              <h3>🔢 Gộp Số 2048 Nhí (Rèn Nhạy Số &amp; Nhân Đôi)</h3>
              <p>Gộp 2 ô giống nhau (2+2=4, 4+4=8...) bằng phím mũi tên hoặc nút bấm bên dưới! Đạt ô <strong>{goalTile2048}</strong> để nhận thưởng lớn +{18} {currencyEmoji}!</p>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className="hz-badge">Điểm: {score2048} • Ô lớn nhất: {maxTile2048}</span>
              <button
                type="button"
                className="mini-chip-btn"
                onClick={() => {
                  playClick(soundEnabled);
                  setGrid2048(init2048());
                  setScore2048(0);
                  setClaimed2048Milestone(false);
                }}
              >
                <RotateCcw size={14} /> Ván mới
              </button>
            </div>
          </div>

          <div className="hz-2048-layout">
            <div className="hz-2048-board">
              {grid2048.flat().map((v, i) => {
                const col = TILE_COLORS[v] || { bg: '#0f172a', fg: '#fff' };
                return (
                  <div
                    key={i}
                    className="hz-2048-tile"
                    style={{ backgroundColor: col.bg, color: col.fg }}
                  >
                    {v > 0 ? v : ''}
                  </div>
                );
              })}
            </div>

            <div className="hz-2048-pad">
              <p style={{ margin: '0 0 8px', fontWeight: 700 }}>🎮 Trượt các ô số:</p>
              <div className="hz-dpad">
                <span />
                <button id="btn-2048-up" type="button" className="hz-dpad-btn" onClick={() => doMove2048('up')}>⬆️</button>
                <span />
                <button id="btn-2048-left" type="button" className="hz-dpad-btn" onClick={() => doMove2048('left')}>⬅️</button>
                <button id="btn-2048-down" type="button" className="hz-dpad-btn" onClick={() => doMove2048('down')}>⬇️</button>
                <button id="btn-2048-right" type="button" className="hz-dpad-btn" onClick={() => doMove2048('right')}>➡️</button>
              </div>
              {claimed2048Milestone && (
                <div className="hz-inline-msg" style={{ marginTop: 10 }}>
                  <Sparkles size={15} /> Đỉnh quá! Con đã đạt ô {goalTile2048} và nhận +18 {currencyEmoji}! Tiếp tục gộp tới 2048 nhé!
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
