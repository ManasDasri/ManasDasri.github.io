'use client';

import { useEffect, useRef, useState } from 'react';

export default function PrinterBot() {
  const ref = useRef(null);
  const [happy, setHappy] = useState(false);

  useEffect(() => {
    let raf = 0, x = 0, y = 0;
    const look = () => {
      raf = 0;
      const el = ref.current, r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const dx = x - r.left - r.width / 2, dy = y - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 180);
      el.style.setProperty('--ex', `${((dx / d) * k * 20).toFixed(1)}px`);
      el.style.setProperty('--ey', `${((dy / d) * k * 13).toFixed(1)}px`);
    };
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      raf ||= requestAnimationFrame(look);
    };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerdown', move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', move);
    };
  }, []);

  useEffect(() => {
    if (!happy) return;
    const id = setTimeout(() => setHappy(false), 1100);
    return () => clearTimeout(id);
  }, [happy]);

  return (
    <button ref={ref} type="button" className="bot" data-happy={happy || undefined} onClick={() => setHappy(true)} aria-label="Say hi to the receipt printer">
      <span className="bot-eyes" aria-hidden="true"><i /><i /></span>
    </button>
  );
}
