import { getPosts } from '@/lib/posts';

const fmt = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export function PostList() {
  return (
    <ul className="lit ruled list-none m-0 p-0">
      {getPosts().map((post) => (
        <li key={post.slug} className="grid">
          <a href={`/writing/${post.slug}/`} className="post-row">
            <span className="font-mono text-[11px] text-mute">{fmt(post.date)}</span>
            <span className="min-w-0">
              <span className="post-title" style={{ viewTransitionName: `post-${post.slug}` }}>{post.title}</span>
              <span className="block font-mono text-[11px] text-mute mt-2">
                {post.readMins} min read{post.segments.some((s) => s.demo) && ', interactive'}
              </span>
              <span className="block text-text/70 text-[13.5px] leading-relaxed mt-2 max-w-[56ch]">{post.summary}</span>
            </span>
          </a>
        </li>
      ))}
      <li className="bg-paper px-6 sm:px-9 py-5 font-mono text-xs text-mute">more posts in the works, <a href="/feed.xml" className="text-text underline underline-offset-4">follow via RSS</a></li>
    </ul>
  );
}
