'use client';

import { useEffect, useRef } from 'react';

// A liquid thumb for switchers, drawn as one crisp SVG shape. Its two ends ride separate
// springs: the end facing where it's going leaps ahead, the other trails with a little
// wobble, and while it's stretched the middle pinches into a neck, like a drop pulled
// across, before it pulls itself back into a pill. Springs keep their momentum, so a new
// target mid-flight just bends the motion. It leans toward the pointer and squishes when
// pressed. Labels above it use .goo-label, which inverts them over the shape.
// tuned so a move settles in about half a second
const LEAD = [260, 0.85]; // stiffness, damping ratio
const TRAIL = [140, 0.66];
const LAG = 50; // ms before it sets off after the pointer

const spring = (e, goal, [K, z], dt) => {
  e.v += (K * (goal - e.x) - 2 * z * Math.sqrt(K) * e.v) * dt;
  e.x += e.v * dt;
  return Math.abs(goal - e.x) > 0.1 || Math.abs(e.v) > 0.2;
};

export default function Goo({ target, show = true }) {
  const path = useRef(null);
  const s = useRef({ goal: null, L: null, R: null, dir: 1, lean: 0, press: 0, raf: 0, last: 0, show });
  s.current.show = show;

  const draw = () => {
    const { goal, L, R, press } = s.current;
    const l = L.x + press, r = R.x - press;
    const w = Math.max(r - l, goal.h * 0.6);
    const stretch = Math.max(0, w - goal.w);
    const h = (goal.h - press * 2) * (1 - Math.min(0.14, stretch / 500)); // thinner when pulled long
    const rad = h / 2, top = goal.y + (goal.h - h) / 2, bot = top + h;
    const pinch = Math.min(rad * 0.62, stretch * 0.09); // the neck
    const a = l + rad, b = l + w - rad, m = (a + b) / 2;
    path.current.setAttribute('d',
      `M${a},${top} Q${m},${top + pinch * 2} ${b},${top} A${rad},${rad} 0 0 1 ${b},${bot} Q${m},${bot - pinch * 2} ${a},${bot} A${rad},${rad} 0 0 1 ${a},${top}Z`);
  };

  const step = (now) => {
    const st = s.current;
    const dt = st.last ? Math.min(0.032, (now - st.last) / 1000) : 1 / 60;
    st.last = now;
    const gl = st.goal.x + st.lean, gr = gl + st.goal.w;
    const movingL = spring(st.L, gl, st.dir < 0 ? LEAD : TRAIL, dt);
    const movingR = spring(st.R, gr, st.dir > 0 ? LEAD : TRAIL, dt);
    draw();
    if (movingL || movingR) st.raf = requestAnimationFrame(step);
    else st.raf = st.last = 0;
  };

  const go = (snap) => {
    const st = s.current;
    if (!st.goal || !path.current) return;
    const gl = st.goal.x + st.lean;
    if (snap || !st.L || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      st.L = { x: gl, v: 0 };
      st.R = { x: gl + st.goal.w, v: 0 };
      draw();
      return;
    }
    if (!st.raf) st.raf = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (!target) return;
    const st = s.current;
    const measure = (snap) => {
      const g = { x: target.offsetLeft, y: target.offsetTop, w: target.offsetWidth, h: target.offsetHeight };
      if (st.L) st.dir = g.x + g.w / 2 >= (st.L.x + st.R.x) / 2 ? 1 : -1;
      st.goal = g;
      st.shown = st.show;
      go(snap);
    };
    // while hidden, or just appearing, snap into place; while shown, travel a beat behind the pointer
    const appearing = !st.shown;
    const wait = setTimeout(() => measure(appearing || !st.show), st.show && !appearing ? LAG : 0);
    // only a real size change snaps (it also fires once as soon as it starts watching)
    const ro = new ResizeObserver(() => st.goal && target.offsetWidth !== st.goal.w && measure(true));
    ro.observe(target);

    const lean = (e) => {
      const r = target.getBoundingClientRect();
      st.lean = Math.max(-5, Math.min(5, (e.clientX - (r.left + r.width / 2)) * 0.1));
      go();
    };
    const off = () => { st.lean = 0; st.press = 0; go(); };
    const down = () => { st.press = 2; draw(); };
    const up = () => { st.press = 0; draw(); };
    target.addEventListener('pointermove', lean);
    target.addEventListener('pointerleave', off);
    target.addEventListener('pointerdown', down);
    target.addEventListener('pointerup', up);
    return () => {
      clearTimeout(wait);
      ro.disconnect();
      target.removeEventListener('pointermove', lean);
      target.removeEventListener('pointerleave', off);
      target.removeEventListener('pointerdown', down);
      target.removeEventListener('pointerup', up);
    };
  }, [target]);

  useEffect(() => () => cancelAnimationFrame(s.current.raf), []);

  return (
    <svg aria-hidden="true" className={`goo ${show ? '' : 'opacity-0'}`} width="100%" height="100%">
      <path ref={path} className="goo-blob" />
    </svg>
  );
}
