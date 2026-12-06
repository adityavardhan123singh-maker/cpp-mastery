import { createEmptyCard, fsrs, generatorParameters, type Grade } from 'ts-fsrs';
import type {
  AttemptRecord,
  BugCategory,
  CrateReward,
  DailyQuestState,
  FSRSRecord,
  LessonData,
  MasteryLadderRecord,
  MistakeItem,
  UserProgress,
} from '../types/curriculum';

const STORAGE_KEY = 'cpp_mastery_progress_v3';

export function todayDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function freshDailyQuests(dateKey = todayDateKey()): DailyQuestState {
  return {
    dateKey,
    labsSolved: 0,
    bugsCaught: 0,
    flashcardsReviewed: 0,
    claimedIds: [],
  };
}

const DEFAULT_PROGRESS: UserProgress = {
  completedChapters: [],
  conceptViewed: {},
  predictAnswered: {},
  parsonsSolved: {},
  auditSolved: {},
  feynmanChecked: {},
  labsPassed: {},
  mythAnswered: {},
  dryRunSolved: {},
  brainDumpDone: {},
  masteryLadder: {},
  attemptHistory: {},
  customTests: {},
  weeklyGoal: 5,
  weeklyPassDates: {},
  focusMode: false,
  strictWarnings: false,
  goldStars: [],
  speedStars: [],
  bestLabTimesMs: {},
  badgesEarned: [],
  titlesEarned: [],
  xp: 0,
  doubleXpUntil: 0,
  cleanPassCount: 0,
  lastCrateReward: null,
  mockBestScore: 0,
  comboCount: 0,
  blitzHighScore: 0,
  streakDays: 0,
  lastActiveDate: null,
  streakShields: 2,
  activityByDate: {},
  dailyQuests: freshDailyQuests(),
  mistakeVault: [],
  flashcardReviews: {},
  chapterNotes: {},
  savedCode: {},
  bugDnaCounts: {},
  bugCleanStreak: {},
  fsrsCards: {},
  examFreeze: false,
  soundEnabled: true,
  studyMode: 'standard',
  theme: 'light',
  ligatures: false,
};

const scheduler = fsrs(generatorParameters({ enable_fuzz: false }));

function dayDiff(fromKey: string, toKey: string): number {
  const a = new Date(`${fromKey}T00:00:00`).getTime();
  const b = new Date(`${toKey}T00:00:00`).getTime();
  return Math.round((b - a) / 86_400_000);
}

