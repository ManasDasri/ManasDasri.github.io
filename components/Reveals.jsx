'use client';

import { useEffect } from 'react';

const ITEMS = [
  '.about-list > li', '#open-source li', '.social-cell > *', '.cert > *', '.stack-block', '.project-cell > *', '.resource > *', '.paper-row > *',
  '.post-row > *', '.latest > *', '.post-body > *', '.book', '.section-body > *', '.next-project > *', '#main > footer > *', '.receipt-feed', '.open-sign', '.open-now li > a',
].join(',');
const CARDS = '.resource, .project-cell';
const ROWS = `.social-cell, .cert, .paper-row, .post-row, ${CARDS}`;

export default function Reveals() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let gone = false, undo = () => {};
    (async () => {
      const [{ gsap }, { SplitText }] = await Promise.all([import('gsap'), import('gsap/SplitText'), document.fonts.ready]);
      if (gone) return;
      gsap.registerPlugin(SplitText);
      const below = (sel) => [...document.querySelectorAll(`#main :is(${sel})`)].filter((e) => {
        const r = e.getBoundingClientRect();
        return r.height && r.top > innerHeight;
      });
      const items = below(ITEMS).filter((e) => !e.parentElement.closest(ITEMS));
      const heads = below('.sec-title'), rules = below('.hatch-top');
      const all = [...items, ...heads, ...rules];
      const shut = (e) => (e.matches('.receipt-feed') ? { '--feed': 0 } : e.matches('.book') ? { opacity: 0, y: -46, rotate: -5 } : { opacity: 0, y: 26 });
      items.forEach((e) => gsap.set(e, { ...shut(e), transition: 'none' }));
      gsap.set(heads, { opacity: 0 });
      gsap.set(rules, { '--draw': 0 });

      const show = (e, delay) => {
        if (rules.includes(e)) return gsap.to(e, { '--draw': 1, duration: 1.3, ease: 'expo.out', clearProps: '--draw' });
        if (heads.includes(e)) {
          const split = new SplitText(e, { type: 'lines', mask: 'lines', linesClass: 'ln' });
          gsap.set(e, { opacity: 1 });
          return gsap.from(split.lines, { yPercent: 115, rotate: 2.5, transformOrigin: '0 100%', duration: 1.05, ease: 'expo.out', stagger: 0.08, onComplete: () => { split.revert(); gsap.set(e, { clearProps: 'opacity' }); } });
        }
        if (e.matches('.receipt-feed')) return gsap.to(e, { '--feed': 1, delay: 0.25, duration: 2.6, ease: 'steps(34)', clearProps: '--feed,transition' });
        const book = e.matches('.book');
        return gsap.to(e, {
          opacity: 1, y: 0, ...(book && { rotate: 0 }),
          delay, duration: 0.95, ease: book ? 'bounce.out' : 'expo.out', clearProps: 'all',
        });
      };
      const groups = new Map();
      all.forEach((e) => {
        const key = e.parentElement.matches(ROWS) ? e.parentElement : e;
        groups.set(key, [...(groups.get(key) ?? []), e]);
      });
      const io = new IntersectionObserver((seen) => {
        let n = 0;
        seen.filter((s) => s.isIntersecting).forEach(({ target }) => {
          io.unobserve(target);
          const group = groups.get(target), wait = items.includes(group[0]) ? Math.min(n++ * 0.07, 0.6) : 0;
          group.forEach((e, i) => show(e, wait + (target.matches(CARDS) ? 0 : i * 0.05)));
        });
      }, { rootMargin: '1000000px 0px -14% 0px' });
      groups.forEach((_, e) => io.observe(e));

      const open = () => {
        io.disconnect();
        gsap.killTweensOf(all);
        gsap.set(items, { clearProps: 'all' });
        gsap.set(heads, { clearProps: 'opacity' });
        gsap.set(rules, { clearProps: '--draw' });
      };
      addEventListener('beforeprint', open);
      undo = () => { removeEventListener('beforeprint', open); open(); };
    })();
    return () => { gone = true; undo(); };
  }, []);
  return null;
}
