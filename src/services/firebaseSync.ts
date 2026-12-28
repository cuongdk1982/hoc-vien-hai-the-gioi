import { FirebaseApp, getApps, deleteApp, initializeApp } from 'firebase/app';
import {
  Auth,
  GoogleAuthProvider,
  User,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  Firestore,
  Unsubscribe,
  doc,
  getDoc,
  getFirestore,
  onSnapshot,
  setDoc,
} from 'firebase/firestore';
import { FamilyState, FirebaseWebConfig } from '../types';

const CONFIG_STORAGE_KEY = 'hvhtg_firebase_config_v1';
export const LOCAL_STATE_KEY = 'hvhtg_family_state_v1';

// Public Firebase Web App config for project conhoctap-7904c (protected by Firestore Rules)
export const BUNDLED_FIREBASE_CONFIG: FirebaseWebConfig | null = {
  apiKey: 'AIzaSyD1LQUHcs2cMePTP68spXuoAVKrjuXA710',
  authDomain: 'conhoctap-7904c.firebaseapp.com',
  projectId: 'conhoctap-7904c',
  storageBucket: 'conhoctap-7904c.firebasestorage.app',
  messagingSenderId: '402353188686',
  appId: '1:402353188686:web:bf8a9d6a4d73853d7cf81f',
};

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    providerInfo?: { providerId?: string | null; email?: string | null }[];
  };
}

let activeApp: FirebaseApp | null = null;
let activeAuth: Auth | null = null;
let activeDb: Firestore | null = null;

export function getSavedFirebaseConfig(): FirebaseWebConfig | null {
  if (BUNDLED_FIREBASE_CONFIG) return BUNDLED_FIREBASE_CONFIG;
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FirebaseWebConfig;
    if (parsed && parsed.apiKey && parsed.authDomain && parsed.projectId && parsed.appId) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveFirebaseConfig(config: FirebaseWebConfig | null): void {
  if (!config) {
    localStorage.removeItem(CONFIG_STORAGE_KEY);
  } else {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  }
}

export function parseFirebaseConfigInput(rawText: string): FirebaseWebConfig | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  // Try direct JSON first
  try {
    const obj = JSON.parse(trimmed);
    if (obj.apiKey && obj.authDomain && obj.projectId && obj.appId) {
      return obj as FirebaseWebConfig;
    }
  } catch {
    // Might be a JS snippet pasted directly from Firebase Console (const firebaseConfig = { ... };)
  }

  const extract = (key: string): string | undefined => {
    const m = trimmed.match(new RegExp(`["']?${key}["']?\\s*:\\s*["']([^"']+)["']`));
    return m?.[1];
  };

  const apiKey = extract('apiKey');
  const authDomain = extract('authDomain');
  const projectId = extract('projectId');
  const appId = extract('appId');
  const storageBucket = extract('storageBucket');
  const messagingSenderId = extract('messagingSenderId');
  const firestoreDatabaseId = extract('firestoreDatabaseId');

  if (apiKey && authDomain && projectId && appId) {
    return {
      apiKey,
      authDomain,
      projectId,
      appId,
      ...(storageBucket ? { storageBucket } : {}),
      ...(messagingSenderId ? { messagingSenderId } : {}),
      ...(firestoreDatabaseId ? { firestoreDatabaseId } : {}),
    };
  }

  return null;
}

export async function initFirebaseFromConfig(config: FirebaseWebConfig): Promise<{
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
}> {
  if (activeApp) {
    try {
      await deleteApp(activeApp);
    } catch {
      // ignore cleanup errors
    }
    activeApp = null;
    activeAuth = null;
    activeDb = null;
  }

  const existing = getApps();
  for (const app of existing) {
    try {
      await deleteApp(app);
    } catch {
      // ignore
    }
  }

  activeApp = initializeApp(config, 'hvhtg-app');
  activeAuth = getAuth(activeApp);
  activeDb = config.firestoreDatabaseId
    ? getFirestore(activeApp, config.firestoreDatabaseId)
    : getFirestore(activeApp);

  return { app: activeApp, auth: activeAuth, db: activeDb };
}

export function getActiveFirebase(): { auth: Auth | null; db: Firestore | null } {
  return { auth: activeAuth, db: activeDb };
}

export function buildFirestoreErrorInfo(
  error: unknown,
  operationType: OperationType,
  path: string | null
): FirestoreErrorInfo {
  const u = activeAuth?.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid ?? null,
      email: u?.email ?? null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      providerInfo:
        u?.providerData?.map((p) => ({ providerId: p.providerId, email: p.email })) || [],
    },
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  return errInfo;
}

