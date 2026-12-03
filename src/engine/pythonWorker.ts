import type { WorkerRequest, WorkerResponse } from './cppWorker';

const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.27.8/full/';

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  loadPackagesFromImports: (code: string) => Promise<void>;
  globals: {
    set: (key: string, val: unknown) => void;
    delete: (key: string) => void;
  };
}

let pyodidePromise: Promise<PyodideInstance> | null = null;

async function getPyodide(): Promise<PyodideInstance> {
  if (!pyodidePromise) {
    const mod = (await import(/* @vite-ignore */ `${PYODIDE_BASE}pyodide.mjs`)) as {
      loadPyodide: (opts: { indexURL: string }) => Promise<PyodideInstance>;
    };
    pyodidePromise = mod.loadPyodide({ indexURL: PYODIDE_BASE });
  }
  return pyodidePromise;
}

const PYTHON_HARNESS = `
import io
import json
import sys
import traceback

def _run_case(code_str, stdin_str):
    old_stdin, old_stdout, old_stderr = sys.stdin, sys.stdout, sys.stderr
    out_buf = io.StringIO()
    err_buf = io.StringIO()
    sys.stdin = io.StringIO(stdin_str)
    sys.stdout = out_buf
    sys.stderr = err_buf
    exit_code = 0
    try:
        compiled = compile(code_str, 'main.py', 'exec')
        ns = {'__name__': '__main__'}
        exec(compiled, ns)
    except SystemExit as se:
        code = se.code
        exit_code = code if isinstance(code, int) else 0
    except BaseException:
        traceback.print_exc(file=err_buf)
        exit_code = 1
    finally:
        sys.stdin = old_stdin
        sys.stdout = old_stdout
        sys.stderr = old_stderr
    return json.dumps({
        'stdout': out_buf.getvalue(),
        'stderr': err_buf.getvalue(),
        'exitCode': exit_code,
    })
`;

let harnessInstalled = false;

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const req = event.data;
  const start = performance.now();
  const post = (msg: WorkerResponse) => self.postMessage(msg);

  try {
    const entryName = Object.keys(req.files).find((k) => k.endsWith('.py')) ?? 'main.py';
    const sourceCode = req.files[entryName] ?? '';

    post({ id: req.id, type: 'status', message: 'Loading Python 3.12 runtime (Pyodide)...' });
    const pyodide = await getPyodide();

    if (!harnessInstalled) {
      await pyodide.runPythonAsync(PYTHON_HARNESS);
      harnessInstalled = true;
    }

    if (/\b(?:numpy|pandas|scipy|matplotlib|sympy)\b/.test(sourceCode)) {
      post({
        id: req.id,
        type: 'status',
        message: 'Loading scientific Python packages (NumPy / Pandas / SymPy)...',
      });
    }
    await pyodide.loadPackagesFromImports(sourceCode);

    // Syntax pre-check before executing any test inputs
    pyodide.globals.set('_check_src', sourceCode);
    const syntaxErr = (await pyodide.runPythonAsync(`
import traceback
_err = ''
try:
    compile(_check_src, 'main.py', 'exec')
except SyntaxError:
    _err = traceback.format_exc(0)
_err
`)) as string;
    pyodide.globals.delete('_check_src');

    const compileTimeMs = Math.round(performance.now() - start);

    if (syntaxErr && syntaxErr.trim()) {
      post({
        id: req.id,
        type: 'done',
        compileSuccess: false,
        compilerStderr: syntaxErr,
        compileTimeMs,
        runs: [],
      });
      return;
    }

    post({ id: req.id, type: 'status', message: 'Running Python...' });
    const runs: Array<{
      id: string;
      stdout: string;
      stderr: string;
      exitCode: number;
      durationMs: number;
    }> = [];

    for (const tc of req.testRuns) {
      const t0 = performance.now();
      pyodide.globals.set('_src_code', sourceCode);
      pyodide.globals.set('_stdin_txt', tc.stdin ?? '');
      const rawJson = (await pyodide.runPythonAsync(
        '_run_case(_src_code, _stdin_txt)'
      )) as string;
      pyodide.globals.delete('_src_code');
      pyodide.globals.delete('_stdin_txt');
      const parsed = JSON.parse(rawJson) as {
        stdout: string;
        stderr: string;
        exitCode: number;
      };
      runs.push({
        id: tc.id,
        stdout: parsed.stdout,
        stderr: parsed.stderr,
        exitCode: parsed.exitCode,
        durationMs: Math.max(1, Math.round(performance.now() - t0)),
      });
    }

    const firstRuntimeErr =
      req.testRuns.length === 1 && runs[0]?.exitCode !== 0 ? runs[0]?.stderr ?? '' : '';

    post({
      id: req.id,
      type: 'done',
      compileSuccess: true,
      compilerStderr: firstRuntimeErr,
      compileTimeMs,
      runs,
    });
  } catch (err) {
    post({
      id: req.id,
      type: 'done',
      compileSuccess: false,
      compilerStderr: err instanceof Error ? err.message : String(err),
      compileTimeMs: Math.round(performance.now() - start),
      runs: [],
    });
  }
};
