import './guru.css';
import './app.css';
import { WA_ADMIN } from './config.js';
import { api, DEMO, GOOGLE_AKTIF, normalWA, URL_AWAL } from './data/api.js';
import { muatData } from './data/peta.js';
import { CTX, setData, render } from './ui.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KUNCI_PERAN = 'qm-peran';
const simpanPeran = (p) => { try { p ? localStorage.setItem(KUNCI_PERAN, p) : localStorage.removeItem(KUNCI_PERAN); } catch {} };
const peranTersimpan = () => { try { return localStorage.getItem(KUNCI_PERAN); } catch { return null; } };

CTX.DEMO = DEMO;
CTX.api = api;
CTX.peran = [];
CTX.muat = async () => { const d = await muatData(api, DEMO); CTX.RPPK = d.RPPK; return d; };
CTX.logout = async () => { await api.logout(); simpanPeran(null); CTX.ready = false; tampilLogin(); };

function layarMasuk(html) {
  CTX.ready = false;
  document.body.classList.add('masuk');
  $('#nav').innerHTML = '';
  $('#view').innerHTML = `<div class="login">
    <div class="logo"><div class="mark glass"><img src="assets/logo-icon.png" alt=""></div><img class="word" src="assets/logo-word-white.png" alt="Qumahir"></div>
    ${html}</div>`;
}

// Tombol akun contoh hanya di jalur uji / lokal.
const JALUR_UJI = /^(uji\.|localhost|127\.)/.test(location.hostname);
const AKUN_DEMO = {
  admin: ['demo-owner-01@demo.qumahir.id', 'admin'],
  guru: ['demo-guru-11@demo.qumahir.id', 'guru'],
  wali: ['6281000000021@wa.qumahir.id', 'wali'],
};
const ik = {
  hp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18h3"/></svg>',
  kunci: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2"/></svg>',
  mata: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>',
  panah: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  g: '<svg width="26" height="26" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
};

// Peran yang dipilih di layar login: wali (nomor WA + PIN), guru & admin (Google).
const KUNCI_LOGIN = 'qm-login-peran';
let peranLogin = (() => { try { return localStorage.getItem(KUNCI_LOGIN) || 'wali'; } catch { return 'wali'; } })();
let adminPakaiWA = false;
const ikPeran = {
  wali: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2.2"/><path d="M3.5 19c.8-3.4 3-5 5.5-5s4.7 1.6 5.5 5M14.5 15.5c.8-.9 1.6-1.3 2.5-1.3 1.8 0 3.2 1.3 3.7 3.8"/></svg>',
  guru: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 6.5C6.5 5 9.5 5 12 6.5 14.5 5 17.5 5 20 6.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0z"/><path d="M12 6.5V19"/></svg>',
  admin: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.5" y="4" width="17" height="13" rx="2.5"/><path d="M8 21h8M12 17v4M7.5 13l3-3 2.5 2 4-4.5"/></svg>',
};
const NAMA_PERAN = { wali: 'Wali', guru: 'Ustadz', admin: 'Admin' };
const mintaPeran = (p) => { try { sessionStorage.setItem('qm-minta', p); } catch {} };
const ambilMinta = () => { try { const p = sessionStorage.getItem('qm-minta'); sessionStorage.removeItem('qm-minta'); return p; } catch { return null; } };
function tampilBedaPeran(minta) {
  const ada = CTX.peran.map((p) => `<button class="btn gold" data-peran="${p}">Masuk sebagai ${p === 'guru' ? 'Ustadz/Ustadzah' : p === 'wali' ? 'Wali' : 'Admin'}</button>`).join('');
  layarMasuk(`<h1>Bukan akun ${NAMA_PERAN[minta]}</h1>
    <p class="sub">Akun yang Antum pakai tidak terdaftar sebagai ${NAMA_PERAN[minta]}. Keluar lalu masuk dengan akun ${NAMA_PERAN[minta]}, atau lanjutkan dengan peran yang ada.</p>
    <button class="btn" data-keluar="1">Keluar & ganti akun</button>${ada}`);
}

