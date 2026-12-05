// Hasil port otomatis dari pratinjau Wali (kur/port_wali.py) — jangan diedit langsung.
/* eslint-disable */
export function mulaiWali(CTX){

/* ================= DATA CONTOH (nanti dari Google Sheets) ================= */
const TZ='Asia/Jakarta';
const iso=d=>d.toLocaleDateString('en-CA',{timeZone:TZ});
const today=new Date(iso(new Date())+'T00:00:00');
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const HARI=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const tglLbl=s=>{const d=new Date(s+'T00:00:00');return HARI[d.getDay()]+' '+d.getDate()};
const rupiah=n=>'Rp'+Math.round(n).toLocaleString('id-ID');

const HARGA=499000; /* contoh — harga cycle belum diputuskan */
const WALI={pendamping:['Ibu Rina (istri)','Nenek'],nama:'Bpk. Joko',panggil:'Joko',kode:'JOKO7',alamat:'Laweyan, Surakarta',poin:320,voucher:[{pct:5,exp:'28 Feb'}],izinDarurat:1,
  ref:{asesmen:2,lunas:1,perpanjang:0,maks:5}};
const GURU={'Ahmad Fauzi':{gelar:'Ustadz',bintang:4.9,sesi:128,marhalah:'Mutawassith',foto:'assets/ustadz.webp'},
            'Siti Aminah':{gelar:'Ustadzah',bintang:4.8,sesi:212,marhalah:'Mutqin',foto:'assets/ustadzah.webp'}};
const ANAK=[
 {n:'Hafidz',u:7,p:'Tartil',c:4,k:2,start:20,ritme:'Middle',mode:'Offline',guru:'Ahmad Fauzi',target:'A',pindah:0,
  sekolah:{nama:'SDIT Al-Hikmah',ujian:'UAS',tgl:iso(addD(today,38)),list:[['An-Nas',1],['Al-Falaq',1],['Al-Ikhlas',1],['Al-Lahab',1],['An-Nashr',0],['Al-Kafirun',0]]}},
 {n:'Nisa',u:5,p:'Ta’rif',c:1,k:3,start:0,ritme:'Fast',mode:'Offline',guru:'Siti Aminah',target:'A',pindah:0,sekolah:null}
];
/* Laporan terbaru dari guru yang menunggu konfirmasi */
let PENDING={anak:'Hafidz',guru:'Ahmad Fauzi',tgl:iso(today),jam:'15:30',ket:'Tartil · sesi 3 dari 4',nilai:{Makhraj:3,Harakat:4,Mad:2,Kelancaran:3},
  materi:['Pembuka, doa & murajaah','Mad thabi’i: contoh & latihan','Tilawah An-Nas – Al-Falaq'],catatan:'MasyaAllah, bacaan makin lancar. Mad thabi’i masih perlu dipanjangkan 2 harakat — mohon diulang di rumah 5 menit/hari.',vn:'0:18'};
let RIWAYAT=[
 {anak:'Hafidz',tgl:iso(addD(today,-3)),ket:'Tartil · sesi 2 dari 4',nilai:{Makhraj:3,Harakat:3,Mad:2,Kelancaran:3},catatan:'Fokus ananda sangat baik.',bintang:5},
 {anak:'Hafidz',tgl:iso(addD(today,-7)),ket:'Tartil · sesi 1 dari 4',nilai:{Makhraj:2,Harakat:3,Mad:2,Kelancaran:2},catatan:'Makhraj ع perlu latihan.',bintang:5},
 {anak:'Nisa',tgl:iso(addD(today,-2)),ket:'Ta’rif · sesi 3 dari 4',nilai:{Makhraj:3,Harakat:3,Mad:1,Kelancaran:2},catatan:'Huruf ت–ث sudah bisa dibedakan.',bintang:5}
];
const JADWAL=[
 [1,'16:00','Hafidz','Offline','Tartil · sesi 4 dari 4','jadwal'],
 [2,'15:30','Nisa','Offline','Ta’rif · sesi 4 dari 4','ajuanGuru'],
 [4,'16:00','Hafidz','Offline','Tartil · sesi 1 cycle 5','jadwal'],
 [5,'15:30','Nisa','Offline','Ta’rif · sesi 1 cycle 2','jadwal']
].map((j,i)=>({id:'W'+i,tgl:iso(addD(today,j[0])),jam:j[1],anak:j[2],mode:j[3],ket:j[4],status:j[5]}));
JADWAL[1].ajuan={dari:'Ustadzah Siti Aminah',jenis:'Pindah ke online',alasan:'Hujan deras diprakirakan sore hari'};
const SLOT=[1,2,3,4,5,6].flatMap(d=>['08:00','16:00','19:30'].map(t=>({tgl:iso(addD(today,d)),jam:t}))).filter(s=>!JADWAL.some(j=>j.tgl===s.tgl&&j.jam===s.jam)).slice(0,9);
JADWAL.push({id:'W9',tgl:iso(today),jam:'19:00',anak:'Nisa',mode:'Offline',ket:'Ta’rif · sesi 4 dari 4',status:'hariini'});
const PROMO=[
 {t:'Kelas Tahfidz Liburan',s:'Juz 30 intensif 4 pekan · kuota 20 anak',c:'a',ic:'heart'},
 {t:'Diskon Saudara 5%',s:'Kakak & adik les bersama guru yang sama',c:'b',ic:'murid'},
 {t:'Buku Mengenal Mad',s:'Edisi baru · gratis ongkir Solo Raya',c:'c',ic:'alif'}
];
const SOP=['Ananda berpakaian rapi & menutup aurat','Sudah berwudhu & ke kamar kecil','Meja & tempat belajar rapi, di ruang terbuka','Al-Qur\u2019an & buku Qumahir siap','Alat tulis & air minum tersedia','TV & gawai dimatikan agar fokus','Ada anggota keluarga dewasa di rumah'];
let SOPCEK={}, PENGINGAT={wa:true,app:true,waktu:'1 jam'};
const NOTIF=[
 {t:'18:00',m:'Pengingat: les Nisa 1 jam lagi · siapkan tempat belajar & buku',ic:'bell'},
 {t:'15:31',m:'Hafidz mulai les bersama Ust. Ahmad · lokasi sesuai',ic:'spark'},
 {t:'16:32',m:'Les Hafidz selesai · laporan siap dibaca',ic:'doc'},
 {t:'14:05',m:'Ustadzah Siti mengajukan pindah online untuk Nisa (Sel)',ic:'jadwal'},
 {t:'Kemarin',m:'Promo: Kelas Tahfidz Liburan dibuka',ic:'gift'}
];
const BUKU=[
 {id:'B1',n:'Mengenal Huruf',sub:'Buku 1 · Ta’rif',ar:'ا ب ت',dg:35000,ct:65000,tahap:'Ta’rif'},
 {id:'B2',n:'Mengenal Tanda Baca',sub:'Buku 2 · Ta’rif',ar:'بَ بِ بُ',dg:35000,ct:65000,tahap:'Ta’rif'},
 {id:'B3',n:'Mengenal Mad',sub:'Buku 3 · Tartil',ar:'آ',dg:35000,ct:65000,tahap:'Tartil'},
 {id:'B4',n:'ALBITAH',sub:'Al Abidin Tahsin · rujukan utama',ar:'تحسين',dg:49000,ct:95000,tahap:'Tahsin'},
 {id:'B5',n:'Kartu Huruf Hijaiyah',sub:'Media ajar · 30 kartu',ar:'ح',dg:0,ct:45000,tahap:'Ta’rif'}
];
const CALON=[
 {n:'Siti Aminah',gelar:'Ustadzah',b:'4,8',sesi:212,m:'Mutqin',foto:'assets/ustadzah.webp',slot:'Rabu 16:30',why:['Guru Nisa · bisa satu kunjungan, diskon saudara 5%','Spesialis Ta\u2019rif usia 4–7 th','±3 km · kosong Rabu & Jumat sore']},
 {n:'Ahmad Fauzi',gelar:'Ustadz',b:'4,9',sesi:128,m:'Mutawassith',foto:'assets/ustadz.webp',slot:'Senin 17:00',why:['Guru Hafidz · sudah kenal keluarga','Mengajar Ta\u2019rif & Tartil','±2 km · kosong Senin & Kamis sore']},
 {n:'Hasan Basri',gelar:'Ustadz',b:'4,7',sesi:64,m:'Mutawassith',foto:'',slot:'Selasa 16:00',why:['Terbiasa dengan anak ritme cepat','±4 km · kosong Selasa & Sabtu pagi']}
];
let CART=[], PAKAI_POIN=false, LIVE=null, QRT=null, TA={step:'form',nama:'',usia:'',jk:'Laki-laki',pref:'Bebas',guru:0}, REKO={teks:'',chips:[]};
const BAYAR=[{tgl:'2 Nov',ket:'Cycle 4 · Hafidz',n:HARGA,st:'Lunas'},{tgl:'25 Nov',ket:'Cycle 1 · Nisa',n:HARGA*0.95,st:'Lunas'},{tgl:'5 Okt',ket:'Cycle 3 · Hafidz',n:HARGA,st:'Lunas'}];

const JOURNEY=[{n:'Ta’rif',at:0,ic:'alif'},{n:'Tartil',at:27,ic:'wave'},{n:'Tahsin',at:51,ic:'spark'},{n:'Tahfidz',at:75,ic:'heart'},{n:'Juz 30',at:115,ic:'crown'}];
const KOMP=['Makhraj','Harakat','Mad','Kelancaran'];
const SKALA=['Perlu bimbingan','Berkembang','Baik','Mahir'];

/* ================= IKON ================= */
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

I.wa='<path d="M3.5 20.5l1.4-4.2A8.6 8.6 0 1 1 8 19.3z"/><path d="M9.2 8.4c.3-.6.9-.6 1.2 0l.7 1.5c.1.3 0 .6-.2.8l-.6.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.6c.2-.2.5-.3.8-.2l1.5.7c.6.3.6.9 0 1.2-.7.6-1.6.8-2.5.5-2.3-.8-4.1-2.6-4.9-4.9-.3-.9-.1-1.8.6-2.4z" fill="currentColor" stroke="none"/>';
I.play='<path d="M8 5l11 7-11 7z" fill="currentColor"/>';
I.starF='<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z" fill="currentColor" stroke="none"/>';
I.card='<rect x="3.5" y="6" width="17" height="13" rx="3"/><path d="M3.5 10.5h17"/>';
I.medal='<circle cx="12" cy="14" r="5.5"/><path d="M9 3l3 5 3-5M12 11.5v5M10 14h4"/>';
const svg=(k,s=20,c='currentColor')=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="'+c+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>';
function qr(seedN=1){let s='';const N=21,c=4;const fin=(x,y)=>{for(const [a,b] of [[0,0],[14,0],[0,14]]){if(x>=a&&x<a+7&&y>=b&&y<b+7){const dx=x-a,dy=y-b;return (dx===0||dx===6||dy===0||dy===6||(dx>1&&dx<5&&dy>1&&dy<5))?1:0}}return -1};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const f=fin(x,y);let on=f===1;if(f===-1){let v=(x*73856093)^(y*19349663)^(seedN*83492791);v=(v^(v>>>13))*1274126177;on=((v>>>16)&7)<3;}if(on)s+=`<rect x="${x*c}" y="${y*c}" width="${c}" height="${c}"/>`;}
  return `<svg viewBox="0 0 ${N*c} ${N*c}" fill="#02494F" shape-rendering="crispEdges">${s}</svg>`;}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ================= STATE ================= */
