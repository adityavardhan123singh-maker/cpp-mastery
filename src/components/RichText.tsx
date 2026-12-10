import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { GLOSSARY_TERMS, findGlossaryTerm, type GlossaryEntry } from '../data/glossaryTerms';

interface RichTextProps {
  text: string;
  isDark?: boolean;
  enableGlossary?: boolean;
}

const TERM_REGEX = new RegExp(
  `\\b(${GLOSSARY_TERMS.map((t) => t.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`,
  'i'
);

const GLOBAL_TERM_REGEX = new RegExp(
  `\\b(${GLOSSARY_TERMS.map((t) => t.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`,
  'gi'
);

/** Clean ugly ASCII arrows/comparisons in plain English prose (outside code chips). */
function prettifyProse(raw: string): string {
  return raw
    .replace(/ -> /g, ' → ')
    .replace(/ => /g, ' ⇒ ')
    .replace(/ <= /g, ' ≤ ')
    .replace(/ >= /g, ' ≥ ')
    .replace(/ != /g, ' ≠ ');
}

function GlossaryPill({
  label,
  entry,
  isDark,
}: {
  label: string;
  entry: GlossaryEntry;
  isDark: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ left: number; top: number; flipBelow: boolean } | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const updatePos = () => {
    const el = btnRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const tooltipW = 240;
    const margin = 12;
    const left = Math.max(
      margin,
      Math.min(window.innerWidth - tooltipW - margin, rect.left + rect.width / 2 - tooltipW / 2)
    );
    const flipBelow = rect.top < 140;
    const top = flipBelow ? rect.bottom + 8 : rect.top - 8;
    setCoords({ left, top, flipBelow });
  };

  useEffect(() => {
    if (!open) return;
    updatePos();
    const close = () => setOpen(false);
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, [open]);

  return (
    <span className="relative inline-block">
      <button
        ref={btnRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (!open) updatePos();
          setOpen((v) => !v);
        }}
        onMouseEnter={() => {
          updatePos();
          setOpen(true);
        }}
        onMouseLeave={() => setOpen(false)}
        className={`cursor-help border-b border-dotted font-semibold transition-colors ${
          isDark
            ? 'border-sky-400/70 text-sky-200 hover:text-sky-100'
            : 'border-[#00A3B8] text-[#1B2028] hover:text-[#007E90]'
        }`}
      >
        {label}
      </button>
      {open &&
        coords &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            role="tooltip"
            style={{
              position: 'fixed',
              left: `${coords.left}px`,
              top: `${coords.top}px`,
              transform: coords.flipBelow ? 'none' : 'translateY(-100%)',
              width: '240px',
            }}
            className={`pointer-events-none z-[9999] rounded-xl border-2 px-3 py-2 text-left text-[11px] font-medium leading-snug shadow-xl ${
              isDark
                ? 'border-slate-700 bg-slate-900 text-slate-100'
                : 'border-[#1B2028] bg-white text-[#1B2028]'
            }`}
          >
            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#00A3B8]">
              {entry.term}
            </span>
            {entry.short}
          </span>,
          document.body
        )}
    </span>
  );
}

function renderWordsWithGlossary(
  segment: string,
  keyPrefix: string,
  isDark: boolean,
  seenTerms: Set<string>,
  enableGlossary: boolean
): ReactNode[] {
  const clean = prettifyProse(segment);
  if (!enableGlossary || !TERM_REGEX.test(clean)) {
    return [<Fragment key={keyPrefix}>{clean}</Fragment>];
  }

  const out: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(GLOBAL_TERM_REGEX.source, 'gi');

  while ((match = re.exec(clean)) !== null) {
    const matched = match[0];
    const idx = match.index;
    const key = matched.toLowerCase();
    const entry = findGlossaryTerm(matched);

    if (idx > lastIndex) {
      out.push(<Fragment key={`${keyPrefix}-t-${lastIndex}`}>{clean.slice(lastIndex, idx)}</Fragment>);
    }

    if (entry && !seenTerms.has(key)) {
      seenTerms.add(key);
      out.push(
        <GlossaryPill
          key={`${keyPrefix}-g-${idx}`}
          label={matched}
          entry={entry}
          isDark={isDark}
        />
      );
    } else {
      out.push(<Fragment key={`${keyPrefix}-w-${idx}`}>{matched}</Fragment>);
    }

    lastIndex = idx + matched.length;
  }

  if (lastIndex < clean.length) {
    out.push(<Fragment key={`${keyPrefix}-tail`}>{clean.slice(lastIndex)}</Fragment>);
  }

  return out;
}