function tampilLogin(err = '') {
  CTX.ready = false;
  document.body.classList.add('masuk');
  $('#nav').innerHTML = '';
  const waLupa = `https://wa.me/${WA_ADMIN}?text=${encodeURIComponent("Assalamu'alaikum admin Qumahir, saya lupa PIN / belum punya akun.")}`;
  const pakaiWA = peranLogin === 'wali' || (peranLogin === 'admin' && adminPakaiWA) || !GOOGLE_AKTIF;
  const formWA = `<form id="fLogin" class="lg-form" novalidate>
      <label class="lg-in"><span class="ic">${ik.hp}</span><input name="wa" inputmode="tel" autocomplete="tel" placeholder="Nomor WhatsApp" required></label>
      <label class="lg-in"><span class="ic">${ik.kunci}</span><input name="pin" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password" placeholder="PIN 6 digit" required>
        <button type="button" class="lg-mata" data-mata="1" aria-label="Tampilkan PIN">${ik.mata}</button></label>
      <div class="lg-baris"><span>${peranLogin === 'admin' ? '<a href="#" data-adminwa="0">Pakai Google</a>' : ''}</span><a href="${waLupa}" target="_blank" rel="noopener">Lupa PIN?</a></div>
      <button class="lg-btn" type="submit"><span>Masuk</span><i>${ik.panah}</i></button>
    </form>`;
  const formGoogle = `<div class="lg-form">
      <button class="lg-btn lg-g" data-google="1"><b>${ik.g}</b><span>Masuk dengan Google</span><i>${ik.panah}</i></button>
      <p class="lg-cat">${peranLogin === 'guru' ? 'Gunakan Gmail yang didaftarkan admin Qumahir.' : 'Akun admin & owner masuk dengan Gmail terdaftar.'}</p>
      ${peranLogin === 'admin' ? '<a href="#" class="lg-link" data-adminwa="1">Masuk dengan nomor WA</a>' : ''}
    </div>`;
  $('#view').innerHTML = `<div class="lg">
    <div class="lg-tile"><img src="assets/logo-icon.png" alt="Qumahir"></div>
    <h1 class="lg-h">Assalamu'alaikum</h1>
    <p class="lg-sub">MASUK SEBAGAI ${NAMA_PERAN[peranLogin].toUpperCase()}</p>
    ${DEMO ? '<div class="demo-bar">Mode demo — isi nomor apa saja & PIN 6 digit (mis. 123456)</div>' : ''}
    ${pakaiWA ? formWA : formGoogle}
    <div class="msg-err">${esc(err)}</div>
    ${JALUR_UJI ? `<button class="lg-coba" data-demo="${peranLogin}">Coba akun contoh ${NAMA_PERAN[peranLogin]}</button>` : ''}
    <div class="lg-atau"><span>MASUK SEBAGAI</span></div>
    <div class="lg-sos">${['wali', 'guru', 'admin'].map((p) => `<button class="lg-peran ${p === peranLogin ? 'on' : ''}" data-pilihlogin="${p}" aria-pressed="${p === peranLogin}">
      <span class="bul">${ikPeran[p]}</span><span class="lbl">${NAMA_PERAN[p]}</span></button>`).join('')}</div>
    <p class="lg-kaki">NGAJI <b>•</b> TUMBUH <b>•</b> BERKAH</p>
  </div>`;
  const f = $('#fLogin');
  if (f) {
    f.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target), b = e.target.querySelector('.lg-btn span');
      if (normalWA(fd.get('wa')).length < 10) return tampilLogin('Nomor WA belum lengkap');
      if (String(fd.get('pin')).length < 6) return tampilLogin('PIN harus 6 digit');
      b.textContent = 'Memeriksa…'; e.target.querySelector('.lg-btn').disabled = true;
      simpanPeran(peranLogin); mintaPeran(peranLogin);
      try { await api.login(fd.get('wa'), fd.get('pin')); await setelahLogin(); }
      catch (er) { tampilLogin(er.message); }
    };
    $('[data-mata]').onclick = (e) => {
      const i = $('#fLogin [name=pin]'); i.type = i.type === 'password' ? 'text' : 'password';
      e.currentTarget.classList.toggle('on', i.type === 'text');
    };
  }
}
const ikonG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 12.2c0 4.4-3.1 7.8-8 7.8a8 8 0 1 1 5.5-13.8"/><path d="M12.5 12H20"/></svg>';

async function setelahLogin() {
  layarMasuk('<p class="note" style="padding:40px 0">Memeriksa akun…</p>');
  const semua = await api.peranSaya();
  CTX.peran = semua.filter((p) => p === 'guru' || p === 'wali');
  if (semua.includes('admin') || semua.includes('owner')) CTX.peran.push('admin');
  if (!CTX.peran.length) {
    await api.logout();
    return tampilLogin('Akun ini belum terdaftar di Qumahir. Hubungi admin untuk didaftarkan.');
  }
  // Peran yang dipilih di layar login tapi tidak dimiliki akun ini → beri tahu, jangan diam-diam masuk peran lain.
  const minta = ambilMinta();
  if (minta && !CTX.peran.includes(minta)) return tampilBedaPeran(minta);
  const pilih = peranTersimpan();
  if (CTX.peran.length === 1) return masukSebagai(CTX.peran[0]);
  if (pilih && CTX.peran.includes(pilih)) return masukSebagai(pilih);
  tampilPilihPeran();
}

