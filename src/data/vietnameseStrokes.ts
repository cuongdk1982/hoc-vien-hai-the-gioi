// Authentic Vietnamese Primary-School Standard Handwriting (Chữ viết thường cỡ nhỡ — Chuẩn Bộ GD&ĐT)
// Coordinate space: 8×8 ô ly grid in viewBox="0 0 400 400"
// Margin = 24px, 1 ô ly = 44px:
//   col 0..8 -> x = 24 + col * 44
//   row 0    -> y = 24  (5 ô ly above baseline: top of b, h, k, l)
//   row 1    -> y = 68  (4 ô ly above baseline: top of d, đ & digits 0..9)
//   row 2    -> y = 112 (3 ô ly above baseline: top of t & diacritics)
//   row 3    -> y = 156 (2 ô ly above baseline: standard lowercase body height)
//   row 4    -> y = 200 (1 ô ly above baseline: mid-height & exit hooks)
//   row 5    -> y = 244 (ĐƯỜNG KẺ ĐẬM — BASELINE)
//   row 6    -> y = 288 (1 ô ly below baseline)
//   row 7    -> y = 332 (2 ô ly below baseline: bottom of p, q)
//   row 8    -> y = 376 (3 ô ly below baseline: bottom of g, y loops)

export interface StrokePoint {
  x: number;
  y: number;
}

export interface SampledStroke {
  points: StrokePoint[];
  svgPath: string;
  length: number;
  isDot?: boolean;
}

export const OLY_MARGIN = 24;
export const OLY_UNIT = 44;
export const OLY_SIZE = OLY_MARGIN * 2 + OLY_UNIT * 8; // 400

function gx(col: number): number {
  return +(OLY_MARGIN + col * OLY_UNIT).toFixed(2);
}
function gy(row: number): number {
  return +(OLY_MARGIN + row * OLY_UNIT).toFixed(2);
}

type Seg =
  | { t: 'L'; x: number; y: number }
  | { t: 'Q'; cx: number; cy: number; x: number; y: number }
  | { t: 'C'; c1x: number; c1y: number; c2x: number; c2y: number; x: number; y: number };

interface RawStrokeSpec {
  start: [number, number];
  segs: Seg[];
  isDot?: boolean;
}

function L(col: number, row: number): Seg {
  return { t: 'L', x: col, y: row };
}
function Q(cCol: number, cRow: number, col: number, row: number): Seg {
  return { t: 'Q', cx: cCol, cy: cRow, x: col, y: row };
}
function C(
  c1Col: number,
  c1Row: number,
  c2Col: number,
  c2Row: number,
  col: number,
  row: number
): Seg {
  return { t: 'C', c1x: c1Col, c1y: c1Row, c2x: c2Col, c2y: c2Row, x: col, y: row };
}

