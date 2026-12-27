export default function Drift({ items }) {
  return (
    <div className="drift">
      <div className="drift-row">
        {[0, 1, 2].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} aria-label="Projects that merged my code">
            {items.map(({ repo, name, pr, href }) => (
              <li key={repo}><i aria-hidden="true" /><a href={href} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined} data-tip={pr.startsWith('#') ? '1 PR' : pr}>{name}</a></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
