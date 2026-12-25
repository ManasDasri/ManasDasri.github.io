import Shell from '@/components/Shell';
import Sky from '@/components/Sky';
import Avatar from '@/components/Avatar';
import Signature from '@/components/Signature';
import Poster from '@/components/Poster';
import Year from '@/components/Year';
import { Greeting } from '@/components/HomeClient';
import { getContributions, getTickerData } from '@/lib/ticker';
import { getPosts } from '@/lib/posts';
import { oss, openTo } from '@/lib/data';
import { rest, wall } from '@/lib/press';

export const metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Manas Dasari · Writing' }] } },
};

const MERGED_PRS = 'https://github.com/search?q=author%3AManasDasri+is%3Apr+is%3Amerged+-user%3AManasDasri+-user%3ASprout-DevLabs+-user%3AFieldLensAI&type=pullrequests';
const SPAN = ['w7', 'w5', 'w4', 'w4', 'w4', 'w5', 'w7'];
const day = (d) => new Date(d).toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export default async function Home() {
  const [days, { mergedPRs }] = await Promise.all([getContributions(), getTickerData()]);

  return (
    <Shell wide>
      <Sky>
        <div className="hero">
          <p className="hero-line">Systems engineer, building developer tools and running machine learning experiments.</p>
          <h1><span>Manas</span> <span>Dasari</span></h1>
        </div>
      </Sky>

      <section id="about" className="about">
        <div>
          <p className="about-hi"><Greeting />! I’m Manas.</p>
          <p className="about-say">I build small tools, put them on the internet, <span>and see what sticks.</span></p>
        </div>
        <div className="about-side">
          <Avatar />
          <Signature className="about-sign" />
        </div>
        <dl className="facts">
          <div><dt>Now</dt><dd>Third-year CS student at Amrita, Bengaluru</dd></div>
          <div><dt>Writes</dt><dd>Rust, Go, Python and TypeScript</dd></div>
          {mergedPRs ? <div><dt>Merged</dt><dd><a href={MERGED_PRS} target="_blank" rel="noopener noreferrer">{mergedPRs} pull requests</a> into other people’s projects</dd></div> : null}
          <div><dt>Open to</dt><dd>{openTo.map(([label, subject], i) => (
            <span key={label}>{i ? ', ' : ''}<a href={`mailto:dasarimanas049@gmail.com?subject=${encodeURIComponent(subject)}`}>{label}</a></span>
          ))}</dd></div>
        </dl>
      </section>

      <section id="work" className="part">
        <header className="part-head"><h2>Work</h2><a href="/projects/">All {wall.length + rest.length} projects</a></header>
        <div className="wall">
          {wall.map((p, i) => <Poster key={p.key} p={p} n={i + 1} className={SPAN[i]} />)}
        </div>
        <ul className="offcuts">
          {rest.map((p) => (
            <li key={p.key}><a href={p.href}><i style={{ background: p.inks[0] }} aria-hidden="true" /><b>{p.name}</b><span>{p.line}</span></a></li>
          ))}
        </ul>
      </section>

      <section id="open-source" className="part">
        <header className="part-head"><h2>Open source</h2><a href={MERGED_PRS} target="_blank" rel="noopener noreferrer">Every merged PR</a></header>
        <ul className="ledger">
          {oss.map((o) => (
            <li key={o.repo + o.pr}>
              <a href={o.href} target="_blank" rel="noopener noreferrer">
                <img src={`https://github.com/${o.repo.split('/')[0]}.png?size=80`} alt="" loading="lazy" width="36" height="36" />
                <b>{o.name}</b>
                <span className="ledger-what">{o.about}</span>
                <span className="ledger-pr">{o.pr}{o.stars ? <small>★ {o.stars}</small> : null}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Year days={days} />

      <section id="writing" className="part">
        <header className="part-head"><h2>Writing</h2><a href="/writing/">braincache, my blog</a></header>
        <ul className="posts">
          {getPosts().map((p) => (
            <li key={p.slug}><a href={`/writing/${p.slug}/`}><b>{p.title}</b><span>{day(p.date)}</span><span>{p.readMins} min</span></a></li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
