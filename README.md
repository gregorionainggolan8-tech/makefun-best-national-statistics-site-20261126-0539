# NusaStat — Portal Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/gregorionainggolan8-tech/makefun-best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/gregorionainggolan8-tech/makefun-best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Entri untuk kompetisi [make.fun — Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

Situs statistik nasional orisinal tentang Indonesia: penduduk, ekonomi,
pendidikan, kesehatan, ketenagakerjaan, dan daerah. Berjalan sepenuhnya
luring dari file statis di `app/` — tanpa jaringan, tanpa build step.

## Isi situs

- **Beranda** (`#/`): empat angka utama (penduduk 283,5 juta jiwa; PDB
  Rp 22.139 triliun; pertumbuhan 5,03%; IPM 75,02 — semua BPS 2024),
  grafik tren penduduk dan pertumbuhan ekonomi 2015–2024, sekilas fakta,
  daftar topik, dan rilis terbaru.
- **Penduduk** (`#/penduduk`): tren 2015–2024, struktur usia 2024
  (donat), 8 provinsi terbesar — dengan tab yang bisa diganti.
- **Ekonomi** (`#/ekonomi`): tab Pertumbuhan / Inflasi / Struktur PDB,
  plus ekspor, impor, dan surplus dagang 2024.
- **Pendidikan** (`#/pendidikan`): IPM 2015–2024, rata-rata lama sekolah
  9,10 tahun, harapan lama sekolah 13,21 tahun, melek huruf 96,7%.
- **Kesehatan** (`#/kesehatan`): harapan hidup 74,15 tahun, stunting
  19,8%, kematian bayi 16,9 per 1.000, cakupan JKN 98,6%.
- **Ketenagakerjaan** (`#/kerja`): pengangguran 2015–2024, sebaran
  pekerja menurut lapangan usaha, pekerja informal 59,17%.
- **Daerah** (`#/daerah`): tabel 12 provinsi terbesar yang bisa
  diurutkan (klik judul kolom) dan dicari.
- **Tentang & Metodologi** (`#/tentang`): sumber data dan keterbatasan.

Setiap angka mencantumkan sumber dan tahunnya. Tombol **Unduh data (CSV)**
di halaman Penduduk, Ekonomi, Ketenagakerjaan, dan Daerah mengunduh tabel
yang sama dengan yang tampil di layar.

## Menjalankan

```sh
node serve.ts        # buka http://localhost:8080
```

## Menyerahkan (program utama)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori keluaran dan
menulis `dossier.json` dengan `buildDossier` dari
`vendor/makefun-frontend.ts` (salinan kit, tidak diubah).

## Tangkapan layar

`screenshots/` berisi empat render asli situs ini di Chromium:

1. `1-beranda.jpg` — beranda desktop (1280×880)
2. `2-ekonomi.jpg` — halaman Ekonomi, tab Pertumbuhan (1280×880)
3. `3-daerah.jpg` — halaman Daerah, tabel provinsi (1280×880)
4. `4-ponsel.jpg` — beranda pada layar ponsel (390×844)

## Sumber data

Badan Pusat Statistik (BPS); Kementerian Kesehatan — SSGI 2024;
BPJS Kesehatan; APJII; Kementerian Dalam Negeri; Pemprov DKI Jakarta.
Lihat halaman Tentang & Metodologi untuk rinciannya.

## Lisensi

MIT — lihat `LICENSE`.
