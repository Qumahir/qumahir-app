// Data Wali: anak, kelas, sesi, laporan, ajuan & pembayaran milik wali yang login (dibatasi RLS).
import { sb } from '../data/api.js';

const TZ = 'Asia/Jakarta';
const PROG = { TARIF: 'Ta’rif', TARTIL: 'Tartil', TAHSIN: 'Tahsin', TAHFIDZ: 'Tahfidz' };
const TIER = { fast: 'Fast', middle: 'Middle', slow: 'Slow' };
const MARH = { mubtadi: 'Mubtadi', mutawassith: 'Mutawassith', mutqin: 'Mutqin', mahir: 'Mahir', murabbi: 'Murabbi' };
const JENIS = { izin: 'Izin', pindah_jadwal: 'Pindah jadwal', online: 'Pindah ke online' };
const iso = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: TZ });
const jam = (d) => new Date(d).toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
const tglPendek = (d) => new Date(d).toLocaleDateString('id-ID', { timeZone: TZ, day: 'numeric', month: 'short' });
const umur = (t) => (t ? Math.floor((Date.now() - new Date(t)) / 31557600000) : 0);
const cek = ({ data, error }) => { if (error) throw new Error(error.message); return data; };

export async function muatWali(uid) {
  const [profil, wali, anak, kelas, cycle, sesi, ajuan, bayar, guru, promo] = await Promise.all([
    sb.from('profil').select('nama,harus_ganti_pin').eq('id', uid).single().then(cek),
    sb.from('wali').select('alamat').eq('id', uid).maybeSingle().then(cek),
    sb.from('anak').select('id,nama,jk,tgl_lahir,sekolah').eq('wali_id', uid).eq('aktif', true).order('dibuat').then(cek),
    sb.from('kelas').select('id,anak_id,guru_id,program,tier,mode,status,posisi').in('status', ['menunggu', 'aktif', 'jeda']).then(cek),
    sb.from('cycle').select('id,kelas_id,nomor,harga,status,jumlah_sesi').then(cek),
    sb.from('sesi').select('id,kelas_id,cycle_id,guru_id,anak_id,jadwal_at,mode,status,absen_at,laporan_at,nilai,catatan_guru,rating_wali,dikonfirmasi_at,kurikulum_id,kurikulum:kurikulum_id(materi)')
      .gte('jadwal_at', new Date(Date.now() - 45 * 864e5).toISOString()).order('jadwal_at').then(cek),
    sb.from('pengajuan_izin').select('id,sesi_id,oleh,jenis,usul_at,alasan,status').eq('status', 'menunggu').then(cek),
    sb.from('pembayaran').select('id,cycle_id,jumlah,status,dibuat,diperiksa_at').order('dibuat', { ascending: false }).then(cek),
    sb.from('kartu_guru').select('id,nama,foto_url,jk,marhalah,rating_avg,rating_n').then(cek),
    sb.from('promo').select('id,judul,ket').eq('aktif', true).order('urut').order('dibuat').then(cek).catch(() => []),
  ]);
  const PROMO = promo.map((p, i) => ({ id: p.id, t: p.judul, s: p.ket || '', c: 'abc'[i % 3], ic: ['heart', 'murid', 'alif'][i % 3] }));

  const guruById = Object.fromEntries(guru.map((g) => [g.id, g]));
  const anakById = Object.fromEntries(anak.map((a) => [a.id, a]));
  const kelasById = Object.fromEntries(kelas.map((k) => [k.id, k]));
  const namaGuru = (id) => guruById[id]?.nama || 'Guru Qumahir';

  const GURU = {};
  guru.forEach((g) => {
    const P = g.jk === 'P';
    GURU[g.nama] = { gelar: P ? 'Ustadzah' : 'Ustadz', bintang: Number(g.rating_avg) || 0, sesi: g.rating_n || 0,
      marhalah: MARH[g.marhalah] || g.marhalah, foto: g.foto_url || (P ? 'assets/ustadzah.webp' : 'assets/ustadz.webp') };
  });

  // Urutan sesi dalam cycle → "sesi 2 dari 4".
  const ke = {};
  const perCycle = {};
  sesi.forEach((s) => { (perCycle[s.cycle_id] ||= []).push(s); });
  Object.values(perCycle).forEach((l) => l.sort((a, b) => new Date(a.jadwal_at) - new Date(b.jadwal_at)).forEach((s, i) => { ke[s.id] = i + 1; }));
  const cycleById = Object.fromEntries(cycle.map((c) => [c.id, c]));
  const ket = (s) => { const k = kelasById[s.kelas_id]; const c = cycleById[s.cycle_id];
    return `${PROG[k?.program] || 'Ta’rif'} · sesi ${ke[s.id] || 1} dari ${c?.jumlah_sesi || 4}${c ? ' · cycle ' + c.nomor : ''}`; };

  // Anak + kelas utama (aktif dulu).
  const ANAK = [];
  anak.forEach((a) => {
    const k = kelas.filter((x) => x.anak_id === a.id).sort((p, q) => (p.status === 'aktif' ? -1 : 1) - (q.status === 'aktif' ? -1 : 1))[0];
    const done = k ? k.posisi - 1 : 0;
    const tagihan = k ? cycle.filter((c) => c.kelas_id === k.id && c.status === 'menunggu_bayar').sort((p, q) => q.nomor - p.nomor)[0] : null;
    ANAK.push({
      id: a.id, n: a.nama, u: umur(a.tgl_lahir), jk: a.jk, p: PROG[k?.program] || 'Ta’rif', c: Math.floor(done / 4) + 1, k: done % 4, start: 0,
      ritme: TIER[k?.tier] || '—', mode: k?.mode === 'online' ? 'Online' : 'Offline', guru: k ? namaGuru(k.guru_id) : 'Belum ada guru',
      target: 'A', pindah: 0, sekolah: null, kelas: k?.id || null, statusKelas: k?.status || 'belum',
      tagihan: tagihan ? { id: tagihan.id, nomor: tagihan.nomor, harga: tagihan.harga } : null,
    });
    if (k && !GURU[namaGuru(k.guru_id)]) GURU[namaGuru(k.guru_id)] = { gelar: 'Ustadz', bintang: 0, sesi: 0, marhalah: '', foto: 'assets/ustadz.webp' };
  });

  const hariIni = iso(new Date());
  const nilaiDari = (s) => {
    const kp = s.nilai?.kompetensi || {};
    return { Makhraj: +kp.Makhraj || 0, Harakat: +kp.Harakat || 0, Mad: +kp.Mad || 0, Kelancaran: +kp.Kelancaran || 0 };
  };
  const anakNama = (s) => anakById[s.anak_id]?.nama || '';

  // Laporan yang menunggu konfirmasi (paling baru).
  const belum = sesi.filter((s) => s.laporan_at && !s.rating_wali && !s.dikonfirmasi_at && s.status === 'hadir').sort((p, q) => new Date(q.laporan_at) - new Date(p.laporan_at));
  const P0 = belum[0];
  const PENDING = P0 ? {
    id: P0.id, anak: anakNama(P0), guru: namaGuru(P0.guru_id), tgl: iso(P0.jadwal_at), jam: jam(P0.jadwal_at), ket: ket(P0),
    nilai: nilaiDari(P0), materi: [P0.kurikulum?.materi].filter(Boolean), catatan: P0.catatan_guru || 'Laporan sesi sudah diisi guru.', vn: '',
  } : null;

  const RIWAYAT = sesi.filter((s) => s.laporan_at && s.rating_wali).sort((p, q) => new Date(q.jadwal_at) - new Date(p.jadwal_at)).map((s) => ({
    anak: anakNama(s), tgl: iso(s.jadwal_at), ket: ket(s) + (s.kurikulum?.materi ? ' · ' + s.kurikulum.materi : ''), nilai: nilaiDari(s),
    catatan: s.catatan_guru || '', bintang: s.rating_wali,
  }));

  const LIVE_S = sesi.find((s) => s.status === 'hadir' && !s.laporan_at && iso(s.jadwal_at) === hariIni);
  const LIVE = LIVE_S ? { id: LIVE_S.id, anak: anakNama(LIVE_S), jam: jam(LIVE_S.absen_at || LIVE_S.jadwal_at), start: new Date(LIVE_S.absen_at || LIVE_S.jadwal_at).getTime(),
    via: 'absen QR', ket: ket(LIVE_S) } : null;

  const ajuanSesi = {};
  ajuan.forEach((p) => { ajuanSesi[p.sesi_id] = p; });
  const JADWAL = sesi.filter((s) => iso(s.jadwal_at) >= hariIni && ['terjadwal', 'hadir'].includes(s.status)).map((s) => {
    const tgl = iso(s.jadwal_at); let status = 'jadwal';
    if (s.status === 'hadir') status = s.laporan_at ? 'selesai' : 'live';
    else if (tgl === hariIni) status = 'hariini';
    const p = ajuanSesi[s.id]; let aj;
    if (p && status !== 'live' && status !== 'selesai') {
      const dariWali = p.oleh === uid;
      status = dariWali ? 'ajuanWali' : 'ajuanGuru';
      const g = GURU[namaGuru(s.guru_id)];
      aj = { pj: p.id, jenis: JENIS[p.jenis] || p.jenis, alasan: p.alasan, dari: dariWali ? 'Anda' : `${g?.gelar || 'Ustadz'} ${namaGuru(s.guru_id)}`,
        usul: p.usul_at ? tglPendek(p.usul_at) + ' ' + jam(p.usul_at) : '' };
    }
    return { id: s.id, tgl, jam: jam(s.jadwal_at), anak: anakNama(s), mode: s.mode === 'online' ? 'Online' : 'Offline', ket: ket(s), status, ajuan: aj };
  });

  const BAYAR = [];
  cycle.filter((c) => c.status === 'menunggu_bayar').forEach((c) => {
    const k = kelasById[c.kelas_id]; if (!k) return;
    BAYAR.push({ tgl: 'Tagihan', ket: `Cycle ${c.nomor} · ${anakById[k.anak_id]?.nama || ''}`, n: c.harga, st: 'Menunggu bayar' });
  });
  bayar.forEach((b) => {
    const c = cycleById[b.cycle_id]; const k = kelasById[c?.kelas_id];
    BAYAR.push({ tgl: tglPendek(b.diperiksa_at || b.dibuat), ket: `Cycle ${c?.nomor || ''} · ${anakById[k?.anak_id]?.nama || ''}`, n: b.jumlah,
      st: b.status === 'dikonfirmasi' ? 'Lunas' : b.status === 'ditolak' ? 'Ditolak' : 'Diperiksa' });
  });

  const nama = profil.nama || 'Wali';
  const panggil = nama.replace(/^(Bpk\.?|Bapak|Ibu|Bu)\s+/i, '');
  const WALI = {
    nama, panggil, sapa: /^(Ibu|Bu)\b/i.test(nama) ? 'Ibu' : 'Bapak', inisial: (panggil[0] || 'W').toUpperCase(),
    alamat: wali?.alamat || '—', pendamping: ['HP lain dengan akun yang sama'], voucher: [],
  };
  return { data: { WALI, GURU, ANAK, PENDING, RIWAYAT, JADWAL, BAYAR, LIVE, PROMO }, harusGanti: !!profil.harus_ganti_pin };
}
