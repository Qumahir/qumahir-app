import './admin.css';
import './admin-tambah.css';
import { sb, api, DEMO, normalWA } from '../data/api.js';
import { muatAdmin } from './data.js';
import { mulaiAdmin } from './core.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ke = (u) => { location.href = u; };

// Modul yang masih memakai data contoh (belum tersambung database).
const CONTOH = new Set(['keu', 'asm', 'ref', 'halq', 'set']);
const CTX = { CONTOH };
let mulai = false;

async function muat() {
  const r = await muatAdmin();
  CTX.data = r.data; CTX.stat = r.stat; CTX.anak = r.anak; CTX.ujrohIds = r.ujrohIds;
  if (!mulai) { mulai = true; mulaiAdmin(CTX); } else CTX.segarkan(r.data);
}

const rpc = async (fn, args) => { const { data, error } = await sb.rpc(fn, args); if (error) throw new Error(error.message); return data; };

// Semua aksi yang mengubah data → server, lalu muat ulang.
CTX.aksi = async (jenis, arg, pesan) => {
  try {
    if (jenis === 'lunas') await rpc('admin_tandai_lunas', { p_cycle: arg, p_metode: 'transfer', p_catatan: 'Ditandai lunas oleh admin' });
    else if (jenis === 'aktifkan') { const { error } = await sb.from('guru').update({ terverifikasi: true }).eq('id', arg); if (error) throw error; }
    else if (jenis === 'nonaktif') { const { error } = await sb.from('profil').update({ aktif: false }).eq('id', arg); if (error) throw error; }
    else if (jenis === 'putus') await rpc('putus_pengajuan', { p_id: arg.id, p_setuju: arg.setuju });
    else if (jenis === 'keberatan') { const { error } = await sb.from('keberatan').update({ status: 'selesai', keputusan: arg.ket }).eq('id', arg.id); if (error) throw error; }
    else if (jenis === 'tantBaru') {
      const selesai = new Date(Date.now() + (arg.tipe === 'Bulanan' ? 30 : 7) * 864e5).toISOString().slice(0, 10);
      const { error } = await sb.from('tantangan').insert({ judul: arg.judul, tipe: arg.tipe, target: arg.target, ukur: arg.ukur, hadiah: arg.hadiah, selesai }); if (error) throw error;
    }
    else if (jenis === 'tantAktif') { const { error } = await sb.from('tantangan').update({ aktif: arg.aktif }).eq('id', arg.id); if (error) throw error; }
    else if (jenis === 'umumBaru') {
      const jenisDb = arg.jenis === 'Doa' ? 'Doa' : arg.jenis === 'Ucapan' ? 'Ucapan' : 'Pengumuman';
      const { error } = await sb.from('pengumuman').insert({ jenis: jenisDb, isi: arg.isi }); if (error) throw error;
    }
    else if (jenis === 'promoBaru') { const { error } = await sb.from('promo').insert({ judul: arg.judul, ket: arg.ket || null, aktif: false }); if (error) throw error; }
    else if (jenis === 'promoAktif') { const { error } = await sb.from('promo').update({ aktif: arg.aktif }).eq('id', arg.id); if (error) throw error; }
    else if (jenis === 'cyclebaru') await rpc('admin_cycle_baru', { p_kelas: arg });
    else if (jenis === 'ujroh') {
      const butuh = ['', 'draft', 'diajukan', 'disetujui'][arg];
      const ids = CTX.ujrohIds.filter((u) => u.st === butuh);
      if (!ids.length) throw new Error('Belum ada ujroh yang bisa diproses');
      for (const u of ids) await rpc('ujroh_lanjut', { p_periode: u.id });
    }
    CTX.closeDr();
    await muat();
    CTX.toast(pesan);
  } catch (e) { CTX.toast(e.message || String(e)); }
};

