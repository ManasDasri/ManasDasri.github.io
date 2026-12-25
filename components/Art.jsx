export default function Art({ show }) {
  return (
    <div className="art" aria-hidden="true">
      {['night', ...show].map((name) => <i key={name} className={`art-${name}`} />)}
    </div>
  );
}
