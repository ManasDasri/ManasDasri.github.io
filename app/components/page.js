import { GeistMono } from 'geist/font/mono';
import PageShell from '@/components/PageShell';
import { IconBench, Source, SurgeBench } from '@/components/kit/Benches';
import { SITE } from '@/lib/data';
import { KIT, sources } from '@/lib/kit';
import tint from '@/lib/tint';

export const metadata = {
  title: 'Components · Manas Dasari',
  description: 'The text surge and the glass icons from this site, ready to copy into yours.',
  alternates: { canonical: '/components/' },
};

const Code = ({ of }) => <Source font={GeistMono.className} run={`npx shadcn@latest add ${SITE}/r/${of}.json`} files={sources(of).map((f) => ({ ...f, parts: tint(f.code) }))} />;

export default function Components() {
  return (
    <PageShell title="Components" intro="Pieces of this site, ready for yours. Add one with a single command, or copy the code. They need React and nothing else. I add new ones every two weeks." art={['branch', 'turtle']}>
      <section aria-labelledby="surge" className="part">
        <h2 id="surge" className="sec-title">{KIT.surge.title}</h2>
        <p className="kit-note">{KIT.surge.description} Type your own line below.</p>
        <SurgeBench />
        <Code of="surge" />
      </section>
      <section aria-labelledby="glass" className="part">
        <h2 id="glass" className="sec-title">{KIT.glass.title}</h2>
        <p className="kit-note">Drawn in plain SVG, no images. Pick a metal, then click an icon to copy it.</p>
        <IconBench />
        <Code of="glass" />
        <p className="kit-note">The GitHub, X, LinkedIn, LeetCode and Reddit marks belong to those companies.</p>
      </section>
    </PageShell>
  );
}
