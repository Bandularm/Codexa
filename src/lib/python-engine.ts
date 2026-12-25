import { DRIVER, LOOP } from "./python-driver";

/** Full CPython (Pyodide), served from this site's /pyodide folder and cached by the browser. */
export function pythonBoot(): string {
  const base = `${location.origin}/pyodide/`;
  return `async function start(){importScripts(${JSON.stringify(base + "pyodide.js")});
const p=await loadPyodide({indexURL:${JSON.stringify(base)},stdout:t=>postMessage({k:"out",text:t}),stderr:t=>postMessage({k:"out",text:t})});
p.runPython(${JSON.stringify(DRIVER)});const f=p.globals.get("__codexa_run");
return(s,x)=>{const l=p.toPy(x);try{return f(s,l)}finally{l.destroy();p.runPython("import sys; sys.stdout.flush()")}}}${LOOP}`;
}