export function normalizeDailyQuests(
  quests: DailyQuestState | undefined
): DailyQuestState {
  const today = todayDateKey();
  if (!quests || quests.dateKey !== today) {
    return freshDailyQuests(today);
  }
  return quests;
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const migratedFocus =
      parsed.focusMode ?? parsed.studyMode === 'focus';
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      focusMode: migratedFocus,
      dailyQuests: normalizeDailyQuests(parsed.dailyQuests),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function scheduleChapterReview(
  existing: FSRSRecord | undefined,
  rating: Grade
): FSRSRecord {
  const now = new Date();
  const baseCard = existing
    ? {
        ...existing,
        due: new Date(existing.due),
        last_review: existing.last_review ? new Date(existing.last_review) : undefined,
      }
    : createEmptyCard(now);

  const result = scheduler.repeat(baseCard, now);
  const next = result[rating].card;
  return {
    due: next.due.toISOString(),
    stability: next.stability,
    difficulty: next.difficulty,
    elapsed_days: next.elapsed_days,
    scheduled_days: next.scheduled_days,
    reps: next.reps,
    lapses: next.lapses,
    state: next.state,
    last_review: next.last_review ? next.last_review.toISOString() : undefined,
  };
}

export function isWarmupDue(
  progress: UserProgress,
  chapterId: string
): boolean {
  if (progress.examFreeze) return false;
  const record = progress.fsrsCards[chapterId];
  if (!record) return false;
  return new Date(record.due).getTime() <= Date.now();
}

export function getComboMultiplier(comboCount: number): number {
  if (comboCount >= 5) return 3;
  if (comboCount >= 3) return 2;
  if (comboCount >= 2) return 1.5;
  return 1;
}

export function recordBugDna(
  progress: UserProgress,
  tag: BugCategory,
  mistake?: Omit<MistakeItem, 'id' | 'timestamp'>
): UserProgress {
  const current = progress.bugDnaCounts[tag] ?? 0;
  let mistakeVault = progress.mistakeVault;
  if (mistake) {
    const id = `${mistake.chapterId}:${mistake.kind}`;
    const filtered = mistakeVault.filter((m) => m.id !== id);
    mistakeVault = [
      { ...mistake, id, timestamp: new Date().toISOString() },
      ...filtered,
    ].slice(0, 30);
  }
  return {
    ...progress,
    comboCount: 0,
    mistakeVault,
    bugDnaCounts: {
      ...progress.bugDnaCounts,
      [tag]: current + 1,
    },
    bugCleanStreak: {
      ...progress.bugCleanStreak,
      [tag]: 0,
    },
  };
}

export function clearMistakeForChapter(
  progress: UserProgress,
  chapterId: string,
  kind?: MistakeItem['kind']
): UserProgress {
  const nextVault = progress.mistakeVault.filter(
    (m) => !(m.chapterId === chapterId && (!kind || m.kind === kind))
  );
  if (nextVault.length === progress.mistakeVault.length) return progress;
  return { ...progress, mistakeVault: nextVault };
}

export function recordCleanBugPass(
  progress: UserProgress,
  tag: BugCategory
): UserProgress {
  const currentClean = progress.bugCleanStreak[tag] ?? 0;
  const nextClean = currentClean + 1;
  const nextBadges = [...progress.badgesEarned];
  if (nextClean >= 3 && !nextBadges.includes('bug-slayer')) {
    nextBadges.push('bug-slayer');
  }
  return {
    ...progress,
    badgesEarned: nextBadges,
    bugCleanStreak: {
      ...progress.bugCleanStreak,
      [tag]: nextClean,
    },
  };
}

export interface QuestDefinition {
  id: 'quest-lab' | 'quest-bugs' | 'quest-cards';
  title: string;
  current: number;
  target: number;
  rewardXp: number;
  done: boolean;
}

export function getDailyQuestList(progress: UserProgress): QuestDefinition[] {
  const dq = normalizeDailyQuests(progress.dailyQuests);
  return [
    {
      id: 'quest-lab',
      title: 'Pass 1 Coding Lab',
      current: Math.min(1, dq.labsSolved),
      target: 1,
      rewardXp: 40,
      done: dq.labsSolved >= 1,
    },
    {
      id: 'quest-bugs',
      title: 'Catch 2 Bugs / Predicts',
      current: Math.min(2, dq.bugsCaught),
      target: 2,
      rewardXp: 30,
      done: dq.bugsCaught >= 2,
    },
    {
      id: 'quest-cards',
      title: 'Lock In 5 Flashcards',
      current: Math.min(5, dq.flashcardsReviewed),
      target: 5,
      rewardXp: 35,
      done: dq.flashcardsReviewed >= 5,
    },
  ];
}

export function isDoubleXpActive(progress: UserProgress): boolean {
  return (progress.doubleXpUntil ?? 0) > Date.now();
}

export function doubleXpMinutesLeft(progress: UserProgress): number {
  const diff = (progress.doubleXpUntil ?? 0) - Date.now();
  return diff > 0 ? Math.max(1, Math.ceil(diff / 60_000)) : 0;
}

const RARE_TITLES = [
  'Memory Whisperer',
  'Bug Bounty Hunter',
  'OS Kernel Tactician',
  'Zero-UB Ninja',
  'Stack Frame Master',
  'Cache Optimizer',
];

export function rollMysteryCrate(progress: UserProgress): {
  nextProgress: UserProgress;
  reward: CrateReward;
} {
  const idx = ((progress.cleanPassCount ?? 0) + progress.xp + progress.streakDays) % 4;
  let reward: CrateReward;
  let next = { ...progress };

  if (idx === 0) {
    reward = {
      kind: 'double-xp',
      headline: '2x XP Frenzy Activated!',
      detail: 'All XP earned for the next 15 minutes is DOUBLED.',
    };
    next.doubleXpUntil = Date.now() + 15 * 60_000;
  } else if (idx === 1) {
    reward = {
      kind: 'xp-jackpot',
      headline: '+75 XP Mystery Jackpot!',
      detail: 'Variable-ratio chest bonus deposited straight into your XP!',
    };
    next.xp += 75;
  } else if (idx === 2) {
    reward = {
      kind: 'shield',
      headline: '+1 Streak Freeze Shield!',
      detail: 'Extra insurance protecting your daily coding streak.',
    };
    next.streakShields += 1;
  } else {
    const owned = new Set(progress.titlesEarned ?? []);
    const candidate = RARE_TITLES.find((t) => !owned.has(t)) ?? RARE_TITLES[0];
    if (!owned.has(candidate)) {
      next.titlesEarned = [...(progress.titlesEarned ?? []), candidate];
      reward = {
        kind: 'title',
        headline: `Unlocked Title: ${candidate}!`,
        detail: 'Rare collectible title added to your Companion profile.',
      };
    } else {
      reward = {
        kind: 'xp-jackpot',
        headline: '+60 XP Bonus Chest!',
        detail: 'Duplicate title converted into pure bonus XP!',
      };
      next.xp += 60;
    }
  }

  next.lastCrateReward = reward;
  return { nextProgress: next, reward };
}

export function advanceMasteryLadder(
  progress: UserProgress,
  chapterId: string,
  pass: keyof MasteryLadderRecord
): UserProgress {
  const prev = progress.masteryLadder?.[chapterId] ?? {};
  return {
    ...progress,
    masteryLadder: {
      ...(progress.masteryLadder ?? {}),
      [chapterId]: { ...prev, [pass]: true },
    },
  };
}

export function hasMasteryCrown(progress: UserProgress, chapterId: string): boolean {
  const rec = progress.masteryLadder?.[chapterId];
  return Boolean(rec?.pass1Guided && rec?.pass2Shuffled && rec?.pass3Blank);
}

/** Updates streak, heatmap activity, combo multiplier, 2x Frenzy XP, daily quests & badges. */
export function applyActivityReward(
  progress: UserProgress,
  baseXp: number,
  extraBadges: string[] = [],
  opts?: {
    incrementCombo?: boolean;
    questTick?: 'lab' | 'bug' | 'flashcard';
  }
): UserProgress {
  const today = todayDateKey();
  let streakDays = progress.streakDays;
  let streakShields = progress.streakShields;

  if (!progress.lastActiveDate) {
    streakDays = 1;
  } else if (progress.lastActiveDate !== today) {
    const gap = dayDiff(progress.lastActiveDate, today);
    if (gap === 1 || progress.examFreeze) {
      streakDays = Math.max(1, streakDays + 1);
    } else if (gap > 1 && gap - 1 <= streakShields) {
      streakShields -= gap - 1;
      streakDays = Math.max(1, streakDays + 1);
    } else if (gap > 1) {
      streakDays = 1;
    }
  }

  const nextCombo = opts?.incrementCombo ? progress.comboCount + 1 : progress.comboCount;
  const mult = opts?.incrementCombo ? getComboMultiplier(nextCombo) : 1;
  const frenzyMult = isDoubleXpActive(progress) ? 2 : 1;
  let xpGain = Math.round(baseXp * mult * frenzyMult);

  const dq = { ...normalizeDailyQuests(progress.dailyQuests) };
  if (opts?.questTick === 'lab') dq.labsSolved += 1;
  if (opts?.questTick === 'bug') dq.bugsCaught += 1;
  if (opts?.questTick === 'flashcard') dq.flashcardsReviewed += 1;

  const claimed = [...dq.claimedIds];
  let bonusShield = 0;
  if (dq.labsSolved >= 1 && !claimed.includes('quest-lab')) {
    claimed.push('quest-lab');
    xpGain += 40;
  }
  if (dq.bugsCaught >= 2 && !claimed.includes('quest-bugs')) {
    claimed.push('quest-bugs');
    xpGain += 30;
  }
  if (dq.flashcardsReviewed >= 5 && !claimed.includes('quest-cards')) {
    claimed.push('quest-cards');
    xpGain += 35;
  }
  if (claimed.length === 3 && !claimed.includes('quest-all-bonus')) {
    claimed.push('quest-all-bonus');
    xpGain += 50;
    bonusShield = 1;
  }
  dq.claimedIds = claimed;

  const badgesEarned = Array.from(
    new Set([
      ...progress.badgesEarned,
      ...extraBadges,
      ...(streakDays >= 3 ? ['streak-keeper'] : []),
      ...(nextCombo >= 3 ? ['combo-hot'] : []),
    ])
  );

  return {
    ...progress,
    xp: progress.xp + xpGain,
    comboCount: nextCombo,
    streakDays,
    lastActiveDate: today,
    streakShields: streakShields + bonusShield,
    dailyQuests: dq,
    activityByDate: {
      ...progress.activityByDate,
      [today]: (progress.activityByDate[today] ?? 0) + 1,
    },
    badgesEarned,
  };
}

export interface ChapterSegments {
  learn: boolean;
  predict: boolean;
  practice: boolean;
  lab: boolean;
  count: number;
}

export function getChapterSegments(
  progress: UserProgress,
  chapterId: string
): ChapterSegments {
  const learn = Boolean(progress.conceptViewed[chapterId]);
  const predict = Boolean(progress.predictAnswered[chapterId]);
  const practice = Boolean(
    progress.parsonsSolved[chapterId] ||
      progress.auditSolved[chapterId] ||
      progress.feynmanChecked[chapterId]
  );
  const lab = Boolean(
    progress.labsPassed[chapterId] || progress.completedChapters.includes(chapterId)
  );
  const count = [learn, predict, practice, lab].filter(Boolean).length;
  return { learn, predict, practice, lab, count };
}

const LEVEL_TITLES = [
  'Syntax Spark',
  'Memory Tracer',
  'Pointer Scout',
  'OOP Architect',
  'Algorithm Tactician',
  'Systems Polyglot',
];

export function getLevelInfo(xp: number): {
  level: number;
  title: string;
  pct: number;
  nextXp: number;
  companionStage: 'egg' | 'bot' | 'fox' | 'dragon' | 'titan';
  companionName: string;
} {
  const level = Math.floor(Math.sqrt(xp / 50)) + 1;
  const curFloor = (level - 1) * (level - 1) * 50;
  const nextXp = level * level * 50;
  const pct = Math.min(
    100,
    Math.max(0, Math.round(((xp - curFloor) / Math.max(1, nextXp - curFloor)) * 100))
  );
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];

  let companionStage: 'egg' | 'bot' | 'fox' | 'dragon' | 'titan' = 'egg';
  let companionName = 'Byte Egg';
  if (xp >= 1500) {
    companionStage = 'titan';
    companionName = 'Systems Titan';
  } else if (xp >= 800) {
    companionStage = 'dragon';
    companionName = 'Graph Dragon';
  } else if (xp >= 400) {
    companionStage = 'fox';
    companionName = 'Pointer Fox';
  } else if (xp >= 150) {
    companionStage = 'bot';
    companionName = 'Spark Bot';
  }

  return { level, title, pct, nextXp, companionStage, companionName };
}

