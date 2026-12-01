// MODE DEMO: data contoh di memori, perilakunya meniru fungsi server (supabase/migrations).
import { KURIKULUM, NASEHAT } from './kurikulum.js';

const TARIF = { ujroh: 55000, transport: 8000 };
const tunda = (ms = 250) => new Promise((r) => setTimeout(r, ms));
let masuk = sessionStorageGet();

function sessionStorageGet() { try { return sessionStorage.getItem('qm-demo') === '1'; } catch { return false; } }
function sessionStorageSet(v) { try { v ? sessionStorage.setItem('qm-demo', '1') : sessionStorage.removeItem('qm-demo'); } catch {} }

const GURU = { nama: 'Ahmad Fauzi', foto_url: null, jk: 'L', marhalah: 'mutawassith', rating_avg: 4.9, rating_n: 86, area: 'Laweyan, Surakarta' };

const KELAS = [
  { kelas_id: 'k1', anak_nama: 'Aisyah', anak_jk: 'P', tgl_lahir: '2020-03-02', program: 'TARIF', tier: 'middle', mode: 'offline', posisi: 9,  status: 'aktif', wali_nama: 'Ibu Rina',   alamat: 'Jl. Dr. Rajiman No. 21, Laweyan', lat: -7.5695, lng: 110.8030 },
  { kelas_id: 'k2', anak_nama: 'Hafidz', anak_jk: 'L', tgl_lahir: '2019-01-15', program: 'TARIF', tier: 'fast',   mode: 'offline', posisi: 12, status: 'aktif', wali_nama: 'Bpk. Joko',  alamat: 'Perum Griya Sondakan B-4',       lat: -7.5701, lng: 110.8005 },
  { kelas_id: 'k3', anak_nama: 'Zahra',  anak_jk: 'P', tgl_lahir: '2019-07-20', program: 'TARIF', tier: 'slow',   mode: 'offline', posisi: 4,  status: 'aktif', wali_nama: 'Ibu Sari',   alamat: 'Jl. Agus Salim 7, Sondakan',      lat: -7.5688, lng: 110.8051 },
  { kelas_id: 'k4', anak_nama: 'Umar',   anak_jk: 'L', tgl_lahir: '2018-11-03', program: 'TARIF', tier: 'middle', mode: 'online',  posisi: 20, status: 'aktif', wali_nama: 'Bpk. Hasan', alamat: null, lat: null, lng: null },
].map((k) => ({ ...k, total_sesi: KURIKULUM[k.tier].length }));

// Jadwal contoh: tiap kelas 2x sepekan, dibuat relatif terhadap hari ini.
const POLA = { k1: [[1, '15:30'], [4, '15:30']], k2: [[1, '16:45'], [3, '16:45']], k3: [[2, '15:30'], [5, '15:30']], k4: [[2, '19:45'], [4, '19:45']] };
const SESI = [];
(function bangunSesi() {
  const now = new Date();
  const senin = new Date(now); senin.setHours(0, 0, 0, 0);
  senin.setDate(senin.getDate() - ((senin.getDay() + 6) % 7) - 7);
  for (let w = 0; w < 4; w++) {
    for (const k of KELAS) {
      POLA[k.kelas_id].forEach(([hari, jam], idx) => {
        const d = new Date(senin); d.setDate(d.getDate() + w * 7 + hari - 1);
        const [h, m] = jam.split(':'); d.setHours(+h, +m, 0, 0);
        const lalu = d < now && (now - d) > 3 * 3600e3;
        SESI.push({ sesi_id: `${k.kelas_id}-${w}-${idx}`, kelas_id: k.kelas_id, jadwal_at: d.toISOString(), mode: k.mode,
          status: lalu ? 'hadir' : 'terjadwal', anak_nama: k.anak_nama, program: k.program, tier: k.tier,
          cycle_nomor: Math.ceil(k.posisi / 4), ke: (w % 2) * 2 + idx + 1, dari: 4,
          laporan_at: lalu ? d.toISOString() : null, rating_wali: lalu ? 5 : null });
      });
    }
  }
  // Sesi hari ini yang terdekat: dibuat "sedang berlangsung" agar alur absen bisa dicoba.
  const hariIni = SESI.filter((s) => new Date(s.jadwal_at).toDateString() === now.toDateString());
  if (!hariIni.length) {
    const k = KELAS[0]; const d = new Date(now.getTime() + 20 * 60e3);
    SESI.push({ sesi_id: 'k1-demo', kelas_id: k.kelas_id, jadwal_at: d.toISOString(), mode: k.mode, status: 'terjadwal',
      anak_nama: k.anak_nama, program: k.program, tier: k.tier, cycle_nomor: 3, ke: 2, dari: 4, laporan_at: null, rating_wali: null });
  } else hariIni.forEach((s) => { s.status = 'terjadwal'; s.laporan_at = null; s.rating_wali = null; });
})();

