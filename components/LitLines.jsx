'use client';

import { useEffect } from 'react';

export default function LitLines() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.lit')];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = innerWidth / 2, y = innerHeight * 0.45, raf = 0;
    const paint = () => {
      raf = 0;
      const rects = els.map((el) => el.getBoundingClientRect());
      els.forEach((el, i) => {
        const r = rects[i];
        if (r.bottom < -400 || r.top > innerHeight + 400) return;
        el.style.setProperty('--lx', `${Math.round(x - r.left)}px`);
        el.style.setProperty('--ly', `${Math.round(y - r.top)}px`);
      });
    };
    const queue = () => (raf ||= requestAnimationFrame(paint));
    const move = (e) => {
      if (e.pointerType === 'touch') return;
      x = e.clientX;
      y = e.clientY;
      queue();
    };
    paint();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    if (!still) addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      removeEventListener('pointermove', move);
    };
  }, []);
  return (
    <>
      <span className="lit rail rail-left" aria-hidden="true" />
      <span className="lit rail rail-right" aria-hidden="true" />
    </>
  );
}
