// Mengubah data server menjadi bentuk yang dipakai tampilan (GURU, MURID, JADWAL, RPP per kelas).
const TZ = 'Asia/Jakarta';
const tglKey = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: TZ });
const jamKey = (d) => new Date(d).toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
const PROG = { TARIF: 'Ta’rif', TARTIL: 'Tartil', TAHSIN: 'Tahsin', TAHFIDZ: 'Tahfidz' };
const TIER = { fast: 'Fast', middle: 'Middle', slow: 'Slow' };
const MARH = ['mubtadi', 'mutawassith', 'mutqin', 'mahir', 'murabbi'];
const umur = (t) => (t ? Math.floor((Date.now() - new Date(t)) / 31557600000) : '–');

export async function muatData(api, DEMO) {
  const now = new Date();
  const dari = new Date(now); dari.setDate(dari.getDate() - 35);
  const sampai = new Date(now); sampai.setDate(sampai.getDate() + 40);
  const [g, kelas, sesi] = await Promise.all([api.ringkas(), api.kelas(), api.sesi(dari, sampai)]);
  const rpps = await Promise.all(kelas.map((k) => api.rpp(k.kelas_id).catch(() => null)));

  const P = g.jk === 'P';
  const GURU = {
    nama: g.nama, gelar: P ? 'Ustadzah' : 'Ustadz', kota: g.area || '', bintang: Number(g.rating_avg) || 0,
    ulasan: g.rating_n, sesi: g.sesi_total, marhalah: MARH.indexOf(g.marhalah) + 1,
    ujroh: g.ujroh_bulan_ini, ujrohCair: 0, murid: g.murid_aktif,
    poin: DEMO ? 1240 : 0, referal: DEMO ? 3 : 0, bonusRef: DEMO ? 60000 : 0,
    kode: (g.nama.split(' ')[0] || 'QM').toUpperCase().slice(0, 6) + (DEMO ? '25' : ''),
    foto: g.foto_url || (P ? 'assets/ustadzah.webp' : 'assets/ustadz.webp'),
    wajah: g.foto_url || (P ? 'assets/ustadzah.webp' : 'assets/ustadz-face.webp'),
  };

  const RPPK = {};
  const MURID = kelas.map((k, i) => {
    const r = rpps[i], done = k.posisi - 1;
    if (r) RPPK[k.kelas_id] = ['Pembukaan, doa & review sesi lalu', r.materi, 'Tahfidz & murajaah sesuai kartu hafalan', 'Nasehat: ' + r.nasehat];
    return {
      kelas_id: k.kelas_id, n: k.anak_nama, u: umur(k.tgl_lahir), p: PROG[k.program] || k.program,
      c: Math.floor(done / 4) + 1, k: done % 4, start: 0, total: k.total_sesi, ritme: TIER[k.tier],
      mode: k.mode === 'offline' ? 'Offline' : 'Online', jarak: k.mode === 'offline' ? (k.alamat ? k.alamat.split(',')[0] : 'Home visit') : 'Kelas online',
      t: r ? r.materi : 'Asesmen kelulusan', s: r ? `Buku ${PROG[k.program]} ${r.buku} · sesi ${r.buku_sesi}` : 'Lembar asesmen',
      wali: k.wali_nama, pindah: 0, alamat: k.alamat, lat: k.lat, lng: k.lng,
    };
  });

  const JADWAL = sesi.map((s) => {
    let status = 'jadwal', lbl = '';
    if (s.status === 'hadir' && !s.laporan_at) status = 'berjalan';
    else if (s.laporan_at && s.status === 'hadir') status = s.rating_wali ? 'sah' : 'menunggu';
    else if (s.status !== 'terjadwal') {
      status = 'lain';
      lbl = { izin_wali: 'Izin<br>murid', izin_guru: 'Izin<br>guru', noshow_wali: 'Murid<br>tidak hadir', noshow_guru: 'Guru<br>tidak hadir', batal: 'Batal' }[s.status] || s.status;
    }
    return {
      id: s.sesi_id, kelas_id: s.kelas_id, tgl: tglKey(s.jadwal_at), jam: jamKey(s.jadwal_at), murid: s.anak_nama,
      mode: s.mode === 'offline' ? 'Offline' : 'Online', ket: `${PROG[s.program]} · sesi ${s.ke} dari ${s.dari}`,
      status, lbl, start: s.absen_at ? new Date(s.absen_at).getTime() : Date.now(),
    };
  });
  // Tantangan & pengumuman dari admin (gagal dimuat → kosong, tidak mengganggu beranda).
  let KOM = { TANT: [], UMUM: [] };
  if (!DEMO && api.komunitas) {
    try {
      const k = await api.komunitas();
      const sisa = (t) => { const h = Math.ceil((new Date(t.selesai + 'T23:59:59+07:00') - Date.now()) / 864e5); return h > 0 ? h + ' hari lagi' : 'hari terakhir'; };
      KOM.TANT = (k.tantangan || []).map((t) => ({ id: t.id, tipe: t.tipe === 'Bulanan' ? 'Tantangan bulan ini' : 'Tantangan pekan ini', t: t.judul,
        target: t.target, total: t.total, saya: t.saya, sisa: sisa(t), hadiah: t.hadiah || '', ic: t.ukur === 'Ketukan Bagikan' ? 'share' : 'test',
        ukur: t.ukur, bisaBagikan: t.ukur === 'Ketukan Bagikan' }));
      KOM.UMUM = (k.pengumuman || []).map((u) => ({ id: u.id, jenis: u.jenis === 'Doa' ? 'Doa' : 'Ucapan', t: u.isi, dari: 'Admin Qumahir', n: u.n, saya: u.saya }));
    } catch { /* abaikan */ }
  }
  return { GURU, MURID, JADWAL, RPPK, KOM };
}
