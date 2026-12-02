// A calm mechanical keyboard, synthesized: think lubed linear switches on a foam-filled board.
// Each press is a muted "thock" (a resonant knock low in the mids, a soft thump under it and
// a short dull tap on top), everything through a gentle low-pass so nothing is sharp. The key
// coming back up is a faint tick. Space and enter are deeper, like stabilized keys.
let noiseBuf;
function noise(c) {
  if (!noiseBuf || noiseBuf.sampleRate !== c.sampleRate) {
    noiseBuf = c.createBuffer(1, Math.floor(c.sampleRate * 0.25), c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}
function env(c, t, peak, len) {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  return g;
}
function burst(c, out, t, freq, q, peak, len, rate = 1) {
  const n = c.createBufferSource();
  n.buffer = noise(c);
  n.playbackRate.value = rate;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq;
  f.Q.value = q;
  n.connect(f).connect(env(c, t, peak, len)).connect(out);
  n.start(t, Math.random() * 0.15);
  n.stop(t + len + 0.02);
}

export function keySound(c, dest, t, key, up = false) {
  const r = 1 + (Math.random() - 0.5) * 0.08;
  const deep = key === ' ' || key === 'Enter';
  const out = c.createBiquadFilter();
  out.type = 'lowpass';
  out.frequency.value = 2200;
  const vol = c.createGain();
  vol.gain.value = up ? 0.12 : deep ? 0.5 : 0.42;
  out.connect(vol).connect(dest);
  if (up) return burst(c, out, t, 1500 * r, 1, 0.5, 0.014);
  burst(c, out, t, (deep ? 750 : 1100) * r, 0.8, 0.35, 0.016);
  burst(c, out, t, (deep ? 215 : 330) * r, 6, 1.6, deep ? 0.1 : 0.065);
  const o = c.createOscillator();
  o.type = 'sine';
  const f = (deep ? 105 : 150) * r;
  o.frequency.setValueAtTime(f * 1.4, t);
  o.frequency.exponentialRampToValueAtTime(f, t + 0.015);
  o.connect(env(c, t, 0.45, deep ? 0.07 : 0.045)).connect(out);
  o.start(t);
  o.stop(t + 0.12);
}