const TERAP=(d)=>{Object.assign(WALI,d.WALI);Object.keys(GURU).forEach(k=>delete GURU[k]);Object.assign(GURU,d.GURU);
  ANAK.splice(0,ANAK.length,...d.ANAK);PENDING=d.PENDING;RIWAYAT.splice(0,RIWAYAT.length,...d.RIWAYAT);
  JADWAL.splice(0,JADWAL.length,...d.JADWAL);BAYAR.splice(0,BAYAR.length,...d.BAYAR);LIVE=d.LIVE;
  if(d.PROMO)PROMO.splice(0,PROMO.length,...d.PROMO);};
TERAP(CTX.data);
let tab='beranda', anakIdx=0, bintangPilih=0, alasanRendah='', vnPlay=false, UB=null, PAY={voucher:true,metode:'qris',step:'pilih'}, CAP=null;
const view=document.getElementById('view'), sheet=document.getElementById('sheet');
const anakAktif=()=>ANAK[anakIdx];
const anakBy=n=>ANAK.find(a=>a.n===n);
const jamLagi=j=>(new Date(j.tgl+'T'+j.jam+':00')-Date.now())/36e5;

/* ================= PERJALANAN BELAJAR ================= */
function posPct(x){for(let i=0;i<JOURNEY.length-1;i++){const a=JOURNEY[i].at,b=JOURNEY[i+1].at;if(x<=b)return (i+(x-a)/(b-a))/(JOURNEY.length-1)*100;}return 100;}
function journey(a){
  const done=(a.c-1)*4+a.k, now=a.start+done, ti=JOURNEY.findIndex(j=>j.at>a.start), tgtIdx=Math.max(2,ti===-1?JOURNEY.length-1:ti), tgt=JOURNEY[tgtIdx];
  return {now,tgt,tgtIdx,pct:Math.min(100,Math.round(done/(tgt.at-a.start)*100)),sisa:Math.max(0,tgt.at-now)};
}
function track(a){
  const J=journey(a);
  return `<h4 class="mto">Menuju <em>${J.tgt.n}</em> <span>${J.pct}%</span></h4>
  <div class="track"><div class="rail"></div><div class="fill" style="width:${posPct(J.now)}%"></div>${JOURNEY.map((j,i)=>`<span class="node ${J.now>=j.at?'pass':''} ${i===J.tgtIdx?'goal':''}" style="left:${i/(JOURNEY.length-1)*100}%">${svg(j.ic,15)}<em>${j.n}</em></span>`).join('')}</div>`;
}
const kredit=a=>[1,2,3,4].map(i=>`<i class="${i<=a.k?'on':''}"></i>`).join('');

/* ================= BERANDA ================= */
function pageBeranda(){
  const next=JADWAL.filter(j=>j.status!=='batal').sort((a,b)=>(a.tgl+a.jam).localeCompare(b.tgl+b.jam));
  if(!ANAK.length)return CTX.berandaKosong();const a=anakAktif(), g=GURU[a.guru], J=journey(a);
  const ajuan=JADWAL.filter(j=>j.status==='ajuanGuru');
  return `
  <div class="hello"><small>Assalamu'alaikum,</small><h1>${WALI.sapa} <em>${WALI.panggil}</em></h1><p>${today.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p></div>
  <div class="promoWrap" id="promoWrap">${PROMO.map((x,i)=>`<section class="promo p${x.c}"><img class="orn" src="assets/logo-icon-white.png" alt=""><span class="ptag">Promo Qumahir</span><h3>${x.t}</h3><p>${x.s}</p><div class="pact"><button class="go" data-promo="${i}">Lihat</button><button class="go soft" data-sharepromo="${i}">${svg('share',14)} Bagikan</button></div><span class="pic">${svg(x.ic,40)}</span></section>`).join('')}</div>
  <div class="pager" id="ppager">${PROMO.map((x,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>
  ${LIVE?liveCard():remindCard()}
  ${PENDING?konfCard():''}
  ${ajuan.map(j=>`<div class="glass trow" style="margin-bottom:12px;border-color:rgba(127,230,221,.45)"><span class="tico t2">${svg('jadwal',17)}</span><div class="isi"><b>${j.ajuan.dari} mengajukan ${j.ajuan.jenis.toLowerCase()}</b><small>${j.anak} · ${tglLbl(j.tgl)} ${j.jam} · ${j.ajuan.alasan}</small></div><button class="go" data-tinjau="${j.id}">Tinjau</button></div>`).join('')}
  <div class="anakWrap" id="anakWrap">${ANAK.map((x,i)=>{const Jx=journey(x);return `<section class="anak glass">
    <div class="top2"><div class="avk ${i?'b':''}">${x.n[0]}</div><div style="flex:1"><small>Ananda</small><h2>${x.n} <small>· ${x.u} th</small></h2><small>${x.p} · ${x.mode} · bersama ${GURU[x.guru].gelar} ${x.guru.split(' ')[0]}</small></div>
    <div class="eta">${Jx.sisa?`<b>±${Jx.sisa}</b><small>pertemuan lagi</small>`:'<b class="ok">Siap</b><small>naik tahap</small>'}</div></div>
    ${track(x)}
    <div class="mmeta" style="margin-bottom:0"><span>Cycle ke-${x.c} <span class="kr">${kredit(x)}</span></span><span>Ritme ${x.ritme}</span></div>
  </section>`}).join('')}<section class="anak glass addk"><button data-tambah="1"><span class="plus">${svg('plus',30)}</span><b>Tambah ananda</b><small>Cek kemampuan gratis · diskon saudara 5%</small></button></section></div>
  <div class="pager" id="pager">${ANAK.map((x,i)=>`<i class="${i===anakIdx?'on':''}"></i>`).join('')}<i></i></div>

  <div class="stats">
    <div class="stat glass tile"><span class="ring">${svg('card',17)}</span><span class="lbl">Kredit ${a.n}</span><span class="num">${4-a.k} sisa</span><span class="sub">${a.k} dari 4 terpakai</span><button class="btn gold" data-tab="bayar">Perpanjang</button></div>
    <div class="stat glass tile"><span class="ring">${svg('jadwal',17)}</span><span class="lbl">Kelas berikutnya</span><span class="num" style="font-size:19px;padding-right:34px">${next[0]?tglLbl(next[0].tgl)+' · '+next[0].jam:'—'}</span><span class="sub">${next[0]?next[0].anak+' · '+next[0].mode:''}</span><button class="btn" data-tab="jadwal">Lihat jadwal</button></div>
    <button class="stat glass" data-tab="belajar"><span class="ring">${svg('doc',17)}</span><span class="lbl">Rapor terbaru</span><span class="num" style="font-size:21px">Cycle ${a.c-1} · Baik</span><span class="sub">Lihat perkembangan</span></button>
    <button class="stat glass" data-tab="akun"><span class="ring">${svg('gift',17)}</span><span class="lbl">Voucher & poin</span><span class="num" style="font-size:21px">${WALI.voucher.length} voucher</span><span class="sub">${WALI.poin} poin · ajak keluarga</span></button>
  </div>

  <h3 class="sec">Capaian ananda</h3>
  <div class="glass capai"><div class="medal">${svg('medal',26)}</div><div><b>${ANAK[0]?ANAK[0].n:'Ananda'} terus bertumbuh bersama Qumahir</b><small>Bagikan rasa syukur ini ke keluarga</small></div><button class="go" data-capai="tartil">Bagikan</button></div>

  <h3 class="sec">Guru ${a.n}</h3>
  <section class="ghero"><img class="orn" src="assets/logo-icon-white.png" alt="">
    <div class="gtxt"><span class="glbl">Pengajar QUMAHIR · ${a.p}</span>
      <h2>${g.gelar}<br><em>${a.guru}</em></h2>
      <div class="gchips"><span class="chip g">★ ${String(g.bintang).replace('.',',')} · ${g.sesi} sesi</span><span class="chip w">${g.marhalah}</span></div>
    </div>
    <img class="gimg" src="${g.foto}" alt="Foto ${g.gelar} ${a.guru}">
  </section>
  <div class="gacts"><button aria-label="Chat dengan guru">${svg('chat',18)}<span>Chat guru</span></button><button aria-label="WhatsApp admin Qumahir" class="wa">${svg('wa',18)}<span>WA Admin</span></button></div>
  <p class="note" style="margin-top:6px">Chat tercatat di aplikasi · nomor pribadi guru tidak ditampilkan</p>
  <button class="btn" data-reko="1" style="margin-top:8px">${svg('star',18)} Rekomendasikan ${g.gelar} ${a.guru.split(' ')[0]}</button>

  <h3 class="sec">Jadwal pekan ini <button data-tab="jadwal">Semua ›</button></h3>
  <div class="tl" style="margin-top:0">${next.slice(0,3).map(jadwalRow).join('')}</div>`;
}

