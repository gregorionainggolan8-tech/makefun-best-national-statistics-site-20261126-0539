// NusaStat — router hash dan kontrol interaktif.
// Rute: #/ #/penduduk #/ekonomi #/pendidikan #/kesehatan #/kerja #/daerah #/tentang.
// Kontrol yang diaktifkan setelah setiap render: tab, pengurutan tabel,
// pencarian provinsi, dan unduh CSV (dibuat lokal lewat Blob, tanpa jaringan).
import { ROUTES } from './pages.js';
import {
  GDP_GROWTH,
  HDI_SERIES,
  INFLATION,
  POPULATION_SERIES,
  POVERTY,
  PROVINCES,
  UNEMPLOYMENT,
  formatId,
} from './data.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.main-nav a')];

const CSV_SETS = {
  penduduk: {
    filename: 'nusastat-penduduk-2015-2024.csv',
    header: ['tahun', 'penduduk_juta_jiwa'],
    rows: POPULATION_SERIES.map((p) => [p.year, p.value]),
  },
  'ekonomi-tumbuh': {
    filename: 'nusastat-pertumbuhan-ekonomi-2015-2024.csv',
    header: ['tahun', 'pertumbuhan_persen'],
    rows: GDP_GROWTH.map((p) => [p.year, p.value]),
  },
  'ekonomi-inflasi': {
    filename: 'nusastat-inflasi-2015-2024.csv',
    header: ['tahun', 'inflasi_persen'],
    rows: INFLATION.map((p) => [p.year, p.value]),
  },
  ipm: {
    filename: 'nusastat-ipm-2015-2024.csv',
    header: ['tahun', 'ipm'],
    rows: HDI_SERIES.map((p) => [p.year, p.value]),
  },
  tpt: {
    filename: 'nusastat-pengangguran-2015-2024.csv',
    header: ['tahun', 'tpt_persen'],
    rows: UNEMPLOYMENT.map((p) => [p.year, p.value]),
  },
  provinsi: {
    filename: 'nusastat-provinsi-terbanyak-2024.csv',
    header: ['peringkat', 'provinsi', 'pulau', 'penduduk_juta_jiwa'],
    rows: PROVINCES.map((p, i) => [i + 1, p.name, p.island, p.population]),
  },
};

function downloadCsv(key) {
  const set = CSV_SETS[key];
  if (!set) return;
  const lines = [set.header.join(','), ...set.rows.map((r) => r.join(','))];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = set.filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function wireTabs() {
  const tabs = [...document.querySelectorAll('.tab')];
  if (tabs.length === 0) return;
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.querySelectorAll('.tab-panel').forEach((p) => {
        p.hidden = p.id !== `panel-${tab.dataset.tab}`;
      });
    });
  });
}

function wireCsvButtons() {
  document.querySelectorAll('[data-csv]').forEach((btn) => {
    btn.addEventListener('click', () => downloadCsv(btn.dataset.csv));
  });
}

function wireProvinceTable() {
  const table = document.getElementById('prov-table');
  if (!table) return;
  const tbody = table.querySelector('tbody');
  const search = document.getElementById('prov-search');
  const empty = document.getElementById('prov-empty');
  let sortKey = 'rank';
  let sortDir = 1;

  function renderRows(list) {
    tbody.innerHTML = list
      .map(
        (p, i) =>
          `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.island}</td><td data-num="${p.population}">${formatId(p.population, 2)}</td></tr>`,
      )
      .join('');
    empty.hidden = list.length > 0;
  }

  function apply() {
    const q = (search.value || '').trim().toLowerCase();
    let list = PROVINCES.filter((p) => p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
    const key = sortKey;
    list = [...list].sort((a, b) => {
      if (key === 'name') return sortDir * a.name.localeCompare(b.name, 'id');
      if (key === 'island') return sortDir * a.island.localeCompare(b.island, 'id');
      if (key === 'pop') return sortDir * (a.population - b.population);
      return sortDir * (PROVINCES.indexOf(a) - PROVINCES.indexOf(b));
    });
    renderRows(list);
  }

  table.querySelectorAll('.sort').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      if (sortKey === key) {
        sortDir = -sortDir;
      } else {
        sortKey = key;
        sortDir = 1;
      }
      btn.dataset.dir = String(sortDir);
      table.querySelectorAll('.sort').forEach((b) => b.classList.remove('sorted'));
      btn.classList.add('sorted');
      btn.textContent = btn.textContent.replace(/ [▲▼]$/, '') + (sortDir === 1 ? ' ▲' : ' ▼');
      apply();
    });
  });
  search.addEventListener('input', apply);
}

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  return ROUTES[path] ? path : '/';
}

function render() {
  const path = currentRoute();
  const route = ROUTES[path];
  document.title = route.title;
  app.innerHTML = route.render();
  navLinks.forEach((a) => {
    const p = a.getAttribute('href').slice(1) || '/';
    a.classList.toggle('active', p === path);
    if (p === path) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  wireTabs();
  wireCsvButtons();
  wireProvinceTable();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
