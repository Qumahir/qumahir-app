-- =====================================================================
-- QUMAHIR · Migrasi 0008 · Aplikasi Wali
-- • keberatan: wali mengajukan keberatan atas sesi → masuk antrean admin.
-- =====================================================================
create table if not exists keberatan (
  id       uuid primary key default gen_random_uuid(),
  sesi_id  uuid not null references sesi(id) on delete cascade,   -- ikut terhapus saat reset data contoh
  oleh     uuid not null references profil(id) on delete cascade,
  alasan   text not null,
  catatan  text,
  status   text not null default 'terbuka' check (status in ('terbuka','selesai')),
  keputusan text,
  dibuat   timestamptz not null default now()
);
alter table keberatan enable row level security;
create policy keberatan_baca on keberatan for select to authenticated using (oleh = auth.uid() or is_staf());
create policy keberatan_staf on keberatan for update to authenticated using (is_staf()) with check (is_staf());
grant select, update on keberatan to authenticated;

create or replace function wali_keberatan(p_sesi uuid, p_alasan text, p_catatan text default null) returns void
language plpgsql security definer set search_path = public as $$
declare s sesi;
begin
  select * into s from sesi where id = p_sesi;
  if s.id is null or not wali_dari(s.anak_id) then raise exception 'Bukan sesi ananda'; end if;
  if coalesce(trim(p_alasan), '') = '' then raise exception 'Pilih alasan keberatan'; end if;
  insert into keberatan(sesi_id, oleh, alasan, catatan) values (p_sesi, auth.uid(), p_alasan, p_catatan);
  -- Sesi dianggap sudah ditanggapi wali (tidak otomatis sah), menunggu keputusan admin.
  update sesi set dikonfirmasi_at = now(), ulasan_wali = 'Keberatan: ' || p_alasan where id = p_sesi;
  perform catat('keberatan', 'sesi', jsonb_build_object('sesi', p_sesi, 'alasan', p_alasan));
end $$;

revoke execute on function wali_keberatan(uuid, text, text) from public, anon;
grant execute on function wali_keberatan(uuid, text, text) to authenticated;

