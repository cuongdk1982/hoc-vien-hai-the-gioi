import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Play, RotateCcw, Sparkles, Trash2, Volume2 } from 'lucide-react';
import { AgeTrack } from '../types';
import {
  DIR_META,
  GridPos,
  RobotCommand,
  RobotDir,
  getRobotLevels,
  simulateRobot,
} from '../data/stemCodingData';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

interface StemRobotGameProps {
  track: AgeTrack;
  isSpace: boolean;
  soundEnabled: boolean;
  onFinishIsland: (correct: number, total: number, earned: number, label: string) => void;
}

const COL_LABELS = ['A', 'B', 'C', 'D', 'E'];

export const StemRobotGame: React.FC<StemRobotGameProps> = ({
  track,
  isSpace,
  soundEnabled,
  onFinishIsland,
}) => {
  const levels = useMemo(() => getRobotLevels(track), [track]);
  const [lvlIdx, setLvlIdx] = useState(0);
  const level = levels[lvlIdx];

  const [commands, setCommands] = useState<RobotCommand[]>(() =>
    level.mode === 'debug' && level.buggyCommands ? [...level.buggyCommands] : []
  );
  const [pendingDir, setPendingDir] = useState<RobotDir | null>(null);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);

  // Animation & playback state
  const [isRunning, setIsRunning] = useState(false);
  const [robotPos, setRobotPos] = useState<GridPos>(level.start);
  const [visitedTrail, setVisitedTrail] = useState<GridPos[]>([]);
  const [predictPick, setPredictPick] = useState<GridPos | null>(null);
  const [status, setStatus] = useState<'idle' | 'won' | 'retry'>('idle');
  const [feedbackVi, setFeedbackVi] = useState('');
  const [bloomedLevels, setBloomedLevels] = useState<string[]>([]);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const loadLevel = (nextIdx: number) => {
    clearTimers();
    const lv = levels[nextIdx];
    setLvlIdx(nextIdx);
    setCommands(lv.mode === 'debug' && lv.buggyCommands ? [...lv.buggyCommands] : []);
    setPendingDir(null);
    setEditingIdx(null);
    setIsRunning(false);
    setRobotPos(lv.start);
    setVisitedTrail([]);
    setPredictPick(null);
    setStatus('idle');
    setFeedbackVi('');
  };

  const handleSelectSteps = (steps: number) => {
    if (!pendingDir || isRunning) return;
    playClick(soundEnabled);
    const newCmd: RobotCommand = { dir: pendingDir, steps };
    if (editingIdx !== null) {
      setCommands((prev) => prev.map((c, i) => (i === editingIdx ? newCmd : c)));
      setEditingIdx(null);
    } else if (commands.length < level.maxCommands + 1) {
      setCommands((prev) => [...prev, newCmd]);
    }
    setPendingDir(null);
    setStatus('idle');
    setFeedbackVi('');
  };

  const animatePathAndEvaluate = (
    execCmds: RobotCommand[],
    predictedTile?: GridPos
  ) => {
    clearTimers();
    setIsRunning(true);
    setStatus('idle');
    setFeedbackVi('');
    setRobotPos(level.start);
    setVisitedTrail([level.start]);

    const sim = simulateRobot(level.gridSize, level.start, level.rocks, execCmds);

    sim.path.forEach((pos, stepIndex) => {
      if (stepIndex === 0) return;
      const tid = window.setTimeout(() => {
        setRobotPos(pos);
        setVisitedTrail((prev) => [...prev, pos]);
        playClick(soundEnabled);
      }, stepIndex * 270);
      timersRef.current.push(tid);
    });

    const endTid = window.setTimeout(() => {
      setIsRunning(false);

      if (level.mode === 'predict' && predictedTile && level.expectedStop) {
        const right =
          predictedTile.r === level.expectedStop.r && predictedTile.c === level.expectedStop.c;
        if (right) {
          playCorrect(soundEnabled);
          setStatus('won');
          setBloomedLevels((prev) => Array.from(new Set([...prev, level.id])));
          setFeedbackVi('🔮 Siêu chuẩn! Robot dừng đúng ngay ô con đã dự đoán trong đầu!');
        } else {
          playWrong(soundEnabled);
          setStatus('retry');
          setFeedbackVi(
            `🤖 Robot dừng ở ô ${COL_LABELS[sim.finalPos.c]}${sim.finalPos.r + 1}! Con nhìn đường đi rồi thử đoán lại nhé!`
          );
        }
        return;
      }

      if (sim.hitRock) {
        playWrong(soundEnabled);
        setStatus('retry');
        setFeedbackVi('🪨 Ôi! Robot chạm tảng đá rồi! Không sao đâu, bấm sửa lệnh rồi chạy lại nhé!');
        return;
      }
      if (sim.outOfBounds) {
        playWrong(soundEnabled);
        setStatus('retry');
        setFeedbackVi('🚧 Robot đi vượt ra ngoài bản đồ rồi! Giảm bớt số ô bước rồi thử lại nhé!');
        return;
      }

      const reachedGoal = sim.finalPos.r === level.goal.r && sim.finalPos.c === level.goal.c;
      const missingStars = level.stars.filter(
        (st) => !sim.path.some((p) => p.r === st.r && p.c === st.c)
      );

      if (reachedGoal && missingStars.length === 0) {
        playCorrect(soundEnabled);
        setStatus('won');
        setBloomedLevels((prev) => Array.from(new Set([...prev, level.id])));
        setFeedbackVi('🔋 Tuyệt đỉnh Lập trình viên nhí! Robot đã về đích an toàn!');
      } else if (reachedGoal && missingStars.length > 0) {
        playWrong(soundEnabled);
        setStatus('retry');
        setFeedbackVi('⭐ Robot tới pin rồi nhưng quên nhặt Ngôi Sao dọc đường! Chỉnh đường qua ⭐ nhé!');
      } else {
        playWrong(soundEnabled);
        setStatus('retry');
        setFeedbackVi('🧭 Robot chưa tới đúng Cục Pin 🔋! Con đếm thêm số ô rồi sửa dãy lệnh nhé!');
      }
    }, Math.max(1, sim.path.length) * 270 + 140);
    timersRef.current.push(endTid);
  };

  const handleTileClick = (r: number, c: number) => {
    if (level.mode !== 'predict' || isRunning || status === 'won') return;
    if (level.rocks.some((rk) => rk.r === r && rk.c === c)) return;
    playClick(soundEnabled);
    const picked = { r, c };
    setPredictPick(picked);
    if (level.givenCommands) {
      animatePathAndEvaluate(level.givenCommands, picked);
    }
  };

  const maxStepChoice = level.gridSize - 1;
  const robotEmoji = isSpace ? '🤖' : '🦄';

  return (
    <div className="tm-stage-card">
      {/* Rio-inspired Sprout-to-Flower Progress Strip */}
      <div className="stem-flower-bar">
        <div className="stem-flower-dots">
          {levels.map((lv, i) => {
            const bloomed = bloomedLevels.includes(lv.id);
            return (
              <button
                key={lv.id}
                type="button"
                className={`stem-flower-chip ${i === lvlIdx ? 'active' : ''} ${bloomed ? 'bloomed' : ''}`}
                onClick={() => {
                  playClick(soundEnabled);
                  loadLevel(i);
                }}
              >
                {bloomed ? '🌸' : '🌱'} Màn {i + 1}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="btn-secondary-sm"
          onClick={() => speakText(`${level.titleVi}. ${level.instructionVi}`, 'vi-VN', true)}
        >
          <Volume2 size={15} /> Nghe lại đề
        </button>
      </div>

      <div className="tm-stage-top">
        <span className="tm-pill">
          {level.badgeVi} • {level.titleVi}
        </span>
        <span className="tm-pill accent">
          Lưới {level.gridSize}×{level.gridSize}
        </span>
      </div>

      <p className="cpa-guide-line" style={{ margin: '8px 0 14px' }}>
        {level.instructionVi}
      </p>

      <div className="robot-arena-layout">
        {/* LEFT: INTERACTIVE ROBOT GRID */}
        <div className="robot-board-card">
          <div
            className="robot-grid"
            style={{ gridTemplateColumns: `repeat(${level.gridSize}, 1fr)` }}
          >
            {Array.from({ length: level.gridSize }).map((_, r) =>
              Array.from({ length: level.gridSize }).map((__, c) => {
                const isRobotHere = robotPos.r === r && robotPos.c === c;
                const isStart = level.start.r === r && level.start.c === c;
                const isGoal =
                  level.mode !== 'predict' && level.goal.r === r && level.goal.c === c;
                const isRock = level.rocks.some((rk) => rk.r === r && rk.c === c);
                const isStar = level.stars.some((st) => st.r === r && st.c === c);
                const isTrail = visitedTrail.some((t) => t.r === r && t.c === c) && !isRobotHere;
                const isPicked = predictPick?.r === r && predictPick?.c === c;

                return (
                  <button
                    key={`${r}-${c}`}
                    id={`robot-cell-${r}-${c}`}
                    type="button"
                    className={`robot-cell ${isRock ? 'rock' : ''} ${isGoal ? 'goal' : ''} ${
                      isTrail ? 'trail' : ''
                    } ${isPicked ? 'predicted' : ''} ${
                      level.mode === 'predict' && !isRock ? 'clickable-predict' : ''
                    }`}
                    onClick={() => handleTileClick(r, c)}
                  >
                    <span className="robot-coord">
                      {COL_LABELS[c]}
                      {r + 1}
                    </span>
                    {isRobotHere ? (
                      <span className="robot-sprite">{robotEmoji}</span>
                    ) : isRock ? (
                      <span className="robot-obj">🪨</span>
                    ) : isGoal ? (
                      <span className="robot-obj goal-pulse">🔋</span>
                    ) : isStar && !isTrail ? (
                      <span className="robot-obj">⭐</span>
                    ) : isTrail ? (
                      <span className="robot-track-dot">•</span>
                    ) : isStart ? (
                      <span className="robot-start-flag">🚩</span>
                    ) : null}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT: COMMAND SEQUENCE & CONTROLS */}
        <div className="robot-panel-card">
          {level.mode === 'predict' ? (
            <div className="robot-predict-box">
              <h4>🔮 Dãy lệnh cho sẵn:</h4>
              <div className="robot-cmd-strip">
                {(level.givenCommands || []).map((cmd, ci) => (
                  <div key={ci} className="robot-cmd-chip readonly">
                    <span>{DIR_META[cmd.dir].arrow}</span>
                    <strong>{cmd.steps} ô</strong>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                👆 Hãy chạy thử trong đầu từng lệnh từ ô 🚩 rồi <strong>chạm trực tiếp vào ô Robot sẽ dừng</strong> trên bàn chơi bên trái!
              </p>
            </div>
          ) : (
            <>
              <div className="robot-seq-header">
                <h4>
                  {level.mode === 'debug'
                    ? '🛠️ Dãy lệnh đang có lỗi (chạm vào lệnh lỗi để sửa!):'
                    : `🧩 Dãy lệnh của con (${commands.length}/${level.maxCommands + 1}):`}
                </h4>
                {commands.length > 0 && !isRunning && (
                  <button
                    type="button"
                    className="btn-tool"
                    onClick={() => {
                      playClick(soundEnabled);
                      setCommands(
                        level.mode === 'debug' && level.buggyCommands
                          ? [...level.buggyCommands]
                          : []
                      );
                      setRobotPos(level.start);
                      setVisitedTrail([]);
                      setEditingIdx(null);
                      setStatus('idle');
                    }}
                  >
                    <Trash2 size={14} /> {level.mode === 'debug' ? 'Đặt lại đề' : 'Xóa hết'}
                  </button>
                )}
              </div>

              {/* Placed Commands */}
              <div className="robot-cmd-strip">
                {commands.length === 0 ? (
                  <span className="sb-placeholder">
                    Bước 1: Chọn Hướng (⬆️⬇️⬅️➡️) → Bước 2: Chọn Số ô (1..{maxStepChoice})
                  </span>
                ) : (
                  commands.map((cmd, ci) => (
                    <button
                      key={ci}
                      id={`robot-cmd-slot-${ci}`}
                      type="button"
                      className={`robot-cmd-chip ${editingIdx === ci ? 'editing' : ''}`}
                      disabled={isRunning}
                      onClick={() => {
                        playClick(soundEnabled);
                        if (level.mode === 'debug') {
                          setEditingIdx(editingIdx === ci ? null : ci);
                          setPendingDir(cmd.dir);
                        } else {
                          setCommands((prev) => prev.filter((_, idx) => idx !== ci));
                        }
                      }}
                      title={
                        level.mode === 'debug'
                          ? 'Bấm để sửa lệnh này'
                          : 'Bấm để xóa lệnh này'
                      }
                    >
                      <small>#{ci + 1}</small>
                      <span>{DIR_META[cmd.dir].arrow}</span>
                      <strong>{cmd.steps} ô</strong>
                    </button>
                  ))
                )}
              </div>

              {/* Paired Command Picker (Direction -> Step Count) */}
              <div className="robot-builder-box">
                <div className="robot-builder-row">
                  <span className="robot-step-label">
                    {editingIdx !== null ? `Sửa lệnh #${editingIdx + 1} — 1. Hướng:` : '1. Chọn Hướng:'}
                  </span>
                  <div className="robot-dir-btns">
                    {(['up', 'down', 'left', 'right'] as RobotDir[]).map((d) => (
                      <button
                        key={d}
                        id={`robot-dir-${d}`}
                        type="button"
                        disabled={isRunning}
                        className={`robot-pick-btn ${pendingDir === d ? 'active' : ''}`}
                        onClick={() => {
                          playClick(soundEnabled);
                          setPendingDir(d);
                        }}
                      >
                        {DIR_META[d].arrow} {DIR_META[d].labelVi}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="robot-builder-row">
                  <span className="robot-step-label">2. Chọn Số ô:</span>
                  <div className="robot-num-btns">
                    {Array.from({ length: maxStepChoice }, (_, i) => i + 1).map((n) => (
                      <button
                        key={n}
                        id={`robot-steps-${n}`}
                        type="button"
                        disabled={!pendingDir || isRunning}
                        className="robot-step-num-btn"
                        onClick={() => handleSelectSteps(n)}
                      >
                        {n} ô
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="tm-action-row" style={{ marginTop: 12 }}>
                <button
                  id="btn-robot-run"
                  type="button"
                  className="btn-primary"
                  disabled={commands.length === 0 || isRunning}
                  onClick={() => animatePathAndEvaluate(commands)}
                >
                  <Play size={17} /> {isRunning ? 'Robot đang chạy...' : '▶️ Chạy Robot!'}
                </button>
                {status === 'retry' && (
                  <button
                    type="button"
                    className="btn-secondary-sm"
                    onClick={() => {
                      playClick(soundEnabled);
                      setRobotPos(level.start);
                      setVisitedTrail([]);
                      setStatus('idle');
                    }}
                  >
                    <RotateCcw size={15} /> Đưa về vạch xuất phát
                  </button>
                )}
              </div>
            </>
          )}

          {feedbackVi && (
            <div className={`tm-feedback ${status === 'won' ? 'correct' : 'wrong'}`} style={{ marginTop: 12 }}>
              <span>{feedbackVi}</span>
            </div>
          )}

          {status === 'won' && (
            <div className="parent-talk-card">
              <div>
                <strong>💬 Gợi ý Bố Mẹ hỏi con:</strong> "{level.parentQuestionVi}"
              </div>
              <button
                id="btn-robot-next"
                type="button"
                className="btn-primary-sm"
                onClick={() => {
                  playClick(soundEnabled);
                  if (lvlIdx + 1 >= levels.length) {
                    playFanfare(soundEnabled);
                    onFinishIsland(
                      levels.length,
                      levels.length,
                      track === 'age6' ? 24 : 30,
                      'Đảo Lập Trình Robot'
                    );
                  } else {
                    loadLevel(lvlIdx + 1);
                  }
                }}
              >
                {lvlIdx + 1 >= levels.length ? (
                  <>
                    <Sparkles size={15} /> Hoàn thành Đảo Robot 🎉
                  </>
                ) : (
                  <>
                    Màn tiếp theo <ArrowRight size={15} />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
