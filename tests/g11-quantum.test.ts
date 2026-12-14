// Grade 11, modules 11.3A–11.3B: light quanta and atomic physics.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as pe from '../src/labs/11-3a-1/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r: number) => assert.ok(Math.abs(a - b) <= r * Math.abs(b), `${a} ≉ ${b} (±${r * 100}%)`);

test('11.3A-1 photoelectric effect: stopping voltage, current and h from the graph', () => {
  near(pe.photonEV(435.8), 2.845, 1e-3);
  near(pe.stopV(365, 2.14), 1239.842 / 365 - 2.14, 1e-12);
  assert.equal(pe.stopV(577, 2.36), 0);
  rel(pe.freq(546.1), 5.4897e14, 1e-4);
  assert.equal(pe.current(-1.5, 365, 2.14, 100), 0);
  near(pe.current(-pe.stopV(436, 2.14) / 2, 436, 2.14, 100), 0.3 * 100 * 0.5 * 0.5, 1e-9);
  assert.ok(pe.current(2, 436, 2.14, 100) > pe.current(0, 436, 2.14, 100));
  const pts = pe.LINES.map((l) => [pe.freq(l.nm), pe.stopV(l.nm, 2.14)] as [number, number]);
  const g = pe.fromGraph(pts)!;
  rel(g.h, 6.626e-34, 0.001);
  near(g.A, 2.14, 1e-6);
  rel(g.nu0, pe.threshold(2.14), 0.001);
  assert.equal(pe.fromGraph([[5e14, 1]]), null);
});
import * as bb from '../src/labs/11-3a-2/physics.ts';

test('11.3A-2 black body: Planck, Rayleigh–Jeans, Wien and Stefan–Boltzmann', () => {
  rel(bb.peakNm(5778), 501.5, 0.001);
  near(bb.scanPeak(2000), bb.peakNm(2000), 1.5);
  rel(bb.planck(200000, 1500), bb.rayleighJeans(200000, 1500), 0.03); // classical law works for long waves
  assert.ok(bb.rayleighJeans(300, 1500) > 1e4 * bb.planck(300, 1500)); // … and fails for short ones
  rel(bb.exitance(1000), 56703.7, 1e-5);
  rel(bb.sigmaFrom(bb.detectorPower(1700), 1700), 5.670374e-8, 1e-9);
  assert.equal(bb.rangeFor(2).max, 3);
  assert.equal(bb.rangeFor(bb.detectorPower(2500)).max, 300);
  // total area under Planck's curve equals σT⁴
  let s = 0; for (let nm = 10; nm < 100000; nm += 5) s += bb.planck(nm, 1500) * 5e-3;
  rel(s, bb.exitance(1500), 0.005);
  near(bb.fitOrigin([[1, 2], [2, 4]]), 2, 1e-12);
});
import * as co from '../src/labs/11-3a-3/physics.ts';

test('11.3A-3 Compton effect: shift, recoil and h', () => {
  near(co.LC, 2.42631, 1e-4);
  near(co.shift(90), co.LC, 1e-12);
  near(co.shift(180), 2 * co.LC, 1e-12);
  near(co.shift(0), 0, 1e-12);
  near(co.keV(70.93), 17.48, 0.01);
  rel(co.recoilEnergy(180), co.keV(70.93) - co.keV(70.93 + 2 * co.LC), 1e-12);
  assert.ok(co.recoilEnergy(90) > 0 && co.recoilEnergy(90) < co.recoilEnergy(150));
  assert.ok(co.recoilAngle(30) > co.recoilAngle(120));
  rel(co.hFromLC(co.LC), 6.62607e-34, 1e-6);
  assert.ok(co.signal(co.scattered(90), 90, 0.35) > co.signal(co.scattered(90) + 1.5, 90, 0.35) * 5);
  const pts = [30, 60, 90, 120].map((d) => [1 - Math.cos((d * Math.PI) / 180), co.shift(d)] as [number, number]);
  near(co.fitOrigin(pts), co.LC, 1e-9);
});
import * as lp from '../src/labs/11-3a-4/physics.ts';

