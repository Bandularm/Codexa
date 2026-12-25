"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="page narrow"><h1>Something broke on this page</h1><p className="lead">Your saved progress is safe.</p><button className="btn" onClick={reset}>Try again</button></div>;
}
