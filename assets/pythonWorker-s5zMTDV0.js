(function(){"use strict";const f="https://cdn.jsdelivr.net/pyodide/v0.27.8/full/";let _=null;async function y(){return _||(_=(await import(`${f}pyodide.mjs`)).loadPyodide({indexURL:f})),_}const x=`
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
`;let d=!1;self.onmessage=async g=>{var b,S,w;const e=g.data,c=performance.now(),s=i=>self.postMessage(i);try{if(e.mode==="prewarm"){const r=await y();d||(await r.runPythonAsync(x),d=!0),s({id:e.id,type:"done",compileSuccess:!0,compilerStderr:"",compileTimeMs:Math.round(performance.now()-c),runs:[]});return}const i=Object.keys(e.files).find(r=>r.endsWith(".py"))??"main.py",o=e.files[i]??"";s({id:e.id,type:"status",message:"Loading Python 3.12 runtime (Pyodide)..."});const t=await y();d||(await t.runPythonAsync(x),d=!0),/\b(?:numpy|pandas|scipy|matplotlib|sympy)\b/.test(o)&&s({id:e.id,type:"status",message:"Loading scientific Python packages (NumPy / Pandas / SymPy)..."}),await t.loadPackagesFromImports(o),t.globals.set("_check_src",o);const l=await t.runPythonAsync(`
import traceback
_err = ''
try:
    compile(_check_src, 'main.py', 'exec')
except SyntaxError:
    _err = traceback.format_exc(0)
_err
`);t.globals.delete("_check_src");const u=Math.round(performance.now()-c);if(l&&l.trim()){s({id:e.id,type:"done",compileSuccess:!1,compilerStderr:l,compileTimeMs:u,runs:[]});return}if(s({id:e.id,type:"status",message:e.mode==="trace"?"Tracing lines & variables...":"Running Python..."}),e.mode==="trace"){const r=((b=e.testRuns[0])==null?void 0:b.stdin)??"";t.globals.set("_src_code",o),t.globals.set("_stdin_txt",r);const p=await t.runPythonAsync("_trace_case(_src_code, _stdin_txt)");t.globals.delete("_src_code"),t.globals.delete("_stdin_txt");const n=JSON.parse(p);s({id:e.id,type:"done",compileSuccess:n.exitCode===0,compilerStderr:n.stderr,compileTimeMs:u,traceSteps:n.traceSteps,runs:[{id:"trace",stdout:n.stdout,stderr:n.stderr,exitCode:n.exitCode,durationMs:Math.max(1,Math.round(performance.now()-c))}]});return}const a=[];for(const r of e.testRuns){const p=performance.now();t.globals.set("_src_code",o),t.globals.set("_stdin_txt",r.stdin??"");const n=await t.runPythonAsync("_run_case(_src_code, _stdin_txt)");t.globals.delete("_src_code"),t.globals.delete("_stdin_txt");const m=JSON.parse(n);a.push({id:r.id,stdout:m.stdout,stderr:m.stderr,exitCode:m.exitCode,durationMs:Math.max(1,Math.round(performance.now()-p))})}const h=e.testRuns.length===1&&((S=a[0])==null?void 0:S.exitCode)!==0?((w=a[0])==null?void 0:w.stderr)??"":"";s({id:e.id,type:"done",compileSuccess:!0,compilerStderr:h,compileTimeMs:u,runs:a})}catch(i){s({id:e.id,type:"done",compileSuccess:!1,compilerStderr:i instanceof Error?i.message:String(i),compileTimeMs:Math.round(performance.now()-c),runs:[]})}}})();
