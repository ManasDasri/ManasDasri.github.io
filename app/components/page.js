import { GeistMono } from 'geist/font/mono';
import PageShell from '@/components/PageShell';
import { IconBench, Install, PoolBench, SurgeBench } from '@/components/kit/Benches';
import { SITE } from '@/lib/data';
import { getContributions } from '@/lib/ticker';
import { KIT } from '@/lib/kit';

export const metadata = {
  title: 'Components · Manas Dasari',
  description: 'The tide pool, the text surge and the glass icons from this site, ready to install in yours.',
  alternates: { canonical: '/components/' },
};

const Get = ({ of }) => <Install font={GeistMono.className} runs={{ npx: `npx nyxenn add ${of}`, npm: 'npm i nyxenn', shadcn: `npx shadcn@latest add ${SITE}/r/${of}.json` }} />;

export default async function Components() {
  const days = await getContributions();
  return (
    <PageShell title="Components" intro="Pieces of this site, ready for yours. Add one with a single command. They need React and nothing else. I add new ones every two weeks." art={['branch', 'turtle']}>
      <section aria-labelledby="surge" className="part">
        <h2 id="surge" className="sec-title">{KIT.surge.title}</h2>
        <p className="kit-note">{KIT.surge.description} Type your own line below.</p>
        <SurgeBench />
        <Get of="surge" />
      </section>
      <section aria-labelledby="tide-pool" className="part">
        <h2 id="tide-pool" className="sec-title">{KIT['tide-pool'].title}</h2>
        <p className="kit-note">{KIT['tide-pool'].description} This is my year. Type your GitHub username to see yours.</p>
        <PoolBench days={days} />
        <Get of="tide-pool" />
        <p className="kit-note">The numbers come from a free public service, github-contributions-api.jogruber.de, which gets the username you type. You can also pass your own <code>days</code>.</p>
      </section>
      <section aria-labelledby="glass" className="part">
        <h2 id="glass" className="sec-title">{KIT.glass.title}</h2>
        <p className="kit-note">Drawn in plain SVG, no images. Pick a metal, then click an icon to copy its tag.</p>
        <IconBench />
        <Get of="glass" />
        <p className="kit-note">The GitHub, X, LinkedIn, LeetCode and Reddit marks belong to those companies.</p>
      </section>
    </PageShell>
  );
}
