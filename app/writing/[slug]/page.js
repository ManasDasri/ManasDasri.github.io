import { notFound } from 'next/navigation';
import { getPost, getPosts } from '@/lib/posts';
import { grain } from '@/lib/marks';
import Shell from '@/components/Shell';
import { DEMOS } from '@/components/demos';
import { Byline } from '@/components/Writing';
import Surge from '@/components/kit/Surge';
import Newsletter from '@/components/Newsletter';
import CodeCopy from '@/components/CodeCopy';
import ReadingPill from '@/components/ReadingPill';

function Toc({ toc }) {
  return (
    <ol className="list-none p-0 m-0 mt-2 flex flex-col gap-1.5">
      {toc.map((h) => (
        <li key={h.id} className={h.level === 3 && toc.some((t) => t.level === 2) ? 'pl-3' : ''}>
          <a href={`#${h.id}`} className="text-[13px] text-mute hover:text-text no-underline leading-snug">
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

const WARM = ['#ffb27a', '#f7a8b8', '#ffd58a', '#a8e0d1', '#c9b6ff'];

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getPost(params.slug);
  return {
    title: `${p.title} · braincache`,
    description: p.summary,
    openGraph: {
      type: 'article',
      title: p.title,
      description: p.summary,
      publishedTime: p.date,
      url: `/writing/${p.slug}/`,
      images: [{ url: `/og/post-${p.slug}.png`, width: 1200, height: 630, alt: p.title }],
    },
    twitter: { card: 'summary_large_image', images: [`/og/post-${p.slug}.png`] },
  };
}

export default function PostPage({ params }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  const all = getPosts(), i = all.findIndex((p) => p.slug === post.slug);
  const newer = all[i - 1], older = all[i + 1];
  const nth = all.length - i;
  const showToc = post.toc.length >= 3;

  return (
    <Shell art={['ray', 'turtle-left']} pill={<ReadingPill headings="#main article .post-body h3, #main article .post-body h2" />}>
        <article className="post">
          <a href="/writing/" className="rise back">
            ← <span className="braincache-logo is-small" aria-hidden="true" /> braincache
          </a>
          <span className="rise grain post-grain" style={grain(['#2f6fb5', WARM[nth % WARM.length], '#12325f'], (nth * 37) % 90)} aria-hidden="true" />
          <header className="mt-8 mb-10 max-w-[68ch]">
            <h1 data-vt="title" style={{ '--i': 2 }} className="rise morph page-title">
              {post.title}
            </h1>
            <p className="post-lede"><Surge>{post.summary}</Surge></p>
            <div className="rise mt-6" style={{ '--i': 3 }}><Byline post={post} /></div>
            <div className="rise chips mt-5" style={{ '--i': 4 }}>
              {post.tags.map((t) => (
                <span key={t}>
                  {t}
                </span>
              ))}
            </div>
          </header>

          <div className="max-w-[68ch] min-w-0">
            {showToc && (
              <details className="mb-8 card">
                <summary className="text-[13px] text-mute cursor-pointer">on this page</summary>
                <Toc toc={post.toc} />
              </details>
            )}
            {post.segments.map((s, i) => {
              if (s.html) return <div key={i} className={`post-body${i ? '' : ' post-open'}`} dangerouslySetInnerHTML={{ __html: s.html }} />;
              const Demo = DEMOS[s.demo];
              return Demo ? <Demo key={i} /> : null;
            })}
          </div>
          <CodeCopy />

          {post.original && (
            <p className="text-[13px] text-mute mt-12 pt-6 border-t border-line max-w-[68ch]">
              Also published on{' '}
              <a href={post.original} target="_blank" rel="noopener noreferrer" className="text-signal underline underline-offset-4">
                daily.dev
              </a>
              .
            </p>
          )}
          <div className="max-w-[68ch]"><Newsletter /></div>
          {(newer || older) && (
            <nav aria-label="More writing" className="grid gap-4 sm:grid-cols-2 mt-14 pt-8 border-t border-line max-w-[68ch]">
              {older ? (
                <a href={`/writing/${older.slug}/`} className="group no-underline">
                  <span className="text-[13px] text-mute">← older</span>
                  <span className="block font-head text-lg font-medium text-text group-hover:text-text transition-colors mt-1" data-vt="title">{older.title}</span>
                </a>
              ) : <span />}
              {newer && (
                <a href={`/writing/${newer.slug}/`} className="group no-underline sm:text-right">
                  <span className="text-[13px] text-mute">newer →</span>
                  <span className="block font-head text-lg font-medium text-text group-hover:text-text transition-colors mt-1" data-vt="title">{newer.title}</span>
                </a>
              )}
            </nav>
          )}
        </article>

    </Shell>
  );
}
