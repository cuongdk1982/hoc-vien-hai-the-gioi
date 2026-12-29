export type ChessPieceType = 'K' | 'Q' | 'R' | 'B' | 'N' | 'P';
export type ChessColor = 'w' | 'b';

export interface ChessPiece {
  color: ChessColor;
  type: ChessPieceType;
  r: number; // 0 = rank 8 (top), 7 = rank 1 (bottom)
  c: number; // 0 = file a (left), 7 = file h (right)
}

export const PIECE_GLYPH: Record<ChessColor, Record<ChessPieceType, string>> = {
  w: { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙' },
  b: { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' },
};

export interface PieceLesson {
  type: ChessPieceType;
  nameVi: string;
  emoji: string;
  ruleVi: string;
  startPos: [number, number];
  starTargets: [number, number][]; // reachable stars to collect in order!
}

export const CHESS_PIECE_LESSONS: PieceLesson[] = [
  {
    type: 'R',
    nameVi: 'Quân Xe (Rook)',
    emoji: '♖',
    ruleVi: 'Quân Xe đi THẲNG theo hàng ngang hoặc cột dọc bao nhiêu ô tùy thích (không nhảy qua quân khác).',
    startPos: [4, 3],
    starTargets: [
      [1, 3],
      [1, 6],
      [6, 6],
    ],
  },
  {
    type: 'B',
    nameVi: 'Quân Tượng (Bishop)',
    emoji: '♗',
    ruleVi: 'Quân Tượng đi CHÉO bao nhiêu ô tùy thích trên các ô cùng màu!',
    startPos: [4, 3],
    starTargets: [
      [1, 6],
      [5, 2],
      [2, 5],
    ],
  },
  {
    type: 'Q',
    nameVi: 'Quân Hậu (Queen)',
    emoji: '♕',
    ruleVi: 'Quân Hậu mạnh nhất bàn cờ! Đi được cả THẲNG (như Xe) lẫn CHÉO (như Tượng) bao nhiêu ô tùy thích.',
    startPos: [4, 3],
    starTargets: [
      [1, 3],
      [4, 6],
      [4, 1],
    ],
  },
  {
    type: 'N',
    nameVi: 'Quân Mã (Knight)',
    emoji: '♘',
    ruleVi: 'Quân Mã nhảy hình chữ L (2 ô thẳng + 1 ô ngang) và là quân DUY NHẤT có thể nhảy qua đầu quân khác!',
    startPos: [4, 3],
    starTargets: [
      [2, 4],
      [4, 5],
      [6, 4],
    ],
  },
  {
    type: 'K',
    nameVi: 'Quân Vua (King)',
    emoji: '♔',
    ruleVi: 'Quân Vua đi từng 1 ô một theo mọi hướng (ngang, dọc, chéo). Phải luôn bảo vệ Vua an toàn!',
    startPos: [4, 3],
    starTargets: [
      [3, 4],
      [2, 4],
      [2, 3],
    ],
  },
  {
    type: 'P',
    nameVi: 'Quân Tốt (Pawn)',
    emoji: '♙',
    ruleVi: 'Quân Tốt chỉ tiến THẲNG lên phía trước 1 ô (nước đầu tiên có thể tiến 2 ô), và ăn quân theo đường chéo 1 ô.',
    startPos: [6, 3],
    starTargets: [
      [4, 3],
      [3, 3],
      [2, 3],
    ],
  },
];

export function getPseudoLegalMoves(piece: ChessPiece, allPieces: ChessPiece[]): [number, number][] {
  const occupied = new Map<string, ChessPiece>();
  for (const p of allPieces) occupied.set(`${p.r},${p.c}`, p);
  const moves: [number, number][] = [];
  const inBounds = (r: number, c: number) => r >= 0 && r < 8 && c >= 0 && c < 8;

  const slide = (dirs: [number, number][]) => {
    for (const [dr, dc] of dirs) {
      let nr = piece.r + dr;
      let nc = piece.c + dc;
      while (inBounds(nr, nc)) {
        const hit = occupied.get(`${nr},${nc}`);
        if (!hit) {
          moves.push([nr, nc]);
        } else {
          if (hit.color !== piece.color) moves.push([nr, nc]);
          break;
        }
        nr += dr;
        nc += dc;
      }
    }
  };

  if (piece.type === 'R') {
    slide([[1, 0], [-1, 0], [0, 1], [0, -1]]);
  } else if (piece.type === 'B') {
    slide([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
  } else if (piece.type === 'Q') {
    slide([[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]);
  } else if (piece.type === 'K') {
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const nr = piece.r + dr;
      const nc = piece.c + dc;
      if (!inBounds(nr, nc)) continue;
      const hit = occupied.get(`${nr},${nc}`);
      if (!hit || hit.color !== piece.color) moves.push([nr, nc]);
    }
  } else if (piece.type === 'N') {
    for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
      const nr = piece.r + dr;
      const nc = piece.c + dc;
      if (!inBounds(nr, nc)) continue;
      const hit = occupied.get(`${nr},${nc}`);
      if (!hit || hit.color !== piece.color) moves.push([nr, nc]);
    }
  } else if (piece.type === 'P') {
    const dir = piece.color === 'w' ? -1 : 1;
    const startRow = piece.color === 'w' ? 6 : 1;
    const r1 = piece.r + dir;
    if (inBounds(r1, piece.c) && !occupied.has(`${r1},${piece.c}`)) {
      moves.push([r1, piece.c]);
      const r2 = piece.r + dir * 2;
      if (piece.r === startRow && inBounds(r2, piece.c) && !occupied.has(`${r2},${piece.c}`)) {
        moves.push([r2, piece.c]);
      }
    }
    for (const dc of [-1, 1]) {
      const cr = piece.r + dir;
      const cc = piece.c + dc;
      const hit = occupied.get(`${cr},${cc}`);
      if (hit && hit.color !== piece.color) moves.push([cr, cc]);
    }
  }

  return moves;
}

export function isSquareAttacked(
  targetR: number,
  targetC: number,
  byColor: ChessColor,
  pieces: ChessPiece[]
): boolean {
  for (const p of pieces) {
    if (p.color !== byColor) continue;
    if (p.type === 'P') {
      const dir = p.color === 'w' ? -1 : 1;
      if (p.r + dir === targetR && Math.abs(p.c - targetC) === 1) return true;
      continue;
    }
    const moves = getPseudoLegalMoves(p, pieces);
    if (moves.some(([mr, mc]) => mr === targetR && mc === targetC)) return true;
  }
  return false;
}

export function isCheckmateForBlack(pieces: ChessPiece[]): boolean {
  const bk = pieces.find((p) => p.color === 'b' && p.type === 'K');
  if (!bk) return false;
  if (!isSquareAttacked(bk.r, bk.c, 'w', pieces)) return false;

  // Try every black pseudo-legal move; if any escapes check, not mate!
  for (const bp of pieces.filter((p) => p.color === 'b')) {
    const moves = getPseudoLegalMoves(bp, pieces);
    for (const [nr, nc] of moves) {
      const nextPieces = pieces
        .filter((p) => !(p.r === nr && p.c === nc) && p !== bp)
        .concat({ ...bp, r: nr, c: nc });
      const nextBk = nextPieces.find((p) => p.color === 'b' && p.type === 'K')!;
      if (!isSquareAttacked(nextBk.r, nextBk.c, 'w', nextPieces)) {
        return false;
      }
    }
  }
  return true;
}

export interface MateIn1Puzzle {
  id: string;
  title: string;
  pieces: ChessPiece[];
  solutionFrom: [number, number];
  solutionTo: [number, number];
  hint: string;
  explanation: string;
}

export const MATE_IN_1_PUZZLES: MateIn1Puzzle[] = [
  {
    id: 'm1-1',
    title: 'Thế 1: Chiếu Bí Hàng Ngang Cuối (Back-Rank)',
    pieces: [
      { color: 'b', type: 'K', r: 0, c: 6 },
      { color: 'b', type: 'P', r: 1, c: 5 },
      { color: 'b', type: 'P', r: 1, c: 6 },
      { color: 'b', type: 'P', r: 1, c: 7 },
      { color: 'w', type: 'R', r: 7, c: 0 },
      { color: 'w', type: 'K', r: 7, c: 6 },
    ],
    solutionFrom: [7, 0],
    solutionTo: [0, 0],
    hint: 'Vua Đen bị 3 quân Tốt của chính mình chắn đường thoát! Đưa Xe Trắng lên tận hàng trên cùng!',
    explanation: 'Xe Trắng ♖ tiến thẳng lên hàng 8 chiếu bí Vua Đen không có đường thoát!',
  },
  {
    id: 'm1-2',
    title: 'Thế 2: Hậu Hôn Vua (Kiss of Death)',
    pieces: [
      { color: 'b', type: 'K', r: 0, c: 7 },
      { color: 'w', type: 'K', r: 2, c: 5 },
      { color: 'w', type: 'Q', r: 1, c: 2 },
    ],
    solutionFrom: [1, 2],
    solutionTo: [1, 6],
    hint: 'Đưa Hậu Trắng ♕ đi ngang sang phải áp sát Vua Đen (ô g7) để được Vua Trắng bảo vệ!',
    explanation: 'Hậu Trắng ♕ tới sát Vua Đen được Vua Trắng bảo vệ — Chiếu bí tuyệt đẹp!',
  },
  {
    id: 'm1-3',
    title: 'Thế 3: Song Xe Thang Máy (Ladder Mate)',
    pieces: [
      { color: 'b', type: 'K', r: 0, c: 4 },
      { color: 'w', type: 'R', r: 1, c: 1 },
      { color: 'w', type: 'R', r: 2, c: 0 },
      { color: 'w', type: 'K', r: 7, c: 4 },
    ],
    solutionFrom: [2, 0],
    solutionTo: [0, 0],
    hint: 'Xe trên hàng 7 đã khóa chặt lối xuống. Đưa Xe còn lại lên hàng 8 kết thúc ván cờ!',
    explanation: 'Hai quân Xe phối hợp khóa hàng 7 và chiếu bí hàng 8 (kỹ thuật Thang Máy)!',
  },
  {
    id: 'm1-4',
    title: 'Thế 4: Hậu & Tượng Song Kiếm Hợp Bích',
    pieces: [
      { color: 'b', type: 'K', r: 0, c: 7 },
      { color: 'b', type: 'P', r: 1, c: 7 },
      { color: 'w', type: 'Q', r: 4, c: 3 },
      { color: 'w', type: 'B', r: 5, c: 2 },
      { color: 'w', type: 'K', r: 7, c: 6 },
    ],
    solutionFrom: [4, 3],
    solutionTo: [1, 6],
    hint: 'Tượng Trắng ♗ đang nhắm thẳng vào ô g7! Cho Hậu Trắng ♕ tiến chéo vào ô đó!',
    explanation: 'Hậu Trắng tiến vào ô g7 được Tượng Trắng bảo kê từ xa — Chiếu bí ngay lập tức!',
  },
  {
    id: 'm1-5',
    title: 'Thế 5: Mã Chiếu Bí Góc Kín (Smothered Mate)',
    pieces: [
      { color: 'b', type: 'K', r: 0, c: 7 },
      { color: 'b', type: 'R', r: 0, c: 6 },
      { color: 'b', type: 'P', r: 1, c: 6 },
      { color: 'b', type: 'P', r: 1, c: 7 },
      { color: 'w', type: 'N', r: 3, c: 4 },
      { color: 'w', type: 'K', r: 7, c: 6 },
    ],
    solutionFrom: [3, 4],
    solutionTo: [1, 5],
    hint: 'Vua Đen bị vây kín trong góc! Nhảy Mã Trắng ♘ hình chữ L tới ô f7 để chiếu xuyên qua tường!',
    explanation: 'Cú nhảy chữ L thần thánh của Mã Trắng ♘ chiếu bí Vua Đen ngay trong "pháo đài" kín mít!',
  },
  {
    id: 'm1-6',
    title: 'Thế 6: Vua & Xe Dồn Cột Biên',
    pieces: [
      { color: 'b', type: 'K', r: 3, c: 7 },
      { color: 'w', type: 'K', r: 3, c: 5 },
      { color: 'w', type: 'R', r: 7, c: 6 },
    ],
    solutionFrom: [7, 6],
    solutionTo: [7, 7],
    hint: 'Vua Trắng đã đứng đối diện chặn hết 3 ô thoát bên trái của Vua Đen. Kéo Xe Trắng sang cột ngoài cùng bên phải!',
    explanation: 'Xe Trắng sang cột h chiếu dọc biên kết hợp Vua Trắng đối mặt — Chiếu bí chuẩn sách giáo khoa!',
  },
  {
    id: 'm1-7',
    title: 'Thế 7: Hậu Đột Kích Hàng Cuối',
    pieces: [
      { color: 'b', type: 'K', r: 0, c: 6 },
      { color: 'b', type: 'P', r: 1, c: 5 },
      { color: 'b', type: 'P', r: 1, c: 6 },
      { color: 'b', type: 'P', r: 1, c: 7 },
      { color: 'w', type: 'Q', r: 5, c: 2 },
      { color: 'w', type: 'K', r: 7, c: 6 },
    ],
    solutionFrom: [5, 2],
    solutionTo: [0, 2],
    hint: 'Đưa Hậu Trắng ♕ lao thẳng lên hàng trên cùng (hàng 8) chiếu ngang!',
    explanation: 'Hậu Trắng tiến thẳng lên c8 chiếu bí hàng cuối hoàn hảo!',
  },
  {
    id: 'm1-8',
    title: 'Thế 8: Hậu & Mã Tấn Công Góc h7',
    pieces: [
      { color: 'b', type: 'K', r: 0, c: 6 },
      { color: 'b', type: 'R', r: 0, c: 5 },
      { color: 'b', type: 'P', r: 1, c: 5 },
      { color: 'b', type: 'P', r: 1, c: 6 },
      { color: 'w', type: 'Q', r: 4, c: 4 },
      { color: 'w', type: 'N', r: 2, c: 5 },
      { color: 'w', type: 'K', r: 7, c: 6 },
    ],
    solutionFrom: [4, 4],
    solutionTo: [1, 7],
    hint: 'Mã Trắng ♘ ở f6 đang canh giữ ô h7! Đưa Hậu Trắng ♕ chéo sang ô h7 sát Vua Đen!',
    explanation: 'Hậu Trắng lao vào h7 có Mã Trắng bảo vệ — Vua Đen hết lối thoát!',
  },
];
