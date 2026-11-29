// NusaStat — halaman-halaman situs (dirender per rute hash).
// Setiap halaman: judul, angka kunci dengan sumber + tahun, grafik SVG,
// dan kontrol yang berfungsi (tab, urutkan, cari, unduh CSV).
import {
  AGE_STRUCTURE,
  FACTS,
  GDP_GROWTH,
  GDP_SECTORS,
  HDI_SERIES,
  HEADLINE,
  INFLATION,
  JOBS_BY_SECTOR,
  POPULATION_SERIES,
  POVERTY,
  PROVINCES,
  RELEASES,
  SOURCES,
  UNEMPLOYMENT,
  formatId,
} from './data.js';
import { barChart, donutChart, hbarChart, lineChart } from './charts.js';

function srcLine(source, year) {
  return `<p class="src">Sumber: ${source}, ${year}</p>`;
}

function kpiCard(label, value, unit, source, year, href) {
  const src = year ? `${source}, ${year}` : source;
  return `<a class="kpi" href="${href}">
    <span class="kpi-label">${label}</span>
    <span class="kpi-value">${value} <small>${unit}</small></span>
    <span class="kpi-src">${src}</span>
  </a>`;
}

function factCard(f) {
  return `<div class="fact"><span class="fact-value">${f.value}</span><span class="fact-label">${f.label}</span><span class="fact-src">${f.source}</span></div>`;
}

function sectionHead(title, sub) {
  return `<div class="section-head"><h2>${title}</h2><p>${sub}</p></div>`;
}

// ---------------- Beranda ----------------
export function homePage() {
  const pop = POPULATION_SERIES.map((p) => ({ year: p.year, value: p.value }));
  const growth = GDP_GROWTH.map((p) => ({ year: p.year, value: p.value }));
  return `
  <section class="hero">
    <p class="eyebrow">Portal Statistik Nasional &middot; Indonesia</p>
    <h1>Angka Indonesia,<br>satu tempat.</h1>
    <p class="lede">NusaStat merangkum angka-angka resmi tentang penduduk, ekonomi, pendidikan,
    kesehatan, dan ketenagakerjaan Indonesia — setiap angka disertai sumber dan tahunnya,
    dan data di balik grafiknya bisa Anda unduh sebagai CSV.</p>
    <div class="kpi-grid">
      ${kpiCard('Jumlah penduduk', '283,5', 'juta jiwa', 'BPS', 2024, '#/penduduk')}
      ${kpiCard('PDB', 'Rp 22.139', 'triliun', 'BPS', 2024, '#/ekonomi')}
      ${kpiCard('Pertumbuhan ekonomi', '5,03', '%', 'BPS', 2024, '#/ekonomi')}
      ${kpiCard('Indeks Pembangunan Manusia', '75,02', '', 'BPS', 2024, '#/pendidikan')}
    </div>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Pertumbuhan penduduk, 2015–2024</h2>
      <p class="card-sub">Penduduk Indonesia bertambah sekitar 2,3 juta jiwa per tahun.</p>
      ${lineChart(pop, { label: 'Jumlah penduduk Indonesia 2015 sampai 2024, juta jiwa' })}
      ${srcLine('BPS', '2015–2024')}
      <p class="card-link"><a href="#/penduduk">Lihat halaman Penduduk &rarr;</a></p>
    </article>
    <article class="card">
      <h2>Pertumbuhan ekonomi, 2015–2024</h2>
      <p class="card-sub">Ekonomi tumbuh di atas 5% hampir setiap tahun, kecuali kontraksi 2020.</p>
      ${barChart(growth, { label: 'Pertumbuhan ekonomi Indonesia 2015 sampai 2024, persen' })}
      ${srcLine('BPS', '2015–2024')}
      <p class="card-link"><a href="#/ekonomi">Lihat halaman Ekonomi &rarr;</a></p>
    </article>
  </section>

  <section class="card">
    ${sectionHead('Sekilas Indonesia', 'Angka-angka yang paling sering dicari, dalam satu pandangan.')}
    <div class="fact-grid">
      ${factCard(FACTS.landArea)}
      ${factCard(FACTS.provinces)}
      ${factCard(FACTS.districts)}
      ${factCard(FACTS.density)}
      ${factCard(FACTS.lifeExpectancy)}
      ${factCard(FACTS.schooling)}
      ${factCard(FACTS.stunting)}
      ${factCard(FACTS.jkn)}
    </div>
  </section>

  <section class="grid-2">
    <article class="card">
      ${sectionHead('Jelajahi topik', 'Pilih satu topik untuk melihat angka, grafik, dan tabelnya.')}
      <ul class="topic-list">
        <li><a href="#/penduduk"><strong>Penduduk</strong><span>283,5 juta jiwa &middot; struktur usia &middot; 12 provinsi terbesar</span></a></li>
        <li><a href="#/ekonomi"><strong>Ekonomi</strong><span>PDB Rp 22.139 triliun &middot; inflasi 1,57% &middot; ekspor-impor</span></a></li>
        <li><a href="#/pendidikan"><strong>Pendidikan</strong><span>IPM 75,02 &middot; lama sekolah 9,10 tahun</span></a></li>
        <li><a href="#/kesehatan"><strong>Kesehatan</strong><span>Harapan hidup 74,15 tahun &middot; stunting 19,8%</span></a></li>
        <li><a href="#/kerja"><strong>Ketenagakerjaan</strong><span>Pengangguran 4,91% &middot; 152,11 juta angkatan kerja</span></a></li>
        <li><a href="#/daerah"><strong>Daerah</strong><span>38 provinsi &middot; tabel yang bisa diurutkan dan dicari</span></a></li>
      </ul>
    </article>
    <article class="card">
      ${sectionHead('Rilis terbaru', 'Angka-angka di situs ini mengikuti rilis resmi terbaru.')}
      <ul class="release-list">
        ${RELEASES.map((r) => `<li><time>${r.date}</time><span><strong>${r.title}</strong><em>${r.source}</em></span></li>`).join('')}
      </ul>
      <p class="card-note">Seluruh angka diperbarui ${'29 November 2026'}. Halaman <a href="#/tentang">Tentang &amp; Metodologi</a> menjelaskan dari mana setiap angka berasal.</p>
    </article>
  </section>`;
}

