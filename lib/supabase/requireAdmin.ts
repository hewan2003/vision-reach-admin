import { redirect } from "next/navigation";
import { createClient } from "./server";

// Per-page admin check -- proxy.ts only confirms a session exists (to avoid
// a DB round-trip on every request); this is what actually enforces
// is_admin, backed by the profiles_select_admin RLS policy underneath it.
export async function requireAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("is_admin, first_name, last_name")
    .eq("id", user.id)
    .single();

  if (error) {
    console.error("requireAdmin: failed to load profile row for user", user.id, error);
  }

  if (!profile?.is_admin) {
    // Distinguish "not an admin" from "no session" so the login page can
    // explain why you're being bounced back instead of silently looping.
    redirect("/login?error=not_admin");
  }

  return { user, profile };
}
