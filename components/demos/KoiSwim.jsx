'use client';

import { useEffect, useRef, useState } from 'react';
import { body, drawKoi, makeFish, swim } from '../KoiPond';
import SegmentedSwitch from '../SegmentedSwitch';

const W = 600, H = 300;
const PATHS = ['M1 10C5 1 17 1 21 10', 'M1 10C9 10 14 8 14 4.5C14 1 8 1 8 4.5C8 8 13 10 21 10', 'M1 2H16C21 2 21 10 16 10H5'];
const MODES = [
  { id: 'koi', label: 'both rules', bend: 0.11, turning: 0.45, note: 'Wide, unhurried arcs; the body curves but never folds.' },
  { id: 'no-turn', label: 'no turning circle', bend: 0.11, turning: 0.04, note: 'It can turn on the spot, so it wheels round in tight little loops.' },
  { id: 'no-bend', label: 'no bend limit', bend: Math.PI, turning: 0.04, note: 'Nothing stops the spine folding: the tail follows the head straight back down its own body.' },
];

export default function KoiSwim() {
  const ref = useRef(null);
  const koi = useRef(null);
  const [mode, setMode] = useState(MODES[0]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    koi.current = makeFish({ x: 150, y: 80, w: W - 300, h: H - 160 }, 0, 150);
    let raf, last = performance.now(), t = 0;
    const draw = () => {
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);
      drawKoi(ctx, koi.current, body(koi.current), () => 1);
    };
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      t += dt;
      swim(koi.current, t, dt);
      draw();
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      } else draw();
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!koi.current) return;
    koi.current.bend = mode.bend;
    koi.current.turning = mode.turning;
  }, [mode]);

  return (
    <figure className="not-prose my-8">
      <div className="rounded-md border border-line bg-paper overflow-hidden">
        <canvas ref={ref} className="block w-full h-auto" style={{ aspectRatio: `${W} / ${H}` }} aria-label={`A koi swimming: ${mode.note}`} role="img" />
      </div>
      <SegmentedSwitch
        className="mt-4 max-w-full"
        label="Swimming rules"
        icons={PATHS}
        options={MODES.map((m) => m.label)}
        value={mode.label}
        onChange={(l) => setMode(MODES.find((m) => m.label === l))}
      />
      <figcaption className="font-mono text-xs text-mute mt-2">{mode.note}</figcaption>
    </figure>
  );
}
