import {
  ConsoleStdout,
  File,
  OpenFile,
  PreopenDirectory,
  WASI,
} from '@bjorn3/browser_wasi_shim';
import type { commands as ClangCommands, RunOptions, Tree } from '@yowasp/clang';

interface YoWaspModule {
  commands: typeof ClangCommands;
}

export interface TraceFrameStep {
  step: number;
  line: number;
  func: string;
  codeExcerpt: string;
  stdout: string;
  locals: Array<{ name: string; type: string; value: string }>;
}

export interface WorkerRequest {
  id: string;
  mode?: 'run' | 'prewarm' | 'trace';
  files: Record<string, string>;
  testRuns: Array<{ id: string; stdin: string }>;
  flags?: string[];
}

export type WorkerResponse =
  | { id: string; type: 'progress'; percent: number }
  | { id: string; type: 'status'; message: string }
  | {
      id: string;
      type: 'done';
      compileSuccess: boolean;
      compilerStderr: string;
      compileTimeMs: number;
      traceSteps?: TraceFrameStep[];
      runs: Array<{
        id: string;
        stdout: string;
        stderr: string;
        exitCode: number;
        durationMs: number;
      }>;
    };

const YOWASP_CDN =
  'https://cdn.jsdelivr.net/npm/@yowasp/clang@22.0.0-git20695-13/gen/bundle.js';

const MAX_OUTPUT_CHARS = 65_536;
const TRUNCATION_NOTICE = '\n... [output truncated at 64 KB limit] ...\n';

function appendCapped(current: string, addition: string): string {
  if (!addition || current.endsWith(TRUNCATION_NOTICE)) return current;
  if (current.length + addition.length <= MAX_OUTPUT_CHARS) {
    return current + addition;
  }
  const remaining = Math.max(0, MAX_OUTPUT_CHARS - current.length);
  return current + addition.slice(0, remaining) + TRUNCATION_NOTICE;
}

let clangPromise: Promise<YoWaspModule> | null = null;

async function getClang(): Promise<YoWaspModule> {
  if (!clangPromise) {
    clangPromise = import(/* @vite-ignore */ YOWASP_CDN) as Promise<YoWaspModule>;
  }
  return clangPromise;
}

