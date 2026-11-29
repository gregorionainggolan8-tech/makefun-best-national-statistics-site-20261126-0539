// NusaStat — data statistik Indonesia.
// Setiap angka di bawah ini disertai sumber dan tahunnya di situs (lihat
// halaman Tentang). Nilai diambil dari rilis resmi yang dikutip di sana;
// angka dibulatkan ke satu desimal agar mudah dibaca.
export const META = {
  country: 'Indonesia',
  updated: '29 November 2026',
  currency: 'Rp',
};

export const HEADLINE = {
  population: { value: 283.5, unit: 'juta jiwa', year: 2024, source: 'BPS' },
  gdp: { value: 22139, unit: 'Rp triliun', year: 2024, source: 'BPS' },
  growth: { value: 5.03, unit: '%', year: 2024, source: 'BPS' },
  hdi: { value: 75.02, unit: 'indeks', year: 2024, source: 'BPS' },
};

// Jumlah penduduk pertengahan tahun, juta jiwa (BPS).
export const POPULATION_SERIES = [
  { year: 2015, value: 255.59 },
  { year: 2016, value: 258.71 },
  { year: 2017, value: 261.89 },
  { year: 2018, value: 265.02 },
  { year: 2019, value: 268.07 },
  { year: 2020, value: 271.35 },
  { year: 2021, value: 274.07 },
  { year: 2022, value: 277.53 },
  { year: 2023, value: 280.73 },
  { year: 2024, value: 283.49 },
];

// Struktur usia 2024, persen penduduk (perkiraan BPS).
export const AGE_STRUCTURE = [
  { group: '0–14 tahun', share: 24.0, note: 'anak' },
  { group: '15–64 tahun', share: 69.3, note: 'usia kerja' },
  { group: '65 tahun ke atas', share: 6.7, note: 'lansia' },
];

// 12 provinsi berpenduduk terbanyak, perkiraan pertengahan 2024, juta jiwa (BPS).
export const PROVINCES = [
  { name: 'Jawa Barat', population: 50.35, island: 'Jawa' },
  { name: 'Jawa Timur', population: 41.81, island: 'Jawa' },
  { name: 'Jawa Tengah', population: 37.89, island: 'Jawa' },
  { name: 'Sumatera Utara', population: 15.59, island: 'Sumatera' },
  { name: 'Banten', population: 12.44, island: 'Jawa' },
  { name: 'DKI Jakarta', population: 10.68, island: 'Jawa' },
  { name: 'Sulawesi Selatan', population: 9.28, island: 'Sulawesi' },
  { name: 'Lampung', population: 9.16, island: 'Sumatera' },
  { name: 'Sumatera Selatan', population: 8.84, island: 'Sumatera' },
  { name: 'Riau', population: 6.84, island: 'Sumatera' },
  { name: 'Kalimantan Barat', population: 5.8, island: 'Kalimantan' },
  { name: 'Sumatera Barat', population: 5.76, island: 'Sumatera' },
];

