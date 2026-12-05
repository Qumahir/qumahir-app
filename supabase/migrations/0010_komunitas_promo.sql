-- =====================================================================
-- QUMAHIR · Migrasi 0010 · Tantangan, pengumuman/doa (guru) & promo (wali)
-- Dibuat admin → tampil di aplikasi semua guru / wali.
-- =====================================================================
create table if not exists tantangan (
  id      uuid primary key default gen_random_uuid(),
  judul   text not null,
  tipe    text not null default 'Mingguan' check (tipe in ('Mingguan','Bulanan')),
  target  int  not null default 100 check (target > 0),
  ukur    text not null default 'Ketukan Bagikan',
  hadiah  text,
  mulai   date not null default current_date,
  selesai date not null default current_date + 7,
  aktif   boolean not null default true,
  dibuat  timestamptz not null default now()
);
create table if not exists tantangan_kontribusi (
  tantangan_id uuid references tantangan(id) on delete cascade,
  guru_id      uuid references profil(id) on delete cascade,
  jumlah       int not null default 0,
  primary key (tantangan_id, guru_id)
);
create table if not exists pengumuman (
  id     uuid primary key default gen_random_uuid(),
  jenis  text not null default 'Pengumuman' check (jenis in ('Doa','Ucapan','Pengumuman')),
  isi    text not null,
  aktif  boolean not null default true,
  oleh   uuid references profil(id) on delete set null,
  dibuat timestamptz not null default now()
);
create table if not exists pengumuman_reaksi (
  pengumuman_id uuid references pengumuman(id) on delete cascade,
  user_id       uuid references profil(id) on delete cascade,
  primary key (pengumuman_id, user_id)
);
create table if not exists promo (
  id     uuid primary key default gen_random_uuid(),
  judul  text not null,
  ket    text,
  aktif  boolean not null default false,
  urut   int not null default 0,
  klik   int not null default 0,
  dibuat timestamptz not null default now()
);

alter table tantangan enable row level security;
alter table tantangan_kontribusi enable row level security;
alter table pengumuman enable row level security;
alter table pengumuman_reaksi enable row level security;
alter table promo enable row level security;

create policy tantangan_baca on tantangan for select to authenticated using (aktif or is_staf());
create policy tantangan_staf on tantangan for all to authenticated using (is_staf()) with check (is_staf());
create policy kontribusi_baca on tantangan_kontribusi for select to authenticated using (true);
create policy pengumuman_baca on pengumuman for select to authenticated using (aktif or is_staf());
create policy pengumuman_staf on pengumuman for all to authenticated using (is_staf()) with check (is_staf());
create policy reaksi_baca on pengumuman_reaksi for select to authenticated using (true);
create policy promo_baca on promo for select to authenticated using (aktif or is_staf());
create policy promo_staf on promo for all to authenticated using (is_staf()) with check (is_staf());
grant select, insert, update, delete on tantangan, pengumuman, promo to authenticated;
grant select on tantangan_kontribusi, pengumuman_reaksi to authenticated;

-- Guru menekan "Bagikan ajakan" → kontribusi +1 (hanya tantangan yang diukur dari ketukan Bagikan).
create or replace function tantangan_bagikan(p_id uuid) returns int
language plpgsql security definer set search_path = public as $$
declare t tantangan; n int;
begin
  if not punya_peran('guru') then raise exception 'Hanya guru'; end if;
  select * into t from tantangan where id = p_id and aktif;
  if t.id is null then raise exception 'Tantangan tidak aktif'; end if;
  if t.ukur <> 'Ketukan Bagikan' then raise exception 'Tantangan ini dihitung otomatis dari aksi tervalidasi'; end if;
  insert into tantangan_kontribusi values (p_id, auth.uid(), 1)
    on conflict (tantangan_id, guru_id) do update set jumlah = tantangan_kontribusi.jumlah + 1
    returning jumlah into n;
  return n;
end $$;

-- Aamiin / Barakallah (sekali tekan = ikut, tekan lagi = batal).
create or replace function pengumuman_reaksi_ubah(p_id uuid) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if exists(select 1 from pengumuman_reaksi where pengumuman_id = p_id and user_id = auth.uid()) then
    delete from pengumuman_reaksi where pengumuman_id = p_id and user_id = auth.uid(); return false;
  end if;
  insert into pengumuman_reaksi values (p_id, auth.uid()); return true;
end $$;

-- Satu paket untuk beranda guru & admin: tantangan + progres, pengumuman + jumlah reaksi.
create or replace function komunitas() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'tantangan', coalesce((select jsonb_agg(jsonb_build_object(
        'id', t.id, 'judul', t.judul, 'tipe', t.tipe, 'target', t.target, 'ukur', t.ukur, 'hadiah', t.hadiah,
        'selesai', t.selesai, 'aktif', t.aktif,
        'total', (select coalesce(sum(jumlah), 0) from tantangan_kontribusi k where k.tantangan_id = t.id),
        'saya', (select coalesce(sum(jumlah), 0) from tantangan_kontribusi k where k.tantangan_id = t.id and k.guru_id = auth.uid()))
        order by t.dibuat desc)
      from tantangan t where t.aktif or is_staf()), '[]'),
    'pengumuman', coalesce((select jsonb_agg(jsonb_build_object(
        'id', p.id, 'jenis', p.jenis, 'isi', p.isi, 'aktif', p.aktif, 'dibuat', p.dibuat,
        'n', (select count(*) from pengumuman_reaksi r where r.pengumuman_id = p.id),
        'saya', exists(select 1 from pengumuman_reaksi r where r.pengumuman_id = p.id and r.user_id = auth.uid()))
        order by p.dibuat desc)
      from pengumuman p where p.aktif or is_staf()), '[]'));
$$;
revoke execute on function tantangan_bagikan(uuid), pengumuman_reaksi_ubah(uuid), komunitas() from public, anon;
grant execute on function tantangan_bagikan(uuid), pengumuman_reaksi_ubah(uuid), komunitas() to authenticated;

-- Isi awal supaya tidak kosong (bisa diubah/dimatikan dari Admin).
insert into tantangan(judul, tipe, target, ukur, hadiah, selesai)
select 'Ajak 100 keluarga mengaji', 'Mingguan', 100, 'Ketukan Bagikan', '+50 poin untuk semua guru', current_date + 7
where not exists(select 1 from tantangan);
insert into promo(judul, ket, aktif, urut)
select * from (values ('Kelas Tahfidz Liburan', 'Juz 30 intensif 4 pekan · kuota 20 anak', true, 1),
                      ('Diskon Saudara 5%', 'Kakak & adik les bersama guru yang sama', true, 2),
                      ('Buku Mengenal Mad', 'Edisi baru · gratis ongkir Solo Raya', true, 3)) v
where not exists(select 1 from promo);
