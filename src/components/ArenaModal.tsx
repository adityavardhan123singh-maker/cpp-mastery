import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Layers,
  Play,
  Printer,
  RotateCcw,
  Target,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { PHASE1_LESSONS } from '../data/lessons';
import { EXAM_PROFILES } from '../data/examProfiles';
import type { MistakeItem, UserProgress } from '../types/curriculum';
import { playMicroWinSound, playVictorySound } from '../engine/dopamineAudio';
import { RichText } from './RichText';

export type ArenaTab = 'blitz' | 'flashcards' | 'mock' | 'algo' | 'vault';

interface ArenaModalProps {
  open: boolean;
  initialTab?: ArenaTab;
  onClose: () => void;
  progress: UserProgress;
  onRecordFlashcard: (cardId: string, known: boolean) => void;
  onBlitzAnswer: (correct: boolean) => void;
  onFinishBlitzRun: (score: number) => void;
  onMockComplete?: (pctScore: number) => void;
  onSelectChapter: (chapterId: string) => void;
  onClearMistake: (id: string) => void;
}

const SUBJECT_FILTERS = [
  { id: 'ALL', label: 'All Subjects' },
  { id: '21CSS101J', label: 'PPS (21CSS101J)' },
  { id: '21CSC101T', label: 'OODP (21CSC101T)' },
  { id: '21CSC201J', label: 'DSA (21CSC201J)' },
  { id: '21CSC203P', label: 'APP Python (21CSC203P)' },
  { id: '21CSC204J', label: 'DAA (21CSC204J)' },
  { id: '21CSC202J', label: 'OS Lab (21CSC202J)' },
  { id: 'Python Core', label: 'Core Python' },
];

interface SortStep {
  arr: number[];
  compare: [number, number] | null;
  sortedFrom: number;
  note: string;
}

function buildBubbleSteps(initial: number[]): SortStep[] {
  const a = [...initial];
  const steps: SortStep[] = [
    { arr: [...a], compare: null, sortedFrom: a.length, note: 'Initial array' },
  ];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      const swap = a[j] > a[j + 1];
      steps.push({
        arr: [...a],
        compare: [j, j + 1],
        sortedFrom: a.length - i,
        note: `Compare ${a[j]} and ${a[j + 1]} -> ${swap ? 'Swap!' : 'Keep'}`,
      });
      if (swap) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({
          arr: [...a],
          compare: [j, j + 1],
          sortedFrom: a.length - i,
          note: `Swapped -> [${a.join(', ')}]`,
        });
      }
    }
  }
  steps.push({ arr: [...a], compare: null, sortedFrom: 0, note: 'Array Sorted!' });
  return steps;
}

function buildBinarySearchSteps(
  initial: number[],
  target: number
): Array<{ arr: number[]; l: number; m: number; r: number; note: string }> {
  const arr = [...initial].sort((x, y) => x - y);
  const steps: Array<{ arr: number[]; l: number; m: number; r: number; note: string }> = [];
  let l = 0;
  let r = arr.length - 1;
  while (l <= r) {
    const m = Math.floor((l + r) / 2);
    if (arr[m] === target) {
      steps.push({ arr, l, m, r, note: `Found ${target} at index ${m}!` });
      return steps;
    }
    if (arr[m] < target) {
      steps.push({ arr, l, m, r, note: `${arr[m]} < ${target} -> search right [${m + 1}..${r}]` });
      l = m + 1;
    } else {
      steps.push({ arr, l, m, r, note: `${arr[m]} > ${target} -> search left [${l}..${m - 1}]` });
      r = m - 1;
    }
  }
  steps.push({ arr, l, m: -1, r, note: `${target} not found in sorted array.` });
  return steps;
}

