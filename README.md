# VisionReach Admin

Standalone Next.js app for reviewing VisionReach retinal scan predictions and downloading the originally uploaded images. Separate from the mobile app and backend — its own project, own deploy.

## Setup

1. Make sure the Supabase project + schema from `../backend/migrations/0001_init.sql` already exist (same Supabase project the mobile app and backend use).
2. Promote your own account to admin so you can log in here — in the Supabase SQL editor:
   ```sql
   update public.profiles set is_admin = true where email = 'you@example.com';
   ```
3. Fill in `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   ```
   (`NEXT_PUBLIC_API_BASE_URL` should point at the deployed backend in production, e.g. `https://vision-reach-backend.vercel.app` — it's used only for the "Download report" button, which calls the backend's `GET /predictions/{id}/report`.)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll land on `/login`.

## How access control works

- Every route except `/login` requires a session (enforced by `proxy.ts`, Next's request-level gate — this is an optimistic check only, not the real security boundary).
- Every page additionally calls `requireAdmin()` (`lib/supabase/requireAdmin.ts`), which checks the signed-in user's `profiles.is_admin` flag.
- The actual boundary is Postgres RLS (`profiles_select_admin` / `predictions_select_admin` / `scan_images_select_admin` policies in `0001_init.sql`) — even if a page-level check were skipped, a non-admin session cannot read other users' rows or images.
- Downloaded images are private-bucket, 60-second signed URLs generated on click — never a public URL.

## Deploying

Same as any Next.js app on Vercel: point a new Vercel project at this `admin/` directory (its own git repo), and set the three env vars above in Project Settings → Environment Variables.
