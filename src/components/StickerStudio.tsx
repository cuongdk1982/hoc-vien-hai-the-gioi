import React, { useRef, useState } from 'react';
import { ArrowLeft, Lock, Plus, Minus, RotateCw, Save, Trash2, FolderOpen } from 'lucide-react';
import { ChildProfile, PlacedSticker, SavedStickerScene } from '../types';
import { PRINCESS_STICKERS, STICKER_BACKDROPS } from '../data/creativeAssets';
import { getRequiredCorrectForTier } from '../data/defaultState';
import { playClick, playFanfare, playPop } from '../utils/sound';

interface StickerStudioProps {
  child: ChildProfile;
  unlockedTier: number;
  unlockCorrectStep: number;
  soundEnabled: boolean;
  onBack: () => void;
  onUnlockSticker: (stickerId: string, cost: number) => void;
  onSaveScene: (scene: SavedStickerScene) => void;
}

export const StickerStudio: React.FC<StickerStudioProps> = ({
  child,
  unlockedTier,
  unlockCorrectStep,
  soundEnabled,
  onBack,
  onUnlockSticker,
  onSaveScene,
}) => {
  const [backdropId, setBackdropId] = useState(STICKER_BACKDROPS[0].id);
  const [stickers, setStickers] = useState<PlacedSticker[]>([
    { id: 'init-1', stickerId: 'princess', x: 50, y: 62, scale: 1.25, rotation: 0 },
    { id: 'init-2', stickerId: 'rainbow', x: 25, y: 26, scale: 1.15, rotation: -6 },
  ]);
  const [selectedPlacedId, setSelectedPlacedId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const [showGallery, setShowGallery] = useState(false);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const activeBackdrop = STICKER_BACKDROPS.find((b) => b.id === backdropId) || STICKER_BACKDROPS[0];

  const flashToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleSelectBackdrop = (id: string, requiredTier: number) => {
    if (unlockedTier < requiredTier) {
      const req = getRequiredCorrectForTier(requiredTier, unlockCorrectStep);
      flashToast(`🔒 Cần trả lời đúng tổng cộng ${req} câu hỏi (Chặng ${requiredTier}) để mở khung cảnh này!`);
      return;
    }
    playClick(soundEnabled);
    setBackdropId(id);
  };

  const handleStickerTap = (stickerId: string, cost: number, requiredTier: number) => {
    if (unlockedTier < requiredTier) {
      const req = getRequiredCorrectForTier(requiredTier, unlockCorrectStep);
      flashToast(`🔒 Trả lời đúng tổng cộng ${req} câu hỏi để mở khóa Chặng ${requiredTier} cho sticker này nhé!`);
      return;
    }
    const unlocked = cost === 0 || child.unlockedStickers.includes(stickerId);
    if (!unlocked) {
      if (child.currency < cost) {
        flashToast(`Cần ${cost} ⭐ để mở khóa sticker này nhé! Con làm thêm bài tập nha!`);
        return;
      }
      playFanfare(soundEnabled);
      onUnlockSticker(stickerId, cost);
      flashToast('🎉 Đã mở khóa sticker mới!');
      return;
    }

    playPop(soundEnabled);
    const newItem: PlacedSticker = {
      id: `st-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      stickerId,
      x: 24 + Math.random() * 52,
      y: 24 + Math.random() * 52,
      scale: 1,
      rotation: 0,
    };
    setStickers((prev) => [...prev, newItem]);
    setSelectedPlacedId(newItem.id);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingId || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(6, Math.min(94, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(8, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));
    setStickers((prev) => prev.map((s) => (s.id === draggingId ? { ...s, x, y } : s)));
  };

  const updateSelected = (updater: (s: PlacedSticker) => PlacedSticker) => {
    if (!selectedPlacedId) return;
    playClick(soundEnabled);
    setStickers((prev) => prev.map((s) => (s.id === selectedPlacedId ? updater(s) : s)));
  };

  const removeSelected = () => {
    if (!selectedPlacedId) return;
    playClick(soundEnabled);
    setStickers((prev) => prev.filter((s) => s.id !== selectedPlacedId));
    setSelectedPlacedId(null);
  };

  const handleSave = () => {
    playFanfare(soundEnabled);
    const scene: SavedStickerScene = {
      id: `scene-${Date.now()}`,
      title: `${activeBackdrop.name} #${child.stickerScenes.length + 1}`,
      backdropId,
      stickers,
      savedAt: Date.now(),
    };
    onSaveScene(scene);
    flashToast('💖 Đã lưu bức tranh Sticker vào bộ sưu tập!');
  };

  const handleLoadScene = (scene: SavedStickerScene) => {
    playPop(soundEnabled);
    setBackdropId(scene.backdropId);
    setStickers(scene.stickers);
    setSelectedPlacedId(null);
    setShowGallery(false);
  };

  return (
    <div className="studio-shell theme-princess">
      <header className="studio-topbar">
        <button id="btn-sticker-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2 className="studio-title">✨ Sổ Dán Sticker ({PRINCESS_STICKERS.length} mẫu)</h2>
        <div className="studio-header-right">
          <span className="currency-badge">⭐ {child.currency}</span>
          <span className="count-pill">Chặng {unlockedTier}/4</span>
          <button
            id="btn-sticker-gallery"
            className="btn-secondary-sm"
            onClick={() => setShowGallery((v) => !v)}
          >
            <FolderOpen size={18} />
            <span>Đã lưu ({child.stickerScenes.length})</span>
          </button>
          <button id="btn-sticker-save" className="btn-primary-sm" onClick={handleSave}>
            <Save size={18} />
            <span>Lưu tranh</span>
          </button>
        </div>
      </header>

      {toast && <div className="studio-toast">{toast}</div>}

      {showGallery && (
        <div className="gallery-drawer">
          <h3>🖼️ Tranh Sticker đã lưu của {child.name}</h3>
          {child.stickerScenes.length === 0 ? (
            <p className="muted-text">Chưa có tranh nào được lưu. Bé hãy dán sticker rồi bấm "Lưu tranh" nhé!</p>
          ) : (
            <div className="gallery-grid">
              {child.stickerScenes.map((sc) => (
                <button key={sc.id} className="gallery-card" onClick={() => handleLoadScene(sc)}>
                  <div className="gallery-preview-emojis">
                    {sc.stickers.slice(0, 5).map((st) => {
                      const found = PRINCESS_STICKERS.find((p) => p.id === st.stickerId);
                      return <span key={st.id}>{found?.emoji || '⭐'}</span>;
                    })}
                  </div>
                  <strong>{sc.title}</strong>
                  <span>{sc.stickers.length} sticker</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="sticker-workspace">
        <div className="sticker-canvas-col">
          <div className="backdrop-tabs">
            {STICKER_BACKDROPS.map((b) => {
              const tierLocked = unlockedTier < b.requiredTier;
              return (
                <button
                  key={b.id}
                  className={`pill-tab ${backdropId === b.id ? 'active' : ''} ${tierLocked ? 'tier-locked' : ''}`}
                  onClick={() => handleSelectBackdrop(b.id, b.requiredTier)}
                >
                  <span>{b.name}</span>
                  {tierLocked && (
                    <span className="inline-lock">
                      <Lock size={11} /> {getRequiredCorrectForTier(b.requiredTier, unlockCorrectStep)} câu
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            ref={canvasRef}
            className="sticker-canvas"
            style={{ background: activeBackdrop.gradient }}
            onPointerMove={handlePointerMove}
            onPointerUp={() => setDraggingId(null)}
            onPointerLeave={() => setDraggingId(null)}
            onClick={(e) => {
              if (e.target === canvasRef.current) setSelectedPlacedId(null);
            }}
          >
            <div className="canvas-decor-row" aria-hidden="true">
              {activeBackdrop.decorEmojis.map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>

            {stickers.map((item) => {
              const meta = PRINCESS_STICKERS.find((s) => s.id === item.stickerId);
              const isSelected = selectedPlacedId === item.id;
              return (
                <div
                  key={item.id}
                  className={`placed-sticker ${isSelected ? 'is-selected' : ''}`}
                  style={{
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    transform: `translate(-50%, -50%) scale(${item.scale}) rotate(${item.rotation}deg)`,
                  }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setSelectedPlacedId(item.id);
                    setDraggingId(item.id);
                  }}
                  title="Kéo để di chuyển sticker"
                >
                  {meta?.emoji || '⭐'}
                </div>
              );
            })}
          </div>

          <div className="sticker-controls-bar">
            {selectedPlacedId ? (
              <>
                <span className="control-hint">Đang chọn:</span>
                <button
                  className="btn-tool"
                  onClick={() => updateSelected((s) => ({ ...s, scale: Math.min(2.2, s.scale + 0.2) }))}
                >
                  <Plus size={16} /> To
                </button>
                <button
                  className="btn-tool"
                  onClick={() => updateSelected((s) => ({ ...s, scale: Math.max(0.5, s.scale - 0.2) }))}
                >
                  <Minus size={16} /> Nhỏ
                </button>
                <button
                  className="btn-tool"
                  onClick={() => updateSelected((s) => ({ ...s, rotation: (s.rotation + 20) % 360 }))}
                >
                  <RotateCw size={16} /> Xoay
                </button>
                <button className="btn-tool btn-danger-soft" onClick={removeSelected}>
                  <Trash2 size={16} /> Gỡ
                </button>
              </>
            ) : (
              <span className="control-hint">
                💡 Chạm sticker để dán lên tranh, rồi kéo thả tự do! Học thêm để mở khóa Chặng 2–4 nhé!
              </span>
            )}
            <button
              className="btn-tool ml-auto"
              onClick={() => {
                playClick(soundEnabled);
                setStickers([]);
                setSelectedPlacedId(null);
              }}
            >
              Xóa hết
            </button>
          </div>
        </div>

        <aside className="sticker-tray">
          <h3>Kho Sticker ({PRINCESS_STICKERS.length} mẫu)</h3>
          <div className="sticker-grid">
            {PRINCESS_STICKERS.map((st) => {
              const tierLocked = unlockedTier < st.requiredTier;
              const unlocked = !tierLocked && (st.cost === 0 || child.unlockedStickers.includes(st.id));
              return (
                <button
                  key={st.id}
                  id={`sticker-item-${st.id}`}
                  className={`sticker-tile ${unlocked ? '' : 'locked'}`}
                  onClick={() => handleStickerTap(st.id, st.cost, st.requiredTier)}
                >
                  <span className="sticker-emoji">{st.emoji}</span>
                  <span className="sticker-label">{st.label}</span>
                  {tierLocked ? (
                    <span className="unlock-pill tier-badge">
                      <Lock size={10} /> {getRequiredCorrectForTier(st.requiredTier, unlockCorrectStep)} câu
                    </span>
                  ) : !unlocked ? (
                    <span className="unlock-pill">
                      <Lock size={10} /> {st.cost}⭐
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
