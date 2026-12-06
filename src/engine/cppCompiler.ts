import type { WorkerRequest, WorkerResponse } from './cppWorker';

export interface CompileAndRunResult {
  compileSuccess: boolean;
  compilerStderr: string;
  compileTimeMs: number;
  timedOut?: boolean;
  runs: Array<{
    id: string;
    stdout: string;
    stderr: string;
    exitCode: number;
    durationMs: number;
  }>;
}

let activeWorker: Worker | null = null;
let isCompilerWarm = false;
let prewarmStarted = false;
let activeCancelCb: ((reason: string) => void) | null = null;

function ensureWorker(): Worker {
  if (!activeWorker) {
    activeWorker = new Worker(new URL('./cppWorker.ts', import.meta.url), {
      type: 'module',
    });
  }
  return activeWorker;
}

export function resetCompilerWorker(): void {
  if (activeWorker) {
    activeWorker.terminate();
    activeWorker = null;
    isCompilerWarm = false;
    prewarmStarted = false;
  }
}

export function cancelActiveCppRun(): boolean {
  if (!activeCancelCb) return false;
  const cancel = activeCancelCb;
  activeCancelCb = null;
  resetCompilerWorker();
  cancel('Stopped by user.');
  return true;
}

export function prewarmCppCompiler(): void {
  if (isCompilerWarm || prewarmStarted) return;
  prewarmStarted = true;
  const worker = ensureWorker();
  const id = `prewarm-${crypto.randomUUID()}`;
  const onMsg = (event: MessageEvent<WorkerResponse>) => {
    if (event.data.id !== id) return;
    if (event.data.type === 'done') {
      isCompilerWarm = event.data.compileSuccess;
      worker.removeEventListener('message', onMsg);
    }
  };
  worker.addEventListener('message', onMsg);
  worker.postMessage({
    id,
    mode: 'prewarm',
    files: {},
    testRuns: [],
  } satisfies WorkerRequest);
}

export function runCppInBrowser(
  files: Record<string, string>,
  testRuns: Array<{ id: string; stdin: string }>,
  callbacks?: {
    onStatus?: (msg: string) => void;
    onProgress?: (percent: number) => void;
  },
  timeoutMs?: number,
  options?: { strictWarnings?: boolean }
): Promise<CompileAndRunResult> {
  const effectiveTimeout = timeoutMs ?? (isCompilerWarm ? 10000 : 120000);
  return new Promise((resolve) => {
    const worker = ensureWorker();
    const id = crypto.randomUUID();
    let settled = false;

    const finishWithAbort = (msg: string) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      worker.removeEventListener('message', handleMessage);
      activeCancelCb = null;
      resolve({
        compileSuccess: false,
        compilerStderr: msg,
        compileTimeMs: 0,
        timedOut: true,
        runs: [],
      });
    };

    activeCancelCb = finishWithAbort;

    const timer = window.setTimeout(() => {
      if (settled) return;
      resetCompilerWorker();
      finishWithAbort(
        'Execution timed out (possible infinite loop or slow compiler download). Worker reset.'
      );
    }, effectiveTimeout);

    const handleMessage = (event: MessageEvent<WorkerResponse>) => {
      const msg = event.data;
      if (msg.id !== id) return;

      if (msg.type === 'progress') {
        callbacks?.onProgress?.(msg.percent);
      } else if (msg.type === 'status') {
        callbacks?.onStatus?.(msg.message);
      } else if (msg.type === 'done') {
        if (settled) return;
        settled = true;
        isCompilerWarm = true;
        activeCancelCb = null;
        window.clearTimeout(timer);
        worker.removeEventListener('message', handleMessage);
        resolve({
          compileSuccess: msg.compileSuccess,
          compilerStderr: msg.compilerStderr,
          compileTimeMs: msg.compileTimeMs,
          runs: msg.runs,
        });
      }
    };

    worker.addEventListener('message', handleMessage);

    const flags = options?.strictWarnings
      ? ['-std=c++20', '-Wall', '-Wextra', '-Werror', '-fno-exceptions']
      : ['-std=c++20', '-Wall', '-Wextra', '-fno-exceptions'];

    const payload: WorkerRequest = {
      id,
      mode: 'run',
      files,
      testRuns,
      flags,
    };
    worker.postMessage(payload);
  });
}
