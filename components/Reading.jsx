import { reading } from '@/lib/data';

function Book({ r }) {
  return (
    <li className="book-slot">
      <span className="book-stand">
        <span className="book" style={{ '--spine': r.spine }}>
          <span className="book-turn">
            <i className="book-spine" aria-hidden="true" />
            <img src={`/covers/${r.cover}.webp`} alt="" width="300" height="454" />
          </span>
        </span>
      </span>
      <span className="book-ledge" aria-hidden="true" />
      <span className="book-name">{r.title}<span>{r.author}{r.progress != null && `, ${r.progress}%`}</span></span>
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
        <ul className="bookcase">
          {books.map((r) => <Book key={r.title} r={r} />)}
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
