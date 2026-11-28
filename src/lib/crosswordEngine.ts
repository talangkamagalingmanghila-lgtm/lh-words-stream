import {
  ENGLISH_TIER_1,
  ENGLISH_TIER_2,
  ENGLISH_TIER_3,
  TAGALOG_PACKS,
  ALL_ENGLISH_WORDS,
  ALL_TAGALOG_WORDS,
  type WordPack,
} from '../data/wordBanks';
import type {
  CrosswordPuzzle,
  CustomLevelPayload,
  GridCell,
  LanguageMode,
  PlacedWord,
  PuzzleLanguage,
} from '../types';

/**
 * Deterministic seeded PRNG (Mulberry32) so every Level N generates identically every time.
 */
function createRng(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Checks whether a candidate word can be formed from the available letter multiset.
 */
export function canFormWord(word: string, availableLetters: string[]): boolean {
  const counts = new Map<string, number>();
  for (const ch of availableLetters) {
    counts.set(ch, (counts.get(ch) || 0) + 1);
  }
  for (const ch of word) {
    const rem = counts.get(ch) || 0;
    if (rem <= 0) return false;
    counts.set(ch, rem - 1);
  }
  return true;
}

/**
 * Computes the minimal letter multiset required to spell all given words.
 */
export function computeWheelLetters(words: string[]): string[] {
  const maxCounts = new Map<string, number>();
  for (const word of words) {
    const local = new Map<string, number>();
    for (const ch of word) {
      local.set(ch, (local.get(ch) || 0) + 1);
    }
    for (const [ch, count] of local.entries()) {
      maxCounts.set(ch, Math.max(maxCounts.get(ch) || 0, count));
    }
  }
  const letters: string[] = [];
  for (const [ch, count] of maxCounts.entries()) {
    for (let i = 0; i < count; i++) letters.push(ch);
  }
  return letters;
}

/**
 * Strict, collision-free intersecting crossword layout solver.
 * Guarantees:
 * - Every word after the first intersects at least one placed word perpendicularly on a matching letter.
 * - No two words overwrite conflicting letters.
 * - No illegal adjacent parallel touching (prevents phantom 2-letter collisions).
 * - No touching directly before word start or after word end.
 */
export function layoutCrossword(candidateWords: string[], targetWordCount: number, rng: () => number): {
  placed: PlacedWord[];
  rows: number;
  cols: number;
  cells: Map<string, GridCell>;
} {
  // Deduplicate and sort longest-first with subtle seeded variety among equal-length words
  const unique = Array.from(new Set(candidateWords.map((w) => w.toUpperCase().replace(/[^A-Z]/g, ''))))
    .filter((w) => w.length >= 3 && w.length <= 10);

  if (unique.length === 0) {
    return { placed: [], rows: 1, cols: 1, cells: new Map() };
  }

  // Group by length descending, shuffle inside each length bucket deterministically
  const byLen = new Map<number, string[]>();
  for (const w of unique) {
    const list = byLen.get(w.length) || [];
    list.push(w);
    byLen.set(w.length, list);
  }
  const ordered: string[] = [];
  Array.from(byLen.keys())
    .sort((a, b) => b - a)
    .forEach((len) => {
      ordered.push(...seededShuffle(byLen.get(len)!, rng));
    });

  // Grid map storing letter at "r,c"
  const board = new Map<string, string>();
  const placed: PlacedWord[] = [];
  const key = (r: number, c: number) => `${r},${c}`;

  const placeWord = (word: string, row: number, col: number, dir: 'H' | 'V') => {
    placed.push({ word, row, col, dir });
    for (let i = 0; i < word.length; i++) {
      const r = dir === 'H' ? row : row + i;
      const c = dir === 'H' ? col + i : col;
      board.set(key(r, c), word[i]);
    }
  };

  // Place root anchor horizontally at (0, 0)
  placeWord(ordered[0], 0, 0, 'H');

  const canPlaceAt = (word: string, row: number, col: number, dir: 'H' | 'V'): { valid: boolean; intersections: number } => {
    const dr = dir === 'V' ? 1 : 0;
    const dc = dir === 'H' ? 1 : 0;

    // 1. Cell immediately before start and immediately after end must be empty
    if (board.has(key(row - dr, col - dc))) return { valid: false, intersections: 0 };
    if (board.has(key(row + dr * word.length, col + dc * word.length))) return { valid: false, intersections: 0 };

    let intersections = 0;

    for (let i = 0; i < word.length; i++) {
      const r = row + dr * i;
      const c = col + dc * i;
      const existing = board.get(key(r, c));

      if (existing !== undefined) {
        if (existing !== word[i]) {
          return { valid: false, intersections: 0 };
        }
        // Check that we are NOT overlapping along the same direction with an existing word
        const prevSame = board.has(key(r - dr, c - dc));
        const nextSame = board.has(key(r + dr, c + dc));
        if (prevSame && nextSame) {
          // Might be overlapping colinearly; verify against placed words
          for (const pw of placed) {
            if (pw.dir === dir) {
              if (dir === 'H' && pw.row === r && c >= pw.col && c < pw.col + pw.word.length) {
                return { valid: false, intersections: 0 };
              }
              if (dir === 'V' && pw.col === c && r >= pw.row && r < pw.row + pw.word.length) {
                return { valid: false, intersections: 0 };
              }
            }
          }
        }
        intersections++;
      } else {
        // Non-intersecting cell: perpendicular neighbors must be empty so parallel words never fuse!
        const perp1 = board.has(key(r + dc, c + dr));
        const perp2 = board.has(key(r - dc, c - dr));
        if (perp1 || perp2) {
          return { valid: false, intersections: 0 };
        }
      }
    }

    return { valid: intersections > 0, intersections };
  };

  // Multi-pass greedy placement with compactness & intersection scoring
  const remaining = ordered.slice(1);
  let madeProgress = true;

  while (madeProgress && placed.length < targetWordCount) {
    madeProgress = false;

    for (let idx = 0; idx < remaining.length && placed.length < targetWordCount; idx++) {
      const word = remaining[idx];
      let best: { row: number; col: number; dir: 'H' | 'V'; score: number } | null = null;

      // Compute current bounding box for compactness scoring
      let minR = Infinity, maxR = -Infinity, minC = Infinity, maxC = -Infinity;
      for (const k of board.keys()) {
        const [r, c] = k.split(',').map(Number);
        if (r < minR) minR = r;
        if (r > maxR) maxR = r;
        if (c < minC) minC = c;
        if (c > maxC) maxC = c;
      }

      // Try intersecting with every already-placed word
      for (const pw of placed) {
        const tryDir: 'H' | 'V' = pw.dir === 'H' ? 'V' : 'H';
        for (let i = 0; i < word.length; i++) {
          for (let j = 0; j < pw.word.length; j++) {
            if (word[i] !== pw.word[j]) continue;

            const interR = pw.dir === 'H' ? pw.row : pw.row + j;
            const interC = pw.dir === 'H' ? pw.col + j : pw.col;
            const startR = tryDir === 'V' ? interR - i : interR;
            const startC = tryDir === 'H' ? interC - i : interC;

            const check = canPlaceAt(word, startR, startC, tryDir);
            if (!check.valid) continue;

            const endR = tryDir === 'V' ? startR + word.length - 1 : startR;
            const endC = tryDir === 'H' ? startC + word.length - 1 : startC;

            const newMinR = Math.min(minR, startR);
            const newMaxR = Math.max(maxR, endR);
            const newMinC = Math.min(minC, startC);
            const newMaxC = Math.max(maxC, endC);

            const height = newMaxR - newMinR + 1;
            const width = newMaxC - newMinC + 1;
            // Keep grid well-proportioned for portrait screens (max 11x11)
            if (height > 11 || width > 11) continue;

            const aspectPenalty = Math.abs(width - height) * 1.4;
            const areaPenalty = (width * height) * 0.28;
            const score = check.intersections * 18 - areaPenalty - aspectPenalty + rng() * 0.4;

            if (!best || score > best.score) {
              best = { row: startR, col: startC, dir: tryDir, score };
            }
          }
        }
      }

      if (best) {
        placeWord(word, best.row, best.col, best.dir);
        remaining.splice(idx, 1);
        idx--;
        madeProgress = true;
      }
    }
  }

  // Normalize coordinates so top-left is (0, 0)
  let minR = Infinity, maxR = -Infinity, minC = Infinity, maxC = -Infinity;
  for (const pw of placed) {
    for (let i = 0; i < pw.word.length; i++) {
      const r = pw.dir === 'H' ? pw.row : pw.row + i;
      const c = pw.dir === 'H' ? pw.col + i : pw.col;
      if (r < minR) minR = r;
      if (r > maxR) maxR = r;
      if (c < minC) minC = c;
      if (c > maxC) maxC = c;
    }
  }

  const normalizedWords: PlacedWord[] = placed.map((pw) => ({
    ...pw,
    row: pw.row - minR,
    col: pw.col - minC,
  }));

  const cells = new Map<string, GridCell>();
  normalizedWords.forEach((pw, wordIndex) => {
    for (let i = 0; i < pw.word.length; i++) {
      const r = pw.dir === 'H' ? pw.row : pw.row + i;
      const c = pw.dir === 'H' ? pw.col + i : pw.col;
      const k = `${r},${c}`;
      const existing = cells.get(k);
      if (existing) {
        existing.wordIndices.push(wordIndex);
      } else {
        cells.set(k, {
          row: r,
          col: c,
          letter: pw.word[i],
          wordIndices: [wordIndex],
        });
      }
    }
  });

  return {
    placed: normalizedWords,
    rows: maxR - minR + 1,
    cols: maxC - minC + 1,
    cells,
  };
}

export function resolveLevelLanguage(levelNumber: number, mode: LanguageMode): PuzzleLanguage {
  if (mode === 'english') return 'english';
  if (mode === 'tagalog') return 'tagalog';
  return levelNumber > 1000 ? 'tagalog' : 'english';
}

/**
 * Generates any level from 1 to 2,000+ deterministically with proper stage progression:
 * - English Levels 1-100: 4-5 letter wheels, 3-5 words
 * - English Levels 101-500: 6 letter wheels, 6-9 words
 * - English Levels 501-1,000: 7-8 letter wheels, 9-14 words
 * - Tagalog Levels 1,001+: Progressive Tagalog intersecting grids
 */
export function generateLevel(levelNumber: number, languageMode: LanguageMode): CrosswordPuzzle {
  const safeLevel = Math.max(1, Math.floor(levelNumber));
  const language = resolveLevelLanguage(safeLevel, languageMode);
  const seed = safeLevel * 2654435761 + (language === 'tagalog' ? 918273 : 123457);
  const rng = createRng(seed);

  let pool: WordPack[];
  let targetWords: number;
  let dictSet: Set<string>;

  if (language === 'tagalog') {
    pool = TAGALOG_PACKS;
    dictSet = ALL_TAGALOG_WORDS;
    const tagalogIndex = safeLevel > 1000 ? safeLevel - 1000 : safeLevel;
    if (tagalogIndex <= 100) {
      targetWords = 4 + (tagalogIndex % 3); // 4-6 words
    } else if (tagalogIndex <= 500) {
      targetWords = 6 + (tagalogIndex % 4); // 6-9 words
    } else {
      targetWords = 8 + (tagalogIndex % 5); // 8-12 words
    }
  } else {
    dictSet = ALL_ENGLISH_WORDS;
    if (safeLevel <= 100) {
      pool = ENGLISH_TIER_1;
      targetWords = 3 + (safeLevel % 3); // 3-5 words
    } else if (safeLevel <= 500) {
      pool = ENGLISH_TIER_2;
      targetWords = 6 + (safeLevel % 4); // 6-9 words
    } else {
      pool = ENGLISH_TIER_3;
      targetWords = 9 + (safeLevel % 6); // 9-14 words
    }
  }

  // Pick pack deterministically with stride so consecutive levels feel completely fresh
  const stride = pool.length > 7 ? 7 : 1;
  const packIndex = ((safeLevel - 1) * stride + Math.floor((safeLevel - 1) / pool.length)) % pool.length;
  const pack = pool[packIndex];
  const baseLetters = pack.letters.toUpperCase().split('');

  // Collect all valid dictionary words formable from this wheel
  const formable = Array.from(new Set([...pack.words, ...Array.from(dictSet).filter((w) => w.length >= 3 && canFormWord(w, baseLetters))]));

  // Always include the pack's flagship word first, then choose a seeded subset so cycling through 2,000+ levels yields unique grid layouts
  const flagship = pack.words[0];
  const others = seededShuffle(
    formable.filter((w) => w !== flagship),
    rng
  );
  const candidateList = [flagship, ...others];

  const { placed, rows, cols, cells } = layoutCrossword(candidateList, targetWords, rng);

  // Wheel letters are minimally computed from placed words (or baseLetters if larger for rich bonus words)
  const requiredLetters = computeWheelLetters(placed.map((p) => p.word));
  const finalWheelLetters =
    requiredLetters.length >= baseLetters.length
      ? seededShuffle(requiredLetters, rng)
      : seededShuffle(baseLetters, rng);

  const placedSet = new Set(placed.map((p) => p.word));
  const validBonusWords = new Set(
    formable.filter((w) => !placedSet.has(w) && canFormWord(w, finalWheelLetters))
  );

  return {
    id: `${language}_${safeLevel}`,
    levelNumber: safeLevel,
    language,
    wheelLetters: finalWheelLetters,
    rows,
    cols,
    words: placed,
    cells,
    validBonusWords,
  };
}

/**
 * Generates a playable intersecting puzzle from user-supplied custom words.
 */
export function generateCustomPuzzle(payload: CustomLevelPayload): CrosswordPuzzle | null {
  const cleanWords = Array.from(
    new Set(
      payload.w
        .map((w) => w.toUpperCase().replace(/[^A-Z]/g, ''))
        .filter((w) => w.length >= 3 && w.length <= 10)
    )
  ).slice(0, 10);

  if (cleanWords.length < 2) return null;

  const rng = createRng(cleanWords.join('').split('').reduce((acc, c) => acc * 31 + c.charCodeAt(0), 7));
  const { placed, rows, cols, cells } = layoutCrossword(cleanWords, cleanWords.length, rng);
  if (placed.length < 2) return null;

  const wheelLetters =
    payload.l && payload.l.length >= 3
      ? payload.l.map((c) => c.toUpperCase().replace(/[^A-Z]/g, '')).filter(Boolean)
      : seededShuffle(computeWheelLetters(placed.map((p) => p.word)), rng);

  const placedSet = new Set(placed.map((p) => p.word));
  const combinedDict = new Set([...ALL_ENGLISH_WORDS, ...ALL_TAGALOG_WORDS]);
  const validBonusWords = new Set(
    Array.from(combinedDict).filter((w) => !placedSet.has(w) && canFormWord(w, wheelLetters))
  );

  return {
    id: `custom_${btoa(cleanWords.join('-')).slice(0, 12)}`,
    levelNumber: 0,
    language: 'english',
    title: (payload.t || 'Custom Puzzle').slice(0, 32),
    isCustom: true,
    wheelLetters,
    rows,
    cols,
    words: placed,
    cells,
    validBonusWords,
  };
}

export function encodeCustomLevelUrl(payload: CustomLevelPayload): string {
  const json = JSON.stringify(payload);
  const encoded = btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}?custom=${encoded}`;
}

export function decodeCustomLevelFromUrl(): CustomLevelPayload | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('custom');
    if (!raw) return null;
    const padded = raw.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((raw.length + 3) % 4);
    const json = decodeURIComponent(escape(atob(padded)));
    const parsed = JSON.parse(json) as CustomLevelPayload;
    if (!parsed || !Array.isArray(parsed.w) || parsed.w.length < 2) return null;
    return {
      t: typeof parsed.t === 'string' ? parsed.t.slice(0, 32) : 'Shared Puzzle',
      w: parsed.w.filter((x): x is string => typeof x === 'string').slice(0, 10),
    };
  } catch {
    return null;
  }
}
