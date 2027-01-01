import React, { useState } from 'react';
import { Camera, CheckCircle2, Plane, Sparkles, Volume2 } from 'lucide-react';
import { ChildProfile } from '../types';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

interface TravelStop {
  id: string;
  country: string;
  flag: string;
  landmark: string;
  landmarkEmoji: string;
  guideName: string;
  guideEmoji: string;
  mapX: number; // % on map
  mapY: number;
  greeting: string;
  facts: string[];
  quizPrompt: string;
  quizOptions: string[];
  correctIdx: number;
  bgGradient: string;
}

const TRAVEL_STOPS: TravelStop[] = [
  {
    id: 'vn',
    country: 'Việt Nam',
    flag: '🇻🇳',
    landmark: 'Vịnh Hạ Long & Quần Đảo Hoàng Sa – Trường Sa',
    landmarkEmoji: '⛵🏝️',
    guideName: 'Bạn Trâu Nghé',
    guideEmoji: '🐃',
    mapX: 73,
    mapY: 54,
    greeting: 'Chào mừng bạn về thăm quê hương Việt Nam hình chữ S xinh đẹp!',
    facts: [
      'Vịnh Hạ Long có hàng nghìn hòn đảo đá vôi kỳ vĩ được UNESCO công nhận là Di sản Thế giới.',
      'Biển Đông Việt Nam có hai quần đảo thiêng liêng là Hoàng Sa và Trường Sa.',
      'Món ăn nổi tiếng khắp thế giới là Phở, Bánh mì và Áo dài truyền thống.',
    ],
    quizPrompt: 'Hai quần đảo thiêng liêng của Việt Nam ngoài Biển Đông tên là gì?',
    quizOptions: ['Hoàng Sa và Trường Sa', 'Phú Sĩ và Hokkaido', 'Sahara và Nile'],
    correctIdx: 0,
    bgGradient: 'linear-gradient(135deg, #0ea5e9, #10b981)',
  },
  {
    id: 'jp',
    country: 'Nhật Bản',
    flag: '🇯🇵',
    landmark: 'Núi Phú Sĩ & Hoa Anh Đào',
    landmarkEmoji: '🗻🌸',
    guideName: 'Bạn Cáo Kitsune',
    guideEmoji: '🦊',
    mapX: 84,
    mapY: 38,
    greeting: 'Konnichiwa! Chào bạn nhỏ đến với xứ sở Mặt Trời Mọc Nhật Bản!',
    facts: [
      'Núi Phú Sĩ cao nhất Nhật Bản, quanh năm đỉnh núi thường có tuyết trắng rất đẹp.',
      'Mùa xuân hoa anh đào (Sakura) nở hồng rực khắp công viên.',
      'Tàu cao tốc Shinkansen chạy siêu nhanh và đúng giờ từng giây!',
    ],
    quizPrompt: 'Loài hoa biểu tượng nở hồng rực vào mùa xuân ở Nhật Bản là hoa gì?',
    quizOptions: ['Hoa xương rồng', 'Hoa anh đào (Sakura)', 'Hoa hướng dương'],
    correctIdx: 1,
    bgGradient: 'linear-gradient(135deg, #ec4899, #f43f5e)',
  },
  {
    id: 'eg',
    country: 'Ai Cập',
    flag: '🇪🇬',
    landmark: 'Kim Tự Tháp & Sông Nile',
    landmarkEmoji: '🔺🐪',
    guideName: 'Bạn Lạc Đà Sahara',
    guideEmoji: '🐪',
    mapX: 54,
    mapY: 46,
    greeting: 'Xin chào! Chào mừng đến với vùng đất Kim Tự Tháp cổ đại Ai Cập!',
    facts: [
      'Kim Tự Tháp Giza được xây từ hơn 4.500 năm trước bằng hàng triệu khối đá khổng lồ.',
      'Dòng sông Nile là một trong những con sông dài nhất trên Trái Đất.',
      'Lạc đà có bướu dự trữ năng lượng giúp đi băng qua sa mạc nóng bức nhiều ngày.',
    ],
    quizPrompt: 'Công trình cổ đại hình chóp khổng lồ nổi tiếng nhất của nước Ai Cập là gì?',
    quizOptions: ['Tháp Eiffel', 'Kim Tự Tháp', 'Nhà hát Con Sò'],
    correctIdx: 1,
    bgGradient: 'linear-gradient(135deg, #f59e0b, #b45309)',
  },
  {
    id: 'fr',
    country: 'Pháp',
    flag: '🇫🇷',
    landmark: 'Tháp Eiffel & Kinh Đô Paris',
    landmarkEmoji: '🗼🥐',
    guideName: 'Bạn Cún Poodle',
    guideEmoji: '🐩',
    mapX: 46,
    mapY: 32,
    greeting: 'Bonjour! Chào mừng con bay tới thủ đô Paris hoa lệ của nước Pháp!',
    facts: [
      'Tháp Eiffel cao hơn 300 mét, được xây bằng sắt và tối đến tỏa sáng lấp lánh.',
      'Bánh sừng bò (Croissant) nướng thơm lừng là món ăn sáng nổi tiếng ở Pháp.',
      'Bảo tàng Louvre ở Paris trưng bày bức tranh nàng Mona Lisa nổi tiếng thế giới.',
    ],
    quizPrompt: 'Ngọn tháp bằng sắt nổi tiếng cao vút ở thủ đô Paris nước Pháp tên là gì?',
    quizOptions: ['Tháp Eiffel', 'Tháp Rùa', 'Núi Phú Sĩ'],
    correctIdx: 0,
    bgGradient: 'linear-gradient(135deg, #6366f1, #3b82f6)',
  },
  {
    id: 'au',
    country: 'Úc (Australia)',
    flag: '🇦🇺',
    landmark: 'Nhà Hát Con Sò & Rừng Bạch Đàn',
    landmarkEmoji: '🦘🎭',
    guideName: 'Bạn Gấu Koala',
    guideEmoji: '🐨',
    mapX: 83,
    mapY: 74,
    greeting: "G'day mate! Chào bạn nhỏ đến với châu Úc — quê hương của Chuột Túi Kangaroo!",
    facts: [
      'Chuột túi Kangaroo di chuyển bằng cách nhảy rất xa và có chiếc túi trước bụng để địu con.',
      'Gấu túi Koala thích ngủ trên cành cây bạch đàn và chỉ ăn lá bạch đàn.',
      'Nhà hát Opera Sydney có mái cong trắng muốt giống như những cánh buồm no gió.',
    ],
    quizPrompt: 'Loài động vật nào ở nước Úc có chiếc túi trước bụng để địu em bé?',
    quizOptions: ['Chim cánh cụt', 'Chuột túi Kangaroo', 'Gấu Bắc Cực'],
    correctIdx: 1,
    bgGradient: 'linear-gradient(135deg, #14b8a6, #0284c7)',
  },
  {
    id: 'us',
    country: 'Hoa Kỳ (Mỹ)',
    flag: '🇺🇸',
    landmark: 'Tượng Nữ Thần Tự Do & Trạm NASA',
    landmarkEmoji: '🗽🚀',
    guideName: 'Bạn Đại Bàng Mỹ',
    guideEmoji: '🦅',
    mapX: 22,
    mapY: 38,
    greeting: 'Hello explorer! Chào mừng con bay qua Thái Bình Dương tới nước Mỹ!',
    facts: [
      'Tượng Nữ Thần Tự Do cầm ngọn đuốc cao vút đứng sừng sững tại thành phố New York.',
      'Cơ quan Hàng không Vũ trụ NASA đã đưa con người lần đầu tiên đặt chân lên Mặt Trăng.',
      'Nước Mỹ có công viên quốc gia Yellowstone với những mạch nước phun tự nhiên kỳ thú.',
    ],
    quizPrompt: 'Cơ quan vũ trụ nổi tiếng của nước Mỹ từng đưa phi hành gia lên Mặt Trăng là gì?',
    quizOptions: ['NASA', 'FIFA', 'UNESCO'],
    correctIdx: 0,
    bgGradient: 'linear-gradient(135deg, #2563eb, #dc2626)',
  },
];