export interface NextBestAction {
  chapterId: string;
  label: string;
  hint: string;
  targetTab: 'learn' | 'memory' | 'practice';
}

export function pickNextBestAction(
  progress: UserProgress,
  lessons: LessonData[],
  activeChapterId: string
): NextBestAction {
  const partial = lessons.find((l) => {
    const seg = getChapterSegments(progress, l.id);
    return seg.count > 0 && seg.count < 4;
  });
  if (partial) {
    const seg = getChapterSegments(progress, partial.id);
    const missing = !seg.lab
      ? 'Finish Lab to close 4/4'
      : !seg.practice
        ? '1 Quick Drill left'
        : '1 Predict/Concept step left';
    return {
      chapterId: partial.id,
      label: `Close Ch ${partial.chapterNumber} (${seg.count}/4)`,
      hint: missing,
      targetTab: seg.practice ? 'learn' : 'practice',
    };
  }

  const due = lessons.find((l) => isWarmupDue(progress, l.id));
  if (due) {
    return {
      chapterId: due.id,
      label: `90s Refresh: Ch ${due.chapterNumber}`,
      hint: 'Spaced-repetition review due',
      targetTab: 'practice',
    };
  }

  const nextNew =
    lessons.find((l) => !progress.completedChapters.includes(l.id)) ??
    lessons.find((l) => l.id === activeChapterId) ??
    lessons[0];

  return {
    chapterId: nextNew.id,
    label: `2-Min Spark: Ch ${nextNew.chapterNumber}`,
    hint: `Quick Bug Hunt in ${nextNew.language === 'python' ? 'Python' : 'C++'}`,
    targetTab: 'practice',
  };
}

