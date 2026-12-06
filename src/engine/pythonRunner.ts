import type { TraceFrameStep, WorkerRequest, WorkerResponse } from './cppWorker';
import type { CompileAndRunResult } from './cppCompiler';
import type { MemoryStep } from '../types/curriculum';

let activePythonWorker: Worker | null = null;
let isPythonWarm = false;
let prewarmPyStarted = false;
let activePyCancelCb: ((reason: string) => void) | null = null;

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
    prewarmPyStarted = false;
  }
}

export function cancelActivePythonRun(): boolean {
  if (!activePyCancelCb) return false;
  const cancel = activePyCancelCb;
  activePyCancelCb = null;
  resetPythonWorker();
  cancel('Stopped by user.');
  return true;
}

export function prewarmPythonRunner(): void {
  if (isPythonWarm || prewarmPyStarted) return;
  prewarmPyStarted = true;
  const worker = ensurePythonWorker();
  const id = `prewarm-py-${crypto.randomUUID()}`;
  const onMsg = (event: MessageEvent<WorkerResponse>) => {
    if (event.data.id !== id) return;
    if (event.data.type === 'done') {
      isPythonWarm = event.data.compileSuccess;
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

    const finishWithAbort = (msg: string) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      worker.removeEventListener('message', handleMessage);
      activePyCancelCb = null;
      resolve({
        compileSuccess: false,
        compilerStderr: msg,
        compileTimeMs: 0,
        timedOut: true,
        runs: [],
      });
    };

    activePyCancelCb = finishWithAbort;

    const timer = window.setTimeout(() => {
      if (settled) return;
      resetPythonWorker();
      finishWithAbort(
        'Python execution timed out (possible infinite loop or slow runtime load). Worker reset.'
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
        isPythonWarm = true;
        activePyCancelCb = null;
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
      mode: 'run',
      files,
      testRuns,
    };
    worker.postMessage(payload);
  });
}

export interface PythonTraceResult {
  ok: boolean;
  steps: MemoryStep[];
  stdout: string;
  error: string;
}

function toMemorySteps(raw: TraceFrameStep[]): MemoryStep[] {
  return raw.map((f) => ({
    step: f.step,
    line: f.line,
    caption: `In ${f.func}() · Line ${f.line}${f.stdout ? ` · stdout: ${JSON.stringify(f.stdout.slice(-60))}` : ''}`,
    codeExcerpt: f.codeExcerpt || `# Line ${f.line}`,
    cells:
      f.locals.length > 0
        ? f.locals.map((loc, idx) => ({
            id: `${f.step}-${loc.name}-${idx}`,
            name: loc.name,
            type: loc.type,
            value: loc.value,
            address: `frame:${f.func}`,
            region: f.func === '<module>' ? 'static' : 'stack',
          }))
        : [
            {
              id: `${f.step}-empty`,
              name: '(scope)',
              type: 'frame',
              value: f.func,
              address: `line ${f.line}`,
              region: 'stack',
            },
          ],
  }));
}

export function runPythonTrace(
  files: Record<string, string>,
  stdin: string
): Promise<PythonTraceResult> {
  const effectiveTimeout = isPythonWarm ? 15000 : 120000;
  return new Promise((resolve) => {
    const worker = ensurePythonWorker();
    const id = `trace-${crypto.randomUUID()}`;
    let settled = false;

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      resetPythonWorker();
      resolve({
        ok: false,
        steps: [],
        stdout: '',
        error: 'Trace timed out (possible infinite loop).',
      });
    }, effectiveTimeout);

    const onMsg = (event: MessageEvent<WorkerResponse>) => {
      const msg = event.data;
      if (msg.id !== id) return;
      if (msg.type === 'done') {
        if (settled) return;
        settled = true;
        isPythonWarm = true;
        window.clearTimeout(timer);
        worker.removeEventListener('message', onMsg);
        resolve({
          ok: msg.compileSuccess,
          steps: toMemorySteps(msg.traceSteps ?? []),
          stdout: msg.runs[0]?.stdout ?? '',
          error: msg.compilerStderr,
        });
      }
    };

    worker.addEventListener('message', onMsg);
    worker.postMessage({
      id,
      mode: 'trace',
      files,
      testRuns: [{ id: 'trace', stdin }],
    } satisfies WorkerRequest);
  });
}
