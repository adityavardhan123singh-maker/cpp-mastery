export type LessonLanguage = 'cpp' | 'python';
export type MemoryRegion = 'stack' | 'heap' | 'static' | 'ub';

export interface MemoryCell {
  id: string;
  name: string;
  type: string;
  value: string;
  address: string;
  region: MemoryRegion;
  pointsTo?: string;
  note?: string;
}

export interface MemoryStep {
  step: number;
  line: number;
  caption: string;
  codeExcerpt: string;
  cells: MemoryCell[];
  abiNote?: string;
}

export interface PredictQuestion {
  prompt: string;
  brokenCode: string;
  fixedCode: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ParsonsExercise {
  prompt: string;
  lines: string[];
  correctOrder: number[];
  hint: string;
}

export interface TestCase {
  id: string;
  tier: 'basic' | 'edge' | 'stress';
  label: string;
  stdin: string;
  expectedStdout: string;
  isHidden?: boolean;
}

export interface CodeChallenge {
  title: string;
  prompt: string;
  starterFiles: Record<string, string>;
  solutionCode: string;
  testCases: TestCase[];
  localSanitizerCommand: string;
  bugTag: BugCategory;
}

export interface AuditBugExercise {
  title: string;
  context: string;
  lines: string[];
  /** Accept either the root-cause line OR the visible crash/UB line (1-indexed) */
  acceptedLines: number[];
  explanation: string;
  fixSnippet: string;
  bugTag: BugCategory;
}

export interface FeynmanPrompt {
  question: string;
  rubricKeywords: string[];
  sampleChecklist: string[];
}

export interface ConceptExample {
  label: string;
  code: string;
  expectedOutput: string;
  whyItWorks: string;
}

export interface ConceptStep {
  title: string;
  subtopics?: string[];
  analogy: string;
  explanation: string;
  snippet: string;
  examples?: ConceptExample[];
  symbolBreakdown: Array<{ symbol: string; meaning: string }>;
  rememberHook: string;
  checkQuestion?: string;
}

export interface MemoryHook {
  question: string;
  answer: string;
}

export interface LessonData {
  id: string;
  chapterNumber: number;
  trackId: number;
  language?: LessonLanguage;
  title: string;
  subtitle: string;
  mentalModel: string;
  keyTakeaways: string[];
  conceptSteps: ConceptStep[];
  memoryHooks: MemoryHook[];
  predictBeforeRun: PredictQuestion;
  visualizerSteps: MemoryStep[];
  parsons: ParsonsExercise;
  challenge: CodeChallenge;
  auditAi: AuditBugExercise;
  feynman: FeynmanPrompt;
  drawers: {
    oaPatterns: string[];
    underTheHood: string[];
  };
}

export type BugCategory =
  | 'signed-overflow'
  | 'dangling-pointer'
  | 'memory-leak'
  | 'uninitialized-var'
  | 'missing-const-ref'
  | 'object-lifetime'
  | 'linker-syntax'
  | 'python-logic';

export interface SyllabusChapterNode {
  id: string;
  chapterNumber: number;
  trackId: number;
  language?: LessonLanguage;
  title: string;
  summary: string;
  availableInMvp: boolean;
  prerequisites: string[];
}

export interface SyllabusTrack {
  id: number;
  title: string;
  subtitle: string;
  miniProject: string;
}

export interface ExamMapping {
  courseCode: string;
  courseName: string;
  unit: string;
  examTip: string;
}

export interface ExamProfile {
  id: string;
  name: string;
  description: string;
  chapterMappings: Record<string, ExamMapping>;
}

export interface FSRSRecord {
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: string;
}

export type StudyMode = 'standard' | 'spark' | 'exam' | 'focus';

export interface DailyQuestState {
  dateKey: string;
  labsSolved: number;
  bugsCaught: number;
  flashcardsReviewed: number;
  claimedIds: string[];
}

export interface MistakeItem {
  id: string;
  chapterId: string;
  kind: 'predict' | 'audit' | 'lab' | 'dryrun' | 'myth';
  label: string;
  timestamp: string;
}

export interface CrateReward {
  kind: 'double-xp' | 'xp-jackpot' | 'shield' | 'title';
  headline: string;
  detail: string;
}

export interface MasteryLadderRecord {
  pass1Guided?: boolean;
  pass2Shuffled?: boolean;
  pass3Blank?: boolean;
}

export interface AttemptRecord {
  ts: number;
  elapsedMs: number;
  stars: 1 | 2 | 3;
  hadFailure: boolean;
}

export interface UserProgress {
  completedChapters: string[];
  conceptViewed: Record<string, boolean>;
  predictAnswered: Record<string, boolean>;
  parsonsSolved: Record<string, boolean>;
  auditSolved: Record<string, boolean>;
  feynmanChecked: Record<string, boolean>;
  labsPassed: Record<string, boolean>;
  mythAnswered?: Record<string, boolean>;
  dryRunSolved?: Record<string, boolean>;
  brainDumpDone?: Record<string, boolean>;
  masteryLadder?: Record<string, MasteryLadderRecord>;
  attemptHistory?: Record<string, AttemptRecord[]>;
  customTests?: Record<string, TestCase[]>;
  weeklyGoal?: number;
  weeklyPassDates?: Record<string, string>;
  focusMode?: boolean;
  strictWarnings?: boolean;
  goldStars: string[];
  speedStars: string[];
  bestLabTimesMs: Record<string, number>;
  badgesEarned: string[];
  titlesEarned?: string[];
  xp: number;
  doubleXpUntil?: number;
  cleanPassCount?: number;
  lastCrateReward?: CrateReward | null;
  mockBestScore?: number;
  comboCount: number;
  blitzHighScore: number;
  streakDays: number;
  lastActiveDate: string | null;
  streakShields: number;
  activityByDate: Record<string, number>;
  dailyQuests: DailyQuestState;
  mistakeVault: MistakeItem[];
  flashcardReviews: Record<string, FSRSRecord>;
  chapterNotes: Record<string, string>;
  savedCode: Record<string, Record<string, string>>;
  bugDnaCounts: Partial<Record<BugCategory, number>>;
  bugCleanStreak: Partial<Record<BugCategory, number>>;
  fsrsCards: Record<string, FSRSRecord>;
  examFreeze: boolean;
  soundEnabled: boolean;
  studyMode: StudyMode;
  theme: 'dark' | 'light';
  ligatures: boolean;
}