// ---------------- Penduduk ----------------
export function populationPage() {
  const pop = POPULATION_SERIES.map((p) => ({ year: p.year, value: p.value }));
  const top = [...PROVINCES].slice(0, 8).map((p) => ({ label: p.name, value: p.population }));
  return `
  <header class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Penduduk</h1>
    <p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Pertumbuhannya
    melambat — dari 1,49% per tahun pada 2010–2015 menjadi 0,82% pada 2024 — tetapi jumlahnya
    masih bertambah sekitar 2,3 juta jiwa setiap tahun.</p>
  </header>
  <div class="kpi-grid">
    ${kpiCard('Jumlah penduduk', '283,5', 'juta jiwa', 'BPS', 2024, '#/penduduk')}
    ${kpiCard('Laju pertumbuhan', '0,82', '% per tahun', 'BPS', 2024, '#/penduduk')}
    ${kpiCard('Kepadatan', '148', 'jiwa/km²', 'BPS', 2024, '#/daerah')}
    ${kpiCard('Tinggal di Jawa', '±56', '% penduduk', 'BPS', 2024, '#/daerah')}
  </div>

  <div class="tabs" role="tablist" aria-label="Tampilan data penduduk">
    <button class="tab active" data-tab="tren" role="tab" aria-selected="true">Tren jumlah penduduk</button>
    <button class="tab" data-tab="usia" role="tab" aria-selected="false">Struktur usia</button>
    <button class="tab" data-tab="provinsi" role="tab" aria-selected="false">Provinsi terbesar</button>
  </div>

  <section class="card tab-panel" id="panel-tren">
    <h2>Jumlah penduduk, 2015–2024</h2>
    <p class="card-sub">Pertengahan tahun, juta jiwa. Sepanjang dekade ini penduduk bertambah 27,9 juta jiwa.</p>
    ${lineChart(pop, { label: 'Jumlah penduduk Indonesia 2015 sampai 2024' })}
    ${srcLine('BPS', '2015–2024')}
    <button class="btn" data-csv="penduduk">Unduh data (CSV)</button>
  </section>

  <section class="card tab-panel" id="panel-usia" hidden>
    <h2>Struktur usia, 2024</h2>
    <p class="card-sub">Indonesia masih menikmati bonus demografi: hampir 7 dari 10 penduduk berusia produktif.</p>
    <div class="donut-wrap">
      ${donutChart(
        AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })),
        { label: 'Struktur usia penduduk Indonesia 2024' },
      )}
      <ul class="legend">
        ${AGE_STRUCTURE.map(
          (a, i) =>
            `<li><span class="swatch" style="background:${['#0f766e', '#d98a1f', '#2f6f9f'][i]}"></span><strong>${a.group}</strong> — ${formatId(a.share, 1)}% <em>(${a.note})</em></li>`,
        ).join('')}
      </ul>
    </div>
    ${srcLine('BPS (perkiraan)', '2024')}
    <p class="card-note">Rasio ketergantungan 2024 sekitar 44: setiap 100 penduduk usia kerja menanggung
    sekitar 44 penduduk usia non-produktif.</p>
  </section>

  <section class="card tab-panel" id="panel-provinsi" hidden>
    <h2>Provinsi berpenduduk terbanyak, 2024</h2>
    <p class="card-sub">Jawa Barat, Jawa Timur, dan Jawa Tengah saja menampung 130 juta jiwa — 46% penduduk Indonesia.</p>
    ${hbarChart(top, { label: 'Delapan provinsi berpenduduk terbanyak 2024', suffix: ' jt' })}
    ${srcLine('BPS (perkiraan pertengahan tahun)', '2024')}
    <p class="card-link"><a href="#/daerah">Tabel lengkap 12 provinsi &rarr;</a></p>
  </section>`;
}
// ---------------- Ekonomi ----------------
export function economyPage() {
  const growth = GDP_GROWTH.map((p) => ({ year: p.year, value: p.value }));
  const infl = INFLATION.map((p) => ({ year: p.year, value: p.value }));
  const sectors = GDP_SECTORS.map((s) => ({ label: s.sector, value: s.share }));
  return `
  <header class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Ekonomi</h1>
    <p class="lede">Perekonomian Indonesia bernilai Rp 22.139 triliun pada 2024 dan tumbuh 5,03%.
    Industri pengolahan adalah lapangan usaha terbesar, diikuti perdagangan dan pertanian.</p>
  </header>
  <div class="kpi-grid">
    ${kpiCard('PDB', 'Rp 22.139', 'triliun', 'BPS', 2024, '#/ekonomi')}
    ${kpiCard('PDB per kapita', 'Rp 78,62', 'juta', 'BPS · US$ 4.960', 2024, '#/ekonomi')}
    ${kpiCard('Inflasi', '1,57', '% y-on-y', 'BPS', 2024, '#/ekonomi')}
    ${kpiCard('Surplus dagang', 'US$ 31,04', 'miliar', 'BPS', 2024, '#/ekonomi')}
  </div>

  <div class="tabs" role="tablist" aria-label="Tampilan data ekonomi">
    <button class="tab active" data-tab="tumbuh" role="tab" aria-selected="true">Pertumbuhan</button>
    <button class="tab" data-tab="inflasi" role="tab" aria-selected="false">Inflasi</button>
    <button class="tab" data-tab="sektor" role="tab" aria-selected="false">Struktur PDB</button>
  </div>

  <section class="card tab-panel" id="panel-tumbuh">
    <h2>Pertumbuhan ekonomi, 2015–2024</h2>
    <p class="card-sub">Persen, y-on-y. Kontraksi 2020 (−2,07%) adalah yang pertama sejak krisis 1998;
    pemulihan 2022 mencapai 5,31%, tertinggi dalam satu dekade.</p>
    ${barChart(growth, { label: 'Pertumbuhan ekonomi Indonesia 2015 sampai 2024, persen' })}
    ${srcLine('BPS', '2015–2024')}
    <button class="btn" data-csv="ekonomi-tumbuh">Unduh data (CSV)</button>
  </section>

  <section class="card tab-panel" id="panel-inflasi" hidden>
    <h2>Inflasi, 2015–2024</h2>
    <p class="card-sub">Persen, Desember y-on-y. Inflasi 2024 sebesar 1,57% adalah yang terendah dalam satu dekade;
    lonjakan 2022 (5,51%) mengikuti kenaikan harga BBM bersubsidi.</p>
    ${barChart(infl, { color: '#d98a1f', label: 'Inflasi Indonesia 2015 sampai 2024, persen' })}
    ${srcLine('BPS', '2015–2024')}
    <button class="btn" data-csv="ekonomi-inflasi">Unduh data (CSV)</button>
  </section>

  <section class="card tab-panel" id="panel-sektor" hidden>
    <h2>Struktur PDB menurut lapangan usaha, 2024</h2>
    <p class="card-sub">Pangsa terhadap PDB, persen. Tiga lapangan usaha terbesar menyumbang 44,5% PDB.</p>
    ${hbarChart(sectors, { label: 'Pangsa lapangan usaha terhadap PDB 2024', suffix: '%', labelWidth: 260 })}
    ${srcLine('BPS', '2024')}
    <div class="fact-grid">
      ${factCard(FACTS.exports)}
      ${factCard(FACTS.imports)}
      ${factCard(FACTS.tradeSurplus)}
      ${factCard(FACTS.minWageJakarta)}
    </div>
  </section>`;
}

