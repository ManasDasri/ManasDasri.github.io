'use client';

import { useEffect } from 'react';

const PAD = 14;

export default function Magnetic() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    let el = null, box = null;
    const release = () => { if (el) el.style.translate = ''; el = box = null; };
    const move = (e) => {
      const { clientX: x, clientY: y } = e;
      const cell = e.target.closest?.('.social-cell');
      if (cell) {
        const r = cell.getBoundingClientRect();
        cell.style.setProperty('--mx', `${x - r.left}px`);
        cell.style.setProperty('--my', `${y - r.top}px`);
      }
      if (el && (x < box.left - PAD || x > box.right + PAD || y < box.top - PAD || y > box.bottom + PAD)) release();
      if (!el) {
        el = e.target.closest?.('.btn, .magnetic') ?? null;
        if (!el) return;
        box = el.getBoundingClientRect();
      }
      const dx = x - (box.left + box.width / 2);
      const dy = y - (box.top + box.height / 2);
      el.style.translate = `${dx * 0.22}px ${dy * 0.35}px`;
    };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', release, { passive: true });
    document.addEventListener('pointerleave', release);
    return () => {
      removeEventListener('pointermove', move);
      removeEventListener('scroll', release);
      document.removeEventListener('pointerleave', release);
    };
  }, []);
  return null;
}
