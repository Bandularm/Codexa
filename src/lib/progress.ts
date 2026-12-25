import type { Course, LearnerState } from "./types";
import { challenges, courses, lessonKey, lessonsOf } from "../content";

export const emptyState = (): LearnerState => ({ enrolled: [], lessons: {}, solved: {}, attempts: 0, snippets: [] });

export function courseProgress(s: LearnerState, c: Course) {
  const all = lessonsOf(c);
  const done = all.filter((l) => s.lessons[lessonKey(c.slug, l.slug)]).length;
  const next = all.find((l) => !s.lessons[lessonKey(c.slug, l.slug)]) ?? null;
  return { done, total: all.length, percent: Math.round((done / all.length) * 100), next };
}

/** Days are counted in the learner's own time zone. */
const day = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export function streak(s: LearnerState, now = new Date()): number {
  const days = new Set([...Object.values(s.lessons), ...Object.values(s.solved)].map((t) => day(new Date(t))));
  const d = new Date(now);
  if (!days.has(day(d))) d.setDate(d.getDate() - 1); // today can still be saved
  let n = 0;
  while (days.has(day(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export function week(s: LearnerState, now = new Date()) {
  const times = [...Object.values(s.lessons), ...Object.values(s.solved)].map((t) => day(new Date(t)));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now); d.setDate(d.getDate() - 6 + i);
    return { label: d.toLocaleDateString("en", { weekday: "short" }), count: times.filter((t) => t === day(d)).length };
  });
}
export const points = (s: LearnerState) => challenges.reduce((n, c) => n + (s.solved[c.slug] ? c.points : 0), 0);

export function recommended(s: LearnerState) {
  const byUse = [...courses].sort((a, b) => Number(s.enrolled.includes(b.slug)) - Number(s.enrolled.includes(a.slug)));
  return byUse.flatMap((c) => { const n = courseProgress(s, c).next; return n ? [{ course: c, lesson: n }] : []; }).slice(0, 3);
}
export function activity(s: LearnerState) {
  const names = new Map(courses.flatMap((c) => lessonsOf(c).map((l) => [lessonKey(c.slug, l.slug), { title: l.title, where: c.title, href: `/learn/${c.slug}/${l.slug}` }] as const)));
  const ch = new Map(challenges.map((c) => [c.slug, { title: c.title, where: `Challenge, ${c.points} points`, href: `/challenges/${c.slug}` }] as const));
  return [
    ...Object.entries(s.lessons).map(([k, at]) => ({ at, ...names.get(k)! })),
    ...Object.entries(s.solved).map(([k, at]) => ({ at, ...ch.get(k)! })),
  ].filter((x) => x.title).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6);
}
export function badges(s: LearnerState) {
  const lessons = Object.keys(s.lessons).length, solved = Object.keys(s.solved).length, run = streak(s);
  const finished = courses.filter((c) => courseProgress(s, c).percent === 100).length;
  return [
    { name: "First lesson", how: "Finish any lesson", on: lessons >= 1 },
    { name: "Ten lessons", how: "Finish 10 lessons", on: lessons >= 10 },
    { name: "Three in a row", how: "Learn 3 days in a row", on: run >= 3 },
    { name: "Problem solver", how: "Solve a challenge", on: solved >= 1 },
    { name: "Hard mode", how: "Solve an advanced challenge", on: challenges.some((c) => c.level === "Advanced" && s.solved[c.slug]) },
    { name: "Course complete", how: "Finish a whole course", on: finished >= 1 },
  ];
}
