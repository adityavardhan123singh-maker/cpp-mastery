import type { WorkerRequest, WorkerResponse } from './cppWorker';
import type { CompileAndRunResult } from './cppCompiler';

let activePythonWorker: Worker | null = null;
let isPythonWarm = false;

function ensurePythonWorker(): Worker {
  if (!activePythonWorker) {
    activePythonWorker = new Worker(new URL('./pythonWorker.ts', import.meta.url), {
      type: 'module',
    });
  }
  return activePythonWorker;
}

export function resetPythonWorker(): void {
  if (activePythonWorker) {
    activePythonWorker.terminate();
    activePythonWorker = null;
    isPythonWarm = false;
  }
}

export function runPythonInBrowser(
  files: Record<string, string>,
  testRuns: Array<{ id: string; stdin: string }>,
  callbacks?: {
    onStatus?: (msg: string) => void;
    onProgress?: (percent: number) => void;
  },
  timeoutMs?: number
): Promise<CompileAndRunResult> {
  const effectiveTimeout = timeoutMs ?? (isPythonWarm ? 15000 : 120000);
  return new Promise((resolve) => {
    const worker = ensurePythonWorker();
    const id = crypto.randomUUID();
    let settled = false;

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      resetPythonWorker();
      resolve({
        compileSuccess: false,
        compilerStderr:
          'Python execution timed out (possible infinite loop or slow runtime load). Worker reset.',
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
        isPythonWarm = true;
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
