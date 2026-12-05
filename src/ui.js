// =====================================================================
// QUMAHIR · Aplikasi Guru — tampilan (dipindahkan dari pratinjau yang disepakati)
// Data inti (jadwal, murid, RPP, absen, laporan, ujroh, ajuan) datang dari CTX.api;
// konten komunitas (tantangan, doa, Ruang) masih contoh dan hanya tampil di mode demo.
// =====================================================================
import { pindaiQR } from './qr.js';

export const CTX = { ready: false, DEMO: true, api: null, RPPK: {}, UJROH: [], stopScan: null, muat: null, logout: null };

/* ===== DATA CONTOH (nanti dari Google Sheets) ===== */
let GURU={};
const MARHALAH=[
 {n:'Mubtadi',a:'Pengajar pemula',req:[['Lolos seleksi bacaan & pedagogi',1],['Pelatihan dasar Qumahir',1],['Pelatihan perlindungan anak',1]]},
 {n:'Mutawassith',a:'Pengajar menengah',req:[['50 sesi tuntas',1],['Bintang minimal 4,5',1],['Ujian kompetensi tingkat 1',1]]},
 {n:'Mutqin',a:'Pengajar mantap',req:[['150 sesi tuntas',0,'128/150'],['Bintang minimal 4,7',1],['Ujian kompetensi tingkat 2',0],['Unggah sertifikat tahsin atau syahadah',0]]},
 {n:'Mahir',a:'Pengajar ahli',req:[['300 sesi tuntas',0],['Bintang minimal 4,8',0],['Ujian kompetensi tingkat 3',0],['Syahadah hafalan/sanad',0]]},
 {n:'Murabbi',a:'Pembina guru',req:[['Membina minimal 3 guru',0],['Pelatihan supervisor',0],['Rekomendasi tim kurikulum',0]]}
];
let MURID=[];
/* Peta perjalanan belajar (titik kumulatif pertemuan, estimasi ritme Middle).
   Ta'rif 27 sesi (tier Middle kurikulum), Tartil 24, Tahsin 24, Tahfidz Juz 30 ±40 — angka rancangan. */
const JOURNEY=[{n:'Ta’rif',at:0,ic:'alif'},{n:'Tartil',at:27,ic:'wave'},{n:'Tahsin',at:51,ic:'spark'},{n:'Tahfidz',at:75,ic:'heart'},{n:'Juz 30',at:115,ic:'crown'}];
const TZ='Asia/Jakarta';
const iso=d=>d.toLocaleDateString('en-CA',{timeZone:TZ});
const today=new Date(iso(new Date())+'T00:00:00');
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
let JADWAL=[];
let SLOT=[];
const hitungSlot=()=>[1,2,3,4,5,6].flatMap(d=>['08:00','16:00','19:30'].map(t=>({tgl:iso(addD(today,d)),jam:t}))).filter(s=>!JADWAL.some(j=>j.tgl===s.tgl&&j.jam===s.jam)).slice(0,9);
const slotLbl=s=>{const d=new Date(s.tgl+'T00:00:00');return HARI[d.getDay()]+' '+d.getDate()+' · '+s.jam};
const jamLagi=j=>(new Date(j.tgl+'T'+j.jam+':00')-Date.now())/36e5;
let UB=null; /* formulir ubah jadwal */
/* Panduan sesi dari kurikulum (RPP otomatis) — contoh */
const RPP={
 Tartil:['Pembuka, doa & murajaah sesi lalu','Mad thabi’i: contoh & latihan','Tilawah An-Nas – Al-Falaq','Evaluasi & penguatan'],
 'Ta’rif':['Pembuka & murajaah huruf','Huruf bersambung ت–ث','Permainan kartu huruf','Evaluasi & penguatan'],
 Tahsin:['Pembuka & murajaah','Makhraj huruf halqi','Latihan bacaan ayat pilihan','Evaluasi & penguatan'],
 Tahfidz:['Murajaah hafalan lama','Setoran ayat baru','Tasmi’ & koreksi','Target pekan depan']
};
const rppOf=m=>(m&&CTX.RPPK[m.kelas_id])||RPP[m&&m.p]||RPP['Ta’rif'];
const KOMP=['Makhraj','Harakat','Mad','Kelancaran'];
const SKALA=['Perlu bimbingan','Berkembang','Baik','Mahir'];
const MEDIA=['Lagu makhraj halqi · Ust. Ahmad','Kartu mad','Game tebak huruf','Video contoh bacaan'];
const CEPAT=['MasyaAllah, bacaan makin lancar','Mohon diulang di rumah 5 menit/hari','Makhraj ع perlu latihan','Fokus ananda sangat baik'];
const CEPAT_ABSEN=['Kami sudah menunggu 15 menit','Mohon kabari bila berhalangan','Jadwal pengganti bisa dipilih di aplikasi'];
let LAP=null; /* formulir laporan aktif */
const byId=id=>JADWAL.find(j=>j.id===id);
const muridOf=n=>MURID.find(m=>m.n===n);
const menit=ms=>{const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};

const rupiah=n=>n>=1e6?'Rp'+(n/1e6).toFixed(2).replace('.',',').replace(/,?0+$/,'')+' Jt':'Rp'+n.toLocaleString('id-ID');
const bintang=()=>GURU.bintang.toFixed(1).replace('.',',');
const HARI=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];

/* ===== IKON ===== */
const I={
 home:'<path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z"/>',
 murid:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c2.3.1 4 1.6 4.5 4.3"/>',
 jadwal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',
 progres:'<path d="M5 19V13M10 19V9M15 19v-4M20 19V5"/>',
 profil:'<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.8 3.6-5.8 7-5.8s6.2 2 7 5.8"/>',
 wallet:'<rect x="3.5" y="6" width="17" height="13" rx="3"/><path d="M16 12.5h2M3.5 9.5h17"/>',
 star:'<path d="M12 4l2.4 5 5.4.7-4 3.7 1 5.4L12 16.3 7.2 18.8l1-5.4-4-3.7 5.4-.7z"/>',
 gift:'<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9v11M4 13h16M12 9c-2-4-6-3-5 0M12 9c2-4 6-3 5 0"/>',
 share:'<circle cx="17" cy="6" r="2.5"/><circle cx="7" cy="12" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M9.2 10.8l5.6-3.4M9.2 13.2l5.6 3.4"/>',
 user:'<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.8 3.6-5.8 7-5.8s6.2 2 7 5.8"/>',
 plus:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>',
 doc:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
 test:'<path d="M9 4h6M10 4v5l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V4"/><path d="M7.5 15h9"/>',
 upload:'<path d="M12 16V5M7.5 9.5L12 5l4.5 4.5M5 19h14"/>',
 bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/>',
 bank:'<path d="M4 10h16L12 5zM6 10v7M10 10v7M14 10v7M18 10v7M4 19h16"/>',
 out:'<path d="M14 5h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h9"/>',
 qr:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
 send:'<path d="M20 4L10 14M20 4l-6 16-4-6-6-4z"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
 bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 chat:'<path d="M5 18l-1 3 4-2h9a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v7"/>',
 alif:'<path d="M12 7c-2-1.5-5-2-8-1.5V18c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5.5c-3-.5-6 0-8 1.5zM12 7v12.5"/>',
 wave:'<path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/>',
 spark:'<path d="M12 3l2 6 6 2-6 2-2 7-2-7-6-2 6-2z"/>',
 heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
 crown:'<path d="M4 8l4 4 4-7 4 7 4-4-2 11H6z"/>'
};
const svg=(k,s=20,c='currentColor')=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="'+c+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>';

let tab='home', hariPilih=iso(today), modeKal='pekan';
const view=document.getElementById('view');
let PREPCEK={};
function prepList(j){const m=muridOf(j.murid),off=j.mode==='Offline';
  return [['Penampilan',['Memakai rompi Qumahir yang bersih & rapi','ID card Qumahir dipakai & terlihat','Pakaian sopan, rapi, menutup aurat','Badan bersih, tidak berbau rokok']],
   ['Perlengkapan',['Mushaf & buku Qumahir tahap '+m.p,'Media ajar: '+rppOf(m)[1],off?'Baterai HP cukup untuk absen QR/GPS & laporan':'Link kelas sudah dicek, tempat tenang & latar rapi']],
   ['Adab',[off?'Berangkat agar tiba 5 menit lebih awal':'Masuk kelas 5 menit lebih awal','Mengucap salam & hanya di ruang belajar']]];}
