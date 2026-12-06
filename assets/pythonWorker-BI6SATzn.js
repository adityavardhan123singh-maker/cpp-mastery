(function(){"use strict";const f="https://cdn.jsdelivr.net/pyodide/v0.27.8/full/";let _=null;async function y(){return _||(_=(await import(`${f}pyodide.mjs`)).loadPyodide({indexURL:f})),_}const x=`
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
def _trace_case(code_str, stdin_str):
    old_stdin, old_stdout, old_stderr = sys.stdin, sys.stdout, sys.stderr
    out_buf = io.StringIO()
    err_buf = io.StringIO()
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
`;let d=!1;self.onmessage=async b=>{var g,S,h;const e=b.data,c=performance.now(),s=n=>self.postMessage(n);try{if(e.mode==="prewarm"){const r=await y();d||(await r.runPythonAsync(x),d=!0),s({id:e.id,type:"done",compileSuccess:!0,compilerStderr:"",compileTimeMs:Math.round(performance.now()-c),runs:[]});return}const n=Object.keys(e.files).find(r=>r.endsWith(".py"))??"main.py",i=e.files[n]??"";s({id:e.id,type:"status",message:"Loading Python 3.12 runtime (Pyodide)..."});const t=await y();d||(await t.runPythonAsync(x),d=!0),/\b(?:numpy|pandas|scipy|matplotlib|sympy)\b/.test(i)&&s({id:e.id,type:"status",message:"Loading scientific Python packages (NumPy / Pandas / SymPy)..."}),await t.loadPackagesFromImports(i),t.globals.set("_check_src",i);const l=await t.runPythonAsync(`
import traceback
_err = ''
try:
    compile(_check_src, 'main.py', 'exec')
except SyntaxError:
    _err = traceback.format_exc(0)
_err
`);t.globals.delete("_check_src");const u=Math.round(performance.now()-c);if(l&&l.trim()){s({id:e.id,type:"done",compileSuccess:!1,compilerStderr:l,compileTimeMs:u,runs:[]});return}if(s({id:e.id,type:"status",message:e.mode==="trace"?"Tracing lines & variables...":"Running Python..."}),e.mode==="trace"){const r=((g=e.testRuns[0])==null?void 0:g.stdin)??"";t.globals.set("_src_code",i),t.globals.set("_stdin_txt",r);const p=await t.runPythonAsync("_trace_case(_src_code, _stdin_txt)");t.globals.delete("_src_code"),t.globals.delete("_stdin_txt");const o=JSON.parse(p);s({id:e.id,type:"done",compileSuccess:o.exitCode===0,compilerStderr:o.stderr,compileTimeMs:u,traceSteps:o.traceSteps,runs:[{id:"trace",stdout:o.stdout,stderr:o.stderr,exitCode:o.exitCode,durationMs:Math.max(1,Math.round(performance.now()-c))}]});return}const a=[];for(const r of e.testRuns){const p=performance.now();t.globals.set("_src_code",i),t.globals.set("_stdin_txt",r.stdin??"");const o=await t.runPythonAsync("_run_case(_src_code, _stdin_txt)");t.globals.delete("_src_code"),t.globals.delete("_stdin_txt");const m=JSON.parse(o);a.push({id:r.id,stdout:m.stdout,stderr:m.stderr,exitCode:m.exitCode,durationMs:Math.max(1,Math.round(performance.now()-p))})}const v=e.testRuns.length===1&&((S=a[0])==null?void 0:S.exitCode)!==0?((h=a[0])==null?void 0:h.stderr)??"":"";s({id:e.id,type:"done",compileSuccess:!0,compilerStderr:v,compileTimeMs:u,runs:a})}catch(n){s({id:e.id,type:"done",compileSuccess:!1,compilerStderr:n instanceof Error?n.message:String(n),compileTimeMs:Math.round(performance.now()-c),runs:[]})}}})();
