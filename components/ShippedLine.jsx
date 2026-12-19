'use client';

import { useEffect, useState } from 'react';

const STEPS = [['day', 86400], ['hour', 3600], ['minute', 60]];
const ago = (date) => {
  const s = (Date.now() - new Date(date)) / 1000, [unit, size] = STEPS.find(([, n]) => s >= n) ?? STEPS[2];
  return new Intl.RelativeTimeFormat('en').format(-Math.max(1, Math.floor(s / size)), unit);
};

export default function ShippedLine({ commit }) {
  const [when, setWhen] = useState(() => new Date(commit.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }));
  useEffect(() => setWhen(ago(commit.date)), [commit.date]);
  return (
    <a href={commit.url} target="_blank" rel="noopener noreferrer" title={commit.message} className="shipped-line rise" style={{ '--i': 3 }}>
      shipped: {commit.name} <span className="shipped-sha">{commit.sha}</span> <span className="text-mute">{when}</span>
    </a>
  );
}
