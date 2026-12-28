'use client';

import { useEffect, useRef, useState } from 'react';

const MOST = 6000, REACH = 38, GOLD = '#d99a2b';

function spell(count, total, width, height, font) {
  const page = document.createElement('canvas');
  page.width = Math.ceil(width);
  page.height = Math.ceil(height);
  const g = page.getContext('2d', { willReadFrequently: true }), text = count.toLocaleString('en');
  g.font = `800 100px ${font}`;
  const size = Math.min((100 * width * 0.94) / g.measureText(text).width, height * 0.9);
  g.font = `800 ${size}px ${font}`;
  g.textAlign = 'center';
  g.fillText(text, width / 2, height / 2 + size * 0.36);
  const { data } = g.getImageData(0, 0, page.width, page.height);
  let area = 0;
  for (let i = 3; i < data.length; i += 4) area += data[i] > 127;
  const grid = (gap, ox, oy) => {
    const found = [];
    for (let y = oy * gap; y < height; y += gap) for (let x = ox * gap; x < width; x += gap) if (data[((y | 0) * page.width + (x | 0)) * 4 + 3] > 127) found.push([x, y]);
    return found;
  };
  let best;
  for (let gap = Math.sqrt(area / total) * 1.06; ; gap *= 0.995) {
    for (let n = 0; n < 16; n++) {
      const found = grid(gap, (n % 4) / 4, (n >> 2) / 4);
      if (found.length >= total && (!best || found.length < best.dots.length)) best = { gap, dots: found };
      if (found.length === total) return best;
    }
    if (best) break;
  }
  const extra = best.dots.length - total, skip = new Set(Array.from({ length: extra }, (_, i) => Math.floor(((i + 0.5) * best.dots.length) / extra)));
  return { gap: best.gap, dots: best.dots.filter((_, i) => !skip.has(i)) };
}

function sand(canvas, count, total, calm) {
  const g = canvas.getContext('2d'), mouse = { x: -999, y: -999 };
  let dots = [], gap, width, height, frame, last = 0, met = 0, home = calm;
  const paint = () => {
    const dpr = Math.min(devicePixelRatio, 2), css = getComputedStyle(canvas);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.scale(dpr, dpr);
    const dab = (d, r) => { g.moveTo(d.x + r, d.y); g.arc(d.x, d.y, r, 0, 7); };
    g.fillStyle = `rgb(${css.getPropertyValue('--c-pop')} / ${home ? 0.92 : 0.45})`;
    g.beginPath();
    dots.forEach((d) => { if (!d.you) dab(d, gap * 0.37); });
    g.fill();
    const you = dots.find((d) => d.you);
    if (!home || you.y < 0) return;
    g.fillStyle = GOLD;
    g.beginPath();
    dab(you, Math.max(gap * 0.62, 2.6));
    g.fill();
  };
  const step = (now) => {
    const dt = Math.min(0.032, (now - last) / 1000 || 0.016), since = (now - met) / 1000;
    last = now;
    let busy = since < 2.6;
    dots.forEach((d) => {
      if (since < d.wait) return;
      const px = d.x - mouse.x, py = d.y - mouse.y, far = Math.hypot(px, py) || 1, push = far < REACH ? (1 - far / REACH) * 2600 : 0;
      d.vx += ((d.hx - d.x) * 46 + (px / far) * push - d.vx * 11) * dt;
      d.vy += ((d.hy - d.y) * 46 + (py / far) * push - d.vy * 11) * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (Math.abs(d.vx) + Math.abs(d.vy) > 0.6) busy = true;
    });
    paint();
    frame = busy ? requestAnimationFrame(step) : 0;
  };
  const wake = () => { if (home && !calm && !frame) { last = performance.now(); frame = requestAnimationFrame(step); } };
  const lay = () => {
    if (canvas.clientWidth === width) return;
    ({ clientWidth: width, clientHeight: height } = canvas);
    const word = spell(count, total, width, height, getComputedStyle(canvas).fontFamily), right = Math.max(...word.dots.map(([x]) => x));
    gap = word.gap;
    const you = word.dots.reduce((a, b) => (a[1] + (right - a[0]) * 0.5 <= b[1] + (right - b[0]) * 0.5 ? a : b));
    dots = word.dots.map((spot) => {
      const [hx, hy] = spot, mine = spot === you;
      const x = home ? hx : mine ? hx : Math.random() * width, y = home ? hy : mine ? -12 : height * (0.5 + (Math.random() + Math.random() - 1) * 0.5);
      return { hx, hy, x, y, vx: 0, vy: 0, you: mine, wait: mine ? 1.5 : Math.random() * 0.35 };
    });
    paint();
  };
  lay();
  return {
    paint, lay,
    meet() { if (!home) { home = true; met = performance.now(); wake(); } },
    touch(x, y) { Object.assign(mouse, { x, y }); wake(); },
    stop: () => cancelAnimationFrame(frame),
  };
}

export default function ViewCount() {
  const canvas = useRef(null), beach = useRef(null);
  const [count, setCount] = useState(0);
  const each = Math.ceil(count / MOST), views = count.toLocaleString('en');
  useEffect(() => {
    fetch('https://manas049.goatcounter.com/counter/TOTAL.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.count && setCount(+String(d.count).replace(/\D/g, '')))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!count) return;
    let timer, off, gone;
    const el = canvas.current;
    document.fonts.load(`800 40px ${getComputedStyle(el).fontFamily}`, '0123456789').catch(() => {}).then(() => {
      if (gone) return;
      const s = (beach.current = sand(el, count, Math.ceil(count / each), matchMedia('(prefers-reduced-motion: reduce)').matches));
      const io = new IntersectionObserver(([e]) => {
        clearTimeout(timer);
        if (e.isIntersecting) timer = setTimeout(s.meet, 450);
      }, { threshold: 0.8 });
      io.observe(el);
      addEventListener('theme-change', s.paint);
      addEventListener('resize', s.lay);
      off = () => { io.disconnect(); s.stop(); removeEventListener('theme-change', s.paint); removeEventListener('resize', s.lay); };
    });
    return () => { gone = true; clearTimeout(timer); off?.(); };
  }, [count, each]);
  if (!count) return null;
  const touch = (e) => beach.current?.touch(e.nativeEvent.offsetX, e.nativeEvent.offsetY), leave = () => beach.current?.touch(-999, -999);
  return (
    <p className="tally">
      <canvas ref={canvas} aria-hidden="true" onPointerMove={touch} onPointerDown={touch} onPointerLeave={leave} onPointerUp={(e) => e.pointerType !== 'mouse' && leave()} onPointerCancel={leave} />
      <small>{views} views, one dot {each > 1 ? `for every ${each}` : 'each'}. The gold one is you.</small>
    </p>
  );
}
