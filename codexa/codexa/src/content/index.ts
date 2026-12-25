import type { Challenge, Check, Course, Exercise, Lesson, TestCase } from "../lib/types";
import { python } from "./python";
import { html } from "./html";
import { css } from "./css";
import { javascript } from "./javascript";
import { webdev } from "./webdev";
import { challenges } from "./challenges";

export { challenges };
export const courses: Course[] = [python, html, css, javascript, webdev];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
export const getChallenge = (slug: string) => challenges.find((c) => c.slug === slug);
export const lessonsOf = (c: Course): Lesson[] => c.modules.flatMap((m) => m.lessons);
export const lessonKey = (course: string, lesson: string) => `${course}/${lesson}`;
export const totalLessons = courses.reduce((n, c) => n + lessonsOf(c).length, 0);
export const minutesOf = (c: Course) => lessonsOf(c).reduce((n, l) => n + l.minutes, 0);

const camel = (s: string) => s.replace(/_(\w)/g, (_, x: string) => x.toUpperCase());
export const paramsFor = (c: Challenge, lang: "python" | "javascript") => (lang === "python" ? c.params : c.params.map(camel)).join(", ");

const pyLiteral = (v: unknown): string =>
  v === null ? "None" : v === true ? "True" : v === false ? "False"
    : Array.isArray(v) ? `[${v.map(pyLiteral).join(", ")}]`
    : typeof v === "object" ? `{${Object.entries(v as object).map(([k, x]) => `${JSON.stringify(k)}: ${pyLiteral(x)}`).join(", ")}}`
    : JSON.stringify(v);
const jsLiteral = (v: unknown): string => Array.isArray(v) ? `[${v.map(jsLiteral).join(", ")}]` : JSON.stringify(v);
export const literal = (v: unknown, lang: "python" | "javascript") => (lang === "python" ? pyLiteral(v) : jsLiteral(v));
export const callText = (c: Challenge, t: TestCase, lang: "python" | "javascript") =>
  `${c.fn[lang]}(${t.args.map((a) => literal(a, lang)).join(", ")})`;

/** A challenge is graded the same way as an exercise, one check per test case. */
export function challengeExercise(c: Challenge, lang: "python" | "javascript"): Exercise {
  const args = paramsFor(c, lang);
  return {
    lang,
    prompt: c.prompt,
    starter: lang === "python"
      ? `def ${c.fn.python}(${args}):\n    # your code here\n    pass\n`
      : `function ${c.fn.javascript}(${args}) {\n  // your code here\n}\n`,
    solution: c.solution[lang],
    hint: "",
    checks: c.tests.map((t, i): Check => ({
      t: "expr", expr: callText(c, t, lang), equals: t.expected,
      label: t.sample ? `Sample ${i + 1}` : `Test ${i + 1}`, fail: "This case gave a different answer.",
    })),
  };
}
