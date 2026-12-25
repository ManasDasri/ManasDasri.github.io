import assert from 'node:assert/strict';
import { hourIn, skyAt } from './sky.js';

for (let h = 0; h < 24; h += 0.1) {
  const { colors, night } = skyAt(h);
  assert.equal(colors.length, 15);
  assert.ok([...colors, night].every((c) => c >= 0 && c <= 1), `out of range at ${h}`);
}
assert.equal(skyAt(2).night, 1);
assert.equal(skyAt(12).night, 0);
assert.equal(hourIn('Asia/Kolkata', new Date('2026-12-25T18:30:00Z')), 0);
assert.equal(hourIn('Asia/Kolkata', new Date('2026-12-25T07:00:00Z')), 12.5);