function remindCard(){
  const j=JADWAL.find(x=>x.status==='hariini'); if(!j)return '';
  const mnt=Math.round((new Date(j.tgl+'T'+j.jam+':00')-Date.now())/6e4);
  const kapan=mnt>0&&mnt<=180?(mnt>=60?'±'+Math.round(mnt/60)+' jam lagi':mnt+' menit lagi'):'hari ini pukul '+j.jam;
  const done=SOP.filter((s,i)=>SOPCEK[i]).length, siap=done===SOP.length;
  return `<section class="glass remind ${siap?'siap':''}"><div class="lhd">${svg('bell',18)}<b>Pengingat les · ${j.anak} ${kapan}</b></div>
    <p class="lead" style="margin:6px 0 8px">${GURU[anakBy(j.anak).guru].gelar} ${anakBy(j.anak).guru} datang pukul ${j.jam}. Yuk siapkan ananda:</p>
    <div class="sopl">${SOP.map((s,i)=>`<button class="chk ${SOPCEK[i]?'y':''}" data-sop="${i}"><span class="ck ${SOPCEK[i]?'y':''}">${SOPCEK[i]?'✓':''}</span>${s}</button>`).join('')}</div>
    <div class="bar" style="margin-top:10px"><i style="width:${done/SOP.length*100}%"></i></div>
    <div class="mmeta" style="margin:6px 0 0"><span>${siap?'MasyaAllah, ananda siap belajar':done+' dari '+SOP.length+' siap'}</span><span>${svg('wa',13)} juga via WhatsApp</span></div>
    ${siap?`<button class="btn gold" data-qr="${j.id}">${svg('qr',18)} Tampilkan QR absen</button>`:''}</section>`;
}
function liveCard(){const g=GURU[anakBy(LIVE.anak).guru];
  return `<section class="glass live" id="liveCard"><div class="lhd"><span class="pulse"></span><b>Sedang les</b><span class="ltime live-t" data-start="${LIVE.start}">${menit(Date.now()-LIVE.start)}</span></div>
   <div class="row" style="margin-top:10px"><div class="avk b">${LIVE.anak[0]}</div><div style="flex:1"><b style="font-size:16px">${LIVE.anak} bersama ${g.gelar} ${anakBy(LIVE.anak).guru.split(' ')[0]}</b><br><small>Mulai ${LIVE.jam} · ${LIVE.via} · ${LIVE.ket}</small></div></div>
   <div class="info" style="margin-top:10px">${svg('wa',16)} Notifikasi WhatsApp terkirim ke Anda & pendamping saat les mulai dan selesai.</div>
   </section>`;}
