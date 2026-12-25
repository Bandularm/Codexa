# Codexa
CODEXA is a modern programming education platform designed to help learners master coding through interactive lessons, hands-on coding challenges, an integrated code playground, and an AI-powered programming tutor. Built with a vision to make programming education accessible to everyone, starting from Sri Lanka.

The future is built by you. A programming school in the browser: Next.js, TypeScript, Supabase.

## Run it

Needs Node 22 or later.

    npm install
    npm run dev

Open http://localhost:3000. With no settings, CODEXA runs without accounts and keeps progress in the browser.

## Turn on accounts (Supabase)

1. Create a project at supabase.com.
2. In the SQL editor, run `supabase/migrations/0001_codexa.sql`, then `supabase/seed.sql`.
3. Copy `.env.example` to `.env.local` and fill in the project URL and anon key.
4. In Authentication, URL Configuration, set the Site URL and add `<your site>/auth/callback` to the redirect URLs.
5. Restart. Sign-up now asks for email and password, and earlier progress in the browser moves into the account.

To make yourself an administrator: `update user_roles set role = 'admin' where user_id = '<your id>';`

## Live on GitHub Pages

https://bandularm.github.io/Codexa/ serves `index.html` from `main`. It is the whole app in one file, with progress kept in the browser. After changing the code, run `npm run pages` and push.

GitHub Pages has no server, so email accounts, the AI tutor and payments need a host such as Vercel.

## Put the full version online

Import the repository in Vercel, add the same two variables, and deploy.

## What is built

| Area | State |
|---|---|
| Homepage, navigation, pricing page | Working |
| Five courses, 29 lessons, quizzes, checked exercises | Working |
| Playground: Python, JavaScript, HTML, CSS | Working |
| Nine challenges in Python and JavaScript | Working |
| Dashboard, streak, points, badges, saved code | Working |
| Sign-up, login, password reset, private pages | Written, needs your Supabase keys. Not yet tested against a live project |
| Database for all planned features, with Row Level Security | Written and tested |
| AI tutor, credit wallet | Not built. Tables only |
| Payments, subscriptions | Not built. Tables only. Plans have no price in `src/lib/plans.ts` |
| Admin screens, leaderboard, notifications | Not built |

## Two choices that differ from the brief

**Python runs on the student's device, not on a server.** Pyodide (real CPython) runs in a sandboxed frame. No server is exposed to student code and running code costs nothing. The first run downloads about 12 MB, then the browser caches it. Answers checked in a browser can be faked, so a leaderboard needs server grading first. The database already marks each submission `browser` or `server`.

**CodeMirror replaces Monaco.** Monaco does not support phones.

## Known limit

JavaScript and Python are stopped if they never finish. An endless loop inside an HTML page can freeze the tab in browsers that do not isolate sandboxed frames. Work is saved as the student types.

## Where things are

- `src/content`: courses and challenges. After editing, run `npm run seed` and run the new `seed.sql`.
- `src/lib/runner.ts`: the sandbox and answer checking
- `src/lib/store.tsx`: progress, on the device or in Supabase
- `public`: the logo files. The site draws the same logo from `src/components/Icons.tsx`
- `src/screens`: one file per area
- `preview/`: builds the whole app as one HTML file (`npm run preview`)

## Tests

- `npm run test:db` runs the migration in a throwaway Postgres and tries to break the access rules
- `npm run test:content` solves every exercise against a running site (needs Python with Playwright)
