"use client";
import Link from "next/link";
import { useState } from "react";
import { challenges, courses, totalLessons } from "../content";
import { activity, badges, courseProgress, points, recommended, streak, week } from "../lib/progress";
import { useStore } from "../lib/store";
import { Meter } from "./Learn";
import { Arrow, Lock, Tick } from "../components/Icons";

export function NeedAccount({ what }: { what: string }) {
  const { cloud } = useStore();
  return <div className="page narrow"><h1>{what}</h1><p className="lead">{cloud ? "Log in or create a free account to see this." : "Add your name to open your dashboard."}</p><div className="row"><Link className="btn" href="/signup">Start free</Link>{cloud && <Link className="btn ghost" href="/login">Log in</Link>}</div></div>;
}
export const Loading = () => <div className="page" aria-busy="true"><div className="bone" /><div className="bone tall" /><span className="sr">Loading</span></div>;

export function Dashboard() {
  const { profile, state: s, ready } = useStore();
  if (!ready) return <Loading />;
  if (!profile) return <NeedAccount what="Your dashboard" />;
  const rec = recommended(s), run = streak(s), days = week(s), acts = activity(s), max = Math.max(1, ...days.map((d) => d.count));
  const lessons = Object.keys(s.lessons).length, solved = Object.keys(s.solved).length;
  const mine = courses.filter((c) => s.enrolled.includes(c.slug));
  const first = rec[0];
  return (
    <div className="page wide dash">
      <h1>{lessons ? `Welcome back, ${profile.name.split(" ")[0]}` : `Welcome, ${profile.name.split(" ")[0]}`}</h1>
      {first && (
        <Link className="resume" href={`/learn/${first.course.slug}/${first.lesson.slug}`}>
          <span>{lessons ? "Continue" : "Start here"}: {first.course.title}</span><strong>{first.lesson.title}</strong><small>{first.lesson.minutes} minutes</small><Arrow />
        </Link>
      )}
      <dl className="stats">
        <div><dt>Lessons done</dt><dd>{lessons}<small> of {totalLessons}</small></dd></div>
        <div><dt>Day streak</dt><dd>{run}</dd></div>
        <div><dt>Challenges solved</dt><dd>{solved}<small> of {challenges.length}</small></dd></div>
        <div><dt>Points</dt><dd>{points(s)}</dd></div>
      </dl>
      <div className="grid">
        <section>
          <h2>My courses</h2>
          {mine.length === 0 ? <p className="empty">You have not started a course. <Link href="/courses">Pick one</Link>.</p> : (
            <ul className="mine">{mine.map((c) => { const p = courseProgress(s, c); return <li key={c.slug}><Link href={`/courses/${c.slug}`}>{c.title}</Link><small>{p.done} of {p.total}</small><Meter percent={p.percent} label={c.title} /></li>; })}</ul>
          )}
        </section>
        <section>
          <h2>This week</h2>
          <div className="week" role="img" aria-label={days.map((d) => `${d.label}: ${d.count}`).join(", ")}>{days.map((d, i) => <div key={i}><b>{d.count || ""}</b><i style={{ height: `${(d.count / max) * 100}%` }} /><span>{d.label}</span></div>)}</div>
          <p className="meta">Lessons and challenges finished each day</p>
        </section>
        <section>
          <h2>Up next</h2>
          {rec.length === 0 ? <p>You have finished every lesson. <Link href="/challenges">Try the advanced challenges</Link>.</p> : <ul className="list">{rec.map((x) => <li key={x.course.slug}><Link href={`/learn/${x.course.slug}/${x.lesson.slug}`}>{x.lesson.title}</Link><small>{x.course.title}</small></li>)}</ul>}
        </section>
        <section>
          <h2>Recent activity</h2>
          {acts.length === 0 ? <p className="empty">Finished lessons and solved challenges will show here.</p> : <ul className="list">{acts.map((a) => <li key={a.href}><Link href={a.href}>{a.title}</Link><small>{a.where}, {new Date(a.at).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</small></li>)}</ul>}
        </section>
        <section>
          <h2>Badges</h2>
          <ul className="badges">{badges(s).map((b) => <li key={b.name} className={b.on ? "on" : ""}>{b.on ? <Tick /> : <Lock />}<div><strong>{b.name}</strong><small>{b.on ? "Earned" : b.how}</small></div></li>)}</ul>
        </section>
        <section>
          <h2>Plan and AI credits</h2>
          <p>You are on the <strong>Free</strong> plan.</p>
          <p>AI credits will appear here when the tutor opens. <Link href="/pricing">See the plans</Link></p>
        </section>
      </div>
    </div>
  );
}

export function Account() {
  const store = useStore();
  const [name, setName] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [sure, setSure] = useState(false);
  if (!store.ready) return <Loading />;
  if (!store.profile) return <NeedAccount what="Your account" />;
  const v = name ?? store.profile.name;
  return (
    <div className="page narrow">
      <h1>Your account</h1>
      <form className="form" onSubmit={async (e) => { e.preventDefault(); if (!v.trim()) { setMsg("Enter a name."); return; } const r = await store.rename(v.trim()); setMsg(r.error ?? r.message ?? ""); }}>
        <label htmlFor="name">Name</label><input id="name" value={v} maxLength={60} onChange={(e) => { setName(e.target.value); setMsg(""); }} autoComplete="name" />
        <button className="btn">Save name</button><p role="status">{msg}</p>
      </form>
      {store.profile.email && <p>Email: {store.profile.email}. <Link href="/reset-password">Change password</Link></p>}
      <h2>Subscription</h2>
      <p>Free plan. There is nothing to renew and no payment history.</p>
      <h2>Log out</h2>
      <p>{store.cloud ? "Your progress stays in your account." : "Your progress is stored in this browser and stays here."}</p>
      <button className="btn ghost" onClick={() => store.signOut()}>Log out</button>
      {!store.cloud && <><h2>Start over</h2><p>Removes your name, progress and saved code from this browser. This cannot be undone.</p>
        {sure ? <div className="row"><button className="btn danger" onClick={() => { store.eraseDevice(); }}>Yes, remove everything</button><button className="btn ghost" onClick={() => setSure(false)}>Keep it</button></div> : <button className="btn ghost" onClick={() => setSure(true)}>Remove my data</button>}</>}
    </div>
  );
}
