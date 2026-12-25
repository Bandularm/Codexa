"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { courses, getCourse, lessonsOf, minutesOf, totalLessons, challenges } from "../content";
import { useStore } from "../lib/store";
import { Editor } from "../components/Editor";
import { Preview, Workbench, langName } from "../components/Run";
import { Arrow, Waves } from "../components/Icons";
import { PlanCards } from "./Pricing";

const flower = `// Change a number. Watch the flower.
const petals = 12;
const rings = 5;

for (let r = rings; r > 0; r--) {
  for (let p = 0; p < petals; p++) {
    draw(p * (360 / petals), r);
  }
}`;
/** Gives the hero program its draw(turn, ring) helper and a canvas to draw on. */
const stage = (code: string) => `<!doctype html><style>html,body{margin:0;height:100%;overflow:hidden}svg{width:100%;height:100%;display:block}</style>
<svg id="s" viewBox="-210 -210 420 420" role="img" aria-label="A flower drawn by the program"></svg>
<script>{const s=document.getElementById("s"),c=["#8fe0ff","#19b4ff","#0a6cff","#4a2ce6","#8a2be8"];let n=0;self.draw=(turn,ring)=>{if(++n>900)return;const l=Math.min(ring,8)*38+8,w=l*.24,e=document.createElementNS("http://www.w3.org/2000/svg","path");e.setAttribute("d","M0 0C"+w+" "+-l*.35+" "+w+" "+-l*.75+" 0 "+-l+"C"+-w+" "+-l*.75+" "+-w+" "+-l*.35+" 0 0Z");e.setAttribute("transform","rotate("+(turn+(ring%2?0:15))+")");e.setAttribute("fill",c[(ring-1)%5]);e.setAttribute("stroke","#05061c");e.setAttribute("stroke-width","2");s.append(e)}}<\/script>
<script>${code.replaceAll("</script", "<\\/script")}<\/script>`;

const tryIt = getCourse("javascript")!.modules[0].lessons[2];
const tryEx = {
  ...tryIt.exercise,
  prompt: "This function should return the price of n bus tickets at 60 rupees each. It has a bug. Can you fix it?",
  starter: "function fare(n) {\n  return n + 60;\n}\n\nconsole.log(fare(3));\n",
  solution: "function fare(n) {\n  return n * 60;\n}\n\nconsole.log(fare(3));",
  hint: "Three tickets should cost 180. Which sign turns 3 and 60 into 180?",
  checks: [
    { t: "expr" as const, expr: "fare(3)", equals: 180, label: "3 tickets cost 180", fail: "Adding gives the wrong total." },
    { t: "expr" as const, expr: "fare(0)", equals: 0, label: "0 tickets cost 0", fail: "No tickets, nothing to pay." },
  ],
};

export function Home() {
  const [code, setCode] = useState(flower);
  const [shown, setShown] = useState(flower);
  const { profile } = useStore();
  useEffect(() => { const t = setTimeout(() => setShown(code), 350); return () => clearTimeout(t); }, [code]);
  const start = profile ? "/dashboard" : "/signup";
  return (
    <>
      <div className="stagewrap"><Waves side="a" /><Waves side="b" /><section className="hero">
        <div className="say">
          <h1>Learn to code by writing code</h1>
          <p>CODEXA takes you from your first line to your first app. Read a little, write it yourself, and find out straight away whether it works.</p>
          <div className="row"><Link className="btn" href={start}>{profile ? "Go to your dashboard" : "Start free"}</Link><Link className="btn ghost" href="/courses">See the courses</Link></div>
        </div>
        <div className="art"><Preview code={stage(shown)} lang="html" title="Flower drawn by the code beside it" /></div>
        <div className="live"><Editor value={code} lang="javascript" onChange={setCode} label="Flower program, editable" /></div>
      </section></div>

      <section className="band try">
        <div className="split">
          <div>
            <h2>Every lesson asks you to do something</h2>
            <p>A short explanation, an example you can change, then an exercise. CODEXA runs your answer, checks it and explains what went wrong.</p>
            <p>This one has a bug. {tryEx.prompt.replace("It has a bug. ", "")}</p>
          </div>
          <Workbench id="home-try" ex={tryEx} />
        </div>
      </section>

      <section className="band">
        <h2>Five courses, {totalLessons} lessons</h2>
        <p className="lead">Start with Python if you want to learn programming itself. Start with HTML if you want to see a page on screen today.</p>
        <CourseRows />
        <p><Link href="/challenges" className="more">Or test yourself with {challenges.length} coding challenges <Arrow /></Link></p>
      </section>

      <section className="band deep">
        <div className="split">
          <div>
            <h2>Next: a tutor that asks before it tells</h2>
            <p>The CODEXA AI tutor is the next thing we plan to open. It will read your code, explain errors in plain words and guide you to the answer, the way a patient teacher would.</p>
            <p>It is not open yet. Hints and explained checks are already in every lesson, free.</p>
          </div>
          <figure className="chat">
            <div className="me">Why does my loop never print 10?<pre>{"for n in range(1, 10):\n    print(n)"}</pre></div>
            <div className="ai">Good question. What is the last number you do see? Compare it with the second number inside range, and tell me what you notice.</div>
            <figcaption>Sample conversation, written to show the idea.</figcaption>
          </figure>
        </div>
      </section>

      <section className="band">
        <h2>Free to learn. Pay only for the AI tutor.</h2>
        <PlanCards />
        <p><Link href="/pricing" className="more">Compare the plans <Arrow /></Link></p>
      </section>

      <section className="band tight">
        <h2>Student stories</h2>
        <p className="lead">CODEXA is new, so there are no reviews yet. These are placeholders that show where real ones will go.</p>
        <div className="stories">
          {[["A school student", "How they used the Python course alongside ICT lessons."], ["Someone changing careers", "What they built after the web courses."], ["A teacher", "How a class used the challenges together."]].map(([who, what]) => (
            <div key={who}><strong>{who}</strong><p>{what}</p><small>Sample placeholder</small></div>
          ))}
        </div>
      </section>

      <section className="band finale">
        <h2>Your first program takes six minutes</h2>
        <Link className="btn dark" href="/learn/python/print">Open lesson one <Arrow /></Link>
      </section>
    </>
  );
}

export function CourseRows() {
  const { state, ready } = useStore();
  return (
    <ul className="courses">
      {courses.map((c) => {
        const n = lessonsOf(c).length, done = lessonsOf(c).filter((l) => state.lessons[`${c.slug}/${l.slug}`]).length;
        return (
          <li key={c.slug}><Link href={`/courses/${c.slug}`}>
            <h3>{c.title}</h3>
            <p>{c.summary}</p>
            <span className="meta">{c.level}<br />{n} lessons, about {minutesOf(c)} min{ready && done > 0 && <><br /><b>{done} of {n} done</b></>}</span>
            <Arrow />
          </Link></li>
        );
      })}
    </ul>
  );
}
export { langName };
