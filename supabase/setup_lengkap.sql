-- QUMAHIR · SETUP LENGKAP (jalankan SEKALI di Supabase → SQL Editor)

-- ========== migrations/0001_fondasi.sql ==========
-- =====================================================================
-- QUMAHIR · Migrasi 0001 · Fondasi Fase 1 (Pilot Ta'rif, transfer manual)
-- Jalankan di Supabase → SQL Editor (atau `supabase db push`).
-- Prinsip:
--   1. Sesi adalah jantung: ujroh, progres, dan rapor dihitung dari sesi.
--   2. Uang & poin memakai buku besar: saldo tidak pernah diedit langsung.
--   3. Data tidak dihapus, hanya dinonaktifkan (aktif = false).
--   4. Row Level Security (RLS) aktif di SEMUA tabel: tiap orang hanya
--      melihat data yang memang haknya.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 0. Tipe data pilihan (enum)
-- ---------------------------------------------------------------------
create type peran_t        as enum ('owner','admin','guru','wali');
create type jk_t           as enum ('L','P');
create type marhalah_t     as enum ('mubtadi','mutawassith','mutqin','mahir','murabbi');
create type tier_t         as enum ('fast','middle','slow');
create type mode_t         as enum ('offline','online');
create type status_kelas_t as enum ('menunggu','aktif','jeda','selesai','berhenti');
create type status_cycle_t as enum ('menunggu_bayar','aktif','selesai','hangus');
create type status_sesi_t  as enum ('terjadwal','hadir','izin_wali','izin_guru','noshow_wali','noshow_guru','batal');
create type status_bayar_t as enum ('menunggu','dikonfirmasi','ditolak');
create type status_ujroh_t as enum ('draft','diajukan','disetujui','ditransfer');
create type jenis_asesmen_t as enum ('awal','evaluasi_buku','kelulusan');

-- ---------------------------------------------------------------------
-- 1. LACI ORANG
-- ---------------------------------------------------------------------
-- Satu akun = satu nomor WA. Login: nomor WA + PIN (lihat catatan auth di README).
create table profil (
  id          uuid primary key references auth.users(id) on delete restrict,
  nama        text not null,
  no_wa       text not null unique check (no_wa ~ '^62[0-9]{8,13}$'),
  foto_url    text,
  aktif       boolean not null default true,
  dibuat      timestamptz not null default now()
);

create table peran_user (
  user_id uuid not null references profil(id),
  peran   peran_t not null,
  primary key (user_id, peran)
);

create table guru (
  id            uuid primary key references profil(id),
  jk            jk_t not null,
  marhalah      marhalah_t not null default 'mubtadi',
  rating_avg    numeric(3,2) not null default 0,
  rating_n      int not null default 0,
  area          text,                       -- contoh: "Laweyan, Solo"
  alamat        text,
  lat           double precision,
  lng           double precision,
  terverifikasi boolean not null default false,
  bio           text
);

create table wali (
  id      uuid primary key references profil(id),
  alamat  text,
  lat     double precision,
  lng     double precision
);

create table anak (
  id        uuid primary key default gen_random_uuid(),
  wali_id   uuid not null references wali(id),
  nama      text not null,
  jk        jk_t not null,
  tgl_lahir date,
  sekolah   text,
  catatan   text,
  aktif     boolean not null default true,
  dibuat    timestamptz not null default now()
);
create index on anak(wali_id);

-- ---------------------------------------------------------------------
-- 2. LACI BELAJAR
-- ---------------------------------------------------------------------
create table program (
  kode text primary key,          -- 'TARIF', nanti 'TARTIL','TAHSIN','TAHFIDZ'
  nama text not null,
  urut int not null
);

create table nasehat (
  no   int primary key check (no between 1 and 20),
  tema text not null,
  inti text not null
);

-- Daftar sesi kurikulum per program & tier (sumber RPP otomatis).
create table kurikulum_sesi (
  id          serial primary key,
  program     text not null references program(kode),
  tier        tier_t not null,
  urutan      int not null,                       -- 1..N bersambung lintas buku
  buku        int not null,
  buku_sesi   int not null,
  materi      text not null,
  is_evaluasi boolean not null default false,
  is_asesmen  boolean not null default false,     -- sesi asesmen kelulusan
  siklus      int generated always as ((urutan + 3) / 4) stored,
  nasehat_no  int generated always as (((urutan - 1) % 20) + 1) stored,
  unique (program, tier, urutan)
);

-- "Kelas" = satu anak belajar satu program dengan satu guru.
create table kelas (
  id          uuid primary key default gen_random_uuid(),
  anak_id     uuid not null references anak(id),
  guru_id     uuid not null references guru(id),
  program     text not null references program(kode),
  tier        tier_t not null,
  mode        mode_t not null default 'offline',
  posisi      int not null default 1,   -- urutan kurikulum untuk sesi berikutnya
  status      status_kelas_t not null default 'menunggu',
  mulai       date,
  dibuat      timestamptz not null default now()
);
create index on kelas(guru_id);
create index on kelas(anak_id);

create table jadwal_rutin (
  id        uuid primary key default gen_random_uuid(),
  kelas_id  uuid not null references kelas(id),
  hari      int not null check (hari between 1 and 7),   -- 1 = Senin
  jam       time not null,
  durasi    int not null default 60,                     -- menit
  aktif     boolean not null default true
);

-- 1 cycle = 4 sesi, berlaku 21 hari sejak aktif.
create table cycle (
  id             uuid primary key default gen_random_uuid(),
  kelas_id       uuid not null references kelas(id),
  nomor          int not null,
  jumlah_sesi    int not null default 4,
  harga          int not null check (harga >= 0),       -- rupiah
  status         status_cycle_t not null default 'menunggu_bayar',
  mulai          date,
  berlaku_sampai date,
  dibuat         timestamptz not null default now(),
  unique (kelas_id, nomor)
);

create table sesi (
  id              uuid primary key default gen_random_uuid(),
  cycle_id        uuid not null references cycle(id),
  kelas_id        uuid not null references kelas(id),
  guru_id         uuid not null references guru(id),
  anak_id         uuid not null references anak(id),
  jadwal_at       timestamptz not null,
  mode            mode_t not null default 'offline',
  status          status_sesi_t not null default 'terjadwal',
  kurikulum_id    int references kurikulum_sesi(id),   -- diisi saat sesi selesai
  -- absen
  absen_at        timestamptz,
  absen_cara      text check (absen_cara in ('qr','manual_admin')),
  -- laporan guru
  nilai           jsonb,          -- {"materi":85,"tahfidz":80,"adab":90}
  tahfidz         text,           -- setoran hari ini
  murajaah        text,
  catatan_guru    text,
  laporan_at      timestamptz,
  -- konfirmasi wali
  rating_wali     int check (rating_wali between 1 and 5),
  ulasan_wali     text,
  dikonfirmasi_at timestamptz
);
create index on sesi(guru_id, jadwal_at);
create index on sesi(anak_id, jadwal_at);

-- Token QR absen: dibuat di HP wali, berlaku 10 menit, sekali pakai.
create table qr_absen (
  sesi_id    uuid primary key references sesi(id),
  token_hash text not null,
  berlaku    timestamptz not null,
  dipakai    boolean not null default false
);

create table asesmen (
  id         uuid primary key default gen_random_uuid(),
  anak_id    uuid not null references anak(id),
  kelas_id   uuid references kelas(id),
  jenis      jenis_asesmen_t not null,
  penilai_id uuid not null references profil(id),
  nilai      jsonb not null,         -- {"huruf":80,"tanda_baca":75,"mad":70,"hafalan":85}
  total      int not null check (total between 0 and 100),
  tier_saran tier_t,
  lulus      boolean,
  catatan    text,
  dibuat     timestamptz not null default now()
);

create table pengajuan_izin (
  id        uuid primary key default gen_random_uuid(),
  sesi_id   uuid not null references sesi(id),
  oleh      uuid not null references profil(id),
  jenis     text not null check (jenis in ('izin','pindah_jadwal','online')),
  usul_at   timestamptz,              -- jadwal pengganti yang diusulkan
  alasan    text not null,
  status    text not null default 'menunggu' check (status in ('menunggu','disetujui','ditolak')),
  dibuat    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 3. LACI UANG
-- ---------------------------------------------------------------------
create table pengaturan (
  kunci text primary key,
  nilai jsonb not null,
  ket   text
);

create table pembayaran (
  id              uuid primary key default gen_random_uuid(),
  cycle_id        uuid not null references cycle(id),
  wali_id         uuid not null references wali(id),
  jumlah          int not null check (jumlah > 0),
  metode          text not null default 'transfer',
  bukti_url       text,
  status          status_bayar_t not null default 'menunggu',
  diperiksa_oleh  uuid references profil(id),
  diperiksa_at    timestamptz,
  catatan         text,
  dibuat          timestamptz not null default now()
);

create table ujroh_periode (
  id            uuid primary key default gen_random_uuid(),
  guru_id       uuid not null references guru(id),
  periode       date not null,            -- tanggal 1 bulan tsb
  total         int not null default 0,
  status        status_ujroh_t not null default 'draft',
  diajukan_oleh uuid references profil(id),
  disetujui_oleh uuid references profil(id),
  ditransfer_at timestamptz,
  unique (guru_id, periode)
);

-- Buku besar ujroh: satu baris per sesi/penyesuaian. Tidak pernah diedit.
create table ujroh_item (
  id         bigserial primary key,
  periode_id uuid not null references ujroh_periode(id),
  sesi_id    uuid references sesi(id),
  jumlah     int not null,
  ket        text not null,
  dibuat     timestamptz not null default now(),
  unique (sesi_id)
);

-- ---------------------------------------------------------------------
-- 4. NOTIFIKASI & AUDIT
-- ---------------------------------------------------------------------
create table push_langganan (
  id       uuid primary key default gen_random_uuid(),
  user_id  uuid not null references profil(id),
  endpoint text not null unique,
  p256dh   text not null,
  auth     text not null,
  dibuat   timestamptz not null default now()
);

create table log_audit (
  id     bigserial primary key,
  oleh   uuid,
  aksi   text not null,
  objek  text,
  data   jsonb,
  waktu  timestamptz not null default now()
);

-- =====================================================================
-- 5. FUNGSI BANTU PERAN
-- =====================================================================
create or replace function punya_peran(p peran_t) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from peran_user where user_id = auth.uid() and peran = p);
$$;
create or replace function is_staf() returns boolean
language sql stable security definer set search_path = public as $$
  select punya_peran('admin') or punya_peran('owner');
$$;
-- Apakah guru yang login mengajar anak ini?
create or replace function guru_mengajar(p_anak uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from kelas where anak_id = p_anak and guru_id = auth.uid()
                and status in ('menunggu','aktif','jeda'));
$$;
create or replace function wali_dari(p_anak uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from anak where id = p_anak and wali_id = auth.uid());
$$;
create or replace function nilai_atur(k text) returns jsonb
language sql stable security definer set search_path = public as $$
  select nilai from pengaturan where kunci = k;
$$;

-- =====================================================================
-- 6. ROW LEVEL SECURITY
-- =====================================================================
alter table profil          enable row level security;
alter table peran_user      enable row level security;
alter table guru            enable row level security;
alter table wali            enable row level security;
alter table anak            enable row level security;
alter table program         enable row level security;
alter table nasehat         enable row level security;
alter table kurikulum_sesi  enable row level security;
alter table kelas           enable row level security;
alter table jadwal_rutin    enable row level security;
alter table cycle           enable row level security;
alter table sesi            enable row level security;
alter table qr_absen        enable row level security;   -- tanpa policy: hanya lewat fungsi
alter table asesmen         enable row level security;
alter table pengajuan_izin  enable row level security;
alter table pengaturan      enable row level security;
alter table pembayaran      enable row level security;
alter table ujroh_periode   enable row level security;
alter table ujroh_item      enable row level security;
alter table push_langganan  enable row level security;
alter table log_audit       enable row level security;   -- tanpa policy: hanya lewat fungsi

-- Referensi: semua yang login boleh baca.
create policy baca_program   on program        for select to authenticated using (true);
create policy baca_nasehat   on nasehat        for select to authenticated using (true);
create policy baca_kurikulum on kurikulum_sesi for select to authenticated using (true);
create policy baca_atur      on pengaturan     for select to authenticated using (true);
create policy staf_atur      on pengaturan     for all    to authenticated using (punya_peran('owner')) with check (punya_peran('owner'));

-- Profil: diri sendiri + staf. Nomor WA guru↔wali TIDAK saling terlihat (lewat view publik).
create policy profil_diri on profil for select to authenticated using (id = auth.uid() or is_staf());
create policy profil_ubah on profil for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy profil_staf on profil for all    to authenticated using (is_staf()) with check (is_staf());

create policy peran_diri on peran_user for select to authenticated using (user_id = auth.uid() or is_staf());
create policy peran_owner on peran_user for all   to authenticated using (punya_peran('owner')) with check (punya_peran('owner'));

-- Guru: profil guru boleh dibaca semua yang login (kartu guru), alamat disembunyikan via view.
create policy guru_baca on guru for select to authenticated using (id = auth.uid() or is_staf());
create policy guru_staf on guru for all    to authenticated using (is_staf()) with check (is_staf());

create policy wali_baca on wali for select to authenticated using (id = auth.uid() or is_staf());
create policy wali_ubah on wali for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy wali_staf on wali for all    to authenticated using (is_staf()) with check (is_staf());

create policy anak_baca on anak for select to authenticated
  using (wali_id = auth.uid() or guru_mengajar(id) or is_staf());
create policy anak_wali on anak for insert to authenticated with check (wali_id = auth.uid());
create policy anak_ubah on anak for update to authenticated using (wali_id = auth.uid()) with check (wali_id = auth.uid());
create policy anak_staf on anak for all    to authenticated using (is_staf()) with check (is_staf());

create policy kelas_baca on kelas for select to authenticated
  using (guru_id = auth.uid() or wali_dari(anak_id) or is_staf());
create policy kelas_staf on kelas for all to authenticated using (is_staf()) with check (is_staf());

create policy jadwal_baca on jadwal_rutin for select to authenticated
  using (exists(select 1 from kelas k where k.id = kelas_id
         and (k.guru_id = auth.uid() or wali_dari(k.anak_id))) or is_staf());
create policy jadwal_staf on jadwal_rutin for all to authenticated using (is_staf()) with check (is_staf());

create policy cycle_baca on cycle for select to authenticated
  using (exists(select 1 from kelas k where k.id = kelas_id
         and (k.guru_id = auth.uid() or wali_dari(k.anak_id))) or is_staf());
create policy cycle_staf on cycle for all to authenticated using (is_staf()) with check (is_staf());

-- Sesi: dibaca guru/wali terkait; perubahan status HANYA lewat fungsi (absen, laporan, konfirmasi).
create policy sesi_baca on sesi for select to authenticated
  using (guru_id = auth.uid() or wali_dari(anak_id) or is_staf());
create policy sesi_staf on sesi for all to authenticated using (is_staf()) with check (is_staf());

create policy asesmen_baca on asesmen for select to authenticated
  using (wali_dari(anak_id) or guru_mengajar(anak_id) or is_staf());
create policy asesmen_isi on asesmen for insert to authenticated
  with check (penilai_id = auth.uid() and (guru_mengajar(anak_id) or is_staf()));

create policy izin_baca on pengajuan_izin for select to authenticated
  using (oleh = auth.uid() or is_staf() or exists(select 1 from sesi s where s.id = sesi_id
         and (s.guru_id = auth.uid() or wali_dari(s.anak_id))));
create policy izin_isi on pengajuan_izin for insert to authenticated
  with check (oleh = auth.uid() and exists(select 1 from sesi s where s.id = sesi_id
         and (s.guru_id = auth.uid() or wali_dari(s.anak_id))));
create policy izin_staf on pengajuan_izin for update to authenticated using (is_staf()) with check (is_staf());

create policy bayar_baca on pembayaran for select to authenticated using (wali_id = auth.uid() or is_staf());
create policy bayar_isi  on pembayaran for insert to authenticated
  with check (wali_id = auth.uid() and status = 'menunggu');
-- Konfirmasi pembayaran lewat fungsi konfirmasi_bayar(), bukan update langsung.

create policy ujroh_baca on ujroh_periode for select to authenticated using (guru_id = auth.uid() or is_staf());
create policy ujrohi_baca on ujroh_item for select to authenticated
  using (is_staf() or exists(select 1 from ujroh_periode p where p.id = periode_id and p.guru_id = auth.uid()));

create policy push_diri on push_langganan for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- =====================================================================
-- 7. VIEW AMAN
-- =====================================================================
-- Kartu guru untuk wali: tanpa nomor WA & alamat rumah guru.
create view kartu_guru with (security_invoker = false) as
  select g.id, p.nama, p.foto_url, g.jk, g.marhalah, g.rating_avg, g.rating_n, g.area, g.bio
  from guru g join profil p on p.id = g.id
  where p.aktif and g.terverifikasi;
grant select on kartu_guru to authenticated;

-- =====================================================================
-- 8. FUNGSI ALUR (semua aturan bisnis di server, bukan di HP)
-- =====================================================================
create or replace function catat(p_aksi text, p_objek text, p_data jsonb) returns void
language sql security definer set search_path = public as $$
  insert into log_audit(oleh, aksi, objek, data) values (auth.uid(), p_aksi, p_objek, p_data);
$$;

-- 8a. Admin mengonfirmasi transfer → cycle aktif → 4 sesi terjadwal otomatis.
create or replace function konfirmasi_bayar(p_bayar uuid, p_terima boolean, p_catatan text default null)
returns void language plpgsql security definer set search_path = public as $$
declare b pembayaran; c cycle; k kelas; v_mulai date; tgl date; n int := 0; j record;
begin
  if not is_staf() then raise exception 'Hanya admin'; end if;
  select * into b from pembayaran where id = p_bayar for update;
  if b.status <> 'menunggu' then raise exception 'Pembayaran sudah diperiksa'; end if;
  update pembayaran set status = case when p_terima then 'dikonfirmasi'::status_bayar_t else 'ditolak' end,
         diperiksa_oleh = auth.uid(), diperiksa_at = now(), catatan = p_catatan where id = p_bayar;
  perform catat(case when p_terima then 'bayar_terima' else 'bayar_tolak' end, 'pembayaran', to_jsonb(b));
  if not p_terima then return; end if;

  select * into c from cycle where id = b.cycle_id for update;
  if c.status <> 'menunggu_bayar' then return; end if;
  select * into k from kelas where id = c.kelas_id;
  v_mulai := greatest(current_date + 1, coalesce(k.mulai, current_date + 1));
  update cycle set status = 'aktif', mulai = v_mulai,
         berlaku_sampai = v_mulai + coalesce((nilai_atur('cycle_berlaku_hari'))::int, 21) - 1
   where id = c.id;
  update kelas set status = 'aktif', mulai = coalesce(kelas.mulai, v_mulai) where id = k.id;

  -- Bentuk 4 sesi dari jadwal rutin, mulai hari "mulai".
  tgl := v_mulai;
  while n < c.jumlah_sesi and tgl < v_mulai + 60 loop
    for j in select * from jadwal_rutin where kelas_id = k.id and aktif
             and hari = extract(isodow from tgl) order by jam loop
      exit when n >= c.jumlah_sesi;
      insert into sesi(cycle_id, kelas_id, guru_id, anak_id, jadwal_at, mode)
      values (c.id, k.id, k.guru_id, k.anak_id,
              (tgl + j.jam) at time zone 'Asia/Jakarta', k.mode);
      n := n + 1;
    end loop;
    tgl := tgl + 1;
  end loop;
  if n < c.jumlah_sesi then raise exception 'Jadwal rutin kelas belum diisi'; end if;
end $$;

-- 8b. Wali membuat QR absen (berlaku 10 menit, hanya ±60 menit dari jadwal).
create or replace function buat_qr_absen(p_sesi uuid) returns text
language plpgsql security definer set search_path = public as $$
declare s sesi; tok text;
begin
  select * into s from sesi where id = p_sesi;
  if s.id is null or not wali_dari(s.anak_id) then raise exception 'Bukan sesi ananda'; end if;
  if s.status <> 'terjadwal' then raise exception 'Sesi tidak bisa diabsen'; end if;
  if now() not between s.jadwal_at - interval '60 min' and s.jadwal_at + interval '60 min' then
    raise exception 'QR hanya bisa dibuat sekitar jam les';
  end if;
  tok := encode(gen_random_bytes(16), 'hex');
  insert into qr_absen(sesi_id, token_hash, berlaku, dipakai)
  values (p_sesi, encode(digest(tok, 'sha256'), 'hex'), now() + interval '10 min', false)
  on conflict (sesi_id) do update set token_hash = excluded.token_hash,
       berlaku = excluded.berlaku, dipakai = false;
  return p_sesi::text || '.' || tok;   -- isi QR
end $$;

-- 8c. Guru memindai QR → sesi tercatat hadir.
create or replace function absen_qr(p_isi_qr text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_sesi uuid; tok text; q qr_absen; s sesi;
begin
  v_sesi := split_part(p_isi_qr, '.', 1)::uuid;
  tok    := split_part(p_isi_qr, '.', 2);
  select * into s from sesi where id = v_sesi for update;
  if s.guru_id <> auth.uid() then raise exception 'QR bukan untuk sesi Ustadz/ah'; end if;
  select * into q from qr_absen where sesi_id = v_sesi for update;
  if q.sesi_id is null or q.dipakai or q.berlaku < now()
     or q.token_hash <> encode(digest(tok, 'sha256'), 'hex') then
    raise exception 'QR tidak valid atau kedaluwarsa — minta wali buat ulang';
  end if;
  update qr_absen set dipakai = true where sesi_id = v_sesi;
  update sesi set status = 'hadir', absen_at = now(), absen_cara = 'qr' where id = v_sesi;
  return v_sesi;
end $$;

-- 8d. Guru mengisi laporan sesi → materi kurikulum tercatat, posisi maju, ujroh masuk buku besar.
create or replace function isi_laporan(p_sesi uuid, p_nilai jsonb, p_tahfidz text,
                                       p_murajaah text, p_catatan text) returns void
language plpgsql security definer set search_path = public as $$
declare s sesi; k kelas; kur int; per uuid; tarif int;
begin
  select * into s from sesi where id = p_sesi for update;
  if s.guru_id <> auth.uid() then raise exception 'Bukan sesi Ustadz/ah'; end if;
  if s.status <> 'hadir' then raise exception 'Absen QR dulu sebelum laporan'; end if;
  if s.laporan_at is not null then raise exception 'Laporan sudah terisi'; end if;
  select * into k from kelas where id = s.kelas_id for update;
  select id into kur from kurikulum_sesi where program = k.program and tier = k.tier and urutan = k.posisi;
  update sesi set kurikulum_id = kur, nilai = p_nilai, tahfidz = p_tahfidz,
         murajaah = p_murajaah, catatan_guru = p_catatan, laporan_at = now() where id = p_sesi;
  update kelas set posisi = posisi + 1 where id = k.id;
  -- Ujroh: tarif per sesi + transport (offline).
  tarif := (nilai_atur('ujroh_per_sesi'))::int
         + case when s.mode = 'offline' then (nilai_atur('transport_per_sesi'))::int else 0 end;
  insert into ujroh_periode(guru_id, periode) values (s.guru_id, date_trunc('month', s.jadwal_at at time zone 'Asia/Jakarta')::date)
    on conflict (guru_id, periode) do update set guru_id = excluded.guru_id returning id into per;
  insert into ujroh_item(periode_id, sesi_id, jumlah, ket) values (per, p_sesi, tarif, 'Sesi hadir');
  update ujroh_periode set total = (select coalesce(sum(jumlah),0) from ujroh_item where periode_id = per) where id = per;
end $$;

-- 8e. Wali memberi rating & konfirmasi (≤3 bintang wajib alasan).
create or replace function konfirmasi_wali(p_sesi uuid, p_rating int, p_ulasan text) returns void
language plpgsql security definer set search_path = public as $$
declare s sesi;
begin
  select * into s from sesi where id = p_sesi for update;
  if not wali_dari(s.anak_id) then raise exception 'Bukan sesi ananda'; end if;
  if s.laporan_at is null then raise exception 'Laporan guru belum ada'; end if;
  if p_rating <= 3 and coalesce(trim(p_ulasan),'') = '' then raise exception 'Mohon tulis alasan'; end if;
  update sesi set rating_wali = p_rating, ulasan_wali = p_ulasan, dikonfirmasi_at = now() where id = p_sesi;
  update guru set rating_n = rating_n + 1,
         rating_avg = round(((rating_avg * rating_n) + p_rating) / (rating_n + 1), 2)
   where id = s.guru_id;
end $$;

-- 8f. Alur ujroh: admin ajukan → owner setujui → admin tandai ditransfer.
create or replace function ujroh_lanjut(p_periode uuid) returns status_ujroh_t
language plpgsql security definer set search_path = public as $$
declare u ujroh_periode;
begin
  select * into u from ujroh_periode where id = p_periode for update;
  if u.status = 'draft' and is_staf() then
    update ujroh_periode set status = 'diajukan', diajukan_oleh = auth.uid() where id = p_periode;
  elsif u.status = 'diajukan' and punya_peran('owner') then
    update ujroh_periode set status = 'disetujui', disetujui_oleh = auth.uid() where id = p_periode;
  elsif u.status = 'disetujui' and is_staf() then
    update ujroh_periode set status = 'ditransfer', ditransfer_at = now() where id = p_periode;
  else
    raise exception 'Tidak berwenang untuk langkah ini';
  end if;
  perform catat('ujroh_lanjut', 'ujroh_periode', to_jsonb(u));
  select status into u.status from ujroh_periode where id = p_periode;
  return u.status;
end $$;

-- RPP sesi berikutnya untuk guru (materi + tema nasehat otomatis).
create or replace function rpp_berikutnya(p_kelas uuid)
returns table(urutan int, siklus int, buku int, buku_sesi int, materi text, nasehat text, inti text)
language sql stable security definer set search_path = public as $$
  select ks.urutan, ks.siklus, ks.buku, ks.buku_sesi, ks.materi, n.tema, n.inti
  from kelas k
  join kurikulum_sesi ks on ks.program = k.program and ks.tier = k.tier and ks.urutan = k.posisi
  join nasehat n on n.no = ks.nasehat_no
  where k.id = p_kelas and (k.guru_id = auth.uid() or wali_dari(k.anak_id) or is_staf());
$$;

-- Hanya user login yang boleh memanggil fungsi.
revoke execute on all functions in schema public from anon, public;
grant  execute on all functions in schema public to authenticated;

-- ========== migrations/0002_fungsi_guru.sql ==========
-- =====================================================================
-- QUMAHIR · Migrasi 0002 · Fungsi baca untuk aplikasi Guru
-- Guru tidak boleh membaca tabel wali/profil wali secara langsung (RLS).
-- Fungsi di bawah hanya membuka data yang PERLU untuk mengajar:
-- nama wali, dan alamat rumah hanya untuk kelas offline yang aktif.
-- =====================================================================

create or replace function guru_kelas_saya()
returns table(kelas_id uuid, anak_id uuid, anak_nama text, anak_jk jk_t, tgl_lahir date,
              program text, tier tier_t, mode mode_t, posisi int, total_sesi int,
              status status_kelas_t, wali_nama text, alamat text, lat double precision, lng double precision)
language sql stable security definer set search_path = public as $$
  select k.id, a.id, a.nama, a.jk, a.tgl_lahir, k.program, k.tier, k.mode, k.posisi,
         (select count(*)::int from kurikulum_sesi ks where ks.program = k.program and ks.tier = k.tier),
         k.status, pw.nama,
         case when k.mode = 'offline' and k.status = 'aktif' then w.alamat end,
         case when k.mode = 'offline' and k.status = 'aktif' then w.lat end,
         case when k.mode = 'offline' and k.status = 'aktif' then w.lng end
  from kelas k
  join anak a  on a.id = k.anak_id
  join wali w  on w.id = a.wali_id
  join profil pw on pw.id = w.id
  where k.guru_id = auth.uid() and k.status in ('menunggu','aktif','jeda')
  order by a.nama;
$$;

-- Sesi guru dalam rentang tanggal, lengkap dengan nama anak & urutan sesi dalam cycle.
create or replace function guru_sesi(p_dari timestamptz, p_sampai timestamptz)
returns table(sesi_id uuid, kelas_id uuid, jadwal_at timestamptz, mode mode_t, status status_sesi_t,
              anak_nama text, program text, tier tier_t, cycle_nomor int, ke int, dari int,
              laporan_at timestamptz, rating_wali int, absen_at timestamptz)
language sql stable security definer set search_path = public as $$
  select s.id, s.kelas_id, s.jadwal_at, s.mode, s.status, a.nama, k.program, k.tier, c.nomor,
         (select count(*)::int from sesi s2 where s2.cycle_id = s.cycle_id and s2.jadwal_at <= s.jadwal_at),
         c.jumlah_sesi, s.laporan_at, s.rating_wali, s.absen_at
  from sesi s
  join kelas k on k.id = s.kelas_id
  join anak a  on a.id = s.anak_id
  join cycle c on c.id = s.cycle_id
  where s.guru_id = auth.uid() and s.jadwal_at >= p_dari and s.jadwal_at < p_sampai
  order by s.jadwal_at;
$$;

-- Ringkasan beranda guru.
create or replace function guru_ringkas()
returns table(nama text, foto_url text, jk jk_t, marhalah marhalah_t, rating_avg numeric, rating_n int,
              area text, murid_aktif int, sesi_bulan_ini int, ujroh_bulan_ini int, sesi_total int)
language sql stable security definer set search_path = public as $$
  select p.nama, p.foto_url, g.jk, g.marhalah, g.rating_avg, g.rating_n, g.area,
         (select count(*)::int from kelas k where k.guru_id = g.id and k.status = 'aktif'),
         (select count(*)::int from sesi s where s.guru_id = g.id and s.laporan_at is not null
            and date_trunc('month', s.jadwal_at at time zone 'Asia/Jakarta') = date_trunc('month', now() at time zone 'Asia/Jakarta')),
         coalesce((select u.total from ujroh_periode u where u.guru_id = g.id
            and u.periode = date_trunc('month', now() at time zone 'Asia/Jakarta')::date), 0),
         (select count(*)::int from sesi s where s.guru_id = g.id and s.laporan_at is not null)
  from guru g join profil p on p.id = g.id
  where g.id = auth.uid();
$$;

revoke execute on function guru_kelas_saya(), guru_sesi(timestamptz,timestamptz), guru_ringkas() from anon, public;
grant  execute on function guru_kelas_saya(), guru_sesi(timestamptz,timestamptz), guru_ringkas() to authenticated;

-- ========== migrations/0003_tidak_hadir.sql ==========
-- =====================================================================
-- QUMAHIR · Migrasi 0003 · Laporan murid tidak hadir (no-show wali)
-- Murid tidak ada di rumah / tidak masuk kelas → tidak ada QR.
-- Guru melapor paling cepat 15 menit setelah jam les; ujroh 50% (+ transport
-- bila offline). Setiap laporan no-show tercatat di log_audit untuk dicek admin.
-- =====================================================================
create or replace function lapor_tidak_hadir(p_sesi uuid, p_catatan text) returns void
language plpgsql security definer set search_path = public as $$
declare s sesi; per uuid; tarif int;
begin
  select * into s from sesi where id = p_sesi for update;
  if s.guru_id <> auth.uid() then raise exception 'Bukan sesi Ustadz/ah'; end if;
  if s.status <> 'terjadwal' then raise exception 'Sesi ini tidak bisa dilaporkan tidak hadir'; end if;
  if now() < s.jadwal_at + interval '15 min' then raise exception 'Tunggu minimal 15 menit dari jam les'; end if;
  if coalesce(trim(p_catatan),'') = '' then raise exception 'Tulis catatan untuk wali'; end if;
  update sesi set status = 'noshow_wali', catatan_guru = p_catatan, laporan_at = now() where id = p_sesi;
  tarif := round((nilai_atur('ujroh_per_sesi'))::int * coalesce((nilai_atur('noshow_persen'))::int, 50) / 100.0)
         + case when s.mode = 'offline' then (nilai_atur('transport_per_sesi'))::int else 0 end;
  insert into ujroh_periode(guru_id, periode) values (s.guru_id, date_trunc('month', s.jadwal_at at time zone 'Asia/Jakarta')::date)
    on conflict (guru_id, periode) do update set guru_id = excluded.guru_id returning id into per;
  insert into ujroh_item(periode_id, sesi_id, jumlah, ket) values (per, p_sesi, tarif, 'Murid tidak hadir (50%)');
  update ujroh_periode set total = (select coalesce(sum(jumlah),0) from ujroh_item where periode_id = per) where id = per;
  perform catat('noshow_wali', 'sesi', jsonb_build_object('sesi', p_sesi, 'catatan', p_catatan));
end $$;
revoke execute on function lapor_tidak_hadir(uuid, text) from anon, public;
grant  execute on function lapor_tidak_hadir(uuid, text) to authenticated;

-- ========== migrations/0004_hak_akses.sql ==========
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

-- ========== seed.sql ==========
-- QUMAHIR · Seed data Fase 1 (jalankan setelah 0001_fondasi.sql)

insert into program(kode,nama,urut) values ('TARIF','Ta''rif',1),('TARTIL','Tartil',2),('TAHSIN','Tahsin',3),('TAHFIDZ','Tahfidz',4);

insert into pengaturan(kunci,nilai,ket) values
  ('ujroh_per_sesi','55000','Ujroh guru per sesi hadir (Rp)'),
  ('transport_per_sesi','8000','Transport guru per sesi offline (Rp)'),
  ('noshow_persen','50','Persen ujroh saat wali no-show'),
  ('cycle_berlaku_hari','21','Masa berlaku 1 cycle (hari)'),
  ('harga_cycle_privat_tarif','499000','Harga 1 cycle privat Ta''rif (4 sesi), offline = online'),
  ('harga_cycle_halaqah','249500','Harga halaqah per anak per cycle (Rp)'),
  ('ambang_naik_tier','85','Nilai evaluasi buku untuk naik tier'),
  ('ambang_turun_tier','70','Nilai evaluasi buku di bawah ini turun tier'),
  ('ambang_lulus_tarif','75','Nilai minimal asesmen kelulusan Ta''rif');

insert into nasehat(no,tema,inti) values
  (1,'Niat belajar karena Allah','Sebaik-baik kalian adalah yang belajar Al-Qur''an dan mengajarkannya (HR. Bukhari)'),
  (2,'Adab duduk & memegang mushaf','Duduk rapi, mushaf dipegang tangan kanan, tidak diletakkan di lantai'),
  (3,'Bersuci sebelum memegang mushaf','Berwudhu dulu, badan dan pakaian bersih'),
  (4,'Menghormati guru','Salam, mendengar, tidak memotong pembicaraan guru'),
  (5,'Mendengarkan dengan seksama','Telinga dan mata ke guru saat dicontohkan'),
  (6,'Sabar saat materi terasa sulit','Yang terbata-bata membaca Al-Qur''an mendapat dua pahala (HR. Muslim)'),
  (7,'Satu huruf sepuluh kebaikan','Setiap huruf yang dibaca bernilai kebaikan (HR. Tirmidzi)'),
  (8,'Berbakti kepada orang tua','Bacakan hasil belajar kepada ayah dan ibu'),
  (9,'Menjaga lisan','Mulut yang membaca Al-Qur''an dijaga dari kata kasar'),
  (10,'Merapikan tempat & buku belajar','Membereskan meja, buku, dan mushaf setelah belajar'),
  (11,'Datang tepat waktu','Siap 5 menit sebelum guru datang'),
  (12,'Rajin murajaah di rumah','5 menit setiap hari lebih baik daripada 1 jam sepekan sekali'),
  (13,'Al-Qur''an memberi syafaat','Al-Qur''an datang memberi syafaat bagi pembacanya (HR. Muslim)'),
  (14,'Jujur & malu kepada Allah','Mengaku belum hafal lebih baik daripada berpura-pura'),
  (15,'Doa sebelum & sesudah belajar','Menghafal doa belajar dan kafaratul majelis'),
  (16,'Bersyukur bisa membaca','Mengucap alhamdulillah setiap kali bisa huruf baru'),
  (17,'Tidak sombong saat sudah bisa','Ilmu membuat rendah hati'),
  (18,'Membantu teman belajar','Mengajari adik atau teman yang belum bisa'),
  (19,'Ahlul Qur''an keluarga Allah','Orang yang dekat dengan Al-Qur''an adalah keluarga Allah (HR. Ibnu Majah)'),
  (20,'Istiqamah: sedikit tapi rutin','Amal yang paling dicintai Allah adalah yang rutin walau sedikit (HR. Bukhari & Muslim)');

insert into kurikulum_sesi(program,tier,urutan,buku,buku_sesi,materi,is_evaluasi,is_asesmen) values
  ('TARIF','fast',1,1,1,'Huruf bibir (ب م و ف) + ujung lidah & langit atas (ل ن ر)',false,false),
  ('TARIF','fast',2,1,2,'Huruf belakang gigi seri (د ت ط) + gigi atas (ث ذ ظ)',false,false),
  ('TARIF','fast',3,1,3,'Huruf gigi bawah (ز س ص) + lidah tengah (ج ش ي ض)',false,false),
  ('TARIF','fast',4,1,4,'Huruf pangkal lidah (ق ك) + tenggorokan atas (خ غ)',false,false),
  ('TARIF','fast',5,1,5,'Huruf tenggorokan tengah (ح ع) + bawah (أ ه)',false,false),
  ('TARIF','fast',6,1,6,'Evaluasi Buku 1 — gabungan seluruh huruf',true,false),
  ('TARIF','fast',7,2,1,'Harakat dasar (fathah, kasrah, dhommah) + sukun',false,false),
  ('TARIF','fast',8,2,2,'Tanwin + tasydid',false,false),
  ('TARIF','fast',9,2,3,'Mad thobi''i dasar — alif, wau, ya maddiyah',false,false),
  ('TARIF','fast',10,2,4,'Evaluasi Buku 2 — gabungan tanda baca',true,false),
  ('TARIF','fast',11,3,1,'Review mad thobi''i + mad wajib muttasil',false,false),
  ('TARIF','fast',12,3,2,'Mad jaiz munfasil + mad ''iwadh',false,false),
  ('TARIF','fast',13,3,3,'Mad ''aridh lissukun + mad lin',false,false),
  ('TARIF','fast',14,3,4,'Mad silah + mad badal',false,false),
  ('TARIF','fast',15,3,5,'Mad lazim (kilmi & harfi)',false,false),
  ('TARIF','fast',16,3,6,'Evaluasi akhir mad + Asesmen kelulusan Ta''rif',true,true),
  ('TARIF','middle',1,1,1,'Huruf bibir (ب م و ف)',false,false),
  ('TARIF','middle',2,1,2,'Huruf ujung lidah & langit atas (ل ن ر)',false,false),
  ('TARIF','middle',3,1,3,'Huruf belakang gigi seri (د ت ط)',false,false),
  ('TARIF','middle',4,1,4,'Huruf gigi atas (ث ذ ظ)',false,false),
  ('TARIF','middle',5,1,5,'Huruf gigi bawah (ز س ص)',false,false),
  ('TARIF','middle',6,1,6,'Huruf lidah tengah (ج ش ي ض)',false,false),
  ('TARIF','middle',7,1,7,'Huruf pangkal lidah (ق ك)',false,false),
  ('TARIF','middle',8,1,8,'Huruf tenggorokan atas (خ غ)',false,false),
  ('TARIF','middle',9,1,9,'Huruf tenggorokan tengah (ح ع)',false,false),
  ('TARIF','middle',10,1,10,'Huruf tenggorokan bawah (أ ه)',false,false),
  ('TARIF','middle',11,1,11,'Evaluasi Buku 1 — gabungan seluruh huruf',true,false),
  ('TARIF','middle',12,2,1,'Harakat dasar (fathah, kasrah, dhommah)',false,false),
  ('TARIF','middle',13,2,2,'Sukun',false,false),
  ('TARIF','middle',14,2,3,'Tanwin',false,false),
  ('TARIF','middle',15,2,4,'Tasydid',false,false),
  ('TARIF','middle',16,2,5,'Mad thobi''i dasar — alif, wau, ya maddiyah',false,false),
  ('TARIF','middle',17,2,6,'Evaluasi Buku 2 — gabungan tanda baca',true,false),
  ('TARIF','middle',18,3,1,'Review mad thobi''i',false,false),
  ('TARIF','middle',19,3,2,'Mad wajib muttasil',false,false),
  ('TARIF','middle',20,3,3,'Mad jaiz munfasil',false,false),
  ('TARIF','middle',21,3,4,'Mad ''iwadh',false,false),
  ('TARIF','middle',22,3,5,'Mad ''aridh lissukun',false,false),
  ('TARIF','middle',23,3,6,'Mad lin',false,false),
  ('TARIF','middle',24,3,7,'Mad silah (qashirah & thawilah)',false,false),
  ('TARIF','middle',25,3,8,'Mad badal',false,false),
  ('TARIF','middle',26,3,9,'Mad lazim (kilmi & harfi, mutsaqal & mukhaffaf)',false,false),
  ('TARIF','middle',27,3,10,'Evaluasi akhir — gabungan mad',true,false),
  ('TARIF','middle',28,3,11,'Asesmen kelulusan Ta''rif',false,true),
  ('TARIF','slow',1,1,1,'Huruf bibir (ب م و ف)',false,false),
  ('TARIF','slow',2,1,2,'Huruf ujung lidah & langit atas (ل ن ر)',false,false),
  ('TARIF','slow',3,1,3,'Huruf belakang gigi seri (د ت ط)',false,false),
  ('TARIF','slow',4,1,4,'Pemantapan — bedakan ط / ت / د',false,false),
  ('TARIF','slow',5,1,5,'Huruf gigi atas (ث ذ ظ)',false,false),
  ('TARIF','slow',6,1,6,'Pemantapan — bedakan ظ / ذ / ث',false,false),
  ('TARIF','slow',7,1,7,'Huruf gigi bawah (ز س ص)',false,false),
  ('TARIF','slow',8,1,8,'Huruf lidah tengah (ج ش ي ض)',false,false),
  ('TARIF','slow',9,1,9,'Pemantapan — bedakan ض / ي / ش / ج',false,false),
  ('TARIF','slow',10,1,10,'Huruf pangkal lidah (ق ك)',false,false),
  ('TARIF','slow',11,1,11,'Huruf tenggorokan atas (خ غ)',false,false),
  ('TARIF','slow',12,1,12,'Huruf tenggorokan tengah (ح ع)',false,false),
  ('TARIF','slow',13,1,13,'Huruf tenggorokan bawah (أ ه)',false,false),
  ('TARIF','slow',14,1,14,'Pemantapan — huruf halqi (ح ع خ غ أ ه)',false,false),
  ('TARIF','slow',15,1,15,'Evaluasi Buku 1 — gabungan seluruh huruf',true,false),
  ('TARIF','slow',16,2,1,'Harakat — fathah & kasrah',false,false),
  ('TARIF','slow',17,2,2,'Harakat — dhommah + latihan campuran',false,false),
  ('TARIF','slow',18,2,3,'Sukun',false,false),
  ('TARIF','slow',19,2,4,'Tanwin — fathatain & kasratain',false,false),
  ('TARIF','slow',20,2,5,'Tanwin — dhommatain + latihan campuran',false,false),
  ('TARIF','slow',21,2,6,'Tasydid',false,false),
  ('TARIF','slow',22,2,7,'Mad thobi''i dasar — alif, wau, ya maddiyah',false,false),
  ('TARIF','slow',23,2,8,'Pemantapan — mad thobi''i dalam kata',false,false),
  ('TARIF','slow',24,2,9,'Evaluasi Buku 2 — gabungan tanda baca',true,false),
  ('TARIF','slow',25,3,1,'Review mad thobi''i',false,false),
  ('TARIF','slow',26,3,2,'Mad wajib muttasil — pengenalan',false,false),
  ('TARIF','slow',27,3,3,'Mad wajib muttasil — pemantapan dalam ayat',false,false),
  ('TARIF','slow',28,3,4,'Mad jaiz munfasil — pengenalan',false,false),
  ('TARIF','slow',29,3,5,'Mad jaiz munfasil — pemantapan dalam ayat',false,false),
  ('TARIF','slow',30,3,6,'Mad ''iwadh',false,false),
  ('TARIF','slow',31,3,7,'Mad ''aridh lissukun — pengenalan',false,false),
  ('TARIF','slow',32,3,8,'Mad ''aridh lissukun — pemantapan',false,false),
  ('TARIF','slow',33,3,9,'Mad lin',false,false),
  ('TARIF','slow',34,3,10,'Mad silah (qashirah & thawilah)',false,false),
  ('TARIF','slow',35,3,11,'Mad badal',false,false),
  ('TARIF','slow',36,3,12,'Pemantapan — mad silah & badal dalam ayat',false,false),
  ('TARIF','slow',37,3,13,'Mad lazim — pengenalan (kilmi & harfi)',false,false),
  ('TARIF','slow',38,3,14,'Mad lazim — pemantapan (mutsaqal & mukhaffaf)',false,false),
  ('TARIF','slow',39,3,15,'Evaluasi akhir — gabungan mad',true,false),
  ('TARIF','slow',40,3,16,'Asesmen kelulusan Ta''rif',false,true);
