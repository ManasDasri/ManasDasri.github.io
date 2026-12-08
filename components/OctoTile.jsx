'use client';

import { useEffect, useRef } from 'react';
import { cssColor } from '@/lib/themes';

// The tile for a project that's only its source: the GitHub mark on a dot grid. Hover the card
// and the dots become the sea: halftone waves roll in with pink crests, and the octocat drops
// onto a board and surfs them, following the pointer and leaning with the slope.
const CAT_D = 'M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5';
const GRID = 10;

export default function OctoTile() {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current, ctx = el.getContext('2d');
    const CAT = new Path2D(CAT_D); // Path2D only exists in the browser
    const card = el.closest('a') ?? el;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, raf = 0, last = 0, t = 0;
    let on = 0, goal = 0; // how far the sea has come in, 0 to 1
    let x = 0, aim = 0, vx = 0; // the surfer, and where the pointer wants it
    let ink, dot, pop;
    const spray = [];

    const colours = () => { ink = cssColor('text', 0.85); dot = cssColor('text', 0.18); pop = cssColor('pop'); };
    const size = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      W = el.clientWidth; H = el.clientHeight;
      el.width = W * dpr; el.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      x = aim = W / 2;
      colours();
      draw();
    };

    // the sea's surface at x: two swells moving right, scaled by how far in it is
    const amp = () => 13 * on;
    const level = () => H + 20 - (H * 0.4 + 20) * on;
    const surface = (px) => level() - amp() * (Math.sin(px * 0.035 - t * 2.4) + 0.45 * Math.sin(px * 0.081 - t * 3.7 + 1));

    function draw() {
      ctx.clearRect(0, 0, W, H);
      // the dot grid; under the surface each dot bobs and grows with the swell, the crest prints pink
      for (let gx = GRID / 2; gx < W; gx += GRID) {
        const s = surface(gx);
        for (let gy = GRID / 2; gy < H; gy += GRID) {
          const depth = gy - s;
          if (depth < -2 || on < 0.01) {
            ctx.fillStyle = dot;
            ctx.fillRect(gx - 1, gy - 1, 2, 2);
            continue;
          }
          const bob = Math.sin(gx * 0.05 + gy * 0.08 - t * 3) * 1.5 * on;
          const r = Math.max(0.8, 2.6 - depth * 0.04);
          ctx.beginPath();
          ctx.arc(gx, gy + bob, r, 0, Math.PI * 2);
          ctx.fillStyle = depth < 7 ? pop : ink;
          ctx.globalAlpha = depth < 7 ? 1 : Math.max(0.25, 0.75 - depth * 0.01);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // spray kicked up behind the board
      for (const p of spray) {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = pop;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // the octocat: on the dots at rest, on a board riding the swell when the sea is in
      const rest = { x: W / 2, y: H / 2 };
      const sy = surface(x), slope = (surface(x + 4) - surface(x - 4)) / 8;
      const cx = rest.x + (x - rest.x) * on, cy = rest.y + (sy - 18 - rest.y) * on;
      const lean = Math.atan(slope) * on + Math.max(-0.3, Math.min(0.3, vx * 0.0015)) * on;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(lean);
      if (on > 0.02) {
        // the board, pink, with an ink rail printed a hair off register
        ctx.globalAlpha = Math.min(1, on * 2);
        ctx.fillStyle = ink;
        ctx.beginPath(); ctx.ellipse(1.2, 21, 22, 3.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pop;
        ctx.beginPath(); ctx.ellipse(0, 20, 22, 3.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.translate(-24, -26);
      ctx.scale(2, 2);
      ctx.lineWidth = 1.75;
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.strokeStyle = ink;
      ctx.stroke(CAT);
      ctx.restore();
    }

    const frame = (now) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      t += dt;
      on += (goal - on) * Math.min(1, dt * (goal ? 2.2 : 4));
      const ax = (aim - x) * 9 - vx * 5; // a soft spring toward the pointer
      vx += ax * dt;
      x += vx * dt;
      if (on > 0.5 && Math.abs(vx) > 25 && Math.random() < 0.7) {
        spray.push({ x: x - Math.sign(vx) * 20, y: surface(x) - 2, vx: -vx * 0.15 + (Math.random() - 0.5) * 30, vy: -40 - Math.random() * 50, life: 1 });
      }
      for (const p of spray) { p.vy += 160 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * 1.8; }
      while (spray.length && spray[0].life <= 0) spray.shift();
      draw();
      if (goal || on > 0.005 || spray.length) raf = requestAnimationFrame(frame);
      else { on = 0; last = 0; x = aim = vx = 0; x = aim = W / 2; draw(); }
    };
    const go = () => { if (!raf && !reduced) raf = requestAnimationFrame(frame); };
    const enter = () => { goal = 1; go(); };
    const move = (e) => { const r = el.getBoundingClientRect(); aim = Math.max(30, Math.min(W - 30, e.clientX - r.left)); };
    const leave = () => { goal = 0; aim = W / 2; go(); };

    const ro = new ResizeObserver(size);
    ro.observe(el);
    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', leave);
    card.addEventListener('focus', enter);
    card.addEventListener('blur', leave);
    window.addEventListener('theme-change', size);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerleave', leave);
      card.removeEventListener('focus', enter);
      card.removeEventListener('blur', leave);
      window.removeEventListener('theme-change', size);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="block w-full h-full" />;
}