// ---------------- Pendidikan ----------------
export function educationPage() {
  const hdi = HDI_SERIES.map((p) => ({ year: p.year, value: p.value }));
  return `
  <header class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Pendidikan</h1>
    <p class="lede">Indeks Pembangunan Manusia Indonesia mencapai 75,02 pada 2024 — kategori tinggi —
    naik 0,63 poin dari 2023. Rata-rata lama sekolah 9,10 tahun berarti penduduk usia 25 tahun ke atas
    rata-rata menamatkan kelas 9.</p>
  </header>
  <div class="kpi-grid">
    ${kpiCard('IPM', '75,02', 'kategori tinggi', 'BPS', 2024, '#/pendidikan')}
    ${kpiCard('Rata-rata lama sekolah', '9,10', 'tahun', 'BPS', 2024, '#/pendidikan')}
    ${kpiCard('Harapan lama sekolah', '13,21', 'tahun', 'BPS', 2024, '#/pendidikan')}
    ${kpiCard('Melek huruf 15+', '96,7', '%', 'BPS', 2024, '#/pendidikan')}
  </div>

  <section class="card">
    <h2>Indeks Pembangunan Manusia, 2015–2024</h2>
    <p class="card-sub">IPM menggabungkan kesehatan, pendidikan, dan standar hidup layak. Indonesia
    menembus kategori “tinggi” (di atas 70) sejak 2016 dan naik hampir setiap tahun.</p>
    ${lineChart(hdi, { label: 'Indeks Pembangunan Manusia Indonesia 2015 sampai 2024' })}
    ${srcLine('BPS', '2015–2024')}
    <button class="btn" data-csv="ipm">Unduh data (CSV)</button>
  </section>

  <section class="card">
    ${sectionHead('Membaca angka pendidikan', 'Apa arti angka-angka di atas bagi kehidupan sehari-hari?')}
    <ul class="plain-list">
      <li><strong>Rata-rata lama sekolah 9,10 tahun (2024, BPS).</strong> Rata-rata penduduk dewasa menamatkan pendidikan sampai kelas 9 (SMP). Angka ini naik dari 7,84 tahun pada 2015.</li>
      <li><strong>Harapan lama sekolah 13,21 tahun (2024, BPS).</strong> Anak usia 7 tahun hari ini diperkirakan menempuh pendidikan selama 13,21 tahun — setara sampai semester awal perguruan tinggi.</li>
      <li><strong>Melek huruf 96,7% (2024, BPS).</strong> Sekitar 3 dari 100 penduduk usia 15 tahun ke atas belum bisa membaca dan menulis huruf Latin.</li>
    </ul>
  </section>`;
}

