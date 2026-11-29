# VisionReach Admin Dashboard

This Next.js dashboard lets authorized administrators review retinal scan results, see optional reference labels, and download the source images and PDF reports.

| Project | What it provides |
| --- | --- |
| [Live VisionReach app](https://vision-reach-web.vercel.app/) | The deployed screening interface. |
| [Web and mobile app](https://github.com/hewan2003/vision-reach-web) | The Expo client for submissions and scan history. |
| [FastAPI backend](https://github.com/hewan2003/vision-reach-backend) | Setup, database migrations, and report API. |

## Run the dashboard locally

1. Follow the [backend setup](https://github.com/hewan2003/vision-reach-backend#configure-supabase-and-the-model-services) and use the same development Supabase project for both clients.
2. Create a test account. In the Supabase dashboard, set `is_admin` on that account's row in `public.profiles`.
3. Create a `.env.local` file with the Supabase project URL, a publishable or legacy anon key, and the API URL.

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   ```

4. With Node.js 22, run `npm ci` and `npm run dev`. Open [localhost:3000](http://localhost:3000) and sign in with the development admin account.
