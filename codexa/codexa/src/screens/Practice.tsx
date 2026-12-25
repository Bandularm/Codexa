"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { callText, challengeExercise, challenges, getChallenge, literal } from "../content";
import { points } from "../lib/progress";
import { useStore } from "../lib/store";
import { warmPython } from "../lib/runner";
import type { Lang } from "../lib/types";
import { Editor } from "../components/Editor";
import { Console, Preview, Workbench, langName, useRun } from "../components/Run";
import { Play, Tick } from "../components/Icons";
import { NotFound } from "./Misc";

const samples: Record<Lang, { title: string; code: string }[]> = {
  python: [
    { title: "Times table", code: "number = 7\nfor i in range(1, 11):\n    print(f\"{number} x {i} = {number * i}\")\n" },
    { title: "Guess the average", code: "marks = {\"Asha\": 82, \"Nuwan\": 67, \"Fathima\": 91}\naverage = sum(marks.values()) / len(marks)\nfor name, mark in marks.items():\n    where = \"above\" if mark > average else \"below\"\n    print(f\"{name}: {mark} ({where} the average)\")\n" },
    { title: "Triangle of stars", code: "rows = 6\nfor r in range(1, rows + 1):\n    print(\" \" * (rows - r) + \"* \" * r)\n" },
  ],
  javascript: [
    { title: "Shopping list", code: "const basket = [\n  { item: \"Rice\", price: 230 },\n  { item: \"Dhal\", price: 340 },\n  { item: \"Tea\", price: 450 },\n];\nfor (const { item, price } of basket) console.log(item, price);\nconsole.log(\"Total:\", basket.reduce((sum, b) => sum + b.price, 0));\n" },
    { title: "Countdown", code: "let n = 3;\nconst timer = setInterval(() => {\n  console.log(n === 0 ? \"Go!\" : n);\n  if (n === 0) clearInterval(timer);\n  n--;\n}, 600);\n" },
    { title: "FizzBuzz", code: "for (let i = 1; i <= 15; i++) {\n  const word = (i % 3 ? \"\" : \"Fizz\") + (i % 5 ? \"\" : \"Buzz\");\n  console.log(word || i);\n}\n" },
  ],
  html: [
    { title: "Tip calculator", code: "<style>\n  body { font-family: system-ui; padding: 20px; }\n  input { font-size: 18px; padding: 8px; }\n</style>\n<label>Bill <input id=\"bill\" type=\"number\" value=\"2500\"></label>\n<p>With 10% service: Rs. <strong id=\"out\"></strong></p>\n<script>\n  const bill = document.querySelector(\"#bill\");\n  const show = () => (document.querySelector(\"#out\").textContent = (bill.value * 1.1).toFixed(2));\n  bill.addEventListener(\"input\", show);\n  show();\n</script>\n" },
    { title: "Simple page", code: "<!doctype html>\n<html lang=\"en\">\n<body>\n  <h1>My first page</h1>\n  <p>Change me and press Run.</p>\n</body>\n</html>\n" },
  ],
  css: [
    { title: "Rising sun", code: "body {\n  margin: 0;\n  height: 100vh;\n  background: linear-gradient(#ffcf9e, #ff7a59);\n  overflow: hidden;\n}\n\n.shape {\n  width: 140px;\n  height: 140px;\n  margin: 60px auto;\n  border-radius: 50%;\n  background: #fff3d9;\n  animation: rise 3s ease-out;\n}\n\n@keyframes rise {\n  from { transform: translateY(200px); }\n}\n" },
  ],
};
const cssPage = '<div class="shape"></div>';
const order: Lang[] = ["python", "javascript", "html", "css"];

