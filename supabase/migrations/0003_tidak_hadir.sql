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
