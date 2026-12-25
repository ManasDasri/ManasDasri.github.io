'use client';

import { useEffect, useRef, useState } from 'react';

export default function Film() {
  const video = useRef(null);
  const [loud, setLoud] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setStill(true);
    const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.35 });
    seen.observe(v);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    v.muted = loud;
    if (!loud) v.currentTime = 0;
    v.play().catch(() => {});
    setLoud(!loud);
  };

  return (
    <figure className="film">
      <div className="film-screen" data-vt="cover">
        <video ref={video} src="/projects/numo/launch.mp4" poster="/projects/numo/poster.webp" width="1440" height="810" muted loop playsInline preload="none" controls={still} aria-label="Numo’s launch video, 9 seconds" />
        {!still && <button type="button" className="film-sound" onClick={toggle} aria-pressed={loud}>{loud ? 'Mute' : 'Play with sound'}</button>}
      </div>
    </figure>
  );
}