export function exportProgressJson(progress: UserProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function importProgressJson(jsonText: string): UserProgress | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<UserProgress>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      dailyQuests: normalizeDailyQuests(parsed.dailyQuests),
    };
  } catch {
    return null;
  }
}

export function recordChapterAttempt(
  progress: UserProgress,
  chapterId: string,
  attempt: AttemptRecord
): UserProgress {
  const prevList = progress.attemptHistory?.[chapterId] ?? [];
  const nextList = [attempt, ...prevList].slice(0, 5);
  return {
    ...progress,
    attemptHistory: {
      ...(progress.attemptHistory ?? {}),
      [chapterId]: nextList,
    },
    weeklyPassDates: {
      ...(progress.weeklyPassDates ?? {}),
      [chapterId]: todayDateKey(),
    },
  };
}

export function getWeeklyChapterProgress(
  progress: UserProgress,
  now = new Date()
): { doneThisWeek: number; goal: number; pct: number } {
  const goal = Math.max(1, progress.weeklyGoal ?? 5);
  const dates = progress.weeklyPassDates ?? {};
  const todayKey = todayDateKey(now);
  let doneThisWeek = 0;
  for (const chId of Object.keys(dates)) {
    const d = dates[chId];
    if (!d) continue;
    const diff = dayDiff(d, todayKey);
    if (diff >= 0 && diff < 7) doneThisWeek += 1;
  }
  const pct = Math.min(100, Math.round((doneThisWeek / goal) * 100));
  return { doneThisWeek, goal, pct };
}

