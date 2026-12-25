"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Lang, LearnerState, Profile, Snippet } from "./types";
import { emptyState } from "./progress";
import { cloud, supabase } from "./supabase/client";
import { courses, getChallenge, lessonKey, lessonsOf } from "../content";

const KEY = "codexa.v1";
interface Saved { profile: Profile | null; state: LearnerState }

function readDevice(): Saved {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (v?.state) return { profile: v.profile ?? null, state: { ...emptyState(), ...v.state } };
  } catch { /* storage can be blocked or damaged: start clean */ }
  return { profile: null, state: emptyState() };
}
function writeDevice(v: Saved): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; }
}

async function readCloud(): Promise<LearnerState> {
  const db = supabase();
  const [en, le, su, sn] = await Promise.all([
    db.from("enrollments").select("course_slug"),
    db.from("lesson_progress").select("course_slug, lesson_slug, completed_at"),
    db.from("challenge_submissions").select("challenge_slug, passed, created_at").order("created_at"),
    db.from("snippets").select("id, title, language, code, updated_at").order("updated_at", { ascending: false }),
  ]);
  const failed = [en, le, su, sn].find((r) => r.error);
  if (failed?.error) throw failed.error;
  const s = emptyState();
  s.enrolled = en.data!.map((r) => r.course_slug);
  for (const r of le.data!) s.lessons[lessonKey(r.course_slug, r.lesson_slug)] = r.completed_at;
  s.attempts = su.data!.length;
  for (const r of su.data!) if (r.passed) s.solved[r.challenge_slug] ??= r.created_at;
  s.snippets = sn.data!.map((r) => ({ id: r.id, title: r.title, lang: r.language, code: r.code, updatedAt: r.updated_at }));
  return s;
}

/** Moves what a visitor did before signing up into their account. */
async function moveDeviceToCloud(s: LearnerState) {
  const db = supabase();
  const real = new Set(courses.flatMap((c) => lessonsOf(c).map((l) => lessonKey(c.slug, l.slug))));
  const steps = [];
  if (s.enrolled.length) steps.push(db.from("enrollments").upsert(s.enrolled.map((course_slug) => ({ course_slug })), { onConflict: "user_id,course_slug", ignoreDuplicates: true }));
  const lessons = Object.keys(s.lessons).filter((k) => real.has(k)).map((k) => { const [course_slug, lesson_slug] = k.split("/"); return { course_slug, lesson_slug }; });
  if (lessons.length) steps.push(db.from("lesson_progress").upsert(lessons, { onConflict: "user_id,course_slug,lesson_slug", ignoreDuplicates: true }));
  if (s.snippets.length) steps.push(db.from("snippets").upsert(s.snippets.map((x) => ({ id: x.id, title: x.title, language: x.lang, code: x.code })), { onConflict: "id", ignoreDuplicates: true }));
  const bad = (await Promise.all(steps)).find((r) => r.error);
  if (bad?.error) throw bad.error;
}

export interface Result { error?: string; message?: string }
interface Store {
  ready: boolean;
  cloud: boolean;
  profile: Profile | null;
  state: LearnerState;
  problem: string | null;
  dismiss(): void;
  enroll(course: string): void;
  completeLesson(course: string, lesson: string): void;
  submitChallenge(slug: string, lang: Lang, code: string, passed: boolean): void;
  saveSnippet(s: { id?: string; title: string; lang: Lang; code: string }): string;
  deleteSnippet(id: string): void;
  signUp(v: { name: string; email: string; password: string }): Promise<Result>;
  signIn(v: { email: string; password: string }): Promise<Result>;
  sendReset(email: string): Promise<Result>;
  setPassword(password: string): Promise<Result>;
  rename(name: string): Promise<Result>;
  signOut(): Promise<void>;
  eraseDevice(): void;
}
const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore needs StoreProvider");
  return s;
};

