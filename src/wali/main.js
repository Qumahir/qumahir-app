import './wali.css';
import './wali-tambah.css';
import QRCode from 'qrcode';
import { sb, api, DEMO } from '../data/api.js';
import { WA_ADMIN } from '../config.js';
import { muatWali } from './data.js';
import { mulaiWali } from './core.js';

const $ = (s) => document.querySelector(s);
const ke = (u) => { location.href = u; };
const CTX = {};
let mulai = false, uid = null;

async function muat() {
  const r = await muatWali(uid);
  CTX.data = r.data; CTX.harusGanti = r.harusGanti;
  $('#inisial').textContent = r.data.WALI.inisial;
  if (!mulai) { mulai = true; mulaiWali(CTX); } else CTX.segarkan(r.data);
  if (CTX.harusGanti) CTX.bukaSheet('gantipin');
}
const rpc = async (fn, args) => { const { data, error } = await sb.rpc(fn, args); if (error) throw new Error(error.message); return data; };

CTX.berandaKosong = () => `<div class="hello"><small>Assalamu'alaikum,</small><h1>${CTX.data.WALI.sapa} <em>${CTX.data.WALI.panggil}</em></h1></div>
  <div class="glass card" style="padding:18px"><b>Belum ada ananda terdaftar</b><p class="lead" style="margin:6px 0 12px">Admin Qumahir akan mendaftarkan ananda dan menyiapkan kelasnya. Hubungi admin bila ada pertanyaan.</p>
  <a class="btn gold" style="text-decoration:none" href="https://wa.me/${WA_ADMIN}" target="_blank" rel="noopener">Hubungi admin lewat WhatsApp</a></div>`;

CTX.aksiBayar = (a) => {
  const rp = CTX.rupiah;
  const teks = a.tagihan
    ? `Assalamu'alaikum admin Qumahir, saya ${CTX.data.WALI.nama} ingin membayar Cycle ${a.tagihan.nomor} ananda ${a.n} (${rp(a.tagihan.harga)}). Mohon info rekeningnya.`
    : `Assalamu'alaikum admin Qumahir, saya ${CTX.data.WALI.nama} ingin memperpanjang cycle ananda ${a.n}.`;
  return `${a.tagihan ? `<div class="info warn" style="margin-top:10px">${CTX.svg('spark', 16)} Tagihan Cycle ${a.tagihan.nomor} sebesar ${rp(a.tagihan.harga)} menunggu pembayaran. Setelah admin menandai lunas, jadwal langsung tersusun.</div>` : ''}
    <a class="btn gold" style="text-decoration:none;margin-top:10px" target="_blank" rel="noopener" href="https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(teks)}">${CTX.svg('wa', 18)} ${a.tagihan ? 'Bayar lewat admin' : 'Minta tagihan perpanjangan'}</a>`;
};

