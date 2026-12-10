import { useState } from 'react';
import {
  BookmarkCheck,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crown,
  GraduationCap,
  Layers,
  Lightbulb,
  NotebookPen,
  Star,
  Zap,
} from 'lucide-react';
import { EXAM_PROFILES } from '../data/examProfiles';
import { getInterviewQAs } from '../data/interviewQuestions';
import { getMythCheck } from '../data/misconceptions';
import {
  getChapterSegments,
  hasMasteryCrown,
  type NextBestAction,
} from '../engine/masteryStore';
import type { BugCategory, LessonData, UserProgress } from '../types/curriculum';
import { ConceptDiagram } from './ConceptDiagram';
import { InteractiveConceptLab } from './InteractiveConceptLab';
import { SnippetStepper } from './SnippetStepper';
import { RichText, splitIntoScannablePoints } from './RichText';
import { MemoryVisualizer } from './MemoryVisualizer';
import { ParsonsDrill } from './ParsonsDrill';
import { AuditAiDrill } from './AuditAiDrill';
import { FeynmanGate } from './FeynmanGate';
import { BrainDumpDrill } from './BrainDumpDrill';
import type { ArenaTab } from './ArenaModal';

interface LessonPaneProps {
  lesson: LessonData;
  progress: UserProgress;
  nextAction: NextBestAction;
  currentCode: string;
  userFiles?: Record<string, string>;
  compilerOutput: string;
  onJumpNextAction: (action: NextBestAction) => void;
  onOpenArena: (tab: ArenaTab) => void;
  onSaveNote: (text: string) => void;
  onConceptViewed: () => void;
  onPredictPassed: (correct: boolean) => void;
  onMythResult: (correct: boolean) => void;
  onDryRunResult: (passed: boolean) => void;
  onBrainDumpDone: () => void;
  onLoadBrokenIntoIde: (code: string) => void;
  onParsonsSolved: () => void;
  onAuditResult: (passed: boolean, tag: BugCategory) => void;
  onFeynmanChecked: () => void;
  onCompleteChapter: () => void;
  initialTabOverride?: MainTab;
}

export type MainTab = 'learn' | 'memory' | 'practice';
type DrillTab = 'parsons' | 'audit' | 'blurting' | 'explain';

