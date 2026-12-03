interface Env {
  GEMINI_API_KEY?: string;
}

interface AiRequestBody {
  mode: 'feynman' | 'hint' | 'explain_error';
  chapterTitle: string;
  prompt: string;
  code?: string;
  compilerOutput?: string;
  userExplanation?: string;
}

const GEMINI_MODEL = 'gemini-2.5-flash';

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

function buildSystemInstruction(mode: AiRequestBody['mode']): string {
  if (mode === 'feynman') {
    return [
      'You are a concise, Socratic Modern C++20 tutor evaluating a learner’s 2-sentence explanation.',
      'Never lecture at length. Praise what is accurate in 1 sentence, then ask 1 sharp guiding question if a key detail is missing (e.g. lifetime, ownership, UB, or complexity), or confirm mastery if complete.',
    ].join(' ');
  }
  if (mode === 'explain_error') {
    return [
      'You are a Modern C++20 compiler diagnostic translator.',
      'Translate the compiler error into: (1) a 1-sentence plain-English cause, and (2) a 1-sentence concrete fix pointing to the offending construct. Do not rewrite the whole solution.',
    ].join(' ');
  }
  return [
    'You are a Socratic Modern C++20 tutor.',
    'Give only the next smallest conceptual hint grounded in the learner’s code and compiler output.',
    'Do NOT give the full corrected solution code unless asked explicitly after multiple hints.',
  ].join(' ');
}

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  const apiKey = context.env.GEMINI_API_KEY;
  if (!apiKey) {
    return jsonResponse(
      {
        error: 'GEMINI_API_KEY is not configured yet.',
        fallbackHint:
          'Add GEMINI_API_KEY to .dev.vars (local) or Cloudflare Pages Secret Environment Variables, or use the "Copy Prompt" fallback.',
      },
      503
    );
  }

  let body: AiRequestBody;
  try {
    body = (await context.request.json()) as AiRequestBody;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  if (!body.prompt || typeof body.prompt !== 'string') {
    return jsonResponse({ error: 'Missing prompt.' }, 400);
  }

  const userContent = [
    `Chapter: ${body.chapterTitle || 'Modern C++'}`,
    body.code ? `Learner Code:\n\`\`\`cpp\n${body.code.slice(0, 6000)}\n\`\`\`` : '',
    body.compilerOutput
      ? `Compiler / Runtime Output:\n\`\`\`\n${body.compilerOutput.slice(0, 3000)}\n\`\`\``
      : '',
    body.userExplanation ? `Learner Explanation:\n${body.userExplanation.slice(0, 1500)}` : '',
    `Request: ${body.prompt.slice(0, 1500)}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: buildSystemInstruction(body.mode) }],
          },
          contents: [{ role: 'user', parts: [{ text: userContent }] }],
          generationConfig: {
            temperature: 0.35,
            maxOutputTokens: 350,
          },
        }),
      }
    );

    if (res.status === 429) {
      return jsonResponse(
        {
          error: 'Gemini Free Tier rate limit reached (429). Wait a moment or use the offline Error Translator / Copy Prompt button.',
        },
        429
      );
    }

    if (!res.ok) {
      return jsonResponse(
        { error: `Gemini API returned HTTP ${res.status}.` },
        502
      );
    }

    const payload = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const reply =
      payload.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? '')
        .join('')
        .trim() || 'No response generated.';

    return jsonResponse({ reply, model: GEMINI_MODEL });
  } catch {
    return jsonResponse({ error: 'Network error reaching Gemini API.' }, 502);
  }
};