export function ArenaModal({
  open,
  initialTab = 'flashcards',
  onClose,
  progress,
  onRecordFlashcard,
  onBlitzAnswer,
  onFinishBlitzRun,
  onMockComplete,
  onSelectChapter,
  onClearMistake,
}: ArenaModalProps) {
  const [tab, setTab] = useState<ArenaTab>(initialTab);
  const [subject, setSubject] = useState('ALL');

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Blitz 60s Arcade state
  const [blitzActive, setBlitzActive] = useState(false);
  const [blitzSecs, setBlitzSecs] = useState(60);
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzStreak, setBlitzStreak] = useState(0);
  const [blitzFeedback, setBlitzFeedback] = useState<string | null>(null);

  // Mock Exam Sprint (10-min Timed Paper)
  const [mockStarted, setMockStarted] = useState(false);
  const [mockDone, setMockDone] = useState(false);
  const [mockSecs, setMockSecs] = useState(600);
  const [mockQIdx, setMockQIdx] = useState(0);
  const [mockAnswers, setMockAnswers] = useState<Record<number, number>>({});

  // Algo Sandbox state
  const [algoInput, setAlgoInput] = useState('7, 2, 9, 1, 5, 3');
  const [algoKind, setAlgoKind] = useState<'bubble' | 'bsearch'>('bubble');
  const [searchTarget, setSearchTarget] = useState('5');
  const [algoStep, setAlgoStep] = useState(0);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    if (!open || !mockStarted || mockDone) return;
    if (mockSecs <= 0) {
      setMockDone(true);
      setMockStarted(false);
      return;
    }
    const id = window.setInterval(() => setMockSecs((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [open, mockStarted, mockDone, mockSecs]);

  useEffect(() => {
    if (!open || !blitzActive) return;
    if (blitzSecs <= 0) {
      setBlitzActive(false);
      playVictorySound(progress.soundEnabled);
      onFinishBlitzRun(blitzScore);
      return;
    }
    const id = window.setInterval(() => {
      setBlitzSecs((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [open, blitzActive, blitzSecs, blitzScore, onFinishBlitzRun, progress.soundEnabled]);

  const srmMap = EXAM_PROFILES[0]?.chapterMappings ?? {};

  const filteredLessons = useMemo(() => {
    if (subject === 'ALL') return PHASE1_LESSONS;
    return PHASE1_LESSONS.filter((l) =>
      (srmMap[l.id]?.courseCode ?? '').includes(subject)
    );
  }, [subject, srmMap]);

  const flashcards = useMemo(() => {
    const cards: Array<{
      id: string;
      chapterId: string;
      chapterLabel: string;
      q: string;
      a: string;
      isPriorityWeak?: boolean;
    }> = [];
    const weakChapterIds = new Set(progress.mistakeVault.map((m) => m.chapterId));
    const ordered = [
      ...filteredLessons.filter((l) => weakChapterIds.has(l.id)),
      ...filteredLessons.filter((l) => !weakChapterIds.has(l.id)),
    ];
    for (const l of ordered) {
      const isWeak = weakChapterIds.has(l.id);
      l.memoryHooks.forEach((h, i) => {
        cards.push({
          id: `${l.id}:hook:${i}`,
          chapterId: l.id,
          chapterLabel: `Ch ${l.chapterNumber} · ${l.title}${isWeak ? ' (Weak Spot Focus)' : ''}`,
          q: h.question,
          a: h.answer,
          isPriorityWeak: isWeak,
        });
      });
    }
    return cards;
  }, [filteredLessons, progress.mistakeVault]);

  const mockPool = useMemo(() => {
    const step = Math.max(1, Math.floor(filteredLessons.length / 8));
    const picked: typeof filteredLessons = [];
    for (let i = 0; i < filteredLessons.length && picked.length < 8; i += step) {
      picked.push(filteredLessons[i]);
    }
    let j = 0;
    while (picked.length < Math.min(8, filteredLessons.length) && j < filteredLessons.length) {
      if (!picked.includes(filteredLessons[j])) picked.push(filteredLessons[j]);
      j++;
    }
    return picked;
  }, [filteredLessons]);

  const parsedNums = useMemo(() => {
    const arr = algoInput
      .split(/[\s,]+/)
      .map((s) => Number.parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n))
      .slice(0, 10);
    return arr.length >= 2 ? arr : [7, 2, 9, 1, 5, 3];
  }, [algoInput]);

  const bubbleSteps = useMemo(() => buildBubbleSteps(parsedNums), [parsedNums]);
  const bsearchSteps = useMemo(
    () => buildBinarySearchSteps(parsedNums, Number.parseInt(searchTarget, 10) || 5),
    [parsedNums, searchTarget]
  );

  if (!open) return null;
  const isDark = progress.theme === 'dark';

  const activeCard = flashcards[cardIdx % Math.max(1, flashcards.length)];

  const blitzQuestions = PHASE1_LESSONS;
  const blitzLesson = blitzQuestions[blitzIdx % blitzQuestions.length];

  const startBlitz = () => {
    setBlitzScore(0);
    setBlitzStreak(0);
    setBlitzSecs(60);
    setBlitzFeedback(null);
    setBlitzIdx((prev) => (prev + 3) % blitzQuestions.length);
    setBlitzActive(true);
  };

  const answerBlitz = (optIdx: number) => {
    if (!blitzActive) return;
    const ok = optIdx === blitzLesson.predictBeforeRun.correctIndex;
    onBlitzAnswer(ok);
    if (ok) {
      const nextStreak = blitzStreak + 1;
      const pts = nextStreak >= 3 ? 20 : 10;
      setBlitzStreak(nextStreak);
      setBlitzScore((s) => s + pts);
      setBlitzFeedback(`+${pts} pts! (${nextStreak}x streak)`);
      playMicroWinSound(progress.soundEnabled);
    } else {
      setBlitzStreak(0);
      setBlitzFeedback(
        `Oops — ${blitzLesson.predictBeforeRun.options[blitzLesson.predictBeforeRun.correctIndex]}`
      );
    }
    setBlitzIdx((i) => (i + 7) % blitzQuestions.length);
  };

  const downloadExamSheet = () => {
    const title =
      SUBJECT_FILTERS.find((f) => f.id === subject)?.label ?? 'All Chapters';
    const html = `<!doctype html>
<html><head><meta charset="utf-8"><title>SRM Revision Sheet - ${title}</title>
<style>body{font-family:system-ui,sans-serif;max-width:860px;margin:24px auto;padding:0 16px;color:#1b2028}
h1{border-bottom:2px solid #1b2028;padding-bottom:8px} .card{border:1px solid #ccc;border-radius:10px;padding:12px 16px;margin-bottom:12px;page-break-inside:avoid}
.meta{color:#00A3B8;font-weight:700;font-size:12px} ul{margin:6px 0 0 18px}
@media print{.no-print{display:none}}</style></head><body>
<button class="no-print" onclick="window.print()" style="padding:8px 14px;background:#F46B45;color:#fff;border:0;border-radius:8px;font-weight:700;cursor:pointer">Print / Save PDF</button>
<h1>${title} · 1-Page Exam Cheatsheet</h1>
${filteredLessons
  .map((l) => {
    const srm = srmMap[l.id];
    return `<div class="card"><div class="meta">Ch ${l.chapterNumber} · ${srm ? `${srm.courseCode} (${srm.unit})` : ''}</div>
<h3>${l.title}</h3>
<p><strong>Exam Tip:</strong> ${srm?.examTip ?? l.mentalModel}</p>
<ul>${l.keyTakeaways.map((k) => `<li>${k}</li>`).join('')}</ul>
${l.drawers.oaPatterns.length ? `<p><strong>Traps:</strong> ${l.drawers.oaPatterns.join(' | ')}</p>` : ''}
</div>`;
  })
  .join('')}
</body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `exam-sheet-${subject.toLowerCase().replace(/\s+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeSortStep = bubbleSteps[Math.min(algoStep, bubbleSteps.length - 1)];
  const activeSearchStep = bsearchSteps[Math.min(algoStep, bsearchSteps.length - 1)];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        className={`ink-card flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl ${
          isDark ? 'bg-slate-950 text-slate-100' : 'bg-[#FFFBF7] text-[#1B2028]'
        }`}
      >
        {/* Modal Header */}
        <div
          className={`flex items-center justify-between border-b-2 px-5 py-3.5 ${
            isDark ? 'border-slate-800 bg-slate-900' : 'border-[#1B2028] bg-[#FFD5C8]'
          }`}
        >
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#F46B45]" />
            <div>
              <h2 className="text-base font-extrabold">Study Arena & Cram Hub</h2>
              <p className="text-xs opacity-75">
                Flashcards, 60s Blitz Quiz, Interactive Algorithm Sandbox & Mistake Vault
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 hover:bg-black/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 5 Arena Tabs */}
        <div className="grid grid-cols-3 gap-1.5 border-b border-[#1B2028]/15 px-5 py-3 sm:grid-cols-5 sm:gap-2">
          {(
            [
              { id: 'flashcards', label: 'Cram Cards', icon: Layers },
              { id: 'blitz', label: '60s Blitz', icon: Zap },
              { id: 'mock', label: 'Mock Exam', icon: ClipboardCheck },
              { id: 'algo', label: 'Algo Lab', icon: Play },
              { id: 'vault', label: `Vault (${progress.mistakeVault.length})`, icon: Target },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-2 px-2.5 py-2 text-xs font-extrabold transition-colors ${
                  active
                    ? 'border-[#1B2028] bg-[#00A3B8] text-white'
                    : isDark
                      ? 'border-slate-800 bg-slate-900 text-slate-300'
                      : 'border-[#1B2028]/15 bg-white text-[#1B2028]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* TAB 1: FLASHCARD CRAM DECK */}
          {tab === 'flashcards' && activeCard && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <select
                  aria-label="Filter Flashcards by Subject"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    setCardIdx(0);
                    setCardFlipped(false);
                  }}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                    isDark ? 'border-slate-700 bg-slate-900' : 'border-[#1B2028]/20 bg-white'
                  }`}
                >
                  {SUBJECT_FILTERS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label}
                    </option>
                  ))}
                </select>
                <span className="font-mono text-xs font-bold opacity-70">
                  Card {(cardIdx % flashcards.length) + 1} / {flashcards.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setCardFlipped((f) => !f)}
                className={`ink-card-sm flex min-h-[200px] w-full flex-col justify-between rounded-2xl p-6 text-left transition-colors ${
                  isDark ? 'bg-slate-900' : 'bg-white'
                }`}
              >
                <span className="font-mono text-[11px] font-bold text-[#00A3B8]">
                  {activeCard.chapterLabel}
                </span>
                <div className="my-4 text-base font-extrabold leading-relaxed">
                  <RichText
                    text={cardFlipped ? activeCard.a : activeCard.q}
                    isDark={isDark}
                    enableGlossary={false}
                  />
                </div>
                <span className="text-xs font-semibold opacity-60">
                  {cardFlipped ? 'Answer shown — rate recall below' : 'Tap card to flip answer →'}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onRecordFlashcard(activeCard.id, false);
                    setCardFlipped(false);
                    setCardIdx((i) => i + 1);
                  }}
                  className="rounded-xl border-2 border-[#1B2028] bg-[#FFE8E0] py-2.5 text-xs font-extrabold text-[#1B2028] hover:opacity-90"
                >
                  Review Again
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRecordFlashcard(activeCard.id, true);
                    playMicroWinSound(progress.soundEnabled);
                    setCardFlipped(false);
                    setCardIdx((i) => i + 1);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] py-2.5 text-xs font-extrabold text-white hover:opacity-95"
                >
                  <CheckCircle2 className="h-4 w-4" /> Locked In (+10 XP)
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: 60-SECOND BLITZ ARENA */}
          {tab === 'blitz' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFE8E0] px-4 py-2.5 text-xs font-extrabold text-[#1B2028]">
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="h-4 w-4 text-[#F46B45]" />
                  Time: {blitzSecs}s · Score: {blitzScore}
                </span>
                <span>Best High Score: {progress.blitzHighScore}</span>
              </div>

              {!blitzActive ? (
                <div className="rounded-2xl border p-6 text-center">
                  <h3 className="text-base font-extrabold">
                    {blitzSecs === 0
                      ? `Round Complete! Final Score: ${blitzScore}`
                      : 'Ready for a 60-Second Rapid Output & Bug Quiz?'}
                  </h3>
                  <p className="mt-1 text-xs opacity-75">
                    Build a 3x streak inside 60 seconds to double points per question.
                  </p>
                  <button
                    type="button"
                    onClick={startBlitz}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1B2028] bg-[#F46B45] px-5 py-2.5 text-xs font-extrabold text-white"
                  >
                    <Play className="h-4 w-4" />
                    {blitzSecs === 0 ? 'Play Again' : 'Start 60s Blitz'}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#00A3B8]">
                      Ch {blitzLesson.chapterNumber}: {blitzLesson.title}
                    </span>
                    {blitzFeedback && <span className="text-[#F46B45]">{blitzFeedback}</span>}
                  </div>
                  <p className="text-xs font-semibold">
                    <RichText text={blitzLesson.predictBeforeRun.prompt} isDark={isDark} />
                  </p>
                  <pre
                    className={`overflow-x-auto rounded-xl p-3 font-mono text-xs ${
                      isDark ? 'bg-slate-900 text-sky-300' : 'bg-white text-[#1B2028]'
                    }`}
                  >
                    {blitzLesson.predictBeforeRun.brokenCode}
                  </pre>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {blitzLesson.predictBeforeRun.options.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => answerBlitz(idx)}
                        className={`rounded-xl border-2 p-2.5 text-left text-xs font-semibold transition-colors ${
                          isDark
                            ? 'border-slate-700 bg-slate-900 hover:border-sky-400'
                            : 'border-[#1B2028]/15 bg-white hover:border-[#00A3B8]'
                        }`}
                      >
                        <RichText text={opt} isDark={isDark} enableGlossary={false} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: TIMED SUBJECT MOCK OA / EXAM SPRINT */}
          {tab === 'mock' && (
            <div className="space-y-4">
              {!mockStarted && !mockDone && (
                <div className="space-y-3 rounded-2xl border p-5 text-center">
                  <h3 className="text-base font-extrabold">
                    10-Minute Timed Subject Mock Exam ({mockPool.length} Questions)
                  </h3>
                  <p className="text-xs opacity-75">
                    Pick a subject below to generate an instant placement / semester exam paper across output traces and bug traps!
                    {progress.mockBestScore ? ` · Best Mock Score: ${progress.mockBestScore}%` : ''}
                  </p>
                  <div className="mx-auto flex max-w-md flex-wrap justify-center gap-1.5">
                    {SUBJECT_FILTERS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setSubject(f.id)}
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          subject === f.id
                            ? 'bg-[#1B2028] text-white'
                            : isDark
                              ? 'bg-slate-900 text-slate-300'
                              : 'bg-white text-[#1B2028]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMockAnswers({});
                      setMockQIdx(0);
                      setMockSecs(600);
                      setMockDone(false);
                      setMockStarted(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1B2028] bg-[#F46B45] px-5 py-2.5 text-xs font-extrabold text-white"
                  >
                    <Play className="h-4 w-4" /> Start Mock Exam ({mockPool.length} Qs)
                  </button>
                </div>
              )}

              {mockStarted && !mockDone && mockPool[mockQIdx] && (() => {
                const mq = mockPool[mockQIdx];
                const mmMock = String(Math.floor(mockSecs / 60)).padStart(2, '0');
                const ssMock = String(mockSecs % 60).padStart(2, '0');
                return (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-xl bg-[#FFE8E0] px-4 py-2 text-xs font-extrabold text-[#1B2028]">
                      <span>
                        Question {mockQIdx + 1} of {mockPool.length} · Ch {mq.chapterNumber}
                      </span>
                      <span className="font-mono text-[#D94E28]">
                        {mmMock}:{ssMock}
                      </span>
                    </div>
                    <p className="text-xs font-bold leading-relaxed">
                      <RichText text={mq.predictBeforeRun.prompt} isDark={isDark} />
                    </p>
                    <pre
                      className={`overflow-x-auto rounded-xl p-3 font-mono text-xs ${
                        isDark ? 'bg-slate-900 text-sky-300' : 'bg-white text-[#1B2028]'
                      }`}
                    >
                      {mq.predictBeforeRun.brokenCode}
                    </pre>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {mq.predictBeforeRun.options.map((opt, idx) => {
                        const chosen = mockAnswers[mockQIdx] === idx;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setMockAnswers((prev) => ({ ...prev, [mockQIdx]: idx }))
                            }
                            className={`rounded-xl border-2 p-2.5 text-left text-xs font-semibold transition-colors ${
                              chosen
                                ? 'border-[#1B2028] bg-[#E6F8FA] text-[#1B2028]'
                                : isDark
                                  ? 'border-slate-700 bg-slate-900'
                                  : 'border-[#1B2028]/15 bg-white hover:border-[#00A3B8]'
                            }`}
                          >
                            <RichText text={opt} isDark={isDark} enableGlossary={false} />
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        disabled={mockQIdx === 0}
                        onClick={() => setMockQIdx((i) => Math.max(0, i - 1))}
                        className="rounded-xl border px-3 py-1.5 text-xs font-bold disabled:opacity-40"
                      >
                        ← Prev
                      </button>
                      {mockQIdx < mockPool.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setMockQIdx((i) => i + 1)}
                          className="rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] px-4 py-1.5 text-xs font-bold text-white"
                        >
                          Next Question →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setMockStarted(false);
                            setMockDone(true);
                            const correct = mockPool.filter(
                              (q, i) => mockAnswers[i] === q.predictBeforeRun.correctIndex
                            ).length;
                            const pct = Math.round((correct / Math.max(1, mockPool.length)) * 100);
                            playVictorySound(progress.soundEnabled);
                            onMockComplete?.(pct);
                          }}
                          className="rounded-xl border-2 border-[#1B2028] bg-[#F46B45] px-4 py-1.5 text-xs font-extrabold text-white"
                        >
                          Submit Mock Exam ✓
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}

              {mockDone && (() => {
                const correctCnt = mockPool.filter(
                  (q, i) => mockAnswers[i] === q.predictBeforeRun.correctIndex
                ).length;
                const pct = Math.round((correctCnt / Math.max(1, mockPool.length)) * 100);
                const missed = mockPool.filter(
                  (q, i) => mockAnswers[i] !== q.predictBeforeRun.correctIndex
                );
                return (
                  <div className="space-y-3 rounded-2xl border p-5">
                    <div className="text-center">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#00A3B8]">
                        Mock Exam Diagnostic
                      </div>
                      <h3 className="mt-1 text-2xl font-extrabold">
                        {correctCnt} / {mockPool.length} ({pct}%)
                      </h3>
                      <p className="text-xs opacity-75">
                        {pct >= 80
                          ? 'Distinction Ready! (+50 XP earned)'
                          : pct >= 50
                            ? 'Solid Pass — review missed traps below!'
                            : 'Needs Quick Rematch — drill missed chapters below!'}
                      </p>
                    </div>
                    {missed.length > 0 && (
                      <div className="space-y-1.5 pt-2">
                        <div className="text-xs font-extrabold text-[#F46B45]">
                          Weak Topics To Fix Next:
                        </div>
                        {missed.map((m) => (
                          <div
                            key={m.id}
                            className="flex items-center justify-between rounded-xl border px-3 py-2 text-xs"
                          >
                            <span>
                              Ch {m.chapterNumber}: <strong>{m.title}</strong>
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectChapter(m.id);
                                onClose();
                              }}
                              className="font-bold text-[#00A3B8] hover:underline"
                            >
                              Open →
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="pt-2 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setMockDone(false);
                          setMockStarted(false);
                        }}
                        className="rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] px-4 py-2 text-xs font-bold text-white"
                      >
                        Run Another Mock Paper
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 4: INTERACTIVE ALGORITHM VISUALIZER */}
          {tab === 'algo' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={algoKind}
                  onChange={(e) => {
                    setAlgoKind(e.target.value as 'bubble' | 'bsearch');
                    setAlgoStep(0);
                  }}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                    isDark ? 'border-slate-700 bg-slate-900' : 'border-[#1B2028]/20 bg-white'
                  }`}
                >
                  <option value="bubble">Bubble Sort (Swaps & Sorted Tail)</option>
                  <option value="bsearch">Binary Search (Low / Mid / High)</option>
                </select>
                <input
                  value={algoInput}
                  onChange={(e) => {
                    setAlgoInput(e.target.value);
                    setAlgoStep(0);
                  }}
                  placeholder="Numbers e.g. 7, 2, 9, 1"
                  className={`min-w-[160px] flex-1 rounded-xl border px-3 py-1.5 font-mono text-xs ${
                    isDark ? 'border-slate-700 bg-slate-900' : 'border-[#1B2028]/20 bg-white'
                  }`}
                />
                {algoKind === 'bsearch' && (
                  <input
                    value={searchTarget}
                    onChange={(e) => {
                      setSearchTarget(e.target.value);
                      setAlgoStep(0);
                    }}
                    placeholder="Key"
                    className={`w-16 rounded-xl border px-2.5 py-1.5 font-mono text-xs ${
                      isDark ? 'border-slate-700 bg-slate-900' : 'border-[#1B2028]/20 bg-white'
                    }`}
                  />
                )}
              </div>

              <div
                className={`rounded-2xl border p-5 ${
                  isDark ? 'border-slate-800 bg-slate-900' : 'border-[#1B2028]/15 bg-white'
                }`}
              >
                {algoKind === 'bubble' ? (
                  <>
                    <div className="flex flex-wrap items-end justify-center gap-2 pt-4">
                      {activeSortStep.arr.map((val, idx) => {
                        const isCmp =
                          activeSortStep.compare &&
                          (activeSortStep.compare[0] === idx ||
                            activeSortStep.compare[1] === idx);
                        const isSorted = idx >= activeSortStep.sortedFrom;
                        return (
                          <div key={idx} className="flex flex-col items-center gap-1">
                            <div
                              style={{ height: `${Math.max(24, Math.min(110, val * 10 + 20))}px` }}
                              className={`flex w-10 items-end justify-center rounded-t-lg border-2 border-[#1B2028] pb-1 font-mono text-xs font-extrabold transition-all ${
                                isCmp
                                  ? 'bg-[#F46B45] text-white'
                                  : isSorted
                                    ? 'bg-[#00A3B8] text-white'
                                    : 'bg-[#FFD5C8] text-[#1B2028]'
                              }`}
                            >
                              {val}
                            </div>
                            <span className="font-mono text-[10px] opacity-60">[{idx}]</span>
                          </div>
                        );
                      })}
                    </div>
                    <p className="mt-4 text-center text-xs font-bold text-[#00A3B8]">
                      {activeSortStep.note}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="flex flex-wrap justify-center gap-2">
                      {activeSearchStep.arr.map((val, idx) => {
                        const inRange = idx >= activeSearchStep.l && idx <= activeSearchStep.r;
                        const isMid = idx === activeSearchStep.m;
                        return (
                          <div key={idx} className="flex flex-col items-center gap-1">
                            <div
                              className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#1B2028] font-mono text-sm font-extrabold ${
                                isMid
                                  ? 'bg-[#F46B45] text-white'
                                  : inRange
                                    ? 'bg-[#E6F8FA] text-[#1B2028]'
                                    : 'opacity-30'
                              }`}
                            >
                              {val}
                            </div>
                            <span className="font-mono text-[10px]">
                              {isMid ? 'MID' : idx === activeSearchStep.l ? 'L' : idx === activeSearchStep.r ? 'R' : idx}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <p className="mt-4 text-center text-xs font-bold text-[#00A3B8]">
                      {activeSearchStep.note}
                    </p>
                  </>
                )}

                <div className="mt-4 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAlgoStep(0)}
                    className="inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const maxLen =
                        algoKind === 'bubble' ? bubbleSteps.length : bsearchSteps.length;
                      setAlgoStep((s) => Math.min(maxLen - 1, s + 1));
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] px-4 py-1.5 text-xs font-bold text-white"
                  >
                    <Play className="h-3.5 w-3.5" /> Step Forward →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: MISTAKE VAULT & PRINTABLE EXAM CHEATSHEET */}
          {tab === 'vault' && (
            <div className="space-y-5">
              {/* Subject Cheatsheet Exporter */}
              <div
                className={`rounded-2xl border p-4 ${
                  isDark ? 'border-slate-800 bg-slate-900' : 'border-[#1B2028]/15 bg-white'
                }`}
              >
                <div className="text-xs font-extrabold">
                  "Tomorrow Is My Exam" 1-Page Printable Cheatsheet
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`flex-1 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                      isDark ? 'border-slate-700 bg-slate-950' : 'border-[#1B2028]/20 bg-[#FFFBF7]'
                    }`}
                  >
                    {SUBJECT_FILTERS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={downloadExamSheet}
                    className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1B2028] bg-[#F46B45] px-3.5 py-1.5 text-xs font-bold text-white"
                  >
                    <Printer className="h-3.5 w-3.5" /> Download Printable HTML
                  </button>
                </div>
              </div>

              {/* Mistake Vault Rematch Queue */}
              <div>
                <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider opacity-70">
                  Mistake Vault ({progress.mistakeVault.length} weak spots logged)
                </h3>
                {progress.mistakeVault.length === 0 ? (
                  <p className="rounded-xl bg-[#E6F8FA] p-4 text-xs font-semibold text-[#1B2028]">
                    Zero logged mistakes yet! Whenever a lab test fails or you miss Bug Hunt, it gets saved here for quick rematch practice.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {progress.mistakeVault.map((m: MistakeItem) => (
                      <div
                        key={m.id}
                        className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-xs ${
                          isDark ? 'border-slate-800 bg-slate-900' : 'border-[#1B2028]/15 bg-white'
                        }`}
                      >
                        <div>
                          <div className="font-extrabold">{m.label}</div>
                          <div className="text-[11px] opacity-65">
                            {m.chapterId.toUpperCase()} · {m.kind.toUpperCase()} trap
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectChapter(m.chapterId);
                              onClose();
                            }}
                            className="rounded-lg bg-[#00A3B8] px-2.5 py-1 text-[11px] font-bold text-white"
                          >
                            Rematch →
                          </button>
                          <button
                            type="button"
                            onClick={() => onClearMistake(m.id)}
                            className="rounded-lg border px-2 py-1 text-[11px] opacity-65 hover:opacity-100"
                          >
                            Dismiss
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