const menit=ms=>{const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function konfCard(){
  const P=PENDING,g=GURU[P.guru];
  return `<section class="glass konf" id="konf">
    <span class="tag">${svg('spark',13)} Sesi selesai · perlu konfirmasi</span>
    <h3>${P.anak} sudah belajar hari ini</h3><small>${g.gelar} ${P.guru} · ${P.jam} · ${P.ket}</small>
    <div class="nilai4">${KOMP.map(k=>`<div class="n${P.nilai[k]}"><b>${P.nilai[k]}</b><span>${k}</span></div>`).join('')}</div>
    <div class="quote">${esc(P.catatan)}</div>
    ${P.vn?`<button class="vn" data-vn="1"><span class="play">${svg(vnPlay?'jadwal':'play',14)}</span><small style="color:var(--muted)">${P.vn}</small></button>`:''}
    <div class="stars">${[1,2,3,4,5].map(n=>`<button class="${n<=bintangPilih?'on':''}" data-bintang="${n}" aria-label="${n} bintang">${svg('starF',34)}</button>`).join('')}</div>
    <div class="starlbl">${['Ketuk bintang untuk menilai sesi','Kurang','Cukup','Baik','Sangat baik','MasyaAllah, luar biasa'][bintangPilih]}</div>
    ${bintangPilih&&bintangPilih<=3?`<div class="qk" style="justify-content:center;margin-top:8px">${['Guru terlambat','Materi kurang jelas','Durasi kurang','Lainnya'].map(x=>`<button class="${alasanRendah===x?'on':''}" data-alasan="${x}">${x}</button>`).join('')}</div>`:''}
    <div class="row2"><button class="btn gold" data-konfirm="1">Konfirmasi sesi</button><button class="btn" data-keberatan="1">Keberatan</button></div>
    <p class="note">Jika tidak dikonfirmasi, sesi otomatis sah dalam 24 jam</p>
  </section>`;
}

function jadwalRow(j){
  if(j.status==='hariini') return `<div class="glass trow"><div class="jam"><b>${j.jam}</b><span>Hari ini</span></div><div class="isi"><b>${j.anak}</b><small>${j.ket}</small><span class="mode off">● Offline · di rumah</span></div><button class="go" data-qr="${j.id}">${svg('qr',15)} QR absen</button></div>`;
  if(j.status==='live') return `<div class="glass trow"><div class="jam"><b>${j.jam}</b><span>Hari ini</span></div><div class="isi"><b>${j.anak}</b><small>${j.ket}</small></div><span class="stt ok">● Sedang<br>les</span></div>`;
  if(j.status==='selesai') return `<div class="glass trow"><div class="jam"><b>${j.jam}</b><span>Hari ini</span></div><div class="isi"><b>${j.anak}</b><small>${j.ket}</small></div><span class="stt ok">✓ Selesai</span></div>`;
  const st={jadwal:'',ajuanWali:`<span class="stt wait">${j.ajuan?j.ajuan.jenis:''}<br>menunggu guru</span>`,ajuanGuru:`<button class="go" data-tinjau="${j.id}">Tinjau</button>`,online:'<span class="stt ok">Pindah<br>online ✓</span>'}[j.status]||'';
  return `<div class="glass trow"><div class="jam"><b>${j.jam}</b><span>${tglLbl(j.tgl)}</span></div>
   <div class="isi"><b>${j.anak}</b><small>${j.ket}</small><span class="mode ${j.mode==='Offline'?'off':'on'}">● ${j.mode==='Offline'?'Offline · di rumah':'Online'}</span></div>
   ${j.status==='jadwal'?`<button class="ubah" data-ubah="${j.id}">${svg('jadwal',15)} Ubah</button>`:st}</div>`;
}

/* ================= BELAJAR ================= */
function pageBelajar(){
  if(!ANAK.length)return CTX.berandaKosong();const a=anakAktif();
  const pilih=`<div class="seg glass" style="margin-bottom:14px">${ANAK.map((x,i)=>`<button class="${i===anakIdx?'on':''}" data-anak="${i}">${x.n}</button>`).join('')}</div>`;
  const tgtSeg=`<div class="seg glass">${[['A','Kurikulum Qumahir'],['B','Target Sekolah']].map(t=>`<button class="${a.target===t[0]?'on':''}" data-target="${t[0]}">${t[1]}</button>`).join('')}</div>`;
  let body='';
  if(a.target==='A'){const J=journey(a);
    body=`<div class="glass mcard">${track(a)}<div class="mmeta"><span>Cycle ke-${a.c} <span class="kr">${kredit(a)}</span></span><span>${J.sisa?'±'+J.sisa+' pertemuan · ±'+Math.ceil(J.sisa/4)+' cycle':'Siap evaluasi naik'}</span></div>
      <p class="lead" style="margin:0">Estimasi dari hasil asesmen awal, ritme belajar ${a.ritme}, dan sesi yang sudah tuntas.</p></div>`;
  } else {
    const S=a.sekolah;
    if(!S){body=`<div class="glass cd"><b>Masukkan target dari sekolah</b><p class="lead" style="margin:4px 0 10px">Ketik target atau unggah silabus/promes. Tim kurikulum Qumahir akan menyusunnya jadi rencana belajar.</p>
      <input class="inp" placeholder="Contoh: Hafal Al-Ma'un s.d. An-Nas" aria-label="Target"><input class="inp" type="date" style="margin-top:8px" aria-label="Tenggat">
      <label class="file"><input type="file" accept="application/pdf" data-file="1">${svg('upload',18)} Unggah PDF silabus / promes</label><button class="btn gold" data-simpan-target="1">Kirim ke tim kurikulum</button></div>`;}
    else{const done=S.list.filter(x=>x[1]).length,hari=Math.round((new Date(S.tgl+'T00:00:00')-today)/864e5),perlu=(S.list.length-done)*2,tersedia=Math.floor(hari/7)*2;
      body=`<div class="glass cd"><small style="color:var(--muted)">${S.nama} · ${S.ujian}</small><div style="display:flex;align-items:flex-end;gap:16px;margin:8px 0 10px"><div><div class="big">${done}/${S.list.length}</div><small style="color:var(--muted)">surat tuntas</small></div><div><div class="big" style="color:#7fe6dd">${hari}</div><small style="color:var(--muted)">hari menuju ${S.ujian}</small></div></div>
        <div class="bar"><i style="width:${done/S.list.length*100}%"></i></div>
        <div class="info ${perlu>tersedia?'warn':''}" style="margin-top:10px">${svg('spark',16)} ${perlu>tersedia?`Perkiraan butuh ±${perlu} sesi, tersedia ±${tersedia}. Disarankan tambah 1 sesi per pekan.`:`Perkiraan butuh ±${perlu} sesi, tersedia ±${tersedia}. InsyaAllah tercapai sebelum ${S.ujian}.`}</div>
        <div style="margin-top:6px">${S.list.map(x=>`<div class="tgt"><span class="ck ${x[1]?'y':''}">${x[1]?'✓':''}</span>${x[0]}</div>`).join('')}</div>
        <label class="file"><input type="file" accept="application/pdf" data-file="1">${svg('upload',18)} Perbarui dari PDF silabus</label></div>`;}
  }
  const rw=RIWAYAT.filter(r=>r.anak===a.n);
  return `<div class="head"><h2>Belajar <em>${a.n}</em></h2></div>${pilih}
  <h3 class="sec" style="margin-top:0">Target belajar</h3>${tgtSeg}<div style="margin-top:12px">${body}</div>
  <h3 class="sec">Riwayat laporan sesi</h3>
  ${rw.length?rw.map(r=>`<div class="glass lap"><div class="hd"><b>${tglLbl(r.tgl)}</b><small>${r.ket} · ${'★'.repeat(r.bintang)}</small></div>
    <div class="mini4">${KOMP.map(k=>`<span>${k} <b>${r.nilai[k]}</b></span>`).join('')}</div><p>${esc(r.catatan)}</p></div>`).join(''):'<div class="glass empty">Belum ada laporan.</div>'}
  <button class="btn" data-rapor="1">${svg('doc',18)} Rapor cycle ${a.c-1>0?a.c-1:1} (otomatis)</button>`;
}

/* ================= JADWAL ================= */
function pageJadwal(){
  const list=JADWAL.slice().sort((a,b)=>(a.tgl+a.jam).localeCompare(b.tgl+b.jam));
  return `<div class="head"><h2>Jadwal <em>ananda</em></h2></div>
  <div class="info">${svg('spark',16)} Izin ≥6 jam sebelum kelas: kredit tidak terpotong. Izin darurat tersisa ${WALI.izinDarurat}× cycle ini.</div>
  <div class="tl">${list.map(jadwalRow).join('')}</div>`;
}

/* ================= BAYAR ================= */
function pageBayar(){
  if(!ANAK.length)return CTX.berandaKosong();const a=anakAktif(),v=WALI.voucher[0],pot=PAY.voucher&&v?HARGA*v.pct/100:0;
  let aksi='';
  if(PAY.step==='pilih') aksi=CTX.aksiBayar(a);
  if(PAY.step==='qris') aksi=`<div class="qris">${qr(3)}<div>QRIS QUMAHIR · ${rupiah(HARGA-pot)}</div></div><p class="note">Pindai dengan e-wallet atau m-banking</p><button class="btn gold" data-sudah="1">Saya sudah bayar</button>`;
  if(PAY.step==='transfer') aksi=`<div class="glass cd" style="margin-top:10px"><small style="color:var(--muted)">Transfer ke</small><b style="display:block;font-size:17px;margin-top:2px">Bank Syariah · 7123 4567 89</b><small style="color:var(--muted)">a.n. Qumahir (contoh)</small></div><label class="file"><input type="file" accept="image/*" data-file="bukti">${svg('upload',18)} Unggah bukti transfer</label><button class="btn gold" data-sudah="1">Kirim bukti</button>`;
  if(PAY.step==='tunggu') aksi=`<div class="info" style="margin-top:12px">${svg('spark',16)} Pembayaran sedang diverifikasi admin (biasanya &lt;1 jam). Jadwal cycle ${a.c+1} langsung tersusun setelah lunas.</div>`;
  return `<div class="head"><h2>Bayar & <em>paket</em></h2></div>
  <div class="seg glass" style="margin-bottom:12px">${ANAK.map((x,i)=>`<button class="${i===anakIdx?'on':''}" data-anak="${i}">${x.n}</button>`).join('')}</div>
  <div class="glass pay"><small style="color:var(--muted)">Perpanjang ${a.n}</small><h3 style="font-size:22px;margin:2px 0 10px">Learning Cycle ${a.c+1} · 4 sesi</h3>
    <div class="price"><span>Paket ${a.p} · ${a.mode}</span><span>${rupiah(HARGA)}</span></div>
    ${v?`<button class="toggle" data-voucher="1"><span class="sw ${PAY.voucher?'on':''}"></span><span style="flex:1"><b style="font-size:14px">Voucher referal ${v.pct}%</b><br><small style="color:var(--muted)">Berlaku s.d. ${v.exp} · hanya untuk perpanjangan</small></span><b style="color:var(--amber2)">−${rupiah(HARGA*v.pct/100)}</b></button>`:''}
    <div class="price tot"><span>Total</span><b>${rupiah(HARGA-pot)}</b></div>
    ${aksi}
    <p class="note">Pilot: pembayaran lewat admin Qumahir, lalu admin menandai lunas</p></div>
  <h3 class="sec">Riwayat pembayaran</h3>
  <div class="glass card">${BAYAR.map(b=>`<div class="tgt" style="justify-content:space-between"><span><b style="font-size:14.5px">${b.ket}</b><br><small style="color:var(--muted)">${b.tgl}</small></span><span style="text-align:right">${rupiah(b.n)}<br><small style="color:#7fe6dd">${b.st}</small></span></div>`).join('')}</div>`;
}

/* ================= AKUN & REFERAL ================= */
function pageAkun(){
  const R=WALI.ref;
  const tiers=[['1','Teman menyelesaikan cek kemampuan gratis','+10 poin per keluarga',R.asesmen,R.asesmen?R.asesmen+' keluarga':'belum'],
               ['2','Teman lunas cycle pertama','Anda: voucher 5% perpanjangan · Teman: potongan 5%',R.lunas,R.lunas?R.lunas+' keluarga':'belum'],
               ['3','Teman memperpanjang cycle kedua','Anda: 1 sesi gratis',R.perpanjang,R.perpanjang?R.perpanjang+' keluarga':'belum']];
  return `<div class="head"><h2>Akun & <em>ajak</em></h2></div>
  <div class="glass card"><div class="row"><div class="avk">${WALI.inisial}</div><div><b>${WALI.nama}</b><br><small>${WALI.alamat} · ${ANAK.length} ananda</small></div></div>
    <div class="kode glass dark"><div><small style="opacity:.8">Kode ajak keluarga</small><br><b>${WALI.kode}</b></div><button class="go" data-capai="tartil">Bagikan</button></div></div>
  <h3 class="sec">Ajak keluarga lain</h3>
  <div class="glass card">${tiers.map(t=>`<div class="tier ${t[3]?'done':''}"><span class="num2">${t[0]}</span><div style="flex:1"><b>${t[1]}</b><small>${t[2]}</small></div><small style="color:${t[3]?'var(--amber2)':'var(--muted)'}">${t[4]}</small></div>`).join('')}</div>
  <div class="glass duta"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>Keluarga Duta Qumahir</b><small style="color:var(--muted)">${R.lunas} dari ${R.maks}</small></div>
    <div class="bar"><i style="width:${R.lunas/R.maks*100}%"></i></div><small style="color:var(--muted)">Ajak ${R.maks} keluarga untuk lencana Duta & undangan acara khusus.</small></div>
  <p class="note">Satu keluarga baru hanya punya satu pengajak · voucher tidak dapat diuangkan · berlaku 3 bulan</p>
  <div class="glass card menu" style="margin-top:12px">${[['card','Paket & pembayaran','bayar'],['plus','Tambah ananda','tambah'],['user','Pendamping di rumah ('+WALI.pendamping.length+' HP)','pendamping'],['home','Alamat rumah (untuk jarak guru)',''],['bell','Pengingat les','pengingat'],['profil','Ganti PIN','gantipin'],...(CTX.peranLain?[['home','Ganti peran','gantiperan']]:[]),['out','Keluar','keluar']].map(i=>`<button data-menu="${i[2]}"><span class="mi">${svg(i[0],18)}</span><span>${i[1]}</span>›</button>`).join('')}</div>`;
}

function cover(b){return `<div class="cover c${b.id.slice(1)}"><img src="assets/logo-icon-white.png" alt=""><span class="ar">${b.ar}</span><small>${b.n}</small></div>`;}
function pageToko(){
  if(!ANAK.length)return CTX.berandaKosong();const a=anakAktif(), reko=BUKU.filter(b=>b.tahap===a.p||(a.p==='Tartil'&&b.id==='B3'));
  const item=b=>{const inC=CART.filter(c=>c.id===b.id);return `<div class="glass prod">${cover(b)}<div class="pi"><b>${b.n}</b><small>${b.sub}</small>
    <div class="vbtn">${b.dg?`<button data-beli="${b.id}|dg" class="${inC.some(c=>c.v==='dg')?'on':''}">Digital<br><b>${rupiah(b.dg)}</b></button>`:''}<button data-beli="${b.id}|ct" class="${inC.some(c=>c.v==='ct')?'on':''}">Cetak<br><b>${rupiah(b.ct)}</b></button></div></div></div>`;};
  return `<div class="head"><h2>Toko <em>Qumahir</em></h2></div>
  <div class="glass recom"><small>Rekomendasi untuk ${a.n} · tahap ${a.p}</small><div class="rlist">${reko.map(item).join('')}</div></div>
  <h3 class="sec">Semua buku & media</h3>${BUKU.filter(b=>!reko.includes(b)).map(item).join('')}
  <p class="note">Buku digital diberi watermark nama pembeli · harga contoh</p>
  ${CART.length?`<button class="cartbar" data-cart="1"><span class="cnt">${CART.length}</span><span style="flex:1;text-align:left">Lihat keranjang</span><b>${rupiah(cartTotal().sub)}</b></button>`:''}`;
}
function cartTotal(){const sub=CART.reduce((s,c)=>{const b=BUKU.find(x=>x.id===c.id);return s+(c.v==='dg'?b.dg:b.ct)},0);
  const ongkir=CART.some(c=>c.v==='ct')?15000:0, maxPoin=Math.floor(sub*0.3), poinRp=PAKAI_POIN?Math.min(WALI.poin*100,maxPoin):0;
  return {sub,ongkir,poinRp,total:sub+ongkir-poinRp};}
const PAGES={toko:pageToko,beranda:pageBeranda,belajar:pageBelajar,jadwal:pageJadwal,bayar:pageBayar,akun:pageAkun};
const NAV=[['beranda','Beranda','home'],['belajar','Belajar','progres'],['jadwal','Jadwal','jadwal'],['toko','Toko','bag'],['akun','Akun','profil']];
function render(){
  view.innerHTML=PAGES[tab]();
  document.getElementById('nav').innerHTML=NAV.map(n=>`<button class="${tab===n[0]?'on':''}" data-tab="${n[0]}" aria-label="${n[1]}">${svg(n[2],20)}<span>${n[1]}</span></button>`).join('');
  const pw=document.getElementById('promoWrap');
  if(pw)pw.addEventListener('scroll',()=>{const i=Math.round(pw.scrollLeft/pw.clientWidth);document.querySelectorAll('#ppager i').forEach((d,k)=>d.classList.toggle('on',k===i));},{passive:true});
  const w=document.getElementById('anakWrap');
  if(w){w.scrollLeft=anakIdx*w.clientWidth;let tm;w.addEventListener('scroll',()=>{const i=Math.round(w.scrollLeft/w.clientWidth);document.querySelectorAll('#pager i').forEach((d,k)=>d.classList.toggle('on',k===i));clearTimeout(tm);tm=setTimeout(()=>{if(i!==anakIdx&&i<ANAK.length){anakIdx=i;const y=window.scrollY;render();window.scrollTo(0,y);}},180);},{passive:true});}
}

/* ================= SHEET ================= */
const SHEETS={
  qr:(id)=>{const j=JADWAL.find(x=>x.id===id),a=anakBy(j.anak),g=GURU[a.guru]||{gelar:'Ustadz'};return `<h3 class="sec">QR absen · ${j.anak}</h3><p class="lead" style="margin:-4px 2px 12px">Tunjukkan ke ${g.gelar} ${a.guru} saat tiba. Guru memindai dari aplikasinya.</p>
    <div class="qrdyn"><div class="qwrap" id="qrBox"><small style="color:#02494F">Membuat QR…</small></div><div class="cdown"><i id="qrBar" style="width:100%"></i></div><small id="qrLeft">Berlaku 10 menit · sekali pakai</small></div>
    <div class="info">${svg('user',16)} Bisa juga dibuka dari HP keluarga lain yang masuk dengan akun ini.</div>
    <div class="info warn">${svg('spark',16)} QR hanya bisa dibuat sekitar jam les (±1 jam).</div>`;},
  pengingat:()=>`<h3 class="sec">Pengingat les</h3><p class="lead" style="margin:-4px 2px 12px">Pengingat dikirim sebelum les, berisi jadwal dan daftar persiapan ananda.</p>
    ${[['wa','WhatsApp','Ke Anda & pendamping di rumah'],['app','Di aplikasi','Kartu persiapan di beranda']].map(x=>`<button class="toggle" data-pg="${x[0]}|"><span class="sw ${PENGINGAT[x[0]]?'on':''}"></span><span style="flex:1"><b style="font-size:14px">${x[1]}</b><br><small style="color:var(--muted)">${x[2]}</small></span></button>`).join('')}
    <div class="fsec" style="margin-top:14px"><em>Kirim pengingat</em><div class="seg glass">${['30 menit','1 jam','2 jam'].map(w=>`<button class="${PENGINGAT.waktu===w?'on':''}" data-pg="waktu|${w}">${w}</button>`).join('')}</div></div>
    <div class="fsec"><em>Daftar persiapan (SOP)</em><div class="glass lst">${SOP.map(s=>`<div class="chk y" style="cursor:default"><span class="ck y">✓</span>${s}</div>`).join('')}</div></div>`,
  notif:()=>`<h3 class="sec">Notifikasi</h3>${NOTIF.map(n=>`<div class="glass trow" style="margin-bottom:8px"><span class="tico t2">${svg(n.ic,17)}</span><div class="isi"><b style="font-size:14.5px;font-weight:500">${n.m}</b><small>${n.t} · juga dikirim via WhatsApp</small></div></div>`).join('')}`,
  promo:(i)=>{const x=PROMO[i];return `<div class="promo p${x.c}" style="margin-bottom:12px"><img class="orn" src="assets/logo-icon-white.png" alt=""><span class="ptag">Promo Qumahir</span><h3>${x.t}</h3><p>${x.s}</p><span class="pic">${svg(x.ic,40)}</span></div>
    <p class="lead">Bagikan promo ini dengan kode <b style="color:var(--amber2)">${WALI.kode}</b>. Anda mendapat poin saat keluarga lain menyelesaikan cek kemampuan, dan voucher saat mereka lunas.</p>
    <div class="row2"><button class="btn gold" data-sharepromo="${i}">${svg('wa',18)} Bagikan</button><button class="btn" data-tab="bayar">Ambil promo</button></div>`;},
  reko:()=>{const a=anakAktif(),g=GURU[a.guru];const teks=REKO.teks||[...REKO.chips].join('. ');
    return `<h3 class="sec">Rekomendasikan guru</h3>
    <div class="qk">${['Sabar & telaten','Anak jadi semangat ngaji','Selalu tepat waktu','Laporannya jelas','Bacaan anak cepat membaik'].map(c=>`<button class="${REKO.chips.includes(c)?'on':''}" data-rc="${c}">${c}</button>`).join('')}</div>
    <textarea id="rekoTxt" rows="2" placeholder="Tulis pengalaman Anda (opsional)">${esc(REKO.teks)}</textarea>
    <div class="gposter"><img class="orn" src="assets/logo-icon-white.png" alt=""><img class="wm" src="assets/logo-word-white.png" alt="Qumahir"><span class="lbl2">Guru pilihan keluarga kami</span>
      <h2>${g.gelar}<br><em>${a.guru}</em></h2><span class="chip g" style="position:relative;z-index:2">★ ${String(g.bintang).replace('.',',')} · ${g.marhalah}</span>
      <p class="q">“${esc(teks||'Alhamdulillah, ananda jadi semangat mengaji.')}”</p><p class="by">— ${WALI.nama}, wali ${a.n}</p>
      <img class="ph" src="${g.foto}" alt=""><div class="qrs">${qr(5)}<small>Kode ${WALI.kode}</small></div></div>
    <button class="btn gold" data-sharereko="1">${svg('wa',18)} Bagikan rekomendasi</button>
    <p class="note">Testimoni juga tampil di profil guru · keluarga baru dari link ini: guru dapat poin, Anda dapat referal</p>`;},
  cart:()=>{const T=cartTotal(),hasCt=CART.some(c=>c.v==='ct');return `<h3 class="sec">Keranjang</h3>
    <div class="glass card">${CART.map((c,i)=>{const b=BUKU.find(x=>x.id===c.id);return `<div class="tgt" style="justify-content:space-between"><span><b style="font-size:14.5px">${b.n}</b><br><small style="color:var(--muted)">${c.v==='dg'?'Digital · PDF ber-watermark':'Cetak · dikirim'}</small></span><span style="text-align:right">${rupiah(c.v==='dg'?b.dg:b.ct)}<br><button class="ubah" data-hapus="${i}">Hapus</button></span></div>`}).join('')}</div>
    <button class="toggle" data-pakaipoin="1"><span class="sw ${PAKAI_POIN?'on':''}"></span><span style="flex:1"><b style="font-size:14px">Pakai ${WALI.poin} poin</b><br><small style="color:var(--muted)">1 poin = Rp100 · maks. 30% belanja</small></span><b style="color:var(--amber2)">−${rupiah(Math.min(WALI.poin*100,Math.floor(T.sub*0.3)))}</b></button>
    <div class="glass card" style="margin-top:10px"><div class="price"><span>Subtotal</span><span>${rupiah(T.sub)}</span></div>${hasCt?`<div class="price"><span>Ongkir flat</span><span>${rupiah(T.ongkir)}</span></div>`:''}${T.poinRp?`<div class="price"><span>Poin</span><span>−${rupiah(T.poinRp)}</span></div>`:''}<div class="price tot"><span>Total</span><b>${rupiah(T.total)}</b></div></div>
    <button class="btn gold" data-checkout="1">Bayar dengan QRIS</button>`;},
  tambah:()=>{
    if(TA.step==='form'){const seg=(k,opts)=>`<div class="seg glass" style="margin-top:8px">${opts.map(o=>`<button class="${TA[k]===o?'on':''}" data-ta="${k}|${o}">${o}</button>`).join('')}</div>`;
      const wajibUst=TA.jk==='Perempuan'&&+TA.usia>=10;
      return `<h3 class="sec">Tambah ananda</h3><p class="lead" style="margin:-4px 2px 12px">Mulai dengan cek kemampuan gratis 5 menit.</p>
      <input class="inp" id="taNama" placeholder="Nama panggilan ananda" value="${esc(TA.nama)}"><input class="inp" id="taUsia" type="number" inputmode="numeric" placeholder="Usia (tahun)" style="margin-top:8px" value="${esc(TA.usia)}">
      <div class="fsec" style="margin-top:12px"><em>Ananda</em>${seg('jk',['Laki-laki','Perempuan'])}</div>
      <div class="fsec"><em>Preferensi guru</em>${wajibUst?`<div class="info" style="margin:0">${svg('user',16)} Untuk ananda perempuan usia 10 tahun ke atas, Qumahir hanya merekomendasikan ustadzah.</div>`:seg('pref',['Bebas','Ustadz','Ustadzah'])}</div>
      <button class="btn gold" data-tastep="hasil">Mulai cek kemampuan</button>`;}
    const n=esc(TA.nama||'Ananda'),wajibUst=TA.jk==='Perempuan'&&+TA.usia>=10,pref=wajibUst?'Ustadzah':TA.pref;
    let list=CALON.filter(c=>pref==='Bebas'||c.gelar===pref);
    if(TA.step==='hasil') return `<h3 class="sec">Hasil cek kemampuan</h3>
      <div class="glass card"><b>MasyaAllah, ${n} sudah mengenal sebagian huruf hijaiyah.</b><p class="lead" style="margin:6px 0 0">Jika dikuatkan pada huruf bersambung dan harakat, insyaAllah dalam ±16–27 pertemuan ${n} siap membaca dengan tartil. Rekomendasi: program Ta'rif · offline.</p></div>
      <h3 class="sec">Guru yang cocok untuk ${n}</h3>
      <button class="btn gold" data-pilihguru="auto" style="margin-top:0">${svg('spark',18)} Pilihkan yang terbaik untuk saya</button>
      <p class="note" style="margin-bottom:10px">atau pilih sendiri dari ${list.length} guru yang paling cocok</p>
      ${list.map((c,i)=>`<section class="chero"><img class="orn" src="assets/logo-icon-white.png" alt="">
        <div class="ctop"><div class="ctxt"><span class="glbl">${i===0?'Paling cocok':'Pilihan '+(i+1)}</span><h2>${c.gelar}<br><em>${c.n}</em></h2>
          <div class="gchips"><span class="chip g">★ ${c.b} · ${c.sesi} sesi</span><span class="chip w">${c.m}</span></div></div>
          ${c.foto?`<img class="cimg" src="${c.foto}" alt="Foto ${c.gelar} ${c.n}">`:`<div class="csil">${svg('user',56)}<small>Foto resmi menyusul</small></div>`}</div>
        <div class="cbot"><ul class="why">${c.why.map(w=>`<li>${w}</li>`).join('')}</ul>
          <button class="btn gold" data-pilihguru="${CALON.indexOf(c)}" style="margin-top:4px">Pilih ${c.gelar} ${c.n.split(' ')[0]}</button></div>
      </section>`).join('')}
      <div class="info warn">${svg('user',16)} Selama sesi di rumah, wajib ada anggota keluarga dewasa di rumah dan belajar di ruang terbuka. Ini untuk melindungi ananda dan guru.</div>`;
    const c=CALON[TA.guru],saudara=c.n==='Siti Aminah',tot=HARGA*(saudara?0.95:1);
    return `<h3 class="sec">Konfirmasi pendaftaran</h3>
      <div class="glass calon"><div class="cph">${c.foto?`<img src="${c.foto}" alt="">`:`<span class="sil">${svg('user',30)}</span>`}</div><div style="flex:1"><b>${c.gelar} ${c.n}</b><small>${n} · Ta'rif · offline · ${c.slot}</small></div></div>
      <div class="glass card" style="margin-top:10px"><div class="price"><span>Learning Cycle 1 · 4 sesi</span><span>${rupiah(HARGA)}</span></div>${saudara?`<div class="price"><span>Diskon saudara 5%</span><span>−${rupiah(HARGA*0.05)}</span></div>`:''}<div class="price tot"><span>Total</span><b>${rupiah(tot)}</b></div></div>
      ${saudara?'<p class="note">Satu kunjungan dengan Nisa · transport cukup sekali</p>':''}
      <button class="btn gold" data-tastep="selesai">Kirim permintaan ke guru</button>
      <p class="note">Guru menerima permintaan maks. 12 jam · pembayaran dibuka setelah guru menerima</p>`;},
  pendamping:()=>`<h3 class="sec">Pendamping di rumah</h3><p class="lead" style="margin:-4px 2px 12px">HP keluarga yang bisa menampilkan QR absen & menerima notifikasi les.</p>
    <div class="glass card">${WALI.pendamping.map(p=>`<div class="tgt">${svg('user',18)}<span style="flex:1">${p}</span><small style="color:#7fe6dd">Aktif</small></div>`).join('')}</div>
    <input class="inp" placeholder="Nomor WhatsApp pendamping baru" inputmode="tel" style="margin-top:10px"><button class="btn gold" data-addpend="1">Undang pendamping</button>`,
  capai:()=>{const a=ANAK[0],g=GURU[a.guru];return `<h3 class="sec">Bagikan capaian</h3>
    <div class="cpPoster"><img class="orn" src="assets/logo-icon-white.png" alt=""><img class="wm" src="assets/logo-word-white.png" alt="Qumahir">
      <div class="medal">${svg('medal',34)}</div><div class="lbl2">Capaian baru · ${today.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</div>
      <h2>MasyaAllah, ${a.n} (${a.u} th) kini naik ke tahap <em>Tartil</em></h2>
      <p>Setelah menuntaskan Ta'rif, ${a.n} mulai membaca Al-Qur'an dengan tartil bersama ${g.gelar} ${a.guru}.</p>
      <div class="foot"><div class="qr">${qr(2)}</div><small>Sudah sampai mana bacaan Qur'an ananda Anda?<br><b>Cek kemampuan gratis</b> · kode ${WALI.kode}</small></div></div>
    <div class="row2" style="margin-top:12px"><button class="btn gold" data-share="keluarga">${svg('wa',18)} Kirim ke keluarga</button><button class="btn" data-share="status">${svg('share',18)} Status</button></div>
    <p class="note">Tanpa foto anak · nama panggilan saja · QR berisi kode ajak Anda</p>`;},
  ubah:(id)=>{const j=JADWAL.find(x=>x.id===id),a=anakBy(j.anak),U=UB,jl=jamLagi(j);
    const opsi=[['hari','Pindah hari/jam','Pilih slot kosong guru'],j.mode==='Offline'?['online','Pindah ke online','Sisa '+(2-a.pindah)+'× cycle ini · wajib alasan']:null,['izin','Izin','Batal hari itu & pilih jadwal pengganti']].filter(Boolean);
    let body='';
    if(U.jenis==='hari'||U.jenis==='izin') body=`<div class="fsec"><em>${U.jenis==='izin'?'Pilih jadwal pengganti':'Pilih jadwal baru'}</em><div class="qk">${SLOT.map((s,i)=>`<button class="${U.slot===i?'on':''}" data-us="${i}">${tglLbl(s.tgl)} · ${s.jam}</button>`).join('')}</div></div>`;
    if(U.jenis==='izin') body+= jl>=6?`<div class="info">${svg('spark',16)} Diajukan ≥6 jam sebelum kelas → kredit tidak terpotong.</div>`:
      WALI.izinDarurat>0?`<div class="info warn">${svg('spark',16)} Kurang dari 6 jam → memakai jatah izin darurat (sisa ${WALI.izinDarurat}× cycle ini). Kredit tidak terpotong.</div>`:`<div class="info warn">${svg('spark',16)} Kurang dari 6 jam & jatah izin darurat habis → kredit akan terpotong.</div>`;
    if(U.jenis==='izin'||U.jenis==='online') body+=`<div class="fsec" style="margin-top:8px"><em>Alasan</em><div class="qk">${(U.jenis==='online'?['Hujan deras','Ananda kurang sehat','Sedang di luar kota','Lainnya']:['Ananda sakit','Acara keluarga','Kegiatan sekolah','Lainnya']).map(x=>`<button class="${U.alasan===x?'on':''}" data-ua="${x}">${x}</button>`).join('')}</div></div>`;
    if(U.jenis==='online') body+=`<div class="info">${svg('spark',16)} Kredit tetap terpakai seperti biasa. Link kelas dikirim guru setelah menyetujui.</div>`;
    return `<h3 class="sec">Ubah jadwal · ${j.anak}</h3><p class="lead" style="margin:-4px 2px 12px">${tglLbl(j.tgl)} · ${j.jam} · ${j.ket}</p>
    <div class="opsi">${opsi.map(o=>`<button class="glass ${U.jenis===o[0]?'on':''}" data-uj="${o[0]}"><b>${o[1]}</b><small>${o[2]}</small></button>`).join('')}</div>${body}
    <p class="err">${U.err||''}</p>${U.jenis?`<button class="btn gold" data-ukirim="${id}">Kirim ke guru</button>`:''}`;},
  tinjau:(id)=>{const j=JADWAL.find(x=>x.id===id),A=j.ajuan;return `<h3 class="sec">Ajuan dari guru</h3>
    <div class="glass card"><b>${A.dari}</b><br><small>${j.anak} · ${tglLbl(j.tgl)} ${j.jam} · ${j.ket}</small>
    <ul class="req" style="margin-top:8px"><li><span style="flex:1">Ajuan</span><b>${A.jenis}</b></li><li><span style="flex:1">Alasan</span><b>${A.alasan}</b></li></ul></div>
    ${A.usul?`<div class="info">${svg('spark',16)} Usulan jadwal baru: ${A.usul}</div>`:''}
    <button class="btn gold" data-setuju="${id}">Setujui</button><button class="btn" data-tolakajuan="${id}">Tolak</button>`;},
  keberatan:()=>`<h3 class="sec">Ajukan keberatan</h3><p class="lead" style="margin:-4px 2px 12px">Admin Qumahir akan menghubungi Anda maksimal 1×24 jam. Ujroh guru untuk sesi ini ditahan sampai selesai ditinjau.</p>
    <div class="qk">${['Sesi tidak terjadi','Durasi jauh kurang dari 60 menit','Laporan tidak sesuai','Lainnya'].map(x=>`<button data-kb="${x}">${x}</button>`).join('')}</div>
    <textarea rows="3" placeholder="Ceritakan singkat (opsional)"></textarea><button class="btn gold" data-kirimkb="1">Kirim ke admin</button>`,
  gantipin:()=>`<h3 class="sec">${CTX.harusGanti?'Buat PIN baru':'Ganti PIN'}</h3><p class="lead" style="margin:-4px 2px 12px">${CTX.harusGanti?'PIN dari admin hanya sementara. Buat PIN 6 digit milik Anda sendiri.':'PIN 6 digit untuk masuk ke Qumahir.'}</p>
    <input class="inp" id="pin1" type="password" inputmode="numeric" maxlength="6" placeholder="PIN baru (6 digit)"><input class="inp" id="pin2" type="password" inputmode="numeric" maxlength="6" placeholder="Ulangi PIN baru" style="margin-top:8px">
    <p class="err" id="pinErr"></p><button class="btn gold" data-simpanpin="1">Simpan PIN</button>`,
  rapor:()=>{const a=anakAktif();return `<h3 class="sec">Rapor ${a.n} · Cycle ${Math.max(1,a.c-1)}</h3>
    <div class="glass card"><div class="nilai4">${KOMP.map((k,i)=>{const v=[3,3,2,3][i];return `<div class="n${v}"><b>${v}</b><span>${k}</span></div>`}).join('')}</div>
    <p style="font-size:14.5px;line-height:1.6">Alhamdulillah, selama cycle ini ${a.n} hadir di 4 dari 4 sesi. Makhraj dan harakat sudah <b>Baik</b>. Bacaan mad masih <b>Berkembang</b>: ${a.n} sering memendekkan mad thabi'i. Rekomendasi di rumah: dengarkan murattal 5 menit sebelum tidur dan tirukan panjang bacaannya.</p>
    <p class="note" style="text-align:left">Disusun otomatis dari 4 laporan sesi · ditinjau ${GURU[a.guru].gelar} ${a.guru}</p></div>
    <button class="btn gold" data-capai="tartil">${svg('share',18)} Bagikan ke keluarga</button>`;}
};
function bukaSheet(k,d){
  const old=sheet.querySelector('.sheet'),keep=(!sheet.classList.contains('hidden')&&sheet.dataset.k===k&&old)?old.scrollTop:0;
  sheet.dataset.k=k;
  sheet.innerHTML=`<div class="sheet" role="dialog"><div class="grab"></div>${SHEETS[k](d)}<button class="btn ghost" data-close>Tutup</button></div>`;
  sheet.classList.remove('hidden');sheet.querySelector('.sheet').scrollTop=keep;}
const tutup=()=>sheet.classList.add('hidden');
function toast(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}
  t.textContent=msg;t.className='show';clearTimeout(t._h);t._h=setTimeout(()=>t.className='',2600)}

