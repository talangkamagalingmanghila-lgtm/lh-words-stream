import { UPPER_NAME_THEMES, type UpperNameTheme } from '../types';

interface UpperBrandBadgeProps {
  logoUrl: string | null;
  name: string;
  colorTheme: UpperNameTheme;
  onCustomizeClick: () => void;
}

/**
 * Sleek upper-stage animated custom logo + vibrant shimmering name badge
 * positioned between the top game header and the crossword board.
 */
export function UpperBrandBadge({
  logoUrl,
  name,
  colorTheme,
  onCustomizeClick,
}: UpperBrandBadgeProps) {
  const theme = UPPER_NAME_THEMES[colorTheme] || UPPER_NAME_THEMES.rainbow;
  const displayName = name.trim() || 'Lh words stream';

  return (
    <div className="flex w-full shrink-0 items-center justify-center px-4 pt-1 pb-0.5">
      <button
        type="button"
        onClick={onCustomizeClick}
        title="Customize animated logo & name in Settings"
        className="group relative flex max-w-full items-center gap-3 rounded-2xl border border-white/15 bg-slate-950/48 px-3.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.36)] backdrop-blur-md transition-colors hover:border-amber-300/45 hover:bg-slate-950/65 focus-visible:outline-2 focus-visible:outline-amber-300"
      >
        {/* Custom Animated Glowing Logo Frame */}
        <div className="animate-logo-float relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-amber-300/80 bg-gradient-to-br from-amber-500/30 via-slate-900 to-amber-900/50">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt="Custom brand logo"
              className="h-full w-full object-cover"
            />
          ) : (
            /* Crisp default golden crown & star emblem */
            <svg
              viewBox="0 0 48 48"
              className="h-8 w-8 drop-shadow-[0_2px_6px_rgba(251,191,36,0.75)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="crownGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="50%" stopColor="#FBBF24" />
                  <stop offset="100%" stopColor="#D97706" />
                </linearGradient>
              </defs>
              {/* Crown silhouette */}
              <path
                d="M9 33 L7 18 L16 23 L24 12 L32 23 L41 18 L39 33 Z"
                fill="url(#crownGoldGrad)"
                stroke="#FEF9C3"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <rect x="9" y="34" width="30" height="4" rx="2" fill="#FDE047" />
              {/* Crown jewels */}
              <circle cx="7" cy="16.5" r="2.1" fill="#FEF08A" />
              <circle cx="24" cy="10" r="2.6" fill="#FFFFFF" />
              <circle cx="41" cy="16.5" r="2.1" fill="#FEF08A" />
              {/* Center star */}
              <path
                d="M24 20.5 L25.4 23.6 L28.8 24 L26.2 26.2 L27 29.5 L24 27.7 L21 29.5 L21.8 26.2 L19.2 24 L22.6 23.6 Z"
                fill="#FFFBEB"
              />
            </svg>
          )}

          {/* Sweeping shimmer glare across the logo frame */}
          <div
            aria-hidden="true"
            className="animate-logo-sheen pointer-events-none absolute inset-y-0 w-4 bg-gradient-to-r from-transparent via-white/55 to-transparent"
          />
        </div>

        {/* Vibrant Animated Custom Name */}
        <div className="animate-name-float min-w-0 pr-1 text-left">
          <span
            style={{ filter: `drop-shadow(${theme.glow})` }}
            className={`font-display block max-w-[235px] truncate text-xl font-extrabold tracking-tight leading-tight ${theme.className}`}
          >
            {displayName}
          </span>
        </div>
      </button>
    </div>
  );
}
