// Layar sambutan sebelum login: intro logo + 3 slide ilustrasi berlapis (parallax).
// Ditampilkan penuh hanya pada kunjungan pertama (localStorage 'qm-sambut').
import { WA_ADMIN } from './config.js';

const KUNCI = 'qm-sambut';
export const sudahDisambut = () => { try { return localStorage.getItem(KUNCI) === '1'; } catch { return false; } };
const tandai = () => { try { localStorage.setItem(KUNCI, '1'); } catch {} };

// Palet: langit parchment, lapisan teal makin gelap ke depan, aksen amber (warna logo).
const C = { far: '#BFD6CF', mid: '#5E948D', near: '#145457', fg: '#062B2F', amber: '#F0A202', soft: '#F6C766', ink: '#02494F', paper: '#F6F0E2' };

// Rub el hizb (dua persegi bertumpuk 45°) — pengganti "matahari" di referensi.
const rub = (x, y, r, fill, op = 1, cls = '') => `<g transform="translate(${x} ${y})" opacity="${op}"><g class="${cls}">
  <rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="${fill}"/>
  <rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="${fill}" transform="rotate(45)"/>
  <circle r="${r * 0.42}" fill="${C.paper}" opacity=".9"/></g></g>`;

// Siluet anak tanpa wajah (kepala + badan), opsional peci/kerudung.
const anak = (x, y, s = 1, kerudung = false, fill = C.fg) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}">
  ${kerudung ? '<path d="M-8 -13 Q0 -27 8 -13 L10 -4 L-10 -4Z"/>' : '<circle cy="-15" r="6.5"/><rect x="-6" y="-23" width="12" height="4" rx="1"/>'}
  <path d="M-11 6 Q-11 -6 0 -7 Q11 -6 11 6Z"/></g>`;

const rehal = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-12 6 L12 -6 M-12 -6 L12 6" stroke="${C.amber}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M-14 -8 Q-7 -13 0 -8 Q7 -13 14 -8 L14 -4 Q7 -9 0 -4 Q-7 -9 -14 -4Z" fill="${C.paper}"/></g>`;

const lentera = (x, y, tali = 0) => `<g transform="translate(${x} ${y})">
  ${tali ? `<line y1="${-tali}" y2="-9" stroke="${C.ink}" stroke-width="1"/>` : ''}
  <path d="M-3 -9 H3 L5 -5 H-5Z" fill="${C.ink}"/>
  <path d="M-5 -5 H5 Q7 3 4 9 H-4 Q-7 3 -5 -5Z" fill="${C.amber}"/>
  <circle r="11" fill="${C.soft}" opacity=".28"/></g>`;

const ly = (d, isi) => `<g class="ly" data-d="${d}"><g class="in" style="--d:${d}">${isi}</g></g>`;

