// Hasil port otomatis dari pratinjau Admin (kur/port_admin.py) — jangan diedit langsung.
/* eslint-disable */
export function mulaiAdmin(CTX){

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

I.money='<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v5M17.5 9.5v5"/>';
I.shield='<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>';
I.match='<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M2.5 19c.6-3 2.3-4.5 4.5-4.5s3.9 1.5 4.5 4.5M12.5 19c.6-3 2.3-4.5 4.5-4.5s3.9 1.5 4.5 4.5"/>';
I.flag='<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>';
I.cog='<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>';
I.megaphone='<path d="M3 10v4h4l7 4V6L7 10z"/><path d="M17 9a4 4 0 0 1 0 6"/>';
I.check='<path d="M5 12l5 5 9-10"/>';
I.x='<path d="M6 6l12 12M18 6L6 18"/>';
I.clock='<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>';
const svg=(k,s=18,c='currentColor')=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="'+c+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(I[k]||'')+'</svg>';
const rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const jt=n=>'Rp'+(n/1e6).toFixed(1).replace('.',',')+' Jt';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ================= DATA CONTOH ================= */
const HARGA=499000;
let ROLE=CTX.owner?'owner':'admin';
const GURU_CONTOH=[
 {id:'G01',n:'Ahmad Fauzi',g:'Ustadz',m:'Mutawassith',b:4.9,sesi:128,murid:5,sop:96,noshow:0,mendadak:1,st:'Aktif',foto:'assets/ustadz.webp',bln:46,tr:40,bonus:40000},
 {id:'G02',n:'Siti Aminah',g:'Ustadzah',m:'Mutqin',b:4.8,sesi:212,murid:7,sop:100,noshow:0,mendadak:0,st:'Aktif',foto:'assets/ustadzah.webp',bln:52,tr:48,bonus:30000},
 {id:'G03',n:'Hasan Basri',g:'Ustadz',m:'Mutawassith',b:4.7,sesi:64,murid:4,sop:88,noshow:1,mendadak:2,st:'Aktif',bln:40,tr:30,bonus:20000},
 {id:'G04',n:'Laila Rahma',g:'Ustadzah',m:'Mubtadi',b:0,sesi:6,murid:2,sop:92,noshow:0,mendadak:0,st:'Aktif',bln:30,tr:26,bonus:0},
 {id:'G05',n:'Yusuf Maulana',g:'Ustadz',m:'Mubtadi',b:0,sesi:0,murid:0,sop:0,noshow:0,mendadak:0,st:'Verifikasi',cek:[1,1,0,0,0]},
 {id:'G06',n:'Nur Azizah',g:'Ustadzah',m:'Mubtadi',b:0,sesi:0,murid:0,sop:0,noshow:0,mendadak:0,st:'Verifikasi',cek:[1,1,1,1,0]}
];
const GURU=[];
const CEKVER=['KTP & data diri','Tes bacaan (tahsin)','Microteaching / tes pedagogi','Pelatihan perlindungan anak','Foto resmi Qumahir (rompi)'];
const DAFTAR=[
 {id:'D1',anak:'Umar',u:5,jk:'L',wali:'Bpk. Joko',area:'Laweyan',prog:'Ta’rif',ritme:'Fast',mode:'Offline',st:'Menunggu guru',guru:'G02',sisa:7,rek:['G02','G01','G03']},
 {id:'D2',anak:'Khadijah',u:11,jk:'P',wali:'Ibu Wulan',area:'Banjarsari',prog:'Tahsin',ritme:'Middle',mode:'Offline',st:'Ditolak · pindah',guru:'G04',sisa:11,rek:['G02','G04'],catatan:'Usia ≥10 th · hanya ustadzah'},
 {id:'D3',anak:'Raihan',u:8,jk:'L',wali:'Bpk. Andi',area:'Luar radius · Klaten',prog:'Tartil',ritme:'Middle',mode:'Online',st:'Tidak dijawab',guru:'G03',sisa:0,rek:['G03','G01','G02']},
 {id:'D4',anak:'Salma',u:6,jk:'P',wali:'Ibu Dewi',area:'Jebres',prog:'Ta’rif',ritme:'Slow',mode:'Offline',st:'Diterima · menunggu bayar',guru:'G01',sisa:0,rek:['G01','G02','G04']},
 {id:'D5',anak:'Fatih',u:9,jk:'L',wali:'Bpk. Rizal',area:'Serengan',prog:'Tahfidz',ritme:'Fast',mode:'Offline',st:'Aktif',guru:'G01',sisa:0,rek:['G01']}
];
const BAYAR=[
 {id:'P1',tgl:'1 Des 09:12',wali:'Bpk. Joko',item:'Cycle 5 · Hafidz',met:'QRIS',n:HARGA*0.95,st:'Lunas',auto:1},
 {id:'P2',tgl:'1 Des 08:40',wali:'Ibu Dewi',item:'Cycle 1 · Salma',met:'Transfer',n:HARGA*0.95,st:'Perlu cek',bukti:'Transfer BSI · 08:37 · a.n. Dewi S.'},
 {id:'P3',tgl:'30 Nov 20:05',wali:'Ibu Rina',item:'Buku Mengenal Mad (cetak)',met:'QRIS',n:80000,st:'Lunas',auto:1},
 {id:'P4',tgl:'30 Nov 15:22',wali:'Bpk. Hasan',item:'Cycle 2 · Umar',met:'VA BSI',n:HARGA,st:'Lunas',auto:1},
 {id:'P5',tgl:'28 Nov 10:10',wali:'Ibu Sari',item:'Cycle 6 · Zahra',met:'QRIS',n:HARGA,st:'Refund diajukan',alasan:'Pindah kota · 2 kredit belum terpakai',refund:HARGA/2}
];
const SESI=[
 {jam:'15:30',guru:'G01',murid:'Hafidz',mode:'Offline',st:'Selesai',via:'QR'},
 {jam:'16:00',guru:'G02',murid:'Nisa',mode:'Offline',st:'Berjalan',via:'QR',mulai:'16:02'},
 {jam:'16:00',guru:'G03',murid:'Bilal',mode:'Online',st:'Berjalan',via:'Link',mulai:'16:05'},
 {jam:'16:30',guru:'G04',murid:'Aisyah',mode:'Offline',st:'Berjalan',via:'GPS',mulai:'16:40',flag:'Mulai terlambat 10 mnt'},
 {jam:'17:00',guru:'G03',murid:'Umar',mode:'Offline',st:'Butuh pengganti',alasan:'Izin mendadak · sakit'},
 {jam:'19:00',guru:'G02',murid:'Nisa',mode:'Offline',st:'Terjadwal'},
 {jam:'19:30',guru:'G01',murid:'Bilal',mode:'Online',st:'Ajuan macet',alasan:'Wali belum menjawab ajuan pindah jam (18 jam)'}
];
const KASUS=[
 {id:'K1',jenis:'Keberatan wali',dari:'Ibu Rina (wali Aisyah)',guru:'G04',sesi:'30 Nov 16:30 · Ta’rif',isi:'Durasi jauh kurang dari 60 menit',bukti:['Mulai 16:41 (GPS, 140 m dari rumah)','Selesai 17:12 · durasi 31 menit','Laporan diisi 17:13'],sisa:18,st:'Terbuka',ujroh:55000},
 {id:'K2',jenis:'Penanda sistem',dari:'Sistem',guru:'G03',sesi:'29 Nov 16:00 · Tahfidz online',isi:'Laporan diisi sebelum jam selesai',bukti:['Kelas dibuka 16:02','Laporan terkirim 16:48','Wali sudah konfirmasi ★5'],sisa:40,st:'Terbuka',ujroh:55000},
 {id:'K3',jenis:'Laporan guru',dari:'Ustadz Hasan Basri',guru:'G03',sesi:'27 Nov 19:00 · Tartil',isi:'Tidak ada anggota keluarga dewasa di rumah selama sesi',bukti:['Sesi diakhiri lebih awal oleh guru','Ujroh tetap dibayar sesuai aturan'],sisa:0,st:'Perlu tindak lanjut',ujroh:0}
];
const ASM=[
 {anak:'Umar',u:5,tgl:'30 Nov',src:'Link Ust. Ahmad',sk:[62,48,20,35],tahap:'Ta’rif',ritme:'Fast',est:'16–27',st:'Daftar'},
 {anak:'Khadijah',u:11,tgl:'29 Nov',src:'Kode wali JOKO7',sk:[95,90,72,70],tahap:'Tahsin',ritme:'Middle',est:'24',st:'Daftar'},
 {anak:'Raihan',u:8,tgl:'29 Nov',src:'Promo Tahfidz Liburan',sk:[88,80,55,60],tahap:'Tartil',ritme:'Middle',est:'24',st:'Daftar'},
 {anak:'Kenzo',u:7,tgl:'28 Nov',src:'Organik · Instagram',sk:[40,30,10,20],tahap:'Ta’rif',ritme:'Slow',est:'27–38',st:'Belum lanjut'},
 {anak:'Alya',u:6,tgl:'27 Nov',src:'Link Ust. Siti',sk:[70,62,30,45],tahap:'Ta’rif',ritme:'Middle',est:'16–27',st:'Belum lanjut'},
 {anak:'Salma',u:6,tgl:'26 Nov',src:'Kode wali RINA2',sk:[55,40,15,30],tahap:'Ta’rif',ritme:'Slow',est:'27–38',st:'Bayar'}
];
const ASMG=[
 {id:'G05',jenis:'Tes bacaan (tahsin)',sk:[82,78,0],penguji:'Tim kurikulum',tgl:'28 Nov',hasil:'Lulus'},
 {id:'G06',jenis:'Microteaching',sk:[0,0,86],penguji:'Ustadzah Siti',tgl:'27 Nov',hasil:'Lulus'},
 {id:'G03',jenis:'Ujian kompetensi tk. 2',sk:[74,70,80],penguji:'Tim kurikulum',tgl:'25 Nov',hasil:'Remedial'},
 {id:'G01',jenis:'Ujian kompetensi tk. 1',sk:[90,88,91],penguji:'Tim kurikulum',tgl:'2 Okt',hasil:'Lulus'},
 {id:'G05',jenis:'Microteaching',sk:[0,0,0],penguji:'Ustadzah Siti',tgl:'3 Des',hasil:'Terjadwal'}
];
let REF=[
 {dari:'Bpk. Joko',tipe:'Wali',baru:'Keluarga Ibu Wulan',tahap:'Lunas cycle 1',imb:'Voucher 5% + potongan 5% teman',nilai:49900,st:'Cair'},
 {dari:'Ustadz Ahmad Fauzi',tipe:'Guru',baru:'Keluarga Bpk. Hasan',tahap:'Lunas cycle 1',imb:'Rp20.000 (masuk ujroh)',nilai:20000,st:'Cair'},
 {dari:'Ustadzah Siti Aminah',tipe:'Guru',baru:'Ustadzah Nur Azizah (guru)',tahap:'Verifikasi 4/5',imb:'Rp20.000 setelah 8 sesi',nilai:20000,st:'Menunggu'},
 {dari:'Ibu Rina',tipe:'Wali',baru:'Keluarga Ibu Dewi',tahap:'Menunggu bayar',imb:'Voucher 5%',nilai:24950,st:'Menunggu'},
 {dari:'Bpk. Andi',tipe:'Wali',baru:'Keluarga Ibu Andini',tahap:'Lunas cycle 1',imb:'Voucher 5%',nilai:24950,st:'Ditandai',flag:'Nomor HP & alamat sama dengan pengajak'}
];
const POIN={masuk:168000,tukar:62000,hangus:0,top:[['Ustadz Ahmad Fauzi','Guru',1240],['Ustadzah Siti Aminah','Guru',1105],['Bpk. Joko','Wali',320],['Ibu Rina','Wali',210]]};
const VOUCHER=[['Bpk. Joko','5% perpanjangan','28 Feb','Terpakai'],['Ibu Rina','5% perpanjangan','15 Feb','Aktif'],['Ibu Wulan','5% cycle pertama','—','Terpakai'],['Ibu Sari','1 sesi gratis','10 Jan','Kedaluwarsa']];
const OMZ=[['Jun',6.2],['Jul',9.8],['Agu',12.5],['Sep',15.1],['Okt',18.1],['Nov',21.4]];
let fAsm='Murid', fRef='Referal';
let TANT=[{t:'Ajak 100 keluarga mengaji',tipe:'Mingguan',target:100,total:63,ukur:'Ketukan Bagikan',hadiah:'+50 poin semua guru',sisa:'3 hari',on:true},
 {t:'Pekan Cek Ngaji: 30 asesmen',tipe:'Bulanan',target:30,total:18,ukur:'Asesmen tervalidasi',hadiah:'Kitab tajwid & sertifikat',sisa:'12 hari',on:true},
 {t:'Nol izin mendadak',tipe:'Bulanan',target:100,total:92,ukur:'% guru tanpa izin mendadak',hadiah:'Apresiasi di Ruang',sisa:'12 hari',on:true}];
let UMUM=[{jenis:'Doa',t:'Mohon doanya untuk Ustadz Hasan Basri yang sedang dirawat.',n:25,w:'Hari ini'},{jenis:'Ucapan',t:'Barakallah! Ustadzah Siti Aminah naik ke Marhalah Mutqin.',n:31,w:'Kemarin',auto:1}];
let LAPOR=[{dari:'Ustadzah Laila',isi:'Kiriman berisi nomor HP pribadi wali',post:'Ustadz Yusuf · Capaian'}];
let HALQ=[{n:'Halaqah Al-Falah',guru:'G01',tempat:'Rumah · Laweyan',anak:4,prog:'Ta’rif',jadwal:'Sen & Kam ba’da Maghrib',cek:'Lolos'},
 {n:'Halaqah An-Nur',guru:'G02',tempat:'Masjid An-Nur · Banjarsari',anak:5,prog:'Tartil',jadwal:'Sel & Jum ba’da Ashar',cek:'Lolos'},
 {n:'Halaqah Ar-Rahman',guru:'G02',tempat:'Masjid An-Nur · Banjarsari',anak:5,prog:'Ta’rif',jadwal:'Sab & Ahad pagi',cek:'Lolos'},
 {n:'Halaqah Baitul Qur’an',guru:'G03',tempat:'Rumah · Serengan',anak:2,prog:'Tahsin',jadwal:'Rab ba’da Isya',cek:'Menunggu cek lokasi'}];
let TPQ=[{n:'TPQ Al-Hikmah',lok:'Laweyan',santri:64,ustadz:6,paket:'Uji coba 3 bulan',st:'Uji coba',sisa:'47 hari'},
 {n:'TPA Masjid Baitussalam',lok:'Jebres',santri:38,ustadz:4,paket:'Langganan',st:'Aktif'},
 {n:'TPQ Nurul Huda',lok:'Kartasura',santri:0,ustadz:0,paket:'—',st:'Prospek'}];
const TPQ_HARGA=10000, TPQ_GRATIS=20;
let PROMO=[
 {t:'Kelas Tahfidz Liburan',s:'Juz 30 intensif 4 pekan · kuota 20 anak',on:true,klik:214,daftar:9},
 {t:'Diskon Saudara 5%',s:'Kakak & adik les bersama guru yang sama',on:true,klik:96,daftar:4},
 {t:'Buku Mengenal Mad',s:'Edisi baru · gratis ongkir Solo Raya',on:true,klik:58,daftar:11},
 {t:'Promo Ramadhan',s:'Draft · tayang 1 Maret',on:false,klik:0,daftar:0}
];
let SET={harga:499000,radius:7,izin:6,pindah:2,sah:24,berlaku:6,noshow:50,pengingatWali:'1 jam',pengingatGuru:'30 menit',
  appr:{refund:true,ujroh:true,nonaktif:true,harga:true,promo:false}};
let UJROH={periode:'November 2026',step:0}; /* 0 draft,1 diajukan admin,2 disetujui owner,3 ditransfer */
let APPROVAL=[{id:'A1',jenis:'Refund',ket:'Ibu Sari · Cycle 6 Zahra · 2 kredit',n:HARGA/2,oleh:'Admin',ref:'P5'}];
const g=id=>GURU.find(x=>x.id===id)||GURU_CONTOH.find(x=>x.id===id)||{n:'—',g:'',m:'',foto:'',murid:0,b:0,cek:[0,0,0,0,0]};
const gnm=id=>{if(!id)return '—';const x=g(id);return x.g?x.g+' '+x.n:x.n};

/* ================= NAV ================= */
let tab='beranda', fDaftar='Semua', fBayar='Semua', fGuru='Semua';
const NAV=[['beranda','Beranda','home'],['keu','Keuangan & Omzet','money'],['daftar','Pendaftaran & Matching','match'],['asm','Asesmen','test'],['bayar','Pembayaran','money'],['guru','Guru','user'],['sesi','Jadwal & Sesi','jadwal'],['kasus','Keberatan & Insiden','flag'],['ujroh','Ujroh & Pencairan','wallet'],['ref','Referal & Poin','gift'],['kom','Tantangan & Ruang','star'],['halq','Halaqah & Mitra TPQ','murid'],['promo','Promo','megaphone'],['set','Pengaturan','cog']];
function badge(k){return {daftar:DAFTAR.filter(d=>/Menunggu|Ditolak|Tidak/.test(d.st)).length,bayar:BAYAR.filter(b=>b.st!=='Lunas').length,guru:GURU.filter(x=>x.st==='Verifikasi').length,asm:ASM.filter(a=>a.st==='Belum lanjut').length,ref:REF.filter(r=>r.st==='Ditandai').length,sesi:SESI.filter(s=>/pengganti|macet/.test(s.st)).length,kasus:KASUS.filter(k=>k.st!=='Selesai').length,kom:LAPOR.length,halq:HALQ.filter(q=>q.cek!=='Lolos').length,beranda:ROLE==='owner'?APPROVAL.length+(UJROH.step===1?1:0):0}[k]||0;}
function side(){
  return `<div class="brand"><div class="mk"><img src="assets/logo-icon.png" alt="Qumahir"></div><div><img class="wd" src="assets/logo-word-white.png" alt="Qumahir"><small>ADMIN · PILOT</small></div></div>
  ${NAV.map(n=>{const b=badge(n[0]);return `<button class="mi ${tab===n[0]?'on':''}" data-tab="${n[0]}">${svg(n[2])}<span>${n[1]}</span>${CTX.CONTOH.has(n[0])?'<span class="ct">contoh</span>':''}${b?`<span class="bd">${b}</span>`:''}</button>`}).join('')}
  <div class="sp"></div>
  <div class="who glass"><b>${esc(CTX.nama)}</b><span style="color:var(--muted)">${ROLE==='owner'?'Owner · semua akses':'Admin · operasional'}${CTX.demo?' · akun contoh':''}</span>
    ${CTX.owner?`<div class="roles"><button class="${ROLE==='owner'?'on':''}" data-role="owner">Owner</button><button class="${ROLE==='admin'?'on':''}" data-role="admin">Admin</button></div>`:''}
    <div class="roles">${CTX.peranLain?'<button data-gantiperan="1">Ganti peran</button>':''}${CTX.bisaReset?'<button data-resetdemo="1">Reset contoh</button>':''}<button data-keluar="1">Keluar</button></div></div>`;
}
const roleBar=()=>CTX.owner?`<div class="roles mobrole glass" style="padding:4px">${['owner','admin'].map(r=>`<button class="${ROLE===r?'on':''}" data-role="${r}">Masuk sebagai ${r==='owner'?'Owner':'Admin'}</button>`).join('')}</div>`:'';

/* ================= BERANDA ================= */
function pBeranda(){
  const live=SESI.filter(s=>s.st==='Berjalan');
  const q=[];
  if(ROLE==='owner'){APPROVAL.forEach(a=>q.push(['a','shield',`Persetujuan: ${a.jenis} ${rp(a.n)}`,a.ket+' · diajukan '+a.oleh,`<button class="btn sm gold" data-appr="${a.id}">Tinjau</button>`]));
    if(UJROH.step===1)q.push(['a','wallet','Persetujuan: pencairan ujroh '+UJROH.periode,'Total '+rp(totalUjroh())+' · '+GURU.filter(x=>x.st==='Aktif').length+' guru','<button class="btn sm gold" data-tab="ujroh">Tinjau</button>']);}
  BAYAR.filter(b=>b.st==='Perlu cek').forEach(b=>q.push(['a','money','Pembayaran perlu dicek manual',b.wali+' · '+b.item+' · '+rp(b.n),`<button class="btn sm" data-bayar="${b.id}">Cek</button>`]));
  DAFTAR.filter(d=>/Menunggu|Ditolak|Tidak/.test(d.st)).forEach(d=>q.push([d.st==='Tidak dijawab'?'r':'', 'match',`Murid baru: ${d.anak} (${d.u} th) · ${d.st}`,d.prog+' · '+d.area+(d.sisa?' · sisa '+d.sisa+' jam':''),`<button class="btn sm" data-daftar="${d.id}">Atur</button>`]));
  SESI.filter(s=>/pengganti|macet/.test(s.st)).forEach(s=>q.push(['r','jadwal',`${s.st}: ${s.murid} ${s.jam}`,gnm(s.guru)+' · '+s.alasan,`<button class="btn sm" data-tab="sesi">Atur</button>`]));
  KASUS.filter(k=>k.st!=='Selesai').forEach(k=>q.push(['r','flag',k.jenis+': '+k.isi,gnm(k.guru)+(k.sisa?' · batas '+k.sisa+' jam lagi':''),`<button class="btn sm" data-kasus="${k.id}">Tinjau</button>`]));
  return `${roleBar()}<div class="top"><div><h1>Assalamu'alaikum, <em>${esc(CTX.nama.split(' ')[0])}</em></h1><p>${new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'})} · ${CTX.demo?'data contoh (bisa direset)':'data pilot'}</p></div></div>
  <div class="kpis">
    <div class="kpi glass"><small>Sesi hari ini</small><div class="num">${SESI.length}</div><span class="d">${live.length} berjalan · ${SESI.filter(s=>s.st==='Selesai').length} selesai</span></div>
    <div class="kpi glass"><small>Murid aktif</small><div class="num">${CTX.stat.murid}</div><span class="d">${CTX.stat.muridBaru} kelas baru bulan ini</span></div>
    <div class="kpi glass"><small>Omzet ${CTX.stat.bulan}</small><div class="num">${jt(CTX.stat.omzet)}</div><span class="d">${CTX.stat.lunas} pembayaran lunas</span></div>
    <div class="kpi glass"><small>Menunggu bayar</small><div class="num">${BAYAR.filter(b=>b.st==='Perlu cek').length}</div><span class="d">cycle belum lunas</span></div>
  </div>
  <div class="grid2">
    <section class="card glass"><h3>${svg('flag')} Perlu tindakan <span class="cnt">${q.length}</span><span class="r">urut paling mendesak</span></h3>
      ${q.map(x=>`<div class="q"><span class="ic ${x[0]}">${svg(x[1])}</span><div class="tx"><b>${x[2]}</b><small>${x[3]}</small></div>${x[4]}</div>`).join('')||'<p style="color:var(--muted)">Alhamdulillah, tidak ada antrean.</p>'}</section>
    <div style="display:grid;gap:16px;align-content:start">
      <section class="card glass"><h3><span class="pulse"></span> Sedang berlangsung <span class="r">${live.length} sesi</span></h3>
        ${live.map(s=>`<div class="q"><span class="av ${g(s.guru).foto?'':'c'}">${g(s.guru).foto?`<img src="${g(s.guru).foto}" alt="">`:g(s.guru).n[0]}</span><div class="tx"><b>${s.murid} · ${gnm(s.guru)}</b><small>Mulai ${s.mulai} · ${s.mode} · absen ${s.via}</small></div>${s.flag?`<span class="tag t-wait">${s.flag}</span>`:'<span class="tag t-ok">Normal</span>'}</div>`).join('')}</section>
      <section class="card glass"><h3>${svg('progres')} Pekan ini</h3>
        <div class="kv"><span>Sesi tuntas</span><b>${CTX.stat.pekanTuntas} dari ${CTX.stat.pekanSesi}</b><span>Murid tidak hadir</span><b>${CTX.stat.pekanNoshow}</b><span>Izin</span><b>${CTX.stat.pekanIzin}</b><span>Rata-rata bintang</span><b>${CTX.stat.bintang}</b><span>Belum dikonfirmasi wali</span><b>${CTX.stat.belumKonfirm}</b></div></section>
    </div>
  </div>`;
}

/* ================= PENDAFTARAN ================= */
function pDaftar(){
  const fs=['Semua','Belum ada kelas','Diterima · menunggu bayar','Aktif'];
  const L=DAFTAR.filter(d=>fDaftar==='Semua'||d.st===fDaftar);
  const tg=st=>/Aktif/.test(st)?'t-ok':/Tidak/.test(st)?'t-bad':/Diterima/.test(st)?'t-ok':'t-wait';
  return `<div class="top"><div><h1>Pendaftaran & <em>Matching</em></h1><p>Daftarkan keluarga, lalu tugaskan guru untuk anak yang belum punya kelas. Asesmen otomatis menyusul.</p></div><div class="act"><button class="btn gold" data-tambahkeluarga="1">${svg('plus',16)} Tambah keluarga</button></div></div>
  <div class="filters">${fs.map(f=>`<button class="${fDaftar===f?'on':''}" data-fd="${f}">${f}</button>`).join('')}</div>
  <div class="card glass scroll"><table class="tbl stack"><thead><tr><th>Anak</th><th>Wali · area</th><th>Hasil asesmen</th><th>Guru diminta</th><th>Status</th><th></th></tr></thead><tbody>
  ${L.map(d=>`<tr class="click" data-daftar="${d.id}"><td data-l="Anak"><b>${d.anak}</b> <small>${d.u} th · ${d.jk==='P'?'perempuan':'laki-laki'}</small></td><td data-l="Wali"><b>${d.wali}</b><small>${d.area}</small></td><td data-l="Asesmen">${d.prog} · ${d.ritme}<small>${d.mode}</small></td><td data-l="Guru">${gnm(d.guru)}${d.sisa?`<small>sisa ${d.sisa} jam</small>`:''}</td><td data-l="Status"><span class="tag ${tg(d.st)}">${d.st}</span></td><td data-l=""><button class="btn sm" data-daftar="${d.id}">Atur</button></td></tr>`).join('')}
  </tbody></table></div>`;
}
function drDaftar(id){const d=DAFTAR.find(x=>x.id===id);
  const head=`<h2>${d.anak} <em>(${d.u} th)</em></h2><p class="lead">${d.wali} · ${d.area} · ${d.st}</p>`;
  if(d.st==='Belum ada kelas')return head+`
  <div class="box kv"><span>Asesmen</span><b>Belum ada — pilih tahap & ritme saat membuat kelas</b>${d.catatan?`<span>Aturan</span><b>${d.catatan}</b>`:''}</div>
  <div class="sec">Guru yang cocok</div><div class="box">${d.rek.map((r,i)=>`<div class="rek"><span class="av ${g(r).foto?'':'c'}">${g(r).foto?`<img src="${g(r).foto}" alt="">`:g(r).n[0]}</span><div class="tx"><b>${i+1}. ${gnm(r)}</b><small>★ ${g(r).b||'baru'} · ${g(r).murid} murid · ${g(r).m}</small></div><button class="btn sm" data-tugas="${d.id}|${r}">Tugaskan</button></div>`).join('')||'<p style="color:var(--muted)">Belum ada guru aktif yang cocok.</p>'}</div>
  <div class="info">${svg('shield',16)} Murid perempuan usia 10 tahun ke atas hanya ditawarkan ke ustadzah.</div>
  <div class="acts"><a class="btn" href="https://wa.me/${d.wa}" target="_blank" rel="noopener">${svg('wa',16)} Hubungi wali</a></div>`;
  return head+`<div class="box kv"><span>Guru</span><b>${gnm(d.guru)}</b><span>Program</span><b>${d.prog} · ${d.ritme} · ${d.mode}</b><span>Jadwal rutin</span><b>${d.jadwal||'—'}</b><span>Cycle</span><b>${d.cycle||'—'}</b></div>
  <div class="acts">${d.st==='Aktif'?`<button class="btn gold" data-cyclebaru="${d.kelas}">Buat tagihan cycle berikutnya</button>`:`<button class="btn gold" data-tab="bayar">Ke pembayaran</button>`}<a class="btn" href="https://wa.me/${d.wa}" target="_blank" rel="noopener">${svg('wa',16)} Hubungi wali</a></div>`;}

/* ================= PEMBAYARAN ================= */
function pBayar(){
  const fs=['Semua','Perlu cek','Refund diajukan','Lunas'];
  const L=BAYAR.filter(b=>fBayar==='Semua'||b.st===fBayar);
  const tg=s=>s==='Lunas'?'t-ok':s==='Perlu cek'?'t-wait':s==='Refund diajukan'?'t-own':'t-mute';
  return `<div class="top"><div><h1><em>Pembayaran</em></h1><p>Pilot: wali membayar di luar aplikasi (transfer/tunai). Cek mutasi, lalu tandai lunas — jadwal cycle langsung terbentuk.</p></div></div>
  <div class="kpis"><div class="kpi glass"><small>Masuk hari ini</small><div class="num">${jt(CTX.stat.hariIni)}</div></div><div class="kpi glass"><small>Perlu cek</small><div class="num">${BAYAR.filter(b=>b.st==='Perlu cek').length}</div></div><div class="kpi glass"><small>Refund diajukan</small><div class="num">${BAYAR.filter(b=>/Refund/.test(b.st)).length}</div></div><div class="kpi glass"><small>Lunas ${CTX.stat.bulan}</small><div class="num">${jt(CTX.stat.omzet)}</div></div></div>
  <div class="filters">${fs.map(f=>`<button class="${fBayar===f?'on':''}" data-fb="${f}">${f}</button>`).join('')}</div>
  <div class="card glass scroll"><table class="tbl stack"><thead><tr><th>Waktu</th><th>Wali</th><th>Item</th><th>Metode</th><th class="n">Nominal</th><th>Status</th><th></th></tr></thead><tbody>
  ${L.map(b=>`<tr class="click" data-bayar="${b.id}"><td data-l="Waktu">${b.tgl}</td><td data-l="Wali"><b>${b.wali}</b></td><td data-l="Item">${b.item}</td><td data-l="Metode">${b.met}${b.auto?'<small>otomatis</small>':''}</td><td class="n" data-l="Nominal">${rp(b.n)}</td><td data-l="Status"><span class="tag ${tg(b.st)}">${b.st}</span></td><td data-l=""><button class="btn sm" data-bayar="${b.id}">Detail</button></td></tr>`).join('')}
  </tbody></table></div>`;
}
function drBayar(id){const b=BAYAR.find(x=>x.id===id);
  let act='';
  if(b.st==='Perlu cek')act=`<div class="sec">Bukti transfer</div><div class="box" style="text-align:center;padding:24px;color:var(--muted)">${svg('doc',30)}<br>${b.bukti}</div><div class="acts"><button class="btn gold" data-lunas="${b.id}">${svg('check',16)} Tandai lunas</button><button class="btn rd" data-tolakbayar="${b.id}">Tidak sesuai</button></div><div class="info">${svg('spark',16)} Setelah lunas, jadwal cycle otomatis terbentuk & wali menerima notifikasi WhatsApp.</div>`;
  if(b.st==='Refund diajukan')act=`<div class="sec">Pengajuan refund</div><div class="box kv"><span>Alasan</span><b>${b.alasan}</b><span>Nominal</span><b>${rp(b.refund)}</b><span>Dasar</span><b>Kredit belum terpakai × harga per sesi</b></div>
    ${ROLE==='owner'?`<div class="acts"><button class="btn gold" data-setujui="A1">Setujui refund</button><button class="btn rd" data-tolakappr="A1">Tolak</button></div>`:`<div class="info w">${svg('shield',16)} Menunggu persetujuan Owner. Admin tidak bisa menyetujui refund sendiri.</div>`}`;
  if(b.st==='Lunas')act=`<div class="acts"><button class="btn" data-ajukanrefund="${b.id}">Ajukan refund</button></div>`;
  return `<h2>${b.item}</h2><p class="lead">${b.wali} · ${b.tgl}</p><div class="box kv"><span>Metode</span><b>${b.met}${b.auto?' · terkonfirmasi gateway':''}</b><span>Nominal</span><b>${rp(b.n)}</b><span>Status</span><b>${b.st}</b></div>${act}`;}

/* ================= GURU ================= */
function pGuru(){
  const fs=['Semua','Aktif','Verifikasi','Nonaktif'];
  const L=GURU.filter(x=>fGuru==='Semua'||x.st===fGuru);
  return `<div class="top"><div><h1><em>Guru</em></h1><p>Rapor kinerja, verifikasi calon guru, dan marhalah. Menonaktifkan guru perlu persetujuan Owner.</p></div><div class="act"><button class="btn gold" data-tambahguru="1">${svg('plus',16)} Tambah guru</button></div></div>
  <div class="filters">${fs.map(f=>`<button class="${fGuru===f?'on':''}" data-fg="${f}">${f} ${f==='Verifikasi'?'('+GURU.filter(x=>x.st==='Verifikasi').length+')':''}</button>`).join('')}</div>
  <div class="card glass scroll"><table class="tbl stack"><thead><tr><th>Guru</th><th>Marhalah</th><th class="n">Bintang</th><th class="n">Sesi</th><th class="n">Murid</th><th>Kepatuhan SOP</th><th class="n">No-show / mendadak</th><th>Status</th></tr></thead><tbody>
  ${L.map(x=>`<tr class="click" data-guru="${x.id}"><td data-l="Guru"><span class="av ${x.foto?'':'c'}">${x.foto?`<img src="${x.foto}" alt="">`:x.n[0]}</span><b>${x.g} ${x.n}</b></td><td data-l="Marhalah">${x.m}</td><td class="n" data-l="Bintang">${x.b?String(x.b).replace('.',','):'—'}</td><td class="n" data-l="Sesi">${x.sesi}</td><td class="n" data-l="Murid">${x.murid}</td>
   <td data-l="SOP">${x.st==='Verifikasi'?`<small>${x.cek.filter(Boolean).length}/5 verifikasi</small>`:`<div style="display:flex;align-items:center;gap:8px"><div class="bar" style="flex:1"><i class="${x.sop<90?'w':''}" style="width:${x.sop}%"></i></div>${x.sop}%</div>`}</td>
   <td class="n" data-l="No-show">${x.noshow} / ${x.mendadak}</td><td data-l="Status"><span class="tag ${x.st==='Aktif'?'t-ok':x.st==='Verifikasi'?'t-wait':'t-bad'}">${x.st}</span></td></tr>`).join('')}
  </tbody></table></div>`;
}
function drGuru(id){const x=g(id);
  if(x.st==='Verifikasi')return `<h2>${x.g} <em>${x.n}</em></h2><p class="lead">Calon guru · ${x.cek.filter(Boolean).length} dari 5 tahap</p>
    <div class="box">${CEKVER.map((c,i)=>`<button class="chk" data-cek="${x.id}|${i}"><span class="ck ${x.cek[i]?'y':''}">${x.cek[i]?'✓':''}</span>${c}</button>`).join('')}</div>
    <div class="acts">${x.cek.every(Boolean)?`<button class="btn gold" data-aktifkan="${x.id}">Aktifkan · Marhalah 1 Mubtadi</button>`:'<span class="tag t-wait">Lengkapi semua tahap untuk mengaktifkan</span>'}</div>
    <div class="info">${svg('shield',16)} Foto resmi diambil tim dengan rompi & latar seragam. Nomor pribadi guru tidak pernah ditampilkan ke wali.</div>`;
  return `<h2>${x.g} <em>${x.n}</em></h2><p class="lead">${x.m} · ${x.st}</p>
  <div class="box kv"><span>Bintang</span><b>${x.b?String(x.b).replace('.',','):'Guru baru'} · 50 ulasan terakhir</b><span>Sesi tuntas</span><b>${x.sesi}</b><span>Murid aktif</span><b>${x.murid}</b><span>Kepatuhan SOP</span><b>${x.sop}% pengingat dicentang lengkap</b><span>No-show / mendadak</span><b>${x.noshow} / ${x.mendadak} (30 hari)</b><span>Penilaian keluarga</span><b>Tidak ada laporan</b></div>
  <div class="sec">Syarat marhalah berikutnya</div><div class="box"><div class="chk"><span class="ck y">✓</span>Bintang minimal terpenuhi</div><div class="chk"><span class="ck ${x.sesi>=150?'y':''}">${x.sesi>=150?'✓':''}</span>Sesi tuntas ${x.sesi}/150</div><div class="chk"><span class="ck"></span>Ujian kompetensi berikutnya</div></div>
  <div class="acts"><button class="btn" data-wa="Jadwal ujian dikirim">Jadwalkan ujian</button><button class="btn rd" data-nonaktif="${x.id}">Nonaktifkan</button></div>`;}

/* ================= SESI ================= */
function pSesi(){
  const tg=s=>s==='Selesai'?'t-ok':s==='Berjalan'?'t-ok':s==='Terjadwal'?'t-mute':'t-bad';
  return `<div class="top"><div><h1>Jadwal & <em>Sesi</em> hari ini</h1><p>Sesi berjalan, guru pengganti, dan ajuan yang macet.</p></div></div>
  <div class="card glass scroll"><table class="tbl stack"><thead><tr><th>Jam</th><th>Murid</th><th>Guru</th><th>Mode</th><th>Status</th><th>Catatan</th><th></th></tr></thead><tbody>
  ${SESI.map((s,i)=>`<tr><td data-l="Jam"><b>${s.jam}</b></td><td data-l="Murid">${s.murid}</td><td data-l="Guru">${gnm(s.guru)}</td><td data-l="Mode">${s.mode}${s.via?'<small>absen '+s.via+'</small>':''}</td><td data-l="Status"><span class="tag ${tg(s.st)}">${s.st==='Berjalan'?'<span class="pulse"></span> ':''}${s.st}</span></td><td data-l="Catatan"><small>${s.alasan||s.flag||''}</small></td>
   <td data-l="">${s.st==='Butuh pengganti'?`<button class="btn sm gold" data-ganti="${i}">Cari pengganti</button>`:s.st==='Ajuan macet'?`<button class="btn sm" data-wa="Pengingat dikirim ke wali">Ingatkan wali</button>`:''}</td></tr>`).join('')}
  </tbody></table></div>`;
}
function drGanti(i){const s=SESI[i];const cand=GURU.filter(x=>x.st==='Aktif'&&x.id!==s.guru);
  return `<h2>Guru pengganti · <em>${s.murid}</em></h2><p class="lead">${s.jam} · ${s.mode} · ${s.alasan}</p>
  <div class="box">${cand.map(c=>`<div class="rek"><span class="av ${c.foto?'':'c'}">${c.foto?`<img src="${c.foto}" alt="">`:c.n[0]}</span><div class="tx"><b>${c.g} ${c.n}</b><small>${c.m} · ${c.id==='G02'?'kosong 17:00 · 3 km':c.id==='G04'?'kosong · 1,5 km':'bentrok jadwal'}</small></div>${c.id==='G01'?'<span class="tag t-mute">Bentrok</span>':`<button class="btn sm gold" data-pakaiganti="${i}|${c.id}">Minta</button>`}</div>`).join('')}</div>
  <div class="info">${svg('spark',16)} Wali diberi tahu otomatis. Kredit wali tidak terpotong bila sesi batal karena guru.</div>`;}

/* ================= KASUS ================= */
function pKasus(){
  return `<div class="top"><div><h1>Keberatan & <em>Insiden</em></h1><p>Batas penanganan 1×24 jam. Ujroh sesi terkait ditahan sampai diputuskan.</p></div></div>
  <div class="grid2" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${KASUS.map(k=>`<section class="card glass"><h3>${svg('flag')} ${k.jenis}<span class="r">${k.st==='Selesai'?'<span class="tag t-ok">Selesai</span>':k.sisa?`<span class="tag t-wait">${svg('clock',12)} ${k.sisa} jam lagi</span>`:'<span class="tag t-bad">Tindak lanjut</span>'}</span></h3>
    <p style="font-size:14.5px"><b>${k.isi}</b></p><p style="color:var(--muted);font-size:13px;margin:4px 0 10px">${k.dari} · ${gnm(k.guru)} · ${k.sesi}</p>
    <button class="btn sm" data-kasus="${k.id}">Tinjau bukti</button></section>`).join('')}</div>`;
}
function drKasus(id){const k=KASUS.find(x=>x.id===id);
  return `<h2>${k.jenis}</h2><p class="lead">${k.dari} · ${k.sesi}</p>
  <div class="box"><b>${k.isi}</b></div><div class="sec">Bukti sistem</div><div class="box">${k.bukti.map(b=>`<div class="chk">${svg('clock',16)} ${b}</div>`).join('')}</div>
  ${k.ujroh?`<div class="info w">${svg('wallet',16)} Ujroh ${rp(k.ujroh)} untuk sesi ini ditahan.</div>`:''}
  <div class="sec">Keputusan</div>
  ${k.pj?`<div class="acts"><button class="btn gold" data-putus="${k.id}|setuju">Setujui ajuan</button><button class="btn rd" data-putus="${k.id}|tolak">Tolak</button></div>`:k.id==='K3'?`<div class="acts"><button class="btn gold" data-putus="${k.id}|Wali diberi peringatan tertulis">Peringatan ke wali</button><button class="btn rd" data-putus="${k.id}|Keluarga diblokir">Blokir keluarga</button></div>`:
  `<div class="acts"><button class="btn gold" data-putus="${k.id}|Sesi sah · ujroh dilepas">Sesi sah</button><button class="btn" data-putus="${k.id}|Sesi diulang · kredit wali dikembalikan">Ulang sesi</button><button class="btn rd" data-putus="${k.id}|Sesi batal · guru diberi teguran">Batal + teguran guru</button></div>`}
  <textarea class="inp" style="margin-top:12px" placeholder="Catatan keputusan (dikirim ke pihak terkait)"></textarea>`;}

/* ================= UJROH ================= */
const ujrohGuru=x=>{const honor=x.bln*55000,tr=x.tr*8000,pot=x.noshow*27500,tahan=KASUS.filter(k=>k.guru===x.id&&k.st!=='Selesai'&&k.ujroh).reduce((s,k)=>s+k.ujroh,0);return {honor,tr,bonus:x.bonus,pot,tahan,total:honor+tr+x.bonus-pot-tahan}};
const totalUjroh=()=>GURU.filter(x=>x.st==='Aktif').reduce((s,x)=>s+ujrohGuru(x).total,0);
function pUjroh(){
  const st=['Draft','Diajukan Admin','Disetujui Owner','Ditransfer'];
  const L=GURU.filter(x=>x.st==='Aktif');
  let act='';
  if(UJROH.step===0)act=`<button class="btn gold" data-ujstep="1">Ajukan ke Owner</button>`;
  if(UJROH.step===1)act=ROLE==='owner'?`<button class="btn gold" data-ujstep="2">${svg('check',16)} Setujui pencairan</button>`:`<span class="tag t-wait">Menunggu persetujuan Owner</span>`;
  if(UJROH.step===2)act=`<button class="btn" data-salin="1">Salin daftar transfer</button><button class="btn gold" data-ujstep="3">Tandai sudah ditransfer</button>`;
  if(UJROH.step===3)act=`<span class="tag t-ok">${svg('check',12)} Slip terkirim ke semua guru</span>`;
  return `<div class="top"><div><h1>Ujroh & <em>Pencairan</em></h1><p>Periode ${UJROH.periode} · cair setiap tanggal 5 (usulan) · ujroh sesi yang sedang dikeberatan ditahan.</p></div><div class="act">${act}</div></div>
  <div class="flow">${st.map((s,i)=>`<span class="${i===UJROH.step?'on':i<UJROH.step?'done':''}">${i<UJROH.step?'✓ ':''}${s}</span>${i<3?'›':''}`).join('')}</div>
  <div class="card glass scroll"><table class="tbl stack"><thead><tr><th>Guru</th><th class="n">Sesi</th><th class="n">Honor</th><th class="n">Transport</th><th class="n">Bonus</th><th class="n">No-show 50%</th><th class="n">Ditahan</th><th class="n">Total</th></tr></thead><tbody>
  ${L.map(x=>{const u=ujrohGuru(x);return `<tr><td data-l="Guru"><b>${x.g} ${x.n}</b></td><td class="n" data-l="Sesi">${x.bln}</td><td class="n" data-l="Honor">${rp(u.honor)}</td><td class="n" data-l="Transport">${rp(u.tr)}</td><td class="n" data-l="Bonus">${u.bonus?rp(u.bonus):'—'}</td><td class="n" data-l="No-show">${u.pot?'−'+rp(u.pot):'—'}</td><td class="n" data-l="Ditahan">${u.tahan?'<span style="color:var(--amber2)">−'+rp(u.tahan)+'</span>':'—'}</td><td class="n" data-l="Total"><b>${rp(u.total)}</b></td></tr>`}).join('')}
  <tr><td data-l=""><b>Total</b></td><td></td><td></td><td></td><td></td><td></td><td></td><td class="n" data-l="Total"><b style="color:var(--amber2);font-size:16px">${rp(totalUjroh())}</b></td></tr>
  </tbody></table></div>
  <div class="info">${svg('spark',16)} Honor contoh Rp55.000/sesi + transport Rp8.000 untuk offline. Angka akhir mengikuti keputusan harga & marhalah.</div>`;
}

/* ================= KEUANGAN ================= */
function pKeu(){
  if(ROLE!=='owner')return `<div class="top"><div><h1>Keuangan & <em>Omzet</em></h1><p>Khusus Owner.</p></div></div><div class="card glass" style="text-align:center;padding:40px">${svg('shield',36)}<p style="margin-top:10px;color:var(--muted)">Laporan keuangan hanya bisa dibuka oleh Owner.</p></div>`;
  const cyc=42*HARGA, disk=900000, toko=1300000, omz=cyc-disk+toko;
  const uj=totalUjroh(), gw=152000, refc=REF.filter(r=>r.st==='Cair').reduce((s,r)=>s+r.nilai,0), poin=POIN.masuk, hpp=650000;
  const biaya=[['Ujroh guru (honor, transport, bonus)',uj],['Biaya payment gateway',gw],['Imbalan referal',refc],['Pool poin (Rp1.000/sesi)',poin],['Modal buku cetak',hpp]];
  const tb=biaya.reduce((s,b)=>s+b[1],0), kon=omz-tb, mx=Math.max(...OMZ.map(o=>o[1]));
  return `<div class="top"><div><h1>Keuangan & <em>Omzet</em></h1><p>November 2026 · kontribusi = omzet − biaya langsung (belum termasuk gaji admin, sewa, marketing)</p></div><div class="act"><button class="btn" data-salin="keu">Salin ringkasan</button></div></div>
  <div class="kpis"><div class="kpi glass"><small>Omzet</small><div class="num">${jt(omz)}</div><span class="d">+18% dari Oktober</span></div><div class="kpi glass"><small>Biaya langsung</small><div class="num">${jt(tb)}</div><span class="d dn">${Math.round(tb/omz*100)}% dari omzet</span></div><div class="kpi glass"><small>Kontribusi</small><div class="num" style="color:var(--amber2)">${jt(kon)}</div><span class="d">${Math.round(kon/omz*100)}% margin</span></div><div class="kpi glass"><small>Rata-rata per murid</small><div class="num">${rp(omz/42)}</div><span class="d">42 murid aktif</span></div></div>
  <div class="grid2">
    <section class="card glass"><h3>${svg('progres')} Omzet 6 bulan <span class="r">juta rupiah</span></h3>
      <div class="chart">${OMZ.map(o=>`<div class="col"><span class="v">${String(o[1]).replace('.',',')}</span><i style="height:${o[1]/mx*100}%" class="${o[0]==='Nov'?'now':''}"></i><span class="l">${o[0]}</span></div>`).join('')}</div></section>
    <section class="card glass"><h3>${svg('money')} Rincian November</h3>
      <div class="kv kv2"><span>Paket cycle (42 × ${rp(HARGA)})</span><b>${rp(cyc)}</b><span>Diskon saudara & referal</span><b>−${rp(disk)}</b><span>Toko buku & media</span><b>${rp(toko)}</b><span style="color:#fff">Omzet</span><b style="color:var(--amber2)">${rp(omz)}</b></div>
      <div style="height:1px;background:var(--line);margin:12px 0"></div>
      <div class="kv kv2">${biaya.map(b=>`<span>${b[0]}</span><b>−${rp(b[1])}</b>`).join('')}<span style="color:#fff">Kontribusi</span><b style="color:var(--amber2)">${rp(kon)}</b></div></section>
  </div>
  <div class="grid2" style="margin-top:16px">
    <section class="card glass"><h3>${svg('match')} Omzet per program</h3>${[['Ta’rif',38],['Tartil',31],['Tahsin',18],['Tahfidz',13]].map(x=>`<div class="hb"><span>${x[0]}</span><div class="bar"><i style="width:${x[1]}%"></i></div><b>${x[1]}%</b></div>`).join('')}
      <div class="hb" style="margin-top:8px"><span>Offline</span><div class="bar"><i class="w" style="width:74%"></i></div><b>74%</b></div><div class="hb"><span>Online</span><div class="bar"><i class="w" style="width:26%"></i></div><b>26%</b></div></section>
    <section class="card glass"><h3>${svg('gift')} Sumber murid baru (Nov)</h3>${[['Referal wali',5],['Referal guru',4],['Promo',3],['Organik / sosmed',5]].map(x=>`<div class="hb"><span>${x[0]}</span><div class="bar"><i style="width:${x[1]/17*100}%"></i></div><b>${x[1]}</b></div>`).join('')}
      <p style="color:var(--muted);font-size:12.5px;margin-top:8px">Biaya per murid baru dari referal: ${rp(refc/9)} · jauh di bawah iklan berbayar</p></section>
  </div>`;
}

/* ================= ASESMEN ================= */
function pAsm(){
  const tabs=['Murid','Guru'];
  let body='';
  if(fAsm==='Murid'){const nd=ASM.filter(a=>a.st!=='Belum lanjut').length,nb=ASM.filter(a=>a.st==='Bayar').length;
    body=`<div class="kpis"><div class="kpi glass"><small>Cek kemampuan (Nov)</small><div class="num">38</div></div><div class="kpi glass"><small>Lanjut daftar</small><div class="num">17</div><span class="d">45%</span></div><div class="kpi glass"><small>Sudah bayar</small><div class="num">12</div><span class="d">32% dari asesmen</span></div><div class="kpi glass"><small>Perlu follow-up CS</small><div class="num">${ASM.filter(a=>a.st==='Belum lanjut').length}</div><span class="d dn">belum lanjut daftar</span></div></div>
    <div class="card glass scroll"><table class="tbl stack"><thead><tr><th>Anak</th><th>Sumber</th>${['Huruf','Harakat','Mad','Lancar'].map(k=>`<th class="n">${k}</th>`).join('')}<th>Hasil</th><th>Status</th><th></th></tr></thead><tbody>
    ${ASM.map((a,i)=>`<tr><td data-l="Anak"><b>${a.anak}</b><small>${a.u} th · ${a.tgl}</small></td><td data-l="Sumber"><small style="color:#fff">${a.src}</small></td>${a.sk.map((s,k)=>`<td class="n" data-l="${['Huruf','Harakat','Mad','Lancar'][k]}"><span class="sk ${s>=80?'hi':s>=50?'md':'lo'}">${s}</span></td>`).join('')}<td data-l="Hasil">${a.tahap} · ${a.ritme}<small>±${a.est} sesi</small></td><td data-l="Status"><span class="tag ${a.st==='Bayar'?'t-ok':a.st==='Daftar'?'t-wait':'t-bad'}">${a.st}</span></td><td data-l="">${a.st==='Belum lanjut'?`<button class="btn sm" data-wa="Pesan follow-up dikirim ke wali ${a.anak}">${svg('wa',14)} Follow-up</button>`:''}</td></tr>`).join('')}
    </tbody></table></div><div class="info">${svg('spark',16)} Skor 0–100 dari soal cek kemampuan. Bank soal & bobot skor disusun tim kurikulum (berikutnya).</div>`;}
  else{body=`<div class="card glass scroll"><table class="tbl stack"><thead><tr><th>Guru</th><th>Jenis ujian</th><th class="n">Bacaan</th><th class="n">Tajwid</th><th class="n">Pedagogi</th><th>Penguji</th><th>Hasil</th><th></th></tr></thead><tbody>
    ${ASMG.map((a,i)=>`<tr><td data-l="Guru"><b>${gnm(a.id)}</b><small>${g(a.id).m} · ${a.tgl}</small></td><td data-l="Jenis">${a.jenis}</td>${a.sk.map((s,k)=>`<td class="n" data-l="${['Bacaan','Tajwid','Pedagogi'][k]}">${s?`<span class="sk ${s>=80?'hi':s>=70?'md':'lo'}">${s}</span>`:'—'}</td>`).join('')}<td data-l="Penguji">${a.penguji}</td><td data-l="Hasil"><span class="tag ${a.hasil==='Lulus'?'t-ok':a.hasil==='Remedial'?'t-bad':'t-mute'}">${a.hasil}</span></td><td data-l="">${a.hasil==='Terjadwal'?`<button class="btn sm gold" data-nilai="${i}">Input nilai</button>`:''}</td></tr>`).join('')}
    </tbody></table></div><div class="info">${svg('spark',16)} Lulus ujian kompetensi + syarat sesi & bintang → naik marhalah otomatis diusulkan ke Owner. Remedial dijadwalkan ulang maks. 30 hari.</div>`;}
  return `<div class="top"><div><h1>Hasil <em>Asesmen</em></h1><p>Cek kemampuan murid (dasar rekomendasi & estimasi) dan ujian guru (dasar verifikasi & marhalah).</p></div></div>
  <div class="filters">${tabs.map(t=>`<button class="${fAsm===t?'on':''}" data-fa="${t}">${t==='Murid'?'Asesmen murid':'Ujian guru'}</button>`).join('')}</div>${body}`;
}
function drNilai(i){const a=ASMG[i];return `<h2>Input nilai · <em>${gnm(a.id)}</em></h2><p class="lead">${a.jenis} · ${a.tgl}</p>
  ${['Bacaan (makhraj & kelancaran)','Tajwid','Pedagogi (cara mengajar anak)'].map((k,j)=>`<div class="fld"><label>${k}</label><input class="inp" type="number" min="0" max="100" id="nl${j}" placeholder="0–100"></div>`).join('')}
  <div class="fld"><label>Catatan penguji</label><textarea class="inp"></textarea></div><div class="acts"><button class="btn gold" data-simpannilai="${i}">Simpan nilai</button></div>
  <div class="info">${svg('spark',16)} Batas lulus usulan: rata-rata ≥75 dan tidak ada nilai di bawah 70.</div>`;}

/* ================= REFERAL & POIN ================= */
function pRef(){
  const tabs=['Referal','Poin','Voucher'];
  let body='';
  if(fRef==='Referal')body=`<div class="card glass scroll"><table class="tbl stack"><thead><tr><th>Pengajak</th><th>Keluarga/guru baru</th><th>Tahap</th><th>Imbalan</th><th class="n">Nilai</th><th>Status</th><th></th></tr></thead><tbody>
    ${REF.map((r,i)=>`<tr><td data-l="Pengajak"><b>${r.dari}</b><small>${r.tipe}</small></td><td data-l="Baru">${r.baru}</td><td data-l="Tahap">${r.tahap}</td><td data-l="Imbalan"><small style="color:#fff">${r.imb}</small></td><td class="n" data-l="Nilai">${rp(r.nilai)}</td><td data-l="Status"><span class="tag ${r.st==='Cair'?'t-ok':r.st==='Menunggu'?'t-wait':'t-bad'}">${r.st}</span>${r.flag?`<small style="color:var(--red)">${r.flag}</small>`:''}</td>
     <td data-l="">${r.st==='Ditandai'?`<button class="btn sm rd" data-ref="${i}|Ditolak">Tolak</button> <button class="btn sm" data-ref="${i}|Cair">Sah</button>`:''}</td></tr>`).join('')}</tbody></table></div>
    <div class="info">${svg('shield',16)} Pagar otomatis: satu keluarga baru = satu pengajak · cek nomor/alamat/rekening sama · imbalan cair setelah ada uang masuk.</div>`;
  if(fRef==='Poin'){const saldo=POIN.masuk-POIN.tukar-POIN.hangus;body=`<div class="kpis"><div class="kpi glass"><small>Pool masuk Nov</small><div class="num">${rp(POIN.masuk)}</div><span class="d">168 sesi × Rp1.000</span></div><div class="kpi glass"><small>Ditukar hadiah</small><div class="num">${rp(POIN.tukar)}</div></div><div class="kpi glass"><small>Saldo pool</small><div class="num">${rp(saldo)}</div><span class="d">${Math.round(saldo/POIN.masuk*100)}% belum terpakai</span></div><div class="kpi glass"><small>Hangus (12 bln)</small><div class="num">${rp(POIN.hangus)}</div></div></div>
    <section class="card glass"><h3>${svg('star')} Pemegang poin terbanyak</h3>${POIN.top.map(t=>`<div class="q"><span class="ic a">${svg(t[1]==='Guru'?'user':'murid')}</span><div class="tx"><b>${t[0]}</b><small>${t[1]}</small></div><b>${t[2].toLocaleString('id-ID')} poin</b></div>`).join('')}</section>
    <div class="info">${svg('spark',16)} Poin dibiayai pool tetap, jadi tidak pernah melebihi anggaran. Penghargaan umrah "Guru Teladan" disiapkan saat skala ±600 murid.</div>`;}
  if(fRef==='Voucher')body=`<div class="card glass scroll"><table class="tbl stack"><thead><tr><th>Wali</th><th>Voucher</th><th>Berlaku s.d.</th><th>Status</th></tr></thead><tbody>${VOUCHER.map(v=>`<tr><td data-l="Wali"><b>${v[0]}</b></td><td data-l="Voucher">${v[1]}</td><td data-l="Berlaku">${v[2]}</td><td data-l="Status"><span class="tag ${v[3]==='Aktif'?'t-wait':v[3]==='Terpakai'?'t-ok':'t-mute'}">${v[3]}</span></td></tr>`).join('')}</tbody></table></div>`;
  return `<div class="top"><div><h1>Referal & <em>Poin</em></h1><p>Bulan ini: ${REF.filter(r=>r.st==='Cair').length} referal cair · ${REF.filter(r=>r.st==='Menunggu').length} menunggu · ${REF.filter(r=>r.st==='Ditandai').length} ditandai sistem</p></div></div>
  <div class="filters">${tabs.map(t=>`<button class="${fRef===t?'on':''}" data-fr="${t}">${t}</button>`).join('')}</div>${body}`;
}

/* ================= TANTANGAN & RUANG ================= */
function pKom(){
  return `<div class="top"><div><h1>Tantangan & <em>Ruang Qumahir</em></h1><p>Semua yang dibuat di sini langsung tampil di aplikasi seluruh guru.</p></div><div class="act"><button class="btn gold" data-tantbaru="1">${svg('plus',16)} Tantangan baru</button><button class="btn" data-umumbaru="1">${svg('megaphone',16)} Pengumuman / doa</button></div></div>
  <div class="pgrid">${TANT.map((t,i)=>`<section class="card glass"><span class="tag t-own">${t.tipe}</span><h3 style="margin-top:8px">${t.t}</h3>
    <div class="bar" style="height:8px"><i class="w" style="width:${Math.min(100,t.total/t.target*100)}%"></i></div>
    <div class="kv" style="margin-top:8px;grid-template-columns:110px minmax(0,1fr)"><span>Progres bersama</span><b>${t.total} / ${t.target}</b><span>Diukur dari</span><b>${t.ukur}</b><span>Hadiah</span><b>${t.hadiah}</b><span>Sisa waktu</span><b>${t.sisa}</b></div>
    <div style="display:flex;align-items:center;gap:10px;margin-top:10px"><button class="sw ${t.on?'on':''}" data-tant="${i}" aria-label="Tayang"></button><span style="font-size:13px">${t.on?'Tayang di aplikasi guru':'Disembunyikan'}</span></div></section>`).join('')}</div>
  <div class="grid2" style="margin-top:16px">
    <section class="card glass"><h3>${svg('megaphone')} Pengumuman, ucapan & doa</h3>${UMUM.map(u=>`<div class="q"><span class="ic ${u.jenis==='Doa'?'':'a'}">${svg(u.jenis==='Doa'?'heart':'spark')}</span><div class="tx"><b>${u.t}</b><small>${u.jenis}${u.auto?' · otomatis dari sistem':''} · ${u.w}</small></div><span class="tag t-ok">${u.n} ${u.jenis==='Doa'?'aamiin':'ucapan'}</span></div>`).join('')}
      <p style="color:var(--muted);font-size:12.5px;margin-top:8px">Ucapan otomatis: naik marhalah, milad guru, guru baru bergabung, murid ke-100.</p></section>
    <section class="card glass"><h3>${svg('flag')} Moderasi Ruang <span class="cnt">${LAPOR.length}</span></h3>${LAPOR.map((l,i)=>`<div class="q"><span class="ic r">${svg('flag')}</span><div class="tx"><b>${l.isi}</b><small>Dilaporkan ${l.dari} · ${l.post}</small></div><button class="btn sm rd" data-mod="${i}|Disembunyikan">Sembunyikan</button><button class="btn sm" data-mod="${i}|Aman">Aman</button></div>`).join('')||'<p style="color:var(--muted)">Tidak ada laporan.</p>'}
      <div class="info">${svg('shield',16)} Aturan Ruang: tanpa foto wajah murid, tanpa data pribadi wali, tanpa promosi di luar Qumahir.</div></section>
  </div>
  <div class="info w">${svg('spark',16)} Progres tantangan boleh memakai ketukan Bagikan, tetapi hadiah & poin hanya dari aksi tervalidasi (klik link, asesmen, pendaftaran).</div>`;
}
function drTant(){return `<h2>Tantangan <em>baru</em></h2><p class="lead">Langsung tampil sebagai kartu di beranda semua guru.</p>
  <div class="fld"><label>Judul tantangan</label><input class="inp" id="tj" placeholder="Contoh: Ajak 100 keluarga mengaji"></div>
  <div class="set"><div class="fld"><label>Periode</label><select class="inp" id="tp"><option>Mingguan</option><option>Bulanan</option></select></div><div class="fld"><label>Target bersama</label><input class="inp" id="tt" type="number" value="100"></div></div>
  <div class="fld"><label>Diukur dari</label><select class="inp" id="tu"><option>Ketukan Bagikan</option><option>Asesmen tervalidasi</option><option>Pendaftaran baru</option><option>Kiriman media ajar</option><option>Laporan sesi tepat waktu</option></select></div>
  <div class="fld"><label>Hadiah bila tercapai</label><input class="inp" id="th" placeholder="Contoh: +50 poin semua guru"></div>
  <div class="acts"><button class="btn gold" data-simpantant="1">Tayangkan ke semua guru</button></div>`;}
function drUmum(){return `<h2>Pengumuman / <em>doa</em></h2><p class="lead">Tampil sebagai banner di aplikasi semua guru. Guru bisa menjawab Aamiin / Barakallah.</p>
  <div class="fld"><label>Jenis</label><select class="inp" id="uj"><option>Doa</option><option>Ucapan</option><option>Pengumuman</option></select></div>
  <div class="fld"><label>Isi</label><textarea class="inp" id="ut" placeholder="Contoh: Mohon doanya untuk keluarga Ustadzah Laila yang sedang berduka."></textarea></div>
  <div class="acts"><button class="btn gold" data-simpanumum="1">Kirim ke semua guru</button></div>`;}

/* ================= HALAQAH & MITRA TPQ ================= */
function pHalq(){
  const anakH=HALQ.reduce((s,q)=>s+q.anak,0), per=Math.round(HARGA/2);
  const byGuru={};HALQ.forEach(q=>{byGuru[q.guru]=(byGuru[q.guru]||0)+q.anak});
  const pct=n=>n>=20?50:n>=12?45:40;
  const tpqAktif=TPQ.filter(t=>t.st!=='Prospek');
  return `<div class="top"><div><h1>Halaqah & <em>Mitra TPQ</em></h1><p>Halaqah maks. 5 anak per kelompok · harga per anak ±½ privat (${rp(per)}/cycle, usulan) · bagian guru 40% → 45% → 50%.</p></div><div class="act"><button class="btn gold" data-wa="Formulir buka halaqah dikirim ke guru">${svg('plus',16)} Buka halaqah</button><button class="btn" data-tpqbaru="1">${svg('plus',16)} Mitra TPQ</button></div></div>
  <div class="kpis"><div class="kpi glass"><small>Halaqah aktif</small><div class="num">${HALQ.filter(q=>q.cek==='Lolos').length}</div><span class="d">${anakH} anak</span></div><div class="kpi glass"><small>Kursi kosong</small><div class="num">${HALQ.reduce((s,q)=>s+5-q.anak,0)}</div><span class="d">siap diisi lewat referal</span></div><div class="kpi glass"><small>Mitra TPQ</small><div class="num">${tpqAktif.length}</div><span class="d">${tpqAktif.reduce((s,t)=>s+t.santri,0)} santri di sistem</span></div><div class="kpi glass"><small>Langganan TPQ / bln</small><div class="num">${rp(TPQ.filter(t=>t.st==='Aktif').reduce((s,t)=>s+Math.max(0,t.santri-TPQ_GRATIS)*TPQ_HARGA,0))}</div><span class="d">${TPQ_GRATIS} santri pertama gratis</span></div></div>
  <section class="card glass scroll"><h3>${svg('murid')} Halaqah</h3><table class="tbl stack"><thead><tr><th>Halaqah</th><th>Guru</th><th>Tempat & jadwal</th><th>Kursi</th><th>Bagian guru</th><th>Cek tempat</th></tr></thead><tbody>
  ${HALQ.map((q,i)=>`<tr><td data-l="Halaqah"><b>${q.n}</b><small>${q.prog}</small></td><td data-l="Guru">${gnm(q.guru)}<small>${byGuru[q.guru]} anak halaqah</small></td><td data-l="Tempat">${q.tempat}<small>${q.jadwal}</small></td>
   <td data-l="Kursi"><span class="seat">${Array.from({length:5},(_,k)=>`<i class="${k<q.anak?'on':''}"></i>`).join('')}</span></td><td data-l="Bagian guru"><b>${pct(byGuru[q.guru])}%</b></td>
   <td data-l="Cek tempat">${q.cek==='Lolos'?'<span class="tag t-ok">Lolos</span>':`<button class="btn sm gold" data-cektempat="${i}">Cek lokasi</button>`}</td></tr>`).join('')}</tbody></table></section>
  <section class="card glass scroll" style="margin-top:16px"><h3>${svg('home')} Mitra TPQ / TPA</h3><table class="tbl stack"><thead><tr><th>Lembaga</th><th class="n">Santri</th><th class="n">Ustadz</th><th>Paket</th><th class="n">Tagihan / bln</th><th>Status</th></tr></thead><tbody>
  ${TPQ.map((t,i)=>`<tr><td data-l="Lembaga"><b>${t.n}</b><small>${t.lok}</small></td><td class="n" data-l="Santri">${t.santri}</td><td class="n" data-l="Ustadz">${t.ustadz}</td><td data-l="Paket">${t.paket}${t.sisa?`<small>sisa ${t.sisa}</small>`:''}</td><td class="n" data-l="Tagihan">${t.st==='Aktif'?rp(Math.max(0,t.santri-TPQ_GRATIS)*TPQ_HARGA):'—'}</td>
   <td data-l="Status">${t.st==='Prospek'?`<button class="btn sm gold" data-tpqaktif="${i}">Mulai uji coba</button>`:`<span class="tag ${t.st==='Aktif'?'t-ok':'t-wait'}">${t.st}</span>`}</td></tr>`).join('')}</tbody></table>
   <div class="info">${svg('spark',16)}<span>Model mitra TPQ: <b>uji coba gratis 3 bulan</b>, lalu <b>${rp(TPQ_HARGA)}/santri/bulan</b> dengan ${TPQ_GRATIS} santri pertama gratis. TPQ memakai absensi, laporan, rapor otomatis, pengingat & tagihan SPP online dengan ustadz mereka sendiri. Santri yang butuh privat tambahan tersambung ke guru Qumahir.</span></div></section>`;
}

/* ================= PROMO ================= */
function pPromo(){
  return `<div class="top"><div><h1><em>Promo</em> & poster resmi</h1><p>Tampil di carousel beranda wali dan menu "Poster resmi" guru.</p></div><div class="act"><button class="btn gold" data-promobaru="1">${svg('plus',16)} Promo baru</button></div></div>
  <div class="pgrid">${PROMO.map((p,i)=>`<section class="card glass"><div class="promo ${p.on?'':'off'}"><span class="tag t-own">Promo Qumahir</span><h4>${esc(p.t)}</h4><p>${esc(p.s)}</p></div>
    <div style="display:flex;align-items:center;gap:10px;margin-top:10px"><button class="sw ${p.on?'on':''}" data-promo="${i}" aria-label="Aktif/nonaktif"></button><span style="font-size:13px">${p.on?'Tayang':'Tidak tayang'}</span><span style="margin-left:auto;font-size:12.5px;color:var(--muted)">${p.klik} klik · ${p.daftar} daftar</span></div></section>`).join('')}</div>`;
}

/* ================= PENGATURAN ================= */
function pSet(){
  const own=ROLE==='owner';
  const f=(k,l,u)=>`<div class="fld"><label>${l}</label><div style="display:flex;align-items:center;gap:8px"><input class="inp" type="number" value="${SET[k]}" data-set="${k}" ${own?'':'disabled'}><span style="color:var(--muted);font-size:13px;white-space:nowrap">${u}</span></div></div>`;
  const ap=[['refund','Refund pembayaran'],['ujroh','Pencairan ujroh'],['nonaktif','Menonaktifkan guru'],['harga','Mengubah harga & aturan'],['promo','Menayangkan promo baru']];
  return `<div class="top"><div><h1><em>Pengaturan</em></h1><p>${own?'Hanya Owner yang dapat mengubah harga & aturan.':'Mode Admin: hanya bisa melihat. Perubahan diajukan ke Owner.'}</p></div>${own?'<div class="act"><button class="btn gold" data-simpanset="1">Simpan</button></div>':''}</div>
  <div class="set">
   <section class="card glass"><h3>${svg('money')} Harga & wilayah</h3>${f('harga','Harga Learning Cycle (4 sesi)','Rp')}${f('radius','Radius maksimal home visit','km')}${f('berlaku','Masa berlaku cycle','pekan')}<div class="info w">${svg('flag',16)} Harga & radius belum final — angka ini contoh.</div></section>
   <section class="card glass"><h3>${svg('jadwal')} Aturan jadwal</h3>${f('izin','Batas izin tanpa potongan','jam sebelum')}${f('pindah','Maks. pindah ke online','× per cycle')}${f('sah','Otomatis sah bila tanpa keberatan','jam')}${f('noshow','Ujroh guru saat murid no-show','% + transport')}</section>
   <section class="card glass"><h3>${svg('shield')} Butuh persetujuan Owner</h3>${ap.map(a=>`<button class="chk" data-ap="${a[0]}" ${own?'':'disabled'}><span class="sw ${SET.appr[a[0]]?'on':''}"></span>${a[1]}</button>`).join('')}</section>
   <section class="card glass"><h3>${svg('wa')} Template WhatsApp</h3>
     <div class="fld"><label>Pengingat wali (${SET.pengingatWali} sebelum)</label><textarea class="inp" ${own?'':'disabled'}>Assalamu'alaikum Bapak/Ibu {wali}, les {anak} bersama {guru} pukul {jam}. Yuk siapkan: pakaian rapi, tempat belajar, mushaf & buku Qumahir.</textarea></div>
     <div class="fld"><label>Pengingat guru (${SET.pengingatGuru} sebelum)</label><textarea class="inp" ${own?'':'disabled'}>Assalamu'alaikum {guru}, mengajar {anak} pukul {jam}. Cek SOP: rompi, ID card, buku tahap {program}, baterai HP.</textarea></div></section>
  </div>`;
}

/* ================= RENDER ================= */
const P={kom:pKom,halq:pHalq,keu:pKeu,asm:pAsm,ref:pRef,beranda:pBeranda,daftar:pDaftar,bayar:pBayar,guru:pGuru,sesi:pSesi,kasus:pKasus,ujroh:pUjroh,promo:pPromo,set:pSet};
const view=document.getElementById('view'),dr=document.getElementById('drawer');
const mobAkun=()=>`<div class="mobakun glass"><div><b>${esc(CTX.nama)}</b><small>${ROLE==='owner'?'Owner':'Admin'}${CTX.demo?' · akun contoh':''}</small></div>
  <div class="roles">${CTX.peranLain?'<button data-gantiperan="1">Ganti peran</button>':''}${CTX.bisaReset?'<button data-resetdemo="1">Reset</button>':''}<button data-keluar="1">Keluar</button></div></div>`;
function render(){document.getElementById('side').innerHTML=side();view.innerHTML=mobAkun()+P[tab]();}
CTX.openDr=openDr;CTX.closeDr=()=>dr.classList.add('hidden');CTX.toast=m=>toast(m);CTX.render=()=>render();CTX.esc=esc;CTX.svg=svg;CTX.rp=rp;CTX.g=id=>g(id);
CTX.segarkan=(d)=>{GURU.splice(0,GURU.length,...d.GURU);DAFTAR.splice(0,DAFTAR.length,...d.DAFTAR);BAYAR.splice(0,BAYAR.length,...d.BAYAR);
  SESI.splice(0,SESI.length,...d.SESI);KASUS.splice(0,KASUS.length,...d.KASUS);UJROH.periode=d.UJROH.periode;UJROH.step=d.UJROH.step;APPROVAL.length=0;render();};
function openDr(html){dr.innerHTML=`<div class="dr" role="dialog">${html}<div class="acts"><button class="btn" data-close="1">Tutup</button></div></div>`;dr.classList.remove('hidden');}
const closeDr=()=>dr.classList.add('hidden');
function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.className='show';clearTimeout(t._h);t._h=setTimeout(()=>t.className='',2600)}
function approve(id,ok){const a=APPROVAL.find(x=>x.id===id);if(!a)return;APPROVAL=APPROVAL.filter(x=>x.id!==id);
  if(a.ref){const b=BAYAR.find(x=>x.id===a.ref);if(b)b.st=ok?'Refund disetujui':'Lunas';}
  if(a.guru&&ok){g(a.guru).st='Nonaktif';}
  closeDr();render();toast(ok?a.jenis+' disetujui':a.jenis+' ditolak');}

