'use client';

import { useEffect, useId, useRef } from 'react';

// A liquid thumb for switchers, drawn as one crisp SVG shape. Its two ends ride separate
// springs: the end facing where it's going leaps ahead, the other trails with a little
// wobble, and while it's stretched the middle pinches into a neck, like a drop pulled
// across, before it pulls itself back into a pill. Springs keep their momentum, so a new
// target mid-flight just bends the motion. It leans toward the pointer and squishes when
// pressed. Labels above it use .goo-label, which inverts them over the shape.
// tuned so a move settles in about half a second
const LEAD = [240, 0.8]; // stiffness, damping ratio
const TRAIL = [95, 0.6];
const DROP = [45, 0.55]; // a droplet that trails the thumb; the goo filter melts it into the thumb, so it necks and snaps
const LAG = 50; // ms before it sets off after the pointer

const spring = (e, goal, [K, z], dt) => {
  e.v += (K * (goal - e.x) - 2 * z * Math.sqrt(K) * e.v) * dt;
  e.x += e.v * dt;
  return Math.abs(goal - e.x) > 0.1 || Math.abs(e.v) > 0.2;
};

export default function Goo({ target, show = true }) {
  const id = `goo${useId().replace(/:/g, '')}`;
  const path = useRef(null);
  const drop = useRef(null);
  const s = useRef({ goal: null, L: null, R: null, D: null, dir: 1, lean: 0, press: 0, raf: 0, last: 0, show });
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
    const dr = rad * 0.82, dc = s.current.D.x;
    drop.current.setAttribute('cx', dc);
    drop.current.setAttribute('cy', goal.y + goal.h / 2);
    drop.current.setAttribute('r', dr);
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
    const movingD = spring(st.D, (gl + gr) / 2, DROP, dt);
    draw();
    if (movingL || movingR || movingD) st.raf = requestAnimationFrame(step);
    else st.raf = st.last = 0;
  };

  const go = (snap) => {
    const st = s.current;
    if (!st.goal || !path.current) return;
    const gl = st.goal.x + st.lean;
    if (snap || !st.L || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      st.L = { x: gl, v: 0 };
      st.R = { x: gl + st.goal.w, v: 0 };
      st.D = { x: gl + st.goal.w / 2, v: 0 };
      draw();
      return;
    }
    if (!st.raf) st.raf = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (!target) return;
    const st = s.current;
    const measure = (snap) => {
      if (st.free) return; // the pointer has it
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
      if (st.free) return;
      const r = target.getBoundingClientRect();
      st.lean = Math.max(-5, Math.min(5, (e.clientX - (r.left + r.width / 2)) * 0.1));
      go();
    };
    const off = () => { st.lean = 0; st.press = 0; if (!st.free) go(); };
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

  // free mode: inside the switcher the goo follows the pointer itself, not item by item, taking
  // the width of whatever it's over; when the pointer leaves it settles back on `target`
  const home = useRef(target);
  home.current = target;
  useEffect(() => {
    const box = path.current.closest('svg').parentElement;
    const st = s.current;
    const move = (e) => {
      const items = [...box.children].filter((c) => c.tagName !== 'svg');
      if (!items.length) return;
      const x = e.clientX - box.getBoundingClientRect().left;
      // magnetic: it always sits on the nearest whole item, and stretches toward the pointer
      // as it moves off centre, so crossing to the next item pulls it over with a neck
      const near = items.reduce((a, b) => (Math.abs(b.offsetLeft + b.offsetWidth / 2 - x) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - x) ? b : a));
      const pull = Math.max(-16, Math.min(16, (x - (near.offsetLeft + near.offsetWidth / 2)) * 0.3));
      const gx = near.offsetLeft + Math.min(0, pull), w = near.offsetWidth + Math.abs(pull);
      if (st.L) st.dir = gx + w / 2 >= (st.L.x + st.R.x) / 2 ? 1 : -1;
      st.free = true;
      st.lean = 0;
      st.goal = { x: gx, y: near.offsetTop, w, h: near.offsetHeight };
      go(!st.L);
    };
    const leave = () => {
      st.free = false;
      const t = home.current;
      if (!t) return;
      const g = { x: t.offsetLeft, y: t.offsetTop, w: t.offsetWidth, h: t.offsetHeight };
      if (st.L) st.dir = g.x + g.w / 2 >= (st.L.x + st.R.x) / 2 ? 1 : -1;
      st.goal = g;
      go();
    };
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', leave);
    return () => {
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(st.raf);
    };
  }, []);

  return (
    <svg aria-hidden="true" className={`goo ${show ? '' : 'opacity-0'}`} width="100%" height="100%">
      {/* blur, then a hard alpha threshold: shapes that come close melt into one */}
      <filter id={id} x="-30%" y="-100%" width="160%" height="300%">
        <feGaussianBlur stdDeviation="4" />
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
      </filter>
      <g filter={`url(#${id})`} className="goo-blob">
        <path ref={path} />
        <circle ref={drop} />
      </g>
    </svg>
  );
}
