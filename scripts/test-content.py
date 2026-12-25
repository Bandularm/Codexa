"""Opens a running CODEXA and, for every exercise and challenge, checks that the starter code
fails and the model answer passes. Usage: python3 scripts/test-content.py [url] [--small-python]
--small-python uses the preview's MicroPython in place of Pyodide."""
import sys, json, subprocess, tempfile, os
from playwright.sync_api import sync_playwright
small = "--small-python" in sys.argv
args = [a for a in sys.argv[1:] if not a.startswith("--")]
url = args[0] if args else "http://localhost:3000"
entry = 'export {grade,run} from "./src/lib/runner"; export * from "./src/content";'
out = os.path.join(tempfile.mkdtemp(), "t.js")
build = f'''
import {{build}} from "esbuild"; import {{resolve}} from "node:path"; import {{smallPython}} from "./scripts/build-preview.mjs";
await build({{stdin:{{contents:{json.dumps(entry)},resolveDir:process.cwd()}},bundle:true,format:"iife",globalName:"T",plugins:{"[await smallPython()]" if small else "[]"},outfile:{json.dumps(out)}}});'''
subprocess.run(["node", "--input-type=module", "-e", build], check=True)
JS = """async()=>{const bad=[];let n=0;
const all=[...T.courses.flatMap(c=>T.lessonsOf(c).map(l=>[c.slug+'/'+l.slug,l.exercise])),...T.challenges.flatMap(c=>['python','javascript'].map(l=>[c.slug+' '+l,T.challengeExercise(c,l)]))];
for(const [k,ex] of all){n++;const a=await T.grade(ex,ex.starter);if(a.passed)bad.push(k+': starter passes');
const b=await T.grade(ex,ex.solution);if(!b.passed)bad.push(k+': answer fails '+JSON.stringify([b.run.error,b.checks.filter(c=>!c.pass)]))}
let ex=0;for(const c of T.courses)for(const l of T.lessonsOf(c))for(const m of l.body.matchAll(/^~~~(python|javascript)\\n([\\s\\S]*?)\\n~~~$/gm)){ex++;const r=await T.run(m[1],m[2]);if(r.error)bad.push(c.slug+'/'+l.slug+' example: '+r.error)}
return{exercises:n,examples:ex,bad}}"""
with sync_playwright() as p:
    b = p.chromium.launch(); page = b.new_page(); page.goto(url); page.add_script_tag(path=out)
    r = page.evaluate(JS); b.close()
print(json.dumps(r, indent=1, ensure_ascii=False)); sys.exit(bool(r["bad"]))