const uid = () => crypto.randomUUID?.() ?? "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (Number(c) ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (Number(c) / 4)))).toString(16));
const plain = (m: string) => (/invalid login/i.test(m) ? "That email and password do not match. Check both, or reset your password." : /already registered/i.test(m) ? "There is already an account with this email. Log in instead." : /fetch|network/i.test(m) ? "Could not reach CODEXA. Check your connection and try again." : m);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<Saved>({ profile: null, state: emptyState() });
  const [problem, setProblem] = useState<string | null>(null);
  const now = useRef(saved);

  const put = useCallback((v: Saved) => {
    now.current = v;
    setSaved(v);
    if (!(cloud && v.profile) && !writeDevice(v)) setProblem("This browser is not letting CODEXA save. Your progress will be lost when you close the page.");
  }, []);
  const change = useCallback((f: (s: LearnerState) => LearnerState) => put({ ...now.current, state: f(now.current.state) }), [put]);

  useEffect(() => {
    if (!cloud) { const v = readDevice(); now.current = v; setSaved(v); setReady(true); return; }
    const db = supabase();
    let active = true;
    const load = async (user: { id: string; email?: string } | null) => {
      try {
        if (!user) {
          const v = { ...readDevice(), profile: null };
          if (active) { now.current = v; setSaved(v); }
          return;
        }
        const device = readDevice();
        await moveDeviceToCloud(device.state);
        writeDevice({ profile: null, state: emptyState() });
        const [{ data: p, error }, state] = await Promise.all([db.from("profiles").select("name").eq("id", user.id).single(), readCloud()]);
        if (error) throw error;
        if (active) put({ profile: { id: user.id, name: p.name, email: user.email ?? null }, state });
      } catch {
        if (active) setProblem("Could not load your progress. Check your connection and refresh the page.");
      } finally { if (active) setReady(true); }
    };
    let current: string | null | undefined;
    const { data } = db.auth.onAuthStateChange((_e, session) => {
      const id = session?.user.id ?? null;
      if (id === current) return;
      current = id;
      setTimeout(() => load(session?.user ?? null), 0); // Supabase asks not to call it back inside this handler
    });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, [put]);

  const api = useMemo<Store>(() => {
    const online = () => cloud && now.current.profile;
    const push = (job: PromiseLike<{ error: unknown }>, what: string) =>
      Promise.resolve(job).then((r) => { if (r.error) throw r.error; }).catch(() => setProblem(`${what} was not saved to your account. Check your connection and try again.`));
    return {
      ready, cloud, profile: saved.profile, state: saved.state, problem,
      dismiss: () => setProblem(null),
      enroll(course) {
        if (now.current.state.enrolled.includes(course)) return;
        change((s) => ({ ...s, enrolled: [...s.enrolled, course] }));
        if (online()) push(supabase().from("enrollments").upsert({ course_slug: course }, { onConflict: "user_id,course_slug", ignoreDuplicates: true }), "Your course");
      },
      completeLesson(course, lesson) {
        const k = lessonKey(course, lesson);
        this.enroll(course);
        if (now.current.state.lessons[k]) return;
        change((s) => ({ ...s, lessons: { ...s.lessons, [k]: new Date().toISOString() } }));
        if (online()) push(supabase().from("lesson_progress").upsert({ course_slug: course, lesson_slug: lesson }, { onConflict: "user_id,course_slug,lesson_slug", ignoreDuplicates: true }), "This lesson");
      },
      submitChallenge(slug, lang, code, passed) {
        if (!getChallenge(slug)) return;
        change((s) => ({ ...s, attempts: s.attempts + 1, solved: passed && !s.solved[slug] ? { ...s.solved, [slug]: new Date().toISOString() } : s.solved }));
        if (online()) push(supabase().from("challenge_submissions").insert({ challenge_slug: slug, language: lang, code, passed }), "This answer");
      },
      saveSnippet({ id = uid(), title, lang, code }) {
        const x: Snippet = { id, title: title.trim().slice(0, 80) || "Untitled", lang, code, updatedAt: new Date().toISOString() };
        const isNew = !now.current.state.snippets.some((y) => y.id === id);
        change((s) => ({ ...s, snippets: [x, ...s.snippets.filter((y) => y.id !== id)] }));
        if (online()) {
          const row = { title: x.title, language: x.lang, code: x.code };
          push(isNew ? supabase().from("snippets").insert({ id, ...row }) : supabase().from("snippets").update({ ...row, updated_at: x.updatedAt }).eq("id", id), "Your code");
        }
        return id;
      },
      deleteSnippet(id) {
        change((s) => ({ ...s, snippets: s.snippets.filter((x) => x.id !== id) }));
        if (online()) push(supabase().from("snippets").delete().eq("id", id), "The deletion");
      },
      async signUp({ name, email, password }) {
        if (!cloud) { put({ ...now.current, profile: { id: "device", name, email: null } }); return {}; }
        const { data, error } = await supabase().auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: `${location.origin}/auth/callback` } });
        if (error) return { error: plain(error.message) };
        return data.session ? {} : { message: `We sent a link to ${email}. Open it to finish creating your account.` };
      },
      async signIn(v) {
        const { error } = await supabase().auth.signInWithPassword(v);
        return error ? { error: plain(error.message) } : {};
      },
      async sendReset(email) {
        const { error } = await supabase().auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        return error ? { error: plain(error.message) } : { message: `If there is an account for ${email}, a reset link is on its way.` };
      },
      async setPassword(password) {
        const { error } = await supabase().auth.updateUser({ password });
        return error ? { error: plain(error.message) } : { message: "Your new password is saved." };
      },
      async rename(name) {
        const p = now.current.profile;
        if (!p) return { error: "Log in first." };
        if (online()) {
          const { error } = await supabase().from("profiles").update({ name }).eq("id", p.id);
          if (error) return { error: "Your name was not saved. Try again." };
        }
        put({ ...now.current, profile: { ...p, name } });
        return { message: "Name saved." };
      },
      async signOut() {
        if (cloud) await supabase().auth.signOut();
        else put({ ...now.current, profile: null });
      },
      eraseDevice() { put({ profile: null, state: emptyState() }); },
    };
  }, [ready, saved, problem, change, put]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

/** Remembers unfinished code per exercise on this device. */
export const drafts = {
  get(k: string) { try { return localStorage.getItem(`codexa.draft.${k}`); } catch { return null; } },
  set(k: string, v: string | null) { try { v === null ? localStorage.removeItem(`codexa.draft.${k}`) : localStorage.setItem(`codexa.draft.${k}`, v); } catch { /* drafts are a convenience */ } },
};
