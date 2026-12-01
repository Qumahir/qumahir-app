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
