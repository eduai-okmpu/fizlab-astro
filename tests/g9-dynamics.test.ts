// Grade 9, module 9.2A: basics of dynamics.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BODIES, weightOf, hooke, extension, stiffness, fitStiffness, settle, within as within1 } from '../src/labs/9-2a-1/physics.ts';
import { flightTime, range, maxHeight, topTime, position, landingSpeed, bestAngle } from '../src/labs/9-2a-2/physics.ts';
import { PLACES, period as pendulum, gFrom as gPendulum, periodFrom, gFromSlope, slope, angle, errorPct } from '../src/labs/9-2a-3/physics.ts';
import { force as pull, accel, tension, accelFrom, timeTo, newton2 } from '../src/labs/9-2a-4/physics.ts';
import { stretch, compression, pushSpeeds, accels, carts, E_BUFFER, K_BUFFER } from '../src/labs/9-2a-5/physics.ts';
import { G as GRAV, force as gravity, radiusOf, gFrom as gConst, surfaceG, sci, EARTH, MOON } from '../src/labs/9-2a-6/physics.ts';
import { PHASES, weight, overload, accelFrom as liftAccel, phaseAccel } from '../src/labs/9-2a-7/physics.ts';
import { GM, R_E, v1, v2, period as orbitPeriod, circlePeriod, orbit, shape, step } from '../src/labs/9-2a-8/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('9.2A-1 force: F = mg, Hooke F = kx, calibration', () => {
  near(weightOf(0.1), 0.981);
  near(hooke(40, 0.05), 2);
  near(extension(2, 40), 0.05);
  near(stiffness(0.981, 0.0245), 40.04, 0.01);
  near(fitStiffness([[0.01, 0.4], [0.02, 0.8], [0.03, 1.2]]), 40);
  near(settle(0.05, 100), 0.05, 1e-9);
  near(settle(0.04, 0), 0.03);
  assert.ok(BODIES.filter((b) => b.known).length === 4);
  for (const b of BODIES) assert.ok(weightOf(b.m) < 5, 'fits the 5 N balance');
  assert.ok(within1(24.5, 24.2, 1)); assert.ok(!within1(24.8, 24.2, 1));
});

test('9.2A-2 projectile: time, range, height, best angle', () => {
  near(flightTime(10, 30, 0), 10 / 9.81);
  near(range(10, 45, 0), 100 / 9.81);
  near(range(10, 30, 0), range(10, 60, 0), 1e-9);
  near(flightTime(5, 0, 9.81 / 2), 1);
  near(range(5, 0, 9.81 / 2), 5);
  near(maxHeight(10, 90, 1), 1 + 100 / (2 * 9.81));
  near(topTime(9.81, 90), 1);
  const T = flightTime(8, 40, 1.5), [x, y] = position(8, 40, 1.5, T);
  near(y, 0, 1e-9); near(x, range(8, 40, 1.5), 1e-9);
  near(landingSpeed(3, 0.8), Math.sqrt(9 + 2 * 9.81 * 0.8));
  near(bestAngle(10, 0), 45);
  assert.ok(bestAngle(10, 2) < 45);
  assert.ok(range(10, bestAngle(10, 2), 2) >= range(10, 40, 2));
});

test('9.2A-3 pendulum: T = 2π√(l/g), g = 4π²l/T²', () => {
  near(pendulum(1, Math.PI * Math.PI), 2);
  near(gPendulum(1, 2), Math.PI * Math.PI);
  for (const p of PLACES) near(gPendulum(0.8, pendulum(0.8, p.g)), p.g, 1e-9);
  near(periodFrom(40.1, 20), 2.005);
  near(gFromSlope(4), Math.PI * Math.PI);
  const pts: [number, number][] = [0.5, 1, 1.5].map((l) => [l, pendulum(l, 9.81) ** 2]);
  near(gFromSlope(slope(pts)), 9.81, 1e-9);
  near(angle(0.1, 2, 1), -0.1);
  near(errorPct(9.9, 9.81), (0.09 / 9.81) * 100);
  near(pendulum(1.5, 1.62) / pendulum(1.5, 9.81), Math.sqrt(9.81 / 1.62));
});

test('9.2A-4 Newton II: a = mg/(M + m), a = 2s/t²', () => {
  near(pull(0.04), 0.3924);
  near(accel(0.56, 0.04), 0.3924 / 0.6);
  near(tension(0.56, 0.04), 0.56 * accel(0.56, 0.04));
  assert.ok(tension(0.56, 0.04) < pull(0.04));
  near(accelFrom(0.5, 1), 1);
  const a = accel(0.5, 0.1), t = timeTo(0.7, a);
  near(accelFrom(0.7, t), a, 1e-12);
  near(newton2(0.6, a), pull(0.1) * 0.6 / 0.6, 1e-12);
});

