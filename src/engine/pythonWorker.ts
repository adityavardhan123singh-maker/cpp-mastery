import type { TraceFrameStep, WorkerRequest, WorkerResponse } from './cppWorker';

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

_MAX_OUTPUT_CHARS = 65536
_TRUNC_NOTICE = '\\n... [output truncated at 64 KB limit] ...\\n'

class _CappedStringIO(io.StringIO):
    def __init__(self, limit=_MAX_OUTPUT_CHARS):
        super().__init__()
        self._limit = limit
        self._written = 0
        self._truncated = False

    def write(self, s):
        if not s:
            return 0
        if self._truncated:
            return len(s)
        remaining = self._limit - self._written
        if remaining <= 0:
            self._truncated = True
            super().write(_TRUNC_NOTICE)
            return len(s)
        if len(s) > remaining:
            super().write(s[:remaining])
            super().write(_TRUNC_NOTICE)
            self._written = self._limit
            self._truncated = True
            return len(s)
        self._written += len(s)
        return super().write(s)

def _run_case(code_str, stdin_str):
    old_stdin, old_stdout, old_stderr = sys.stdin, sys.stdout, sys.stderr
    out_buf = _CappedStringIO()
    err_buf = _CappedStringIO()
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
def _trace_case(code_str, stdin_str):
    old_stdin, old_stdout, old_stderr = sys.stdin, sys.stdout, sys.stderr
    out_buf = _CappedStringIO()
    err_buf = _CappedStringIO()
    sys.stdin = io.StringIO(stdin_str)
    sys.stdout = out_buf
    sys.stderr = err_buf
    src_lines = code_str.splitlines()
    frames = []
    exit_code = 0

    def _safe_val(v):
        try:
            r = repr(v)
            return r if len(r) <= 48 else r[:45] + '...'
        except Exception:
            return '<object>'

    def _tracer(frame, event, arg):
        if frame.f_code.co_filename != 'main.py':
            return _tracer
        if event == 'line' and len(frames) < 100:
            ln = frame.f_lineno
            excerpt = src_lines[ln - 1].strip() if 1 <= ln <= len(src_lines) else ''
            loc_list = []
            for k, v in list(frame.f_locals.items()):
                if str(k).startswith('_') or callable(v) or type(v).__name__ == 'module':
                    continue
                loc_list.append({
                    'name': str(k),
                    'type': type(v).__name__,
                    'value': _safe_val(v),
                })
                if len(loc_list) >= 8:
                    break
            frames.append({
                'step': len(frames) + 1,
                'line': ln,
                'func': frame.f_code.co_name,
                'codeExcerpt': excerpt,
                'stdout': out_buf.getvalue(),
                'locals': loc_list,
            })
        return _tracer

    try:
        compiled = compile(code_str, 'main.py', 'exec')
        ns = {'__name__': '__main__'}
        sys.settrace(_tracer)
        exec(compiled, ns)
    except SystemExit as se:
        code = se.code
        exit_code = code if isinstance(code, int) else 0
    except BaseException:
        traceback.print_exc(file=err_buf)
        exit_code = 1
    finally:
        sys.settrace(None)
        sys.stdin = old_stdin
        sys.stdout = old_stdout
        sys.stderr = old_stderr
    return json.dumps({
        'stdout': out_buf.getvalue(),
        'stderr': err_buf.getvalue(),
        'exitCode': exit_code,
        'traceSteps': frames,
    })
`;

let harnessInstalled = false;

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const req = event.data;
  const start = performance.now();
  const post = (msg: WorkerResponse) => self.postMessage(msg);

  try {
    if (req.mode === 'prewarm') {
      const pyodide = await getPyodide();
      if (!harnessInstalled) {
        await pyodide.runPythonAsync(PYTHON_HARNESS);
        harnessInstalled = true;
      }
      post({
        id: req.id,
        type: 'done',
        compileSuccess: true,
        compilerStderr: '',
        compileTimeMs: Math.round(performance.now() - start),
        runs: [],
      });
      return;
    }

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

    post({
      id: req.id,
      type: 'status',
      message: req.mode === 'trace' ? 'Tracing lines & variables...' : 'Running Python...',
    });

    if (req.mode === 'trace') {
      const stdinStr = req.testRuns[0]?.stdin ?? '';
      pyodide.globals.set('_src_code', sourceCode);
      pyodide.globals.set('_stdin_txt', stdinStr);
      const rawJson = (await pyodide.runPythonAsync(
        '_trace_case(_src_code, _stdin_txt)'
      )) as string;
      pyodide.globals.delete('_src_code');
      pyodide.globals.delete('_stdin_txt');
      const parsed = JSON.parse(rawJson) as {
        stdout: string;
        stderr: string;
        exitCode: number;
        traceSteps: TraceFrameStep[];
      };
      post({
        id: req.id,
        type: 'done',
        compileSuccess: parsed.exitCode === 0,
        compilerStderr: parsed.stderr,
        compileTimeMs,
        traceSteps: parsed.traceSteps,
        runs: [
          {
            id: 'trace',
            stdout: parsed.stdout,
            stderr: parsed.stderr,
            exitCode: parsed.exitCode,
            durationMs: Math.max(1, Math.round(performance.now() - start)),
          },
        ],
      });
      return;
    }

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