interface WorldTravelAlbumProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onCollectPhoto: (stopId: string, earned: number) => void;
}

export const WorldTravelAlbum: React.FC<WorldTravelAlbumProps> = ({
  child,
  soundEnabled,
  onCollectPhoto,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';
  const collected = child.travelAlbumIds || [];

  const [selectedStop, setSelectedStop] = useState<TravelStop>(TRAVEL_STOPS[0]);
  const [viewAlbum, setViewAlbum] = useState(false);
  const [quizPick, setQuizPick] = useState<number | null>(null);
  const [justSnapped, setJustSnapped] = useState(false);

  const handleFlyTo = (stop: TravelStop) => {
    playClick(soundEnabled);
    setSelectedStop(stop);
    setViewAlbum(false);
    setQuizPick(null);
    setJustSnapped(false);
    speakText(`${stop.greeting} ${stop.facts[0]}`, 'vi-VN', soundEnabled);
  };

  const handleAnswerStop = (idx: number) => {
    if (quizPick !== null) return;
    setQuizPick(idx);
    if (idx === selectedStop.correctIdx) {
      playFanfare(soundEnabled);
      setJustSnapped(true);
      const isNew = !collected.includes(selectedStop.id);
      onCollectPhoto(selectedStop.id, isNew ? 10 : 3);
    } else {
      playWrong(soundEnabled);
    }
  };

  return (
    <div className="hz-travel-wrap">
      <div className="hz-lab-head" style={{ marginBottom: 12 }}>
        <div>
          <h3>✈️ Chuyến Bay Du Lịch Thế Giới &amp; Album Ảnh Kỷ Niệm</h3>
          <p>Lái máy bay đến 6 quốc gia, nghe hướng dẫn viên động vật kể chuyện và trả lời 1 câu đố để <strong>📸 chụp ảnh lưu Album</strong>!</p>
        </div>
        <button
          id="btn-toggle-travel-album"
          type="button"
          className="btn-primary-sm"
          onClick={() => {
            playClick(soundEnabled);
            setViewAlbum((v) => !v);
          }}
        >
          <Camera size={16} /> {viewAlbum ? '🗺️ Về Bản Đồ Bay' : `🖼️ Album Ảnh (${collected.length}/${TRAVEL_STOPS.length})`}
        </button>
      </div>

      {viewAlbum ? (
        <div className="hz-album-grid">
          {TRAVEL_STOPS.map((stop) => {
            const has = collected.includes(stop.id);
            return (
              <div key={stop.id} className={`hz-polaroid ${has ? 'unlocked' : 'locked'}`}>
                <div className="hz-polaroid-photo" style={{ background: has ? stop.bgGradient : '#334155' }}>
                  {has ? (
                    <>
                      <span className="hz-photo-big">{stop.landmarkEmoji}</span>
                      <span className="hz-photo-guide">{stop.guideEmoji}</span>
                    </>
                  ) : (
                    <span className="hz-photo-big">🔒</span>
                  )}
                </div>
                <strong>{stop.flag} {stop.country}</strong>
                <small>{has ? stop.landmark : 'Bay tới & giải đố để chụp ảnh!'}</small>
                {!has && (
                  <button type="button" className="mini-chip-btn" style={{ marginTop: 6 }} onClick={() => handleFlyTo(stop)}>
                    ✈️ Bay tới ngay
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="hz-travel-layout">
          {/* Interactive World Flight Map */}
          <div className="hz-flight-map">
            <div className="hz-map-ocean-label">🌊 BẢN ĐỒ ĐƯỜNG BAY THẾ GIỚI</div>
            <div
              className="hz-plane-marker"
              style={{ left: `${selectedStop.mapX}%`, top: `${Math.max(8, selectedStop.mapY - 12)}%` }}
              title="Máy bay của con"
            >
              ✈️
            </div>
            {TRAVEL_STOPS.map((stop) => {
              const isHere = stop.id === selectedStop.id;
              const isDone = collected.includes(stop.id);
              return (
                <button
                  key={stop.id}
                  id={`btn-fly-${stop.id}`}
                  type="button"
                  className={`hz-map-pin ${isHere ? 'active' : ''} ${isDone ? 'snapped' : ''}`}
                  style={{ left: `${stop.mapX}%`, top: `${stop.mapY}%` }}
                  onClick={() => handleFlyTo(stop)}
                >
                  <span>{stop.flag}</span>
                  <small>{stop.country}</small>
                  {isDone && <b className="hz-pin-check">📸</b>}
                </button>
              );
            })}
          </div>

          {/* Destination Guide & Postcard Quiz */}
          <div className="hz-stop-card">
            <div className="hz-stop-banner" style={{ background: selectedStop.bgGradient }}>
              <div className="hz-stop-art">{selectedStop.landmarkEmoji}</div>
              <div>
                <span className="hz-badge" style={{ background: 'rgba(0,0,0,0.28)', color: '#fff' }}>
                  {selectedStop.guideEmoji} Hướng dẫn viên: {selectedStop.guideName}
                </span>
                <h4>{selectedStop.flag} {selectedStop.country} — {selectedStop.landmark}</h4>
              </div>
              <button
                type="button"
                className="btn-secondary-sm"
                onClick={() =>
                  speakText(`${selectedStop.greeting} ${selectedStop.facts.join(' ')}`, 'vi-VN', true)
                }
              >
                <Volume2 size={16} /> Nghe kể
              </button>
            </div>

            <ul className="hz-fact-list">
              {selectedStop.facts.map((f, i) => (
                <li key={i}>✨ {f}</li>
              ))}
            </ul>

            <div className="hz-mini-quiz">
              <strong>
                <Plane size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                Câu đố chụp ảnh lưu niệm: {selectedStop.quizPrompt}
              </strong>
              <div className="hz-quiz-opts">
                {selectedStop.quizOptions.map((opt, idx) => {
                  const chosen = quizPick === idx;
                  const right = idx === selectedStop.correctIdx;
                  const cls =
                    quizPick !== null
                      ? right
                        ? 'correct'
                        : chosen
                        ? 'wrong'
                        : ''
                      : '';
                  return (
                    <button
                      key={idx}
                      id={`btn-travel-opt-${idx}`}
                      type="button"
                      className={`hz-opt-btn ${cls}`}
                      onClick={() => handleAnswerStop(idx)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quizPick !== null && (
                <div style={{ marginTop: 10, fontWeight: 700 }}>
                  {justSnapped ? (
                    <span style={{ color: '#22c55e' }}>
                      <CheckCircle2 size={16} style={{ verticalAlign: 'middle' }} /> 📸 Tách! Đã lưu ảnh kỷ niệm {selectedStop.country} vào Album &amp; nhận {currencyEmoji}!
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="mini-chip-btn"
                      onClick={() => {
                        playClick(soundEnabled);
                        setQuizPick(null);
                      }}
                    >
                      <Sparkles size={14} /> Chưa đúng rồi, con chọn lại nhé!
                    </button>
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