function compileStroke(spec: RawStrokeSpec): SampledStroke {
  const pts: StrokePoint[] = [];
  let px = gx(spec.start[0]);
  let py = gy(spec.start[1]);
  pts.push({ x: px, y: py });

  const dParts: string[] = [`M ${px} ${py}`];

  for (const seg of spec.segs) {
    if (seg.t === 'L') {
      const ex = gx(seg.x);
      const ey = gy(seg.y);
      dParts.push(`L ${ex} ${ey}`);
      const dist = Math.hypot(ex - px, ey - py);
      const steps = Math.max(4, Math.ceil(dist / 6));
      for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        pts.push({ x: px + (ex - px) * u, y: py + (ey - py) * u });
      }
      px = ex;
      py = ey;
    } else if (seg.t === 'Q') {
      const cx = gx(seg.cx);
      const cy = gy(seg.cy);
      const ex = gx(seg.x);
      const ey = gy(seg.y);
      dParts.push(`Q ${cx} ${cy} ${ex} ${ey}`);
      const est = Math.hypot(cx - px, cy - py) + Math.hypot(ex - cx, ey - cy);
      const steps = Math.max(8, Math.ceil(est / 6));
      for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        const m = 1 - u;
        pts.push({
          x: m * m * px + 2 * m * u * cx + u * u * ex,
          y: m * m * py + 2 * m * u * cy + u * u * ey,
        });
      }
      px = ex;
      py = ey;
    } else {
      const c1x = gx(seg.c1x);
      const c1y = gy(seg.c1y);
      const c2x = gx(seg.c2x);
      const c2y = gy(seg.c2y);
      const ex = gx(seg.x);
      const ey = gy(seg.y);
      dParts.push(`C ${c1x} ${c1y} ${c2x} ${c2y} ${ex} ${ey}`);
      const est =
        Math.hypot(c1x - px, c1y - py) +
        Math.hypot(c2x - c1x, c2y - c1y) +
        Math.hypot(ex - c2x, ey - c2y);
      const steps = Math.max(10, Math.ceil(est / 6));
      for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        const m = 1 - u;
        pts.push({
          x:
            m * m * m * px +
            3 * m * m * u * c1x +
            3 * m * u * u * c2x +
            u * u * u * ex,
          y:
            m * m * m * py +
            3 * m * m * u * c1y +
            3 * m * u * u * c2y +
            u * u * u * ey,
        });
      }
      px = ex;
      py = ey;
    }
  }

  // Compute polyline arc length
  let length = 0;
  for (let i = 1; i < pts.length; i++) {
    length += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }

  return {
    points: pts,
    svgPath: dParts.join(' '),
    length,
    isDot: spec.isDot,
  };
}

// Reusable standard Vietnamese calligraphic components (in ô ly units)
function ovalBody(leftCol = 2.85, rightCol = 4.45): RawStrokeSpec {
  const mid = (leftCol + rightCol) / 2;
  return {
    start: [rightCol - 0.08, 3.38],
    segs: [
      C(rightCol - 0.12, 3.05, mid + 0.35, 3.0, mid, 3.0),
      C(leftCol + 0.25, 3.0, leftCol, 3.45, leftCol, 4.02),
      C(leftCol, 4.62, leftCol + 0.28, 5.0, mid, 5.0),
      C(rightCol - 0.25, 5.0, rightCol, 4.58, rightCol, 3.98),
      C(rightCol, 3.68, rightCol - 0.02, 3.5, rightCol - 0.08, 3.38),
    ],
  };
}

function rightHookStroke(xCol = 4.45, topRow = 3.0): RawStrokeSpec {
  return {
    start: [xCol, topRow],
    segs: [
      L(xCol, 4.55),
      Q(xCol, 5.0, xCol + 0.36, 5.0),
      Q(xCol + 0.72, 5.0, xCol + 0.96, 4.05),
    ],
  };
}

function upperLoopStem(baseCol = 2.85): RawStrokeSpec {
  // Standard 5 ô ly nét khuyết trên (from row 4 up-right to row 0, curving over & straight down to row 5)
  return {
    start: [baseCol - 0.65, 4.0],
    segs: [
      C(baseCol + 0.05, 3.0, baseCol + 0.9, 1.45, baseCol + 0.9, 0.55),
      C(baseCol + 0.9, 0.12, baseCol + 0.62, 0.0, baseCol + 0.42, 0.0),
      C(baseCol + 0.14, 0.0, baseCol, 0.28, baseCol, 0.85),
      L(baseCol, 5.0),
    ],
  };
}

function lowerLoopDescender(xCol = 4.45): RawStrokeSpec {
  // Standard 3 ô ly nét khuyết dưới (row 3 -> row 8 -> cross baseline at row 5 -> row 4)
  return {
    start: [xCol, 3.0],
    segs: [
      L(xCol, 7.15),
      C(xCol, 7.75, xCol - 0.22, 8.0, xCol - 0.52, 8.0),
      C(xCol - 0.88, 8.0, xCol - 1.05, 7.65, xCol - 1.05, 7.15),
      C(xCol - 1.05, 6.4, xCol - 0.4, 5.5, xCol + 0.02, 5.0),
      Q(xCol + 0.42, 4.55, xCol + 0.82, 4.0),
    ],
  };
}

