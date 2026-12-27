import React, { useState } from 'react';
import { ArrowLeft, Eraser, FolderOpen, Lock, RotateCcw, Save } from 'lucide-react';
import { ChildProfile, SavedColoringWork } from '../types';
import { COLORING_PAGES, COLORING_PALETTE } from '../data/creativeAssets';
import { getRequiredCorrectForTier } from '../data/defaultState';
import { playClick, playFanfare, playPop } from '../utils/sound';

interface ColoringStudioProps {
  child: ChildProfile;
  unlockedTier: number;
  unlockCorrectStep: number;
  soundEnabled: boolean;
  onBack: () => void;
  onUnlockPage: (pageId: string, cost: number) => void;
  onUnlockColor: (colorId: string, cost: number) => void;
  onSaveWork: (work: SavedColoringWork) => void;
}

export const ColoringStudio: React.FC<ColoringStudioProps> = ({
  child,
  unlockedTier,
  unlockCorrectStep,
  soundEnabled,
  onBack,
  onUnlockPage,
  onUnlockColor,
  onSaveWork,
}) => {
  const [pageId, setPageId] = useState(COLORING_PAGES[0].id);
  const [activeColor, setActiveColor] = useState('#f472b6');
  const [fills, setFills] = useState<Record<string, string>>({});
  const [toast, setToast] = useState('');
  const [showGallery, setShowGallery] = useState(false);

  const flashToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const paint = (region: string) => {
    playPop(soundEnabled);
    setFills((prev) => ({ ...prev, [region]: activeColor }));
  };

  const getFill = (region: string, fallback = '#ffffff') => fills[region] || fallback;

  const handleSelectPage = (id: string, cost: number, requiredTier: number) => {
    if (unlockedTier < requiredTier) {
      const req = getRequiredCorrectForTier(requiredTier, unlockCorrectStep);
      flashToast(`🔒 Trả lời đúng tổng cộng ${req} câu (Chặng ${requiredTier}) để mở bức tranh này nhé!`);
      return;
    }
    const unlocked = cost === 0 || child.unlockedColorPages.includes(id);
    if (!unlocked) {
      if (child.currency < cost) {
        flashToast(`Cần ${cost} ⭐ để mở khóa bức tranh mới này nhé!`);
        return;
      }
      playFanfare(soundEnabled);
      onUnlockPage(id, cost);
      setPageId(id);
      setFills({});
      flashToast('🎉 Đã mở khóa tranh tô màu mới!');
      return;
    }
    playClick(soundEnabled);
    setPageId(id);
    setFills({});
  };

  const handleSelectColor = (id: string, hex: string, cost: number, requiredTier: number) => {
    if (unlockedTier < requiredTier) {
      const req = getRequiredCorrectForTier(requiredTier, unlockCorrectStep);
      flashToast(`🔒 Trả lời đúng tổng cộng ${req} câu để mở khóa màu Hoàng Gia Chặng ${requiredTier}!`);
      return;
    }
    const unlocked = cost === 0 || child.unlockedSpecialColors.includes(id);
    if (!unlocked) {
      if (child.currency < cost) {
        flashToast(`Cần ${cost} ⭐ để mở khóa bút màu đặc biệt này nhé!`);
        return;
      }
      playFanfare(soundEnabled);
      onUnlockColor(id, cost);
      setActiveColor(hex);
      flashToast('✨ Đã mở khóa màu vẽ Hoàng Gia mới!');
      return;
    }
    playClick(soundEnabled);
    setActiveColor(hex);
  };

  const handleSave = () => {
    const meta = COLORING_PAGES.find((p) => p.id === pageId);
    playFanfare(soundEnabled);
    onSaveWork({
      id: `col-${Date.now()}`,
      pageId,
      title: `${meta?.title || 'Tranh đẹp'} #${child.coloringWorks.length + 1}`,
      fills,
      savedAt: Date.now(),
    });
    flashToast('🎨 Đã lưu bức tranh tô màu cực xinh vào bộ sưu tập!');
  };

  return (
    <div className="studio-shell theme-princess">
      <header className="studio-topbar">
        <button id="btn-coloring-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2 className="studio-title">🎨 Góc Tô Màu ({COLORING_PAGES.length} tranh)</h2>
        <div className="studio-header-right">
          <span className="currency-badge">⭐ {child.currency}</span>
          <span className="count-pill">Chặng {unlockedTier}/4</span>
          <button
            id="btn-coloring-gallery"
            className="btn-secondary-sm"
            onClick={() => setShowGallery((v) => !v)}
          >
            <FolderOpen size={18} />
            <span>Đã lưu ({child.coloringWorks.length})</span>
          </button>
          <button id="btn-coloring-save" className="btn-primary-sm" onClick={handleSave}>
            <Save size={18} />
            <span>Lưu tranh</span>
          </button>
        </div>
      </header>

      {toast && <div className="studio-toast">{toast}</div>}

      {showGallery && (
        <div className="gallery-drawer">
          <h3>🖼️ Phòng Tranh của {child.name}</h3>
          {child.coloringWorks.length === 0 ? (
            <p className="muted-text">Chưa có tranh nào được lưu. Bé tô màu xong hãy bấm "Lưu tranh" nhé!</p>
          ) : (
            <div className="gallery-grid">
              {child.coloringWorks.map((w) => {
                const meta = COLORING_PAGES.find((p) => p.id === w.pageId);
                return (
                  <button
                    key={w.id}
                    className="gallery-card"
                    onClick={() => {
                      playPop(soundEnabled);
                      setPageId(w.pageId);
                      setFills(w.fills);
                      setShowGallery(false);
                    }}
                  >
                    <span className="gallery-big-emoji">{meta?.emoji || '🎨'}</span>
                    <strong>{w.title}</strong>
                    <span>{Object.keys(w.fills).length} vùng màu</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 10 Page Selector */}
      <div className="backdrop-tabs">
        {COLORING_PAGES.map((p) => {
          const tierLocked = unlockedTier < p.requiredTier;
          const starLocked = !tierLocked && p.cost > 0 && !child.unlockedColorPages.includes(p.id);
          return (
            <button
              key={p.id}
              id={`color-page-${p.id}`}
              className={`pill-tab ${pageId === p.id ? 'active' : ''} ${tierLocked ? 'tier-locked' : ''}`}
              onClick={() => handleSelectPage(p.id, p.cost, p.requiredTier)}
            >
              <span>
                {p.emoji} {p.title}
              </span>
              {tierLocked ? (
                <span className="inline-lock">
                  <Lock size={11} /> {getRequiredCorrectForTier(p.requiredTier, unlockCorrectStep)} câu
                </span>
              ) : starLocked ? (
                <span className="inline-lock">
                  <Lock size={11} /> {p.cost}⭐
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="coloring-workspace">
        <div className="coloring-canvas-card">
          <p className="coloring-guide">👆 Chọn một màu vẽ rồi chạm vào từng phần trên tranh để tô màu nhé!</p>
          <div className="coloring-svg-wrap">
            {pageId === 'princess-page' && (
              <svg viewBox="0 0 360 360" className="coloring-svg">
                <rect x="0" y="0" width="360" height="360" rx="20" fill={getFill('bg', '#fff9fc')} onClick={() => paint('bg')} />
                <polygon points="55,55 63,75 85,77 68,90 73,110 55,99 37,110 42,90 25,77 47,75" fill={getFill('star1')} stroke="#334155" strokeWidth="3.5" strokeLinejoin="round" onClick={() => paint('star1')} />
                <polygon points="305,65 312,82 330,84 316,95 320,112 305,103 290,112 294,95 280,84 298,82" fill={getFill('star2')} stroke="#334155" strokeWidth="3.5" strokeLinejoin="round" onClick={() => paint('star2')} />
                <ellipse cx="180" cy="148" rx="68" ry="64" fill={getFill('hair')} stroke="#334155" strokeWidth="4" onClick={() => paint('hair')} />
                <polygon points="142,88 152,54 168,74 180,46 192,74 208,54 218,88" fill={getFill('crown')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('crown')} />
                <circle cx="180" cy="76" r="7" fill={getFill('crownGem')} stroke="#334155" strokeWidth="3" onClick={() => paint('crownGem')} />
                <circle cx="180" cy="138" r="44" fill={getFill('face')} stroke="#334155" strokeWidth="4" onClick={() => paint('face')} />
                <circle cx="164" cy="134" r="4.5" fill="#1e293b" />
                <circle cx="196" cy="134" r="4.5" fill="#1e293b" />
                <circle cx="155" cy="146" r="6" fill="#fda4af" opacity="0.65" />
                <circle cx="205" cy="146" r="6" fill="#fda4af" opacity="0.65" />
                <path d="M168 152 Q180 165 192 152" fill="none" stroke="#be123c" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="130" cy="202" r="22" fill={getFill('sleeveL')} stroke="#334155" strokeWidth="4" onClick={() => paint('sleeveL')} />
                <circle cx="230" cy="202" r="22" fill={getFill('sleeveR')} stroke="#334155" strokeWidth="4" onClick={() => paint('sleeveR')} />
                <path d="M148 184 L212 184 L204 236 L156 236 Z" fill={getFill('bodice')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('bodice')} />
                <rect x="150" y="228" width="60" height="16" rx="8" fill={getFill('ribbon')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('ribbon')} />
                <path d="M154 244 L206 244 L268 336 Q180 352 92 336 Z" fill={getFill('skirt')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('skirt')} />
                <path d="M180 306 C162 292 158 274 170 268 C176 265 180 272 180 272 C180 272 184 265 190 268 C202 274 198 292 180 306 Z" fill={getFill('dressHeart')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('dressHeart')} />
              </svg>
            )}

            {pageId === 'butterfly-page' && (
              <svg viewBox="0 0 360 360" className="coloring-svg">
                <rect x="0" y="0" width="360" height="360" rx="20" fill={getFill('bg', '#fff9fc')} onClick={() => paint('bg')} />
                <path d="M174 175 C95 65 25 90 42 175 C52 215 115 215 174 195 Z" fill={getFill('wingUL')} stroke="#334155" strokeWidth="4" onClick={() => paint('wingUL')} />
                <path d="M186 175 C265 65 335 90 318 175 C308 215 245 215 186 195 Z" fill={getFill('wingUR')} stroke="#334155" strokeWidth="4" onClick={() => paint('wingUR')} />
                <path d="M174 202 C105 215 62 278 102 312 C136 336 172 288 176 232 Z" fill={getFill('wingLL')} stroke="#334155" strokeWidth="4" onClick={() => paint('wingLL')} />
                <path d="M186 202 C255 215 298 278 258 312 C224 336 188 288 184 232 Z" fill={getFill('wingLR')} stroke="#334155" strokeWidth="4" onClick={() => paint('wingLR')} />
                <circle cx="96" cy="148" r="24" fill={getFill('spotUL')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('spotUL')} />
                <circle cx="264" cy="148" r="24" fill={getFill('spotUR')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('spotUR')} />
                <circle cx="122" cy="272" r="18" fill={getFill('spotLL')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('spotLL')} />
                <circle cx="238" cy="272" r="18" fill={getFill('spotLR')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('spotLR')} />
                <ellipse cx="180" cy="212" rx="18" ry="68" fill={getFill('body')} stroke="#334155" strokeWidth="4" onClick={() => paint('body')} />
                <circle cx="180" cy="126" r="24" fill={getFill('head')} stroke="#334155" strokeWidth="4" onClick={() => paint('head')} />
                <circle cx="171" cy="122" r="3.5" fill="#1e293b" />
                <circle cx="189" cy="122" r="3.5" fill="#1e293b" />
                <path d="M173 134 Q180 142 187 134" fill="none" stroke="#be123c" strokeWidth="3" strokeLinecap="round" />
                <path d="M168 104 Q148 70 136 74" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                <path d="M192 104 Q212 70 224 74" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                <circle cx="134" cy="74" r="7" fill={getFill('antL')} stroke="#334155" strokeWidth="3" onClick={() => paint('antL')} />
                <circle cx="226" cy="74" r="7" fill={getFill('antR')} stroke="#334155" strokeWidth="3" onClick={() => paint('antR')} />
              </svg>
            )}

            {pageId === 'unicorn-page' && (
              <svg viewBox="0 0 360 360" className="coloring-svg">
                <rect x="0" y="0" width="360" height="360" rx="20" fill={getFill('bg', '#fff9fc')} onClick={() => paint('bg')} />
                <path d="M40 240 A140 140 0 0 1 320 240" fill="none" stroke={getFill('arc1', '#e2e8f0')} strokeWidth="22" onClick={() => paint('arc1')} />
                <path d="M64 240 A116 116 0 0 1 296 240" fill="none" stroke={getFill('arc2', '#f1f5f9')} strokeWidth="22" onClick={() => paint('arc2')} />
                <path d="M126 118 C92 140 88 212 128 242 C145 212 152 162 156 126 Z" fill={getFill('mane')} stroke="#334155" strokeWidth="4" onClick={() => paint('mane')} />
                <polygon points="184,96 206,36 218,104" fill={getFill('horn')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('horn')} />
                <polygon points="148,118 138,76 174,104" fill={getFill('ear')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('ear')} />
                <path d="M124 218 L224 218 L244 330 L108 330 Z" fill={getFill('neck')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('neck')} />
                <ellipse cx="186" cy="166" rx="64" ry="52" fill={getFill('head')} stroke="#334155" strokeWidth="4" onClick={() => paint('head')} />
                <ellipse cx="238" cy="182" rx="34" ry="26" fill={getFill('snout')} stroke="#334155" strokeWidth="4" onClick={() => paint('snout')} />
                <circle cx="192" cy="154" r="6" fill="#1e293b" />
                <circle cx="246" cy="176" r="4" fill="#334155" />
                <path d="M226 194 Q242 204 254 192" fill="none" stroke="#be123c" strokeWidth="3.5" strokeLinecap="round" />
                <polygon points="174,248 182,268 204,270 187,283 192,304 174,292 156,304 161,283 144,270 166,268" fill={getFill('chestStar')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('chestStar')} />
              </svg>
            )}

            {pageId === 'castle-page' && (
              <svg viewBox="0 0 360 360" className="coloring-svg">
                <rect x="0" y="0" width="360" height="360" rx="20" fill={getFill('sky', '#fff9fc')} onClick={() => paint('sky')} />
                <rect x="0" y="286" width="360" height="74" fill={getFill('grass', '#f8fafc')} stroke="#334155" strokeWidth="3" onClick={() => paint('grass')} />
                <rect x="52" y="138" width="58" height="162" fill={getFill('towerL')} stroke="#334155" strokeWidth="4" onClick={() => paint('towerL')} />
                <rect x="250" y="138" width="58" height="162" fill={getFill('towerR')} stroke="#334155" strokeWidth="4" onClick={() => paint('towerR')} />
                <rect x="110" y="168" width="140" height="132" fill={getFill('mainWall')} stroke="#334155" strokeWidth="4" onClick={() => paint('mainWall')} />
                <rect x="148" y="100" width="64" height="68" fill={getFill('centerTower')} stroke="#334155" strokeWidth="4" onClick={() => paint('centerTower')} />
                <polygon points="44,138 81,72 118,138" fill={getFill('roofL')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('roofL')} />
                <polygon points="242,138 279,72 316,138" fill={getFill('roofR')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('roofR')} />
                <polygon points="138,100 180,34 222,100" fill={getFill('roofC')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('roofC')} />
                <path d="M150 300 L150 236 A30 30 0 0 1 210 236 L210 300 Z" fill={getFill('door')} stroke="#334155" strokeWidth="4" onClick={() => paint('door')} />
                <circle cx="81" cy="186" r="14" fill={getFill('winL')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('winL')} />
                <circle cx="279" cy="186" r="14" fill={getFill('winR')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('winR')} />
                <circle cx="180" cy="134" r="15" fill={getFill('winC')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('winC')} />
              </svg>
            )}

            {pageId === 'cat-page' && (
              <svg viewBox="0 0 360 360" className="coloring-svg">
                <rect x="0" y="0" width="360" height="360" rx="20" fill={getFill('bg', '#fff9fc')} onClick={() => paint('bg')} />
                <path d="M242 292 C312 292 316 205 270 202 C252 200 250 220 266 226 C286 232 282 268 240 270 Z" fill={getFill('tail')} stroke="#334155" strokeWidth="4" onClick={() => paint('tail')} />
                <ellipse cx="180" cy="264" rx="74" ry="62" fill={getFill('body')} stroke="#334155" strokeWidth="4" onClick={() => paint('body')} />
                <ellipse cx="180" cy="274" rx="42" ry="38" fill={getFill('belly')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('belly')} />
                <polygon points="108,144 102,78 158,116" fill={getFill('earL')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('earL')} />
                <polygon points="252,144 258,78 202,116" fill={getFill('earR')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('earR')} />
                <polygon points="150,104 158,66 172,86 180,60 188,86 202,66 210,104" fill={getFill('crown')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('crown')} />
                <ellipse cx="180" cy="158" rx="76" ry="60" fill={getFill('head')} stroke="#334155" strokeWidth="4" onClick={() => paint('head')} />
                <rect x="134" y="208" width="92" height="16" rx="8" fill={getFill('collar')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('collar')} />
                <circle cx="180" cy="226" r="12" fill={getFill('bell')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('bell')} />
                <circle cx="152" cy="154" r="6" fill="#1e293b" />
                <circle cx="208" cy="154" r="6" fill="#1e293b" />
                <polygon points="174,166 186,166 180,174" fill="#fb7185" />
                <path d="M168 180 Q180 190 192 180" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
              </svg>
            )}

            {pageId === 'cake-page' && (
              <svg viewBox="0 0 360 360" className="coloring-svg">
                <rect x="0" y="0" width="360" height="360" rx="20" fill={getFill('bg', '#fff9fc')} onClick={() => paint('bg')} />
                {/* Plate */}
                <ellipse cx="180" cy="316" rx="132" ry="20" fill={getFill('plate')} stroke="#334155" strokeWidth="4" onClick={() => paint('plate')} />
                {/* Bottom Tier */}
                <rect x="74" y="236" width="212" height="74" rx="14" fill={getFill('tier1')} stroke="#334155" strokeWidth="4" onClick={() => paint('tier1')} />
                <path d="M74 252 Q100 274 128 252 Q154 274 180 252 Q206 274 232 252 Q258 274 286 252 L286 236 L74 236 Z" fill={getFill('frost1')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('frost1')} />
                {/* Middle Tier */}
                <rect x="104" y="168" width="152" height="68" rx="14" fill={getFill('tier2')} stroke="#334155" strokeWidth="4" onClick={() => paint('tier2')} />
                <path d="M104 184 Q129 202 154 184 Q180 202 206 184 Q231 202 256 184 L256 168 L104 168 Z" fill={getFill('frost2')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('frost2')} />
                {/* Top Tier */}
                <rect x="136" y="114" width="88" height="54" rx="12" fill={getFill('tier3')} stroke="#334155" strokeWidth="4" onClick={() => paint('tier3')} />
                {/* Candles */}
                <rect x="154" y="72" width="12" height="42" rx="4" fill={getFill('candle1')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('candle1')} />
                <rect x="194" y="72" width="12" height="42" rx="4" fill={getFill('candle2')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('candle2')} />
                <ellipse cx="160" cy="56" rx="8" ry="14" fill={getFill('flame1')} stroke="#334155" strokeWidth="3" onClick={() => paint('flame1')} />
                <ellipse cx="200" cy="56" rx="8" ry="14" fill={getFill('flame2')} stroke="#334155" strokeWidth="3" onClick={() => paint('flame2')} />
                {/* Cherries */}
                <circle cx="120" cy="282" r="12" fill={getFill('dot1')} stroke="#334155" strokeWidth="3" onClick={() => paint('dot1')} />
                <circle cx="180" cy="282" r="12" fill={getFill('dot2')} stroke="#334155" strokeWidth="3" onClick={() => paint('dot2')} />
                <circle cx="240" cy="282" r="12" fill={getFill('dot3')} stroke="#334155" strokeWidth="3" onClick={() => paint('dot3')} />
              </svg>
            )}

            {pageId === 'mermaid-page' && (
              <svg viewBox="0 0 360 360" className="coloring-svg">
                <rect x="0" y="0" width="360" height="360" rx="20" fill={getFill('ocean', '#f0f9ff')} onClick={() => paint('ocean')} />
                {/* Bubbles */}
                <circle cx="62" cy="86" r="16" fill={getFill('bub1')} stroke="#334155" strokeWidth="3" onClick={() => paint('bub1')} />
                <circle cx="298" cy="112" r="20" fill={getFill('bub2')} stroke="#334155" strokeWidth="3" onClick={() => paint('bub2')} />
                {/* Hair */}
                <path d="M116 120 C90 175 112 224 148 216 L212 216 C248 224 270 175 244 120 C230 62 130 62 116 120 Z" fill={getFill('hair')} stroke="#334155" strokeWidth="4" onClick={() => paint('hair')} />
                {/* Tail */}
                <path d="M148 214 L212 214 C216 266 244 294 276 296 C252 326 206 322 182 292 C152 292 142 252 148 214 Z" fill={getFill('tail')} stroke="#334155" strokeWidth="4" onClick={() => paint('tail')} />
                <path d="M266 292 C304 268 326 292 308 320 C292 342 262 332 252 306 Z" fill={getFill('fin')} stroke="#334155" strokeWidth="4" onClick={() => paint('fin')} />
                {/* Torso & Shell Top */}
                <rect x="150" y="162" width="60" height="54" rx="18" fill={getFill('skin')} stroke="#334155" strokeWidth="4" onClick={() => paint('skin')} />
                <circle cx="166" cy="184" r="14" fill={getFill('shellL')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('shellL')} />
                <circle cx="194" cy="184" r="14" fill={getFill('shellR')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('shellR')} />
                {/* Face */}
                <circle cx="180" cy="122" r="42" fill={getFill('face')} stroke="#334155" strokeWidth="4" onClick={() => paint('face')} />
                <circle cx="165" cy="118" r="4.5" fill="#1e293b" />
                <circle cx="195" cy="118" r="4.5" fill="#1e293b" />
                <path d="M168 134 Q180 146 192 134" fill="none" stroke="#be123c" strokeWidth="3.5" strokeLinecap="round" />
                {/* Starfish Hair Clip */}
                <polygon points="212,78 218,92 234,94 222,104 225,118 212,110 199,118 202,104 190,94 206,92" fill={getFill('starfish')} stroke="#334155" strokeWidth="3" onClick={() => paint('starfish')} />
              </svg>
            )}

            {pageId === 'rainbow-page' && (
              <svg viewBox="0 0 360 360" className="coloring-svg">
                <rect x="0" y="0" width="360" height="360" rx="20" fill={getFill('sky', '#fff9fc')} onClick={() => paint('sky')} />
                {/* Sun */}
                <circle cx="290" cy="70" r="34" fill={getFill('sun')} stroke="#334155" strokeWidth="4" onClick={() => paint('sun')} />
                {/* 4 Rainbow Bands */}
                <path d="M40 250 A140 140 0 0 1 320 250" fill="none" stroke={getFill('band1', '#e2e8f0')} strokeWidth="24" onClick={() => paint('band1')} />
                <path d="M64 250 A116 116 0 0 1 296 250" fill="none" stroke={getFill('band2', '#f1f5f9')} strokeWidth="24" onClick={() => paint('band2')} />
                <path d="M88 250 A92 92 0 0 1 272 250" fill="none" stroke={getFill('band3', '#e2e8f0')} strokeWidth="24" onClick={() => paint('band3')} />
                <path d="M112 250 A68 68 0 0 1 248 250" fill="none" stroke={getFill('band4', '#f1f5f9')} strokeWidth="24" onClick={() => paint('band4')} />
                {/* Left & Right Smiling Clouds */}
                <path d="M36 278 C20 278 16 250 36 244 C42 222 76 218 88 236 C108 232 122 250 114 268 C116 278 104 284 94 282 L44 282 Z" fill={getFill('cloudL')} stroke="#334155" strokeWidth="4" onClick={() => paint('cloudL')} />
                <path d="M246 278 C230 278 226 250 246 244 C252 222 286 218 298 236 C318 232 332 250 324 268 C326 278 314 284 304 282 L254 282 Z" fill={getFill('cloudR')} stroke="#334155" strokeWidth="4" onClick={() => paint('cloudR')} />
                <circle cx="58" cy="256" r="3.5" fill="#1e293b" />
                <circle cx="80" cy="256" r="3.5" fill="#1e293b" />
                <path d="M62 266 Q69 273 76 266" fill="none" stroke="#be123c" strokeWidth="3" strokeLinecap="round" />
                <circle cx="268" cy="256" r="3.5" fill="#1e293b" />
                <circle cx="290" cy="256" r="3.5" fill="#1e293b" />
                <path d="M272 266 Q279 273 286 266" fill="none" stroke="#be123c" strokeWidth="3" strokeLinecap="round" />
              </svg>
            )}

            {pageId === 'carriage-page' && (
              <svg viewBox="0 0 360 360" className="coloring-svg">
                <rect x="0" y="0" width="360" height="360" rx="20" fill={getFill('sky', '#fff9fc')} onClick={() => paint('sky')} />
                <rect x="0" y="294" width="360" height="66" fill={getFill('road', '#f8fafc')} stroke="#334155" strokeWidth="3" onClick={() => paint('road')} />
                {/* Crown Roof */}
                <polygon points="148,108 156,74 170,92 180,68 190,92 204,74 212,108" fill={getFill('crown')} stroke="#334155" strokeWidth="4" strokeLinejoin="round" onClick={() => paint('crown')} />
                {/* Pumpkin Body */}
                <ellipse cx="180" cy="204" rx="108" ry="84" fill={getFill('bodyOuter')} stroke="#334155" strokeWidth="4" onClick={() => paint('bodyOuter')} />
                <ellipse cx="180" cy="204" rx="68" ry="84" fill={getFill('bodyMid')} stroke="#334155" strokeWidth="4" onClick={() => paint('bodyMid')} />
                {/* Window */}
                <rect x="148" y="156" width="64" height="68" rx="20" fill={getFill('window')} stroke="#334155" strokeWidth="4" onClick={() => paint('window')} />
                {/* Wheels */}
                <circle cx="104" cy="284" r="36" fill={getFill('wheelL')} stroke="#334155" strokeWidth="5" onClick={() => paint('wheelL')} />
                <circle cx="104" cy="284" r="14" fill={getFill('hubL')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('hubL')} />
                <circle cx="256" cy="284" r="36" fill={getFill('wheelR')} stroke="#334155" strokeWidth="5" onClick={() => paint('wheelR')} />
                <circle cx="256" cy="284" r="14" fill={getFill('hubR')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('hubR')} />
              </svg>
            )}

            {pageId === 'teddy-page' && (
              <svg viewBox="0 0 360 360" className="coloring-svg">
                <rect x="0" y="0" width="360" height="360" rx="20" fill={getFill('bg', '#fff9fc')} onClick={() => paint('bg')} />
                {/* Ears */}
                <circle cx="114" cy="90" r="32" fill={getFill('earL')} stroke="#334155" strokeWidth="4" onClick={() => paint('earL')} />
                <circle cx="114" cy="90" r="16" fill={getFill('earInL')} stroke="#334155" strokeWidth="3" onClick={() => paint('earInL')} />
                <circle cx="246" cy="90" r="32" fill={getFill('earR')} stroke="#334155" strokeWidth="4" onClick={() => paint('earR')} />
                <circle cx="246" cy="90" r="16" fill={getFill('earInR')} stroke="#334155" strokeWidth="3" onClick={() => paint('earInR')} />
                {/* Body & Feet */}
                <ellipse cx="180" cy="254" rx="74" ry="70" fill={getFill('body')} stroke="#334155" strokeWidth="4" onClick={() => paint('body')} />
                <circle cx="118" cy="304" r="28" fill={getFill('footL')} stroke="#334155" strokeWidth="4" onClick={() => paint('footL')} />
                <circle cx="242" cy="304" r="28" fill={getFill('footR')} stroke="#334155" strokeWidth="4" onClick={() => paint('footR')} />
                {/* Arms */}
                <ellipse cx="110" cy="232" rx="24" ry="40" transform="rotate(24 110 232)" fill={getFill('armL')} stroke="#334155" strokeWidth="4" onClick={() => paint('armL')} />
                <ellipse cx="250" cy="232" rx="24" ry="40" transform="rotate(-24 250 232)" fill={getFill('armR')} stroke="#334155" strokeWidth="4" onClick={() => paint('armR')} />
                {/* Head & Muzzle */}
                <circle cx="180" cy="144" r="68" fill={getFill('head')} stroke="#334155" strokeWidth="4" onClick={() => paint('head')} />
                <ellipse cx="180" cy="166" rx="30" ry="22" fill={getFill('muzzle')} stroke="#334155" strokeWidth="3.5" onClick={() => paint('muzzle')} />
                <circle cx="154" cy="134" r="6" fill="#1e293b" />
                <circle cx="206" cy="134" r="6" fill="#1e293b" />
                <ellipse cx="180" cy="158" rx="9" ry="6" fill="#334155" />
                <path d="M168 172 Q180 182 192 172" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
                {/* Big Heart Held */}
                <path d="M180 286 C140 262 134 232 154 222 C166 216 176 226 180 234 C184 226 194 216 206 222 C226 232 220 262 180 286 Z" fill={getFill('heart')} stroke="#334155" strokeWidth="4" onClick={() => paint('heart')} />
              </svg>
            )}
          </div>
        </div>

        <aside className="palette-panel">
          <h3>Hộp Bút Màu ({COLORING_PALETTE.length} màu)</h3>
          <div className="palette-grid">
            {COLORING_PALETTE.map((c) => {
              const tierLocked = unlockedTier < c.requiredTier;
              const unlocked = !tierLocked && (c.cost === 0 || child.unlockedSpecialColors.includes(c.id));
              const selected = unlocked && activeColor === c.hex;
              return (
                <button
                  key={c.id}
                  id={`swatch-${c.id}`}
                  className={`swatch-btn ${selected ? 'selected' : ''} ${!unlocked ? 'locked' : ''}`}
                  onClick={() => handleSelectColor(c.id, c.hex, c.cost, c.requiredTier)}
                  title={c.name}
                >
                  <span className="swatch-dot" style={{ backgroundColor: c.hex }} />
                  <span className="swatch-name">{c.name}</span>
                  {tierLocked ? (
                    <span className="unlock-pill tier-badge">
                      <Lock size={9} /> {getRequiredCorrectForTier(c.requiredTier, unlockCorrectStep)} câu
                    </span>
                  ) : !unlocked ? (
                    <span className="unlock-pill">
                      <Lock size={9} /> {c.cost}⭐
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="palette-actions">
            <button
              className="btn-tool"
              onClick={() => {
                playClick(soundEnabled);
                setActiveColor('#ffffff');
              }}
            >
              <Eraser size={16} /> Tẩy trắng
            </button>
            <button
              className="btn-tool"
              onClick={() => {
                playClick(soundEnabled);
                setFills({});
              }}
            >
              <RotateCcw size={16} /> Tô lại
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
