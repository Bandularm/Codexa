"use client";
import { useEffect, useRef } from "react";
import { basicSetup } from "codemirror";
import { EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { indentWithTab } from "@codemirror/commands";
import { HighlightStyle, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { tags as t } from "@lezer/highlight";
import { python } from "@codemirror/lang-python";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import type { Lang } from "../lib/types";

const langs = { python, javascript, html, css };
const theme = EditorView.theme({
  "&": { color: "var(--ink)", backgroundColor: "var(--code)", fontSize: "14.5px", height: "100%" },
  ".cm-scroller": { fontFamily: "var(--mono)", lineHeight: "1.65" },
  ".cm-content": { padding: "14px 0", caretColor: "var(--coral)" },
  ".cm-gutters": { backgroundColor: "var(--code)", color: "#5f7f82", border: "0" },
  ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "#ffffff0a" },
  "&.cm-focused": { outline: "none" },
  ".cm-cursor": { borderLeftColor: "var(--coral)", borderLeftWidth: "2px" },
  "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground": { backgroundColor: "#2f5c65" },
  ".cm-matchingBracket": { backgroundColor: "#ffffff22 !important" },
  ".cm-tooltip": { backgroundColor: "var(--raised)", border: "1px solid var(--line)", color: "var(--ink)" },
  ".cm-tooltip-autocomplete ul li[aria-selected]": { backgroundColor: "#2f5c65" },
  ".cm-panels": { backgroundColor: "var(--raised)", color: "var(--ink)" },
}, { dark: true });
const colours = syntaxHighlighting(HighlightStyle.define([
  { tag: [t.keyword, t.operatorKeyword, t.modifier], color: "#ff9d82" },
  { tag: [t.string, t.special(t.string), t.attributeValue], color: "#f2cf9b" },
  { tag: [t.number, t.bool, t.null, t.atom, t.unit, t.color], color: "#8fd3f4" },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.className], color: "#9be3c0" },
  { tag: [t.tagName, t.definition(t.variableName)], color: "#9be3c0" },
  { tag: [t.attributeName, t.propertyName], color: "#bfe0dd" },
  { tag: t.comment, color: "#7f9c9d", fontStyle: "italic" },
  { tag: t.invalid, color: "#ff9b8f" },
]));

export function Editor({ value, lang, onChange, onRun, label }: { value: string; lang: Lang; onChange(v: string): void; onRun?(): void; label: string }) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const cb = useRef({ onChange, onRun });
  cb.current = { onChange, onRun };

  useEffect(() => {
    const v = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: value,
        extensions: [
          keymap.of([{ key: "Mod-Enter", run: () => { cb.current.onRun?.(); return true; } }, indentWithTab]),
          basicSetup, langs[lang](), theme, colours,
          indentUnit.of(lang === "python" ? "    " : "  "),
          EditorView.contentAttributes.of({ "aria-label": label, autocapitalize: "off", autocorrect: "off", spellcheck: "false" }),
          EditorView.updateListener.of((u) => { if (u.docChanged) cb.current.onChange(u.state.doc.toString()); }),
        ],
      }),
    });
    view.current = v;
    document.fonts?.ready.then(() => v.requestMeasure()); // line heights change when the code font arrives
    return () => v.destroy();
    // The editor is rebuilt only when the language changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);
  useEffect(() => {
    const v = view.current;
    if (v && v.state.doc.toString() !== value) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value } });
  }, [value]);
  return <div className="editor" ref={host} />;
}