test('9.2A-5 Newton III: equal forces, m₁s₁ = m₂s₂', () => {
  near(stretch(5), 0.08);
  near(compression(), Math.sqrt((2 * E_BUFFER) / K_BUFFER));
  const [u1, u2] = pushSpeeds(0.4, 0.8);
  near(0.4 * u1, 0.8 * u2, 1e-12);
  near(0.5 * 0.4 * u1 * u1 + 0.5 * 0.8 * u2 * u2, E_BUFFER, 1e-12);
  const [a1, a2] = accels(6, 0.2, 0.6); near(a1 / a2, 3);
  for (const [m1, m2] of [[0.2, 1], [0.4, 0.8], [0.7, 0.3]]) {
    const r = carts(m1, m2, 0.5);
    near(m1 * r.s1, m2 * r.s2, 1e-12);
    const [w1] = pushSpeeds(m1, m2);
    assert.ok(Math.abs(r.s1 - w1 * 0.5) < 0.02, 'after the short push the carts coast at the push speeds');
  }
  near(carts(0.5, 0.5, 0).F, K_BUFFER * compression());
});

test('9.2A-6 gravitation: F = Gm₁m₂/r²', () => {
  near(gravity(1, 1, 1), GRAV, 1e-20);
  near(gravity(158, 0.73, 0.23), (6.674e-11 * 158 * 0.73) / 0.0529, 1e-15);
  near(gravity(10, 10, 2) / gravity(10, 10, 1), 0.25);
  near(gConst(gravity(50, 5, 0.4), 0.4, 50, 5), GRAV, 1e-20);
  near(radiusOf(4 / 3 * Math.PI * 11340), 1, 1e-12);
  near(surfaceG(EARTH.m, EARTH.r), 9.82, 0.01);
  near(gravity(EARTH.m, MOON.m, MOON.d), 1.98e20, 0.02e20);
  assert.deepEqual(sci(0).map(Number), [0, 0]);
  const [a, n] = sci(1.52e-7); near(a, 1.52); assert.equal(n, -7);
  assert.deepEqual(sci(9.999e-5).map((x) => Math.round(x * 1000) / 1000), [1, -4]);
});

test('9.2A-7 lift: P = m(g + a), weightlessness', () => {
  near(weight(3, 0), 3 * 9.81);
  near(weight(3, 2), 3 * 11.81);
  near(weight(3, -2), 3 * 7.81);
  assert.equal(weight(3, -9.81), 0);
  assert.equal(weight(3, -12), 0);
  near(overload(9.81), 2);
  near(liftAccel(weight(4, 1.5), 4), 1.5);
  near(phaseAccel('up-start', 2), 2); near(phaseAccel('up-stop', 2), -2);
  near(phaseAccel('down-start', 2), -2); near(phaseAccel('down-stop', 2), 2);
  near(phaseAccel('up-even', 2), 0); near(phaseAccel('free', 2), -9.81);
  assert.equal(PHASES.length, 8);
  near(weight(60, 2), 60 * 11.81);
});

test('9.2A-8 satellites: v₁, v₂, orbit shapes, period', () => {
  near(v1(0), 7909.8, 0.5);
  near(v2(0), 11186, 1);
  near(v2(500e3) / v1(500e3), Math.SQRT2);
  near(circlePeriod(400e3) / 60, 92.4, 0.3);
  near(orbitPeriod(R_E + 400e3), circlePeriod(400e3), 1e-6);
  const o = orbit(300e3, v1(300e3)); near(o.e, 0, 1e-12); near(o.rMin, R_E + 300e3, 1e-3);
  const e = orbit(300e3, 8500); assert.ok(e.rMax > e.rMin); near(e.rMin, R_E + 300e3, 1e-3);
  near(orbit(300e3, 8500).a, (e.rMin + e.rMax) / 2, 1e-3);
  assert.equal(shape(300e3, 6000), 'crash');
  assert.equal(shape(300e3, v1(300e3) + 20), 'circle');
  assert.equal(shape(300e3, 9000), 'ellipse');
  assert.equal(shape(300e3, 11000), 'escape');
  assert.equal(shape(2000e3, 6500), 'ellipse');
  assert.equal(orbit(300e3, 12000).a, Infinity);
  let s: [number, number, number, number] = [0, R_E + 300e3, v1(300e3), 0];
  const T = circlePeriod(300e3);
  for (let t = 0; t < T - 1e-9; t += 5) s = step(s, Math.min(5, T - t));
  near(s[0], 0, 50); near(s[1], R_E + 300e3, 50);
  near(GM, 3.986e14);
});