const ikonAdmin = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="4" width="17" height="13" rx="2.5"/><path d="M8 21h8M12 17v4M7.5 13l3-3 2.5 2 4-4.5"/></svg>';
function tampilPilihPeran() {
  const opsi = {
    guru: `<button class="glass card pilihperan" data-peran="guru"><div class="tico t1">${ikonGuru}</div>
      <div><b>Ustadz / Ustadzah</b><small>Jadwal mengajar, RPP, laporan, ujroh</small></div></button>`,
    wali: `<button class="glass card pilihperan" data-peran="wali"><div class="tico t2">${ikonWali}</div>
      <div><b>Wali murid</b><small>Jadwal ananda, QR absen, laporan & rapor, pembayaran</small></div></button>`,
    admin: `<button class="glass card pilihperan" data-peran="admin"><div class="tico t1">${ikonAdmin}</div>
      <div><b>Admin / Owner</b><small>Keluarga & kelas, pembayaran, pantau sesi, ujroh</small></div></button>`,
  };
  layarMasuk(`<h1>Masuk sebagai</h1><p class="sub">Akun Antum terdaftar di beberapa peran. Bisa diganti kapan saja.</p>
    ${CTX.peran.map((p) => opsi[p]).join('')}
    <button class="btn ghost" data-keluar="1">Keluar</button>`);
}
const ikonGuru = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6.5C6.5 5 9.5 5 12 6.5 14.5 5 17.5 5 20 6.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0z"/><path d="M12 6.5V19"/></svg>';
const ikonWali = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2.2"/><path d="M3.5 19c.8-3.4 3-5 5.5-5s4.7 1.6 5.5 5M14.5 15.5c.8-.9 1.6-1.3 2.5-1.3 1.8 0 3.2 1.3 3.7 3.8"/></svg>';

async function masukSebagai(peran) {
  simpanPeran(peran);
  if (peran === 'admin') { location.href = 'admin.html'; return; }
  if (peran === 'wali') { location.href = 'wali.html'; return; }
  layarMasuk('<p class="note" style="padding:40px 0">Memuat data…</p>');
  setData(await CTX.muat());
  CTX.ready = true;
  document.body.classList.remove('masuk');
  if (DEMO) document.body.classList.add('demo');
  render();
}

document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-google],[data-peran],[data-keluar],[data-gantiperan],[data-demo],[data-pilihlogin],[data-adminwa]');
  if (!b) return;
  const d = b.dataset;
  if (d.pilihlogin) {
    peranLogin = d.pilihlogin; adminPakaiWA = false;
    try { localStorage.setItem(KUNCI_LOGIN, peranLogin); } catch {}
    return tampilLogin();
  }
  if (d.adminwa !== undefined) { e.preventDefault(); adminPakaiWA = d.adminwa === '1'; return tampilLogin(); }
  if (d.demo) {
    const [email, peran] = AKUN_DEMO[d.demo];
    b.disabled = true; b.textContent = '…';
    try { await api.loginEmail(email, '123456'); simpanPeran(peran); mintaPeran(peran); await setelahLogin(); }
    catch (er) { tampilLogin(er.message); }
  } else if (d.google) {
    b.disabled = true; simpanPeran(peranLogin); mintaPeran(peranLogin);
    try { await api.loginGoogle(); if (DEMO) await setelahLogin(); } catch (er) { tampilLogin(er.message); }
  } else if (d.peran) masukSebagai(d.peran);
  else if (d.keluar) CTX.logout();
  else if (d.gantiperan) { simpanPeran(null); tampilPilihPeran(); }
});

// Jika login Google ditolak (Gmail belum didaftarkan admin), Supabase mengembalikan error di URL.
function errorDariURL() {
  const q = new URLSearchParams(URL_AWAL);
  const e = q.get('error_description') || q.get('error');
  if (!e) return null;
  history.replaceState(null, '', location.pathname);
  return /terdaftar|403|signup|not allowed/i.test(e)
    ? 'Gmail ini belum terdaftar di Qumahir. Hubungi admin untuk didaftarkan.' : e.replace(/\+/g, ' ');
}

(async () => {
  const salah = errorDariURL();
  if (salah) return tampilLogin(salah);
  try {
    if (await api.sudahLogin()) return await setelahLogin();
    tampilLogin();
  }
  catch (e) { tampilLogin(e.message); }
})();
