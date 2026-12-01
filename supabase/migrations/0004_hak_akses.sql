-- =====================================================================
-- QUMAHIR · Migrasi 0004 · Hak akses API (pengaman ganda)
-- Pengunjung tanpa login (anon) tidak boleh menyentuh tabel apa pun.
-- Pengguna login (authenticated) boleh mencoba, tetapi RLS tetap menyaring
-- baris mana yang benar-benar boleh dibaca/diubah.
-- =====================================================================
revoke all on all tables    in schema public from anon;
revoke all on all sequences in schema public from anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
revoke all on log_audit, qr_absen from authenticated;
