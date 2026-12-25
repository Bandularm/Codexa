"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getCourse, lessonKey, lessonsOf, minutesOf } from "../content";
import { courseProgress } from "../lib/progress";
import { useStore } from "../lib/store";
import type { Quiz } from "../lib/types";
import { Prose } from "../components/Prose";
import { Workbench } from "../components/Run";
import { CourseRows } from "./Home";
import { Arrow, Tick } from "../components/Icons";
import { NotFound } from "./Misc";

export function Courses() {
  return <div className="page"><h1>Courses</h1><p className="lead">New to all of this? Take Python or HTML first. Web Development comes last, once you know HTML, CSS and JavaScript.</p><CourseRows /></div>;
}

export function Meter({ percent, label }: { percent: number; label: string }) {
  return <div className="meter" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label={label}><i style={{ width: `${percent}%` }} /></div>;
}

export function CoursePage({ slug }: { slug: string }) {
  const { state, enroll } = useStore();
  const c = getCourse(slug);
  if (!c) return <NotFound />;
  const p = courseProgress(state, c);
  const all = lessonsOf(c);
  const go = p.next ?? all[0];
  return (
    <div className="page">
      <p><Link href="/courses">All courses</Link></p>
      <h1>{c.title}</h1>
      <p className="lead">{c.summary}</p>
      <p>{c.outcome}</p>
      <p className="meta">{c.level}. {all.length} lessons, about {minutesOf(c)} minutes.</p>
      {p.done > 0 && <><Meter percent={p.percent} label={`${c.title} progress`} /><p className="meta">{p.done} of {p.total} lessons done</p></>}
      <Link className="btn" href={`/learn/${c.slug}/${go.slug}`} onClick={() => enroll(c.slug)}>{p.done === 0 ? "Start this course" : p.next ? "Continue" : "Go through it again"}</Link>
      {c.modules.map((m) => (
        <section key={m.title} className="module">
          <h2>{m.title}</h2><span className={`level ${m.level}`}>{m.level}</span>
          <ol>{m.lessons.map((l) => {
            const done = !!state.lessons[lessonKey(c.slug, l.slug)];
            return <li key={l.slug}><Link href={`/learn/${c.slug}/${l.slug}`} onClick={() => enroll(c.slug)}><i className={done ? "dot done" : "dot"}>{done && <Tick />}</i><span>{l.title}{done && <span className="sr"> (done)</span>}</span><small>{l.minutes} min</small></Link></li>;
          })}</ol>
        </section>
      ))}
    </div>
  );
}

function QuizBox({ quiz }: { quiz: Quiz }) {
  const [pick, setPick] = useState<number | null>(null);
  const right = pick === quiz.answer;
  return (
    <fieldset className="quiz">
      <legend>Quick check</legend>
      <p>{quiz.q}</p>
      {quiz.options.map((o, i) => <button key={i} type="button" aria-pressed={pick === i} className={pick === i ? (right ? "right" : "wrong") : ""} onClick={() => setPick(i)}>{o}</button>)}
      <div aria-live="polite">{pick !== null && <p><strong>{right ? "Yes." : "Not this one."}</strong> {quiz.why}</p>}</div>
    </fieldset>
  );
}

export function LessonPage({ course, lesson }: { course: string; lesson: string }) {
  const store = useStore();
  const [just, setJust] = useState(false);
  const bench = useRef<HTMLElement>(null);
  useEffect(() => setJust(false), [course, lesson]);
  const c = getCourse(course);
  const all = c ? lessonsOf(c) : [];
  const i = all.findIndex((l) => l.slug === lesson);
  if (!c || i < 0) return <NotFound />;
  const l = all[i], next = all[i + 1];
  const done = !!store.state.lessons[lessonKey(course, lesson)];
  return (
    <div className="lesson">
      <nav className="steps" aria-label={`${c.title} lessons`}>
        <Link href={`/courses/${c.slug}`}>{c.title}</Link>
        <ol>{all.map((x, n) => <li key={x.slug}><Link href={`/learn/${c.slug}/${x.slug}`} aria-current={n === i ? "step" : undefined} className={store.state.lessons[lessonKey(c.slug, x.slug)] ? "done" : ""} aria-label={`Lesson ${n + 1}: ${x.title}`} title={x.title} /></li>)}</ol>
        <span>{i + 1} of {all.length}</span>
      </nav>
      <div className="cols">
        <article>
          <h1>{l.title}</h1>
          <ul className="goals">{l.objectives.map((o) => <li key={o}><Tick />{o}</li>)}</ul>
          <button className="btn ghost jump" onClick={() => bench.current?.scrollIntoView({ behavior: "smooth" })}>Skip to the exercise</button>
          <Prose key={`${course}/${lesson}`} text={l.body} />
          <QuizBox key={l.slug} quiz={l.quiz} />
        </article>
        <section className="task" ref={bench} aria-label="Exercise">
          <h2>Your turn</h2>
          <p>{l.exercise.prompt}</p>
          {l.exercise.lang === "css" && <details><summary>See the HTML you are styling</summary><pre>{l.exercise.page}</pre></details>}
          <Workbench key={`${course}/${lesson}`} id={`${course}/${lesson}`} ex={l.exercise} onResult={(ok) => { if (ok) { store.completeLesson(course, lesson); setJust(true); } }} />
          {(done || just) && (
            <div className="onward">
              <p><strong>{next ? "Lesson complete." : `That was the last lesson of ${c.title}.`}</strong>{!store.profile && <> <Link href="/signup">{store.cloud ? "Create a free account" : "Add your name"}</Link> to keep your progress on a dashboard.</>}</p>
              <Link className="btn" href={next ? `/learn/${c.slug}/${next.slug}` : store.profile ? "/dashboard" : "/courses"}>{next ? `Next: ${next.title}` : "See what is next"} <Arrow /></Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
