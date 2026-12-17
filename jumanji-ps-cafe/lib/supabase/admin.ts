import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

/**
 * Bypasses Row Level Security entirely. Use only for trusted server-side
 * work that legitimately needs to see/modify everything — e.g. the admin
 * dashboard's revenue reports in a later phase, or the seed script.
 *
 * NEVER import this into a Client Component or anything that ships to
 * the browser: SUPABASE_SERVICE_ROLE_KEY must stay server-only.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  }

  return createSupabaseClient<Database>(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
