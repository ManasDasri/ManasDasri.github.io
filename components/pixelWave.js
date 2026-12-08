import { cssColor } from '@/lib/themes';

const CELL = 26;
const SUB = 8;
const SPREAD = 0.7;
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
  const grow = 1 - SPREAD - NOISE * 0.5;

  const paint = (t) => {
    m.clearRect(0, 0, mask.width, mask.height);
    if (!show) m.fillRect(0, 0, mask.width, mask.height);
    f.clearRect(0, 0, w, h);
    for (const [q, r, at] of cells) {
      const k = Math.max(0, Math.min(1, (t - at) / grow));
      if (k <= 0) continue;
      const s = k < 1 ? SUB * (0.25 + 0.75 * k) : SUB;
      const x = q * SUB + (SUB - s) / 2, y = r * SUB + (SUB - s) / 2;
      show ? m.fillRect(x, y, s, s) : m.clearRect(x, y, s, s);
      if (k < 1) {
        f.globalAlpha = 1 - k;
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
  paint(0);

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