function prepCard(){
  const j=JADWAL.filter(x=>x.tgl===iso(today)&&x.status==='jadwal').sort((a,b)=>a.jam.localeCompare(b.jam))[0]; if(!j)return '';
  const mnt0=(new Date(j.tgl+'T'+j.jam+':00')-Date.now())/6e4; if(mnt0>60||mnt0<-15)return '';
  const L=prepList(j),all=L.flatMap(g=>g[1]),done=all.filter((s,i)=>PREPCEK[j.id+':'+i]).length,siap=done===all.length;
  const mnt=Math.round((new Date(j.tgl+'T'+j.jam+':00')-Date.now())/6e4),kapan=mnt>0&&mnt<=180?mnt+' menit lagi':'pukul '+j.jam;
  let k=0;
  return `<section class="glass prep ${siap?'siap':''}"><div class="phd">${svg('bell',18)}<b>Persiapan mengajar · ${j.murid} ${kapan}</b></div>
    <p class="lead" style="margin:6px 0 8px">${j.mode==='Offline'?'Home visit · '+muridOf(j.murid).jarak:'Kelas online'} · ${j.ket}</p>
    ${L.map(g=>`<div class="pgrp"><em>${g[0]}</em>${g[1].map(s=>{const id=j.id+':'+(k++);return `<button class="chk ${PREPCEK[id]?'y':''}" data-prep="${id}"><span class="ck ${PREPCEK[id]?'y':''}">${PREPCEK[id]?'✓':''}</span>${s}</button>`}).join('')}</div>`).join('')}
    <div class="bar" style="margin-top:10px"><i style="width:${done/all.length*100}%"></i></div>
    <div class="mmeta" style="margin:6px 0 0"><span>${siap?'MasyaAllah, siap berangkat':done+' dari '+all.length+' siap'}</span><span>${svg('chat',13)} juga via WhatsApp · 30 mnt sebelum</span></div>
    ${siap?`<button class="btn gold" data-mulai="${j.id}">${j.mode==='Offline'?'Berangkat & mulai sesi':'Masuk kelas'}</button>`:''}</section>`;}

/* ===== HOME ===== */
function pageHome(){
  const m=MARHALAH[GURU.marhalah-1];
  const tiles=[
    ['wallet','Ujroh bulan ini',rupiah(GURU.ujroh),rupiah(GURU.ujrohCair)+' sudah cair','ujroh'],
    ['star','Poin',GURU.poin.toLocaleString('id-ID'),'Tukar hadiah','poin'],
    ['gift','Referal',GURU.referal+' berhasil','Bonus '+rupiah(GURU.bonusRef),'referal'],
    ['murid','Murid aktif',GURU.murid,'2 kelas hari ini','murid']
  ];
  const shares=[['user','Poster profil saya','poster',1],['test','Link cek kemampuan','cek'],['murid','Ajak jadi murid','murid'],['plus','Ajak jadi guru','guru'],['doc','Poster resmi','resmi']];
  const jam=new Date().toLocaleTimeString('en-GB',{timeZone:TZ,hour:'2-digit'});
  const salam=jam<11?'Selamat pagi':jam<15?'Selamat siang':jam<18?'Selamat sore':'Selamat malam';
  return `
  <div class="hello"><small>Assalamu'alaikum,</small><h1>${GURU.gelar}<br><em>${GURU.nama.split(' ')[0]}</em></h1><p>${salam} · ${today.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p></div>
  <div class="heroWrap" id="heroWrap">
    <section class="hero">
      <img class="orn" src="assets/logo-icon-white.png" alt="">
      <div class="txt">
        <span class="lbl">Pengajar QUMAHIR · ${GURU.kota}</span>
        <h2>${GURU.nama.split(' ')[0]}<br><em>${GURU.nama.split(' ').slice(1).join(' ')}</em></h2>
        <div class="chips"><span class="chip g">${svg('star',13,'#241a00')} ${bintang()} · ${GURU.sesi} sesi</span><span class="chip w">Marhalah ${GURU.marhalah} · ${m.n}</span></div>
        <div class="acts"><button aria-label="Bagikan profil" data-share="poster">${svg('send',18)}</button><button aria-label="QR referal" data-open="referal">${svg('qr',18)}</button></div>
      </div>
      <img class="ph" src="${GURU.foto}" alt="Foto ${GURU.gelar} ${GURU.nama}">
    </section>
    <section class="hero alt">
      <img class="orn" src="assets/logo-icon-white.png" alt="">
      <div class="txt">
        <span class="lbl">Poster resmi · dari admin</span>
        <h2 style="font-size:25px">Ajak rekan<br><em>jadi pengajar</em></h2>
        <p style="font-size:13px;opacity:.85;margin-top:6px">Bonus referal guru setelah 8 sesi tuntas</p>
        <div class="acts"><button aria-label="Bagikan" data-share="guru">${svg('send',18)}</button></div>
      </div>
      <img class="ph" src="assets/ustadzah.webp" alt="Contoh pengajar QUMAHIR">
    </section>
  </div>
  <div class="pager" id="pager"><i class="on"></i><i></i></div>
  ${prepCard()}
  ${komunitasHome()}
  <div class="stats">${tiles.map(t=>`<button class="stat glass" data-open="${t[4]}"><span class="ring">${svg(t[0],17)}</span><span class="lbl">${t[1]}</span><span class="num">${t[2]}</span><span class="sub">${t[3]}</span></button>`).join('')}</div>
  <h3 class="sec">Bagikan & ajak</h3>
  <div class="share">${shares.map(s=>`<button class="sh glass ${s[3]?'dark':''}" data-share="${s[2]}"><div class="ico">${svg(s[0],20)}</div>${s[1]}</button>`).join('')}</div>
  <h3 class="sec">Jadwal mengajar <button data-go="jadwal">Pekan & bulan ›</button></h3>
  ${weekStrip()}
  <div class="tl">${daftarKelas(hariPilih)}</div>`;
}

function weekStrip(){
  const mulai=addD(today,-1); /* bergulir: kemarin + 6 hari ke depan */
  let h='<div class="week">';
  for(let i=0;i<7;i++){const d=addD(mulai,i),k=iso(d),ada=JADWAL.some(j=>j.tgl===k);
    h+=`<button class="day glass ${k===hariPilih?'on':''} ${k===iso(today)?'today':''}" data-day="${k}"><span>${HARI[d.getDay()]}</span><b>${d.getDate()}</b>${ada?'<i></i>':''}</button>`;}
  return h+'</div>';
}

function daftarKelas(tgl){
  const list=JADWAL.filter(j=>j.tgl===tgl).sort((a,b)=>a.jam.localeCompare(b.jam));
  if(!list.length) return '<div class="glass empty">Tidak ada kelas di hari ini. Waktunya istirahat & murajaah pribadi.</div>';
  const isToday=tgl===iso(today);
  return list.map(j=>`<div class="kls glass"><div class="jam"><b>${j.jam}</b><span>60 mnt</span></div>
    <div class="isi"><b>${j.murid}</b><small>${j.ket}</small><span class="mode ${j.mode==='Offline'?'off':'on'}">${j.mode==='Offline'?'● Offline · home visit':'● Online'}</span></div>
    ${aksiKelas(j,isToday)}</div>`).join('');
}
function aksiKelas(j,isToday){
  if(j.status==='lain')return `<span class="stt wait">${j.lbl}</span>`;
  const ub=`<button class="ubah" data-ubah="${j.id}" aria-label="Ubah jadwal">${svg('jadwal',15)} Ubah</button>`;
  if(j.status==='berjalan') return `<div class="aks"><span class="stt live-wrap"><i class="pulse"></i><b class="live" data-start="${j.start}">${menit(Date.now()-j.start)}</b></span><button class="go" data-selesai="${j.id}">Selesai</button></div>`;
  if(j.status==='menunggu') return '<span class="stt wait">Menunggu<br>konfirmasi wali</span>';
  if(j.status==='sah') return '<span class="stt ok">✓ Sah<br>tuntas</span>';
  if(j.status==='ajuan') return `<span class="stt wait">${j.ajuan.jenis}<br>menunggu wali</span>`;
  if(j.status==='ajuanWali') return `<div class="aks"><span class="stt wait">Ajuan wali</span><button class="go" data-lihatwali="${j.id}">Tinjau</button></div>`;
  if(j.tgl<iso(today)) return '';
  return `<div class="aks">${j.status==='pindah'?'<span class="stt wait">Pindah online<br>menunggu wali</span>':''}${isToday?`<button class="go" data-mulai="${j.id}">${j.mode==='Offline'&&j.status!=='pindah'?'Mulai':'Masuk kelas'}</button>`:''}${j.status==='jadwal'?ub:''}</div>`;
}

