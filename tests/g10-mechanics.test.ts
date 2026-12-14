// Grade 10, modules 10.1A–10.1D: measurement, kinematics, dynamics, statics.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { period as pendT, mean, deviations, randomError, absError, relError, stdDev, handTimed, STOPWATCH } from '../src/labs/10-1a-1/physics.ts';
import { BLOCKS, volume, massOf, density, relOfProduct, densityRelError, densityAbsError } from '../src/labs/10-1a-2/physics.ts';
import { accel as slopeAccel, ideal as slopeIdeal, timeTo as slopeTime, accelFrom as slopeAccelFrom, speedAt, distance, MU as CART_MU } from '../src/labs/10-1b-1/physics.ts';
import { range as projRange, flightTime as projTime, maxHeight as projH, speedFrom as projSpeed, fly, bestAngle, K_AIR } from '../src/labs/10-1b-2/physics.ts';
import { drop, across, fallTime as strobeFall, flashCount, gFrom as strobeG, speed as strobeSpeed, FLASH } from '../src/labs/10-1b-3/physics.ts';
import { RPM, period as rotPeriod, freq, omega, speed as rotSpeed, centripetal, periodFromRpm, angle as rotAngle } from '../src/labs/10-1b-4/physics.ts';
import { BLOCKS as SLIDERS, slides, accel as slideAccel, accelFrom as slideAccelFrom, timeTo as slideTime, muFrom, startAngle, friction } from '../src/labs/10-1c-1/physics.ts';
import { BODIES as ROLLERS, accel as rollAccel, accelFrom as rollAccelFrom, timeTo as rollTime, kFrom, inertia, ballInertia, rotShare } from '../src/labs/10-1c-2/physics.ts';
import { LEN, height as conH, period as conT, forceFromMotion, forceFromGeometry, balancePull, tension as conTension, speed as conSpeed } from '../src/labs/10-1c-3/physics.ts';
import { CORDS, L0, area, extension, stress, strain, young, stiffness } from '../src/labs/10-1c-4/physics.ts';
import { SURFACES, FACES, normal, sliding as slideFr, staticMax, muFrom as frMu, pullReading } from '../src/labs/10-1c-5/physics.ts';
import { I0, R_OUT, inertia as stoolI, momentum, omegaAfter, energy as rotE, period as stoolT, omegaFrom, workIn } from '../src/labs/10-1c-6/physics.ts';
import { BODIES as PENDS, rodIc, discIc, steiner, period as physT, inertiaFrom, fitLine, fastestD } from '../src/labs/10-1c-7/physics.ts';
import { resultant, angleToF1, addVectors, vec as fvec, diffPct } from '../src/labs/10-1d-1/physics.ts';
import { CASES, surface, ballAccel, rodAccel, ballEnergy, rodEnergy, typeFrom, curvature, step as eqStep } from '../src/labs/10-1d-2/physics.ts';
import { MASSES, MYSTERY, moment as torque, tips, unknownMass, balanceDistance, support } from '../src/labs/10-1d-3/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('10.1A-1 processing repeated measurements', () => {
  const xs = [14.2, 14.4, 14.3, 14.1, 14.5];
  near(mean(xs), 14.3);
  deviations(xs).forEach((d, i) => near(d, [0.1, 0.1, 0, 0.2, 0.2][i]));
  near(randomError(xs), 0.12);
  near(absError(xs), 0.13);
  near(relError(0.13, 14.3), 0.13 / 14.3 * 100);
  near(stdDev([1, 2, 3]), 1);
  near(pendT(1, 9.81), 2.00607, 1e-4);
  const r = handTimed(10, 0.1, () => 0.5);
  near(r, Math.round((10 + 0.1 * Math.sqrt(-2 * Math.log(0.5)) * Math.cos(Math.PI)) / STOPWATCH) * STOPWATCH);
  for (let i = 0; i < 200; i++) { const t = handTimed(14, 0.12); assert.ok(t >= 14 - 0.31 && t <= 14 + 0.31); }
});

