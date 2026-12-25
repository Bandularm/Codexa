// Runs the migration and seed in a throwaway Postgres and tries to break the access rules.
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";

const db = new PGlite();
await db.exec(`
  create role anon; create role authenticated; create schema auth;
  create table auth.users (id uuid primary key, raw_user_meta_data jsonb);
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('app.uid', true), '')::uuid $$;
  grant usage on schema public, auth to anon, authenticated; grant execute on function auth.uid() to anon, authenticated;`);
await db.exec(readFileSync("supabase/migrations/0001_codexa.sql", "utf8"));
await db.exec(readFileSync("supabase/seed.sql", "utf8"));
await db.exec(readFileSync("supabase/seed.sql", "utf8")); // safe to run again

const A = "00000000-0000-0000-0000-00000000000a", B = "00000000-0000-0000-0000-00000000000b";
await db.exec(`insert into auth.users values ('${A}', '{"name":"Asha"}'), ('${B}', '{}');
  insert into credit_balances values ('${A}', 5), ('${B}', 9);
  insert into ai_conversations (id, user_id) values ('${B}', '${B}'); insert into ai_messages (conversation_id, role, content) values ('${B}', 'user', 'private');`);

let bad = 0;
const as = async (uid: string | null, sql: string) => {
  await db.exec(`set app.uid = '${uid ?? ""}'; set role ${uid ? "authenticated" : "anon"};`);
  try { const r = await db.query(sql); return r.rows.length || r.affectedRows || 0; }
  catch (e) { return "denied: " + (e as Error).message; }
  finally { await db.exec("reset role"); }
};
const check = async (label: string, uid: string | null, sql: string, want: number | "denied") => {
  const got = await as(uid, sql);
  const ok = want === "denied" ? String(got).startsWith("denied") : got === want;
  if (!ok) bad++;
  console.log(ok ? "ok  " : "FAIL", label, ok ? "" : `→ ${got}`);
};
await check("visitor reads courses", null, "select * from courses", 5);
await check("visitor cannot read profiles", null, "select * from profiles", "denied");
await check("new account gets a profile", A, "select * from profiles where name = 'Asha'", 1);
await check("student sees one profile only", A, "select * from profiles", 1);
await check("complete a lesson", A, "insert into lesson_progress (course_slug, lesson_slug) values ('python','print')", 1);
await check("cannot complete a lesson that does not exist", A, "insert into lesson_progress (course_slug, lesson_slug) values ('python','nope')", "denied");
await check("cannot write another student's progress", A, `insert into lesson_progress (user_id, course_slug, lesson_slug) values ('${B}','python','print')`, "denied");
await check("cannot backdate a lesson", A, "insert into lesson_progress (course_slug, lesson_slug, completed_at) values ('python','loops','2020-01-01')", "denied");
await check("other student sees no progress", B, "select * from lesson_progress", 0);
await check("save a snippet", A, "insert into snippets (title, language, code) values ('x','python','1')", 1);
await check("cannot edit another's snippet", B, "update snippets set code = 'hacked'", 0);
await check("cannot delete another's snippet", B, "delete from snippets", 0);
await check("submit a challenge", A, "insert into challenge_submissions (challenge_slug, language, code, passed) values ('palindrome','python','x',true)", 1);
await check("cannot claim server grading", A, "insert into challenge_submissions (challenge_slug, language, code, passed, graded_by) values ('palindrome','python','x',true,'server')", "denied");
await check("hidden tests stay hidden", A, "select * from challenge_test_cases where not is_sample", 0);
await check("student sees own credits only", A, "select * from credit_balances", 1);
await check("cannot add credits", A, "update credit_balances set balance = 999", "denied");
await check("cannot start a subscription", A, `insert into user_subscriptions (user_id, plan_code, status) values ('${A}','premium','active')`, "denied");
await check("cannot become admin", A, "update user_roles set role = 'admin'", "denied");
await check("cannot read another's AI messages", A, "select * from ai_messages", 0);
await db.exec(`update user_roles set role = 'admin' where user_id = '${A}'`);
await check("admin can read all profiles", A, "select * from profiles", 2);
const open = await db.query("select relname from pg_class c join pg_namespace n on n.oid = relnamespace where nspname = 'public' and relkind = 'r' and not relrowsecurity");
if (open.rows.length) { bad++; console.log("FAIL tables without RLS", open.rows); }
console.log(bad ? `${bad} failed` : "All database checks passed");
process.exit(bad ? 1 : 0);