/* ===== MURID ===== */
function posPct(x){ /* posisi kumulatif -> % di garis (node berjarak sama) */
  for(let i=0;i<JOURNEY.length-1;i++){const a=JOURNEY[i].at,b=JOURNEY[i+1].at;if(x<=b)return (i+(x-a)/(b-a))/(JOURNEY.length-1)*100;}
  return 100;
}
function pageMurid(){
  const kartu=MURID.map(m=>{
    let done=(m.c-1)*4+m.k, now=m.start+done;
    const ti=JOURNEY.findIndex(j=>j.at>m.start); /* target: tahap berikutnya setelah titik awal, minimal Tahsin */
    let tgtIdx=Math.max(2,ti===-1?JOURNEY.length-1:ti);let tgt=JOURNEY[tgtIdx];
    let pct=Math.min(100,Math.round(done/(tgt.at-m.start)*100)), sisa=Math.max(0,tgt.at-now);
    if(m.total){tgtIdx=1;tgt=JOURNEY[1];pct=Math.min(100,Math.round(done/m.total*100));sisa=Math.max(0,m.total-done);now=Math.round(done/m.total*JOURNEY[1].at);}
    const nodes=JOURNEY.map((j,i)=>`<span class="node ${now>=j.at?'pass':''} ${i===tgtIdx?'goal':''}" style="left:${i/(JOURNEY.length-1)*100}%">${svg(j.ic,15)}<em>${j.n}</em></span>`).join('');
    const kredit=[1,2,3,4].map(i=>`<i class="${i<=m.k?'on':''}"></i>`).join('');
    return `<article class="mcard glass">
      <header class="mtop"><div class="av">${m.n[0]}</div>
        <div style="flex:1"><b>${m.n}</b> <small>· ${m.u} th</small><br><small>${m.p} · ${m.mode} · ${m.jarak}</small></div>
        <div class="eta">${sisa?`<b>±${sisa}</b><small>pertemuan lagi</small>`:`<b class="ok">Siap</b><small>evaluasi naik</small>`}</div></header>
      <h4 class="mto">Menuju <em>${tgt.n}</em> <span>${pct}%</span></h4>
      <div class="track"><div class="rail"></div><div class="fill" style="width:${posPct(now)}%"></div><div class="start" style="left:${posPct(m.start)}%"></div>${nodes}</div>
      <div class="mmeta"><span>Cycle ke-${m.c} <span class="kr">${kredit}</span></span><span>Ritme ${m.ritme}${sisa?` · ±${Math.ceil(sisa/4)} cycle`:''}</span></div>
      <div class="todo">
        <div class="ti"><span class="tico t1">${svg('target',17)}</span><div><em>Target berikutnya</em>${m.t}</div></div>
        <div class="ti"><span class="tico t2">${svg('bag',17)}</span><div><em>Persiapan</em>${m.s}</div></div>
      </div>
      <div class="macts"><button class="pill">${svg('chat',16)} Hubungi ${m.wali}</button><button class="pill">${svg('doc',16)} Rapor</button></div>
    </article>`;}).join('');
  return `<div class="head"><h2>Murid <em>saya</em></h2></div>
  ${(CTX.DEMO?HALAQAH:[]).map(q=>`<section class="glass card halq"><div class="uhd">${svg('murid',16)}<b>${q.n}</b><small>${q.anak.length}/${q.max} anak</small></div><p class="lead" style="margin:4px 0 8px">${q.tempat} · ${q.jadwal} · ${q.prog}</p>
    <div class="seats">${Array.from({length:q.max},(_,i)=>`<span class="${q.anak[i]?'on':''}">${q.anak[i]?q.anak[i][0]:'+'}</span>`).join('')}</div>
    <div class="row2" style="display:flex;gap:8px;margin-top:10px"><button class="btn gold" style="flex:1;margin:0" data-halapor="1">Laporan halaqah</button><button class="btn" style="flex:1;margin:0" data-share="murid">Isi 1 kursi kosong</button></div></section>`).join('')}
  <h3 class="sec" style="margin-top:6px">Murid privat</h3>
  <p class="lead">Estimasi pertemuan dihitung dari hasil asesmen, ritme belajar, dan sesi yang sudah tuntas.</p>${kartu}`;
}

