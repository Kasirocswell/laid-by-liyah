import type { Backend } from "./types";
import { mockBackend } from "./mock";

/**
 * Backend selection — the single switch between the POC data layer and live
 * Supabase. Today it returns `mockBackend`. When Supabase is wired, implement
 * `supabaseBackend` (same `Backend` interface) and return it here based on
 * `isSupabaseConfigured()`. No page or component needs to change.
 */
export function getBackend(): Backend {
  // if (isSupabaseConfigured()) return supabaseBackend;
  return mockBackend;
}

export type { Backend } from "./types";
