import React, { useEffect, useState } from 'react';
import { ArrowLeft, Bot, RotateCcw, Trophy, Users } from 'lucide-react';
import { ChildProfile } from '../types';
import { playClick, playCorrect, playFanfare, playWrong } from '../utils/sound';
import { ChessMiniStudio } from './ChessMiniStudio';

interface FolkGamesStudioProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
}

type FolkTab = 'caro' | 'oanquan' | 'chess';
type PlayVs = 'ai' | 'pvp';

// ============================================================================
// CARO 13x13 HELPERS
// ============================================================================
const CARO_SIZE = 13;
type CaroCell = '' | 'X' | 'O';

const DIRS: [number, number][] = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
];

function findCaroWin(board: CaroCell[][]): { winner: 'X' | 'O'; line: [number, number][] } | null {
  for (let r = 0; r < CARO_SIZE; r++) {
    for (let c = 0; c < CARO_SIZE; c++) {
      const p = board[r][c];
      if (!p) continue;
      for (const [dr, dc] of DIRS) {
        const line: [number, number][] = [[r, c]];
        for (let k = 1; k < 5; k++) {
          const nr = r + dr * k;
          const nc = c + dc * k;
          if (nr < 0 || nr >= CARO_SIZE || nc < 0 || nc >= CARO_SIZE || board[nr][nc] !== p) break;
          line.push([nr, nc]);
        }
        if (line.length === 5) return { winner: p, line };
      }
    }
  }
  return null;
}

function evalCaroPoint(board: CaroCell[][], r: number, c: number, mark: 'X' | 'O'): number {
  let score = 0;
  for (const [dr, dc] of DIRS) {
    let count = 1;
    let openEnds = 0;
    for (const sign of [-1, 1]) {
      let k = 1;
      while (true) {
        const nr = r + dr * sign * k;
        const nc = c + dc * sign * k;
        if (nr < 0 || nr >= CARO_SIZE || nc < 0 || nc >= CARO_SIZE) break;
        if (board[nr][nc] === mark) {
          count++;
          k++;
        } else {
          if (board[nr][nc] === '') openEnds++;
          break;
        }
      }
    }
    if (count >= 5) score += 100000;
    else if (count === 4 && openEnds === 2) score += 15000;
    else if (count === 4 && openEnds === 1) score += 4000;
    else if (count === 3 && openEnds === 2) score += 1800;
    else if (count === 3 && openEnds === 1) score += 350;
    else if (count === 2 && openEnds === 2) score += 160;
    else if (count === 2 && openEnds === 1) score += 40;
    else score += 5;
  }
  return score;
}

function pickBestCaroAiMove(board: CaroCell[][]): [number, number] | null {
  let best: [number, number] | null = null;
  let bestScore = -1;
  const center = Math.floor(CARO_SIZE / 2);

  for (let r = 0; r < CARO_SIZE; r++) {
    for (let c = 0; c < CARO_SIZE; c++) {
      if (board[r][c] !== '') continue;
      // Only consider cells near existing stones (or center)
      let near = r === center && c === center;
      for (let dr = -2; dr <= 2 && !near; dr++) {
        for (let dc = -2; dc <= 2 && !near; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < CARO_SIZE && nc >= 0 && nc < CARO_SIZE && board[nr][nc] !== '') {
            near = true;
          }
        }
      }
      if (!near) continue;
      const atk = evalCaroPoint(board, r, c, 'O');
      const def = evalCaroPoint(board, r, c, 'X');
      const distPenalty = Math.abs(r - center) + Math.abs(c - center);
      const total = atk * 1.15 + def - distPenalty * 0.5;
      if (total > bestScore) {
        bestScore = total;
        best = [r, c];
      }
    }
  }
  return best;
}

// ============================================================================
// Ô ĂN QUAN (TRADITIONAL VIETNAMESE MANCALA) HELPERS
// Indices around ring (0..11 clockwise):
//   0 = Quan Trái (10 pts = 1 big stone, represented as value 10 or regular stones)
//   1, 2, 3, 4, 5 = 5 Dân cells of Top Player (P2 / AI)
//   6 = Quan Phải
//   7, 8, 9, 10, 11 = 5 Dân cells of Bottom Player (P1) (rendered right-to-left 11..7 so clockwise flows naturally!)
// ============================================================================
interface OaqState {
  cells: number[]; // stones count (Quan cells start with 10 points value!)
  quanHasBig: [boolean, boolean]; // [cell0, cell6]
  scoreP1: number;
  scoreP2: number;
  turn: 1 | 2;
  log: string;
  gameOver: boolean;
}

