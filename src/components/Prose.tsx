import { Fragment, type ReactNode } from "react";
import type { Lang } from "../lib/types";
import { Example } from "./Run";

const inline = (s: string): ReactNode[] =>
  s.split(/(~[^~]+~|\*\*[^*]+\*\*)/).map((p, i) =>
    p.startsWith("~") && p.length > 2 ? <code key={i}>{p.slice(1, -1)}</code>
      : p.startsWith("**") ? <strong key={i}>{inline(p.slice(2, -2))}</strong>
      : <Fragment key={i}>{p}</Fragment>);

/** Renders the light markup used in lesson bodies. Output is React nodes, so content can never inject HTML. */
export function Prose({ text }: { text: string }) {
  return (
    <div className="prose">
      {text.split(/^~~~(\w+)\n([\s\S]*?)\n~~~$/m).map((part, i, all) => {
        if (i % 3 === 1) return null;
        if (i % 3 === 2) return <Example key={i} lang={all[i - 1] as Lang} code={part} />;
        return part.split(/\n{2,}/).filter((b) => b.trim()).map((b, j) => {
          const k = `${i}-${j}`, s = b.trim(), lines = s.split("\n");
          if (s.startsWith("## ")) return <h2 key={k}>{inline(s.slice(3))}</h2>;
          if (lines.every((l) => l.startsWith("- "))) return <ul key={k}>{lines.map((l, n) => <li key={n}>{inline(l.slice(2))}</li>)}</ul>;
          if (lines.every((l) => /^\d+\. /.test(l))) return <ol key={k}>{lines.map((l, n) => <li key={n}>{inline(l.replace(/^\d+\. /, ""))}</li>)}</ol>;
          return <p key={k}>{inline(s)}</p>;
        });
      })}
    </div>
  );
}
