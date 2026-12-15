import assert from 'node:assert';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('./seal.js', import.meta.url), 'utf8');
const { sealRings, ringPath } = await import(`data:text/javascript,${encodeURIComponent(src)}`);
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const seen = new Set();
for (let i = 0; i < 5000; i++) {
  const rings = sealRings(`name ${i}`);
  seen.add(JSON.stringify(rings));
  for (const r of rings) {
    assert.equal(gcd(r.lobes, r.waves), 1);
    assert(r.mid + r.lobe + r.swing <= 101.01 && r.mid - r.lobe - r.swing >= 20, JSON.stringify(r));
  }
}
assert.equal(seen.size, 5000);
assert.deepEqual(sealRings(' Sprout'), sealRings('sprout'));
for (const odd of ['', '日本語', '🪷']) assert(!ringPath(sealRings(odd)[0]).includes('NaN'));
console.log('seal ok');
