// Grade 10, modules 10.2A (molecular kinetic theory) and 10.2B (gas laws).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as lj from '../src/labs/10-2a-1/physics.ts';
import * as gas from '../src/labs/10-2a-2/physics.ts';
import * as mkt from '../src/labs/10-2a-3/physics.ts';
import * as stern from '../src/labs/10-2a-4/physics.ts';
import * as iso from '../src/labs/10-2b-1/physics.ts';
import * as gl from '../src/labs/10-2b-2/physics.ts';
import * as boyle from '../src/labs/10-2b-3/physics.ts';
import * as ch from '../src/labs/10-2b-4/physics.ts';
import * as ig from '../src/labs/10-2b-5/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps * Math.max(1, Math.abs(b)), `${a} ≉ ${b}`);

test('10.2A-1 Lennard-Jones: zero force at 2^(1/6)σ, well depth ε', () => {
  const s = 0.34e-9, e = lj.epsJ(120);
  near(lj.potential(s, s, e), 0, 1e-30);
  const r0 = lj.equilibrium(s);
  near(r0, 1.122462048309373 * s);
  near(lj.force(r0, s, e), 0, 1e-24);
  near(lj.potential(r0, s, e), -e, 1e-12);
  assert.ok(lj.force(0.9 * r0, s, e) > 0);  // repulsion
  assert.ok(lj.force(1.3 * r0, s, e) < 0);  // attraction
  // the force is minus the slope of the potential
  const h = 1e-15, r = 0.42e-9;
  near(lj.force(r, s, e), -(lj.potential(r + h, s, e) - lj.potential(r - h, s, e)) / (2 * h), 1e-5);
  // strongest attraction where the force is smallest
  const rm = lj.maxAttraction(s);
  assert.ok(lj.force(rm, s, e) < lj.force(rm * 1.01, s, e) && lj.force(rm, s, e) < lj.force(rm * 0.99, s, e));
});

test('H-gas helpers: random collisions keep energy and momentum; least squares', () => {
  const g = new gas.Gas(200, 150, 0.1);
  g.setCount(120, 300);
  const e0 = g.meanSq();
  for (let i = 0; i < 200; i++) g.step(0.02, true);
  near(g.meanSq(), e0, 1e-9);
  // a single collision away from the walls keeps momentum
  const two = new gas.Gas(400, 400, 0.1);
  two.ps = [{ x: 200, y: 200, vx: 300, vy: 50, vz: -20 }, { x: 204, y: 201, vx: -100, vy: 10, vz: 60 }];
  const q0 = [200, 60, 40];
  two.step(1e-4, true);
  const q1 = two.ps.reduce((a, p) => [a[0] + p.vx, a[1] + p.vy, a[2] + p.vz], [0, 0, 0]);
  for (let k = 0; k < 3; k++) near(q1[k], q0[k], 1e-9);
  assert.notEqual(two.ps[0].vx, 300);
  g.scale(2); near(g.meanSq(), 4 * e0, 1e-9);
  g.monoSpeed(400); for (const s of g.speeds()) near(s, 400, 1e-9);
  const f = gas.fitLine([[0, 1], [1, 3], [2, 5]])!;
  near(f.a, 1); near(f.b, 2);
  assert.equal(gas.fitLine([[1, 1]]), null);
});

test('10.2A-2 Maxwell distribution: normalised, peaks at v_p, speeds in ratio 1 : 1.128 : 1.225', () => {
  const m = gas.molecularMass(28.01), T = 300;
  let s = 0, sv = 0, sv2 = 0; const dv = 1;
  for (let v = 0.5; v < 5000; v += dv) { const f = gas.maxwell(v, T, m); s += f * dv; sv += v * f * dv; sv2 += v * v * f * dv; }
  near(s, 1, 1e-6);
  near(sv, gas.meanSpeed(T, m), 1e-6);
  near(Math.sqrt(sv2), gas.rmsSpeed(T, m), 1e-6);
  const vp = gas.mostProbable(T, m);
  near(vp, 422.1, 1e-3);
  assert.ok(gas.maxwell(vp, T, m) > gas.maxwell(vp * 1.02, T, m) && gas.maxwell(vp, T, m) > gas.maxwell(vp * 0.98, T, m));
  near(gas.meanSpeed(T, m) / vp, Math.sqrt(4 / Math.PI));
  near(gas.temperatureOf(gas.rmsSpeed(T, m) ** 2, m), T);
  assert.deepEqual(gas.binCounts([10, 60, 61, 199, 250], 4, 50), [1, 2, 0, 1]);
});

