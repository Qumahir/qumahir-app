// Data Admin: membaca tabel (RLS staf) lalu mengubahnya ke bentuk yang dipakai tampilan pratinjau Admin.
import { sb } from '../data/api.js';

const TZ = 'Asia/Jakarta';
const PROG = { TARIF: 'Ta’rif', TARTIL: 'Tartil', TAHSIN: 'Tahsin', TAHFIDZ: 'Tahfidz' };
const TIER = { fast: 'Fast', middle: 'Middle', slow: 'Slow' };
const MARH = { mubtadi: 'Mubtadi', mutawassith: 'Mutawassith', mutqin: 'Mutqin', mahir: 'Mahir', murabbi: 'Murabbi' };
const HARI = ['', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Ahad'];
const tgl = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: TZ });
const jam = (d) => new Date(d).toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
const tglPendek = (d) => new Date(d).toLocaleString('id-ID', { timeZone: TZ, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const umur = (t) => (t ? Math.floor((Date.now() - new Date(t)) / 31557600000) : 0);
const bulanKey = (d) => tgl(d).slice(0, 7);

const cek = ({ data, error }) => { if (error) throw new Error(error.message); return data; };

export async function muatAdmin() {
  const hariIni = tgl(new Date());
  const awalBulan = hariIni.slice(0, 7) + '-01';
  const q = (t, sel) => sb.from(t).select(sel);
  const [guru, anak, kelas, cycle, bayar, sesi, ajuan, ujroh, keberatan, kom, promo] = await Promise.all([
    q('guru', 'id,jk,marhalah,rating_avg,rating_n,area,terverifikasi,profil(nama,no_wa,foto_url,aktif)').then(cek),
    q('anak', 'id,nama,jk,tgl_lahir,wali_id,aktif,dibuat,wali:wali_id(alamat,profil(nama,no_wa))').then(cek),
    q('kelas', 'id,anak_id,guru_id,program,tier,mode,status,posisi,dibuat,jadwal_rutin(hari,jam,aktif)').then(cek),
    q('cycle', 'id,kelas_id,nomor,harga,status,mulai,dibuat').then(cek),
    q('pembayaran', 'id,cycle_id,wali_id,jumlah,metode,status,dibuat,diperiksa_at').then(cek),
    q('sesi', 'id,guru_id,anak_id,kelas_id,cycle_id,jadwal_at,mode,status,absen_at,absen_cara,laporan_at,rating_wali,ulasan_wali,dikonfirmasi_at')
      .gte('jadwal_at', new Date(Date.now() - 62 * 864e5).toISOString()).then(cek),
    q('pengajuan_izin', 'id,sesi_id,oleh,jenis,usul_at,alasan,status,dibuat').eq('status', 'menunggu').then(cek),
    q('ujroh_periode', 'id,guru_id,periode,total,status').eq('periode', awalBulan).then(cek),
    q('keberatan', 'id,sesi_id,oleh,alasan,catatan,status,dibuat').eq('status', 'terbuka').then(cek),
    sb.rpc('komunitas').then(cek).catch(() => ({})),
    q('promo', 'id,judul,ket,aktif,klik,urut,dibuat').order('urut').order('dibuat').then(cek).catch(() => []),
  ]);
  const hariLagi = (d) => { const h = Math.ceil((new Date(d + 'T23:59:59+07:00') - Date.now()) / 864e5); return h > 0 ? h + ' hari' : 'berakhir'; };
  const kapan = (d) => { const j = Math.floor((Date.now() - new Date(d)) / 36e5); return j < 1 ? 'Baru saja' : j < 24 ? j + ' jam lalu' : Math.floor(j / 24) + ' hari lalu'; };
  const TANT = (kom.tantangan || []).map((t) => ({ id: t.id, t: t.judul, tipe: t.tipe, target: t.target, total: t.total, ukur: t.ukur, hadiah: t.hadiah || '—', sisa: hariLagi(t.selesai), on: t.aktif }));
  const UMUM = (kom.pengumuman || []).map((u) => ({ id: u.id, jenis: u.jenis === 'Doa' ? 'Doa' : 'Ucapan', t: u.isi, n: u.n, w: kapan(u.dibuat) }));
  const PROMO = promo.map((p) => ({ id: p.id, t: p.judul, s: p.ket || '', on: p.aktif, klik: p.klik, daftar: 0 }));

  const anakById = Object.fromEntries(anak.map((a) => [a.id, a]));
  const kelasById = Object.fromEntries(kelas.map((k) => [k.id, k]));
  const sesiById = Object.fromEntries(sesi.map((s) => [s.id, s]));
  const waliNama = (a) => a?.wali?.profil?.nama || 'Wali';
  const bulanIni = bulanKey(new Date());

  // ---------- GURU ----------
  const GURU = guru.map((x) => {
    const P = x.jk === 'P';
    const ss = sesi.filter((s) => s.guru_id === x.id);
    const bln = ss.filter((s) => s.laporan_at && bulanKey(s.jadwal_at) === bulanIni);
    return {
      id: x.id, n: x.profil?.nama || '—', g: P ? 'Ustadzah' : 'Ustadz', jk: x.jk, m: MARH[x.marhalah] || x.marhalah,
      b: Number(x.rating_avg) || 0, sesi: ss.filter((s) => s.laporan_at).length,
      murid: kelas.filter((k) => k.guru_id === x.id && k.status === 'aktif').length,
      sop: 100, noshow: 0, mendadak: ss.filter((s) => s.status === 'izin_guru').length,
      st: x.profil?.aktif === false ? 'Nonaktif' : x.terverifikasi ? 'Aktif' : 'Verifikasi',
      foto: x.profil?.foto_url || (P ? 'assets/ustadzah.webp' : 'assets/ustadz.webp'),
      bln: bln.length, tr: bln.filter((s) => s.mode === 'offline').length, bonus: 0, cek: [1, 0, 0, 0, 0], area: x.area,
    };
  });
  const guruAktif = GURU.filter((x) => x.st === 'Aktif');

  // ---------- DAFTAR (anak & kelasnya) ----------
  const DAFTAR = [];
  anak.filter((a) => a.aktif !== false).forEach((a) => {
    const ks = kelas.filter((k) => k.anak_id === a.id && ['menunggu', 'aktif', 'jeda'].includes(k.status));
    const base = {
      anak: a.nama, u: umur(a.tgl_lahir), jk: a.jk, wali: waliNama(a), wa: a.wali?.profil?.no_wa || '',
      area: (a.wali?.alamat || '—').split(',').slice(-1)[0].trim(), anak_id: a.id, dibuat: a.dibuat,
    };
    if (!ks.length) {
      const hanyaUstadzah = a.jk === 'P' && umur(a.tgl_lahir) >= 10;
      const rek = guruAktif.filter((x) => !hanyaUstadzah || x.jk === 'P').sort((p, q2) => p.murid - q2.murid).map((x) => x.id);
      DAFTAR.push({ ...base, id: 'A:' + a.id, prog: 'Belum asesmen', ritme: '—', mode: '—', st: 'Belum ada kelas', guru: null, sisa: 0, rek,
        catatan: hanyaUstadzah ? 'Usia ≥10 th · hanya ustadzah' : '' });
      return;
    }
    ks.forEach((k) => {
      const cs = cycle.filter((c) => c.kelas_id === k.id).sort((p, q2) => q2.nomor - p.nomor);
      const c = cs[0];
      DAFTAR.push({
        ...base, id: 'K:' + k.id, kelas: k.id, prog: PROG[k.program] || k.program, ritme: TIER[k.tier], mode: k.mode === 'offline' ? 'Offline' : 'Online',
        st: k.status === 'menunggu' ? 'Diterima · menunggu bayar' : 'Aktif', guru: k.guru_id, sisa: 0, rek: [k.guru_id],
        jadwal: (k.jadwal_rutin || []).filter((j) => j.aktif !== false).map((j) => HARI[j.hari] + ' ' + String(j.jam).slice(0, 5)).join(' · '),
        cycle: c ? `Cycle ${c.nomor} · ${c.status === 'menunggu_bayar' ? 'menunggu bayar' : c.status}` : '—',
      });
    });
  });
  DAFTAR.sort((p, q2) => (p.st === 'Belum ada kelas' ? 0 : p.st === 'Aktif' ? 2 : 1) - (q2.st === 'Belum ada kelas' ? 0 : q2.st === 'Aktif' ? 2 : 1));

  // ---------- BAYAR ----------
  const BAYAR = [];
  cycle.filter((c) => c.status === 'menunggu_bayar').forEach((c) => {
    const k = kelasById[c.kelas_id]; const a = anakById[k?.anak_id];
    BAYAR.push({ id: c.id, tgl: tglPendek(c.dibuat), wali: waliNama(a), item: `Cycle ${c.nomor} · ${a?.nama || ''}`, met: 'Transfer / tunai', n: c.harga,
      st: 'Perlu cek', bukti: 'Pilot: pembayaran di luar aplikasi. Cek mutasi rekening / kuitansi, lalu tandai lunas.' });
  });
  bayar.slice().sort((p, q2) => new Date(q2.dibuat) - new Date(p.dibuat)).forEach((b) => {
    const c = cycle.find((x) => x.id === b.cycle_id); const k = kelasById[c?.kelas_id]; const a = anakById[k?.anak_id];
    BAYAR.push({ id: b.id, tgl: tglPendek(b.diperiksa_at || b.dibuat), wali: waliNama(a), item: `Cycle ${c?.nomor || ''} · ${a?.nama || ''}`,
      met: b.metode === 'transfer' ? 'Transfer' : b.metode, n: b.jumlah, st: b.status === 'dikonfirmasi' ? 'Lunas' : b.status === 'ditolak' ? 'Ditolak' : 'Perlu cek' });
  });

  // ---------- SESI hari ini ----------
  const SESI = sesi.filter((s) => tgl(s.jadwal_at) === hariIni).sort((p, q2) => new Date(p.jadwal_at) - new Date(q2.jadwal_at)).map((s) => {
    let st = 'Terjadwal';
    if (s.status === 'hadir') st = s.laporan_at ? 'Selesai' : 'Berjalan';
    else if (s.status.startsWith('izin')) st = 'Izin';
    else if (s.status.startsWith('noshow')) st = 'Tidak hadir';
    else if (s.status === 'batal') st = 'Batal';
    return { id: s.id, jam: jam(s.jadwal_at), guru: s.guru_id, murid: anakById[s.anak_id]?.nama || '—', mode: s.mode === 'offline' ? 'Offline' : 'Online',
      st, via: s.absen_cara === 'qr' ? 'QR' : s.absen_cara ? 'manual' : '', mulai: s.absen_at ? jam(s.absen_at) : '' };
  });

  // ---------- KASUS: ajuan menunggu + bintang ≤3 (14 hari) ----------
  const KASUS = [];
  const JENIS = { izin: 'Izin', pindah_jadwal: 'Pindah jadwal', online: 'Pindah ke online' };
  ajuan.forEach((p) => {
    const s = sesiById[p.sesi_id]; const a = anakById[s?.anak_id];
    const dariWali = a && a.wali_id === p.oleh;
    const umurJam = Math.floor((Date.now() - new Date(p.dibuat)) / 36e5);
    KASUS.push({ id: 'P' + p.id, pj: p.id, jenis: 'Ajuan ' + (JENIS[p.jenis] || p.jenis).toLowerCase(),
      dari: dariWali ? `${waliNama(a)} (wali ${a.nama})` : (GURU.find((x) => x.id === p.oleh)?.n || 'Guru'),
      guru: s?.guru_id, sesi: s ? tglPendek(s.jadwal_at) : '—', isi: p.alasan,
      bukti: [s ? 'Jadwal semula: ' + tglPendek(s.jadwal_at) : '', p.usul_at ? 'Usulan: ' + tglPendek(p.usul_at) : '', 'Menunggu persetujuan ' + (dariWali ? 'guru' : 'wali')].filter(Boolean),
      sisa: Math.max(0, 24 - umurJam), st: 'Terbuka', ujroh: 0 });
  });
  keberatan.forEach((kb) => {
    const s = sesiById[kb.sesi_id]; const a = anakById[s?.anak_id];
    const umurJam = Math.floor((Date.now() - new Date(kb.dibuat)) / 36e5);
    KASUS.push({ id: 'B' + kb.id, kb: kb.id, jenis: 'Keberatan wali', dari: `${waliNama(a)} (wali ${a?.nama || ''})`, guru: s?.guru_id,
      sesi: s ? tglPendek(s.jadwal_at) : '—', isi: kb.alasan + (kb.catatan ? ' — ' + kb.catatan : ''),
      bukti: s ? [s.absen_at ? 'Absen ' + jam(s.absen_at) + (s.absen_cara === 'qr' ? ' (QR)' : '') : 'Tanpa absen', s.laporan_at ? 'Laporan diisi ' + jam(s.laporan_at) : 'Laporan belum ada'] : [],
      sisa: Math.max(0, 24 - umurJam), st: 'Terbuka', ujroh: s?.mode === 'offline' ? 63000 : 55000 });
  });
  sesi.filter((s) => s.rating_wali && s.rating_wali <= 3 && Date.now() - new Date(s.jadwal_at) < 14 * 864e5).forEach((s) => {
    const a = anakById[s.anak_id];
    KASUS.push({ id: 'R' + s.id, jenis: 'Bintang ' + s.rating_wali + ' dari wali', dari: `${waliNama(a)} (wali ${a?.nama || ''})`, guru: s.guru_id,
      sesi: tglPendek(s.jadwal_at), isi: s.ulasan_wali || 'Tanpa ulasan',
      bukti: [s.absen_at ? 'Absen ' + jam(s.absen_at) + (s.absen_cara === 'qr' ? ' (QR)' : '') : 'Tanpa absen', s.laporan_at ? 'Laporan diisi ' + jam(s.laporan_at) : 'Laporan belum ada'],
      sisa: 0, st: 'Perlu tindak lanjut', ujroh: 0 });
  });

  // ---------- UJROH bulan ini ----------
  const URUT = ['draft', 'diajukan', 'disetujui', 'ditransfer'];
  const step = ujroh.length ? Math.min(...ujroh.map((u) => URUT.indexOf(u.status))) : 0;
  const UJROH = { periode: new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric', timeZone: TZ }), step, ids: ujroh.map((u) => ({ id: u.id, st: u.status })) };

  // ---------- Statistik beranda ----------
  const seminggu = sesi.filter((s) => Date.now() - new Date(s.jadwal_at) < 7 * 864e5 && new Date(s.jadwal_at) <= new Date());
  const lunasBulan = bayar.filter((b) => b.status === 'dikonfirmasi' && bulanKey(b.diperiksa_at || b.dibuat) === bulanIni);
  const rating = GURU.filter((x) => x.b > 0);
  const stat = {
    murid: new Set(kelas.filter((k) => k.status === 'aktif').map((k) => k.anak_id)).size,
    muridBaru: kelas.filter((k) => bulanKey(k.dibuat) === bulanIni).length,
    bulan: new Date().toLocaleDateString('id-ID', { month: 'long', timeZone: TZ }),
    omzet: lunasBulan.reduce((t, b) => t + b.jumlah, 0), lunas: lunasBulan.length,
    hariIni: bayar.filter((b) => b.status === 'dikonfirmasi' && tgl(b.diperiksa_at || b.dibuat) === hariIni).reduce((t, b) => t + b.jumlah, 0),
    pekanSesi: seminggu.length, pekanTuntas: seminggu.filter((s) => s.laporan_at).length,
    pekanNoshow: seminggu.filter((s) => s.status.startsWith('noshow')).length, pekanIzin: seminggu.filter((s) => s.status.startsWith('izin')).length,
    bintang: rating.length ? (rating.reduce((t, x) => t + x.b, 0) / rating.length).toFixed(2).replace('.', ',') : '—',
    belumKonfirm: sesi.filter((s) => s.laporan_at && !s.rating_wali).length,
  };
  return { data: { GURU, DAFTAR, BAYAR, SESI, KASUS, UJROH, TANT, UMUM, PROMO }, stat, anak, guru: GURU, ujrohIds: UJROH.ids };
}
