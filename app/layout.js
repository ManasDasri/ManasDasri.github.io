import './globals.css';
import '@fontsource-variable/mona-sans/wdth.css';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/shadows-into-light/latin-400.css';
import './popconui.css';
import { SITE, socials } from '@/lib/data';
import { THEME_SCRIPT } from '@/lib/themes';
import DocViewer from '@/components/DocViewer';

const NO_RISE_AFTER_MORPH = `addEventListener('pagereveal',function(e){if(e.viewTransition){var s=new CSSStyleSheet();s.replaceSync('.morph{animation:none}');document.adoptedStyleSheets=document.adoptedStyleSheets.concat(s)}})`;

const description =
  'Systems engineer and CS undergrad at Amrita, building developer tools (Sprout) and running reproducible machine learning experiments (Clause Risk Review, NERV).';

export const metadata = {
  metadataBase: new URL(SITE),
  title: 'Manas Dasari · Systems engineer, developer tools and ML research',
  description,
  alternates: { types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'braincache · Manas Dasari' }], 'text/plain': [{ url: '/llms.txt', title: 'Manas Dasari, as plain text for AI agents' }] } },
  openGraph: { title: 'Manas Dasari', description, url: '/', siteName: 'Manas Dasari', type: 'website' },
  twitter: { card: 'summary_large_image', creator: '@ManasDmg9' },
};

const PERSON = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': `${SITE}/#me`, name: 'Manas Dasari', url: SITE, description, sameAs: socials.map((s) => s.href) },
    { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'Manas Dasari', alternateName: ['Manas', 'nyxenn', 'algorithmicbit'], url: `${SITE}/`, author: { '@id': `${SITE}/#me` } },
  ],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.github.com" crossOrigin="anonymous" />
        <script data-goatcounter="https://manas049.goatcounter.com/count" async src="https://gc.zgo.at/count.js" />
        <script src="/posthog.js" defer />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: NO_RISE_AFTER_MORPH }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: PERSON }} />
      </head>
      <body className="font-body">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <DocViewer />
      </body>
    </html>
  );
}
