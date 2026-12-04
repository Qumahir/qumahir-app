-- =====================================================================
-- QUMAHIR · Migrasi 0009 · Perbaikan QR absen
-- Di Supabase, pgcrypto (gen_random_bytes, digest) ada di skema "extensions".
-- Fungsi QR perlu melihat skema itu.
-- =====================================================================
alter function buat_qr_absen(uuid) set search_path = public, extensions;
alter function absen_qr(text) set search_path = public, extensions;