test('10.1A-2 direct and indirect measurements: density and its error', () => {
  near(volume(40, 30, 20), 24);
  near(density(64.8, 24), 2700);
  near(massOf(40, 30, 20, 2700), 64.8, 1e-9);
  near(relOfProduct([[100, 1], [50, 1]]), 0.03);
  near(densityRelError(64.8, 40, 30, 20), 0.1 / 64.8 + 0.5 / 40 + 0.5 / 30 + 0.5 / 20);
  near(densityAbsError(64.8, 40, 30, 20), densityRelError(64.8, 40, 30, 20) * 2700, 1e-6);
  for (const b of BLOCKS) near(density(massOf(b.a, b.b, b.c, b.rho), volume(b.a, b.b, b.c)), b.rho, b.rho * 0.01);
});

test('10.1B-1 cart on an incline: a = 2s/t², a = g(sin α − μ cos α)', () => {
  near(slopeIdeal(30), 9.81 * 0.5);
  near(slopeAccel(30, 0), 4.905);
  near(slopeAccel(30), 9.81 * (0.5 - CART_MU * Math.cos(Math.PI / 6)));
  near(slopeAccel(0.5, 0.1), 0);
  const a = slopeAccel(15);
  near(slopeAccelFrom(0.8, slopeTime(0.8, a)), a);
  near(speedAt(2, 1), 2);
  near(distance(2, 3), 9);
});

test('10.1B-2 range against launch angle, with and without air', () => {
  near(projRange(10, 45, 10), 10);
  near(projRange(20, 30), projRange(20, 60), 1e-9);
  near(projTime(10, 30, 10), 1);
  near(projH(10, 90, 10), 5);
  near(projSpeed(projRange(15, 40), 40), 15);
  const f = fly(15, 40, 0);
  near(f.range, projRange(15, 40), 0.02);
  near(f.time, projTime(15, 40), 0.005);
  assert.ok(fly(15, 40, K_AIR).range < f.range);
  assert.equal(bestAngle(15, 0), 45);
  assert.ok(bestAngle(20, K_AIR) < 45);
});

test('10.1B-3 independence of motions: y = gt²/2, x = v0 t', () => {
  near(drop(1, 10), 5);
  near(across(2, 0.3), 0.6);
  near(strobeFall(1.8), Math.sqrt(3.6 / 9.81));
  assert.equal(flashCount(1.8), 6);
  assert.equal(flashCount(0.2, FLASH), 2);
  near(strobeG(drop(0.4), 0.4), 9.81);
  near(strobeSpeed(3, 0.4, 10), 5);
});

test('10.1B-4 rotation: T = t/N, ω = 2π/T, v = ωr, a = ω²r', () => {
  near(rotPeriod(9, 5), 1.8);
  near(freq(0.5), 2);
  near(omega(2 * Math.PI), 1);
  near(rotSpeed(4, 0.15), 0.6);
  near(centripetal(4, 0.15), 2.4);
  near(centripetal(4, 0.15), rotSpeed(4, 0.15) ** 2 / 0.15);
  near(periodFromRpm(RPM[0]), 1.8);
  near(periodFromRpm(45), 4 / 3);
  near(rotAngle(2, 3), 6);
});

test('10.1C-1 block sliding down a chute: μ = tan α − a/(g cos α)', () => {
  assert.equal(slides(15, 0.3), false);
  assert.equal(slides(20, 0.3), true);
  near(slideAccel(10, 0.3, 0.36), 0);
  near(slideAccel(30, 0.3, 0.36, 10), 10 * (0.5 - 0.3 * Math.cos(Math.PI / 6)));
  for (const b of SLIDERS) {
    const a = slideAccel(35, b.mu, b.mus);
    near(muFrom(35, slideAccelFrom(0.6, slideTime(0.6, a))), b.mu, 1e-9);
    assert.ok(b.mus > b.mu);
  }
  near(startAngle(1), 45);
  near(friction(1, 30, 0.3, 0.36, 10), 0.3 * 10 * Math.cos(Math.PI / 6));
  near(friction(1, 10, 0.3, 0.36, 10), 10 * Math.sin(Math.PI / 18));
});