// ---------- Form: buat kelas ----------
const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Ahad'];
const pilih = (id, opsi, nilai) => `<select class="inp" id="${id}">${opsi.map(([v, l]) => `<option value="${v}" ${v === nilai ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
CTX.formKelas = (idDaftar, guruId) => {
  const d = CTX.data.DAFTAR.find((x) => x.id === idDaftar); const gr = CTX.g(guruId);
  CTX.openDr(`<h2>Buat kelas · <em>${esc(d.anak)}</em></h2><p class="lead">${esc(gr.g)} ${esc(gr.n)} · Ta'rif</p>
    <div class="fld"><label>Ritme (hasil asesmen, sementara dipilih manual)</label>${pilih('fTier', [['fast', 'Fast'], ['middle', 'Middle'], ['slow', 'Slow']], 'middle')}</div>
    <div class="fld"><label>Mode</label>${pilih('fMode', [['offline', 'Offline · home visit'], ['online', 'Online']], 'offline')}</div>
    <div class="dua"><div class="fld"><label>Hari ke-1</label>${pilih('fH1', HARI.map((h, i) => [String(i + 1), h]), '1')}</div>
      <div class="fld"><label>Hari ke-2</label>${pilih('fH2', [['0', '— tidak ada —'], ...HARI.map((h, i) => [String(i + 1), h])], '4')}</div></div>
    <div class="fld"><label>Jam</label><input class="inp" id="fJam" type="time" value="16:00"></div>
    <div class="info">Kelas dibuat dengan cycle 1 berstatus menunggu bayar. Setelah ditandai lunas di Pembayaran, 4 sesi terjadwal otomatis dan muncul di aplikasi guru & wali.</div>
    <div class="acts"><button class="btn gold" data-buatkelas="${esc(d.anak_id)}|${esc(guruId)}">Buat kelas</button></div>`);
};

// ---------- Form: tambah keluarga (wali + anak) & tambah guru ----------
const formKeluarga = () => CTX.openDr(`<h2>Tambah <em>keluarga</em></h2><p class="lead">Wali masuk dengan nomor WhatsApp + PIN sementara, wajib diganti saat login pertama.</p>
  <div class="fld"><label>Nama wali</label><input class="inp" id="kNama" placeholder="mis. Ibu Fatimah"></div>
  <div class="fld"><label>Nomor WhatsApp</label><input class="inp" id="kWa" inputmode="tel" placeholder="08xx xxxx xxxx"></div>
  <div class="fld"><label>Alamat (untuk home visit)</label><input class="inp" id="kAlamat" placeholder="Jalan, kelurahan, kecamatan"></div>
  <div class="sec">Anak</div>
  <div class="fld"><label>Nama anak</label><input class="inp" id="kAnak" placeholder="Nama panggilan"></div>
  <div class="dua"><div class="fld"><label>Jenis kelamin</label>${pilih('kJk', [['L', 'Laki-laki'], ['P', 'Perempuan']], 'L')}</div>
    <div class="fld"><label>Tanggal lahir</label><input class="inp" id="kLahir" type="date"></div></div>
  <div class="acts"><button class="btn gold" data-simpankeluarga="1">Simpan keluarga</button></div>`);

const formGuru = () => CTX.openDr(`<h2>Tambah <em>guru</em></h2><p class="lead">Guru masuk dengan Google (Gmail). Status awal: verifikasi.</p>
  <div class="fld"><label>Nama</label><input class="inp" id="gNama" placeholder="tanpa gelar, mis. Ahmad Fauzi"></div>
  <div class="dua"><div class="fld"><label>Jenis kelamin</label>${pilih('gJk', [['L', 'Ustadz'], ['P', 'Ustadzah']], 'L')}</div>
    <div class="fld"><label>Area</label><input class="inp" id="gArea" placeholder="mis. Laweyan, Solo"></div></div>
  <div class="fld"><label>Nomor WhatsApp</label><input class="inp" id="gWa" inputmode="tel" placeholder="08xx xxxx xxxx"></div>
  <div class="fld"><label>Gmail untuk login</label><input class="inp" id="gEmail" type="email" placeholder="nama@gmail.com"></div>
  <div class="acts"><button class="btn gold" data-simpanguru="1">Simpan guru</button></div>`);

const val = (id) => ($('#' + id)?.value || '').trim();
async function simpanKeluarga(btn) {
  const nama = val('kNama'), wa = normalWA(val('kWa')), anak = val('kAnak');
  if (!nama || wa.length < 10 || !anak) return CTX.toast('Lengkapi nama wali, nomor WA, dan nama anak');
  btn.disabled = true;
  try {
    const r = await rpc('admin_buat_orang', { p: { nama, no_wa: wa, alamat: val('kAlamat'), peran: ['wali'] } });
    const { error } = await sb.from('anak').insert({ wali_id: r.id, nama: anak, jk: val('kJk') || 'L', tgl_lahir: val('kLahir') || null });
    if (error) throw error;
    await muat();
    const pesan = `Assalamu'alaikum ${nama}, akun Qumahir sudah aktif.\nMasuk: ${location.origin}${location.pathname.replace(/admin\.html$/, '')}\nNomor: ${val('kWa')}\nPIN sementara: ${r.pin}\nSilakan ganti PIN saat pertama masuk.`;
    CTX.openDr(`<h2>Keluarga <em>tersimpan</em></h2><p class="lead">${esc(nama)} · ${esc(anak)}</p>
      <div class="box" style="text-align:center"><small style="color:var(--muted)">PIN sementara</small><div class="num" style="font-size:38px;letter-spacing:.2em">${r.pin}</div></div>
      <div class="info">PIN ini hanya tampil sekali. Kirim ke wali lewat WhatsApp; wali wajib menggantinya saat login pertama.</div>
      <div class="acts"><a class="btn gold" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(pesan)}">${CTX.svg('wa', 16)} Kirim PIN lewat WhatsApp</a><button class="btn" data-tab="daftar">Lanjut buat kelas</button></div>`);
  } catch (e) { btn.disabled = false; CTX.toast(e.message); }
}
async function simpanGuru(btn) {
  const nama = val('gNama'), wa = normalWA(val('gWa')), email = val('gEmail').toLowerCase();
  if (!nama || wa.length < 10 || !/@/.test(email)) return CTX.toast('Lengkapi nama, nomor WA, dan Gmail');
  btn.disabled = true;
  try {
    await rpc('admin_buat_orang', { p: { nama, no_wa: wa, email, jk: val('gJk'), area: val('gArea'), peran: ['guru'] } });
    CTX.closeDr(); await muat(); CTX.toast('Guru tersimpan · status verifikasi');
  } catch (e) { btn.disabled = false; CTX.toast(e.message); }
}

document.addEventListener('click', async (e) => {
  const t = e.target.closest('[data-buatkelas],[data-tambahkeluarga],[data-tambahguru],[data-simpankeluarga],[data-simpanguru],[data-cyclebaru],[data-keluar],[data-gantiperan],[data-resetdemo]');
  if (!t) return;
  const d = t.dataset;
  if (d.tambahkeluarga) formKeluarga();
  else if (d.tambahguru) formGuru();
  else if (d.simpankeluarga) simpanKeluarga(t);
  else if (d.simpanguru) simpanGuru(t);
  else if (d.cyclebaru) CTX.aksi('cyclebaru', d.cyclebaru, 'Tagihan cycle berikutnya dibuat · cek di Pembayaran');
  else if (d.buatkelas) {
    const [anak, guru] = d.buatkelas.split('|');
    const jamV = $('#fJam').value || '16:00';
    const jadwal = [{ hari: +$('#fH1').value, jam: jamV }];
    if (+$('#fH2').value && $('#fH2').value !== $('#fH1').value) jadwal.push({ hari: +$('#fH2').value, jam: jamV });
    t.disabled = true;
    try {
      await rpc('admin_buat_kelas', { p_anak: anak, p_guru: guru, p_program: 'TARIF', p_tier: $('#fTier').value, p_mode: $('#fMode').value, p_jadwal: jadwal });
      CTX.closeDr(); await muat(); CTX.toast('Kelas dibuat · tagihan cycle 1 ada di Pembayaran');
    } catch (er) { t.disabled = false; CTX.toast(er.message); }
  } else if (d.keluar) { await api.logout(); try { localStorage.removeItem('qm-peran'); } catch {} ke('./'); }
  else if (d.gantiperan) { try { localStorage.removeItem('qm-peran'); } catch {} ke('./'); }
  else if (d.resetdemo) {
    t.disabled = true; CTX.toast('Mengatur ulang data contoh…');
    try { await rpc('reset_demo'); await muat(); CTX.toast('Data contoh kembali seperti awal'); } catch (er) { CTX.toast(er.message); }
    t.disabled = false;
  }
});

(async () => {
  if (DEMO) { $('#view').innerHTML = '<p style="padding:40px">Aplikasi Admin butuh koneksi database.</p>'; return; }
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return ke('./');
  const peran = await rpc('klaim_akun');
  if (!peran.includes('admin') && !peran.includes('owner')) return ke('./');
  const { data: p } = await sb.from('profil').select('nama,demo').eq('id', session.user.id).single();
  CTX.nama = p?.nama || 'Admin'; CTX.demo = !!p?.demo; CTX.owner = peran.includes('owner');
  CTX.bisaReset = CTX.demo || CTX.owner;
  CTX.peranLain = peran.some((x) => x === 'guru' || x === 'wali');
  try { localStorage.setItem('qm-peran', 'admin'); } catch {}
  try { await muat(); } catch (e) { $('#view').innerHTML = `<p style="padding:40px">Gagal memuat data: ${esc(e.message)}</p>`; }
  setInterval(() => { if (!document.hidden && $('#drawer').classList.contains('hidden')) muat().catch(() => {}); }, 60000);
})();
