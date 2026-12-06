import { translateCompilerError } from './errorTranslator';

const GEMINI_KEY_STORAGE = 'cpp_mastery_gemini_key_v1';
const GEMINI_SESSION_STORAGE = 'cpp_mastery_gemini_session_key_v1';

export type GeminiKeyStorageMode = 'local' | 'session' | 'none';

export function getSavedGeminiKey(): string {
  try {
    const sessionKey = sessionStorage.getItem(GEMINI_SESSION_STORAGE)?.trim();
    if (sessionKey) return sessionKey;
    return localStorage.getItem(GEMINI_KEY_STORAGE)?.trim() ?? '';
  } catch {
    return '';
  }
}

export function getGeminiKeyStorageMode(): GeminiKeyStorageMode {
  try {
    if (sessionStorage.getItem(GEMINI_SESSION_STORAGE)?.trim()) return 'session';
    if (localStorage.getItem(GEMINI_KEY_STORAGE)?.trim()) return 'local';
  } catch {
    // Ignore storage errors in private mode
  }
  return 'none';
}

export function clearSavedGeminiKey(): void {
  try {
    sessionStorage.removeItem(GEMINI_SESSION_STORAGE);
    localStorage.removeItem(GEMINI_KEY_STORAGE);
  } catch {
    // Ignore storage errors in private mode
  }
}

export function setSavedGeminiKey(
  key: string,
  mode: 'local' | 'session' = 'local'
): void {
  try {
    const clean = key.trim();
    clearSavedGeminiKey();
    if (!clean) return;
    if (mode === 'session') {
      sessionStorage.setItem(GEMINI_SESSION_STORAGE, clean);
    } else {
      localStorage.setItem(GEMINI_KEY_STORAGE, clean);
    }
  } catch {
    // Ignore storage errors in private mode
  }
}

export function isStaticHostWithoutProxy(): boolean {
  if (typeof window === 'undefined') return true;
  const host = window.location.hostname;
  return host.endsWith('github.io') || host === 'localhost' || host === '127.0.0.1';
}

export interface AiTutorRequest {
  mode: 'explain_error' | 'feynman';
  chapterTitle: string;
  prompt: string;
  code: string;
  compilerOutput?: string;
  userExplanation?: string;
  rubricKeywords?: string[];
}

export interface AiTutorResponse {
  ok: boolean;
  reply: string;
  source: 'gemini-key' | 'cloudflare-proxy' | 'offline-hint';
}

function buildOfflineSmartHint(req: AiTutorRequest): string {
  if (req.mode === 'explain_error' && req.compilerOutput) {
    const t = translateCompilerError(req.compilerOutput);
    if (t) {
      return `${t.headline}${t.lineNumber ? ` (Line ${t.lineNumber})` : ''}: ${t.explanation} Tip: ${t.fix}`;
    }
    return `Check syntax, missing semicolons/colons, and variable types near the reported line. (Optional: add your free Gemini API key in Settings ⚙ for live AI explanation.)`;
  }
  const missing = (req.rubricKeywords ?? []).filter(
    (kw) => !(req.userExplanation ?? '').toLowerCase().includes(kw.toLowerCase())
  );
  if (missing.length > 0) {
    return `Good start! To strengthen your explanation for ${req.chapterTitle}, try weaving in: ${missing.slice(0, 3).join(', ')}. (Optional: add your free Gemini API key in Settings ⚙ for live AI grading.)`;
  }
  return `Solid coverage of the core concepts in ${req.chapterTitle}! Double-check edge cases and time/memory trade-offs. (Optional: add your free Gemini API key in Settings ⚙ for live AI grading.)`;
}

export async function requestAiTutorHelp(req: AiTutorRequest): Promise<AiTutorResponse> {
  const userKey = getSavedGeminiKey();

  const systemText =
    req.mode === 'explain_error'
      ? `You are a concise C++/Python debugging tutor. Topic: ${req.chapterTitle}. Explain the compiler/runtime error in 2 crisp sentences and suggest how to fix it without writing the whole solution.\n\nCode:\n${req.code.slice(0, 1800)}\n\nOutput:\n${(req.compilerOutput ?? '').slice(0, 1200)}`
      : `You are a Socratic CS tutor. Topic: ${req.chapterTitle}. Question: ${req.prompt}\nStudent explanation: ${req.userExplanation ?? ''}\nReply in 2–3 encouraging sentences: state what is right and ask 1 short guiding question if any nuance is missing.`;

  if (userKey) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(userKey)}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: systemText }] }],
          generationConfig: { maxOutputTokens: 220, temperature: 0.3 },
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return { ok: true, reply: text, source: 'gemini-key' };
      }
    } catch {
      // Fall through cleanly
    }
  }

  if (typeof window !== 'undefined' && !window.location.hostname.endsWith('github.io')) {
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req),
      });
      if (res.ok) {
        const data = (await res.json()) as { reply?: string };
        if (data.reply) return { ok: true, reply: data.reply, source: 'cloudflare-proxy' };
      }
    } catch {
      // Fall through to deterministic offline hint
    }
  }

  return {
    ok: false,
    reply: buildOfflineSmartHint(req),
    source: 'offline-hint',
  };
}
