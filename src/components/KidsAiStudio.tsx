import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Eraser, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { AgeTrack } from '../types';
import { playClick, playCorrect, playFanfare, playPop, playWrong, speakText } from '../utils/sound';

interface KidsAiStudioProps {
  ageTrack: AgeTrack;
  isSpace: boolean;
  soundEnabled: boolean;
  onComplete: (correct: number, total: number, earned: number, label: string) => void;
}

type AiTab = 'noisy' | 'features' | 'draw';

// ==================== 1. FIND NOISY / WRONG TRAINING CARDS ====================
interface TrainingCard {
  id: string;
  emoji: string;
  itemName: string;
  givenLabel: string;
  isWrongLabel: boolean;
  correctLabel: string;
  explain: string;
}

interface NoisyRound {
  title: string;
  story: string;
  cards: TrainingCard[];
}

const NOISY_ROUNDS: NoisyRound[] = [
  {
    title: 'Vòng 1: Quầy Hoa Quả & Rau Củ của Robot Bíp',
    story: 'Robot Bíp học từ 6 thẻ bài nhưng có 2 thẻ bị dán NHẦM NHÃN! Con hãy bấm vào đúng 2 thẻ sai để sửa dữ liệu cho Bíp nhé!',
    cards: [
      { id: 'c1', emoji: '🍎', itemName: 'Quả táo', givenLabel: 'Trái cây', isWrongLabel: false, correctLabel: 'Trái cây', explain: 'Táo là trái cây — thẻ đúng!' },
      { id: 'c2', emoji: '🥕', itemName: 'Củ cà rốt', givenLabel: 'Trái cây', isWrongLabel: true, correctLabel: 'Rau củ', explain: 'Cà rốt là Rau củ, không phải Trái cây!' },
      { id: 'c3', emoji: '🍌', itemName: 'Quả chuối', givenLabel: 'Trái cây', isWrongLabel: false, correctLabel: 'Trái cây', explain: 'Chuối là trái cây — thẻ đúng!' },
      { id: 'c4', emoji: '🥦', itemName: 'Bông cải xanh', givenLabel: 'Rau củ', isWrongLabel: false, correctLabel: 'Rau củ', explain: 'Bông cải xanh là rau củ — thẻ đúng!' },
      { id: 'c5', emoji: '🍉', itemName: 'Dưa hấu', givenLabel: 'Rau củ', isWrongLabel: true, correctLabel: 'Trái cây', explain: 'Dưa hấu ngọt mát là Trái cây, không phải Rau củ!' },
      { id: 'c6', emoji: '🥬', itemName: 'Rau cải', givenLabel: 'Rau củ', isWrongLabel: false, correctLabel: 'Rau củ', explain: 'Rau cải là rau củ — thẻ đúng!' },
    ],
  },
  {
    title: 'Vòng 2: Phân Loại Loài Biết Bay & Sống Dưới Nước',
    story: 'Ôi không! Bíp lại nhận nhầm 2 thẻ động vật rồi! Tìm đúng 2 thẻ dán sai nhãn để AI hết nhầm lẫn nào!',
    cards: [
      { id: 'd1', emoji: '🦅', itemName: 'Chim đại bàng', givenLabel: 'Biết bay', isWrongLabel: false, correctLabel: 'Biết bay', explain: 'Đại bàng biết bay — thẻ đúng!' },
      { id: 'd2', emoji: '🐟', itemName: 'Cá vàng', givenLabel: 'Biết bay', isWrongLabel: true, correctLabel: 'Sống dưới nước', explain: 'Cá vàng bơi dưới nước, không biết bay!' },
      { id: 'd3', emoji: '🦋', itemName: 'Con bướm', givenLabel: 'Biết bay', isWrongLabel: false, correctLabel: 'Biết bay', explain: 'Bướm có cánh biết bay — thẻ đúng!' },
      { id: 'd4', emoji: '🐙', itemName: 'Bạch tuộc', givenLabel: 'Sống dưới nước', isWrongLabel: false, correctLabel: 'Sống dưới nước', explain: 'Bạch tuộc sống dưới biển — thẻ đúng!' },
      { id: 'd5', emoji: '🐝', itemName: 'Con ong', givenLabel: 'Sống dưới nước', isWrongLabel: true, correctLabel: 'Biết bay', explain: 'Ong bay đi hút mật hoa, không sống dưới nước!' },
      { id: 'd6', emoji: '🐋', itemName: 'Cá voi', givenLabel: 'Sống dưới nước', isWrongLabel: false, correctLabel: 'Sống dưới nước', explain: 'Cá voi sống dưới đại dương — thẻ đúng!' },
    ],
  },
  {
    title: 'Vòng 3: Thẻ Hình Học & Dữ Liệu Thông Minh',
    story: 'Bíp đang học nhận biết "Hình có góc nhọn/vuông" và "Hình tròn lăn được". Tìm đúng 2 thẻ bị dán sai nhãn!',
    cards: [
      { id: 'g1', emoji: '⚽', itemName: 'Quả bóng tròn', givenLabel: 'Hình tròn', isWrongLabel: false, correctLabel: 'Hình tròn', explain: 'Quả bóng hình tròn — thẻ đúng!' },
      { id: 'g2', emoji: '🔺', itemName: 'Hình tam giác', givenLabel: 'Hình tròn', isWrongLabel: true, correctLabel: 'Hình có góc', explain: 'Tam giác có 3 cạnh và 3 góc, không phải hình tròn!' },
      { id: 'g3', emoji: '🟦', itemName: 'Hình vuông', givenLabel: 'Hình có góc', isWrongLabel: false, correctLabel: 'Hình có góc', explain: 'Hình vuông có 4 góc vuông — thẻ đúng!' },
      { id: 'g4', emoji: '🪙', itemName: 'Đồng xu', givenLabel: 'Hình tròn', isWrongLabel: false, correctLabel: 'Hình tròn', explain: 'Đồng xu hình tròn — thẻ đúng!' },
      { id: 'g5', emoji: '🛞', itemName: 'Bánh xe', givenLabel: 'Hình có góc', isWrongLabel: true, correctLabel: 'Hình tròn', explain: 'Bánh xe hình tròn để lăn bon bon, không có góc!' },
      { id: 'g6', emoji: '📦', itemName: 'Hộp vuông', givenLabel: 'Hình có góc', isWrongLabel: false, correctLabel: 'Hình có góc', explain: 'Chiếc hộp có các góc vuông — thẻ đúng!' },
    ],
  },
];