/** Compact sync string omitting saved editor buffers by default so QR codes stay crisp. */
export function encodeCompactSyncCode(progress: UserProgress): string {
  const compact: Partial<UserProgress> = {
    completedChapters: progress.completedChapters,
    conceptViewed: progress.conceptViewed,
    predictAnswered: progress.predictAnswered,
    parsonsSolved: progress.parsonsSolved,
    auditSolved: progress.auditSolved,
    feynmanChecked: progress.feynmanChecked,
    labsPassed: progress.labsPassed,
    mythAnswered: progress.mythAnswered,
    dryRunSolved: progress.dryRunSolved,
    brainDumpDone: progress.brainDumpDone,
    masteryLadder: progress.masteryLadder,
    goldStars: progress.goldStars,
    speedStars: progress.speedStars,
    bestLabTimesMs: progress.bestLabTimesMs,
    badgesEarned: progress.badgesEarned,
    titlesEarned: progress.titlesEarned,
    xp: progress.xp,
    blitzHighScore: progress.blitzHighScore,
    mockBestScore: progress.mockBestScore,
    streakDays: progress.streakDays,
    lastActiveDate: progress.lastActiveDate,
    streakShields: progress.streakShields,
    weeklyGoal: progress.weeklyGoal,
    weeklyPassDates: progress.weeklyPassDates,
    theme: progress.theme,
  };
  const json = JSON.stringify(compact);
  const b64 = btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return `CPPM1:${b64}`;
}

export function decodeCompactSyncCode(code: string): UserProgress | null {
  try {
    const trimmed = code.trim();
    if (!trimmed.startsWith('CPPM1:')) {
      return importProgressJson(trimmed);
    }
    const b64 = trimmed.slice(6).replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64 + '==='.slice((b64.length + 3) % 4);
    const json = decodeURIComponent(escape(atob(pad)));
    return importProgressJson(json);
  } catch {
    return null;
  }
}
