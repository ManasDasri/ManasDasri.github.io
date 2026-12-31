import Shell from '@/components/Shell';
import Opening from '@/components/Opening';
import Bengaluru from '@/components/Bengaluru';
import Bobble from '@/components/Bobble';
import Glass from '@/components/Glass';
import Signature from '@/components/Signature';
import Folder, { keyOf } from '@/components/Folder';
import TidePool from '@/components/TidePool';
import Trinket from '@/components/Trinket';
import Stack from '@/components/Stack';
import Surge from '@/components/kit/Surge';
import LastPlayed from '@/components/LastPlayed';
import CopyEmail from '@/components/CopyEmail';
import Posts, { Arrow } from '@/components/Posts';
import { getContributions, getLeetCode, getNewRepos, getTickerData } from '@/lib/ticker';
import { postCards } from '@/lib/posts';
import { EMAIL, bookCall, oss, projects, socials } from '@/lib/data';
import { SOCIAL_ICONS } from '@/lib/socialIcons';

export const metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Manas Dasari · Writing' }] } },
};

const MERGED_PRS = 'https://github.com/search?q=author%3AManasDasri+is%3Apr+is%3Amerged+-user%3AManasDasri+-user%3ASprout-DevLabs+-user%3AFieldLensAI+-user%3AAnushreeKasturi+-user%3Aaeivrix+-user%3Arohan1-alt&type=pullrequests';
const SHOWN = ['numo', 'sprout', 'atmos', 'flow'];
const shown = SHOWN.map((k) => projects.find((p) => keyOf(p) === k));
const day = (d) => new Date(d).toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const out = { target: '_blank', rel: 'noopener noreferrer' };

const won = (id, name) => ({ id, name, href: `https://github.com/ManasDasri?achievement=${id}&tab=achievements` });
const BADGES = {
  github: [won('pull-shark', 'Pull Shark, silver'), won('pair-extraordinaire', 'Pair Extraordinaire, silver'), won('quickdraw', 'Quickdraw'), won('yolo', 'YOLO')],
  leetcode: [{ id: 'leetcode-50', name: '50 Days Badge 2026', href: 'https://leetcode.com/u/ManasDasari/' }],
};

export default async function Home() {
  const [{ merges }, commits, leetcode, repos] = await Promise.all([getTickerData(), getContributions(), getLeetCode('ManasDasari'), getNewRepos()]);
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
    <>
      <Opening />
      <Shell art={['clouds', 'branch', 'branch-right', 'ray', 'shark', 'turtle']}>
        <section id="about" className="intro">
          <header className="who">
            <Bobble />
            <div>
              <h1>Manas Dasari<Signature className="signature" /></h1>
              <p className="who-line"><span>Systems engineer</span><span className="who-mail"><a href={`mailto:${EMAIL}`}>{EMAIL}</a><CopyEmail email={EMAIL} /></span><Bengaluru /></p>
              <LastPlayed />
            </div>
          </header>
          <Surge>
            <p>Hey, I’m Manas. I like <span className="tie">computers <Trinket src="/art/crt.svg" width="28" label="Spin the computer" /></span> and <span className="tie">chess <Trinket src="/art/knight.svg" width="20" label="Spin the knight" /></span>. Third-year CS at Amrita, big fan of Rust and <a href="/writing/you-probably-dont-need-a-server/">not paying for servers</a>.</p>
            <p>Lately I’ve been building <a href="/projects/numo/">Numo</a>, a team of bots with boundaries; <a href="/projects/sprout/">Sprout</a>, so AI agents look before they touch; and <a href="/projects/atmos/">Atmos</a>, air quality for India, no server needed.</p>
            <p>I do <a href={MERGED_PRS} {...out}>open source</a>, <a href="/writing/">write</a>, and once accidentally <a href="/writing/i-ddosed-myself/">DDoSed myself</a>. The head is clickable.</p>
            <p className="intro-links">
              Around on {socials.slice(0, 3).map((s, i) => (
                <span key={s.label}>{['', ', ', ' and '][i]}<a href={s.href} {...out} aria-label={s.label}><Glass name={SOCIAL_ICONS[s.label]} size={23} /></a></span>
              ))}. <span className="tie"><Glass name="file" size={21} /> <a href="/Manas_resume.pdf" {...out}>Resume</a></span> for formalities, <span className="tie"><Glass name="calendar" size={21} /> <a href={bookCall} {...out}>a call</a></span> for everything else.
            </p>
          </Surge>
        </section>

        <section id="work" className="part">
          <header className="part-head"><h2><Glass name="folder" /><span>Projects</span></h2></header>
          <ul className="folders">{shown.map((p) => <Folder key={p.name} p={p} />)}</ul>
          <a href="/projects/" className="more">Show all {projects.length} projects</a>
        </section>

        <section id="stack" className="part">
          <header className="part-head"><h2><Glass name="stack" /><span>Languages and tools I work in</span></h2></header>
          <Stack />
        </section>

        <section id="open-source" className="part">
          <header className="part-head"><h2><Glass name="merge" /><span>A year of code, plus merged PRs</span></h2></header>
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
          <header className="part-head"><h2><Glass name="pen" /><span>Latest on braincache</span></h2><a href="/writing/">All posts <Arrow /></a></header>
          <Posts posts={postCards().slice(0, 4)} />
        </section>
      </Shell>
    </>
  );
}
