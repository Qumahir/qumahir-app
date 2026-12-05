// Lapisan data: satu pintu untuk semua akses data aplikasi.
// Jika VITE_SUPABASE_URL belum diisi, aplikasi berjalan dalam MODE DEMO (data contoh di memori).
import { createClient } from '@supabase/supabase-js';
import * as demo from './demo.js';

const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const DEMO = !URL || !KEY;
export const GOOGLE_AKTIF = DEMO || import.meta.env.VITE_GOOGLE_AKTIF === '1';

// Simpan alamat awal sebelum Supabase membaca & membersihkan hasil login Google dari URL.
export const URL_AWAL = location.search + '&' + location.hash.replace(/^#/, '');

export const sb = DEMO ? null : createClient(URL, KEY, { auth: { persistSession: true } });

// Nomor WA → email teknis untuk Supabase Auth (pengguna tidak pernah melihat ini).
export const normalWA = (wa) => {
  let d = String(wa).replace(/\D/g, '');
  if (d.startsWith('0')) d = '62' + d.slice(1);
  if (d.startsWith('8')) d = '62' + d;
  return d;
};
const emailDari = (wa) => `${normalWA(wa)}@wa.qumahir.id`;

const cek = ({ data, error }) => {
  if (error) throw new Error(pesanRamah(error.message));
  return data;
};
function pesanRamah(m = '') {
  if (/Invalid login/i.test(m)) return 'Nomor WA atau PIN salah';
  if (/fetch|network/i.test(m)) return 'Koneksi internet bermasalah, coba lagi';
  return m;
}

export const api = DEMO ? demo : {
  async login(wa, pin) {
    cek(await sb.auth.signInWithPassword({ email: emailDari(wa), password: pin }));
  },
  async loginGoogle() {
    cek(await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }));
  },
  // Mencocokkan akun login dengan undangan admin (sekali), lalu mengembalikan daftar peran.
  async peranSaya() { return cek(await sb.rpc('klaim_akun')) || []; },
  async loginEmail(email, pass) { cek(await sb.auth.signInWithPassword({ email, password: pass })); },
  async logout() { await sb.auth.signOut(); },
  async sudahLogin() { return !!(await sb.auth.getSession()).data.session; },
  async ringkas() { return cek(await sb.rpc('guru_ringkas'))[0]; },
  async kelas() { return cek(await sb.rpc('guru_kelas_saya')); },
  async sesi(dari, sampai) {
    return cek(await sb.rpc('guru_sesi', { p_dari: dari.toISOString(), p_sampai: sampai.toISOString() }));
  },
  async rpp(kelasId) { return cek(await sb.rpc('rpp_berikutnya', { p_kelas: kelasId }))[0] || null; },
  async absenQR(isi) { return cek(await sb.rpc('absen_qr', { p_isi_qr: isi })); },
  async laporan(sesiId, f) {
    return cek(await sb.rpc('isi_laporan', {
      p_sesi: sesiId, p_nilai: f.nilai, p_tahfidz: f.tahfidz, p_murajaah: f.murajaah, p_catatan: f.catatan,
    }));
  },
  async tidakHadir(sesiId, catatan) {
    return cek(await sb.rpc('lapor_tidak_hadir', { p_sesi: sesiId, p_catatan: catatan }));
  },
  async ajukan(sesiId, jenis, alasan, usulAt) {
    const { data: { user } } = await sb.auth.getUser();
    return cek(await sb.from('pengajuan_izin').insert({ sesi_id: sesiId, oleh: user.id, jenis, alasan, usul_at: usulAt }));
  },
  async komunitas() { return cek(await sb.rpc('komunitas')); },
  async amin(id) { return cek(await sb.rpc('pengumuman_reaksi_ubah', { p_id: id })); },
  async tantBagikan(id) { return cek(await sb.rpc('tantangan_bagikan', { p_id: id })); },
  async ujroh() {
    const per = cek(await sb.from('ujroh_periode').select('*').order('periode', { ascending: false }).limit(6));
    const ids = per.map((p) => p.id);
    const items = ids.length
      ? cek(await sb.from('ujroh_item').select('*, sesi(jadwal_at, anak:anak_id(nama))').in('periode_id', ids).order('dibuat', { ascending: false }))
      : [];
    return per.map((p) => ({ ...p, items: items.filter((i) => i.periode_id === p.id) }));
  },
};
