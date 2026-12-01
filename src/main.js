import './base.css';
import './app.css';
import { I } from './icons.js';
import { api, DEMO, normalWA } from './data/api.js';
import { pindaiQR } from './qr.js';

/* ============ Utilitas ============ */
const TZ = 'Asia/Jakarta';
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = (k, s = 20, c = 'currentColor') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k] || ''}</svg>`;
const rp = (n) => 'Rp' + Number(n || 0).toLocaleString('id-ID');
const tglKey = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: TZ });
const jam = (d) => new Date(d).toLocaleTimeString('id-ID', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }).replace('.', ':');
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const TIER = { fast: 'Fast', middle: 'Middle', slow: 'Slow' };
const PROG = { TARIF: "Ta'rif", TARTIL: 'Tartil', TAHSIN: 'Tahsin', TAHFIDZ: 'Tahfidz' };
const MARH = { mubtadi: 'Mubtadi', mutawassith: 'Mutawassith', mutqin: 'Mutqin', mahir: 'Mahir', murabbi: 'Murabbi' };
const umur = (t) => (t ? Math.floor((Date.now() - new Date(t)) / 31557600000) : null);

function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.className = 'show'; clearTimeout(t._h); t._h = setTimeout(() => (t.className = ''), 2800);
}

/* ============ State ============ */
const S = { tab: 'home', hari: tglKey(new Date()), guru: null, kelas: [], sesi: [], ujroh: [], stopScan: null };
const app = $('#app'), nav = $('#nav'), sheet = $('#sheet');

const NAV = [['home', 'Beranda', 'home'], ['murid', 'Murid', 'murid'], ['ujroh', 'Ujroh', 'wallet'], ['profil', 'Profil', 'profil']];

/* ============ Login ============ */
function viewLogin(err = '') {
  nav.classList.add('hidden');
  app.innerHTML = `<div class="login">
    <div class="logo"><div class="mark glass"><img src="assets/logo-icon.png" alt=""></div><img class="word" src="assets/logo-word-white.png" alt="Qumahir"></div>
    <h1>Masuk Pengajar</h1><p class="sub">Gunakan nomor WhatsApp & PIN dari admin Qumahir</p>
    ${DEMO ? '<div class="demo-bar">Mode demo — isi nomor apa saja & PIN 6 digit (mis. 123456)</div>' : ''}
    <form id="fLogin" class="glass card" style="padding:16px">
      <label class="fld"><span>Nomor WhatsApp</span><input name="wa" inputmode="tel" autocomplete="tel" placeholder="08xx xxxx xxxx" required></label>
      <label class="fld"><span>PIN (6 digit)</span><input name="pin" class="pin" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password" required></label>
      <button class="btn gold" type="submit">Masuk</button>
      <div class="msg-err">${esc(err)}</div>
    </form>
    <p class="note">Lupa PIN? Hubungi admin Qumahir lewat WhatsApp.</p></div>`;
  $('#fLogin').onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target), b = e.target.querySelector('button');
    if (normalWA(f.get('wa')).length < 10) return viewLogin('Nomor WA belum lengkap');
    b.disabled = true; b.textContent = 'Memeriksa…';
    try { await api.login(f.get('wa'), f.get('pin')); await muatSemua(); render(); }
    catch (er) { viewLogin(er.message); }
  };
}

/* ============ Muat data ============ */
async function muatSemua() {
  const now = new Date();
  const dari = new Date(now); dari.setDate(dari.getDate() - 7);
  const sampai = new Date(now); sampai.setDate(sampai.getDate() + 22);
  const [g, k, s] = await Promise.all([api.ringkas(), api.kelas(), api.sesi(dari, sampai)]);
  S.guru = g; S.kelas = k; S.sesi = s;
}

/* ============ Beranda ============ */
function gelar() { return S.guru.jk === 'P' ? 'Ustadzah' : 'Ustadz'; }
function pageHome() {
  const g = S.guru, nm = g.nama.split(' ');
  const j = +new Date().toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit' });
  const salam = j < 11 ? 'Selamat pagi' : j < 15 ? 'Selamat siang' : j < 18 ? 'Selamat sore' : 'Selamat malam';
  const tiles = [
    ['murid', 'Murid aktif', g.murid_aktif, 'kelas berjalan', 'murid'],
    ['jadwal', 'Sesi bulan ini', g.sesi_bulan_ini, 'laporan masuk', ''],
    ['wallet', 'Ujroh bulan ini', rp(g.ujroh_bulan_ini), 'menunggu persetujuan', 'ujroh'],
    ['star', 'Bintang', Number(g.rating_avg).toFixed(1), `${g.rating_n} ulasan wali`, ''],
  ];
  return `
  <div class="hello"><small>Assalamu'alaikum,</small><h1>${gelar()}<br><em>${esc(nm[0])}</em></h1>
    <p>${salam} · ${new Date().toLocaleDateString('id-ID', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long' })}</p></div>
  <section class="hero">
    <img class="orn" src="assets/logo-icon-white.png" alt="">
    <div class="txt"><span class="lbl">Pengajar QUMAHIR · ${esc(g.area || '')}</span>
      <h2>${esc(nm[0])}<br><em>${esc(nm.slice(1).join(' '))}</em></h2>
      <div class="chips"><span class="chip g">${svg('star', 13, '#241a00')} ${Number(g.rating_avg).toFixed(1)} · ${g.sesi_total} sesi</span><span class="chip w">Marhalah ${MARH[g.marhalah]}</span></div></div>
    <img class="ph" src="${esc(g.foto_url || (g.jk === 'P' ? 'assets/ustadzah.webp' : 'assets/ustadz.webp'))}" alt="Foto ${gelar()} ${esc(g.nama)}">
  </section>
  <div class="stats">${tiles.map((t) => `<button class="stat glass" ${t[4] ? `data-tab="${t[4]}"` : 'data-noop'}><span class="ring">${svg(t[0], 17)}</span><span class="lbl">${t[1]}</span><span class="num">${t[2]}</span><span class="sub">${t[3]}</span></button>`).join('')}</div>
  <h3 class="sec">Jadwal mengajar</h3>
  ${weekStrip()}
  <div class="tl">${daftarSesi(S.hari)}</div>`;
}

function weekStrip() {
  const mulai = new Date(); mulai.setDate(mulai.getDate() - 1);
  let h = '<div class="week">';
  for (let i = 0; i < 7; i++) {
    const d = new Date(mulai); d.setDate(d.getDate() + i);
    const k = tglKey(d), ada = S.sesi.some((s) => tglKey(s.jadwal_at) === k);
    h += `<button class="day glass ${k === S.hari ? 'on' : ''} ${k === tglKey(new Date()) ? 'today' : ''}" data-day="${k}"><span>${HARI[d.getDay()]}</span><b>${d.getDate()}</b>${ada ? '<i></i>' : ''}</button>`;
  }
  return h + '</div>';
}

function daftarSesi(k) {
  const list = S.sesi.filter((s) => tglKey(s.jadwal_at) === k);
  if (!list.length) return '<div class="glass empty">Tidak ada kelas di hari ini. Waktunya istirahat & murajaah pribadi.</div>';
  return list.map((s) => `<div class="kls glass"><div class="jam"><b>${jam(s.jadwal_at)}</b><span>60 mnt</span></div>
    <div class="isi"><b>${esc(s.anak_nama)}</b><small>${PROG[s.program]} · ${TIER[s.tier]} · sesi ${s.ke} dari ${s.dari}</small>
      <span class="mode ${s.mode === 'offline' ? 'off' : 'on'}">${s.mode === 'offline' ? '● Offline · home visit' : '● Online'}</span></div>
    ${aksiSesi(s)}</div>`).join('');
}

function aksiSesi(s) {
  if (s.laporan_at) return `<span class="stt ok">✓ Tuntas${s.rating_wali ? `<br>${'★'.repeat(s.rating_wali)}` : ''}</span>`;
  if (s.status === 'hadir') return `<div class="aks"><button class="go" data-lapor="${s.sesi_id}">Isi laporan</button></div>`;
  if (s.status !== 'terjadwal') return `<span class="stt wait">${esc(s.status.replace('_', ' '))}</span>`;
  const selisih = (new Date(s.jadwal_at) - Date.now()) / 60e3;
  const bisa = selisih < 60 && selisih > -60;
  return `<div class="aks"><button class="go ${bisa ? '' : 'soft'}" data-sesi="${s.sesi_id}">${bisa ? 'Mulai' : 'RPP'}</button></div>`;
}

/* ============ Sheet: detail sesi + RPP ============ */
const FASE = [
  ['Pembukaan, doa & review', 'Salam, doa belajar, kilas balik sesi lalu', 7],
  ['Materi Qumahir', null, 28],
  ['Tahfidz', 'Setoran hafalan baru sesuai kartu hafalan', 10],
  ['Murajaah', 'Mengulang hafalan sebelumnya', 8],
  ['Nasehat', null, 5],
  ['Doa penutup', 'Doa kafaratul majelis', 2],
];
function bukaSheet(html) {
  sheet.innerHTML = `<div class="sheet" role="dialog"><div class="grab"></div>${html}<button class="btn ghost" data-close>Tutup</button></div>`;
  sheet.classList.remove('hidden');
}
function tutupSheet() { if (S.stopScan) { S.stopScan(); S.stopScan = null; } sheet.classList.add('hidden'); sheet.innerHTML = ''; }

async function sheetSesi(id) {
  const s = S.sesi.find((x) => x.sesi_id === id);
  const k = S.kelas.find((x) => x.kelas_id === s.kelas_id);
  bukaSheet('<div class="spin">Memuat RPP…</div>');
  const r = await api.rpp(s.kelas_id).catch(() => null);
  const selisih = (new Date(s.jadwal_at) - Date.now()) / 60e3;
  const bisaAbsen = s.status === 'terjadwal' && selisih < 60 && selisih > -60;
  bukaSheet(`<h3 class="sec">${esc(s.anak_nama)} · ${jam(s.jadwal_at)}</h3>
    <p class="lead" style="margin:0 2px 6px">${PROG[s.program]} · Tier ${TIER[s.tier]} · Cycle ${s.cycle_nomor}, sesi ${s.ke}/${s.dari}</p>
    ${k?.alamat ? `<div class="alamat">${svg('home', 16)}<span>${esc(k.alamat)}</span>${k.lat ? `<a href="https://maps.google.com/?q=${k.lat},${k.lng}" target="_blank" rel="noopener">Peta ›</a>` : ''}</div>` : ''}
    ${r ? `<div class="glass rppbox"><span class="lbl">RPP · Buku ${r.buku}, sesi ${r.buku_sesi} · urutan ${r.urutan}</span>
      <div class="materi">${esc(r.materi)}</div>
      <table class="fase">${FASE.map((f) => `<tr><td>${f[0]}<em>${esc(f[1] ?? (f[0] === 'Nasehat' ? `${r.nasehat} — ${r.inti}` : 'Sampaikan, contohkan, praktik langsung'))}</em></td><td>${f[2]} mnt</td></tr>`).join('')}</table></div>`
      : '<div class="glass empty">Kurikulum kelas ini sudah tuntas. Jadwalkan asesmen kelulusan.</div>'}
    ${bisaAbsen ? `<button class="btn gold" data-scan="${s.sesi_id}">${svg('qr', 18)} Pindai QR absen dari HP wali</button>
      <p class="note">Minta wali membuka aplikasi Qumahir → kartu les hari ini → "Tampilkan QR".</p>` : ''}
    ${s.status === 'hadir' && !s.laporan_at ? `<button class="btn gold" data-lapor="${s.sesi_id}">Isi laporan sesi</button>` : ''}
    ${s.status === 'terjadwal' && !bisaAbsen ? '<p class="note">Tombol absen muncul 60 menit sebelum jam les.</p>' : ''}`);
}

/* ============ Sheet: pindai QR ============ */
async function sheetScan(id) {
  bukaSheet(`<h3 class="sec">Pindai QR absen</h3><div class="scan"><video muted></video><div class="frame"></div></div>
    <p class="note">Arahkan kamera ke QR di HP wali. QR berlaku 10 menit.</p>
    ${DEMO ? `<button class="btn" data-simulasi="${id}">Mode demo: simulasikan QR terbaca</button>` : ''}`);
  S.stopScan = await pindaiQR(sheet.querySelector('video'), {
    onHasil: (isi) => prosesAbsen(isi),
    onGagal: (m) => toast(m),
  });
}
async function prosesAbsen(isi) {
  try {
    const id = await api.absenQR(isi);
    const s = S.sesi.find((x) => x.sesi_id === id); if (s) s.status = 'hadir';
    tutupSheet(); toast('Alhamdulillah, absen tercatat. Selamat mengajar!'); render();
  } catch (e) { toast(e.message); }
}

/* ============ Sheet: laporan ============ */
const LAP = {};
function sheetLapor(id) {
  const s = S.sesi.find((x) => x.sesi_id === id);
  LAP.id = id; LAP.nilai = LAP.nilai || {};
  const baris = (k, label) => `<div class="fsec"><em>${label}</em><div class="nilai">${[60, 70, 80, 90, 100].map((v) => `<button type="button" class="${LAP.nilai[k] === v ? 'on' : ''}" data-nilai="${k}:${v}">${v}</button>`).join('')}</div></div>`;
  bukaSheet(`<h3 class="sec">Laporan · ${esc(s.anak_nama)}</h3>
    ${baris('materi', 'Penguasaan materi')}${baris('tahfidz', 'Setoran tahfidz')}${baris('adab', 'Adab & semangat')}
    <label class="fld"><span>Setoran hari ini</span><input id="lTahfidz" placeholder="mis. An-Nas 1–3" value="${esc(LAP.tahfidz || '')}"></label>
    <label class="fld"><span>Murajaah</span><input id="lMurajaah" placeholder="mis. Al-Ikhlas, Al-Falaq" value="${esc(LAP.murajaah || '')}"></label>
    <label class="fld"><span>Catatan untuk wali</span><textarea id="lCatatan" rows="3" placeholder="Apa yang sudah bagus & yang perlu dilatih di rumah">${esc(LAP.catatan || '')}</textarea></label>
    <button class="btn gold" data-kirim="${id}">Kirim laporan</button>
    <p class="note">Rapor & progres ananda terisi otomatis dari laporan ini.</p>`);
}
function simpanIsianLap() {
  LAP.tahfidz = $('#lTahfidz')?.value; LAP.murajaah = $('#lMurajaah')?.value; LAP.catatan = $('#lCatatan')?.value;
}
async function kirimLaporan(id, b) {
  simpanIsianLap();
  if (Object.keys(LAP.nilai).length < 3) return toast('Isi ketiga nilai dulu');
  if (!LAP.catatan?.trim()) return toast('Catatan untuk wali wajib diisi');
  b.disabled = true; b.textContent = 'Mengirim…';
  try {
    await api.laporan(id, { nilai: LAP.nilai, tahfidz: LAP.tahfidz, murajaah: LAP.murajaah, catatan: LAP.catatan });
    for (const k in LAP) delete LAP[k];
    tutupSheet(); await muatSemua(); render(); toast('Laporan terkirim. Barakallahu fiik!');
  } catch (e) { toast(e.message); b.disabled = false; b.textContent = 'Kirim laporan'; }
}

/* ============ Murid ============ */
function pageMurid() {
  return `<div class="head"><h2>Murid <em>saya</em></h2></div>
  <p class="lead">${S.kelas.length} kelas aktif. Progres maju otomatis setiap laporan terkirim.</p>
  ${S.kelas.map((k) => {
    const pct = Math.round(((k.posisi - 1) / k.total_sesi) * 100), u = umur(k.tgl_lahir);
    return `<div class="mcard glass"><div class="mtop"><div class="tico ${k.mode === 'offline' ? 't1' : 't2'}">${svg('alif', 20)}</div>
      <div style="flex:1"><b>${esc(k.anak_nama)}</b>${u ? ` <small>· ${u} th</small>` : ''}<br><small>${PROG[k.program]} · Tier ${TIER[k.tier]} · ${k.mode === 'offline' ? 'Offline' : 'Online'}</small></div></div>
      <div class="bar2"><i style="width:${pct}%"></i></div>
      <div class="mmeta" style="margin:0"><span>Sesi ${Math.min(k.posisi - 1, k.total_sesi)} dari ${k.total_sesi} tuntas</span><span>Wali: ${esc(k.wali_nama)}</span></div>
      ${k.alamat ? `<div class="alamat">${svg('home', 16)}<span>${esc(k.alamat)}</span>${k.lat ? `<a href="https://maps.google.com/?q=${k.lat},${k.lng}" target="_blank" rel="noopener">Peta ›</a>` : ''}</div>` : ''}
    </div>`;
  }).join('') || '<div class="glass empty">Belum ada murid. Admin akan mengabari saat ada murid baru.</div>'}`;
}

/* ============ Ujroh ============ */
async function pageUjroh() {
  if (!S.ujroh.length) S.ujroh = await api.ujroh();
  const now = S.ujroh[0];
  const urut = ['draft', 'diajukan', 'disetujui', 'ditransfer'], lbl = ['Berjalan', 'Diajukan', 'Disetujui', 'Ditransfer'];
  const bln = (p) => new Date(p + 'T00:00:00').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  if (!now) return `<div class="head"><h2>Ujroh</h2></div><div class="glass empty">Belum ada ujroh. Ujroh tercatat otomatis setiap laporan sesi terkirim.</div>`;
  return `<div class="head"><h2>Ujroh</h2></div>
  ${S.ujroh.map((p, i) => `<div class="glass ujr-total" ${i ? 'style="text-align:left;padding:14px"' : ''}>
      <small>${bln(p.periode)}</small><b ${i ? 'style="font-size:22px"' : ''}>${rp(p.total)}</b>
      <div class="step-u">${lbl.map((l, x) => `<span class="${urut.indexOf(p.status) >= x ? 'on' : ''}">${l}</span>`).join('')}</div>
      ${i === 0 ? `<div style="text-align:left;margin-top:10px">${p.items.map((it) => `<div class="ujr-it"><span>${esc(it.sesi?.anak?.nama || 'Sesi')}<em>${new Date(it.sesi?.jadwal_at || it.dibuat).toLocaleDateString('id-ID', { timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short' })} · ${esc(it.ket)}</em></span><b style="font-size:14px">${rp(it.jumlah)}</b></div>`).join('')}</div>` : ''}
    </div>`).join('')}
  <p class="note">Ujroh = ${rp(55000)}/sesi + transport ${rp(8000)} untuk sesi offline. Cair setelah disetujui Owner.</p>`;
}

/* ============ Profil ============ */
function pageProfil() {
  const g = S.guru;
  return `<div class="head"><h2>Profil</h2></div>
  <div class="card glass"><div class="row"><div class="tico t1">${svg('user', 20)}</div><div><b>${gelar()} ${esc(g.nama)}</b><br><small>Marhalah ${MARH[g.marhalah]} · ${esc(g.area || '')}</small></div></div></div>
  <div class="card glass"><b>Pasang aplikasi di HP</b><br><small>iPhone: tombol Bagikan → "Add to Home Screen". Android: menu ⋮ → "Install app".</small></div>
  ${DEMO ? '<div class="card glass"><b>Mode demo</b><br><small>Data di aplikasi ini contoh. Setelah Supabase tersambung, data asli akan tampil.</small></div>' : ''}
  <button class="btn" data-logout>${svg('out', 18)} Keluar</button>`;
}

/* ============ Render ============ */
async function render() {
  nav.classList.remove('hidden');
  nav.innerHTML = NAV.map((n) => `<button class="${S.tab === n[0] ? 'on' : ''}" data-tab="${n[0]}" aria-label="${n[1]}">${svg(n[2], 20)}<span>${n[1]}</span></button>`).join('');
  const top = `<div class="top"><div class="mark glass"><img src="assets/logo-icon.png" alt="Qumahir"></div><img class="word" src="assets/logo-word-white.png" alt="Qumahir"><div class="sp"></div>
    <button class="ic glass" aria-label="Muat ulang" data-refresh>${svg('bell', 20)}</button></div>${DEMO ? '<div class="demo-bar">Mode demo · data contoh</div>' : ''}`;
  if (S.tab === 'ujroh') { app.innerHTML = top + '<div class="spin">Memuat…</div>'; app.innerHTML = top + (await pageUjroh()); return; }
  app.innerHTML = top + ({ home: pageHome, murid: pageMurid, profil: pageProfil }[S.tab])();
}

/* ============ Event ============ */
document.addEventListener('click', async (e) => {
  if (e.target === sheet) return tutupSheet();
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.close !== undefined) tutupSheet();
  else if (d.tab) { S.tab = d.tab; if (d.tab === 'ujroh') S.ujroh = []; render(); scrollTo(0, 0); }
  else if (d.day) { S.hari = d.day; render(); }
  else if (d.sesi) sheetSesi(d.sesi);
  else if (d.scan) sheetScan(d.scan);
  else if (d.simulasi) { if (S.stopScan) { S.stopScan(); S.stopScan = null; } prosesAbsen(d.simulasi + '.demo'); }
  else if (d.lapor) { if (LAP.id !== d.lapor) for (const k in LAP) delete LAP[k]; sheetLapor(d.lapor); }
  else if (d.nilai) { simpanIsianLap(); const [k, v] = d.nilai.split(':'); LAP.nilai[k] = +v; const sc = sheet.querySelector('.sheet').scrollTop; sheetLapor(LAP.id); sheet.querySelector('.sheet').scrollTop = sc; }
  else if (d.kirim) kirimLaporan(d.kirim, b);
  else if (d.refresh !== undefined) { await muatSemua(); render(); toast('Data diperbarui'); }
  else if (d.logout !== undefined) { await api.logout(); S.tab = 'home'; viewLogin(); }
});

/* ============ Mulai ============ */
(async () => {
  app.innerHTML = '<div class="spin">Memuat…</div>';
  try {
    if (await api.sudahLogin()) { await muatSemua(); render(); } else viewLogin();
  } catch (e) { viewLogin(e.message); }
})();
