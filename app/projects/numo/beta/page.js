import Shell from '@/components/Shell';
import { Logo } from '@/components/Folder';
import BetaForm from '@/components/BetaForm';

const image = { url: '/og/project-numo.png', width: 1200, height: 630, alt: 'Numo: a team of bots for your Mac' };

export const metadata = {
  title: 'Test Numo early · Manas Dasari',
  description: 'Apply to try Numo, a team of bots for your Mac, before it’s ready.',
  alternates: { canonical: '/projects/numo/beta/' },
  openGraph: { title: 'Test Numo early', description: 'Apply to try Numo before it’s ready.', url: '/projects/numo/beta/', images: [image] },
  twitter: { card: 'summary_large_image', images: [image] },
};

export default function Beta() {
  return (
    <Shell art={['ray', 'turtle-left']}>
      <header className="page-head">
        <nav aria-label="Projects" className="rise text-[13px] text-mute"><a href="/projects/numo/" className="hover:text-text">← Numo</a></nav>
        <h1 className="rise page-title flex items-center gap-4 mt-10"><Logo id="numo" />Test Numo early</h1>
        <p className="page-intro">Numo is a team of bots for your Mac, and it’s still under construction. If you’re happy to try it and tell me what breaks, fill this in.</p>
      </header>
      <BetaForm />
    </Shell>
  );
}
