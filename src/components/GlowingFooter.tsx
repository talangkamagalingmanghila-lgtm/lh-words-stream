import { FOOTER_GLOW_PALETTES, type FooterGlowColor } from '../types';

interface GlowingFooterProps {
  name: string;
  glowColor: FooterGlowColor;
  onEditClick: () => void;
}

const SPARKLES = [
  { left: '6%', top: '12%', delay: '0s', size: 6 },
  { left: '19%', top: '68%', delay: '0.7s', size: 5 },
  { left: '81%', top: '14%', delay: '1.2s', size: 6 },
  { left: '92%', top: '62%', delay: '0.4s', size: 5 },
  { left: '50%', top: '4%', delay: '1.8s', size: 4 },
];

export function GlowingFooter({ name, glowColor, onEditClick }: GlowingFooterProps) {
  const palette = FOOTER_GLOW_PALETTES[glowColor] || FOOTER_GLOW_PALETTES.gold;
  const displayLabel = name.trim() || 'Lh words stream';

  return (
    <footer className="relative flex w-full shrink-0 items-center justify-center px-4 pt-1 pb-2.5">
      <button
        type="button"
        onClick={onEditClick}
        title="Customize glowing footer name"
        className="group relative flex min-h-[38px] max-w-[92%] items-center justify-center rounded-full px-6 py-1 focus-visible:outline-2 focus-visible:outline-amber-300"
      >
        {/* Floating micro-sparkles around the text */}
        {SPARKLES.map((sp, i) => (
          <svg
            key={i}
            viewBox="0 0 12 12"
            style={{
              left: sp.left,
              top: sp.top,
              width: sp.size,
              height: sp.size,
              animationDelay: sp.delay,
              color: palette.particle,
            }}
            className="animate-micro-sparkle pointer-events-none absolute"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M6 0 C6 4 8 6 12 6 C8 6 6 8 6 12 C6 8 4 6 0 6 C4 6 6 4 6 0 Z"
            />
          </svg>
        ))}

        {/* Breathing illuminated dedication text */}
        <span
          style={{ textShadow: palette.shadow }}
          className={`animate-footer-breathe font-display truncate text-base font-semibold tracking-wide ${palette.textClass}`}
        >
          {displayLabel}
        </span>
      </button>
    </footer>
  );
}
