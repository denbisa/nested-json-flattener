import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir).find(f => f.endsWith('.in'));
const data = JSON.parse(readFileSync(inDir + '/' + name, 'utf8'));
const colIndex = Object.create(null);
const colNames = [];
const rows = [];
let cells;
function walk(obj, pre) {
  for (const k in obj) {
    const v = obj[k];
    const key = pre ? pre + '.' + k : k;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) { walk(v, key); continue; }
    let idx = colIndex[key];
    if (idx === undefined) { idx = colNames.length; colIndex[key] = idx; colNames.push(key); }
    let s;
    if (v === null) s = '';
    else if (typeof v === 'string') s = v;
    else if (Array.isArray(v)) s = JSON.stringify(v);
    else s = String(v);
    if (s.includes(',') || s.includes('"') || s.includes('\n') || s.includes('\r'))
      s = '"' + (s.includes('"') ? s.replaceAll('"', '""') : s) + '"';
    cells.push(idx, s);
  }
}
for (let r = 0; r < data.length; r++) { cells = []; walk(data[r], ''); rows.push(cells); }
const cols = colNames.slice().sort();
const remap = new Int32Array(cols.length);
for (let i = 0; i < cols.length; i++) remap[colIndex[cols[i]]] = i;
const n = cols.length;
function esc(s) {
  return (s.includes(',') || s.includes('"') || s.includes('\n') || s.includes('\r'))
    ? '"' + (s.includes('"') ? s.replaceAll('"', '""') : s) + '"' : s;
}
const parts = [cols.map(esc).join(','), '\n'];
for (let r = 0; r < rows.length; r++) {
  const c2 = rows[r];
  const m = c2.length / 2;
  const packed = new Array(m);
  for (let i = 0; i < m; i++) packed[i] = remap[c2[i * 2]] * 1048576 + i;
  packed.sort((a, b) => a - b);
  let line = '';
  let prev = -1;
  for (let i = 0; i < m; i++) {
    const p = packed[i];
    const c = Math.floor(p / 1048576);
    if (c > prev + 1) line += ','.repeat(c - prev - 1);
    if (i > 0) line += ',';
    line += c2[(p % 1048576) * 2 + 1];
    prev = c;
  }
  if (m === 0) { if (n > 1) line += ','.repeat(n - 1); }
  else if (prev < n - 1) line += ','.repeat(n - 1 - prev);
  parts.push(line, '\n');
}
writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', parts.join(''));
