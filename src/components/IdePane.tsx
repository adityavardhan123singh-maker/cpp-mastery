import { useEffect, useRef, useState } from 'react';
import Editor, { type OnMount } from '@monaco-editor/react';
import JSZip from 'jszip';
import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Eye,
  Keyboard,
  Lightbulb,
  MoreHorizontal,
  Play,
  Plus,
  RotateCcw,
  Share2,
  ShieldAlert,
  Square,
  Star,
  Terminal,
  Trash2,
  XCircle,
} from 'lucide-react';
import type { AttemptRecord, LessonData, TestCase } from '../types/curriculum';
import {
  cancelActiveCppRun,
  prewarmCppCompiler,
  runCppInBrowser,
  type CompileAndRunResult,
} from '../engine/cppCompiler';
import {
  cancelActivePythonRun,
  prewarmPythonRunner,
  runPythonInBrowser,
} from '../engine/pythonRunner';
import { detectLogicTraps, translateCompilerError } from '../engine/errorTranslator';
import { getSavedGeminiKey, requestAiTutorHelp } from '../engine/aiAssistant';
import { generateClozeStarter } from '../data/misconceptions';
import { RichText } from './RichText';

export interface TestsPassedMeta {
  usedSolutionPreview: boolean;
  usedCloze: boolean;
  cleanFirstTry: boolean;
  bugRedemption: boolean;
  elapsedMs: number;
}

interface IdePaneProps {
  lesson: LessonData;
  files: Record<string, string>;
  bestTimeMs?: number;
  attemptHistory?: AttemptRecord[];
  customTests?: TestCase[];
  isPlayground?: boolean;
  onChangePlaygroundLang?: (lang: 'cpp' | 'python') => void;
  strictWarnings?: boolean;
  onToggleStrictWarnings?: () => void;
  isDark: boolean;
  ligatures: boolean;
  onToggleLigatures: () => void;
  onChangeFile: (filename: string, content: string) => void;
  onResetFiles: () => void;
  onAddCustomTest?: (tc: TestCase) => void;
  onRemoveCustomTest?: (id: string) => void;
  onCompilerOutputChange: (out: string) => void;
  onTestsFailed: () => void;
  onTestsPassed: (meta: TestsPassedMeta) => string;
}

function visualizeWhitespace(s: string): string {
  return normalizeOut(s).replace(/\n/g, '↵\n');
}

interface TestOutcome {
  test: TestCase;
  passed: boolean;
  actualStdout: string;
  stderr: string;
  durationMs: number;
}

function normalizeOut(s: string): string {
  return s.replace(/\r\n/g, '\n').trimEnd();
}