/* ================= EVENT ================= */
document.addEventListener('click',e=>{
  if(e.target===sheet){tutup();return}
  const t=e.target.closest('button'); if(!t)return;
  const ds=t.dataset;
  if(!Object.keys(ds).length&&!t.closest('.nav')){toast('Fitur ini masuk antrean pengembangan');return}
  if(ds.tab){tab=ds.tab;tutup();render();window.scrollTo(0,0)}
  else if(ds.bintang){bintangPilih=+ds.bintang;if(bintangPilih>3)alasanRendah='';render()}
  else if(ds.alasan){alasanRendah=ds.alasan;render()}
  else if(ds.vn){vnPlay=!vnPlay;render()}
  else if(ds.konfirm){if(!bintangPilih){toast('Ketuk bintang dulu ya');return}if(bintangPilih<=3&&!alasanRendah){toast('Pilih alasan singkat untuk nilai di bawah 4');return}
    CTX.aksi('konfirm',{sesi:PENDING.id,rating:bintangPilih,ulasan:alasanRendah},'Terima kasih · sesi sah, ★'+bintangPilih+' terkirim ke guru');bintangPilih=0;alasanRendah=''}
  else if(ds.keberatan){bukaSheet('keberatan')}
  else if(ds.kb){document.querySelectorAll('[data-kb]').forEach(b=>b.classList.toggle('on',b===t))}
  else if(ds.kirimkb){const p=document.querySelector('[data-kb].on'),tx=sheet.querySelector('textarea');if(!p){toast('Pilih alasan keberatan dulu');return}CTX.aksi('keberatan',{sesi:PENDING.id,alasan:p.dataset.kb,catatan:tx&&tx.value.trim()||null},'Keberatan terkirim · admin menghubungi maks. 1×24 jam')}
  else if(ds.capai){bukaSheet('capai')}
  else if(ds.share){tutup();toast(ds.share==='keluarga'?'Kartu capaian siap dikirim lewat WhatsApp':'Kartu capaian siap dibagikan ke status')}
  else if(ds.anak){anakIdx=+ds.anak;PAY.step='pilih';render()}
  else if(ds.target){anakAktif().target=ds.target;render()}
  else if(ds.simpanTarget){toast('Target terkirim · tim kurikulum menyusun rencana belajar')}
  else if(ds.rapor){bukaSheet('rapor')}
  else if(ds.ubah){UB={id:ds.ubah,jenis:'',slot:-1,alasan:'',err:''};bukaSheet('ubah',ds.ubah)}
  else if(ds.uj){UB.jenis=ds.uj;UB.slot=-1;UB.alasan='';UB.err='';bukaSheet('ubah',UB.id)}
  else if(ds.us){UB.slot=+ds.us;UB.err='';bukaSheet('ubah',UB.id)}
  else if(ds.ua){UB.alasan=ds.ua;UB.err='';bukaSheet('ubah',UB.id)}
  else if(ds.ukirim){const j=JADWAL.find(x=>x.id===ds.ukirim),a=anakBy(j.anak),U=UB;
    if(U.jenis!=='online'&&U.slot<0){U.err='Pilih jadwal dulu.';return bukaSheet('ubah',j.id)}
    if(U.jenis!=='hari'&&!U.alasan){U.err='Pilih alasan dulu.';return bukaSheet('ubah',j.id)}
    CTX.aksi('ajukan',{sesi:j.id,jenis:{hari:'pindah_jadwal',online:'online',izin:'izin'}[U.jenis],alasan:U.alasan||'Pindah jadwal',usul:U.slot>=0?SLOT[U.slot]:null},'Ajuan terkirim · menunggu persetujuan guru')}
  else if(ds.tinjau){bukaSheet('tinjau',ds.tinjau)}
  else if(ds.setuju){const j=JADWAL.find(x=>x.id===ds.setuju);CTX.aksi('putus',{id:j.ajuan.pj,setuju:true},'Disetujui · jadwal '+j.anak+' diperbarui')}
  else if(ds.tolakajuan){const j=JADWAL.find(x=>x.id===ds.tolakajuan);CTX.aksi('putus',{id:j.ajuan.pj,setuju:false},'Ajuan ditolak')}
  else if(ds.metode){PAY.metode=ds.metode;render()}
  else if(ds.voucher){PAY.voucher=!PAY.voucher;render()}
  else if(ds.bayar){PAY.step=PAY.metode;render()}
  else if(ds.sudah){if(PAY.voucher&&WALI.voucher.length){WALI.voucher.shift();PAY.voucher=false;}PAY.step='tunggu';render();toast('Terima kasih · pembayaran diverifikasi admin')}
  else if(ds.promo){bukaSheet('promo',+ds.promo)}
  else if(ds.sharepromo){tutup();toast('Promo siap dibagikan dengan kode '+WALI.kode)}
  else if(ds.qr){QRT={id:ds.qr,left:600};bukaSheet('qr',ds.qr);CTX.buatQR(ds.qr)}
  else if(ds.tambah){TA={step:'form',nama:'',usia:'',jk:'Laki-laki',pref:'Bebas',guru:0};bukaSheet('tambah')}
  else if(ds.ta){const [k,v]=ds.ta.split('|');const nm=document.getElementById('taNama'),us=document.getElementById('taUsia');if(nm)TA.nama=nm.value.trim();if(us)TA.usia=us.value;TA[k]=v;bukaSheet('tambah')}
  else if(ds.tastep){if(ds.tastep==='hasil'){TA.nama=document.getElementById('taNama').value.trim();TA.usia=document.getElementById('taUsia').value;if(!TA.nama){toast('Isi nama panggilan dulu');return}TA.step='hasil';bukaSheet('tambah')}else{tutup();toast('Permintaan terkirim ke '+CALON[TA.guru].gelar+' '+CALON[TA.guru].n)}}
  else if(ds.pilihguru){const wajib=TA.jk==='Perempuan'&&+TA.usia>=10,pref=wajib?'Ustadzah':TA.pref;const list=CALON.filter(c=>pref==='Bebas'||c.gelar===pref);TA.guru=ds.pilihguru==='auto'?CALON.indexOf(list[0]):+ds.pilihguru;TA.step='konfirm';bukaSheet('tambah')}
  else if(ds.reko){REKO={teks:'',chips:[]};bukaSheet('reko')}
  else if(ds.rc){const i=REKO.chips.indexOf(ds.rc);i<0?REKO.chips.push(ds.rc):REKO.chips.splice(i,1);bukaSheet('reko')}
  else if(ds.sharereko){tutup();toast('Kartu rekomendasi siap dibagikan')}
  else if(ds.beli){const [id,v]=ds.beli.split('|'),i=CART.findIndex(c=>c.id===id&&c.v===v);i<0?CART.push({id,v}):CART.splice(i,1);render()}
  else if(ds.cart){bukaSheet('cart')}
  else if(ds.hapus){CART.splice(+ds.hapus,1);CART.length?bukaSheet('cart'):(tutup());render()}
  else if(ds.pakaipoin){PAKAI_POIN=!PAKAI_POIN;bukaSheet('cart')}
  else if(ds.checkout){const T=cartTotal();if(PAKAI_POIN)WALI.poin-=Math.round(T.poinRp/100);CART=[];PAKAI_POIN=false;tutup();render();toast('Pesanan dibuat · bayar '+rupiah(T.total)+' via QRIS')}
  else if(ds.menu!==undefined){const m=ds.menu;if(m==='bayar'){tab='bayar';render();window.scrollTo(0,0)}else if(m==='tambah'){TA={step:'form',nama:'',usia:'',jk:'Laki-laki',pref:'Bebas',guru:0};bukaSheet('tambah')}else if(m==='keluar')CTX.keluar();else if(m==='gantiperan')CTX.gantiPeran();else if(m)bukaSheet(m)}
  else if(ds.addpend){tutup();toast('Undangan pendamping terkirim via WhatsApp')}
  else if(ds.bell){bukaSheet('notif')}
  else if(ds.sop){SOPCEK[ds.sop]=!SOPCEK[ds.sop];render()}
  else if(ds.pg){const [k,v]=ds.pg.split('|');if(k==='waktu')PENGINGAT.waktu=v;else PENGINGAT[k]=!PENGINGAT[k];bukaSheet('pengingat')}
  else if(ds.simpanpin){CTX.simpanPin()}
  else if('close' in ds){if(CTX.harusGanti&&sheet.dataset.k==='gantipin'){toast('Buat PIN baru dulu ya');return}QRT=null;tutup()}
});
document.addEventListener('input',e=>{if(e.target.id==='rekoTxt')REKO.teks=e.target.value});
setInterval(()=>{document.querySelectorAll('.live-t').forEach(el=>el.textContent=menit(Date.now()-(+el.dataset.start)));
  if(QRT&&!sheet.classList.contains('hidden'))CTX.detikQR(QRT);},1000);
document.addEventListener('change',e=>{if(e.target.dataset.file){const f=e.target.files[0];if(f)toast((e.target.dataset.file==='bukti'?'Bukti ':'Berkas ')+f.name+' siap dikirim')}});
CTX.render=()=>{const y=window.scrollY;render();window.scrollTo(0,y)};CTX.bukaSheet=bukaSheet;CTX.tutup=tutup;CTX.toast=m=>toast(m);CTX.svg=svg;CTX.rupiah=rupiah;
CTX.segarkan=(d)=>{TERAP(d);if(!sheet.classList.contains('hidden')&&sheet.dataset.k!=='gantipin'){QRT=null;tutup()}CTX.render()};
CTX.qrSelesai=()=>{QRT=null};
render();

}
