/**
 * SUPABASE SEAM — auth + database.
 *
 * For the POC, auth and data run entirely in the browser via a mock backend
 * (see `src/lib/backend/`), so the app works with ZERO Supabase setup.
 *
 * When Liyah is ready to go live:
 *   1. npm i @supabase/supabase-js @supabase/ssr
 *   2. Create a Supabase project, run `schema.sql` (in this folder) in the SQL editor.
 *   3. Set env vars:
 *        NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
 *        NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxx
 *   4. Uncomment the client factory below and switch the backend provider in
 *      `src/lib/backend/index.ts` from `mockBackend` to `supabaseBackend`.
 */

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

// Uncomment after `npm i @supabase/supabase-js`:
//
// import { createBrowserClient } from "@supabase/ssr";
//
// export function createClient() {
//   return createBrowserClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL!,
//     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
//   );
// }
