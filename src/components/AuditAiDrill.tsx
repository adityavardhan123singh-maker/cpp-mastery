import { useState } from 'react';
import { Bug, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { AuditBugExercise, BugCategory } from '../types/curriculum';
import { RichText } from './RichText';

interface AuditAiDrillProps {
  exercise: AuditBugExercise;
  solved: boolean;
  onResult: (passed: boolean, tag: BugCategory) => void;
  isDark: boolean;
}

export function AuditAiDrill({ exercise, solved, onResult, isDark }: AuditAiDrillProps) {
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>(
    solved ? 'correct' : 'idle'
  );

  const handleLineClick = (lineNo: number) => {
    setSelectedLine(lineNo);
    const isHit = exercise.acceptedLines.includes(lineNo);
    setStatus(isHit ? 'correct' : 'wrong');
    onResult(isHit, exercise.bugTag);
  };

  return (
    <div
      className={`ink-card-sm rounded-2xl p-4 ${
        isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-[#1B2028]'
      }`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <h4 className="inline-flex items-center gap-1.5 text-sm font-extrabold">
          <Bug className="h-4 w-4 text-[#F46B45]" />
          Audit the AI · {exercise.title}
        </h4>
        {status === 'correct' && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#00A3B8]/15 px-2.5 py-0.5 text-xs font-bold text-[#00A3B8]">
            <CheckCircle2 className="h-3.5 w-3.5" /> Bug Caught
          </span>
        )}
      </div>
      <p className="mb-3 text-xs opacity-80">
        <RichText text={exercise.context} isDark={isDark} />
      </p>

      <div
        className={`overflow-hidden rounded-xl border-2 border-[#1B2028]/25 font-mono text-xs ${
          isDark ? 'bg-slate-950' : 'bg-[#FFFBF7]'
        }`}
      >
        {exercise.lines.map((text, idx) => {
          const lineNo = idx + 1;
          const isPicked = selectedLine === lineNo;
          const isAccepted = exercise.acceptedLines.includes(lineNo);
          let rowClass = isDark ? 'hover:bg-slate-800/60' : 'hover:bg-[#FFE8E0]';
          if (status === 'correct' && isAccepted) {
            rowClass = isDark
              ? 'bg-emerald-500/20 text-emerald-300'
              : 'bg-[#D4F5F9] text-[#1B2028] font-bold';
          } else if (isPicked && status === 'wrong') {
            rowClass = 'bg-red-500/15 text-red-600';
          }

          return (
            <button
              key={lineNo}
              type="button"
              onClick={() => handleLineClick(lineNo)}
              className={`flex w-full items-start gap-3 px-3 py-1.5 text-left transition-colors ${rowClass}`}
            >
              <span className="w-5 shrink-0 select-none text-right opacity-50">
                {lineNo}
              </span>
              <span className="whitespace-pre">{text}</span>
            </button>
          );
        })}
      </div>

      {status === 'wrong' && (
        <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F46B45]">
          <ShieldAlert className="h-3.5 w-3.5" /> Line {selectedLine} isn’t the root cause or crash line. Inspect lifetimes and types!
        </p>
      )}

      {status === 'correct' && (
        <div
          className={`mt-3 rounded-xl border-2 border-[#00A3B8] p-3 text-xs ${
            isDark ? 'bg-sky-950/40 text-sky-200' : 'bg-[#E6F8FA] text-[#1B2028]'
          }`}
        >
          <p className="font-bold">
            <RichText text={exercise.explanation} isDark={isDark} />
          </p>
          <p className="mt-1.5 font-mono font-semibold text-[#007E90]">
            Fix: {exercise.fixSnippet}
          </p>
        </div>
      )}
    </div>
  );
}