function doubleArchHook(startCol = 2.85): RawStrokeSpec {
  // Nét móc hai đầu (h, n, p)
  return {
    start: [startCol, 3.95],
    segs: [
      C(startCol + 0.08, 3.3, startCol + 0.42, 3.0, startCol + 0.8, 3.0),
      C(startCol + 1.15, 3.0, startCol + 1.38, 3.25, startCol + 1.38, 3.72),
      L(startCol + 1.38, 4.55),
      Q(startCol + 1.38, 5.0, startCol + 1.72, 5.0),
      Q(startCol + 2.05, 5.0, startCol + 2.32, 4.05),
    ],
  };
}

function hatCaret(centerCol: number, peakRow = 2.08): RawStrokeSpec {
  return {
    start: [centerCol - 0.55, peakRow + 0.55],
    segs: [L(centerCol, peakRow), L(centerCol + 0.55, peakRow + 0.55)],
  };
}

function breveArc(centerCol: number, bottomRow = 2.66): RawStrokeSpec {
  return {
    start: [centerCol - 0.52, bottomRow - 0.45],
    segs: [Q(centerCol, bottomRow + 0.12, centerCol + 0.52, bottomRow - 0.45)],
  };
}

function hornHook(col: number, row = 3.05): RawStrokeSpec {
  return {
    start: [col + 0.15, row - 0.2],
    segs: [C(col + 0.58, row - 0.1, col + 0.52, row + 0.48, col - 0.04, row + 0.45)],
  };
}

