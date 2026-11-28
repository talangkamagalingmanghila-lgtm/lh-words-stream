export type LanguageMode = 'auto' | 'english' | 'tagalog';
export type PuzzleLanguage = 'english' | 'tagalog';
export type ThemePreset = 'lanterns' | 'sunset_castle' | 'starry_night' | 'autumn_forest' | 'custom';
export type FooterGlowColor = 'gold' | 'rose' | 'purple' | 'cyan';
export type UpperNameTheme = 'rainbow' | 'gold' | 'rose' | 'aurora';
export type GameScreen = 'WELCOME' | 'PLAYING';
export type PraiseWord = 'AWESOME!' | 'AMAZING!' | 'GREAT!' | 'WOW!';

export interface UserProfile {
  uid: string;
  displayName: string;
  currentLevel: number;
  highestLevel: number;
  gems: number;
  languageMode: LanguageMode;
  soundEnabled: boolean;
  themePreset: ThemePreset;
  motionEnabled: boolean;
  bgDimness: number;
  upperName: string;
  upperNameColor: UpperNameTheme;
  footerName: string;
  footerGlowColor: FooterGlowColor;
  bonusJarProgress: number;
  totalBonusWords: number;
  lastDailySpinDate: string;
  tagalogMilestoneSeen: boolean;
}

export interface PlacedWord {
  word: string;
  row: number;
  col: number;
  dir: 'H' | 'V';
}

export interface GridCell {
  row: number;
  col: number;
  letter: string;
  wordIndices: number[];
}

export interface CrosswordPuzzle {
  id: string;
  levelNumber: number;
  language: PuzzleLanguage;
  title?: string;
  isCustom?: boolean;
  wheelLetters: string[];
  rows: number;
  cols: number;
  words: PlacedWord[];
  cells: Map<string, GridCell>;
  validBonusWords: Set<string>;
}

export interface CustomLevelPayload {
  t: string; // title
  w: string[]; // words
  l?: string[]; // optional explicit letters
}

export interface ThemeOption {
  id: ThemePreset;
  name: string;
  subtitle: string;
  imageUrl?: string;
  fallbackGradient: string;
  particleStyle: 'lantern' | 'ember' | 'star' | 'leaf';
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'lanterns',
    name: 'Lanterns over Water',
    subtitle: 'Floating twilight paper lanterns',
    imageUrl: '/src/assets/images/theme_lanterns_water_1795877955805.jpg',
    fallbackGradient: 'linear-gradient(180deg, #0b1730 0%, #13284b 50%, #091322 100%)',
    particleStyle: 'lantern',
  },
  {
    id: 'sunset_castle',
    name: 'Sunset Castle',
    subtitle: 'Dusky amber hilltop silhouette',
    imageUrl: '/src/assets/images/theme_sunset_castle_1795877957195.jpg',
    fallbackGradient: 'linear-gradient(180deg, #1b1730 0%, #7a3e24 48%, #16141f 100%)',
    particleStyle: 'ember',
  },
  {
    id: 'starry_night',
    name: 'Starry Night Sky',
    subtitle: 'Alpine Milky Way reflection',
    imageUrl: '/src/assets/images/theme_starry_night_1795877956719.jpg',
    fallbackGradient: 'linear-gradient(180deg, #060b19 0%, #10253f 55%, #07101f 100%)',
    particleStyle: 'star',
  },
  {
    id: 'autumn_forest',
    name: 'Golden Autumn Forest',
    subtitle: 'Sunlit amber birch canopy',
    imageUrl: '/src/assets/images/theme_autumn_forest_1795877956681.jpg',
    fallbackGradient: 'linear-gradient(180deg, #3c2610 0%, #8a541a 48%, #201309 100%)',
    particleStyle: 'leaf',
  },
];

export const PRAISE_WORDS: readonly PraiseWord[] = ['AWESOME!', 'AMAZING!', 'GREAT!', 'WOW!'] as const;

export const UPPER_NAME_THEMES: Record<
  UpperNameTheme,
  { label: string; className: string; swatch: string; glow: string }
> = {
  rainbow: {
    label: 'Rainbow Wave',
    className: 'text-wave-rainbow',
    swatch: 'linear-gradient(135deg, #fde047, #fb7185, #a78bfa, #38bdf8)',
    glow: '0 0 18px rgba(251, 191, 36, 0.45)',
  },
  gold: {
    label: 'Royal Gold',
    className: 'text-wave-gold',
    swatch: 'linear-gradient(135deg, #f59e0b, #fef08a, #ffffff, #f59e0b)',
    glow: '0 0 18px rgba(245, 158, 11, 0.55)',
  },
  rose: {
    label: 'Sunset Rose',
    className: 'text-wave-rose',
    swatch: 'linear-gradient(135deg, #fb7185, #f472b6, #fde68a, #f43f5e)',
    glow: '0 0 18px rgba(251, 113, 133, 0.52)',
  },
  aurora: {
    label: 'Ocean Aurora',
    className: 'text-wave-aurora',
    swatch: 'linear-gradient(135deg, #38bdf8, #34d399, #c084fc, #38bdf8)',
    glow: '0 0 18px rgba(56, 189, 248, 0.52)',
  },
};

export const FOOTER_GLOW_PALETTES: Record<
  FooterGlowColor,
  { label: string; textClass: string; shadow: string; swatch: string; particle: string }
> = {
  gold: {
    label: 'Warm Gold',
    textClass: 'text-amber-200',
    shadow: '0 0 10px rgba(251, 191, 36, 0.9), 0 0 22px rgba(245, 158, 11, 0.55)',
    swatch: '#FBBF24',
    particle: '#FDE68A',
  },
  rose: {
    label: 'Romantic Rose Pink',
    textClass: 'text-rose-200',
    shadow: '0 0 10px rgba(251, 113, 133, 0.92), 0 0 22px rgba(244, 63, 94, 0.55)',
    swatch: '#FB7185',
    particle: '#FECDD3',
  },
  purple: {
    label: 'Royal Purple',
    textClass: 'text-violet-200',
    shadow: '0 0 10px rgba(167, 139, 250, 0.92), 0 0 22px rgba(139, 92, 246, 0.58)',
    swatch: '#A78BFA',
    particle: '#DDD6FE',
  },
  cyan: {
    label: 'Cyan Blue',
    textClass: 'text-cyan-200',
    shadow: '0 0 10px rgba(56, 189, 248, 0.92), 0 0 22px rgba(14, 165, 233, 0.58)',
    swatch: '#38BDF8',
    particle: '#BAE6FD',
  },
};

export const DEFAULT_PROFILE: UserProfile = {
  uid: 'guest',
  displayName: 'Guest Player',
  currentLevel: 1,
  highestLevel: 1,
  gems: 150,
  languageMode: 'auto',
  soundEnabled: true,
  themePreset: 'lanterns',
  motionEnabled: true,
  bgDimness: 0.36,
  upperName: 'Lh words stream',
  upperNameColor: 'rainbow',
  footerName: 'Lh words stream',
  footerGlowColor: 'gold',
  bonusJarProgress: 0,
  totalBonusWords: 0,
  lastDailySpinDate: '',
  tagalogMilestoneSeen: false,
};