function createInitialOaq(): OaqState {
  return {
    cells: [10, 5, 5, 5, 5, 5, 10, 5, 5, 5, 5, 5],
    quanHasBig: [true, true],
    scoreP1: 0,
    scoreP2: 0,
    turn: 1,
    log: 'Lượt Người chơi 1 (Hàng dưới): Chọn 1 ô dân rồi chọn rải Trái hoặc Phải!',
    gameOver: false,
  };
}

function executeOaqMove(state: OaqState, startIdx: number, dir: 1 | -1): OaqState {
  const cells = [...state.cells];
  const quanHasBig: [boolean, boolean] = [...state.quanHasBig];
  let scoreP1 = state.scoreP1;
  let scoreP2 = state.scoreP2;

  let cur = startIdx;
  let hand = cells[cur];
  cells[cur] = 0;

  let guard = 0;
  let captured = 0;

  while (hand > 0 && guard++ < 200) {
    while (hand > 0) {
      cur = (cur + dir + 12) % 12;
      cells[cur] += 1;
      hand -= 1;
    }
    const nextIdx = (cur + dir + 12) % 12;
    // If next cell is a Quan cell (0 or 6), turn stops (cannot pick up Quan to keep sowing)
    if (nextIdx === 0 || nextIdx === 6) {
      break;
    }
    // If next cell has stones, pick them up and keep sowing!
    if (cells[nextIdx] > 0) {
      hand = cells[nextIdx];
      cells[nextIdx] = 0;
      cur = nextIdx;
    } else {
      // Next cell is empty -> check capturing cell after it (and chain captures!)
      let checkEmpty = nextIdx;
      while (cells[checkEmpty] === 0) {
        const target = (checkEmpty + dir + 12) % 12;
        if (cells[target] > 0) {
          captured += cells[target];
          cells[target] = 0;
          if (target === 0) quanHasBig[0] = false;
          if (target === 6) quanHasBig[1] = false;
          checkEmpty = (target + dir + 12) % 12;
        } else {
          break;
        }
      }
      break;
    }
  }

  if (state.turn === 1) scoreP1 += captured;
  else scoreP2 += captured;

  // Check game over (both Quan cells empty)
  let gameOver = cells[0] === 0 && cells[6] === 0;
  const nextTurn: 1 | 2 = state.turn === 1 ? 2 : 1;

  if (gameOver) {
    // Collect remaining side stones
    for (let i = 7; i <= 11; i++) {
      scoreP1 += cells[i];
      cells[i] = 0;
    }
    for (let i = 1; i <= 5; i++) {
      scoreP2 += cells[i];
      cells[i] = 0;
    }
  } else {
    // If next player has 0 stones on their 5 Dân cells, borrow 5 from their score (or free refill if <5) to re-seed 1 per cell
    const range = nextTurn === 1 ? [7, 8, 9, 10, 11] : [1, 2, 3, 4, 5];
    const sideTotal = range.reduce((s, i) => s + cells[i], 0);
    if (sideTotal === 0) {
      if (nextTurn === 1) {
        scoreP1 = Math.max(0, scoreP1 - 5);
      } else {
        scoreP2 = Math.max(0, scoreP2 - 5);
      }
      range.forEach((i) => {
        cells[i] = 1;
      });
    }
  }

  const actor = state.turn === 1 ? 'Người chơi 1' : 'Người chơi 2 / Máy';
  const log = gameOver
    ? scoreP1 > scoreP2
      ? `🏆 Hết Quan! Người chơi 1 chiến thắng (${scoreP1} - ${scoreP2})!`
      : scoreP2 > scoreP1
        ? `🏆 Hết Quan! Người chơi 2 / Máy thắng (${scoreP2} - ${scoreP1})!`
        : `🤝 Hòa nhau siêu cân sức (${scoreP1} - ${scoreP2})!`
    : captured > 0
      ? `🎉 ${actor} vừa ăn được +${captured} điểm! Đến lượt ${nextTurn === 1 ? 'Người chơi 1' : 'Người chơi 2 / Máy'}.`
      : `${actor} đã rải quân xong. Đến lượt ${nextTurn === 1 ? 'Người chơi 1' : 'Người chơi 2 / Máy'}.`;

  return {
    cells,
    quanHasBig,
    scoreP1,
    scoreP2,
    turn: nextTurn,
    log,
    gameOver,
  };
}

