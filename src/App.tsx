import React, { useCallback, useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import { Unsubscribe } from 'firebase/firestore';
import {
  ChildProfile,
  FamilyReward,
  FamilyState,
  FirebaseWebConfig,
  MistakeEntry,
  SavedColoringWork,
  SavedStickerScene,
  SavedVoxelBuild,
  SessionCategory,
  SubjectId,
} from './types';
import {
  createDefaultFamilyState,
  currentWeekKey,
  ensureTodayMission,
  getChildTotalCorrect,
  getUnlockedCreativeTier,
  migrateFamilyState,
  todayKey,
} from './data/defaultState';
import {
  PlushieItem,
  StudyTimeMilestone,
  WeeklyChestMilestone,
  WheelSegment,
  evaluateUnlockedBadges,
} from './data/gamificationData';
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
import { LearningQuiz, QuizAnswerResult } from './components/LearningQuiz';
import { WritingStudio } from './components/WritingStudio';
import { CompareBalanceGame } from './components/CompareBalanceGame';
import { DiscoveryLab } from './components/DiscoveryLab';
import { EnglishStudio } from './components/EnglishStudio';
import { HoneycombMath } from './components/HoneycombMath';
import { ThinkingMathStudio } from './components/ThinkingMathStudio';
import { StemCodingStudio } from './components/StemCodingStudio';
import { VioEduArenaStudio } from './components/VioEduArenaStudio';
import { PracticeSkillsLab } from './components/PracticeSkillsLab';
import { FolkGamesStudio } from './components/FolkGamesStudio';
import { MusicColorLab } from './components/MusicColorLab';
import { GameArcadeHub } from './components/GameArcadeHub';
import { StoryLibrary } from './components/StoryLibrary';
import { StickerStudio } from './components/StickerStudio';
import { ColoringStudio } from './components/ColoringStudio';
import { VoxelBuilder } from './components/VoxelBuilder';
import { HeroCards } from './components/HeroCards';
import { SiblingCoop } from './components/SiblingCoop';
import { ParentCorner } from './components/ParentCorner';

type Screen =
  | { view: 'welcome' }
  | { view: 'dashboard'; childId: string }
  | {
      view: 'quiz';
      childId: string;
      subject: SubjectId;
      specialSession?: 'mistake-review' | 'weekly-exam';
      weaknessTopic?: string;
    }
  | { view: 'writing'; childId: string }
  | { view: 'balance'; childId: string }
  | { view: 'honeycomb'; childId: string }
  | { view: 'thinking-math'; childId: string }
  | { view: 'stem-coding'; childId: string }
  | { view: 'vioedu-arena'; childId: string }
  | { view: 'practice-lab'; childId: string }
  | { view: 'folk-games'; childId: string }
  | { view: 'music-color'; childId: string }
  | { view: 'english-studio'; childId: string }
  | { view: 'discovery'; childId: string }
  | { view: 'arcade'; childId: string }
  | { view: 'stories'; childId: string }
  | { view: 'sticker'; childId: string }
  | { view: 'coloring'; childId: string }
  | { view: 'voxel'; childId: string }
  | { view: 'cards'; childId: string }
  | { view: 'coop' }
  | { view: 'parent' };

function updateMistakeNotebook(
  existing: MistakeEntry[],
  results: QuizAnswerResult[]
): MistakeEntry[] {
  const map = new Map<string, MistakeEntry>();
  for (const item of existing) {
    map.set(item.questionId, { ...item });
  }

  for (const r of results) {
    const qid = r.question.id;
    const prev = map.get(qid);
    if (!r.isCorrect) {
      map.set(qid, {
        questionId: qid,
        subject: r.question.subject,
        question: r.question,
        wrongCount: (prev?.wrongCount || 0) + 1,
        consecutiveCorrect: 0,
        lastMissedAt: Date.now(),
      });
    } else if (prev) {
      const nextStreak = prev.consecutiveCorrect + 1;
      if (nextStreak >= 2) {
        map.delete(qid); // Mastered after 2 consecutive correct answers!
      } else {
        map.set(qid, { ...prev, consecutiveCorrect: nextStreak });
      }
    }
  }

  return Array.from(map.values())
    .sort((a, b) => b.lastMissedAt - a.lastMissedAt)
    .slice(0, 60);
}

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
        const rawNext = updater(prev);
        // Auto-refresh badges on every state commit
        const nextWithBadges: FamilyState = {
          ...rawNext,
          children: rawNext.children.map((c) => ({
            ...c,
            dailyMission: ensureTodayMission(c.dailyMission),
            badges: evaluateUnlockedBadges(
              c,
              rawNext.coopWins,
              c.ageTrack === 'age6' ? rawNext.pkWinsGirl : rawNext.pkWinsBoy
            ),
          })),
          updatedAt: Date.now(),
        };
        saveLocalFamilyState(nextWithBadges);
        if (cloudUser && !isApplyingRemoteRef.current) {
          saveFamilyCloud(cloudUser.uid, nextWithBadges).catch(() => {
            setCloudStatusMsg(
              '⚠️ Chưa đồng bộ được lên mây (hãy kiểm tra lại Firestore Rules hoặc mạng).'
            );
          });
        }
        return nextWithBadges;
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
            setCloudStatusMsg(
              'Đã sẵn sàng cấu hình Firebase. Hãy bấm "Đăng nhập bằng Google" để đồng bộ.'
            );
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
        setCloudStatusMsg(
          `❌ Lỗi khởi tạo Firebase: ${err instanceof Error ? err.message : String(err)}`
        );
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

  // Track active study time (in seconds today) while child is in any learning module
  useEffect(() => {
    const learningViews = new Set([
      'quiz',
      'thinking-math',
      'stem-coding',
      'vioedu-arena',
      'honeycomb',
      'writing',
      'balance',
      'english-studio',
      'discovery',
      'practice-lab',
    ]);
    if (!learningViews.has(screen.view) || !('childId' in screen) || showEyeBreak) return;
    const cid = screen.childId;
    let tickCount = 0;
    const t = window.setInterval(() => {
      tickCount += 1;
      const curDay = todayKey();
      const shouldSyncCloud = tickCount % 4 === 0; // Sync study timer to cloud every 60s instead of every 15s
      setFamilyState((prev) => {
        const next: FamilyState = {
          ...prev,
          children: prev.children.map((c) => {
            if (c.id !== cid) return c;
            const sameDay = c.studyDateKey === curDay;
            return {
              ...c,
              studyDateKey: curDay,
              studySecondsToday: (sameDay ? c.studySecondsToday || 0 : 0) + 15,
              claimedTimeMilestones: sameDay ? c.claimedTimeMilestones || [] : [],
            };
          }),
          updatedAt: shouldSyncCloud ? Date.now() : prev.updatedAt,
        };
        saveLocalFamilyState(next);
        if (shouldSyncCloud && cloudUser && !isApplyingRemoteRef.current) {
          saveFamilyCloud(cloudUser.uid, next).catch(() => {
            // Silent retry on next learning completion
          });
        }
        return next;
      });
    }, 15000);
    return () => window.clearInterval(t);
  }, [screen, showEyeBreak, cloudUser]);

  const handleSaveFirebaseConfig = async (cfg: FirebaseWebConfig | null) => {
    saveFirebaseConfig(cfg);
    setCloudConfig(cfg);
  };

  const handleGoogleSignIn = async () => {
    const res = await signInWithGooglePopup();
    if (res.needsStandaloneBrowser) {
      setNeedsStandaloneBrowser(true);
      setCloudStatusMsg(
        'ℹ️ Cửa sổ đăng nhập Google bị chặn trong khung xem trước. Hãy mở ứng dụng trên tab trình duyệt riêng để đăng nhập.'
      );
    } else if (res.errorCode) {
      setCloudStatusMsg(
        `⚠️ Không thể đăng nhập (${res.errorCode}). Hãy đảm bảo đã bật Google Sign-In và thêm tên miền vào Authorized domains trong Firebase Console.`
      );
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
    payload: {
      subject: SubjectId;
      specialSession?: 'mistake-review' | 'weekly-exam';
      correct: number;
      total: number;
      earned: number;
      maxCombo: number;
      results: QuizAnswerResult[];
      passedExam?: boolean;
    }
  ) => {
    const today = todayKey();
    const curWeek = currentWeekKey();
    commitState((prev) => {
      const target = prev.children.find((c) => c.id === childId);
      const updatedChildren = prev.children.map((c) => {
        if (c.id !== childId) return c;
        const prevTotalCorrect = getChildTotalCorrect(c);
        const st = c.subjectStats[payload.subject] || {
          attempted: 0,
          correct: 0,
          lessonsCompleted: 0,
        };
        const nextStreak =
          c.lastStudyDate === today ? c.streakDays : c.lastStudyDate ? c.streakDays + 1 : 1;

        const mission = ensureTodayMission(c.dailyMission);
        const nextSubjects = Array.from(
          new Set([...mission.subjectsStudiedToday, payload.subject])
        );

        const foodEarned = Math.floor(payload.correct / 5);
        const nextTotalCorrect = prevTotalCorrect + payload.correct;
        const milestoneTickets =
          Math.floor(nextTotalCorrect / 20) - Math.floor(prevTotalCorrect / 20);
        const examTicket = payload.passedExam ? 1 : 0;
        const sameWeek = c.weekKey === curWeek;
        const earnedClaw = payload.correct >= 8 ? 1 : 0;

        return {
          ...c,
          currency: c.currency + payload.earned,
          totalEarned: c.totalEarned + payload.earned,
          streakDays: nextStreak,
          lastStudyDate: today,
          spinTickets: c.spinTickets + Math.max(0, milestoneTickets) + examTicket,
          clawTickets: (c.clawTickets || 0) + earnedClaw,
          weekKey: curWeek,
          weeklyActivityPoints: (sameWeek ? c.weeklyActivityPoints || 0 : 0) + payload.correct * 2,
          claimedWeeklyChests: sameWeek ? c.claimedWeeklyChests || [] : [],
          pet: {
            ...c.pet,
            food: c.pet.food + foodEarned,
          },
          mistakes: updateMistakeNotebook(c.mistakes || [], payload.results),
          dailyMission: {
            ...mission,
            questionsAnsweredToday: mission.questionsAnsweredToday + payload.total,
            correctToday: mission.correctToday + payload.correct,
            lessonsCompletedToday: mission.lessonsCompletedToday + 1,
            maxComboToday: Math.max(mission.maxComboToday, payload.maxCombo),
            subjectsStudiedToday: nextSubjects,
          },
          weeklyExamsPassed:
            c.weeklyExamsPassed + (payload.passedExam ? 1 : 0),
          lastExamResult:
            payload.specialSession === 'weekly-exam'
              ? {
                  score: payload.correct,
                  total: payload.total,
                  passed: Boolean(payload.passedExam),
                  date: today,
                }
              : c.lastExamResult,
          subjectStats: {
            ...c.subjectStats,
            [payload.subject]: {
              attempted: st.attempted + payload.total,
              correct: st.correct + payload.correct,
              lessonsCompleted: st.lessonsCompleted + 1,
            },
          },
        };
      });

      const logCategory: SessionCategory =
        payload.specialSession === 'weekly-exam'
          ? 'exam'
          : payload.specialSession === 'mistake-review'
          ? 'mistake-review'
          : payload.subject;

      return {
        ...prev,
        children: updatedChildren,
        sessions: [
          {
            id: `sess-${Date.now()}`,
            childId,
            childName: target?.name || 'Bé',
            subject: logCategory,
            correct: payload.correct,
            total: payload.total,
            earned: payload.earned,
            timestamp: Date.now(),
          },
          ...prev.sessions,
        ].slice(0, 120),
      };
    });
  };

  const handleWritingComplete = (childId: string, glyphId: string, earned: number) => {
    const today = todayKey();
    commitState((prev) => {
      const target = prev.children.find((c) => c.id === childId);
      return {
        ...prev,
        children: prev.children.map((c) => {
          if (c.id !== childId) return c;
          const mission = ensureTodayMission(c.dailyMission);
          const vn = c.subjectStats.vietnamese;
          return {
            ...c,
            currency: c.currency + earned,
            totalEarned: c.totalEarned + earned,
            lastStudyDate: today,
            writingDoneIds: Array.from(new Set([...(c.writingDoneIds || []), glyphId])),
            subjectStats: {
              ...c.subjectStats,
              vietnamese: {
                attempted: vn.attempted + 1,
                correct: vn.correct + 1,
                lessonsCompleted: vn.lessonsCompleted,
              },
            },
            dailyMission: {
              ...mission,
              questionsAnsweredToday: mission.questionsAnsweredToday + 1,
              correctToday: mission.correctToday + 1,
              subjectsStudiedToday: Array.from(
                new Set([...mission.subjectsStudiedToday, 'vietnamese' as SubjectId])
              ),
            },
          };
        }),
        sessions: [
          {
            id: `write-${Date.now()}`,
            childId,
            childName: target?.name || 'Bé',
            subject: 'writing' as const,
            correct: 1,
            total: 1,
            earned,
            timestamp: Date.now(),
          },
          ...prev.sessions,
        ].slice(0, 120),
      };
    });
  };

  const handleBalanceComplete = (
    childId: string,
    correct: number,
    total: number,
    earned: number
  ) => {
    const today = todayKey();
    commitState((prev) => {
      const target = prev.children.find((c) => c.id === childId);
      return {
        ...prev,
        children: prev.children.map((c) => {
          if (c.id !== childId) return c;
          const mission = ensureTodayMission(c.dailyMission);
          const math = c.subjectStats.math;
          return {
            ...c,
            currency: c.currency + earned,
            totalEarned: c.totalEarned + earned,
            lastStudyDate: today,
            pet: { ...c.pet, food: c.pet.food + Math.floor(correct / 4) },
            subjectStats: {
              ...c.subjectStats,
              math: {
                attempted: math.attempted + total,
                correct: math.correct + correct,
                lessonsCompleted: math.lessonsCompleted + 1,
              },
            },
            dailyMission: {
              ...mission,
              questionsAnsweredToday: mission.questionsAnsweredToday + total,
              correctToday: mission.correctToday + correct,
              lessonsCompletedToday: mission.lessonsCompletedToday + 1,
              subjectsStudiedToday: Array.from(
                new Set([...mission.subjectsStudiedToday, 'math' as SubjectId])
              ),
            },
          };
        }),
        sessions: [
          {
            id: `bal-${Date.now()}`,
            childId,
            childName: target?.name || 'Bé',
            subject: 'balance' as const,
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

  const handleFinishStory = (childId: string, storyId: string, earned: number) => {
    updateChildById(childId, (c) => ({
      ...c,
      currency: c.currency + earned,
      totalEarned: c.totalEarned + earned,
      storiesReadIds: Array.from(new Set([...(c.storiesReadIds || []), storyId])),
    }));
  };

  const handleClaimDailyChest = (childId: string) => {
    updateChildById(childId, (c) => {
      const m = ensureTodayMission(c.dailyMission);
      if (m.chestClaimed) return c;
      return {
        ...c,
        currency: c.currency + 15,
        totalEarned: c.totalEarned + 15,
        spinTickets: c.spinTickets + 1,
        clawTickets: (c.clawTickets || 0) + 1,
        pet: { ...c.pet, food: c.pet.food + 3 },
        dailyMission: { ...m, chestClaimed: true },
      };
    });
  };

  const handleClaimTimeMilestone = (childId: string, ms: StudyTimeMilestone) => {
    const curDay = todayKey();
    updateChildById(childId, (c) => {
      const claimed = c.studyDateKey === curDay ? c.claimedTimeMilestones || [] : [];
      if (claimed.includes(ms.minutes)) return c;
      return {
        ...c,
        currency: c.currency + ms.currencyReward,
        totalEarned: c.totalEarned + ms.currencyReward,
        clawTickets: (c.clawTickets || 0) + ms.clawTicketReward,
        spinTickets: c.spinTickets + ms.spinTicketReward,
        studyDateKey: curDay,
        claimedTimeMilestones: [...claimed, ms.minutes],
      };
    });
  };

  const handleClaimWeeklyChest = (childId: string, wc: WeeklyChestMilestone) => {
    const curWeek = currentWeekKey();
    updateChildById(childId, (c) => {
      const claimed = c.weekKey === curWeek ? c.claimedWeeklyChests || [] : [];
      if (claimed.includes(wc.points)) return c;
      return {
        ...c,
        currency: c.currency + wc.currencyReward,
        totalEarned: c.totalEarned + wc.currencyReward,
        clawTickets: (c.clawTickets || 0) + wc.clawTicketReward,
        spinTickets: c.spinTickets + wc.spinTicketReward,
        weekKey: curWeek,
        claimedWeeklyChests: [...claimed, wc.points],
      };
    });
  };

  const handleClawGrabResult = (
    childId: string,
    plushie: PlushieItem,
    isDuplicate: boolean,
    usedCurrencyCost = 0
  ) => {
    updateChildById(childId, (c) => {
      const nextTickets = usedCurrencyCost > 0 ? c.clawTickets || 0 : Math.max(0, (c.clawTickets || 0) - 1);
      const nextCurrency = Math.max(0, c.currency - usedCurrencyCost) + (isDuplicate ? 6 : 0);
      return {
        ...c,
        currency: nextCurrency,
        totalEarned: c.totalEarned + (isDuplicate ? 6 : 0),
        clawTickets: nextTickets,
        collectedPlushies: Array.from(new Set([...(c.collectedPlushies || []), plushie.id])),
      };
    });
  };

  const handleDiscoverColor = (childId: string, colorKey: string) => {
    updateChildById(childId, (c) => ({
      ...c,
      discoveredColors: Array.from(new Set([...(c.discoveredColors || []), colorKey])),
    }));
  };

  const handleFeedPet = (childId: string) => {
    updateChildById(childId, (c) => {
      if (c.pet.food <= 0) return c;
      return {
        ...c,
        pet: {
          ...c.pet,
          food: c.pet.food - 1,
          xp: c.pet.xp + 2,
          lastFedAt: Date.now(),
        },
      };
    });
  };

  const handleSpinWheelResult = (
    childId: string,
    seg: WheelSegment,
    unlockedHatId?: string
  ) => {
    updateChildById(childId, (c) => {
      const nextTickets = Math.max(0, c.spinTickets - 1);
      if (seg.type === 'food') {
        return {
          ...c,
          spinTickets: nextTickets,
          pet: { ...c.pet, food: c.pet.food + seg.amount },
        };
      }
      if (seg.type === 'hat') {
        if (unlockedHatId) {
          return {
            ...c,
            spinTickets: nextTickets,
            unlockedHats: Array.from(new Set([...c.unlockedHats, unlockedHatId])),
            equippedHatId: unlockedHatId,
          };
        }
        return {
          ...c,
          spinTickets: nextTickets,
          currency: c.currency + 20,
          totalEarned: c.totalEarned + 20,
        };
      }
      return {
        ...c,
        spinTickets: nextTickets,
        currency: c.currency + seg.amount,
        totalEarned: c.totalEarned + seg.amount,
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

  const handlePkVictory = (
    winner: 'girl' | 'boy',
    winnerBonus: number,
    runnerUpBonus: number
  ) => {
    const today = todayKey();
    commitState((prev) => ({
      ...prev,
      pkWinsGirl: prev.pkWinsGirl + (winner === 'girl' ? 1 : 0),
      pkWinsBoy: prev.pkWinsBoy + (winner === 'boy' ? 1 : 0),
      children: prev.children.map((c) => {
        const isWin = (winner === 'girl' && c.ageTrack === 'age6') || (winner === 'boy' && c.ageTrack === 'grade3');
        const bonus = isWin ? winnerBonus : runnerUpBonus;
        return {
          ...c,
          currency: c.currency + bonus,
          totalEarned: c.totalEarned + bonus,
          lastStudyDate: today,
        };
      }),
      sessions: [
        {
          id: `pk-${Date.now()}`,
          childId: 'pk',
          childName: prev.children.map((c) => c.name).join(' vs '),
          subject: 'pk' as const,
          correct: 5,
          total: 5,
          earned: winnerBonus,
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

  const handleGenericLabAward = (
    childId: string,
    category: SessionCategory,
    subjectCredit: SubjectId,
    correct: number,
    total: number,
    earned: number
  ) => {
    const today = todayKey();
    const curWeek = currentWeekKey();
    commitState((prev) => {
      const target = prev.children.find((c) => c.id === childId);
      return {
        ...prev,
        children: prev.children.map((c) => {
          if (c.id !== childId) return c;
          const mission = ensureTodayMission(c.dailyMission);
          const st = c.subjectStats[subjectCredit];
          const sameWeek = c.weekKey === curWeek;
          return {
            ...c,
            currency: c.currency + earned,
            totalEarned: c.totalEarned + earned,
            lastStudyDate: today,
            clawTickets: (c.clawTickets || 0) + (correct >= 4 ? 1 : 0),
            weekKey: curWeek,
            weeklyActivityPoints: (sameWeek ? c.weeklyActivityPoints || 0 : 0) + correct * 2,
            claimedWeeklyChests: sameWeek ? c.claimedWeeklyChests || [] : [],
            pet: { ...c.pet, food: c.pet.food + Math.floor(correct / 4) },
            subjectStats: {
              ...c.subjectStats,
              [subjectCredit]: {
                attempted: st.attempted + total,
                correct: st.correct + correct,
                lessonsCompleted: st.lessonsCompleted + (total >= 6 ? 1 : 0),
              },
            },
            dailyMission: {
              ...mission,
              questionsAnsweredToday: mission.questionsAnsweredToday + total,
              correctToday: mission.correctToday + correct,
              lessonsCompletedToday: mission.lessonsCompletedToday + (total >= 6 ? 1 : 0),
              subjectsStudiedToday: Array.from(
                new Set([...mission.subjectsStudiedToday, subjectCredit])
              ),
            },
          };
        }),
        sessions: [
          {
            id: `${category}-${Date.now()}`,
            childId,
            childName: target?.name || 'Bé',
            subject: category,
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

  const handleFinishVioEduExam = (
    childId: string,
    payload: {
      examId: string;
      correct: number;
      total: number;
      elapsedSeconds: number;
      earned: number;
    }
  ) => {
    const today = todayKey();
    const curWeek = currentWeekKey();
    const isRetryRun = payload.examId.endsWith('-retry');

    commitState((prev) => {
      const target = prev.children.find((c) => c.id === childId);
      return {
        ...prev,
        children: prev.children.map((c) => {
          if (c.id !== childId) return c;
          const mission = ensureTodayMission(c.dailyMission);
          const math = c.subjectStats.math;
          const sameWeek = c.weekKey === curWeek;
          const nextStreak =
            c.lastStudyDate === today ? c.streakDays : Math.max(1, c.streakDays + 1);

          const prevScores = { ...(c.vioEduScores || {}) };
          if (!isRetryRun) {
            const old = prevScores[payload.examId];
            const isBetter =
              !old ||
              payload.correct > old.bestScore ||
              (payload.correct === old.bestScore &&
                payload.elapsedSeconds < old.bestSeconds);
            prevScores[payload.examId] = {
              bestScore: isBetter ? payload.correct : old.bestScore,
              total: payload.total,
              bestSeconds: isBetter ? payload.elapsedSeconds : old.bestSeconds,
              attempts: (old?.attempts || 0) + 1,
              lastDate: today,
            };
          }

          return {
            ...c,
            currency: c.currency + payload.earned,
            totalEarned: c.totalEarned + payload.earned,
            streakDays: nextStreak,
            lastStudyDate: today,
            clawTickets: (c.clawTickets || 0) + (payload.correct >= 15 ? 1 : 0),
            spinTickets: c.spinTickets + (payload.correct >= 24 ? 1 : 0),
            weekKey: curWeek,
            weeklyActivityPoints:
              (sameWeek ? c.weeklyActivityPoints || 0 : 0) + payload.correct * 2,
            claimedWeeklyChests: sameWeek ? c.claimedWeeklyChests || [] : [],
            pet: { ...c.pet, food: c.pet.food + Math.floor(payload.correct / 5) },
            vioEduScores: prevScores,
            subjectStats: {
              ...c.subjectStats,
              math: {
                attempted: math.attempted + payload.total,
                correct: math.correct + payload.correct,
                lessonsCompleted: math.lessonsCompleted + 1,
              },
            },
            dailyMission: {
              ...mission,
              questionsAnsweredToday: mission.questionsAnsweredToday + payload.total,
              correctToday: mission.correctToday + payload.correct,
              lessonsCompletedToday: mission.lessonsCompletedToday + 1,
              subjectsStudiedToday: Array.from(
                new Set([...mission.subjectsStudiedToday, 'math' as SubjectId])
              ),
            },
          };
        }),
        sessions: [
          {
            id: `vioedu-${Date.now()}`,
            childId,
            childName: target?.name || 'Bé',
            subject: 'vioedu-arena' as const,
            correct: payload.correct,
            total: payload.total,
            earned: payload.earned,
            timestamp: Date.now(),
          },
          ...prev.sessions,
        ].slice(0, 120),
      };
    });
  };

  const handleToggleSaveWord = (childId: string, word: string) => {
    const clean = word.trim().toLowerCase();
    if (!clean) return;
    updateChildById(childId, (c) => {
      const existing = c.savedFlashcards || [];
      const has = existing.some((w) => w.toLowerCase() === clean);
      return {
        ...c,
        savedFlashcards: has
          ? existing.filter((w) => w.toLowerCase() !== clean)
          : [clean, ...existing].slice(0, 80),
      };
    });
  };

  const handleEarnVocabXp = (childId: string, xp: number) => {
    const curWeek = currentWeekKey();
    updateChildById(childId, (c) => {
      const sameWeek = c.weekKey === curWeek;
      return {
        ...c,
        vocabXp: (c.vocabXp || 0) + xp,
        weekKey: curWeek,
        weeklyActivityPoints: (sameWeek ? c.weeklyActivityPoints || 0 : 0) + Math.ceil(xp / 2),
      };
    });
  };

  const handleCompleteStreakRescue = (childId: string) => {
    const today = todayKey();
    updateChildById(childId, (c) => {
      const alreadyClaimedToday = c.lastStreakRescueDate === today;
      if (alreadyClaimedToday) return c;
      const bumpedStreak = c.lastStudyDate === today ? c.streakDays : Math.max(1, c.streakDays) + 1;
      return {
        ...c,
        streakDays: bumpedStreak,
        lastStudyDate: today,
        streakShields: (c.streakShields || 0) + 1,
        lastStreakRescueDate: today,
        currency: c.currency + 10,
        totalEarned: c.totalEarned + 10,
      };
    });
  };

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
          allChildren={familyState.children}
          rewards={familyState.rewards}
          redemptions={familyState.redemptions}
          customQuestions={familyState.customQuestions}
          questionsPerLesson={familyState.questionsPerLesson}
          unlockCorrectStep={familyState.unlockCorrectStep}
          lockCreativeByLearning={familyState.lockCreativeByLearning}
          weeklyExamPassPercent={familyState.weeklyExamPassPercent}
          soundEnabled={familyState.soundEnabled}
          eyeMinutesLeft={eyeMinutesLeft}
          onToggleSound={() =>
            commitState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
          }
          onSwitchChild={() => setScreen({ view: 'welcome' })}
          onStartSubject={(subject, weaknessTopic) =>
            setScreen({ view: 'quiz', childId: activeChild.id, subject, weaknessTopic })
          }
          onStartMistakeReview={() =>
            setScreen({
              view: 'quiz',
              childId: activeChild.id,
              subject: 'math',
              specialSession: 'mistake-review',
            })
          }
          onStartWeeklyExam={() =>
            setScreen({
              view: 'quiz',
              childId: activeChild.id,
              subject: 'math',
              specialSession: 'weekly-exam',
            })
          }
          onOpenWriting={() => setScreen({ view: 'writing', childId: activeChild.id })}
          onOpenBalance={() => setScreen({ view: 'balance', childId: activeChild.id })}
          onOpenHoneycomb={() => setScreen({ view: 'honeycomb', childId: activeChild.id })}
          onOpenThinkingMath={() => setScreen({ view: 'thinking-math', childId: activeChild.id })}
          onOpenStemCoding={() => setScreen({ view: 'stem-coding', childId: activeChild.id })}
          onOpenVioEduArena={() => setScreen({ view: 'vioedu-arena', childId: activeChild.id })}
          onOpenPracticeLab={() => setScreen({ view: 'practice-lab', childId: activeChild.id })}
          onOpenEnglishStudio={() => setScreen({ view: 'english-studio', childId: activeChild.id })}
          onOpenDiscovery={() => setScreen({ view: 'discovery', childId: activeChild.id })}
          onOpenArcade={() => setScreen({ view: 'arcade', childId: activeChild.id })}
          onOpenStudio={(studio) =>
            setScreen({ view: studio, childId: activeChild.id })
          }
          onOpenCoop={() => setScreen({ view: 'coop' })}
          onRedeemReward={(r) => handleRedeemReward(activeChild, r)}
          onClaimDailyChest={() => handleClaimDailyChest(activeChild.id)}
          onClaimTimeMilestone={(ms) => handleClaimTimeMilestone(activeChild.id, ms)}
          onClaimWeeklyChest={(wc) => handleClaimWeeklyChest(activeChild.id, wc)}
          onClawGrabResult={(pl, dup, cost) => handleClawGrabResult(activeChild.id, pl, dup, cost)}
          onFeedPet={() => handleFeedPet(activeChild.id)}
          onSwitchPetSpecies={(speciesId, defaultName) =>
            updateChildById(activeChild.id, (c) => ({
              ...c,
              pet: { ...c.pet, speciesId, name: defaultName },
            }))
          }
          onSpinWheelResult={(seg, hatId) => handleSpinWheelResult(activeChild.id, seg, hatId)}
          onEquipHat={(hatId) =>
            updateChildById(activeChild.id, (c) => ({ ...c, equippedHatId: hatId }))
          }
          onBuyHat={(hatId, cost) =>
            updateChildById(activeChild.id, (c) => ({
              ...c,
              currency: Math.max(0, c.currency - cost),
              unlockedHats: Array.from(new Set([...c.unlockedHats, hatId])),
              equippedHatId: hatId,
            }))
          }
          onCompleteStreakRescue={() => handleCompleteStreakRescue(activeChild.id)}
        />
      )}

      {screen.view === 'quiz' && activeChild && (
        <LearningQuiz
          child={activeChild}
          subject={screen.subject}
          specialSession={screen.specialSession}
          weaknessTopic={screen.weaknessTopic}
          customQuestions={familyState.customQuestions}
          questionCount={familyState.questionsPerLesson}
          unlockCorrectStep={familyState.unlockCorrectStep}
          lockCreativeByLearning={familyState.lockCreativeByLearning}
          antiGuessingEnabled={familyState.antiGuessingEnabled}
          weeklyExamPassPercent={familyState.weeklyExamPassPercent}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onComplete={(payload) => handleQuizComplete(activeChild.id, payload)}
        />
      )}

      {screen.view === 'honeycomb' && activeChild && (
        <HoneycombMath
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onComplete={(correct, total, earned) =>
            handleGenericLabAward(activeChild.id, 'honeycomb', 'math', correct, total, earned)
          }
        />
      )}

      {screen.view === 'thinking-math' && activeChild && (
        <ThinkingMathStudio
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onAwardLearning={(correct, total, earned) =>
            handleGenericLabAward(activeChild.id, 'thinking-math', 'math', correct, total, earned)
          }
        />
      )}

      {screen.view === 'stem-coding' && activeChild && (
        <StemCodingStudio
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onAwardLearning={(correct, total, earned) =>
            handleGenericLabAward(activeChild.id, 'stem-coding', 'logic', correct, total, earned)
          }
        />
      )}

      {screen.view === 'vioedu-arena' && activeChild && (
        <VioEduArenaStudio
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onFinishExam={(payload) => handleFinishVioEduExam(activeChild.id, payload)}
        />
      )}

      {screen.view === 'practice-lab' && activeChild && (
        <PracticeSkillsLab
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onAwardLearning={(correct, total, earned) =>
            handleGenericLabAward(activeChild.id, 'practice-lab', 'lifeskills', correct, total, earned)
          }
        />
      )}

      {screen.view === 'folk-games' && activeChild && (
        <FolkGamesStudio
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
        />
      )}

      {screen.view === 'music-color' && activeChild && (
        <MusicColorLab
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onDiscoverColor={(key) => handleDiscoverColor(activeChild.id, key)}
        />
      )}

      {screen.view === 'english-studio' && activeChild && (
        <EnglishStudio
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onAwardLearning={(correct, total, earned) =>
            handleGenericLabAward(activeChild.id, 'english-studio', 'english', correct, total, earned)
          }
          onToggleSaveWord={(w) => handleToggleSaveWord(activeChild.id, w)}
          onEarnVocabXp={(xp) => handleEarnVocabXp(activeChild.id, xp)}
        />
      )}

      {screen.view === 'discovery' && activeChild && (
        <DiscoveryLab
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onAwardLearning={(correct, total, earned) =>
            handleGenericLabAward(activeChild.id, 'discovery', 'logic', correct, total, earned)
          }
          onCollectTravelPhoto={(stopId, earned) => {
            updateChildById(activeChild.id, (c) => ({
              ...c,
              currency: c.currency + earned,
              totalEarned: c.totalEarned + earned,
              travelAlbumIds: Array.from(new Set([...(c.travelAlbumIds || []), stopId])),
            }));
          }}
        />
      )}

      {screen.view === 'arcade' && activeChild && (
        <GameArcadeHub
          child={activeChild}
          customQuestions={familyState.customQuestions}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onAwardLearning={(correct, total, earned) =>
            handleGenericLabAward(activeChild.id, 'arcade', 'logic', correct, total, earned)
          }
        />
      )}

      {screen.view === 'writing' && activeChild && (
        <WritingStudio
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onCompleteGlyph={(glyphId, earned) =>
            handleWritingComplete(activeChild.id, glyphId, earned)
          }
        />
      )}

      {screen.view === 'balance' && activeChild && (
        <CompareBalanceGame
          child={activeChild}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onComplete={(correct, total, earned) =>
            handleBalanceComplete(activeChild.id, correct, total, earned)
          }
        />
      )}

      {screen.view === 'stories' && activeChild && (
        <StoryLibrary
          child={activeChild}
          unlockedTier={activeUnlockedTier}
          unlockCorrectStep={familyState.unlockCorrectStep}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'dashboard', childId: activeChild.id })}
          onFinishStory={(storyId, earned) =>
            handleFinishStory(activeChild.id, storyId, earned)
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
          customQuestions={familyState.customQuestions}
          antiGuessingEnabled={familyState.antiGuessingEnabled}
          soundEnabled={familyState.soundEnabled}
          onBack={() => setScreen({ view: 'welcome' })}
          onVictory={handleCoopVictory}
          onPkVictory={handlePkVictory}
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
          onStartWeeklyExamForChild={(childId) =>
            setScreen({
              view: 'quiz',
              childId,
              subject: 'math',
              specialSession: 'weekly-exam',
            })
          }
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
