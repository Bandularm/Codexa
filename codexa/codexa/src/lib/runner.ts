/**
 * Runs student code away from the app.
 *
 * Every run happens in an <iframe sandbox="allow-scripts"> with no allow-same-origin, so it has
 * an opaque origin: it cannot read CODEXA's cookies, storage, page or session. JavaScript and
 * Python also run in a Web Worker inside that frame, so an endless loop can be stopped.
 * Nothing a student writes is ever executed on the CODEXA server.
 */
import type { Check, CheckResult, Exercise, ExprResult, Lang, OutLine, RunResult } from "./types";
import { pythonBoot } from "./python-engine";

const JS_LIMIT = 4000;
const PY_LIMIT = 8000;
const PY_BOOT_LIMIT = 90000;

const FRAME = `<!doctype html><script>let w;onmessage=e=>{const d=e.data;if(d.k==="boot"){w=new Worker(URL.createObjectURL(new Blob([d.src],{type:"text/javascript"})));w.onmessage=m=>parent.postMessage(m.data,"*");w.onerror=x=>{x.preventDefault();parent.postMessage({k:"crash",text:x.message,line:x.lineno},"*")}}else w.postMessage(d)};parent.postMessage({k:"frame"},"*")<\/script>`;

type Msg = { k: string; [key: string]: unknown };

class Box {
  frame: HTMLIFrameElement;
  private listener: (e: MessageEvent) => void;
  constructor(src: string, public onMessage: (m: Msg) => void) {
    this.frame = document.createElement("iframe");
    this.frame.setAttribute("sandbox", "allow-scripts");
    this.frame.title = "Code runner";
    this.frame.setAttribute("aria-hidden", "true");
    this.frame.tabIndex = -1;
    this.frame.style.cssText = "position:absolute;width:0;height:0;border:0;visibility:hidden";
    this.listener = (e) => {
      if (e.source !== this.frame.contentWindow) return;
      const m = e.data as Msg;
      if (m.k === "frame") this.send({ k: "boot", src });
      else this.onMessage(m);
    };
    window.addEventListener("message", this.listener);
    this.frame.srcdoc = FRAME;
    document.body.append(this.frame);
  }
  send(m: Msg) { this.frame.contentWindow?.postMessage(m, "*"); }
  destroy() { window.removeEventListener("message", this.listener); this.frame.remove(); }
}

/* ---------- JavaScript ---------- */

// Kept on one line so the student's line numbers are off by exactly one.
const SHOW = `const __s=(v,d=0)=>{if(typeof v==="string")return d?JSON.stringify(v):v;if(typeof v==="function")return "[Function "+(v.name||"anonymous")+"]";if(typeof v==="bigint")return v+"n";if(v instanceof Error)return v.name+": "+v.message;if(v===null||typeof v!=="object")return String(v);if(d>4)return "…";if(Array.isArray(v))return "["+v.map(x=>__s(x,d+1)).join(", ")+"]";if(v instanceof Map)return "Map {"+[...v].map(([a,b])=>__s(a,d+1)+" => "+__s(b,d+1)).join(", ")+"}";if(v instanceof Set)return "Set {"+[...v].map(x=>__s(x,d+1)).join(", ")+"}";if(v instanceof Date)return v.toISOString();const k=Object.keys(v);return k.length?"{ "+k.map(x=>x+": "+__s(v[x],d+1)).join(", ")+" }":"{}"};`;
const hook = (post: string) => `for(const [m,k] of [["log","log"],["info","log"],["debug","log"],["warn","warn"],["error","error"]])console[m]=(...a)=>{if(__n++<400)${post}({k:"out",kind:k,text:a.map(x=>__s(x)).join(" ")});else if(__n===402)${post}({k:"out",kind:"warn",text:"Output stopped after 400 lines."})};`;

const JS_HEAD = `{${SHOW}let __n=0,__p=0,__done=0,__r=[];const __post=postMessage.bind(self);${hook("__post")}const __fin=()=>{if(__done&&!__p)__post({k:"done",results:__r})};const st=setTimeout.bind(self),ct=clearTimeout.bind(self),live=new Set();self.setTimeout=(f,t,...a)=>{__p++;const id=st(()=>{live.delete(id);try{f(...a)}finally{__p--;st(__fin,0)}},t);live.add(id);return id};self.clearTimeout=id=>{if(live.delete(id)){__p--;st(__fin,0)}ct(id)};const si=setInterval.bind(self),ci=clearInterval.bind(self),iv=new Set();self.setInterval=(f,t,...a)=>{__p++;const id=si(f,t,...a);iv.add(id);return id};self.clearInterval=id=>{if(iv.delete(id)){__p--;st(__fin,0)}ci(id)};self.onunhandledrejection=e=>{e.preventDefault();__post({k:"crash",text:"Uncaught (in promise) "+__s(e.reason),line:0})};self.__end=fs=>{__r=fs.map(f=>{try{const v=f();return{ok:true,json:JSON.stringify(v===undefined?null:v)}}catch(e){return{ok:false,error:__s(e)}}});__done=1;st(__fin,0)}}`;