const SCENES = [
  // 1. Rumah — kampung, masjid di kejauhan, jalan setapak menuju rumah.
  ly(0.15, `${rub(312, 96, 20, C.amber, 1, 'putar')}
    <rect x="40" y="70" width="64" height="12" rx="6" fill="#E9DEC6"/><rect x="62" y="58" width="40" height="12" rx="6" fill="#E9DEC6"/>`) +
  ly(0.3, `<path d="M0 222 C60 176 120 204 172 186 C232 162 292 196 390 166 V340 H0Z" fill="${C.far}"/>`) +
  ly(0.45, `<path d="M0 256 C70 214 140 248 200 232 C260 214 320 242 390 220 V340 H0Z" fill="${C.mid}"/>
    <g fill="${C.mid}"><rect x="246" y="196" width="50" height="30"/><path d="M246 198 Q271 160 296 198Z"/><rect x="304" y="164" width="8" height="62"/><path d="M302 166 L308 150 L314 166Z"/></g>
    <path d="M271 166 v-10" stroke="${C.mid}" stroke-width="2"/>`) +
  ly(0.65, `<g fill="${C.near}">
      <path d="M0 300 V262 C30 252 60 262 96 272 C120 280 140 290 150 300Z"/>
      <rect x="22" y="246" width="34" height="26"/><path d="M16 248 L39 228 L62 248Z"/>
      <rect x="72" y="256" width="30" height="22"/><path d="M66 258 L87 240 L108 258Z"/>
      <path d="M390 296 V250 C360 248 330 262 300 276 C284 284 272 292 266 300Z"/>
      <rect x="318" y="238" width="36" height="28"/><path d="M312 240 L336 218 L360 240Z"/>
      <circle cx="292" cy="262" r="14"/><circle cx="128" cy="270" r="12"/></g>
    <g fill="${C.amber}"><rect x="31" y="254" width="6" height="7" rx="1"/><rect x="42" y="254" width="6" height="7" rx="1"/>
      <rect x="81" y="263" width="5" height="6" rx="1"/><rect x="328" y="246" width="6" height="8" rx="1"/><rect x="340" y="246" width="6" height="8" rx="1"/></g>`) +
  ly(0.85, `<path d="M150 340 C168 318 214 312 210 296 C206 282 178 280 186 268 C192 260 204 258 214 256 L216 259 C208 262 198 266 196 272 C192 282 222 286 224 300 C226 318 196 326 200 340Z" fill="${C.amber}"/>
    <path d="M0 340 V292 C40 288 80 304 120 314 C150 322 168 332 172 340Z M390 340 V286 C346 292 300 308 262 320 C240 327 228 334 224 340Z" fill="#0B3F42"/>`) +
  ly(1, `<path d="M0 324 C70 312 130 334 195 328 C262 322 330 336 390 318 V340 H0Z" fill="${C.fg}"/>`),

  // 2. Halaqah — masjid saat senja, lentera, lingkaran anak dengan rehal.
  ly(0.15, `<circle cx="195" cy="200" r="86" fill="${C.soft}" opacity=".45"/>${rub(195, 92, 12, C.amber, 0.9, 'putar')}`) +
  ly(0.3, `<path d="M0 248 C80 222 150 240 200 230 C260 218 320 236 390 220 V340 H0Z" fill="${C.far}"/>`) +
  ly(0.5, `<g fill="#2D6E6A">
      <rect x="128" y="206" width="134" height="80"/><path d="M134 208 Q195 120 256 208Z"/>
      <rect x="96" y="150" width="12" height="136"/><path d="M93 152 L102 128 L111 152Z"/>
      <rect x="282" y="150" width="12" height="136"/><path d="M279 152 L288 128 L297 152Z"/></g>
    <path d="M195 148 v-16" stroke="#2D6E6A" stroke-width="2.5"/>
    <path d="M190 128 a6 6 0 1 0 10 -5 a5 5 0 1 1 -10 5Z" fill="${C.amber}"/>
    <path d="M182 286 V256 Q195 236 208 256 V286Z" fill="${C.soft}"/>
    <g fill="${C.soft}" opacity=".85"><path d="M146 246 v-12 q8 -12 16 0 v12Z"/><path d="M228 246 v-12 q8 -12 16 0 v12Z"/></g>`) +
  ly(0.7, `${lentera(46, 58, 58)}${lentera(344, 74, 74)}${lentera(78, 40, 40)}`) +
  ly(0.85, `<path d="M0 340 V300 C90 280 300 280 390 300 V340Z" fill="#0B3F42"/>
    <ellipse cx="195" cy="312" rx="62" ry="12" fill="${C.amber}" opacity=".18"/>
    ${anak(150, 306, 1)}${anak(176, 296, 0.92, true)}${anak(214, 296, 0.92)}${anak(240, 306, 1, true)}${anak(195, 318, 1.1)}
    ${rehal(195, 304, 0.8)}`) +
  ly(1, `<path d="M0 328 C80 320 140 336 200 332 C270 328 330 338 390 326 V340 H0Z" fill="${C.fg}"/>`),

  // 3. Progres — jalur lentera menanjak Ta'rif → Tahfidz, mushaf di atas rehal.
  ly(0.15, `${rub(300, 40, 14, C.amber, 0.9, 'putar')}
    <g fill="${C.amber}" opacity=".7"><circle cx="60" cy="64" r="2"/><circle cx="120" cy="40" r="1.6"/><circle cx="250" cy="52" r="1.8"/><circle cx="196" cy="86" r="1.4"/></g>`) +
  ly(0.3, `<path d="M0 262 C70 244 110 232 160 210 C220 182 270 150 330 128 C356 118 374 112 390 108 V340 H0Z" fill="${C.far}"/>`) +
  ly(0.5, `<path d="M0 286 C80 270 150 262 220 236 C280 214 330 196 390 186 V340 H0Z" fill="${C.mid}"/>`) +
  ly(0.7, `<path d="M58 300 C110 292 140 272 176 250 C214 226 250 208 290 186 C310 175 324 166 334 158" stroke="${C.amber}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/>
    ${lentera(84, 288)}${lentera(170, 252)}${lentera(252, 206)}${lentera(330, 158)}
    <g font-family="Reem Kufi, sans-serif" font-size="12.5" font-weight="700" fill="${C.ink}" text-anchor="middle">
      <text x="84" y="268">Ta'rif</text><text x="170" y="232">Tartil</text><text x="252" y="186">Tahsin</text><text x="326" y="138">Tahfidz</text></g>`) +
  ly(0.85, `<path d="M0 340 V306 C60 298 120 314 170 324 C190 328 200 334 204 340Z" fill="#0B3F42"/>
    <g transform="translate(300 300)">${rehal(0, 0, 2.2)}</g>`) +
  ly(1, `<path d="M0 326 C80 316 150 334 210 330 C280 326 330 336 390 322 V340 H0Z" fill="${C.fg}"/>`),
];

