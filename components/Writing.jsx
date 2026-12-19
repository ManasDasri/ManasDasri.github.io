import { getPosts } from '@/lib/posts';
import { DEMOS } from './demos';

const fmt = (d, month = 'long') => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { month, day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export function Byline({ post }) {
  return (
    <p className="byline">
      <img src="/pfp-112.jpg" alt="" />
      <span>
        <span className="block text-text">Manas Dasari</span>
        <time dateTime={post.date}>{fmt(post.date)}</time> · {post.readMins} min read
      </span>
    </p>
  );
}

function Tags({ post }) {
  return <span className="post-tags">{post.tags.map((t) => <span key={t}>#{t}</span>)}</span>;
}

function Latest({ post }) {
  const href = `/writing/${post.slug}/`;
  const opening = post.segments.find((s) => s.html)?.html.match(/<p>[\s\S]*?<\/p>/)?.[0];
  const Demo = DEMOS[post.segments.find((s) => s.demo)?.demo];
  return (
    <article className="latest hatch-top">
      <p className="latest-tag">latest post</p>
      <h2 className="latest-title"><a href={href} style={{ viewTransitionName: `post-${post.slug}` }}>{post.title}</a></h2>
      <Byline post={post} />
      {opening && <div className="post-body post-open mt-7" dangerouslySetInnerHTML={{ __html: opening }} />}
      {Demo && <Demo />}
      <p className="latest-more"><a href={href}>Keep reading →</a><Tags post={post} /></p>
    </article>
  );
}

export function PostList() {
  const [latest, ...older] = getPosts();
  return (
    <>
      <Latest post={latest} />
      <section aria-labelledby="older" className="pt-12">
        <h2 id="older" className="sec-title px-6 sm:px-9 mb-6">Earlier posts</h2>
        <ul className="lit ruled list-none m-0 p-0">
          {older.map((post) => (
            <li key={post.slug} className="grid">
              <a href={`/writing/${post.slug}/`} className="post-row">
                <time dateTime={post.date} className="font-mono text-[11px] text-mute">{fmt(post.date, 'short')}</time>
                <span className="min-w-0">
                  <span className="post-title" style={{ viewTransitionName: `post-${post.slug}` }}>{post.title}</span>
                  <span className="block text-text/70 text-[14px] leading-relaxed mt-2.5 max-w-[56ch]">{post.summary}</span>
                  <span className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-mute mt-3">
                    {post.readMins} min read{post.segments.some((s) => s.demo) && ', interactive'}
                    <Tags post={post} />
                  </span>
                </span>
              </a>
            </li>
          ))}
          <li className="bg-paper px-6 sm:px-9 py-7 text-[14px] text-text/75">More posts in the works. <a href="/feed.xml" className="text-text underline underline-offset-4">Follow braincache via RSS</a></li>
        </ul>
      </section>
    </>
  );
}
