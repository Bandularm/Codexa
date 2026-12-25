import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const mine = ["/dashboard", "/account"];

/** Refreshes the session and keeps private pages private, before anything is rendered. */
export async function proxy(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let res = NextResponse.next({ request: req });
  if (!url || !key) return res;
  const db = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (all) => {
        all.forEach((c) => req.cookies.set(c.name, c.value));
        res = NextResponse.next({ request: req });
        all.forEach((c) => res.cookies.set(c.name, c.value, c.options));
      },
    },
  });
  const { data } = await db.auth.getUser();
  if (!data.user && mine.some((p) => req.nextUrl.pathname.startsWith(p))) {
    const to = new URL("/login", req.url);
    to.searchParams.set("next", req.nextUrl.pathname);
    const out = NextResponse.redirect(to);
    res.cookies.getAll().forEach((c) => out.cookies.set(c));
    return out;
  }
  return res;
}
export const config = { matcher: ["/((?!_next|pyodide|icon.svg|.*\\.(?:png|svg|woff2)$).*)"] };