// ---------------- Kesehatan ----------------
export function healthPage() {
  return `
  <header class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Kesehatan</h1>
    <p class="lede">Harapan hidup penduduk Indonesia mencapai 74,15 tahun pada 2024. Prevalensi stunting
    balita turun ke 19,8%, dan hampir seluruh penduduk sudah terdaftar sebagai peserta JKN.</p>
  </header>
  <div class="kpi-grid">
    ${kpiCard('Harapan hidup', '74,15', 'tahun', 'BPS', 2024, '#/kesehatan')}
    ${kpiCard('Balita stunting', '19,8', '%', 'SSGI Kemenkes', 2024, '#/kesehatan')}
    ${kpiCard('Kematian bayi', '16,9', 'per 1.000 lahir hidup', 'BPS', 2024, '#/kesehatan')}
    ${kpiCard('Terdaftar JKN', '98,6', '% penduduk', 'BPJS Kesehatan', 2024, '#/kesehatan')}
  </div>

  <section class="card">
    ${sectionHead('Apa yang berubah?', 'Empat angka yang paling menggambarkan kesehatan penduduk.')}
    <div class="fact-grid">
      ${factCard(FACTS.lifeExpectancy)}
      ${factCard(FACTS.stunting)}
      ${factCard(FACTS.infantMortality)}
      ${factCard(FACTS.jkn)}
    </div>
    <ul class="plain-list">
      <li><strong>Harapan hidup 74,15 tahun (BPS, 2024).</strong> Bayi lahir pada 2024 diperkirakan hidup sampai usia 74 tahun bila kondisi kesehatan tidak berubah. Pada 2015 angkanya 71,59 tahun.</li>
      <li><strong>Stunting 19,8% (SSGI Kemenkes, 2024).</strong> Hampir satu dari lima balita tumbuh lebih pendek dari standar usianya. Target pemerintah: di bawah 14% pada 2029.</li>
      <li><strong>Kematian bayi 16,9 per 1.000 kelahiran hidup (BPS, 2024).</strong> Dari setiap 1.000 bayi lahir, sekitar 17 tidak mencapai usia satu tahun.</li>
      <li><strong>JKN 98,6% (BPJS Kesehatan, 2024).</strong> Cakupan jaminan kesehatan hampir universal; tantangannya kini adalah mutu layanan, bukan lagi kepesertaan.</li>
    </ul>
  </section>

  <section class="card">
    ${sectionHead('Mengapa stunting penting?', 'Stunting bukan soal tinggi badan semata.')}
    <p>Balita stunting berisiko mengalami gangguan perkembangan otak dan belajar, lebih mudah sakit,
    dan saat dewasa berpenghasilan lebih rendah. Karena itu stunting dipantau setiap tahun lewat Survei
    Status Gizi Indonesia (SSGI) — dari 21,5% pada 2023 menjadi 19,8% pada 2024.</p>
    ${srcLine('Kementerian Kesehatan, SSGI', '2023–2024')}
  </section>`;
}

