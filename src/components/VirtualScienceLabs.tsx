import React, { useEffect, useState } from 'react';
import { CheckCircle2, Play, Pause, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { AgeTrack } from '../types';
import { playClick, playCorrect, playFanfare, playPop, playWrong, speakText } from '../utils/sound';

interface VirtualScienceLabsProps {
  ageTrack: AgeTrack;
  isSpace: boolean;
  soundEnabled: boolean;
  onAwardLearning: (correct: number, total: number, earned: number, label: string) => void;
}

type LabId = 'buoyancy' | 'magnet' | 'circuit' | 'fraction' | 'daynight' | 'matter';

interface BuoyancyItem {
  id: string;
  name: string;
  emoji: string;
  floats: boolean;
  reason: string;
}

const BUOYANCY_ITEMS: BuoyancyItem[] = [
  { id: 'wood', name: 'Khối gỗ', emoji: '🪵', floats: true, reason: 'Gỗ nhẹ hơn nước nên khối gỗ nổi bồng bềnh trên mặt nước!' },
  { id: 'stone', name: 'Viên đá', emoji: '🪨', floats: false, reason: 'Đá đặc và nặng hơn nước nên chìm ngay xuống đáy bể!' },
  { id: 'duck', name: 'Vịt cao su', emoji: '🦆', floats: true, reason: 'Bên trong vịt cao su chứa đầy không khí nhẹ nên nổi trên mặt nước!' },
  { id: 'key', name: 'Chìa khóa sắt', emoji: '🔑', floats: false, reason: 'Kim loại sắt nặng và đặc hơn nước nên chìa khóa chìm xuống đáy!' },
  { id: 'boat', name: 'Thuyền giấy', emoji: '⛵', floats: true, reason: 'Thuyền có lòng rộng giữ không khí giúp nước đẩy thuyền nổi lên!' },
  { id: 'apple', name: 'Quả táo', emoji: '🍎', floats: true, reason: 'Bên trong quả táo có nhiều túi khí nhỏ nên quả táo nổi trên nước!' },
  { id: 'nail', name: 'Đinh sắt', emoji: '🔩', floats: false, reason: 'Đinh sắt đặc và nặng hơn nước nên chìm nghỉm xuống đáy bể!' },
  { id: 'ball', name: 'Bóng bãi biển', emoji: '🏐', floats: true, reason: 'Quả bóng chứa toàn không khí nên nổi rất cao trên mặt nước!' },
];

interface MagnetItem {
  id: string;
  name: string;
  emoji: string;
  attracted: boolean;
  reason: string;
}

const MAGNET_ITEMS: MagnetItem[] = [
  { id: 'nail', name: 'Đinh sắt', emoji: '🔩', attracted: true, reason: 'Đinh làm bằng sắt nên bị nam châm hút chặt ngay lập tức!' },
  { id: 'clip', name: 'Kẹp giấy thép', emoji: '📎', attracted: true, reason: 'Kẹp giấy làm bằng thép (chứa sắt) nên nam châm hút dính luôn!' },
  { id: 'pencil', name: 'Bút chì gỗ', emoji: '✏️', attracted: false, reason: 'Gỗ và than chì không có từ tính nên nam châm không hút được!' },
  { id: 'scissors', name: 'Cái kéo thép', emoji: '✂️', attracted: true, reason: 'Lưỡi kéo bằng thép có sắt bên trong nên bị nam châm hút!' },
  { id: 'spoon-plastic', name: 'Cốc nhựa', emoji: '🥤', attracted: false, reason: 'Nhựa không phải kim loại từ tính nên nam châm không hút!' },
  { id: 'key-steel', name: 'Chìa khóa sắt', emoji: '🗝️', attracted: true, reason: 'Chìa khóa sắt là kim loại có từ tính nên bị nam châm hút ngay!' },
  { id: 'eraser', name: 'Cục tẩy cao su', emoji: '🧼', attracted: false, reason: 'Cao su không bị nam châm hút đâu con nhé!' },
  { id: 'marble', name: 'Bi thủy tinh', emoji: '🔮', attracted: false, reason: 'Thủy tinh không có sắt nên nam châm không thể hút được!' },
];

interface CircuitMaterial {
  id: string;
  name: string;
  emoji: string;
  conductive: boolean;
  reason: string;
}

const CIRCUIT_MATERIALS: CircuitMaterial[] = [
  { id: 'copper', name: 'Dây đồng', emoji: '🟠', conductive: true, reason: 'Đồng dẫn điện cực tốt — mạch kín nên bóng đèn bật sáng rực rỡ!' },
  { id: 'plastic', name: 'Thước nhựa', emoji: '📏', conductive: false, reason: 'Nhựa là chất cách điện — dòng điện bị chặn lại nên bóng đèn không sáng!' },
  { id: 'spoon', name: 'Thìa kim loại', emoji: '🥄', conductive: true, reason: 'Kim loại dẫn điện tốt nên dòng điện chạy qua làm sáng bóng đèn!' },
  { id: 'wood', name: 'Que gỗ khô', emoji: '🪵', conductive: false, reason: 'Gỗ khô không dẫn điện — bóng đèn vẫn tắt!' },
  { id: 'foil', name: 'Giấy bạc nhôm', emoji: '🥈', conductive: true, reason: 'Nhôm là kim loại dẫn điện — mạch kín nên bóng đèn sáng trưng!' },
  { id: 'rubber', name: 'Dây chun cao su', emoji: '➰', conductive: false, reason: 'Cao su cách điện rất tốt — dùng để bọc dây điện cho an toàn!' },
];

interface FractionQuest {
  label: string;
  denom: number;
  num: number;
  hint: string;
}

const FRACTION_QUESTS_AGE5: FractionQuest[] = [
  { label: '1/2 (một nửa cái bánh)', denom: 2, num: 1, hint: 'Cắt bánh làm 2 phần bằng nhau rồi chọn 1 miếng!' },
  { label: '1/4 (một phần tư cái bánh)', denom: 4, num: 1, hint: 'Cắt bánh làm 4 phần bằng nhau rồi chọn 1 miếng!' },
  { label: '2/4 (hai phần tư — bằng một nửa!)', denom: 4, num: 2, hint: 'Cắt bánh làm 4 phần rồi chọn 2 miếng nhé!' },
  { label: '3/4 (ba phần tư cái bánh)', denom: 4, num: 3, hint: 'Cắt bánh làm 4 phần rồi chọn 3 miếng nhé!' },
];

const FRACTION_QUESTS_GRADE3: FractionQuest[] = [
  { label: '1/3 (một phần ba)', denom: 3, num: 1, hint: 'Cắt bánh thành 3 phần bằng nhau và chọn 1 miếng!' },
  { label: '3/4 (ba phần tư)', denom: 4, num: 3, hint: 'Cắt bánh thành 4 phần bằng nhau và chọn 3 miếng!' },
  { label: '5/8 (năm phần tám)', denom: 8, num: 5, hint: 'Cắt bánh thành 8 phần bằng nhau và chọn 5 miếng!' },
  { label: '4/6 (bốn phần sáu)', denom: 6, num: 4, hint: 'Cắt bánh thành 6 phần bằng nhau và chọn 4 miếng!' },
  { label: '2/3 (hai phần ba)', denom: 3, num: 2, hint: 'Cắt bánh thành 3 phần bằng nhau và chọn 2 miếng!' },
];

const DAYNIGHT_CITIES = [
  { name: 'Việt Nam', flag: '🇻🇳', offset: 7 },
  { name: 'Nhật Bản', flag: '🇯🇵', offset: 9 },
  { name: 'Pháp', flag: '🇫🇷', offset: 1 },
  { name: 'Mỹ (New York)', flag: '🇺🇸', offset: -5 },
];

export const VirtualScienceLabs: React.FC<VirtualScienceLabsProps> = ({
  ageTrack,
  isSpace,
  soundEnabled,
  onAwardLearning,
}) => {
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const [activeLab, setActiveLab] = useState<LabId>('buoyancy');

  // 1. Buoyancy state
  const [buoyIdx, setBuoyIdx] = useState(0);
  const [buoyGuess, setBuoyGuess] = useState<boolean | null>(null);
  const [buoyScore, setBuoyScore] = useState(0);
  const [buoyDone, setBuoyDone] = useState(false);

  // 2. Magnet state
  const [magIdx, setMagIdx] = useState(0);
  const [magGuess, setMagGuess] = useState<boolean | null>(null);
  const [magScore, setMagScore] = useState(0);
  const [magDone, setMagDone] = useState(false);

  // 3. Circuit state
  const [circuitMat, setCircuitMat] = useState<CircuitMaterial>(CIRCUIT_MATERIALS[0]);
  const [switchClosed, setSwitchClosed] = useState(false);
  const [testedConductors, setTestedConductors] = useState<string[]>([]);
  const [circuitAwarded, setCircuitAwarded] = useState(false);

  // 4. Fraction Cake state
  const fractionQuests = ageTrack === 'age6' ? FRACTION_QUESTS_AGE5 : FRACTION_QUESTS_GRADE3;
  const [fracDenom, setFracDenom] = useState<number>(4);
  const [selectedSlices, setSelectedSlices] = useState<number[]>([0]);
  const [fracQuestIdx, setFracQuestIdx] = useState(0);
  const [fracMsg, setFracMsg] = useState('');
  const [fracDone, setFracDone] = useState(false);

  // 5. Day & Night state (UTC hour 0..23)
  const [utcHour, setUtcHour] = useState<number>(2); // 9:00 AM Vietnam
  const [earthSpinning, setEarthSpinning] = useState(false);
  const [dnAnswered, setDnAnswered] = useState(false);
  const [dnCorrect, setDnCorrect] = useState(false);

  // 6. States of Matter state (-20..120 C)
  const [tempC, setTempC] = useState<number>(25);
  const [matterMissionIdx, setMatterMissionIdx] = useState(0);
  const [matterDone, setMatterDone] = useState(false);

  const matterMissions = [
    {
      title: 'Làm nước ĐÓNG BĂNG thành cục đá (từ 0°C trở xuống)',
      check: (t: number) => t <= 0,
      success: 'Đỉnh quá! Ở 0°C trở xuống, nước chuyển sang Thể Rắn (nước đá)!',
    },
    {
      title: 'Đun nước SÔI BỐC HƠI thành hơi nước (từ 100°C trở lên)',
      check: (t: number) => t >= 100,
      success: 'Chính xác! Ở 100°C trở lên, nước sôi và chuyển sang Thể Khí (hơi nước)!',
    },
    {
      title: 'Đưa nước về THỂ LỎNG mát lành (từ 10°C đến 40°C)',
      check: (t: number) => t >= 10 && t <= 40,
      success: 'Hoàn hảo! Con đã làm chủ cả 3 thể Rắn – Lỏng – Khí của nước!',
    },
  ];

  useEffect(() => {
    if (activeLab !== 'daynight' || !earthSpinning) return;
    const t = window.setInterval(() => {
      setUtcHour((h) => (h + 1) % 24);
    }, 650);
    return () => window.clearInterval(t);
  }, [activeLab, earthSpinning]);

  const curBuoy = BUOYANCY_ITEMS[buoyIdx];
  const handleBuoyGuess = (guessFloats: boolean) => {
    if (buoyGuess !== null) return;
    setBuoyGuess(guessFloats);
    const right = guessFloats === curBuoy.floats;
    if (right) {
      playCorrect(soundEnabled);
      setBuoyScore((s) => s + 1);
    } else {
      playWrong(soundEnabled);
    }
    speakText(curBuoy.reason, 'vi-VN', soundEnabled);
  };

  const nextBuoy = () => {
    playClick(soundEnabled);
    if (buoyIdx + 1 >= BUOYANCY_ITEMS.length) {
      playFanfare(soundEnabled);
      setBuoyDone(true);
      onAwardLearning(buoyScore, BUOYANCY_ITEMS.length, buoyScore * 2 + 6, 'Thí nghiệm Vật nổi – Vật chìm');
    } else {
      setBuoyIdx((i) => i + 1);
      setBuoyGuess(null);
    }
  };

  const curMag = MAGNET_ITEMS[magIdx];
  const handleMagGuess = (guessAttracted: boolean) => {
    if (magGuess !== null) return;
    setMagGuess(guessAttracted);
    const right = guessAttracted === curMag.attracted;
    if (right) {
      playCorrect(soundEnabled);
      setMagScore((s) => s + 1);
    } else {
      playWrong(soundEnabled);
    }
    speakText(curMag.reason, 'vi-VN', soundEnabled);
  };

  const nextMag = () => {
    playClick(soundEnabled);
    if (magIdx + 1 >= MAGNET_ITEMS.length) {
      playFanfare(soundEnabled);
      setMagDone(true);
      onAwardLearning(magScore, MAGNET_ITEMS.length, magScore * 2 + 6, 'Thí nghiệm Nam châm');
    } else {
      setMagIdx((i) => i + 1);
      setMagGuess(null);
    }
  };

  const handleToggleSwitch = () => {
    const nextClosed = !switchClosed;
    setSwitchClosed(nextClosed);
    if (nextClosed) {
      if (circuitMat.conductive) {
        playCorrect(soundEnabled);
      } else {
        playPop(soundEnabled);
      }
      speakText(circuitMat.reason, 'vi-VN', soundEnabled);
      setTestedConductors((prev) => {
        const next = prev.includes(circuitMat.id) ? prev : [...prev, circuitMat.id];
        if (next.length >= 4 && !circuitAwarded) {
          setCircuitAwarded(true);
          playFanfare(soundEnabled);
          onAwardLearning(4, 4, 14, 'Thí nghiệm Mạch điện');
        }
        return next;
      });
    } else {
      playClick(soundEnabled);
    }
  };

  const toggleSlice = (idx: number) => {
    playPop(soundEnabled);
    setFracMsg('');
    setSelectedSlices((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  const checkFractionQuest = () => {
    const q = fractionQuests[fracQuestIdx];
    const isExactMatch =
      selectedSlices.length > 0 &&
      selectedSlices.length * q.denom === q.num * fracDenom &&
      fracDenom === q.denom;
    const isEquivalent =
      selectedSlices.length > 0 &&
      selectedSlices.length * q.denom === q.num * fracDenom;

    if (isExactMatch || isEquivalent) {
      playCorrect(soundEnabled);
      const nextIdx = fracQuestIdx + 1;
      if (nextIdx >= fractionQuests.length) {
        playFanfare(soundEnabled);
        setFracDone(true);
        setFracMsg('🏆 Tuyệt vời! Con đã hoàn thành trọn bộ thử thách Cắt Bánh Phân Số!');
        onAwardLearning(fractionQuests.length, fractionQuests.length, 16, 'Thí nghiệm Cắt bánh phân số');
      } else {
        setFracMsg(`✅ Chính xác ${selectedSlices.length}/${fracDenom}! Sang thử thách tiếp theo nào!`);
        setFracQuestIdx(nextIdx);
        const nextQ = fractionQuests[nextIdx];
        setFracDenom(nextQ.denom);
        setSelectedSlices([]);
      }
    } else {
      playWrong(soundEnabled);
      setFracMsg(`💡 Gợi ý: ${q.hint} (Hiện tại con đang chọn ${selectedSlices.length}/${fracDenom}).`);
    }
  };

  const curMatterMission = matterMissions[matterMissionIdx];
  const matterStateLabel =
    tempC <= 0
      ? { name: 'Thể Rắn (Nước đá)', emoji: '🧊', color: '#38bdf8' }
      : tempC >= 100
      ? { name: 'Thể Khí (Hơi nước)', emoji: '💨', color: '#fb923c' }
      : { name: 'Thể Lỏng (Nước lỏng)', emoji: '💧', color: '#2563eb' };

  const handleCheckMatter = () => {
    if (curMatterMission.check(tempC)) {
      playCorrect(soundEnabled);
      speakText(curMatterMission.success, 'vi-VN', soundEnabled);
      if (matterMissionIdx + 1 >= matterMissions.length) {
        playFanfare(soundEnabled);
        setMatterDone(true);
        onAwardLearning(3, 3, 15, 'Thí nghiệm Đá – Nước – Hơi nước');
      } else {
        setMatterMissionIdx((i) => i + 1);
      }
    } else {
      playWrong(soundEnabled);
      speakText('Con kéo thanh nhiệt độ thêm nữa xem nước biến đổi thế nào nhé!', 'vi-VN', soundEnabled);
    }
  };

  const isLightOn = switchClosed && circuitMat.conductive;

  // Helper to build SVG pie slice path
  const slicePath = (idx: number, total: number, r = 96, cx = 110, cy = 110) => {
    const startAngle = (idx / total) * Math.PI * 2 - Math.PI / 2;
    const endAngle = ((idx + 1) / total) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  };

  const getCityHour = (offset: number) => (utcHour + offset + 24) % 24;

  return (
    <div className="hz-lab-wrap">
      <div className="hz-lab-pills">
        {([
          ['buoyancy', '🚢 Vật Nổi – Chìm'],
          ['magnet', '🧲 Nam Châm'],
          ['circuit', '💡 Mạch Điện'],
          ['fraction', '🍰 Cắt Bánh Phân Số'],
          ['daynight', '🌍 Ngày & Đêm'],
          ['matter', '🧊 Đá – Nước – Hơi'],
        ] as [LabId, string][]).map(([id, label]) => (
          <button
            key={id}
            id={`btn-vlab-${id}`}
            type="button"
            className={`pill-tab ${activeLab === id ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setActiveLab(id);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* LAB 1: BUOYANCY */}
      {activeLab === 'buoyancy' && (
        <div className="hz-lab-card">
          {buoyDone ? (
            <div className="hz-lab-complete">
              <div style={{ fontSize: '3.2rem' }}>🚢✨</div>
              <h3>Hoàn thành Thí nghiệm Vật Nổi – Vật Chìm!</h3>
              <p>
                Con dự đoán chính xác <strong>{buoyScore}/{BUOYANCY_ITEMS.length}</strong> đồ vật (+{buoyScore * 2 + 6} {currencyEmoji})!
              </p>
              <button
                type="button"
                className="btn-primary-sm"
                onClick={() => {
                  setBuoyIdx(0);
                  setBuoyGuess(null);
                  setBuoyScore(0);
                  setBuoyDone(false);
                }}
              >
                <RotateCcw size={16} /> Làm thí nghiệm lại
              </button>
            </div>
          ) : (
            <>
              <div className="hz-lab-head">
                <div>
                  <h3>🚢 Thí Nghiệm 1: Vật Nổi hay Vật Chìm?</h3>
                  <p>Con hãy dự đoán xem <strong>{curBuoy.name}</strong> sẽ nổi hay chìm khi thả vào bể nước nhé!</p>
                </div>
                <span className="hz-badge">Vật {buoyIdx + 1}/{BUOYANCY_ITEMS.length} • Đúng: {buoyScore}</span>
              </div>

              <div className="hz-water-tank">
                <div className="hz-tank-sky">
                  {buoyGuess === null && (
                    <div className="hz-drop-item waiting">
                      <span>{curBuoy.emoji}</span>
                      <small>{curBuoy.name}</small>
                    </div>
                  )}
                </div>
                <div className="hz-tank-water">
                  <div className="hz-water-wave" />
                  {buoyGuess !== null && (
                    <div className={`hz-drop-item ${curBuoy.floats ? 'floating' : 'sunk'}`}>
                      <span>{curBuoy.emoji}</span>
                      <small>{curBuoy.floats ? 'NỔI LÊN!' : 'CHÌM XUỐNG!'}</small>
                    </div>
                  )}
                  <div className="hz-tank-sand">🐚 🪨 🌿</div>
                </div>
              </div>

              {buoyGuess === null ? (
                <div className="hz-predict-row">
                  <button
                    id="btn-buoy-float"
                    type="button"
                    className="hz-predict-btn float"
                    onClick={() => handleBuoyGuess(true)}
                  >
                    ⬆️ Dự đoán: SẼ NỔI
                  </button>
                  <button
                    id="btn-buoy-sink"
                    type="button"
                    className="hz-predict-btn sink"
                    onClick={() => handleBuoyGuess(false)}
                  >
                    ⬇️ Dự đoán: SẼ CHÌM
                  </button>
                </div>
              ) : (
                <div className={`hz-explain-box ${buoyGuess === curBuoy.floats ? 'ok' : 'info'}`}>
                  <div>
                    <strong>
                      {buoyGuess === curBuoy.floats ? '🎉 Chuẩn xác luôn!' : '💡 Ồ, bất ngờ chưa!'}
                    </strong>
                    <p>{curBuoy.reason}</p>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="btn-secondary-sm"
                      onClick={() => speakText(curBuoy.reason, 'vi-VN', true)}
                    >
                      <Volume2 size={16} /> Nghe lại
                    </button>
                    <button id="btn-buoy-next" type="button" className="btn-primary-sm" onClick={nextBuoy}>
                      {buoyIdx + 1 >= BUOYANCY_ITEMS.length ? 'Nhận thưởng →' : 'Thử vật tiếp →'}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* LAB 2: MAGNET */}
      {activeLab === 'magnet' && (
        <div className="hz-lab-card">
          {magDone ? (
            <div className="hz-lab-complete">
              <div style={{ fontSize: '3.2rem' }}>🧲✨</div>
              <h3>Hoàn thành Thí nghiệm Nam Châm!</h3>
              <p>
                Con dự đoán chính xác <strong>{magScore}/{MAGNET_ITEMS.length}</strong> đồ vật (+{magScore * 2 + 6} {currencyEmoji})!
              </p>
              <button
                type="button"
                className="btn-primary-sm"
                onClick={() => {
                  setMagIdx(0);
                  setMagGuess(null);
                  setMagScore(0);
                  setMagDone(false);
                }}
              >
                <RotateCcw size={16} /> Thử lại từ đầu
              </button>
            </div>
          ) : (
            <>
              <div className="hz-lab-head">
                <div>
                  <h3>🧲 Thí Nghiệm 2: Nam Châm Hút Gì?</h3>
                  <p>Đưa thanh nam châm lại gần <strong>{curMag.name}</strong> — nam châm có hút dính không nhỉ?</p>
                </div>
                <span className="hz-badge">Vật {magIdx + 1}/{MAGNET_ITEMS.length} • Đúng: {magScore}</span>
              </div>

              <div className="hz-magnet-stage">
                <div className="hz-magnet-icon">🧲</div>
                <div className={`hz-magnet-target ${magGuess !== null ? (curMag.attracted ? 'pulled' : 'stay') : ''}`}>
                  <span>{curMag.emoji}</span>
                  <strong>{curMag.name}</strong>
                  {magGuess !== null && (
                    <small>{curMag.attracted ? '⚡ DÍNH CHẶT!' : '🙅 ĐỨNG YÊN'}</small>
                  )}
                </div>
              </div>

              {magGuess === null ? (
                <div className="hz-predict-row">
                  <button
                    id="btn-mag-yes"
                    type="button"
                    className="hz-predict-btn float"
                    onClick={() => handleMagGuess(true)}
                  >
                    🧲 Nam châm HÚT
                  </button>
                  <button
                    id="btn-mag-no"
                    type="button"
                    className="hz-predict-btn sink"
                    onClick={() => handleMagGuess(false)}
                  >
                    🚫 KHÔNG hút
                  </button>
                </div>
              ) : (
                <div className={`hz-explain-box ${magGuess === curMag.attracted ? 'ok' : 'info'}`}>
                  <div>
                    <strong>{magGuess === curMag.attracted ? '🎉 Con đoán đúng rồi!' : '💡 Khám phá thú vị nhé!'}</strong>
                    <p>{curMag.reason}</p>
                  </div>
                  <button id="btn-mag-next" type="button" className="btn-primary-sm" onClick={nextMag}>
                    {magIdx + 1 >= MAGNET_ITEMS.length ? 'Nhận thưởng →' : 'Thử vật tiếp →'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* LAB 3: ELECTRIC CIRCUIT */}
      {activeLab === 'circuit' && (
        <div className="hz-lab-card">
          <div className="hz-lab-head">
            <div>
              <h3>💡 Thí Nghiệm 3: Mạch Điện Thắp Sáng (Dẫn điện &amp; Cách điện)</h3>
              <p>Chọn 1 vật liệu đặt vào cầu nối rồi <strong>bật công tắc</strong> để xem bóng đèn có sáng không nhé! (Thử ít nhất 4 vật liệu để nhận thưởng)</p>
            </div>
            <span className="hz-badge">Đã thử: {testedConductors.length}/6</span>
          </div>

          <div className="hz-circuit-stage">
            <svg viewBox="0 0 420 190" className="hz-circuit-svg" aria-label="Sơ đồ mạch điện">
              {/* Wires */}
              <rect
                x="55"
                y="35"
                width="310"
                height="120"
                rx="18"
                fill="none"
                stroke={isLightOn ? '#facc15' : '#64748b'}
                strokeWidth={isLightOn ? 6 : 4}
                strokeDasharray={isLightOn ? '10 6' : undefined}
              />
              {/* Battery (left) */}
              <rect x="28" y="68" width="54" height="54" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="55" y="92" textAnchor="middle" fill="#fef08a" fontSize="14" fontWeight="800">🔋 PIN</text>
              <text x="55" y="112" textAnchor="middle" fill="#94a3b8" fontSize="11">1.5V</text>

              {/* Material Bridge (top center) */}
              <rect x="145" y="14" width="130" height="42" rx="12" fill={isLightOn ? '#14532d' : '#1e293b'} stroke={isLightOn ? '#4ade80' : '#94a3b8'} strokeWidth="2.5" />
              <text x="210" y="40" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">
                {circuitMat.emoji} {circuitMat.name}
              </text>

              {/* Bulb (right) */}
              <circle
                cx="365"
                cy="95"
                r={isLightOn ? 36 : 26}
                fill={isLightOn ? 'rgba(250, 204, 21, 0.32)' : 'rgba(148, 163, 184, 0.15)'}
              />
              <circle
                cx="365"
                cy="95"
                r="22"
                fill={isLightOn ? '#fde047' : '#334155'}
                stroke={isLightOn ? '#f59e0b' : '#94a3b8'}
                strokeWidth="3"
              />
              <text x="365" y="102" textAnchor="middle" fontSize="22">💡</text>

              {/* Switch (bottom center) */}
              <rect x="155" y="136" width="110" height="36" rx="10" fill={switchClosed ? '#16a34a' : '#dc2626'} />
              <text x="210" y="159" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
                {switchClosed ? '⚡ ĐANG BẬT' : '⭕ ĐANG TẮT'}
              </text>
            </svg>
          </div>

          <div className="hz-material-picker">
            {CIRCUIT_MATERIALS.map((mat) => (
              <button
                key={mat.id}
                type="button"
                className={`mini-chip-btn ${circuitMat.id === mat.id ? 'active' : ''}`}
                onClick={() => {
                  playClick(soundEnabled);
                  setCircuitMat(mat);
                  setSwitchClosed(false);
                }}
              >
                {mat.emoji} {mat.name} {testedConductors.includes(mat.id) ? '✓' : ''}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12 }}>
            <button id="btn-circuit-switch" type="button" className="btn-primary-sm" onClick={handleToggleSwitch}>
              {switchClosed ? '🔴 Tắt công tắc' : '🟢 Bật công tắc kiểm tra đèn!'}
            </button>
          </div>

          {switchClosed && (
            <div className={`hz-explain-box ${circuitMat.conductive ? 'ok' : 'info'}`} style={{ marginTop: 12 }}>
              <p style={{ margin: 0 }}>
                <strong>{circuitMat.conductive ? '💡 BÓNG ĐÈN SÁNG RỰC!' : '🌑 BÓNG ĐÈN KHÔNG SÁNG!'}</strong> — {circuitMat.reason}
              </p>
            </div>
          )}
        </div>
      )}

      {/* LAB 4: FRACTION CAKE */}
      {activeLab === 'fraction' && (
        <div className="hz-lab-card">
          <div className="hz-lab-head">
            <div>
              <h3>🍰 Thí Nghiệm 4: Cắt Bánh Học Phân Số</h3>
              <p>
                {fracDone
                  ? '🎉 Con đã hoàn thành toàn bộ thử thách cắt bánh rồi — giờ con tự do cắt bánh khám phá nhé!'
                  : `🎯 Nhiệm vụ ${fracQuestIdx + 1}/${fractionQuests.length}: Hãy cắt bánh và chọn đúng ${fractionQuests[fracQuestIdx].label}!`}
              </p>
            </div>
            <span className="hz-badge">Đang chọn: {selectedSlices.length}/{fracDenom}</span>
          </div>

          <div className="hz-fraction-layout">
            <svg viewBox="0 0 220 220" className="hz-cake-svg" aria-label="Bánh phân số">
              <circle cx="110" cy="110" r="102" fill="#f59e0b" />
              {Array.from({ length: fracDenom }).map((_, i) => {
                const picked = selectedSlices.includes(i);
                return (
                  <path
                    key={i}
                    d={slicePath(i, fracDenom)}
                    fill={picked ? '#fb7185' : '#fef3c7'}
                    stroke="#92400e"
                    strokeWidth="3"
                    style={{ cursor: 'pointer', transition: 'fill 0.2s ease' }}
                    onClick={() => toggleSlice(i)}
                  />
                );
              })}
              <circle cx="110" cy="110" r="12" fill="#ffffff" stroke="#92400e" strokeWidth="2.5" />
            </svg>

            <div className="hz-fraction-controls">
              <div className="hz-big-fraction">
                <span className="num">{selectedSlices.length}</span>
                <span className="bar" />
                <span className="den">{fracDenom}</span>
              </div>
              <p style={{ margin: '6px 0 10px', opacity: 0.9 }}>
                Chia bánh thành mấy phần bằng nhau?
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                {[2, 3, 4, 6, 8].map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={`mini-chip-btn ${fracDenom === d ? 'active' : ''}`}
                    onClick={() => {
                      playClick(soundEnabled);
                      setFracDenom(d);
                      setSelectedSlices([]);
                      setFracMsg('');
                    }}
                  >
                    Chia {d} phần
                  </button>
                ))}
              </div>
              <p style={{ fontSize: '0.88rem', opacity: 0.85 }}>
                👆 Bấm trực tiếp lên từng miếng bánh để lấy hoặc bỏ lại nhé!
              </p>
              {!fracDone && (
                <button id="btn-check-fraction" type="button" className="btn-primary-sm" onClick={checkFractionQuest}>
                  <CheckCircle2 size={16} /> Kiểm tra phần bánh!
                </button>
              )}
              {fracMsg && <div className="hz-inline-msg">{fracMsg}</div>}
            </div>
          </div>
        </div>
      )}

      {/* LAB 5: DAY & NIGHT */}
      {activeLab === 'daynight' && (
        <div className="hz-lab-card">
          <div className="hz-lab-head">
            <div>
              <h3>🌍 Thí Nghiệm 5: Vì Sao Có Ngày và Đêm?</h3>
              <p>Kéo thanh thời gian để xoay Trái Đất quanh trục — phía hướng về Mặt Trời là <strong>Ban Ngày ☀️</strong>, phía khuất ánh nắng là <strong>Ban Đêm 🌙</strong>!</p>
            </div>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => {
                playClick(soundEnabled);
                setEarthSpinning((s) => !s);
              }}
            >
              {earthSpinning ? <><Pause size={15} /> Dừng xoay</> : <><Play size={15} /> Tự xoay Trái Đất</>}
            </button>
          </div>

          <div className="hz-daynight-stage">
            <div className="hz-sun-side">
              <div className="hz-sun-orb">☀️</div>
              <span>Mặt Trời chiếu sáng</span>
            </div>
            <div className="hz-earth-side">
              <div className="hz-earth-globe">
                <div className="hz-earth-day">☀️ NGÀY</div>
                <div className="hz-earth-night">🌙 ĐÊM</div>
              </div>
              <div className="hz-city-clocks">
                {DAYNIGHT_CITIES.map((c) => {
                  const h = getCityHour(c.offset);
                  const isDay = h >= 6 && h < 18;
                  return (
                    <div key={c.name} className={`hz-city-chip ${isDay ? 'day' : 'night'}`}>
                      <span>{c.flag} {c.name}</span>
                      <strong>{String(h).padStart(2, '0')}:00 {isDay ? '☀️ Ngày' : '🌙 Đêm'}</strong>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="hz-slider-row">
            <label htmlFor="daynight-slider">
              🕒 Kéo xoay Trái Đất (Giờ Việt Nam: <strong>{String(getCityHour(7)).padStart(2, '0')}:00</strong>)
            </label>
            <input
              id="daynight-slider"
              type="range"
              min={0}
              max={23}
              value={utcHour}
              onChange={(e) => setUtcHour(Number(e.target.value))}
            />
          </div>

          <div className="hz-mini-quiz">
            <strong>❓ Câu hỏi nhanh: Khi ở Việt Nam là 12 giờ trưa nắng chói chang ☀️, thì ở nước Mỹ (New York) lúc đó là buổi nào?</strong>
            <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-secondary-sm"
                disabled={dnAnswered}
                onClick={() => {
                  setDnAnswered(true);
                  setDnCorrect(true);
                  playCorrect(soundEnabled);
                  onAwardLearning(1, 1, 10, 'Thí nghiệm Ngày & Đêm');
                }}
              >
                🌙 Ban Đêm (0 giờ khuya)
              </button>
              <button
                type="button"
                className="btn-secondary-sm"
                disabled={dnAnswered}
                onClick={() => {
                  setDnAnswered(true);
                  setDnCorrect(false);
                  playWrong(soundEnabled);
                }}
              >
                ☀️ Ban Trưa giống hệt Việt Nam
              </button>
            </div>
            {dnAnswered && (
              <p style={{ marginTop: 8, fontWeight: 700 }}>
                {dnCorrect
                  ? '🎉 Chính xác! Việt Nam và Mỹ nằm ở hai nửa đối diện của Trái Đất nên khi ta ban trưa thì bên Mỹ là nửa đêm! (+10 thưởng)'
                  : '💡 Gợi ý: Con kéo giờ Việt Nam về 12:00 ở thanh trượt phía trên rồi nhìn đồng hồ Mỹ (New York) sẽ thấy là 00:00 Ban Đêm nhé!'}
              </p>
            )}
          </div>
        </div>
      )}

      {/* LAB 6: STATES OF MATTER */}
      {activeLab === 'matter' && (
        <div className="hz-lab-card">
          <div className="hz-lab-head">
            <div>
              <h3>🧊 Thí Nghiệm 6: Đá – Nước – Hơi Nước</h3>
              <p>
                {matterDone
                  ? '🏆 Con đã vượt qua tất cả nhiệm vụ chuyển thể của nước! Tiếp tục kéo nhiệt độ để quan sát nhé!'
                  : `🎯 Nhiệm vụ ${matterMissionIdx + 1}/3: ${curMatterMission.title}`}
              </p>
            </div>
            <span className="hz-badge" style={{ borderColor: matterStateLabel.color }}>
              {matterStateLabel.emoji} {tempC}°C • {matterStateLabel.name}
            </span>
          </div>

          <div className={`hz-beaker-stage ${tempC <= 0 ? 'ice' : tempC >= 100 ? 'steam' : 'liquid'}`}>
            <div className="hz-beaker-visual">
              {tempC <= 0 && <div className="hz-matter-art">🧊 ❄️ 🧊<br /><small>Đóng băng cứng!</small></div>}
              {tempC > 0 && tempC < 100 && <div className="hz-matter-art">💧 🌊 💧<br /><small>Nước lỏng trong veo!</small></div>}
              {tempC >= 100 && <div className="hz-matter-art">💨 ☁️ 💨<br /><small>Sôi sùng sục bốc hơi!</small></div>}
            </div>
            <div className="hz-temp-meter">
              <strong>Nhiệt độ: {tempC}°C</strong>
              <input
                id="matter-temp-slider"
                type="range"
                min={-20}
                max={120}
                value={tempC}
                onChange={(e) => setTempC(Number(e.target.value))}
              />
              <div className="hz-temp-marks">
                <span>❄️ -20°C (Đá)</span>
                <span>0°C</span>
                <span>💧 25°C</span>
                <span>🔥 100°C (Sôi)</span>
                <span>120°C</span>
              </div>
              {!matterDone && (
                <button id="btn-check-matter" type="button" className="btn-primary-sm" style={{ marginTop: 10 }} onClick={handleCheckMatter}>
                  <Sparkles size={16} /> Chốt kết quả thí nghiệm!
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