document.addEventListener('click',e=>{
  if(e.target===dr){closeDr();return}
  const t=e.target.closest('button,tr.click'); if(!t)return;
  const d=t.dataset;
  if(t.tagName==='BUTTON'&&t.closest('tr.click'))e.stopPropagation();
  if(d.tab){tab=d.tab;closeDr();render();window.scrollTo(0,0)}
  else if(d.role){if(!CTX.owner)return;ROLE=d.role;render();toast('Masuk sebagai '+(ROLE==='owner'?'Owner':'Admin'))}
  else if(d.fd){fDaftar=d.fd;render()} else if(d.fb){fBayar=d.fb;render()} else if(d.fg){fGuru=d.fg;render()}
  else if(d.daftar){openDr(drDaftar(d.daftar))}
  else if(d.tugas){const [id,gid]=d.tugas.split('|');CTX.formKelas(id,gid)}
  else if(d.bayar){openDr(drBayar(d.bayar))}
  else if(d.lunas){CTX.aksi('lunas',d.lunas,'Lunas · jadwal cycle terbentuk di aplikasi guru & wali')}
  else if(d.tolakbayar){BAYAR.find(x=>x.id===d.tolakbayar).st='Ditolak';closeDr();render();toast('Wali diminta mengirim ulang bukti')}
  else if(d.ajukanrefund){const b=BAYAR.find(x=>x.id===d.ajukanrefund);b.st='Refund diajukan';b.alasan='Diajukan admin';b.refund=b.n;APPROVAL.push({id:'A'+Date.now(),jenis:'Refund',ket:b.wali+' · '+b.item,n:b.n,oleh:ROLE==='owner'?'Owner':'Admin',ref:b.id});closeDr();render();toast('Refund diajukan · menunggu Owner')}
  else if(d.appr){const a=APPROVAL.find(x=>x.id===d.appr);if(a.ref)openDr(drBayar(a.ref));else openDr(`<h2>${a.jenis}</h2><p class="lead">${a.ket}</p><div class="acts"><button class="btn gold" data-setujui="${a.id}">Setujui</button><button class="btn rd" data-tolakappr="${a.id}">Tolak</button></div>`)}
  else if(d.setujui){approve(d.setujui,true)} else if(d.tolakappr){approve(d.tolakappr,false)}
  else if(d.guru){openDr(drGuru(d.guru))}
  else if(d.cek){const [id,i]=d.cek.split('|');const x=g(id);x.cek[i]=x.cek[i]?0:1;openDr(drGuru(id));render()}
  else if(d.aktifkan){const x=g(d.aktifkan);CTX.aksi('aktifkan',d.aktifkan,x.g+' '+x.n+' aktif · Marhalah 1')}
  else if(d.nonaktif){const x=g(d.nonaktif);if(ROLE!=='owner'){toast('Menonaktifkan guru perlu persetujuan Owner');return}CTX.aksi('nonaktif',d.nonaktif,x.g+' '+x.n+' dinonaktifkan')}
  else if(d.ganti){openDr(drGanti(+d.ganti))}
  else if(d.pakaiganti){const [i,gid]=d.pakaiganti.split('|');const s=SESI[+i];s.guru=gid;s.st='Terjadwal';s.alasan='Guru pengganti';closeDr();render();toast('Permintaan pengganti dikirim ke '+gnm(gid))}
  else if(d.kasus){openDr(drKasus(d.kasus))}
  else if(d.putus){const [id,ket]=d.putus.split('|');const k=KASUS.find(x=>x.id===id);if(k&&k.pj){CTX.aksi('putus',{id:k.pj,setuju:ket==='setuju'},ket==='setuju'?'Ajuan disetujui · jadwal diperbarui':'Ajuan ditolak')}else if(k&&k.kb){CTX.aksi('keberatan',{id:k.kb,ket},'Diputuskan: '+ket)}else{k.st='Selesai';k.sisa=0;closeDr();render();toast('Diputuskan: '+ket)}}
  else if(d.ujstep){const s=+d.ujstep;if(s===2&&ROLE!=='owner')return;CTX.aksi('ujroh',s,['','Diajukan ke Owner','Pencairan disetujui','Ditandai sudah ditransfer'][s])}
  else if(d.salin==='keu'){toast('Ringkasan keuangan disalin')}
  else if(d.salin){const txt=GURU.filter(x=>x.st==='Aktif').map(x=>x.g+' '+x.n+'\t'+ujrohGuru(x).total).join('\n');try{navigator.clipboard.writeText(txt).then(()=>toast('Daftar transfer disalin'),()=>toast('Salin tidak diizinkan di pratinjau'))}catch(_){toast('Salin tidak diizinkan di pratinjau')}}
  else if(d.promo){const p=PROMO[+d.promo];if(!p.on&&SET.appr.promo&&ROLE!=='owner'){toast('Promo baru perlu persetujuan Owner');return}p.on=!p.on;render()}
  else if(d.promobaru){openDr(`<h2>Promo <em>baru</em></h2><p class="lead">Tampil di beranda wali & poster resmi guru.</p><div class="fld"><label>Judul</label><input class="inp" id="pj" placeholder="Contoh: Kelas Tahsin Ramadhan"></div><div class="fld"><label>Keterangan singkat</label><input class="inp" id="ps" placeholder="Contoh: 8 sesi · kuota 15 anak"></div><div class="acts"><button class="btn gold" data-simpanpromo="1">Simpan sebagai draft</button></div>`)}
  else if(d.simpanpromo){const tj=document.getElementById('pj').value.trim(),ts=document.getElementById('ps').value.trim();if(!tj){toast('Isi judul dulu');return}PROMO.push({t:tj,s:ts||'Draft',on:false,klik:0,daftar:0});closeDr();render();toast('Promo tersimpan sebagai draft')}
  else if(d.ap){if(ROLE!=='owner')return;SET.appr[d.ap]=!SET.appr[d.ap];render()}
  else if(d.simpanset){document.querySelectorAll('[data-set]').forEach(i=>SET[i.dataset.set]=+i.value);render();toast('Pengaturan disimpan')}
  else if(d.fa){fAsm=d.fa;render()} else if(d.fr){fRef=d.fr;render()}
  else if(d.nilai){openDr(drNilai(+d.nilai))}
  else if(d.simpannilai){const a=ASMG[+d.simpannilai];const v=[0,1,2].map(j=>+document.getElementById('nl'+j).value||0);if(v.some(x=>x<1||x>100)){toast('Isi ketiga nilai 1–100');return}a.sk=v;const avg=v.reduce((s,x)=>s+x,0)/3;a.hasil=avg>=75&&Math.min(...v)>=70?'Lulus':'Remedial';closeDr();render();toast('Nilai tersimpan · '+a.hasil)}
  else if(d.ref){const [i,st]=d.ref.split('|');REF[+i].st=st;render();toast(st==='Cair'?'Referal disahkan':'Referal ditolak · pengajak diberi tahu')}
  else if(d.tantbaru){openDr(drTant())}
  else if(d.simpantant){const tj=document.getElementById('tj').value.trim();if(!tj){toast('Isi judul tantangan');return}TANT.unshift({t:tj,tipe:document.getElementById('tp').value,target:+document.getElementById('tt').value||100,total:0,ukur:document.getElementById('tu').value,hadiah:document.getElementById('th').value||'Apresiasi di Ruang',sisa:document.getElementById('tp').value==='Mingguan'?'7 hari':'30 hari',on:true});closeDr();render();toast('Tantangan tayang di aplikasi semua guru')}
  else if(d.umumbaru){openDr(drUmum())}
  else if(d.simpanumum){const ut=document.getElementById('ut').value.trim();if(!ut){toast('Isi pengumuman dulu');return}UMUM.unshift({jenis:document.getElementById('uj').value,t:ut,n:0,w:'Baru saja'});closeDr();render();toast('Terkirim ke semua guru')}
  else if(d.tant){const t=TANT[+d.tant];t.on=!t.on;render()}
  else if(d.mod){const [i,st]=d.mod.split('|');LAPOR.splice(+i,1);render();toast('Kiriman: '+st)}
  else if(d.cektempat){HALQ[+d.cektempat].cek='Lolos';render();toast('Tempat halaqah lolos cek · halaqah aktif')}
  else if(d.tpqaktif){const t=TPQ[+d.tpqaktif];t.st='Uji coba';t.paket='Uji coba 3 bulan';t.sisa='90 hari';t.santri=45;t.ustadz=5;render();toast(t.n+' mulai uji coba 3 bulan')}
  else if(d.tpqbaru){openDr(`<h2>Mitra <em>TPQ</em> baru</h2><p class="lead">Uji coba gratis 3 bulan.</p><div class="fld"><label>Nama lembaga</label><input class="inp" id="tn" placeholder="TPQ / TPA …"></div><div class="fld"><label>Wilayah</label><input class="inp" id="tl" placeholder="Kecamatan"></div><div class="acts"><button class="btn gold" data-simpantpq="1">Simpan sebagai prospek</button></div>`)}
  else if(d.simpantpq){const n=document.getElementById('tn').value.trim();if(!n){toast('Isi nama lembaga');return}TPQ.push({n,lok:document.getElementById('tl').value||'—',santri:0,ustadz:0,paket:'—',st:'Prospek'});closeDr();render();toast('Prospek mitra TPQ tersimpan')}
  else if(d.wa){toast(d.wa)}
  else if(d.close){closeDr()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDr()});
CTX.segarkan(CTX.data);

}
