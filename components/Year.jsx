const R = [0.1, 0.22, 0.31, 0.4, 0.48];

export default function Year({ days }) {
  if (!days?.length) return null;
  const lead = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + lead) / 7);
  const total = days.reduce((n, d) => n + d.count, 0);
  const d = R.map(() => '');
  days.forEach(({ level }, i) => {
    const r = R[level], x = Math.floor((i + lead) / 7) + 0.5, y = ((i + lead) % 7) + 0.5;
    d[level] += `M${(x - r).toFixed(2)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  });
  return (
    <figure className="year">
      <svg viewBox={`0 0 ${weeks} 7`} preserveAspectRatio="xMaxYMid slice" role="img" aria-label={`${total.toLocaleString('en')} GitHub contributions in the last year`}>
        {d.map((path, i) => <path key={i} d={path} className={i === 4 ? 'year-hot' : ''} />)}
      </svg>
      <figcaption><a href="https://github.com/ManasDasri" target="_blank" rel="noopener noreferrer">{total.toLocaleString('en')} contributions on GitHub in the last year</a><span>one dot a day, the busier the bigger</span></figcaption>
    </figure>
  );
}