export function LessonPane({
  lesson,
  progress,
  nextAction,
  currentCode,
  userFiles,
  compilerOutput,
  onJumpNextAction,
  onOpenArena,
  onSaveNote,
  onConceptViewed,
  onPredictPassed,
  onMythResult,
  onDryRunResult,
  onBrainDumpDone,
  onLoadBrokenIntoIde,
  onParsonsSolved,
  onAuditResult,
  onFeynmanChecked,
  onCompleteChapter,
  initialTabOverride,
}: LessonPaneProps) {
  const defaultTab: MainTab = initialTabOverride ?? 'learn';
  const [tab, setTab] = useState<MainTab>(defaultTab);
  const [conceptIdx, setConceptIdx] = useState(0);
  const [revealedHooks, setRevealedHooks] = useState<Record<number, boolean>>({});
  const [drillTab, setDrillTab] = useState<DrillTab>('parsons');
  const [showPredict, setShowPredict] = useState(false);
  const [showRecall, setShowRecall] = useState(false);
  const [showInterviewQa, setShowInterviewQa] = useState(false);
  const [revealedQa, setRevealedQa] = useState<Record<number, boolean>>({});
  const [showNotes, setShowNotes] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [showExamTip, setShowExamTip] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [showSyllabus, setShowSyllabus] = useState(false);
  const [understoodSteps, setUnderstoodSteps] = useState<Record<number, boolean>>({});
  const [needClarify, setNeedClarify] = useState(false);
  const [quickView, setQuickView] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const [selectedPredict, setSelectedPredict] = useState<number | null>(null);
  const [mythChoice, setMythChoice] = useState<boolean | null>(null);

  const isDark = progress.theme === 'dark';
  const predictAnswered = Boolean(progress.predictAnswered[lesson.id]);
  const parsonsSolved = Boolean(progress.parsonsSolved[lesson.id]);
  const auditSolved = Boolean(progress.auditSolved[lesson.id]);
  const feynmanChecked = Boolean(progress.feynmanChecked[lesson.id]);
  const dryRunSolved = Boolean(progress.dryRunSolved?.[lesson.id]);
  const brainDumpDone = Boolean(progress.brainDumpDone?.[lesson.id]);
  const mythAnswered = Boolean(progress.mythAnswered?.[lesson.id]);
  const hasCrown = hasMasteryCrown(progress, lesson.id);
  const ladder = progress.masteryLadder?.[lesson.id] ?? {};
  const chapterCompleted = progress.completedChapters.includes(lesson.id);
  const hasGold = progress.goldStars.includes(lesson.id);
  const segments = getChapterSegments(progress, lesson.id);
  const noteText = progress.chapterNotes[lesson.id] ?? '';

  const topicOverlay = EXAM_PROFILES[0]?.chapterMappings[lesson.id];
  const interviewQAs = getInterviewQAs(lesson.id);
  const mythCheck = getMythCheck(lesson.id);
  const step = lesson.conceptSteps[Math.min(conceptIdx, lesson.conceptSteps.length - 1)];
  const explanationPoints = step ? splitIntoScannablePoints(step.explanation) : [];
  const visiblePoints =
    quickView && explanationPoints.length > 1
      ? explanationPoints.slice(0, 1)
      : explanationPoints;
  const showAlgoBanner = ['ch-16', 'ch-17', 'ch-18', 'ch-19', 'ch-20', 'ch-21', 'ch-22'].includes(
    lesson.id
  );

  const handlePickPredict = (idx: number) => {
    setSelectedPredict(idx);
    onPredictPassed(idx === lesson.predictBeforeRun.correctIndex);
  };

  const handleSelectConcept = (nextIdx: number) => {
    setConceptIdx(nextIdx);
    setSelectedSymbol(null);
    setNeedClarify(false);
    if (nextIdx >= lesson.conceptSteps.length - 1) {
      onConceptViewed();
    }
  };

  const segmentStates = [
    segments.learn,
    segments.predict,
    segments.practice,
    segments.lab,
  ];

  return (
    <div
      className={`ink-card flex h-full flex-col overflow-hidden rounded-2xl ${
        isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-[#1B2028]'
      }`}
    >
      {/* Calm, Uncluttered Peach Lesson Header */}
      <div
        className={`border-b-2 px-5 py-3.5 ${
          isDark
            ? 'border-slate-800 bg-slate-950'
            : 'border-[#1B2028] bg-[#FFD5C8]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-70">
            Track {lesson.trackId} · Chapter {lesson.chapterNumber}
          </span>
          <div className="flex items-center gap-1.5">
            {hasCrown && (
              <span
                title="3-Pass Mastery Crown earned (Guided -> Shuffled -> Blank)"
                className="inline-flex items-center gap-0.5 rounded-full bg-amber-300 px-2 py-0.5 text-[11px] font-extrabold text-[#1B2028]"
              >
                <Crown className="h-3 w-3 text-amber-800" /> Crown
              </span>
            )}
            {hasGold && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-300 px-2 py-0.5 text-[11px] font-extrabold text-[#1B2028]">
                <Star className="h-3 w-3 fill-amber-600 text-amber-700" /> Gold
              </span>
            )}
            {chapterCompleted ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#00A3B8] px-2.5 py-0.5 text-[11px] font-bold text-white">
                <CheckCircle2 className="h-3 w-3" /> Done
              </span>
            ) : (
              <span className="rounded-full bg-black/10 px-2 py-0.5 font-mono text-[11px] font-extrabold">
                {segments.count}/4
              </span>
            )}
          </div>
        </div>

        <h1 className="mt-1 text-lg font-extrabold tracking-tight sm:text-xl">
          {lesson.title}
        </h1>
        <p className="mt-0.5 text-xs opacity-80">{lesson.subtitle}</p>

        {/* Subtle hairline 4-segment progress indicator */}
        <div
          className="mt-2.5 grid grid-cols-4 gap-1.5"
          title={`Progress: Learn${segments.learn ? ' ✓' : ''}, Predict${segments.predict ? ' ✓' : ''}, Practice${segments.practice ? ' ✓' : ''}, Lab${segments.lab ? ' ✓' : ''}`}
        >
          {segmentStates.map((done, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                done
                  ? 'bg-[#00A3B8]'
                  : isDark
                    ? 'bg-slate-800'
                    : 'bg-[#1B2028]/15'
              }`}
            />
          ))}
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {(
            [
              { id: 'learn', label: '1. Learn' },
              { id: 'memory', label: '2. Memory' },
              { id: 'practice', label: '3. Practice' },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-colors ${
                  active
                    ? 'border-[#1B2028] bg-[#00A3B8] text-white'
                    : isDark
                      ? 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600'
                      : 'border-[#1B2028]/15 bg-[#FFFBF7] text-[#1B2028] hover:border-[#1B2028]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Airy Scrollable Content Area */}
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {topicOverlay && (
          <div className="rounded-xl bg-[#FFE8E0] px-3 py-2 text-xs text-[#1B2028]">
            <button
              type="button"
              onClick={() => setShowExamTip((v) => !v)}
              className="flex w-full items-center justify-between gap-2 text-left font-bold"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#F46B45]" />
                <span className="truncate">
                  {topicOverlay.courseName} · {topicOverlay.unit}
                </span>
              </span>
              {showExamTip ? (
                <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
              )}
            </button>
            {showExamTip && (
              <p className="mt-1.5 border-t border-[#1B2028]/10 pt-1.5 leading-relaxed opacity-90">
                <RichText text={topicOverlay.examTip} isDark={false} />
              </p>
            )}
          </div>
        )}

        {/* Collapsible Big Picture + All Key Takeaways */}
        <div
          className={`rounded-xl border px-3 py-2 text-xs ${
            isDark ? 'border-slate-800 bg-slate-950/60' : 'border-[#1B2028]/12 bg-[#FFFBF7]'
          }`}
        >
          <button
            type="button"
            onClick={() => setShowOverview((v) => !v)}
            className="flex w-full items-center justify-between gap-2 text-left font-bold"
          >
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-[#00A3B8]" />
              Big Picture &amp; Key Takeaways ({lesson.keyTakeaways.length})
            </span>
            {showOverview ? (
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 opacity-70" />
            )}
          </button>
          {showOverview && (
            <div className="mt-2 space-y-2 border-t border-[#1B2028]/10 pt-2 leading-relaxed">
              <p className="opacity-90">
                <strong className="text-[#F46B45]">Mental Model: </strong>
                <RichText text={lesson.mentalModel} isDark={isDark} />
              </p>
              <ul className="space-y-1.5">
                {lesson.keyTakeaways.map((kt, idx) => (
                  <li key={idx} className="flex items-start gap-2 opacity-90">
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00A3B8]/15 text-[10px] font-extrabold text-[#00A3B8]">
                      {idx + 1}
                    </span>
                    <span>
                      <RichText text={kt} isDark={isDark} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Exhaustive Chapter Syllabus Outline (Granular Topic + Subtopic Roadmap) */}
        <div
          className={`rounded-xl border px-3 py-2 text-xs ${
            isDark ? 'border-slate-800 bg-slate-950/60' : 'border-[#1B2028]/12 bg-[#FFFBF7]'
          }`}
        >
          <button
            type="button"
            onClick={() => setShowSyllabus((v) => !v)}
            className="flex w-full items-center justify-between gap-2 text-left font-bold"
          >
            <span className="inline-flex items-center gap-1.5">
              <NotebookPen className="h-3.5 w-3.5 text-[#F46B45]" />
              Exhaustive Syllabus Outline ({lesson.conceptSteps.length} Topics)
            </span>
            {showSyllabus ? (
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 opacity-70" />
            )}
          </button>
          {showSyllabus && (
            <div className="mt-2 space-y-1.5 border-t border-[#1B2028]/10 pt-2">
              {lesson.conceptSteps.map((s, idx) => {
                const isCurrent = tab === 'learn' && idx === conceptIdx;
                const isUnderstood = Boolean(understoodSteps[idx]);
                return (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => {
                      setTab('learn');
                      handleSelectConcept(idx);
                      setShowSyllabus(false);
                    }}
                    className={`w-full rounded-xl border px-3 py-2 text-left transition-colors ${
                      isCurrent
                        ? isDark
                          ? 'border-sky-400 bg-sky-950/50 text-sky-100'
                          : 'border-[#00A3B8] bg-[#E6F8FA] text-[#1B2028]'
                        : isDark
                          ? 'border-slate-800 bg-slate-900/70 hover:border-slate-600'
                          : 'border-[#1B2028]/10 bg-white hover:border-[#00A3B8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold">
                        {s.title}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] font-bold text-[#00A3B8]">
                        {isUnderstood ? '✓ Done' : isCurrent ? 'Current' : 'Open →'}
                      </span>
                    </div>
                    {s.subtopics && s.subtopics.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {s.subtopics.map((sub) => (
                          <span
                            key={sub}
                            className={`rounded-md px-1.5 py-0.5 text-[10px] font-medium ${
                              isDark
                                ? 'bg-slate-800 text-slate-300'
                                : 'bg-[#1B2028]/[0.05] text-[#1B2028]/80'
                            }`}
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* TAB 1: LEARN */}
        {tab === 'learn' && step && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#00A3B8]">
                  Concept {conceptIdx + 1} of {lesson.conceptSteps.length}
                </span>
                <button
                  type="button"
                  onClick={() => setQuickView((q) => !q)}
                  title="Switch between Full Detail (all subtopics) and Quick Summary"
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold transition-colors ${
                    quickView
                      ? 'border-[#00A3B8] bg-[#E6F8FA] text-[#007E90]'
                      : isDark
                        ? 'border-slate-700 bg-slate-950 text-slate-300'
                        : 'border-[#1B2028]/15 bg-[#FFFBF7] text-[#1B2028]/75 hover:border-[#00A3B8]'
                  }`}
                >
                  {quickView ? 'Quick Summary · Tap for Full' : 'Full Explanation'}
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                {lesson.conceptSteps.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    aria-label={`Go to concept ${i + 1}`}
                    onClick={() => handleSelectConcept(i)}
                    className={`h-2.5 rounded-full transition-all ${
                      i === conceptIdx
                        ? 'w-7 bg-[#00A3B8]'
                        : i < conceptIdx
                          ? 'w-2.5 bg-[#00A3B8]/45'
                          : 'w-2.5 bg-[#1B2028]/20'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div
              className={`rounded-2xl border p-4 sm:p-5 ${
                isDark
                  ? 'border-slate-800 bg-slate-950/70'
                  : 'border-[#1B2028]/12 bg-[#FFFBF7]'
              }`}
            >
              <h2 className="text-base font-extrabold">
                <RichText text={step.title} isDark={isDark} enableGlossary={false} />
              </h2>

              <ConceptDiagram
                chapterId={lesson.id}
                conceptIndex={conceptIdx}
                isDark={isDark}
              />

              {conceptIdx === 0 && (
                <InteractiveConceptLab chapterId={lesson.id} isDark={isDark} />
              )}

              <div
                className={`mt-3 rounded-xl p-3.5 text-xs leading-relaxed ${
                  isDark
                    ? 'bg-slate-900 text-amber-100'
                    : 'bg-[#FFE8E0] text-[#1B2028]'
                }`}
              >
                <div className="mb-1 inline-flex items-center gap-1.5 font-extrabold text-[#F46B45]">
                  <Lightbulb className="h-3.5 w-3.5" /> Real-Life Analogy
                </div>
                <p>
                  <RichText text={step.analogy} isDark={isDark} />
                </p>
              </div>

              {/* Clean Scannable Points (retaining 100% of concepts & subtopics) */}
              <div className="mt-3.5 space-y-2">
                {visiblePoints.map((point, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm leading-relaxed ${
                      idx === 0
                        ? isDark
                          ? 'bg-slate-900/90 text-slate-100'
                          : 'bg-white text-[#1B2028]'
                        : isDark
                          ? 'bg-slate-900/45 text-slate-200'
                          : 'bg-white/75 text-[#1B2028]/90'
                    }`}
                  >
                    <span
                      className={`mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                        idx === 0
                          ? 'bg-[#00A3B8] text-white'
                          : isDark
                            ? 'bg-slate-800 text-sky-300'
                            : 'bg-[#1B2028]/10 text-[#1B2028]/70'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <p className="min-w-0 flex-1">
                      <RichText text={point} isDark={isDark} />
                    </p>
                  </div>
                ))}

                {quickView && explanationPoints.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setQuickView(false)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#00A3B8] hover:underline"
                  >
                    Show {explanationPoints.length - 1} more detail{' '}
                    {explanationPoints.length - 1 === 1 ? 'point' : 'points'} &amp; subtopics ↓
                  </button>
                )}
              </div>

              {/* Interactive Line-by-Line Code Stepper synced with Symbol Breakdown */}
              <SnippetStepper
                snippet={step.snippet}
                isDark={isDark}
                symbolBreakdown={step.symbolBreakdown}
                selectedSymbol={selectedSymbol}
                onSelectSymbol={setSelectedSymbol}
              />

              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider opacity-60">
                  <span>Every Piece Explained</span>
                  <span>Tap a piece to highlight in code ↑</span>
                </div>
                {step.symbolBreakdown.map((item) => {
                  const activeSym = selectedSymbol === item.symbol;
                  return (
                    <div
                      key={item.symbol}
                      onClick={() =>
                        setSelectedSymbol(activeSym ? null : item.symbol)
                      }
                      className={`flex cursor-pointer flex-col gap-0.5 rounded-xl border px-3 py-2 text-xs transition-colors sm:flex-row sm:items-baseline sm:gap-3 ${
                        activeSym
                          ? isDark
                            ? 'border-sky-400 bg-sky-950/50'
                            : 'border-[#00A3B8] bg-[#E6F8FA]'
                          : isDark
                            ? 'border-slate-800 bg-slate-900 hover:border-slate-700'
                            : 'border-transparent bg-white hover:border-[#00A3B8]/40'
                      }`}
                    >
                      <code className="shrink-0 font-mono font-bold text-[#00A3B8]">
                        {item.symbol.replace(/`/g, '')}
                      </code>
                      <span className="leading-relaxed opacity-90">
                        <RichText text={item.meaning} isDark={isDark} />
                      </span>
                    </div>
                  );
                })}
              </div>

              {step.examples && step.examples.length > 0 && (
                <div className="mt-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider opacity-65">
                    <span>Diverse Concrete Examples ({step.examples.length})</span>
                    <span>Normal · Edge · Real Scenario</span>
                  </div>
                  {step.examples.map((ex, idx) => (
                    <div
                      key={ex.label}
                      className={`rounded-xl border p-3 text-xs ${
                        isDark
                          ? 'border-slate-800 bg-slate-900/80 text-slate-200'
                          : 'border-[#1B2028]/12 bg-white text-[#1B2028]'
                      }`}
                    >
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="font-extrabold text-[#F46B45]">
                          {idx + 1}. {ex.label}
                        </span>
                        <span className="rounded-md bg-[#00A3B8]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-[#00A3B8]">
                          Output: {ex.expectedOutput}
                        </span>
                      </div>
                      <pre
                        className={`overflow-x-auto rounded-lg px-2.5 py-2 font-mono text-[11px] leading-relaxed ${
                          isDark ? 'bg-slate-950 text-sky-200' : 'bg-[#FFFBF7] text-[#1B2028]'
                        }`}
                      >
                        {ex.code}
                      </pre>
                      <p className="mt-1.5 leading-relaxed opacity-85">
                        <strong className="text-[#00A3B8]">Why &amp; How: </strong>
                        <RichText text={ex.whyItWorks} isDark={isDark} enableGlossary={false} />
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div
                className={`mt-3.5 flex items-start gap-2 rounded-xl p-3 text-xs font-semibold leading-relaxed ${
                  isDark
                    ? 'bg-sky-950/50 text-sky-200'
                    : 'bg-[#E6F8FA] text-[#1B2028]'
                }`}
              >
                <BookmarkCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00A3B8]" />
                <span>
                  Remember Forever: <RichText text={step.rememberHook} isDark={isDark} />
                </span>
              </div>

              {mythCheck && conceptIdx === lesson.conceptSteps.length - 1 && (
                <div
                  className={`mt-3 rounded-xl border p-3 text-xs ${
                    isDark
                      ? 'border-slate-800 bg-slate-900'
                      : 'border-[#1B2028]/15 bg-[#FFF3EE]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-extrabold text-[#F46B45]">
                      10s True or Myth? {mythAnswered ? '✓' : '+10 XP'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setMythChoice(true);
                          onMythResult(mythCheck.isTrue === true);
                        }}
                        className={`rounded-lg border px-2.5 py-0.5 font-bold ${
                          mythChoice === true
                            ? mythCheck.isTrue
                              ? 'border-[#00A3B8] bg-[#E6F8FA] text-[#007E90]'
                              : 'border-red-500 bg-red-500/15 text-red-600'
                            : 'border-[#1B2028]/20 bg-white text-[#1B2028]'
                        }`}
                      >
                        True
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMythChoice(false);
                          onMythResult(mythCheck.isTrue === false);
                        }}
                        className={`rounded-lg border px-2.5 py-0.5 font-bold ${
                          mythChoice === false
                            ? !mythCheck.isTrue
                              ? 'border-[#00A3B8] bg-[#E6F8FA] text-[#007E90]'
                              : 'border-red-500 bg-red-500/15 text-red-600'
                            : 'border-[#1B2028]/20 bg-white text-[#1B2028]'
                        }`}
                      >
                        Myth
                      </button>
                    </div>
                  </div>
                  <p className="mt-1.5 font-bold leading-relaxed">
                    <RichText text={mythCheck.claim} isDark={isDark} />
                  </p>
                  {(mythChoice !== null || mythAnswered) && (
                    <p className="mt-1.5 font-semibold text-[#00A3B8]">
                      <RichText text={mythCheck.why} isDark={isDark} enableGlossary={false} />
                    </p>
                  )}
                </div>
              )}

              {/* Paced Check for Understanding Gate */}
              <div
                className={`mt-3.5 rounded-xl border-2 p-3 text-xs ${
                  isDark
                    ? 'border-slate-700 bg-slate-900/90 text-slate-100'
                    : 'border-[#1B2028]/15 bg-[#FFFBF7] text-[#1B2028]'
                }`}
              >
                <div className="font-extrabold text-[#00A3B8]">
                  Check for Understanding · Topic {conceptIdx + 1} of {lesson.conceptSteps.length}
                </div>
                <p className="mt-1 leading-relaxed opacity-90">
                  <RichText
                    text={
                      step.checkQuestion ??
                      'Do you need any clarification on this topic, or are you ready to move to the next one?'
                    }
                    isDark={isDark}
                    enableGlossary={false}
                  />
                </p>
                {needClarify && (
                  <div
                    className={`mt-2 rounded-lg border px-3 py-2 text-[11px] leading-relaxed ${
                      isDark
                        ? 'border-amber-700/40 bg-amber-950/30 text-amber-100'
                        : 'border-[#F46B45]/30 bg-[#FFF3EE] text-[#1B2028]'
                    }`}
                  >
                    <strong className="text-[#F46B45]">Quick Simplification: </strong>
                    <RichText text={step.rememberHook} isDark={isDark} enableGlossary={false} />
                    <span className="mt-1 block opacity-80">
                      Tip: Tap the interactive lines in the code stepper above, try the 3 concrete examples inside the Playground, or ask the AI Tutor in the bottom-right editor!
                    </span>
                  </div>
                )}
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={conceptIdx === 0}
                    onClick={() => handleSelectConcept(Math.max(0, conceptIdx - 1))}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#1B2028]/20 px-3 py-1.5 text-xs font-bold disabled:opacity-35 hover:border-[#1B2028]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" /> Previous
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setNeedClarify((v) => !v)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                        needClarify
                          ? 'border-[#F46B45] bg-[#FFE8E0] text-[#1B2028]'
                          : isDark
                            ? 'border-slate-700 bg-slate-950 text-slate-300'
                            : 'border-[#1B2028]/20 bg-white text-[#1B2028]'
                      }`}
                    >
                      {needClarify ? 'Hide Clarification' : 'Need Clarification?'}
                    </button>

                    {conceptIdx < lesson.conceptSteps.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setUnderstoodSteps((prev) => ({ ...prev, [conceptIdx]: true }));
                          handleSelectConcept(conceptIdx + 1);
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] px-3.5 py-1.5 text-xs font-bold text-white"
                      >
                        I Understand · Next Topic <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setUnderstoodSteps((prev) => ({ ...prev, [conceptIdx]: true }));
                          onConceptViewed();
                          setTab('memory');
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028] bg-[#F46B45] px-3.5 py-1.5 text-xs font-bold text-white"
                      >
                        All Topics Clear · Memory Trace →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Optional Sections */}
            <div className="space-y-1.5 border-t border-[#1B2028]/10 pt-3">
              <button
                type="button"
                onClick={() => setShowRecall((v) => !v)}
                className="flex w-full items-center justify-between py-1.5 text-xs font-bold opacity-85 hover:opacity-100"
              >
                <span>Quick Recall Check ({lesson.memoryHooks.length} memory cards)</span>
                {showRecall ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
              {showRecall && (
                <div className="space-y-2 pb-2">
                  {lesson.memoryHooks.map((hook, idx) => {
                    const open = Boolean(revealedHooks[idx]);
                    return (
                      <button
                        key={hook.question}
                        type="button"
                        onClick={() =>
                          setRevealedHooks((prev) => ({ ...prev, [idx]: !open }))
                        }
                        className={`block w-full rounded-xl border p-3 text-left text-xs transition-colors ${
                          isDark
                            ? 'border-slate-800 bg-slate-950'
                            : 'border-[#1B2028]/12 bg-[#FFFBF7]'
                        }`}
                      >
                        <div className="font-bold">
                          <RichText text={hook.question} isDark={isDark} enableGlossary={false} />
                        </div>
                        <div className="mt-1.5 font-medium text-[#00A3B8]">
                          {open ? (
                            <RichText text={hook.answer} isDark={isDark} enableGlossary={false} />
                          ) : (
                            'Tap to reveal answer'
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowPredict((v) => !v)}
                className="flex w-full items-center justify-between py-1.5 text-xs font-bold opacity-85 hover:opacity-100"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-[#F46B45]" />
                  Break It First: Predict Before Running
                  {predictAnswered ? ' ✓' : ''}
                </span>
                {showPredict ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
              {showPredict && (
                <div className="space-y-2.5 pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs opacity-80">
                      <RichText text={lesson.predictBeforeRun.prompt} isDark={isDark} />
                    </p>
                    <button
                      type="button"
                      onClick={() => onLoadBrokenIntoIde(lesson.predictBeforeRun.brokenCode)}
                      className="shrink-0 text-xs font-bold text-[#00A3B8] hover:underline"
                    >
                      Open in IDE →
                    </button>
                  </div>

                  <pre
                    className={`overflow-x-auto rounded-xl p-3 font-mono text-xs ${
                      isDark ? 'bg-slate-950 text-slate-200' : 'bg-[#FFFBF7] text-[#1B2028]'
                    }`}
                  >
                    {lesson.predictBeforeRun.brokenCode}
                  </pre>

                  <div className="space-y-1.5">
                    {lesson.predictBeforeRun.options.map((opt, idx) => {
                      const isPicked = selectedPredict === idx;
                      const isRight = idx === lesson.predictBeforeRun.correctIndex;
                      let style = isDark
                        ? 'border-slate-800 bg-slate-950 hover:border-sky-500'
                        : 'border-[#1B2028]/15 bg-[#FFFBF7] hover:border-[#00A3B8]';
                      if ((selectedPredict !== null || predictAnswered) && isRight) {
                        style = isDark
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                          : 'border-[#00A3B8] bg-[#E6F8FA] text-[#1B2028] font-semibold';
                      } else if (isPicked && !isRight) {
                        style = 'border-red-500 bg-red-500/10 text-red-600';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handlePickPredict(idx)}
                          className={`block w-full rounded-xl border px-3 py-2 text-left text-xs transition-colors ${style}`}
                        >
                          <RichText text={opt} isDark={isDark} enableGlossary={false} />
                        </button>
                      );
                    })}
                  </div>

                  {(selectedPredict !== null || predictAnswered) && (
                    <p className="rounded-xl bg-[#E6F8FA] p-3 text-xs font-medium text-[#1B2028]">
                      <RichText text={lesson.predictBeforeRun.explanation} isDark={false} />
                    </p>
                  )}
                </div>
              )}

              {interviewQAs.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowInterviewQa((v) => !v)}
                    className="flex w-full items-center justify-between py-1.5 text-xs font-bold opacity-85 hover:opacity-100"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-[#00A3B8]" />
                      Interview &amp; Placement Q&amp;A ({interviewQAs.length} real questions + answers)
                    </span>
                    {showInterviewQa ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>

                  {showInterviewQa && (
                    <div className="space-y-2.5 pb-2">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[11px] opacity-70">
                          Tap any question card to practice first, or show all answers
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const allOpen = interviewQAs.every((_, idx) => Boolean(revealedQa[idx]));
                            const next: Record<number, boolean> = {};
                            interviewQAs.forEach((_, idx) => {
                              next[idx] = !allOpen;
                            });
                            setRevealedQa(next);
                          }}
                          className="text-[11px] font-bold text-[#00A3B8] hover:underline"
                        >
                          {interviewQAs.every((_, idx) => Boolean(revealedQa[idx]))
                            ? 'Hide All Answers'
                            : 'Show All Answers'}
                        </button>
                      </div>

                      {interviewQAs.map((qa, idx) => {
                        const open = Boolean(revealedQa[idx]);
                        const badgeClass =
                          qa.tag === 'Placement OA'
                            ? 'bg-[#E6F8FA] text-[#007E90]'
                            : qa.tag === 'Coding Twist'
                              ? 'bg-[#FFE8E0] text-[#D94E28]'
                              : 'bg-[#1B2028]/10 text-[#1B2028]';

                        return (
                          <div
                            key={`${lesson.id}-iq-${idx}`}
                            className={`rounded-xl border p-3 text-xs ${
                              isDark
                                ? 'border-slate-800 bg-slate-950 text-slate-100'
                                : 'border-[#1B2028]/12 bg-[#FFFBF7] text-[#1B2028]'
                            }`}
                          >
                            <div className="mb-1.5 flex items-center justify-between gap-2">
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                                  isDark && qa.tag === 'Tech Interview'
                                    ? 'bg-slate-800 text-slate-200'
                                    : badgeClass
                                }`}
                              >
                                {qa.tag}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedQa((prev) => ({ ...prev, [idx]: !open }))
                                }
                                className="text-[11px] font-bold text-[#00A3B8] hover:underline"
                              >
                                {open ? 'Hide Answer' : 'Reveal Answer →'}
                              </button>
                            </div>

                            <p className="font-bold leading-relaxed">
                              <RichText text={qa.question} isDark={isDark} />
                            </p>

                            {open && (
                              <div
                                className={`mt-2 rounded-lg p-2.5 leading-relaxed ${
                                  isDark
                                    ? 'bg-slate-900 text-sky-100'
                                    : 'bg-white text-[#1B2028]'
                                }`}
                              >
                                <strong className="text-[#00A3B8]">Answer: </strong>
                                <RichText text={qa.answer} isDark={isDark} />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}

              <button
                type="button"
                onClick={() => setShowNotes((v) => !v)}
                className="flex w-full items-center justify-between py-1.5 text-xs font-bold opacity-85 hover:opacity-100"
              >
                <span>Extra Notes: OA Traps & Under the Hood</span>
                {showNotes ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
              {showNotes && (
                <div
                  className={`space-y-2 rounded-xl p-3 text-xs ${
                    isDark ? 'bg-slate-950 text-slate-200' : 'bg-[#FFFBF7] text-[#1B2028]'
                  }`}
                >
                  <div className="font-bold text-[#00A3B8]">OA &amp; Interviews</div>
                  <ul className="space-y-1.5 opacity-90">
                    {lesson.drawers.oaPatterns.map((i) => (
                      <li key={i}>
                        • <RichText text={i} isDark={isDark} />
                      </li>
                    ))}
                  </ul>
                  <div className="pt-1 font-bold text-[#F46B45]">Under the Hood</div>
                  <ul className="space-y-1.5 opacity-90">
                    {lesson.drawers.underTheHood.map((i) => (
                      <li key={i}>
                        • <RichText text={i} isDark={isDark} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Personal Chapter Scratchpad Notes */}
              <button
                type="button"
                onClick={() => setShowScratchpad((v) => !v)}
                className="flex w-full items-center justify-between py-1.5 text-xs font-bold opacity-85 hover:opacity-100"
              >
                <span className="inline-flex items-center gap-1.5">
                  <NotebookPen className="h-3.5 w-3.5 text-[#00A3B8]" />
                  My Chapter Notes {noteText.trim() ? '· Saved' : ''}
                </span>
                {showScratchpad ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
              {showScratchpad && (
                <textarea
                  rows={3}
                  value={noteText}
                  onChange={(e) => onSaveNote(e.target.value)}
                  placeholder="Write your own exam reminders, prof tips, or formulas here (auto-saved locally)..."
                  className={`w-full rounded-xl border p-2.5 text-xs focus:border-[#00A3B8] focus:outline-none ${
                    isDark
                      ? 'border-slate-800 bg-slate-950 text-slate-100'
                      : 'border-[#1B2028]/15 bg-[#FFFBF7] text-[#1B2028]'
                  }`}
                />
              )}

              <button
                type="button"
                onClick={() => onJumpNextAction(nextAction)}
                className="mt-2 flex w-full items-center justify-between rounded-xl px-2 py-1.5 text-left text-[11px] font-bold opacity-75 hover:bg-[#E6F8FA] hover:opacity-100"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-[#00A3B8]" />
                  Next Suggested: {nextAction.label}
                </span>
                <span className="text-[#00A3B8]">Jump →</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: MEMORY */}
        {tab === 'memory' && (
          <div className="space-y-3">
            <MemoryVisualizer
              key={lesson.id}
              steps={lesson.visualizerSteps}
              isDark={isDark}
              language={lesson.language ?? 'cpp'}
              userFiles={userFiles}
              defaultStdin={lesson.challenge.testCases[0]?.stdin ?? ''}
              dryRunSolved={dryRunSolved}
              onDryRunResult={onDryRunResult}
            />
            {showAlgoBanner && (
              <button
                type="button"
                onClick={() => onOpenArena('algo')}
                className="flex w-full items-center justify-between rounded-xl border-2 border-[#1B2028] bg-[#E6F8FA] px-3.5 py-2.5 text-xs font-extrabold text-[#1B2028]"
              >
                <span>Open Interactive Sorting & Search Sandbox</span>
                <span className="text-[#00A3B8]">Launch →</span>
              </button>
            )}
          </div>
        )}

        {/* TAB 3: PRACTICE */}
        {tab === 'practice' && (
          <div className="space-y-4">
            {/* 3-Pass Fading Mastery Ladder */}
            <div
              className={`rounded-xl border px-3 py-2 text-[11px] ${
                isDark ? 'border-slate-800 bg-slate-950/70' : 'border-[#1B2028]/12 bg-[#FFFBF7]'
              }`}
            >
              <div className="flex items-center justify-between font-extrabold">
                <span className="inline-flex items-center gap-1">
                  <Crown className={`h-3.5 w-3.5 ${hasCrown ? 'text-amber-500' : 'opacity-45'}`} />
                  3-Pass Mastery Ladder
                </span>
                <span className="text-[#00A3B8]">
                  {hasCrown ? 'Mastery Crown Unlocked!' : 'Complete all 3 → Crown'}
                </span>
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5 font-bold">
                <span
                  className={`rounded-lg px-2 py-1 text-center ${
                    ladder.pass1Guided
                      ? 'bg-[#E6F8FA] text-[#007E90]'
                      : 'bg-black/5 opacity-60'
                  }`}
                >
                  1. Guided/Predict {ladder.pass1Guided ? '✓' : ''}
                </span>
                <span
                  className={`rounded-lg px-2 py-1 text-center ${
                    ladder.pass2Shuffled
                      ? 'bg-[#E6F8FA] text-[#007E90]'
                      : 'bg-black/5 opacity-60'
                  }`}
                >
                  2. Parsons {ladder.pass2Shuffled ? '✓' : ''}
                </span>
                <span
                  className={`rounded-lg px-2 py-1 text-center ${
                    ladder.pass3Blank
                      ? 'bg-amber-200 text-[#1B2028]'
                      : 'bg-black/5 opacity-60'
                  }`}
                >
                  3. Blank IDE {ladder.pass3Blank ? '✓' : ''}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'parsons', label: `Parsons${parsonsSolved ? ' ✓' : ''}` },
                  { id: 'audit', label: `Bug Hunt${auditSolved ? ' ✓' : ''}` },
                  { id: 'blurting', label: `Brain Dump${brainDumpDone ? ' ✓' : ''}` },
                  { id: 'explain', label: `Explain It${feynmanChecked ? ' ✓' : ''}` },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDrillTab(d.id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                    drillTab === d.id
                      ? 'bg-[#1B2028] text-white'
                      : isDark
                        ? 'bg-slate-800 text-slate-300'
                        : 'bg-[#FFF3EE] text-[#1B2028]'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            {drillTab === 'parsons' && (
              <ParsonsDrill
                key={`parsons-${lesson.id}`}
                exercise={lesson.parsons}
                solved={parsonsSolved}
                onSolved={onParsonsSolved}
                isDark={isDark}
                language={lesson.language ?? 'cpp'}
              />
            )}

            {drillTab === 'audit' && (
              <AuditAiDrill
                key={`audit-${lesson.id}`}
                exercise={lesson.auditAi}
                solved={auditSolved}
                onResult={onAuditResult}
                isDark={isDark}
              />
            )}

            {drillTab === 'blurting' && (
              <BrainDumpDrill
                key={`blurting-${lesson.id}`}
                keyTakeaways={lesson.keyTakeaways}
                solved={brainDumpDone}
                onComplete={onBrainDumpDone}
                isDark={isDark}
              />
            )}

            {drillTab === 'explain' && (
              <FeynmanGate
                key={`feynman-${lesson.id}`}
                chapterTitle={lesson.title}
                feynman={lesson.feynman}
                checked={feynmanChecked}
                onMarkChecked={onFeynmanChecked}
                currentCode={currentCode}
                compilerOutput={compilerOutput}
                isDark={isDark}
              />
            )}

            <button
              type="button"
              onClick={onCompleteChapter}
              className={`w-full rounded-xl border-2 border-[#1B2028] px-4 py-2.5 text-xs font-extrabold text-white transition-opacity hover:opacity-95 ${
                chapterCompleted ? 'bg-[#00A3B8]' : 'bg-[#F46B45]'
              }`}
            >
              {chapterCompleted
                ? 'Chapter Completed · Schedule FSRS Refresh'
                : 'Mark Chapter Complete'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
