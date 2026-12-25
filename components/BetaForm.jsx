'use client';

import { useState } from 'react';

const EMAIL = 'dasarimanas049@gmail.com';

export default function BetaForm() {
  const [sent, setSent] = useState(false);
  const send = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const body = [`Name: ${d.name}`, `Email: ${d.email}`, `Uses: ${d.ai}`, '', 'First job for a bot:', d.job].join('\r\n');
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Numo beta: ${d.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <div className="film beta-stage">
      <form onSubmit={send} className="beta-form">
        <label>Your name<input name="name" required maxLength={80} autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required maxLength={120} autoComplete="email" /></label>
        <label className="beta-wide">Which AI do you use?
          <select name="ai" required defaultValue=""><option value="" disabled>Pick one</option><option>Claude</option><option>ChatGPT</option><option>Both</option><option>Neither yet</option></select>
        </label>
        <label className="beta-wide">What’s the first job you’d give a bot?<textarea name="job" required rows={3} maxLength={800} placeholder="Sorting a year of receipts, probably" /></label>
        <div className="beta-wide beta-end">
          <button type="submit">Apply</button>
          <p role="status">{sent ? <>Your mail app should be open with this filled in. Press send there to finish. Nothing opened? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</> : 'Mac only. This opens in your mail app, ready to send.'}</p>
        </div>
      </form>
    </div>
  );
}