const TEKS = [
  ['LES QUR\'AN DI RUMAH', 'Ngaji di rumah, ustadz yang datang', 'Guru terverifikasi Qumahir datang ke rumah atau mengajar online, sesuai jadwal ananda.'],
  ['HALAQAH QUMAHIR', 'Belajar bersama di halaqah', 'Maksimal 5 anak sekelompok, dekat rumah, dibimbing ustadz/ustadzah pilihan.'],
  ['PROGRES TERUKUR', 'Pantau setiap langkah ananda', 'Dari Ta\'rif hingga Tahfidz — laporan tiap sesi dan rapor otomatis untuk wali.'],
];

export function tampilSambut({ onMasuk, intro = true }) {
  const el = document.createElement('div');
  el.className = 'sambut' + (intro ? ' intro' : '');
  el.innerHTML = `
    <div class="sb-logo"><svg class="sb-rub" viewBox="-45 -45 90 90" aria-hidden="true">${rub(0, 0, 30, C.amber, 1, 'putar')}</svg>
      <img class="sb-icon" src="assets/logo-icon.png" alt=""><img class="sb-word" src="assets/logo-word.png" alt="Qumahir"></div>
    <div class="sb-teks">${TEKS.map(([e, h, p], i) => `<div class="sb-t${i ? '' : ' on'}" data-i="${i}"><small>${e}</small><h2>${h}</h2><p>${p}</p></div>`).join('')}</div>
    <div class="sb-scene">${SCENES.map((s, i) => `<svg class="sc" data-i="${i}" viewBox="0 -60 390 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`).join('')}</div>
    <div class="sb-bawah">
      <div class="sb-dots">${TEKS.map((_, i) => `<button data-dot="${i}" aria-label="Slide ${i + 1}" class="${i ? '' : 'on'}"></button>`).join('')}</div>
      <button class="btn gold" data-sb="masuk">Masuk</button>
      <a class="btn sb-garis" href="https://wa.me/${WA_ADMIN}?text=${encodeURIComponent('Assalamu\'alaikum, saya ingin cek ngaji gratis untuk ananda di Qumahir.')}" target="_blank" rel="noopener">Cek ngaji gratis</a>
    </div>`;
  document.body.appendChild(el);

  const scenes = [...el.querySelectorAll('.sc')];
  const lapis = scenes.map((s) => [...s.querySelectorAll('.ly')].map((g) => [g, +g.dataset.d]));
  let cur = 0, dx = 0, W = el.clientWidth || 390;

  const atur = (anim) => {
    scenes.forEach((s, i) => {
      const base = (i - cur) * W + dx;
      s.style.opacity = Math.max(0, 1 - Math.abs(base) / W).toFixed(3);
      s.style.zIndex = i === cur ? 2 : 1;
      lapis[i].forEach(([g, d]) => {
        g.style.transition = anim ? 'transform .6s cubic-bezier(.2,.8,.2,1)' : 'none';
        g.style.transform = `translateX(${(base * (0.35 + d * 0.65)).toFixed(1)}px)`;
      });
      s.style.transition = anim ? 'opacity .6s ease' : 'none';
    });
    el.querySelectorAll('.sb-t').forEach((t) => t.classList.toggle('on', +t.dataset.i === cur));
    el.querySelectorAll('[data-dot]').forEach((b) => b.classList.toggle('on', +b.dataset.dot === cur));
  };
  const ke = (i) => { cur = Math.max(0, Math.min(SCENES.length - 1, i)); dx = 0; atur(true); };
  atur(false);

  // Geser (sentuh/mouse) dengan efek parallax langsung mengikuti jari.
  let x0 = null;
  const area = el.querySelector('.sb-scene');
  const mulai = (e) => { x0 = e.clientX; W = el.clientWidth || W; };
  const gerak = (e) => {
    if (x0 === null) return;
    dx = e.clientX - x0;
    if ((cur === 0 && dx > 0) || (cur === SCENES.length - 1 && dx < 0)) dx *= 0.3;
    atur(false);
  };
  const selesai = () => {
    if (x0 === null) return;
    const ambang = W * 0.18;
    x0 = null;
    if (dx < -ambang) ke(cur + 1); else if (dx > ambang) ke(cur - 1); else ke(cur);
  };
  [area, el.querySelector('.sb-teks')].forEach((a) => {
    a.addEventListener('pointerdown', mulai);
    a.addEventListener('pointermove', gerak);
    a.addEventListener('pointerup', selesai);
    a.addEventListener('pointercancel', selesai);
    a.addEventListener('pointerleave', selesai);
  });
  el.addEventListener('click', (e) => {
    const t = e.target.closest('[data-dot],[data-sb]');
    if (!t) return;
    if (t.dataset.dot) ke(+t.dataset.dot);
    if (t.dataset.sb === 'masuk') { tandai(); el.classList.add('pergi'); setTimeout(() => el.remove(), 550); onMasuk && onMasuk(); }
  });
  addEventListener('resize', () => { W = el.clientWidth || W; atur(false); });

  if (intro) setTimeout(() => el.classList.remove('intro'), 1500);
  return el;
}
