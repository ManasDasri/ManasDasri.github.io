import Shell from '@/components/Shell';
import Bobble from '@/components/Bobble';
import Glass from '@/components/Glass';
import Signature from '@/components/Signature';
import Folder, { keyOf } from '@/components/Folder';
import TidePool from '@/components/TidePool';
import Stack from '@/components/Stack';
import Surge from '@/components/kit/Surge';
import LastPlayed from '@/components/LastPlayed';
import CopyEmail from '@/components/CopyEmail';
import Posts from '@/components/Posts';
import { getContributions, getLeetCode, getNewRepos, getTickerData } from '@/lib/ticker';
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

const won = (id, name) => ({ id, name, href: `https://github.com/ManasDasri?achievement=${id}&tab=achievements` });
const BADGES = {
  github: [won('pull-shark', 'Pull Shark, silver'), won('pair-extraordinaire', 'Pair Extraordinaire, silver'), won('quickdraw', 'Quickdraw'), won('yolo', 'YOLO')],
  leetcode: [{ id: 'leetcode-50', name: '50 Days Badge 2026', href: 'https://leetcode.com/u/ManasDasari/' }],
};

export default async function Home() {
  const [{ mergedPRs, merges }, commits, leetcode, repos] = await Promise.all([getTickerData(), getContributions(), getLeetCode('ManasDasari'), getNewRepos()]);
  const finds = {};
  repos?.forEach(({ repo, date }) => {
    const key = repo.split('/')[1].toLowerCase().replace(/\W/g, ''), known = projects.find((p) => keyOf(p) === key);
    finds[date] = { kind: 'new', text: `Started ${known?.name ?? 'a new project'}` };
  });
  oss.forEach(({ repo, name }) => {
    const [date] = merges.filter((m) => m.repo === repo).map((m) => m.date).sort();
    if (date) finds[date] = { kind: 'merge', text: `First merge into ${name}` };
  });
  const years = [
    commits && { name: 'GitHub', icon: 'github', href: 'https://github.com/ManasDasri', unit: 'contribution', finds, badges: BADGES.github, days: commits, note: `${commits.reduce((n, d) => n + d.count, 0).toLocaleString('en')} in the last year` },
    leetcode && { name: 'LeetCode', icon: 'leetcode', href: 'https://leetcode.com/u/ManasDasari/', unit: 'submission', badges: BADGES.leetcode, days: leetcode.days, note: `${leetcode.solved} problems solved` },
  ].filter(Boolean);

  return (
    <Shell art={['clouds', 'branch', 'branch-right', 'ray', 'shark', 'turtle']}>

      <section id="about" className="intro">
        <header className="who">
          <Bobble />
          <div>
            <h1>Manas Dasari<Signature className="signature" /></h1>
            <p>Systems engineer · Bengaluru · <a href="mailto:dasarimanas049@gmail.com">dasarimanas049@gmail.com</a><CopyEmail email="dasarimanas049@gmail.com" /></p>
            <LastPlayed />
          </div>
        </header>
        <Surge>
          <p>I’m a third-year CS student at Amrita. The bobblehead was not an assignment. I mostly build developer tools in Rust, Go, Python and TypeScript, and run machine learning experiments on the side. The last one <a href="/projects/nerv/">came out backwards</a>, so I published that.</p>
          <p>
            Right now it’s <a href="/projects/sprout/">Sprout</a>, which tells your AI agent what it’s about to break, and <a href="/projects/atmos/">Atmos</a>, which checks the air anywhere in India and tells you if the balcony is a good idea.
            {mergedPRs ? <> I also fix things in other people’s projects. <a href={MERGED_PRS} {...out}>{mergedPRs} of those pull requests</a> have been merged, which I’m choosing to read as encouragement.</> : null}
          </p>
          <p className="intro-links">
            You can find me on {socials.slice(0, 3).map((s, i) => (
              <span key={s.label}>{['', ', ', ' and '][i]}<a href={s.href} {...out} aria-label={s.label}><Glass name={SOCIAL_ICONS[s.label]} size={23} /></a></span>
            ))}, read my <span className="tie"><Glass name="file" size={21} /> <a href="/Manas_resume.pdf" {...out}>resume</a></span>, where I’m much more serious, or just <span className="tie"><Glass name="calendar" size={21} /> <a href={bookCall} {...out}>book a call</a></span>.
          </p>
        </Surge>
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
        {years.length > 0 && <TidePool years={years} />}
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
