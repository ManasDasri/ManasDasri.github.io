'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal, flushSync } from 'react-dom';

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
  const [air, setAir] = useState(null);
  const [out, setOut] = useState(false);
  const [here, setHere] = useState(false);
  const [wait, setWait] = useState(0);
  const root = useRef(null), spot = useRef(null), flight = useRef(0), abort = useRef(null);
  const bot = useRef(null), next = useRef(null), open = useRef(false), joy = useRef(0), moving = useRef(false);
  const stop = STOPS[step];
  open.current = step !== null;

  const mood = (m) => { if (bot.current) bot.current.dataset.mood = m; };
  const hi = () => {
    clearTimeout(joy.current);
    mood('happy');
    joy.current = setTimeout(() => { joy.current = 0; mood('calm'); }, 1300);
  };
  const place = () => root.current.style.setProperty('--line', `${lineOf(spot.current) - scrollY - document.querySelector('#main').getBoundingClientRect().top}px`);
  const glide = (y0, ms, aim, done) => {
    const el = root.current, s0 = scrollY, t0 = performance.now();
    let free = false;
    const letGo = () => { free = true; };
    const quiet = () => ['wheel', 'touchmove'].forEach((n) => removeEventListener(n, letGo));
    ['wheel', 'touchmove'].forEach((n) => addEventListener(n, letGo, { passive: true }));
    abort.current = () => { cancelAnimationFrame(flight.current); quiet(); };
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - t0) / ms)), e = ease(t), off = y0 - (lineOf(spot.current) - s0), lift = ease(Math.min(1, t / 0.22, (1 - t) / 0.22));
      place();
      if (!free) scrollTo({ top: s0 + (aim() - s0) * e, behavior: 'instant' });
      el.style.translate = `0 ${(1 - e) * off - lift * 22}px`;
      if (t < 1) return (flight.current = requestAnimationFrame(tick));
      el.style.translate = '';
      quiet();
      abort.current = null;
      el.querySelector('.bot-head').animate([{ transform: 'scale(1.08, 0.88)' }, { transform: 'scale(0.97, 1.04)' }, { transform: 'none' }], { duration: 380, easing: 'ease-out' });
      done();
    };
    tick(t0);
  };
  const fly = (to) => {
    if (moving.current) return;
    const home = to === null, next = home ? STOPS[1] : STOPS[to];
    const aim = () => (home ? 0 : Math.min(Math.max(0, lineOf(next) - 306), document.documentElement.scrollHeight - innerHeight));
    if (still()) {
      flushSync(() => setStep(to));
      spot.current = next;
      if (!home) place();
      return scrollTo({ top: aim(), behavior: 'instant' });
    }
    moving.current = true;
    const ms = Math.min(1600, 850 + Math.abs(aim() - scrollY) * 0.25);
    setAir(aim() < scrollY ? 'up' : 'down');
    setOut(true);
    const id = setTimeout(() => {
      const y0 = root.current.getBoundingClientRect().bottom;
      spot.current = next;
      if (!home) flushSync(() => { setOut(false); setWait(ms * 0.8); setStep(to); });
      glide(y0, ms, aim, () => {
        moving.current = false;
        setAir(null);
        if (home) { setOut(false); setHere(true); setStep(null); }
      });
    }, 160);
    abort.current = () => clearTimeout(id);
  };
  const hide = () => {
    if (moving.current && !abort.current) return;
    abort.current?.();
    abort.current = null;
    moving.current = true;
    setAir(null);
    setDuck(true);
    setTimeout(() => { moving.current = false; setDuck(false); setOut(false); setHere(false); setStep(null); }, still() ? 0 : 240);
  };
  const leave = () => (step ? hide() : setStep(null));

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

  useEffect(() => {
    if (!step) return;
    const ro = new ResizeObserver(() => moving.current || place());
    ro.observe(document.querySelector('#main'));
    return () => ro.disconnect();
  }, [step]);
  useEffect(() => () => abort.current?.(), []);

  const words = stop?.say.split(' ') ?? [];
  const body = (
    <div ref={root} key={stop?.at ? 'tour' : 'home'} className="xeno" data-step={step ?? undefined} data-duck={duck || undefined} data-tour={!!stop?.at || undefined} data-air={air ?? undefined} data-out={out || undefined} data-here={here || undefined} style={{ '--n': Math.ceil(words.length * 0.2), '--wait': `${step ? wait : 0}ms` }}>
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
              ? <button ref={next} type="button" className="xeno-go" onClick={() => fly(null)}>back to the top</button>
              : <button ref={next} type="button" className="xeno-go" onClick={() => fly(step + 1)}>{step ? 'next' : 'show me around'}</button>}
            {step < LAST && <button type="button" className="xeno-no" onClick={leave}>{step ? 'stop' : 'not now'}</button>}
            {step > 0 && <span className="xeno-count">{step}/{LAST}</span>}
          </div>
        </div>
      )}
      <button ref={bot} type="button" className="bot" aria-label="Xeno, the tour guide" aria-expanded={step !== null} onClick={() => { hi(); if (!step) setStep(step === null ? 0 : null); }}>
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
  return stop?.at ? createPortal(body, document.querySelector('#main')) : body;
}
