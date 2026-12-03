import { useEffect, useMemo, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { RichText } from './RichText';

interface SymbolEntry {
  symbol: string;
  meaning: string;
}

interface SnippetStepperProps {
  snippet: string;
  isDark: boolean;
  symbolBreakdown?: SymbolEntry[];
  selectedSymbol?: string | null;
  onSelectSymbol?: (symbol: string | null) => void;
}

/** Extract meaningful searchable token from a symbolBreakdown entry like `sem_wait(&wrt)` or `<<` */
function extractMatchTokens(symbol: string): string[] {
  const cleaned = symbol.replace(/[`'"]/g, '').trim();
  if (!cleaned) return [];
  const fnMatch = cleaned.match(/^([A-Za-z_][A-Za-z0-9_:.>*]*)\s*\(/);
  if (fnMatch?.[1]) return [fnMatch[1]];
  const parts = cleaned
    .split(/\s+|[,;()[\]{}]+/)
    .map((p) => p.trim())
    .filter((p) => p.length >= 2 && p !== 'or' && p !== 'vs');
  if (parts.length > 0) return parts.slice(0, 2);
  return [cleaned];
}

function lineMatchesSymbol(line: string, symbol: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return false;
  const tokens = extractMatchTokens(symbol);
  return tokens.some((tok) => trimmed.includes(tok));
}

export function SnippetStepper({
  snippet,
  isDark,
  symbolBreakdown = [],
  selectedSymbol = null,
  onSelectSymbol,
}: SnippetStepperProps) {
  const lines = useMemo(() => snippet.split('\n'), [snippet]);
  const [activeLine, setActiveLine] = useState<number | null>(null);

  useEffect(() => {
    setActiveLine(null);
  }, [snippet]);

  const runnableIndices = useMemo(
    () =>
      lines
        .map((line, idx) => ({ line: line.trim(), idx }))
        .filter(
          ({ line }) =>
            line.length > 0 &&
            !line.startsWith('//') &&
            !line.startsWith('#') &&
            !line.startsWith('/*')
        )
        .map((x) => x.idx),
    [lines]
  );

  const handleStep = () => {
    if (runnableIndices.length === 0) return;
    if (activeLine === null) {
      setActiveLine(runnableIndices[0]);
      return;
    }
    const pos = runnableIndices.indexOf(activeLine);
    if (pos === -1 || pos >= runnableIndices.length - 1) {
      setActiveLine(runnableIndices[0]);
    } else {
      setActiveLine(runnableIndices[pos + 1]);
    }
  };

  const activeText = activeLine !== null ? lines[activeLine] ?? '' : '';
  const commentSplit =
    activeText.includes('//')
      ? activeText.split('//').slice(1).join('//').trim()
      : activeText.includes('#') &&
          !activeText.trim().startsWith('#include') &&
          !activeText.trim().startsWith('#define')
        ? activeText.split('#').slice(1).join('#').trim()
        : '';

  const selectedEntry = selectedSymbol
    ? symbolBreakdown.find((s) => s.symbol === selectedSymbol)
    : undefined;

  const handleLineClick = (idx: number, lineText: string) => {
    setActiveLine(idx === activeLine ? null : idx);
    if (!onSelectSymbol) return;
    const found = symbolBreakdown.find((s) => lineMatchesSymbol(lineText, s.symbol));
    if (found) {
      onSelectSymbol(found.symbol === selectedSymbol ? null : found.symbol);
    }
  };

  return (
    <div
      className={`mt-3 overflow-hidden rounded-xl border ${
        isDark ? 'border-slate-800 bg-slate-900' : 'border-[#1B2028]/12 bg-white'
      }`}
    >
      <div
        className={`flex items-center justify-between border-b px-3 py-1.5 text-[10px] font-bold ${
          isDark ? 'border-slate-800 bg-slate-950/60' : 'border-[#1B2028]/10 bg-[#FFFBF7]'
        }`}
      >
        <span className="truncate uppercase tracking-wider opacity-65">
          {activeLine !== null
            ? `Line ${activeLine + 1}${commentSplit ? ` · ${commentSplit}` : ''}`
            : 'Code Example · Tap any line to inspect'}
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          {(activeLine !== null || selectedSymbol) && (
            <button
              type="button"
              onClick={() => {
                setActiveLine(null);
                onSelectSymbol?.(null);
              }}
              title="Reset stepper"
              className="rounded p-0.5 opacity-65 hover:opacity-100"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}
          <button
            type="button"
            onClick={handleStep}
            className="inline-flex items-center gap-1 rounded-lg bg-[#00A3B8] px-2 py-0.5 text-[10px] font-extrabold text-white hover:opacity-95"
          >
            <Play className="h-2.5 w-2.5" />
            {activeLine === null ? 'Step →' : 'Next Line →'}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto p-2.5 font-mono text-xs leading-relaxed">
        {lines.map((line, i) => {
          const isCurrent = i === activeLine;
          const matchesSelected = Boolean(
            selectedSymbol && lineMatchesSymbol(line, selectedSymbol)
          );
          return (
            <button
              key={i}
              type="button"
              onClick={() => handleLineClick(i, line)}
              className={`flex w-full items-baseline gap-2.5 rounded px-1.5 text-left transition-colors ${
                isCurrent || matchesSelected
                  ? isDark
                    ? 'bg-sky-500/20 font-bold text-sky-200'
                    : 'bg-[#FFD5C8] font-bold text-[#1B2028]'
                  : isDark
                    ? 'text-sky-300 hover:bg-slate-800/70'
                    : 'text-[#1B2028] hover:bg-[#FFF3EE]'
              }`}
            >
              <span className="w-4 shrink-0 select-none text-right text-[10px] opacity-40">
                {i + 1}
              </span>
              <span className="whitespace-pre">{line || ' '}</span>
            </button>
          );
        })}
      </div>

      {selectedEntry && (
        <div
          className={`border-t px-3 py-2 text-xs ${
            isDark
              ? 'border-slate-800 bg-sky-950/40 text-sky-100'
              : 'border-[#1B2028]/10 bg-[#E6F8FA] text-[#1B2028]'
          }`}
        >
          <span className="mr-2 font-mono font-extrabold text-[#00A3B8]">
            {selectedEntry.symbol}
          </span>
          <span className="opacity-90">
            <RichText text={selectedEntry.meaning} isDark={isDark} />
          </span>
        </div>
      )}
    </div>
  );
}
