import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ChildProfile } from '../types';
import {
  CVC_SOUND_BOXES,
  PHONICS_ALPHABET_26,
  SIGHT_WORDS_60,
} from '../data/englishPhonicsData';
import {
  FAMILY_ROLEPLAY_SCRIPTS,
  SENTENCE_BUILDER_ITEMS,
} from '../data/englishExtraData';
import { playClick, playCorrect, playFanfare, playWrong, speakText } from '../utils/sound';

// ============================================================================
// GROUP 1: PHONICS A-Z + CVC SOUND BOXES + 60 SIGHT WORDS
// ============================================================================
export const PhonicsSightWordsTab: React.FC<{
  child: ChildProfile;
  soundEnabled: boolean;
  onToggleSaveWord?: (word: string) => void;
}> = ({ child, soundEnabled, onToggleSaveWord }) => {
  const [sub, setSub] = useState<'abc' | 'cvc' | 'sight'>('abc');

  // 1A. Alphabet A-Z (Letter Name vs Phonics Sound)
  const [selLetter, setSelLetter] = useState(PHONICS_ALPHABET_26[0]);

  // 1B. CVC Sound Boxes
  const [cvcIdx, setCvcIdx] = useState(0);
  const [litBox, setLitBox] = useState<number | 'all' | null>(null);
  const curCvc = CVC_SOUND_BOXES[cvcIdx];

  const handleBlendCvc = (slow = false) => {
    playClick(soundEnabled);
    setLitBox(0);
    window.setTimeout(() => setLitBox(1), slow ? 480 : 280);
    window.setTimeout(() => setLitBox(2), slow ? 960 : 560);
    window.setTimeout(() => {
      setLitBox('all');
      speakText(curCvc.word, 'en-US', true, slow ? 0.65 : 0.9);
    }, slow ? 1300 : 780);
  };

  // 1C. 60 Sight Words (3 levels + Hide Vietnamese meaning self-test)
  const [sightLevel, setSightLevel] = useState<1 | 2 | 3>(child.ageTrack === 'age6' ? 1 : 3);
  const [hideMeaning, setHideMeaning] = useState(false);
  const [activeSight, setActiveSight] = useState(SIGHT_WORDS_60[0]);
  const savedList = child.savedFlashcards || [];
  const isActiveSightSaved = savedList.some(
    (w) => w.toLowerCase() === activeSight.word.toLowerCase()
  );

  const filteredSights = useMemo(
    () => SIGHT_WORDS_60.filter((w) => w.level === sightLevel),
    [sightLevel]
  );

  return (
    <main className="lab-main-wrap">
      <div className="lab-subbar">
        <div className="continent-chips">
          <button
            id="phonics-sub-abc"
            className={`pill-tab ${sub === 'abc' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setSub('abc');
            }}
          >
            🔤 Bảng Chữ A–Z (Tên chữ &amp; Âm ghép)
          </button>
          <button
            id="phonics-sub-cvc"
            className={`pill-tab ${sub === 'cvc' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setSub('cvc');
            }}
          >
            📦 Hộp Ghép Âm CVC ({CVC_SOUND_BOXES.length} từ)
          </button>
          <button
            id="phonics-sub-sight"
            className={`pill-tab ${sub === 'sight' ? 'active' : ''}`}
            onClick={() => {
              playClick(soundEnabled);
              setSub('sight');
            }}
          >
            ⚡ 60 Từ Nhìn Là Đọc (Sight Words)
          </button>
        </div>
      </div>

      {/* 1A: ALPHABET A-Z */}
      {sub === 'abc' && (
        <div className="ipa-layout">
          <div className="phonics-abc-grid">
            {PHONICS_ALPHABET_26.map((item) => (
              <button
                key={item.letter}
                id={`abc-tile-${item.letter}`}
                type="button"
                className={`abc-tile-btn ${selLetter.letter === item.letter ? 'active' : ''}`}
                onClick={() => {
                  playClick(soundEnabled);
                  setSelLetter(item);
                  speakText(`${item.letter}. ${item.exampleWord}`, 'en-US', soundEnabled);
                }}
              >
                <strong>{item.letter}</strong>
                <span>{item.letter.toLowerCase()}</span>
                <small>{item.phonicsSymbol}</small>
              </button>
            ))}
          </div>

          <aside className="country-detail-card">
            <div className="country-head-row">
              <span className="ipa-big-badge">
                {selLetter.letter} {selLetter.letter.toLowerCase()}
              </span>
              <div>
                <h3>
                  Chữ {selLetter.letter} — Âm ghép {selLetter.phonicsSymbol}
                </h3>
                <small>Tên chữ cái: {selLetter.letterName}</small>
              </div>
            </div>

            <div className="country-fun-fact" style={{ marginBottom: 12 }}>
              💡 <strong>Phân biệt Tên chữ &amp; Âm ghép:</strong> {selLetter.phonicsHintVi}
            </div>

            <div className="phonics-example-box">
              <span className="phonics-ex-emoji">{selLetter.emoji}</span>
              <div>
                <strong style={{ fontSize: '1.35rem' }}>{selLetter.exampleWord}</strong>
                <div>{selLetter.exampleVi}</div>
              </div>
            </div>

            <div className="phonics-audio-row">
              <button
                type="button"
                className="btn-primary-sm"
                onClick={() => speakText(selLetter.exampleWord, 'en-US', true, 0.92)}
              >
                <Volume2 size={16} /> 🔊 Nghe từ (Thường)
              </button>
              <button
                type="button"
                className="btn-secondary-sm"
                onClick={() => speakText(selLetter.exampleWord, 'en-US', true, 0.65)}
              >
                🐢 Nghe chậm (0.7x)
              </button>
            </div>

            <div className="phonics-sentence-card">
              <strong>🗣️ Câu mẫu:</strong> {selLetter.sentenceEn}
              <small>{selLetter.sentenceVi}</small>
              <button
                type="button"
                className="btn-tool"
                style={{ marginTop: 6 }}
                onClick={() => speakText(selLetter.sentenceEn, 'en-US', true, 0.85)}
              >
                <Volume2 size={14} /> Nghe cả câu
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* 1B: CVC SOUND BOXES */}
      {sub === 'cvc' && (
        <div className="tm-stage-card">
          <div className="tm-stage-top">
            <span className="tm-pill">
              📦 Hộp Ghép Âm {cvcIdx + 1}/{CVC_SOUND_BOXES.length} • Họ vần {curCvc.family}
            </span>
            <span className="tm-pill accent">{curCvc.ipa}</span>
          </div>

          <p className="tm-sub-hint" style={{ textAlign: 'center' }}>
            Chạm lần lượt từng ô chữ để nghe âm tách, sau đó bấm <strong>"✨ Ghép thành từ!"</strong> để đánh vần mượt nhé!
          </p>

          <div className="cvc-stage-center">
            <div className="cvc-big-pic">
              <span>{curCvc.emoji}</span>
              <strong>{curCvc.vi}</strong>
            </div>

            <div className="cvc-boxes-row">
              {curCvc.boxes.map((ch, bi) => (
                <button
                  key={bi}
                  id={`cvc-box-${bi}`}
                  type="button"
                  className={`cvc-letter-box ${litBox === bi || litBox === 'all' ? 'lit' : ''} ${
                    bi === 1 ? 'vowel-box' : ''
                  }`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setLitBox(bi);
                    speakText(curCvc.boxSounds[bi], 'en-US', true, 0.75);
                  }}
                >
                  {ch}
                </button>
              ))}
            </div>

            {litBox === 'all' && (
              <div className="cvc-blended-word">
                ✨ {curCvc.word.toUpperCase()} ({curCvc.ipa})
              </div>
            )}

            <div className="phonics-audio-row" style={{ justifyContent: 'center' }}>
              <button
                id="btn-cvc-blend"
                type="button"
                className="btn-primary"
                onClick={() => handleBlendCvc(false)}
              >
                <Sparkles size={18} /> ✨ Ghép thành từ!
              </button>
              <button
                type="button"
                className="btn-secondary-sm"
                onClick={() => handleBlendCvc(true)}
              >
                🐢 Ghép chậm
              </button>
              <button
                id="btn-cvc-next"
                type="button"
                className="btn-secondary-sm"
                onClick={() => {
                  playClick(soundEnabled);
                  setLitBox(null);
                  setCvcIdx((i) => (i + 1) % CVC_SOUND_BOXES.length);
                }}
              >
                Từ tiếp theo <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 1C: 60 SIGHT WORDS */}
      {sub === 'sight' && (
        <div className="tm-stage-card">
          <div className="tm-stage-top">
            <div className="plab-subswitch">
              {([1, 2, 3] as const).map((lv) => (
                <button
                  key={lv}
                  id={`sight-lvl-${lv}`}
                  type="button"
                  className={`mini-chip-btn ${sightLevel === lv ? 'active' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    setSightLevel(lv);
                    const first = SIGHT_WORDS_60.find((w) => w.level === lv);
                    if (first) setActiveSight(first);
                  }}
                >
                  {lv === 1 ? '🌱 Cấp 1 (5 tuổi)' : lv === 2 ? '🌿 Cấp 2 (Mở rộng)' : '🚀 Cấp 3 (Lớp 3)'}
                </button>
              ))}
            </div>

            <button
              id="btn-sight-hide-vi"
              type="button"
              className={`btn-secondary-sm ${hideMeaning ? 'active-toggle' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setHideMeaning((h) => !h);
              }}
            >
              {hideMeaning ? <Eye size={15} /> : <EyeOff size={15} />}{' '}
              {hideMeaning ? 'Hiện nghĩa Việt' : 'Ẩn nghĩa (Tự kiểm tra)'}
            </button>
          </div>

          <div className="sight-focus-bar">
            <div>
              <strong style={{ fontSize: '1.5rem' }}>{activeSight.word}</strong>{' '}
              {!hideMeaning && <span className="sight-vi-tag">({activeSight.vi})</span>}
              <div style={{ marginTop: 4 }}>
                🗣️ <em>{activeSight.sentenceEn}</em>
                {!hideMeaning && <small style={{ display: 'block', opacity: 0.8 }}>{activeSight.sentenceVi}</small>}
              </div>
            </div>
            <div className="phonics-audio-row">
              <button
                type="button"
                className="btn-primary-sm"
                onClick={() => speakText(activeSight.sentenceEn, 'en-US', true, 0.9)}
              >
                <Volume2 size={16} /> Nghe câu
              </button>
              <button
                type="button"
                className="btn-secondary-sm"
                onClick={() => speakText(activeSight.word, 'en-US', true, 0.65)}
              >
                🐢 Nghe chậm
              </button>
              {onToggleSaveWord && (
                <button
                  type="button"
                  className={`btn-secondary-sm ${isActiveSightSaved ? 'active-toggle' : ''}`}
                  onClick={() => {
                    playClick(soundEnabled);
                    onToggleSaveWord(activeSight.word);
                  }}
                >
                  {isActiveSightSaved ? '✅ Đã lưu thẻ' : '⭐ Lưu thẻ'}
                </button>
              )}
            </div>
          </div>

          <div className="sight-words-grid">
            {filteredSights.map((sw) => (
              <button
                key={sw.word}
                type="button"
                className={`sight-word-tile ${activeSight.word === sw.word ? 'active' : ''}`}
                onClick={() => {
                  playClick(soundEnabled);
                  setActiveSight(sw);
                  speakText(sw.word, 'en-US', true, 0.9);
                }}
              >
                <strong>{sw.word}</strong>
                {!hideMeaning && <small>{sw.vi}</small>}
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
};

// ============================================================================
// GROUP 2A: SENTENCE BUILDER (XẾP TỪ THÀNH CÂU)
// ============================================================================
export const SentenceBuilderTab: React.FC<{
  child: ChildProfile;
  soundEnabled: boolean;
  onAwardLearning: (correct: number, total: number, earned: number, label: string) => void;
}> = ({ child, soundEnabled, onAwardLearning }) => {
  const deck = useMemo(
    () => SENTENCE_BUILDER_ITEMS.filter((s) => s.track === child.ageTrack),
    [child.ageTrack]
  );

  const [idx, setIdx] = useState(0);
  const item = deck[idx % deck.length];

  // Deterministic scramble for the word bank
  const scrambledPool = useMemo(() => {
    const arr = item.words.map((w, i) => ({ id: `${item.id}-${i}`, text: w, origIdx: i }));
    // Rotate + reverse-pair scramble so it's never already solved
    const shifted = arr.map((_, i) => arr[(i + 2) % arr.length]);
    if (shifted.every((x, i) => x.origIdx === i) && shifted.length > 1) {
      [shifted[0], shifted[1]] = [shifted[1], shifted[0]];
    }
    return shifted;
  }, [item]);

  const [chosenIds, setChosenIds] = useState<string[]>([]);
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [score, setScore] = useState(0);

  const chosenWords = chosenIds
    .map((id) => scrambledPool.find((t) => t.id === id)!)
    .filter(Boolean);

  const handleTogglePoolToken = (tokenId: string) => {
    if (status === 'correct') return;
    playClick(soundEnabled);
    setStatus('playing');
    if (chosenIds.includes(tokenId)) {
      setChosenIds((prev) => prev.filter((x) => x !== tokenId));
    } else {
      setChosenIds((prev) => [...prev, tokenId]);
    }
  };

  const handleCheck = () => {
    const built = chosenWords.map((t) => t.text).join(' ');
    const target = item.words.join(' ');
    if (built === target) {
      playCorrect(soundEnabled);
      setStatus('correct');
      setScore((s) => s + 1);
      speakText(target, 'en-US', true, 0.9);
    } else {
      playWrong(soundEnabled);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= deck.length) {
      playFanfare(soundEnabled);
      onAwardLearning(score, deck.length, score * 4 + 8, 'Ghép Câu Tiếng Anh');
      setIdx(0);
      setScore(0);
    } else {
      setIdx((i) => i + 1);
    }
    setChosenIds([]);
    setStatus('playing');
  };

  return (
    <main className="lab-main-wrap">
      <div className="tm-stage-card">
        <div className="tm-stage-top">
          <span className="tm-pill">
            🧩 Câu {idx + 1}/{deck.length} • {item.grammarTag}
          </span>
          <div className="phonics-audio-row">
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => speakText(item.words.join(' '), 'en-US', true, 0.9)}
            >
              <Volume2 size={15} /> Nghe câu gợi ý
            </button>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => speakText(item.words.join(' '), 'en-US', true, 0.65)}
            >
              🐢 Chậm
            </button>
          </div>
        </div>

        <div className="sb-prompt-card">
          <span className="sb-big-emoji">{item.emoji}</span>
          <div>
            <small>Xếp các thẻ từ thành câu Tiếng Anh có nghĩa:</small>
            <h3>"{item.meaningVi}"</h3>
          </div>
        </div>

        {/* Answer Assembly Tray */}
        <div className={`sb-answer-tray ${status}`}>
          {chosenWords.length === 0 ? (
            <span className="sb-placeholder">Chạm vào các thẻ từ bên dưới để xếp thành câu đúng thứ tự...</span>
          ) : (
            chosenWords.map((tok) => (
              <button
                key={tok.id}
                type="button"
                className="sb-word-chip placed"
                onClick={() => handleTogglePoolToken(tok.id)}
              >
                {tok.text}
              </button>
            ))
          )}
        </div>

        {/* Word Bank */}
        <div className="sb-pool-row">
          {scrambledPool.map((tok, ti) => {
            const used = chosenIds.includes(tok.id);
            return (
              <button
                key={tok.id}
                id={`sb-tok-${ti}`}
                type="button"
                className={`sb-word-chip ${used ? 'used' : ''}`}
                disabled={used || status === 'correct'}
                onClick={() => handleTogglePoolToken(tok.id)}
              >
                {tok.text}
              </button>
            );
          })}
        </div>

        {status === 'wrong' && (
          <div className="tm-feedback wrong">
            <span>Thứ tự từ chưa đúng lắm! Bấm "Nghe câu gợi ý" hoặc chạm lại thẻ để xếp lại nhé!</span>
          </div>
        )}

        {status === 'correct' && (
          <div className="tm-feedback correct">
            <CheckCircle2 size={22} />
            <div>
              <strong>Chính xác: "{item.words.join(' ')}"</strong>
              <div style={{ fontSize: '0.88rem', marginTop: 2 }}>📘 Mẹo ngữ pháp: {item.grammarTipVi}</div>
            </div>
          </div>
        )}

        <div className="tm-action-row">
          {status !== 'correct' ? (
            <>
              <button
                type="button"
                className="btn-secondary-sm"
                onClick={() => {
                  playClick(soundEnabled);
                  setChosenIds([]);
                  setStatus('playing');
                }}
              >
                <RotateCcw size={15} /> Xếp lại
              </button>
              <button
                id="btn-sb-check"
                type="button"
                className="btn-primary"
                disabled={chosenIds.length !== item.words.length}
                onClick={handleCheck}
              >
                <Sparkles size={17} /> Kiểm tra câu
              </button>
            </>
          ) : (
            <button id="btn-sb-next" type="button" className="btn-primary" onClick={handleNext}>
              {idx + 1 >= deck.length ? 'Hoàn thành & Nhận thưởng 🎉' : 'Câu tiếp theo'}{' '}
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </main>
  );
};

// ============================================================================
// GROUP 3: "HỌC TIẾNG ANH CÙNG CON" — 6 FAMILY ROLEPLAY SCRIPTS (10 MIN/DAY)
// ============================================================================
export const FamilyRoleplayTab: React.FC<{
  soundEnabled: boolean;
}> = ({ soundEnabled }) => {
  const [scriptIdx, setScriptIdx] = useState(0);
  const script = FAMILY_ROLEPLAY_SCRIPTS[scriptIdx];
  const [roleMode, setRoleMode] = useState<'listen' | 'act'>('listen');
  const [activeLineIdx, setActiveLineIdx] = useState<number>(0);
  const [reflections, setReflections] = useState<Record<string, boolean>>({});

  const handleSelectScript = (i: number) => {
    playClick(soundEnabled);
    setScriptIdx(i);
    setActiveLineIdx(0);
  };

  const handleActStep = () => {
    const line = script.lines[activeLineIdx];
    if (!line) return;
    if (line.role === 'parent') {
      speakText(line.en, 'en-US', true, 0.88);
    } else {
      playCorrect(soundEnabled);
    }
    if (activeLineIdx + 1 < script.lines.length) {
      setActiveLineIdx((i) => i + 1);
    } else {
      playFanfare(soundEnabled);
      setActiveLineIdx(0);
    }
  };

  return (
    <main className="lab-main-wrap">
      <div className="tm-stage-card">
        <div className="tm-stage-top">
          <span className="tm-pill">👨‍👩‍👧‍👦 Kịch Bản "Học Cùng Con" (10 phút/ngày — Không chấm điểm áp lực)</span>
          <div className="plab-subswitch">
            <button
              id="fr-mode-listen"
              type="button"
              className={`mini-chip-btn ${roleMode === 'listen' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setRoleMode('listen');
              }}
            >
              🔊 Nghe mẫu từng câu
            </button>
            <button
              id="fr-mode-act"
              type="button"
              className={`mini-chip-btn ${roleMode === 'act' ? 'active' : ''}`}
              onClick={() => {
                playClick(soundEnabled);
                setRoleMode('act');
                setActiveLineIdx(0);
                if (script.lines[0]?.role === 'parent') {
                  speakText(script.lines[0].en, 'en-US', true, 0.88);
                }
              }}
            >
              🎭 Đóng vai cùng App
            </button>
          </div>
        </div>

        <div className="piano-song-pills">
          {FAMILY_ROLEPLAY_SCRIPTS.map((sc, i) => (
            <button
              key={sc.id}
              id={`fr-script-${sc.id}`}
              type="button"
              className={`mini-chip-btn ${scriptIdx === i ? 'active' : ''}`}
              onClick={() => handleSelectScript(i)}
            >
              {sc.emoji} {sc.titleVi.split(':')[0]}
            </button>
          ))}
        </div>

        <div className="fr-header-card">
          <div>
            <h3>
              {script.emoji} {script.titleVi} — <em>{script.titleEn}</em>
            </h3>
            <small>🎒 Đồ dùng chuẩn bị ở nhà: <strong>{script.propVi}</strong></small>
          </div>
          {roleMode === 'act' && (
            <button id="btn-fr-act-next" type="button" className="btn-primary-sm" onClick={handleActStep}>
              {script.lines[activeLineIdx]?.role === 'parent'
                ? '🔊 App đọc lời Bố/Mẹ →'
                : '✅ Con đã nói xong lời này! →'}
            </button>
          )}
        </div>

        {/* Two-role dialogue script with physical gesture cues */}
        <div className="fr-dialogue-list">
          {script.lines.map((ln, li) => {
            const isCurrentAct = roleMode === 'act' && activeLineIdx === li;
            return (
              <div
                key={li}
                className={`fr-line-row role-${ln.role} ${isCurrentAct ? 'current-act' : ''}`}
              >
                <div className="fr-role-badge">
                  {ln.role === 'parent' ? '👨‍👩‍👧 Bố / Mẹ' : '👧👦 Bé yêu'}
                </div>
                <div className="fr-line-content">
                  <strong className="fr-en">{ln.en}</strong>
                  <div className="fr-vi">{ln.vi}</div>
                  <div className="fr-gesture">{ln.gestureVi}</div>
                </div>
                <div className="fr-line-audio">
                  <button
                    type="button"
                    className="btn-tool"
                    onClick={() => speakText(ln.en, 'en-US', true, 0.9)}
                    title="Nghe tốc độ thường"
                  >
                    <Volume2 size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn-tool"
                    onClick={() => speakText(ln.en, 'en-US', true, 0.65)}
                    title="Nghe chậm"
                  >
                    🐢
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Non-judgmental parent-child reflection journal */}
        <div className="fr-journal-box">
          <strong>📝 Nhật ký 10 phút vui vẻ hôm nay (không chấm điểm):</strong>
          <div className="fr-journal-checks">
            {[
              { id: 'happy', label: '😊 Hôm nay bé hào hứng đọc theo cùng bố mẹ' },
              { id: 'gesture', label: '🎭 Bé diễn động tác đóng kịch rất tự nhiên' },
              { id: 'remember', label: '🌟 Bé nhớ và bật ra được ít nhất 2 câu tiếng Anh!' },
            ].map((chk) => {
              const key = `${script.id}-${chk.id}`;
              return (
                <label key={key} className="fr-check-item">
                  <input
                    type="checkbox"
                    checked={Boolean(reflections[key])}
                    onChange={(e) => {
                      playClick(soundEnabled);
                      setReflections((prev) => ({ ...prev, [key]: e.target.checked }));
                    }}
                  />
                  <span>{chk.label}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
};
