'use client';

import { useEffect, useId, useRef } from 'react';

// A gooey thumb for switchers. Two blobs chase the chosen item on springs, a stiff one and
// a loose, wobbly one, inside an SVG "goo" filter (blur, then a hard alpha cut), so they
// stretch into a neck and pull back together. Springs keep their momentum when the target
// changes mid-flight, so nothing restarts or jumps. The thumb also leans toward the pointer
// and squishes when pressed. Labels sit above it with the .goo-label class, which inverts
// them where the blob is.
const SPRING = { head: [700, 0.95], tail: [190, 0.42] }; // stiffness, damping ratio

export default function Goo({ target, show = true }) {
  const id = `goo${useId().replace(/:/g, '')}`;
  const head = useRef(null);
  const tail = useRef(null);
  const s = useRef({ goal: null, blobs: null, lean: 0, press: 1, raf: 0, last: 0, show });
  s.current.show = show;

  const draw = () => {
    const { goal, blobs, press } = s.current;
    [head.current, tail.current].forEach((el, i) => {
      const b = blobs[i ? 'tail' : 'head'];
      el.style.transform = `translate(${b.x}px, ${goal.y}px) scale(${press})`;
      el.style.width = `${Math.max(goal.h * 0.7, b.w)}px`;
      el.style.height = `${goal.h}px`;
    });
  };

  const step = (now) => {
    const st = s.current;
    const dt = st.last ? Math.min(0.032, (now - st.last) / 1000) : 1 / 60;
    st.last = now;
    let moving = false;
    for (const k of ['head', 'tail']) {
      const [K, z] = SPRING[k];
      const c = 2 * z * Math.sqrt(K);
      const b = st.blobs[k];
      const gx = st.goal.x + st.lean;
      b.vx += (K * (gx - b.x) - c * b.vx) * dt;
      b.vw += (K * (st.goal.w - b.w) - c * b.vw) * dt;
      b.x += b.vx * dt;
      b.w += b.vw * dt;
      if (Math.abs(gx - b.x) > 0.15 || Math.abs(b.vx) > 0.3 || Math.abs(st.goal.w - b.w) > 0.15 || Math.abs(b.vw) > 0.3) moving = true;
    }
    draw();
    if (moving) st.raf = requestAnimationFrame(step);
    else st.raf = st.last = 0;
  };

  const kick = (snap) => {
    const st = s.current;
    if (!st.goal) return;
    if (snap || !st.blobs || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const at = () => ({ x: st.goal.x + st.lean, w: st.goal.w, vx: 0, vw: 0 });
      st.blobs = { head: at(), tail: at() };
      draw();
      return;
    }
    if (!st.raf) st.raf = requestAnimationFrame(step);
  };

  // follow the target, and its size
  useEffect(() => {
    if (!target) return;
    const measure = (snap) => {
      s.current.goal = { x: target.offsetLeft, y: target.offsetTop, w: target.offsetWidth, h: target.offsetHeight };
      kick(snap);
    };
    measure(!s.current.show); // while hidden, jump there; while shown, travel
    const ro = new ResizeObserver(() => measure(true));
    ro.observe(target);

    // lean toward the pointer inside the target, squish on press
    const lean = (e) => {
      const r = target.getBoundingClientRect();
      s.current.lean = Math.max(-6, Math.min(6, (e.clientX - (r.left + r.width / 2)) * 0.12));
      kick();
    };
    const off = () => { s.current.lean = 0; s.current.press = 1; kick(); };
    const down = () => { s.current.press = 0.93; draw(); };
    const up = () => { s.current.press = 1; draw(); };
    target.addEventListener('pointermove', lean);
    target.addEventListener('pointerleave', off);
    target.addEventListener('pointerdown', down);
    target.addEventListener('pointerup', up);
    return () => {
      ro.disconnect();
      target.removeEventListener('pointermove', lean);
      target.removeEventListener('pointerleave', off);
      target.removeEventListener('pointerdown', down);
      target.removeEventListener('pointerup', up);
    };
  }, [target]);

  useEffect(() => () => cancelAnimationFrame(s.current.raf), []);

  return (
    <span aria-hidden="true" className={`goo ${show ? '' : 'opacity-0'}`} style={{ filter: `url(#${id})` }}>
      <svg width="0" height="0" className="absolute">
        <filter id={id}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" />
        </filter>
      </svg>
      <span ref={head} className="goo-blob" />
      <span ref={tail} className="goo-blob" />
    </span>
  );
}
