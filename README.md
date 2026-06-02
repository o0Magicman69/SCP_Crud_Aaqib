# SCP CRUD App

React + Vite application for browsing and managing SCP records stored in Supabase.

## Local setup

1. Install dependencies:

	npm install

2. Create your environment file from [.env.example](.env.example):

	cp .env.example .env

3. Set your Supabase anon key in `.env`:

	VITE_SUPABASE_KEY=your_actual_anon_key

4. Start the app:

	npm run dev

## Production build

Run:

npm run build

The compiled output is generated in `dist/`.

## Deployment notes

- This app uses `BrowserRouter`, so route fallback is required for deep links.
- [vercel.json](vercel.json) provides SPA rewrites for Vercel.
- [public/_redirects](public/_redirects) provides SPA fallback for Netlify.
- Favicon is served from [public/scplogo.jpg](public/scplogo.jpg).

## Required environment variables

- `VITE_SUPABASE_KEY`: Supabase anon/public key used by [src/supabase.js](src/supabase.js).