// ---------------- Ketenagakerjaan ----------------
export function labourPage() {
  const tpt = UNEMPLOYMENT.map((p) => ({ year: p.year, value: p.value }));
  const jobs = JOBS_BY_SECTOR.map((s) => ({ label: s.sector, value: s.share }));
  return `
  <header class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Ketenagakerjaan</h1>
    <p class="lede">Dari 152,11 juta angkatan kerja pada Agustus 2024, sebanyak 144,64 juta orang bekerja
    dan 7,47 juta menganggur. Tingkat pengangguran terbuka 4,91% adalah yang terendah dalam satu dekade.</p>
  </header>
  <div class="kpi-grid">
    ${kpiCard('Angkatan kerja', '152,11', 'juta orang', 'BPS', 'Agt 2024', '#/kerja')}
    ${kpiCard('Penduduk bekerja', '144,64', 'juta orang', 'BPS', 'Agt 2024', '#/kerja')}
    ${kpiCard('Pengangguran terbuka', '4,91', '%', 'BPS', 'Agt 2024', '#/kerja')}
    ${kpiCard('Pekerja informal', '59,17', '%', 'BPS', 'Agt 2024', '#/kerja')}
  </div>

  <section class="card">
    <h2>Tingkat pengangguran terbuka, 2015–2024</h2>
    <p class="card-sub">Persen, Agustus setiap tahun. Pandemi 2020 mendorong pengangguran ke 7,07%;
    sejak itu turun empat tahun berturut-turut.</p>
    ${barChart(tpt, { label: 'Tingkat pengangguran terbuka Indonesia 2015 sampai 2024, persen' })}
    ${srcLine('BPS, Survei Angkatan Kerja Nasional', '2015–2024')}
    <button class="btn" data-csv="tpt">Unduh data (CSV)</button>
  </section>

  <section class="card">
    <h2>Di mana orang Indonesia bekerja? Agustus 2024</h2>
    <p class="card-sub">Pangsa pekerja menurut lapangan usaha utama, persen. Pertanian masih menyerap
    pekerja terbanyak, diikuti perdagangan dan industri pengolahan.</p>
    ${hbarChart(jobs, { label: 'Pekerja menurut lapangan usaha Agustus 2024', suffix: '%', labelWidth: 260 })}
    ${srcLine('BPS', 'Agustus 2024')}
    <p class="card-note">Pekerja informal — tanpa perlindungan kerja formal seperti jaminan sosial
    dari pemberi kerja — masih 59,17% dari seluruh pekerja (BPS, Agustus 2024).</p>
  </section>`;
}

