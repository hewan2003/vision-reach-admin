"use client";

import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { login, type LoginState } from "./actions";

const initialState: LoginState = {};

const BOUNCE_MESSAGES: Record<string, string> = {
  not_admin:
    "Signed in, but this account isn't an admin (or has no `profiles` row). In Supabase's SQL editor, run: update public.profiles set is_admin = true where email = 'you@example.com';",
};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);
  const searchParams = useSearchParams();
  const bounceError = searchParams.get("error");

  return (
    <form className="authCard" action={formAction}>
      <h1>VisionReach Admin</h1>
      <p className="authSubtitle">Sign in to review scans and download uploaded images.</p>

      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>

      {state?.error && <p className="authError">{state.error}</p>}
      {!state?.error && bounceError && (
        <p className="authError">{BOUNCE_MESSAGES[bounceError] ?? bounceError}</p>
      )}

      <button type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
