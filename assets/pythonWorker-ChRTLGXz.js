(function(){"use strict";const l="https://cdn.jsdelivr.net/pyodide/v0.27.8/full/";let d=null;async function g(){return d||(d=(await import(`${l}pyodide.mjs`)).loadPyodide({indexURL:l})),d}const x=`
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
`;let u=!1;self.onmessage=async _=>{var m,y;const e=_.data,p=performance.now(),o=s=>self.postMessage(s);try{const s=Object.keys(e.files).find(i=>i.endsWith(".py"))??"main.py",r=e.files[s]??"";o({id:e.id,type:"status",message:"Loading Python 3.12 runtime (Pyodide)..."});const t=await g();u||(await t.runPythonAsync(x),u=!0),/\b(?:numpy|pandas|scipy|matplotlib|sympy)\b/.test(r)&&o({id:e.id,type:"status",message:"Loading scientific Python packages (NumPy / Pandas / SymPy)..."}),await t.loadPackagesFromImports(r),t.globals.set("_check_src",r);const c=await t.runPythonAsync(`
import traceback
_err = ''
try:
    compile(_check_src, 'main.py', 'exec')
except SyntaxError:
    _err = traceback.format_exc(0)
_err
`);t.globals.delete("_check_src");const f=Math.round(performance.now()-p);if(c&&c.trim()){o({id:e.id,type:"done",compileSuccess:!1,compilerStderr:c,compileTimeMs:f,runs:[]});return}o({id:e.id,type:"status",message:"Running Python..."});const n=[];for(const i of e.testRuns){const h=performance.now();t.globals.set("_src_code",r),t.globals.set("_stdin_txt",i.stdin??"");const S=await t.runPythonAsync("_run_case(_src_code, _stdin_txt)");t.globals.delete("_src_code"),t.globals.delete("_stdin_txt");const a=JSON.parse(S);n.push({id:i.id,stdout:a.stdout,stderr:a.stderr,exitCode:a.exitCode,durationMs:Math.max(1,Math.round(performance.now()-h))})}const b=e.testRuns.length===1&&((m=n[0])==null?void 0:m.exitCode)!==0?((y=n[0])==null?void 0:y.stderr)??"":"";o({id:e.id,type:"done",compileSuccess:!0,compilerStderr:b,compileTimeMs:f,runs:n})}catch(s){o({id:e.id,type:"done",compileSuccess:!1,compilerStderr:s instanceof Error?s.message:String(s),compileTimeMs:Math.round(performance.now()-p),runs:[]})}}})();