/* ===== JADWAL ===== */
function pageJadwal(){
  let body='';
  if(modeKal==='pekan'){ body=weekStrip()+'<div class="tl">'+daftarKelas(hariPilih)+'</div>'; }
  else{
    const y=today.getFullYear(),mo=today.getMonth(),first=new Date(y,mo,1),n=new Date(y,mo+1,0).getDate(),off=(first.getDay()+6)%7;
    let c=['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(h=>`<div class="h">${h}</div>`).join('')+'<div></div>'.repeat(off);
    for(let d=1;d<=n;d++){const k=iso(new Date(y,mo,d));c+=`<button class="c ${JADWAL.some(j=>j.tgl===k)?'has':''} ${k===iso(today)?'td':''}" data-day="${k}">${d}</button>`;}
    body=`<div class="glass" style="padding:6px 0"><div style="text-align:center;font-family:'Reem Kufi';color:#fff;font-size:17px;padding-top:8px">${today.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</div><div class="cal">${c}</div></div><h3 class="sec">${new Date(hariPilih+'T00:00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}</h3><div class="tl">${daftarKelas(hariPilih)}</div>`;
  }
  const jml=JADWAL.filter(j=>j.tgl>=iso(today)).length;
  return `<div class="head"><h2>Jadwal</h2></div>
  <div class="seg glass"><button class="${modeKal==='pekan'?'on':''}" data-kal="pekan">Pekan ini</button><button class="${modeKal==='bulan'?'on':''}" data-kal="bulan">Bulan ini</button></div>
  <p style="font-size:14px;color:var(--muted);margin:0 2px 12px">${jml} kelas mendatang · offline jadi mode utama, pindah online maks. 2× per cycle</p>${body}`;
}

/* ===== PROGRES ===== */
function pageProgres(){
  const cur=GURU.marhalah, next=MARHALAH[cur];
  return `<div class="head"><h2>Progres <em>guru</em></h2></div>
  ${rencanaCard()}
  <div class="hero prog"><img class="orn" src="assets/logo-icon-white.png" alt=""><small>Menuju Marhalah ${cur+1}</small><h2 style="margin-top:4px;font-size:28px;position:relative">${next.n}</h2>
    <div class="bar" style="background:rgba(255,255,255,.2)"><i style="width:45%;background:var(--amber)"></i></div><small>1 dari 4 syarat terpenuhi · honor naik +Rp5.000/sesi</small></div>
  <div class="card glass" style="margin-top:12px"><b>Syarat ${next.n}</b><ul class="req">${next.req.map(r=>`<li><span class="ck ${r[1]?'y':''}">${r[1]?'✓':''}</span><span style="flex:1">${r[0]}</span>${r[2]?`<small>${r[2]}</small>`:''}</li>`).join('')}</ul>
    <button class="btn gold">Daftar ujian kompetensi</button><button class="btn">${svg('upload',18)} Unggah sertifikat / syahadah</button></div>
  <h3 class="sec">Jenjang Marhalah</h3>
  <div class="glass lad">${MARHALAH.map((m,i)=>`<div class="step ${i+1<cur?'done':i+1===cur?'cur':''}"><span class="bul">${i+1}</span><div><b>${m.n}</b><small>${m.a}${i+1===cur?' · posisi Anda':''}</small></div></div>`).join('')}</div>`;
}

/* ===== PROFIL ===== */
function pageProfil(){
  const items=[['user','Data diri & foto'],['bank','Rekening pencairan ujroh'],['doc','Sertifikat & syahadah'],['jadwal','Ketersediaan waktu mengajar'],['bell','Pengingat'],['out','Keluar']];
  return `<div class="head"><h2>Profil</h2></div>
  <div class="card glass"><div class="row"><img class="pfoto" src="${GURU.wajah}" alt=""><div><b>${GURU.gelar} ${GURU.nama}</b><br><small>${GURU.kota}</small></div></div>
  <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[['Bintang',bintang()],['Ulasan',GURU.ulasan],['Sesi',GURU.sesi]].map(s=>`<div class="glass" style="padding:10px;text-align:center;border-radius:20px"><small>${s[0]}</small><div class="num" style="font-size:21px;color:#fff">${s[1]}</div></div>`).join('')}</div>
  <div class="kode glass dark"><div><small style="opacity:.8;color:#fff">Kode referal</small><br><b>${GURU.kode}</b></div><button class="go" data-share="poster">Bagikan</button></div></div>
  <div class="card glass menu">${items.map(i=>`<button ${i[1]==='Keluar'?'data-logout="1"':''}><span class="mi">${svg(i[0],18)}</span><span>${i[1]}</span>›</button>`).join('')}</div>`;
}

/* ===== KOMUNITAS: tantangan, pengumuman, ruang ===== */
const UMK=2570000;
let TANT=[{id:'T1',tipe:'Tantangan pekan ini',t:'Ajak 100 keluarga mengaji',target:100,total:63,saya:12,sisa:'3 hari lagi',hadiah:'Tercapai bersama → +50 poin untuk semua guru',ic:'share'},
          {id:'T2',tipe:'Tantangan bulan ini',t:'Pekan Cek Ngaji: 30 asesmen per halaqah guru',target:30,total:18,saya:4,sisa:'12 hari lagi',hadiah:'Halaqah terbaik → kitab tajwid & sertifikat',ic:'test'}];
let UMUM=[{id:'U1',jenis:'Doa',t:'Mohon doanya untuk Ustadz Hasan Basri yang sedang dirawat. Semoga Allah segera menyembuhkan.',dari:'Admin Qumahir',n:24,saya:false},
          {id:'U2',jenis:'Ucapan',t:'Barakallah! Ustadzah Siti Aminah naik ke Marhalah Mutqin.',dari:'Sistem',n:31,saya:false}];
let RUANG=[{id:'R0',pin:1,nama:'Admin Qumahir',kat:'Pengumuman',t:'Pekan ini kita fokus "Ajak 100 keluarga mengaji". Bagikan poster profil antum dari Home → Bagikan & ajak. Semoga jadi amal jariyah.',w:'08:00',r:{Barakallah:18,Aamiin:9,MasyaAllah:4}},
 {id:'R1',nama:'Ustadzah Siti Aminah',kat:'Capaian',t:'Alhamdulillah, Nisa (6 th) hari ini sudah bisa membedakan ta dan tsa. Orang tuanya sampai terharu.',w:'10:12',r:{Barakallah:12,Aamiin:2,MasyaAllah:15}},
 {id:'R2',nama:'Ustadz Ahmad Fauzi',kat:'Media ajar',t:'Berbagi: lagu makhraj huruf halqi nada "Pelangi". Anak-anak cepat hafal. Sudah saya unggah ke bank media.',w:'Kemarin',r:{Barakallah:20,Aamiin:0,MasyaAllah:7}},
 {id:'R3',nama:'Ustadzah Laila Rahma',kat:'Tanya',t:'Asatidz, bagaimana menghadapi murid 5 tahun yang cepat bosan di menit ke-20? Mohon saran.',w:'Kemarin',r:{Barakallah:3,Aamiin:0,MasyaAllah:0},balas:5}];
let fRuang='Semua', REAKSI={};
function komunitasHome(){
  return `${UMUM.map(u=>`<section class="glass umum ${u.jenis==='Doa'?'doa':''}"><div class="uhd">${svg(u.jenis==='Doa'?'heart':'spark',16)}<b>${u.jenis==='Doa'?'Mari mendoakan':'Kabar gembira'}</b><small>${u.dari}</small></div>
    <p>${u.t}</p><div class="uact"><button class="pill2 ${u.saya?'on':''}" data-amin="${u.id}">${u.jenis==='Doa'?'Aamiin':'Barakallah'}</button><small>${u.n} guru ${u.jenis==='Doa'?'mendoakan':'memberi ucapan'}</small></div></section>`).join('')}
  ${TANT.map(t=>`<section class="glass tant"><div class="uhd">${svg(t.ic,16)}<b>${t.tipe}</b><small>${t.sisa}</small></div><h4>${t.t}</h4>
    <div class="bar"><i style="width:${Math.min(100,t.total/t.target*100)}%"></i></div>
    <div class="mmeta" style="margin:6px 0 0"><span><b style="color:#fff">${t.total}</b> dari ${t.target} · bersama semua guru</span><span>Kontribusi antum: <b style="color:var(--amber2)">${t.saya}</b></span></div>
    <p class="hd">${svg('gift',14)} ${t.hadiah}</p>${t.bisaBagikan?`<button class="btn gold" data-tantshare="${t.id}">${svg('share',17)} Bagikan ajakan mengaji</button>`:''}</section>`).join('')}
  <button class="glass ruangbtn" data-tab="ruang"><span class="tico t2">${svg('chat',18)}</span><span style="flex:1;text-align:left"><b>Ruang Qumahir</b><small>${RUANG.length} kabar baru dari asatidz</small></span>›</button>`;
}
function pageRuang(){
  const kats=['Semua','Pengumuman','Capaian','Media ajar','Motivasi','Tanya'];
  const L=RUANG.filter(r=>fRuang==='Semua'||r.kat===fRuang).sort((a,b)=>(b.pin||0)-(a.pin||0));
  return `<div class="head"><h2>Ruang <em>Qumahir</em></h2></div>
  <div class="glass card"><textarea id="rTxt" rows="2" placeholder="Bagikan motivasi, capaian murid (tanpa foto wajah), atau pertanyaan…"></textarea>
    <div class="qk" style="margin:8px 0 0">${['Motivasi','Capaian','Media ajar','Tanya'].map(k=>`<button class="${(window.RKAT||'Motivasi')===k?'on':''}" data-rkat="${k}">${k}</button>`).join('')}</div>
    <button class="btn gold" data-rkirim="1">Kirim ke Ruang</button></div>
  <div class="share" style="margin:6px 0 4px">${kats.map(k=>`<button class="chipf ${fRuang===k?'on':''}" data-rf="${k}">${k}</button>`).join('')}</div>
  ${L.map(r=>`<article class="glass post ${r.pin?'pin':''}"><div class="phead"><div class="av">${r.nama[0]==='A'&&r.pin?'Q':r.nama.split(' ')[1][0]}</div><div style="flex:1"><b>${r.nama}</b><small>${r.kat} · ${r.w}${r.pin?' · disematkan':''}</small></div>${r.pin?'':`<button class="ubah" data-lapor="${r.id}">Laporkan</button>`}</div>
    <p>${r.t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</p>
    <div class="reak">${Object.keys(r.r).map(k=>`<button class="${REAKSI[r.id+k]?'on':''}" data-reak="${r.id}|${k}">${k} <b>${r.r[k]}</b></button>`).join('')}${r.balas?`<small>${r.balas} balasan</small>`:''}</div></article>`).join('')}
  <p class="note">Jaga adab: tanpa foto wajah murid, tanpa data pribadi wali, tanpa promosi di luar Qumahir.</p>`;
}
/* ===== HALAQAH & RENCANA PENGHASILAN ===== */
const HALAQAH=[{n:'Halaqah Al-Falah',tempat:'Rumah Ust. Ahmad · Laweyan',jadwal:'Sen & Kam · ba’da Maghrib',prog:'Ta’rif',anak:['Umar','Salma','Kenzo','Alya'],max:5}];
let RENC={privat:8,kel:2,anak:5};
function sharePct(kel,anak){const tot=kel*anak;return tot>=20?50:tot>=12?45:40}
function rencanaCard(){
  const R=RENC,pct=sharePct(R.kel,R.anak),privM=R.privat*4*(55000+8000),halSesi=R.kel*2*4,halM=halSesi*R.anak*62250*pct/100,tot=privM+halM,jam=R.privat*1.5+R.kel*2*1.5;
  const sl=(k,l,min,max,u)=>`<div class="sl"><label for="sl_${k}">${l}<b>${R[k]} ${u}</b></label><input type="range" id="sl_${k}" min="${min}" max="${max}" value="${R[k]}" data-sl="${k}"></div>`;
  return `<section class="glass card renc"><b style="font-size:16px">Rencana penghasilan</b><p class="lead" style="margin:2px 0 10px">Atur sendiri pola privat & halaqah antum.</p>
   ${sl('privat','Sesi privat per pekan',0,16,'sesi')}${sl('kel','Kelompok halaqah (2× per pekan)',0,6,'kelompok')}${sl('anak','Anak per halaqah',3,5,'anak')}
   <div class="rres"><div><small>Perkiraan per bulan</small><div class="big">Rp${(tot/1e6).toFixed(1).replace('.',',')} Jt</div><small>${Math.round(jam)} jam mengajar/pekan · bagian halaqah ${pct}%</small></div>
   <div class="umk"><div class="bar"><i style="width:${Math.min(100,tot/(UMK*3)*100)}%"></i><em style="left:${100/3}%"></em></div><small>${tot>=UMK?`${(tot/UMK).toFixed(1).replace('.',',')}× UMK Solo 2026`:'Belum mencapai UMK Solo'} (Rp2,57 Jt)</small></div></div>
   <div class="kv2"><span>Privat ${R.privat*4} sesi × Rp63.000</span><b>${rp2(privM)}</b><span>Halaqah ${halSesi} sesi × ${R.anak} anak × ${pct}%</span><b>${rp2(halM)}</b></div>
   <p class="note" style="text-align:left">Bagian halaqah 40% → 45% (≥12 anak) → 50% (≥20 anak). Belum termasuk bonus perpanjangan, referal & kenaikan marhalah.</p></section>`;
}
const rp2=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const PAGES={ruang:pageRuang,home:pageHome,murid:pageMurid,jadwal:pageJadwal,progres:pageProgres,profil:pageProfil};
const NAV=[['home','Home'],['murid','Murid'],['jadwal','Jadwal'],['ruang','Ruang'],['progres','Progres'],['profil','Profil']];
I.ruang=I.chat;
function render(){
  view.innerHTML=PAGES[tab]();
  document.getElementById('nav').innerHTML=NAV.map(n=>`<button class="${tab===n[0]?'on':''}" data-tab="${n[0]}" aria-label="${n[1]}">${svg(n[0],20)}<span>${n[1]}</span></button>`).join('');
  const hw=document.getElementById('heroWrap');
  if(hw) hw.addEventListener('scroll',()=>{const i=Math.round(hw.scrollLeft/hw.clientWidth);document.querySelectorAll('#pager i').forEach((d,k)=>d.classList.toggle('on',k===i));},{passive:true});
}

/* ===== BOTTOM SHEET ===== */
const sheet=document.getElementById('sheet');
let posterJenis='murid';
function qr(){let s='';const seed=[7,3,9,1,5,8,2,6,4];for(let y=0;y<9;y++)for(let x=0;x<9;x++){const f=(x<3&&y<3)||(x>5&&y<3)||(x<3&&y>5);if(f||((seed[x]*seed[y]+x+y)%3===0))s+=`<rect x="${x*8}" y="${y*8}" width="8" height="8"/>`;}return `<svg viewBox="0 0 72 72" fill="#02494F">${s}</svg>`;}
function posterHTML(){
  const t={murid:['Ayo belajar Al-Qur’an bersama saya','Privat 1:1, offline & online. Cek kemampuan ngaji ananda gratis.'],guru:['Bergabunglah menjadi pengajar QUMAHIR','Mengajar, bertumbuh, dan berkarier lewat jenjang Marhalah.'],cek:['Sudah sampai mana bacaan Qur’an ananda?','Tes gratis 5 menit, hasil & rekomendasi langsung keluar.']}[posterJenis];
  return `<div class="poster"><img class="orn" src="assets/logo-icon-white.png" alt=""><img class="wm" src="assets/logo-word-white.png" alt="Qumahir">
  <h2>${GURU.gelar} ${GURU.nama}</h2><div class="chip g" style="position:relative">${svg('star',13,'#2b2100')} ${bintang()} · Marhalah ${MARHALAH[GURU.marhalah-1].n}</div>
  <p class="tag" style="margin-top:14px">${t[0]}</p><p>${t[1]}</p>
  <img class="ph" src="${GURU.foto}" alt="">
  <div class="qrbox">${qr()}Kode ${GURU.kode}</div></div>`;
}
const SHEETS={
  poster:()=>`<h3 class="sec">Poster profil saya</h3><div class="tabs2">${[['murid','Ajak murid'],['cek','Cek kemampuan'],['guru','Ajak guru']].map(t=>`<button class="${posterJenis===t[0]?'on':''}" data-pj="${t[0]}">${t[1]}</button>`).join('')}</div>${posterHTML()}<button class="btn gold">${svg('share',18)} Bagikan ke WhatsApp / Instagram</button><p class="note">QR otomatis memuat kode referal Anda</p>`,
  ujroh:()=>`<h3 class="sec">Ujroh bulan ini</h3><div class="hero prog"><img class="orn" src="assets/logo-icon-white.png" alt=""><small>Total hak bulan ini</small><h2 style="font-size:32px;position:relative">${rupiah(GURU.ujroh)}</h2><small>${rupiah(GURU.ujrohCair)} sudah cair · ${rupiah(GURU.ujroh-GURU.ujrohCair)} menunggu rekonsiliasi</small></div>
   <div class="card glass" style="margin-top:12px"><ul class="req">${[['Honor mengajar · 20 sesi','Rp1,1 Jt'],['Transport offline · 15 kunjungan','Rp120.000'],['Bonus perpanjangan · 4 murid','Rp40.000']].map(r=>`<li><span style="flex:1">${r[0]}</span><b>${r[1]}</b></li>`).join('')}</ul></div>`,
  poin:()=>`<h3 class="sec">Poin saya: ${GURU.poin.toLocaleString('id-ID')}</h3><div class="card glass"><ul class="req">${[['Sesi tuntas','+10'],['Laporan lengkap','+5'],['Wali selesai cek kemampuan via link Anda','+15'],['Ikut pelatihan','+20']].map(r=>`<li><span style="flex:1">${r[0]}</span><b>${r[1]}</b></li>`).join('')}</ul></div><button class="btn gold">Lihat katalog hadiah</button><p class="note">Poin hangus setelah 12 bulan</p>`,
  referal:()=>`<h3 class="sec">Referal</h3><div class="kode glass dark"><div><small style="opacity:.8">Kode referal</small><br><b>${GURU.kode}</b></div><div style="background:#fff;border-radius:12px;padding:6px;width:76px">${qr()}</div></div><div class="card glass" style="margin-top:12px"><ul class="req">${[['Keluarga Bpk. Joko','Lunas cycle 1 · Rp20.000'],['Keluarga Ibu Rina','Lunas cycle 1 · Rp20.000'],['Ustadzah Laila (guru)','8 sesi tuntas · Rp20.000'],['Keluarga Bpk. Hasan','Asesmen selesai · menunggu bayar']].map(r=>`<li><span style="flex:1">${r[0]}</span><small>${r[1]}</small></li>`).join('')}</ul></div>`,
  resmi:()=>`<h3 class="sec">Poster resmi dari admin</h3>${[['Buka kelas online','assets/ustadz.webp'],['Ajak rekan jadi pengajar','assets/ustadzah.webp']].map(t=>`<div class="poster" style="min-height:230px;margin-bottom:10px"><img class="orn" src="assets/logo-icon-white.png" alt=""><img class="wm" src="assets/logo-word-white.png" alt="Qumahir"><p class="tag" style="margin-top:14px;font-size:20px">${t[0]}</p><button class="go" style="background:var(--amber);color:#2b2100;margin-top:14px;position:relative">Bagikan</button><img class="ph" style="height:220px" src="${t[1]}" alt=""></div>`).join('')}`,
  mulai:(id)=>{const j=byId(id),off=j.mode==='Offline'&&j.status!=='pindah',m=muridOf(j.murid);
    return `<h3 class="sec">${off?'Mulai mengajar':'Masuk kelas online'}</h3>
    <div class="card glass"><div class="row"><div class="av">${j.murid[0]}</div><div><b>${j.murid}</b><br><small>${j.jam} · ${j.ket}${off?' · '+m.jarak:''}</small></div></div></div>
    <div class="card glass"><b style="font-size:14px">Panduan sesi ini</b><ol class="rpp">${rppOf(m).map(r=>`<li>${r}</li>`).join('')}</ol></div>
    <div id="gpsBox"></div>
    <button class="btn gold" data-start="${id}">${svg('qr',18)+(off?' Pindai QR absen & mulai':' Pindai QR wali (layar) & mulai')}</button>
    ${j.status==='jadwal'?`<button class="btn" data-ubah="${id}">${svg('jadwal',18)} Ubah jadwal (pindah hari, online, izin)</button>`:''}`;},
  ubah:(id)=>ubahHTML(id),
  wali:(id)=>{const j=byId(id),a=j.ajuan;return `<h3 class="sec">Ajuan dari wali</h3>
    <div class="card glass"><div class="row"><div class="av">${j.murid[0]}</div><div><b>${muridOf(j.murid).wali}</b><br><small>Wali ${j.murid} · ${slotLbl(j)}</small></div></div>
    <ul class="req" style="margin-top:8px"><li><span style="flex:1">Jenis</span><b>${a.jenis}</b></li><li><span style="flex:1">Alasan</span><b>${a.alasan}</b></li><li><span style="flex:1">Usul pengganti</span><b>${a.ganti}</b></li></ul></div>
    <div class="info">${svg('spark',16)} Diajukan ≥6 jam sebelum kelas → kredit murid tidak terpotong.</div>
    <button class="btn gold" data-setuju="${id}">Setujui jadwal pengganti</button><button class="btn" data-ubah="${id}">Usulkan waktu lain</button>`;},
  lapor:(id)=>laporHTML(id),
  sukses:(id)=>{const j=byId(id),h=LAP&&LAP.hadir==='Hadir';return `<div class="done"><div class="big">${svg('spark',30)}</div><h3>Laporan terkirim</h3>
    <p>Wali ${muridOf(j.murid).wali} menerima rapor sesi & diminta konfirmasi + beri bintang. Jika tidak ada keberatan, sesi <b>otomatis sah dalam 24 jam</b>.</p></div>
    <div class="card glass"><ul class="req">
     <li><span style="flex:1">Ujroh sesi ini${h?'':' (50% no-show)'}</span><b>${rupiah((h?55000:27500)+(j.mode==='Offline'?8000:0))}</b></li>
     <li><span style="flex:1">Poin</span><b>${h?'+15':'+5'}</b></li>
     <li><span style="flex:1">Kredit ${j.murid}</span><b>${h?'+1 tuntas':'terpotong 1'}</b></li>
     ${LAP&&LAP.flag?'<li><span style="flex:1;color:var(--amber2)">Durasi di bawah 40 menit · ditandai untuk dicek admin</span></li>':''}
    </ul></div>
    ${CTX.DEMO?`<button class="btn gold" data-sah="${id}">Simulasikan: wali konfirmasi ★5</button>`:''}`;}
};
function ubahHTML(id){
  const j=byId(id),m=muridOf(j.murid),U=UB,off=j.mode==='Offline',jl=jamLagi(j);
  const opsi=[['hari','Pindah hari/jam','Pilih slot kosong Anda'],off?['online','Pindah ke online','Hujan, sakit ringan, dinas · sisa '+(2-m.pindah)+'× cycle ini']:null,['izin','Izin (guru)','Batal hari itu, tawarkan pengganti']].filter(Boolean);
  let body='';
  if(U.jenis==='hari'||U.jenis==='izin'){
    const multi=U.jenis==='izin';
    body=`<div class="fsec"><em>${multi?'Tawarkan 2–3 slot pengganti ke wali':'Pilih jadwal baru'}</em><div class="qk">${SLOT.map((s,i)=>`<button class="${U.slot.includes(i)?'on':''}" data-us="${i}">${slotLbl(s)}</button>`).join('')}</div></div>`;
    if(multi){const tier=jl>=24?['ok','Izin terencana (≥24 jam) · wali memilih salah satu slot. Jika tak ada yang cocok, admin carikan guru pengganti.']:jl>=6?['ok','Izin <24 jam · tetap bisa, wali memilih slot pengganti.']:['warn','Izin mendadak (<6 jam) · tetap boleh, tapi tercatat di kinerja Anda.'];
      body+=`<div class="info ${tier[0]}">${svg('spark',16)} ${tier[1]}</div>`;}
  }
  if(U.jenis==='online'){
    body=`<div class="fsec"><em>Alasan</em><div class="qk">${['Hujan deras','Sakit ringan','Dinas luar kota','Lainnya'].map(a=>`<button class="${U.alasan===a?'on':''}" data-ua="${a}">${a}</button>`).join('')}</div></div>
    <div class="info">${svg('spark',16)} Kredit tetap terpotong, ujroh mengajar utuh, transport tidak dibayar. Wali menyetujui dalam aplikasi.</div>`;
  }
  return `<h3 class="sec">Ubah jadwal · ${j.murid}</h3><p class="lead" style="margin:-4px 2px 12px">${slotLbl(j)} · ${j.ket}</p>
  <div class="opsi">${opsi.map(o=>`<button class="glass ${U.jenis===o[0]?'on':''}" data-uj="${o[0]}"><b>${o[1]}</b><small>${o[2]}</small></button>`).join('')}</div>
  ${body}<p class="err">${U.err||''}</p>${U.jenis?`<button class="btn gold" data-ukirim="${id}">Kirim ke wali</button>`:''}
  <p class="note">Setiap perubahan disetujui wali · wali juga bisa mengajukan dari aplikasinya</p>`;
}
function laporHTML(id){
  const j=byId(id),m=muridOf(j.murid),L=LAP,hadir=L.hadir==='Hadir';
  const tdk=j.mode==='Offline'?'Murid tidak ada di rumah':'Murid tidak masuk kelas';
  const seg=[['Hadir','Hadir'],['Absen',tdk]].map(x=>`<button class="${L.hadir===x[0]?'on':''}" data-lh="${x[0]}">${x[1]}</button>`).join('');
  const materi=rppOf(m).map((r,i)=>`<button class="chk ${L.materi[i]?'y':''}" data-lm="${i}"><span class="ck ${L.materi[i]?'y':''}">${L.materi[i]?'✓':''}</span>${r}</button>`).join('');
  const nilai=KOMP.map(k=>`<div class="nrow"><span>${k}</span><div class="nbtn">${[1,2,3,4].map(v=>`<button class="${L.nilai[k]===v?'on v'+v:''}" data-ln="${k}|${v}" aria-label="${k} ${v}">${v}</button>`).join('')}</div></div>`).join('');
  return `<h3 class="sec">Laporan sesi · ${j.murid}</h3>
  <p class="lead" style="margin:-4px 2px 12px">${j.ket} · durasi ${menit(L.durasi)} · ±60 detik mengisi</p>
  <div class="fsec"><em>1 · Kehadiran</em><div class="seg glass">${seg}</div></div>
  ${hadir?`<div class="fsec"><em>2 · Materi sesi ini <small>(dari RPP, hapus centang yang belum)</small></em><div class="glass lst">${materi}</div></div>
  <div class="fsec"><em>3 · Nilai bacaan</em><div class="glass lst" style="padding:6px 12px">${nilai}<p class="legend">${SKALA.map((s,i)=>`<span><b>${i+1}</b> ${s}</span>`).join('')}</p></div></div>`:
  `<div class="fsec"><em>2 · Aturan murid tidak hadir</em><div class="info warn" style="margin:0">${svg('spark',16)} Kredit murid terpotong · Anda menerima ujroh 50%${j.mode==='Offline'?' + transport':''} · wali diberi tahu. Izin murid seharusnya diajukan ≥6 jam sebelumnya (atau 1× izin darurat per cycle).</div></div>`}
  <div class="fsec"><em>${hadir?'4':'3'} · Catatan untuk wali</em>
    <div class="qk">${(hadir?CEPAT:CEPAT_ABSEN).map(c=>`<button data-lq="${c}">${c}</button>`).join('')}</div>
    <textarea id="catatan" rows="3" placeholder="Tulis singkat, atau rekam suara">${String(L.catatan).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}</textarea>
    <button class="btn ${L.rekam==='on'?'gold':''}" data-lv="1">${svg('chat',18)} ${L.rekam==='on'?'Merekam… ketuk untuk berhenti':L.rekam==='ok'?'Voice note 0:18 tersimpan · rekam ulang':'Rekam voice note'}</button></div>
  ${hadir?`<div class="fsec"><em>5 · Media ajar dipakai <small>(opsional)</small></em><div class="qk">${MEDIA.map(x=>`<button class="${L.media.includes(x)?'on':''}" data-lmd="${x}">${x}</button>`).join('')}</div></div>`:''}
  <p class="err" id="lapErr">${L.err||''}</p>
  <button class="btn gold" data-kirim="${id}">Kirim laporan</button>`;
}
function bukaSheet(k,d){
  let key=k;
  if(['guru','cek','murid'].includes(k)){posterJenis=k;key='poster';}
  const old=sheet.querySelector('.sheet'),keep=(!sheet.classList.contains('hidden')&&sheet.dataset.k===key&&old)?old.scrollTop:0;
  sheet.dataset.k=key;
  sheet.innerHTML=`<div class="sheet" role="dialog"><div class="grab"></div>${SHEETS[key](d)}<button class="btn ghost" data-close>Tutup</button></div>`;
  sheet.classList.remove('hidden');sheet.querySelector('.sheet').scrollTop=keep;}

/* ===== EVENT ===== */
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.sl;if(!k)return;RENC[k]=+e.target.value;const c=document.querySelector('.renc');if(c){c.outerHTML=rencanaCard();const n=document.getElementById('sl_'+k);if(n)n.focus();}});
document.addEventListener('click',e=>{
  if(!CTX.ready)return;
  if(e.target===sheet){sheet.classList.add('hidden');return}
  const t=e.target.closest('button'); if(!t)return;
  const ds=t.dataset;
  if(!Object.keys(ds).length&&!t.closest('.nav')&&!t.disabled){toast('Fitur ini masuk antrean pengembangan');return}
  if(ds.tab){tab=ds.tab;hariPilih=iso(today);sheet.classList.add('hidden');render();window.scrollTo(0,0)}
  else if(ds.logout){CTX.logout()}
  else if(ds.go){tab=ds.go;render();window.scrollTo(0,0)}
  else if(ds.day){hariPilih=ds.day;render()}
  else if(ds.kal){modeKal=ds.kal;render()}
  else if(ds.open==='ujroh'){bukaUjroh()}
  else if(ds.open){ds.open==='murid'?(tab='murid',render(),window.scrollTo(0,0)):bukaSheet(ds.open)}
  else if(ds.share){bukaSheet(ds.share)}
  else if(ds.mulai){bukaSheet('mulai',ds.mulai)}
  else if(ds.pj){posterJenis=ds.pj;bukaSheet('poster')}
  else if('close' in ds){sheet.classList.add('hidden')}
  else if(ds.start){bukaScan(byId(ds.start))}
  else if(ds.simulasi){CTX.stopScan&&CTX.stopScan();prosesQR(ds.simulasi+'.demo')}
  else if(ds.ubah){UB={id:ds.ubah,jenis:'',slot:[],alasan:'',err:''};bukaSheet('ubah',ds.ubah)}
  else if(ds.uj){UB.jenis=ds.uj;UB.slot=[];UB.err='';bukaSheet('ubah',UB.id)}
  else if(ds.us){const i=+ds.us,k=UB.slot.indexOf(i);if(UB.jenis==='hari')UB.slot=[i];else if(k>=0)UB.slot.splice(k,1);else if(UB.slot.length<3)UB.slot.push(i);UB.err='';bukaSheet('ubah',UB.id)}
  else if(ds.ua){UB.alasan=ds.ua;UB.err='';bukaSheet('ubah',UB.id)}
  else if(ds.ukirim){const j=byId(ds.ukirim),m=muridOf(j.murid),U=UB;
    if(U.jenis==='online'){if(!U.alasan){U.err='Pilih alasan dulu.';return bukaSheet('ubah',j.id)}if(m.pindah>=2){U.err='Jatah pindah online cycle ini sudah habis.';return bukaSheet('ubah',j.id)}m.pindah++;j.status='pindah';}
    else if(U.jenis==='hari'){if(!U.slot.length){U.err='Pilih satu slot.';return bukaSheet('ubah',j.id)}j.status='ajuan';j.ajuan={jenis:'Pindah ke '+slotLbl(SLOT[U.slot[0]])};}
    else {if(U.slot.length<2){U.err='Tawarkan minimal 2 slot pengganti.';return bukaSheet('ubah',j.id)}j.status='ajuan';j.ajuan={jenis:'Izin guru'};if(jamLagi(j)<6)GURU.izinMendadak=(GURU.izinMendadak||0)+1;}
    ajukanServer(j,U);sheet.classList.add('hidden');render();toast('Ajuan terkirim ke '+m.wali+' · menunggu persetujuan')}
  else if(ds.lihatwali){bukaSheet('wali',ds.lihatwali)}
  else if(ds.setuju){const j=byId(ds.setuju);j.status='sah';j.ket=j.ket+' · dipindah';j.status='jadwal';const s=SLOT.find(x=>slotLbl(x)===j.ajuan.ganti);if(s){j.tgl=s.tgl;j.jam=s.jam}else{j.tgl=iso(addD(today,4));j.jam='16:00'}
    sheet.classList.add('hidden');render();toast('Disetujui · jadwal '+j.murid+' pindah ke '+j.ajuan.ganti)}
  else if(ds.selesai){const j=byId(ds.selesai),dur=Date.now()-j.start;
    LAP={id:j.id,hadir:'Hadir',materi:rppOf(muridOf(j.murid)).map(()=>true),nilai:{},catatan:'',rekam:'',media:[],durasi:dur,flag:dur<40*60000};bukaSheet('lapor',j.id)}
  else if(ds.lh){LAP.hadir=ds.lh;LAP.err='';bukaSheet('lapor',LAP.id)}
  else if(ds.lm){LAP.materi[ds.lm]=!LAP.materi[ds.lm];bukaSheet('lapor',LAP.id)}
  else if(ds.ln){const [k,v]=ds.ln.split('|');LAP.nilai[k]=+v;LAP.err='';bukaSheet('lapor',LAP.id)}
  else if(ds.lq){LAP.catatan=(LAP.catatan?LAP.catatan.trim()+' ':'')+ds.lq+'.';bukaSheet('lapor',LAP.id)}
  else if(ds.lv){LAP.rekam=LAP.rekam==='on'?'ok':'on';bukaSheet('lapor',LAP.id)}
  else if(ds.lmd){const i=LAP.media.indexOf(ds.lmd);i<0?LAP.media.push(ds.lmd):LAP.media.splice(i,1);bukaSheet('lapor',LAP.id)}
  else if(ds.kirim){const j=byId(ds.kirim);
    if(LAP.hadir==='Hadir'&&KOMP.some(k=>!LAP.nilai[k])){LAP.err='Isi nilai keempat kompetensi dulu ya.';bukaSheet('lapor',j.id);return}
    kirimLap(j)}
  else if(ds.amin){const u=UMUM.find(x=>x.id===ds.amin);u.saya=!u.saya;u.n+=u.saya?1:-1;const y=scrollY;render();scrollTo(0,y);if(!CTX.DEMO)CTX.api.amin(u.id).catch(er=>toast(er.message))}
  else if(ds.tantshare){const t=TANT.find(x=>x.id===ds.tantshare);t.saya++;t.total++;const y=scrollY;render();scrollTo(0,y);if(!CTX.DEMO)CTX.api.tantBagikan(t.id).catch(er=>toast(er.message));CTX.bagikanAjakan&&CTX.bagikanAjakan();toast('Ajakan siap dibagikan · kontribusi antum '+t.saya)}
  else if(ds.rf){fRuang=ds.rf;render()}
  else if(ds.rkat){window.RKAT=ds.rkat;document.querySelectorAll('[data-rkat]').forEach(b=>b.classList.toggle('on',b===t))}
  else if(ds.rkirim&&!CTX.DEMO){toast('Ruang Qumahir aktif di Fase 2 · insyaAllah segera')}
  else if(ds.rkirim){const v=(document.getElementById('rTxt').value||'').trim();if(!v){toast('Tulis dulu kabarnya');return}CTX.keBawah=true;RUANG.unshift({id:'R'+Date.now(),nama:GURU.gelar+' '+GURU.nama,kat:window.RKAT||'Motivasi',t:v,w:'Baru saja',r:{Barakallah:0,Aamiin:0,MasyaAllah:0}});render();toast('Terkirim ke Ruang Qumahir')}
  else if(ds.reak){const [id,k]=ds.reak.split('|'),r=RUANG.find(x=>x.id===id),key=id+k;REAKSI[key]=!REAKSI[key];r.r[k]+=REAKSI[key]?1:-1;const y=scrollY;render();scrollTo(0,y)}
  else if(ds.lapor){toast('Laporan terkirim ke admin untuk ditinjau')}
  else if(ds.halapor){toast('Form laporan halaqah: satu form, satu baris nilai per anak')}
  else if(ds.prep){PREPCEK[ds.prep]=!PREPCEK[ds.prep];const y=window.scrollY;render();window.scrollTo(0,y)}
  else if(ds.sah){byId(ds.sah).status='sah';sheet.classList.add('hidden');render();toast('Wali mengonfirmasi · ★5 · sesi sah')}
});
document.addEventListener('input',e=>{if(e.target.id==='catatan'&&LAP)LAP.catatan=e.target.value});
function mulaiSesi(j){j.status='berjalan';j.start=Date.now()-(CTX.DEMO?57*60000:0); /* pratinjau: waktu dipercepat 57 menit */sheet.classList.add('hidden');render();toast('Sesi dimulai · jam masuk tercatat')}
function toast(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}
  t.textContent=msg;t.className='show';clearTimeout(t._h);t._h=setTimeout(()=>t.className='',2600)}
