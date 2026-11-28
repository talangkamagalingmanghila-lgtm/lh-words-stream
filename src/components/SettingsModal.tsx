import { useRef, useState } from 'react';
import {
  X,
  Volume2,
  VolumeX,
  Upload,
  Globe,
  Sparkles,
  LogOut,
  LogIn,
  Image as ImageIcon,
  Sliders,
  Compass,
  Crown,
  RotateCcw,
} from 'lucide-react';
import {
  FOOTER_GLOW_PALETTES,
  THEME_OPTIONS,
  UPPER_NAME_THEMES,
  type FooterGlowColor,
  type LanguageMode,
  type ThemePreset,
  type UpperNameTheme,
  type UserProfile,
} from '../types';
import { soundEngine } from '../lib/audioEngine';
import { compressImageFile } from '../lib/storage';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsModalProps {
  profile: UserProfile;
  isGoogleSignedIn: boolean;
  customBgUrl: string | null;
  customLogoUrl: string | null;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onJumpToLevel: (level: number) => void;
  onUploadCustomBg: (dataUrl: string) => void;
  onUploadCustomLogo: (dataUrl: string) => void;
  onResetCustomLogo: () => void;
  onGoogleLogin: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onTriggerMilestonePreview: () => void;
  onClose: () => void;
}