test('10.1C-2 rolling: a = g sin α/(1 + k), k = g sin α/a − 1, I = kmr²', () => {
  near(rollAccel(30, 0.4, 10), 5 / 1.4);
  near(rollAccel(30, 1, 10), 2.5);
  for (const b of ROLLERS) {
    const a = rollAccel(12, b.k);
    near(kFrom(12, rollAccelFrom(0.8, rollTime(0.8, a))), b.k, 1e-9);
  }
  near(ballInertia(0.224, 0.019), inertia(0.4, 0.224, 0.019));
  near(ballInertia(0.224, 0.019), 3.2346e-5, 1e-8);
  near(rotShare(0.4), 2 / 7);
});

test('10.1C-3 conical pendulum: 4π²mR/T² = mgR/h = balance pull', () => {
  near(conH(0.5, 0.3), 0.4);
  near(conT(0.5, 0.3, 9.8), 2 * Math.PI * Math.sqrt(0.4 / 9.8));
  for (const R of [0.05, 0.15, 0.25]) {
    const T = conT(LEN, R);
    near(forceFromMotion(0.1, R, T), forceFromGeometry(0.1, R, conH(LEN, R)), 1e-9);
    near(balancePull(0.1, LEN, R), forceFromMotion(0.1, R, T), 1e-9);
  }
  near(forceFromGeometry(0.1, 0.3, 0.4, 10), 0.75);
  near(conTension(0.1, 0.5, 0.3, 10), 1.25);
  near(Math.hypot(0.75, 1), conTension(0.1, 0.5, 0.3, 10));
  near(conSpeed(0.2, 2 * Math.PI), 0.2);
});

test('10.1C-4 Young modulus: σ = F/S, ε = Δl/l0, E = σ/ε', () => {
  near(area(0.004), Math.PI * 4e-6);
  near(stress(10, 0.002), 5000);
  near(strain(0.03, 0.3), 0.1);
  near(young(3e5, 0.1), 3e6);
  for (const c of CORDS) {
    const F = 0.5 * 9.81, dl = extension(F, c.E, c.S);
    near(young(stress(F, c.S), strain(dl)), c.E, 1e-3);
    near(stiffness(c.E, c.S) * dl, F, 1e-9);
    assert.ok(strain(dl) < 0.2);
  }
  near(extension(1, 3e6, 1e-5, L0), 0.01);
});

test('10.1C-5 Amontons–Coulomb: F = μN, independent of area', () => {
  near(normal(0.2, 10), 2);
  near(slideFr(0.3, 2), 0.6);
  near(staticMax(0.38, 2), 0.76);
  near(frMu(0.6, 2), 0.3);
  assert.ok(FACES[0].area === 2 * FACES[1].area);
  for (const s of SURFACES) {
    const N = normal(0.42);
    const before = pullReading(0.1, s.mu, s.mus, N);
    assert.equal(before.sliding, false);
    near(before.F, 0.15);
    const peak = pullReading(before.tStart, s.mu, s.mus, N);
    near(peak.F, staticMax(s.mus, N), 1e-9);
    near(pullReading(before.tStart + 10, s.mu, s.mus, N).F, slideFr(s.mu, N), 1e-6);
    assert.ok(staticMax(s.mus, N) < 4);
  }
});

test('10.1C-6 angular momentum: I1ω1 = I2ω2', () => {
  near(stoolI(0), I0);
  near(stoolI(0.8), 2 + 2 * 2 * 0.64);
  const L = momentum(stoolI(R_OUT), 2);
  const w2 = omegaAfter(L, stoolI(0.2));
  near(momentum(stoolI(0.2), w2), L);
  assert.ok(w2 > 2);
  near(omegaFrom(stoolT(3)), 3);
  near(rotE(2, 3), 9);
  near(workIn(L, R_OUT, 0.2), rotE(stoolI(0.2), w2) - rotE(stoolI(R_OUT), 2), 1e-9);
  assert.ok(workIn(L, R_OUT, 0.2) > 0);
});