// Pertumbuhan ekonomi, persen y-on-y (BPS).
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 },
  { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Inflasi Desember y-on-y, persen (BPS).
export const INFLATION = [
  { year: 2015, value: 3.35 },
  { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Pangsa lapangan usaha terhadap PDB 2024, persen (BPS).
export const GDP_SECTORS = [
  { sector: 'Industri pengolahan', share: 18.98 },
  { sector: 'Perdagangan besar dan eceran', share: 13.02 },
  { sector: 'Pertanian, kehutanan, dan perikanan', share: 12.53 },
  { sector: 'Konstruksi', share: 9.93 },
  { sector: 'Pertambangan dan penggalian', share: 8.41 },
  { sector: 'Lapangan usaha lainnya', share: 37.13 },
];

// Tingkat kemiskinan September, persen (BPS).
export const POVERTY = [
  { year: 2015, value: 11.13 },
  { year: 2016, value: 10.7 },
  { year: 2017, value: 10.12 },
  { year: 2018, value: 9.66 },
  { year: 2019, value: 9.22 },
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

// Indeks Pembangunan Manusia (BPS).
export const HDI_SERIES = [
  { year: 2015, value: 69.55 },
  { year: 2016, value: 70.18 },
  { year: 2017, value: 70.81 },
  { year: 2018, value: 71.39 },
  { year: 2019, value: 71.92 },
  { year: 2020, value: 71.94 },
  { year: 2021, value: 72.29 },
  { year: 2022, value: 73.37 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

// Tingkat pengangguran terbuka Agustus, persen (BPS).
export const UNEMPLOYMENT = [
  { year: 2015, value: 6.18 },
  { year: 2016, value: 5.61 },
  { year: 2017, value: 5.5 },
  { year: 2018, value: 5.34 },
  { year: 2019, value: 5.28 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Pekerja menurut lapangan usaha utama, Agustus 2024, persen (BPS).
export const JOBS_BY_SECTOR = [
  { sector: 'Pertanian, kehutanan, dan perikanan', share: 28.09 },
  { sector: 'Perdagangan besar dan eceran', share: 19.09 },
  { sector: 'Industri pengolahan', share: 13.91 },
  { sector: 'Jasa dan lapangan usaha lainnya', share: 38.91 },
];

export const FACTS = {
  landArea: { label: 'Luas daratan', value: '1,92 juta km²', source: 'BPS' },
  provinces: { label: 'Provinsi', value: '38', source: 'Kemendagri, 2024' },
  districts: { label: 'Kabupaten / kota', value: '514', source: 'Kemendagri, 2024' },
  islands: { label: 'Pulau', value: '17.000+', source: 'BPS' },
  density: { label: 'Kepadatan penduduk', value: '148 jiwa/km²', source: 'BPS, 2024' },
  javaShare: { label: 'Penduduk tinggal di Jawa', value: '±56%', source: 'BPS, 2024' },
  lifeExpectancy: { label: 'Harapan hidup', value: '74,15 tahun', source: 'BPS, 2024' },
  schooling: { label: 'Rata-rata lama sekolah', value: '9,10 tahun', source: 'BPS, 2024' },
  expectedSchooling: { label: 'Harapan lama sekolah', value: '13,21 tahun', source: 'BPS, 2024' },
  literacy: { label: 'Melek huruf usia 15+', value: '96,7%', source: 'BPS, 2024' },
  stunting: { label: 'Balita stunting', value: '19,8%', source: 'SSGI Kemenkes, 2024' },
  infantMortality: { label: 'Kematian bayi', value: '16,9 per 1.000', source: 'BPS, 2024' },
  jkn: { label: 'Penduduk terdaftar JKN', value: '98,6%', source: 'BPJS Kesehatan, 2024' },
  labourForce: { label: 'Angkatan kerja', value: '152,11 juta', source: 'BPS, Agt 2024' },
  working: { label: 'Penduduk bekerja', value: '144,64 juta', source: 'BPS, Agt 2024' },
  informal: { label: 'Pekerja informal', value: '59,17%', source: 'BPS, Agt 2024' },
  exports: { label: 'Ekspor', value: 'US$ 264,70 miliar', source: 'BPS, 2024' },
  imports: { label: 'Impor', value: 'US$ 233,66 miliar', source: 'BPS, 2024' },
  tradeSurplus: { label: 'Surplus neraca dagang', value: 'US$ 31,04 miliar', source: 'BPS, 2024' },
  gini: { label: 'Rasio gini', value: '0,381', source: 'BPS, Sep 2024' },
  extremePoverty: { label: 'Kemiskinan ekstrem', value: '0,83%', source: 'BPS, Mar 2024' },
  minWageJakarta: { label: 'UMP DKI Jakarta', value: 'Rp 5.396.761', source: 'Pemprov DKI, 2025' },
  internet: { label: 'Pengguna internet', value: '79,5%', source: 'APJII, 2024' },
};

// Rilis resmi terbaru yang dikutip situs ini.
export const RELEASES = [
  { date: '5 Feb 2025', title: 'PDB 2024: ekonomi tumbuh 5,03%, PDB Rp 22.139 triliun', source: 'BPS' },
  { date: '15 Jan 2025', title: 'Kemiskinan September 2024 turun ke 8,57%', source: 'BPS' },
  { date: '2 Des 2024', title: 'IPM 2024 naik ke 75,02', source: 'BPS' },
  { date: '5 Nov 2024', title: 'Pengangguran Agustus 2024 turun ke 4,91%', source: 'BPS' },
  { date: '2 Des 2024', title: 'Inflasi November 2024: 1,55% y-on-y', source: 'BPS' },
];

export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', note: 'Sensus Penduduk, Survei Sosial Ekonomi Nasional, Survei Angkatan Kerja Nasional, dan rilis PDB, inflasi, kemiskinan, IPM.' },
  { name: 'Kementerian Kesehatan — SSGI 2024', note: 'Survei Status Gizi Indonesia: prevalensi stunting balita.' },
  { name: 'BPJS Kesehatan, 2024', note: 'Cakupan kepesertaan Jaminan Kesehatan Nasional.' },
  { name: 'APJII, 2024', note: 'Survei Penetrasi Internet Indonesia.' },
  { name: 'Pemerintah Provinsi DKI Jakarta, 2025', note: 'Upah Minimum Provinsi 2025.' },
  { name: 'Kementerian Dalam Negeri, 2024', note: 'Jumlah provinsi dan kabupaten/kota.' },
];

export function formatId(n, decimals = 2) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
