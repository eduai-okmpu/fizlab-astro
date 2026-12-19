// Grade 11, modules 11.3B–11.3C: a particle in a well and nuclear physics.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/labs/_lib/R-nuclear11.ts';
import * as pw from '../src/labs/11-3b-6/physics.ts';
import * as dc from '../src/labs/11-3c-1/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r: number) => assert.ok(Math.abs(a - b) <= r * Math.abs(b), `${a} ≉ ${b} (±${r * 100}%)`);

test('R helpers: binding energies, Q values and energy per kilogram', () => {
  near(R.perNucleon(26, 56, R.MASS.Fe56), 8.790, 2e-3);
  near(R.perNucleon(2, 4, R.MASS.He4), 7.074, 2e-3);
  near(R.bindingMeV(1, 2, R.MASS.H2), 2.2246, 1e-3);
  near(R.qValue([R.MASS.H2, R.MASS.H3], [R.MASS.He4, R.MASS.n]), 17.59, 0.01);
  rel(R.perKg(200, 236), 8.18e13, 0.005);
  const a = R.rng(7), b = R.rng(7);
  assert.equal(a(), b());
  let s = 0; const r = R.rng(3); for (let i = 0; i < 2000; i++) s += R.poisson(4, r);
  near(s / 2000, 4, 0.2);
});

test('11.3B-6 axis covers the next level for every width and quantum number', () => {
  for (const L of [0.4, 1, 2]) for (let n = 1; n <= 5; n++) {
    const g = pw.axis(pw.energy(n + 1, L));
    assert.ok(g.max >= pw.energy(n + 1, L) && g.max < 3 * pw.energy(n + 1, L));
    near(g.minor * 50, g.max, 1e-9 * g.max);
  }
});

test('11.3C-1 decay law: half-life, λ, random steps and the ln N fit', () => {
  near(dc.lambda(55.6), Math.LN2 / 55.6, 1e-15);
  near(dc.remaining(400, 55.6, 55.6), 200, 1e-9);
  near(dc.remaining(400, 3 * 153.1, 153.1), 50, 1e-9);
  near(dc.meanLife(10) * dc.lambda(10), 1, 1e-12);
  near(dc.activity(1000, 1499), 0.4624, 1e-4);
  near(dc.decayProb(55.6, 55.6), 0.5, 1e-12);
  const r = R.rng(11);
  let n = 100000; n -= dc.step(n, 0.5, r);
  near(n, 50000, 600);
  const pts = [0, 20, 40, 80, 120].map((t) => [t, dc.remaining(400, t, 55.6)] as [number, number]);
  const f = dc.fromLog(pts)!;
  near(f.T, 55.6, 1e-6); near(f.N0, 400, 1e-6);
  assert.equal(dc.fromLog([[0, 400], [0, 300]]), null);
  assert.equal(dc.fromLog([[0, 0], [5, 0]]), null);
});
import * as be from '../src/labs/11-3c-2/physics.ts';

test('11.3C-2 binding energy: mass defects, the curve and its peak', () => {
  near(be.massDefect(2, 4, 4.00260325), 0.03037665, 1e-8);
  near(be.bindingMeV(2, 4, 4.00260325), 28.296, 2e-3);
  const eps = be.NUCLIDES.map((x) => be.perNucleon(x.Z, x.A, x.M));
  near(eps[be.NUCLIDES.findIndex((x) => x.A === 238)], 7.570, 2e-3);
  near(eps[be.NUCLIDES.findIndex((x) => x.A === 2)], 1.112, 1e-3);
  const top = be.NUCLIDES[eps.indexOf(Math.max(...eps))];
  assert.equal(top.el, 'Ni'); // ⁶²Ni is the most tightly bound, just ahead of ⁵⁶Fe
  for (const x of be.NUCLIDES) if (x.A >= 12) near(be.weizsacker(x.Z, x.A) / x.A, be.perNucleon(x.Z, x.A, x.M), 0.35);
  near(be.curve(60), 8.7, 0.15); near(be.curve(238), 7.6, 0.15);
  assert.equal(be.sup(235), '²³⁵');
  near(be.released(235, 7.6, 8.5), 211.5, 1e-9);
});
import * as gd from '../src/labs/11-3c-3/physics.ts';