function renderInlineSegments(
  input: string,
  keyPrefix: string,
  isDark: boolean,
  seenTerms: Set<string>,
  enableGlossary: boolean
): ReactNode[] {
  // Match **bold**, safe *italic* (letters inside, no spaces next to *), OR `code` spans
  const parts = input.split(
    /(\*\*(?:[^*`]|`[^`]*`|\*(?!\*))+?\*\*|`[^`]+?`|(?<!\S)\*[A-Za-z][^*`]{0,48}?[A-Za-z]\*(?=[\s.,;!?)]|$))/g
  );
  const nodes: ReactNode[] = [];

  parts.forEach((part, idx) => {
    if (!part) return;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const inner = part.slice(2, -2);
      nodes.push(
        <strong
          key={`${keyPrefix}-b-${idx}`}
          className={`font-extrabold ${isDark ? 'text-white' : 'text-[#1B2028]'}`}
        >
          {renderInlineSegments(inner, `${keyPrefix}-bi-${idx}`, isDark, seenTerms, enableGlossary)}
        </strong>
      );
      return;
    }

    if (part.startsWith('*') && part.endsWith('*') && !part.startsWith('**') && part.length > 2) {
      const inner = part.slice(1, -1);
      nodes.push(
        <em key={`${keyPrefix}-em-${idx}`} className="italic">
          {renderWordsWithGlossary(inner, `${keyPrefix}-emi-${idx}`, isDark, seenTerms, enableGlossary)}
        </em>
      );
      return;
    }

    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      const codeText = part.slice(1, -1);
      nodes.push(
        <code
          key={`${keyPrefix}-c-${idx}`}
          className={`mx-0.5 inline-block rounded-md px-1.5 py-0.5 font-mono text-[0.86em] font-semibold ${
            isDark
              ? 'bg-slate-800/90 text-sky-300'
              : 'bg-[#1B2028]/[0.06] text-[#006B7A]'
          }`}
        >
          {codeText}
        </code>
      );
      return;
    }

    nodes.push(
      ...renderWordsWithGlossary(part, `${keyPrefix}-p-${idx}`, isDark, seenTerms, enableGlossary)
    );
  });

  return nodes;
}

/**
 * Renders formatted lesson prose cleanly:
 * - Converts `inline code` to soft rounded chips (hides raw backticks)
 * - Converts **bold** (including bold wrapping `code`) to strong emphasis (hides raw asterisks)
 * - Prettifies ASCII arrows/operators in English prose
 * - Highlights first appearance of key beginner terms with inline glossary tooltips
 */
export function RichText({ text, isDark = false, enableGlossary = true }: RichTextProps) {
  if (!text) return null;
  const seenTerms = new Set<string>();
  return <>{renderInlineSegments(text, 'rt', isDark, seenTerms, enableGlossary)}</>;
}

/**
 * Splits a multi-sentence explanation cleanly into scannable bullet points
 * ONLY at genuine sentence breaks (outside backticks and parentheses).
 */
export function splitIntoScannablePoints(text: string): string[] {
  const points: string[] = [];
  let inBacktick = false;
  let parenDepth = 0;
  let start = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '`') {
      inBacktick = !inBacktick;
      continue;
    }
    if (inBacktick) continue;

    if (ch === '(') parenDepth++;
    else if (ch === ')' && parenDepth > 0) parenDepth--;

    if (parenDepth === 0 && (ch === '.' || ch === '!' || ch === '?')) {
      const next = text[i + 1];
      const next2 = text[i + 2];
      // Split only when followed by whitespace + uppercase/numbered/markdown/code start,
      // avoiding abbreviations like e.g., i.e., vs., or version numbers like 3.14
      const prevSlice = text.slice(Math.max(0, i - 4), i + 1).toLowerCase();
      const prevChar = i > 0 ? text[i - 1] : '';
      const isListNumber = ch === '.' && /\d/.test(prevChar) && (i === 1 || /\s|\*/.test(text[i - 2] ?? ''));
      const isAbbrev =
        prevSlice.endsWith('e.g.') ||
        prevSlice.endsWith('i.e.') ||
        prevSlice.endsWith('vs.') ||
        prevSlice.endsWith('ex.');

      if (!isAbbrev && !isListNumber && next === ' ' && next2 && /[A-Z0-9`*(]/.test(next2)) {
        const chunk = text.slice(start, i + 1).trim();
        if (chunk.length > 0) points.push(chunk);
        start = i + 2;
      }
    }
  }

  const tail = text.slice(start).trim();
  if (tail.length > 0) points.push(tail);
  return points.length > 0 ? points : [text];
}
