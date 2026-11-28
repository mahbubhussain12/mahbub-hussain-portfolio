# Mahbub Hussain — Personal Portfolio

A responsive black-and-gold bilingual portfolio starter built with React, Vite, Tailwind-free custom CSS, Framer Motion, Lucide icons, and optional Supabase authentication.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build

Run `npm run build`. The production files are generated in `dist/`.

## Admin setup

The `/admin` route is intentionally protected by Supabase authentication; there is no hard-coded or fake password.

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Add your Supabase Project URL and anon/public key.
4. Run `supabase-schema.sql` in the Supabase SQL Editor.
5. Create your admin account in Supabase Authentication → Users. Disable public sign-ups in Supabase Auth settings.
6. Restart the Vite development server.

The current admin portfolio editor stores preview entries in the current browser's local storage. The included schema is the starting point for the next step: syncing portfolio CRUD to Supabase and adding Cloudinary uploads. Do not treat browser-local entries as published website content.

## Deployment to Vercel

1. Push this folder to a private or public GitHub repository.
2. Import the repository in Vercel.
3. Set build command to `npm run build` and output directory to `dist`.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Environment Variables if using Supabase.
5. Deploy.

## Important notes

- Profile image is currently a designed placeholder; replace it when the real image is available.
- The visitor number in this starter is a browser-local preview counter, not a global analytics counter. A production global counter should be implemented through a rate-limited server/Edge Function.
- The contact button opens the visitor's email app. A server-backed contact form has not been enabled, so no message is falsely represented as sent.
- Do not put Supabase service-role keys or Cloudinary secrets in frontend environment variables.