test('11.3C-3 detectors: Geiger plateau and cloud-chamber tracks', () => {
  assert.equal(gd.geigerRate(350, 40), 0);
  near(gd.geigerRate(390, 40), 20, 1e-9);
  near(gd.geigerRate(520, 40), 40.8, 1e-9);
  near(gd.plateauSlope(gd.geigerRate(420, 40), 420, gd.geigerRate(600, 40), 600), 2, 1e-9);
  assert.ok(gd.geigerRate(680, 40) > 3 * gd.geigerRate(600, 40));
  near(gd.workingVoltage(), 510, 1e-12);
  const [a, p, e] = gd.PARTICLES;
  near(gd.pc(0.511, 1), 1.42197, 1e-4);
  near(gd.radius(0.511, 1, -1, 0.05), 0.0948, 1e-4); // a 1 MeV electron: about 9.5 cm
  assert.ok(gd.radius(a.m, 5, a.q, 0.05) > 5); // an α hardly bends
  near(gd.rangeCm(a, 5), 3.47, 0.01);
  near(gd.rangeCm(p, 2), 6.94, 0.02);
  assert.ok(gd.rangeCm(e, 1) > 300);
  assert.ok(gd.ionisation(a, 5) > 5 * gd.ionisation(p, 2) && gd.ionisation(p, 2) > 100 * gd.ionisation(e, 1));
  near(gd.beta(0.511, 1e6), 1, 1e-6);
});
import * as nr from '../src/labs/11-3c-4/physics.ts';

test('11.3C-4 reactions: A and Z are conserved, Q from the masses', () => {
  const by = (id: string) => nr.REACTIONS.find((r) => r.id === id)!;
  assert.deepEqual(nr.unknown(by('rutherford')), { A: 1, Z: 1 });
  assert.deepEqual(nr.unknown(by('chadwick')), { A: 1, Z: 0 });
  assert.deepEqual(nr.unknown(by('fission')), { A: 92, Z: 36 });
  for (const r of nr.REACTIONS) {
    assert.equal(nr.sumA(r.in), nr.sumA(r.out), r.id);
    assert.equal(nr.sumZ(r.in), nr.sumZ(r.out), r.id);
    const u = nr.unknown(r);
    assert.equal(u.A, r.out[r.x].A); assert.equal(u.Z, r.out[r.x].Z);
  }
  near(nr.qOf(by('rutherford')), -1.19, 0.01);
  near(nr.qOf(by('chadwick')), 5.70, 0.01);
  near(nr.qOf(by('cockcroft')), 17.35, 0.01);
  near(nr.qOf(by('fusion')), 17.59, 0.01);
  near(nr.qOf(by('fission')), 173.3, 0.1);
  assert.equal(nr.masses(by('fission').out).length, 5);
  assert.equal(nr.label({ k: 'N14', s: 'N', Z: 7, A: 14 }), '¹⁴₇N');
  assert.equal(nr.label({ k: 'n', s: 'n', Z: 0, A: 1, n: 3 }), '3¹₀n');
});
import * as rc from '../src/labs/11-3c-5/physics.ts';

test('11.3C-5 reactor and fusion: k against rod depth, power growth, energy per kilogram', () => {
  near(rc.kEff(0), 1.04, 1e-12); near(rc.kEff(1), 0.94, 1e-12);
  near(rc.rodShape(0.5), 0.5, 1e-12);
  for (let h = 0.1; h <= 1; h += 0.1) assert.ok(rc.kEff(h) < rc.kEff(h - 0.1));
  near(rc.kEff(rc.critical()), 1, 1e-12);
  near(rc.critical(), 0.4496, 1e-3);
  near(rc.reactivity(1), 0, 1e-15);
  near(rc.powerAfter(100, 1, 5), 100, 1e-12);
  near(rc.powerAfter(100, 1.01, rc.doubling(1.01)), 200, 1e-9);
  rel(rc.fissionsPerSecond(1), 3.12e10, 0.002);
  near(rc.u235PerDay(3e9), 3.16, 0.01);
  const [coal, fis, fus] = rc.FUELS.map((f) => f.J);
  rel(fis, 8.17e13, 0.01); rel(fus, 3.37e14, 0.01);
  assert.ok(fis / coal > 2e6 && fus / fis > 4);
  assert.equal(rc.ignites(1e20, 15, 3), true); assert.equal(rc.ignites(1e20, 15, 1), false);
});
import * as rd from '../src/labs/11-3c-6/physics.ts';

test('11.3C-6 radiometric dating: carbon-14 activity and the uranium–lead ratio', () => {
  near(rd.activityAt(5730), 0.1275, 1e-12);
  near(rd.ageFromActivity(rd.activityAt(4600)), 4600, 1e-6);
  near(rd.ageFromActivity(rd.C14.A0 / 4), 11460, 1e-6);
  near(rd.expectedCounts(0, 5, 600), 765, 1e-9);
  near(rd.ratioAt(rd.U238.T), 1, 1e-12);
  near(rd.ageFromRatio(rd.ratioAt(4.567e9)), 4.567e9, 1);
  near(rd.ratioAt(3e8), 0.04764, 1e-5);
  assert.equal(rd.sig4(0.04762), 5); assert.equal(rd.sig4(1.0335), 3);
  near(rd.fraction(2 * 5730, 5730), 0.25, 1e-12);
  // longer counting makes the age more precise: relative spread of counts is 1/√N
  assert.ok(rd.expectedCounts(27000, 5, 6000) > 9 * rd.expectedCounts(27000, 5, 600));
  for (const s of rd.SAMPLES) assert.ok(s.m === 'C' ? s.age < 50000 : s.age > 1e8);
});
