import { useState } from 'react';
import { Check, Copy, MessageSquare } from 'lucide-react';
import type { FeynmanPrompt } from '../types/curriculum';
import { RichText } from './RichText';

interface FeynmanGateProps {
  chapterTitle: string;
  feynman: FeynmanPrompt;
  checked: boolean;
  onMarkChecked: () => void;
  currentCode: string;
  compilerOutput: string;
  isDark: boolean;
}

export function FeynmanGate({
  chapterTitle,
  feynman,
  checked,
  onMarkChecked,
  currentCode,
  compilerOutput,
  isDark,
}: FeynmanGateProps) {
  const [answer, setAnswer] = useState('');
  const [aiReply, setAiReply] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const matchedKeywords = feynman.rubricKeywords.filter((kw) =>
    answer.toLowerCase().includes(kw.toLowerCase())
  );

  const askCloudflareAi = async () => {
    if (!answer.trim()) return;
    setLoading(true);
    setAiError(null);
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'feynman',
          chapterTitle,
          prompt: feynman.question,
          userExplanation: answer,
          code: currentCode,
          compilerOutput,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        fallbackHint?: string;
      };
      if (!res.ok) {
        setAiError(data.error || data.fallbackHint || 'AI endpoint unavailable locally.');
      } else {
        setAiReply(data.reply ?? 'No reply.');
        onMarkChecked();
      }
    } catch {
      setAiError(
        'Could not reach /api/ai (normal under plain `vite` dev—connects to Gemini automatically once published on Cloudflare Pages!).'
      );
    } finally {
      setLoading(false);
    }
  };

  const copyPrompt = async () => {
    const prompt = [
      `Topic: ${chapterTitle}`,
      `Question: ${feynman.question}`,
      `My explanation: ${answer || '(drafting)'}`,
      'Review my 2-sentence explanation Socratically—tell me what is right and ask 1 guiding question if anything is missing.',
    ].join('\n\n');
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`ink-card-sm rounded-2xl p-4 ${
        isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-[#1B2028]'
      }`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <h4 className="inline-flex items-center gap-1.5 text-sm font-extrabold">
          <MessageSquare className="h-4 w-4 text-[#00A3B8]" />
          Optional Feynman Check
        </h4>
        {checked && (
          <span className="rounded-full bg-[#00A3B8]/15 px-2.5 py-0.5 text-xs font-bold text-[#00A3B8]">
            Reviewed
          </span>
        )}
      </div>
      <p className="mb-3 text-xs opacity-80">
        <RichText text={feynman.question} isDark={isDark} />
      </p>

      <textarea
        rows={3}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Write 2 clear sentences in your own words..."
        className={`w-full rounded-xl border-2 border-[#1B2028]/25 p-2.5 text-xs focus:border-[#00A3B8] focus:outline-none ${
          isDark ? 'bg-slate-950 text-slate-100' : 'bg-[#FFFBF7] text-[#1B2028]'
        }`}
      />

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onMarkChecked}
          disabled={!answer.trim()}
          className="ink-card-sm rounded-xl bg-[#00A3B8] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
        >
          Self-Check Rubric ({matchedKeywords.length}/{feynman.rubricKeywords.length} concepts)
        </button>

        <button
          type="button"
          onClick={askCloudflareAi}
          disabled={!answer.trim() || loading}
          className="ink-card-sm rounded-xl bg-[#FFD5C8] px-3 py-1.5 text-xs font-bold text-[#1B2028] disabled:opacity-40"
        >
          {loading ? 'Asking Gemini Tutor...' : 'Ask Socratic AI (/api/ai)'}
        </button>

        <button
          type="button"
          onClick={copyPrompt}
          className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028]/25 px-2.5 py-1.5 text-xs font-semibold hover:border-[#1B2028]"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[#00A3B8]" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied!' : 'Copy Free AI Prompt'}
        </button>
      </div>

      {checked && (
        <ul
          className={`mt-3 space-y-1 rounded-xl border-2 border-[#1B2028]/20 p-3 text-xs ${
            isDark ? 'bg-slate-950 text-slate-300' : 'bg-[#FFF3EE] text-[#1B2028]'
          }`}
        >
          {feynman.sampleChecklist.map((item) => (
            <li key={item}>
              • <RichText text={item} isDark={isDark} />
            </li>
          ))}
        </ul>
      )}

      {aiReply && (
        <div className="mt-3 rounded-xl border-2 border-[#00A3B8] bg-[#E6F8FA] p-3 text-xs leading-relaxed text-[#1B2028]">
          {aiReply}
        </div>
      )}

      {aiError && <p className="mt-2.5 text-xs font-medium text-[#F46B45]">{aiError}</p>}
    </div>
  );
}