test('11.3A-4 light pressure: force, turning angle and spot', () => {
  rel(lp.force(1, 0), 3.3356e-9, 1e-4);
  near(lp.force(1, 1) / lp.force(1, 0), 2, 1e-12);
  rel(lp.pressure(1361, 0), 4.54e-6, 0.002); // sunlight near the Earth
  rel(lp.photonMomentum(500), 1.325e-27, 1e-3);
  const F = lp.force(1, 0), x = lp.spot(lp.angle(F));
  rel(x, 33.4, 0.005);
  rel(lp.forceFrom(x), F, 1e-9);
  assert.ok(lp.spot(lp.angle(lp.force(2, 0.9))) < 150);
});
import * as sp from '../src/labs/11-3b-1/physics.ts';

test('11.3B-1 spectra: lines, lamp, identification', () => {
  near(sp.GASES.H[0].nm, 656.28, 1e-9);
  // Balmer lines agree with the Rydberg formula (air wavelengths, within 0.2 nm)
  for (const [n, l] of [[3, 656.28], [4, 486.13], [5, 434.05], [6, 410.17]] as [number, number][]) near(1 / (1.0968e7 * (1 / 4 - 1 / n ** 2)) * 1e9 / 1.000277, l, 0.2);
  assert.ok(sp.lampBrightness(450) < sp.lampBrightness(650));
  near(sp.lampBrightness(720), 1, 1e-12);
  assert.equal(sp.lineNear(sp.GASES.Hg, 547, 2.5)?.nm, 546.07);
  assert.equal(sp.lineNear(sp.GASES.Hg, 520, 2.5), null);
  assert.deepEqual(sp.candidates([656, 486], 2.5), ['H']);
  assert.deepEqual(sp.candidates([588], 2.5).sort(), ['He', 'Na', 'Ne'].sort());
});
import * as bo from '../src/labs/11-3b-2/physics.ts';

test('11.3B-2 Bohr model: levels, Balmer lines and the Rydberg constant', () => {
  near(bo.level(1), -13.598, 1e-12);
  near(bo.level(2), -3.3995, 1e-4);
  near(bo.wavelength(3, 2), 656.47, 0.05); // Hα in vacuum
  near(bo.wavelength(2, 1), 121.57, 0.05); // Lyman α
  near(bo.wavelength(4, 3), 1875.6, 0.5); // Paschen α
  rel(bo.RYDBERG, 1.09677e7, 2e-4);
  near(bo.radius(3), 0.4761, 1e-9);
  assert.equal(bo.series(2), 'balmer');
  const pts = [[3, 2], [4, 2], [5, 2], [2, 1]].map(([m, n]) => [bo.factor(m, n), 1e9 / bo.wavelength(m, n)] as [number, number]);
  rel(bo.rydbergFrom(pts), bo.RYDBERG, 1e-9);
});
import * as db from '../src/labs/11-3b-3/physics.ts';

test('11.3B-3 electron diffraction: de Broglie wavelength, rings and lattice spacing', () => {
  near(db.lambda(5000), 0.017345, 2e-6); // 1.2264/√U nm
  assert.ok(db.lambdaRel(10000) < db.lambda(10000));
  rel(db.lambdaRel(10000), db.lambda(10000) / Math.sqrt(1 + 10000 / 1.022e6), 1e-3);
  near(db.ringRadius(2000, 0.213), 17.5, 0.2);
  near(db.ringRadius(10000, 0.123), 13.4, 0.2);
  rel(db.ringApprox(5000, 0.213), db.ringRadius(5000, 0.213), 0.01);
  rel(db.spacingFrom(2 * db.ringRadius(4000, 0.213), 4000), 0.213, 0.005);
  rel(db.speed(5000), 4.19e7, 0.003);
  // radius ∝ 1/√U
  rel(db.ringApprox(2000, 0.213) / db.ringApprox(8000, 0.213), 2, 1e-9);
});
import * as fh from '../src/labs/11-3b-4/physics.ts';

