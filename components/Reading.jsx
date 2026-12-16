import { reading } from '@/lib/data';

const WEAVES = ['hatch', 'bars', 'cross', 'thin', 'rows'];
const pick = (s, n) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % n;

function Spine({ r }) {
  return (
    <li className="spine" style={{ '--tall': 78 + pick(r.title, 5) * 5.5, '--fat': r.title.length > 20 ? 16 : 9 + pick(r.author, 4) }}>
      <span className={`spine-band weave-${WEAVES[pick(r.title + r.author, WEAVES.length)]}`} aria-hidden="true" />
      <span className="spine-title">{r.title}</span>
      <span className="spine-author">{r.author}{r.progress != null && `, ${r.progress}%`}</span>
    </li>
  );
}

export function ReadingGroups() {
  const books = reading.filter((r) => r.kind === 'book' || r.kind === 'read');
  const papers = reading.filter((r) => r.kind === 'paper');
  return (
    <>
      <section aria-labelledby="shelf" className="hatch-top pt-10">
        <h2 id="shelf" className="sec-title px-6 sm:px-9 mb-8">Read in 2026</h2>
        <ul className="shelf">
          {books.map((r) => <Spine key={r.title} r={r} />)}
        </ul>
      </section>
      <section aria-labelledby="papers" className="pt-12">
        <h2 id="papers" className="sec-title px-6 sm:px-9 mb-6">Papers</h2>
        <ul className="lit ruled list-none m-0 p-0">
          {papers.map((r) => (
            <li key={r.title} className="grid">
              <a href={r.href} target="_blank" rel="noopener noreferrer" className="paper-row">
                <span>{r.title}</span>
                <span className="font-mono text-[11px] opacity-60 shrink-0">{r.author}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
