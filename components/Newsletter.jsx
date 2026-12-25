'use client';

import { useState } from 'react';
import Glass from './Glass';

const BUTTONDOWN = '';
const EMAIL = 'dasarimanas049@gmail.com';

export default function Newsletter() {
  const [sent, setSent] = useState(false);
  const send = (e) => {
    if (BUTTONDOWN) return;
    e.preventDefault();
    const from = new FormData(e.currentTarget).get('email');
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Add me to braincache')}&body=${encodeURIComponent(`Please send new posts to ${from}`)}`;
    setSent(true);
  };
  return (
    <form className="letter card" action={BUTTONDOWN ? `https://buttondown.com/api/emails/embed-subscribe/${BUTTONDOWN}` : undefined} method="post" onSubmit={send}>
      <Glass name="mail" size={34} />
      <div>
        <h2>Get braincache by email</h2>
        <p role="status">{sent ? 'Your mail app should be open. Press send there and you’re on the list.' : 'My old site had 2k+ monthly readers. Then I changed the domain and redesigned everything, so you’d be early again. One email per new post.'}</p>
      </div>
      <div className="letter-row">
        <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@example.com" aria-label="Your email" />
        <button type="submit">Subscribe</button>
      </div>
    </form>
  );
}
