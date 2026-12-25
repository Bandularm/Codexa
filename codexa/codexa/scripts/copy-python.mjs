// Puts the Python runtime in public/pyodide so it is served from your own site.
import { cpSync, mkdirSync } from "node:fs";
mkdirSync("public/pyodide", { recursive: true });
for (const f of ["pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]) cpSync(`node_modules/pyodide/${f}`, `public/pyodide/${f}`);
