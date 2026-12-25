import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
/** True once Supabase keys are set. Without them CODEXA keeps progress on the device only. */
export const cloud = Boolean(url && key);
let client: SupabaseClient | null = null;
export function supabase(): SupabaseClient {
  if (!url || !key) throw new Error("Supabase is not configured");
  return (client ??= createBrowserClient(url, key));
}