// ---------- QR absen sungguhan (dibuat server, berlaku 10 menit, sekali pakai) ----------
let qrSesi = null, qrCek = null;
CTX.buatQR = async (sesiId) => {
  qrSesi = sesiId;
  try {
    const isi = await rpc('buat_qr_absen', { p_sesi: sesiId });
    const svg = await QRCode.toString(isi, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#02303A', light: '#ffffff' } });
    const box = $('#qrBox'); if (box) box.innerHTML = svg;
    clearInterval(qrCek);
    // Cek tiap 4 detik apakah guru sudah memindai.
    qrCek = setInterval(async () => {
      if (!qrSesi || $('#sheet').classList.contains('hidden')) { clearInterval(qrCek); return; }
      const { data } = await sb.from('sesi').select('status').eq('id', qrSesi).single();
      if (data && data.status === 'hadir') { clearInterval(qrCek); qrSesi = null; CTX.qrSelesai(); CTX.tutup(); await muat(); CTX.toast('Alhamdulillah, les dimulai · absen tercatat'); }
    }, 4000);
  } catch (e) {
    const box = $('#qrBox'); if (box) box.innerHTML = `<small style="color:#8a1c0c;padding:12px;display:block">${e.message}</small>`;
  }
};
CTX.detikQR = (Q) => {
  Q.left--;
  if (Q.left <= 0) { Q.left = 600; CTX.buatQR(Q.id); }
  const bar = $('#qrBar'), l = $('#qrLeft');
  if (bar) bar.style.width = (Q.left / 600 * 100) + '%';
  if (l) l.textContent = `Berlaku ${Math.floor(Q.left / 60)}:${String(Q.left % 60).padStart(2, '0')} lagi · sekali pakai`;
};

// ---------- Aksi → server ----------
CTX.aksi = async (jenis, x, pesan) => {
  try {
    if (jenis === 'konfirm') await rpc('konfirmasi_wali', { p_sesi: x.sesi, p_rating: x.rating, p_ulasan: x.ulasan || null });
    else if (jenis === 'keberatan') await rpc('wali_keberatan', { p_sesi: x.sesi, p_alasan: x.alasan, p_catatan: x.catatan });
    else if (jenis === 'putus') await rpc('putus_pengajuan', { p_id: x.id, p_setuju: x.setuju });
    else if (jenis === 'ajukan') {
      const usul = x.usul ? new Date(`${x.usul.tgl}T${x.usul.jam}:00+07:00`).toISOString() : null;
      const { error } = await sb.from('pengajuan_izin').insert({ sesi_id: x.sesi, oleh: uid, jenis: x.jenis, alasan: x.alasan, usul_at: usul });
      if (error) throw error;
    }
    CTX.tutup(); await muat(); CTX.toast(pesan);
  } catch (e) { CTX.toast(e.message || String(e)); }
};

CTX.simpanPin = async () => {
  const p1 = $('#pin1').value.trim(), p2 = $('#pin2').value.trim(), err = $('#pinErr');
  if (!/^\d{6}$/.test(p1)) { err.textContent = 'PIN harus 6 angka.'; return; }
  if (p1 !== p2) { err.textContent = 'Kedua PIN belum sama.'; return; }
  if (CTX.demoAkun) { err.textContent = 'Akun contoh tidak bisa mengganti PIN.'; return; }
  const { error } = await sb.auth.updateUser({ password: p1 });
  if (error) { err.textContent = error.message; return; }
  await rpc('pin_sudah_diganti');
  CTX.harusGanti = false; CTX.tutup(); CTX.toast('PIN baru tersimpan');
};
CTX.keluar = async () => { await api.logout(); try { localStorage.removeItem('qm-peran'); } catch {} ke('./'); };
CTX.gantiPeran = () => { try { localStorage.removeItem('qm-peran'); } catch {} ke('./'); };

// Parallax latar (dari pratinjau).
function parallax() {
  const st = document.querySelector('.stage');
  if (!st || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const q = [...st.querySelectorAll('.q')], bl = [...st.querySelectorAll('.blob')];
  let raf = 0;
  const upd = () => { raf = 0; const y = window.scrollY;
    q.forEach((e, i) => { e.style.translate = `0 ${-y * (i ? 0.12 : 0.22)}px`; });
    bl.forEach((e, i) => { e.style.translate = `0 ${-y * (0.05 + i * 0.03)}px`; }); };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
}

(async () => {
  if (DEMO) { $('#view').innerHTML = '<p style="padding:40px">Aplikasi Wali butuh koneksi database.</p>'; return; }
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return ke('./');
  uid = session.user.id;
  const peran = await rpc('klaim_akun');
  if (!peran.includes('wali')) return ke('./');
  CTX.peranLain = peran.some((x) => x !== 'wali');
  const { data: p } = await sb.from('profil').select('demo').eq('id', uid).single();
  CTX.demoAkun = !!p?.demo;
  try { localStorage.setItem('qm-peran', 'wali'); } catch {}
  parallax();
  try { await muat(); } catch (e) { $('#view').innerHTML = `<p style="padding:40px">Gagal memuat data: ${e.message}</p>`; }
  setInterval(() => { if (!document.hidden && $('#sheet').classList.contains('hidden')) muat().catch(() => {}); }, 30000);
})();
