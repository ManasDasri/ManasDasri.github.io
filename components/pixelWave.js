import { cssColor } from '@/lib/themes';

// A full-window wave of square pixels, rippling out from a point. 'in' fills the canvas
// pixel by pixel until it's solid ink; 'out' starts solid and clears in the same order. Each
// pixel arrives cobalt and settles to ink, and a little noise in the timing keeps the front
// ragged, like a dissolve. Resolves when done.
const CELL = 26; // css px
const SPREAD = 0.7; // how much of the run the wave takes to cross; the rest is each pixel's pop
const NOISE = 0.16;

export function pixelWave(canvas, { mode = 'in', from, duration = 620 } = {}) {
  const dpr = Math.min(2, devicePixelRatio || 1);
  const w = innerWidth, h = innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.display = 'block';
  const c = canvas.getContext('2d');
  c.scale(dpr, dpr);
  const ink = cssColor('text'), pop = cssColor('pop');
  const ox = from?.x ?? w - 40, oy = from?.y ?? 24;
  const far = Math.max(Math.hypot(ox, oy), Math.hypot(w - ox, oy), Math.hypot(ox, h - oy), Math.hypot(w - ox, h - oy));

  const cells = [];
  for (let y = 0; y < h; y += CELL) for (let x = 0; x < w; x += CELL) {
    const d = Math.hypot(x + CELL / 2 - ox, y + CELL / 2 - oy) / far;
    cells.push([x, y, d * SPREAD + Math.random() * NOISE]);
  }
  const pop1 = 1 - SPREAD - NOISE * 0.5; // time a pixel takes to grow

  return new Promise((done) => {
    const t0 = performance.now();
    const frame = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      c.clearRect(0, 0, w, h);
      for (const [x, y, at] of cells) {
        let k = Math.max(0, Math.min(1, (t - at) / pop1)); // 0 → 1 as this pixel arrives
        if (mode === 'out') k = 1 - k;
        if (k <= 0) continue;
        const s = CELL * (k < 1 ? 0.35 + 0.65 * k : 1) + 0.6; // a dot that grows into a full square
        c.fillStyle = mode === 'in' ? (k < 0.85 ? pop : ink) : k > 0.15 ? ink : pop;
        c.fillRect(x + (CELL - s) / 2, y + (CELL - s) / 2, s, s);
      }
      if (t < 1) requestAnimationFrame(frame);
      else done();
    };
    requestAnimationFrame(frame);
  });
}

export function clearWave(canvas) {
  canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  canvas.style.display = 'none';
}

// After a wave has covered the window: fill solid ink and fade it away to what's beneath.
export function fadeWave(canvas, duration = 320) {
  const c = canvas.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = cssColor('text');
  c.fillRect(0, 0, canvas.width, canvas.height);
  canvas.style.display = 'block';
  return canvas.animate([{ opacity: 1 }, { opacity: 0 }], { duration, easing: 'ease-out' }).finished.then(() => clearWave(canvas));
}
