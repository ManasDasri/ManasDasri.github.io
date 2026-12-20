'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const STOPS = [
  { say: 'hi, i’m xeno! i live here. want the tour?' },
  { at: '#about', say: 'start here: the short version of who Manas is.' },
  { at: '#work', say: 'everything Manas has built, by year. click any file to look inside.', links: [['/projects/', 'all projects']] },
  { at: '#open-source', say: 'fixes that got merged into other people’s projects. each one links to the real pull request.' },
  { at: '#socials', say: 'all the places to find Manas online.' },
  { at: '#certificates', say: 'courses Manas finished, each with a certificate you can check.' },
  { at: '#stack', say: 'the tools behind all of it. some link to where Manas used them.' },
  { at: '#activity', say: 'green squares are days with work on GitHub. greener means busier.' },
  { at: '#main > footer', say: 'there’s more on the other pages. braincache is the blog.', links: [['/projects/', 'projects'], ['/writing/', 'braincache'], ['/reading/', 'reading'], ['/resources/', 'resources']] },
  { at: '#main > footer', low: true, say: 'and that’s Manas, down by the fire. thanks for coming along!', links: [['mailto:dasarimanas049@gmail.com', 'say hi']] },
];
const DUCK = 260;
const LAST = STOPS.length - 1;
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const lineOf = ({ at, low }) => {
  const r = document.querySelector(at).getBoundingClientRect();
  return scrollY + (low ? r.bottom : r.top);
};
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Xeno() {
  const [step, setStep] = useState(null);
  const [duck, setDuck] = useState(false);
  const [gliding, setGliding] = useState(false);
  const [wait, setWait] = useState(null);
  const abort = useRef(null);
  const bot = useRef(null), next = useRef(null), open = useRef(false), joy = useRef(0), moving = useRef(false);
  const stop = STOPS[step];
  open.current = step !== null;

  const mood = (m) => { if (bot.current) bot.current.dataset.mood = m; };
  const hi = () => {
    clearTimeout(joy.current);
    mood('happy');
    joy.current = setTimeout(() => { joy.current = 0; mood('calm'); }, 1300);
  };
  const glide = (ms, aim, done) => {
    const from = scrollY, t0 = performance.now();
    let id = 0;
    const end = () => {
      cancelAnimationFrame(id);
      ['wheel', 'touchmove'].forEach((n) => removeEventListener(n, end));
      setGliding(false);
      done();
    };
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - t0) / ms));
      scrollTo({ top: from + (aim() - from) * ease(t), behavior: 'instant' });
      if (t < 1) id = requestAnimationFrame(tick);
      else end();
    };
    ['wheel', 'touchmove'].forEach((n) => addEventListener(n, end, { passive: true }));
    setGliding(true);
    id = requestAnimationFrame(tick);
    return end;
  };
  const go = (to) => {
    if (moving.current) return;
    const aim = () => (to === null ? 0 : Math.min(Math.max(0, lineOf(STOPS[to]) - 306), document.documentElement.scrollHeight - innerHeight));
    if (still()) {
      setStep(to);
      return scrollTo({ top: aim(), behavior: 'instant' });
    }
    moving.current = true;
    setDuck(true);
    const ms = Math.min(1500, 800 + Math.abs(aim() - scrollY) * 0.25);
    let ducked = false, landed = false;
    const free = () => { if (ducked && landed) { moving.current = false; abort.current = null; } };
    const end = glide(ms, aim, () => { landed = true; free(); });
    const id = setTimeout(() => {
      setDuck(false);
      setWait(ms * 0.8 - DUCK);
      setStep(to);
      ducked = true;
      free();
    }, DUCK);
    abort.current = () => { clearTimeout(id); end(); };
  };
  const hide = () => {
    if (moving.current && !abort.current) return;
    abort.current?.();
    abort.current = null;
    moving.current = true;
    setDuck(true);
    setTimeout(() => { moving.current = false; setDuck(false); setWait(200); setStep(null); }, still() ? 0 : DUCK);
  };
  const leave = () => (step || moving.current ? hide() : setStep(null));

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
    const esc = (e) => e.key === 'Escape' && leave();
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [step]);

  useEffect(() => () => abort.current?.(), []);

  const words = stop?.say.split(' ') ?? [];
  const body = (
    <div key={step || 'home'} className="xeno" data-step={step ?? undefined} data-duck={duck || undefined} data-on-top={(stop?.at && !stop.low) || undefined} data-gliding={gliding || undefined} style={{ '--n': Math.ceil(words.length * 0.2), '--wait': step === 0 ? '0ms' : wait === null ? undefined : `${Math.round(wait)}ms` }}>
      {stop && (
        <div key={step} className="xeno-say" role="group" aria-label="Xeno, your tour guide">
          <p aria-live="polite">{words.map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>)}</p>
          {stop.links && (
            <div className="xeno-links">
              {stop.links.map(([href, label]) => <a key={href} href={href} className="xeno-link" {...(href[0] === '/' && { target: '_blank', rel: 'noopener' })}>{label}</a>)}
            </div>
          )}
          <div className="xeno-acts">
            {step === LAST
              ? <button ref={next} type="button" className="xeno-go" onClick={() => go(null)}>back to the top</button>
              : <button ref={next} type="button" className="xeno-go" onClick={() => go(step + 1)}>{step ? 'next' : 'show me around'}</button>}
            {step < LAST && <button type="button" className="xeno-no" onClick={leave}>{step ? 'stop' : 'not now'}</button>}
            {step > 0 && <span className="xeno-count">{step}/{LAST}</span>}
          </div>
        </div>
      )}
      <button ref={bot} type="button" className="bot" aria-label="Xeno, the tour guide" aria-expanded={step !== null} onClick={() => { hi(); if (step === null) setStep(0); else if (!step) leave(); }}>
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
  return stop?.at ? createPortal(body, document.querySelector(stop.at)) : body;
}
