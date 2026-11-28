import { useCallback, useMemo, useRef, useState } from 'react';
import { Shuffle } from 'lucide-react';
import { soundEngine } from '../lib/audioEngine';

interface LetterWheelProps {
  letters: string[];
  onSelectionChange: (word: string) => void;
  onWordSubmit: (word: string) => void;
  onShuffle: () => void;
  disabled?: boolean;
}

const WHEEL_SIZE = 224;
const CENTER = WHEEL_SIZE / 2;

export function LetterWheel({
  letters,
  onSelectionChange,
  onWordSubmit,
  onShuffle,
  disabled = false,
}: LetterWheelProps) {
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef<number[]>([]);
  const draggingRef = useRef(false);

  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);
  const [shuffleSpin, setShuffleSpin] = useState(false);

  const nodeSize = letters.length >= 8 ? 44 : letters.length >= 7 ? 47 : 52;
  const orbitRadius = letters.length >= 8 ? 82 : letters.length >= 7 ? 79 : 74;

  const nodePositions = useMemo(() => {
    const count = letters.length;
    return letters.map((letter, idx) => {
      const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
      return {
        idx,
        letter,
        x: CENTER + Math.cos(angle) * orbitRadius,
        y: CENTER + Math.sin(angle) * orbitRadius,
      };
    });
  }, [letters, orbitRadius]);

  const getLocalPoint = useCallback((clientX: number, clientY: number) => {
    const rect = wheelRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * WHEEL_SIZE,
      y: ((clientY - rect.top) / rect.height) * WHEEL_SIZE,
    };
  }, []);

  const hitTestNode = useCallback(
    (x: number, y: number): number | null => {
      const hitRadius = nodeSize * 0.58;
      for (const node of nodePositions) {
        const dx = x - node.x;
        const dy = y - node.y;
        if (dx * dx + dy * dy <= hitRadius * hitRadius) {
          return node.idx;
        }
      }
      return null;
    },
    [nodePositions, nodeSize]
  );

  const updateSelection = useCallback(
    (next: number[]) => {
      selectedRef.current = next;
      setSelectedIndices(next);
      const word = next.map((i) => letters[i] || '').join('');
      onSelectionChange(word);
    },
    [letters, onSelectionChange]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    soundEngine.unlock();
    const pt = getLocalPoint(e.clientX, e.clientY);
    if (!pt) return;

    const hit = hitTestNode(pt.x, pt.y);
    if (hit === null) return;

    e.preventDefault();
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setPointerPos(pt);
    updateSelection([hit]);
    soundEngine.playLetterNote(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || disabled) return;
    e.preventDefault();
    const pt = getLocalPoint(e.clientX, e.clientY);
    if (!pt) return;
    setPointerPos(pt);

    const hit = hitTestNode(pt.x, pt.y);
    if (hit === null) return;

    const curr = selectedRef.current;
    // Allow smooth backtracking onto the previous letter to deselect last node
    if (curr.length >= 2 && curr[curr.length - 2] === hit) {
      const trimmed = curr.slice(0, -1);
      updateSelection(trimmed);
      soundEngine.playLetterNote(Math.max(0, trimmed.length - 1));
      return;
    }

    if (!curr.includes(hit)) {
      const next = [...curr, hit];
      updateSelection(next);
      soundEngine.playLetterNote(next.length - 1);
    }
  };

  const finishSwipe = useCallback(() => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setPointerPos(null);

    const word = selectedRef.current.map((i) => letters[i] || '').join('');
    updateSelection([]);
    if (word.length >= 2) {
      onWordSubmit(word);
    }
  }, [letters, onWordSubmit, updateSelection]);

  const handleShuffleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.unlock();
    soundEngine.playShuffle();
    setShuffleSpin(true);
    onShuffle();
    window.setTimeout(() => setShuffleSpin(false), 360);
  };

  // Build polyline points connecting selected letters + live pointer tip
  const linePoints = useMemo(() => {
    if (selectedIndices.length === 0) return '';
    const pts = selectedIndices.map((idx) => {
      const n = nodePositions[idx];
      return `${n.x},${n.y}`;
    });
    if (pointerPos) {
      pts.push(`${pointerPos.x},${pointerPos.y}`);
    }
    return pts.join(' ');
  }, [selectedIndices, nodePositions, pointerPos]);

  return (
    <div
      ref={wheelRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishSwipe}
      onPointerCancel={finishSwipe}
      style={{ width: WHEEL_SIZE, height: WHEEL_SIZE, touchAction: 'none' }}
      className="relative flex shrink-0 items-center justify-center rounded-full border border-white/18 bg-slate-950/60 shadow-[0_14px_38px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-md select-none"
      aria-label="Letter connection wheel"
    >
      {/* Subtle decorative inner ring */}
      <div className="pointer-events-none absolute inset-3 rounded-full border border-white/8" />

      {/* Glowing SVG connector ribbon */}
      <svg
        width={WHEEL_SIZE}
        height={WHEEL_SIZE}
        viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
        className="pointer-events-none absolute inset-0 overflow-visible"
      >
        {selectedIndices.length > 0 && (
          <>
            <polyline
              points={linePoints}
              fill="none"
              stroke="rgba(251, 191, 36, 0.35)"
              strokeWidth={16}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={linePoints}
              fill="none"
              stroke="#FCD34D"
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
      </svg>

      {/* Center shuffle trigger */}
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={handleShuffleClick}
        aria-label="Shuffle letters"
        title="Shuffle letters"
        className="z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-amber-200 transition-transform duration-200 hover:bg-white/18 active:scale-92 focus-visible:outline-2 focus-visible:outline-amber-300"
      >
        <Shuffle className={`h-4 w-4 transition-transform duration-300 ${shuffleSpin ? 'rotate-180' : ''}`} />
      </button>

      {/* Orbiting tactile letter nodes */}
      {nodePositions.map((node) => {
        const isSelected = selectedIndices.includes(node.idx);
        return (
          <div
            key={`${node.idx}-${node.letter}`}
            style={{
              width: nodeSize,
              height: nodeSize,
              left: node.x - nodeSize / 2,
              top: node.y - nodeSize / 2,
            }}
            className={`pointer-events-none absolute flex items-center justify-center rounded-full font-extrabold transition-transform duration-120 ${
              isSelected
                ? 'scale-112 bg-amber-400 text-slate-950 shadow-[0_0_22px_rgba(251,191,36,0.85)] ring-2 ring-amber-100'
                : 'bg-white/95 text-slate-900 shadow-[0_4px_12px_rgba(0,0,0,0.45),inset_0_-2px_0_rgba(148,163,184,0.35)]'
            }`}
          >
            <span className={letters.length >= 8 ? 'text-lg' : 'text-xl'}>{node.letter}</span>
          </div>
        );
      })}
    </div>
  );
}
