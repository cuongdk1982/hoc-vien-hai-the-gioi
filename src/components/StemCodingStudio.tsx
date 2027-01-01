import React, { useEffect, useState } from 'react';
import { ArrowLeft, Cpu, Sparkles } from 'lucide-react';
import { ChildProfile } from '../types';
import { StemRobotGame } from './StemRobotGame';
import {
  BubbleShipGame,
  MysteryBeadsGame,
  ScienceBalanceGame,
} from './StemScienceAndShip';
import { KidsAiStudio } from './KidsAiStudio';
import { playClick, stopSpeaking } from '../utils/sound';

interface StemCodingStudioProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onAwardLearning: (correct: number, total: number, earned: number, label: string) => void;
}

export const StemCodingStudio: React.FC<StemCodingStudioProps> = ({
  child,
  soundEnabled,
  onBack,
  onAwardLearning,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';

  const [tab, setTab] = useState<'robot' | 'ai' | 'balance' | 'beads' | 'ship'>('robot');
  const [rewardToast, setRewardToast] = useState<string>('');

  useEffect(() => () => stopSpeaking(), []);

  const handleFinishIsland = (
    correct: number,
    total: number,
    earned: number,
    label: string
  ) => {
    onAwardLearning(correct, total, earned, label);
    setRewardToast(`🎉 Hoan hô! Hoàn thành "${label}" → Nhận +${earned} ${currencyEmoji}!`);
    window.setTimeout(() => setRewardToast(''), 4500);
  };

  return (
    <div className={`studio-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="studio-topbar">
        <button
          id="btn-stem-studio-back"
          className="btn-icon-text"
          onClick={() => {
            stopSpeaking();
            onBack();
          }}
        >
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2>
          <Cpu size={20} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          🤖 Đảo Lập Trình Robot, AI &amp; STEM ({child.ageTrack === 'age6' ? '5 tuổi' : 'Lớp 3'})
        </h2>
        <div className="metric-pill highlight-currency">
          <span>{currencyEmoji}</span>
          <strong>{child.currency}</strong>
        </div>
      </header>

      <div className="lab-tabs-bar">
        <button
          id="stem-tab-robot"
          className={`mode-pill-btn ${tab === 'robot' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('robot');
          }}
        >
          🤖 Robot Lập Trình &amp; Sửa Lỗi
        </button>
        <button
          id="stem-tab-ai"
          className={`mode-pill-btn ${tab === 'ai' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('ai');
          }}
        >
          🧠 Khám Phá AI Nhí (Vẽ &amp; Dạy Robot)
        </button>
        <button
          id="stem-tab-balance"
          className={`mode-pill-btn ${tab === 'balance' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('balance');
          }}
        >
          ⚖️ Cân Khoa Học
        </button>
        <button
          id="stem-tab-beads"
          className={`mode-pill-btn ${tab === 'beads' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('beads');
          }}
        >
          📿 Chuỗi Hạt Bí Ẩn
        </button>
        <button
          id="stem-tab-ship"
          className={`mode-pill-btn ${tab === 'ship' ? 'active' : ''}`}
          onClick={() => {
            playClick(soundEnabled);
            setTab('ship');
          }}
        >
          {isSpace ? '🚀 Tàu Bắn Bóng' : '🏴‍☠️ Tàu Bắn Bóng'}
        </button>
      </div>

      {rewardToast && (
        <div className="lab-main-wrap" style={{ paddingBottom: 0 }}>
          <div className="tm-feedback correct" style={{ justifyContent: 'center' }}>
            <Sparkles size={18} /> <strong>{rewardToast}</strong>
          </div>
        </div>
      )}

      <main className="lab-main-wrap">
        {tab === 'robot' && (
          <StemRobotGame
            track={child.ageTrack}
            isSpace={isSpace}
            soundEnabled={soundEnabled}
            onFinishIsland={handleFinishIsland}
          />
        )}
        {tab === 'ai' && (
          <KidsAiStudio
            ageTrack={child.ageTrack}
            isSpace={isSpace}
            soundEnabled={soundEnabled}
            onComplete={handleFinishIsland}
          />
        )}
        {tab === 'balance' && (
          <ScienceBalanceGame
            track={child.ageTrack}
            isSpace={isSpace}
            soundEnabled={soundEnabled}
            onFinishIsland={handleFinishIsland}
          />
        )}
        {tab === 'beads' && (
          <MysteryBeadsGame
            track={child.ageTrack}
            isSpace={isSpace}
            soundEnabled={soundEnabled}
            onFinishIsland={handleFinishIsland}
          />
        )}
        {tab === 'ship' && (
          <BubbleShipGame
            track={child.ageTrack}
            isSpace={isSpace}
            soundEnabled={soundEnabled}
            onFinishIsland={handleFinishIsland}
          />
        )}
      </main>
    </div>
  );
};
