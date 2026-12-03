'use client';

import { useEffect } from 'react';

// Buttons lean toward the pointer while it's near them, and spring back when it leaves.
// One listener for the whole page; anything with .btn or .magnetic joins in. A button keeps
// its hold until the pointer leaves a padded box around where it rests, so leaning never
// slides it out from under the pointer and makes it jitter.
const PAD = 14;

export default function Magnetic() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    let el = null, box = null;
    const release = () => { if (el) el.style.translate = ''; el = box = null; };
    const move = (e) => {
      const { clientX: x, clientY: y } = e;
      // socials and certificates cells light up around the pointer (app/globals.css .social-cell)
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
        box = el.getBoundingClientRect(); // taken while it rests, before it leans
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
