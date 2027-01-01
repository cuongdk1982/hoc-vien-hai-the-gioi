import React, { useMemo, useState } from 'react';
import { RotateCcw, Shield, Sparkles, Swords, Volume2 } from 'lucide-react';
import { ChildProfile, CustomQuestionItem, QuizQuestion, SubjectId } from '../types';
import { getGirlQuestions } from '../data/questionsGirl';
import { getBoyQuestions } from '../data/questionsBoy';
import { playClick, playCorrect, playFanfare, playPop, playWrong, speakText } from '../utils/sound';

interface StrategyQuizGamesProps {
  child: ChildProfile;
  customQuestions: CustomQuestionItem[];
  soundEnabled: boolean;
  onAwardLearning: (correct: number, total: number, earned: number, label: string) => void;
}

type StrategyMode = 'tower' | 'action';
type SubjectChoice = 'mix' | 'math' | 'vietnamese' | 'english';

interface TowerSlot {
  id: number;
  kind: 'empty' | 'archer' | 'frost' | 'bolt';
  level: number;
}

const WAVES_SPACE = [
  { name: 'Trinh Sát Sao Hỏa', emoji: '👾', maxHp: 60 },
  { name: 'Đội Tàu Rô-bốt', emoji: '🤖', maxHp: 90 },
  { name: 'Khủng Long Thiên Thạch', emoji: '🦖', maxHp: 120 },
  { name: 'Hạm Đội Bóng Đêm', emoji: '🛸', maxHp: 150 },
  { name: 'BOSS Rồng Vũ Trụ', emoji: '🐉', maxHp: 200 },
];

const WAVES_PRINCESS = [
  { name: 'Chuột Nhắt Tham Ăn', emoji: '🐭', maxHp: 50 },
  { name: 'Cáo Con Tinh Nghịch', emoji: '🦊', maxHp: 75 },
  { name: 'Nhím Nhỏ Vườn Dưa', emoji: '🦔', maxHp: 100 },
  { name: 'Quạ Đen Trộm Bánh', emoji: '🐦‍⬛', maxHp: 125 },
  { name: 'BOSS Rồng Xanh Ngủ Quên', emoji: '🐲', maxHp: 160 },
];

const PIANO_NOTES = [
  { label: 'Đô 🎵', color: '#f472b6' },
  { label: 'Rê 🎶', color: '#a78bfa' },
  { label: 'Mi 🎼', color: '#38bdf8' },
  { label: 'Fa ✨', color: '#34d399' },
];

