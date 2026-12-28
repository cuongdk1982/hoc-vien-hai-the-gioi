import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lock,
  Pause,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ChildProfile } from '../types';
import { NarratedStory, STORY_LIBRARY } from '../data/storiesData';
import { getRequiredCorrectForTier } from '../data/defaultState';
import { playClick, playFanfare, speakText, stopSpeaking } from '../utils/sound';

interface StoryLibraryProps {
  child: ChildProfile;
  unlockedTier: number;
  unlockCorrectStep: number;
  soundEnabled: boolean;
  onBack: () => void;
  onFinishStory: (storyId: string, earned: number) => void;
}

export const StoryLibrary: React.FC<StoryLibraryProps> = ({
  child,
  unlockedTier,
  unlockCorrectStep,
  soundEnabled,
  onBack,
  onFinishStory,
}) => {
  const isSpace = child.theme === 'space';
  const currencyEmoji = isSpace ? '💎' : '⭐';

  const [filter, setFilter] = useState<'mine' | 'all'>('mine');
  const [activeStory, setActiveStory] = useState<NarratedStory | null>(null);
  const [pageIdx, setPageIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [completedToast, setCompletedToast] = useState('');

  const stories =
    filter === 'mine'
      ? STORY_LIBRARY.filter((s) => s.theme === child.theme)
      : STORY_LIBRARY;

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  useEffect(() => {
    if (!activeStory) return;
    const page = activeStory.pages[pageIdx];
    if (page && soundEnabled) {
      speakText(page.text, 'vi-VN', soundEnabled);
    }
    if (!autoPlay) return;
    const estMs = Math.max(5500, Math.min(12500, (page?.text.length || 80) * 68));
    const timer = window.setTimeout(() => {
      if (pageIdx + 1 < activeStory.pages.length) {
        setPageIdx((p) => p + 1);
      } else {
        setAutoPlay(false);
      }
    }, estMs);
    return () => window.clearTimeout(timer);
  }, [activeStory, pageIdx, autoPlay, soundEnabled]);

  const openStory = (st: NarratedStory) => {
    if (st.requiredTier > unlockedTier) return;
    playClick(soundEnabled);
    setActiveStory(st);
    setPageIdx(0);
    setAutoPlay(false);
    setCompletedToast('');
  };

  const handleFinish = () => {
    if (!activeStory) return;
    stopSpeaking();
    const alreadyRead = (child.storiesReadIds || []).includes(activeStory.id);
    const bonus = alreadyRead ? 3 : 10;
    playFanfare(soundEnabled);
    onFinishStory(activeStory.id, bonus);
    setCompletedToast(`🎉 Tuyệt vời! Con đã đọc trọn vẹn "${activeStory.title}" (+${bonus} ${currencyEmoji})!`);
  };

  if (activeStory) {
    const page = activeStory.pages[pageIdx];
    const isLast = pageIdx === activeStory.pages.length - 1;
    return (
      <div className={`studio-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
        <header className="studio-topbar">
          <button
            className="btn-icon-text"
            onClick={() => {
              stopSpeaking();
              setAutoPlay(false);
              setActiveStory(null);
            }}
          >
            <ArrowLeft size={20} />
            <span>Tủ sách</span>
          </button>
          <h2>
            {activeStory.coverEmoji} {activeStory.title}
          </h2>
          <div className="metric-pill">
            Trang {pageIdx + 1}/{activeStory.pages.length}
          </div>
        </header>

        <main className="story-reader-card">
          <div className="story-scene-stage" style={{ background: page.bgGradient }}>
            <div className="story-scene-emojis">{page.sceneEmojis}</div>
            <div className="story-page-dots">
              {activeStory.pages.map((_, i) => (
                <button
                  key={i}
                  className={`story-dot ${i === pageIdx ? 'active' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setPageIdx(i);
                  }}
                  aria-label={`Trang ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="story-text-box">
            <p className="story-page-text">{page.text}</p>
            {isLast && (
              <div className="story-moral-box">
                <strong>💡 Bài học rút ra:</strong> {activeStory.moral}
              </div>
            )}
          </div>

          {completedToast && <div className="writing-toast">{completedToast}</div>}

          <div className="story-controls-bar">
            <button
              className="btn-secondary-sm"
              disabled={pageIdx === 0}
              onClick={() => {
                playClick(soundEnabled);
                setPageIdx((p) => Math.max(0, p - 1));
              }}
            >
              <ArrowLeft size={16} /> Trang trước
            </button>

            <div className="story-audio-group">
              <button
                className="btn-speak"
                onClick={() => speakText(page.text, 'vi-VN', soundEnabled)}
              >
                <Volume2 size={18} /> Đọc trang này
              </button>
              <button
                className="btn-tool"
                onClick={() => {
                  playClick(soundEnabled);
                  setAutoPlay((a) => !a);
                }}
              >
                {autoPlay ? <Pause size={16} /> : <Play size={16} />}
                <span>{autoPlay ? 'Dừng tự đọc' : 'Tự động đọc'}</span>
              </button>
            </div>

            {!isLast ? (
              <button
                className="btn-primary-sm"
                onClick={() => {
                  playClick(soundEnabled);
                  setPageIdx((p) => Math.min(activeStory.pages.length - 1, p + 1));
                }}
              >
                Trang sau <ArrowRight size={16} />
              </button>
            ) : (
              <button className="btn-primary-sm" onClick={handleFinish}>
                <Sparkles size={16} /> Hoàn thành truyện!
              </button>
            )}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={`studio-shell ${isSpace ? 'theme-space' : 'theme-princess'}`}>
      <header className="studio-topbar">
        <button id="btn-story-back" className="btn-icon-text" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h2>
          📚 {isSpace ? 'Thư Viện Khoa Học & Vũ Trụ' : 'Thư Viện Cổ Tích Có Giọng Đọc'}
        </h2>
        <div className="metric-pill highlight-currency">
          <BookOpen size={16} />
          <strong>
            {(child.storiesReadIds || []).length}/{STORY_LIBRARY.length}
          </strong>
        </div>
      </header>

      <div className="story-shelf-wrap">
        <div className="story-filter-row">
          <button
            className={`pill-tab ${filter === 'mine' ? 'active' : ''}`}
            onClick={() => setFilter('mine')}
          >
            {isSpace ? '🚀 Truyện Vũ Trụ & Khoa Học (5)' : '👑 Truyện Cổ Tích (5)'}
          </button>
          <button
            className={`pill-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            🌈 Tất cả truyện hay (10)
          </button>
        </div>

        <div className="story-cards-grid">
          {stories.map((st) => {
            const locked = st.requiredTier > unlockedTier;
            const read = (child.storiesReadIds || []).includes(st.id);
            const reqCorrect = getRequiredCorrectForTier(st.requiredTier, unlockCorrectStep);
            return (
              <button
                key={st.id}
                className={`story-book-card ${locked ? 'locked' : ''} ${read ? 'read' : ''}`}
                onClick={() => openStory(st)}
                disabled={locked}
              >
                <div className="story-cover-circle">
                  {locked ? <Lock size={28} /> : <span>{st.coverEmoji}</span>}
                </div>
                <div className="story-book-info">
                  <span className="story-tag-chip">{st.tag}</span>
                  <h3>{st.title}</h3>
                  <small>
                    {locked
                      ? `🔒 Mở ở Chặng ${st.requiredTier} (${reqCorrect} câu đúng)`
                      : `${st.pages.length} trang • Có giọng đọc Tiếng Việt`}
                  </small>
                </div>
                <div className="story-book-cta">
                  {read ? (
                    <span className="story-read-pill">
                      <CheckCircle2 size={14} /> Đã đọc
                    </span>
                  ) : locked ? (
                    <span className="story-lock-pill">Chặng {st.requiredTier}</span>
                  ) : (
                    <span className="story-go-pill">Đọc ngay →</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
