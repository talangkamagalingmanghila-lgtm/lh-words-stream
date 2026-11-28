import { DEFAULT_PROFILE, type UserProfile } from '../types';

const PROFILE_STORAGE_KEY = 'lh_words_stream_profile_v1';
const CUSTOM_BG_STORAGE_KEY = 'lh_words_stream_custom_bg_v1';
const CUSTOM_LOGO_STORAGE_KEY = 'lh_words_stream_custom_logo_v1';
const LEVEL_STATE_PREFIX = 'lh_words_stream_lvl_';

export interface SavedLevelProgress {
  puzzleId: string;
  foundWords: string[];
  revealedCells: string[];
  bonusWords: string[];
}

export function loadLocalProfile(): UserProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROFILE };
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      currentLevel: typeof parsed.currentLevel === 'number' && parsed.currentLevel >= 1 ? parsed.currentLevel : 1,
      highestLevel: typeof parsed.highestLevel === 'number' && parsed.highestLevel >= 1 ? parsed.highestLevel : 1,
      gems: typeof parsed.gems === 'number' && parsed.gems >= 0 ? parsed.gems : DEFAULT_PROFILE.gems,
      bgDimness: typeof parsed.bgDimness === 'number' ? Math.min(0.8, Math.max(0.1, parsed.bgDimness)) : DEFAULT_PROFILE.bgDimness,
    };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

export function saveLocalProfile(profile: UserProfile): void {
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function loadCustomBackground(): string | null {
  try {
    return window.localStorage.getItem(CUSTOM_BG_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveCustomBackground(dataUrl: string): boolean {
  try {
    window.localStorage.setItem(CUSTOM_BG_STORAGE_KEY, dataUrl);
    return true;
  } catch {
    return false;
  }
}

export function loadCustomLogo(): string | null {
  try {
    return window.localStorage.getItem(CUSTOM_LOGO_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveCustomLogo(dataUrl: string): boolean {
  try {
    window.localStorage.setItem(CUSTOM_LOGO_STORAGE_KEY, dataUrl);
    return true;
  } catch {
    return false;
  }
}

export function clearCustomLogo(): void {
  try {
    window.localStorage.removeItem(CUSTOM_LOGO_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function loadLevelProgress(puzzleId: string): SavedLevelProgress | null {
  try {
    const raw = window.localStorage.getItem(LEVEL_STATE_PREFIX + puzzleId);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedLevelProgress;
    if (parsed.puzzleId !== puzzleId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveLevelProgress(state: SavedLevelProgress): void {
  try {
    window.localStorage.setItem(LEVEL_STATE_PREFIX + state.puzzleId, JSON.stringify(state));
  } catch {
    // Clean older level entries if quota reached
    try {
      const keys = Object.keys(window.localStorage).filter((k) => k.startsWith(LEVEL_STATE_PREFIX));
      keys.slice(0, Math.max(1, keys.length - 5)).forEach((k) => window.localStorage.removeItem(k));
      window.localStorage.setItem(LEVEL_STATE_PREFIX + state.puzzleId, JSON.stringify(state));
    } catch {
      // Ignore
    }
  }
}

/**
 * Downscales and compresses an uploaded photo onto an offscreen canvas so it fits comfortably in localStorage.
 */
export function compressImageFile(file: File, maxDimension = 1080): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.76);
        resolve(compressed);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
