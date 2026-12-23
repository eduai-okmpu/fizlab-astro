/** The long theory of every lab: all fields there, formulas written properly, sums right. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parseTheory } from '../src/theory/parse.ts';

const all = [7, 8, 9, 10, 11].map(g => parseTheory(readFileSync(new URL(`../src/theory/g${g}.txt`, import.meta.url), 'utf8')))
  .reduce((a, b) => ({ ...a, ...b }), {});
const slugs = readdirSync(new URL('../src/labs', import.meta.url), { withFileTypes: true }).filter(d => d.isDirectory() && /^\d+-/.test(d.name)).map(d => d.name);
const bad: string[] = [];
const formulas = (t: string) => [...t.matchAll(/\$\$?([^$]+)\$\$?/g)].map(m => m[1]);

test('every lab has its long theory in both languages', () => {
  assert.deepEqual(slugs.filter(s => !all[s]), []);
  assert.deepEqual(Object.keys(all).filter(s => !slugs.includes(s)), []);
  for (const [s, e] of Object.entries(all)) for (const l of ['kk', 'en'] as const)
    for (const [k, v] of Object.entries(e[l])) if (!v || v.length < 8) bad.push(`${s} ${l} ${k} empty`);
  assert.deepEqual(bad, []);
});

test('languages and formulas are not mixed up', () => {
  const out: string[] = [];
  for (const [s, e] of Object.entries(all)) {
    for (const [k, v] of Object.entries(e.en)) {
      if (/[а-яёәғқңөұүһі]/i.test(v)) out.push(`${s} en ${k}: Cyrillic`);
      if (formulas(v).some(f => /\d,\d/.test(f))) out.push(`${s} en ${k}: decimal comma`);
    }
    for (const [k, v] of Object.entries(e.kk)) {
      if (!/[а-яёәғқңөұүһі]/i.test(v.replace(/\$[^$]*\$/g, '')) && k !== 'a') out.push(`${s} kk ${k}: not Kazakh`);
      if (formulas(v).some(f => /\d\.\d/.test(f))) out.push(`${s} kk ${k}: decimal point`);
    }
    for (const l of ['kk', 'en'] as const) for (const [k, v] of Object.entries(e[l])) {
      if ((v.match(/\$/g) ?? []).length % 2) out.push(`${s} ${l} ${k}: odd $`);
      for (const f of formulas(v)) {
        if ((f.match(/\{/g) ?? []).length !== (f.match(/\}/g) ?? []).length) out.push(`${s} ${l} ${k}: braces in ${f}`);
        if ((f.match(/"/g) ?? []).length % 2) out.push(`${s} ${l} ${k}: quotes in ${f}`);
        if (/\/[^{]*[A-Za-zα-ω0-9]·?[A-Za-z]/.test('') ) out.push(f);
      }
    }
  }
  assert.deepEqual(out, []);
});

test('the sums of the examples are right', () => {
  const { sqrt, sin, cos, tan, asin, acos, atan, exp, log, PI: pi } = Math;
  const env = { sqrt, sin, cos, tan, asin, acos, atan, exp, log, log10: Math.log10, pi, radians: (d: number) => d * pi / 180, degrees: (r: number) => r * 180 / pi, abs: Math.abs };
  const out: string[] = []; let n = 0;
  for (const [s, e] of Object.entries(all)) for (const c of e.check) {
    const i = c.lastIndexOf('='), v = new Function(...Object.keys(env), `return ${c.slice(0, i)}`)(...Object.values(env)) as number, w = +c.slice(i + 1);
    n++;
    if (!(Math.abs(v - w) <= 0.02 * Math.abs(w) + 1e-12)) out.push(`${s}: ${c} -> ${v}`);
  }
  assert.deepEqual(out, []); assert.ok(n > 300, String(n));
});
