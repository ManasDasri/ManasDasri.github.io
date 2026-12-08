'use client';

import { useEffect, useRef } from 'react';
import { loadKeys, keySound } from './keysound';

// A lamp's pull-cord hanging under the nav's bulb. Drag the bead down and let go: past the
// catch it clicks, the light switches, and the cord springs back with a little sway. A click
// or Enter on the bead gives it one short tug. `onPull` switches the theme.
const REST = 16; // px of cord at rest
const CATCH = 26; // how far down the bead must go to switch
const MAX = 70;

let ctx;
const click = (up) => {
  try {
    ctx ??= new AudioContext();
    loadKeys(ctx).then(() => keySound(ctx, ctx.destination, ctx.currentTime, 'Enter', up));
  } catch {}
};

export default function PullCord({ onPull, label }) {
  const cord = useRef(null), bead = useRef(null);
  const pull = useRef(onPull);
  pull.current = onPull; // the window listeners outlive renders, so they read the latest

  const s = useRef({ y: 0, vy: 0, a: 0, va: 0, drag: null, caught: false, raf: 0 });

  const draw = () => {
    const { y, a } = s.current;
    cord.current.style.height = `${REST + y}px`;
    cord.current.parentElement.style.transform = `rotate(${a}deg)`;
  };
  // the cord's stretch and its sway each ride a spring back to rest
  const step = () => {
    const st = s.current;
    st.vy += (-300 * st.y - 14 * st.vy) / 60;
    st.y += st.vy / 60;
    st.va += (-90 * st.a - 4 * st.va) / 60;
    st.a += st.va / 60;
    draw();
    const moving = Math.abs(st.y) > 0.2 || Math.abs(st.vy) > 0.5 || Math.abs(st.a) > 0.1 || Math.abs(st.va) > 0.5;
    st.raf = moving && !st.drag ? requestAnimationFrame(step) : 0;
  };
  const release = () => {
    const st = s.current;
    if (st.caught) { click(true); pull.current(bead.current); }
    st.drag = null;
    st.caught = false;
    cancelAnimationFrame(st.raf);
    st.raf = requestAnimationFrame(step);
  };

  useEffect(() => {
    const st = s.current;
    const move = (e) => {
      if (!st.drag) return;
      const dy = e.clientY - st.drag.y, dx = e.clientX - st.drag.x;
      st.y = dy > 0 ? Math.min(MAX, dy < CATCH ? dy : CATCH + (dy - CATCH) * 0.4) : dy * 0.15; // it gets stiff past the catch
      st.a = Math.max(-25, Math.min(25, -dx * 0.5));
      if (!st.caught && st.y >= CATCH) { st.caught = true; click(false); }
      if (st.caught && st.y < CATCH - 6) st.caught = false;
      draw();
    };
    const up = () => st.drag && release();
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      cancelAnimationFrame(st.raf);
    };
  }, []);

  const tug = () => {
    const st = s.current;
    click(false);
    st.y = CATCH + 4;
    st.va += 40;
    draw();
    setTimeout(() => { click(true); pull.current(bead.current); cancelAnimationFrame(st.raf); st.raf = requestAnimationFrame(step); }, 90);
  };

  return (
    <span className="pull-cord">
      <span ref={cord} className="pull-cord-line" style={{ height: REST }} />
      <button
        ref={bead}
        type="button"
        className="pull-cord-bead"
        aria-label={label}
        title={label}
        onPointerDown={(e) => {
          e.preventDefault();
          cancelAnimationFrame(s.current.raf);
          s.current.drag = { x: e.clientX, y: e.clientY - s.current.y, moved: false };
        }}
        onClick={(e) => { if (e.detail === 0) tug(); }} // keyboard (Enter/Space); pointer pulls go through release
        onPointerUp={(e) => {
          // a press without a drag is a tug
          if (s.current.drag && Math.abs(s.current.y) < 3) { e.stopPropagation(); s.current.drag = null; tug(); }
        }}
      />
    </span>
  );
}
