"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { StoreProvider, useStore } from "../lib/store";
import { Close, Mark, Menu, Wordmark } from "./Icons";

const links = [["/courses", "Courses"], ["/playground", "Playground"], ["/challenges", "Challenges"], ["/pricing", "Pricing"]] as const;

function Header() {
  const path = usePathname();
  const { profile, ready } = useStore();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const here = (h: string) => (path.startsWith(h) || (h === "/courses" && path.startsWith("/learn")) ? "page" : undefined);
  return (
    <header className="top">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Skip to content</a>
      <Link href="/" className="brand"><Mark /> <Wordmark /></Link>
      <button className="burger" aria-expanded={open} aria-controls="nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <Close /> : <Menu />}</button>
      <nav id="nav" className={open ? "open" : ""} aria-label="Main">
        {links.map(([h, t]) => <Link key={h} href={h} aria-current={here(h)}>{t}</Link>)}
        <span className="who">
          {ready && (profile
            ? <><Link href="/dashboard" aria-current={here("/dashboard")}>Dashboard</Link><Link href="/account" className="avatar" aria-label="Your account">{profile.name.trim()[0]?.toUpperCase()}</Link></>
            : <><Link href="/login">Log in</Link><Link href="/signup" className="btn small">Start free</Link></>)}
        </span>
      </nav>
    </header>
  );
}
function Problem() {
  const { problem, dismiss } = useStore();
  return problem ? <div className="problem" role="alert"><span>{problem}</span><button className="link" onClick={dismiss}>Close</button></div> : null;
}
export function Shell({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="foot">
        <div><Link href="/" className="brand"><Mark size={56} /> <Wordmark width={170} /></Link><p className="tag">The future is built by you.</p><p>Made in Sri Lanka, for anyone who wants to code.</p></div>
        <nav aria-label="Footer">{links.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}<Link href="/dashboard">Dashboard</Link></nav>
      </footer>
      <Problem />
    </StoreProvider>
  );
}