const RAW_GLYPH_SPECS: Record<string, RawStrokeSpec[]> = {
  // ===== 29 CHỮ CÁI VIẾT THƯỜNG CHUẨN TIỂU HỌC =====
  'l-a': [ovalBody(2.85, 4.45), rightHookStroke(4.45, 3.0)],
  'l-aw': [ovalBody(2.85, 4.45), rightHookStroke(4.45, 3.0), breveArc(3.65, 2.66)],
  'l-aa': [ovalBody(2.85, 4.45), rightHookStroke(4.45, 3.0), hatCaret(3.65, 2.08)],
  'l-b': [
    {
      // 1 continuous cursive stroke: 5 ô ly upper loop + round bottom + top-right knot
      start: [2.25, 4.0],
      segs: [
        C(2.95, 3.0, 3.85, 1.45, 3.85, 0.55),
        C(3.85, 0.12, 3.58, 0.0, 3.36, 0.0),
        C(3.08, 0.0, 2.92, 0.28, 2.92, 0.85),
        L(2.92, 4.25),
        C(2.92, 4.78, 3.28, 5.0, 3.78, 5.0),
        C(4.35, 5.0, 4.75, 4.55, 4.78, 3.75),
        C(4.8, 3.18, 4.56, 3.0, 4.32, 3.05),
        C(4.06, 3.12, 4.15, 3.55, 4.55, 3.48),
        Q(4.95, 3.42, 5.38, 3.18),
      ],
    },
  ],
  'l-c': [
    {
      start: [4.68, 3.35],
      segs: [
        C(4.48, 3.02, 4.12, 3.0, 3.85, 3.0),
        C(3.32, 3.0, 2.95, 3.45, 2.95, 4.02),
        C(2.95, 4.62, 3.35, 5.0, 3.95, 5.0),
        C(4.38, 5.0, 4.72, 4.72, 4.95, 4.25),
      ],
    },
  ],
  'l-d': [ovalBody(2.85, 4.45), rightHookStroke(4.45, 1.0)],
  'l-dd': [
    ovalBody(2.85, 4.45),
    rightHookStroke(4.45, 1.0),
    { start: [3.85, 1.78], segs: [L(5.05, 1.78)] },
  ],
  'l-e': [
    {
      // Authentic Vietnamese cursive tilted loop e
      start: [2.85, 4.82],
      segs: [
        C(3.55, 4.45, 4.55, 3.85, 4.55, 3.35),
        C(4.55, 3.08, 4.3, 3.0, 4.02, 3.0),
        C(3.52, 3.0, 3.15, 3.48, 3.15, 4.08),
        C(3.15, 4.68, 3.55, 5.0, 4.12, 5.0),
        C(4.52, 5.0, 4.85, 4.72, 5.1, 4.25),
      ],
    },
  ],
  'l-ee': [
    {
      start: [2.85, 4.82],
      segs: [
        C(3.55, 4.45, 4.55, 3.85, 4.55, 3.35),
        C(4.55, 3.08, 4.3, 3.0, 4.02, 3.0),
        C(3.52, 3.0, 3.15, 3.48, 3.15, 4.08),
        C(3.15, 4.68, 3.55, 5.0, 4.12, 5.0),
        C(4.52, 5.0, 4.85, 4.72, 5.1, 4.25),
      ],
    },
    hatCaret(3.98, 2.08),
  ],
  'l-g': [ovalBody(2.9, 4.45), lowerLoopDescender(4.45)],
  'l-h': [upperLoopStem(2.75), doubleArchHook(2.75)],
  'l-i': [
    {
      start: [3.15, 4.0],
      segs: [
        L(3.9, 3.0),
        L(3.9, 4.55),
        Q(3.9, 5.0, 4.28, 5.0),
        Q(4.65, 5.0, 4.95, 4.05),
      ],
    },
    {
      // Crisp dot above i (row 2.3)
      start: [3.9, 2.26],
      segs: [L(3.94, 2.32)],
      isDot: true,
    },
  ],
  'l-k': [
    upperLoopStem(2.65),
    {
      // Standard Vietnamese cursive k middle knot stroke
      start: [2.65, 3.95],
      segs: [
        C(2.75, 3.3, 3.18, 3.0, 3.62, 3.0),
        C(4.02, 3.0, 4.3, 3.22, 4.3, 3.52),
        C(4.3, 3.82, 3.92, 4.02, 3.42, 4.02),
        C(3.88, 3.98, 4.22, 4.22, 4.22, 4.6),
        Q(4.22, 5.0, 4.58, 5.0),
        Q(4.92, 5.0, 5.22, 4.08),
      ],
    },
  ],
  'l-l': [
    {
      // 5 ô ly upper loop + exit hook
      start: [2.6, 4.0],
      segs: [
        C(3.3, 3.0, 4.22, 1.45, 4.22, 0.55),
        C(4.22, 0.12, 3.94, 0.0, 3.72, 0.0),
        C(3.42, 0.0, 3.26, 0.28, 3.26, 0.85),
        L(3.26, 4.55),
        Q(3.26, 5.0, 3.68, 5.0),
        Q(4.12, 5.0, 4.52, 4.05),
      ],
    },
  ],
  'l-m': [
    {
      start: [1.65, 3.55],
      segs: [Q(1.9, 3.0, 2.25, 3.0), Q(2.58, 3.0, 2.58, 3.62), L(2.58, 5.0)],
    },
    {
      start: [2.58, 3.9],
      segs: [Q(2.85, 3.0, 3.28, 3.0), Q(3.7, 3.0, 3.7, 3.62), L(3.7, 5.0)],
    },
    doubleArchHook(3.7),
  ],
  'l-n': [
    {
      start: [2.35, 3.55],
      segs: [Q(2.65, 3.0, 3.05, 3.0), Q(3.42, 3.0, 3.42, 3.62), L(3.42, 5.0)],
    },
    doubleArchHook(3.42),
  ],
  'l-o': [ovalBody(3.15, 4.8)],
  'l-oo': [ovalBody(3.15, 4.8), hatCaret(3.98, 2.08)],
  'l-ow': [ovalBody(3.15, 4.8), hornHook(4.78, 3.02)],
  'l-p': [
    {
      start: [2.25, 4.0],
      segs: [L(3.0, 3.0), L(3.0, 7.0)],
    },
    doubleArchHook(3.0),
  ],
  'l-q': [
    ovalBody(2.85, 4.45),
    {
      start: [4.45, 3.0],
      segs: [L(4.45, 7.0)],
    },
  ],
  'l-r': [
    {
      // Standard Vietnamese cursive r (slightly above 2 ô ly with top-left knot)
      start: [2.65, 5.0],
      segs: [
        C(3.05, 4.2, 3.62, 3.25, 3.65, 2.85),
        C(3.66, 2.68, 3.32, 2.75, 3.35, 3.02),
        C(3.38, 3.22, 4.05, 3.22, 4.55, 3.05),
        C(4.48, 3.6, 4.42, 4.2, 4.42, 4.58),
        Q(4.42, 5.0, 4.78, 5.0),
        Q(5.12, 5.0, 5.42, 4.08),
      ],
    },
  ],
  'l-s': [
    {
      // Standard Vietnamese cursive s (tiny top loop + smooth belly)
      start: [2.85, 5.0],
      segs: [
        C(3.25, 4.2, 3.82, 3.25, 3.82, 2.85),
        C(3.82, 2.68, 3.48, 2.78, 3.56, 3.06),
        C(3.7, 3.42, 4.82, 3.62, 4.82, 4.28),
        C(4.82, 4.78, 4.4, 5.0, 3.92, 5.0),
        C(3.52, 5.0, 3.25, 4.78, 3.22, 4.48),
      ],
    },
  ],
  'l-t': [
    {
      // 3 ô ly tall stem with lead-in + exit hook
      start: [3.08, 4.0],
      segs: [
        L(3.92, 2.0),
        L(3.92, 4.55),
        Q(3.92, 5.0, 4.3, 5.0),
        Q(4.68, 5.0, 5.02, 4.05),
      ],
    },
    {
      start: [3.32, 3.0],
      segs: [L(4.62, 3.0)],
    },
  ],
  'l-u': [
    {
      start: [2.25, 4.0],
      segs: [
        L(3.0, 3.0),
        L(3.0, 4.48),
        C(3.0, 4.86, 3.3, 5.0, 3.68, 5.0),
        C(4.06, 5.0, 4.35, 4.55, 4.42, 3.72),
      ],
    },
    rightHookStroke(4.42, 3.0),
  ],
  'l-uw': [
    {
      start: [2.25, 4.0],
      segs: [
        L(3.0, 3.0),
        L(3.0, 4.48),
        C(3.0, 4.86, 3.3, 5.0, 3.68, 5.0),
        C(4.06, 5.0, 4.35, 4.55, 4.42, 3.72),
      ],
    },
    rightHookStroke(4.42, 3.0),
    hornHook(4.62, 2.95),
  ],
  'l-v': [
    {
      // Standard Vietnamese cursive v (arch + round bottom + top-right knot)
      start: [2.35, 3.55],
      segs: [
        C(2.58, 3.1, 2.85, 3.0, 3.1, 3.0),
        C(3.38, 3.0, 3.45, 3.32, 3.45, 4.32),
        C(3.45, 4.82, 3.72, 5.0, 4.08, 5.0),
        C(4.52, 5.0, 4.8, 4.42, 4.8, 3.45),
        C(4.8, 3.08, 4.52, 2.98, 4.36, 3.15),
        C(4.22, 3.32, 4.42, 3.55, 4.82, 3.45),
        Q(5.12, 3.38, 5.42, 3.18),
      ],
    },
  ],
  'l-x': [
    {
      // Standard Vietnamese cursive x: back-to-back left C-curve & right C-curve!
      start: [2.52, 3.35],
      segs: [
        C(2.78, 3.02, 3.12, 3.0, 3.35, 3.0),
        C(3.75, 3.0, 3.92, 3.48, 3.92, 4.0),
        C(3.92, 4.55, 3.72, 5.0, 3.28, 5.0),
        C(2.92, 5.0, 2.62, 4.82, 2.48, 4.52),
      ],
    },
    {
      start: [5.32, 3.35],
      segs: [
        C(5.08, 3.02, 4.74, 3.0, 4.5, 3.0),
        C(4.1, 3.0, 3.92, 3.48, 3.92, 4.0),
        C(3.92, 4.55, 4.12, 5.0, 4.55, 5.0),
        C(4.92, 5.0, 5.2, 4.82, 5.36, 4.52),
      ],
    },
  ],
  'l-y': [
    {
      start: [2.25, 4.0],
      segs: [
        L(3.0, 3.0),
        L(3.0, 4.48),
        C(3.0, 4.86, 3.3, 5.0, 3.68, 5.0),
        C(4.06, 5.0, 4.35, 4.55, 4.42, 3.72),
      ],
    },
    lowerLoopDescender(4.42),
  ],

  // ===== 10 CHỮ SỐ 0–9 CỠ NHỠ 4 Ô LY CHUẨN TIỂU HỌC =====
  'd-0': [
    {
      start: [4.85, 1.75],
      segs: [
        C(4.72, 1.15, 4.38, 1.0, 3.98, 1.0),
        C(3.38, 1.0, 2.98, 1.85, 2.98, 3.0),
        C(2.98, 4.15, 3.38, 5.0, 3.98, 5.0),
        C(4.58, 5.0, 4.98, 4.15, 4.98, 3.0),
        C(4.98, 2.38, 4.92, 2.0, 4.85, 1.75),
      ],
    },
  ],
  'd-1': [
    {
      start: [3.2, 2.1],
      segs: [L(4.28, 1.0), L(4.28, 5.0)],
    },
  ],
  'd-2': [
    {
      start: [3.05, 1.95],
      segs: [
        C(3.15, 1.25, 3.55, 1.0, 4.05, 1.0),
        C(4.62, 1.0, 4.98, 1.42, 4.98, 2.02),
        C(4.98, 2.75, 4.22, 3.65, 2.98, 5.0),
        Q(3.55, 4.82, 4.08, 4.98),
        Q(4.62, 5.12, 5.12, 4.92),
      ],
    },
  ],
  'd-3': [
    {
      start: [3.08, 1.65],
      segs: [
        C(3.25, 1.15, 3.65, 1.0, 4.05, 1.0),
        C(4.58, 1.0, 4.88, 1.38, 4.88, 1.92),
        C(4.88, 2.48, 4.45, 2.88, 3.78, 2.92),
        C(4.55, 2.96, 5.02, 3.38, 5.02, 4.02),
        C(5.02, 4.65, 4.55, 5.0, 3.98, 5.0),
        C(3.48, 5.0, 3.1, 4.75, 2.95, 4.35),
      ],
    },
  ],
  'd-4': [
    {
      start: [4.38, 1.0],
      segs: [L(2.85, 3.72), L(5.2, 3.72)],
    },
    {
      start: [4.38, 2.25],
      segs: [L(4.38, 5.0)],
    },
  ],
  'd-5': [
    {
      start: [3.32, 1.0],
      segs: [
        L(3.32, 2.8),
        C(3.62, 2.52, 4.05, 2.48, 4.42, 2.65),
        C(4.85, 2.85, 5.02, 3.35, 5.02, 3.88),
        C(5.02, 4.58, 4.55, 5.0, 3.95, 5.0),
        C(3.45, 5.0, 3.12, 4.72, 2.98, 4.35),
      ],
    },
    {
      start: [3.32, 1.0],
      segs: [L(4.92, 1.0)],
    },
  ],
  'd-6': [
    {
      start: [4.72, 1.35],
      segs: [
        C(4.45, 1.02, 4.08, 1.0, 3.78, 1.08),
        C(3.22, 1.25, 2.98, 2.25, 2.98, 3.45),
        C(2.98, 4.48, 3.42, 5.0, 4.05, 5.0),
        C(4.65, 5.0, 5.02, 4.52, 5.02, 3.92),
        C(5.02, 3.32, 4.62, 2.95, 4.05, 2.95),
        C(3.48, 2.95, 3.05, 3.32, 3.02, 3.85),
      ],
    },
  ],
  'd-7': [
    {
      start: [2.95, 1.0],
      segs: [L(5.02, 1.0), L(3.48, 5.0)],
    },
    {
      // Standard Vietnamese handwritten 7 with horizontal cross bar
      start: [3.42, 3.0],
      segs: [L(4.78, 3.0)],
    },
  ],
  'd-8': [
    {
      start: [4.0, 1.0],
      segs: [
        C(3.42, 1.0, 3.12, 1.4, 3.12, 1.88),
        C(3.12, 2.42, 3.55, 2.68, 4.0, 2.88),
        C(4.58, 3.14, 5.0, 3.45, 5.0, 4.05),
        C(5.0, 4.65, 4.55, 5.0, 4.0, 5.0),
        C(3.42, 5.0, 3.0, 4.62, 3.0, 4.05),
        C(3.0, 3.45, 3.45, 3.14, 4.0, 2.88),
        C(4.48, 2.66, 4.86, 2.38, 4.86, 1.88),
        C(4.86, 1.38, 4.52, 1.0, 4.0, 1.0),
      ],
    },
  ],
  'd-9': [
    {
      start: [4.88, 1.98],
      segs: [
        C(4.82, 1.32, 4.45, 1.0, 3.92, 1.0),
        C(3.35, 1.0, 2.98, 1.45, 2.98, 2.02),
        C(2.98, 2.6, 3.38, 2.98, 3.95, 2.98),
        C(4.48, 2.98, 4.85, 2.6, 4.88, 1.98),
        C(4.92, 3.05, 4.82, 4.18, 4.38, 4.72),
        C(4.08, 5.05, 3.55, 5.05, 3.18, 4.72),
      ],
    },
  ],
};

