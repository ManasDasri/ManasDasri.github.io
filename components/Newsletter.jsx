import Glass from './Glass';

export default function Newsletter() {
  return (
    <form className="letter card" action="https://buttondown.com/api/emails/embed-subscribe/braincache" method="post">
      <Glass name="mail" size={34} />
      <div>
        <h2>Get braincache by email</h2>
        <p>My old site had 2k+ monthly readers. Then I changed the domain and redesigned everything, so you’d be early again. One email per new post.</p>
      </div>
      <div className="letter-row">
        <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@example.com" aria-label="Your email" />
        <button type="submit">Subscribe</button>
      </div>
    </form>
  );
}
