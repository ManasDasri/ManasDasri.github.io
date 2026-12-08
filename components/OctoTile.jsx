'use client';

import { useEffect, useRef } from 'react';
import { cssColor } from '@/lib/themes';

// The tile for a project that's only its source: GitHub's octocat on a dot grid. Hover and the
// grid comes to it: the nearest dots lift off and stream in, gathering into a big octocat made
// of dots, which holds still, catches a pink shimmer now and then, and parts round the pointer.
// Leave and every dot flies home.

// GitHub's mark; the cat is the hole in it, cut out by drawing the mark over a disc
const MARK_D = 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z';
const GRID = 10, GAP = 5.6; // the tile's dot spacing; the spacing of the dots in the big cat

function drawCat(c, mark, colour, size) {
  c.save();
  c.scale(size / 16, size / 16);
  c.beginPath(); c.arc(8, 8, 8, 0, Math.PI * 2); c.clip();
  c.fillStyle = colour;
  c.fillRect(0, 0, 16, 15.3);
  c.globalCompositeOperation = 'destination-out';
  c.fill(mark);
  c.restore();
}

export default function OctoTile() {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current, ctx = el.getContext('2d');
    const card = el.closest('a') ?? el;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const MARK = new Path2D(MARK_D); // Path2D only exists in the browser
    let W = 0, H = 0, raf = 0, last = 0, t = 0, on = 0, goal = 0;
    let px = -1e3, py = -1e3, ink, faint, pink;
    let dots = [], sprite = null; // every grid dot: where it lives, where it's going, where it is

    const colours = () => { ink = cssColor('text', 0.9); faint = cssColor('text', 0.18); pink = cssColor('pop'); };

    // the big cat's dots: sample the mascot's shape on a fine grid
    const catPoints = (size) => {
      const c = document.createElement('canvas');
      c.width = c.height = Math.ceil(size);
      const g = c.getContext('2d');
      drawCat(g, MARK, '#000', size);
      const data = g.getImageData(0, 0, c.width, c.height).data, pts = [];
      for (let y = GAP / 2; y < size; y += GAP) for (let x = GAP / 2; x < size; x += GAP) {
        if (data[(Math.floor(y) * c.width + Math.floor(x)) * 4 + 3] > 128) pts.push([x - size / 2, y - size / 2]);
      }
      return pts;
    };

    const size = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      W = el.clientWidth; H = el.clientHeight;
      el.width = W * dpr; el.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      colours();
      const cx = W / 2, cy = H / 2;
      dots = [];
      for (let y = GRID / 2; y < H; y += GRID) for (let x = GRID / 2; x < W; x += GRID) dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, tx: null, ty: 0, delay: 0 });
      // pair the cat's points with the grid dots nearest the middle, both in angle order, so the
      // dots flow inward without crossing much
      const pts = catPoints(Math.min(H * 0.8, W * 0.55));
      const ang = (x, y) => Math.atan2(y, x);
      const near = [...dots].sort((a, b) => Math.hypot(a.hx - cx, a.hy - cy) - Math.hypot(b.hx - cx, b.hy - cy)).slice(0, pts.length);
      near.sort((a, b) => ang(a.hx - cx, a.hy - cy) - ang(b.hx - cx, b.hy - cy));
      pts.sort((a, b) => ang(a[0], a[1]) - ang(b[0], b[1]));
      near.forEach((d, i) => { d.tx = pts[i][0]; d.ty = pts[i][1]; d.delay = Math.hypot(d.hx - cx, d.hy - cy) / Math.hypot(cx, cy) * 0.35; });
      draw();
    };

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2;
      // the small mascot sits in the middle at rest and fades as the dots arrive
      if (on < 0.6) {
        ctx.globalAlpha = 1 - on / 0.6;
        if (!sprite || sprite.ink !== ink) {
          sprite = document.createElement('canvas');
          sprite.width = sprite.height = 96;
          sprite.ink = ink;
          drawCat(sprite.getContext('2d'), MARK, ink, 96);
        }
        ctx.drawImage(sprite, cx - 24, cy - 24, 48, 48);
        ctx.globalAlpha = 1;
      }
      const sweep = (t * 0.45) % 2.4 - 0.7; // the shimmer's position across the cat, now and then
      for (const d of dots) {
        const cat = d.tx !== null;
        const k = cat ? Math.max(0, Math.min(1, (on - d.delay) / (1 - d.delay))) : 0;
        if (cat && k > 0.02) {
          const glow = Math.max(0, 1 - Math.abs((d.tx + d.ty * 0.4) / (H * 0.8) + 0.5 - sweep) * 5); // a diagonal band across the cat
          ctx.fillStyle = glow > 0.3 ? pink : ink;
          ctx.globalAlpha = 0.35 + 0.65 * k;
          ctx.beginPath(); ctx.arc(d.x, d.y, 1 + 0.9 * k + glow * 0.6, 0, Math.PI * 2); ctx.fill();
        } else if (!cat || k <= 0.02) {
          ctx.fillStyle = faint;
          ctx.globalAlpha = cat ? 1 : 1 - on * 0.5;
          ctx.fillRect(d.x - 1, d.y - 1, 2, 2);
        }
      }
      ctx.globalAlpha = 1;
    }

    const frame = (now) => {
      raf = 0;
      const dt = last ? Math.min(0.033, (now - last) / 1000) : 1 / 60;
      last = now;
      t += dt;
      on += (goal - on) * Math.min(1, dt * (goal ? 1.6 : 2.6));
      const cx = W / 2, cy = H / 2;
      let moving = false;
      for (const d of dots) {
        const cat = d.tx !== null;
        const k = cat ? Math.max(0, Math.min(1, (on - d.delay) / (1 - d.delay))) : 0;
        let gx = d.hx, gy = d.hy;
        if (cat) {
          const e = k * k * (3 - 2 * k);
          gx = d.hx + (cx + d.tx - d.hx) * e;
          gy = d.hy + (cy + d.ty - d.hy) * e;
          // a swirl on the way in, gone once it lands
          const sw = Math.sin(e * Math.PI) * 14;
          gx += -(d.hy - cy) / H * sw; gy += (d.hx - cx) / W * sw;
        } else if (on > 0.01) {
          // the dots left behind are nudged outward, making room
          const dx = d.hx - cx, dy = d.hy - cy, r = Math.hypot(dx, dy) || 1;
          gx += (dx / r) * 4 * on; gy += (dy / r) * 4 * on;
        }
        // the pointer parts them
        const qx = d.x - px, qy = d.y - py, q = qx * qx + qy * qy;
        if (q < 900) { const f = (1 - Math.sqrt(q) / 30) * 9; gx += (qx / (Math.sqrt(q) || 1)) * f; gy += (qy / (Math.sqrt(q) || 1)) * f; }
        d.vx += ((gx - d.x) * 140 - d.vx * 16) * dt;
        d.vy += ((gy - d.y) * 140 - d.vy * 16) * dt;
        d.x += d.vx * dt; d.y += d.vy * dt;
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.5 || Math.abs(gx - d.x) + Math.abs(gy - d.y) > 0.3) moving = true;
      }
      draw();
      if (goal || on > 0.003 || moving) raf = requestAnimationFrame(frame);
      else { on = 0; last = 0; for (const d of dots) { d.x = d.hx; d.y = d.hy; d.vx = d.vy = 0; } draw(); }
    };
    const go = () => { if (!raf && !reduced) raf = requestAnimationFrame(frame); };
    const enter = () => { goal = 1; go(); };
    const move = (e) => { const r = el.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; };
    const leave = () => { goal = 0; px = py = -1e3; go(); };

    const ro = new ResizeObserver(size);
    ro.observe(el);
    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', leave);
    card.addEventListener('focus', enter);
    card.addEventListener('blur', leave);
    const recolour = () => { colours(); draw(); };
    window.addEventListener('theme-change', recolour);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerleave', leave);
      card.removeEventListener('focus', enter);
      card.removeEventListener('blur', leave);
      window.removeEventListener('theme-change', recolour);
    };
  }, []);

  // the canvas draws the dot grid itself, so the dots can move
  return <canvas ref={canvas} aria-hidden="true" className="on block w-full h-full" />;
}
