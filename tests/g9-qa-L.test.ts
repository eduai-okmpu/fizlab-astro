/** Quality pass L, grade 9 kinematics and astronomy: the readings the reworked 9.1A–9.1B labs check. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rollAccel, timeFor, accelFrom } from '../src/labs/9-1a-1/physics.ts';
import { launchSpeed, range, fallTime as tableFall, speedFrom, MARKS } from '../src/labs/9-1a-2/physics.ts';
import { drift, crossTime } from '../src/labs/9-1a-4/physics.ts';
import { PLANETS as BODIES, fallen, gFrom, fallTime } from '../src/labs/9-1a-6/physics.ts';
import { periodFromRpm, periodFrom, speed, centripetal } from '../src/labs/9-1a-7/physics.ts';
import { perihelion, aphelion, fromRadii, division } from '../src/labs/9-1b-3/physics.ts';

const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} ≉ ${b}`);
// a digital display rounds down to its last digit (the same rule as floorTo in _lib/QA-L.ts)
const floorTo = (v: number, step: number) => Math.floor(v / step + 1e-9) * step;

test('9.1A-1 chute: the stopwatch reading and a = 2s/t² from it', () => {
  const a = rollAccel(4), t = timeFor(0.8, a);
  near(t, 1.809, 1e-3);
  const shown = floorTo(t, 0.01);
  near(shown, 1.8, 1e-12);
  near(accelFrom(0.8, shown), 0.4938, 1e-4);
  near(rollAccel(10) / Math.sin((10 * Math.PI) / 180), (5 / 7) * 9.81, 1e-9); // a / sin α is the same for every angle
});

test('9.1A-2 table: ranges fit on the 1 m floor ruler and v0 comes back from h and l', () => {
  for (const hr of MARKS) for (const h of [0.5, 1.0]) { const l = range(launchSpeed(hr), h); assert.ok(l > 0.2 && l < 0.9, `${l}`); }
  near(range(launchSpeed(0.13), 0.8) * 100, 54.51, 0.01);
  near(speedFrom(range(1.2, 0.65), 0.65), 1.2);
  near(tableFall(1.0) / tableFall(0.5), Math.SQRT2, 1e-12);
});

test('9.1A-4 river: drifts stay on the ruler (−56…160 m)', () => {
  for (const u of [1, 1.5, 2, 2.5, 3]) for (const v of [0, 0.5, 1, 1.5, 2, 2.5]) for (const th of [0, 10, 20, 30, 40]) {
    const x = drift(u, v, th); assert.ok(x > -56 && x < 160, `${u} ${v} ${th}: ${x}`);
  }
  near(crossTime(2, 0), 30); near(drift(2, 1, 0), 30);
});

test('9.1A-6 strobe: positions on the 2 m ruler give g back', () => {
  for (const b of BODIES) for (const tau of [0.05, 0.1, 0.2]) {
    const n = Math.floor(fallTime(b.g, 2) / tau + 1e-9);
    assert.ok(n >= 2, `${b.id} τ=${tau}`);
    near(gFrom(fallen(b.g, n * tau), n * tau), b.g, 1e-9);
  }
  near(fallen(1.62, 1.4) * 100, 158.76, 1e-9);
});

test('9.1A-7 turntable: the unknown speed comes back from the time of 10 turns', () => {
  const T = periodFromRpm(24), t10 = 10 * T;
  near(60 / periodFrom(t10, 10), 24);
  near(centripetal(speed(0.25, periodFromRpm(45)), 0.25), 5.55, 0.01);
});

test('9.1B-3 Kepler: perihelion and aphelion give a and e back', () => {
  const { a, e } = fromRadii(perihelion(1.524, 0.0934), aphelion(1.524, 0.0934));
  near(a, 1.524, 1e-12); near(e, 0.0934, 1e-12);
  assert.equal(division(1), 0.02); assert.equal(division(10), 0.2);
});
