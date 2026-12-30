import React, { useMemo, useState } from 'react';
import { ArrowLeft, Brain, CheckCircle2, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { ChildProfile } from '../types';
import { THINKING_MODULES, ThinkingModuleId } from '../data/thinkingMathData';
import {
  HideBoxModule,
  NumberHouseModule,
  NumberMazeModule,
  SpatialShadowModule,
  Sudoku4Module,
  SymmetryModule,
  TenFrameModule,
} from './ThinkingMathAge5';
import {
  BarModelModule,
  Cube3DModule,
  PyramidMagicModule,
  VisualAlgebraModule,
} from './ThinkingMathGrade3';
import {
  CpaLabModule,
  SpiralStoryModule,
  UdscWorkshopModule,
} from './SparkMathModules';
import { playClick, speakText } from '../utils/sound';

interface ThinkingMathStudioProps {
  child: ChildProfile;
  soundEnabled: boolean;
  onBack: () => void;
  onAwardLearning: (correct: number, total: number, earned: number) => void;
}

export const ThinkingMathStudio: React.FC<ThinkingMathStudioProps> = ({
  child,
  soundEnabled,
  onBack,
  onAwardLearning,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';

  const modules = useMemo(
    () => THINKING_MODULES.filter((m) => m.track === child.ageTrack),
    [child.ageTrack]
  );

  const [activeModule, setActiveModule] = useState<ThinkingModuleId | null>(null);
  const [completedIds, setCompletedIds] = useState<ThinkingModuleId[]>([]);
  const [summary, setSummary] = useState<{
    title: string;
    correct: number;
    total: number;
    earned: number;
  } | null>(null);

  const handleFinishModule = (
    correct: number,
    total: number,
    earned: number,
    title: string
  ) => {
    if (activeModule) {
      setCompletedIds((prev) => Array.from(new Set([...prev, activeModule])));
    }
    setSummary({ title, correct, total, earned });
    onAwardLearning(correct, total, earned);
  };

  const activeMeta = modules.find((m) => m.id === activeModule);

  return (
    <div className={`quiz-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="quiz-topbar">
        <button
          id="btn-thinking-back"
          className="btn-icon-text"
          onClick={() => {
            playClick(soundEnabled);
            if (summary || activeModule) {
              setSummary(null);
              setActiveModule(null);
            } else {
              onBack();
            }
          }}
        >
          <ArrowLeft size={20} />
          <span>{activeModule || summary ? 'Chọn xưởng khác' : 'Quay lại'}</span>
        </button>

        <div className="quiz-progress-wrap">
          <div className="quiz-progress-label">
            <span>
              <Brain size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Xưởng Toán Tư Duy • {child.ageTrack === 'age6' ? '5 tuổi (Singapore CPA)' : 'Lớp 3 (Singapore & Kangaroo)'}
            </span>
            <span>
              Hoàn thành {completedIds.length}/{modules.length} xưởng
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${Math.round((completedIds.length / modules.length) * 100)}%` }}
            />
          </div>
        </div>

        <div className="combo-pill">
          ✅ {completedIds.length}/{modules.length}
        </div>
      </header>

      {summary ? (
        <main className="quiz-complete-card">
          <div className="complete-trophy">
            <Trophy size={56} />
          </div>
          <h2>🧠 Xuất Sắc! Hoàn Thành {summary.title}!</h2>
          <p className="complete-score">
            Con đã vượt qua <strong>{summary.correct}/{summary.total}</strong> thử thách tư duy và được cộng điểm vào tiến độ mở khóa Góc Sáng Tạo!
          </p>
          <div className="reward-burst">
            <Sparkles size={20} /> +{summary.earned} {currencyEmoji}
          </div>
          <div className="complete-actions">
            <button
              className="btn-secondary-sm"
              onClick={() => {
                playClick(soundEnabled);
                setSummary(null);
                setActiveModule(null);
              }}
            >
              Chọn Xưởng Khác
            </button>
            <button
              className="btn-primary"
              onClick={() => {
                playClick(soundEnabled);
                onBack();
              }}
            >
              Về Trang Chính
            </button>
          </div>
        </main>
      ) : !activeModule ? (
        <main className="tm-hub-container">
          <div className="tm-hub-hero">
            <div>
              <h2>
                {child.ageTrack === 'age6'
                  ? '👑 Xưởng Toán Tư Duy Cho Bé 5 Tuổi'
                  : '🚀 Xưởng Toán Tư Duy Singapore & Kangaroo (Lớp 3)'}
              </h2>
              <p>
                {child.ageTrack === 'age6'
                  ? 'Học hiểu bản chất số 1–10 qua CPA 3 bước, Toán truyện 4 bước UDSC, Tiệc Trà Xoắn Ốc 3 cấp, Khung 10 ô, Ngôi nhà số & Sudoku hình — hoàn thành mỗi xưởng được thưởng Sao và mở khóa Góc Sáng Tạo!'
                  : 'Chinh phục Xưởng CPA Bảng Nhân/Chia, Toán đố 4 bước UDSC, Trạm Sao Hỏa Xoắn Ốc, Khối 3D Minecraft, Cân Đại Số & Sơ Đồ Singapore — phát triển tư duy giải quyết vấn đề không học vẹt!'}
              </p>
            </div>
            {child.ageTrack === 'age6' && (
              <button
                type="button"
                className="btn-speak"
                onClick={() =>
                  speakText(
                    'Chào mừng Công Chúa đến với Xưởng Toán Tư Duy! Con hãy chọn một xưởng chơi bên dưới để vừa chơi vừa học thật vui nhé!',
                    'vi-VN',
                    true
                  )
                }
              >
                <Volume2 size={18} /> Nghe giới thiệu
              </button>
            )}
          </div>

          <div className="tm-module-grid">
            {modules.map((mod) => {
              const isDone = completedIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  id={`btn-tm-mod-${mod.id}`}
                  type="button"
                  className={`tm-module-card ${mod.accentClass} ${isDone ? 'done' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setActiveModule(mod.id);
                  }}
                >
                  <div className="tm-mod-top">
                    <span className="tm-mod-emoji">{mod.emoji}</span>
                    <span className="tm-mod-badge">{mod.badge}</span>
                  </div>
                  <h3>{mod.title}</h3>
                  <p>{mod.description}</p>
                  <div className="tm-mod-footer">
                    {isDone ? (
                      <span className="tm-done-tag">
                        <CheckCircle2 size={15} /> Đã hoàn thành • Chơi lại
                      </span>
                    ) : (
                      <span className="tm-play-tag">Khám phá ngay →</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </main>
      ) : (
        <main className="tm-runner-wrap">
          {activeMeta && (
            <div className="tm-runner-banner">
              <span>{activeMeta.emoji}</span>
              <div>
                <strong>{activeMeta.title}</strong>
                <small>{activeMeta.badge}</small>
              </div>
            </div>
          )}

          {/* SPARK MATH MODULES: CPA 3-STEP, UDSC 4-STEP & SPIRAL ADVENTURE */}
          {(activeModule === 'cpa-age5' || activeModule === 'cpa-grade3') && (
            <CpaLabModule
              track={child.ageTrack}
              soundEnabled={soundEnabled}
              onFinishModule={handleFinishModule}
            />
          )}
          {(activeModule === 'udsc-age5' || activeModule === 'udsc-grade3') && (
            <UdscWorkshopModule
              track={child.ageTrack}
              soundEnabled={soundEnabled}
              onFinishModule={handleFinishModule}
            />
          )}
          {(activeModule === 'spiral-age5' || activeModule === 'spiral-grade3') && (
            <SpiralStoryModule
              track={child.ageTrack}
              soundEnabled={soundEnabled}
              onFinishModule={handleFinishModule}
            />
          )}

          {activeModule === 'tenframe' && (
            <TenFrameModule soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}
          {activeModule === 'hidebox' && (
            <HideBoxModule soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}
          {activeModule === 'numhouse' && (
            <NumberHouseModule soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}
          {activeModule === 'spatial' && (
            <SpatialShadowModule soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}
          {activeModule === 'sudoku4' && (
            <Sudoku4Module soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}
          {activeModule === 'symmetry' && (
            <SymmetryModule soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}
          {activeModule === 'maze' && (
            <NumberMazeModule soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}

          {activeModule === 'cubes3d' && (
            <Cube3DModule soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}
          {activeModule === 'algebra' && (
            <VisualAlgebraModule soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}
          {activeModule === 'barmodel' && (
            <BarModelModule soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}
          {activeModule === 'pyramid' && (
            <PyramidMagicModule soundEnabled={soundEnabled} onFinishModule={handleFinishModule} />
          )}
        </main>
      )}
    </div>
  );
};
