import { useEffect, useRef, useState } from 'react';
import { THEME_OPTIONS, type ThemePreset } from '../types';

interface AnimatedBackgroundProps {
  themePreset: ThemePreset;
  customBgUrl: string | null;
  motionEnabled: boolean;
  dimness: number;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  hue: string;
}

export function AnimatedBackground({
  themePreset,
  customBgUrl,
  motionEnabled,
  dimness,
}: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const activePreset = THEME_OPTIONS.find((t) => t.id === themePreset) || THEME_OPTIONS[0];
  const imageSrc = themePreset === 'custom' && customBgUrl ? customBgUrl : activePreset.imageUrl;

  useEffect(() => {
    setImgFailed(false);
  }, [imageSrc]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const style = themePreset === 'custom' ? 'lantern' : activePreset.particleStyle;
    const paletteMap: Record<typeof style, string[]> = {
      lantern: ['#FDE68A', '#FBBF24', '#FDBA74', '#FEF3C7'],
      ember: ['#FDBA74', '#FB923C', '#FDE047', '#FED7AA'],
      star: ['#E0F2FE', '#BAE6FD', '#FEF9C3', '#FFFFFF'],
      leaf: ['#FCD34D', '#F59E0B', '#FDBA74', '#FEF08A'],
    };
    const colors = paletteMap[style];

    const w = canvas.parentElement?.clientWidth || 430;
    const h = canvas.parentElement?.clientHeight || 860;
    const count = 34;

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: style === 'star' ? 1 + Math.random() * 2.2 : 1.6 + Math.random() * 3.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: style === 'leaf' ? 0.18 + Math.random() * 0.35 : -(0.16 + Math.random() * 0.42),
      alpha: 0.2 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      hue: colors[Math.floor(Math.random() * colors.length)],
    }));

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      const cw = canvas.parentElement?.clientWidth || 430;
      const ch = canvas.parentElement?.clientHeight || 860;
      ctx.clearRect(0, 0, cw, ch);

      if (!motionEnabled) {
        // Render one serene static frame when motion is paused
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.hue;
          ctx.globalAlpha = p.alpha * 0.45;
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        return;
      }

      tick += 0.018;
      particles.forEach((p) => {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.22;
        p.y += p.vy;

        if (p.y < -12) {
          p.y = ch + 12;
          p.x = Math.random() * cw;
        } else if (p.y > ch + 12) {
          p.y = -12;
          p.x = Math.random() * cw;
        }
        if (p.x < -12) p.x = cw + 12;
        if (p.x > cw + 12) p.x = -12;

        const twinkle = 0.5 + 0.5 * Math.sin(tick * 1.9 + p.phase);
        const radius = p.r * (0.85 + twinkle * 0.35);

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 2.6);
        grad.addColorStop(0, p.hue);
        grad.addColorStop(1, 'rgba(255,255,255,0)');

        ctx.globalAlpha = p.alpha * (0.45 + twinkle * 0.55);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 2.6, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [themePreset, activePreset.particleStyle, motionEnabled]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ background: activePreset.fallbackGradient }}
      aria-hidden="true"
    >
      {imageSrc && !imgFailed && (
        <img
          src={imageSrc}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover object-center ${
            motionEnabled ? 'animate-ken-burns' : 'scale-105'
          }`}
        />
      )}

      {/* Adjustable contrast scrim + soft top/bottom vignette for effortless tile legibility */}
      <div
        className="absolute inset-0 transition-opacity duration-200"
        style={{
          background: `linear-gradient(180deg, rgba(6, 10, 20, ${Math.min(0.88, dimness + 0.16)}) 0%, rgba(8, 12, 24, ${dimness}) 45%, rgba(6, 10, 20, ${Math.min(0.92, dimness + 0.24)}) 100%)`,
        }}
      />

      {/* Floating ambient golden motes / bokeh / stars */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
