import { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ClipboardCheck,
  Code2,
  Copy,
  Download,
  Flame,
  FolderKanban,
  KeyRound,
  Maximize2,
  Moon,
  Pause,
  Play,
  QrCode,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sun,
  TerminalSquare,
  Timer,
  Trophy,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PHASE1_LESSONS } from '../data/lessons';
import type { UserProgress } from '../types/curriculum';
import {
  createFreshProgress,
  decodeCompactSyncCode,
  doubleXpMinutesLeft,
  encodeCompactSyncCode,
  exportProgressJson,
  getComboMultiplier,
  getLevelInfo,
  isDoubleXpActive,
} from '../engine/masteryStore';
import {
  clearSavedGeminiKey,
  getGeminiKeyStorageMode,
  getSavedGeminiKey,
  setSavedGeminiKey,
} from '../engine/aiAssistant';
import { playVictorySound } from '../engine/dopamineAudio';
import type { ArenaTab } from './ArenaModal';

interface TopBarProps {
  progress: UserProgress;
  activeChapterId: string;
  playgroundActive?: boolean;
  onSelectChapter: (chapterId: string) => void;
  onTogglePlayground?: () => void;
  warmupCount: number;
  onToggleTheme: () => void;
  onToggleFocusMode: () => void;
  onToggleSound: () => void;
  onOpenTree: () => void;
  onOpenArena: (tab: ArenaTab) => void;
  onOpenPalette: () => void;
  onImportProgress: (next: UserProgress) => void;
  onSprintComplete: () => void;
}

const SPRINT_STORAGE_KEY = 'cpp_mastery_sprint_v1';

interface StoredSprintState {
  mins: 15 | 25;
  running: boolean;
  endAt?: number;
  pausedSecs: number;
}

function loadSprintState(): StoredSprintState {
  try {
    const raw = localStorage.getItem(SPRINT_STORAGE_KEY);
    if (!raw) return { mins: 15, running: false, pausedSecs: 15 * 60 };
    const parsed = JSON.parse(raw) as Partial<StoredSprintState>;
    const mins: 15 | 25 = parsed.mins === 25 ? 25 : 15;
    if (parsed.running && typeof parsed.endAt === 'number') {
      const rem = Math.max(0, Math.ceil((parsed.endAt - Date.now()) / 1000));
      if (rem > 0) return { mins, running: true, endAt: parsed.endAt, pausedSecs: rem };
    }
    return {
      mins,
      running: false,
      pausedSecs: typeof parsed.pausedSecs === 'number' ? parsed.pausedSecs : mins * 60,
    };
  } catch {
    return { mins: 15, running: false, pausedSecs: 15 * 60 };
  }
}

