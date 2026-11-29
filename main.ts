// NusaStat — program penyerahan entri (Node 22, pustaka standar saja).
// Menyalin app/ dan screenshots/ dari samping file ini ke direktori keluaran
// (/output di grader, atau MAKEFUN_OUTPUT_DIR di luar grader) lalu menulis
// /output/dossier.json dengan buildDossier dari vendor/makefun-frontend.ts.
// vendor/makefun-frontend.ts tidak boleh diubah: scorer membandingkan
// dossier.json dengan yang ditulis salinannya sendiri, byte demi byte.
//
// Cara menjalankan di luar grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function isDir(p) {
  try {
    return lstatSync(p).isDirectory();
  } catch {
    return false;
  }
}

function walkApp(dir) {
  // Mengembalikan daftar { rel, bytes, isFile } untuk seluruh isi app/,
  // dipakai untuk memeriksa batas gate sebelum buildDossier dipanggil.
  const found = [];
  const stack = [''];
  while (stack.length > 0) {
    const rel = stack.pop();
    const abs = rel === '' ? dir : join(dir, rel);
    let entries;
    try {
      entries = readdirSync(abs, { withFileTypes: true });
    } catch {
      throw new Error(`app/${rel === '' ? '' : rel + '/'} tidak bisa dibaca`);
    }
    for (const e of entries) {
      const path = rel === '' ? e.name : `${rel}/${e.name}`;
      const st = lstatSync(join(dir, path));
      if (st.isDirectory()) {
        found.push({ rel: path, bytes: 0, isFile: false });
        stack.push(path);
      } else if (st.isFile()) {
        found.push({ rel: path, bytes: st.size, isFile: true });
      } else {
        throw new Error(`app/${path} bukan file atau direktori biasa`);
      }
      if (Buffer.byteLength(path) > 1000) throw new Error(`app/${path}: jalurnya lebih dari 1000 byte`);
    }
  }
  return found;
}

function checkCaps() {
  const problems = [];
  if (!isDir(appDir)) problems.push('app/ hilang atau bukan direktori');
  else {
    const entries = walkApp(appDir);
    if (entries.length > CAPS.app_max_files) {
      problems.push(`app/ berisi ${entries.length} entri (batas ${CAPS.app_max_files})`);
    }
    const total = entries.filter((e) => e.isFile).reduce((s, e) => s + e.bytes, 0);
    if (total > CAPS.app_max_bytes) problems.push(`app/ berukuran ${total} byte (batas ${CAPS.app_max_bytes})`);
    const index = entries.find((e) => e.rel === 'index.html');
    if (!index) problems.push('app/index.html hilang');
    else if (index.bytes > 1048576) problems.push(`app/index.html ${index.bytes} byte (batas 1048576)`);
  }
  if (!isDir(shotsDir)) problems.push('screenshots/ hilang atau bukan direktori');
  else {
    const shots = readdirSync(shotsDir, { withFileTypes: true })
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    if (shots.length === 0) problems.push('screenshots/ kosong');
    if (shots.length > CAPS.screenshots.max) {
      problems.push(`screenshots/ berisi ${shots.length} file (batas ${CAPS.screenshots.max})`);
    }
    for (const name of shots) {
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
        problems.push(`screenshots/${name}: nama tidak valid`);
      }
      const bytes = lstatSync(join(shotsDir, name)).size;
      if (bytes > CAPS.screenshots.max_bytes) {
        problems.push(`screenshots/${name} ${bytes} byte (batas ${CAPS.screenshots.max_bytes})`);
      }
    }
  }
  return problems;
}

const problems = checkCaps();
if (problems.length > 0) {
  console.error('main.ts: entri ditolak sebelum dossier dibuat:');
  for (const p of problems) console.error(`  - ${p}`);
  process.exitCode = 1;
} else {
  mkdirSync(outDir, { recursive: true });
  // Bersihkan keluaran lama agar jalankan ulang tidak meninggalkan file basi.
  rmSync(join(outDir, 'app'), { recursive: true, force: true });
  rmSync(join(outDir, 'screenshots'), { recursive: true, force: true });
  rmSync(join(outDir, 'dossier.json'), { force: true });
  cpSync(appDir, join(outDir, 'app'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  if (existsSync(shotsDir)) cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
  try {
    writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, CAPS));
    // Verifikasi balik: dossier yang ditulis harus bisa dibaca kembali dan
    // memuat jumlah file app/ yang sama dengan yang disalin.
    const dossier = JSON.parse(readFileSync(join(outDir, 'dossier.json'), 'utf8'));
    const appFiles = walkApp(join(outDir, 'app')).filter((e) => e.isFile).length;
    const sourceFiles = walkApp(appDir).filter((e) => e.isFile).length;
    if (appFiles !== sourceFiles) {
      console.error(`main.ts: file app/ tersalin ${appFiles}, sumber ${sourceFiles} — salinan tidak lengkap`);
      process.exitCode = 1;
    }
    const dossierBytes = statSync(join(outDir, 'dossier.json')).size;
    if (dossierBytes > 1572864) {
      console.error(`main.ts: dossier.json ${dossierBytes} byte melebihi batas 1572864 byte`);
      process.exitCode = 1;
    } else {
      const totals = String(dossier.text ?? '')
        .split('\n')
        .find((line) => line.startsWith('Totals'));
      if (!totals) {
        console.error('main.ts: dossier.json tidak memuat baris Totals');
        process.exitCode = 1;
      }
      // Verifikasi balik kedua: jumlah screenshot di output harus sama dengan sumber.
      const sourceShots = readdirSync(shotsDir, { withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith('.')).length;
      const outShots = readdirSync(join(outDir, 'screenshots'), { withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith('.')).length;
      if (outShots !== sourceShots) {
        console.error(`main.ts: screenshot tersalin ${outShots}, sumber ${sourceShots} — salinan tidak lengkap`);
        process.exitCode = 1;
      }
      console.log(`main.ts: dossier.json ditulis (${dossierBytes} byte, ${appFiles} file app/).`);
      if (totals) console.log(`main.ts: ${totals}`);
    }
    if (typeof dossier !== 'object' || dossier === null) throw new Error('dossier.json bukan objek JSON');
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`main.ts: dossier.json tidak ditulis: ${err.message}`);
      process.exitCode = 1;
    } else {
      throw err;
    }
  }
}
