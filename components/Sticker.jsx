'use client';

import { useRef, useState } from 'react';
import * as Trazo from 'trazo-stickers';

// A Trazo sticker you can peel off and move: it lifts and tilts while held, and stays
// where it's dropped. Double-click puts it back.
export default function Sticker({ name, size, rotate, style, float }) {
  const S = Trazo[name];
  const [at, setAt] = useState({ x: 0, y: 0 });
  const [held, setHeld] = useState(false);
  const drag = useRef(null);

  return (
    <span
      className={`sticker sticker-drag absolute ${float && !held ? 'sticker-float' : ''} ${held ? 'is-held' : ''}`}
      style={{ ...style, transform: `translate(${at.x}px, ${at.y}px) rotate(${held ? drag.current.tilt : 0}deg) scale(${held ? 1.12 : 1})` }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { sx: e.clientX - at.x, sy: e.clientY - at.y, tilt: 0, lx: e.clientX };
        setHeld(true);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!held || !d) return;
        d.tilt = Math.max(-18, Math.min(18, (e.clientX - d.lx) * 1.5)); // swings with the motion
        d.lx = e.clientX;
        setAt({ x: e.clientX - d.sx, y: e.clientY - d.sy });
      }}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      onDoubleClick={() => setAt({ x: 0, y: 0 })}
      title="drag me"
      aria-hidden="true"
    >
      <S size={size} rotate={rotate} />
    </span>
  );
}

// A small sticker set into a line of text, after a phrase it goes with; it wiggles on hover.
export function InlineSticker({ name, size = 24, rotate = 0 }) {
  const S = Trazo[name];
  return (
    <span className="inline-sticker" aria-hidden="true">
      <S size={size} rotate={rotate} />
    </span>
  );
}