test('11.3B-4 Franck–Hertz: maxima are ΔE apart', () => {
  const hg = fh.GASES[0], ne = fh.GASES[1];
  const p = fh.peaks(hg);
  assert.ok(p.length >= 4, `peaks ${p}`);
  for (let i = 1; i < p.length; i++) near(p[i] - p[i - 1], 4.89, 0.08);
  near(p[0], hg.Uc + hg.dE, 0.15);
  const pts = p.map((u, i) => [i + 1, u] as [number, number]);
  near(fh.spacing(pts), 4.89, 0.03);
  assert.equal(fh.nearestPeak(p[2] + 0.3, hg).k, 3);
  near(fh.emission(4.89), 253.5, 0.2);
  const q = fh.peaks(ne);
  assert.ok(q.length >= 3);
  near(q[1] - q[0], 18.7, 0.2);
  assert.ok(fh.current(p[0], hg) > fh.current(p[0] + 1.2, hg));
  assert.equal(fh.current(1, hg), 0);
});
import * as la from '../src/labs/11-3b-5/physics.ts';

test('11.3B-5 laser: threshold, slope efficiency and gain clamping', () => {
  const nd = la.MEDIA[0], he = la.MEDIA[1];
  near(la.threshold(nd, 0.98), 1.0, 1e-9);
  near(la.slope(nd, 0.98), 0.3, 1e-9);
  assert.equal(la.output(nd, 0.98, 0.8), 0);
  near(la.output(nd, 0.98, 3), 0.6, 1e-9);
  assert.equal(la.inversion(nd, 0.98, 4), 1);
  near(la.inversion(nd, 0.98, 0.5), 0.5, 1e-9);
  assert.ok(la.threshold(he, 0.95) > he.Pmax); // a He–Ne laser does not start with a 95 % mirror
  assert.ok(la.output(he, 0.99, 10) < he.meter.max);
  assert.ok(la.output(nd, 0.95, 5) < nd.meter.max);
  near(la.photonEV(1064), 1.165, 1e-3);
  rel(la.photonRate(1e-3, 632.8), 3.19e15, 0.003);
  const pts = [0.5, 1.5, 2.5, 3.5].map((p) => [p, la.output(nd, 0.98, p)] as [number, number]);
  const f = la.fromPoints(pts)!;
  near(f.th, 1, 1e-9); near(f.s, 0.3, 1e-9);
});
import * as pw from '../src/labs/11-3b-6/physics.ts';

test('11.3B-6 particle in a well: levels, waves and probability', () => {
  near(pw.K, 0.3760, 1e-3);
  near(pw.energy(1, 1), pw.K, 1e-9);
  near(pw.energy(3, 0.5), 9 * pw.K / 0.25, 1e-9);
  near(pw.wavelengthN(2, 1), 1, 1e-12);
  // the de Broglie wave of level n gives the same energy: p = h/λ, E = p²/2m
  const p = 6.62607015e-34 / (pw.wavelengthN(3, 0.8) * 1e-9);
  rel(p * p / (2 * 9.1093837e-31) / 1.602176634e-19, pw.energy(3, 0.8), 1e-9);
  near(pw.probability(1, 0, 1), 1, 1e-12);
  near(pw.probability(2, 0, 0.5), 0.5, 1e-12);
  near(pw.probability(1, 1 / 3, 2 / 3), 0.609, 1e-3);
  near(pw.psi(2, 0.5, 1), 0, 1e-12);
  rel(pw.photonNm(2, 1, 1), 1239.842 / (3 * pw.K), 1e-9);
  const a = pw.axis(3.7); assert.equal(a.max, 5); near(a.minor, 0.1, 1e-12);
});