const UJROH = [];
function catatUjroh(s) {
  const per = s.jadwal_at.slice(0, 7) + '-01';
  let p = UJROH.find((u) => u.periode === per);
  if (!p) { p = { id: per, periode: per, total: 0, status: 'draft', items: [] }; UJROH.push(p); }
  const jml = TARIF.ujroh + (s.mode === 'offline' ? TARIF.transport : 0);
  p.items.unshift({ id: s.sesi_id, jumlah: jml, ket: 'Sesi hadir', dibuat: s.laporan_at, sesi: { jadwal_at: s.jadwal_at, anak: { nama: s.anak_nama } } });
  p.total += jml;
}
SESI.filter((s) => s.laporan_at).forEach(catatUjroh);
const bulanLalu = UJROH.find((u) => u.periode < new Date().toISOString().slice(0, 7));
if (bulanLalu) bulanLalu.status = 'disetujui';

export async function login(wa, pin) {
  await tunda(400);
  if (String(pin).length !== 6) throw new Error('PIN harus 6 digit');
  masuk = true; sessionStorageSet(true);
}
export async function loginGoogle() { await tunda(400); masuk = true; sessionStorageSet(true); }
export async function peranSaya() { return ['guru', 'wali']; }
export async function logout() { masuk = false; sessionStorageSet(false); }
export async function sudahLogin() { return masuk; }

export async function ringkas() {
  await tunda();
  const bln = new Date().toISOString().slice(0, 7);
  const sesiBln = SESI.filter((s) => s.laporan_at && s.jadwal_at.startsWith(bln)).length;
  const u = UJROH.find((x) => x.periode.startsWith(bln));
  return { ...GURU, murid_aktif: KELAS.length, sesi_bulan_ini: sesiBln, ujroh_bulan_ini: u ? u.total : 0, sesi_total: 128 + sesiBln };
}
export async function kelas() { await tunda(); return KELAS.map((k) => ({ ...k })); }
export async function sesi(dari, sampai) {
  await tunda();
  return SESI.filter((s) => new Date(s.jadwal_at) >= dari && new Date(s.jadwal_at) < sampai)
    .sort((a, b) => a.jadwal_at.localeCompare(b.jadwal_at)).map((s) => ({ ...s }));
}
export async function rpp(kelasId) {
  await tunda(150);
  const k = KELAS.find((x) => x.kelas_id === kelasId);
  const row = KURIKULUM[k.tier][k.posisi - 1];
  if (!row) return null;
  const n = NASEHAT[(k.posisi - 1) % 20];
  return { urutan: k.posisi, siklus: Math.ceil(k.posisi / 4), buku: row[0], buku_sesi: row[1], materi: row[2], nasehat: n[0], inti: n[1] };
}
export async function absenQR(isi) {
  await tunda(400);
  const id = String(isi).split('.')[0];
  const s = SESI.find((x) => x.sesi_id === id);
  if (!s) throw new Error('QR tidak valid atau kedaluwarsa — minta wali buat ulang');
  if (s.status !== 'terjadwal') throw new Error('Sesi ini sudah diabsen');
  s.status = 'hadir'; s.absen_at = new Date().toISOString();
  return id;
}
export async function laporan(sesiId, f) {
  await tunda(400);
  const s = SESI.find((x) => x.sesi_id === sesiId);
  if (s.status !== 'hadir') throw new Error('Absen QR dulu sebelum laporan');
  if (s.laporan_at) throw new Error('Laporan sudah terisi');
  s.laporan_at = new Date().toISOString();
  KELAS.find((k) => k.kelas_id === s.kelas_id).posisi++;
  catatUjroh(s);
}
export async function ujroh() {
  await tunda();
  return [...UJROH].sort((a, b) => b.periode.localeCompare(a.periode)).map((u) => ({ ...u, items: [...u.items] }));
}
export async function tidakHadir(sesiId, catatan) {
  await tunda(400);
  const s = SESI.find((x) => x.sesi_id === sesiId);
  if (s.status !== 'terjadwal') throw new Error('Sesi ini tidak bisa dilaporkan tidak hadir');
  if (!String(catatan || '').trim()) throw new Error('Tulis catatan untuk wali');
  s.status = 'noshow_wali'; s.laporan_at = new Date().toISOString();
  const per = s.jadwal_at.slice(0, 7) + '-01';
  let p = UJROH.find((u) => u.periode === per);
  if (!p) { p = { id: per, periode: per, total: 0, status: 'draft', items: [] }; UJROH.push(p); }
  const jml = 27500 + (s.mode === 'offline' ? TARIF.transport : 0);
  p.items.unshift({ id: s.sesi_id, jumlah: jml, ket: 'Murid tidak hadir (50%)', dibuat: s.laporan_at, sesi: { jadwal_at: s.jadwal_at, anak: { nama: s.anak_nama } } });
  p.total += jml;
}
export async function ajukan() { await tunda(300); }
