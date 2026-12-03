// A soft linear mechanical keyboard: real Cherry MX Red presses and releases, recorded by
// handygaber (freesound.org/s/499773, CC0) and cut into single keys by Mechanify
// (github.com/abraraltaf92/mechanify). The most even ten presses and six releases are in one
// file, public/sounds/keys.wav, with the treble rounded off. Each key picks one at random and
// varies it slightly; space and enter play a touch lower, like stabilized keys.
const CLIPS = {"down": [[0.0, 0.1138], [0.1437, 0.1246], [0.2984, 0.13], [0.4584, 0.13], [0.6184, 0.1218], [0.7702, 0.0954], [0.8956, 0.1265], [1.0521, 0.1025], [1.1846, 0.0898], [1.3044, 0.1037]], "up": [[1.4381, 0.1135], [1.5816, 0.13], [1.7416, 0.13], [1.9016, 0.0459], [1.9775, 0.0759], [2.0833, 0.1026]]};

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
  const list = up ? CLIPS.up : CLIPS.down;
  const [start, dur] = list[Math.floor(Math.random() * list.length)];
  const src = c.createBufferSource();
  src.buffer = buf;
  src.playbackRate.value = (key === ' ' || key === 'Enter' ? 0.88 : 1) * (1 + (Math.random() - 0.5) * 0.06);
  const g = c.createGain();
  g.gain.value = up ? 0.3 : 0.55;
  src.connect(g).connect(dest);
  src.start(t, start, dur);
}

// A small bubble pop for the theme switch: a sine that slides up and fades, higher for
// light than for dark. Made on the fly, so there's nothing to load.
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
