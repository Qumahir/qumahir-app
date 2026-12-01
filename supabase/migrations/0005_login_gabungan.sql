-- =====================================================================
-- QUMAHIR · Migrasi 0005 · Login gabungan (Google / WA+PIN) & undangan akun
-- Admin mendaftarkan dulu: nama, nomor WA, Gmail (opsional), peran.
-- Saat pertama login, klaim_akun() mencocokkan email login dengan undangan,
-- lalu membuat profil + peran. Orang yang tidak diundang tidak mendapat akses.
-- =====================================================================
alter table profil add column if not exists email text unique;

create table if not exists undangan (
  id          uuid primary key default gen_random_uuid(),
  nama        text not null,
  no_wa       text not null check (no_wa ~ '^62[0-9]{8,13}$'),
  email       text check (email is null or email = lower(email)),   -- Gmail untuk login Google
  peran       peran_t[] not null,
  jk          jk_t,
  area        text,
  dipakai_oleh uuid references profil(id),
  dipakai_at  timestamptz,
  dibuat      timestamptz not null default now()
);
create unique index if not exists undangan_wa_aktif on undangan(no_wa) where dipakai_oleh is null;
alter table undangan enable row level security;
create policy undangan_staf on undangan for all to authenticated using (is_staf()) with check (is_staf());

create or replace function peran_saya() returns peran_t[]
language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(peran order by peran), '{}') from peran_user where user_id = auth.uid();
$$;

create or replace function klaim_akun() returns peran_t[]
language plpgsql security definer set search_path = public as $$
declare em text := lower(coalesce(auth.jwt() ->> 'email', '')); u undangan; p peran_t;
begin
  if auth.uid() is null then raise exception 'Belum login'; end if;
  if exists(select 1 from profil where id = auth.uid()) then return peran_saya(); end if;
  select * into u from undangan
   where dipakai_oleh is null
     and ((email is not null and email = em)
          or (em like '%@wa.qumahir.id' and no_wa = split_part(em, '@', 1)))
   order by dibuat desc limit 1 for update;
  if u.id is null then return '{}'; end if;
  insert into profil(id, nama, no_wa, email) values (auth.uid(), u.nama, u.no_wa, nullif(em, ''));
  foreach p in array u.peran loop
    insert into peran_user values (auth.uid(), p) on conflict do nothing;
    if p = 'guru' then
      insert into guru(id, jk, area, terverifikasi) values (auth.uid(), coalesce(u.jk, 'L'), u.area, true) on conflict do nothing;
    elsif p = 'wali' then
      insert into wali(id) values (auth.uid()) on conflict do nothing;
    end if;
  end loop;
  update undangan set dipakai_oleh = auth.uid(), dipakai_at = now() where id = u.id;
  perform catat('klaim_akun', 'undangan', to_jsonb(u));
  return peran_saya();
end $$;

revoke execute on function peran_saya(), klaim_akun() from anon, public;
grant  execute on function peran_saya(), klaim_akun() to authenticated;
grant select, insert, update, delete on undangan to authenticated;
