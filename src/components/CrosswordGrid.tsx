import { useMemo } from 'react';
import type { CrosswordPuzzle } from '../types';

interface CrosswordGridProps {
  puzzle: CrosswordPuzzle;
  foundWords: Set<string>;
  revealedCells: Set<string>;
  recentlyFoundWord: string | null;
  pulsingWord: string | null;
}

export function CrosswordGrid({
  puzzle,
  foundWords,
  revealedCells,
  recentlyFoundWord,
  pulsingWord,
}: CrosswordGridProps) {
  // Compute responsive tile dimensions to cleanly fit portrait screen without overflow
  const { tileSize, gap, fontSize } = useMemo(() => {
    const maxBoardW = 376;
    const maxBoardH = 224;
    const g = puzzle.cols > 8 || puzzle.rows > 8 ? 3 : 5;
    const sizeByW = Math.floor((maxBoardW - g * (puzzle.cols - 1)) / Math.max(1, puzzle.cols));
    const sizeByH = Math.floor((maxBoardH - g * (puzzle.rows - 1)) / Math.max(1, puzzle.rows));
    const size = Math.max(24, Math.min(46, sizeByW, sizeByH));
    const font = Math.max(13, Math.round(size * 0.56));
    return { tileSize: size, gap: g, fontSize: font };
  }, [puzzle.cols, puzzle.rows]);

  // Fast map of which cells belong to recentlyFoundWord or pulsingWord
  const recentCellKeys = useMemo(() => {
    const set = new Set<string>();
    if (!recentlyFoundWord) return set;
    const pw = puzzle.words.find((w) => w.word === recentlyFoundWord);
    if (!pw) return set;
    for (let i = 0; i < pw.word.length; i++) {
      const r = pw.dir === 'H' ? pw.row : pw.row + i;
      const c = pw.dir === 'H' ? pw.col + i : pw.col;
      set.add(`${r},${c}`);
    }
    return set;
  }, [puzzle.words, recentlyFoundWord]);

  const pulseCellKeys = useMemo(() => {
    const set = new Set<string>();
    if (!pulsingWord) return set;
    const pw = puzzle.words.find((w) => w.word === pulsingWord);
    if (!pw) return set;
    for (let i = 0; i < pw.word.length; i++) {
      const r = pw.dir === 'H' ? pw.row : pw.row + i;
      const c = pw.dir === 'H' ? pw.col + i : pw.col;
      set.add(`${r},${c}`);
    }
    return set;
  }, [puzzle.words, pulsingWord]);

  const boardWidth = puzzle.cols * tileSize + (puzzle.cols - 1) * gap;
  const boardHeight = puzzle.rows * tileSize + (puzzle.rows - 1) * gap;

  return (
    <div className="flex w-full flex-1 items-center justify-center px-3 py-1">
      <div
        className="relative"
        style={{ width: boardWidth, height: boardHeight }}
        role="grid"
        aria-label={`Crossword board for ${puzzle.isCustom ? puzzle.title : `Level ${puzzle.levelNumber}`}`}
      >
        {Array.from(puzzle.cells.entries()).map(([key, cell]) => {
          const isSolved = cell.wordIndices.some((idx) => foundWords.has(puzzle.words[idx].word));
          const isHinted = !isSolved && revealedCells.has(key);
          const isRecent = recentCellKeys.has(key);
          const isPulsing = pulseCellKeys.has(key);

          const left = cell.col * (tileSize + gap);
          const top = cell.row * (tileSize + gap);

          return (
            <div
              key={key}
              style={{
                width: tileSize,
                height: tileSize,
                left,
                top,
                fontSize,
                borderRadius: Math.max(6, Math.round(tileSize * 0.22)),
              }}
              className={`absolute flex items-center justify-center font-extrabold tracking-tight select-none transition-colors duration-200 ${
                isSolved
                  ? 'bg-[#FFFDF7] text-slate-900 shadow-[0_3px_10px_rgba(0,0,0,0.42),inset_0_-2px_0_rgba(217,119,6,0.28)] ring-1 ring-amber-200/80'
                  : isHinted
                    ? 'bg-amber-300/25 text-amber-100 ring-1 ring-amber-300/60 backdrop-blur-md'
                    : 'bg-slate-950/55 text-transparent ring-1 ring-white/22 backdrop-blur-md shadow-[inset_0_2px_6px_rgba(0,0,0,0.45)]'
              } ${isRecent ? 'animate-tile-pop ring-2 ring-amber-400' : ''} ${
                isPulsing ? 'animate-tile-pulse ring-2 ring-emerald-300' : ''
              }`}
            >
              {isSolved || isHinted ? cell.letter : ''}
            </div>
          );
        })}
      </div>
    </div>
  );
}
