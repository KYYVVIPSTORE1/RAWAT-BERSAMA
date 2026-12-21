# RAWAT BERSAMA — fondasi versi baru

Aplikasi React + TypeScript + Vite, Phaser 3 untuk scene kamar 2D, dan Supabase untuk backend.

## Jalankan lokal
1. Install Node.js versi LTS.
2. Ekstrak ZIP, masuk folder `rawat-bersama-baru`.
3. Jalankan `npm install`.
4. Salin `.env.example` menjadi `.env` dan isi URL + publishable/anon key Supabase (opsional untuk preview).
5. Jalankan `npm run dev`.

## Build
`npm run build`

## Supabase
Gunakan project Supabase BARU khusus aplikasi ini. Jalankan `supabase/schema.sql` di SQL Editor.
Aktifkan email auth dan atur Site URL + Redirect URLs ke domain deployment.
Sebelum dipakai publik, buat RLS policies berbasis keanggotaan couple room, validasi invite code di sisi server/RPC, dan batasi operasi update pet/room/messages.

## Status implementasi yang jujur
- Sudah ada: kerangka multi-halaman, UI responsif, scene Phaser interaktif sederhana (pet vector bergerak dan merespons tap), demo perawatan pet, opsi awal kustomisasi, dekorasi demo, chat lokal demo, struktur SQL awal.
- Belum aktif: akun online sampai env Supabase diisi; pasangan lintas perangkat, chat realtime, penyimpanan cloud, inventori lengkap karakter, pathfinding/interaksi furnitur kompleks, mini-game playable, achievements yang tersimpan.
- Placeholder pet bukan sprite sheet final. Animasi karakter berkualitas membutuhkan aset frame/sprite khusus.
- Katalog target penuh: 15 skin tones, 50 hair colors, 50 hairstyles, 25 eye colors, 100 expressions, 70 tops, 65 bottoms, 20 shoes, 100 accessories. UI awal ini belum mengklaim seluruh katalog sudah tersedia.

## Deployment
Bisa deploy sebagai Vite app (Vercel: build `npm run build`, output `dist`). Buat project/environment terpisah dari project lain.
