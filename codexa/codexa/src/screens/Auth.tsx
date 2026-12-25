"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useStore, type Result } from "../lib/store";
import { Loading } from "./Dashboard";

type Mode = "signup" | "login" | "forgot" | "reset";
/** Only paths on this site are accepted as a place to go after logging in. */
const target = () => { const n = new URLSearchParams(location.search).get("next"); return n && /^\/(?![/\\])/.test(n) ? n : "/dashboard"; };

export function Auth({ mode }: { mode: Mode }) {
  const store = useStore();
  const router = useRouter();
  const [v, setV] = useState({ name: "", email: "", password: "" });
  const [r, setR] = useState<Result>({});
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (store.ready && store.profile && (mode === "signup" || mode === "login")) router.replace(target()); }, [store.ready, store.profile, mode, router]);
  if (!store.ready) return <Loading />;

  const need = { name: mode === "signup", email: store.cloud && mode !== "reset", password: store.cloud && mode !== "forgot" };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const name = v.name.trim(), email = v.email.trim();
    if (need.name && !name) return setR({ error: "Enter your name." });
    if (need.email && !/^\S+@\S+\.\S+$/.test(email)) return setR({ error: "Enter an email address like name@example.com." });
    if (need.password && mode !== "login" && v.password.length < 8) return setR({ error: "Use at least 8 characters for your password." });
    if (need.password && !v.password) return setR({ error: "Enter your password." });
    setBusy(true); setR({});
    try {
      setR(mode === "signup" ? await store.signUp({ name, email, password: v.password }) : mode === "login" ? await store.signIn({ email, password: v.password }) : mode === "forgot" ? await store.sendReset(email) : await store.setPassword(v.password));
    } catch { setR({ error: "Something went wrong. Check your connection and try again." }); }
    setBusy(false);
  };
  const title = { signup: "Start learning free", login: "Log in", forgot: "Reset your password", reset: "Choose a new password" }[mode];
  const button = { signup: store.cloud ? "Create account" : "Open my dashboard", login: "Log in", forgot: "Send reset link", reset: "Save password" }[mode];
  if (!store.cloud && mode !== "signup") return <div className="page narrow"><h1>{title}</h1><p className="lead">Accounts with email and password are not connected yet. For now, add your name and CODEXA keeps your progress in this browser.</p><Link className="btn" href="/signup">Continue</Link></div>;
  if (mode === "reset" && !store.profile) return <div className="page narrow"><h1>{title}</h1><p className="lead">This reset link has expired or was already used.</p><Link className="btn" href="/forgot-password">Send a new link</Link></div>;
  return (
    <div className="page narrow">
      <h1>{title}</h1>
      {mode === "signup" && !store.cloud && <p className="lead">Your name and progress stay in this browser. No email or password needed.</p>}
      <form className="form" onSubmit={submit} noValidate>
        {need.name && <><label htmlFor="name">Name</label><input id="name" autoComplete="given-name" maxLength={60} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} /></>}
        {need.email && <><label htmlFor="email">Email</label><input id="email" type="email" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} /></>}
        {need.password && <><label htmlFor="password">Password</label><input id="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} aria-describedby="rule" value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} />{mode !== "login" && <small id="rule">At least 8 characters</small>}</>}
        <div aria-live="polite">{r.error && <p className="bad">{r.error}</p>}{r.message && <p className="good">{r.message}</p>}</div>
        <button className="btn" disabled={busy}>{busy ? "One moment…" : button}</button>
      </form>
      {store.cloud && mode === "signup" && <p>Already have an account? <Link href="/login">Log in</Link></p>}
      {mode === "login" && <p><Link href="/forgot-password">Forgot your password?</Link> New here? <Link href="/signup">Create an account</Link></p>}
    </div>
  );
}
