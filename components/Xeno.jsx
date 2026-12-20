'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const STOPS = [
  { at: '#work', say: 'hi, i’m xeno! this is everything Manas has built. click any file to look inside.' },
  { at: '#open-source', say: 'fixes that got merged into other people’s projects. each one links to the real pull request.' },
  { at: '#activity', say: 'green squares are days with work on GitHub. greener means busier.' },
  { at: '#main > footer', say: 'Manas also writes a blog. it’s called braincache.', link: ['/writing/', 'read it'] },
  { at: '#main > footer', low: true, say: 'and that’s Manas, down by the fire. thanks for coming along!', link: ['mailto:dasarimanas049@gmail.com', 'say hi'] },
];
const LAST = STOPS.length - 1;
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Xeno() {
  const [step, setStep] = useState(null);
  const [duck, setDuck] = useState(false);
  const bot = useRef(null), next = useRef(null), open = useRef(false), joy = useRef(0), moving = useRef(false);
  const stop = STOPS[step];
  open.current = step !== null;

  const mood = (m) => { if (bot.current) bot.current.dataset.mood = m; };
  const hi = () => {
    clearTimeout(joy.current);
    mood('happy');
    joy.current = setTimeout(() => { joy.current = 0; mood('calm'); }, 1300);
  };
  const go = (to, wait = 0) => {
    if (moving.current) return;
    moving.current = true;
    setTimeout(() => {
      setDuck(true);
      setTimeout(() => { moving.current = false; setDuck(false); setStep(to); }, still() ? 0 : 240);
    }, still() ? 0 : wait);
  };

  useEffect(() => {
    let raf = 0, x = 0, y = 0, nap;
    const look = () => {
      raf = 0;
      const el = bot.current, r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const dx = x - r.left - r.width / 2, dy = y - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 180) / d;
      el.style.setProperty('--lx', (dx * k).toFixed(3));
      el.style.setProperty('--ly', (dy * k).toFixed(3));
      if (!joy.current) mood(d < 100 ? 'near' : 'calm');
    };
    const wake = () => {
      clearTimeout(nap);
      nap = setTimeout(() => open.current || mood('asleep'), 10000);
      if (bot.current?.dataset.mood === 'asleep') mood('calm');
    };
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      wake();
      raf ||= requestAnimationFrame(look);
    };
    wake();
    const on = ['pointermove', 'pointerdown'];
    on.forEach((n) => addEventListener(n, move, { passive: true }));
    addEventListener('scroll', wake, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(nap);
      clearTimeout(joy.current);
      on.forEach((n) => removeEventListener(n, move));
      removeEventListener('scroll', wake);
    };
  }, []);

  useEffect(() => {
    if (step === null) return;
    next.current?.focus({ preventScroll: true });
    const r = document.querySelector(stop.at).getBoundingClientRect();
    scrollTo({ top: scrollY + (stop.low ? r.bottom : r.top) - 306, behavior: still() ? 'instant' : 'smooth' });
    const esc = (e) => e.key === 'Escape' && go(null);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [step]);

  const words = stop?.say.split(' ') ?? [];
  const body = (
    <div key={step ?? 'home'} className="xeno" data-step={step ?? undefined} data-duck={duck || undefined} data-on-top={(stop && !stop.low) || undefined} style={{ '--n': Math.ceil(words.length * 0.36) }}>
      {stop && (
        <div className="xeno-say" role="group" aria-label="Xeno, your tour guide">
          <p aria-live="polite">{words.map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>)}</p>
          <div className="xeno-acts">
            {step === LAST
              ? <button ref={next} type="button" className="xeno-go" onClick={() => { go(null); scrollTo({ top: 0, behavior: still() ? 'instant' : 'smooth' }); }}>back to the top</button>
              : <button ref={next} type="button" className="xeno-go" onClick={() => go(step + 1)}>next</button>}
            {stop.link && <a href={stop.link[0]} className="xeno-link">{stop.link[1]}</a>}
            {step < LAST && <button type="button" className="xeno-no" onClick={() => go(null)}>stop</button>}
            <span className="xeno-count">{step + 1}/{STOPS.length}</span>
          </div>
        </div>
      )}
      <button ref={bot} type="button" className="bot" aria-label={stop ? 'Xeno' : 'Take a tour with Xeno'} onClick={() => { hi(); if (!stop) go(0, 750); }}>
        {!stop && <span className="xeno-hint" aria-hidden="true">want a tour?</span>}
        <span className="bot-clip" aria-hidden="true">
          <span className="bot-head"><span className="bot-body"><span className="bot-eyes"><i /><i /><b /></span></span></span>
        </span>
        <span className="bot-paw" aria-hidden="true" />
        <span className="bot-paw" aria-hidden="true" />
        <span className="bot-z" aria-hidden="true">z</span>
      </button>
    </div>
  );
  return stop ? createPortal(body, document.querySelector(stop.at)) : body;
}
