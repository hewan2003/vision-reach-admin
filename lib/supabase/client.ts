import { createBrowserClient } from "@supabase/ssr";

// Browser client for Client Components -- used for the signed-URL image
// download (must run under the admin's own session/RLS) and for reading the
// access token to call the backend's report endpoint.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
