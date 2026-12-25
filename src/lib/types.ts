export type Level = "Beginner" | "Intermediate" | "Advanced";
export type Lang = "python" | "javascript" | "html" | "css";

/** One automatic check on a student's answer. `fail` is what they read when it does not pass. */
export type Check =
  | { t: "out"; equals: string; label: string; fail: string }
  | { t: "expr"; expr: string; equals: unknown; label: string; fail: string }
  | { t: "src"; re: string; label: string; fail: string }
  | { t: "dom"; js: string; label: string; fail: string };

export interface Quiz { q: string; options: string[]; answer: number; why: string }

export interface Exercise {
  lang: Lang;
  prompt: string;
  starter: string;
  solution: string;
  hint: string;
  checks: Check[];
  /** For CSS exercises: the fixed HTML the student's stylesheet is applied to. */
  page?: string;
}

export interface Lesson {
  slug: string;
  title: string;
  minutes: number;
  objectives: string[];
  /** Light markup: blank-line paragraphs, "## " headings, "- " lists, ~inline code~, **bold**, ~~~lang fences. */
  body: string;
  quiz: Quiz;
  exercise: Exercise;
}
export interface Module { title: string; level: Level; lessons: Lesson[] }
export interface Course {
  slug: string;
  title: string;
  lang: Lang;
  level: Level;
  summary: string;
  outcome: string;
  modules: Module[];
}

export interface TestCase { args: unknown[]; expected: unknown; sample?: boolean }
export interface Challenge {
  slug: string;
  title: string;
  level: Level;
  points: number;
  prompt: string;
  /** Function name per language, following each language's naming style. */
  fn: { python: string; javascript: string };
  params: string[];
  tests: TestCase[];
  solution: { python: string; javascript: string };
}

export interface OutLine { kind: "log" | "warn" | "error"; text: string }
export interface RunResult { out: OutLine[]; error: string | null; results: ExprResult[] }
export interface ExprResult { ok: boolean; json?: string; error?: string }
export interface CheckResult { pass: boolean; label: string; detail: string }

export interface Snippet { id: string; title: string; lang: Lang; code: string; updatedAt: string }
export interface Profile { id: string; name: string; email: string | null }
export interface LearnerState {
  enrolled: string[];
  /** "course/lesson" → ISO time it was completed */
  lessons: Record<string, string>;
  /** challenge slug → ISO time it was first solved */
  solved: Record<string, string>;
  attempts: number;
  snippets: Snippet[];
}
