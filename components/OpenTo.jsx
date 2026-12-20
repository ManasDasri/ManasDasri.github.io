import { openTo } from '@/lib/data';

export default function OpenTo() {
  return (
    <p className="open-to rise" style={{ '--i': 3 }}>
      <span className="open-to-lead">open to</span>
      {openTo.map(([label, subject], i) => (
        <a key={label} href={`mailto:dasarimanas049@gmail.com?subject=${encodeURIComponent(subject)}`} style={{ '--d': `${0.9 + i * 0.28}s` }}>
          <svg viewBox="0 0 26 24" aria-hidden="true">
            <path d="M4.2 5.6C8 4.8 14 5 18.6 5.3C18.9 10 18.8 15 18.3 20C13.5 20.5 8.6 20.4 4.4 19.9C3.8 15 3.9 10.2 4.5 5" />
            <path className="open-to-tick" pathLength="1" d="M7.6 12.2C9 13.6 10.2 15 11.2 16.6C14 10.6 18 5.6 23.4 2.2" />
          </svg>
          {label}
        </a>
      ))}
    </p>
  );
}
