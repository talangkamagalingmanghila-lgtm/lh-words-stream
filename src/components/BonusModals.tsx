import { useRef, useState, type CSSProperties } from 'react';
import { X, Gem, Sparkles, Copy, Check, Play, Trophy, Gift } from 'lucide-react';
import { soundEngine } from '../lib/audioEngine';
import { encodeCustomLevelUrl, generateCustomPuzzle } from '../lib/crosswordEngine';
import type { CrosswordPuzzle } from '../types';
import { DancingGirlCelebration } from './DancingGirlCelebration';

/* -------------------------------------------------------------------------- */
/* 1. Bonus Words Jar Modal                                                   */
/* -------------------------------------------------------------------------- */
interface BonusJarModalProps {
  progress: number;
  totalBonusWords: number;
  levelBonusWords: string[];
  onClaimReward: () => void;
  onClose: () => void;
}

export function BonusJarModal({
  progress,
  totalBonusWords,
  levelBonusWords,
  onClaimReward,
  onClose,
}: BonusJarModalProps) {
  const canClaim = progress >= 10;
  const pct = Math.min(100, (progress / 10) * 100);

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/65 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Bonus Words Jar"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] rounded-3xl border border-white/15 bg-slate-950/95 p-5 text-white shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-300" />
            <h2 className="font-display text-lg font-bold">Bonus Words Jar</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="Close Bonus Jar"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-300">
          Every valid dictionary word not on the grid fills your glowing jar. Fill 10 words to claim <strong className="text-amber-300">+35 Gems</strong>!
        </p>

        {/* Glowing Jar Progress Bar */}
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3.5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-amber-200">Jar Fill Progress</span>
            <span className="tabular-nums text-white">{progress} / 10</span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              style={{ width: `${pct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-400 transition-all duration-300"
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-400 tabular-nums">
            Lifetime bonus words discovered: {totalBonusWords}
          </p>
        </div>

        {/* Discovered words on current level */}
        <div className="mt-4">
          <p className="text-xs font-semibold text-slate-300">Found on this level ({levelBonusWords.length})</p>
          {levelBonusWords.length === 0 ? (
            <p className="mt-2 rounded-xl bg-white/5 px-3 py-3 text-center text-xs text-slate-400">
              Swipe extra valid words to start filling the jar.
            </p>
          ) : (
            <div className="mt-2 flex max-h-28 flex-wrap gap-1.5 overflow-y-auto">
              {levelBonusWords.map((w) => (
                <span
                  key={w}
                  className="rounded-lg bg-amber-400/15 px-2.5 py-1 text-xs font-bold tracking-wide text-amber-200"
                >
                  {w}
                </span>
              ))}
            </div>
          )}
        </div>

        {canClaim && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playBonusWord();
              onClaimReward();
            }}
            className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(251,191,36,0.45)] active:scale-[0.98]"
          >
            <Gem className="h-4 w-4" />
            <span>Claim +35 Bonus Gems</span>
          </button>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Daily Spin Wheel Modal                                                  */
/* -------------------------------------------------------------------------- */
const WHEEL_PRIZES = [15, 30, 50, 20, 75, 25, 100, 40];
const WHEEL_COLORS = ['#1E293B', '#B45309', '#0F172A', '#D97706', '#1E293B', '#92400E', '#F59E0B', '#334155'];

interface DailySpinModalProps {
  alreadySpunToday: boolean;
  onAwardGems: (amount: number) => void;
  onClose: () => void;
}

export function DailySpinModal({ alreadySpunToday, onAwardGems, onClose }: DailySpinModalProps) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [wonPrize, setWonPrize] = useState<number | null>(null);
  const tickTimerRef = useRef<number | null>(null);

  const handleSpin = () => {
    if (spinning || alreadySpunToday || wonPrize !== null) return;
    soundEngine.unlock();
    soundEngine.playClick();
    setSpinning(true);

    const prizeIdx = Math.floor(Math.random() * WHEEL_PRIZES.length);
    const sliceAngle = 360 / WHEEL_PRIZES.length;
    // Align selected slice with top pointer (0 deg)
    const targetSliceCenter = prizeIdx * sliceAngle + sliceAngle / 2;
    const extraSpins = 5 * 360;
    const finalAngle = extraSpins + (360 - targetSliceCenter);
    setRotation(finalAngle);

    // Subtle mechanical peg ticks tapering off
    let elapsed = 0;
    const scheduleTick = (delay: number) => {
      if (elapsed > 3200) return;
      tickTimerRef.current = window.setTimeout(() => {
        soundEngine.playWheelTick();
        elapsed += delay;
        scheduleTick(Math.min(340, Math.round(delay * 1.15)));
      }, delay);
    };
    scheduleTick(85);

    window.setTimeout(() => {
      if (tickTimerRef.current) clearTimeout(tickTimerRef.current);
      const prize = WHEEL_PRIZES[prizeIdx];
      setSpinning(false);
      setWonPrize(prize);
      soundEngine.playLevelComplete();
      onAwardGems(prize);
    }, 3650);
  };

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Daily Gem Spin Wheel"
      onClick={() => !spinning && onClose()}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] rounded-3xl border border-white/15 bg-slate-950/95 p-5 text-center text-white shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-amber-300" />
            <h2 className="font-display text-lg font-bold">Daily Spin Wheel</h2>
          </div>
          <button
            type="button"
            disabled={spinning}
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="Close Daily Spin"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20 disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Wheel Arena */}
        <div className="relative mx-auto my-5 flex h-[236px] w-[236px] items-center justify-center">
          {/* Top Pointer */}
          <div className="absolute -top-2.5 left-1/2 z-20 -translate-x-1/2">
            <div className="h-0 w-0 border-x-[10px] border-t-[18px] border-x-transparent border-t-amber-300 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]" />
          </div>

          <svg
            viewBox="0 0 220 220"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? 'transform 3.6s cubic-bezier(0.14, 0.85, 0.22, 1)' : 'none',
            }}
            className="h-full w-full drop-shadow-[0_10px_28px_rgba(0,0,0,0.6)]"
          >
            {WHEEL_PRIZES.map((prize, idx) => {
              const count = WHEEL_PRIZES.length;
              const startDeg = (idx * 360) / count - 90;
              const endDeg = ((idx + 1) * 360) / count - 90;
              const startRad = (startDeg * Math.PI) / 180;
              const endRad = (endDeg * Math.PI) / 180;
              const r = 104;
              const x1 = 110 + r * Math.cos(startRad);
              const y1 = 110 + r * Math.sin(startRad);
              const x2 = 110 + r * Math.cos(endRad);
              const y2 = 110 + r * Math.sin(endRad);
              const midRad = ((startDeg + endDeg) / 2) * (Math.PI / 180);
              const tx = 110 + 68 * Math.cos(midRad);
              const ty = 110 + 68 * Math.sin(midRad);
              const textRot = (startDeg + endDeg) / 2 + 90;

              return (
                <g key={idx}>
                  <path
                    d={`M 110 110 L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
                    fill={WHEEL_COLORS[idx]}
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={tx}
                    y={ty}
                    fill={idx === 6 ? '#0F172A' : '#FEF3C7'}
                    fontSize="13"
                    fontWeight="800"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${textRot}, ${tx}, ${ty})`}
                  >
                    +{prize}
                  </text>
                </g>
              );
            })}
            <circle cx="110" cy="110" r="22" fill="#0F172A" stroke="#FCD34D" strokeWidth="3" />
          </svg>
        </div>

        {wonPrize !== null ? (
          <div className="space-y-3">
            <p className="font-display text-xl font-bold text-amber-300">
              You won +{wonPrize} Gems!
            </p>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[46px] w-full rounded-2xl bg-amber-400 text-sm font-bold text-slate-950"
            >
              Awesome, Collect!
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={spinning || alreadySpunToday}
            onClick={handleSpin}
            className="min-h-[48px] w-full rounded-2xl bg-amber-400 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(251,191,36,0.35)] transition-transform active:scale-[0.98] disabled:bg-white/10 disabled:text-slate-400 disabled:shadow-none"
          >
            {spinning
              ? 'Spinning...'
              : alreadySpunToday
                ? 'Daily Spin Claimed · Come Back Tomorrow'
                : 'Spin for Free Gems'}
          </button>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Custom Shareable Level Builder Modal                                    */
/* -------------------------------------------------------------------------- */
interface CustomLevelModalProps {
  onPlayCustom: (puzzle: CrosswordPuzzle) => void;
  onClose: () => void;
}

export function CustomLevelModal({ onPlayCustom, onClose }: CustomLevelModalProps) {
  const [title, setTitle] = useState('My Custom Stream');
  const [wordsInput, setWordsInput] = useState('MAHAL, ALAM, LAMA, AMA');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseAndValidate = (): { puzzle: CrosswordPuzzle; words: string[] } | null => {
    const words = wordsInput
      .split(/[\n,\s]+/)
      .map((w) => w.trim().toUpperCase().replace(/[^A-Z]/g, ''))
      .filter((w) => w.length >= 3 && w.length <= 10);

    if (words.length < 2) {
      setError('Enter at least 2 words (3–10 letters each) that share letters.');
      return null;
    }

    const puzzle = generateCustomPuzzle({ t: title.trim() || 'Custom Puzzle', w: words });
    if (!puzzle || puzzle.words.length < 2) {
      setError('Those words could not intersect. Make sure they share common letters.');
      return null;
    }
    setError(null);
    return { puzzle, words: puzzle.words.map((pw) => pw.word) };
  };

  const handleCopyLink = async () => {
    soundEngine.playClick();
    const res = parseAndValidate();
    if (!res) return;
    const url = encodeCustomLevelUrl({ t: title.trim() || 'Custom Puzzle', w: res.words });
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      soundEngine.playBonusWord();
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setError('Could not copy automatically — tap Play Now and share your browser URL.');
    }
  };

  const handlePlayNow = () => {
    soundEngine.playClick();
    const res = parseAndValidate();
    if (!res) return;
    const url = encodeCustomLevelUrl({ t: title.trim() || 'Custom Puzzle', w: res.words });
    window.history.replaceState({}, '', url);
    onPlayCustom(res.puzzle);
    onClose();
  };

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Create Custom Shareable Level"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] rounded-3xl border border-white/15 bg-slate-950/95 p-5 text-white shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">Create &amp; Share Level</h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="Close level creator"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-1.5 text-xs text-slate-300">
          Enter 2–8 intersecting English or Tagalog words to generate a playable link for friends.
        </p>

        <div className="mt-4 space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">Puzzle Title</label>
            <input
              type="text"
              maxLength={32}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-white/15 bg-white/8 px-3 text-sm text-white focus:border-amber-300 focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300">Words (comma separated)</label>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTitle('Starlight Challenge');
                  setWordsInput('DREAM, READ, DEAR, DARE, MADE, EAR');
                  setError(null);
                }}
                className="text-[11px] font-semibold text-amber-300 hover:underline"
              >
                Use English Sample
              </button>
            </div>
            <textarea
              rows={3}
              value={wordsInput}
              onChange={(e) => setWordsInput(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/8 p-3 text-sm uppercase text-white focus:border-amber-300 focus:outline-none"
              placeholder="STAR, ARTS, RATS, ART, RAT"
            />
          </div>

          {error && <p className="text-xs text-rose-300">{error}</p>}

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 text-xs font-bold text-white hover:bg-white/18"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Link Copied!' : 'Copy Share URL'}</span>
            </button>

            <button
              type="button"
              onClick={handlePlayNow}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-amber-400 text-xs font-bold text-slate-950 hover:bg-amber-300"
            >
              <Play className="h-4 w-4" />
              <span>Play Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Level Complete & Level 1,000 Tagalog Master Unlock Modals               */
/* -------------------------------------------------------------------------- */
interface LevelCompleteModalProps {
  levelNumber: number;
  isCustom: boolean;
  customTitle?: string;
  gemsAwarded: number;
  bonusCount: number;
  onNext: () => void;
}

const FLYING_DIAMONDS = [
  { delay: '0.06s', burstX: '-42px', burstY: '-16px', targetX: '-162px', targetY: '-335px' },
  { delay: '0.13s', burstX: '34px', burstY: '-24px', targetX: '-156px', targetY: '-340px' },
  { delay: '0.20s', burstX: '-18px', burstY: '22px', targetX: '-166px', targetY: '-332px' },
  { delay: '0.27s', burstX: '52px', burstY: '8px', targetX: '-152px', targetY: '-338px' },
  { delay: '0.34s', burstX: '-56px', burstY: '12px', targetX: '-160px', targetY: '-336px' },
  { delay: '0.41s', burstX: '16px', burstY: '-34px', targetX: '-158px', targetY: '-342px' },
  { delay: '0.48s', burstX: '-28px', burstY: '-28px', targetX: '-164px', targetY: '-334px' },
  { delay: '0.55s', burstX: '40px', burstY: '24px', targetX: '-155px', targetY: '-337px' },
];

export function LevelCompleteModal({
  levelNumber,
  isCustom,
  customTitle,
  gemsAwarded,
  bonusCount,
  onNext,
}: LevelCompleteModalProps) {
  return (
    <div
      className="absolute inset-0 z-40 flex items-center justify-center bg-black/72 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Congratulations! Level Complete"
    >
      {/* Animated sparkling diamond icons bursting and flying to the top-left diamond counter */}
      <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden" aria-hidden="true">
        {FLYING_DIAMONDS.map((d, i) => (
          <div
            key={i}
            style={
              {
                left: '50%',
                top: '56%',
                animationDelay: d.delay,
                '--burst-x': d.burstX,
                '--burst-y': d.burstY,
                '--target-x': d.targetX,
                '--target-y': d.targetY,
              } as CSSProperties
            }
            className="animate-diamond-fly absolute -ml-3 -mt-3 flex h-6 w-6 items-center justify-center"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 drop-shadow-[0_0_10px_rgba(56,189,248,0.95)]">
              <polygon points="12,2 21,9 12,22 3,9" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.4" />
              <polygon points="12,2 16,9 12,22 8,9" fill="#BAE6FD" opacity="0.7" />
              <line x1="3" y1="9" x2="21" y2="9" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.8" />
            </svg>
          </div>
        ))}
      </div>

      <div className="relative w-full max-w-[356px] overflow-hidden rounded-3xl border border-amber-300/50 bg-gradient-to-b from-slate-900/95 via-slate-950/96 to-indigo-950/95 px-5 py-5 text-center text-white shadow-[0_0_65px_rgba(251,191,36,0.34)]">
        {/* Festive top ribbon heading */}
        <p className="text-[11px] font-bold tracking-[0.22em] text-amber-200/90 uppercase">
          {isCustom ? customTitle || 'Custom Puzzle Solved' : `Level ${levelNumber} Cleared`}
        </p>

        <h2 className="font-display text-gold-shimmer mt-1 text-3xl font-extrabold tracking-tight drop-shadow-[0_3px_14px_rgba(245,158,11,0.45)]">
          CONGRATULATIONS!
        </h2>

        {/* Lively Animated Dancing Girl Character */}
        <div className="my-1">
          <DancingGirlCelebration />
        </div>

        {/* Sparkling Diamond Gem Reward Showcase */}
        <div className="mt-1 flex flex-col items-center gap-1.5 rounded-2xl border border-sky-300/35 bg-sky-400/12 px-4 py-3 shadow-[inset_0_0_24px_rgba(56,189,248,0.16)]">
          <div className="flex items-center justify-center gap-2">
            <svg viewBox="0 0 24 24" className="h-6 w-6 drop-shadow-[0_0_10px_rgba(56,189,248,0.85)]" aria-hidden="true">
              <polygon points="12,2 21,9 12,22 3,9" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.5" />
              <polygon points="12,2 16,9 12,22 8,9" fill="#E0F2FE" opacity="0.72" />
              <line x1="3" y1="9" x2="21" y2="9" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.85" />
            </svg>
            <span className="text-xl font-extrabold tracking-wide text-sky-200 tabular-nums">
              +{gemsAwarded} DIAMONDS
            </span>
          </div>
          {bonusCount > 0 && (
            <p className="text-xs font-medium text-amber-200/90 tabular-nums">
              Plus {bonusCount} Bonus {bonusCount === 1 ? 'Word' : 'Words'} added to your Jar
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNext();
          }}
          className="mt-4 min-h-[50px] w-full rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 text-sm font-extrabold tracking-wider text-slate-950 uppercase shadow-[0_10px_28px_rgba(245,158,11,0.45)] transition-transform hover:brightness-105 active:scale-[0.98]"
        >
          {isCustom ? 'RETURN TO CAMPAIGN' : 'NEXT LEVEL'}
        </button>
      </div>
    </div>
  );
}

interface TagalogUnlockModalProps {
  onContinueTagalog: () => void;
}

export function TagalogUnlockModal({ onContinueTagalog }: TagalogUnlockModalProps) {
  return (
    <div
      className="absolute inset-0 z-40 flex items-center justify-center bg-black/75 p-5 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-[355px] rounded-3xl border border-amber-300/60 bg-gradient-to-b from-slate-900/95 via-slate-950/95 to-amber-950/90 p-6 text-center text-white shadow-[0_0_70px_rgba(251,191,36,0.4)]">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400/20 ring-2 ring-amber-300">
          <Trophy className="h-8 w-8 text-amber-300" />
        </div>
        <p className="text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">
          Level 1,000 Milestone Conquered
        </p>
        <h2 className="font-display text-gold-shimmer mt-2 text-3xl font-extrabold leading-tight [text-wrap:balance]">
          STAGE UNLOCKED: TAGALOG MASTER
        </h2>
        <p className="mt-3 text-xs leading-relaxed text-slate-200">
          Mabuhay! You mastered all 1,000 English puzzles. Your journey now transforms into the Tagalog Campaign featuring <strong>MAHAL, BITUIN, LANGIT, TADHANA, PANGARAP</strong> and 1,000+ new puzzles!
        </p>

        <div className="mt-4 rounded-2xl border border-amber-300/30 bg-amber-400/10 py-2.5 text-sm font-bold text-amber-200 tabular-nums">
          Milestone Bonus: +250 Gems
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onContinueTagalog();
          }}
          className="mt-5 min-h-[50px] w-full rounded-2xl bg-amber-400 text-sm font-extrabold text-slate-950 shadow-[0_0_28px_rgba(251,191,36,0.5)] transition-transform active:scale-[0.98]"
        >
          Begin Level 1,001 · Tagalog Stage
        </button>
      </div>
    </div>
  );
}
