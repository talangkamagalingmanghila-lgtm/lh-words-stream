import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Volume2,
  VolumeX,
  Settings,
  Gem,
  Lightbulb,
  Sparkles,
  Share2,
  Gift,
  ArrowLeft,
} from 'lucide-react';
import {
  PRAISE_WORDS,
  type CrosswordPuzzle,
  type GameScreen,
  type UserProfile,
} from './types';
import { soundEngine } from './lib/audioEngine';
import {
  decodeCustomLevelFromUrl,
  generateCustomPuzzle,
  generateLevel,
} from './lib/crosswordEngine';
import {
  clearCustomLogo,
  loadCustomBackground,
  loadCustomLogo,
  loadLevelProgress,
  loadLocalProfile,
  saveCustomBackground,
  saveCustomLogo,
  saveLevelProgress,
  saveLocalProfile,
} from './lib/storage';
import { signInWithGoogle, signOutUser, subscribeAuth } from './lib/firebase';
import { AnimatedBackground } from './components/AnimatedBackground';
import { CelebrationOverlay, type PraiseBurstEvent } from './components/CelebrationOverlay';
import { UpperBrandBadge } from './components/UpperBrandBadge';
import { CrosswordGrid } from './components/CrosswordGrid';
import { LetterWheel } from './components/LetterWheel';
import { GlowingFooter } from './components/GlowingFooter';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SettingsModal } from './components/SettingsModal';
import {
  BonusJarModal,
  CustomLevelModal,
  DailySpinModal,
  LevelCompleteModal,
  TagalogUnlockModal,
} from './components/BonusModals';

