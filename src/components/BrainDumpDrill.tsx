import { useEffect, useState } from 'react';
import { Brain, CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { RichText } from './RichText';

interface BrainDumpDrillProps {
  keyTakeaways: string[];
  solved: boolean;
  onComplete: () => void;
  isDark: boolean;
}

export function BrainDumpDrill({
  keyTakeaways,
  solved,
  onComplete,
  isDark,
}: BrainDumpDrillProps) {
  const [text, setText] = useState('');
  const [secsLeft, setSecsLeft] = useState(30);
  const [running, setRunning] = useState(false);
  const [revealed, setRevealed] = useState(solved);

  useEffect(() => {
    if (!running || secsLeft <= 0) return;
    const id = window.setTimeout(() => {
      if (secsLeft <= 1) {
        setSecsLeft(0);
        setRunning(false);
        setRevealed(true);
        if (text.trim().length > 5) onComplete();
      } else {
        setSecsLeft((s) => s - 1);
      }
    }, 1000);
    return () => window.clearTimeout(id);
  }, [running, secsLeft, text, onComplete]);

  const lower = text.toLowerCase();
  const matchedCount = keyTakeaways.filter((kt) => {
    const words = kt
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 5);
    return words.slice(0, 5).some((w) => lower.includes(w));
  }).length;

  const handleFinishNow = () => {
    setRunning(false);
    setRevealed(true);
    if (text.trim().length > 0) onComplete();
  };

  return (
    <div
      className={`ink-card-sm rounded-2xl p-4 ${
        isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-[#1B2028]'
      }`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <h4 className="inline-flex items-center gap-1.5 text-sm font-extrabold">
          <Brain className="h-4 w-4 text-[#F46B45]" />
          30-Second Brain Dump (Blurting)
        </h4>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-extrabold ${
            running
              ? 'bg-[#F46B45] text-white'
              : solved
                ? 'bg-[#E6F8FA] text-[#00A3B8]'
                : 'bg-[#1B2028]/10 text-[#1B2028]'
          }`}
        >
          {solved && !running ? (
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" /> Done
            </span>
          ) : (
            `${secsLeft}s`
          )}
        </span>
      </div>

      <p className="mb-2.5 text-xs opacity-75">
        Active recall beats re-reading! Hit Start and dump every keyword, rule, or formula you still remember in 30 seconds before revealing the takeaways.
      </p>

      <textarea
        rows={3}
        value={text}
        onChange={(e) => {
          if (!running && secsLeft === 30) setRunning(true);
          setText(e.target.value);
        }}
        placeholder="Start typing everything you remember from this chapter..."
        className={`w-full rounded-xl border-2 border-[#1B2028]/20 p-2.5 text-xs focus:border-[#00A3B8] focus:outline-none ${
          isDark ? 'bg-slate-950 text-slate-100' : 'bg-[#FFFBF7] text-[#1B2028]'
        }`}
      />

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        {!running && secsLeft === 30 && (
          <button
            type="button"
            onClick={() => setRunning(true)}
            className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] px-3 py-1.5 text-xs font-bold text-white"
          >
            <Play className="h-3.5 w-3.5" /> Start 30s Timer
          </button>
        )}
        <button
          type="button"
          onClick={handleFinishNow}
          disabled={!text.trim()}
          className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028] bg-[#FFD5C8] px-3 py-1.5 text-xs font-extrabold text-[#1B2028] disabled:opacity-40"
        >
          Check My Recall (+20 XP)
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSecsLeft(30);
            setText('');
            setRevealed(false);
          }}
          className="inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold opacity-75 hover:opacity-100"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {revealed && (
        <div
          className={`mt-3 rounded-xl border p-3 text-xs ${
            isDark ? 'border-slate-700 bg-slate-950' : 'border-[#1B2028]/15 bg-[#E6F8FA] text-[#1B2028]'
          }`}
        >
          <div className="mb-1.5 font-extrabold text-[#00A3B8]">
            Recall Score: {matchedCount}/{keyTakeaways.length} Takeaways Hit — Compare Below:
          </div>
          <ul className="space-y-1.5">
            {keyTakeaways.map((kt, idx) => (
              <li key={idx} className="leading-relaxed">
                • <RichText text={kt} isDark={isDark} enableGlossary={false} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
