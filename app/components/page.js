import { GeistMono } from 'geist/font/mono';
import PageShell from '@/components/PageShell';
import { BranchBench, IconBench, Install, SurgeBench } from '@/components/kit/Benches';
import { SITE } from '@/lib/data';
import { KIT } from '@/lib/kit';

export const metadata = {
  title: 'Components · Manas Dasari',
  description: 'The growing branch, the text surge and the glass icons from this site, ready to install in yours.',
  alternates: { canonical: '/components/' },
};

const Get = ({ of }) => <Install font={GeistMono.className} runs={{ npx: `npx nyxenn add ${of}`, npm: 'npm i nyxenn', shadcn: `npx shadcn@latest add ${SITE}/r/${of}.json` }} />;

export default function Components() {
  return (
    <PageShell title="Components" intro="Pieces of this site, ready for yours. Add one with a single command. They need React and nothing else. I add new ones every two weeks." art={['branch', 'turtle']}>
      <section aria-labelledby="branch" className="part">
        <h2 id="branch" className="sec-title">{KIT.branch.title}</h2>
        <p className="kit-note">{KIT.branch.description} Painted in code, no images. Keep pressing until you find yours, then copy its tag.</p>
        <BranchBench />
        <Get of="branch" />
      </section>
      <section aria-labelledby="surge" className="part">
        <h2 id="surge" className="sec-title">{KIT.surge.title}</h2>
        <p className="kit-note">{KIT.surge.description} Type your own line below.</p>
        <SurgeBench />
        <Get of="surge" />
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