function runJs(code: string, exprs: string[], onOut?: (l: OutLine) => void): Promise<RunResult> {
  return new Promise((resolve) => {
    const out: OutLine[] = [];
    const src = `${JS_HEAD}\n${code}\n;__end([${exprs.map((e) => `()=>(${e})`).join(",")}]);`;
    let timer = 0;
    const finish = (error: string | null, results: ExprResult[] = []) => {
      clearTimeout(timer);
      box.destroy();
      resolve({ out, error, results });
    };
    const box = new Box(src, (m) => {
      if (m.k === "out") {
        const l = { kind: m.kind, text: m.text } as OutLine;
        out.push(l);
        onOut?.(l);
      } else if (m.k === "done") finish(null, m.results as ExprResult[]);
      else if (m.k === "crash") {
        const line = (m.line as number) - 1;
        const last = code.split("\n").length;
        const text = String(m.text).replace(/^Uncaught (?!\()/, "");
        finish(line > 0 ? `${text} (line ${Math.min(line, last)})` : text);
      }
    });
    timer = window.setTimeout(
      () => finish("Stopped after 4 seconds. Look for a loop that never ends, or a timer that never stops."),
      JS_LIMIT,
    );
  });
}

/* ---------- Python ---------- */

interface Py { box: Box; ready: Promise<void>; up: boolean; handle: (m: Msg) => void }
let py: Py | null = null;
let pyQueue: Promise<unknown> = Promise.resolve();

function startPython() {
  if (py) return py;
  let ok!: () => void, bad!: (e: Error) => void;
  const ready = new Promise<void>((a, b) => { ok = a; bad = b; });
  const self = { ready, up: false, handle: () => {} } as unknown as Py;
  const boot = setTimeout(() => bad(new Error("Python took too long to load. Check your connection and try again.")), PY_BOOT_LIMIT);
  self.box = new Box(pythonBoot(), (m) => {
    if (m.k === "ready") { clearTimeout(boot); self.up = true; ok(); }
    else if (m.k === "bootfail" || (m.k === "crash" && !self.up)) {
      clearTimeout(boot);
      bad(new Error("Python could not load. Check your connection and try again."));
    } else self.handle(m);
  });
  ready.catch(() => stopPython());
  py = self;
  return self;
}
function stopPython() { py?.box.destroy(); py = null; }

/** Start loading Python early, so the first Run is quick. */
export function warmPython() { startPython().ready.catch(() => {}); }

function runPy(code: string, exprs: string[], onOut?: (l: OutLine) => void): Promise<RunResult> {
  const job = async (): Promise<RunResult> => {
    const out: OutLine[] = [];
    const p = startPython();
    try { await p.ready; } catch (e) { return { out, error: (e as Error).message, results: [] }; }
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        stopPython();
        resolve({ out, error: "Stopped after 8 seconds. Look for a loop that never ends.", results: [] });
        warmPython();
      }, PY_LIMIT);
      p.handle = (m) => {
        if (m.k === "out") {
          if (out.length > 400) return;
          const l: OutLine = out.length === 400
            ? { kind: "warn", text: "Output stopped after 400 lines." }
            : ({ kind: "log", text: String(m.text) });
          out.push(l);
          onOut?.(l);
        } else if (m.k === "done" || m.k === "crash") {
          clearTimeout(timer);
          resolve({ out, error: (m.error as string) ?? (m.k === "crash" ? String(m.text) : null), results: (m.results as ExprResult[]) ?? [] });
        }
      };
      p.box.send({ k: "run", code, exprs });
    });
  };
  const next = pyQueue.then(job, job);
  pyQueue = next;
  return next;
}

/* ---------- HTML and CSS ---------- */

