import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as bounce from '../src/labs/7-8-1/physics.ts';
import * as track from '../src/labs/7-8-2/physics.ts';
import * as spring from '../src/labs/7-8-3/physics.ts';
import * as pend from '../src/labs/7-8-4/physics.ts';
import * as chain from '../src/labs/7-8-5/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≠ ${b}`);

test('7.8-1 bounce height and energy loss', () => {
  near(bounce.bounceHeight(100, 0.78), 78);
  near(bounce.nthBounce(100, 0.5, 3), 12.5);
  near(bounce.lossPercent(100, 78), 22);
  near(bounce.bounceHeight(100, 0.78, 0.55), 42.9);
});

test('7.8-2 mechanical energy is kept without friction', () => {
  const m = 0.5, h0 = 1;
  const v = track.speedAt(h0, 0.4);
  near(track.potential(m, 0.4) + track.kinetic(m, v), track.potential(m, h0), 1e-9);
  // with friction the ball loses energy as heat, and total stays the same
  let x = Math.sqrt(h0 / track.A), u = 0, heat = 0;
  for (let i = 0; i < 2000; i++) { const r = track.step(x, u, 0.001, m, 0.04); x = r[0]; u = r[1]; heat += r[2]; }
  const vs = Math.abs(u);
  const total = track.potential(m, track.trackY(x)) + track.kinetic(m, vs) + heat;
  assert.ok(Math.abs(total - track.potential(m, h0)) / track.potential(m, h0) < 0.02);
  assert.ok(heat > 0);
});

test('7.8-3 spring energy kx²/2 equals Fx/2', () => {
  near(spring.springForce(200, 3), 6);
  near(spring.springEnergy(200, 3), 0.09);
  near(spring.energyFromForce(6, 3), 0.09);
  near(spring.riseHeight(200, 3), 0.09 / (0.02 * 9.8));
});

test('7.8-4 pendulum: Ek at the bottom equals Ep at the top', () => {
  const m = 0.1, h = 0.2;
  const v = pend.bottomSpeed(h);
  near(pend.kinetic(m, v), pend.potential(m, h), 1e-12);
  near(pend.speedFromGate(pend.gateTime(v)), v, 1e-12);
  near(pend.releaseAngle(1), Math.PI / 2, 1e-12);
});

test('7.8-5 energy chains and efficiency', () => {
  near(chain.efficiency(250, 1000), 25);
  for (const c of chain.CHAINS) {
    assert.ok(c.usefulJ < c.inJ, `${c.key} efficiency below 100 %`);
    assert.equal(chain.score(c, c.stages.map((s) => s.form)), c.stages.length);
    for (const s of c.stages) assert.ok(chain.FORMS.includes(s.form));
  }
  assert.equal(chain.score(chain.CHAINS[0], ['grav', 'kinetic', '', '']), 2);
});
