'use client';

import { useRef, useState } from 'react';
import Glass from './Glass';

export default function Posts({ posts, preview }) {
  const [hot, setHot] = useState(null);
  const peek = useRef(null);
  const aim = (e) => {
    if (!preview || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    peek.current.style.translate = `${(e.clientX - box.left) * 0.25 + box.width * 0.42}px ${e.clientY - box.top}px`;
  };
  return (
    <div className="posts" onPointerMove={aim} onPointerLeave={() => setHot(null)}>
      <ul>
        {posts.map((p) => (
          <li key={p.slug} onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(p.slug)}>
            <a href={`/writing/${p.slug}/`}>
              <b data-vt="title">{p.title}</b>
              <span className="post-sum">{p.summary}</span>
              <span className="chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</span>
              <span className="post-foot">
                <Glass name="calendar" size={16} /><time dateTime={p.date}>{p.day}</time> · {p.readMins} min read
                <span className="post-go">Read more <span aria-hidden="true">→</span></span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {preview && <div ref={peek} className="peek" data-on={hot !== null || undefined} aria-hidden="true">
        {posts.map((p) => <img key={p.slug} src={`/og/post-${p.slug}.png`} alt="" loading="lazy" data-on={hot === p.slug || undefined} />)}
      </div>}
    </div>
  );
}
