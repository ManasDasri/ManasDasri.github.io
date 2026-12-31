export default function Section({ id, title, note, children }) {
  return (
    <section id={id} className="part">
      <header className="mb-5">
        <h2 className="sec-title">{title}</h2>
        {note && <p className="sec-note mt-1.5">{note}</p>}
      </header>
      <div className="section-body min-w-0">{children}</div>
    </section>
  );
}
