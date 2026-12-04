import './guru.css';
import './app.css';
import './sambut.css';
import { tampilSambut, sudahDisambut } from './sambut.js';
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

function tampilLogin(err = '') {
  layarMasuk(`<h1>Assalamu'alaikum</h1><p class="sub">Masuk untuk Ustadz/Ustadzah dan Wali Qumahir</p>
    ${DEMO ? '<div class="demo-bar">Mode demo — isi nomor apa saja & PIN 6 digit (mis. 123456)</div>' : ''}
    ${GOOGLE_AKTIF ? `<button class="btn btn-google" data-google="1">${ikonG}<span>Masuk dengan Google</span></button>
      <div class="atau"><span>atau dengan nomor WhatsApp</span></div>` : ''}
    <form id="fLogin" class="glass card" style="padding:16px">
      <label class="fld"><span>Nomor WhatsApp</span><input name="wa" inputmode="tel" autocomplete="tel" placeholder="08xx xxxx xxxx" required></label>
      <label class="fld"><span>PIN (6 digit)</span><input name="pin" class="pin" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password" required></label>
      <button class="btn gold" type="submit">Masuk</button>
      <div class="msg-err">${esc(err)}</div>
    </form>
    <p class="note">Ustadz/Ustadzah masuk dengan Google. Belum punya akun atau lupa PIN? Hubungi admin Qumahir lewat WhatsApp.</p>`);
  $('#fLogin').onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target), b = e.target.querySelector('button');
    if (normalWA(f.get('wa')).length < 10) return tampilLogin('Nomor WA belum lengkap');
    b.disabled = true; b.textContent = 'Memeriksa…';
    try { await api.login(f.get('wa'), f.get('pin')); await setelahLogin(); }
    catch (er) { tampilLogin(er.message); }
  };
}
const ikonG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 12.2c0 4.4-3.1 7.8-8 7.8a8 8 0 1 1 5.5-13.8"/><path d="M12.5 12H20"/></svg>';

async function setelahLogin() {
  layarMasuk('<p class="note" style="padding:40px 0">Memeriksa akun…</p>');
  CTX.peran = (await api.peranSaya()).filter((p) => p === 'guru' || p === 'wali');
  if (!CTX.peran.length) {
    await api.logout();
    return tampilLogin('Akun ini belum terdaftar di Qumahir. Hubungi admin untuk didaftarkan.');
  }
  const pilih = peranTersimpan();
  if (CTX.peran.length === 1) return masukSebagai(CTX.peran[0]);
  if (pilih && CTX.peran.includes(pilih)) return masukSebagai(pilih);
  tampilPilihPeran();
}

function tampilPilihPeran() {
  layarMasuk(`<h1>Masuk sebagai</h1><p class="sub">Akun Antum terdaftar di dua peran. Bisa diganti kapan saja dari menu Profil.</p>
    <button class="glass card pilihperan" data-peran="guru"><div class="tico t1">${ikonGuru}</div>
      <div><b>Ustadz / Ustadzah</b><small>Jadwal mengajar, RPP, laporan, ujroh</small></div></button>
    <button class="glass card pilihperan" data-peran="wali"><div class="tico t2">${ikonWali}</div>
      <div><b>Wali murid</b><small>Jadwal ananda, QR absen, laporan & rapor, pembayaran</small></div></button>
    <button class="btn ghost" data-keluar="1">Keluar</button>`);
}
const ikonGuru = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6.5C6.5 5 9.5 5 12 6.5 14.5 5 17.5 5 20 6.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0z"/><path d="M12 6.5V19"/></svg>';
const ikonWali = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2.2"/><path d="M3.5 19c.8-3.4 3-5 5.5-5s4.7 1.6 5.5 5M14.5 15.5c.8-.9 1.6-1.3 2.5-1.3 1.8 0 3.2 1.3 3.7 3.8"/></svg>';

async function masukSebagai(peran) {
  simpanPeran(peran);
  if (peran === 'wali') {
    return layarMasuk(`<h1>Tampilan Wali</h1><p class="sub">Sedang kami siapkan, insyaAllah segera hadir: jadwal ananda, QR absen, laporan & rapor.</p>
      ${CTX.peran.includes('guru') ? '<button class="btn gold" data-peran="guru">Masuk sebagai Ustadz/Ustadzah</button>' : ''}
      <button class="btn ghost" data-keluar="1">Keluar</button>`);
  }
  layarMasuk('<p class="note" style="padding:40px 0">Memuat data…</p>');
  setData(await CTX.muat());
  CTX.ready = true;
  document.body.classList.remove('masuk');
  if (DEMO) document.body.classList.add('demo');
  render();
}

document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-google],[data-peran],[data-keluar],[data-gantiperan]');
  if (!b) return;
  const d = b.dataset;
  if (d.google) {
    b.disabled = true;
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
    // Layar sambutan penuh hanya untuk kunjungan pertama; ?sambut di URL untuk melihatnya lagi.
    if (!sudahDisambut() || /[?&]sambut/.test(location.search)) tampilSambut({});
  }
  catch (e) { tampilLogin(e.message); }
})();