// ==================== 2. FEATURE EXTRACTION ====================
interface FeatureRound {
  title: string;
  goal: string;
  features: { id: string; label: string; useful: boolean; why: string }[];
  testSamples: { emoji: string; name: string; result: string }[];
}

const FEATURE_ROUNDS: FeatureRound[] = [
  {
    title: 'Bài 1: Dạy Bíp phân biệt "Chim" và "Thú 4 chân"',
    goal: 'Chọn đúng 2 ĐẶC ĐIỂM QUAN TRỌNG nhất để AI phân biệt Chim (🐦, 🦉) với Thú (🐶, 🐱):',
    features: [
      { id: 'wings', label: '🪶 Có cánh và mỏ', useful: true, why: 'Chuẩn! Loài chim có cánh và mỏ, thú 4 chân thì không.' },
      { id: 'legs', label: '🐾 Số chân (2 chân hay 4 chân)', useful: true, why: 'Chính xác! Chim có 2 chân, còn chó/mèo có 4 chân.' },
      { id: 'cute', label: '💖 Có dễ thương không', useful: false, why: 'Cả chim lẫn chó mèo đều dễ thương — AI không phân biệt được!' },
      { id: 'name', label: '🔤 Tên có chữ cái A không', useful: false, why: 'Chữ cái trong tên không giúp AI nhìn hình nhận ra con vật!' },
    ],
    testSamples: [
      { emoji: '🦉', name: 'Cú mèo', result: '2 chân + Có cánh → CHIM ✅' },
      { emoji: '🐶', name: 'Cún con', result: '4 chân + Không cánh → THÚ 4 CHÂN ✅' },
      { emoji: '🦜', name: 'Vẹt xanh', result: '2 chân + Có cánh → CHIM ✅' },
    ],
  },
  {
    title: 'Bài 2: Dạy Bíp phân biệt "Xe đạp" và "Ô tô"',
    goal: 'Chọn đúng 2 ĐẶC ĐIỂM QUAN TRỌNG nhất để AI nhận diện chính xác trên đường phố:',
    features: [
      { id: 'wheels', label: '🛞 Số bánh xe (2 bánh hay 4 bánh)', useful: true, why: 'Chuẩn! Xe đạp có 2 bánh, ô tô có 4 bánh.' },
      { id: 'body', label: '🚗 Có mui kín và vô-lăng hay bàn đạp', useful: true, why: 'Chính xác! Đặc điểm hình dáng giúp camera AI nhận diện cực chuẩn.' },
      { id: 'color', label: '🎨 Màu sơn của xe', useful: false, why: 'Xe đạp hay ô tô đều có thể sơn màu đỏ hoặc xanh nên dễ nhầm!' },
      { id: 'owner', label: '🙂 Tên của người lái xe', useful: false, why: 'Camera AI nhìn ảnh xe chứ không biết tên chủ xe đâu nhé!' },
    ],
    testSamples: [
      { emoji: '🚲', name: 'Xe đạp thể thao', result: '2 bánh + Bàn đạp → XE ĐẠP ✅' },
      { emoji: '🚙', name: 'Ô tô gia đình', result: '4 bánh + Mui kín → Ô TÔ ✅' },
      { emoji: '🚕', name: 'Xe taxi vàng', result: '4 bánh + Mui kín → Ô TÔ ✅' },
    ],
  },
];

