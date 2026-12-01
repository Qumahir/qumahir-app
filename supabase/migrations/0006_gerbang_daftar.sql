-- =====================================================================
-- QUMAHIR · Migrasi 0006 · Gerbang pendaftaran (Auth Hook "Before User Created")
-- Login Google butuh "Allow new users to sign up" = ON. Supaya tetap tertutup,
-- fungsi ini menolak setiap akun baru KECUALI:
--   • lewat Google, dan
--   • Gmail-nya sudah didaftarkan admin di tabel undangan (belum dipakai).
-- Daftar lewat email/password dari luar selalu ditolak. Akun WA+PIN dibuat admin.
-- Pasang di Dashboard → Authentication → Hooks → Before User Created →
-- Postgres → public.gerbang_daftar
-- =====================================================================
create or replace function public.gerbang_daftar(event jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  em   text := lower(coalesce(event #>> '{user,email}', ''));
  prov text := coalesce(event #>> '{user,app_metadata,provider}', '');
begin
  if prov = 'google' and em <> '' and exists (
       select 1 from undangan where dipakai_oleh is null and email = em) then
    return '{}'::jsonb;
  end if;
  return jsonb_build_object('error', jsonb_build_object(
    'http_code', 403,
    'message', 'Akun belum terdaftar di Qumahir. Hubungi admin.'));
end $$;

grant usage on schema public to supabase_auth_admin;
grant execute on function public.gerbang_daftar(jsonb) to supabase_auth_admin;
revoke execute on function public.gerbang_daftar(jsonb) from authenticated, anon, public;
grant select on table public.undangan to supabase_auth_admin;
