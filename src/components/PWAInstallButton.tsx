import { useState } from 'react';
import { Smartphone, Share, PlusSquare, X, CheckCircle2 } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { soundEngine } from '../lib/audioEngine';

interface PWAInstallButtonProps {
  variant?: 'welcome' | 'settings';
}

export function PWAInstallButton({ variant = 'welcome' }: PWAInstallButtonProps) {
  const { canPromptNative, isInstalled, isIOS, promptNativeInstall } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);

  // Suppress button cleanly when already running in standalone installed mode
  if (isInstalled && !justInstalled) {
    return null;
  }

  const handleClick = async () => {
    soundEngine.unlock();
    soundEngine.playClick();

    if (canPromptNative) {
      const result = await promptNativeInstall();
      if (result === 'accepted') {
        soundEngine.playBonusWord();
        setJustInstalled(true);
      }
      return;
    }

    // Show crisp 2-step home screen instructions on iPhone/Safari or browsers without native prompt yet
    setShowGuide(true);
  };

  return (
    <>
      {justInstalled ? (
        <div className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Installed on Your Phone!</span>
        </div>
      ) : variant === 'welcome' ? (
        <button
          type="button"
          onClick={handleClick}
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl border border-sky-300/40 bg-slate-950/60 px-4 py-2.5 text-xs font-bold text-sky-200 backdrop-blur-md transition-all duration-150 hover:border-sky-300/70 hover:bg-slate-900/75 active:scale-[0.98]"
        >
          <Smartphone className="h-4 w-4 shrink-0 text-sky-300" />
          <span className="whitespace-nowrap">Install App on Phone</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="flex min-h-[46px] w-full items-center justify-between gap-3 rounded-2xl border border-sky-300/40 bg-sky-400/12 px-4 py-3 text-left transition-colors hover:bg-sky-400/20 active:scale-[0.99]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
              <Smartphone className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white">Install App on Phone</p>
              <p className="truncate text-xs text-sky-200/80">
                {canPromptNative
                  ? 'One-tap home screen install'
                  : isIOS
                    ? 'Tap Share → Add to Home Screen'
                    : 'Play full-screen from your home screen'}
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-lg bg-sky-300 px-2.5 py-1 text-[11px] font-extrabold text-slate-950">
            Install
          </span>
        </button>
      )}

      {/* Clear 2-Step Home Screen Guide Modal (iOS Safari & fallback) */}
      {showGuide && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Install Lh Words Stream on your phone"
          onClick={() => setShowGuide(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-3xl border border-white/15 bg-slate-950/96 p-5 text-left text-white shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-sky-300" />
                <h3 className="font-display text-lg font-bold">Install on Your Phone</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowGuide(false);
                }}
                aria-label="Close install instructions"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {isIOS
                ? 'Install Lh Words Stream in 2 quick taps on iPhone / iPad Safari:'
                : 'Add Lh Words Stream to your home screen in 2 quick steps:'}
            </p>

            <ol className="mt-4 space-y-3">
              <li className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
                  <Share className="h-4 w-4" />
                </div>
                <div className="text-xs leading-relaxed text-slate-200">
                  <span className="font-bold text-white">1. Tap Share</span>
                  <p className="mt-0.5 text-slate-300">
                    {isIOS
                      ? 'Tap the Share icon at the bottom of Safari.'
                      : 'Tap the browser menu (⋮) or Share button in your address bar.'}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300">
                  <PlusSquare className="h-4 w-4" />
                </div>
                <div className="text-xs leading-relaxed text-slate-200">
                  <span className="font-bold text-white">2. Add to Home Screen</span>
                  <p className="mt-0.5 text-slate-300">
                    {isIOS
                      ? 'Scroll down and tap "Add to Home Screen", then tap Add.'
                      : 'Tap "Install app" or "Add to Home screen" to launch full-screen.'}
                  </p>
                </div>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowGuide(false);
              }}
              className="mt-4 min-h-[44px] w-full rounded-2xl bg-amber-400 text-xs font-extrabold tracking-wide text-slate-950 uppercase hover:bg-amber-300"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
