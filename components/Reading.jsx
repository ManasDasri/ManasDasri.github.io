import { reading } from '@/lib/data';
import Shelf from './Shelf';

export function ReadingGroups() {
  const books = reading.filter((r) => r.kind === 'book' || r.kind === 'read');
  const papers = reading.filter((r) => r.kind === 'paper');
  return (
    <>
      <section aria-labelledby="shelf" className="part">
        <h2 id="shelf" className="sec-title mb-4">Read in 2026</h2>
        <Shelf books={books} />
      </section>
      <section aria-labelledby="papers" className="part">
        <h2 id="papers" className="sec-title mb-4">Papers</h2>
        <ul className="rows rows-two">
          {papers.map((r) => (
            <li key={r.title}>
              <a href={r.href} target="_blank" rel="noopener noreferrer">
                <b>{r.title}</b>
                <span className="row-end">{r.author}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
