# RAWAT BERSAMA

Starter project React + Vite + TypeScript untuk game virtual pet pasangan.

## Jalankan lokal

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Supabase

Salin `.env.example` menjadi `.env.local`, lalu isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dari Supabase Project Settings → API.

**Penting:** starter ini masih berupa frontend prototype. Login, pasangan lintas akun, realtime, chat tersimpan, inventory server, dan sinkronisasi pet belum aktif. Jangan masukkan secret/service-role key ke frontend. Aktifkan RLS sebelum menyimpan data pengguna.

Katalog pilihan disiapkan sesuai jumlah kategori yang diminta. Sebagian daftar saat ini berupa placeholder katalog; ilustrasi aset 2D tiap model pakaian/rambut/aksesori perlu dibuat dan dipasang sebagai sprite/layer agar preview karakter menjadi visual final.
