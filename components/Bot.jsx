'use client';

import { useEffect, useRef } from 'react';

export default function Bot() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let raf = 0, x = 0, y = 0, nap, joy;
    const mood = (m) => { el.dataset.mood = m; };
    const look = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const dx = x - r.left - r.width / 2, dy = y - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 180) / d;
      el.style.setProperty('--lx', (dx * k).toFixed(3));
      el.style.setProperty('--ly', (dy * k).toFixed(3));
      if (!joy) mood(d < 100 ? 'near' : 'calm');
    };
    const wake = () => {
      clearTimeout(nap);
      nap = setTimeout(() => mood('asleep'), 10000);
      if (el.dataset.mood === 'asleep') mood('calm');
    };
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      wake();
      raf ||= requestAnimationFrame(look);
    };
    const hi = () => {
      clearTimeout(joy);
      mood('happy');
      joy = setTimeout(() => { joy = 0; mood('calm'); }, 1300);
    };
    wake();
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', wake, { passive: true });
    el.addEventListener('click', hi);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(nap);
      clearTimeout(joy);
      removeEventListener('pointermove', move);
      removeEventListener('scroll', wake);
      el.removeEventListener('click', hi);
    };
  }, []);

  return (
    <button ref={ref} type="button" className="bot" aria-label="Say hi">
      <span className="bot-clip" aria-hidden="true">
        <span className="bot-head"><span className="bot-eyes"><i /><i /></span></span>
      </span>
      <span className="bot-paw" aria-hidden="true" />
      <span className="bot-paw" aria-hidden="true" />
      <span className="bot-z" aria-hidden="true">z</span>
    </button>
  );
}