/* ===== Jembatan ke server ===== */
export function setData(d) {
  GURU = d.GURU; MURID = d.MURID; JADWAL = d.JADWAL; SLOT = hitungSlot();
  if (!CTX.DEMO) { UMUM = d.KOM ? d.KOM.UMUM : []; TANT = d.KOM ? d.KOM.TANT : []; RUANG = []; }
}
export { render };

SHEETS.scan = (id) => `<h3 class="sec">Pindai QR absen</h3>
  <div class="scan"><video muted playsinline></video><div class="frame"></div></div>
  <p class="note">Minta wali membuka aplikasi Qumahir → kartu les hari ini → "Tampilkan QR". QR berlaku 10 menit.</p>
  ${CTX.DEMO ? `<button class="btn" data-simulasi="${id}">Mode demo: simulasikan QR terbaca</button>` : ''}`;

let scanId = null;
async function bukaScan(j) {
  scanId = j.id;
  bukaSheet('scan', j.id);
  CTX.stopScan = await pindaiQR(sheet.querySelector('video'), {
    onHasil: (isi) => { CTX.stopScan = null; prosesQR(isi); },
    onGagal: (m) => toast(m),
  });
}
async function prosesQR(isi) {
  try {
    const id = await CTX.api.absenQR(isi);
    const j = byId(id) || byId(scanId);
    mulaiSesi(j);
  } catch (e) { toast(e.message); }
}
// Matikan kamera bila sheet ditutup.
document.addEventListener('click', (e) => {
  if (CTX.stopScan && (e.target === sheet || e.target.closest('[data-close]'))) { CTX.stopScan(); CTX.stopScan = null; }
}, true);

