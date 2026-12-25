export default function Posts({ posts }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug}>
          <a href={`/writing/${p.slug}/`}>
            <time dateTime={p.date}>{p.month}</time>
            <b><span data-vt="title">{p.title}</span><Arrow /></b>
            <span className="post-sum">{p.summary}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export const Arrow = () => <svg className="post-arrow" viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1.5 10.5l9-9M3.5 1.5h7v7" /></svg>;
