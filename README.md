
# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/a987a1f7-6142-4c6c-9634-9c5cf47ee4f0

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Inquiry and booking storage

The contact form, booking requests, and shop orders are stored in Neon Postgres. Create a Neon Postgres database and set these environment variables for local development and in the Vercel project settings:

- `DATABASE_URL` — the Neon connection string (keep it server-side; never expose it with a `VITE_` prefix).
- `ADMIN_PASSWORD` — a strong password for the admin dashboard.
- `ADMIN_TOKEN_SECRET` — a long random secret used to sign admin login tokens. If omitted, `ADMIN_PASSWORD` is used for signing.

The API creates the `techking_records` table automatically the first time it accesses the database. Production API requests fail with a clear configuration error when `DATABASE_URL` is missing; the local development server uses `data/records.json` only when no database URL is configured. Set the same environment variables in Vercel before deploying so the dashboard and submissions use durable storage.