async function kirimLap(j) {
  const hadir = LAP.hadir === 'Hadir', b = document.querySelector('[data-kirim]');
  if (!hadir && !String(LAP.catatan || '').trim()) { LAP.err = 'Tulis catatan untuk wali dulu ya.'; return bukaSheet('lapor', j.id); }
  if (b) { b.disabled = true; b.textContent = 'Mengirim…'; }
  try {
    if (hadir) {
      const m = muridOf(j.murid), r = rppOf(m);
      await CTX.api.laporan(j.id, {
        nilai: { kompetensi: LAP.nilai, skala: '1-4', materi: r.filter((x, i) => LAP.materi[i]), media: LAP.media, durasi_menit: Math.round(LAP.durasi / 60000) },
        tahfidz: '', murajaah: '', catatan: LAP.catatan,
      });
    } else await CTX.api.tidakHadir(j.id, LAP.catatan);
    const simpan = LAP;
    setData(await CTX.muat());
    LAP = simpan; render(); bukaSheet('sukses', j.id);
  } catch (e) { LAP.err = e.message; bukaSheet('lapor', j.id); }
}

function ajukanServer(j, U) {
  const jenis = U.jenis === 'hari' ? 'pindah_jadwal' : U.jenis === 'online' ? 'online' : 'izin';
  const slot = U.slot.map((i) => SLOT[i]).filter(Boolean);
  const usul = slot[0] ? new Date(`${slot[0].tgl}T${slot[0].jam}:00+07:00`).toISOString() : null;
  const alasan = U.jenis === 'online' ? U.alasan : (U.jenis === 'izin' ? 'Izin guru · tawaran: ' : 'Pindah ke: ') + slot.map(slotLbl).join(', ');
  CTX.api.ajukan(j.id, jenis, alasan, usul).catch((e) => toast('Gagal mengirim ajuan: ' + e.message));
}

