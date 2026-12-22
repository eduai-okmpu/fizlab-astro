import { test } from 'node:test';
import assert from 'node:assert/strict';
import { noisy, noisyText, setReal, slack } from '../src/kit/real.ts';
import { decodeTask, encodeTask } from '../src/kit/task.ts';

test('exact by default', () => { assert.equal(noisy(2.5), 2.5); assert.equal(noisyText('0,40 А'), '0,40 А'); assert.equal(slack(10), 0); });
test('instrument error stays within about one per cent and inside the slack', () => {
  for (let k = 0; k < 200; k++) { setReal(true); for (const v of [0.004, 0.4, 3.7, 58, 9800]) { const e = Math.abs(noisy(v) - v); assert.ok(e <= 0.0111 * v); assert.ok(e < slack(v)); } }
  const s = noisyText('0,4000 А'); assert.match(s, /^0,\d{4} А$/);
  assert.equal(noisyText('5 Ом'), '5 Ом'); assert.equal(noisyText('0 / 5'), '0 / 5'); assert.equal(noisyText('? Н'), '? Н');
  assert.equal(noisyText('1,00 м', new Set(['1,00'])), '1,00 м'); setReal(false);
});
test('an assignment survives its own link', () => {
  const t = { i: 'ab1', t: 'Ом заңы — 8 «А»', c: '8 А', d: '2027-01-15', a: 'Мұғалім', n: 'Үш рет~өлшеңіз', r: 4, l: ['8-5-9', '10-3c-1'] };
  assert.deepEqual(decodeTask(encodeTask(t)), { ...t, n: 'Үш рет-өлшеңіз' }); assert.equal(decodeTask('xx%%'), null); assert.equal(decodeTask('abcd'), null);
});
