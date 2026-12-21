# RAWAT BERSAMA

React + Vite + TypeScript, Supabase Auth, dan Capacitor Android.

## Environment variables
Atur di Vercel Project Settings → Environment Variables:
- `VITE_SUPABASE_URL`: Supabase Project URL
- `VITE_SUPABASE_ANON_KEY`: Supabase Publishable/anon key (jangan gunakan service_role)

Tambahkan nilai yang sama di `.env` untuk pengembangan lokal. Setelah mengubah env di Vercel, lakukan redeploy.

## Auth
Login dan pendaftaran menggunakan Supabase Auth email/password. Jika email confirmation aktif di Supabase, pengguna perlu mengonfirmasi email sebelum masuk.

## Build
`npm install && npm run build`
