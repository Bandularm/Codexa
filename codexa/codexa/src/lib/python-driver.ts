/** Python that runs a student's program and evaluates the checks. Works on Pyodide and MicroPython. */
export const DRIVER = `
def __codexa_run(src, exprs):
    import json, sys
    ns = {"__name__": "__main__"}
    def no_input(*a):
        raise RuntimeError("input() is not available here. Put the value in a variable instead.")
    ns["input"] = no_input
    err = None
    results = []
    def describe(e):
        line = None
        msg = str(e)
        try:
            import traceback
            if isinstance(e, SyntaxError):
                line = e.lineno
                msg = e.msg
            else:
                for f in traceback.extract_tb(e.__traceback__):
                    if f.filename == "main.py":
                        line = f.lineno
        except ImportError:
            import io
            b = io.StringIO()
            sys.print_exception(e, b)
            for part in b.getvalue().split('"<string>", line ')[1:]:
                n = ""
                for ch in part:
                    if not ch.isdigit():
                        break
                    n += ch
                line = int(n)
        text = type(e).__name__ + (": " + msg if msg else "")
        return text + (" (line " + str(line) + ")" if line else "")
    try:
        try:
            import traceback
            code = compile(src, "main.py", "exec")
        except ImportError:
            code = src
        exec(code, ns)
        for x in exprs:
            try:
                results.append({"ok": True, "json": json.dumps(eval(x, ns))})
            except Exception as e:
                results.append({"ok": False, "error": describe(e)})
    except BaseException as e:
        err = describe(e)
    return json.dumps({"error": err, "results": results})
`;
/** Worker message loop. Expects an async start() that returns call(src, exprs) → JSON string. */
export const LOOP = `
let call;
start().then(c=>{call=c;postMessage({k:"ready"})},e=>postMessage({k:"bootfail",text:String(e)}));
onmessage=e=>{const d=e.data;if(d.k!=="run")return;let r;
try{r=JSON.parse(call(d.code,d.exprs))}catch(x){r={error:String(x),results:[]}}
postMessage({k:"done",error:r.error,results:r.results})};
`;