test('10.2A-2 the particle model relaxes to Maxwell’s law from equal speeds', () => {
  const T = 300, m = gas.molecularMass(28.01);
  const g = new gas.Gas(370, 360, 0.25); g.setCount(360, 0); g.monoSpeed(gas.rmsSpeed(T, m));
  for (let i = 0; i < 400; i++) g.step(1 / 60, true);
  const sp = g.speeds(), mean = sp.reduce((a, b) => a + b, 0) / sp.length;
  assert.ok(Math.abs(mean - gas.meanSpeed(T, m)) / gas.meanSpeed(T, m) < 0.05, `mean ${mean}`);
  near(g.meanSq(), gas.rmsSpeed(T, m) ** 2, 1e-9);
});

test('10.2A-3 basic equation: p = n·m₀·⟨v²⟩/3 = 2/3·n·⟨E⟩ = nkT, and the hit count agrees', () => {
  const m0 = gas.molecularMass(28.01), T = 300, n = mkt.concentration(2.5e22, 1e-3);
  near(n, 2.5e25);
  const p = mkt.pressureNkT(n, T);
  near(p, 2.5e25 * 1.380649e-23 * 300);
  near(mkt.pressureMKT(n, m0, gas.rmsSpeed(T, m0) ** 2), p);
  near(mkt.pressureFromEnergy(n, mkt.meanEnergy(T)), p);
  // one particle bouncing along x: hits once per 2w/(vx·k) model seconds
  const vx = 500, k = 0.6, w = 180, per = 1e20, V = 1e-3, t = 10;
  const hitsCount = (vx * k * t) / (2 * w);
  near(mkt.pressureFromHits(hitsCount * 2 * vx, m0, per, w, t, k, V), (per * m0 * vx * vx) / V);
});

test('10.2A-4 Stern: shift s = 2πnR(R − r)/v; the middle of the strip gives the mean speed', () => {
  const v = stern.meanSpeed(1200);
  near(v, Math.sqrt((8 * 1.380649e-23 * 1200) / (Math.PI * 107.87 * 1.66054e-27)));
  assert.ok(v > 450 && v < 550);
  const s = stern.shift(40, v);
  near(s, (2 * Math.PI * 40 * 0.1 * 0.09) / v);
  near(stern.speedFrom(40, s), v);
  const [mid, sd] = stern.stripShape(40, 1200);
  near(mid, s, 1e-12);
  near(sd / mid, Math.sqrt(4 / Math.PI - 1), 1e-12);
  // check the middle against a direct average over the beam (flux ∝ v³·e^(−v²/a²))
  const a = Math.sqrt((2 * 1.380649e-23 * 1200) / stern.silverMass());
  let w = 0, sw = 0;
  for (let u = 1; u < 6 * a; u += 0.5) { const f = u ** 3 * Math.exp(-(u * u) / (a * a)); w += f; sw += f * stern.shift(40, u); }
  near(sw / w, mid, 1e-4);
});

test('10.2B-1 isoprocesses: every state has the same pV/T and the same amount of gas', () => {
  const k = iso.combined(iso.P0, iso.V0, iso.T0);
  near(iso.moles(), (100e3 * 1e-3) / (8.314 * 300));
  for (const proc of ['T', 'p', 'V'] as const) {
    for (const x of proc === 'T' ? [0.5, 1, 1.7, 2.5] : [250, 300, 420, 500]) {
      const s = iso.state(proc, x);
      near(iso.combined(s.p, s.V, s.T), k);
      near(iso.pressure(iso.moles(), s.V, s.T), s.p);
      near(iso.volume(iso.moles(), s.p, s.T), s.V);
    }
  }
  near(iso.state('T', 0.5).p, 200);
  near(iso.state('p', 600).V, 2);
  near(iso.state('V', 450).p, 150);
});

