# Qumahir App — Fase 1 (Pilot Ta'rif)

PWA untuk guru, wali, dan admin Qumahir. Data di Supabase, tampilan di Cloudflare Pages, kode di GitHub.

## Isi folder
- `supabase/migrations/0001_fondasi.sql` — struktur database, keamanan (RLS), dan aturan bisnis.
- `supabase/seed.sql` — program, 20 tema nasehat, kurikulum Ta'rif (Fast 16 / Middle 28 / Slow 40), pengaturan tarif.

## Alur yang sudah diuji
1. Wali menambah anak → admin membuat kelas, jadwal rutin, dan cycle.
2. Wali mengirim bukti transfer → admin konfirmasi → cycle aktif 21 hari, 4 sesi terjadwal otomatis.
3. Wali membuat QR absen (berlaku 10 menit, hanya sekitar jam les) → guru memindai → sesi "hadir".
4. Guru melihat RPP otomatis (materi + tema nasehat) → mengisi laporan → posisi kurikulum maju, ujroh masuk buku besar.
5. Wali memberi rating (≤3 bintang wajib alasan) → rating guru diperbarui.
6. Ujroh: admin ajukan → **owner** setujui → admin tandai ditransfer.

## Keamanan yang diuji
- Wali B tidak bisa melihat anak wali A.
- Wali tidak bisa mengonfirmasi pembayarannya sendiri.
- QR palsu/kedaluwarsa ditolak; QR hanya untuk guru sesi tersebut.
- Admin tidak bisa menyetujui ujroh (hanya owner).
- Guru tidak bisa melihat nomor WA wali; wali melihat guru lewat `kartu_guru` (tanpa nomor & alamat).

## Belum ditetapkan
- Harga cycle privat Ta'rif: Rp499.000 (4 sesi; offline = online). Halaqah Rp249.500.

## Catatan login
Login memakai nomor WA + PIN 6 digit (dipetakan ke akun Supabase Auth). OTP WA menyusul di Fase 2.

## Menjalankan aplikasi Guru
```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil di folder dist/ (untuk Cloudflare Pages)
```
Tanpa file `.env`, aplikasi berjalan dalam **mode demo** (data contoh).
Untuk data asli: salin `.env.example` → `.env`, isi URL & anon key Supabase,
lalu jalankan `0001_fondasi.sql`, `0002_fungsi_guru.sql`, dan `seed.sql` di Supabase SQL Editor.

**Cloudflare Pages:** Build command `npm run build`, output `dist`,
environment variables `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
