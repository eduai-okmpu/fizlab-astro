// One-off migration: legacy/data.js (one big array) -> src/content/labs/*.md (one file per lab).
// Run: npm run migrate   (overwrites the generated files; hand edits in the body are lost)
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('../legacy/data.js', import.meta.url), 'utf8');
const ctx = {};
vm.runInNewContext(src + '\n;globalThis.__D = D;', ctx);
const D = ctx.__D;

const TYPE = { L: 'lab', P: 'practical', V: 'virtual', R: 'research' };
const out = new URL('../src/content/labs/', import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const q = (s) => JSON.stringify(String(s)); // YAML accepts JSON strings
let order = 0, count = 0;
const seen = new Set();
D.forEach(([grade, code, moduleKk, moduleEn, list], moduleIndex) => {
  list.forEach((x, i) => {
    const [t, titleKk, titleEn, sim, extra = {}] = x;
    const id = `${code}-${i + 1}`;
    const slug = id.toLowerCase().replace(/\./g, '-');
    if (seen.has(slug)) throw new Error('duplicate slug ' + slug);
    seen.add(slug);
    if (!TYPE[t]) throw new Error('unknown type ' + t + ' in ' + id);
    const fm = [
      '---',
      `id: ${q(id)}`,
      `grade: ${grade}`,
      `module: ${q(code)}`,
      `moduleOrder: ${moduleIndex + 1}`,
      `moduleKk: ${q(moduleKk)}`,
      `moduleEn: ${q(moduleEn)}`,
      `position: ${i + 1}`,
      `order: ${++order}`,
      `type: ${TYPE[t]}`,
      `titleKk: ${q(titleKk)}`,
      `titleEn: ${q(titleEn)}`,
      sim ? `simulation: ${q(sim)}` : null,
      extra.n ? `officialNo: ${extra.n}` : null,
      `status: ${extra.r ? 'prototype' : 'planned'}`,
      extra.u ? `prototypeUrl: ${q(extra.u)}` : null,
      '---',
      '',
      '<!-- Жұмыстың мақсаты, құрал-жабдықтар, барысы осында жазылады. / Aim, equipment and steps go here. -->',
      '',
    ].filter((l) => l !== null);
    writeFileSync(new URL(slug + '.md', out), fm.join('\n'));
    count++;
  });
});
console.log(`modules: ${D.length}, labs written: ${count}`);
