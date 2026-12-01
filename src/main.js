import './guru.css';
import './app.css';
import { api, DEMO, normalWA } from './data/api.js';
import { muatData } from './data/peta.js';
import { CTX, setData, render } from './ui.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

CTX.DEMO = DEMO;
CTX.api = api;
CTX.muat = async () => { const d = await muatData(api, DEMO); CTX.RPPK = d.RPPK; return d; };
CTX.logout = async () => { await api.logout(); CTX.ready = false; tampilLogin(); };

function tampilLogin(err = '') {
  document.body.classList.add('masuk');
  $('#nav').innerHTML = '';
  $('#view').innerHTML = `<div class="login">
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
    if (normalWA(f.get('wa')).length < 10) return tampilLogin('Nomor WA belum lengkap');
    b.disabled = true; b.textContent = 'Memeriksa…';
    try { await api.login(f.get('wa'), f.get('pin')); await masuk(); }
    catch (er) { tampilLogin(er.message); }
  };
}

async function masuk() {
  $('#view').innerHTML = '<p class="note" style="padding:60px 0">Memuat data…</p>';
  setData(await CTX.muat());
  CTX.ready = true;
  document.body.classList.remove('masuk');
  if (DEMO) document.body.classList.add('demo');
  render();
}

(async () => {
  try { (await api.sudahLogin()) ? await masuk() : tampilLogin(); }
  catch (e) { tampilLogin(e.message); }
})();
