export function Byline({ post }) {
  return (
    <p className="byline">
      <img src="/pfp-112.jpg" alt="" />
      <span>
        <span className="block text-text">Manas Dasari</span>
        <time dateTime={post.date}>{new Date(`${post.date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time> · {post.readMins} min read
      </span>
    </p>
  );
}