// ==================== 3. DRAW & AI GUESS ====================
interface DrawPrompt {
  id: 'circle' | 'triangle' | 'square' | 'line' | 'cross';
  label: string;
  emoji: string;
  tip: string;
}

const DRAW_PROMPTS: DrawPrompt[] = [
  { id: 'circle', label: 'Hình tròn (Mặt trời / Quả bóng)', emoji: '⭕', tip: 'Vẽ 1 vòng tròn khép kín thật đều tay nhé!' },
  { id: 'triangle', label: 'Hình tam giác (Mái nhà)', emoji: '🔺', tip: 'Vẽ 3 cạnh nhọn tạo thành hình mái nhà!' },
  { id: 'square', label: 'Hình vuông (Ô cửa sổ)', emoji: '🟦', tip: 'Vẽ 4 cạnh bằng nhau với 4 góc vuông!' },
  { id: 'line', label: 'Đường thẳng ngang (Cầu trượt)', emoji: '➖', tip: 'Kéo 1 nét thẳng ngang từ trái sang phải!' },
  { id: 'cross', label: 'Dấu nhân / Chữ X', emoji: '❌', tip: 'Vẽ 2 nét chéo cắt nhau ở giữa nhé!' },
];

interface Point {
  x: number;
  y: number;
}

function classifyDrawing(strokes: Point[][]): { id: DrawPrompt['id']; label: string; score: number }[] {
  const allPts = strokes.flat();
  if (allPts.length < 6) {
    return [{ id: 'line', label: 'Nét vẽ quá ngắn — con vẽ to hơn chút nhé!', score: 30 }];
  }

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of allPts) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const w = Math.max(1, maxX - minX);
  const h = Math.max(1, maxY - minY);
  const aspect = Math.max(w / h, h / w);

  // Measure path length & start-end closure on first/combined stroke
  let totalLen = 0;
  for (const st of strokes) {
    for (let i = 1; i < st.length; i++) {
      totalLen += Math.hypot(st[i].x - st[i - 1].x, st[i].y - st[i - 1].y);
    }
  }
  const diag = Math.hypot(w, h);
  const firstPt = strokes[0][0];
  const lastStroke = strokes[strokes.length - 1];
  const lastPt = lastStroke[lastStroke.length - 1];
  const closeDist = Math.hypot(firstPt.x - lastPt.x, firstPt.y - lastPt.y);
  const isClosed = closeDist < diag * 0.42;

  // Radial variance from center (low variance => circle!)
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const radii = allPts.map((p) => Math.hypot(p.x - cx, p.y - cy));
  const avgR = radii.reduce((a, b) => a + b, 0) / radii.length;
  const radStd = Math.sqrt(
    radii.reduce((acc, r) => acc + (r - avgR) * (r - avgR), 0) / radii.length
  );
  const radCv = avgR > 0 ? radStd / avgR : 1;

  // Top vs bottom width (triangles are narrower at top than bottom!)
  const topPts = allPts.filter((p) => p.y < minY + h * 0.35);
  const botPts = allPts.filter((p) => p.y > minY + h * 0.65);
  const topSpread =
    topPts.length > 1
      ? Math.max(...topPts.map((p) => p.x)) - Math.min(...topPts.map((p) => p.x))
      : 0;
  const botSpread =
    botPts.length > 1
      ? Math.max(...botPts.map((p) => p.x)) - Math.min(...botPts.map((p) => p.x))
      : 0;
  const triangleTaper = botSpread > 10 ? topSpread / botSpread : 1;

  // Score each shape
  const scores: Record<DrawPrompt['id'], number> = {
    line: 10,
    cross: 10,
    circle: 15,
    triangle: 15,
    square: 15,
  };

  if (strokes.length === 1 && aspect >= 2.6 && !isClosed) {
    scores.line = 94;
  } else if (strokes.length === 2 && !isClosed && aspect < 2.2) {
    scores.cross = 93;
  } else {
    // Closed or polygon-like
    if (radCv < 0.21 && aspect < 1.55) {
      scores.circle = 93;
      scores.square = 42;
      scores.triangle = 26;
    } else if (triangleTaper < 0.68) {
      scores.triangle = 91;
      scores.square = 44;
      scores.circle = 30;
    } else if (isClosed || totalLen > diag * 2.4) {
      scores.square = 90;
      scores.circle = 52;
      scores.triangle = 38;
    } else if (strokes.length >= 2) {
      scores.cross = 84;
      scores.triangle = 46;
    } else {
      scores.line = 80;
    }
  }

  return DRAW_PROMPTS.map((p) => ({
    id: p.id,
    label: `${p.emoji} ${p.label}`,
    score: scores[p.id],
  })).sort((a, b) => b.score - a.score);
}

