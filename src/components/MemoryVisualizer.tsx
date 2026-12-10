import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Play,
  RotateCcw,
} from 'lucide-react';
import type { MemoryRegion, MemoryStep } from '../types/curriculum';
import { runPythonTrace } from '../engine/pythonRunner';
import { runCppInBrowser } from '../engine/cppCompiler';
import { RichText } from './RichText';

interface MemoryVisualizerProps {
  steps: MemoryStep[];
  isDark: boolean;
  language?: 'cpp' | 'python';
  userFiles?: Record<string, string>;
  defaultStdin?: string;
  dryRunSolved?: boolean;
  onDryRunResult?: (passed: boolean) => void;
}

const REGION_META: Record<
  MemoryRegion,
  { badge: string; label: string; darkClass: string; lightClass: string }
> = {
  stack: {
    badge: '[S]',
    label: 'Stack',
    darkClass: 'border-sky-500/60 bg-sky-950/40 text-sky-200',
    lightClass: 'border-[#00A3B8] bg-[#E6F8FA] text-[#1B2028]',
  },
  heap: {
    badge: '[H]',
    label: 'Heap',
    darkClass: 'border-emerald-500/60 bg-emerald-950/40 text-emerald-200',
    lightClass: 'border-emerald-600 bg-emerald-50 text-[#1B2028]',
  },
  static: {
    badge: '[G]',
    label: 'Static / Global',
    darkClass: 'border-amber-500/60 bg-amber-950/40 text-amber-200',
    lightClass: 'border-[#F46B45] bg-[#FFF3EE] text-[#1B2028]',
  },
  ub: {
    badge: '[!]',
    label: 'UB / Leak / Dangling',
    darkClass: 'border-red-500 bg-red-950/45 text-red-200 ub-hazard border-dashed',
    lightClass: 'border-red-600 bg-red-50 text-red-950 ub-hazard border-dashed',
  },
};

function buildDistractors(realValue: string, otherCells: string[]): string[] {
  const candidates = new Set<string>([realValue]);
  for (const v of otherCells) {
    if (v && v !== realValue) candidates.add(v);
  }
  const numMatch = realValue.match(/^-?\d+$/);
  if (numMatch) {
    const n = Number(numMatch[0]);
    candidates.add(String(n + 1));
    candidates.add(String(n - 1));
    candidates.add(String(n === 0 ? 2 : n * 2));
  } else {
    candidates.add('0 (uninitialized)');
    candidates.add('nullptr / empty');
    candidates.add('unchanged');
  }
  const pool = Array.from(candidates).slice(0, 4);
  if (!pool.includes(realValue)) pool[0] = realValue;
  return [...pool].sort((a, b) => a.localeCompare(b));
}

