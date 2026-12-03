# Modern C++20 Mastery Studio

100% free, zero-server-cost Modern C++20 interactive learning platform designed for **Private GitHub + Cloudflare Pages + Cloudflare Access + Cloudflare Pages Functions**.

## Features Included (Phase 1 Vertical Slice)
- **Split-Pane IDE Studio** (45% Lesson / 55% Monaco Editor on desktop; stacked tabs on mobile)
- **In-Browser C++20 Compiler** via `@yowasp/clang` WebAssembly + `@bjorn3/browser_wasi_shim` in a Web Worker (supports multi-file `.hpp` + `.cpp`, custom `stdin`, and 3-tier automated tests)
- **Break It First + Predict-Before-Run** + **Academic vs. Modern C++20 Diff Cards**
- **Time-Travel Memory Scrubber** with colorblind-safe `[S]` Stack, `[H]` Heap, `[G]` Static, and `[!]` Leak/UB markers
- **Parsons Line-Ordering Drills** & **"Audit the AI" UB Minefield**
- **Deterministic Compiler Error Translator** + **Cloudflare Pages Function (`/api/ai`)** calling **Google Gemini Free Tier** (`GEMINI_API_KEY` stored as a server secret)
- **Local-First Progress (`localStorage` + `ts-fsrs` + Bug DNA)** with JSON Export/Import, Exam Freeze mode, Shareable URLs, and **Download CMake `.zip`**

## Local Development
```powershell
npm run dev
```

## Deploying to Cloudflare Pages (100% Free)
1. Push this repository to a **Private** repo on GitHub.
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select the repo:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Under **Settings → Variables and Secrets**, add `GEMINI_API_KEY` (from Google AI Studio, free tier).
4. Enable **Cloudflare Access (Zero Trust)** on your `*.pages.dev` URL (free for up to 50 users) so only your email login can access the site.
