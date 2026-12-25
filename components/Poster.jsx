import { RisoPrint } from './RisoScene';

export default function Poster({ p, n, className = '' }) {
  const out = p.href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' };
  const [paper, ink] = p.inks;
  return (
    <a href={p.href} {...out} className={`poster ${className}`} style={{ '--stock': paper, '--print': ink }}>
      <span className="poster-top">
        <span>{String(n).padStart(2, '0')}</span>
        <span>{p.name.toLowerCase().replace(/\s+/g, '-')}{p.ext}</span>
        <span>{p.year}</span>
      </span>
      <span className="poster-art">
        {p.shot && <img src={p.shot} alt="" loading="lazy" />}
        <RisoPrint scene={p.key} inks={p.inks} className="poster-print" />
      </span>
      <span className="poster-name">{p.name}</span>
      <span className="poster-line">{p.line}<span aria-hidden="true">↗</span></span>
    </a>
  );
}
