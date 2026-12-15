const gcd = (a, b) => (b ? gcd(b, a % b) : a);

function dice(text) {
  let h = 2166136261;
  for (const ch of text.trim().toLowerCase()) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sealRings(name) {
  const roll = dice(name);
  const between = (a, b) => a + roll() * (b - a);
  const whole = (a, b) => Math.floor(between(a, b + 1));
  const weave = (lobes, a, b) => {
    let w = whole(a, b);
    while (gcd(w, lobes) > 1 || w === 1) w++;
    return w;
  };
  const lobes = whole(8, 18);
  const lobe = between(4, 10);
  const swing = between(11, 30);
  const mid = 101 - lobe - swing;
  const outer = { lobes, waves: weave(lobes, 5, 23), mid, lobe, swing };
  const edge = Math.max(46, mid - swing - lobe + 5);
  const inLobes = whole(7, 14);
  const inLobe = between(1.5, 4);
  const inSwing = between(5, Math.min(13, (edge - 24) / 2 - inLobe));
  return [outer, { lobes: inLobes, waves: weave(inLobes, 4, 15), mid: edge - inLobe - inSwing, lobe: inLobe, swing: inSwing }];
}

export function ringPath({ lobes, waves, mid, lobe, swing }, detail = 18) {
  const steps = Math.max(lobes, waves) * detail;
  let d = '';
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const r = mid + lobe * Math.cos(lobes * a) + swing * Math.cos(waves * a);
    d += `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  }
  return `${d}Z`;
}
