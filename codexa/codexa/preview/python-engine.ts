import { DRIVER, LOOP } from "../src/lib/python-driver";
import mp from "virtual:micropython";

/** The single-page preview carries a small Python (MicroPython) inside the file. */
export function pythonBoot(): string {
  return `${mp}\nasync function start(){const p=await MP.boot(t=>postMessage({k:"out",text:t}));
p.runPython(${JSON.stringify(DRIVER)});const f=p.globals.get("__codexa_run");
p.runPython("import json\\ndef __codexa_call(s, x):\\n    return __codexa_run(s, json.loads(x))");const g=p.globals.get("__codexa_call");
return(s,x)=>g(s,JSON.stringify(x))}${LOOP}`;
}