export function TopBar({
  progress,
  activeChapterId,
  playgroundActive = false,
  onSelectChapter,
  onTogglePlayground,
  warmupCount,
  onToggleTheme,
  onToggleFocusMode,
  onToggleSound,
  onOpenTree,
  onOpenArena,
  onOpenPalette,
  onImportProgress,
  onSprintComplete,
}: TopBarProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [syncCopied, setSyncCopied] = useState(false);
  const [geminiKeyInput, setGeminiKeyInput] = useState(() => getSavedGeminiKey());
  const [keySessionOnly, setKeySessionOnly] = useState(
    () => getGeminiKeyStorageMode() === 'session'
  );
  const [keyToast, setKeyToast] = useState<string | null>(null);
  const [confirmWipe, setConfirmWipe] = useState(false);
  const [initialSprint] = useState<StoredSprintState>(() => loadSprintState());
  const [sprintMins, setSprintMins] = useState<15 | 25>(initialSprint.mins);
  const [secondsLeft, setSecondsLeft] = useState(initialSprint.pausedSecs);
  const [timerRunning, setTimerRunning] = useState(initialSprint.running);
  const [sprintEndAt, setSprintEndAt] = useState<number | undefined>(initialSprint.endAt);

  const isDark = progress.theme === 'dark';
  const lvl = getLevelInfo(progress.xp);
  const comboMult = getComboMultiplier(progress.comboCount);
  const frenzyActive = isDoubleXpActive(progress);
  const frenzyMins = doubleXpMinutesLeft(progress);

  useEffect(() => {
    try {
      const payload: StoredSprintState = {
        mins: sprintMins,
        running: timerRunning,
        endAt: timerRunning ? sprintEndAt : undefined,
        pausedSecs: secondsLeft,
      };
      localStorage.setItem(SPRINT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [sprintMins, timerRunning, sprintEndAt, secondsLeft]);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      setSprintEndAt(undefined);
      playVictorySound(progress.soundEnabled);
      onSprintComplete();
      setSecondsLeft(sprintMins * 60);
      return;
    }
    const id = window.setInterval(() => {
      if (sprintEndAt) {
        setSecondsLeft(Math.max(0, Math.ceil((sprintEndAt - Date.now()) / 1000)));
      } else {
        setSecondsLeft((prev) => Math.max(0, prev - 1));
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft, sprintEndAt, sprintMins, progress.soundEnabled, onSprintComplete]);

  const toggleSprintRunning = () => {
    if (timerRunning) {
      setTimerRunning(false);
      setSprintEndAt(undefined);
    } else {
      setSprintEndAt(Date.now() + secondsLeft * 1000);
      setTimerRunning(true);
    }
  };

  const resetSprintTimer = () => {
    setTimerRunning(false);
    setSprintEndAt(undefined);
    setSecondsLeft(sprintMins * 60);
  };

  const switchSprintDuration = () => {
    const nextMins = sprintMins === 15 ? 25 : 15;
    setTimerRunning(false);
    setSprintEndAt(undefined);
    setSprintMins(nextMins);
    setSecondsLeft(nextMins * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const timerDirty = timerRunning || secondsLeft !== sprintMins * 60;

  const downloadBackup = () => {
    const blob = new Blob([exportProgressJson(progress)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cpp-mastery-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (!backupOpen) {
      setQrDataUrl(null);
      return;
    }
    const syncCode = encodeCompactSyncCode(progress);
    let cancelled = false;
    void import('qrcode').then((QRCode) =>
      QRCode.toDataURL(syncCode, { margin: 1, width: 170 })
        .then((url) => {
          if (!cancelled) setQrDataUrl(url);
        })
        .catch(() => {
          if (!cancelled) setQrDataUrl(null);
        })
    );
    return () => {
      cancelled = true;
    };
  }, [backupOpen, progress]);

  const handleImport = () => {
    const parsed = decodeCompactSyncCode(importText);
    if (!parsed) {
      setImportError('Invalid backup JSON or Sync Code.');
      return;
    }
    onImportProgress(parsed);
    setImportError(null);
    setImportText('');
    setBackupOpen(false);
  };

  const copySyncCode = async () => {
    await navigator.clipboard.writeText(encodeCompactSyncCode(progress));
    setSyncCopied(true);
    window.setTimeout(() => setSyncCopied(false), 1800);
  };

  return (
    <>
      <header
        className={`border-b px-4 py-2.5 sm:px-6 ${
          isDark
            ? 'border-slate-800 bg-slate-950 text-slate-100'
            : 'border-[#1B2028]/10 bg-[#FFFBF7] text-[#1B2028]'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
          {/* Left: Logo + Chapter Picker */}
          <div className="flex min-w-0 shrink items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#1B2028] bg-[#F46B45] text-white">
              <Code2 className="h-5 w-5" />
            </div>

            {(() => {
              const activeLesson =
                PHASE1_LESSONS.find((l) => l.id === activeChapterId) ?? PHASE1_LESSONS[0];
              const activeLabel = activeLesson
                ? `[${activeLesson.language === 'python' ? 'Python' : 'C++'}] Ch ${activeLesson.chapterNumber}: ${activeLesson.title}`
                : 'Select Chapter';

              return (
                <div
                  className={`relative flex w-[165px] items-center justify-between gap-2 rounded-xl border-2 px-3 py-1.5 text-xs font-bold transition-colors sm:w-[235px] sm:text-sm xl:w-[270px] ${
                    isDark
                      ? 'border-slate-700 bg-slate-900 text-slate-100 focus-within:border-sky-400'
                      : 'border-[#1B2028]/15 bg-white text-[#1B2028] hover:border-[#00A3B8] focus-within:border-[#00A3B8]'
                  }`}
                >
                  <span className="min-w-0 flex-1 truncate">{activeLabel}</span>
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-65" />
                  <select
                    aria-label="Select Chapter"
                    value={activeChapterId}
                    onChange={(e) => onSelectChapter(e.target.value)}
                    className={`absolute inset-0 h-full w-full cursor-pointer opacity-0 ${
                      isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-[#1B2028]'
                    }`}
                  >
                    <optgroup label="C++ · Foundations · OOP · DSA · Algorithms & OS Labs">
                      {PHASE1_LESSONS.filter((l) => l.language !== 'python').map((l) => (
                        <option key={l.id} value={l.id}>
                          [C++] Ch {l.chapterNumber}: {l.title}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Python · Data Science · SQL/DBMS & Machine Learning">
                      {PHASE1_LESSONS.filter((l) => l.language === 'python').map((l) => (
                        <option key={l.id} value={l.id}>
                          [Python] Ch {l.chapterNumber}: {l.title}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              );
            })()}

            {onTogglePlayground && (
              <button
                type="button"
                onClick={onTogglePlayground}
                title="Open free-play C++20 / Python 3 Playground Sandbox"
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-xs font-extrabold transition-colors ${
                  playgroundActive
                    ? 'border-[#1B2028] bg-[#1B2028] text-white'
                    : isDark
                      ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-400'
                      : 'border-[#1B2028]/20 bg-white text-[#1B2028] hover:border-[#00A3B8]'
                }`}
              >
                <TerminalSquare className="h-3.5 w-3.5 text-[#F46B45]" />
                <span className="hidden sm:inline">
                  {playgroundActive ? 'Exit Playground' : 'Playground'}
                </span>
              </button>
            )}
          </div>

          {/* Center: Clean Search Pill (full pill at >=1280px so 1024px never crowds) */}
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden max-w-[220px] flex-1 items-center gap-2 rounded-full border-2 border-[#1B2028] bg-[#00A3B8] px-3.5 py-1.5 text-left text-xs font-semibold text-white transition-opacity hover:opacity-95 xl:flex"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate opacity-90">Search chapters & cheatsheets...</span>
          </button>

          {/* Right: Streamlined Minimal HUD */}
          <div className="relative flex shrink-0 items-center gap-2">
            {/* Single Combined Habit Chip (Streak + Level; click opens Roadmap) */}
            <button
              type="button"
              onClick={onOpenTree}
              title={`${progress.streakDays}-day streak · Lv.${lvl.level} ${lvl.title} (${progress.xp} XP · ${progress.streakShields} Shields)`}
              className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-extrabold transition-colors sm:inline-flex ${
                progress.streakDays > 0
                  ? 'border-[#1B2028]/20 bg-[#FFD5C8] text-[#1B2028]'
                  : isDark
                    ? 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                    : 'border-[#1B2028]/15 bg-white text-[#1B2028] hover:border-[#1B2028]'
              }`}
            >
              <Flame
                className={`h-3.5 w-3.5 ${
                  progress.streakDays > 0 ? 'text-[#F46B45]' : 'opacity-50'
                }`}
              />
              <span>
                {progress.streakDays}d · Lv.{lvl.level}
                {comboMult > 1 ? ` · ${comboMult}x` : ''}
              </span>
            </button>

            {frenzyActive && (
              <span
                title={`Mystery Crate Boost: Double XP active for ${frenzyMins}m!`}
                className="hidden animate-pulse items-center gap-1 rounded-full border border-[#1B2028] bg-[#F46B45] px-2 py-0.5 text-[10px] font-extrabold text-white sm:inline-flex"
              >
                2x XP · {frenzyMins}m
              </span>
            )}

            {/* Active-Only Focus Sprint Timer Pill (idle controls sit inside Settings) */}
            {(timerRunning || timerDirty) && (
              <div
                className={`hidden items-center gap-1 rounded-xl border px-2 py-1 text-[11px] font-bold md:inline-flex ${
                  timerRunning
                    ? 'border-[#1B2028] bg-[#00A3B8] text-white'
                    : isDark
                      ? 'border-slate-700 bg-slate-900 text-slate-200'
                      : 'border-[#1B2028]/15 bg-white text-[#1B2028]'
                }`}
              >
                <span className="inline-flex items-center gap-1 font-mono">
                  <Timer className="h-3 w-3" />
                  {mm}:{ss}
                </span>
                <button
                  type="button"
                  aria-label={timerRunning ? 'Pause Focus Sprint' : 'Resume Focus Sprint'}
                  onClick={toggleSprintRunning}
                  className="rounded p-0.5 hover:bg-black/10"
                >
                  {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                </button>
                <button
                  type="button"
                  aria-label="Reset Focus Sprint"
                  onClick={resetSprintTimer}
                  className="rounded p-0.5 hover:bg-black/10"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Search"
              className="rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] p-2 text-white xl:hidden"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenArena('flashcards')}
              title="Open Study Arena: Cram Flashcards, 60s Blitz Quiz, Algo Lab & Mistake Vault"
              className={`hidden items-center gap-1 rounded-xl border-2 px-2.5 py-1.5 text-xs font-bold transition-colors sm:inline-flex ${
                isDark
                  ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-400'
                  : 'border-[#1B2028]/20 bg-white text-[#1B2028] hover:border-[#00A3B8]'
              }`}
            >
              <Trophy className="h-3.5 w-3.5 text-[#00A3B8]" />
              <span>Arena</span>
            </button>

            <button
              type="button"
              onClick={onOpenTree}
              className="relative inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1B2028] bg-[#F46B45] px-3 py-1.5 text-xs font-bold text-white transition-opacity hover:opacity-95"
            >
              <FolderKanban className="h-3.5 w-3.5" />
              <span>Roadmap</span>
              {warmupCount > 0 && (
                <span className="ml-0.5 rounded-full bg-white px-1.5 py-0.2 text-[10px] font-extrabold text-[#F46B45]">
                  {warmupCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen((o) => !o)}
              aria-label="Workspace Settings"
              className={`rounded-xl border-2 p-1.5 ${
                isDark
                  ? 'border-slate-700 bg-slate-900 text-slate-200'
                  : 'border-[#1B2028]/15 bg-white text-[#1B2028] hover:border-[#1B2028]'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>

            {settingsOpen && (
              <div
                className={`ink-card absolute right-0 top-12 z-40 w-68 space-y-1.5 rounded-2xl p-3 text-xs ${
                  isDark
                    ? 'bg-slate-900 text-slate-100'
                    : 'bg-white text-[#1B2028]'
                }`}
              >
                <div className="flex items-center justify-between px-2 pb-1 text-[10px] font-extrabold uppercase tracking-wider opacity-60">
                  <span>Workspace &amp; Study</span>
                  <span>
                    {progress.xp} XP · {progress.streakShields} Shields
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onToggleFocusMode();
                    setSettingsOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize2 className="h-3.5 w-3.5 text-[#00A3B8]" /> Focus Mode (Wide IDE)
                  </span>
                  <span className="text-[11px] font-bold text-[#00A3B8]">
                    {progress.focusMode ? 'On' : 'Off'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    onOpenArena('mock');
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <ClipboardCheck className="h-3.5 w-3.5 text-[#F46B45]" /> Exam Prep (Mock / Cram)
                  </span>
                  <span className="text-[11px] opacity-70">Open →</span>
                </button>

                <div className="flex items-center justify-between rounded-xl px-3 py-2 font-semibold">
                  <button
                    type="button"
                    onClick={switchSprintDuration}
                    title="Click to switch 15m / 25m"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <Timer className="h-3.5 w-3.5 text-[#00A3B8]" />
                    <span className="font-mono">Focus Sprint ({mm}:{ss})</span>
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={toggleSprintRunning}
                      className="rounded-lg bg-[#00A3B8] px-2 py-0.5 text-[10px] font-bold text-white"
                    >
                      {timerRunning ? 'Pause' : 'Start'}
                    </button>
                    {timerDirty && (
                      <button
                        type="button"
                        onClick={resetSprintTimer}
                        className="rounded-lg border px-1.5 py-0.5 text-[10px]"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onToggleSound}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    {progress.soundEnabled ? (
                      <Volume2 className="h-3.5 w-3.5 text-[#00A3B8]" />
                    ) : (
                      <VolumeX className="h-3.5 w-3.5 opacity-60" />
                    )}
                    Audio Chimes
                  </span>
                  <span className="text-[11px] opacity-75">
                    {progress.soundEnabled ? 'On' : 'Off'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onToggleTheme();
                    setSettingsOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                    Theme
                  </span>
                  <span className="text-[11px] opacity-75">
                    {isDark ? 'Dark IDE' : 'Warm Light'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    setBackupOpen(true);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <QrCode className="h-3.5 w-3.5 text-[#00A3B8]" /> QR Sync &amp; Backup
                  </span>
                </button>

                <div className="border-t border-[#1B2028]/10 px-2 pt-2">
                  <div className="mb-1 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider opacity-65">
                    <span className="inline-flex items-center gap-1">
                      <KeyRound className="h-3 w-3" /> Optional Gemini Key
                    </span>
                    {keyToast && <span className="text-[#00A3B8]">{keyToast}</span>}
                  </div>
                  <div className="flex gap-1">
                    <input
                      type="password"
                      autoComplete="off"
                      value={geminiKeyInput}
                      onChange={(e) => setGeminiKeyInput(e.target.value)}
                      placeholder="AIza... (local only)"
                      className={`min-w-0 flex-1 rounded-lg border px-2 py-1 font-mono text-[10px] ${
                        isDark
                          ? 'border-slate-700 bg-slate-950 text-slate-100'
                          : 'border-[#1B2028]/20 bg-[#FFFBF7]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSavedGeminiKey(
                          geminiKeyInput,
                          keySessionOnly ? 'session' : 'local'
                        );
                        setKeyToast(geminiKeyInput.trim() ? 'Saved ✓' : 'Cleared ✓');
                        window.setTimeout(() => setKeyToast(null), 1800);
                      }}
                      className="rounded-lg bg-[#00A3B8] px-2 py-1 text-[10px] font-bold text-white"
                    >
                      Save
                    </button>
                    {(geminiKeyInput.trim().length > 0 || Boolean(getSavedGeminiKey())) && (
                      <button
                        type="button"
                        onClick={() => {
                          clearSavedGeminiKey();
                          setGeminiKeyInput('');
                          setKeyToast('Cleared ✓');
                          window.setTimeout(() => setKeyToast(null), 1800);
                        }}
                        title="Remove saved Gemini API key from browser"
                        className="rounded-lg border border-red-500/40 bg-red-500/10 px-2 py-1 text-[10px] font-bold text-red-500 hover:bg-red-500/20"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <label className="mt-1.5 flex cursor-pointer items-center gap-1.5 text-[10px] opacity-75">
                    <input
                      type="checkbox"
                      checked={keySessionOnly}
                      onChange={(e) => {
                        const nextSessionOnly = e.target.checked;
                        setKeySessionOnly(nextSessionOnly);
                        const activeKey = geminiKeyInput.trim() || getSavedGeminiKey();
                        if (activeKey) {
                          setSavedGeminiKey(
                            activeKey,
                            nextSessionOnly ? 'session' : 'local'
                          );
                          setKeyToast(nextSessionOnly ? 'Session only ✓' : 'Saved ✓');
                          window.setTimeout(() => setKeyToast(null), 1800);
                        }
                      }}
                      className="h-3 w-3 accent-[#00A3B8]"
                    />
                    Session only (forget key on tab close)
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {backupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            className={`ink-card w-full max-w-md rounded-2xl p-5 ${
              isDark
                ? 'bg-slate-900 text-slate-100'
                : 'bg-[#FFFBF7] text-[#1B2028]'
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                <QrCode className="h-4 w-4 text-[#00A3B8]" /> Sync Across Devices &amp; Backup
              </h3>
              <button
                type="button"
                onClick={() => setBackupOpen(false)}
                className="rounded-lg p-1 hover:bg-black/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-3 text-xs opacity-75">
              Scan this QR code or copy the compact Sync Code to transfer streaks, XP &amp; completed chapters to another phone/laptop, or export full JSON below.
            </p>

            {qrDataUrl && (
              <div className="mb-3 flex flex-col items-center rounded-xl border border-[#1B2028]/15 bg-white p-3">
                <img src={qrDataUrl} alt="Progress QR Sync Code" className="h-36 w-36" />
                <button
                  type="button"
                  onClick={copySyncCode}
                  className="mt-2 inline-flex items-center gap-1 rounded-lg bg-[#E6F8FA] px-3 py-1 text-[11px] font-bold text-[#1B2028]"
                >
                  {syncCopied ? <Check className="h-3 w-3 text-[#00A3B8]" /> : <Copy className="h-3 w-3" />}
                  {syncCopied ? 'Sync Code Copied!' : 'Copy Compact Sync Code'}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={downloadBackup}
              className="mb-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] px-3 py-2 text-xs font-bold text-white"
            >
              <Download className="h-3.5 w-3.5" /> Download Full Backup JSON
            </button>

            <label className="mb-1 block text-xs font-bold">
              Restore from Sync Code (<code className="font-mono">CPPM1:...</code>) or JSON:
            </label>
            <textarea
              rows={3}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Paste CPPM1:... sync code or exported JSON here..."
              className={`w-full rounded-xl border p-2 font-mono text-xs ${
                isDark
                  ? 'border-slate-700 bg-slate-950 text-slate-100'
                  : 'border-[#1B2028]/20 bg-white text-[#1B2028]'
              }`}
            />
            {importError && <p className="mt-1 text-xs text-red-500">{importError}</p>}
            <button
              type="button"
              onClick={handleImport}
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1B2028] bg-[#F46B45] px-3 py-1.5 text-xs font-bold text-white"
            >
              <Upload className="h-3.5 w-3.5" /> Import
            </button>

            <div className="mt-4 border-t border-[#1B2028]/15 pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] opacity-70">
                  Using a shared or lab PC?
                </span>
                {!confirmWipe ? (
                  <button
                    type="button"
                    onClick={() => setConfirmWipe(true)}
                    className="rounded-lg border border-red-500/40 bg-red-500/10 px-2.5 py-1 text-[11px] font-bold text-red-500 hover:bg-red-500/20"
                  >
                    Clear All Local Data
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        clearSavedGeminiKey();
                        setGeminiKeyInput('');
                        try {
                          localStorage.removeItem(SPRINT_STORAGE_KEY);
                        } catch {
                          // Ignore storage errors
                        }
                        onImportProgress(createFreshProgress());
                        setConfirmWipe(false);
                        setBackupOpen(false);
                      }}
                      className="rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white"
                    >
                      Confirm Wipe
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmWipe(false)}
                      className="rounded-lg border border-[#1B2028]/20 px-2 py-1 text-[11px] font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