export function SettingsModal({
  profile,
  isGoogleSignedIn,
  customBgUrl,
  customLogoUrl,
  onUpdateProfile,
  onJumpToLevel,
  onUploadCustomBg,
  onUploadCustomLogo,
  onResetCustomLogo,
  onGoogleLogin,
  onSignOut,
  onTriggerMilestonePreview,
  onClose,
}: SettingsModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const logoInputRef = useRef<HTMLInputElement | null>(null);
  const [jumpInput, setJumpInput] = useState(String(profile.currentLevel));
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);
  const [logoMsg, setLogoMsg] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const handleLogoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoMsg('Updating logo...');
    try {
      const dataUrl = await compressImageFile(file, 320);
      onUploadCustomLogo(dataUrl);
      soundEngine.playBonusWord();
      setLogoMsg('Custom animated logo saved!');
    } catch {
      setLogoMsg('Could not load that logo image.');
    } finally {
      if (logoInputRef.current) logoInputRef.current.value = '';
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadMsg('Optimizing photo...');
    try {
      const dataUrl = await compressImageFile(file, 1080);
      onUploadCustomBg(dataUrl);
      soundEngine.playBonusWord();
      setUploadMsg('Custom animated photo applied!');
    } catch {
      setUploadMsg('Could not load that image. Please try another photo.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(jumpInput, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 5000) {
      soundEngine.playClick();
      onJumpToLevel(parsed);
      onClose();
    }
  };

  const languageModes: { id: LanguageMode; label: string; hint: string }[] = [
    { id: 'auto', label: 'Auto (EN → TL)', hint: 'English 1–1,000, then Tagalog 1,001+' },
    { id: 'english', label: 'English Only', hint: 'All levels play in English' },
    { id: 'tagalog', label: 'Tagalog Only', hint: 'All levels play in Tagalog' },
  ];

  const quickLevels = [
    { label: 'Lvl 1', value: 1 },
    { label: 'Lvl 101', value: 101 },
    { label: 'Lvl 501', value: 501 },
    { label: 'Lvl 1000', value: 1000 },
    { label: 'Lvl 1001', value: 1001 },
  ];

  return (
    <div
      className="absolute inset-0 z-50 flex items-end justify-center bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Game Settings"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88%] w-full flex-col overflow-hidden rounded-t-3xl border-t border-white/15 bg-slate-950/95 text-white shadow-2xl"
      >
        {/* Sheet Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="font-display text-lg font-bold tracking-tight text-white">Settings &amp; Personalize</h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="Close settings"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-slate-200 hover:bg-white/18"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="custom-scroll flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {/* Install App on Phone (PWA) */}
          <PWAInstallButton variant="settings" />

          {/* 0A. Upload Custom Logo (with live preview & reset) */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Crown className="h-4 w-4 text-amber-300" />
              <span>Upload Custom Logo</span>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3">
              {/* Circular Live Preview */}
              <div className="animate-logo-float relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-amber-300/80 bg-gradient-to-br from-amber-500/30 via-slate-900 to-amber-900/50">
                {customLogoUrl ? (
                  <img
                    src={customLogoUrl}
                    alt="Logo preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Crown className="h-6 w-6 text-amber-300" />
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <p className="text-xs text-slate-300">
                  {customLogoUrl ? 'Custom logo active in upper badge' : 'Using default golden crown emblem'}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      logoInputRef.current?.click();
                    }}
                    className="flex min-h-[36px] items-center gap-1.5 rounded-xl bg-amber-400 px-3 text-xs font-bold text-slate-950 hover:bg-amber-300"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Logo</span>
                  </button>
                  {customLogoUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onResetCustomLogo();
                        setLogoMsg('Restored default golden crown emblem.');
                      }}
                      className="flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-3 text-xs font-semibold text-slate-200 hover:bg-white/15"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoFileChange}
                className="hidden"
              />
            </div>
            {logoMsg && <p className="text-xs text-amber-200">{logoMsg}</p>}
          </section>

          {/* 0B. Custom Animated Name & Vibrant Color Theme Selector */}
          <section className="space-y-3 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles className="h-4 w-4 text-amber-300" />
                <span>Custom Animated Name</span>
              </div>
              <span
                className={`font-display max-w-[140px] truncate text-sm font-extrabold ${
                  UPPER_NAME_THEMES[profile.upperNameColor]?.className || 'text-wave-rainbow'
                }`}
              >
                {profile.upperName.trim() || 'Lh words stream'}
              </span>
            </div>

            <input
              type="text"
              maxLength={36}
              value={profile.upperName}
              onChange={(e) => onUpdateProfile({ upperName: e.target.value })}
              placeholder="Enter animated display name..."
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-white/8 px-3.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
            />

            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(UPPER_NAME_THEMES) as UpperNameTheme[]).map((themeKey) => {
                const t = UPPER_NAME_THEMES[themeKey];
                const active = profile.upperNameColor === themeKey;
                return (
                  <button
                    key={themeKey}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateProfile({ upperNameColor: themeKey });
                    }}
                    className={`flex min-h-[42px] items-center gap-2.5 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-amber-300 bg-white/15 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full"
                      style={{ background: t.swatch }}
                    />
                    <span className="truncate">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 1. Sound Effects */}
          <section className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="flex items-center gap-3">
              {profile.soundEnabled ? (
                <Volume2 className="h-5 w-5 text-amber-300" />
              ) : (
                <VolumeX className="h-5 w-5 text-slate-400" />
              )}
              <div>
                <p className="text-sm font-semibold text-white">Sound Effects</p>
                <p className="text-xs text-slate-400">Harp swipe notes, chimes &amp; fanfare</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = !profile.soundEnabled;
                soundEngine.setEnabled(next);
                if (next) soundEngine.playClick();
                onUpdateProfile({ soundEnabled: next });
              }}
              className={`min-h-[40px] min-w-[76px] rounded-xl px-4 text-xs font-bold transition-colors ${
                profile.soundEnabled
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-white/10 text-slate-300'
              }`}
            >
              {profile.soundEnabled ? 'On' : 'Muted'}
            </button>
          </section>

          {/* 2. Language Mode */}
          <section className="space-y-2.5 border-t border-white/10 pt-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Globe className="h-4 w-4 text-amber-300" />
              <span>Language Mode</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-white/6 p-1">
              {languageModes.map((m) => {
                const active = profile.languageMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateProfile({ languageMode: m.id });
                    }}
                    className={`min-h-[40px] rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-amber-400 text-slate-950 shadow-sm'
                        : 'text-slate-300 hover:bg-white/8'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-400">
              {languageModes.find((m) => m.id === profile.languageMode)?.hint}
            </p>
          </section>

          {/* 3. Level Jump & Milestone Preview */}
          <section className="space-y-2.5 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Compass className="h-4 w-4 text-amber-300" />
                <span>Level Jump</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playStageUnlock();
                  onClose();
                  onTriggerMilestonePreview();
                }}
                className="text-xs font-semibold text-amber-300 underline-offset-4 hover:underline"
              >
                Preview Level 1,000 Unlock
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {quickLevels.map((ql) => (
                <button
                  key={ql.value}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setJumpInput(String(ql.value));
                    onJumpToLevel(ql.value);
                    onClose();
                  }}
                  className={`min-h-[36px] rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                    profile.currentLevel === ql.value
                      ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                      : 'border-white/12 bg-white/5 text-slate-200 hover:bg-white/12'
                  }`}
                >
                  {ql.label}
                </button>
              ))}
            </div>
            <form onSubmit={handleJumpSubmit} className="flex gap-2">
              <input
                type="number"
                min={1}
                max={5000}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                aria-label="Enter level number"
                className="min-h-[42px] flex-1 rounded-xl border border-white/15 bg-white/8 px-3 text-sm text-white tabular-nums focus:border-amber-300 focus:outline-none"
                placeholder="1 – 2000+"
              />
              <button
                type="submit"
                className="min-h-[42px] rounded-xl bg-amber-400 px-4 text-xs font-bold text-slate-950 hover:bg-amber-300"
              >
                Go to Level
              </button>
            </form>
          </section>

          {/* 4. Glowing Custom Footer Name */}
          <section className="space-y-3 border-t border-white/10 pt-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Sparkles className="h-4 w-4 text-amber-300" />
              <span>Illuminated Footer Name</span>
            </div>
            <input
              type="text"
              maxLength={40}
              value={profile.footerName}
              onChange={(e) => onUpdateProfile({ footerName: e.target.value })}
              placeholder="Your name or dedication..."
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-white/8 px-3.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(FOOTER_GLOW_PALETTES) as FooterGlowColor[]).map((colorKey) => {
                const pal = FOOTER_GLOW_PALETTES[colorKey];
                const active = profile.footerGlowColor === colorKey;
                return (
                  <button
                    key={colorKey}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateProfile({ footerGlowColor: colorKey });
                    }}
                    className={`flex min-h-[42px] items-center gap-2.5 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-white/70 bg-white/15 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full"
                      style={{ backgroundColor: pal.swatch, boxShadow: `0 0 10px ${pal.swatch}` }}
                    />
                    <span className="truncate">{pal.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 5. Animated & Uploadable Background Theme */}
          <section className="space-y-3 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <ImageIcon className="h-4 w-4 text-amber-300" />
                <span>Animated Background Theme</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  fileInputRef.current?.click();
                }}
                className="flex min-h-[36px] items-center gap-1.5 rounded-xl border border-amber-300/45 bg-amber-400/15 px-3 text-xs font-bold text-amber-200 hover:bg-amber-400/25"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Upload Photo</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {uploadMsg && <p className="text-xs text-amber-200">{uploadMsg}</p>}

            <div className="grid grid-cols-2 gap-2.5">
              {THEME_OPTIONS.map((theme) => {
                const selected = profile.themePreset === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateProfile({ themePreset: theme.id as ThemePreset });
                    }}
                    className={`group relative h-24 overflow-hidden rounded-2xl border text-left transition-transform active:scale-[0.98] ${
                      selected ? 'border-amber-300 ring-2 ring-amber-300/60' : 'border-white/15'
                    }`}
                    style={{ background: theme.fallbackGradient }}
                  >
                    {theme.imageUrl && (
                      <img
                        src={theme.imageUrl}
                        alt={theme.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <div className="absolute inset-x-2.5 bottom-2">
                      <p className="truncate text-xs font-bold text-white">{theme.name}</p>
                      <p className="truncate text-[10px] text-slate-300">{theme.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {customBgUrl && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onUpdateProfile({ themePreset: 'custom' });
                }}
                className={`relative flex h-16 w-full items-center gap-3 overflow-hidden rounded-2xl border px-3 text-left ${
                  profile.themePreset === 'custom'
                    ? 'border-amber-300 bg-amber-400/15 ring-1 ring-amber-300/50'
                    : 'border-white/15 bg-white/5'
                }`}
              >
                <img
                  src={customBgUrl}
                  alt="Uploaded theme"
                  className="h-11 w-11 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-white">Your Uploaded Photo</p>
                  <p className="text-[11px] text-slate-300">Animated with Ken Burns &amp; particles</p>
                </div>
              </button>
            )}

            {/* Motion toggle & Dimness slider */}
            <div className="space-y-3 rounded-2xl bg-white/5 p-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <Sliders className="h-3.5 w-3.5 text-amber-300" />
                  <span>Live Motion &amp; Particles</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onUpdateProfile({ motionEnabled: !profile.motionEnabled });
                  }}
                  className={`min-h-[34px] rounded-lg px-3 text-xs font-bold ${
                    profile.motionEnabled ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {profile.motionEnabled ? 'Active' : 'Paused'}
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Background Dimness</span>
                  <span className="tabular-nums font-semibold text-amber-200">
                    {Math.round(profile.bgDimness * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={75}
                  value={Math.round(profile.bgDimness * 100)}
                  onChange={(e) => onUpdateProfile({ bgDimness: Number(e.target.value) / 100 })}
                  aria-label="Background dimness"
                  className="h-2 w-full cursor-pointer accent-amber-400"
                />
              </div>
            </div>
          </section>

          {/* 6. Account */}
          <section className="flex items-center justify-between gap-3 border-t border-white/10 pt-5 pb-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {isGoogleSignedIn ? profile.displayName : 'Guest Mode'}
              </p>
              <p className="text-xs text-slate-400">
                {isGoogleSignedIn ? 'Signed in with Google · Saved locally' : 'Auto-saved on this device'}
              </p>
            </div>
            {isGoogleSignedIn ? (
              <button
                type="button"
                disabled={authBusy}
                onClick={async () => {
                  soundEngine.playClick();
                  setAuthBusy(true);
                  try {
                    await onSignOut();
                  } finally {
                    setAuthBusy(false);
                  }
                }}
                className="flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-white/10 px-3.5 text-xs font-bold text-slate-200 hover:bg-white/18"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={async () => {
                  soundEngine.playClick();
                  setAuthBusy(true);
                  try {
                    await onGoogleLogin();
                  } catch {
                    // Handled gracefully
                  } finally {
                    setAuthBusy(false);
                  }
                }}
                className="flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-white px-3.5 text-xs font-bold text-slate-900 hover:bg-amber-50"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Google Sign-In</span>
              </button>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
