'use client';

import { useState } from 'react';

export default function CopyEmail({ email }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    dispatchEvent(new Event('copied'));
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  };
  return (
    <button type="button" className="copy" onClick={copy} aria-label={done ? 'copieeed!' : 'Copy my email address'}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={done ? 'm5 12.5 4.5 4.5L19 7' : 'M9 9h8.5A1.5 1.5 0 0 1 19 10.5V19a1.5 1.5 0 0 1-1.5 1.5H9A1.5 1.5 0 0 1 7.5 19v-8.5A1.5 1.5 0 0 1 9 9zM5 15.5V5.5A1.5 1.5 0 0 1 6.500 4H15'} /></svg>
    </button>
  );
}
