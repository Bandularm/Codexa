// Builds the whole app as one file, with no server and no accounts.
// npm run preview writes dist/index.html. npm run pages writes index.html at the repo root, which GitHub Pages serves.
import { build } from "esbuild";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const mpDir = "node_modules/@micropython/micropython-webassembly-pyscript/";
const cli = { name: "no-cli", setup(b) { b.onLoad({ filter: /micropython\.mjs$/ }, (a) => ({
  // Drop the command-line part at the end of the file: it is for Node only.
  contents: readFileSync(a.path, "utf8").replaceAll('await(import(', '((x=>x)('), loader: "js" })); } };
export async function smallPython() {
const mp = await build({
  plugins: [cli],
  stdin: { contents: `import {loadMicroPython} from "./${mpDir}micropython.mjs";import wasm from "./${mpDir}micropython.wasm";export const boot=out=>loadMicroPython({url:URL.createObjectURL(new Blob([wasm],{type:"application/wasm"})),stdout:out,linebuffer:true,heapsize:16*1024*1024});`, resolveDir: process.cwd() },
  bundle: true, minify: true, write: false, format: "iife", globalName: "MP", loader: { ".wasm": "binary" }, external: ["module", "fs", "crypto", "path", "url", "node:*"], define: { "import.meta.url": '""' }, logLevel: "error",
});
return { name: "small-python", setup(b) {
  b.onResolve({ filter: /\/python-engine$/ }, () => ({ path: resolve("preview/python-engine.ts") }));
  b.onResolve({ filter: /^virtual:micropython$/ }, () => ({ path: "mp", namespace: "mp" }));
  b.onLoad({ filter: /.*/, namespace: "mp" }, () => ({ contents: mp.outputFiles[0].text, loader: "text" }));
} };
}
if (process.argv[1]?.endsWith("build-preview.mjs")) {
const swaps = { "next/link": "preview/router.tsx", "next/navigation": "preview/router.tsx" };
const r = await build({
  entryPoints: ["preview/main.tsx"], bundle: true, minify: true, write: false, outdir: "dist", format: "iife", jsx: "automatic", target: "es2022",
  loader: { ".woff2": "dataurl" }, define: { "process.env.NODE_ENV": '"production"' }, legalComments: "none",
  plugins: [await smallPython(), { name: "swap", setup(b) {
    b.onResolve({ filter: /^next\// }, (a) => ({ path: resolve(swaps[a.path]) }));
    b.onResolve({ filter: /supabase\/client$/ }, () => ({ path: resolve("preview/supabase-stub.ts") }));
  } }],
});
const css = r.outputFiles.find((f) => f.path.endsWith(".css")).text, js = r.outputFiles.find((f) => f.path.endsWith(".js")).text;
const pages = process.argv.includes("--pages");
const file = pages ? "index.html" : "dist/index.html";
mkdirSync("dist", { recursive: true });
writeFileSync(file, `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${pages ? "CODEXA: learn to code by writing code" : "CODEXA preview"}</title>${pages ? '<link rel="icon" href="src/app/icon.svg"><meta name="description" content="Free, practical programming courses in Python, HTML, CSS and JavaScript, with a code playground and challenges that check your answers.">' : ""}
<meta name="claude:search" content="Working preview of CODEXA, an online programming school. Visitors take short lessons in Python, HTML, CSS and JavaScript, run code in the page, get answers checked, solve coding challenges and follow progress on a dashboard. Dark navy design with electric blue and violet accents and a folded ribbon C logo. Also: learn to code site, code playground, coding course platform.">
<meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style></head>
<body><div id="root"><main style="padding:12vh 24px"><h1>Learn to code by writing code</h1><p>Loading CODEXA…</p></main></div>
<script>${js.replaceAll("</script", "<\\/script").replaceAll("<!--", "<\\!--")}</script></body></html>`);
console.log(file, (readFileSync(file).length / 1e6).toFixed(2), "MB");
}
