// Grade 9, module 9.3A: conservation laws.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as col from '../src/labs/9-3a-1/physics.ts';
import * as wk from '../src/labs/9-3a-2/physics.ts';
import * as mom from '../src/labs/9-3a-3/physics.ts';
import * as jet from '../src/labs/9-3a-4/physics.ts';
import * as en from '../src/labs/9-3a-5/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('9.3A-1 collisions: momentum is kept, energy only in an elastic one', () => {
  const [u1, u2] = col.elastic(0.2, 0.5, 0.2, 0);
  near(u1, 0); near(u2, 0.5);
  near(col.inelastic(0.3, 0.4, 0.1, 0), 0.3);
  for (const k of ['elastic', 'inelastic'] as col.Kind[]) {
    const [a, b] = col.after(k, 0.5, 0.6, 0.3, -0.2);
    near(0.5 * a + 0.3 * b, 0.5 * 0.6 + 0.3 * -0.2, 1e-12);
  }
  near(col.energyLoss('elastic', 0.5, 0.6, 0.3, -0.2), 0, 1e-12);
  near(col.energyLoss('inelastic', 0.2, 1, 0.2, 0), 0.05, 1e-12);
  const p = col.problem(() => 0.99);
  assert.ok(p.v1 > p.v2);
});

test('9.3A-2 work of a force equals the gain in kinetic energy', () => {
  const v = wk.speedAfter(0.5, 0.8, 0.5);
  near(v, Math.sqrt(1.6));
  near(wk.kinetic(0.5, v), wk.work(0.5, 0.8), 1e-12);
  near(wk.speedFromGate(0.02, wk.gateTime(0.02, 1.25)), 1.25, 1e-12);
  near(wk.pullTime(1, 0.5, 0.5), 0.7071067811865476, 1e-12);
});

test('9.3A-3 total momentum before equals total momentum after', () => {
  for (const k of ['elastic', 'inelastic'] as mom.Kind[]) {
    const [a, b] = mom.after(k, 0.2, 0.5, 0.6, -0.1);
    near(mom.total(0.2, a, 0.6, b), mom.total(0.2, 0.5, 0.6, -0.1), 1e-12);
  }
  const [a, b] = mom.after('explosion', 0.2, 0, 0.4, 0, 0.05);
  near(mom.total(0.2, a, 0.4, b), 0, 1e-12);
  near(mom.kinetic(0.2, a, 0.4, b), 0.05, 1e-12);
  assert.ok(a < 0 && b > 0);
});

test('9.3A-4 jet propulsion: portions tend to Tsiolkovsky', () => {
  near(jet.burst(2000, 1000, 3000), 1500);
  near(jet.portions(2000, 1000, 3000, 1), 1500, 1e-9);
  near(jet.tsiolkovsky(2000, 1000, 3000), 3000 * Math.log(2));
  assert.ok(jet.portions(2000, 1000, 3000, 2) > jet.portions(2000, 1000, 3000, 1));
  near(jet.portions(2000, 1000, 3000, 10000), jet.tsiolkovsky(2000, 1000, 3000), 0.2);
  near(jet.recoil(100, 1, 200), 2);
});

test('9.3A-5 mechanical energy is kept without friction and lost with it', () => {
  near(en.height(en.L), en.HB);
  near(en.startX(1.25), 2.5);
  near(en.speedAt(5, 0), Math.sqrt(98));
  const m = 50, s = { x: en.startX(4), vs: 0 };
  const E0 = en.mechanical(m, s.x, s.vs);
  let minE = E0, maxE = E0;
  for (let i = 0; i < 600; i++) { en.step(s, 0.01, 0); const E = en.mechanical(m, s.x, s.vs); minE = Math.min(minE, E); maxE = Math.max(maxE, E); }
  assert.ok((maxE - minE) / E0 < 0.01, `energy drift ${(maxE - minE) / E0}`);
  const f = { x: en.startX(4), vs: 0 };
  for (let i = 0; i < 600; i++) en.step(f, 0.01, 0.1);
  assert.ok(en.mechanical(m, f.x, f.vs) < 0.8 * E0);
});
