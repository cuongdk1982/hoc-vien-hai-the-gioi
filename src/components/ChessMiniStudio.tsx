import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import {
  CHESS_PIECE_LESSONS,
  ChessPiece,
  getPseudoLegalMoves,
  isCheckmateForBlack,
  MATE_IN_1_PUZZLES,
  PIECE_GLYPH,
} from '../data/chessBasicsData';
import { playClick, playCorrect, playFanfare, playWrong } from '../utils/sound';

interface ChessMiniStudioProps {
  soundEnabled: boolean;
}

export const ChessMiniStudio: React.FC<ChessMiniStudioProps> = ({ soundEnabled }) => {
  const [subMode, setSubMode] = useState<'learn' | 'mate1'>('learn');

  // --- LEARN 6 PIECES STATE ---
  const [lessonIdx, setLessonIdx] = useState(0);
  const lesson = CHESS_PIECE_LESSONS[lessonIdx];
  const [piecePos, setPiecePos] = useState<[number, number]>(lesson.startPos);
  const [starIdx, setStarIdx] = useState(0);
  const [lessonSelected, setLessonSelected] = useState(true);

  const selectLesson = (i: number) => {
    playClick(soundEnabled);
    setLessonIdx(i);
    setPiecePos(CHESS_PIECE_LESSONS[i].startPos);
    setStarIdx(0);
    setLessonSelected(true);
  };

  const lessonPiece: ChessPiece = { color: 'w', type: lesson.type, r: piecePos[0], c: piecePos[1] };
  const lessonMoves = useMemo(
    () => (lessonSelected ? getPseudoLegalMoves(lessonPiece, [lessonPiece]) : []),
    [lessonSelected, lessonPiece.type, lessonPiece.r, lessonPiece.c]
  );
  const activeStar = starIdx < lesson.starTargets.length ? lesson.starTargets[starIdx] : null;

  const handleLearnCellClick = (r: number, c: number) => {
    if (r === piecePos[0] && c === piecePos[1]) {
      setLessonSelected((s) => !s);
      playClick(soundEnabled);
      return;
    }
    const isLegal = lessonMoves.some(([mr, mc]) => mr === r && mc === c);
    if (!isLegal) return;

    playClick(soundEnabled);
    setPiecePos([r, c]);
    if (activeStar && activeStar[0] === r && activeStar[1] === c) {
      playCorrect(soundEnabled);
      if (starIdx + 1 >= lesson.starTargets.length) {
        playFanfare(soundEnabled);
      }
      setStarIdx((s) => s + 1);
    }
  };

  // --- MATE IN 1 PUZZLES STATE ---
  const [mateIdx, setMateIdx] = useState(0);
  const puzzle = MATE_IN_1_PUZZLES[mateIdx];
  const [boardPieces, setBoardPieces] = useState<ChessPiece[]>(puzzle.pieces);
  const [pickedPieceIdx, setPickedPieceIdx] = useState<number | null>(null);
  const [mateStatus, setMateStatus] = useState<'playing' | 'solved' | 'wrong'>('playing');
  const [showHint, setShowHint] = useState(false);

  const loadMatePuzzle = (i: number) => {
    playClick(soundEnabled);
    const p = MATE_IN_1_PUZZLES[i];
    setMateIdx(i);
    setBoardPieces(p.pieces);
    setPickedPieceIdx(null);
    setMateStatus('playing');
    setShowHint(false);
  };

  const mateLegalMoves = useMemo(() => {
    if (pickedPieceIdx === null || mateStatus === 'solved') return [];
    const p = boardPieces[pickedPieceIdx];
    if (!p || p.color !== 'w') return [];
    return getPseudoLegalMoves(p, boardPieces);
  }, [pickedPieceIdx, boardPieces, mateStatus]);

  const handleMateCellClick = (r: number, c: number) => {
    if (mateStatus === 'solved') return;
    const hitIdx = boardPieces.findIndex((p) => p.r === r && p.c === c);

    // Select a White piece
    if (hitIdx >= 0 && boardPieces[hitIdx].color === 'w') {
      playClick(soundEnabled);
      setPickedPieceIdx(hitIdx);
      setMateStatus('playing');
      return;
    }

    // Move selected White piece to target square
    if (pickedPieceIdx !== null) {
      const isLegal = mateLegalMoves.some(([mr, mc]) => mr === r && mc === c);
      if (!isLegal) return;

      const moving = boardPieces[pickedPieceIdx];
      const nextBoard = boardPieces
        .filter((p, idx) => idx !== pickedPieceIdx && !(p.r === r && p.c === c))
        .concat({ ...moving, r, c });

      if (isCheckmateForBlack(nextBoard)) {
        setBoardPieces(nextBoard);
        setPickedPieceIdx(null);
        setMateStatus('solved');
        playFanfare(soundEnabled);
      } else {
        playWrong(soundEnabled);
        setMateStatus('wrong');
      }
    }
  };

  return (
    <section className="tm-stage-card">
      <div className="plab-subswitch" style={{ justifyContent: 'center' }}>
        <button
          id="chess-mode-learn"
          type="button"
          className={`mini-chip-btn ${subMode === 'learn' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setSubMode('learn');
          }}
        >
          📘 Học Nước Đi 6 Quân Cờ
        </button>
        <button
          id="chess-mode-mate1"
          type="button"
          className={`mini-chip-btn ${subMode === 'mate1' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setSubMode('mate1');
            loadMatePuzzle(mateIdx);
          }}
        >
          👑 Giải {MATE_IN_1_PUZZLES.length} Thế Chiếu Bí 1 Nước
        </button>
      </div>

      {subMode === 'learn' ? (
        <div className="chess-layout">
          <div className="chess-sidebar">
            <div className="chess-piece-pills">
              {CHESS_PIECE_LESSONS.map((pl, i) => (
                <button
                  key={pl.type}
                  id={`chess-piece-${pl.type}`}
                  type="button"
                  className={`mini-chip-btn ${lessonIdx === i ? 'active' : ''}`}
                  onClick={() => selectLesson(i)}
                >
                  {pl.emoji} {pl.nameVi.split(' (')[0]}
                </button>
              ))}
            </div>

            <div className="hint-bubble">
              <strong>{lesson.emoji} {lesson.nameVi}:</strong> {lesson.ruleVi}
            </div>

            <div className="tm-pill accent">
              {activeStar
                ? `⭐ Ăn Ngôi Sao ${starIdx + 1}/${lesson.starTargets.length} (đi theo các ô chấm xanh!)`
                : `🎉 Xuất sắc! Con đã làm chủ ${lesson.nameVi}!`}
            </div>
          </div>

          <div className="chess-board" role="grid" aria-label="Bàn cờ vua học nước đi">
            {Array.from({ length: 8 }, (_, r) =>
              Array.from({ length: 8 }, (_, c) => {
                const dark = (r + c) % 2 === 1;
                const isPiece = piecePos[0] === r && piecePos[1] === c;
                const isStar = activeStar?.[0] === r && activeStar?.[1] === c;
                const isLegal = lessonMoves.some(([mr, mc]) => mr === r && mc === c);
                return (
                  <button
                    key={`${r}-${c}`}
                    id={`chess-sq-${r}-${c}`}
                    type="button"
                    className={`chess-sq ${dark ? 'dark' : 'light'} ${isLegal ? 'legal' : ''} ${
                      isPiece ? 'selected-sq' : ''
                    }`}
                    onClick={() => handleLearnCellClick(r, c)}
                  >
                    {isPiece ? (
                      <span className="chess-piece white-p">{lesson.emoji}</span>
                    ) : isStar ? (
                      <span className="chess-star">⭐</span>
                    ) : isLegal ? (
                      <span className="chess-dot" />
                    ) : null}
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : (
        <div className="chess-layout">
          <div className="chess-sidebar">
            <div className="tm-pill">
              👑 {puzzle.title} ({mateIdx + 1}/{MATE_IN_1_PUZZLES.length})
            </div>
            <p className="tm-sub-hint">
              Lượt <strong>Quân Trắng (♔♕♖♗♘)</strong> đi trước — chạm vào 1 quân Trắng rồi chạm ô chiếu bí Vua Đen (♚) chỉ trong <strong>1 nước đi</strong>!
            </p>

            {showHint && <div className="hint-bubble">💡 {puzzle.hint}</div>}
            {mateStatus === 'wrong' && (
              <div className="tm-feedback wrong">
                <span>Nước đó chưa chiếu bí được Vua Đen! Hãy chọn quân Trắng và thử lại hoặc bấm Gợi ý nhé!</span>
              </div>
            )}
            {mateStatus === 'solved' && (
              <div className="tm-feedback correct">
                <CheckCircle2 size={22} />
                <span>CHIẾU BÍ! {puzzle.explanation}</span>
              </div>
            )}

            <div className="tm-action-row" style={{ justifyContent: 'flex-start' }}>
              {mateStatus !== 'solved' ? (
                <>
                  <button type="button" className="btn-secondary-sm" onClick={() => setShowHint((h) => !h)}>
                    <HelpCircle size={16} /> Gợi ý
                  </button>
                  <button type="button" className="btn-secondary-sm" onClick={() => loadMatePuzzle(mateIdx)}>
                    <RotateCcw size={16} /> Xếp lại
                  </button>
                </>
              ) : (
                <button
                  id="btn-chess-next-mate"
                  type="button"
                  className="btn-primary"
                  onClick={() => loadMatePuzzle((mateIdx + 1) % MATE_IN_1_PUZZLES.length)}
                >
                  Thế cờ tiếp theo <ArrowRight size={18} />
                </button>
              )}
            </div>
          </div>

          <div className="chess-board" role="grid" aria-label="Bàn cờ vua chiếu bí 1 nước">
            {Array.from({ length: 8 }, (_, r) =>
              Array.from({ length: 8 }, (_, c) => {
                const dark = (r + c) % 2 === 1;
                const pieceIdx = boardPieces.findIndex((p) => p.r === r && p.c === c);
                const piece = pieceIdx >= 0 ? boardPieces[pieceIdx] : null;
                const isSelected = pickedPieceIdx !== null && pickedPieceIdx === pieceIdx;
                const isLegal = mateLegalMoves.some(([mr, mc]) => mr === r && mc === c);
                return (
                  <button
                    key={`${r}-${c}`}
                    id={`mate-sq-${r}-${c}`}
                    type="button"
                    className={`chess-sq ${dark ? 'dark' : 'light'} ${isLegal ? 'legal' : ''} ${
                      isSelected ? 'selected-sq' : ''
                    }`}
                    onClick={() => handleMateCellClick(r, c)}
                  >
                    {piece ? (
                      <span className={`chess-piece ${piece.color === 'w' ? 'white-p' : 'black-p'}`}>
                        {PIECE_GLYPH[piece.color][piece.type]}
                      </span>
                    ) : isLegal ? (
                      <span className="chess-dot" />
                    ) : null}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </section>
  );
};