async function runWasmOnce(
  compiledModule: WebAssembly.Module,
  stdinText: string
): Promise<{ stdout: string; stderr: string; exitCode: number; durationMs: number }> {
  const start = performance.now();
  const enc = new TextEncoder();
  const stdoutDec = new TextDecoder();
  const stderrDec = new TextDecoder();
  let stdout = '';
  let stderr = '';

  const fds = [
    new OpenFile(new File(enc.encode(stdinText))),
    new ConsoleStdout((buf) => {
      stdout = appendCapped(stdout, stdoutDec.decode(buf, { stream: true }));
    }),
    new ConsoleStdout((buf) => {
      stderr = appendCapped(stderr, stderrDec.decode(buf, { stream: true }));
    }),
    new PreopenDirectory('.', new Map()),
  ];

  const wasi = new WASI(['app.wasm'], [], fds);
  const instance = await WebAssembly.instantiate(compiledModule, {
    wasi_snapshot_preview1: wasi.wasiImport,
  });

  let exitCode = 0;
  try {
    exitCode = wasi.start(
      instance as unknown as {
        exports: { memory: WebAssembly.Memory; _start: () => unknown };
      }
    );
  } catch (err) {
    const code = (err as { code?: number })?.code;
    if (typeof code === 'number') {
      exitCode = code;
    } else {
      stderr += `\nRuntime trap: ${err instanceof Error ? err.message : String(err)}`;
      exitCode = 1;
    }
  }

  stdout = appendCapped(stdout, stdoutDec.decode());
  stderr = appendCapped(stderr, stderrDec.decode());

  return {
    stdout,
    stderr,
    exitCode,
    durationMs: Math.round(performance.now() - start),
  };
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { id, mode, files, testRuns, flags } = event.data;
  const compileStart = performance.now();

  try {
    if (mode === 'prewarm') {
      await getClang();
      self.postMessage({
        id,
        type: 'done',
        compileSuccess: true,
        compilerStderr: '',
        compileTimeMs: Math.round(performance.now() - compileStart),
        runs: [],
      } satisfies WorkerResponse);
      return;
    }

    self.postMessage({
      id,
      type: 'status',
      message: 'Loading Clang C++20 WebAssembly compiler (cached after 1st run)...',
    } satisfies WorkerResponse);

    const { commands } = await getClang();

    const cppSources = Object.keys(files).filter(
      (name) => name.endsWith('.cpp') || name.endsWith('.cc')
    );
    const args = [
      ...(flags && flags.length > 0
        ? flags
        : ['-std=c++20', '-Wall', '-Wextra', '-fno-exceptions']),
      ...cppSources,
      '-o',
      'app.wasm',
    ];

    const vfs: Tree = {};
    for (const [name, content] of Object.entries(files)) {
      vfs[name] = content;
    }

    const stderrDecoder = new TextDecoder();
    let compilerStderr = '';

    const options: RunOptions = {
      stderr: (chunk) => {
        if (chunk) {
          compilerStderr = appendCapped(
            compilerStderr,
            stderrDecoder.decode(chunk, { stream: true })
          );
        }
      },
      fetchProgress: (ev) => {
        if (ev.totalLength > 0) {
          const percent = Math.min(100, Math.round((ev.doneLength / ev.totalLength) * 100));
          self.postMessage({ id, type: 'progress', percent } satisfies WorkerResponse);
        }
      },
    };

    self.postMessage({
      id,
      type: 'status',
      message: 'Compiling with clang++ -std=c++20 -Wall -Wextra...',
    } satisfies WorkerResponse);

    let outputFiles: Tree;
    try {
      outputFiles = (await commands['clang++'](args, vfs, options)) ?? {};
    } catch (compileErr) {
      compilerStderr += stderrDecoder.decode();
      if (!compilerStderr && compileErr instanceof Error) {
        compilerStderr = compileErr.message;
      }
      self.postMessage({
        id,
        type: 'done',
        compileSuccess: false,
        compilerStderr,
        compileTimeMs: Math.round(performance.now() - compileStart),
        runs: [],
      } satisfies WorkerResponse);
      return;
    }

    compilerStderr += stderrDecoder.decode();
    const wasmBytes = outputFiles['app.wasm'];
    if (!(wasmBytes instanceof Uint8Array)) {
      self.postMessage({
        id,
        type: 'done',
        compileSuccess: false,
        compilerStderr: compilerStderr || 'Compilation produced no executable binary.',
        compileTimeMs: Math.round(performance.now() - compileStart),
        runs: [],
      } satisfies WorkerResponse);
      return;
    }

    const compiledModule = await WebAssembly.compile(
      wasmBytes.slice().buffer
    );
    const compileTimeMs = Math.round(performance.now() - compileStart);

    const runs: Array<{
      id: string;
      stdout: string;
      stderr: string;
      exitCode: number;
      durationMs: number;
    }> = [];

    for (const test of testRuns) {
      const result = await runWasmOnce(compiledModule, test.stdin);
      runs.push({ id: test.id, ...result });
    }

    self.postMessage({
      id,
      type: 'done',
      compileSuccess: true,
      compilerStderr,
      compileTimeMs,
      runs,
    } satisfies WorkerResponse);
  } catch (err) {
    self.postMessage({
      id,
      type: 'done',
      compileSuccess: false,
      compilerStderr: `Compiler worker error: ${err instanceof Error ? err.message : String(err)}`,
      compileTimeMs: Math.round(performance.now() - compileStart),
      runs: [],
    } satisfies WorkerResponse);
  }
};
