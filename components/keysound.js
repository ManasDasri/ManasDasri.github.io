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

let pop;
export function bubble(up = true) {
  try {
    pop ??= new AudioContext();
    pop.resume();
    const t = pop.currentTime + 0.005;
    const o = pop.createOscillator();
    const g = pop.createGain();
    const f = up ? 520 : 360;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 2.4, t + 0.06);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g).connect(pop.destination);
    o.start(t);
    o.stop(t + 0.13);
  } catch {}
}
