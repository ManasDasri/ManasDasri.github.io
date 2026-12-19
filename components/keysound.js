const CLIPS = {"down": [[0.0, 0.13], [0.15, 0.105], [0.275, 0.095], [0.39, 0.093], [0.503, 0.122], [0.645, 0.13], [0.795, 0.13], [0.945, 0.106], [1.071, 0.13], [1.221, 0.13]], "big": [[1.371, 0.119], [1.51, 0.109], [1.639, 0.13], [1.789, 0.13]], "up": [[1.939, 0.115], [2.074, 0.115], [2.209, 0.115], [2.344, 0.115], [2.479, 0.115], [2.614, 0.115]], "bigUp": [[2.749, 0.115], [2.884, 0.115], [3.019, 0.115], [3.154, 0.115]]};

let buf, loading;
export function loadKeys(c) {
  loading ??= fetch('/sounds/keys.wav')
    .then((r) => r.arrayBuffer())
    .then((a) => c.decodeAudioData(a))
    .then((b) => (buf = b))
    .catch(() => (loading = null));
  return loading;
}

export function keySound(c, dest, t, key, up = false) {
  if (!buf) return;
  const big = [' ', 'Enter', 'Backspace'].includes(key);
  const list = CLIPS[big ? (up ? 'bigUp' : 'big') : up ? 'up' : 'down'];
  const [start, dur] = list[Math.floor(Math.random() * list.length)];
  const src = c.createBufferSource();
  src.buffer = buf;
  src.playbackRate.value = 1 + (Math.random() - 0.5) * 0.06;
  const g = c.createGain();
  g.gain.value = up ? 0.3 : 0.55;
  src.connect(g).connect(dest);
  src.start(t, start, dur);
}

let room;
export function flick(on) {
  try {
    const c = (room ??= new AudioContext()), t = c.currentTime + 0.005, pitch = on ? 1 : 0.84;
    c.resume();
    const hiss = c.createBuffer(1, c.sampleRate * 0.1, c.sampleRate), d = hiss.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const snap = (at, type, freq, q, loud, long) => {
      const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      src.buffer = hiss;
      f.type = type;
      f.frequency.value = freq * pitch;
      f.Q.value = q;
      g.gain.setValueAtTime(loud, t + at);
      g.gain.exponentialRampToValueAtTime(0.0001, t + at + long);
      src.connect(f).connect(g).connect(c.destination);
      src.start(t + at, 0, long);
    };
    snap(0, 'bandpass', 3800, 1.4, 0.35, 0.007);
    snap(0.02, 'bandpass', 2300, 0.9, 0.95, 0.02);
    snap(0.022, 'highpass', 5200, 0.7, 0.2, 0.05);
    const body = c.createOscillator(), g = c.createGain();
    body.frequency.setValueAtTime(230 * pitch, t + 0.02);
    body.frequency.exponentialRampToValueAtTime(110 * pitch, t + 0.055);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.setValueAtTime(0.3, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    body.connect(g).connect(c.destination);
    body.start(t + 0.02);
    body.stop(t + 0.065);
  } catch {}
}