export function Playground() {
  const store = useStore();
  const [lang, setLang] = useState<Lang>("python");
  const [code, setCode] = useState(samples.python[0].code);
  const [base, setBase] = useState(samples.python[0].code);
  const [shown, setShown] = useState<string | null>(null);
  const [title, setTitle] = useState("Times table");
  const [id, setId] = useState<string>();
  const [note, setNote] = useState("");
  const r = useRun();
  const web = lang === "html" || lang === "css";
  useEffect(() => { if (lang === "python") warmPython(); }, [lang]);
  const open = (l: Lang, t: string, c: string, sid?: string) => { setLang(l); setTitle(t); setCode(c); setBase(c); setId(sid); setShown(null); setNote(""); r.clear(); };
  const go = () => { setNote(""); if (web) { r.clear(); setShown(null); setTimeout(() => setShown(code), 0); } else r.go(lang, code); };
  const save = () => { setId(store.saveSnippet({ id, title, lang, code })); setBase(code); setNote("Saved."); };
  return (
    <div className="page wide">
      <h1>Playground</h1>
      <p className="lead">Write anything and run it. Your code runs on your own device, in a sealed box.</p>
      <div className="tabs" role="group" aria-label="Language">
        {order.map((l) => <button key={l} aria-pressed={l === lang} onClick={() => l !== lang && open(l, samples[l][0].title, samples[l][0].code)}>{langName[l]}</button>)}
      </div>
      <div className="play">
        <div className="bench">
          <div className="bar">
            <label className="sr" htmlFor="snip">Name</label><input id="snip" value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} />
            <label className="sr" htmlFor="ex">Load an example</label>
            <select id="ex" value="" onChange={(e) => { const s = samples[lang][Number(e.target.value)]; open(lang, s.title, s.code); }}>
              <option value="" disabled>Load an example</option>{samples[lang].map((s, i) => <option key={s.title} value={i}>{s.title}</option>)}
            </select>
          </div>
          <Editor value={code} lang={lang} onChange={setCode} onRun={go} label="Playground code" />
          <div className="actions">
            <button className="btn" onClick={go} disabled={r.busy}><Play /> Run</button>
            <button className="btn ghost" onClick={save}>Save</button>
            <button className="link" onClick={() => setCode(base)} disabled={code === base}>Reset code</button>
            <span role="status">{note}</span>
          </div>
        </div>
        <div className="bench">
          <div className="bar"><strong>{web ? "Page" : "Output"}</strong><button className="link" onClick={() => { r.clear(); setShown(null); }}>Clear</button></div>
          {web ? (shown !== null ? <Preview code={shown} lang={lang} page={cssPage} onOut={(l) => r.setLines((x) => (x.length < 400 ? [...x, l] : x))} /> : <Console lines={[]} error={null} idle="Press Run to see your page." />) : <Console lines={r.lines} error={r.error} busy={r.busy} idle={r.ran ? undefined : "Press Run to see the output."} />}
          {web && r.lines.length > 0 && <Console lines={r.lines} error={null} />}
        </div>
      </div>
      <h2>Saved code</h2>
      {store.state.snippets.length === 0 ? <p className="empty">Nothing saved yet. Name your code above and press Save.</p> : (
        <ul className="list">{store.state.snippets.map((s) => (
          <li key={s.id}><button className="link" onClick={() => { open(s.lang, s.title, s.code, s.id); scrollTo({ top: 0 }); }}>{s.title}</button><small>{langName[s.lang]}, {new Date(s.updatedAt).toLocaleDateString()}</small><button className="link quiet" aria-label={`Delete ${s.title}`} onClick={() => { store.deleteSnippet(s.id); if (s.id === id) setId(undefined); }}>Delete</button></li>
        ))}</ul>
      )}
    </div>
  );
}

export function Challenges() {
  const { state } = useStore();
  const solved = Object.keys(state.solved).length;
  return (
    <div className="page">
      <h1>Challenges</h1>
      <p className="lead">Solve each one in Python or JavaScript. {solved > 0 ? `You have solved ${solved} of ${challenges.length} and earned ${points(state)} points.` : "Points add up as you go."}</p>
      {(["Beginner", "Intermediate", "Advanced"] as const).map((lv) => (
        <section key={lv} className="module">
          <h2>{lv}</h2>
          <ol>{challenges.filter((c) => c.level === lv).map((c) => <li key={c.slug}><Link href={`/challenges/${c.slug}`}><i className={state.solved[c.slug] ? "dot done" : "dot"}>{state.solved[c.slug] && <Tick />}</i><span>{c.title}{state.solved[c.slug] && <span className="sr"> (solved)</span>}</span><small>{c.points} points</small></Link></li>)}</ol>
        </section>
      ))}
      <p className="meta">A leaderboard will follow. It needs answers to be checked on a server, so that scores cannot be faked.</p>
    </div>
  );
}

export function ChallengePage({ slug }: { slug: string }) {
  const store = useStore();
  const [lang, setLang] = useState<"python" | "javascript">("python");
  const c = getChallenge(slug);
  if (!c) return <NotFound />;
  const ex = challengeExercise(c, lang);
  const sample = c.tests.filter((t) => t.sample);
  const show = (t: string) => (lang === "python" ? `print(${t})` : `console.log(${t})`);
  const next = challenges[challenges.indexOf(c) + 1];
  return (
    <div className="lesson">
      <div className="cols">
        <article>
          <p><Link href="/challenges">All challenges</Link></p>
          <h1>{c.title}</h1>
          <p className="meta"><span className={`level ${c.level}`}>{c.level}</span> {c.points} points{store.state.solved[slug] && ", solved"}</p>
          <p className="big">{c.prompt}</p>
          <h2>Examples</h2>
          <div className="scroll"><table><thead><tr><th scope="col">Call</th><th scope="col">Result</th></tr></thead><tbody>{sample.map((t, i) => <tr key={i}><td><code>{callText(c, t, lang)}</code></td><td><code>{literal(t.expected, lang)}</code></td></tr>)}</tbody></table></div>
          <p>Your function must <strong>return</strong> the answer. Run tries the first example, and Check my answer tries all {c.tests.length} cases.</p>
        </article>
        <section className="task" aria-label="Your answer">
          <div className="tabs" role="group" aria-label="Language">{(["python", "javascript"] as const).map((l) => <button key={l} aria-pressed={l === lang} onClick={() => setLang(l)}>{langName[l]}</button>)}</div>
          <Workbench key={slug + lang} id={`challenge/${slug}/${lang}`} ex={ex} sample={show(callText(c, sample[0], lang))} onResult={(ok, code) => store.submitChallenge(slug, lang, code, ok)} />
          {store.state.solved[slug] && <div className="onward"><p><strong>Solved.</strong></p><Link className="btn" href={next ? `/challenges/${next.slug}` : "/challenges"}>{next ? `Next: ${next.title}` : "Back to all challenges"}</Link></div>}
        </section>
      </div>
    </div>
  );
}
