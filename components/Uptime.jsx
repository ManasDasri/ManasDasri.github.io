'use client';

import { useEffect, useState } from 'react';
import Glass from './Glass';
import { daysUp } from '@/lib/uptime';

export default function Uptime({ built }) {
  const [days, setDays] = useState(built);
  useEffect(() => setDays(daysUp()), []);
  return <p className="last-played"><Glass name="toggle" tone="sea" size={19} /> Coding uptime <span aria-hidden="true">—</span> {days} days, 1 user</p>;
}