export function IdePane({
  lesson,
  files,
  attemptHistory = [],
  customTests = [],
  isPlayground = false,
  onChangePlaygroundLang,
  strictWarnings = false,
  onToggleStrictWarnings,
  isDark,
  ligatures,
  onToggleLigatures,
  onChangeFile,
  onResetFiles,
  onAddCustomTest,
  onRemoveCustomTest,
  onCompilerOutputChange,
  onTestsFailed,
  onTestsPassed,
}: IdePaneProps) {
  const isPython = lesson.language === 'python';
  const fileNames = Object.keys(files);
  const [activeFile, setActiveFile] = useState<string>(
    fileNames[0] ?? (isPython ? 'main.py' : 'main.cpp')
  );
  const [customStdin, setCustomStdin] = useState(
    lesson.challenge.testCases[0]?.stdin ?? ''
  );
  const [newTestLabel, setNewTestLabel] = useState('');
  const [newTestStdin, setNewTestStdin] = useState('');
  const [newTestExpected, setNewTestExpected] = useState('');
  const [showTouchKeys, setShowTouchKeys] = useState(false);
  const [showStdin, setShowStdin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [downloadPct, setDownloadPct] = useState<number | null>(null);
  const [runResult, setRunResult] = useState<CompileAndRunResult | null>(null);
  const [testOutcomes, setTestOutcomes] = useState<TestOutcome[] | null>(null);
  const [showRawStderr, setShowRawStderr] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [hintTier, setHintTier] = useState<0 | 1 | 2 | 3>(0);
  const [expandPrompt, setExpandPrompt] = useState(false);
  const [usedSolutionThisRun, setUsedSolutionThisRun] = useState(false);
  const [usedClozeThisRun, setUsedClozeThisRun] = useState(false);
  const [hadFailure, setHadFailure] = useState(false);
  const [winBanner, setWinBanner] = useState<string | null>(null);
  const [aiErrorHelp, setAiErrorHelp] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const labStartRef = useRef<number>(Date.now());

  useEffect(() => {
    const names = Object.keys(files);
    if (!names.includes(activeFile)) {
      setActiveFile(names[0] ?? (isPython ? 'main.py' : 'main.cpp'));
    }
  }, [files, activeFile, isPython]);

  useEffect(() => {
    labStartRef.current = Date.now();
    setCustomStdin(lesson.challenge.testCases[0]?.stdin ?? '');
    setRunResult(null);
    setTestOutcomes(null);
    setAiErrorHelp(null);
    setShowSolution(false);
    setHintTier(0);
    setExpandPrompt(false);
    setUsedSolutionThisRun(false);
    setUsedClozeThisRun(false);
    setHadFailure(false);
    setWinBanner(null);
    setMenuOpen(false);
  }, [lesson.id]);

  // Idle runtime pre-warming so first Run starts faster
  useEffect(() => {
    const warm = () => {
      if (isPython) prewarmPythonRunner();
      else prewarmCppCompiler();
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(warm);
      return () => {
        if ('cancelIdleCallback' in window) {
          (window as unknown as { cancelIdleCallback: (h: number) => void }).cancelIdleCallback(id);
        }
      };
    }
    const tid = window.setTimeout(warm, 1400);
    return () => window.clearTimeout(tid);
  }, [isPython]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 1800);
  };

  const hintTexts = [
    lesson.memoryHooks[0]?.answer ?? lesson.keyTakeaways[0],
    lesson.drawers.oaPatterns[0] ??
      `Check edge case: ${lesson.challenge.testCases[1]?.label ?? 'empty/boundary input'}.`,
    lesson.parsons.correctOrder.map((i) => lesson.parsons.lines[i]).join('\n'),
  ];

  const allTestCases = [...lesson.challenge.testCases, ...customTests];

  const execute = async (mode: 'custom' | 'judge') => {
    setRunning(true);
    setAiErrorHelp(null);
    setWinBanner(null);
    setStatusMsg(
      isPython
        ? 'Preparing Python 3.12 runtime (Pyodide)...'
        : 'Preparing Classic C++ compiler...'
    );
    setDownloadPct(null);

    const testRuns =
      mode === 'custom'
        ? [{ id: 'custom', stdin: customStdin }]
        : allTestCases.map((tc) => ({ id: tc.id, stdin: tc.stdin }));

    const res = isPython
      ? await runPythonInBrowser(files, testRuns, {
          onStatus: (msg) => setStatusMsg(msg),
          onProgress: (pct) => setDownloadPct(pct),
        })
      : await runCppInBrowser(
          files,
          testRuns,
          {
            onStatus: (msg) => setStatusMsg(msg),
            onProgress: (pct) => setDownloadPct(pct),
          },
          undefined,
          { strictWarnings }
        );

    setRunning(false);
    setStatusMsg(null);
    setDownloadPct(null);
    setRunResult(res);

    const combinedOut = [
      res.compilerStderr,
      ...res.runs.map((r) => r.stdout || r.stderr),
    ]
      .filter(Boolean)
      .join('\n');
    onCompilerOutputChange(combinedOut);

    if (mode === 'judge' && res.compileSuccess) {
      const outcomes: TestOutcome[] = allTestCases.map((tc) => {
        const run = res.runs.find((r) => r.id === tc.id);
        const actual = run?.stdout ?? '';
        const passed =
          run?.exitCode === 0 &&
          normalizeOut(actual) === normalizeOut(tc.expectedStdout);
        return {
          test: tc,
          passed,
          actualStdout: actual,
          stderr: run?.stderr ?? '',
          durationMs: run?.durationMs ?? 0,
        };
      });
      setTestOutcomes(outcomes);
      if (outcomes.some((o) => !o.passed)) {
        setHadFailure(true);
        onTestsFailed();
      } else {
        const banner = onTestsPassed({
          usedSolutionPreview: usedSolutionThisRun,
          usedCloze: usedClozeThisRun,
          cleanFirstTry: !hadFailure && !res.compilerStderr.trim(),
          bugRedemption: hadFailure,
          elapsedMs: Date.now() - labStartRef.current,
        });
        setWinBanner(banner);
        setHadFailure(false);
      }
    } else {
      setTestOutcomes(null);
      if (!res.compileSuccess) {
        setHadFailure(true);
        onTestsFailed();
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.altKey && e.key === 'Enter') || e.key === 'F9') {
        e.preventDefault();
        if (!running) void execute('custom');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleEditorMount: OnMount = (editor) => {
    editorRef.current = editor;
  };

  const jumpToLine = (line: number) => {
    if (!editorRef.current) return;
    editorRef.current.revealLineInCenter(line);
    editorRef.current.setPosition({ lineNumber: line, column: 1 });
    editorRef.current.focus();
  };

  const translated = runResult?.compilerStderr
    ? translateCompilerError(runResult.compilerStderr)
    : null;

  const hasUserKey = Boolean(getSavedGeminiKey());

  const insertSymbolAtCursor = (snippet: string) => {
    const editor = editorRef.current;
    if (!editor) {
      onChangeFile(activeFile, (files[activeFile] ?? '') + snippet);
      return;
    }
    const sel = editor.getSelection();
    if (!sel) return;
    editor.executeEdits('mobile-keys', [
      { range: sel, text: snippet, forceMoveMarkers: true },
    ]);
    editor.focus();
  };

  const askAiForError = async () => {
    if (!runResult?.compilerStderr) return;
    setAiLoading(true);
    const res = await requestAiTutorHelp({
      mode: 'explain_error',
      chapterTitle: lesson.title,
      prompt: 'Translate this compiler error into a concise 2-line fix.',
      code: files[activeFile] ?? '',
      compilerOutput: runResult.compilerStderr,
    });
    setAiErrorHelp(res.reply);
    setAiLoading(false);
  };

  const downloadCmakeZip = async () => {
    const zip = new JSZip();
    const sources = Object.keys(files).filter((f) => f.endsWith('.cpp'));
    const cmake = [
      'cmake_minimum_required(VERSION 3.16)',
      `project(${lesson.id.replace('-', '_')} LANGUAGES CXX)`,
      'set(CMAKE_CXX_STANDARD 20)',
      'set(CMAKE_CXX_STANDARD_REQUIRED ON)',
      `add_executable(app ${sources.join(' ')})`,
      'target_compile_options(app PRIVATE -Wall -Wextra -fsanitize=address,undefined)',
      'target_link_options(app PRIVATE -fsanitize=address,undefined)',
    ].join('\n');

    zip.file('CMakeLists.txt', cmake);
    for (const [name, content] of Object.entries(files)) {
      zip.file(name, content);
    }

    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lesson.id}-cmake-project.zip`;
    a.click();
    URL.revokeObjectURL(url);
    setMenuOpen(false);
  };

  const copyShareUrl = async () => {
    const payload = btoa(
      unescape(encodeURIComponent(JSON.stringify({ chapterId: lesson.id, files })))
    );
    const url = `${window.location.origin}${window.location.pathname}#share=${payload}`;
    await navigator.clipboard.writeText(url);
    showToast('Share link copied');
    setMenuOpen(false);
  };

  const copyLocalCmd = async () => {
    await navigator.clipboard.writeText(lesson.challenge.localSanitizerCommand);
    showToast(isPython ? 'Copied python3 command' : 'Copied local g++ command');
    setMenuOpen(false);
  };

  const downloadProject = async () => {
    if (isPython) {
      const entry = Object.keys(files)[0] ?? 'main.py';
      const blob = new Blob([files[entry] ?? ''], { type: 'text/x-python' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${lesson.id}-${entry}`;
      a.click();
      URL.revokeObjectURL(url);
      setMenuOpen(false);
      return;
    }
    await downloadCmakeZip();
  };

  return (
    <div
      className={`ink-card flex h-full flex-col overflow-hidden rounded-2xl ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-white text-[#1B2028]'
      }`}
    >
      {/* Clean Header with Progressive Hint Button */}
      <div
        className={`relative flex items-center justify-between gap-3 border-b-2 px-4 py-3 ${
          isDark
            ? 'border-slate-800 bg-slate-900'
            : 'border-[#1B2028] bg-[#FFF3EE]'
        }`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-sm font-extrabold">
              {isPlayground ? 'Free-Play Sandbox Playground' : lesson.challenge.title}
            </h3>
            {isPlayground && onChangePlaygroundLang && (
              <div className="inline-flex rounded-lg border border-[#1B2028]/20 bg-white/80 p-0.5 text-[11px] font-extrabold text-[#1B2028]">
                {(['cpp', 'python'] as const).map((langOpt) => (
                  <button
                    key={langOpt}
                    type="button"
                    onClick={() => onChangePlaygroundLang(langOpt)}
                    className={`rounded-md px-2 py-0.5 ${
                      (langOpt === 'python') === isPython
                        ? 'bg-[#F46B45] text-white'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    {langOpt === 'cpp' ? 'C++20' : 'Python 3'}
                  </button>
                ))}
              </div>
            )}
          </div>
          {isPlayground ? (
            <p className="mt-0.5 text-xs opacity-75">
              Write any {isPython ? 'Python 3' : 'C++20'} program freely — use Input (stdin) below and click Run.
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setExpandPrompt((v) => !v)}
              title="Tap to expand/collapse full task instructions"
              className="mt-0.5 block w-full text-left text-xs leading-snug opacity-80 hover:opacity-100"
            >
              <span className={expandPrompt ? 'whitespace-pre-line' : 'line-clamp-2'}>
                <RichText text={lesson.challenge.prompt} isDark={isDark} enableGlossary={false} />
              </span>
            </button>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {toast && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#00A3B8] px-2.5 py-0.5 text-[11px] font-bold text-white">
              <Check className="h-3 w-3" /> {toast}
            </span>
          )}

          {/* 2-Blank Guided Cloze Starter */}
          {!isPlayground && (
            <button
              type="button"
              onClick={() => {
                const cloze = generateClozeStarter(
                  lesson.challenge.solutionCode,
                  isPython ? 'python' : 'cpp'
                );
                setUsedClozeThisRun(true);
                onChangeFile(activeFile, cloze);
                showToast('2-Blank Guided Mode loaded');
              }}
              title="Load code with just 2 key lines blanked out"
              className={`hidden items-center gap-1 rounded-xl border px-2.5 py-1 text-xs font-bold transition-colors sm:inline-flex ${
                usedClozeThisRun
                  ? 'border-[#00A3B8] bg-[#E6F8FA] text-[#007E90]'
                  : isDark
                    ? 'border-slate-700 bg-slate-950 hover:border-sky-400'
                    : 'border-[#1B2028]/20 bg-white hover:border-[#00A3B8]'
              }`}
            >
              <span>2-Blank</span>
            </button>
          )}

          {/* 3-Tier Socratic Hint Ladder Button (preserves Flow State!) */}
          {!isPlayground && (
            <button
              type="button"
              onClick={() => setHintTier((t) => (t < 3 ? ((t + 1) as 0 | 1 | 2 | 3) : 0))}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-xs font-bold transition-colors ${
                hintTier > 0
                  ? 'border-[#1B2028] bg-[#FFD5C8] text-[#1B2028]'
                  : isDark
                    ? 'border-slate-700 bg-slate-950 hover:border-amber-400'
                    : 'border-[#1B2028]/20 bg-white hover:border-[#F46B45]'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5 text-[#F46B45]" />
              <span>Hint ({hintTier}/3)</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Editor tools"
            className={`rounded-xl border p-1.5 ${
              isDark
                ? 'border-slate-700 hover:bg-slate-800'
                : 'border-[#1B2028]/20 bg-white hover:border-[#1B2028]'
            }`}
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>

          {menuOpen && (
            <div
              className={`ink-card absolute right-3 top-12 z-40 w-52 space-y-1 rounded-2xl p-2 text-xs ${
                isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-[#1B2028]'
              }`}
            >
              {!isPlayground && (
                <button
                  type="button"
                  onClick={() => {
                    if (!showSolution) setUsedSolutionThisRun(true);
                    setShowSolution((s) => !s);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {showSolution ? 'Hide Solution' : 'Reveal Solution'}
                </button>
              )}
              {!isPython && onToggleStrictWarnings && (
                <button
                  type="button"
                  onClick={() => {
                    onToggleStrictWarnings();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldAlert className="h-3.5 w-3.5 text-[#F46B45]" /> Strict (-Werror)
                  </span>
                  <span>{strictWarnings ? 'On' : 'Off'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={copyShareUrl}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
              >
                <Share2 className="h-3.5 w-3.5" /> Copy Share Link
              </button>
              <button
                type="button"
                onClick={downloadProject}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
              >
                <Download className="h-3.5 w-3.5" />{' '}
                {isPython ? 'Download main.py' : 'Download CMake .zip'}
              </button>
              <button
                type="button"
                onClick={copyLocalCmd}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
              >
                <Copy className="h-3.5 w-3.5" />{' '}
                {isPython ? 'Copy python3 Cmd' : 'Copy g++ Cmd'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onToggleLigatures();
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
              >
                <span>Font Ligatures</span>
                <span>{ligatures ? 'On' : 'Off'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowTouchKeys((v) => !v);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold hover:bg-[#FFE8E0] hover:text-[#1B2028]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Keyboard className="h-3.5 w-3.5" /> Touch Symbol Keys
                </span>
                <span>{showTouchKeys ? 'On' : 'Auto'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetFiles();
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold text-[#F46B45] hover:bg-[#FFE8E0]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Starter Code
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Progressive 3-Tier Hint Drawer */}
      {hintTier > 0 && (
        <div
          className={`border-b px-4 py-2.5 text-xs ${
            isDark
              ? 'border-slate-800 bg-slate-900/90 text-amber-100'
              : 'border-[#1B2028]/10 bg-[#FFF8F0] text-[#1B2028]'
          }`}
        >
          <div className="flex items-center justify-between gap-2 font-extrabold text-[#F46B45]">
            <span>
              Hint {hintTier}/3 ·{' '}
              {hintTier === 1
                ? 'Concept Nudge'
                : hintTier === 2
                  ? 'Edge Case / Trap Check'
                  : 'Pattern Skeleton'}
            </span>
            <button
              type="button"
              onClick={() => setHintTier(0)}
              className="text-[11px] underline opacity-75 hover:opacity-100"
            >
              Hide
            </button>
          </div>
          {hintTier === 3 ? (
            <div className="mt-1.5 space-y-1.5">
              <pre className="max-h-24 overflow-auto rounded-lg bg-black/5 p-2 font-mono text-[11px]">
                {hintTexts[2]}
              </pre>
              <button
                type="button"
                onClick={() => {
                  onChangeFile(activeFile, hintTexts[2]);
                  showToast('Guided pattern loaded');
                }}
                className="rounded-lg bg-[#00A3B8] px-2.5 py-1 text-[11px] font-bold text-white"
              >
                Use as Guided Scaffold →
              </button>
            </div>
          ) : (
            <p className="mt-1 opacity-90">
              <RichText text={hintTexts[hintTier - 1]} isDark={isDark} enableGlossary={false} />
            </p>
          )}
        </div>
      )}

      {/* File Tabs */}
      <div
        className={`flex items-center justify-between border-b px-4 py-1.5 ${
          isDark
            ? 'border-slate-800 bg-slate-950'
            : 'border-[#1B2028]/10 bg-[#FFFBF7]'
        }`}
      >
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {fileNames.map((fname) => (
            <button
              key={fname}
              type="button"
              onClick={() => setActiveFile(fname)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                fname === activeFile
                  ? 'bg-[#F46B45] text-white'
                  : 'opacity-65 hover:opacity-100'
              }`}
            >
              {fname}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          {!isPlayground && attemptHistory.length > 0 && (
            <span
              title={`Last ${attemptHistory.length} passes`}
              className="hidden rounded-full bg-black/5 px-2 py-0.5 font-bold opacity-80 sm:inline-block"
            >
              {attemptHistory.length}× solved
            </span>
          )}
          {!isPython && strictWarnings && (
            <span className="rounded-full bg-[#FFE8E0] px-2 py-0.5 font-bold text-[#D94E28]">
              -Werror
            </span>
          )}
          <span className="opacity-60">
            {isPython ? 'Python 3.12 · Pyodide' : 'Classic C++ · Clang'}
          </span>
        </div>
      </div>

      {showSolution && (
        <pre
          className={`max-h-40 overflow-auto border-b p-3 font-mono text-[11px] ${
            isDark
              ? 'border-slate-800 bg-slate-950 text-emerald-300'
              : 'border-[#1B2028]/10 bg-[#E6F8FA] text-[#1B2028]'
          }`}
        >
          {lesson.challenge.solutionCode}
        </pre>
      )}

      {/* Spacious Monaco Editor */}
      <div className="min-h-[280px] flex-1">
        <Editor
          height="100%"
          language={isPython ? 'python' : 'cpp'}
          theme={isDark ? 'vs-dark' : 'vs'}
          value={files[activeFile] ?? ''}
          onChange={(val) => onChangeFile(activeFile, val ?? '')}
          onMount={handleEditorMount}
          options={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 13,
            fontLigatures: ligatures,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 14 },
          }}
        />
      </div>

      {/* Mobile / Touch Quick-Symbol Bar */}
      <div
        className={`${showTouchKeys ? 'flex' : 'flex md:hidden'} items-center gap-1 overflow-x-auto border-t px-3 py-1.5 font-mono text-xs ${
          isDark
            ? 'border-slate-800 bg-slate-900 text-slate-100'
            : 'border-[#1B2028]/10 bg-[#FFF3EE] text-[#1B2028]'
        }`}
      >
        {(isPython
          ? ['    ', ':', '()', '[]', '{}', '""', '==', '!=', '#', 'def ']
          : ['  ', ';', '{}', '()', '[]', '->', '::', '<<', '""', 'cout << ']
        ).map((sym) => (
          <button
            key={sym}
            type="button"
            onClick={() => insertSymbolAtCursor(sym)}
            className={`shrink-0 rounded-lg border px-2.5 py-1 font-bold active:scale-95 ${
              isDark
                ? 'border-slate-700 bg-slate-800'
                : 'border-[#1B2028]/20 bg-white'
            }`}
          >
            {sym === '    ' || sym === '  ' ? 'Tab' : sym.trim()}
          </button>
        ))}
      </div>

      {/* Minimal Action & Output Footer */}
      <div
        className={`border-t-2 p-3.5 ${
          isDark
            ? 'border-slate-800 bg-slate-950'
            : 'border-[#1B2028] bg-[#FFFBF7]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={running}
              onClick={() => void execute('custom')}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] px-3.5 py-1.5 text-xs font-bold text-white hover:opacity-95 disabled:opacity-50"
            >
              <Play className="h-3.5 w-3.5" />
              {running ? 'Running...' : 'Run'}
            </button>
            {running && (
              <button
                type="button"
                onClick={() => {
                  if (isPython) cancelActivePythonRun();
                  else cancelActiveCppRun();
                  setRunning(false);
                  setStatusMsg(null);
                  setDownloadPct(null);
                }}
                className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028] bg-red-600 px-3 py-1.5 text-xs font-extrabold text-white hover:opacity-95"
              >
                <Square className="h-3 w-3 fill-white" /> Stop
              </button>
            )}
            {!isPlayground && (
              <button
                type="button"
                disabled={running}
                onClick={() => void execute('judge')}
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1B2028] bg-[#F46B45] px-3.5 py-1.5 text-xs font-bold text-white hover:opacity-95 disabled:opacity-50"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Test ({allTestCases.length})
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowStdin((s) => !s)}
            className="inline-flex items-center gap-1 text-xs font-semibold opacity-70 hover:opacity-100"
          >
            {showStdin ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
            Input &amp; Custom Tests {customTests.length > 0 ? `(+${customTests.length})` : ''}
          </button>
        </div>

        {showStdin && (
          <div className="mt-2.5 space-y-2.5">
            <div>
              <div className="mb-1 text-[11px] font-bold opacity-75">
                Custom Run Stdin (used by Run button)
              </div>
              <textarea
                rows={2}
                value={customStdin}
                onChange={(e) => setCustomStdin(e.target.value)}
                placeholder="Enter stdin lines for Run..."
                className={`w-full rounded-xl border p-2 font-mono text-xs focus:border-[#00A3B8] focus:outline-none ${
                  isDark
                    ? 'border-slate-700 bg-slate-900 text-slate-100'
                    : 'border-[#1B2028]/20 bg-white text-[#1B2028]'
                }`}
              />
            </div>

            {onAddCustomTest && (
              <div
                className={`rounded-xl border p-2.5 text-xs ${
                  isDark ? 'border-slate-800 bg-slate-900/70' : 'border-[#1B2028]/15 bg-white'
                }`}
              >
                <div className="mb-1.5 font-extrabold text-[#00A3B8]">
                  + Add Custom Test Case ({customTests.length} added)
                </div>
                <div className="grid gap-1.5 sm:grid-cols-3">
                  <input
                    value={newTestLabel}
                    onChange={(e) => setNewTestLabel(e.target.value)}
                    placeholder="Label (e.g. Zero edge)"
                    className={`rounded-lg border px-2 py-1 font-mono text-[11px] ${
                      isDark ? 'border-slate-700 bg-slate-950' : 'border-[#1B2028]/20 bg-[#FFFBF7]'
                    }`}
                  />
                  <input
                    value={newTestStdin}
                    onChange={(e) => setNewTestStdin(e.target.value)}
                    placeholder="Stdin (use \n for newline)"
                    className={`rounded-lg border px-2 py-1 font-mono text-[11px] ${
                      isDark ? 'border-slate-700 bg-slate-950' : 'border-[#1B2028]/20 bg-[#FFFBF7]'
                    }`}
                  />
                  <input
                    value={newTestExpected}
                    onChange={(e) => setNewTestExpected(e.target.value)}
                    placeholder="Expected stdout"
                    className={`rounded-lg border px-2 py-1 font-mono text-[11px] ${
                      isDark ? 'border-slate-700 bg-slate-950' : 'border-[#1B2028]/20 bg-[#FFFBF7]'
                    }`}
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={!newTestExpected.trim()}
                    onClick={() => {
                      const cleanStdin = newTestStdin.replace(/\\n/g, '\n');
                      const cleanExpected = newTestExpected.replace(/\\n/g, '\n');
                      onAddCustomTest({
                        id: `custom-${Date.now()}`,
                        tier: 'edge',
                        label: newTestLabel.trim() || `Custom #${customTests.length + 1}`,
                        stdin: cleanStdin,
                        expectedStdout: cleanExpected,
                      });
                      setNewTestLabel('');
                      setNewTestStdin('');
                      setNewTestExpected('');
                      showToast('Custom test added');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#00A3B8] px-2.5 py-1 text-[11px] font-bold text-white disabled:opacity-40"
                  >
                    <Plus className="h-3 w-3" /> Save Test Case
                  </button>
                  {customTests.length > 0 && onRemoveCustomTest && (
                    <div className="flex flex-wrap gap-1">
                      {customTests.map((tc) => (
                        <span
                          key={tc.id}
                          className="inline-flex items-center gap-1 rounded-full bg-[#E6F8FA] px-2 py-0.5 text-[10px] font-bold text-[#1B2028]"
                        >
                          {tc.label}
                          <button
                            type="button"
                            onClick={() => onRemoveCustomTest(tc.id)}
                            aria-label={`Remove ${tc.label}`}
                            className="text-red-600 hover:opacity-75"
                          >
                            <Trash2 className="h-2.5 w-2.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {running && statusMsg && (
          <div className="mt-2.5 rounded-xl bg-[#E6F8FA] p-2.5 text-xs font-semibold text-[#1B2028]">
            <div>{statusMsg}</div>
            {downloadPct !== null && (
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1B2028]/15">
                <div
                  className="h-full bg-[#00A3B8] transition-all"
                  style={{ width: `${downloadPct}%` }}
                />
              </div>
            )}
          </div>
        )}

        {winBanner && (
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border-2 border-[#1B2028] bg-[#FFD5C8] px-3 py-2 text-xs font-extrabold text-[#1B2028]">
            <span className="inline-flex items-center gap-1.5">
              {!usedSolutionThisRun ? (
                <Star className="h-4 w-4 fill-amber-400 text-amber-600" />
              ) : (
                <Award className="h-4 w-4 text-[#00A3B8]" />
              )}
              <span>{winBanner}</span>
            </span>
          </div>
        )}

        {testOutcomes && (() => {
          const passCnt = testOutcomes.filter((o) => o.passed).length;
          if (passCnt === 0 || passCnt === testOutcomes.length) return null;
          const pct = Math.round((passCnt / testOutcomes.length) * 100);
          return (
            <div className="mt-2.5 rounded-xl border border-[#F46B45]/50 bg-[#FFF3EE] px-3 py-2 text-xs text-[#1B2028]">
              <div className="flex items-center justify-between font-extrabold">
                <span className="text-[#D94E28]">
                  🔥 SO CLOSE! {passCnt}/{testOutcomes.length} tests passed — {testOutcomes.length - passCnt} left!
                </span>
                <span className="font-mono">{pct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1B2028]/15">
                <div className="h-full bg-[#F46B45] transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })()}

        {translated && (
          <div className="mt-2.5 rounded-xl border border-red-400 bg-[#FFE4DC] p-3 text-xs text-[#1B2028]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-red-700">
                <AlertTriangle className="h-4 w-4" />
                {translated.headline}
                {translated.lineNumber ? ` (Line ${translated.lineNumber})` : ''}
              </span>
              <div className="flex items-center gap-1.5">
                {translated.lineNumber && (
                  <button
                    type="button"
                    onClick={() => jumpToLine(translated.lineNumber!)}
                    className="rounded-lg bg-white px-2 py-0.5 text-[11px] font-bold"
                  >
                    Line {translated.lineNumber}
                  </button>
                )}
                <button
                  type="button"
                  onClick={askAiForError}
                  disabled={aiLoading}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#00A3B8] px-2 py-0.5 text-[11px] font-bold text-white"
                >
                  <Lightbulb className="h-3 w-3" />
                  {aiLoading ? '...' : hasUserKey ? 'Gemini AI ✓' : 'Smart Hint'}
                </button>
              </div>
            </div>
            <p className="mt-1">{translated.explanation}</p>
            <p className="mt-1 font-bold text-[#007E90]">Fix: {translated.fix}</p>
            {aiErrorHelp && (
              <p className="mt-2 rounded-lg bg-white p-2 font-medium">{aiErrorHelp}</p>
            )}
          </div>
        )}

        {testOutcomes && (
          <div className="mt-2.5 space-y-1.5">
            {testOutcomes.map((o) => (
              <div
                key={o.test.id}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  o.passed
                    ? 'bg-[#E6F8FA] text-[#1B2028]'
                    : 'bg-[#FFE4DC] text-red-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    {o.passed ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#00A3B8]" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 text-red-600" />
                    )}
                    {o.test.label}
                  </span>
                  <span className="font-mono text-[11px]">
                    {o.passed
                      ? `PASS (${o.durationMs}ms)`
                      : o.test.isHidden
                        ? 'FAIL (hidden edge test)'
                        : 'Output Mismatch'}
                  </span>
                </div>
                {!o.passed && !o.test.isHidden && (() => {
                  const traps = detectLogicTraps(
                    files[activeFile] ?? '',
                    isPython ? 'python' : 'cpp',
                    o.test.expectedStdout,
                    o.actualStdout
                  );
                  return (
                    <div className="mt-1.5 space-y-1.5 border-t border-red-300/60 pt-1.5">
                      <div className="grid gap-1.5 font-mono text-[11px] sm:grid-cols-2">
                        <div className="rounded-lg bg-white/80 p-1.5 text-emerald-900">
                          <span className="block text-[9px] font-extrabold uppercase tracking-wider opacity-60">
                            Expected
                          </span>
                          <pre className="whitespace-pre-wrap break-all">
                            {visualizeWhitespace(o.test.expectedStdout) || '(empty)'}
                          </pre>
                        </div>
                        <div className="rounded-lg bg-white/80 p-1.5 text-red-900">
                          <span className="block text-[9px] font-extrabold uppercase tracking-wider opacity-60">
                            Your Output
                          </span>
                          <pre className="whitespace-pre-wrap break-all">
                            {visualizeWhitespace(o.actualStdout) || '(empty)'}
                          </pre>
                        </div>
                      </div>
                      {traps.length > 0 && (
                        <div className="rounded-lg bg-[#FFF8F0] px-2.5 py-1.5 text-[11px] font-semibold text-[#1B2028]">
                          <span className="font-extrabold text-[#D94E28]">Logic Check: </span>
                          {traps[0]}
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            ))}
          </div>
        )}

        {runResult && runResult.runs[0] && !testOutcomes && (
          <div
            className={`mt-2.5 rounded-xl border p-2.5 ${
              isDark ? 'border-slate-800 bg-slate-900' : 'border-[#1B2028]/15 bg-white'
            }`}
          >
            <div className="mb-1 flex items-center justify-between text-[11px] opacity-65">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Terminal className="h-3 w-3 text-[#00A3B8]" /> Output
              </span>
              <span>{runResult.runs[0].durationMs}ms</span>
            </div>
            <pre className="max-h-28 overflow-auto font-mono text-xs font-semibold text-[#007E90]">
              {runResult.runs[0].stdout || '(no stdout)'}
            </pre>
            {runResult.runs[0].stderr && (
              <pre className="mt-1 max-h-20 overflow-auto font-mono text-xs text-red-500">
                {runResult.runs[0].stderr}
              </pre>
            )}
          </div>
        )}

        {runResult?.compilerStderr && (
          <div className="mt-2">
            <button
              type="button"
              onClick={() => setShowRawStderr((v) => !v)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold opacity-65 hover:opacity-100"
            >
              {showRawStderr ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" />
              )}
              {isPython ? 'Python traceback / error details' : 'Raw Clang diagnostics'}
            </button>
            {showRawStderr && (
              <pre className="mt-1.5 max-h-32 overflow-auto rounded-xl bg-slate-900 p-2.5 font-mono text-[11px] text-slate-200">
                {runResult.compilerStderr}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