const compiledCache: Record<string, SampledStroke[]> = {};

export function getGlyphStrokes(glyphId: string): SampledStroke[] {
  if (!compiledCache[glyphId]) {
    const specs = RAW_GLYPH_SPECS[glyphId] || RAW_GLYPH_SPECS['l-a'];
    compiledCache[glyphId] = specs.map(compileStroke);
  }
  return compiledCache[glyphId];
}

/**
 * Generates directional chevron markers spaced along a sampled stroke.
 */
export function getStrokeChevrons(
  stroke: SampledStroke,
  spacingPx = 42
): { x: number; y: number; angleDeg: number }[] {
  if (stroke.isDot || stroke.points.length < 4) return [];
  const chevrons: { x: number; y: number; angleDeg: number }[] = [];
  let accum = spacingPx * 0.7;
  for (let i = 1; i < stroke.points.length - 2; i++) {
    const a = stroke.points[i - 1];
    const b = stroke.points[i];
    const segLen = Math.hypot(b.x - a.x, b.y - a.y);
    accum += segLen;
    if (accum >= spacingPx) {
      accum = 0;
      const next = stroke.points[Math.min(stroke.points.length - 1, i + 2)];
      const angleDeg = (Math.atan2(next.y - a.y, next.x - a.x) * 180) / Math.PI;
      chevrons.push({ x: b.x, y: b.y, angleDeg });
    }
  }
  return chevrons;
}

/**
 * Builds an SVG polyline path from waypoint 0..endIdx for clean progressive path-snapping.
 */
export function buildPartialPolylinePath(points: StrokePoint[], endIdx: number): string {
  const limit = Math.max(0, Math.min(points.length - 1, endIdx));
  if (limit === 0) {
    const p = points[0];
    return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${(p.x + 0.1).toFixed(1)} ${p.y.toFixed(1)}`;
  }
  const parts: string[] = [`M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`];
  for (let i = 1; i <= limit; i++) {
    parts.push(`L ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)}`);
  }
  return parts.join(' ');
}
