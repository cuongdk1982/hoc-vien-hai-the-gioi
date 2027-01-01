import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Globe2,
  Pause,
  Play,
  Ruler,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ChildProfile } from '../types';
import {
  CountryPin,
  SIZE_COMPARISONS,
  SOLAR_PLANETS,
  SolarPlanet,
  WORLD_COUNTRIES,
} from '../data/discoveryLabData';
import { VirtualScienceLabs } from './VirtualScienceLabs';
import { WorldTravelAlbum } from './WorldTravelAlbum';
import { playClick, playCorrect, playFanfare, playWrong, speakText, stopSpeaking } from '../utils/sound';

interface DiscoveryLabProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onAwardLearning: (correct: number, total: number, earned: number, label: string) => void;
  onCollectTravelPhoto?: (stopId: string, earned: number) => void;
}

export const DiscoveryLab: React.FC<DiscoveryLabProps> = ({
  child,
  soundEnabled,
  onBack,
  onAwardLearning,
  onCollectTravelPhoto,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';

  const [tab, setTab] = useState<'labs' | 'travel' | 'globe' | 'solar' | 'size'>('labs');

  // Globe state
  const [selectedCountry, setSelectedCountry] = useState<CountryPin>(WORLD_COUNTRIES[0]);
  const [continentFilter, setContinentFilter] = useState<string>('Tất cả');
  const [flagQuizActive, setFlagQuizActive] = useState(false);
  const [flagQuizIdx, setFlagQuizIdx] = useState(0);
  const [flagScore, setFlagScore] = useState(0);
  const [flagPick, setFlagPick] = useState<string | null>(null);
  const [flagDone, setFlagDone] = useState(false);

  const flagQuizPool = useMemo(() => {
    const shuffled = [...WORLD_COUNTRIES].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 8);
  }, [flagQuizActive]);

  const flagOptions = useMemo(() => {
    const target = flagQuizPool[flagQuizIdx];
    if (!target) return [];
    const others = WORLD_COUNTRIES.filter((c) => c.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [target, ...others].sort(() => Math.random() - 0.5);
  }, [flagQuizPool, flagQuizIdx]);

  // Solar System animated orbits
  const [orbitRunning, setOrbitRunning] = useState(true);
  const [orbitTime, setOrbitTime] = useState(0);
  const [selectedPlanet, setSelectedPlanet] = useState<SolarPlanet>(SOLAR_PLANETS[2]); // Earth

  useEffect(() => {
    if (tab !== 'solar' || !orbitRunning) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setOrbitTime((t) => t + dt);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [tab, orbitRunning]);

  useEffect(() => () => stopSpeaking(), []);

  // Size comparison state
  const [sizeIdx, setSizeIdx] = useState(0);
  const [sizePick, setSizePick] = useState<'A' | 'B' | null>(null);
  const [sizeScore, setSizeScore] = useState(0);
  const [sizeDone, setSizeDone] = useState(false);

  const filteredCountries =
    continentFilter === 'Tất cả'
      ? WORLD_COUNTRIES
      : WORLD_COUNTRIES.filter((c) => c.continent === continentFilter);

  const handleSelectCountry = (c: CountryPin) => {
    playClick(soundEnabled);
    setSelectedCountry(c);
    speakText(`${c.nameVi}. Thủ đô ${c.capital}.`, 'vi-VN', soundEnabled);
  };

  const handleFlagAnswer = (countryId: string) => {
    if (flagPick) return;
    const target = flagQuizPool[flagQuizIdx];
    setFlagPick(countryId);
    const right = countryId === target.id;
    if (right) {
      playCorrect(soundEnabled);
      setFlagScore((s) => s + 1);
    } else {
      playWrong(soundEnabled);
    }
  };

  const handleNextFlag = () => {
    playClick(soundEnabled);
    if (flagQuizIdx + 1 >= flagQuizPool.length) {
      const earned = flagScore * 3 + 5;
      playFanfare(soundEnabled);
      setFlagDone(true);
      onAwardLearning(flagScore, flagQuizPool.length, earned, 'Đố vui Quốc kỳ');
    } else {
      setFlagQuizIdx((i) => i + 1);
      setFlagPick(null);
    }
  };

  const currentSize = SIZE_COMPARISONS[sizeIdx];

  const handlePickSize = (pick: 'A' | 'B') => {
    if (sizePick || !currentSize) return;
    setSizePick(pick);
    if (pick === currentSize.correctChoice) {
      playCorrect(soundEnabled);
      setSizeScore((s) => s + 1);
    } else {
      playWrong(soundEnabled);
    }
  };

  const handleNextSize = () => {
    playClick(soundEnabled);
    if (sizeIdx + 1 >= SIZE_COMPARISONS.length) {
      const earned = sizeScore * 3 + 5;
      playFanfare(soundEnabled);
      setSizeDone(true);
      onAwardLearning(sizeScore, SIZE_COMPARISONS.length, earned, 'So sánh kích thước');
    } else {
      setSizeIdx((i) => i + 1);
      setSizePick(null);
    }
  };

  return (
    <div className={`studio-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="studio-topbar">
        <button
          id="btn-discovery-back"
          className="btn-icon-text"
          onClick={() => {
            stopSpeaking();
            onBack();
          }}
        >
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2>🌍 Phòng Lab Khám Phá Thế Giới &amp; Vũ Trụ</h2>
        <div className="metric-pill highlight-currency">
          <span>{currencyEmoji}</span>
          <strong>{child.currency}</strong>
        </div>
      </header>

      <div className="lab-tabs-bar">
        <button
          id="lab-tab-labs"
          className={`mode-pill-btn ${tab === 'labs' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('labs');
          }}
        >
          🔬 6 Thí Nghiệm Ảo
        </button>
        <button
          id="lab-tab-travel"
          className={`mode-pill-btn ${tab === 'travel' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('travel');
          }}
        >
          ✈️ Du Lịch &amp; Album ({(child.travelAlbumIds || []).length}/6)
        </button>
        <button
          id="lab-tab-globe"
          className={`mode-pill-btn ${tab === 'globe' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('globe');
          }}
        >
          <Globe2 size={16} /> 🌍 Địa Cầu &amp; Quốc Kỳ
        </button>
        <button
          id="lab-tab-solar"
          className={`mode-pill-btn ${tab === 'solar' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('solar');
          }}
        >
          🪐 Hệ Mặt Trời
        </button>
        <button
          id="lab-tab-size"
          className={`mode-pill-btn ${tab === 'size' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('size');
          }}
        >
          <Ruler size={16} /> 📏 So Sánh Kích Thước
        </button>
      </div>

      {/* NEW TAB: 6 INTERACTIVE VIRTUAL SCIENCE LABS */}
      {tab === 'labs' && (
        <main className="lab-main-wrap">
          <VirtualScienceLabs
            ageTrack={child.ageTrack}
            isSpace={isSpace}
            soundEnabled={soundEnabled}
            onAwardLearning={onAwardLearning}
          />
        </main>
      )}

      {/* NEW TAB: WORLD TRAVEL & SOUVENIR PHOTO ALBUM */}
      {tab === 'travel' && (
        <main className="lab-main-wrap">
          <WorldTravelAlbum
            child={child}
            soundEnabled={soundEnabled}
            onCollectPhoto={(stopId, earned) => {
              if (onCollectTravelPhoto) {
                onCollectTravelPhoto(stopId, earned);
              } else {
                onAwardLearning(1, 1, earned, `Du lịch ${stopId}`);
              }
            }}
          />
        </main>
      )}

      {/* TAB 1: INTERACTIVE WORLD GLOBE & FLAG QUIZ */}
      {tab === 'globe' && (
        <main className="lab-main-wrap">
          <div className="lab-subbar">
            <div className="continent-chips">
              {['Tất cả', 'Châu Á', 'Châu Âu', 'Châu Mỹ', 'Châu Phi', 'Châu Đại Dương'].map((c) => (
                <button
                  key={c}
                  className={`pill-tab ${continentFilter === c && !flagQuizActive ? 'active' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setFlagQuizActive(false);
                    setContinentFilter(c);
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <button
              id="btn-start-flag-quiz"
              className="btn-primary-sm"
              onClick={() => {
                playClick(soundEnabled);
                setFlagQuizActive((v) => !v);
                setFlagQuizIdx(0);
                setFlagScore(0);
                setFlagPick(null);
                setFlagDone(false);
              }}
            >
              {flagQuizActive ? '🗺️ Về Bản Đồ' : '🎯 Chơi Đố Vui Quốc Kỳ (+Sao)'}
            </button>
          </div>

          {flagQuizActive ? (
            <div className="lab-quiz-card">
              {flagDone ? (
                <div style={{ textAlign: 'center' }}>
                  <h3>🎉 Hoàn thành Đố Vui Quốc Kỳ!</h3>
                  <p>
                    Con nhận diện đúng <strong>{flagScore}/{flagQuizPool.length}</strong> quốc kỳ (+{flagScore * 3 + 5} {currencyEmoji})!
                  </p>
                  <button
                    className="btn-primary-sm"
                    onClick={() => {
                      setFlagQuizIdx(0);
                      setFlagScore(0);
                      setFlagPick(null);
                      setFlagDone(false);
                    }}
                  >
                    Chơi vòng mới
                  </button>
                </div>
              ) : (
                flagQuizPool[flagQuizIdx] && (
                  <div>
                    <div className="mission-row-top">
                      <strong>
                        Câu {flagQuizIdx + 1}/{flagQuizPool.length} • Đúng {flagScore}
                      </strong>
                      <span>Châu lục: {flagQuizPool[flagQuizIdx].continent}</span>
                    </div>
                    <div className="flag-quiz-hero">
                      <span className="flag-huge">{flagQuizPool[flagQuizIdx].flag}</span>
                      <p>Đây là quốc kỳ của đất nước nào? (Kỳ quan: {flagQuizPool[flagQuizIdx].landmark})</p>
                    </div>
                    <div className="quiz-options-grid">
                      {flagOptions.map((opt) => {
                        const isCorrect = opt.id === flagQuizPool[flagQuizIdx].id;
                        const isPicked = flagPick === opt.id;
                        const cls = flagPick
                          ? isCorrect
                            ? 'opt-correct'
                            : isPicked
                            ? 'opt-wrong'
                            : 'opt-dim'
                          : '';
                        return (
                          <button
                            key={opt.id}
                            className={`quiz-option-btn ${cls}`}
                            disabled={flagPick !== null}
                            onClick={() => handleFlagAnswer(opt.id)}
                          >
                            <span className="option-text">
                              {opt.nameVi} ({opt.nameEn})
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {flagPick && (
                      <div className="lab-next-row">
                        <p>{flagQuizPool[flagQuizIdx].funFact}</p>
                        <button className="btn-primary-sm" onClick={handleNextFlag}>
                          {flagQuizIdx + 1 >= flagQuizPool.length ? 'Nhận thưởng' : 'Câu tiếp →'}
                        </button>
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          ) : (
            <div className="globe-layout">
              <div className="globe-map-card">
                <svg viewBox="0 0 800 420" className="world-map-svg" role="img" aria-label="Bản đồ thế giới tương tác">
                  <defs>
                    <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0284c7" />
                      <stop offset="100%" stopColor="#0369a1" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="800" height="420" rx="22" fill="url(#oceanGrad)" />
                  {/* Stylized Kid-Friendly Continents */}
                  {/* North America */}
                  <path d="M60,80 Q140,45 235,80 L220,165 Q180,215 148,225 Q115,190 75,145 Z" fill="#4ade80" opacity="0.88" />
                  {/* South America */}
                  <path d="M185,235 Q250,235 280,285 Q265,360 220,390 Q190,340 185,270 Z" fill="#22c55e" opacity="0.88" />
                  {/* Europe */}
                  <path d="M345,75 Q445,60 475,115 L440,162 Q380,165 350,138 Z" fill="#a3e635" opacity="0.9" />
                  {/* Africa */}
                  <path d="M355,175 Q450,168 495,225 Q490,320 445,365 Q395,330 365,245 Z" fill="#facc15" opacity="0.88" />
                  {/* Asia */}
                  <path d="M475,70 Q645,58 725,135 Q710,225 630,255 Q540,248 480,170 Z" fill="#34d399" opacity="0.9" />
                  {/* Oceania */}
                  <path d="M615,295 Q705,285 730,340 Q700,375 635,360 Z" fill="#fb923c" opacity="0.9" />

                  {/* Country Pins */}
                  {filteredCountries.map((c) => {
                    const isSel = selectedCountry.id === c.id;
                    return (
                      <g
                        key={c.id}
                        className={`map-country-pin ${isSel ? 'selected' : ''}`}
                        transform={`translate(${c.x}, ${c.y})`}
                        onClick={() => handleSelectCountry(c)}
                        style={{ cursor: 'pointer' }}
                      >
                        <circle
                          r={isSel ? 18 : 13}
                          fill={isSel ? '#fbbf24' : '#ffffff'}
                          stroke={isSel ? '#b45309' : '#0f172a'}
                          strokeWidth={isSel ? 3 : 1.5}
                        />
                        <text x="0" y="5" textAnchor="middle" fontSize={isSel ? '18' : '14'}>
                          {c.flag}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <div className="country-quick-strip">
                  {filteredCountries.map((c) => (
                    <button
                      key={c.id}
                      className={`country-mini-chip ${selectedCountry.id === c.id ? 'active' : ''}`}
                      onClick={() => handleSelectCountry(c)}
                    >
                      {c.flag} {c.nameVi}
                    </button>
                  ))}
                </div>
              </div>

              <aside className="country-detail-card">
                <div className="country-head-row">
                  <span className="country-flag-big">{selectedCountry.flag}</span>
                  <div>
                    <h3>{selectedCountry.nameVi}</h3>
                    <small>
                      {selectedCountry.nameEn} • {selectedCountry.continent}
                    </small>
                  </div>
                </div>

                <div className="speak-btn-group" style={{ marginBottom: 12 }}>
                  <button
                    className="btn-speak"
                    onClick={() =>
                      speakText(
                        `${selectedCountry.nameVi}. Thủ đô ${selectedCountry.capital}. ${selectedCountry.funFact}`,
                        'vi-VN',
                        soundEnabled
                      )
                    }
                  >
                    <Volume2 size={16} /> Đọc Tiếng Việt
                  </button>
                  <button
                    className="btn-speak btn-speak-en"
                    onClick={() => speakText(selectedCountry.nameEn, 'en-US', soundEnabled)}
                  >
                    <Volume2 size={16} /> Speak English
                  </button>
                </div>

                <div className="country-fact-list">
                  <div>
                    <strong>🏛️ Thủ đô:</strong> {selectedCountry.capital}
                  </div>
                  <div>
                    <strong>🗺️ Kỳ quan nổi tiếng:</strong> {selectedCountry.landmark}
                  </div>
                  <div>
                    <strong>🐾 Động vật đặc trưng:</strong> {selectedCountry.animal}
                  </div>
                  <div className="country-fun-fact">💡 {selectedCountry.funFact}</div>
                </div>
              </aside>
            </div>
          )}
        </main>
      )}

      {/* TAB 2: INTERACTIVE ORBITING SOLAR SYSTEM */}
      {tab === 'solar' && (
        <main className="lab-main-wrap">
          <div className="solar-layout">
            <div className="solar-canvas-card">
              <div className="solar-hud-row">
                <span>🪐 Chạm vào từng hành tinh đang quay để khám phá bí mật!</span>
                <button
                  className="btn-tool"
                  onClick={() => {
                    playClick(soundEnabled);
                    setOrbitRunning((r) => !r);
                  }}
                >
                  {orbitRunning ? <Pause size={15} /> : <Play size={15} />}
                  <span>{orbitRunning ? 'Tạm dừng quỹ đạo' : 'Tiếp tục quay'}</span>
                </button>
              </div>

              <svg viewBox="0 0 460 460" className="solar-svg" role="img" aria-label="Hệ Mặt Trời chuyển động">
                <rect x="0" y="0" width="460" height="460" rx="22" fill="#071124" />
                {/* Background stars */}
                {[
                  [35, 40], [110, 28], [410, 52], [380, 120], [52, 390], [415, 410],
                  [220, 22], [30, 240], [435, 250], [140, 425], [320, 405],
                ].map(([sx, sy], i) => (
                  <circle key={i} cx={sx} cy={sy} r={i % 2 === 0 ? 1.8 : 1.2} fill="#e2e8f0" opacity="0.7" />
                ))}

                {/* Glowing Sun */}
                <circle cx="230" cy="230" r="28" fill="#fbbf24" opacity="0.25" />
                <circle cx="230" cy="230" r="20" fill="#f59e0b" />
                <text x="230" y="236" textAnchor="middle" fontSize="18">
                  ☀️
                </text>

                {/* Orbits + Planets */}
                {SOLAR_PLANETS.map((pl, i) => {
                  const angleRad = ((orbitTime * pl.speedDegPerSec + i * 47) * Math.PI) / 180;
                  const px = 230 + Math.cos(angleRad) * pl.orbitRadius;
                  const py = 230 + Math.sin(angleRad) * pl.orbitRadius;
                  const isSel = selectedPlanet.id === pl.id;
                  return (
                    <g key={pl.id}>
                      <circle
                        cx="230"
                        cy="230"
                        r={pl.orbitRadius}
                        fill="none"
                        stroke={isSel ? '#38bdf8' : 'rgba(148,163,184,0.22)'}
                        strokeWidth={isSel ? 2 : 1}
                        strokeDasharray={isSel ? undefined : '4 4'}
                      />
                      <g
                        transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}
                        onClick={() => {
                          playClick(soundEnabled);
                          setSelectedPlanet(pl);
                          speakText(`${pl.nameVi}. ${pl.funFact}`, 'vi-VN', soundEnabled);
                        }}
                        style={{ cursor: 'pointer' }}
                      >
                        {pl.ringColor && (
                          <ellipse
                            rx={pl.size + 9}
                            ry={pl.size * 0.45}
                            fill="none"
                            stroke={pl.ringColor}
                            strokeWidth="3"
                            transform="rotate(-18)"
                          />
                        )}
                        <circle
                          r={isSel ? pl.size + 4 : pl.size}
                          fill={pl.color}
                          stroke={isSel ? '#ffffff' : 'none'}
                          strokeWidth="2.5"
                        />
                      </g>
                    </g>
                  );
                })}
              </svg>

              <div className="country-quick-strip">
                {SOLAR_PLANETS.map((pl) => (
                  <button
                    key={pl.id}
                    className={`country-mini-chip ${selectedPlanet.id === pl.id ? 'active' : ''}`}
                    onClick={() => {
                      playClick(soundEnabled);
                      setSelectedPlanet(pl);
                      speakText(`${pl.nameVi}. ${pl.funFact}`, 'vi-VN', soundEnabled);
                    }}
                  >
                    {pl.emoji} {pl.nameVi}
                  </button>
                ))}
              </div>
            </div>

            <aside className="country-detail-card">
              <div className="country-head-row">
                <span className="country-flag-big">{selectedPlanet.emoji}</span>
                <div>
                  <h3>{selectedPlanet.nameVi}</h3>
                  <small>Tiếng Anh: {selectedPlanet.nameEn}</small>
                </div>
              </div>

              <div className="speak-btn-group" style={{ marginBottom: 12 }}>
                <button
                  className="btn-speak"
                  onClick={() =>
                    speakText(`${selectedPlanet.nameVi}. ${selectedPlanet.funFact}`, 'vi-VN', soundEnabled)
                  }
                >
                  <Volume2 size={16} /> Nghe thuyết minh
                </button>
                <button
                  className="btn-speak btn-speak-en"
                  onClick={() => speakText(selectedPlanet.nameEn, 'en-US', soundEnabled)}
                >
                  <Volume2 size={16} /> English
                </button>
              </div>

              <div className="country-fact-list">
                <div><strong>☀️ Cách Mặt Trời:</strong> {selectedPlanet.distanceFromSun}</div>
                <div><strong>📏 Đường kính:</strong> {selectedPlanet.diameterKm}</div>
                <div><strong>🌙 Số Mặt Trăng:</strong> {selectedPlanet.moons}</div>
                <div><strong>🌡️ Nhiệt độ:</strong> {selectedPlanet.temp}</div>
                <div className="country-fun-fact">🚀 {selectedPlanet.funFact}</div>
              </div>
            </aside>
          </div>
        </main>
      )}

      {/* TAB 3: VISUAL SIZE COMPARISON GAME */}
      {tab === 'size' && (
        <main className="lab-main-wrap">
          <div className="lab-quiz-card">
            {sizeDone ? (
              <div style={{ textAlign: 'center' }}>
                <h3>🏆 Hoàn thành Thử Thách So Sánh Kích Thước!</h3>
                <p>
                  Con trả lời đúng <strong>{sizeScore}/{SIZE_COMPARISONS.length}</strong> câu (+{sizeScore * 3 + 5} {currencyEmoji})!
                </p>
                <button
                  className="btn-primary-sm"
                  onClick={() => {
                    setSizeIdx(0);
                    setSizePick(null);
                    setSizeScore(0);
                    setSizeDone(false);
                  }}
                >
                  Chơi lại từ đầu
                </button>
              </div>
            ) : (
              currentSize && (
                <div>
                  <div className="mission-row-top">
                    <span className="exam-source-badge">📏 {currentSize.category}</span>
                    <strong>
                      Câu {sizeIdx + 1}/{SIZE_COMPARISONS.length} • Đúng {sizeScore}
                    </strong>
                  </div>
                  <h3 style={{ margin: '10px 0 16px' }}>{currentSize.question}</h3>

                  <div className="size-compare-grid">
                    {(['A', 'B'] as const).map((side) => {
                      const item = side === 'A' ? currentSize.itemA : currentSize.itemB;
                      const maxVal = Math.max(currentSize.itemA.value, currentSize.itemB.value);
                      const barPct = Math.max(8, Math.round((item.value / maxVal) * 100));
                      const isCorrect = currentSize.correctChoice === side;
                      const cls = sizePick
                        ? isCorrect
                          ? 'opt-correct'
                          : sizePick === side
                          ? 'opt-wrong'
                          : 'opt-dim'
                        : '';
                      return (
                        <button
                          key={side}
                          className={`size-compare-card ${cls}`}
                          disabled={sizePick !== null}
                          onClick={() => handlePickSize(side)}
                        >
                          <span className="size-card-emoji">{item.emoji}</span>
                          <strong>{item.name}</strong>
                          {sizePick && (
                            <div className="size-reveal-bar">
                              <small>{item.display}</small>
                              <div className="progress-track">
                                <div className="progress-fill" style={{ width: `${barPct}%` }} />
                              </div>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {sizePick && (
                    <div className="lab-next-row">
                      <p>
                        <Sparkles size={16} /> {currentSize.ratioNote}
                      </p>
                      <button className="btn-primary-sm" onClick={handleNextSize}>
                        {sizeIdx + 1 >= SIZE_COMPARISONS.length ? 'Nhận thưởng' : 'So sánh tiếp →'}
                      </button>
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        </main>
      )}
    </div>
  );
};