// ---------------- Daerah ----------------
export function regionsPage() {
  const rows = PROVINCES.map(
    (p, i) =>
      `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.island}</td><td data-num="${p.population}">${formatId(p.population, 2)}</td></tr>`,
  ).join('');
  return `
  <header class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Daerah</h1>
    <p class="lede">Indonesia terdiri dari 38 provinsi dan 514 kabupaten/kota di lebih dari 17.000 pulau.
    Tabel di bawah memuat 12 provinsi berpenduduk terbanyak — klik judul kolom untuk mengurutkan,
    atau ketik nama provinsi untuk mencari.</p>
  </header>
  <div class="kpi-grid">
    ${kpiCard('Provinsi', '38', '', 'Kemendagri', 2024, '#/daerah')}
    ${kpiCard('Kabupaten / kota', '514', '', 'Kemendagri', 2024, '#/daerah')}
    ${kpiCard('Pulau', '17.000+', '', 'BPS', '', '#/daerah')}
    ${kpiCard('Pengguna internet', '79,5', '% penduduk', 'APJII', 2024, '#/daerah')}
  </div>

  <section class="card">
    <h2>Provinsi berpenduduk terbanyak, 2024</h2>
    <p class="card-sub">Juta jiwa, perkiraan pertengahan tahun. Tabel ini bisa diurutkan dan dicari.</p>
    <div class="table-tools">
      <label>Cari provinsi <input type="search" id="prov-search" placeholder="mis. Jawa, Sumatera…" aria-label="Cari provinsi"></label>
      <button class="btn" data-csv="provinsi">Unduh tabel (CSV)</button>
    </div>
    <div class="table-scroll">
      <table class="data-table" id="prov-table">
        <thead><tr>
          <th><button class="sort" data-key="rank" data-dir="1">#</button></th>
          <th><button class="sort" data-key="name" data-dir="1">Provinsi</button></th>
          <th><button class="sort" data-key="island" data-dir="1">Pulau</button></th>
          <th><button class="sort" data-key="pop" data-dir="1">Penduduk (juta)</button></th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="table-empty" id="prov-empty" hidden>Tidak ada provinsi yang cocok dengan pencarian Anda.</p>
    ${srcLine('BPS (perkiraan pertengahan tahun)', '2024')}
  </section>

  <section class="card">
    ${sectionHead('Jawa dan luar Jawa', 'Ketimpangan sebaran penduduk adalah ciri paling dasar dari geografi Indonesia.')}
    <p>Sekitar 56% penduduk tinggal di Pulau Jawa, yang luasnya hanya sekitar 7% daratan Indonesia.
    Akibatnya kepadatan Jawa jauh melampaui pulau lain: DKI Jakarta adalah provinsi terpadat,
    sedangkan Papua Pegunungan termasuk yang paling jarang penduduknya. Pemerataan pembangunan —
    termasuk pemindahan ibu kota ke Nusantara di Kalimantan Timur — berangkat dari angka ini.</p>
    <div class="fact-grid">
      ${factCard(FACTS.density)}
      ${factCard(FACTS.javaShare)}
      ${factCard(FACTS.internet)}
      ${factCard(FACTS.landArea)}
    </div>
  </section>`;
}

