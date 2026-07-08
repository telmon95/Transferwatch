/**
 * Central Supabase configuration.
 *
 * The app is designed to run even when Supabase credentials are not present
 * (e.g. local preview / CI). Auth-dependent features degrade gracefully and
 * surface a helpful "not configured" message instead of crashing.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}