export const KidsAiStudio: React.FC<KidsAiStudioProps> = ({
  ageTrack,
  isSpace,
  soundEnabled,
  onComplete,
}) => {
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const [aiTab, setAiTab] = useState<AiTab>('noisy');

  // 1. Noisy cards state
  const [noisyRoundIdx, setNoisyRoundIdx] = useState(0);
  const [fixedIds, setFixedIds] = useState<string[]>([]);
  const [noisyFeedback, setNoisyFeedback] = useState('');
  const [noisyFinished, setNoisyFinished] = useState(false);

  const curNoisy = NOISY_ROUNDS[noisyRoundIdx];
  const wrongTotal = curNoisy.cards.filter((c) => c.isWrongLabel).length;
  const accuracyPct = Math.round(
    ((curNoisy.cards.length - wrongTotal + fixedIds.length) / curNoisy.cards.length) * 100
  );

  const handleTapCard = (card: TrainingCard) => {
    if (fixedIds.includes(card.id) || noisyFinished) return;
    if (card.isWrongLabel) {
      playCorrect(soundEnabled);
      const next = [...fixedIds, card.id];
      setFixedIds(next);
      setNoisyFeedback(`✅ Đúng rồi! Đã sửa "${card.itemName}" thành nhãn chuẩn "${card.correctLabel}"! (${card.explain})`);
      speakText(card.explain, 'vi-VN', soundEnabled);
      if (next.length >= wrongTotal) {
        if (noisyRoundIdx + 1 >= NOISY_ROUNDS.length) {
          playFanfare(soundEnabled);
          setNoisyFinished(true);
          onComplete(3, 3, 18, 'AI Nhí — Tìm Thẻ Dạy Sai');
        }
      }
    } else {
      playWrong(soundEnabled);
      setNoisyFeedback(`💡 Thẻ "${card.itemName}" đang dán ĐÚNG rồi (${card.givenLabel}) — tìm thẻ bị dán nhầm nhé!`);
    }
  };

  // 2. Feature extraction state
  const [featRoundIdx, setFeatRoundIdx] = useState(0);
  const [pickedFeats, setPickedFeats] = useState<string[]>([]);
  const [featTested, setFeatTested] = useState(false);
  const [featMsg, setFeatMsg] = useState('');
  const curFeat = FEATURE_ROUNDS[featRoundIdx];

  const toggleFeat = (id: string) => {
    if (featTested) return;
    playClick(soundEnabled);
    setFeatMsg('');
    setPickedFeats((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 2 ? [...prev, id] : prev
    );
  };

  const runFeatureTest = () => {
    if (pickedFeats.length < 2) {
      setFeatMsg('👉 Con hãy chọn đủ 2 đặc điểm rồi bấm Huấn Luyện Robot Bíp nhé!');
      return;
    }
    const allUseful = pickedFeats.every(
      (id) => curFeat.features.find((f) => f.id === id)?.useful
    );
    if (allUseful) {
      playFanfare(soundEnabled);
      setFeatTested(true);
      setFeatMsg('🎉 Tuyệt đỉnh! Dữ liệu đặc trưng chuẩn 100% — Robot Bíp phân loại chính xác cả 3 mẫu mới!');
      onComplete(1, 1, 12, 'AI Nhí — Dạy Robot Phân Loại');
    } else {
      playWrong(soundEnabled);
      const bad = pickedFeats
        .map((id) => curFeat.features.find((f) => f.id === id))
        .find((f) => f && !f.useful);
      setFeatMsg(`⚠️ Robot Bíp vẫn bị nhầm! ${bad?.why || 'Hãy chọn đặc điểm hình dáng/cấu tạo đặc trưng nhé!'}`);
    }
  };

  // 3. Draw & AI Guess state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef<Point[][]>([]);
  const [drawIdx, setDrawIdx] = useState(0);
  const [predictions, setPredictions] = useState<{ id: DrawPrompt['id']; label: string; score: number }[] | null>(null);
  const [drawWins, setDrawWins] = useState(0);
  const curPrompt = DRAW_PROMPTS[drawIdx];

  const clearCanvas = () => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    strokesRef.current = [];
    setPredictions(null);
  };

  useEffect(() => {
    clearCanvas();
  }, [drawIdx, aiTab]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
      y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getCanvasPoint(e);
    strokesRef.current.push([pt]);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.strokeStyle = isSpace ? '#38bdf8' : '#ec4899';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const pt = getCanvasPoint(e);
    const curStroke = strokesRef.current[strokesRef.current.length - 1];
    if (curStroke) curStroke.push(pt);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    }
  };

  const onPointerUp = () => {
    drawingRef.current = false;
  };

  const handleAiGuess = () => {
    if (strokesRef.current.length === 0) {
      playPop(soundEnabled);
      return;
    }
    const preds = classifyDrawing(strokesRef.current);
    setPredictions(preds.slice(0, 3));
    const top = preds[0];
    if (top && top.id === curPrompt.id) {
      playFanfare(soundEnabled);
      setDrawWins((w) => w + 1);
      speakText(`Ôi tuyệt vời! A I Bíp đoán đúng ngay hình ${curPrompt.label}!`, 'vi-VN', soundEnabled);
      onComplete(1, 1, 10, `Bé Vẽ AI Đoán — ${curPrompt.label}`);
    } else {
      playPop(soundEnabled);
      speakText(`A I Bíp đoán là ${top?.label || 'hình lạ'}. Con thử vẽ lại rõ nét hơn nhé!`, 'vi-VN', soundEnabled);
    }
  };

  return (
    <div className="hz-ai-wrap">
      <div className="hz-lab-pills">
        <button
          id="btn-ai-noisy"
          type="button"
          className={`pill-tab ${aiTab === 'noisy' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setAiTab('noisy');
          }}
        >
          🕵️ 1. Tìm Thẻ Dạy Sai (Dữ Liệu Nhiễu)
        </button>
        <button
          id="btn-ai-features"
          type="button"
          className={`pill-tab ${aiTab === 'features' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setAiTab('features');
          }}
        >
          🏷️ 2. Dạy Robot Phân Loại
        </button>
        <button
          id="btn-ai-draw"
          type="button"
          className={`pill-tab ${aiTab === 'draw' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setAiTab('draw');
          }}
        >
          🎨 3. Bé Vẽ — AI Đoán Hình
        </button>
      </div>

      {/* 1. FIND WRONG TRAINING CARDS */}
      {aiTab === 'noisy' && (
        <div className="hz-lab-card">
          {noisyFinished ? (
            <div className="hz-lab-complete">
              <div style={{ fontSize: '3.2rem' }}>🤖🏆</div>
              <h3>Hoàn thành Khóa Làm Sạch Dữ Liệu AI!</h3>
              <p>
                Con đã hiểu bí mật quan trọng nhất của Trí Tuệ Nhân Tạo: <strong>"Dữ liệu sạch → AI mới thông minh!"</strong> (+18 {currencyEmoji})
              </p>
              <button
                type="button"
                className="btn-primary-sm"
                onClick={() => {
                  setNoisyRoundIdx(0);
                  setFixedIds([]);
                  setNoisyFeedback('');
                  setNoisyFinished(false);
                }}
              >
                <RotateCcw size={16} /> Chơi lại từ Vòng 1
              </button>
            </div>
          ) : (
            <>
              <div className="hz-lab-head">
                <div>
                  <h3>🤖 {curNoisy.title}</h3>
                  <p>{curNoisy.story}</p>
                </div>
                <div className="hz-ai-meter">
                  <small>Độ thông minh của AI Bíp:</small>
                  <strong>{accuracyPct}%</strong>
                </div>
              </div>

              <div className="hz-noisy-grid">
                {curNoisy.cards.map((card) => {
                  const isFixed = fixedIds.includes(card.id);
                  return (
                    <button
                      key={card.id}
                      id={`ai-card-${card.id}`}
                      type="button"
                      className={`hz-train-card ${isFixed ? 'fixed' : ''}`}
                      onClick={() => handleTapCard(card)}
                    >
                      <span className="hz-train-emoji">{card.emoji}</span>
                      <strong>{card.itemName}</strong>
                      <span className={`hz-train-tag ${isFixed ? 'clean' : ''}`}>
                        {isFixed ? `✅ Đã sửa: ${card.correctLabel}` : `🏷️ Nhãn: ${card.givenLabel}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              {noisyFeedback && <div className="hz-inline-msg" style={{ marginTop: 12 }}>{noisyFeedback}</div>}

              {fixedIds.length >= wrongTotal && noisyRoundIdx + 1 < NOISY_ROUNDS.length && (
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
                  <button
                    id="btn-ai-next-round"
                    type="button"
                    className="btn-primary-sm"
                    onClick={() => {
                      playClick(soundEnabled);
                      setNoisyRoundIdx((r) => r + 1);
                      setFixedIds([]);
                      setNoisyFeedback('');
                    }}
                  >
                    Sang Vòng {noisyRoundIdx + 2} →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* 2. FEATURE EXTRACTION */}
      {aiTab === 'features' && (
        <div className="hz-lab-card">
          <div className="hz-lab-head">
            <div>
              <h3>🏷️ {curFeat.title}</h3>
              <p>{curFeat.goal}</p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {FEATURE_ROUNDS.map((fr, idx) => (
                <button
                  key={fr.title}
                  type="button"
                  className={`mini-chip-btn ${featRoundIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setFeatRoundIdx(idx);
                    setPickedFeats([]);
                    setFeatTested(false);
                    setFeatMsg('');
                  }}
                >
                  Bài {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="hz-feat-grid">
            {curFeat.features.map((f) => {
              const active = pickedFeats.includes(f.id);
              return (
                <button
                  key={f.id}
                  id={`ai-feat-${f.id}`}
                  type="button"
                  className={`hz-feat-btn ${active ? 'active' : ''}`}
                  onClick={() => toggleFeat(f.id)}
                >
                  <span>{active ? '☑️' : '⬜'}</span>
                  <strong>{f.label}</strong>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
            <button id="btn-ai-train-test" type="button" className="btn-primary-sm" onClick={runFeatureTest}>
              <Sparkles size={16} /> 🤖 Huấn Luyện &amp; Kiểm Tra Robot Bíp!
            </button>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => speakText(curFeat.goal, 'vi-VN', true)}
            >
              <Volume2 size={15} /> Đọc nhiệm vụ
            </button>
          </div>

          {featMsg && <div className="hz-inline-msg" style={{ marginTop: 12 }}>{featMsg}</div>}

          {featTested && (
            <div className="hz-test-samples">
              <h4>🧪 Kết quả Robot Bíp tự phân loại mẫu mới:</h4>
              <div className="hz-samples-row">
                {curFeat.testSamples.map((s) => (
                  <div key={s.name} className="hz-sample-pill">
                    <span style={{ fontSize: '1.8rem' }}>{s.emoji}</span>
                    <strong>{s.name}</strong>
                    <small>{s.result}</small>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. BE VE - AI DOAN HINH */}
      {aiTab === 'draw' && (
        <div className="hz-lab-card">
          <div className="hz-lab-head">
            <div>
              <h3>🎨 Bé Vẽ — AI Bíp Đoán Hình ({ageTrack === 'age6' ? '5 tuổi' : 'Lớp 3'})</h3>
              <p>
                🎯 Thử thách: Con hãy vẽ <strong>{curPrompt.emoji} {curPrompt.label}</strong> rồi bấm nút cho AI Bíp đoán nhé! ({curPrompt.tip})
              </p>
            </div>
            <span className="hz-badge">Đã khiến AI đoán đúng: {drawWins} hình</span>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
            {DRAW_PROMPTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`mini-chip-btn ${drawIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playClick(soundEnabled);
                  setDrawIdx(idx);
                }}
              >
                {p.emoji} {p.label.split(' ')[0]} {p.label.split(' ')[1]}
              </button>
            ))}
          </div>

          <div className="hz-draw-layout">
            <div className="hz-canvas-box">
              <canvas
                ref={canvasRef}
                id="ai-draw-canvas"
                width={360}
                height={260}
                className="hz-draw-canvas"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerLeave={onPointerUp}
              />
              <div style={{ display: 'flex', gap: 8, marginTop: 10, justifyContent: 'center' }}>
                <button type="button" className="btn-secondary-sm" onClick={clearCanvas}>
                  <Eraser size={15} /> Xóa vẽ lại
                </button>
                <button id="btn-ai-guess-draw" type="button" className="btn-primary-sm" onClick={handleAiGuess}>
                  🤖 Cho AI Bíp Đoán Hình!
                </button>
              </div>
            </div>

            <div className="hz-draw-result">
              <h4>🤖 Bảng Suy Nghĩ Của AI Bíp</h4>
              {!predictions ? (
                <p style={{ opacity: 0.85 }}>
                  Con hãy dùng chuột hoặc ngón tay vẽ <strong>{curPrompt.emoji} {curPrompt.label}</strong> lên bảng trắng bên trái, rồi bấm <strong>"Cho AI Bíp Đoán Hình!"</strong> nhé!
                </p>
              ) : (
                <div className="hz-pred-bars">
                  {predictions.map((pr, i) => (
                    <div key={pr.id + i} className={`hz-pred-row ${i === 0 && pr.id === curPrompt.id ? 'winner' : ''}`}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong>{pr.label}</strong>
                        <span>{pr.score}%</span>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${pr.score}%` }} />
                      </div>
                    </div>
                  ))}
                  {predictions[0]?.id === curPrompt.id && (
                    <div className="hz-inline-msg" style={{ marginTop: 8 }}>
                      <CheckCircle2 size={16} /> Chuẩn quá! AI Bíp nhận ra ngay {curPrompt.emoji} (+10 {currencyEmoji})!
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
