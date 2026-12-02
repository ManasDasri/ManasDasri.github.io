'use client';

import { useEffect, useState } from 'react';

// The time where I am, printed over the header like a dot-matrix sign: every dot of each
// 5×7 cell is there, faintly, and the lit ones spell the digits. Ticks every second.
const GLYPHS = {
  0: ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  2: ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  3: ['11111', '00010', '00100', '00010', '00001', '10001', '01110'],
  4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  5: ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  6: ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  7: ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  9: ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  ':': ['0', '0', '1', '0', '1', '0', '0'],
  '-': ['00000', '00000', '00000', '01110', '00000', '00000', '00000'],
};
const P = 4.2; // dot pitch
const fmt = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false });

export default function HeaderClock({ className = '' }) {
  const [t, setT] = useState('--:--:--');
  useEffect(() => {
    setT(fmt());
    const id = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  let x = 0;
  const dots = [];
  [...t].forEach((ch, k) => {
    const g = GLYPHS[ch] ?? GLYPHS['-'];
    g.forEach((row, r) => [...row].forEach((on, c) => dots.push(<circle key={`${k}-${r}-${c}`} cx={x + c * P + P / 2} cy={r * P + P / 2} r={1.25} className={on === '1' ? 'clock-on' : 'clock-off'} />)));
    x += g[0].length * P + P * 1.2;
  });

  return (
    <div className={`header-clock ${className}`} role="timer" aria-label={`${t} in India`}>
      <svg viewBox={`0 0 ${x - P * 1.2} ${7 * P}`} width={(x - P * 1.2) * 1.35} height={7 * P * 1.35} aria-hidden="true">{dots}</svg>
      <span className="font-mono text-[9.5px] tracking-[0.25em] text-white/60">IST · INDIA</span>
    </div>
  );
}