/** Builds the document shown in a preview frame. `tag` marks its messages. */
export function webDoc(code: string, lang: Lang, page = "", tag = "view", checks: string[] = []): string {
  const html = lang === "css" ? `${page}\n<style>\n${code}\n</style>` : code;
  const post = `(m=>parent.postMessage({...m,tag:${JSON.stringify(tag)}},"*"))`;
  const head = `<script>{${SHOW}let __n=0;${hook(post)}onerror=(m,_,l)=>{${post}({k:"out",kind:"error",text:m})};onunhandledrejection=e=>console.error(e.reason)}<\/script>`;
  const tail = tag === "check"
    ? `<script>addEventListener("load",()=>setTimeout(async()=>{const r=[];for(const f of [${checks.map((c) => `async()=>(${c})`).join(",")}])try{r.push({ok:true,json:JSON.stringify(!!(await f()))})}catch(e){r.push({ok:false,error:String(e)})}parent.postMessage({k:"done",tag:"check",results:r},"*")},60))<\/script>`
    : "";
  const m = html.match(/^\s*<!doctype[^>]*>/i);
  return (m ? m[0] : "<!doctype html>") + head + html.slice(m ? m[0].length : 0) + tail;
}

function runWeb(code: string, lang: Lang, page: string, checks: string[]): Promise<RunResult> {
  return new Promise((resolve) => {
    const out: OutLine[] = [];
    const f = document.createElement("iframe");
    f.setAttribute("sandbox", "allow-scripts allow-forms");
    f.setAttribute("aria-hidden", "true");
    f.title = "Answer checker";
    f.style.cssText = "position:fixed;left:-2000px;top:0;width:800px;height:600px;border:0";
    const end = (error: string | null, results: ExprResult[]) => {
      clearTimeout(timer);
      removeEventListener("message", on);
      f.remove();
      resolve({ out, error, results });
    };
    const on = (e: MessageEvent) => {
      if (e.source !== f.contentWindow) return;
      if (e.data.k === "out") out.push(e.data);
      if (e.data.k === "done") end(null, e.data.results);
    };
    const timer = setTimeout(() => end("The page did not finish loading. Check for an unclosed tag or a loop that never ends.", []), JS_LIMIT);
    addEventListener("message", on);
    f.srcdoc = webDoc(code, lang, page, "check", checks);
    document.body.append(f);
  });
}

/* ---------- Public API ---------- */

export function run(lang: Lang, code: string, exprs: string[] = [], onOut?: (l: OutLine) => void, page = "") {
  if (lang === "python") return runPy(code, exprs, onOut);
  if (lang === "javascript") return runJs(code, exprs, onOut);
  return runWeb(code, lang, page, exprs);
}

const tidy = (s: string) => s.split("\n").map((l) => l.trimEnd()).join("\n").trim();
/** Compares values, treating 5 and 5.0 as equal and ignoring key order. */
export function same(a: unknown, b: unknown): boolean {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 1e-9;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => same(x, b[i]));
  if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
    const k = Object.keys(a), j = Object.keys(b);
    return k.length === j.length && k.every((x) => same((a as never)[x], (b as never)[x]));
  }
  return a === b;
}

export async function grade(ex: Exercise, code: string, onOut?: (l: OutLine) => void): Promise<{ run: RunResult; checks: CheckResult[]; passed: boolean }> {
  const exprs = ex.checks.flatMap((c) => (c.t === "expr" ? [c.expr] : c.t === "dom" ? [c.js] : []));
  const r = await run(ex.lang, code, exprs, onOut, ex.page);
  let i = 0;
  const stdout = tidy(r.out.map((o) => o.text).join("\n"));
  const checks = ex.checks.map((c: Check): CheckResult => {
    if (c.t === "out") {
      const pass = !r.error && stdout === tidy(c.equals);
      return { pass, label: c.label, detail: pass || r.error ? c.fail : `${c.fail}\nExpected:\n${c.equals}\nYour output:\n${stdout || "(nothing was printed)"}` };
    }
    if (c.t === "src") return { pass: new RegExp(c.re, "m").test(code), label: c.label, detail: c.fail };
    const v = r.results[i++];
    if (!v) return { pass: false, label: c.label, detail: c.fail };
    if (c.t === "dom") return { pass: v.ok && v.json === "true", label: c.label, detail: c.fail };
    const got = v.ok && v.json ? JSON.parse(v.json) : undefined;
    const pass = v.ok && same(got, c.equals);
    return { pass, label: c.label, detail: v.ok ? `${c.fail}\n${c.expr} gave ${JSON.stringify(got)}, expected ${JSON.stringify(c.equals)}.` : `${c.fail}\n${v.error}` };
  });
  return { run: r, checks, passed: !r.error && checks.every((c) => c.pass) };
}
