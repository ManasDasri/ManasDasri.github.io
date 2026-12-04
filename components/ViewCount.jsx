'use client';

import { useEffect, useState } from 'react';

// Total site views from GoatCounter's public counter, its digits rolling up like an odometer
// once it loads. Hidden until it loads, or if it never does.
export default function ViewCount() {
  const [count, setCount] = useState(null);
  const [rolled, setRolled] = useState(false);
  useEffect(() => {
    fetch('https://manas049.goatcounter.com/counter/TOTAL.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.count && setCount(String(d.count).replace(/\D/g, '')))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!count) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setRolled(true)));
    return () => cancelAnimationFrame(id);
  }, [count]);
  if (!count) return null;
  return (
    <span className="views">
      <span className="odo" role="img" aria-label={`${count} views`}>
        {[...count].map((d, i) => (
          <span key={i} className="odo-d" style={{ '--d': rolled ? d : 0, '--i': i }} aria-hidden="true">
            <span>0123456789</span>
          </span>
        ))}
      </span>
      <span aria-hidden="true">views</span>
    </span>
  );
}
