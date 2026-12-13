// Grade 7, modules 7.1–7.2: physics behind the labs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHEN, CLASSES, isCorrect, score } from '../src/labs/7-1-1/physics.ts';
import { periodSmall, period, timeOfSwings } from '../src/labs/7-1-2/physics.ts';
import { SPOTS, hit, HAZARDS } from '../src/labs/7-1-3/physics.ts';
import { rowLength, diameter, diameterError } from '../src/labs/7-2-1/physics.ts';
import { VARIANTS, divisionValue, readingError, readingAt } from '../src/labs/7-2-2/physics.ts';
import { division, pointerOn } from '../src/labs/7-2-3/physics.ts';
import { mean, instrumentError, relative, read } from '../src/labs/7-2-4/physics.ts';
import { levelWith, bodyVolume, spills } from '../src/labs/7-2-5/physics.ts';
import { caliperParts, caliperValue, micrometerParts, micrometerValue, readingOk, vernierLine } from '../src/labs/7-2-6/physics.ts';
import { UNITS, convert, same } from '../src/labs/7-2-7/physics.ts';

const close = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≠ ${b}`);

test('7.1-1 every phenomenon belongs to one of the six kinds', () => {
  const ids = new Set(CLASSES.map((c) => c.id));
  for (const p of PHEN) { assert.ok(ids.has(p.cls)); assert.ok(isCorrect(p.id, p.cls)); }
  assert.equal(score(PHEN.map((p) => ({ id: p.id, cls: p.cls }))), 100);
});

test('7.1-2 a 1 m pendulum swings with T ≈ 2 s; T grows as √l', () => {
  close(periodSmall(1), 2.007, 1e-3);
  close(periodSmall(4) / periodSmall(1), 2, 1e-12);
  close(period(1, 5 * Math.PI / 180), periodSmall(1), 0.01);
  close(timeOfSwings(1, 5 * Math.PI / 180, 10), 10 * period(1, 5 * Math.PI / 180), 0.02);
});

test('7.1-3 hazards can be found by clicking on them', () => {
  assert.ok(HAZARDS >= 6);
  for (const s of SPOTS) assert.equal(hit(s.x, s.y)?.id, s.id);
});

test('7.2-1 row method: d = L / N', () => {
  close(rowLength(4, 25), 100);
  close(diameter(100, 25), 4);
  close(diameterError(1, 25), 0.04);
});

test('7.2-2 division value c = (a₂ − a₁) / n, error c/2, readings fall on marks', () => {
  for (const vs of Object.values(VARIANTS)) for (const s of vs) {
    const c = divisionValue(s);
    close(readingError(s), c / 2);
    for (const u of [0, 0.3, 0.77, 1]) {
      const v = readingAt(s, u);
      assert.ok(v >= s.from - 1e-9 && v <= s.to + 1e-9);
      close(Math.round((v - s.from) / c) * c + s.from, v, 1e-6);
    }
  }
});

test('7.2-3 a dial with 10 between numbers and 5 divisions has c = 2', () => {
  close(division(10, 5), 2);
  const v = pointerOn(10, 5, 50, 0.5);
  close(Math.round(v / 2) * 2, v, 1e-9);
});

test('7.2-4 mean, instrument error and relative error', () => {
  close(mean([10, 12, 14]), 12);
  close(instrumentError(0.1), 0.05);
  close(relative(0.5, 20), 2.5);
  close(read(3.27, 0.5), 3.5);
});

test('7.2-5 the body raises the water by its own volume', () => {
  close(bodyVolume(50, levelWith(50, 17.5)), 17.5);
  assert.ok(spills(90, 20, 100));
  assert.ok(!spills(60, 20, 100));
});

test('7.2-6 caliper and micrometer readings', () => {
  assert.deepEqual(caliperParts(23.7), { main: 23, k: 7 });
  close(caliperValue(23, 7), 23.7);
  // the matching vernier line sits on a whole millimetre of the main scale
  const L = 23.7, { k } = caliperParts(L);
  close(vernierLine(L, k), Math.round(vernierLine(L, k)), 1e-9);
  assert.deepEqual(micrometerParts(7.38), { sleeve: 7, k: 38 });
  assert.deepEqual(micrometerParts(7.62), { sleeve: 7.5, k: 12 });
  close(micrometerValue(7.5, 12), 7.62);
  assert.ok(readingOk('caliper', 23.7, 23.7));
  assert.ok(!readingOk('caliper', 23.8, 23.7));
  assert.ok(!readingOk('micrometer', 7.63, 7.62));
});

test('7.2-7 unit conversions', () => {
  const u = (q: keyof typeof UNITS, en: string) => UNITS[q].find((x) => x.en === en)!;
  close(convert(2.5, u('length', 'km'), u('length', 'm')), 2500);
  close(convert(350, u('mass', 'g'), u('mass', 'kg')), 0.35, 1e-12);
  close(convert(1.5, u('time', 'h'), u('time', 's')), 5400);
  close(convert(1, u('volume', 'mL (cm³)'), u('volume', 'm³')), 1e-6, 1e-18);
  close(convert(72, u('speed', 'km/h'), u('speed', 'm/s')), 20, 1e-12);
  assert.ok(same(0.556, 2 / 3.6));
  assert.ok(!same(0.6, 2 / 3.6));
});
