import React, { useState } from 'react';
import { ArrowLeft, Eraser, FolderOpen, Lock, RotateCcw, Save, Trash2 } from 'lucide-react';
import { ChildProfile, SavedVoxelBuild } from '../types';
import {
  VOXEL_BACKDROPS,
  VOXEL_BLOCKS,
  VOXEL_COLS,
  VOXEL_ROWS,
  createStarterVoxelTemplate,
} from '../data/creativeAssets';
import { playClick, playFanfare, playPop } from '../utils/sound';

interface VoxelBuilderProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onUnlockBlock: (blockId: string, cost: number) => void;
  onSaveBuild: (build: SavedVoxelBuild) => void;
}

export const VoxelBuilder: React.FC<VoxelBuilderProps> = ({
  child,
  soundEnabled,
  onBack,
  onUnlockBlock,
  onSaveBuild,
}) => {
  const [backdropId, setBackdropId] = useState(VOXEL_BACKDROPS[0].id);
  const [grid, setGrid] = useState<string[]>(() => createStarterVoxelTemplate('rocket'));
  const [history, setHistory] = useState<string[][]>([]);
  const [selectedBlock, setSelectedBlock] = useState<string>('stone');
  const [eraseMode, setEraseMode] = useState(false);
  const [isPainting, setIsPainting] = useState(false);
  const [toast, setToast] = useState('');
  const [showGallery, setShowGallery] = useState(false);

  const backdrop = VOXEL_BACKDROPS.find((b) => b.id === backdropId) || VOXEL_BACKDROPS[0];

  const flashToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const applyCell = (cellIdx: number, pushHistory = false) => {
    const value = eraseMode ? '' : selectedBlock;
    if (grid[cellIdx] === value) return;
    if (pushHistory) {
      setHistory((prev) => [...prev.slice(-15), [...grid]]);
    }
    playPop(soundEnabled);
    setGrid((prev) => {
      const next = [...prev];
      next[cellIdx] = value;
      return next;
    });
  };

  const handleSelectBlock = (blockId: string, cost: number) => {
    const unlocked = cost === 0 || child.unlockedBlocks.includes(blockId);
    if (!unlocked) {
      if (child.currency < cost) {
        flashToast(`Cần ${cost} 💎 để mở khóa khối siêu cấp này! Làm thêm nhiệm vụ nhé Chỉ huy!`);
        return;
      }
      playFanfare(soundEnabled);
      onUnlockBlock(blockId, cost);
      setSelectedBlock(blockId);
      setEraseMode(false);
      flashToast('💎 Đã mở khóa khối xây dựng mới!');
      return;
    }
    playClick(soundEnabled);
    setSelectedBlock(blockId);
    setEraseMode(false);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    playClick(soundEnabled);
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setGrid(prev);
  };

  const loadTemplate = (kind: 'house' | 'rocket' | 'empty') => {
    playClick(soundEnabled);
    setHistory((prev) => [...prev.slice(-15), [...grid]]);
    setGrid(createStarterVoxelTemplate(kind));
  };

  const handleSave = () => {
    playFanfare(soundEnabled);
    onSaveBuild({
      id: `vox-${Date.now()}`,
      title: `Công trình #${child.voxelBuilds.length + 1}`,
      backdropId,
      grid: [...grid],
      savedAt: Date.now(),
    });
    flashToast('🚀 Đã lưu công trình vào Kho Căn Cứ!');
  };

  return (
    <div
      className="studio-shell theme-space"
      onPointerUp={() => setIsPainting(false)}
      onPointerLeave={() => setIsPainting(false)}
    >
      <header className="studio-topbar">
        <button id="btn-voxel-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2 className="studio-title">🧱 Xưởng Xây Khối Vũ Trụ</h2>
        <div className="studio-header-right">
          <span className="currency-badge">💎 {child.currency}</span>
          <button
            id="btn-voxel-gallery"
            className="btn-secondary-sm"
            onClick={() => setShowGallery((v) => !v)}
          >
            <FolderOpen size={18} />
            <span>Kho ({child.voxelBuilds.length})</span>
          </button>
          <button id="btn-voxel-save" className="btn-primary-sm" onClick={handleSave}>
            <Save size={18} />
            <span>Lưu công trình</span>
          </button>
        </div>
      </header>

      {toast && <div className="studio-toast">{toast}</div>}

      {showGallery && (
        <div className="gallery-drawer">
          <h3>🏗️ Công trình đã lưu của {child.name}</h3>
          {child.voxelBuilds.length === 0 ? (
            <p className="muted-text">Chưa có công trình nào. Xây xong bấm "Lưu công trình" nhé Chỉ huy!</p>
          ) : (
            <div className="gallery-grid">
              {child.voxelBuilds.map((b) => (
                <button
                  key={b.id}
                  className="gallery-card"
                  onClick={() => {
                    playPop(soundEnabled);
                    setBackdropId(b.backdropId);
                    setGrid(b.grid);
                    setShowGallery(false);
                  }}
                >
                  <span className="gallery-big-emoji">🧱</span>
                  <strong>{b.title}</strong>
                  <span>{b.grid.filter(Boolean).length} khối</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="voxel-toolbar">
        <div className="backdrop-tabs">
          {VOXEL_BACKDROPS.map((b) => (
            <button
              key={b.id}
              className={`pill-tab ${backdropId === b.id ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setBackdropId(b.id);
              }}
            >
              {b.name}
            </button>
          ))}
        </div>
        <div className="voxel-quick-actions">
          <button className="btn-tool" onClick={() => loadTemplate('rocket')}>
            🚀 Mẫu Tên Lửa
          </button>
          <button className="btn-tool" onClick={() => loadTemplate('house')}>
            🏡 Mẫu Nhà Khối
          </button>
          <button className="btn-tool" onClick={() => loadTemplate('empty')}>
            <Trash2 size={15} /> Mặt bằng trống
          </button>
          <button className="btn-tool" onClick={handleUndo} disabled={history.length === 0}>
            <RotateCcw size={15} /> Hoàn tác
          </button>
        </div>
      </div>

      <div className="voxel-workspace">
        <div className="voxel-stage-wrap">
          <div
            className="voxel-grid"
            style={{
              background: backdrop.bg,
              gridTemplateColumns: `repeat(${VOXEL_COLS}, 1fr)`,
              gridTemplateRows: `repeat(${VOXEL_ROWS}, 1fr)`,
            }}
          >
            {grid.map((cellBlockId, idx) => {
              const block = cellBlockId ? VOXEL_BLOCKS.find((b) => b.id === cellBlockId) : null;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`voxel-cell ${block ? 'has-block' : ''} ${block?.pattern ? `pat-${block.pattern}` : ''}`}
                  style={
                    block
                      ? {
                          backgroundColor: block.color,
                          borderColor: block.borderColor,
                          boxShadow: `inset 0 5px 0 ${block.topAccent}`,
                        }
                      : undefined
                  }
                  onPointerDown={() => {
                    setIsPainting(true);
                    applyCell(idx, true);
                  }}
                  onPointerEnter={() => {
                    if (isPainting) applyCell(idx, false);
                  }}
                  aria-label={`Ô ${idx + 1}`}
                />
              );
            })}
          </div>
          <p className="voxel-hint">
            💡 Chạm hoặc giữ chuột kéo để đặt khối liên tiếp! Đổi sang nút Đập khối để xóa ô thừa.
          </p>
        </div>

        <aside className="voxel-inventory">
          <div className="inv-header">
            <h3>Kho Khối Vật Liệu</h3>
            <button
              id="btn-voxel-erase"
              className={`btn-tool ${eraseMode ? 'active-tool' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setEraseMode((e) => !e);
              }}
            >
              <Eraser size={16} /> {eraseMode ? 'Đang đập khối' : 'Đập khối'}
            </button>
          </div>
          <div className="voxel-block-list">
            {VOXEL_BLOCKS.map((blk) => {
              const unlocked = blk.cost === 0 || child.unlockedBlocks.includes(blk.id);
              const isSelected = !eraseMode && selectedBlock === blk.id && unlocked;
              return (
                <button
                  key={blk.id}
                  id={`voxel-block-${blk.id}`}
                  className={`block-tile ${isSelected ? 'selected' : ''} ${!unlocked ? 'locked' : ''}`}
                  onClick={() => handleSelectBlock(blk.id, blk.cost)}
                >
                  <span
                    className="block-swatch"
                    style={{
                      backgroundColor: blk.color,
                      borderColor: blk.borderColor,
                      boxShadow: `inset 0 5px 0 ${blk.topAccent}`,
                    }}
                  />
                  <span className="block-name">{blk.name}</span>
                  {!unlocked && (
                    <span className="unlock-pill">
                      <Lock size={10} /> {blk.cost}💎
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
