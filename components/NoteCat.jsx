'use client';

import { useEffect, useState } from 'react';

export default function NoteCat({ beat }) {
  const [awake, setAwake] = useState(false);

  useEffect(() => {
    if (!beat) return setAwake(false);
    setAwake(true);
    const t = setTimeout(() => setAwake(false), 6000);
    return () => clearTimeout(t);
  }, [beat]);

  return <span className="note-cat" style={{ '--row': awake ? 1 + (beat % 2) : 0 }} aria-hidden="true" />;
}
