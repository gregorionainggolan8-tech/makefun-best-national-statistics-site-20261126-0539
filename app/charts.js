// NusaStat — pembuat grafik SVG murni (tanpa library, tanpa jaringan).
// Semua grafik digambar dari data di data.js dan diskalakan lewat viewBox
// sehingga rapi di layar desktop maupun ponsel.

const INK = '#12333f';
const GRID = '#dfe6e3';
const TEAL = '#0f766e';
const AMBER = '#d98a1f';
const RED = '#b3402e';
const BLUE = '#2f6f9f';

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const out = [];
  for (let v = start; v <= max + s * 0.001; v += s) out.push(v);
  return out;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Grafik garis dengan label sumbu dan nilai di beberapa titik.
export function lineChart(points, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const color = opts.color || TEAL;
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const pad = (max - min) * 0.12 || 1;
  min -= pad;
  max += pad;
  const ticks = niceTicks(min, max);
  min = Math.min(min, ticks[0]);
  max = Math.max(max, ticks[ticks.length - 1]);
  const x = (i) => padL + (i * (w - padL - padR)) / (points.length - 1);
  const y = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${y(min).toFixed(1)} L${x(0).toFixed(1)},${y(min).toFixed(1)} Z`;
  const grid = ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>` +
        `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#5a6b70">${t.toLocaleString('id-ID')}</text>`,
    )
    .join('');
  const labels = points
    .map(
      (p, i) =>
        `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5a6b70">${p.year}</text>`,
    )
    .join('');
  const dots = points
    .map((p, i) => {
      const show = i === 0 || i === points.length - 1 || i % 3 === 0;
      return (
        `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.4" fill="#fff" stroke="${color}" stroke-width="2"/>` +
        (show
          ? `<text x="${x(i)}" y="${y(p.value) - 10}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">${p.value.toLocaleString('id-ID')}</text>`
          : '')
      );
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Grafik garis')}" class="chart">${grid}<path d="${area}" fill="${color}" opacity="0.08"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}</svg>`;
}

// Grafik batang vertikal; batang negatif (mis. resesi 2020) digambar ke bawah.
export function barChart(points, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 52;
  const padR = 14;
  const padT = 22;
  const padB = 34;
  const color = opts.color || TEAL;
  const negColor = opts.negativeColor || RED;
  const values = points.map((p) => p.value);
  let min = Math.min(0, ...values);
  let max = Math.max(...values);
  const pad = (max - min) * 0.1 || 1;
  min -= pad;
  max += pad;
  const ticks = niceTicks(min, max);
  min = Math.min(min, ticks[0]);
  max = Math.max(max, ticks[ticks.length - 1]);
  const slot = (w - padL - padR) / points.length;
  const bw = Math.min(44, slot * 0.62);
  const x = (i) => padL + i * slot + (slot - bw) / 2;
  const y = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const zeroY = y(0);
  const grid = ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>` +
        `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#5a6b70">${t.toLocaleString('id-ID')}</text>`,
    )
    .join('');
  const bars = points
    .map((p, i) => {
      const v = p.value;
      const top = Math.min(y(v), zeroY);
      const height = Math.abs(y(v) - zeroY);
      const fill = v < 0 ? negColor : color;
      return (
        `<rect x="${x(i).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(height, 1.5).toFixed(1)}" rx="3" fill="${fill}"/>` +
        `<text x="${(x(i) + bw / 2).toFixed(1)}" y="${(v < 0 ? y(v) + 16 : top - 6).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">${v.toLocaleString('id-ID')}</text>` +
        `<text x="${(x(i) + bw / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5a6b70">${p.year}</text>`
      );
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Grafik batang')}" class="chart">${grid}<line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="#9fb3b5" stroke-width="1"/>${bars}</svg>`;
}

// Grafik batang horizontal dengan label nilai.
export function hbarChart(items, opts = {}) {
  const rowH = opts.rowHeight || 44;
  const w = opts.width || 720;
  const labelW = opts.labelWidth || 210;
  const padR = 56;
  const h = items.length * rowH + 14;
  const max = Math.max(...items.map((i) => i.value));
  const colors = opts.colors || [TEAL, '#178a7d', '#1f9d8b', '#35ab98', '#57bda9', '#7ecdbd', AMBER, '#e2a54a', BLUE, '#5b8fb8', '#8fb3cc', '#b7cdd9'];
  const rows = items
    .map((item, i) => {
      const bw = ((item.value / max) * (w - labelW - padR)).toFixed(1);
      const cy = 14 + i * rowH + rowH / 2;
      return (
        `<text x="0" y="${cy + 4}" font-size="13" fill="${INK}">${esc(item.label)}</text>` +
        `<rect x="${labelW}" y="${cy - 11}" width="${bw}" height="22" rx="4" fill="${colors[i % colors.length]}"/>` +
        `<text x="${labelW + Number(bw) + 8}" y="${cy + 4}" font-size="12.5" font-weight="700" fill="${INK}">${item.value.toLocaleString('id-ID')}${opts.suffix || ''}</text>`
      );
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Grafik batang horizontal')}" class="chart">${rows}</svg>`;
}

// Donat untuk komposisi persen; legenda digambar sebagai HTML di sampingnya.
export function donutChart(items, opts = {}) {
  const size = opts.size || 220;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const cx = size / 2;
  const cy = size / 2;
  const colors = opts.colors || [TEAL, AMBER, BLUE];
  const total = items.reduce((s, i) => s + i.value, 0);
  let angle = -Math.PI / 2;
  const slices = items
    .map((item, i) => {
      const a0 = angle;
      const frac = item.value / total;
      angle += frac * Math.PI * 2;
      const a1 = angle;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const ix0 = cx + inner * Math.cos(a1);
      const iy0 = cy + inner * Math.sin(a1);
      const ix1 = cx + inner * Math.cos(a0);
      const iy1 = cy + inner * Math.sin(a0);
      return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${ix0.toFixed(1)},${iy0.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${ix1.toFixed(1)},${iy1.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
    })
    .join('');
  const mid = items[1];
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(opts.label || 'Diagram donat')}" class="donut">${slices}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="24" font-weight="800" fill="${INK}">${mid.value.toLocaleString('id-ID')}%</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11.5" fill="#5a6b70">${esc(mid.label)}</text></svg>`;
}
