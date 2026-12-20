'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import XenoChat, { Words } from './XenoChat';

const STOPS = [
  {},
  { at: '#work', say: 'everything Manas has built, year by year. click any file to look inside.' },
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
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);
  const bot = useRef(null), next = useRef(null), open = useRef(false), joy = useRef(0);
  const stop = STOPS[step];
  open.current = step !== null;

  const mood = (m) => { if (bot.current) bot.current.dataset.mood = m; };
  const hi = () => {
    clearTimeout(joy.current);
    mood('happy');
    joy.current = setTimeout(() => { joy.current = 0; mood('calm'); }, 1300);
  };
  const go = (to) => {
    if (duck) return;
    setDuck(true);
    setTimeout(() => { setDuck(false); setStep(to); }, still() ? 0 : 240);
  };
  const leave = () => (step ? go(null) : setStep(null));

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
    if (stop.at) {
      const r = document.querySelector(stop.at).getBoundingClientRect();
      scrollTo({ top: scrollY + (stop.low ? r.bottom : r.top) - 306, behavior: still() ? 'instant' : 'smooth' });
    }
    const esc = (e) => e.key === 'Escape' && leave();
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [step]);

  const said = stop?.say ?? log.findLast((m) => m.who === 'xeno')?.say ?? 'hi, i’m xeno! ask me anything about Manas';
  const body = (
    <div key={step || 0} className="xeno" data-step={step ?? undefined} data-duck={duck || undefined} data-think={(busy && step === 0) || undefined} data-on-top={(stop?.at && !stop.low) || undefined} style={{ '--n': Math.ceil(said.split(' ').length * 0.36) }}>
      {step > 0 && (
        <div className="xeno-say" role="group" aria-label="Xeno, your tour guide">
          <p aria-live="polite"><Words say={stop.say} /></p>
          <div className="xeno-acts">
            {step === LAST
              ? <button ref={next} type="button" className="xeno-go" onClick={() => { go(null); scrollTo({ top: 0, behavior: still() ? 'instant' : 'smooth' }); }}>back to the top</button>
              : <button ref={next} type="button" className="xeno-go" onClick={() => go(step + 1)}>next</button>}
            {stop.link && <a href={stop.link[0]} className="xeno-link">{stop.link[1]}</a>}
            {step < LAST && <button type="button" className="xeno-no" onClick={leave}>stop</button>}
            <span className="xeno-count">{step}/{LAST}</span>
          </div>
        </div>
      )}
      <button ref={bot} type="button" className="bot" aria-label="Text Xeno, the tour guide" aria-expanded={step !== null} onClick={() => { hi(); if (!step) setStep(step === null ? 0 : null); }}>
        {step === null && <span className="xeno-hint" aria-hidden="true">text me!</span>}
        {step === 0 && !busy && <svg key={log.length} className="xeno-voice" viewBox="0 0 24 34" aria-hidden="true"><path d="M20 4L12 1M16 15L4 14M18 27L9 32" /></svg>}
        <span className="bot-clip" aria-hidden="true">
          <span className="bot-head"><span className="bot-body"><span className="bot-eyes"><i /><i /><b key={log.length} /></span></span></span>
        </span>
        <span className="bot-paw" aria-hidden="true" />
        <span className="bot-paw" aria-hidden="true" />
        <span className="bot-z" aria-hidden="true">z</span>
      </button>
    </div>
  );
  return (
    <>
      <XenoChat open={step === 0} log={log} setLog={setLog} busy={busy} setBusy={setBusy} onTour={() => go(1)} onClose={leave} />
      {stop?.at ? createPortal(body, document.querySelector(stop.at)) : body}
    </>
  );
}
