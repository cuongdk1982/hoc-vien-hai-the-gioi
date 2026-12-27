import React, { useCallback, useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import { Unsubscribe } from 'firebase/firestore';
import {
  ChildProfile,
  FamilyReward,
  FamilyState,
  FirebaseWebConfig,
  SavedColoringWork,
  SavedStickerScene,
  SavedVoxelBuild,
  SubjectId,
} from './types';
import {
  createDefaultFamilyState,
  getUnlockedCreativeTier,
  migrateFamilyState,
  todayKey,
} from './data/defaultState';
import {
  getSavedFirebaseConfig,
  initFirebaseFromConfig,
  loadLocalFamilyState,
  loadOrBootstrapFamilyCloud,
  saveFamilyCloud,
  saveFirebaseConfig,
  saveLocalFamilyState,
  signInWithGooglePopup,
  signOutGoogle,
  subscribeAuth,
  subscribeFamilyCloud,
} from './services/firebaseSync';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ChildDashboard } from './components/ChildDashboard';
import { LearningQuiz } from './components/LearningQuiz';
import { StickerStudio } from './components/StickerStudio';
import { ColoringStudio } from './components/ColoringStudio';
import { VoxelBuilder } from './components/VoxelBuilder';
import { HeroCards } from './components/HeroCards';
import { SiblingCoop } from './components/SiblingCoop';
import { ParentCorner } from './components/ParentCorner';

type Screen =
  | { view: 'welcome' }
  | { view: 'dashboard'; childId: string }
  | { view: 'quiz'; childId: string; subject: SubjectId }
  | { view: 'sticker'; childId: string }
  | { view: 'coloring'; childId: string }
  | { view: 'voxel'; childId: string }
  | { view: 'cards'; childId: string }
  | { view: 'coop' }
  | { view: 'parent' };