const HINT_COST = 25;

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function App() {
  // Persistent profile & custom background (localStorage auto-save)
  const [profile, setProfile] = useState<UserProfile>(() => {
    const loaded = loadLocalProfile();
    soundEngine.setEnabled(loaded.soundEnabled);
    return loaded;
  });
  const [customBgUrl, setCustomBgUrl] = useState<string | null>(() => loadCustomBackground());
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(() => loadCustomLogo());
  const [diamondCounterPop, setDiamondCounterPop] = useState(false);
  const [isGoogleSignedIn, setIsGoogleSignedIn] = useState(false);

  // Screen & Custom Shared URL check
  const [sharedCustomPuzzle, setSharedCustomPuzzle] = useState<CrosswordPuzzle | null>(() => {
    const decoded = decodeCustomLevelFromUrl();
    return decoded ? generateCustomPuzzle(decoded) : null;
  });
  const [activeCustomPuzzle, setActiveCustomPuzzle] = useState<CrosswordPuzzle | null>(null);
  const [screen, setScreen] = useState<GameScreen>('WELCOME');

  // Active Puzzle & Session State
  const campaignPuzzle = useMemo(
    () => generateLevel(profile.currentLevel, profile.languageMode),
    [profile.currentLevel, profile.languageMode]
  );
  const puzzle = activeCustomPuzzle ?? campaignPuzzle;

  const [wheelOrder, setWheelOrder] = useState<string[]>(puzzle.wheelLetters);
  const [foundWords, setFoundWords] = useState<Set<string>>(() => new Set());
  const [revealedCells, setRevealedCells] = useState<Set<string>>(() => new Set());
  const [levelBonusWords, setLevelBonusWords] = useState<string[]>([]);

  // Live Swipe & Visual Feedback State
  const [activeDragWord, setActiveDragWord] = useState('');
  const [feedbackToast, setFeedbackToast] = useState<{
    id: number;
    text: string;
    tone: 'invalid' | 'bonus' | 'info';
  } | null>(null);
  const [recentlyFoundWord, setRecentlyFoundWord] = useState<string | null>(null);
  const [pulsingWord, setPulsingWord] = useState<string | null>(null);
  const [celebrationEvent, setCelebrationEvent] = useState<PraiseBurstEvent | null>(null);

  // Modals State
  const [showSettings, setShowSettings] = useState(false);
  const [showBonusJar, setShowBonusJar] = useState(false);
  const [showDailySpin, setShowDailySpin] = useState(false);
  const [showCustomCreator, setShowCustomCreator] = useState(false);
  const [levelCompleteData, setLevelCompleteData] = useState<{
    gemsAwarded: number;
    bonusCount: number;
  } | null>(null);
  const [showTagalogUnlock, setShowTagalogUnlock] = useState(false);

  // Strict rotating index for AWESOME! -> AMAZING! -> GREAT! -> WOW!
  const praiseIndexRef = useRef(0);
  const eventCounterRef = useRef(1);

  // Auto-save profile to localStorage whenever it changes
  useEffect(() => {
    saveLocalProfile(profile);
    soundEngine.setEnabled(profile.soundEnabled);
  }, [profile]);

  // Listen to Firebase Auth state cleanly (updates name & glowing footer if signed in)
  useEffect(() => {
    const unsubscribe = subscribeAuth((user) => {
      if (user) {
        setIsGoogleSignedIn(true);
        const name = (user.displayName || user.email?.split('@')[0] || 'Player').slice(0, 40);
        setProfile((prev) => ({
          ...prev,
          uid: user.uid,
          displayName: name,
          upperName:
            prev.upperName === 'Lh words stream' || prev.upperName === 'Guest Player'
              ? name
              : prev.upperName,
          footerName:
            prev.footerName === 'Lh words stream' || prev.footerName === 'Guest Player'
              ? name
              : prev.footerName,
        }));
      } else {
        setIsGoogleSignedIn(false);
      }
    });
    return unsubscribe;
  }, []);

  // Load saved level progress whenever puzzle changes
  useEffect(() => {
    setWheelOrder(puzzle.wheelLetters);
    setActiveDragWord('');
    setRecentlyFoundWord(null);
    setPulsingWord(null);
    setLevelCompleteData(null);

    const saved = loadLevelProgress(puzzle.id);
    if (saved) {
      const validFound = saved.foundWords.filter((w) => puzzle.words.some((pw) => pw.word === w));
      // If the level was already completed previously, start fresh when re-visiting via Level Jump
      if (validFound.length >= puzzle.words.length) {
        setFoundWords(new Set());
        setRevealedCells(new Set());
        setLevelBonusWords([]);
      } else {
        setFoundWords(new Set(validFound));
        setRevealedCells(new Set(saved.revealedCells));
        setLevelBonusWords(saved.bonusWords);
      }
    } else {
      setFoundWords(new Set());
      setRevealedCells(new Set());
      setLevelBonusWords([]);
    }
  }, [puzzle]);

  // Auto-save active level progress to localStorage
  useEffect(() => {
    saveLevelProgress({
      puzzleId: puzzle.id,
      foundWords: Array.from(foundWords),
      revealedCells: Array.from(revealedCells),
      bonusWords: levelBonusWords,
    });
  }, [puzzle.id, foundWords, revealedCells, levelBonusWords]);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const showToast = useCallback((text: string, tone: 'invalid' | 'bonus' | 'info') => {
    const id = ++eventCounterRef.current;
    setFeedbackToast({ id, text, tone });
    window.setTimeout(() => {
      setFeedbackToast((curr) => (curr && curr.id === id ? null : curr));
    }, 1150);
  }, []);

  const triggerPraisePopUp = useCallback(() => {
    const word = PRAISE_WORDS[praiseIndexRef.current % PRAISE_WORDS.length];
    praiseIndexRef.current = (praiseIndexRef.current + 1) % PRAISE_WORDS.length;
    const id = ++eventCounterRef.current;
    setCelebrationEvent({ id, word, type: 'praise' });
    window.setTimeout(() => {
      setCelebrationEvent((curr) => (curr && curr.id === id ? null : curr));
    }, 1350);
  }, []);

  const triggerFireworksCelebration = useCallback(() => {
    const id = ++eventCounterRef.current;
    setCelebrationEvent({ id, word: 'AWESOME!', type: 'fireworks' });
    window.setTimeout(() => {
      setCelebrationEvent((curr) => (curr && curr.id === id ? null : curr));
    }, 2400);
  }, []);

  const handleCompletePuzzle = useCallback(
    (bonusCount: number) => {
      if (!puzzle.isCustom && puzzle.levelNumber === 1000) {
        // Grand Level 1,000 -> Tagalog Master milestone transition!
        window.setTimeout(() => {
          soundEngine.playStageUnlock();
          triggerFireworksCelebration();
          setProfile((prev) => ({
            ...prev,
            gems: prev.gems + 250,
            tagalogMilestoneSeen: true,
          }));
          setShowTagalogUnlock(true);
        }, 650);
        return;
      }

      const gemsAwarded = puzzle.isCustom
        ? 25
        : 25 + Math.min(25, Math.floor((puzzle.levelNumber - 1) / 50) * 5);
      window.setTimeout(() => {
        soundEngine.playLevelComplete();
        setLevelCompleteData({ gemsAwarded, bonusCount });
        // Automatically add the won diamonds as the flying diamond icons arrive at the top-left counter
        window.setTimeout(() => {
          setProfile((prev) => ({
            ...prev,
            gems: prev.gems + gemsAwarded,
          }));
          setDiamondCounterPop(true);
          soundEngine.playBonusWord();
          window.setTimeout(() => setDiamondCounterPop(false), 520);
        }, 780);
      }, 560);
    },
    [puzzle.isCustom, puzzle.levelNumber, puzzle.words.length, triggerFireworksCelebration]
  );

  // Evaluate submitted word from LetterWheel
  const handleWordSubmit = useCallback(
    (rawWord: string) => {
      const word = rawWord.toUpperCase();
      if (word.length < 3) {
        soundEngine.playInvalidWord();
        showToast(word, 'invalid');
        return;
      }

      // 1. Check if word is on the crossword grid
      const isGridWord = puzzle.words.some((pw) => pw.word === word);
      if (isGridWord) {
        if (foundWords.has(word)) {
          soundEngine.playAlreadyFound();
          setPulsingWord(word);
          showToast('Already Found', 'info');
          window.setTimeout(() => setPulsingWord(null), 420);
          return;
        }

        const nextFound = new Set(foundWords);
        nextFound.add(word);
        setFoundWords(nextFound);
        setRecentlyFoundWord(word);
        window.setTimeout(() => setRecentlyFoundWord(null), 500);

        // Synchronized chord chime + rotating AWESOME!/AMAZING!/GREAT!/WOW! pop-up + homing confetti
        soundEngine.playWordFound();
        triggerPraisePopUp();

        // Check puzzle completion
        if (nextFound.size >= puzzle.words.length) {
          handleCompletePuzzle(levelBonusWords.length);
        }
        return;
      }

      // 2. Check if word is a valid extra Bonus Word
      if (puzzle.validBonusWords.has(word)) {
        if (levelBonusWords.includes(word)) {
          soundEngine.playAlreadyFound();
          showToast('Bonus Already Saved', 'info');
          return;
        }

        soundEngine.playBonusWord();
        setLevelBonusWords((prev) => [...prev, word]);
        setProfile((prev) => {
          const nextJar = prev.bonusJarProgress + 1;
          if (nextJar >= 10) {
            showToast('Bonus Jar Full! +35 Gems', 'bonus');
            return {
              ...prev,
              gems: prev.gems + 35,
              bonusJarProgress: 0,
              totalBonusWords: prev.totalBonusWords + 1,
            };
          }
          showToast(`Bonus Word! (${nextJar}/10)`, 'bonus');
          return {
            ...prev,
            bonusJarProgress: nextJar,
            totalBonusWords: prev.totalBonusWords + 1,
          };
        });
        return;
      }

      // 3. Invalid word
      soundEngine.playInvalidWord();
      showToast(word, 'invalid');
    },
    [
      puzzle.words,
      puzzle.validBonusWords,
      foundWords,
      levelBonusWords,
      showToast,
      triggerPraisePopUp,
      handleCompletePuzzle,
    ]
  );

  const handleShuffle = useCallback(() => {
    setWheelOrder((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
  }, []);

  const handleUseHint = useCallback(() => {
    soundEngine.unlock();
    if (profile.gems < HINT_COST) {
      soundEngine.playInvalidWord();
      showToast(`Need ${HINT_COST} Gems — Try Daily Spin!`, 'info');
      return;
    }

    // Find all currently unrevealed, unsolved cells
    const candidates: string[] = [];
    for (const [key, cell] of puzzle.cells.entries()) {
      const solved = cell.wordIndices.some((idx) => foundWords.has(puzzle.words[idx].word));
      if (!solved && !revealedCells.has(key)) {
        candidates.push(key);
      }
    }

    if (candidates.length === 0) return;

    const chosenKey = candidates[Math.floor(Math.random() * candidates.length)];
    const nextRevealed = new Set(revealedCells);
    nextRevealed.add(chosenKey);
    setRevealedCells(nextRevealed);
    setProfile((prev) => ({ ...prev, gems: Math.max(0, prev.gems - HINT_COST) }));
    soundEngine.playBonusWord();

    // Check if revealing this tile completes any word automatically
    const newlyCompleted: string[] = [];
    for (const pw of puzzle.words) {
      if (foundWords.has(pw.word)) continue;
      let allVisible = true;
      for (let i = 0; i < pw.word.length; i++) {
        const r = pw.dir === 'H' ? pw.row : pw.row + i;
        const c = pw.dir === 'H' ? pw.col + i : pw.col;
        const k = `${r},${c}`;
        const cell = puzzle.cells.get(k);
        const isVis =
          nextRevealed.has(k) ||
          Boolean(cell?.wordIndices.some((idx) => foundWords.has(puzzle.words[idx].word)));
        if (!isVis) {
          allVisible = false;
          break;
        }
      }
      if (allVisible) newlyCompleted.push(pw.word);
    }

    if (newlyCompleted.length > 0) {
      const nextFound = new Set(foundWords);
      newlyCompleted.forEach((w) => nextFound.add(w));
      setFoundWords(nextFound);
      setRecentlyFoundWord(newlyCompleted[0]);
      window.setTimeout(() => setRecentlyFoundWord(null), 500);
      soundEngine.playWordFound();
      triggerPraisePopUp();

      if (nextFound.size >= puzzle.words.length) {
        handleCompletePuzzle(levelBonusWords.length);
      }
    }
  }, [
    profile.gems,
    puzzle.cells,
    puzzle.words,
    foundWords,
    revealedCells,
    levelBonusWords.length,
    showToast,
    triggerPraisePopUp,
    handleCompletePuzzle,
  ]);

  const handleNextLevel = () => {
    setLevelCompleteData(null);
    if (activeCustomPuzzle) {
      setActiveCustomPuzzle(null);
      window.history.replaceState({}, '', window.location.pathname);
      return;
    }
    setProfile((prev) => {
      const nextLvl = prev.currentLevel + 1;
      return {
        ...prev,
        currentLevel: nextLvl,
        highestLevel: Math.max(prev.highestLevel, nextLvl),
      };
    });
  };

  const handleEnterTagalogStage = () => {
    setShowTagalogUnlock(false);
    setActiveCustomPuzzle(null);
    setProfile((prev) => ({
      ...prev,
      currentLevel: 1001,
      highestLevel: Math.max(prev.highestLevel, 1001),
      languageMode: prev.languageMode === 'english' ? 'auto' : prev.languageMode,
      tagalogMilestoneSeen: true,
    }));
  };

  const handleGoogleLogin = async () => {
    const user = await signInWithGoogle();
    const displayName = (user.displayName || user.email?.split('@')[0] || 'Player').slice(0, 40);
    setProfile((prev) => ({
      ...prev,
      uid: user.uid,
      displayName,
      upperName:
        prev.upperName === 'Lh words stream' || prev.upperName === 'Guest Player'
          ? displayName
          : prev.upperName,
      footerName:
        prev.footerName === 'Lh words stream' || prev.footerName === 'Guest Player'
          ? displayName
          : prev.footerName,
    }));
    if (sharedCustomPuzzle) {
      setActiveCustomPuzzle(sharedCustomPuzzle);
      setSharedCustomPuzzle(null);
    }
    setScreen('PLAYING');
  };

  const handleSignOut = async () => {
    await signOutUser();
    setProfile((prev) => ({
      ...prev,
      uid: 'guest',
      displayName: 'Guest Player',
    }));
  };

  const handlePlayGuest = () => {
    if (sharedCustomPuzzle) {
      setActiveCustomPuzzle(sharedCustomPuzzle);
      setSharedCustomPuzzle(null);
    }
    setScreen('PLAYING');
  };

  const handleUploadCustomBg = (dataUrl: string) => {
    saveCustomBackground(dataUrl);
    setCustomBgUrl(dataUrl);
    updateProfile({ themePreset: 'custom', motionEnabled: true });
  };

  const handleUploadCustomLogo = (dataUrl: string) => {
    saveCustomLogo(dataUrl);
    setCustomLogoUrl(dataUrl);
  };

  const handleResetCustomLogo = () => {
    clearCustomLogo();
    setCustomLogoUrl(null);
  };

  const handleJumpToLevel = (lvl: number) => {
    setActiveCustomPuzzle(null);
    window.history.replaceState({}, '', window.location.pathname);
    setProfile((prev) => ({
      ...prev,
      currentLevel: lvl,
      highestLevel: Math.max(prev.highestLevel, lvl),
    }));
  };

  const alreadySpunToday = profile.lastDailySpinDate === getTodayIso();
  const stageLabel = puzzle.isCustom
    ? 'Custom'
    : puzzle.language === 'tagalog'
      ? 'Tagalog'
      : 'English';

  return (
    <div className="flex min-h-[100dvh] w-full items-center justify-center bg-[#060912]">
      {/* Strictly locked mobile portrait container centered cleanly on desktop */}
      <main className="relative flex h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden bg-slate-950 sm:border-x sm:border-white/10 sm:shadow-[0_0_90px_rgba(0,0,0,0.9)]">
        {/* Live Ken Burns Scenic Backdrop + Particle Canvas */}
        <AnimatedBackground
          themePreset={profile.themePreset}
          customBgUrl={customBgUrl}
          motionEnabled={profile.motionEnabled}
          dimness={profile.bgDimness}
        />

        {/* Celebratory Praise Pop-Up + Confetti/Fireworks Overlay */}
        <CelebrationOverlay event={celebrationEvent} />

        {screen === 'WELCOME' ? (
          <WelcomeScreen
            savedLevel={profile.currentLevel}
            customPuzzleTitle={sharedCustomPuzzle?.title ?? null}
            onGoogleLogin={handleGoogleLogin}
            onPlayGuest={handlePlayGuest}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between">
            {/* Compact Top Game Header — Top-Left Diamond Counter · Level · Audio & Settings */}
            <header
              className={`relative flex h-14 shrink-0 items-center justify-between gap-2 px-3 pt-1 ${
                levelCompleteData ? 'z-[45]' : 'z-10'
              }`}
            >
              {/* Top-Left: Diamond Counter + optional Back button */}
              <div className="flex shrink-0 items-center gap-1.5">
                {puzzle.isCustom && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveCustomPuzzle(null);
                      window.history.replaceState({}, '', window.location.pathname);
                    }}
                    aria-label="Back to campaign"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playClick();
                    setShowDailySpin(true);
                  }}
                  aria-label={`Diamonds: ${profile.gems}. Open Daily Spin Wheel`}
                  className={`flex h-10 items-center gap-1.5 rounded-xl border border-sky-300/45 bg-slate-950/72 px-2.5 text-xs font-extrabold text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.22)] backdrop-blur-md transition-colors hover:bg-slate-900/85 active:scale-95 ${
                    diamondCounterPop ? 'animate-counter-pop ring-2 ring-sky-300' : ''
                  }`}
                >
                  <Gem className="h-4 w-4 text-sky-300 drop-shadow-[0_0_6px_rgba(56,189,248,0.8)]" />
                  <span className="tabular-nums">{profile.gems}</span>
                </button>
              </div>

              {/* Center: Level & Language Stage (clean unboxed text) */}
              <div className="min-w-0 flex-1 text-center">
                <div className="flex items-center justify-center gap-1.5 text-sm font-extrabold tracking-tight text-white">
                  <span className="truncate tabular-nums">
                    {puzzle.isCustom ? puzzle.title : `Level ${puzzle.levelNumber}`}
                  </span>
                  <span className="text-amber-300/70" aria-hidden="true">
                    ·
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-amber-200">{stageLabel}</span>
                </div>
                <p className="text-[11px] font-medium text-slate-300/80 tabular-nums">
                  {foundWords.size} / {puzzle.words.length} words solved
                </p>
              </div>

              {/* Right: Audio Mute/Unmute + Settings */}
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    const next = !profile.soundEnabled;
                    soundEngine.setEnabled(next);
                    if (next) soundEngine.playClick();
                    updateProfile({ soundEnabled: next });
                  }}
                  aria-label={profile.soundEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
                  title={profile.soundEnabled ? 'Mute sound' : 'Unmute sound'}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-slate-950/65 text-white backdrop-blur-md transition-colors hover:bg-white/15 active:scale-95"
                >
                  {profile.soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-amber-200" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playClick();
                    setShowSettings(true);
                  }}
                  aria-label="Open Settings"
                  title="Settings"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-slate-950/65 text-white backdrop-blur-md transition-colors hover:bg-white/15 active:scale-95"
                >
                  <Settings className="h-4 w-4 text-slate-100" />
                </button>
              </div>
            </header>

            {/* Upper Space: Animated Custom Logo & Vibrant Shimmering Name */}
            <UpperBrandBadge
              logoUrl={customLogoUrl}
              name={profile.upperName}
              colorTheme={profile.upperNameColor}
              onCustomizeClick={() => {
                soundEngine.unlock();
                soundEngine.playClick();
                setShowSettings(true);
              }}
            />

            {/* Intersecting Crossword Grid Arena */}
            <CrosswordGrid
              puzzle={puzzle}
              foundWords={foundWords}
              revealedCells={revealedCells}
              recentlyFoundWord={recentlyFoundWord}
              pulsingWord={pulsingWord}
            />

            {/* Live Active Swipe Preview / Feedback Strip */}
            <div className="flex h-11 shrink-0 items-center justify-center px-4">
              {activeDragWord ? (
                <div className="rounded-xl border border-amber-300/60 bg-slate-950/80 px-5 py-1.5 text-lg font-extrabold tracking-[0.22em] text-amber-200 shadow-[0_6px_20px_rgba(0,0,0,0.45)] backdrop-blur-md">
                  {activeDragWord}
                </div>
              ) : feedbackToast ? (
                <div
                  key={feedbackToast.id}
                  className={`rounded-xl px-4 py-1.5 text-xs font-bold tracking-wide shadow-lg backdrop-blur-md ${
                    feedbackToast.tone === 'invalid'
                      ? 'animate-shake-x border border-rose-400/40 bg-rose-950/80 text-rose-200'
                      : feedbackToast.tone === 'bonus'
                        ? 'border border-amber-300/60 bg-amber-500/25 text-amber-100'
                        : 'border border-white/20 bg-slate-950/80 text-slate-200'
                  }`}
                >
                  {feedbackToast.text}
                </div>
              ) : null}
            </div>

            {/* Ergonomic Lower Play Dock: Flank Controls + Letter Wheel */}
            <div className="flex shrink-0 items-center justify-between px-3 pb-1">
              {/* Left Thumb Column: Bonus Jar & Daily Spin */}
              <div className="flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playClick();
                    setShowBonusJar(true);
                  }}
                  aria-label="Open Bonus Words Jar"
                  className="flex h-12 w-12 flex-col items-center justify-center rounded-2xl border border-white/18 bg-slate-950/65 text-amber-200 shadow-lg backdrop-blur-md transition-transform active:scale-92"
                >
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  <span className="mt-0.5 text-[10px] font-bold tabular-nums text-white">
                    {profile.bonusJarProgress}/10
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playClick();
                    setShowDailySpin(true);
                  }}
                  aria-label="Open Daily Spin Wheel"
                  className={`flex h-12 w-12 flex-col items-center justify-center rounded-2xl border shadow-lg backdrop-blur-md transition-transform active:scale-92 ${
                    !alreadySpunToday
                      ? 'border-amber-300/65 bg-amber-400/20 text-amber-200'
                      : 'border-white/15 bg-slate-950/65 text-slate-300'
                  }`}
                >
                  <Gift className="h-4 w-4" />
                  <span className="mt-0.5 text-[10px] font-bold">Spin</span>
                </button>
              </div>

              {/* Center Interactive Letter Wheel (touch-action: none) */}
              <LetterWheel
                letters={wheelOrder}
                onSelectionChange={setActiveDragWord}
                onWordSubmit={handleWordSubmit}
                onShuffle={handleShuffle}
                disabled={Boolean(levelCompleteData) || showTagalogUnlock}
              />

              {/* Right Thumb Column: Hint & Custom Shareable Level */}
              <div className="flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleUseHint}
                  aria-label={`Reveal letter hint for ${HINT_COST} gems`}
                  className="flex h-12 w-12 flex-col items-center justify-center rounded-2xl border border-amber-300/45 bg-slate-950/65 text-amber-200 shadow-lg backdrop-blur-md transition-transform active:scale-92"
                >
                  <Lightbulb className="h-4 w-4 text-amber-300" />
                  <span className="mt-0.5 text-[10px] font-bold tabular-nums text-white">{HINT_COST}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playClick();
                    setShowCustomCreator(true);
                  }}
                  aria-label="Create and share custom level"
                  className="flex h-12 w-12 flex-col items-center justify-center rounded-2xl border border-white/18 bg-slate-950/65 text-slate-100 shadow-lg backdrop-blur-md transition-transform active:scale-92"
                >
                  <Share2 className="h-4 w-4 text-sky-200" />
                  <span className="mt-0.5 text-[10px] font-bold">Create</span>
                </button>
              </div>
            </div>

            {/* Illuminated & Animated Custom Footer Name */}
            <GlowingFooter
              name={profile.footerName}
              glowColor={profile.footerGlowColor}
              onEditClick={() => {
                soundEngine.unlock();
                soundEngine.playClick();
                setShowSettings(true);
              }}
            />
          </div>
        )}

        {/* Modals & Sheets */}
        {showSettings && (
          <SettingsModal
            profile={profile}
            isGoogleSignedIn={isGoogleSignedIn}
            customBgUrl={customBgUrl}
            customLogoUrl={customLogoUrl}
            onUpdateProfile={updateProfile}
            onJumpToLevel={handleJumpToLevel}
            onUploadCustomBg={handleUploadCustomBg}
            onUploadCustomLogo={handleUploadCustomLogo}
            onResetCustomLogo={handleResetCustomLogo}
            onGoogleLogin={handleGoogleLogin}
            onSignOut={handleSignOut}
            onTriggerMilestonePreview={() => {
              triggerFireworksCelebration();
              setShowTagalogUnlock(true);
            }}
            onClose={() => setShowSettings(false)}
          />
        )}

        {showBonusJar && (
          <BonusJarModal
            progress={profile.bonusJarProgress}
            totalBonusWords={profile.totalBonusWords}
            levelBonusWords={levelBonusWords}
            onClaimReward={() => {
              setProfile((prev) => ({
                ...prev,
                gems: prev.gems + 35,
                bonusJarProgress: 0,
              }));
              setShowBonusJar(false);
            }}
            onClose={() => setShowBonusJar(false)}
          />
        )}

        {showDailySpin && (
          <DailySpinModal
            alreadySpunToday={alreadySpunToday}
            onAwardGems={(amount) => {
              setProfile((prev) => ({
                ...prev,
                gems: prev.gems + amount,
                lastDailySpinDate: getTodayIso(),
              }));
            }}
            onClose={() => setShowDailySpin(false)}
          />
        )}

        {showCustomCreator && (
          <CustomLevelModal
            onPlayCustom={(customPuz) => {
              setActiveCustomPuzzle(customPuz);
              setScreen('PLAYING');
            }}
            onClose={() => setShowCustomCreator(false)}
          />
        )}

        {levelCompleteData && (
          <LevelCompleteModal
            levelNumber={puzzle.levelNumber}
            isCustom={Boolean(puzzle.isCustom)}
            customTitle={puzzle.title}
            gemsAwarded={levelCompleteData.gemsAwarded}
            bonusCount={levelCompleteData.bonusCount}
            onNext={handleNextLevel}
          />
        )}

        {showTagalogUnlock && (
          <TagalogUnlockModal onContinueTagalog={handleEnterTagalogStage} />
        )}
      </main>
    </div>
  );
}
