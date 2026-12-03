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
  }
}

export function runCppInBrowser(
  files: Record<string, string>,
  testRuns: Array<{ id: string; stdin: string }>,
  callbacks?: {
    onStatus?: (msg: string) => void;
    onProgress?: (percent: number) => void;
  },
  timeoutMs?: number
): Promise<CompileAndRunResult> {
  const effectiveTimeout = timeoutMs ?? (isCompilerWarm ? 10000 : 120000);
  return new Promise((resolve) => {
    const worker = ensureWorker();
    const id = crypto.randomUUID();
    let settled = false;

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      resetCompilerWorker();
      resolve({
        compileSuccess: false,
        compilerStderr:
          'Execution timed out (possible infinite loop or slow compiler download). Worker reset.',
        compileTimeMs: effectiveTimeout,
        timedOut: true,
        runs: [],
      });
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

    const payload: WorkerRequest = {
      id,
      files,
      testRuns,
    };
    worker.postMessage(payload);
  });
}