export const FolkGamesStudio: React.FC<FolkGamesStudioProps> = ({
  child,
  soundEnabled,
  onBack,
}) => {
  const isSpace = child.theme === 'space';
  const [tab, setTab] = useState<FolkTab>('caro');
  const [playVs, setPlayVs] = useState<PlayVs>('ai');

  // --- CARO 13x13 STATE ---
  const [caroBoard, setCaroBoard] = useState<CaroCell[][]>(() =>
    Array.from({ length: CARO_SIZE }, () => Array<CaroCell>(CARO_SIZE).fill(''))
  );
  const [caroTurn, setCaroTurn] = useState<'X' | 'O'>('X');
  const [caroWin, setCaroWin] = useState<{ winner: 'X' | 'O'; line: [number, number][] } | null>(null);
  const [lastMove, setLastMove] = useState<[number, number] | null>(null);

  const resetCaro = () => {
    playClick(soundEnabled);
    setCaroBoard(Array.from({ length: CARO_SIZE }, () => Array<CaroCell>(CARO_SIZE).fill('')));
    setCaroTurn('X');
    setCaroWin(null);
    setLastMove(null);
  };

  const handleCaroCellClick = (r: number, c: number) => {
    if (caroWin || caroBoard[r][c] !== '') return;
    if (playVs === 'ai' && caroTurn === 'O') return;
    playClick(soundEnabled);

    const next = caroBoard.map((row, rr) =>
      row.map((val, cc) => (rr === r && cc === c ? caroTurn : val))
    );
    setCaroBoard(next);
    setLastMove([r, c]);

    const win = findCaroWin(next);
    if (win) {
      setCaroWin(win);
      playFanfare(soundEnabled);
      return;
    }
    setCaroTurn(caroTurn === 'X' ? 'O' : 'X');
  };

  // AI turn for Caro
  useEffect(() => {
    if (tab !== 'caro' || playVs !== 'ai' || caroTurn !== 'O' || caroWin) return;
    const t = window.setTimeout(() => {
      const mv = pickBestCaroAiMove(caroBoard);
      if (!mv) return;
      const [r, c] = mv;
      const next = caroBoard.map((row, rr) =>
        row.map((val, cc) => (rr === r && cc === c ? 'O' : val))
      );
      setCaroBoard(next);
      setLastMove([r, c]);
      const win = findCaroWin(next);
      if (win) {
        setCaroWin(win);
        playWrong(soundEnabled);
      } else {
        setCaroTurn('X');
      }
    }, 360);
    return () => window.clearTimeout(t);
  }, [tab, playVs, caroTurn, caroWin, caroBoard, soundEnabled]);

  // --- Ô ĂN QUAN STATE ---
  const [oaq, setOaq] = useState<OaqState>(() => createInitialOaq());
  const [oaqSelected, setOaqSelected] = useState<number | null>(null);

  const resetOaq = () => {
    playClick(soundEnabled);
    setOaq(createInitialOaq());
    setOaqSelected(null);
  };

  const handleOaqSowing = (dir: 1 | -1) => {
    if (oaqSelected === null || oaq.gameOver) return;
    playCorrect(soundEnabled);
    const next = executeOaqMove(oaq, oaqSelected, dir);
    setOaq(next);
    setOaqSelected(null);
    if (next.gameOver) playFanfare(soundEnabled);
  };

  // AI turn for Ô Ăn Quan (Turn 2 picks move that maximizes captured stones)
  useEffect(() => {
    if (tab !== 'oanquan' || playVs !== 'ai' || oaq.turn !== 2 || oaq.gameOver) return;
    const t = window.setTimeout(() => {
      let bestMove: { idx: number; dir: 1 | -1; gain: number } | null = null;
      for (let i = 1; i <= 5; i++) {
        if (oaq.cells[i] === 0) continue;
        for (const dir of [1, -1] as const) {
          const sim = executeOaqMove(oaq, i, dir);
          const gain = sim.scoreP2 - oaq.scoreP2;
          if (!bestMove || gain > bestMove.gain) {
            bestMove = { idx: i, dir, gain };
          }
        }
      }
      if (bestMove) {
        const next = executeOaqMove(oaq, bestMove.idx, bestMove.dir);
        setOaq(next);
        if (next.gameOver) playFanfare(soundEnabled);
      }
    }, 650);
    return () => window.clearTimeout(t);
  }, [tab, playVs, oaq, soundEnabled]);

  const winSet = new Set((caroWin?.line || []).map(([r, c]) => `${r},${c}`));

  return (
    <div className={`quiz-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="quiz-topbar">
        <button id="btn-folk-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <div className="quiz-progress-wrap">
          <div className="quiz-progress-label">
            <span>🏮 Hội Làng Dân Gian &amp; Cờ Trí Tuệ</span>
            <span>{playVs === 'ai' ? '🤖 Đấu với Máy AI' : '👫 2 Anh Em Chơi Chung'}</span>
          </div>
        </div>
        <div className="plab-subswitch">
          <button
            type="button"
            className={`mini-chip-btn ${playVs === 'ai' ? 'active' : ''}`}
            onClick={() => {
              setPlayVs('ai');
              resetCaro();
              resetOaq();
            }}
          >
            <Bot size={14} /> Đấu Máy
          </button>
          <button
            type="button"
            className={`mini-chip-btn ${playVs === 'pvp' ? 'active' : ''}`}
            onClick={() => {
              setPlayVs('pvp');
              resetCaro();
              resetOaq();
            }}
          >
            <Users size={14} /> 2 Người
          </button>
        </div>
      </header>

      <div className="plab-container">
        <div className="plab-tabs">
          <button
            id="tab-folk-caro"
            type="button"
            className={`plab-tab ${tab === 'caro' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('caro');
            }}
          >
            ⭕ Cờ Ca Rô Trí Tuệ (13×13)
          </button>
          <button
            id="tab-folk-oanquan"
            type="button"
            className={`plab-tab ${tab === 'oanquan' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('oanquan');
            }}
          >
            💎 Ô Ăn Quan Dân Gian
          </button>
          <button
            id="tab-folk-chess"
            type="button"
            className={`plab-tab ${tab === 'chess' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setTab('chess');
            }}
          >
            ♟️ Cờ Vua Nhập Môn
          </button>
        </div>

        {/* === TAB 3: CHESS MINI STUDIO === */}
        {tab === 'chess' && <ChessMiniStudio soundEnabled={soundEnabled} />}

        {/* === TAB 1: CARO 13x13 === */}
        {tab === 'caro' && (
          <section className="tm-stage-card">
            <div className="tm-stage-top">
              <span className="tm-pill">
                {caroWin
                  ? `🏆 ${caroWin.winner === 'X' ? `${child.name} (❌)` : playVs === 'ai' ? 'Máy AI (⭕)' : 'Người chơi 2 (⭕)'} chiến thắng 5 ô liên tiếp!`
                  : `Lượt đi: ${caroTurn === 'X' ? `❌ ${child.name}` : playVs === 'ai' ? '⭕ Máy AI đang suy nghĩ...' : '⭕ Người chơi 2'}`}
              </span>
              <button type="button" className="btn-secondary-sm" onClick={resetCaro}>
                <RotateCcw size={15} /> Chơi ván mới
              </button>
            </div>

            <div className="caro-board-scroll">
              <div className="caro-grid" role="grid" aria-label="Bàn cờ Ca Rô 13x13">
                {caroBoard.map((row, r) =>
                  row.map((val, c) => {
                    const isWinCell = winSet.has(`${r},${c}`);
                    const isLast = lastMove?.[0] === r && lastMove?.[1] === c;
                    return (
                      <button
                        key={`${r}-${c}`}
                        id={`caro-${r}-${c}`}
                        type="button"
                        className={`caro-cell ${val === 'X' ? 'mark-x' : val === 'O' ? 'mark-o' : ''} ${
                          isWinCell ? 'win-cell' : ''
                        } ${isLast ? 'last-move' : ''}`}
                        onClick={() => handleCaroCellClick(r, c)}
                      >
                        {val}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </section>
        )}

        {/* === TAB 2: Ô ĂN QUAN === */}
        {tab === 'oanquan' && (
          <section className="tm-stage-card">
            <div className="tm-stage-top">
              <span className="tm-pill">
                <Trophy size={15} /> {child.name}: {oaq.scoreP1}đ • {playVs === 'ai' ? 'Máy AI' : 'Người 2'}: {oaq.scoreP2}đ
              </span>
              <button type="button" className="btn-secondary-sm" onClick={resetOaq}>
                <RotateCcw size={15} /> Bày bàn mới
              </button>
            </div>

            <div className="hint-bubble">{oaq.log}</div>

            <div className="oaq-board">
              {/* Left Quan (index 0) */}
              <div className="oaq-quan left-quan">
                <small>Quan Trái</small>
                <strong>{oaq.cells[0]}</strong>
                <div className="oaq-pebbles">
                  {oaq.quanHasBig[0] ? '👑' : ''}
                  {'🪨'.repeat(Math.min(6, oaq.cells[0]))}
                </div>
              </div>

              {/* Center 2x5 Dân grid */}
              <div className="oaq-center-rows">
                {/* Top row: P2 / AI (indices 1, 2, 3, 4, 5 left-to-right) */}
                <div className="oaq-dan-row">
                  {[1, 2, 3, 4, 5].map((cellIdx) => {
                    const canPick =
                      !oaq.gameOver && playVs === 'pvp' && oaq.turn === 2 && oaq.cells[cellIdx] > 0;
                    return (
                      <button
                        key={cellIdx}
                        id={`oaq-cell-${cellIdx}`}
                        type="button"
                        className={`oaq-dan-cell p2-side ${oaqSelected === cellIdx ? 'selected' : ''}`}
                        disabled={!canPick}
                        onClick={() => {
                          playClick(soundEnabled);
                          setOaqSelected(cellIdx);
                        }}
                      >
                        <strong>{oaq.cells[cellIdx]}</strong>
                        <span className="oaq-dots">{'●'.repeat(Math.min(8, oaq.cells[cellIdx]))}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Bottom row: P1 (indices 11, 10, 9, 8, 7 left-to-right so clockwise wraps smoothly!) */}
                <div className="oaq-dan-row">
                  {[11, 10, 9, 8, 7].map((cellIdx) => {
                    const canPick = !oaq.gameOver && oaq.turn === 1 && oaq.cells[cellIdx] > 0;
                    return (
                      <button
                        key={cellIdx}
                        id={`oaq-cell-${cellIdx}`}
                        type="button"
                        className={`oaq-dan-cell p1-side ${oaqSelected === cellIdx ? 'selected' : ''}`}
                        disabled={!canPick}
                        onClick={() => {
                          playClick(soundEnabled);
                          setOaqSelected(cellIdx);
                        }}
                      >
                        <strong>{oaq.cells[cellIdx]}</strong>
                        <span className="oaq-dots">{'●'.repeat(Math.min(8, oaq.cells[cellIdx]))}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Quan (index 6) */}
              <div className="oaq-quan right-quan">
                <small>Quan Phải</small>
                <strong>{oaq.cells[6]}</strong>
                <div className="oaq-pebbles">
                  {oaq.quanHasBig[1] ? '👑' : ''}
                  {'🪨'.repeat(Math.min(6, oaq.cells[6]))}
                </div>
              </div>
            </div>

            {oaqSelected !== null && !oaq.gameOver && (
              <div className="tm-action-row" style={{ justifyContent: 'center' }}>
                <button
                  id="btn-oaq-left"
                  type="button"
                  className="btn-primary"
                  onClick={() => handleOaqSowing(oaq.turn === 1 ? 1 : -1)}
                >
                  ⬅️ Rải sang Trái
                </button>
                <button
                  id="btn-oaq-right"
                  type="button"
                  className="btn-primary"
                  onClick={() => handleOaqSowing(oaq.turn === 1 ? -1 : 1)}
                >
                  Rải sang Phải ➡️
                </button>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};
