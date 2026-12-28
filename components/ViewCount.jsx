'use client';

import { useEffect, useRef, useState } from 'react';

const Digits = ({ n }) => (
  <span className="odo">
    {[...n].map((d, i) => <span key={i} className="odo-d" style={{ '--d': d, '--i': n.length - 1 - i }}><span>0123456789</span></span>)}
  </span>
);

export default function ViewCount() {
  const scene = useRef(null);
  const [count, setCount] = useState(0);
  const [lit, setLit] = useState(false);
  const [found, setFound] = useState(false);
  useEffect(() => {
    fetch('https://manas049.goatcounter.com/counter/TOTAL.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.count && setCount(+String(d.count).replace(/\D/g, '')))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!count) return;
    let timer;
    const io = new IntersectionObserver(([e]) => {
      setLit(e.isIntersecting);
      if (e.isIntersecting) timer ??= setTimeout(() => setFound(true), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2300);
    }, { threshold: 0.6 });
    io.observe(scene.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [count]);
  if (!count) return null;
  const shown = <Digits n={String(count - !found).padStart(String(count).length, '0')} />;
  return (
    <div className="tally" data-lit={lit || undefined} data-found={found || undefined}>
      <i className="tally-beam" />
      <p ref={scene} className="tally-n" data-tip={`${count.toLocaleString('en')} views`} role="img" aria-label={`${count.toLocaleString('en')} views`}>{shown}<small>ships have passed this light. You’re one of them.</small></p>
      <div className="tally-lit" aria-hidden="true"><p className="tally-n">{shown}<small>ships have passed this light. You’re one of them.</small></p></div>
      <svg className="tally-boat" viewBox="0 0 120 84" aria-hidden="true">
        <g strokeLinejoin="round" strokeWidth="1">
          <path d="M60 6 92 52H60z" fill="#c9d6e6" stroke="#8fa6c2" /><path d="M60 6 28 52h32z" fill="#fbfcfd" stroke="#a9bbd0" />
          <path d="M4 38 32 76h56l28-38-24 14H28z" fill="#eef3f8" stroke="#8fa6c2" /><path d="M60 52h32l24-14-28 38H60z" fill="#a9bdd6" stroke="#8fa6c2" /><path d="M28 52h64l-32 10z" fill="#5f7fa6" opacity=".55" />
        </g>
      </svg>
    </div>
  );
}
