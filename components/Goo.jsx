'use client';

import { useEffect, useId, useState } from 'react';

// A gooey thumb for switchers. Two blobs chase the chosen item, one quick and one lagging
// with a springy overshoot, inside an SVG "goo" filter (blur, then a hard alpha cut). In
// between they stretch into a neck and snap back together, like something alive. Put it
// inside the switcher (position: relative); the items sit above it.
export default function Goo({ target, show = true }) {
  const id = `goo${useId().replace(/:/g, '')}`;
  const [r, setR] = useState(null);

  useEffect(() => {
    if (!target) return;
    const measure = () => setR({ x: target.offsetLeft, y: target.offsetTop, w: target.offsetWidth, h: target.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(target);
    return () => ro.disconnect();
  }, [target]);

  if (!r) return null;
  const at = { transform: `translate(${r.x}px, ${r.y}px)`, width: r.w, height: r.h };
  return (
    <span aria-hidden="true" className={`goo ${show ? '' : 'opacity-0'}`} style={{ filter: `url(#${id})` }}>
      <svg width="0" height="0" className="absolute">
        <filter id={id}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" />
        </filter>
      </svg>
      <span className="goo-blob goo-head" style={at} />
      <span className="goo-blob goo-tail" style={at} />
    </span>
  );
}
