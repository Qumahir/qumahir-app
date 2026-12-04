-- =====================================================================
-- QUMAHIR · Migrasi 0007 · Fungsi Admin + data contoh (demo)
-- • Admin membuat akun (guru/wali), kelas + jadwal + cycle, menandai lunas,
--   memutus pengajuan izin/pindah.
-- • reset_demo(): mengisi ulang data contoh. Hanya menyentuh baris milik
--   akun bertanda demo — data sungguhan tidak tersentuh.
-- =====================================================================
create schema if not exists extensions;

alter table profil add column if not exists demo boolean not null default false;
alter table profil add column if not exists harus_ganti_pin boolean not null default false;

-- ---------------------------------------------------------------------
-- Bantu: membuat akun login Supabase (email + kata sandi/PIN opsional).
-- Guru yang memakai Google cukup emailnya; saat login Google pertama,
-- Supabase menautkan otomatis ke akun dengan email terverifikasi yang sama.
-- ---------------------------------------------------------------------
create or replace function _buat_auth(p_id uuid, p_email text, p_pass text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  insert into auth.users(instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
                         raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
                         confirmation_token, recovery_token, email_change_token_new, email_change)
  values ('00000000-0000-0000-0000-000000000000', p_id, 'authenticated', 'authenticated', lower(p_email),
          case when p_pass is null then '' else crypt(p_pass, gen_salt('bf')) end, now(),
          '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '');
  insert into auth.identities(id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), p_id, p_id::text,
          jsonb_build_object('sub', p_id::text, 'email', lower(p_email), 'email_verified', true),
          'email', now(), now(), now());
end $$;
revoke execute on function _buat_auth(uuid, text, text) from public, anon, authenticated;

create or replace function _saya_demo() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select demo from profil where id = auth.uid()), false);
$$;

