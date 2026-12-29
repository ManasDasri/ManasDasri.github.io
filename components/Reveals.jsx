'use client';

import { useEffect } from 'react';

const ITEMS = [
  '.folders > li', '.posts li', '.mounts > li', '.rows > li', '.stack > div', '.pool', '.hello > *', '.post-body > *', '.book', '.section-body > *', '.next-project > *',
].join(',');

export default function Reveals() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let gone = false, undo = () => {};
    (async () => {
      const [{ gsap }, { SplitText }] = await Promise.all([import('gsap'), import('gsap/SplitText'), document.fonts.ready]);
      if (gone) return;
      gsap.registerPlugin(SplitText);
      const below = (sel) => [...document.querySelectorAll(`:is(#main, .foot) :is(${sel})`)].filter((e) => {
        const r = e.getBoundingClientRect();
        return r.height && r.top > innerHeight;
      });
      const items = below(ITEMS).filter((e) => !e.parentElement.closest(ITEMS));
      const heads = below('.sec-title, .part-head h2');
      const all = [...items, ...heads];
      const shut = (e) => (e.matches('.book') ? { opacity: 0, y: -46, rotate: -5 } : { opacity: 0, y: 26 });
      items.forEach((e) => gsap.set(e, { ...shut(e), transition: 'none' }));
      gsap.set(heads, { opacity: 0 });

      const show = (e, delay) => {
        if (heads.includes(e)) {
          const split = new SplitText(e.querySelector(':scope > span') ?? e, { type: 'lines', mask: 'lines', linesClass: 'ln' });
          gsap.to(e, { opacity: 1, duration: 0.3 });
          return gsap.from(split.lines, { yPercent: 115, rotate: 2.5, transformOrigin: '0 100%', duration: 1.05, ease: 'expo.out', stagger: 0.08, onComplete: () => { split.revert(); gsap.set(e, { clearProps: 'opacity' }); } });
        }
        const book = e.matches('.book');
        return gsap.to(e, {
          opacity: 1, y: 0, ...(book && { rotate: 0 }),
          delay, duration: 0.95, ease: book ? 'bounce.out' : 'expo.out', clearProps: 'opacity,transform,translate,rotate,scale,transition',
        });
      };
      const io = new IntersectionObserver((seen) => {
        let n = 0;
        seen.filter((s) => s.isIntersecting).forEach(({ target }) => {
          io.unobserve(target);
          show(target, items.includes(target) ? Math.min(n++ * 0.07, 0.6) : 0);
        });
      }, { rootMargin: '1000000px 0px -14% 0px' });
      all.forEach((e) => io.observe(e));

      const open = () => {
        io.disconnect();
        gsap.killTweensOf(all);
        gsap.set(items, { clearProps: 'opacity,transform,translate,rotate,scale,transition' });
        gsap.set(heads, { clearProps: 'opacity' });
      };
      addEventListener('beforeprint', open);
      undo = () => { removeEventListener('beforeprint', open); open(); };
    })();
    return () => { gone = true; undo(); };
  }, []);
  return null;
}
