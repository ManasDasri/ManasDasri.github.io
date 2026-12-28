'use client';

import { useEffect, useRef, useState } from 'react';

function float(canvas, count, calm) {
  const g = canvas.getContext('2d'), now = count.toLocaleString('en'), before = (count - 1).toLocaleString('en').padStart(now.length);
  const digits = [...now].map((to, i) => ({ to, char: calm ? to : before[i], y: 0, v: 0, sink: false }));
  let width, height, size, line, font, frame = 0, last = 0, met = calm, under;
  const wave = (x, t) => Math.sin(x * 0.026 + t * 1.3) * 2.6 + Math.sin(x * 0.011 - t * 0.8) * 2;
  const lay = () => {
    const dpr = Math.min(devicePixelRatio, 2);
    ({ clientWidth: width, clientHeight: height } = canvas);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    font = (px) => `700 ${px}px ${getComputedStyle(canvas).fontFamily}`;
    g.font = font(100);
    const gap = 0.05, wide = digits.reduce((sum, d) => sum + (d.w = g.measureText(d.to).width / 100 + gap), 0);
    size = Math.min(height * 0.72, (width * 0.8) / wide);
    line = height * 0.68;
    digits.reduce((x, d) => { d.x = x + (d.w * size) / 2; return x + d.w * size; }, (width - wide * size) / 2);
    paint(last / 1000);
  };
  const sea = (t, below) => {
    g.beginPath();
    for (let x = 0; x <= width; x += 4) g.lineTo(x, line + wave(x, t));
    if (below === undefined) return;
    g.lineTo(width, below ? height : 0);
    g.lineTo(0, below ? height : 0);
  };
  const paint = (t) => {
    const css = getComputedStyle(canvas), ink = (name, a) => `rgb(${css.getPropertyValue(name)} / ${a})`;
    g.clearRect(0, 0, width, height);
    g.font = font(size);
    g.textAlign = 'center';
    [false, true].forEach((below) => {
      g.save();
      sea(t, below);
      g.clip();
      digits.forEach((d) => {
        g.save();
        g.translate(d.x, line + wave(d.x, t) + d.y);
        g.rotate(Math.atan((wave(d.x + 8, t) - wave(d.x - 8, t)) / 16) * 0.8);
        g.fillStyle = below ? ink('--c-pop', 0.26 * Math.max(0, 1 - Math.max(0, d.y) / (size * 0.5))) : ink('--c-text', 1);
        g.fillText(d.char, 0, size * 0.2);
        g.restore();
      });
      g.restore();
    });
    const fade = g.createLinearGradient(0, 0, width, 0);
    [0, 0.25, 0.75, 1].forEach((at, i) => fade.addColorStop(at, ink('--c-pop', i % 3 ? 0.8 : 0)));
    g.strokeStyle = fade;
    g.lineWidth = 1.5;
    sea(t);
    g.stroke();
  };
  const step = (time) => {
    const dt = Math.min(0.032, (time - last) / 1000);
    last = time;
    digits.forEach((d) => {
      d.v += (((d.sink ? size * 1.15 : 0) - d.y) * 60 - d.v * 4.5) * dt;
      d.y += d.v * dt;
      if (d.sink && d.y > size) Object.assign(d, { sink: false, char: d.to });
    });
    paint(time / 1000);
    frame = requestAnimationFrame(step);
  };
  lay();
  return {
    lay,
    swim() { if (!calm && !frame) { last = performance.now(); frame = requestAnimationFrame(step); } },
    rest() { cancelAnimationFrame(frame); frame = 0; },
    meet() { if (!met) { met = true; digits.forEach((d) => { d.sink = d.char !== d.to; }); } },
    poke(x) {
      const d = digits.find((one) => Math.abs(one.x - x) < (one.w * size) / 2);
      if (d && d !== under && !calm) d.v += size * 5;
      under = d;
    },
  };
}

export default function ViewCount() {
  const canvas = useRef(null), water = useRef(null);
  const [count, setCount] = useState(0);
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
    document.fonts.load(`700 40px ${getComputedStyle(el).fontFamily}`, '0123456789').catch(() => {}).then(() => {
      if (gone) return;
      const s = (water.current = float(el, count, matchMedia('(prefers-reduced-motion: reduce)').matches));
      const io = new IntersectionObserver(([e]) => {
        clearTimeout(timer);
        if (!e.isIntersecting) return s.rest();
        s.swim();
        timer = setTimeout(s.meet, 1100);
      }, { threshold: 0.6 });
      io.observe(el);
      addEventListener('theme-change', s.lay);
      addEventListener('resize', s.lay);
      off = () => { io.disconnect(); s.rest(); removeEventListener('theme-change', s.lay); removeEventListener('resize', s.lay); };
    });
    return () => { gone = true; clearTimeout(timer); off?.(); };
  }, [count]);
  if (!count) return null;
  const poke = (e) => water.current?.poke(e.nativeEvent.offsetX), leave = () => water.current?.poke(-999);
  return (
    <p className="tally">
      <canvas ref={canvas} role="img" aria-label={count.toLocaleString('en')} onPointerMove={poke} onPointerDown={poke} onPointerLeave={leave} onPointerCancel={leave} />
      <small>views, counting you</small>
    </p>
  );
}