export async function signInWithGooglePopup(): Promise<{
  user: User | null;
  errorCode?: string;
  needsStandaloneBrowser?: boolean;
}> {
  if (!activeAuth) {
    return { user: null, errorCode: 'firebase/not-configured' };
  }

  // Normalize 127.0.0.1 -> localhost so Firebase Auth authorized domain matches
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return { user: null };
  }

  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await signInWithPopup(activeAuth, provider);
    return { user: cred.user };
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code || 'unknown';
    const popupFallbackCodes = [
      'auth/popup-blocked',
      'auth/popup-closed-by-user',
      'auth/cancelled-popup-request',
      'auth/unauthorized-domain',
    ];
    return {
      user: null,
      errorCode: code,
      needsStandaloneBrowser: window.self !== window.top || popupFallbackCodes.includes(code),
    };
  }
}

export async function signOutGoogle(): Promise<void> {
  if (!activeAuth) return;
  await signOut(activeAuth);
}

export function subscribeAuth(callback: (user: User | null) => void): Unsubscribe | null {
  if (!activeAuth) return null;
  return onAuthStateChanged(activeAuth, callback);
}

export async function loadOrBootstrapFamilyCloud(
  userId: string,
  localState: FamilyState
): Promise<FamilyState> {
  if (!activeDb) return localState;
  const path = `families/${userId}`;
  const ref = doc(activeDb, 'families', userId);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const cloudData = snap.data() as FamilyState;
      // Keep whichever is newer if local has more progress and cloud is brand new
      if ((localState.updatedAt || 0) > (cloudData.updatedAt || 0) && cloudData.sessions.length === 0 && localState.sessions.length > 0) {
        const merged = sanitizeForFirestore({ ...localState, ownerId: userId, updatedAt: Date.now() });
        await setDoc(ref, merged);
        return merged;
      }
      return cloudData;
    }
    const payload = sanitizeForFirestore({ ...localState, ownerId: userId, updatedAt: Date.now() });
    await setDoc(ref, payload);
    return payload;
  } catch (err) {
    buildFirestoreErrorInfo(err, OperationType.GET, path);
    throw err;
  }
}

export function subscribeFamilyCloud(
  userId: string,
  onData: (state: FamilyState) => void,
  onError: (info: FirestoreErrorInfo) => void
): Unsubscribe | null {
  if (!activeDb) return null;
  const path = `families/${userId}`;
  const ref = doc(activeDb, 'families', userId);
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        onData(snap.data() as FamilyState);
      }
    },
    (err) => {
      const info = buildFirestoreErrorInfo(err, OperationType.GET, path);
      onError(info);
    }
  );
}

export async function saveFamilyCloud(userId: string, state: FamilyState): Promise<void> {
  if (!activeDb) return;
  const path = `families/${userId}`;
  const ref = doc(activeDb, 'families', userId);
  const payload = sanitizeForFirestore({ ...state, ownerId: userId, updatedAt: Date.now() });
  try {
    await setDoc(ref, payload);
  } catch (err) {
    buildFirestoreErrorInfo(err, OperationType.WRITE, path);
    throw err;
  }
}

function sanitizeForFirestore(state: FamilyState): FamilyState {
  const clean: FamilyState = {
    ownerId: state.ownerId || '',
    parentPin: String(state.parentPin || '1234').slice(0, 4).padEnd(4, '0'),
    eyeTimerMinutes: Math.max(5, Math.min(60, Math.round(state.eyeTimerMinutes || 20))),
    soundEnabled: Boolean(state.soundEnabled),
    questionsPerLesson: Math.max(5, Math.min(30, Math.round(state.questionsPerLesson || 20))),
    unlockCorrectStep: Math.max(5, Math.min(50, Math.round(state.unlockCorrectStep || 20))),
    lockCreativeByLearning: state.lockCreativeByLearning !== false,
    antiGuessingEnabled: state.antiGuessingEnabled !== false,
    weeklyExamPassPercent: Math.max(50, Math.min(95, Math.round(state.weeklyExamPassPercent || 70))),
    customQuestions: (state.customQuestions || []).slice(0, 200),
    children: state.children.slice(0, 6),
    rewards: state.rewards.slice(0, 50),
    redemptions: state.redemptions.slice(0, 100),
    sessions: state.sessions.slice(0, 200),
    coopWins: Math.max(0, Math.round(state.coopWins || 0)),
    pkWinsGirl: Math.max(0, Math.round(state.pkWinsGirl || 0)),
    pkWinsBoy: Math.max(0, Math.round(state.pkWinsBoy || 0)),
    updatedAt: Math.round(state.updatedAt || Date.now()),
  };
  // Strip any undefined optional fields (Firestore rejects undefined values)
  return JSON.parse(JSON.stringify(clean)) as FamilyState;
}

export function loadLocalFamilyState(): FamilyState | null {
  try {
    const raw = localStorage.getItem(LOCAL_STATE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as FamilyState;
  } catch {
    return null;
  }
}

export function saveLocalFamilyState(state: FamilyState): void {
  try {
    localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota
  }
}
