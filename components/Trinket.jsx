'use client';

import { useRef } from 'react';

const LAYERS = Array.from({ length: 15 }, (_, i) => i * 0.4 - 2.8);

export default function Trinket({ src, width, label }) {
  const body = useRef(null), drag = useRef({});
  const now = () => parseFloat(getComputedStyle(body.current).rotate.split(' ').pop()) || 0;
  const turn = (deg, ms) => {
    body.current.style.setProperty('--ms', `${ms}ms`);
    body.current.style.rotate = `y ${deg}deg`;
  };
  const land = (deg) => {
    const to = Math.round(deg / 360) * 360;
    turn(to, 500 + Math.min(2600, Math.abs(to - now()) * 2));
  };
  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { held: true, moved: false, start: e.clientX, x: e.clientX, t: e.timeStamp, from: now(), v: 0 };
    turn(drag.current.from, 0);
  };
  const move = (e) => {
    const d = drag.current;
    if (!d.held) return;
    d.moved ||= Math.abs(e.clientX - d.start) > 3;
    d.v = d.v * 0.4 + ((e.clientX - d.x) / Math.max(1, e.timeStamp - d.t)) * 0.6;
    d.x = e.clientX;
    d.t = e.timeStamp;
    turn(d.from + (d.x - d.start) * 4, 0);
  };
  const up = (e) => {
    const d = drag.current;
    if (!d.held) return;
    d.held = false;
    if (d.moved || e.type === 'pointercancel') land(now() + (e.timeStamp - d.t < 80 ? d.v * 1100 : 0));
  };
  const click = (e) => {
    if (!e.detail || !drag.current.moved) land(now() + 720);
  };
  return (
    <button type="button" className="trinket" aria-label={label} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={click}>
      <span ref={body}>
        {LAYERS.map((z) => <img key={z} src={src} alt="" width={width} height="24" draggable="false" style={{ transform: `translateZ(${z}px)` }} />)}
      </span>
    </button>
  );
}
