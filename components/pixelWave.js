import { cssColor } from '@/lib/themes';

// A wave of square pixels rippling out from a point, that builds one screen out of another.
// It masks `el` (AI mode's dialog) cell by cell: show grows each cell of it in from a dot, hide
// punches each cell out, so whatever is beneath (the site) shows through. Each cell flashes
// cobalt on `front` (a canvas under `el`) as the wave passes. A little noise in the timing keeps
// the front ragged, like a dissolve. Resolves with el fully shown or hidden; call unmask(el) after.
const CELL = 26; // css px
const SUB = 8; // mask px per cell: the mask is drawn small and scaled up, pixelated
const SPREAD = 0.7; // how much of the run the wave takes to cross; the rest is each pixel's pop
const NOISE = 0.16;

export function pixelReveal(el, { show, from, front, duration = 700 }) {
  const w = innerWidth, h = innerHeight;
  const cols = Math.ceil(w / CELL), rows = Math.ceil(h / CELL);
  const mask = document.createElement('canvas');
  mask.width = cols * SUB;
  mask.height = rows * SUB;
  const m = mask.getContext('2d');
  m.fillStyle = '#000';

  const dpr = Math.min(2, devicePixelRatio || 1);
  front.width = w * dpr;
  front.height = h * dpr;
  front.style.display = 'block';
  const f = front.getContext('2d');
  f.scale(dpr, dpr);
  f.fillStyle = cssColor('pop');

  const ox = from?.x ?? w - 40, oy = from?.y ?? 24;
  const far = Math.max(Math.hypot(ox, oy), Math.hypot(w - ox, oy), Math.hypot(ox, h - oy), Math.hypot(w - ox, h - oy));
  const cells = [];
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const d = Math.hypot((q + 0.5) * CELL - ox, (r + 0.5) * CELL - oy) / far;
    cells.push([q, r, d * SPREAD + Math.random() * NOISE]);
  }
  const grow = 1 - SPREAD - NOISE * 0.5; // time a pixel takes to turn over

  const paint = (t) => {
    m.clearRect(0, 0, mask.width, mask.height);
    if (!show) m.fillRect(0, 0, mask.width, mask.height);
    f.clearRect(0, 0, w, h);
    for (const [q, r, at] of cells) {
      const k = Math.max(0, Math.min(1, (t - at) / grow)); // 0 → 1 as the wave turns this cell over
      if (k <= 0) continue;
      const s = k < 1 ? SUB * (0.25 + 0.75 * k) : SUB; // a dot that grows into the full square
      const x = q * SUB + (SUB - s) / 2, y = r * SUB + (SUB - s) / 2;
      show ? m.fillRect(x, y, s, s) : m.clearRect(x, y, s, s);
      if (k < 1) {
        f.globalAlpha = 1 - k; // cobalt as it turns over, fading to what's there
        f.fillRect(q * CELL, r * CELL, CELL, CELL);
      }
    }
    f.globalAlpha = 1;
    const url = `url(${mask.toDataURL()})`;
    el.style.maskImage = el.style.webkitMaskImage = url;
  };

  Object.assign(el.style, { maskSize: `${cols * CELL}px ${rows * CELL}px`, maskRepeat: 'no-repeat', maskPosition: '0 0', imageRendering: 'pixelated' });
  el.style.webkitMaskSize = el.style.maskSize;
  el.style.webkitMaskRepeat = 'no-repeat';
  el.classList.add('sweeping');
  paint(0); // before the first frame, so a dialog opening starts hidden

  return new Promise((done) => {
    const t0 = performance.now();
    const frame = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      paint(t);
      if (t < 1) return requestAnimationFrame(frame);
      f.clearRect(0, 0, w, h);
      front.style.display = 'none';
      done();
    };
    requestAnimationFrame(frame);
  });
}

export function unmask(el) {
  el.classList.remove('sweeping');
  for (const p of ['maskImage', 'webkitMaskImage', 'maskSize', 'webkitMaskSize', 'maskRepeat', 'webkitMaskRepeat', 'maskPosition', 'imageRendering']) el.style[p] = '';
}
