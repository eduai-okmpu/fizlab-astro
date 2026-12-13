// Turns dist/ into a copy that works from plain files with relative links
// (for a file-based preview host). Not needed for Cloudflare or GitHub Pages.
// Usage: node scripts/make-relative-preview.mjs <outDir>
import { cpSync, readdirSync, readFileSync, writeFileSync, rmSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const src = new URL('../dist', import.meta.url).pathname;
const out = process.argv[2];
if (!out) throw new Error('give an output folder');
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const fix = (path, prefix) => {
  // "/kk/lab/x/#h" -> "../../kk/lab/x/index.html#h"
  const m = path.match(/^\/([^#?]*)([#?].*)?$/);
  if (!m) return path;
  let p = m[1];
  if (p === '' || p.endsWith('/')) p += 'index.html';
  return prefix + p + (m[2] || '');
};
let n = 0;
for (const f of walk(out).filter((f) => f.endsWith('.html'))) {
  const depth = relative(out, f).split(sep).length - 1;
  const prefix = depth ? '../'.repeat(depth) : './';
  let s = readFileSync(f, 'utf8');
  s = s.replace(/(href|src)="(\/[^"]*)"/g, (_, a, p) => `${a}="${fix(p, prefix)}"`);
  s = s.replace(/content="0; url=(\/[^"]*)"/, (_, p) => `content="0; url=${fix(p, prefix)}"`);
  s = s.replace(/(const (?:kk|en) = )"(\/[^"]*)"/g, (_, a, p) => `${a}"${fix(p, prefix)}"`);
  s = s.replace('"base":"/","suffix":""', `"base":"${prefix}","suffix":"index.html"`);
  writeFileSync(f, s);
  n++;
}
console.log('rewrote', n, 'html files');