// ---------------- Tentang ----------------
export function aboutPage() {
  return `
  <header class="page-head">
    <p class="eyebrow">Tentang</p>
    <h1>Tentang &amp; metodologi</h1>
    <p class="lede">NusaStat adalah situs statistik independen yang merangkum angka-angka resmi
    tentang Indonesia. Situs ini bukan situs pemerintah dan tidak berafiliasi dengan BPS.</p>
  </header>

  <section class="card">
    ${sectionHead('Dari mana angkanya?', 'Setiap angka di situs ini dikutip dari rilis resmi.')}
    <ul class="plain-list">
      ${SOURCES.map((s) => `<li><strong>${s.name}.</strong> ${s.note}</li>`).join('')}
    </ul>
    <p>Angka dibulatkan ke satu atau dua desimal agar mudah dibaca; nilai asli tersedia pada rilis
    sumber. Tahun yang tercantum pada setiap angka adalah tahun data, bukan tahun akses.</p>
  </section>

  <section class="card">
    ${sectionHead('Cara membaca situs ini', 'Semua angka bisa diverifikasi.')}
    <ul class="plain-list">
      <li><strong>Sumber dan tahun</strong> tercantum di bawah setiap kartu angka dan grafik.</li>
      <li><strong>Grafik</strong> digambar langsung dari tabel data yang sama — tidak ada angka yang hanya muncul di grafik.</li>
      <li><strong>Unduh CSV</strong> pada halaman Penduduk, Ekonomi, Ketenagakerjaan, dan Daerah memberikan tabel yang sama dengan yang tampil di layar.</li>
      <li><strong>Tidak ada data yang diambil dari internet saat Anda membuka situs ini.</strong> Seluruh isi tersimpan di dalam situs dan bekerja luring.</li>
    </ul>
  </section>

  <section class="card">
    ${sectionHead('Keterbatasan', 'Yang perlu Anda ketahui sebelum mengutip angka di sini.')}
    <ul class="plain-list">
      <li>Angka provinsi adalah perkiraan pertengahan tahun BPS, bukan hasil sensus.</li>
      <li>Angka kemiskinan, pengangguran, dan IPM memakai periode acuan masing-masing (September, Agustus, dan tahunan) — perhatikan keterangannya.</li>
      <li>Situs ini diperbarui mengikuti rilis resmi; angka terbaru selalu merujuk pada rilis yang tercantum di halaman Beranda.</li>
    </ul>
    <p class="card-note">NusaStat — dibuat sebagai karya orisinal. Data: BPS, Kemenkes, BPJS Kesehatan, APJII, Kemendagri, Pemprov DKI Jakarta.</p>
  </section>`;
}

export const ROUTES = {
  '/': { title: 'NusaStat — Portal Statistik Indonesia', render: homePage },
  '/penduduk': { title: 'Penduduk — NusaStat', render: populationPage },
  '/ekonomi': { title: 'Ekonomi — NusaStat', render: economyPage },
  '/pendidikan': { title: 'Pendidikan — NusaStat', render: educationPage },
  '/kesehatan': { title: 'Kesehatan — NusaStat', render: healthPage },
  '/kerja': { title: 'Ketenagakerjaan — NusaStat', render: labourPage },
  '/daerah': { title: 'Daerah — NusaStat', render: regionsPage },
  '/tentang': { title: 'Tentang & Metodologi — NusaStat', render: aboutPage },
};
