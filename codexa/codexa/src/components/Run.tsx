"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Exercise, Lang, OutLine } from "../lib/types";
import { grade, run, warmPython, webDoc } from "../lib/runner";
import { drafts } from "../lib/store";
import { Editor } from "./Editor";
import { Tick, Cross, Play } from "./Icons";

export const langName: Record<Lang, string> = { python: "Python", javascript: "JavaScript", html: "HTML", css: "CSS" };
const isWeb = (l: Lang) => l === "html" || l === "css";

/** A live page preview. Console messages from the page are passed up. */
export function Preview({ code, lang, page, onOut, title = "Page preview" }: { code: string; lang: Lang; page?: string; onOut?(l: OutLine): void; title?: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const cb = useRef(onOut);
  cb.current = onOut;
  useEffect(() => {
    const on = (e: MessageEvent) => { if (e.source === ref.current?.contentWindow && e.data?.k === "out") cb.current?.({ kind: e.data.kind, text: String(e.data.text) }); };
    addEventListener("message", on);
    return () => removeEventListener("message", on);
  }, []);
  const doc = useMemo(() => webDoc(code, lang, page), [code, lang, page]);
  return <iframe ref={ref} className="preview" sandbox="allow-scripts allow-forms" srcDoc={doc} title={title} />;
}

export function Console({ lines, error, busy, idle }: { lines: OutLine[]; error: string | null; busy?: boolean; idle?: string }) {
  return (
    <div className="console" role="log" aria-label="Output">
      {lines.map((l, i) => <div key={i} className={l.kind}>{l.text || "\u00a0"}</div>)}
      {error && <div className="error">{error}</div>}
      {busy && <div className="quiet">Running…</div>}
      {!busy && !error && !lines.length && <div className="quiet">{idle ?? "Finished. Nothing was printed."}</div>}
    </div>
  );
}

/** Runs code and keeps its output. */
export function useRun() {
  const [lines, setLines] = useState<OutLine[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [ran, setRan] = useState(false);
  const turn = useRef(0);
  const clear = () => { turn.current++; setLines([]); setError(null); setRan(false); setBusy(false); };
  const begin = () => { const n = ++turn.current; setLines([]); setError(null); setBusy(true); setRan(true); return n; };
  const add = (n: number) => (l: OutLine) => { if (turn.current === n) setLines((x) => [...x, l]); };
  const end = (n: number, e: string | null) => { if (turn.current === n) { setError(e); setBusy(false); } };
  const go = async (lang: Lang, code: string) => { const n = begin(); const r = await run(lang, code, [], add(n)); end(n, r.error); };
  return { lines, error, busy, ran, clear, begin, add, end, go, setLines };
}

/** An example inside a lesson: editable and runnable in place. */
export function Example({ code, lang }: { code: string; lang: Lang }) {
  const [text, setText] = useState(code);
  const [shown, setShown] = useState(code);
  const r = useRun();
  const web = isWeb(lang);
  const go = () => (web ? setShown(text) : r.go(lang, text));
  return (
    <figure className="example">
      <Editor value={text} lang={lang} onChange={setText} onRun={go} label={`${langName[lang]} example, editable`} />
      <figcaption>
        <button className="btn small" onClick={go} disabled={r.busy}><Play /> Run</button>
        {text !== code && <button className="link" onClick={() => { setText(code); setShown(code); r.clear(); }}>Undo my changes</button>}
      </figcaption>
      {web ? <Preview code={shown} lang={lang} title="Result of this example" /> : r.ran && <Console lines={r.lines} error={r.error} busy={r.busy} />}
    </figure>
  );
}

/** Editor, output and automatic feedback for an exercise or a challenge. */
export function Workbench({ ex, id, onResult, sample }: { ex: Exercise; id: string; onResult?(passed: boolean, code: string): void; sample?: string }) {
  const [code, setCode] = useState(ex.starter);
  const [checks, setChecks] = useState<Awaited<ReturnType<typeof grade>>["checks"] | null>(null);
  const [passed, setPassed] = useState(false);
  const [tries, setTries] = useState(0);
  const [hint, setHint] = useState(false);
  const [answer, setAnswer] = useState(false);
  const [checking, setChecking] = useState(false);
  const [shown, setShown] = useState(ex.starter);
  const r = useRun();
  const web = isWeb(ex.lang);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = drafts.get(id) ?? ex.starter;
    setCode(d); setShown(d); setChecks(null); setPassed(false); setTries(0); setHint(false); setAnswer(false); r.clear();
    if (ex.lang === "python") warmPython();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const edit = (v: string) => { setCode(v); drafts.set(id, v === ex.starter ? null : v); };
  const runOnly = () => { setChecks(null); if (web) { r.clear(); setShown(code); } else r.go(ex.lang, code + (sample ? `\n${sample}` : "")); };
  const check = async () => {
    setChecking(true);
    if (web) setShown(code);
    const n = r.begin();
    const g = await grade(ex, code, web ? undefined : r.add(n));
    r.end(n, g.run.error);
    setChecks(g.checks); setPassed(g.passed); setChecking(false);
    if (!g.passed) setTries((t) => t + 1);
    onResult?.(g.passed, code);
    setTimeout(() => box.current?.scrollIntoView({ block: "nearest" }), 50);
  };
  const reset = () => { edit(ex.starter); setShown(ex.starter); setChecks(null); r.clear(); };

  return (
    <div className="bench">
      <div className="bar"><strong>{langName[ex.lang]}</strong><button className="link" onClick={reset}>Reset code</button></div>
      <Editor value={code} lang={ex.lang} onChange={edit} onRun={runOnly} label="Your code" />
      <div className="actions">
        <button className="btn ghost" onClick={runOnly} disabled={r.busy}><Play /> Run</button>
        <button className="btn" onClick={check} disabled={r.busy || checking}>{checking ? "Checking…" : "Check my answer"}</button>
      </div>
      {web ? <Preview code={shown} lang={ex.lang} page={ex.page} title="Your page" /> : <Console lines={r.lines} error={r.error} busy={r.busy} idle={r.ran ? undefined : "Output appears here when you run your code."} />}
      <div ref={box} aria-live="polite">
        {checks && (
          <div className={passed ? "verdict pass" : "verdict"}>
            <strong>{passed ? "Correct. Everything passed." : `${checks.filter((c) => c.pass).length} of ${checks.length} passed. Here is what to fix.`}</strong>
            <ul>{checks.map((c, i) => <li key={i} className={c.pass ? "ok" : "no"}>{c.pass ? <Tick /> : <Cross />}<div>{c.label}{!c.pass && <p>{c.detail}</p>}</div></li>)}</ul>
          </div>
        )}
      </div>
      {!passed && (
        <div className="help">
          {ex.hint && (hint ? <p><strong>Hint.</strong> {ex.hint}</p> : <button className="link" onClick={() => setHint(true)}>Show a hint</button>)}
          {tries >= 2 && (answer ? <pre>{ex.solution}</pre> : <button className="link" onClick={() => setAnswer(true)}>Show one possible answer</button>)}
        </div>
      )}
    </div>
  );
}