-- ---------------------------------------------------------------------
-- Admin membuat orang (guru / wali / admin). Mengembalikan {id, pin}.
-- Wali (atau siapa pun tanpa Gmail) mendapat PIN sementara 6 digit,
-- wajib diganti saat login pertama.
-- ---------------------------------------------------------------------
create or replace function admin_buat_orang(p jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_id uuid := gen_random_uuid();
  v_wa text := p->>'no_wa';
  v_email text := nullif(lower(trim(coalesce(p->>'email', ''))), '');
  v_peran peran_t[] := (select array_agg(x::peran_t) from jsonb_array_elements_text(p->'peran') x);
  v_pin text; r peran_t;
begin
  if not is_staf() then raise exception 'Hanya admin'; end if;
  if v_peran is null or array_length(v_peran, 1) is null then raise exception 'Pilih peran'; end if;
  if ('owner' = any(v_peran) or 'admin' = any(v_peran)) and not punya_peran('owner') then
    raise exception 'Hanya Owner yang bisa menambah admin';
  end if;
  if coalesce(trim(p->>'nama'), '') = '' then raise exception 'Nama wajib diisi'; end if;
  if v_wa is null or v_wa !~ '^62[0-9]{8,13}$' then raise exception 'Nomor WA tidak valid'; end if;
  if exists(select 1 from profil where no_wa = v_wa) then raise exception 'Nomor WA sudah terdaftar'; end if;
  if v_email is not null and exists(select 1 from auth.users where email = v_email) then
    raise exception 'Email sudah terdaftar';
  end if;
  if 'guru' = any(v_peran) and v_email is null then raise exception 'Guru wajib memakai Gmail'; end if;

  if v_email is null then v_pin := lpad((floor(random() * 1000000))::int::text, 6, '0'); end if;
  perform _buat_auth(v_id, coalesce(v_email, v_wa || '@wa.qumahir.id'), v_pin);
  insert into profil(id, nama, no_wa, email, demo, harus_ganti_pin)
  values (v_id, trim(p->>'nama'), v_wa, v_email, _saya_demo(), v_pin is not null);
  foreach r in array v_peran loop
    insert into peran_user values (v_id, r) on conflict do nothing;
  end loop;
  if 'guru' = any(v_peran) then
    insert into guru(id, jk, area, terverifikasi, marhalah)
    values (v_id, coalesce((p->>'jk')::jk_t, 'L'), p->>'area', coalesce((p->>'terverifikasi')::boolean, false), 'mubtadi');
  end if;
  if 'wali' = any(v_peran) then
    insert into wali(id, alamat) values (v_id, p->>'alamat');
  end if;
  perform catat('buat_orang', 'profil', jsonb_build_object('id', v_id, 'nama', p->>'nama', 'peran', v_peran));
  return jsonb_build_object('id', v_id, 'pin', v_pin);
end $$;

-- Wali mengganti PIN sementara: dipanggil setelah supabase.auth.updateUser berhasil.
create or replace function pin_sudah_diganti() returns void
language sql security definer set search_path = public as $$
  update profil set harus_ganti_pin = false where id = auth.uid();
$$;

-- ---------------------------------------------------------------------
-- Admin membuat kelas: anak + guru + program + jadwal rutin → cycle 1 (menunggu bayar).
-- p_jadwal: [{"hari":1,"jam":"16:00"}, ...]  (1 = Senin)
-- ---------------------------------------------------------------------
create or replace function admin_buat_kelas(p_anak uuid, p_guru uuid, p_program text, p_tier tier_t,
                                            p_mode mode_t, p_jadwal jsonb, p_harga int default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare a anak; gj jk_t; v_kelas uuid; j jsonb; umur int;
begin
  if not is_staf() then raise exception 'Hanya admin'; end if;
  select * into a from anak where id = p_anak;
  if a.id is null then raise exception 'Anak tidak ditemukan'; end if;
  select jk into gj from guru where id = p_guru;
  if gj is null then raise exception 'Guru tidak ditemukan'; end if;
  umur := extract(year from age(coalesce(a.tgl_lahir, current_date)));
  if a.jk = 'P' and umur >= 10 and gj = 'L' then
    raise exception 'Murid perempuan usia 10 tahun ke atas hanya diampu ustadzah';
  end if;
  if exists(select 1 from kelas where anak_id = p_anak and program = p_program and status in ('menunggu','aktif','jeda')) then
    raise exception 'Anak ini sudah punya kelas % yang berjalan', p_program;
  end if;
  if jsonb_array_length(coalesce(p_jadwal, '[]')) = 0 then raise exception 'Isi minimal satu jadwal rutin'; end if;

  insert into kelas(anak_id, guru_id, program, tier, mode, status)
  values (p_anak, p_guru, p_program, p_tier, p_mode, 'menunggu') returning id into v_kelas;
  for j in select * from jsonb_array_elements(p_jadwal) loop
    insert into jadwal_rutin(kelas_id, hari, jam) values (v_kelas, (j->>'hari')::int, (j->>'jam')::time);
  end loop;
  insert into cycle(kelas_id, nomor, harga)
  values (v_kelas, 1, coalesce(p_harga, (nilai_atur('harga_cycle_privat_tarif'))::int, 499000));
  perform catat('buat_kelas', 'kelas', jsonb_build_object('id', v_kelas, 'anak', p_anak, 'guru', p_guru));
  return v_kelas;
end $$;

-- Cycle berikutnya (perpanjangan) → menunggu bayar.
create or replace function admin_cycle_baru(p_kelas uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v uuid; n int; h int;
begin
  if not is_staf() then raise exception 'Hanya admin'; end if;
  if exists(select 1 from cycle where kelas_id = p_kelas and status = 'menunggu_bayar') then
    raise exception 'Masih ada cycle yang menunggu pembayaran';
  end if;
  select coalesce(max(nomor), 0) + 1, (array_agg(harga order by nomor desc))[1] into n, h from cycle where kelas_id = p_kelas;
  insert into cycle(kelas_id, nomor, harga) values (p_kelas, n, coalesce(h, 499000)) returning id into v;
  return v;
end $$;

-- Admin menandai cycle lunas (pembayaran di luar aplikasi saat pilot) → jadwal terbentuk.
create or replace function admin_tandai_lunas(p_cycle uuid, p_metode text default 'transfer', p_catatan text default null)
returns void language plpgsql security definer set search_path = public as $$
declare c cycle; v_wali uuid; v_bayar uuid;
begin
  if not is_staf() then raise exception 'Hanya admin'; end if;
  select * into c from cycle where id = p_cycle;
  if c.id is null then raise exception 'Cycle tidak ditemukan'; end if;
  if c.status <> 'menunggu_bayar' then raise exception 'Cycle ini sudah lunas'; end if;
  select a.wali_id into v_wali from kelas k join anak a on a.id = k.anak_id where k.id = c.kelas_id;
  insert into pembayaran(cycle_id, wali_id, jumlah, metode, catatan)
  values (c.id, v_wali, greatest(c.harga, 1), coalesce(p_metode, 'transfer'), p_catatan) returning id into v_bayar;
  perform konfirmasi_bayar(v_bayar, true, p_catatan);
end $$;

-- Pengajuan izin / pindah / online diputus oleh pihak lain (guru ↔ wali) atau admin.
create or replace function putus_pengajuan(p_id uuid, p_setuju boolean) returns void
language plpgsql security definer set search_path = public as $$
declare pj pengajuan_izin; s sesi; dari_wali boolean;
begin
  select * into pj from pengajuan_izin where id = p_id for update;
  if pj.id is null or pj.status <> 'menunggu' then raise exception 'Pengajuan sudah diputus'; end if;
  select * into s from sesi where id = pj.sesi_id for update;
  dari_wali := exists(select 1 from anak a where a.id = s.anak_id and a.wali_id = pj.oleh);
  if not (is_staf()
          or (dari_wali and s.guru_id = auth.uid())
          or (not dari_wali and wali_dari(s.anak_id))) then
    raise exception 'Tidak berwenang memutus pengajuan ini';
  end if;
  update pengajuan_izin set status = case when p_setuju then 'disetujui' else 'ditolak' end where id = p_id;
  if p_setuju then
    if pj.jenis = 'izin' then
      update sesi set status = case when dari_wali then 'izin_wali'::status_sesi_t else 'izin_guru' end where id = s.id;
      if pj.usul_at is not null then
        insert into sesi(cycle_id, kelas_id, guru_id, anak_id, jadwal_at, mode)
        values (s.cycle_id, s.kelas_id, s.guru_id, s.anak_id, pj.usul_at, s.mode);
      end if;
    elsif pj.jenis = 'pindah_jadwal' then
      update sesi set jadwal_at = coalesce(pj.usul_at, s.jadwal_at) where id = s.id;
    elsif pj.jenis = 'online' then
      update sesi set mode = 'online' where id = s.id;
    end if;
  end if;
  perform catat('putus_pengajuan', 'pengajuan_izin', jsonb_build_object('id', p_id, 'setuju', p_setuju));
end $$;

-- =====================================================================
-- DATA CONTOH
-- =====================================================================
-- Bantu: satu sesi contoh (opsional dengan laporan, rating, dan ujroh).
create or replace function _dsesi(p_kelas uuid, p_cycle uuid, p_at timestamptz, p_status status_sesi_t,
                                  p_lapor boolean default false, p_rating int default null, p_ulasan text default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare k kelas; v uuid; kur int; per uuid; tarif int; nv jsonb;
begin
  select * into k from kelas where id = p_kelas;
  insert into sesi(cycle_id, kelas_id, guru_id, anak_id, jadwal_at, mode, status, absen_at, absen_cara)
  values (p_cycle, p_kelas, k.guru_id, k.anak_id, p_at, k.mode, p_status,
          case when p_status = 'hadir' then p_at + interval '3 min' end,
          case when p_status = 'hadir' then 'qr' end)
  returning id into v;
  if p_lapor then
    select id into kur from kurikulum_sesi where program = k.program and tier = k.tier and urutan = k.posisi;
    nv := jsonb_build_object('skala', '1-4', 'kompetensi', jsonb_build_object(
            'Makhraj', 2 + (random() * 2)::int, 'Harakat', 2 + (random() * 2)::int,
            'Mad', 1 + (random() * 3)::int, 'Kelancaran', 2 + (random() * 2)::int), 'durasi_menit', 58);
    update sesi set kurikulum_id = kur, nilai = nv, laporan_at = p_at + interval '62 min',
           catatan_guru = (array['Alhamdulillah lancar, ananda semangat.',
                                 'Makhraj ع dan ح masih tertukar, mohon diulang di rumah.',
                                 'Bacaan sudah lebih tenang. Lanjut materi berikutnya.',
                                 'Ananda sempat mengantuk, tapi tetap selesai dengan baik.'])[1 + (random() * 3)::int],
           rating_wali = p_rating, ulasan_wali = p_ulasan,
           dikonfirmasi_at = case when p_rating is not null then p_at + interval '3 hour' end
     where id = v;
    update kelas set posisi = posisi + 1 where id = p_kelas;
    tarif := 55000 + case when k.mode = 'offline' then 8000 else 0 end;
    insert into ujroh_periode(guru_id, periode)
    values (k.guru_id, date_trunc('month', p_at at time zone 'Asia/Jakarta')::date)
    on conflict (guru_id, periode) do update set guru_id = excluded.guru_id returning id into per;
    insert into ujroh_item(periode_id, sesi_id, jumlah, ket) values (per, v, tarif, 'Sesi hadir');
    update ujroh_periode set total = (select coalesce(sum(jumlah), 0) from ujroh_item where periode_id = per) where id = per;
  end if;
  return v;
end $$;

create or replace function _dcycle(p_kelas uuid, p_nomor int, p_status status_cycle_t, p_mulai date)
returns uuid language plpgsql security definer set search_path = public as $$
declare v uuid; w uuid;
begin
  insert into cycle(kelas_id, nomor, harga, status, mulai, berlaku_sampai)
  values (p_kelas, p_nomor, 499000, p_status, p_mulai, p_mulai + 41) returning id into v;
  if p_status in ('aktif', 'selesai') then
    select a.wali_id into w from kelas k join anak a on a.id = k.anak_id where k.id = p_kelas;
    insert into pembayaran(cycle_id, wali_id, jumlah, metode, status, diperiksa_at, dibuat)
    values (v, w, 499000, 'transfer', 'dikonfirmasi', p_mulai - 1, p_mulai - 1);
  end if;
  return v;
end $$;

create or replace function _dkelas(p_anak uuid, p_guru uuid, p_tier tier_t, p_mode mode_t, p_status status_kelas_t,
                                   p_h1 int, p_h2 int, p_jam time, p_mulai date)
returns uuid language plpgsql security definer set search_path = public as $$
declare v uuid;
begin
  insert into kelas(anak_id, guru_id, program, tier, mode, status, mulai, posisi)
  values (p_anak, p_guru, 'TARIF', p_tier, p_mode, p_status, p_mulai, 1) returning id into v;
  insert into jadwal_rutin(kelas_id, hari, jam) values (v, p_h1, p_jam), (v, p_h2, p_jam);
  return v;
end $$;

-- Orang contoh tetap (ID tetap). PIN/kata sandi semua akun contoh: 123456.
create or replace function _demo_orang() returns void
language plpgsql security definer set search_path = public, extensions as $$
declare o record;
begin
  for o in select * from (values
    ('00000000-0000-4000-a000-000000000001'::uuid, 'Owner Contoh',      '6281000000001', 'owner', null::jk_t, null),
    ('00000000-0000-4000-a000-000000000002'::uuid, 'Admin Contoh',      '6281000000002', 'admin', null, null),
    ('00000000-0000-4000-a000-000000000011'::uuid, 'Ahmad Fauzi',       '6281000000011', 'guru',  'L', 'Laweyan, Solo'),
    ('00000000-0000-4000-a000-000000000012'::uuid, 'Siti Aminah',       '6281000000012', 'guru',  'P', 'Banjarsari, Solo'),
    ('00000000-0000-4000-a000-000000000013'::uuid, 'Hasan Basri',       '6281000000013', 'guru',  'L', 'Serengan, Solo'),
    ('00000000-0000-4000-a000-000000000021'::uuid, 'Bpk. Joko',         '6281000000021', 'wali',  null, 'Jl. Slamet Riyadi 12, Laweyan'),
    ('00000000-0000-4000-a000-000000000022'::uuid, 'Ibu Dewi',          '6281000000022', 'wali',  null, 'Jl. Ir. Juanda 5, Jebres'),
    ('00000000-0000-4000-a000-000000000023'::uuid, 'Ibu Rina',          '6281000000023', 'wali',  null, 'Perum Fajar Indah B3, Colomadu'),
    ('00000000-0000-4000-a000-000000000024'::uuid, 'Bpk. Andi',         '6281000000024', 'wali',  null, 'Klaten Utara'),
    ('00000000-0000-4000-a000-000000000025'::uuid, 'Ibu Wulan',         '6281000000025', 'wali',  null, 'Jl. Dr. Rajiman 40, Banjarsari')
  ) t(id, nama, wa, peran, jk, ket) loop
    if not exists(select 1 from auth.users where id = o.id) then
      -- Wali contoh memakai email teknis WA supaya bisa masuk lewat form nomor WA + PIN.
      perform _buat_auth(o.id, case when o.peran = 'wali' then o.wa || '@wa.qumahir.id'
                                    else 'demo-' || o.peran || '-' || right(o.wa, 2) || '@demo.qumahir.id' end, '123456');
    end if;
    insert into profil(id, nama, no_wa, demo) values (o.id, o.nama, o.wa, true)
      on conflict (id) do update set nama = excluded.nama, demo = true, harus_ganti_pin = false;
    insert into peran_user values (o.id, o.peran::peran_t) on conflict do nothing;
    if o.peran = 'owner' then insert into peran_user values (o.id, 'admin') on conflict do nothing; end if;
    if o.peran = 'guru' then
      insert into guru(id, jk, area, terverifikasi, marhalah) values (o.id, o.jk, o.ket, true, 'mubtadi')
        on conflict (id) do update set rating_avg = 0, rating_n = 0, terverifikasi = true;
    elsif o.peran = 'wali' then
      insert into wali(id, alamat) values (o.id, o.ket) on conflict (id) do update set alamat = excluded.alamat;
    end if;
  end loop;
  update guru set marhalah = 'mutawassith' where id = '00000000-0000-4000-a000-000000000011';
  update guru set marhalah = 'mutqin'      where id = '00000000-0000-4000-a000-000000000012';
end $$;

-- Hapus semua aktivitas milik akun contoh, lalu isi ulang.
create or replace function reset_demo() returns text
language plpgsql security definer set search_path = public, extensions as $$
declare
  G1 uuid := '00000000-0000-4000-a000-000000000011'; G2 uuid := '00000000-0000-4000-a000-000000000012';
  G3 uuid := '00000000-0000-4000-a000-000000000013';
  W1 uuid := '00000000-0000-4000-a000-000000000021'; W2 uuid := '00000000-0000-4000-a000-000000000022';
  W3 uuid := '00000000-0000-4000-a000-000000000023'; W4 uuid := '00000000-0000-4000-a000-000000000024';
  W5 uuid := '00000000-0000-4000-a000-000000000025';
  a1 uuid; a2 uuid; a3 uuid; a4 uuid; a5 uuid; a6 uuid; a7 uuid;
  k uuid; c uuid; s uuid; t0 timestamptz := date_trunc('minute', now()); d date := current_date;
  dm uuid[]; ka uuid[]; ss uuid[];
begin
  if auth.uid() is not null and not (is_staf() and (_saya_demo() or punya_peran('owner'))) then
    raise exception 'Hanya admin/owner yang bisa mengatur ulang data contoh';
  end if;
  select coalesce(array_agg(id), '{}') into dm from profil where demo;
  select coalesce(array_agg(id), '{}') into ka from anak where wali_id = any(dm);
  select coalesce(array_agg(id), '{}') into ss from sesi where guru_id = any(dm) or anak_id = any(ka);
  delete from ujroh_item where sesi_id = any(ss) or periode_id in (select id from ujroh_periode where guru_id = any(dm));
  delete from ujroh_periode where guru_id = any(dm);
  delete from pengajuan_izin where sesi_id = any(ss);
  delete from qr_absen where sesi_id = any(ss);
  delete from sesi where id = any(ss);
  delete from pembayaran where cycle_id in (select c2.id from cycle c2 join kelas k2 on k2.id = c2.kelas_id
                                            where k2.guru_id = any(dm) or k2.anak_id = any(ka));
  delete from cycle where kelas_id in (select id from kelas where guru_id = any(dm) or anak_id = any(ka));
  delete from jadwal_rutin where kelas_id in (select id from kelas where guru_id = any(dm) or anak_id = any(ka));
  delete from asesmen where anak_id = any(ka);
  delete from kelas where guru_id = any(dm) or anak_id = any(ka);
  delete from anak where id = any(ka);
  -- Orang yang ditambahkan admin contoh (bukan orang tetap) ikut dihapus.
  delete from push_langganan where user_id = any(dm) and user_id::text not like '00000000-0000-4000-a000-%';
  delete from undangan where dipakai_oleh = any(dm) and dipakai_oleh::text not like '00000000-0000-4000-a000-%';
  delete from guru where id = any(dm) and id::text not like '00000000-0000-4000-a000-%';
  delete from wali where id = any(dm) and id::text not like '00000000-0000-4000-a000-%';
  delete from peran_user where user_id = any(dm) and user_id::text not like '00000000-0000-4000-a000-%';
  delete from profil where id = any(dm) and id::text not like '00000000-0000-4000-a000-%';
  delete from auth.identities where user_id = any(dm) and user_id::text not like '00000000-0000-4000-a000-%';
  delete from auth.users where id = any(dm) and id::text not like '00000000-0000-4000-a000-%';

  perform _demo_orang();

  insert into anak(wali_id, nama, jk, tgl_lahir, sekolah) values (W1, 'Hafidz', 'L', d - 365 * 8, 'SDIT Nur Hidayah') returning id into a1;
  insert into anak(wali_id, nama, jk, tgl_lahir, sekolah) values (W1, 'Umar', 'L', d - 365 * 5 - 120, 'TK Aisyiyah') returning id into a2;
  insert into anak(wali_id, nama, jk, tgl_lahir, sekolah) values (W2, 'Salma', 'P', d - 365 * 6, 'TK Islam Bakti') returning id into a3;
  insert into anak(wali_id, nama, jk, tgl_lahir, sekolah) values (W3, 'Aisyah', 'P', d - 365 * 7, 'SDN Colomadu 1') returning id into a4;
  insert into anak(wali_id, nama, jk, tgl_lahir, sekolah) values (W4, 'Raihan', 'L', d - 365 * 8 - 60, 'SD Muhammadiyah Klaten') returning id into a5;
  insert into anak(wali_id, nama, jk, tgl_lahir, sekolah) values (W5, 'Khadijah', 'P', d - 365 * 11, 'SMPIT Ar-Raihan') returning id into a6;
  insert into anak(wali_id, nama, jk, tgl_lahir, sekolah) values (W5, 'Nisa', 'P', d - 365 * 8 - 30, 'SDIT Ar-Raihan') returning id into a7;

  -- 1) Hafidz · Ust. Ahmad · offline · cycle 1 selesai, cycle 2 berjalan, ada les 20 menit lagi (uji QR).
  k := _dkelas(a1, G1, 'middle', 'offline', 'aktif', 1, 4, '16:00', d - 30);
  c := _dcycle(k, 1, 'selesai', d - 30);
  perform _dsesi(k, c, t0 - interval '28 day', 'hadir', true, 5);
  perform _dsesi(k, c, t0 - interval '24 day', 'hadir', true, 5);
  perform _dsesi(k, c, t0 - interval '21 day', 'hadir', true, 4, 'Alhamdulillah, ananda senang.');
  perform _dsesi(k, c, t0 - interval '17 day', 'hadir', true, 5);
  c := _dcycle(k, 2, 'aktif', d - 14);
  perform _dsesi(k, c, t0 - interval '10 day', 'hadir', true, 5);
  perform _dsesi(k, c, t0 - interval '3 day', 'hadir', true, 5);
  perform _dsesi(k, c, t0 + interval '20 min', 'terjadwal');
  perform _dsesi(k, c, t0 + interval '4 day', 'terjadwal');

  -- 2) Umar (adik Hafidz) · Ust. Ahmad · sedang berlangsung (sudah absen, laporan belum).
  k := _dkelas(a2, G1, 'fast', 'offline', 'aktif', 2, 5, '17:15', d - 12);
  c := _dcycle(k, 1, 'aktif', d - 12);
  perform _dsesi(k, c, t0 - interval '8 day', 'hadir', true, 5);
  perform _dsesi(k, c, t0 - interval '30 min', 'hadir');
  perform _dsesi(k, c, t0 + interval '3 day', 'terjadwal');
  perform _dsesi(k, c, t0 + interval '7 day', 'terjadwal');

  -- 3) Salma · Ustzh. Siti · menunggu pembayaran (uji "Tandai lunas").
  k := _dkelas(a3, G2, 'slow', 'offline', 'menunggu', 2, 4, '15:30', null);
  c := _dcycle(k, 1, 'menunggu_bayar', d);

  -- 4) Aisyah · Ustzh. Siti · online · ada bintang 3 + izin menunggu.
  k := _dkelas(a4, G2, 'middle', 'online', 'aktif', 3, 6, '19:30', d - 16);
  c := _dcycle(k, 1, 'aktif', d - 16);
  perform _dsesi(k, c, t0 - interval '13 day', 'hadir', true, 5);
  perform _dsesi(k, c, t0 - interval '9 day', 'hadir', true, 4);
  perform _dsesi(k, c, t0 - interval '6 day', 'hadir', true, 3, 'Kelas mulai terlambat 15 menit, sinyal putus-putus.');
  s := _dsesi(k, c, t0 + interval '2 day', 'terjadwal');
  insert into pengajuan_izin(sesi_id, oleh, jenis, usul_at, alasan)
  values (s, W3, 'pindah_jadwal', t0 + interval '3 day', 'Ada acara keluarga, mohon geser sehari.');

  -- 5) Raihan · Ust. Hasan · online · laporan sudah, wali belum konfirmasi.
  k := _dkelas(a5, G3, 'middle', 'online', 'aktif', 1, 3, '18:30', d - 10);
  c := _dcycle(k, 1, 'aktif', d - 10);
  perform _dsesi(k, c, t0 - interval '7 day', 'hadir', true, 5);
  perform _dsesi(k, c, t0 - interval '1 day', 'hadir', true);
  perform _dsesi(k, c, t0 + interval '1 day', 'terjadwal');
  perform _dsesi(k, c, t0 + interval '5 day', 'terjadwal');

  -- 6) Khadijah (11 th) · Ustzh. Siti · offline.
  k := _dkelas(a6, G2, 'fast', 'offline', 'aktif', 2, 6, '16:30', d - 5);
  c := _dcycle(k, 1, 'aktif', d - 5);
  perform _dsesi(k, c, t0 - interval '2 day', 'hadir', true, 5);
  perform _dsesi(k, c, t0 + interval '2 day', 'terjadwal');
  perform _dsesi(k, c, t0 + interval '6 day', 'terjadwal');
  perform _dsesi(k, c, t0 + interval '9 day', 'terjadwal');
  -- 7) Nisa: anak baru, belum punya kelas (uji "Buat kelas").

  -- Rating guru dihitung ulang dari konfirmasi wali; ujroh bulan lalu dianggap sudah ditransfer.
  update guru gg set rating_n = x.n, rating_avg = x.r
    from (select guru_id, count(*)::int n, round(avg(rating_wali), 2) r from sesi
          where rating_wali is not null and guru_id in (G1, G2, G3) group by guru_id) x
   where gg.id = x.guru_id;
  update ujroh_periode set status = 'ditransfer', ditransfer_at = now()
   where guru_id in (G1, G2, G3) and periode < date_trunc('month', now() at time zone 'Asia/Jakarta')::date;
  perform catat('reset_demo', 'demo', null);
  return 'Data contoh siap';
end $$;

revoke execute on function _dsesi(uuid, uuid, timestamptz, status_sesi_t, boolean, int, text),
  _dcycle(uuid, int, status_cycle_t, date), _dkelas(uuid, uuid, tier_t, mode_t, status_kelas_t, int, int, time, date),
  _demo_orang() from public, anon, authenticated;
revoke execute on function admin_buat_orang(jsonb), admin_buat_kelas(uuid, uuid, text, tier_t, mode_t, jsonb, int),
  admin_cycle_baru(uuid), admin_tandai_lunas(uuid, text, text), putus_pengajuan(uuid, boolean),
  pin_sudah_diganti(), reset_demo(), _saya_demo() from public, anon;
grant execute on function admin_buat_orang(jsonb), admin_buat_kelas(uuid, uuid, text, tier_t, mode_t, jsonb, int),
  admin_cycle_baru(uuid), admin_tandai_lunas(uuid, text, text), putus_pengajuan(uuid, boolean),
  pin_sudah_diganti(), reset_demo(), _saya_demo() to authenticated;
