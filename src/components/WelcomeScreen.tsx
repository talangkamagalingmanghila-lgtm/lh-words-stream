import { useState } from 'react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { soundEngine } from '../lib/audioEngine';
import { PWAInstallButton } from './PWAInstallButton';

interface WelcomeScreenProps {
  savedLevel: number;
  customPuzzleTitle?: string | null;
  onGoogleLogin: () => Promise<void>;
  onPlayGuest: () => void;
}

export function WelcomeScreen({
  savedLevel,
  customPuzzleTitle,
  onGoogleLogin,
  onPlayGuest,
}: WelcomeScreenProps) {
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const handleGoogleClick = async () => {
    soundEngine.unlock();
    soundEngine.playClick();
    setAuthError(null);
    setLoadingGoogle(true);
    try {
      await onGoogleLogin();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in could not complete.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError('Google sign-in popup was blocked or cancelled. You can play immediately as Guest.');
      }
    } finally {
      setLoadingGoogle(false);
    }
  };

  const handleGuestClick = () => {
    soundEngine.unlock();
    soundEngine.playClick();
    onPlayGuest();
  };

  return (
    <div className="relative z-20 flex h-full w-full flex-col items-center justify-between px-6 py-10 text-center">
      {/* Top quiet stage kicker */}
      <div className="pt-4">
        <p className="text-xs font-medium tracking-widest text-amber-200/80 uppercase">
          English · Tagalog Word Journey
        </p>
      </div>

      {/* Center hero lockup */}
      <div className="flex w-full max-w-[330px] flex-col items-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-300/40 bg-slate-950/65 shadow-[0_0_32px_rgba(251,191,36,0.28)] backdrop-blur-md">
          <Sparkles className="h-8 w-8 text-amber-300" />
        </div>

        <h1 className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)] [text-wrap:balance]">
          Lh words stream
        </h1>

        <p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-slate-200/90">
          Swipe glowing letters across 2,000+ handcrafted &amp; procedural English and Tagalog crossword puzzles.
        </p>

        {customPuzzleTitle && (
          <div className="mt-4 w-full rounded-xl border border-amber-300/45 bg-amber-500/15 px-4 py-2.5 text-xs font-medium text-amber-100 backdrop-blur-md">
            Shared Puzzle Ready: <span className="font-bold text-white">{customPuzzleTitle}</span>
          </div>
        )}
      </div>

      {/* Bottom ergonomic action dock */}
      <div className="flex w-full max-w-[330px] flex-col gap-3 pb-4">
        <button
          type="button"
          onClick={handleGoogleClick}
          disabled={loadingGoogle}
          className="flex min-h-[50px] w-full items-center justify-center gap-3 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition-transform duration-150 hover:bg-amber-50 active:scale-[0.98] disabled:opacity-70"
        >
          {loadingGoogle ? (
            <Loader2 className="h-4 w-4 animate-spin text-slate-700" />
          ) : (
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          )}
          <span className="whitespace-nowrap">Continue with Google</span>
        </button>

        <button
          type="button"
          onClick={handleGuestClick}
          className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-amber-300/50 bg-amber-400/20 px-5 py-3 text-sm font-bold text-amber-100 backdrop-blur-md transition-all duration-150 hover:bg-amber-400/30 active:scale-[0.98]"
        >
          <span className="whitespace-nowrap">
            {savedLevel > 1 ? `Play as Guest · Level ${savedLevel}` : 'Play as Guest'}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </button>

        <PWAInstallButton variant="welcome" />

        {authError && (
          <p className="mt-1 rounded-xl bg-rose-950/70 px-3 py-2 text-xs text-rose-200 ring-1 ring-rose-400/30">
            {authError}
          </p>
        )}

        <p className="pt-1 text-xs text-slate-300/75">
          Auto-saves instantly · Unlock Tagalog Master at Level 1,000
        </p>
      </div>
    </div>
  );
}
