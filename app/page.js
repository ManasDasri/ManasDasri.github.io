import Shell from '@/components/Shell';
import Bobble from '@/components/Bobble';
import Glass from '@/components/Glass';
import Folder, { keyOf } from '@/components/Folder';
import Tide from '@/components/Tide';
import Stack from '@/components/Stack';
import Wet from '@/components/Wet';
import LastPlayed from '@/components/LastPlayed';
import CopyEmail from '@/components/CopyEmail';
import Posts from '@/components/Posts';
import { getContributions, getLeetCode, getTickerData } from '@/lib/ticker';
import { postCards } from '@/lib/posts';
import { bookCall, oss, projects, socials } from '@/lib/data';
import { SOCIAL_ICONS } from '@/lib/socialIcons';

export const metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Manas Dasari · Writing' }] } },
};

const MERGED_PRS = 'https://github.com/search?q=author%3AManasDasri+is%3Apr+is%3Amerged+-user%3AManasDasri+-user%3ASprout-DevLabs+-user%3AFieldLensAI&type=pullrequests';
const SHOWN = ['sprout', 'atmos', 'flow', 'forme'];
const shown = SHOWN.map((k) => projects.find((p) => keyOf(p) === k));
const day = (d) => new Date(d).toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const out = { target: '_blank', rel: 'noopener noreferrer' };

export default async function Home() {
  const [{ mergedPRs }, commits, leetcode] = await Promise.all([getTickerData(), getContributions(), getLeetCode('ManasDasari')]);

  return (
    <Shell art={['clouds', 'branch', 'branch-right', 'ray', 'shark', 'turtle']}>

      <section id="about" className="intro">
        <header className="who">
          <Bobble />
          <div>
            <h1>Manas Dasari</h1>
            <p>Systems engineer · Bengaluru · <a href="mailto:dasarimanas049@gmail.com">dasarimanas049@gmail.com</a><CopyEmail email="dasarimanas049@gmail.com" /></p>
            <LastPlayed />
          </div>
        </header>
        <Wet>
          <p>I’m a third-year CS student at Amrita. I build developer tools in Rust, Go, Python and TypeScript, because picking one felt like a commitment. On the side I train machine learning models. They learn faster than I do.</p>
          <p>
            Right now I’m working on <a href="/projects/sprout/">Sprout</a>, which maps your codebase so your AI agent can stop guessing, and <a href="/projects/atmos/">Atmos</a>, which tells all of India whether breathing is a good idea today.
            {mergedPRs ? <> Strangers have also merged <a href={MERGED_PRS} {...out}>{mergedPRs} of my pull requests</a> into their projects, on purpose.</> : null}
          </p>
          <p className="intro-links">
            You can find me on {socials.slice(0, 3).map((s, i) => (
              <span key={s.label}>{['', ', ', ' and '][i]}<a href={s.href} {...out} aria-label={s.label}><Glass name={SOCIAL_ICONS[s.label]} size={23} /></a></span>
            ))}, read my <span className="tie"><Glass name="file" size={21} /> <a href="/Manas_resume.pdf" {...out}>resume</a></span>, where I am very serious, or <span className="tie"><Glass name="calendar" size={21} /> <a href={bookCall} {...out}>book a call</a></span>, where I am slightly less so.
          </p>
        </Wet>
      </section>

      <section id="work" className="part">
        <header className="part-head"><h2><Glass name="folder" />Projects</h2></header>
        <ul className="folders">{shown.map((p) => <Folder key={p.name} p={p} />)}</ul>
        <a href="/projects/" className="more">Show all {projects.length} projects</a>
      </section>

      <section id="stack" className="part">
        <header className="part-head"><h2><Glass name="stack" />Stack</h2></header>
        <Stack />
      </section>

      <section id="open-source" className="part">
        <header className="part-head"><h2><Glass name="merge" />Open source</h2></header>
        {commits && <Tide commits={commits} solves={leetcode?.days} solved={leetcode?.solved} />}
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
        <Posts posts={postCards()} preview />
        <a href="/writing/" className="more">Open braincache, my blog</a>
      </section>
    </Shell>
  );
}
