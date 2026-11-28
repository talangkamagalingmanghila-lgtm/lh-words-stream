import { useEffect, useRef } from 'react';
import type { PraiseWord } from '../types';

export interface PraiseBurstEvent {
  id: number;
  word: PraiseWord;
  type: 'praise' | 'fireworks';
}

interface CelebrationOverlayProps {
  event: PraiseBurstEvent | null;
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  life: number;
  maxLife: number;
  shape: 'rect' | 'sparkle';
  homing: boolean;
}

const CONFETTI_COLORS = ['#FDE047', '#F59E0B', '#FFFFFF', '#FB7185', '#38BDF8', '#34D399', '#C084FC'];

export function CelebrationOverlay({ event }: CelebrationOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!event) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    const width = parent?.clientWidth || 430;
    const height = parent?.clientHeight || 860;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles: ConfettiParticle[] = [];

    if (event.type === 'praise') {
      const originX = width * 0.5;
      const originY = height * 0.44;
      const topTargetX = width * 0.56;
      const topTargetY = 26;

      for (let i = 0; i < 42; i++) {
        const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.25;
        const speed = 2.6 + Math.random() * 5.2;
        particles.push({
          x: originX + (Math.random() - 0.5) * 40,
          y: originY + (Math.random() - 0.5) * 18,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          targetX: topTargetX + (Math.random() - 0.5) * 110,
          targetY: topTargetY + (Math.random() - 0.5) * 18,
          size: 3.5 + Math.random() * 4.5,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.28,
          life: 0,
          maxLife: 54 + Math.random() * 24,
          shape: i % 2 === 0 ? 'sparkle' : 'rect',
          homing: i % 3 !== 0,
        });
      }
    } else {
      // Multi-burst celebratory fireworks for Level 1,000 Tagalog Master unlock
      const centers = [
        { x: width * 0.28, y: height * 0.26 },
        { x: width * 0.72, y: height * 0.24 },
        { x: width * 0.5, y: height * 0.36 },
        { x: width * 0.32, y: height * 0.48 },
        { x: width * 0.68, y: height * 0.45 },
      ];
      centers.forEach((center) => {
        for (let i = 0; i < 28; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 2 + Math.random() * 5.8;
          particles.push({
            x: center.x,
            y: center.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.2,
            targetX: center.x,
            targetY: center.y,
            size: 3 + Math.random() * 4.5,
            color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.22,
            life: 0,
            maxLife: 75 + Math.random() * 35,
            shape: i % 2 === 0 ? 'sparkle' : 'rect',
            homing: false,
          });
        }
      });
    }

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const p of particles) {
        p.life++;
        if (p.life >= p.maxLife) continue;
        alive++;

        const progress = p.life / p.maxLife;
        if (p.homing && progress > 0.24) {
          // Smoothly pull golden sparkles & confetti up toward the top HUD bar
          const pull = 0.095;
          p.vx += (p.targetX - p.x) * pull * 0.08;
          p.vy += (p.targetY - p.y) * pull * 0.1;
          p.vx *= 0.92;
          p.vy *= 0.92;
        } else {
          p.vy += 0.09;
          p.vx *= 0.985;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        const alpha = progress < 0.72 ? 1 : Math.max(0, 1 - (progress - 0.72) / 0.28);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'sparkle') {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size * 0.65, -p.size * 0.35, p.size * 1.3, p.size * 0.7);
        }
        ctx.restore();
      }

      if (alive > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [event]);

  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {event && event.type === 'praise' && (
        <div
          key={event.id}
          className="absolute inset-x-0 top-[41%] flex -translate-y-1/2 items-center justify-center"
        >
          <div className="animate-praise-pop relative flex items-center justify-center rounded-2xl border border-amber-300/60 bg-slate-950/75 px-7 py-2.5 shadow-[0_0_38px_rgba(251,191,36,0.5)] backdrop-blur-md">
            <span
              className="font-display text-gold-shimmer text-3xl font-extrabold tracking-wide drop-shadow-[0_2px_10px_rgba(245,158,11,0.55)]"
            >
              {event.word}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