export function MemoryVisualizer({
  steps,
  isDark,
  language = 'cpp',
  userFiles,
  defaultStdin = '',
  dryRunSolved = false,
  onDryRunResult,
}: MemoryVisualizerProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [dryRunMode, setDryRunMode] = useState(false);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [traceMode, setTraceMode] = useState<'example' | 'user'>('example');
  const [traceStdin, setTraceStdin] = useState(defaultStdin);
  const [tracing, setTracing] = useState(false);
  const [userSteps, setUserSteps] = useState<MemoryStep[] | null>(null);
  const [traceOut, setTraceOut] = useState<string | null>(null);
  const [traceErr, setTraceErr] = useState<string | null>(null);

  const activeSteps =
    traceMode === 'user' && userSteps && userSteps.length > 0 ? userSteps : steps;

  const current = activeSteps[Math.min(stepIdx, activeSteps.length - 1)];
  const quizStepIdx = Math.min(activeSteps.length - 1, 1);
  const quizCell = activeSteps[quizStepIdx]?.cells[0];

  const quizOptions = useMemo(() => {
    if (!quizCell) return [];
    const others = activeSteps.flatMap((s) => s.cells.map((c) => c.value));
    return buildDistractors(quizCell.value, others);
  }, [quizCell, activeSteps]);

  const runLiveUserTrace = async () => {
    if (!userFiles) return;
    setTracing(true);
    setTraceErr(null);
    setTraceOut(null);
    setTraceMode('user');
    if (language === 'python') {
      const res = await runPythonTrace(userFiles, traceStdin);
      setTracing(false);
      setTraceOut(res.stdout);
      if (res.error) setTraceErr(res.error);
      if (res.steps.length > 0) {
        setUserSteps(res.steps);
        setStepIdx(0);
      } else {
        setUserSteps(null);
      }
    } else {
      const res = await runCppInBrowser(userFiles, [{ id: 'trace', stdin: traceStdin }]);
      setTracing(false);
      if (!res.compileSuccess) {
        setTraceErr(res.compilerStderr);
      } else {
        setTraceOut(res.runs[0]?.stdout ?? '');
        if (res.runs[0]?.stderr) setTraceErr(res.runs[0].stderr);
      }
      setUserSteps(null);
    }
  };

  if (!current) return null;

  const isMaskingCell =
    dryRunMode && stepIdx === quizStepIdx && Boolean(quizCell) && pickedOption !== quizCell?.value;

  const handleToggleDryRun = () => {
    const next = !dryRunMode;
    setDryRunMode(next);
    setPickedOption(null);
    if (next) setStepIdx(quizStepIdx);
  };

  const handlePickDryRun = (opt: string) => {
    if (!quizCell) return;
    setPickedOption(opt);
    onDryRunResult?.(opt === quizCell.value);
  };

  return (
    <div
      className={`ink-card-sm rounded-2xl p-4 ${
        isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-[#1B2028]'
      }`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-extrabold">
            {traceMode === 'user' && userSteps ? 'Live Python Execution Trace' : 'Time-Travel Memory Scrubber'}
          </h4>
          <p className="text-xs opacity-70">
            Step {current.step} of {activeSteps.length} · Line {current.line}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {userFiles && (
            <button
              type="button"
              onClick={() => {
                if (traceMode === 'user') {
                  setTraceMode('example');
                  setStepIdx(0);
                } else {
                  void runLiveUserTrace();
                }
              }}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                traceMode === 'user'
                  ? 'border-[#1B2028] bg-[#00A3B8] text-white'
                  : 'border-[#1B2028] bg-[#FFF3EE] text-[#1B2028]'
              }`}
            >
              <Play className="h-3 w-3" />
              {traceMode === 'user'
                ? 'Back to Example Trace'
                : language === 'python'
                  ? 'Trace My Code (Live)'
                  : 'Test My C++ Output'}
            </button>
          )}

          {traceMode === 'example' && (
            <button
              type="button"
              onClick={handleToggleDryRun}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                dryRunMode
                  ? 'border-[#1B2028] bg-[#FFD5C8] text-[#1B2028]'
                  : dryRunSolved
                    ? 'border-[#00A3B8] bg-[#E6F8FA] text-[#007E90]'
                    : isDark
                      ? 'border-slate-700 bg-slate-950 text-slate-200'
                      : 'border-[#1B2028]/20 bg-[#FFFBF7] text-[#1B2028]'
              }`}
            >
              {dryRunSolved ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-[#00A3B8]" />
              ) : (
                <HelpCircle className="h-3.5 w-3.5 text-[#F46B45]" />
              )}
              {dryRunMode ? 'Exit Dry-Run Quiz' : dryRunSolved ? 'Dry-Run Passed · Replay' : 'Dry-Run Quiz (+15 XP)'}
            </button>
          )}
        </div>
      </div>

      {traceMode === 'user' && (
        <div
          className={`mb-3 space-y-2 rounded-xl border p-2.5 text-xs ${
            isDark ? 'border-slate-700 bg-slate-950' : 'border-[#1B2028]/15 bg-[#FFFBF7]'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <input
              value={traceStdin}
              onChange={(e) => setTraceStdin(e.target.value)}
              placeholder="Optional stdin for trace..."
              className={`min-w-[160px] flex-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] ${
                isDark ? 'border-slate-700 bg-slate-900' : 'border-[#1B2028]/20 bg-white'
              }`}
            />
            <button
              type="button"
              disabled={tracing}
              onClick={() => void runLiveUserTrace()}
              className="rounded-lg bg-[#F46B45] px-3 py-1 text-[11px] font-bold text-white disabled:opacity-50"
            >
              {tracing ? 'Tracing...' : 'Re-Run Trace'}
            </button>
          </div>
          {traceOut !== null && (
            <div className="font-mono text-[11px]">
              <span className="font-bold text-[#00A3B8]">Stdout: </span>
              <span>{traceOut || '(empty)'}</span>
            </div>
          )}
          {traceErr && (
            <pre className="max-h-20 overflow-auto font-mono text-[11px] text-red-500">
              {traceErr}
            </pre>
          )}
        </div>
      )}

      <div className="mb-3 flex flex-wrap items-center gap-1.5 text-[11px]">
        {(['stack', 'heap', 'static', 'ub'] as MemoryRegion[]).map((r) => (
          <span
            key={r}
            className={`inline-flex items-center gap-1 rounded-lg border-2 px-1.5 py-0.5 font-mono font-semibold ${
              isDark ? REGION_META[r].darkClass : REGION_META[r].lightClass
            }`}
          >
            <strong>{REGION_META[r].badge}</strong>
            <span>{REGION_META[r].label}</span>
          </span>
        ))}
      </div>

      <pre
        className={`mb-3 overflow-x-auto rounded-xl border-2 border-[#1B2028]/20 px-3 py-2 font-mono text-xs ${
          isDark ? 'bg-slate-950 text-sky-300' : 'bg-[#FFFBF7] text-[#007E90]'
        }`}
      >
        {current.codeExcerpt}
      </pre>

      <div className="mb-3 text-sm font-medium leading-relaxed">
        <RichText text={current.caption} isDark={isDark} enableGlossary={false} />
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {current.cells.map((cell, idx) => {
          const meta = REGION_META[cell.region];
          const hiddenValue = isMaskingCell && idx === 0;
          return (
            <div
              key={cell.id}
              className={`rounded-xl border-2 p-3 transition-all ${
                isDark ? meta.darkClass : meta.lightClass
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold">
                  {meta.badge} {cell.name}
                </span>
                <span className="font-mono text-[11px] opacity-75">{cell.address}</span>
              </div>
              <div className="mt-1 text-[11px] opacity-80">{cell.type}</div>
              <div className="mt-1.5 flex items-center gap-1.5 font-mono text-xs font-bold">
                <span>{hiddenValue ? '??? (Predict value below)' : cell.value}</span>
                {!hiddenValue && cell.pointsTo && (
                  <span className="inline-flex items-center gap-1 rounded bg-black/10 px-1.5 py-0.5 text-[11px]">
                    <ArrowRight className="h-3 w-3" /> {cell.pointsTo}
                  </span>
                )}
              </div>
              {cell.note && !hiddenValue && (
                <div className="mt-1.5 text-[11px] opacity-85">
                  <RichText text={cell.note} isDark={isDark} enableGlossary={false} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {dryRunMode && stepIdx === quizStepIdx && quizCell && (
        <div
          className={`mt-3 rounded-xl border-2 border-[#F46B45] p-3 text-xs ${
            isDark ? 'bg-slate-950 text-slate-100' : 'bg-[#FFF3EE] text-[#1B2028]'
          }`}
        >
          <p className="font-extrabold text-[#F46B45]">
            Dry-Run Check: What value sits inside <code className="font-mono">{quizCell.name}</code> at Step {current.step}?
          </p>
          <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {quizOptions.map((opt) => {
              const chosen = pickedOption === opt;
              const right = opt === quizCell.value;
              let cls = isDark
                ? 'border-slate-700 bg-slate-900 hover:border-sky-400'
                : 'border-[#1B2028]/15 bg-white hover:border-[#00A3B8]';
              if (pickedOption !== null && right) {
                cls = 'border-[#00A3B8] bg-[#E6F8FA] text-[#1B2028] font-bold';
              } else if (chosen && !right) {
                cls = 'border-red-500 bg-red-500/15 text-red-600';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handlePickDryRun(opt)}
                  className={`rounded-lg border px-2.5 py-1.5 text-left font-mono text-[11px] ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {current.abiNote && (
        <p className="mt-2.5 text-[11px] opacity-70">ABI Note: {current.abiNote}</p>
      )}

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          disabled={stepIdx === 0}
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028]/20 px-3 py-1.5 text-xs font-bold disabled:opacity-40 hover:border-[#1B2028]"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Prev
        </button>

        <input
          type="range"
          min={0}
          max={Math.max(0, activeSteps.length - 1)}
          value={Math.min(stepIdx, Math.max(0, activeSteps.length - 1))}
          onChange={(e) => setStepIdx(Number(e.target.value))}
          aria-label="Memory timeline scrubber"
          className="flex-1 accent-[#00A3B8]"
        />

        <button
          type="button"
          disabled={stepIdx >= activeSteps.length - 1}
          onClick={() => setStepIdx((i) => Math.min(activeSteps.length - 1, i + 1))}
          className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028]/20 px-3 py-1.5 text-xs font-bold disabled:opacity-40 hover:border-[#1B2028]"
        >
          Next <ChevronRight className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setStepIdx(0)}
          title="Reset trace"
          className="rounded-xl border-2 border-[#1B2028]/20 p-1.5 hover:border-[#1B2028]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