export const StrategyQuizGames: React.FC<StrategyQuizGamesProps> = ({
  child,
  customQuestions,
  soundEnabled,
  onAwardLearning,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const waves = isSpace ? WAVES_SPACE : WAVES_PRINCESS;

  const [mode, setMode] = useState<StrategyMode>('tower');
  const [subjectChoice, setSubjectChoice] = useState<SubjectChoice>('math');
  const [seed, setSeed] = useState(0);

  const questionDeck = useMemo<QuizQuestion[]>(() => {
    const subjects: SubjectId[] =
      subjectChoice === 'mix' ? ['math', 'vietnamese', 'english'] : [subjectChoice];
    const perSub = subjectChoice === 'mix' ? 10 : 25;
    const raw = subjects.flatMap((s) =>
      child.ageTrack === 'age6'
        ? getGirlQuestions(s, perSub, customQuestions)
        : getBoyQuestions(s, perSub, customQuestions)
    );
    return raw.filter((q) => q.options.length >= 4);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [child.ageTrack, subjectChoice, seed]);

  // ===== TOWER DEFENSE STATE =====
  const [tdWaveIdx, setTdWaveIdx] = useState(0);
  const [tdEnemyHp, setTdEnemyHp] = useState(waves[0].maxHp);
  const [tdEnemyStep, setTdEnemyStep] = useState(0); // 0..4 (4 reaches castle)
  const [tdCastleHp, setTdCastleHp] = useState(5);
  const [tdGold, setTdGold] = useState(30);
  const [tdTowers, setTdTowers] = useState<TowerSlot[]>([
    { id: 0, kind: 'archer', level: 1 },
    { id: 1, kind: 'empty', level: 0 },
    { id: 2, kind: 'empty', level: 0 },
  ]);
  const [tdQIdx, setTdQIdx] = useState(0);
  const [tdAnswered, setTdAnswered] = useState<number | null>(null);
  const [tdCorrectCount, setTdCorrectCount] = useState(0);
  const [tdTotalCount, setTdTotalCount] = useState(0);
  const [tdLog, setTdLog] = useState('⚔️ Trả lời đúng câu hỏi để bắn quái & kiếm 🪙 Vàng nâng cấp tháp!');
  const [tdOver, setTdOver] = useState<'won' | 'lost' | null>(null);

  const tdPower = useMemo(() => {
    const base = 22;
    const towerBonus = tdTowers.reduce((sum, t) => {
      if (t.kind === 'empty') return sum;
      const mult = t.kind === 'bolt' ? 16 : t.kind === 'frost' ? 12 : 10;
      return sum + mult * t.level;
    }, 0);
    return base + towerBonus;
  }, [tdTowers]);

  const curTdQ = questionDeck[tdQIdx % Math.max(1, questionDeck.length)];
  const curWave = waves[tdWaveIdx];

  const resetTowerDefense = () => {
    playClick(soundEnabled);
    setSeed((s) => s + 1);
    setTdWaveIdx(0);
    setTdEnemyHp(waves[0].maxHp);
    setTdEnemyStep(0);
    setTdCastleHp(5);
    setTdGold(30);
    setTdTowers([
      { id: 0, kind: 'archer', level: 1 },
      { id: 1, kind: 'empty', level: 0 },
      { id: 2, kind: 'empty', level: 0 },
    ]);
    setTdQIdx(0);
    setTdAnswered(null);
    setTdCorrectCount(0);
    setTdTotalCount(0);
    setTdLog('⚔️ Trận mới bắt đầu! Giải câu hỏi để kích hoạt tháp phòng thủ!');
    setTdOver(null);
  };

  const handleBuildOrUpgradeTower = (slotId: number, kind: 'archer' | 'frost' | 'bolt') => {
    const slot = tdTowers.find((t) => t.id === slotId);
    if (!slot) return;
    const cost = slot.kind === 'empty' ? 25 : 35;
    if (tdGold < cost || slot.level >= 3) return;
    playPop(soundEnabled);
    setTdGold((g) => g - cost);
    setTdTowers((prev) =>
      prev.map((t) =>
        t.id === slotId
          ? {
              ...t,
              kind: t.kind === 'empty' ? kind : t.kind,
              level: t.kind === 'empty' ? 1 : Math.min(3, t.level + 1),
            }
          : t
      )
    );
    setTdLog(
      slot.kind === 'empty'
        ? `🏗️ Đã xây tháp mới! Sức bắn tăng vọt!`
        : `⬆️ Đã nâng cấp tháp lên Cấp ${slot.level + 1}!`
    );
  };

  const handleTdAnswer = (optIdx: number) => {
    if (tdAnswered !== null || !curTdQ || tdOver) return;
    setTdAnswered(optIdx);
    const nextTotal = tdTotalCount + 1;
    setTdTotalCount(nextTotal);
    const isRight = optIdx === curTdQ.correctIndex;

    if (isRight) {
      playCorrect(soundEnabled);
      const nextCorrect = tdCorrectCount + 1;
      setTdCorrectCount(nextCorrect);
      setTdGold((g) => g + 25);

      const newHp = Math.max(0, tdEnemyHp - tdPower);
      if (newHp <= 0) {
        if (tdWaveIdx + 1 >= waves.length) {
          playFanfare(soundEnabled);
          setTdEnemyHp(0);
          setTdOver('won');
          const earned = nextCorrect * 3 + 18;
          setTdLog(`🏆 CHIẾN THẮNG! Con đã bảo vệ thành công căn cứ qua cả 5 đợt tấn công! (+${earned} ${currencyEmoji})`);
          onAwardLearning(nextCorrect, nextTotal, earned, 'Thủ Thành Học Bài');
        } else {
          const nextW = tdWaveIdx + 1;
          setTdWaveIdx(nextW);
          setTdEnemyHp(waves[nextW].maxHp);
          setTdEnemyStep(0);
          setTdGold((g) => g + 15);
          setTdLog(`💥 Hạ gục ${curWave.name}! +25🪙 +15🪙 thưởng đợt! Đợt ${nextW + 1}: ${waves[nextW].name} tiến tới!`);
        }
      } else {
        setTdEnemyHp(newHp);
        const hasFrost = tdTowers.some((t) => t.kind === 'frost');
        setTdLog(
          `🎯 Bắn trúng gây -${tdPower} HP & nhận +25🪙!${hasFrost ? ' ❄️ Tháp băng làm chậm địch!' : ''}`
        );
      }
    } else {
      playWrong(soundEnabled);
      const nextStep = tdEnemyStep + 1;
      if (nextStep >= 4) {
        const nextCastle = tdCastleHp - 1;
        setTdCastleHp(nextCastle);
        setTdEnemyStep(1);
        if (nextCastle <= 0) {
          setTdOver('lost');
          const earned = Math.max(4, tdCorrectCount * 2);
          setTdLog(`🛡️ Thành tạm hết giáp rồi! Đáp án đúng là "${curTdQ.options[curTdQ.correctIndex]}". (+${earned} ${currencyEmoji})`);
          onAwardLearning(tdCorrectCount, nextTotal, earned, 'Thủ Thành Học Bài');
        } else {
          setTdLog(`⚠️ Địch chạm tường thành (-1 ❤️)! Đáp án đúng: "${curTdQ.options[curTdQ.correctIndex]}".`);
        }
      } else {
        setTdEnemyStep(nextStep);
        setTdLog(`❌ Chưa đúng (đáp án: "${curTdQ.options[curTdQ.correctIndex]}") — địch tiến gần hơn 1 bước!`);
      }
    }
  };

  const nextTdQuestion = () => {
    playClick(soundEnabled);
    setTdQIdx((i) => i + 1);
    setTdAnswered(null);
  };

  // ===== ACTION RHYTHM / METEOR QUIZ STATE =====
  const ACTION_TOTAL = 10;
  const [actIdx, setActIdx] = useState(0);
  const [actPick, setActPick] = useState<number | null>(null);
  const [actScore, setActScore] = useState(0);
  const [actCombo, setActCombo] = useState(0);
  const [actDone, setActDone] = useState(false);

  const curActQ = questionDeck[(actIdx + 5) % Math.max(1, questionDeck.length)];

  const resetActionGame = () => {
    playClick(soundEnabled);
    setSeed((s) => s + 1);
    setActIdx(0);
    setActPick(null);
    setActScore(0);
    setActCombo(0);
    setActDone(false);
  };

  const handleActionPick = (optIdx: number) => {
    if (actPick !== null || !curActQ) return;
    setActPick(optIdx);
    const right = optIdx === curActQ.correctIndex;
    if (right) {
      playCorrect(soundEnabled);
      setActScore((s) => s + 1);
      setActCombo((c) => c + 1);
    } else {
      playWrong(soundEnabled);
      setActCombo(0);
    }
  };

  const handleActionNext = () => {
    playClick(soundEnabled);
    if (actIdx + 1 >= ACTION_TOTAL) {
      playFanfare(soundEnabled);
      setActDone(true);
      const earned = actScore * 3 + 8;
      onAwardLearning(
        actScore,
        ACTION_TOTAL,
        earned,
        isSpace ? 'Bắn Thiên Thạch Học Bài' : 'Bắt Nốt Nhạc Công Chúa'
      );
    } else {
      setActIdx((i) => i + 1);
      setActPick(null);
    }
  };

  return (
    <div className="hz-strategy-wrap">
      {/* Mode + Subject Controls */}
      <div className="hz-strategy-bar">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            id="btn-strat-tower"
            type="button"
            className={`pill-tab ${mode === 'tower' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setMode('tower');
            }}
          >
            🏰 Thủ Thành Học Bài (5 Đợt Boss)
          </button>
          <button
            id="btn-strat-action"
            type="button"
            className={`pill-tab ${mode === 'action' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setMode('action');
            }}
          >
            {isSpace ? '☄️ Bắn Thiên Thạch Siêu Tốc' : '🎹 Bắt Nốt Nhạc Công Chúa'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          <small style={{ fontWeight: 700, opacity: 0.85 }}>Môn học nạp vào game:</small>
          {([
            ['math', '🧮 Toán'],
            ['vietnamese', '📖 Tiếng Việt'],
            ['english', '🗣️ Tiếng Anh'],
            ['mix', '🌈 Tổng hợp'],
          ] as [SubjectChoice, string][]).map(([s, label]) => (
            <button
              key={s}
              type="button"
              className={`mini-chip-btn ${subjectChoice === s ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setSubjectChoice(s);
                setTdQIdx(0);
                setTdAnswered(null);
                setActIdx(0);
                setActPick(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* MODE A: TOWER DEFENSE */}
      {mode === 'tower' && (
        <div className="hz-td-card">
          <div className="hz-td-hud">
            <span>🌊 Đợt <strong>{tdWaveIdx + 1}/{waves.length}</strong></span>
            <span>❤️ Thành: <strong>{'❤️'.repeat(Math.max(0, tdCastleHp))}</strong></span>
            <span>🪙 Vàng: <strong>{tdGold}</strong></span>
            <span>⚡ Sức bắn: <strong>{tdPower}</strong></span>
            <button type="button" className="mini-chip-btn" onClick={resetTowerDefense}>
              <RotateCcw size={14} /> Chơi lại
            </button>
          </div>

          {/* Battlefield Lane */}
          <div className="hz-td-field">
            <div className="hz-td-lane">
              {[0, 1, 2, 3, 4].map((step) => (
                <div key={step} className={`hz-td-tile ${step === 4 ? 'castle' : ''}`}>
                  {step === 4 ? (
                    <div className="hz-td-castle">
                      <span>{isSpace ? '🛸' : '🏰'}</span>
                      <small>{isSpace ? 'Trạm Căn Cứ' : 'Vườn Công Chúa'}</small>
                    </div>
                  ) : step === tdEnemyStep && !tdOver ? (
                    <div className="hz-td-enemy">
                      <span className="hz-enemy-emoji">{curWave.emoji}</span>
                      <div className="hz-hp-bar">
                        <div
                          className="hz-hp-fill"
                          style={{ width: `${Math.max(0, (tdEnemyHp / curWave.maxHp) * 100)}%` }}
                        />
                      </div>
                      <small>{tdEnemyHp}/{curWave.maxHp}</small>
                    </div>
                  ) : (
                    <span className="hz-lane-dot">•</span>
                  )}
                </div>
              ))}
            </div>

            {/* 3 Tower Slots */}
            <div className="hz-td-towers">
              {tdTowers.map((slot) => (
                <div key={slot.id} className={`hz-tower-slot ${slot.kind !== 'empty' ? 'built' : ''}`}>
                  {slot.kind === 'empty' ? (
                    <div className="hz-tower-build-btns">
                      <small>🏗️ Xây tháp (25🪙):</small>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
                        <button
                          type="button"
                          className="mini-chip-btn"
                          disabled={tdGold < 25}
                          onClick={() => handleBuildOrUpgradeTower(slot.id, 'archer')}
                        >
                          🏹 Cung
                        </button>
                        <button
                          type="button"
                          className="mini-chip-btn"
                          disabled={tdGold < 25}
                          onClick={() => handleBuildOrUpgradeTower(slot.id, 'frost')}
                        >
                          ❄️ Băng
                        </button>
                        <button
                          type="button"
                          className="mini-chip-btn"
                          disabled={tdGold < 25}
                          onClick={() => handleBuildOrUpgradeTower(slot.id, 'bolt')}
                        >
                          ⚡ Sét
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="hz-tower-built-info">
                      <span style={{ fontSize: '1.6rem' }}>
                        {slot.kind === 'archer' ? '🏹' : slot.kind === 'frost' ? '❄️' : '⚡'}
                      </span>
                      <strong>
                        {slot.kind === 'archer' ? 'Tháp Cung' : slot.kind === 'frost' ? 'Tháp Băng' : 'Tháp Sấm Sét'} • Lv.{slot.level}
                      </strong>
                      {slot.level < 3 ? (
                        <button
                          type="button"
                          className="mini-chip-btn"
                          disabled={tdGold < 35}
                          onClick={() => handleBuildOrUpgradeTower(slot.id, slot.kind as 'archer' | 'frost' | 'bolt')}
                        >
                          ⬆️ Nâng (35🪙)
                        </button>
                      ) : (
                        <small style={{ color: '#facc15' }}>⭐ MAX</small>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="hz-td-log">{tdLog}</div>

          {tdOver ? (
            <div className="hz-lab-complete">
              <div style={{ fontSize: '3rem' }}>{tdOver === 'won' ? '🏆🏰' : '🛡️💪'}</div>
              <h3>{tdOver === 'won' ? 'CHIẾN THẮNG OANH LIỆT!' : 'Cố lên Chiến Binh Nhí!'}</h3>
              <p>
                Con trả lời đúng <strong>{tdCorrectCount}/{tdTotalCount}</strong> câu hỏi!
              </p>
              <button type="button" className="btn-primary-sm" onClick={resetTowerDefense}>
                <Swords size={16} /> Chơi trận mới
              </button>
            </div>
          ) : (
            curTdQ && (
              <div className="hz-td-quiz-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong><Shield size={16} style={{ verticalAlign: 'middle' }} /> Giải câu hỏi để kích hoạt Tháp Bắn:</strong>
                  <button
                    type="button"
                    className="mini-chip-btn"
                    onClick={() => speakText(curTdQ.prompt, 'vi-VN', true)}
                  >
                    <Volume2 size={14} /> Đọc đề
                  </button>
                </div>
                <p className="hz-td-prompt">{curTdQ.prompt}</p>
                <div className="hz-quiz-opts grid2">
                  {curTdQ.options.map((opt, idx) => {
                    const cls =
                      tdAnswered !== null
                        ? idx === curTdQ.correctIndex
                          ? 'correct'
                          : idx === tdAnswered
                          ? 'wrong'
                          : ''
                        : '';
                    return (
                      <button
                        key={idx}
                        id={`btn-td-opt-${idx}`}
                        type="button"
                        className={`hz-opt-btn ${cls}`}
                        disabled={tdAnswered !== null}
                        onClick={() => handleTdAnswer(idx)}
                      >
                        <strong>{['A', 'B', 'C', 'D'][idx]}.</strong> {opt}
                      </button>
                    );
                  })}
                </div>
                {tdAnswered !== null && (
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
                    <button id="btn-td-next" type="button" className="btn-primary-sm" onClick={nextTdQuestion}>
                      Câu tiếp theo →
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* MODE B: METEOR BLASTER / PRINCESS PIANO TILES */}
      {mode === 'action' && (
        <div className="hz-td-card">
          {actDone ? (
            <div className="hz-lab-complete">
              <div style={{ fontSize: '3.2rem' }}>{isSpace ? '☄️🚀' : '🎹✨'}</div>
              <h3>{isSpace ? 'Hoàn thành Trận Bắn Thiên Thạch!' : 'Hoàn thành Bản Nhạc Công Chúa!'}</h3>
              <p>
                Con đạt <strong>{actScore}/{ACTION_TOTAL}</strong> câu đúng (+{actScore * 3 + 8} {currencyEmoji})!
              </p>
              <button type="button" className="btn-primary-sm" onClick={resetActionGame}>
                <RotateCcw size={16} /> Chơi lượt mới
              </button>
            </div>
          ) : (
            curActQ && (
              <>
                <div className="hz-td-hud">
                  <span>🎯 Câu <strong>{actIdx + 1}/{ACTION_TOTAL}</strong></span>
                  <span>✅ Đúng: <strong>{actScore}</strong></span>
                  <span>🔥 Combo: <strong>x{actCombo}</strong></span>
                  <button
                    type="button"
                    className="mini-chip-btn"
                    onClick={() => speakText(curActQ.prompt, 'vi-VN', true)}
                  >
                    <Volume2 size={14} /> Đọc câu hỏi
                  </button>
                </div>

                <div className="hz-action-stage">
                  <h3 style={{ margin: '0 0 12px', textAlign: 'center' }}>{curActQ.prompt}</h3>
                  <div className="hz-action-lanes">
                    {curActQ.options.slice(0, 4).map((opt, idx) => {
                      const cls =
                        actPick !== null
                          ? idx === curActQ.correctIndex
                            ? 'correct'
                            : idx === actPick
                            ? 'wrong'
                            : ''
                          : '';
                      return (
                        <button
                          key={idx}
                          id={`btn-act-lane-${idx}`}
                          type="button"
                          className={`hz-lane-card ${isSpace ? 'meteor' : 'piano'} ${cls}`}
                          style={!isSpace ? { borderTop: `5px solid ${PIANO_NOTES[idx].color}` } : undefined}
                          disabled={actPick !== null}
                          onClick={() => handleActionPick(idx)}
                        >
                          <span className="hz-lane-icon">
                            {isSpace ? '☄️' : PIANO_NOTES[idx].label}
                          </span>
                          <strong>{opt}</strong>
                          <small>{isSpace ? `Bắn tia ${['A', 'B', 'C', 'D'][idx]}` : 'Chạm phím đàn'}</small>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {actPick !== null && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, gap: 10 }}>
                    <strong>
                      {actPick === curActQ.correctIndex
                        ? isSpace
                          ? '💥 BÙM! Thiên thạch vỡ tan!'
                          : '🎵 Nốt nhạc vang lên thật du dương!'
                        : `💡 Đáp án đúng là: ${curActQ.options[curActQ.correctIndex]}`}
                    </strong>
                    <button id="btn-act-next" type="button" className="btn-primary-sm" onClick={handleActionNext}>
                      <Sparkles size={15} /> {actIdx + 1 >= ACTION_TOTAL ? 'Nhận thưởng →' : 'Tiếp tục →'}
                    </button>
                  </div>
                )}
              </>
            )
          )}
        </div>
      )}
    </div>
  );
};
