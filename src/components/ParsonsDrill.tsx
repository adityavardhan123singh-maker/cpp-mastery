import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, RotateCcw } from 'lucide-react';
import type { LessonLanguage, ParsonsExercise } from '../types/curriculum';
import { RichText } from './RichText';

interface ParsonsDrillProps {
  exercise: ParsonsExercise;
  solved: boolean;
  onSolved: () => void;
  isDark: boolean;
  language?: LessonLanguage;
}

function deterministicShuffle(length: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  if (length <= 1) return arr;
  for (let i = 0; i < length - 1; i += 2) {
    const j = (i + 1) % length;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function ParsonsDrill({
  exercise,
  solved,
  onSolved,
  isDark,
  language = 'cpp',
}: ParsonsDrillProps) {
  const initialOrder = useMemo(
    () => deterministicShuffle(exercise.lines.length),
    [exercise.lines.length]
  );
  const [order, setOrder] = useState<number[]>(initialOrder);
  const [feedback, setFeedback] = useState<'idle' | 'pass' | 'fail'>(solved ? 'pass' : 'idle');

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= order.length) return;
    const next = [...order];
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
    setFeedback('idle');
  };

  const checkOrder = () => {
    const isCorrect = order.every((lineIdx, pos) => lineIdx === exercise.correctOrder[pos]);
    setFeedback(isCorrect ? 'pass' : 'fail');
    if (isCorrect) onSolved();
  };

  return (
    <div
      className={`ink-card-sm rounded-2xl p-4 ${
        isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-[#1B2028]'
      }`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <h4 className="text-sm font-extrabold">
          Parsons Drill · Order the {language === 'python' ? 'Python' : 'C++'} Lines
        </h4>
        {solved && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#00A3B8]/15 px-2.5 py-0.5 text-xs font-bold text-[#00A3B8]">
            <CheckCircle2 className="h-3.5 w-3.5" /> Solved
          </span>
        )}
      </div>
      <p className="mb-3 text-xs opacity-80">
        <RichText text={exercise.prompt} isDark={isDark} />
      </p>

      <div className="space-y-1.5">
        {order.map((lineIdx, pos) => (
          <div
            key={lineIdx}
            className={`flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-1.5 font-mono text-xs ${
              isDark
                ? 'border-slate-800 bg-slate-950 text-slate-200'
                : 'border-[#1B2028]/20 bg-[#FFFBF7] text-[#1B2028]'
            }`}
          >
            <span className="whitespace-pre">{exercise.lines[lineIdx]}</span>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => move(pos, -1)}
                disabled={pos === 0}
                aria-label="Move line up"
                className="rounded p-1 hover:bg-[#00A3B8]/15 disabled:opacity-30"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => move(pos, 1)}
                disabled={pos === order.length - 1}
                aria-label="Move line down"
                className="rounded p-1 hover:bg-[#00A3B8]/15 disabled:opacity-30"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={checkOrder}
          className="ink-card-sm rounded-xl bg-[#00A3B8] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#008ea1]"
        >
          Check Order
        </button>
        <button
          type="button"
          onClick={() => {
            setOrder(initialOrder);
            setFeedback('idle');
          }}
          className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028]/25 px-2.5 py-1.5 text-xs font-semibold hover:border-[#1B2028]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Shuffle
        </button>
        {feedback === 'pass' && (
          <span className="text-xs font-bold text-[#00A3B8]">
            Exact match! Syntax & order locked in.
          </span>
        )}
        {feedback === 'fail' && (
          <span className="text-xs font-semibold text-[#F46B45]">
            Not quite — Hint: <RichText text={exercise.hint} isDark={isDark} />
          </span>
        )}
      </div>
    </div>
  );
}