export const App: React.FC = () => {
  const [familyState, setFamilyState] = useState<FamilyState>(() => {
    const saved = loadLocalFamilyState();
    return saved ? migrateFamilyState(saved) : createDefaultFamilyState();
  });
  const [screen, setScreen] = useState<Screen>({ view: 'welcome' });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen.view]);

  // Cloud state
  const [cloudConfig, setCloudConfig] = useState<FirebaseWebConfig | null>(() =>
    getSavedFirebaseConfig()
  );
  const [cloudUser, setCloudUser] = useState<User | null>(null);
  const [cloudStatusMsg, setCloudStatusMsg] = useState('');
  const [needsStandaloneBrowser, setNeedsStandaloneBrowser] = useState(false);

  // Eye-rest reminder timer
  const [studySeconds, setStudySeconds] = useState(0);
  const [showEyeBreak, setShowEyeBreak] = useState(false);

  const stateRef = useRef(familyState);
  stateRef.current = familyState;

  const isApplyingRemoteRef = useRef(false);
  const cloudUnsubRef = useRef<Unsubscribe | null>(null);
  const authUnsubRef = useRef<Unsubscribe | null>(null);

  const commitState = useCallback(
    (updater: (prev: FamilyState) => FamilyState) => {
      setFamilyState((prev) => {
        const next: FamilyState = {
          ...updater(prev),
          updatedAt: Date.now(),
        };
        saveLocalFamilyState(next);
        if (cloudUser && !isApplyingRemoteRef.current) {
          saveFamilyCloud(cloudUser.uid, next).catch(() => {
            setCloudStatusMsg('⚠️ Chưa đồng bộ được lên mây (hãy kiểm tra lại Firestore Rules hoặc mạng).');
          });
        }
        return next;
      });
    },
    [cloudUser]
  );

  // Initialize Firebase whenever cloudConfig changes
  useEffect(() => {
    let cancelled = false;

    const cleanup = () => {
      cloudUnsubRef.current?.();
      cloudUnsubRef.current = null;
      authUnsubRef.current?.();
      authUnsubRef.current = null;
    };

    if (!cloudConfig) {
      cleanup();
      setCloudUser(null);
      setCloudStatusMsg('');
      return cleanup;
    }

    initFirebaseFromConfig(cloudConfig)
      .then(() => {
        if (cancelled) return;
        authUnsubRef.current = subscribeAuth(async (user) => {
          if (cancelled) return;
          setCloudUser(user);
          cloudUnsubRef.current?.();
          cloudUnsubRef.current = null;

          if (!user) {
            setCloudStatusMsg('Đã sẵn sàng cấu hình Firebase. Hãy bấm "Đăng nhập bằng Google" để đồng bộ.');
            return;
          }

          setCloudStatusMsg('🔄 Đang đồng bộ dữ liệu gia đình với đám mây...');
          try {
            const loaded = migrateFamilyState(
              await loadOrBootstrapFamilyCloud(user.uid, stateRef.current)
            );
            if (!cancelled) {
              isApplyingRemoteRef.current = true;
              setFamilyState(loaded);
              saveLocalFamilyState(loaded);
              isApplyingRemoteRef.current = false;
              setCloudStatusMsg(`✅ Đã đồng bộ đám mây thành công (${user.email || 'Google'})`);
            }

            cloudUnsubRef.current = subscribeFamilyCloud(
              user.uid,
              (remoteState) => {
                if (remoteState.updatedAt > stateRef.current.updatedAt) {
                  const normalized = migrateFamilyState(remoteState);
                  isApplyingRemoteRef.current = true;
                  setFamilyState(normalized);
                  saveLocalFamilyState(normalized);
                  isApplyingRemoteRef.current = false;
                }
              },
              (errInfo) => {
                setCloudStatusMsg(`⚠️ Lỗi quyền Firestore: ${errInfo.error}`);
              }
            );
          } catch (err) {
            setCloudStatusMsg(
              `⚠️ Không thể đọc/ghi Firestore (${err instanceof Error ? err.message : String(err)}). Kiểm tra lại Firestore Rules nhé!`
            );
          }
        });
      })
      .catch((err) => {
        setCloudStatusMsg(`❌ Lỗi khởi tạo Firebase: ${err instanceof Error ? err.message : String(err)}`);
      });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [cloudConfig]);

  // Eye-rest timer ticks only while a child is actively learning/playing
  useEffect(() => {
    const isChildActive =
      screen.view !== 'welcome' && screen.view !== 'parent' && !showEyeBreak;
    if (!isChildActive) return;

    const timer = window.setInterval(() => {
      setStudySeconds((sec) => {
        const next = sec + 1;
        if (next >= familyState.eyeTimerMinutes * 60) {
          setShowEyeBreak(true);
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen.view, showEyeBreak, familyState.eyeTimerMinutes]);

  const handleSaveFirebaseConfig = async (cfg: FirebaseWebConfig | null) => {
    saveFirebaseConfig(cfg);
    setCloudConfig(cfg);
  };

  const handleGoogleSignIn = async () => {
    const res = await signInWithGooglePopup();
    if (res.needsStandaloneBrowser) {
      setNeedsStandaloneBrowser(true);
      setCloudStatusMsg('ℹ️ Cửa sổ đăng nhập Google bị chặn trong khung xem trước. Hãy mở ứng dụng trên tab trình duyệt riêng để đăng nhập.');
    } else if (res.errorCode) {
      setCloudStatusMsg(`⚠️ Không thể đăng nhập (${res.errorCode}). Hãy đảm bảo đã bật Google Sign-In và thêm tên miền vào Authorized domains trong Firebase Console.`);
    }
  };

  const handleGoogleSignOut = async () => {
    await signOutGoogle();
    setCloudUser(null);
    setCloudStatusMsg('Đã đăng xuất tài khoản Google.');
  };

  const updateChildById = (childId: string, updater: (c: ChildProfile) => ChildProfile) => {
    commitState((prev) => ({
      ...prev,
      children: prev.children.map((c) => (c.id === childId ? updater(c) : c)),
    }));
  };

  const handleQuizComplete = (
    childId: string,
    subject: SubjectId,
    correct: number,
    total: number,
    earned: number
  ) => {
    const today = todayKey();
    commitState((prev) => {
      const target = prev.children.find((c) => c.id === childId);
      const updatedChildren = prev.children.map((c) => {
        if (c.id !== childId) return c;
        const st = c.subjectStats[subject];
        const nextStreak =
          c.lastStudyDate === today ? c.streakDays : c.lastStudyDate ? c.streakDays + 1 : 1;
        return {
          ...c,
          currency: c.currency + earned,
          totalEarned: c.totalEarned + earned,
          streakDays: nextStreak,
          lastStudyDate: today,
          subjectStats: {
            ...c.subjectStats,
            [subject]: {
              attempted: st.attempted + total,
              correct: st.correct + correct,
              lessonsCompleted: st.lessonsCompleted + 1,
            },
          },
        };
      });

      return {
        ...prev,
        children: updatedChildren,
        sessions: [
          {
            id: `sess-${Date.now()}`,
            childId,
            childName: target?.name || 'Bé',
            subject,
            correct,
            total,
            earned,
            timestamp: Date.now(),
          },
          ...prev.sessions,
        ].slice(0, 120),
      };
    });
  };

  const handleRedeemReward = (child: ChildProfile, reward: FamilyReward) => {
    if (child.currency < reward.cost) return;
    commitState((prev) => ({
      ...prev,
      children: prev.children.map((c) =>
        c.id === child.id ? { ...c, currency: Math.max(0, c.currency - reward.cost) } : c
      ),
      redemptions: [
        {
          id: `red-${Date.now()}`,
          childId: child.id,
          childName: child.name,
          rewardId: reward.id,
          rewardTitle: reward.title,
          rewardIcon: reward.icon,
          cost: reward.cost,
          status: 'pending' as const,
          createdAt: Date.now(),
        },
        ...prev.redemptions,
      ].slice(0, 80),
    }));
  };

  const handleCoopVictory = (bonusEach: number) => {
    const today = todayKey();
    commitState((prev) => ({
      ...prev,
      coopWins: prev.coopWins + 1,
      children: prev.children.map((c) => ({
        ...c,
        currency: c.currency + bonusEach,
        totalEarned: c.totalEarned + bonusEach,
        lastStudyDate: today,
      })),
      sessions: [
        {
          id: `coop-${Date.now()}`,
          childId: 'coop',
          childName: prev.children.map((c) => c.name).join(' & '),
          subject: 'coop' as const,
          correct: 5,
          total: 5,
          earned: bonusEach,
          timestamp: Date.now(),
        },
        ...prev.sessions,
      ].slice(0, 120),
    }));
  };

  const eyeMinutesLeft = Math.max(
    1,
    Math.ceil((familyState.eyeTimerMinutes * 60 - studySeconds) / 60)
  );

  const activeChild =
    'childId' in screen
      ? familyState.children.find((c) => c.id === screen.childId) || familyState.children[0]
      : null;

  const activeUnlockedTier = activeChild
    ? getUnlockedCreativeTier(
        activeChild,
        familyState.unlockCorrectStep,
        familyState.lockCreativeByLearning
      )
    : 0;

  return (
    <>
      {screen.view === 'welcome' && (
        <WelcomeScreen
          childrenProfiles={familyState.children}
          soundEnabled={familyState.soundEnabled}
          cloudUserEmail={cloudUser?.email || null}
          cloudConfigured={Boolean(cloudConfig)}
          coopWins={familyState.coopWins}
          onToggleSound={() =>
            commitState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
          }
          onSelectChild={(childId) => setScreen({ view: 'dashboard', childId })}
          onStartCoop={() => setScreen({ view: 'coop' })}
          onOpenParent={() => setScreen({ view: 'parent' })}
          onQuickGoogleSignIn={handleGoogleSignIn}
        />
      )}

      {screen.view === 'dashboard' && activeChild && (
        <ChildDashboard
          child={activeChild}
          rewards={familyState.rewards}
          redemptions={familyState.redemptions}
          questionsPerLesson={familyState.questionsPerLesson}
          unlockCorrectStep={familyState.unlockCorrectStep}
          lockCreativeByLearning={familyState.lockCreativeByLearning}
          soundEnabled={familyState.soundEnabled}
          eyeMinutesLeft={eyeMinutesLeft}
          onToggleSound={() =>
            commitState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
          }
          onSwitchChild={() => setScreen({ view: 'welcome' })}
          onStartSubject={(subject) =>
            setScreen({ view: 'quiz', childId: activeChild.id, subject })
          }
          onOpenStudio={(studio) =>
            setScreen({ view: studio, childId: activeChild.id })
          }
          onOpenCoop={() => setScreen({ view: 'coop' })}
          onRedeemReward={(r) => handleRedeemReward(activeChild, r)}
        />
      )}

      {screen.view === 'quiz' && activeChild && (
        <LearningQuiz
          child={activeChild}
          subject={screen.subject}
          questionCount={familyState.questionsPerLesson}
          unlockCorrectStep={familyState.unlockCorrectStep}
          lockCreativeByLearning={familyState.lockCreativeByLearning}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onComplete={(correct, total, earned) =>
            handleQuizComplete(activeChild.id, screen.subject, correct, total, earned)
          }
        />
      )}

      {screen.view === 'sticker' && activeChild && (
        <StickerStudio
          child={activeChild}
          unlockedTier={activeUnlockedTier}
          unlockCorrectStep={familyState.unlockCorrectStep}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onUnlockSticker={(stickerId, cost) =>
            updateChildById(activeChild.id, (c) => ({
              ...c,
              currency: Math.max(0, c.currency - cost),
              unlockedStickers: Array.from(new Set([...c.unlockedStickers, stickerId])),
            }))
          }
          onSaveScene={(scene: SavedStickerScene) =>
            updateChildById(activeChild.id, (c) => ({
              ...c,
              stickerScenes: [scene, ...c.stickerScenes].slice(0, 12),
            }))
          }
        />
      )}

      {screen.view === 'coloring' && activeChild && (
        <ColoringStudio
          child={activeChild}
          unlockedTier={activeUnlockedTier}
          unlockCorrectStep={familyState.unlockCorrectStep}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onUnlockPage={(pageId, cost) =>
            updateChildById(activeChild.id, (c) => ({
              ...c,
              currency: Math.max(0, c.currency - cost),
              unlockedColorPages: Array.from(new Set([...c.unlockedColorPages, pageId])),
            }))
          }
          onUnlockColor={(colorId, cost) =>
            updateChildById(activeChild.id, (c) => ({
              ...c,
              currency: Math.max(0, c.currency - cost),
              unlockedSpecialColors: Array.from(new Set([...c.unlockedSpecialColors, colorId])),
            }))
          }
          onSaveWork={(work: SavedColoringWork) =>
            updateChildById(activeChild.id, (c) => ({
              ...c,
              coloringWorks: [work, ...c.coloringWorks].slice(0, 12),
            }))
          }
        />
      )}

      {screen.view === 'voxel' && activeChild && (
        <VoxelBuilder
          child={activeChild}
          unlockedTier={activeUnlockedTier}
          unlockCorrectStep={familyState.unlockCorrectStep}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onUnlockBlock={(blockId, cost) =>
            updateChildById(activeChild.id, (c) => ({
              ...c,
              currency: Math.max(0, c.currency - cost),
              unlockedBlocks: Array.from(new Set([...c.unlockedBlocks, blockId])),
            }))
          }
          onSaveBuild={(build: SavedVoxelBuild) =>
            updateChildById(activeChild.id, (c) => ({
              ...c,
              voxelBuilds: [build, ...c.voxelBuilds].slice(0, 12),
            }))
          }
        />
      )}

      {screen.view === 'cards' && activeChild && (
        <HeroCards
          child={activeChild}
          unlockedTier={activeUnlockedTier}
          unlockCorrectStep={familyState.unlockCorrectStep}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onUnlockCard={(cardId, cost) =>
            updateChildById(activeChild.id, (c) => ({
              ...c,
              currency: Math.max(0, c.currency - cost),
              collectedCards: Array.from(new Set([...c.collectedCards, cardId])),
            }))
          }
        />
      )}

      {screen.view === 'coop' && (
        <SiblingCoop
          childrenProfiles={familyState.children}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'welcome' })}
          onVictory={handleCoopVictory}
        />
      )}

      {screen.view === 'parent' && (
        <ParentCorner
          state={familyState}
          cloudConfig={cloudConfig}
          cloudUserEmail={cloudUser?.email || null}
          cloudStatusMsg={cloudStatusMsg}
          needsStandaloneBrowser={needsStandaloneBrowser}
          onBack={() => setScreen({ view: 'welcome' })}
          onUpdateState={commitState}
          onSaveFirebaseConfig={handleSaveFirebaseConfig}
          onGoogleSignIn={handleGoogleSignIn}
          onGoogleSignOut={handleGoogleSignOut}
        />
      )}

      {showEyeBreak && (
        <div className="modal-overlay">
          <div className="eye-break-modal">
            <div className="eye-break-emoji">👀🌿💧</div>
            <h2>Đến giờ cho mắt nghỉ ngơi rồi!</h2>
            <p>
              Con đã học rất chăm chỉ suốt {familyState.eyeTimerMinutes} phút rồi! Hãy đứng dậy vươn vai, nhìn ra xa 20 giây và uống một ngụm nước mát nhé!
            </p>
            <button
              className="btn-primary btn-lg"
              onClick={() => {
                setShowEyeBreak(false);
                setStudySeconds(0);
              }}
            >
              Con đã nghỉ mắt xong!
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