async function bukaUjroh() {
  sheet.innerHTML = '<div class="sheet" role="dialog"><div class="grab"></div><p class="note">Memuat ujroh…</p></div>';
  sheet.classList.remove('hidden');
  try { CTX.UJROH = await CTX.api.ujroh(); } catch (e) { toast(e.message); CTX.UJROH = []; }
  bukaSheet('ujroh');
}
SHEETS.ujroh = () => {
  const P = CTX.UJROH, now = P[0];
  const urut = ['draft', 'diajukan', 'disetujui', 'ditransfer'], lbl = ['Berjalan', 'Diajukan', 'Disetujui', 'Ditransfer'];
  const bln = (p) => new Date(p + 'T00:00:00').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  const langkah = (p) => `<div class="step-u">${lbl.map((l, x) => `<span class="${urut.indexOf(p.status) >= x ? 'on' : ''}">${l}</span>`).join('')}</div>`;
  if (!now) return '<h3 class="sec">Ujroh</h3><div class="glass empty">Belum ada ujroh. Ujroh tercatat otomatis setiap laporan sesi terkirim.</div>';
  return `<h3 class="sec">Ujroh ${bln(now.periode)}</h3>
  <div class="hero prog"><img class="orn" src="assets/logo-icon-white.png" alt=""><small>Total hak bulan ini</small><h2 style="font-size:32px;position:relative">${rupiah(now.total)}</h2>${langkah(now)}</div>
  <div class="card glass" style="margin-top:12px"><ul class="req">${now.items.map((it) => `<li><span style="flex:1">${it.sesi?.anak?.nama || 'Sesi'} · ${new Date(it.sesi?.jadwal_at || it.dibuat).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' })}<br><small>${it.ket}</small></span><b>${rupiah(it.jumlah)}</b></li>`).join('') || '<li>Belum ada sesi bulan ini</li>'}</ul></div>
  ${P.slice(1).map((p) => `<div class="card glass"><div class="row" style="justify-content:space-between"><b>${bln(p.periode)}</b><b>${rupiah(p.total)}</b></div>${langkah(p)}</div>`).join('')}
  <p class="note">Ujroh Rp55.000/sesi + transport Rp8.000 (offline). Murid tidak hadir: 50%. Cair setelah disetujui Owner.</p>`;
};

/* ===== Ruang Qumahir: tampilan chat ===== */
const KAT_RUANG = ['Motivasi', 'Capaian', 'Media ajar', 'Tanya'];
const escR = (t) => String(t).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
function pageRuangChat() {
  const kats = ['Semua', 'Pengumuman', 'Capaian', 'Media ajar', 'Motivasi', 'Tanya'];
  const L = RUANG.filter((r) => fRuang === 'Semua' || r.kat === fRuang);
  const pin = L.filter((r) => r.pin), msgs = L.filter((r) => !r.pin).slice().reverse();
  const saya = (r) => GURU.nama && r.nama.includes(GURU.nama);
  const inisial = (n) => { const w = n.replace(/^(Ustadzah|Ustadz)\s+/, '').trim(); return (w[0] || 'Q').toUpperCase(); };
  const reaksi = (r) => `<div class="reak2">${Object.keys(r.r).map((k) => `<button class="${REAKSI[r.id + k] ? 'on' : ''}" data-reak="${r.id}|${k}">${k}${r.r[k] ? ' ' + r.r[k] : ''}</button>`).join('')}</div>`;
  return `<div class="head"><h2>Ruang <em>Qumahir</em></h2></div>
  <div class="share" style="margin:0 0 10px">${kats.map((k) => `<button class="chipf ${fRuang === k ? 'on' : ''}" data-rf="${k}">${k}</button>`).join('')}</div>
  ${pin.map((r) => `<div class="glass chatpin"><div class="uhd">${svg('spark', 15)}<b>${escR(r.nama)}</b><small>Disematkan</small></div><p>${escR(r.t)}</p>${reaksi(r)}</div>`).join('')}
  <div class="chat">
    ${msgs.length ? msgs.map((r) => `<div class="msg ${saya(r) ? 'me' : ''}">${saya(r) ? '' : `<div class="av">${inisial(r.nama)}</div>`}
      <div class="bub">${saya(r) ? '' : `<div class="nm">${escR(r.nama)}</div>`}<span class="kt">${r.kat}</span>
        <p>${escR(r.t)}</p><div class="tm">${r.w}${r.balas ? ` · ${r.balas} balasan` : ''}</div>${reaksi(r)}</div></div>`).join('')
      : '<div class="glass empty">Belum ada kabar. Jadilah yang pertama berbagi motivasi untuk asatidz.</div>'}
    <p class="note">Jaga adab: tanpa foto wajah murid, tanpa data pribadi wali.</p>
  </div>
  <div class="composer glass">
    <button class="kat" data-rkcycle="1" aria-label="Ganti kategori">${window.RKAT || 'Motivasi'}</button>
    <textarea id="rTxt" rows="1" placeholder="Tulis pesan…"></textarea>
    <button class="send" data-rkirim="1" aria-label="Kirim">${svg('send', 19)}</button>
  </div>`;
}
PAGES.ruang = pageRuangChat;
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-rkcycle]'); if (!b) return;
  const i = KAT_RUANG.indexOf(window.RKAT || 'Motivasi');
  window.RKAT = KAT_RUANG[(i + 1) % KAT_RUANG.length]; b.textContent = window.RKAT;
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'rTxt') { e.target.style.height = 'auto'; e.target.style.height = Math.min(110, e.target.scrollHeight) + 'px'; }
});

/* Render: gulir ke pesan terbaru saat membuka Ruang / setelah mengirim */
let tabSebelum = null;
const renderDasar = render;
render = function () {
  renderDasar();
  if (tab === 'ruang' && (tabSebelum !== 'ruang' || CTX.keBawah)) {
    CTX.keBawah = false;
    requestAnimationFrame(() => scrollTo(0, document.documentElement.scrollHeight));
  }
  tabSebelum = tab;
};

/* Kartu persiapan muncul/hilang sendiri sesuai jam: segarkan Home tiap menit */
setInterval(() => {
  if (!CTX.ready || tab !== 'home' || !sheet.classList.contains('hidden')) return;
  if (document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName)) return;
  const y = scrollY; render(); scrollTo(0, y);
}, 60000);

/* ===== Parallax: latar bergerak lebih pelan dari konten ===== */
{
  const st = document.querySelector('.stage');
  if (st && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const q = [...st.querySelectorAll('.q')], bl = [...st.querySelectorAll('.blob')], all = q.concat(bl);
    let tabX = 0, raf = 0;
    const upd = () => {
      raf = 0; const y = window.scrollY;
      q.forEach((el, i) => (el.style.translate = `${tabX * (i ? 0.6 : 1)}px ${-y * (i ? 0.12 : 0.22)}px`));
      bl.forEach((el, i) => (el.style.translate = `${tabX * 0.4}px ${-y * (0.05 + i * 0.03)}px`));
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('.nav [data-tab]'); if (!b) return;
      const i = [...document.querySelectorAll('.nav [data-tab]')].indexOf(b); tabX = -i * 28;
      all.forEach((el) => (el.style.transition = 'translate .8s cubic-bezier(.2,.8,.2,1)')); upd();
      setTimeout(() => all.forEach((el) => (el.style.transition = '')), 850);
    }, true);
    document.addEventListener('scroll', (e) => {
      const w = e.target; if (!(w instanceof Element) || !w.matches('.heroWrap')) return;
      [...w.children].forEach((s) => { const o = s.querySelector('.orn'); if (o) o.style.translate = `${-(s.offsetLeft - w.scrollLeft) * 0.35}px 0`; });
    }, { capture: true, passive: true });
    upd();
  }
}

/* Profil: tombol ganti peran bila akun punya dua peran */
{
  const profilAsli = PAGES.profil;
  PAGES.profil = () => profilAsli() + ((CTX.peran || []).length > 1
    ? '<button class="btn" data-gantiperan="1" style="margin-top:10px">Ganti peran · masuk sebagai Wali</button>' : '');
}