test('10.2B-3 Boyle: pV constant once the gas has cooled back to room temperature', () => {
  near(boyle.boyle(100, 50, 25), 200);
  near(boyle.pressure(20, boyle.T0), 250);
  // a quick squeeze warms the gas, then it relaxes back
  const T1 = boyle.quickT(boyle.T0, 50, 25);
  assert.ok(T1 > boyle.T0 && T1 < boyle.adiabaticT(boyle.T0, 50, 25));
  near(boyle.adiabaticT(boyle.T0, 50, 25), boyle.T0 * 2 ** 0.4);
  assert.ok(boyle.pressure(25, T1) > 200);
  const T2 = boyle.relax(T1, boyle.T0, 30);
  near(boyle.pressure(25, T2), 200, 1e-4);
  // amount of air: about 2 mmol
  near(boyle.moles(), (100e3 * 50e-6) / (8.314 * 293.15));
  assert.ok(boyle.moles() > 0.002 && boyle.moles() < 0.0021);
});

test('10.2B-2 isobaric tube: with equal water levels l1/l2 = T1/T2; deeper tube, shorter column', () => {
  const T1 = gl.kelvin(80), T2 = gl.kelvin(20);
  const dEq = gl.equalDepth(500, T1, T2);
  const l = gl.airLength(500, T1, T2, dEq);
  near(l, gl.isobaric(500, T1, T2));
  near(500 / l, T1 / T2);
  near(gl.levelGap(l, dEq), 0, 1e-9);
  near(gl.airPressure(l, dEq), gl.P_ATM);
  // pushed 60 mm deeper: about 60 mm of water extra pressure, p·l stays p_atm·l1·T2/T1
  const l2 = gl.airLength(500, T1, T2, dEq + 60);
  assert.ok(l2 < l && l - l2 < 5);
  near(gl.airPressure(l2, dEq + 60) * l2, gl.P_ATM * 500 * T2 / T1, 1e-9);
  // just after the swap (still hot) the tube is nearly full of air
  assert.ok(gl.airLength(500, T1, T1, 150) > 490);
});

test('10.2B-4 isochoric flask: p/T constant and the line through p(t) meets p = 0 at −273,15 °C', () => {
  near(ch.pressureAt(20), 101.3);
  for (const t of [0, 30, 60, 90]) near(ch.pressureAt(t) / (t + 273.15), 101.3 / 293.15);
  const f = ch.fit([0, 20, 40, 60, 80].map((t) => [t, ch.pressureAt(t)] as [number, number]));
  assert.ok(f);
  near(ch.zeroFrom(f!), -273.15, 1e-9);
  near(ch.pressureCoeff(f!), 1 / 273.15, 1e-9);
  // readings off by ±0,5 kPa still give absolute zero within about 20 K
  const g = ch.fit([[0, ch.pressureAt(0) + 0.5], [90, ch.pressureAt(90) - 0.5]]);
  assert.ok(Math.abs(ch.zeroFrom(g!) + 273.15) < 25);
});

test('10.2B-5 ideal-gas equation: R comes back from p, V, m, M, T; helium vs nitrogen', () => {
  // 1 mol of any gas at 0 °C in 22,4 L is at about one atmosphere
  near(ig.pressure(28.01, 28.01, 22.414, 273.15), 101.3, 1e-3);
  for (const [m, M, V, T] of [[5, 28.01, 2, 293.15], [1, 4.003, 5, 393.15], [10, 131.3, 1, 253.15]]) {
    const p = ig.pressure(m, M, V, T);
    near(ig.gasConstant(p, V, m, M, T), 8.314);
  }
  near(ig.pressure(5, 4.003, 2, 300) / ig.pressure(5, 28.01, 2, 300), 28.01 / 4.003);
  // air-like density at room conditions ≈ 1,2 kg/m³
  near(ig.density(101.3, 28.97, 293.15), 1.204, 1e-2);
});
