import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as d5 from '../src/labs/10-3d-5/physics.ts';
import * as d6 from '../src/labs/10-3d-6/physics.ts';
import * as c6 from '../src/labs/10-3c-6/physics.ts';
import * as d2 from '../src/labs/10-3d-2/physics.ts';
import * as d4 from '../src/labs/10-3d-4/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r = 1e-3) => assert.ok(Math.abs(a - b) <= r * Math.abs(b), `${a} ≉ ${b}`);

test('QA-J 10.3D-5: silicon and germanium diodes with a series resistor', () => {
  for (const m of ['si', 'ge'] as const) {
    for (const E of [0.5, 1, 2, 5, -1, -5]) {
      const U = d5.operating(m, E);
      near(U + d5.R_SERIES * d5.diodeI(m, U), E, 1e-6); // the loop equation holds
    }
  }
  const si = d5.operating('si', 5), ge = d5.operating('ge', 5);
  assert.ok(si > 0.7 && si < 0.82, 'silicon opens near 0.7 V');
  assert.ok(ge > 0.25 && ge < 0.36, 'germanium opens near 0.3 V');
  assert.ok(Math.abs(d5.diodeI('si', -5)) < 1e-7, 'silicon reverse current is nanoamperes');
  const gr = Math.abs(d5.diodeI('ge', -5)) * 1e6;
  assert.ok(gr > 2 && gr < 5, 'germanium reverse current is a few microamperes');
  assert.ok(d5.widthM('ge', -3) > d5.widthM('ge', 0) && d5.widthM('ge', 0.2) < d5.widthM('ge', 0));
  near(d5.widthM('si', 0), d5.width(0));
});

test('QA-J 10.3D-6: the LED takes its forward voltage in the collector circuit', () => {
  rel(d6.iSat(), (9 - 0.2 - 1.8) / 1000);
  near(d6.uce(0.5, 200), 9); // transistor off: the whole supply across it
  rel(d6.uce(1.64, 200), 9 - 1.8 - 4);
  near(d6.uce(3, 300), 0.2);
});

test('QA-J 10.3C-6: heating with losses to the room', () => {
  near(c6.tempLoss(2, 4, 0, 0.15), c6.T0);
  const T1 = c6.tempLoss(2, 4, 600, 0.15), T0 = c6.tempAt(2, 4, 600, 0.15);
  assert.ok(T1 < T0 && T1 > c6.T0, 'losses make the water a little cooler');
  const eta = c6.heatTaken(0.15, T1 - c6.T0) / c6.jouleHeat(2, 4, 600);
  assert.ok(eta > 0.85 && eta < 1, `efficiency ${eta}`);
  rel(c6.tempLoss(2, 4, 1, 0.15, 1e-9), c6.tempAt(2, 4, 1, 0.15), 1e-6); // no losses: same as Joule–Lenz alone
});

test('QA-J 10.3D-2 and 10.3D-4: readings used by the reworked labs', () => {
  rel(d2.kFrom(d2.deposit(1.2, 1500), 1.2, 1500) * 1e6, 0.3293, 1e-3); // mg/C
  // four-probe voltage in microvolts: 100 mΩ at 10 mA is 1000 µV, inside the 1200 µV range
  near(d4.probeU(100) * 1000, 1000);
  const hg = d4.sample('mercury');
  const u = d4.probeU(d4.resistance(hg, 4.5)) * 1000;
  assert.ok(u > 1 && u < 120, 'mercury just above Tc fits the 120 µV range');
});