test('10.1C-7 parallel axis theorem: I = Ic + md², I = T²mgd/4π²', () => {
  near(rodIc(0.4, 1), 0.4 / 12);
  near(discIc(1, 0.15), 0.01125);
  near(steiner(0.1, 2, 0.5), 0.6);
  for (const b of PENDS) {
    const pts: [number, number][] = b.holes.map((d) => [d * d, inertiaFrom(physT(steiner(b.Ic, b.m, d), b.m, d), b.m, d)]);
    const f = fitLine(pts);
    near(f.a, b.m, 1e-9);
    near(f.b, b.Ic, 1e-9);
  }
  near(physT(1, 1, 1, Math.PI * Math.PI), 2);
  const T = (d: number) => physT(steiner(PENDS[0].Ic, 0.4, d), 0.4, d);
  const d0 = fastestD(PENDS[0].Ic, 0.4);
  assert.ok(T(d0) < T(d0 + 0.02) && T(d0) < T(d0 - 0.02));
  near(fitLine([[0, 1], [1, 3], [2, 5]]).a, 2);
});

test('10.1D-1 adding forces at an angle: cosine rule and the parallelogram', () => {
  near(resultant(3, 4, 90), 5);
  near(resultant(2, 2, 120), 2);
  near(resultant(2, 1, 0), 3);
  near(resultant(2, 1, 180), 1);
  near(angleToF1(1, 1, 90), 45);
  const [x, y] = addVectors([fvec(2, 0), fvec(1.5, 60)]);
  near(Math.hypot(x, y), resultant(2, 1.5, 60));
  near((Math.atan2(y, x) * 180) / Math.PI, angleToF1(2, 1.5, 60));
  near(diffPct(2.1, 2), 5);
});

test('10.1D-2 types of equilibrium from the potential energy', () => {
  near(surface(2, 0.3), 0.18);
  near(ballAccel(1, 0, 0), 0);
  assert.ok(ballAccel(1.6, 0.1, 0) < 0 && ballAccel(-1.6, 0.1, 0) > 0);
  near(rodAccel(0.12, 0, 0), 0);
  near(ballEnergy(1, 0.5), 9.81 * 0.25);
  near(rodEnergy(0.1, Math.PI), 0.981);
  for (const cs of CASES) assert.equal(typeFrom(curvature(cs.kind, cs.p)), cs.type);
  const run = (kind: 'ball' | 'rod', p: number, v0: number) => { let q = 0, v = v0; for (let i = 0; i < 20000; i++) [q, v] = eqStep(kind, p, q, v, 0.001); return q; };
  assert.ok(Math.abs(run('ball', 1.6, 0.2)) < 0.01);
  assert.ok(Math.abs(run('rod', 0.12, 1.2)) < 0.01);
  assert.ok(Math.abs(Math.abs(run('rod', -0.12, 1.2)) - Math.PI) < 0.02);
  near(run('ball', 0, 0.2), 0.2 / 0.7, 0.01);
});

test('10.1D-3 rule of moments: m1 g d1 = m2 g d2', () => {
  near(torque(2, 0.5, 10), 10);
  assert.equal(tips(torque(2, 0.3), torque(1.5, 0.4)), 0);
  assert.equal(tips(torque(2, 0.5), torque(1, 0.5)), -1);
  assert.equal(tips(torque(1, 0.2), torque(1, 0.3)), 1);
  near(unknownMass(1.5, 0.4, 0.3), 2);
  near(balanceDistance(torque(2, 0.3), 1.5), 0.4);
  near(support(1, 2, 10), 30);
  // every mystery mass can be balanced with the bricks on the 10 cm marks
  for (const mx of MYSTERY) {
    let found = false;
    for (let a = 1; a <= 10; a++) for (const m of MASSES) for (let b = 1; b <= 10; b++) if (Math.abs(mx * a - m * b) < 1e-9) found = true;
    assert.ok(found, String(mx));
  }
});
