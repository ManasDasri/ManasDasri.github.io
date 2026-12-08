'use client';

import { useEffect, useState } from 'react';

export default function EdgeBlur() {
  const [end, setEnd] = useState(false);
  useEffect(() => {
    const check = () => setEnd(innerHeight + scrollY >= document.documentElement.scrollHeight - 60);
    check();
    addEventListener('scroll', check, { passive: true });
    addEventListener('resize', check);
    return () => {
      removeEventListener('scroll', check);
      removeEventListener('resize', check);
    };
  }, []);
  return (
    <div aria-hidden="true" className={`edge-blur ${end ? 'opacity-0' : ''}`}>
      {[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ '--b': `${2 ** i * 0.5}px`, '--k': i }} />)}
    </div>
  );
}
