# Expenso

Expenso is a responsive personal money tracker built with React and Vite. It uses Supabase Auth for email/password sign-in. Transaction, goal, and people data currently stays in browser local storage, separated by signed-in user on this device; it does not sync between devices yet.

## Run locally

1. Install Node.js and run `npm install` in this folder.
2. Create a Supabase project and enable Email auth.
3. Copy `.env.example` to `.env.local`; set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` using the project's URL and public publishable/anon key.
4. In Supabase Auth URL settings, set the local Site URL to `http://localhost:5173` and add it to allowed redirect URLs. If email confirmation is enabled, confirm the link sent to your inbox.
5. Run `npm run dev` and open the local address Vite prints.

## Features

- Record income and expenses with categories, dates, and notes.
- Browse transaction history by month, last 30 days, all time, or a custom date range.
- Create savings goals and add contributions.
- Track money lent to or borrowed from people and mark records settled.
- View a monthly summary and recent activity on the overview screen.

The starter dashboard includes sample entries so the screens are easy to explore. Each signed-in account gets separate browser-local records. Do not put a Supabase service-role secret in the frontend or share it in chat.



## Deploy to GitHub Pages

The `main` branch deploys automatically through GitHub Actions. In repository Settings → Pages, choose **GitHub Actions** as the source. Add repository Actions secrets named `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` so email/password sign-in works in the hosted build.

After deployment, add `https://gawandehariom460-design.github.io/Expenso/` to the Supabase Auth URL configuration as the Site URL and an allowed redirect URL.
