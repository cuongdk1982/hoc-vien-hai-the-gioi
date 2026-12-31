import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { AgeTrack } from '../types';
import {
  BEAD_PALETTE,
  getBalanceLevels,
  getBeadPuzzles,
  getShipLevels,
} from '../data/stemCodingData';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

interface StemIslandProps {
  track: AgeTrack;
  isSpace: boolean;
  soundEnabled: boolean;
  onFinishIsland: (correct: number, total: number, earned: number, label: string) => void;
}

// ============================================================================
// GROUP 2A: SCIENCE BALANCE SCALE ("NHỎ MÀ NẶNG" — PIAGET CONSERVATION)
// ============================================================================
export const ScienceBalanceGame: React.FC<StemIslandProps> = ({
  track,
  soundEnabled,
  onFinishIsland,
}) => {
  const levels = useMemo(() => getBalanceLevels(track), [track]);
  const [idx, setIdx] = useState(0);
  const [placedA, setPlacedA] = useState(false);
  const [placedB, setPlacedB] = useState(false);
  const [opChoice, setOpChoice] = useState<'>' | '<' | '=' | null>(null);
  const [status, setStatus] = useState<'idle' | 'won' | 'wrong'>('idle');

  const lv = levels[idx];
  const bothPlaced = placedA && placedB;

  const expectedOp: '>' | '<' | '=' =
    lv.itemA.weight > lv.itemB.weight
      ? '>'
      : lv.itemA.weight < lv.itemB.weight
      ? '<'
      : '=';

  // Physical tilt angle of the balance beam (left heavier -> tilts down left = negative deg)
  const tiltDeg = !bothPlaced
    ? placedA
      ? -12
      : placedB
      ? 12
      : 0
    : expectedOp === '>'
    ? -11
    : expectedOp === '<'
    ? 11
    : 0;

  const handleSubmit = () => {
    if (!opChoice || !bothPlaced) return;
    if (opChoice === expectedOp) {
      playCorrect(soundEnabled);
      setStatus('won');
      speakText(lv.factVi, 'vi-VN', soundEnabled);
    } else {
      playWrong(soundEnabled);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= levels.length) {
      playFanfare(soundEnabled);
      onFinishIsland(levels.length, levels.length, 22, 'Cân Khoa Học Nhỏ Mà Nặng');
    } else {
      setIdx((i) => i + 1);
      setPlacedA(false);
      setPlacedB(false);
      setOpChoice(null);
      setStatus('idle');
    }
  };

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">
          ⚖️ Thí nghiệm {idx + 1}/{levels.length} • {lv.badgeVi}
        </span>
        <button
          type="button"
          className="btn-secondary-sm"
          onClick={() => speakText(lv.titleVi, 'vi-VN', true)}
        >
          <Volume2 size={15} /> Nghe câu hỏi
        </button>
      </div>

      <h3 style={{ textAlign: 'center', margin: '10px 0 6px' }}>{lv.titleVi}</h3>
      <p className="cpa-guide-line">
        {!bothPlaced
          ? '👇 Bước 1: Chạm vào 2 đồ vật trong khay bên dưới để đặt lên 2 đĩa cân và quan sát cân nghiêng!'
          : '👇 Bước 2: Quan sát đĩa cân nghiêng bên nào (bên thấp hơn là NẶNG hơn!) rồi chọn dấu >, < hoặc = và bấm ✓ Xong!'}
      </p>

      {/* Physical Two-Pan Balance Beam */}
      <div className="sci-scale-stage">
        <div className="sci-beam-wrap" style={{ transform: `rotate(${tiltDeg}deg)` }}>
          <div className="sci-pan left-pan">
            {placedA ? (
              <span
                className="sci-pan-emoji"
                style={{ transform: `scale(${lv.itemA.sizeScale})` }}
              >
                {lv.itemA.emoji}
              </span>
            ) : (
              <small>Đĩa Trái</small>
            )}
          </div>
          <div className="sci-beam-bar" />
          <div className="sci-pan right-pan">
            {placedB ? (
              <span
                className="sci-pan-emoji"
                style={{ transform: `scale(${lv.itemB.sizeScale})` }}
              >
                {lv.itemB.emoji}
              </span>
            ) : (
              <small>Đĩa Phải</small>
            )}
          </div>
        </div>
        <div className="sci-fulcrum">▲</div>
      </div>

      {/* Tray to place items on pans */}
      <div className="sci-tray-row">
        <button
          id="bal-tray-a"
          type="button"
          disabled={placedA}
          className={`sci-tray-btn ${placedA ? 'placed' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setPlacedA(true);
          }}
        >
          <span style={{ fontSize: `${1.5 * lv.itemA.sizeScale}rem` }}>{lv.itemA.emoji}</span>
          <strong>{lv.itemA.nameVi}</strong>
          <small>{placedA ? 'Đã lên cân trái' : 'Chạm đặt lên cân'}</small>
        </button>

        <button
          id="bal-tray-b"
          type="button"
          disabled={placedB}
          className={`sci-tray-btn ${placedB ? 'placed' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setPlacedB(true);
          }}
        >
          <span style={{ fontSize: `${1.5 * lv.itemB.sizeScale}rem` }}>{lv.itemB.emoji}</span>
          <strong>{lv.itemB.nameVi}</strong>
          <small>{placedB ? 'Đã lên cân phải' : 'Chạm đặt lên cân'}</small>
        </button>
      </div>

      {/* Equation Assembly Slots + Separate Xong Button */}
      {bothPlaced && (
        <div className="sci-eq-builder">
          <div className="sci-eq-slots">
            <div className="sci-eq-box">
              {lv.itemA.emoji} {lv.itemA.nameVi}
            </div>
            <div className={`sci-eq-op-slot ${status === 'won' ? 'won' : ''}`}>
              {opChoice || '?'}
            </div>
            <div className="sci-eq-box">
              {lv.itemB.emoji} {lv.itemB.nameVi}
            </div>
          </div>

          {status !== 'won' && (
            <>
              <div className="sci-op-picker">
                {(['>', '<', '='] as const).map((op) => (
                  <button
                    key={op}
                    id={`bal-op-${op === '>' ? 'gt' : op === '<' ? 'lt' : 'eq'}`}
                    type="button"
                    className={`sci-op-btn ${opChoice === op ? 'active' : ''}`}
                    onClick={() => {
                      playClick(soundEnabled);
                      setOpChoice(op);
                      setStatus('idle');
                    }}
                  >
                    <strong>{op}</strong>
                    <small>{op === '>' ? 'Nặng hơn' : op === '<' ? 'Nhẹ hơn' : 'Bằng nhau'}</small>
                  </button>
                ))}
              </div>

              <div className="tm-action-row">
                <button
                  id="btn-bal-submit"
                  type="button"
                  className="btn-primary"
                  disabled={!opChoice}
                  onClick={handleSubmit}
                >
                  <CheckCircle2 size={17} /> ✓ Xong! Kiểm tra
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {status === 'wrong' && (
        <div className="tm-feedback wrong" style={{ marginTop: 12 }}>
          Nhìn kỹ đòn cân nhé: đĩa nào hạ xuống THẤP hơn thì vật bên đó NẶNG hơn! Thử chọn lại dấu nào!
        </div>
      )}

      {status === 'won' && (
        <>
          <div className="tm-feedback correct" style={{ marginTop: 12 }}>
            <CheckCircle2 size={20} /> <span>🔬 Khoa học thú vị: {lv.factVi}</span>
          </div>
          <div className="parent-talk-card">
            <div>
              <strong>💬 Gợi ý Bố Mẹ hỏi con:</strong> "{lv.parentQuestionVi}"
            </div>
            <button id="btn-bal-next" type="button" className="btn-primary-sm" onClick={handleNext}>
              {idx + 1 >= levels.length ? 'Hoàn thành Cân Khoa Học 🎉' : 'Thí nghiệm tiếp →'}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// ============================================================================
// GROUP 2B: MYSTERY BEAD STRING (MISSING + ERROR SPOTTING + DOK 4 CREATE RULE)
// ============================================================================
export const MysteryBeadsGame: React.FC<StemIslandProps> = ({
  track,
  soundEnabled,
  onFinishIsland,
}) => {
  const puzzles = useMemo(() => getBeadPuzzles(track), [track]);
  const [subMode, setSubMode] = useState<'puzzle' | 'create'>('puzzle');
  const [pIdx, setPIdx] = useState(0);
  const puzzle = puzzles[pIdx];

  // For 'missing' or 'spot-error'
  const [selectedSlot, setSelectedSlot] = useState<number | null>(() =>
    puzzle.mode === 'missing' ? puzzle.missingIndex ?? null : null
  );
  const [placedBeadId, setPlacedBeadId] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'won' | 'wrong'>('idle');

  // For DOK 4 'create': Child invents their own repeating pattern (unitLen 2 or 3, total 6 beads)
  const [customUnitLen, setCustomUnitLen] = useState<2 | 3>(2);
  const [customSeq, setCustomSeq] = useState<string[]>([]);
  const [customMsg, setCustomMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const loadPuzzle = (nextIndex: number) => {
    const next = puzzles[nextIndex];
    setPIdx(nextIndex);
    setSelectedSlot(next.mode === 'missing' ? next.missingIndex ?? null : null);
    setPlacedBeadId(null);
    setStatus('idle');
  };

  const getBeadDef = (id: string) => BEAD_PALETTE.find((b) => b.id === id) || BEAD_PALETTE[0];

  const handleSubmitPuzzle = () => {
    if (selectedSlot === null || !placedBeadId) return;
    if (puzzle.mode === 'missing') {
      if (placedBeadId === puzzle.correctSeq[puzzle.missingIndex!]) {
        playCorrect(soundEnabled);
        setStatus('won');
      } else {
        playWrong(soundEnabled);
        setStatus('wrong');
      }
    } else {
      if (
        selectedSlot === puzzle.errorIndex &&
        placedBeadId === puzzle.correctSeq[puzzle.errorIndex!]
      ) {
        playCorrect(soundEnabled);
        setStatus('won');
      } else {
        playWrong(soundEnabled);
        setStatus('wrong');
      }
    }
  };

  const handleCheckCustomPattern = () => {
    if (customSeq.length < 6) return;
    const unit = customSeq.slice(0, customUnitLen);
    const distinct = new Set(unit).size;
    if (distinct < 2) {
      playWrong(soundEnabled);
      setCustomMsg({
        ok: false,
        text: 'Hãy dùng ít nhất 2 loại hạt khác nhau trong mỗi nhịp lặp cho chuỗi thật sinh động nhé!',
      });
      return;
    }
    const isValidRepeat = customSeq.every((id, i) => id === unit[i % customUnitLen]);
    if (isValidRepeat) {
      playFanfare(soundEnabled);
      setCustomMsg({
        ok: true,
        text: `🎉 Đỉnh cao DOK 4! Con vừa tự sáng tạo thành công chuỗi quy luật lặp ${customUnitLen} hạt hoàn hảo!`,
      });
      onFinishIsland(3, 3, 14, 'Sáng tạo Chuỗi Hạt Quy Luật');
    } else {
      playWrong(soundEnabled);
      setCustomMsg({
        ok: false,
        text: `Chuỗi chưa lặp đúng nhịp ${customUnitLen} hạt (${unit.map((u) => getBeadDef(u).emoji).join(' ')})! Con kiểm tra lại hạt thứ 4–6 nhé!`,
      });
    }
  };

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <div className="plab-subswitch">
          <button
            id="bead-mode-puzzle"
            type="button"
            className={`mini-chip-btn ${subMode === 'puzzle' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setSubMode('puzzle');
            }}
          >
            📿 Giải Đố &amp; Tìm Hạt Nhầm ({puzzles.length} màn)
          </button>
          <button
            id="bead-mode-create"
            type="button"
            className={`mini-chip-btn ${subMode === 'create' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setSubMode('create');
            }}
          >
            ✨ Bé Tự Tạo Quy Luật (DOK 4)
          </button>
        </div>
      </div>

      {subMode === 'puzzle' ? (
        <>
          <h3 style={{ textAlign: 'center', margin: '10px 0 4px' }}>{puzzle.titleVi}</h3>
          <p className="cpa-guide-line">
            {puzzle.mode === 'missing'
              ? '👇 Chọn hạt đúng từ khay, kiểm tra kỹ cả chuỗi rồi bấm "✓ Xong"!'
              : '👇 Bước 1: Chạm vào hạt bị xâu NHẦM trên chuỗi → Bước 2: Chọn hạt đúng thay thế → Bấm "✓ Xong"!'}
          </p>

          {/* Bead Necklace with Purple Repeating Arc Grouping */}
          <div className="bead-string-stage">
            <div className="bead-groups-row">
              {Array.from({ length: Math.ceil(puzzle.correctSeq.length / puzzle.unitLen) }).map(
                (_, gIdx) => {
                  const start = gIdx * puzzle.unitLen;
                  const slice = puzzle.correctSeq.slice(start, start + puzzle.unitLen);
                  return (
                    <div key={gIdx} className="bead-arc-group">
                      <div className="bead-arc-items">
                        {slice.map((trueId, offset) => {
                          const absIdx = start + offset;
                          const isMissing = puzzle.mode === 'missing' && absIdx === puzzle.missingIndex;
                          const isErrSpot = puzzle.mode === 'spot-error' && absIdx === puzzle.errorIndex;
                          const isSelected = selectedSlot === absIdx;

                          let shownId: string | null = trueId;
                          if (isMissing) shownId = placedBeadId;
                          else if (isErrSpot) shownId = isSelected && placedBeadId ? placedBeadId : puzzle.wrongBeadId!;
                          else if (isSelected && placedBeadId) shownId = placedBeadId;

                          return (
                            <button
                              key={absIdx}
                              id={`bead-slot-${absIdx}`}
                              type="button"
                              className={`bead-slot-btn ${isMissing && !shownId ? 'empty-dash' : ''} ${
                                isSelected ? 'selected-slot' : ''
                              }`}
                              onClick={() => {
                                if (puzzle.mode === 'spot-error' && status !== 'won') {
                                  playClick(soundEnabled);
                                  setSelectedSlot(absIdx);
                                  setPlacedBeadId(null);
                                  setStatus('idle');
                                }
                              }}
                            >
                              {shownId ? getBeadDef(shownId).emoji : '?'}
                            </button>
                          );
                        })}
                      </div>
                      <div className="bead-purple-arc" />
                      <small className="bead-arc-label">Nhịp {gIdx + 1}</small>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          {/* Candidate Bead Tray */}
          <div className="bead-tray-row">
            {puzzle.choices.map((cid) => {
              const bd = getBeadDef(cid);
              return (
                <button
                  key={cid}
                  id={`bead-choice-${cid}`}
                  type="button"
                  disabled={selectedSlot === null || status === 'won'}
                  className={`bead-tray-btn ${placedBeadId === cid ? 'active' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setPlacedBeadId(cid);
                    setStatus('idle');
                  }}
                >
                  <span style={{ fontSize: '1.8rem' }}>{bd.emoji}</span>
                  <small>{bd.labelVi}</small>
                </button>
              );
            })}
          </div>

          {status !== 'won' && (
            <div className="tm-action-row" style={{ marginTop: 12 }}>
              <button
                id="btn-bead-submit"
                type="button"
                className="btn-primary"
                disabled={selectedSlot === null || !placedBeadId}
                onClick={handleSubmitPuzzle}
              >
                <CheckCircle2 size={17} /> ✓ Xong! Kiểm tra chuỗi hạt
              </button>
            </div>
          )}

          {status === 'wrong' && (
            <div className="tm-feedback wrong" style={{ marginTop: 12 }}>
              💡 Gợi ý: {puzzle.hintVi}
            </div>
          )}

          {status === 'won' && (
            <div className="parent-talk-card">
              <div>
                <strong>🎉 Chuỗi hạt tuyệt đẹp!</strong> 💬 Hỏi con: <em>"Quy luật lặp lại của chuỗi này gồm những hạt nào?"</em>
              </div>
              <button
                id="btn-bead-next"
                type="button"
                className="btn-primary-sm"
                onClick={() => {
                  playClick(soundEnabled);
                  if (pIdx + 1 >= puzzles.length) {
                    setSubMode('create');
                  } else {
                    loadPuzzle(pIdx + 1);
                  }
                }}
              >
                {pIdx + 1 >= puzzles.length ? 'Sang tự sáng tạo DOK 4 →' : 'Chuỗi tiếp theo →'}
              </button>
            </div>
          )}
        </>
      ) : (
        /* DOK 4: CREATE YOUR OWN PATTERN */
        <div className="cpa-work-area" style={{ marginTop: 10 }}>
          <div className="tm-stage-top">
            <span className="tm-pill">✨ Bé làm Nhà Thiết Kế Chuỗi Hạt!</span>
            <div className="plab-subswitch">
              <button
                type="button"
                className={`mini-chip-btn ${customUnitLen === 2 ? 'active' : ''}`}
                onClick={() => {
                  setCustomUnitLen(2);
                  setCustomSeq([]);
                  setCustomMsg(null);
                }}
              >
                Nhịp 2 hạt (A-B)
              </button>
              <button
                type="button"
                className={`mini-chip-btn ${customUnitLen === 3 ? 'active' : ''}`}
                onClick={() => {
                  setCustomUnitLen(3);
                  setCustomSeq([]);
                  setCustomMsg(null);
                }}
              >
                Nhịp 3 hạt (A-B-C)
              </button>
            </div>
          </div>

          <p className="cpa-guide-line">
            Tự xâu <strong>6 hạt</strong> sao cho lặp lại đúng quy luật <strong>{customUnitLen} hạt</strong> do chính con nghĩ ra!
          </p>

          <div className="bead-string-stage">
            <div className="bead-groups-row">
              {Array.from({ length: 6 / customUnitLen }).map((_, gIdx) => (
                <div key={gIdx} className="bead-arc-group">
                  <div className="bead-arc-items">
                    {Array.from({ length: customUnitLen }).map((__, off) => {
                      const pos = gIdx * customUnitLen + off;
                      const bId = customSeq[pos];
                      return (
                        <div key={pos} className={`bead-slot-btn ${!bId ? 'empty-dash' : ''}`}>
                          {bId ? getBeadDef(bId).emoji : pos + 1}
                        </div>
                      );
                    })}
                  </div>
                  <div className="bead-purple-arc" />
                </div>
              ))}
            </div>
          </div>

          <div className="bead-tray-row">
            {BEAD_PALETTE.map((bd) => (
              <button
                key={bd.id}
                id={`custom-bead-${bd.id}`}
                type="button"
                disabled={customSeq.length >= 6}
                className="bead-tray-btn"
                onClick={() => {
                  playClick(soundEnabled);
                  setCustomSeq((prev) => [...prev, bd.id]);
                  setCustomMsg(null);
                }}
              >
                <span style={{ fontSize: '1.65rem' }}>{bd.emoji}</span>
                <small>{bd.labelVi}</small>
              </button>
            ))}
          </div>

          <div className="tm-action-row">
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => {
                playClick(soundEnabled);
                setCustomSeq([]);
                setCustomMsg(null);
              }}
            >
              <RotateCcw size={15} /> Xâu lại
            </button>
            <button
              id="btn-bead-check-custom"
              type="button"
              className="btn-primary"
              disabled={customSeq.length < 6}
              onClick={handleCheckCustomPattern}
            >
              <Sparkles size={16} /> ✓ Kiểm tra quy luật của con!
            </button>
          </div>

          {customMsg && (
            <div className={`tm-feedback ${customMsg.ok ? 'correct' : 'wrong'}`}>
              {customMsg.text}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// GROUP 3: BUBBLE SHIP — INHIBITORY CONTROL ("ĐẾM & BIẾT DỪNG ĐÚNG LÚC")
// ============================================================================
export const BubbleShipGame: React.FC<StemIslandProps> = ({
  track,
  isSpace,
  soundEnabled,
  onFinishIsland,
}) => {
  const levels = useMemo(() => getShipLevels(track), [track]);
  const [idx, setIdx] = useState(0);
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'won' | 'wrong'>('idle');
  const [msg, setMsg] = useState('');

  const lv = levels[idx];

  const toggleItem = (id: string) => {
    if (status === 'won') return;
    playClick(soundEnabled);
    setStatus('idle');
    setMsg('');
    setCollectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    if (lv.mode === 'count-stop') {
      if (collectedIds.length === lv.targetCount) {
        playCorrect(soundEnabled);
        setStatus('won');
        setMsg(`🎉 Tuyệt đỉnh! Con gom đúng ${lv.targetCount} và biết DỪNG đúng lúc!`);
      } else if (collectedIds.length > lv.targetCount) {
        playWrong(soundEnabled);
        setStatus('wrong');
        setMsg(
          `🫧 Ôi con bắn hơi thừa rồi (${collectedIds.length}/${lv.targetCount})! Chạm vào đồ trên bè để trả lại đảo rồi bấm Xong nhé!`
        );
      } else {
        playWrong(soundEnabled);
        setStatus('wrong');
        setMsg(
          `🫧 Mới có ${collectedIds.length}/${lv.targetCount} thôi! Bắn thêm cho đủ ${lv.targetCount} rồi dừng nhé!`
        );
      }
    } else {
      const validIds = lv.items.filter((i) => i.isValidTarget).map((i) => i.id);
      const pickedInvalid = collectedIds.filter((id) => !validIds.includes(id));
      const allValidPicked = validIds.every((id) => collectedIds.includes(id));

      if (pickedInvalid.length === 0 && allValidPicked) {
        playCorrect(soundEnabled);
        setStatus('won');
        setMsg('🚀 Xuất sắc! Con lọc chính xác 100% không bắn nhầm quả nào!');
      } else if (pickedInvalid.length > 0) {
        playWrong(soundEnabled);
        setStatus('wrong');
        setMsg(`⚠️ Có ${pickedInvalid.length} bong bóng trên bè KHÔNG đúng điều kiện! Chạm để trả lại đảo nhé! (${lv.tipVi})`);
      } else {
        playWrong(soundEnabled);
        setStatus('wrong');
        setMsg(`🔍 Vẫn còn bong bóng đúng điều kiện trên đảo! Đọc kỹ lại: ${lv.tipVi}`);
      }
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= levels.length) {
      playFanfare(soundEnabled);
      onFinishIsland(levels.length, levels.length, 22, 'Tàu Bắn Bóng Biết Dừng');
    } else {
      setIdx((i) => i + 1);
      setCollectedIds([]);
      setStatus('idle');
      setMsg('');
    }
  };

  const collectedObjects = lv.items.filter((i) => collectedIds.includes(i.id));

  return (
    <div className="tm-stage-card">
      <div className="tm-stage-top">
        <span className="tm-pill">
          {isSpace ? '🚀 Tàu Vũ Trụ' : '🏴‍☠️ Thuyền Bắn Bóng'} {idx + 1}/{levels.length}
        </span>
        <button
          type="button"
          className="btn-secondary-sm"
          onClick={() => speakText(`${lv.titleVi}. ${lv.tipVi}`, 'vi-VN', true)}
        >
          <Volume2 size={15} /> Nghe nhiệm vụ
        </button>
      </div>

      <div className="spark-story-box">
        <span className="spark-story-emoji">{isSpace ? '🛸' : '⛵'}</span>
        <div>
          <p>{lv.titleVi}</p>
          <small style={{ fontWeight: 700, opacity: 0.9 }}>{lv.targetBannerVi}</small>
        </div>
      </div>

      {/* Island Targets */}
      <div className="ship-island-arena">
        <small className="ship-zone-tag">
          🏝️ {isSpace ? 'Vành đai mục tiêu (Chạm để bắn gom vào khoang)' : 'Ốc đảo (Chạm để bắn bong bóng gom lên bè)'}
        </small>
        <div className="ship-targets-grid">
          {lv.items.map((item, ii) => {
            const shot = collectedIds.includes(item.id);
            return (
              <button
                key={item.id}
                id={`ship-item-${ii}`}
                type="button"
                disabled={shot || status === 'won'}
                className={`ship-target-btn ${shot ? 'shot' : ''}`}
                onClick={() => toggleItem(item.id)}
              >
                <span className="ship-target-emoji">{item.emoji}</span>
                {item.label && <strong className="ship-target-num">{item.label}</strong>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Wooden Raft / Cargo Hold */}
      <div className="ship-raft-box">
        <div className="ship-raft-head">
          <strong>
            {isSpace ? '🚀 Khoang chứa' : '🪵 Bè gỗ của bé'}: {collectedObjects.length} món
          </strong>
          <small>(Chạm vào món trên bè nếu muốn trả lại!)</small>
        </div>
        <div className="ship-raft-items">
          {collectedObjects.length === 0 ? (
            <span className="sb-placeholder">Chưa có món nào — chạm mục tiêu trên đảo để bắn bong bóng!</span>
          ) : (
            collectedObjects.map((item) => (
              <button
                key={item.id}
                type="button"
                className="ship-raft-chip"
                onClick={() => toggleItem(item.id)}
              >
                {item.emoji} {item.label || ''}
              </button>
            ))
          )}
        </div>
      </div>

      {status !== 'won' && (
        <div className="tm-action-row" style={{ marginTop: 14 }}>
          <button
            id="btn-ship-submit"
            type="button"
            className="btn-primary"
            disabled={collectedIds.length === 0}
            onClick={handleSubmit}
          >
            <CheckCircle2 size={17} /> ✓ Đủ rồi — Dừng &amp; Kiểm tra!
          </button>
        </div>
      )}

      {msg && (
        <div className={`tm-feedback ${status === 'won' ? 'correct' : 'wrong'}`} style={{ marginTop: 12 }}>
          <span>{msg}</span>
        </div>
      )}

      {status === 'won' && (
        <div className="parent-talk-card">
          <div>
            <strong>💬 Gợi ý Bố Mẹ hỏi con:</strong> "{lv.parentQuestionVi}"
          </div>
          <button id="btn-ship-next" type="button" className="btn-primary-sm" onClick={handleNext}>
            {idx + 1 >= levels.length ? 'Hoàn thành Đảo Bắn Bóng 🎉' : 'Màn tiếp theo →'}
          </button>
        </div>
      )}
    </div>
  );
};
