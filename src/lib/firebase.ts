import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
  getDocFromServer,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { DEFAULT_PROFILE, type UserProfile, type LanguageMode, type ThemePreset, type FooterGlowColor } from '../types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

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
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Validate Firestore connectivity on app startup.
 */
async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

const VALID_LANG_MODES: LanguageMode[] = ['auto', 'english', 'tagalog'];
const VALID_THEMES: ThemePreset[] = ['lanterns', 'sunset_castle', 'starry_night', 'autumn_forest', 'custom'];
const VALID_GLOWS: FooterGlowColor[] = ['gold', 'rose', 'purple', 'cyan'];

/**
 * Defensive payload sanitizer matching firebase-blueprint.json & firestore.rules bounds.
 */
export function sanitizeProfilePayload(profile: UserProfile, uid: string) {
  const clamp = (n: number, min: number, max: number) =>
    Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;

  return {
    uid: uid.slice(0, 128),
    displayName: (profile.displayName || 'Player').trim().slice(0, 60),
    currentLevel: Math.round(clamp(profile.currentLevel, 1, 10000)),
    highestLevel: Math.round(clamp(profile.highestLevel, 1, 10000)),
    gems: Math.round(clamp(profile.gems, 0, 10000000)),
    languageMode: VALID_LANG_MODES.includes(profile.languageMode) ? profile.languageMode : 'auto',
    soundEnabled: Boolean(profile.soundEnabled),
    themePreset: VALID_THEMES.includes(profile.themePreset) ? profile.themePreset : 'lanterns',
    motionEnabled: Boolean(profile.motionEnabled),
    bgDimness: Number(clamp(profile.bgDimness, 0.1, 0.85).toFixed(2)),
    footerName: (profile.footerName ?? '').slice(0, 40),
    footerGlowColor: VALID_GLOWS.includes(profile.footerGlowColor) ? profile.footerGlowColor : 'gold',
    bonusJarProgress: Math.round(clamp(profile.bonusJarProgress, 0, 10)),
    totalBonusWords: Math.round(clamp(profile.totalBonusWords, 0, 1000000)),
    lastDailySpinDate: (profile.lastDailySpinDate || '').slice(0, 16),
    tagalogMilestoneSeen: Boolean(profile.tagalogMilestoneSeen),
  };
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await firebaseSignOut(auth);
}

export function subscribeAuth(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

/**
 * Loads an authenticated user's profile from Firestore, or creates a new document if absent.
 */
export async function loadOrCreateCloudProfile(
  user: User,
  guestFallback: UserProfile
): Promise<UserProfile> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        ...DEFAULT_PROFILE,
        uid: user.uid,
        displayName: typeof data.displayName === 'string' ? data.displayName : user.displayName || 'Player',
        currentLevel: typeof data.currentLevel === 'number' ? data.currentLevel : 1,
        highestLevel: typeof data.highestLevel === 'number' ? data.highestLevel : 1,
        gems: typeof data.gems === 'number' ? data.gems : DEFAULT_PROFILE.gems,
        languageMode: VALID_LANG_MODES.includes(data.languageMode) ? data.languageMode : 'auto',
        soundEnabled: typeof data.soundEnabled === 'boolean' ? data.soundEnabled : true,
        themePreset: VALID_THEMES.includes(data.themePreset) ? data.themePreset : 'lanterns',
        motionEnabled: typeof data.motionEnabled === 'boolean' ? data.motionEnabled : true,
        bgDimness: typeof data.bgDimness === 'number' ? data.bgDimness : DEFAULT_PROFILE.bgDimness,
        footerName:
          typeof data.footerName === 'string' && data.footerName.length > 0
            ? data.footerName
            : (user.displayName || 'Lh words stream').slice(0, 40),
        footerGlowColor: VALID_GLOWS.includes(data.footerGlowColor) ? data.footerGlowColor : 'gold',
        bonusJarProgress: typeof data.bonusJarProgress === 'number' ? data.bonusJarProgress : 0,
        totalBonusWords: typeof data.totalBonusWords === 'number' ? data.totalBonusWords : 0,
        lastDailySpinDate: typeof data.lastDailySpinDate === 'string' ? data.lastDailySpinDate : '',
        tagalogMilestoneSeen: Boolean(data.tagalogMilestoneSeen),
      };
    }

    const defaultFooter =
      guestFallback.footerName && guestFallback.footerName !== 'Lh words stream'
        ? guestFallback.footerName
        : (user.displayName || 'Lh words stream').slice(0, 40);

    const initial: UserProfile = {
      ...guestFallback,
      uid: user.uid,
      displayName: (user.displayName || 'Player').slice(0, 60),
      footerName: defaultFooter,
    };

    const sanitized = sanitizeProfilePayload(initial, user.uid);
    await setDoc(ref, {
      ...sanitized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return initial;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Syncs updated profile fields to Firestore with server timestamps and strict key matching.
 */
export async function syncCloudProfile(user: User, profile: UserProfile): Promise<void> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  const sanitized = sanitizeProfilePayload(profile, user.uid);
  const { uid: _omitUid, ...updatableFields } = sanitized;
  try {
    await updateDoc(ref, {
      ...updatableFields,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    // If document doesn't exist yet, create it cleanly
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes('No document to update') || msg.includes('not-found')) {
      try {
        await setDoc(ref, {
          ...sanitized,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return;
      } catch (createErr) {
        handleFirestoreError(createErr, OperationType.CREATE, path);
      }
    }
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
