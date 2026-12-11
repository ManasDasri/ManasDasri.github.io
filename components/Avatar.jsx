'use client';

import { useState } from 'react';

export default function Avatar() {
  const [on, setOn] = useState(false);
  return (
    <div className="avatar-wrap">
      <span key={on} className="avatar-hint" aria-hidden="true">
        {on ? 'you found me!' : <span><span className="hint-click">click</span><span className="hint-tap">tap</span> me</span>}
        {!on && <svg viewBox="0 0 34 30"><path d="M3 5C17 1 27 8 24 25M17 19L24 26L31 18" /></svg>}
      </span>
      <button type="button" className="avatar" data-on={on || undefined} aria-label={on ? 'You found me! Go back to the avatar' : 'Show my real photo'} onClick={() => setOn(!on)}>
        <img src="/pfp_main.jpeg" alt="Manas Dasari" />
        <img src="/me.jpg" alt="" className="avatar-real" />
      </button>
    </div>
  );
}
