import Shell from '@/components/Shell';
import Avatar from '@/components/Avatar';
import DocLink from '@/components/DocLink';
import Glass from '@/components/Glass';
import { RisoPrint } from '@/components/RisoScene';
import { getTickerData } from '@/lib/ticker';
import { getPosts } from '@/lib/posts';
import { bookCall, oss, projects, socials } from '@/lib/data';
import { SOCIAL_ICONS } from '@/lib/socialIcons';
import { EXT, MARKS } from '@/lib/marks';
import { INK } from '@/lib/press';

export const metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Manas Dasari · Writing' }] } },
};

const MERGED_PRS = 'https://github.com/search?q=author%3AManasDasri+is%3Apr+is%3Amerged+-user%3AManasDasri+-user%3ASprout-DevLabs+-user%3AFieldLensAI&type=pullrequests';
const SHOWN = ['sprout', 'atmos', 'forme', 'flow', 'nerv', 'unclaimed', 'kairon', 'linklab'];
const keyOf = (p) => p.slug ?? p.name;
const shown = SHOWN.map((k) => projects.find((p) => keyOf(p) === k));
const day = (d) => new Date(d).toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const out = { target: '_blank', rel: 'noopener noreferrer' };

export default async function Home() {
  const { mergedPRs } = await getTickerData();

  return (
    <Shell wide>
      <div className="art" aria-hidden="true">
        <i className="art-moon" /><i className="art-geese" /><i className="art-wave" />
        <i className="art-koi" /><i className="art-flying" /><i className="art-carp" />
      </div>

      <section id="about" className="intro">
        <header className="who">
          <Avatar />
          <div>
            <h1>Manas Dasari</h1>
            <p>Systems engineer · Bengaluru · <a href="mailto:dasarimanas049@gmail.com">dasarimanas049@gmail.com</a></p>
          </div>
        </header>
        <p>I’m a third-year CS student at Amrita. I build developer tools in Rust, Go, Python and TypeScript, and run machine learning experiments on the side.</p>
        <p>
          Right now I’m working on <a href="/projects/sprout/">Sprout</a>, which maps a codebase for you and your AI agent, and <a href="/projects/atmos/">Atmos</a>, which shows the air quality across India.
          {mergedPRs ? <> I’ve also had <a href={MERGED_PRS} {...out}>{mergedPRs} pull requests</a> merged into other people’s projects.</> : null}
        </p>
        <p className="intro-links">
          You can find me on {socials.slice(0, 3).map((s, i) => (
            <span key={s.label}>{['', ', ', ' and '][i]}<a href={s.href} {...out} aria-label={s.label}><Glass name={SOCIAL_ICONS[s.label]} size={23} /></a></span>
          ))}, read my <span className="tie"><Glass name="file" size={21} /> <DocLink doc="resume">resume</DocLink></span>, or <span className="tie"><Glass name="calendar" size={21} /> <a href={bookCall} {...out}>book a call</a></span>.
        </p>
      </section>

      <section id="work" className="part">
        <header className="part-head"><h2><Glass name="folder" />Projects</h2></header>
        <ul className="mounts">
          {shown.map((p) => {
            const key = keyOf(p), shot = p.screenshots?.[0]?.src;
            return (
              <li key={key}>
                <a href={p.slug ? `/projects/${p.slug}/` : p.link}>
                  <span className="mount">{shot ? <img src={shot} alt="" loading="lazy" /> : <RisoPrint scene={key} inks={INK} className="mount-print" />}</span>
                  <span className="mount-head"><b>{p.name}</b><time>{p.started?.slice(0, 4)}</time></span>
                  <span className="mount-line">{(MARKS[key]?.[2] ?? p.tagline).replace(/\.$/, '')}</span>
                  <span className="mount-tech">{(p.tags ?? []).filter((t) => t.icon).map(({ label, icon: Icon }) => <Icon key={label} title={label} />)}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <a href="/projects/" className="more">Show all {projects.length} projects</a>
      </section>

      <section id="open-source" className="part">
        <header className="part-head"><h2><Glass name="merge" />Open source</h2></header>
        <ul className="rows">
          {oss.slice(0, 5).map((o) => (
            <li key={o.repo}>
              <a href={o.href} {...out}>
                <span className="row-when">{day(o.merged)}</span>
                <b>{o.name}</b>
                <span className="row-end">{o.pr}</span>
                <span className="row-what">{o.about}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href={MERGED_PRS} {...out} className="more">Show every merged pull request</a>
      </section>

      <section id="writing" className="part">
        <header className="part-head"><h2><Glass name="pen" />Writing</h2></header>
        <ul className="rows">
          {getPosts().map((p) => (
            <li key={p.slug}>
              <a href={`/writing/${p.slug}/`}>
                <span className="row-when">{day(p.date)}</span>
                <b>{p.title}</b>
                <span className="row-end">{p.readMins} min</span>
              </a>
            </li>
          ))}
        </ul>
        <a href="/writing/" className="more">Open braincache, my blog</a>
      </section>
    </Shell>
  );
}
