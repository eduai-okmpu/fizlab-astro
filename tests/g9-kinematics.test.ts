// Grade 9, module 9.1A: basics of kinematics.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rollAccel, timeFor, accelFrom, distance, speed as rollSpeed } from '../src/labs/9-1a-1/physics.ts';
import { launchSpeed, fallTime as tableFall, range, speedFrom, position, landingSpeed } from '../src/labs/9-1a-2/physics.ts';
import { accel, dist, speedAfter, brakeDist, speedAt, makeProblem, motionAt, isRight, KINDS } from '../src/labs/9-1a-3/physics.ts';
import { bankVelocity, crossTime, drift, bankSpeed, straightHeading } from '../src/labs/9-1a-4/physics.ts';
import { add, sub, length, angle, components, projectionOn } from '../src/labs/9-1a-5/physics.ts';
import { fallen, gFrom, nthInterval, fallTime, speedAt as fallSpeed } from '../src/labs/9-1a-6/physics.ts';
import { periodFromRpm, periodFrom, speed as circSpeed, omega, centripetal, centripetalRT } from '../src/labs/9-1a-7/physics.ts';
import { stateAt, totalTime, displacement, slope, speeds, randomProgramme } from '../src/labs/9-1a-8/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const seq = (...xs: number[]) => { let i = 0; return () => xs[i++ % xs.length]; };

test('9.1A-1 rolling ball: a = 5/7 g sin α and a = 2s/t²', () => {
  near(rollAccel(90), (5 / 7) * 9.81);
  near(rollAccel(30), (5 / 7) * 9.81 * 0.5);
  const a = rollAccel(5), t = timeFor(1, a);
  near(accelFrom(1, t), a);
  near(distance(a, t), 1);
  near(accelFrom(0.5, 1), 1);
  near(rollSpeed(2, 3), 6);
});

test('9.1A-2 horizontal launch: t = √(2h/g), l = v0·t', () => {
  near(tableFall(9.81 / 2), 1);
  near(range(2, 9.81 / 2), 2);
  near(speedFrom(range(1.3, 0.8), 0.8), 1.3);
  near(launchSpeed(0.07), Math.sqrt(0.981));
  const [x, y] = position(2, 0.5);
  near(x, 1); near(y, 9.81 / 8);
  near(landingSpeed(3, 0), 3);
  near(landingSpeed(0, 9.81 / 2), 9.81);
});

test('9.1A-3 problem formulas and generator', () => {
  near(accel(5, 15, 4), 2.5);
  near(dist(2, 1, 4), 16);
  near(speedAfter(0, 2, 25), 10);
  near(brakeDist(20, 4), 50);
  near(speedAt(3, -1, 2), 1);
  for (const k of KINDS) {
    const p = makeProblem(k, seq(0.3, 0.6, 0.1, 0.9));
    near(p.v, p.v0 + p.a * p.t);
    near(p.s, p.v0 * p.t + (p.a * p.t * p.t) / 2);
    assert.ok(p.answer >= 0);
  }
  const b = makeProblem('brake', seq(0.5, 0.5));
  near(b.v, 0); near(b.answer, b.v0 ** 2 / (-2 * b.a));
  const [x, v] = motionAt(b, 1e9);
  near(x, b.s); near(v, 0);
  assert.ok(isRight(50.2, 50)); assert.ok(!isRight(51, 50)); assert.ok(isRight(0, 0.005));
});

test('9.1A-4 river crossing: velocities add as vectors', () => {
  near(crossTime(2, 0), 30);
  near(drift(2, 1, 0), 30);
  near(bankSpeed(3, 4, 0), 5);
  near(straightHeading(2, 1), 30);
  near(drift(2, 1, 30), 0);
  assert.ok(Number.isNaN(straightHeading(1, 2)));
  const [vx, vy] = bankVelocity(2, 0, 90);
  near(vx, -2); near(vy, 0, 1e-12);
});

test('9.1A-5 vectors: sum, difference, length, components', () => {
  assert.deepEqual(add([3, 2], [1, -4]), [4, -2]);
  assert.deepEqual(sub([3, 2], [1, -4]), [2, 6]);
  near(length([3, 4]), 5);
  near(angle([0, 2]), 90);
  near(angle([-1, 0]), 180);
  const [cx, cy] = components(10, 30);
  near(cx, 5 * Math.sqrt(3)); near(cy, 5);
  near(projectionOn([3, 4], [1, 0]), 3);
});

test('9.1A-6 free fall: s = gt²/2, intervals as 1:3:5', () => {
  near(fallen(9.81, 1), 4.905);
  near(gFrom(4.905, 1), 9.81);
  near(nthInterval(10, 0.1, 1) * 3, nthInterval(10, 0.1, 2));
  near(nthInterval(10, 0.1, 3) - nthInterval(10, 0.1, 2), 10 * 0.01);
  near(fallTime(1.62, 2), Math.sqrt(4 / 1.62));
  near(fallSpeed(9.81, 2), 19.62);
});

test('9.1A-7 circular motion: v = 2πr/T, a = v²/r', () => {
  near(periodFromRpm(30), 2);
  near(periodFrom(15, 10), 1.5);
  near(circSpeed(0.5, Math.PI), 1);
  near(omega(2 * Math.PI), 1);
  near(centripetal(2, 0.5), 8);
  near(centripetalRT(0.2, 2), centripetal(circSpeed(0.2, 2), 0.2));
});

test('9.1A-8 stages: slope of v(t) is a, area is displacement', () => {
  const st = [{ a: 1, dt: 4 }, { a: 0, dt: 4 }, { a: -1.5, dt: 4 }];
  near(totalTime(st), 12);
  assert.deepEqual(speeds(2, st), [2, 6, 6, 0]);
  near(displacement(2, st), 16 + 24 + 12);
  const [x, v, a] = stateAt(2, st, 6);
  near(x, 16 + 12); near(v, 6); near(a, 0);
  near(stateAt(2, st, 0)[2], 1);
  near(slope(2, 6, 4), 1);
  const p = randomProgramme(seq(0.1, 0.5, 0.7, 0.2));
  assert.ok(speeds(p.v0, p.stages).every((q) => q >= 0));
});
