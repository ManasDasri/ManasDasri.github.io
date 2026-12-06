import './globals.css';
// Mona Sans, DM Mono and Instrument Serif (section titles), self-hosted, so there is no
// render-blocking trip to Google.
import '@fontsource-variable/mona-sans';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/shadows-into-light/latin-400.css';
import './popconui.css';
import { SITE, socials } from '@/lib/data';
import { THEME_SCRIPT } from '@/lib/themes';
import DocViewer from '@/components/DocViewer';

// A title reached through a view transition already morphed in, so its rise stays off for
// good (a rule that only matched during the morph restarted it afterwards, a visible bounce).
const NO_RISE_AFTER_MORPH = `addEventListener('pagereveal',function(e){if(e.viewTransition){var s=new CSSStyleSheet();s.replaceSync('.morph{animation:none}');document.adoptedStyleSheets=document.adoptedStyleSheets.concat(s)}})`;

const description =
  'CS undergrad at Amrita running reproducible machine learning experiments (Clause Risk Review, Med-EEG) and building developer tools (Sprout).';

export const metadata = {
  metadataBase: new URL(SITE),
  // the home page's title in search results; other pages set their own
  title: 'Manas Dasari · ML research and developer tools',
  description,
  alternates: { types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Manas Dasari · Writing' }], 'text/plain': [{ url: '/llms.txt', title: 'Manas Dasari, as plain text for AI agents' }] } },
  openGraph: { title: 'Manas Dasari', description, url: '/', siteName: 'Manas Dasari', type: 'website' },
  twitter: { card: 'summary_large_image', creator: '@ManasDmg9' },
};

// tells search engines who the site belongs to (and which profiles are the same person),
// and what to call the site in results: "Manas Dasari", not the domain ("Algorithmicbit")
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
        {/* several sections call GitHub's API as soon as they load */}
        <link rel="preconnect" href="https://api.github.com" crossOrigin="anonymous" />
        {/* page views via GoatCounter: no cookies, no personal data, so no consent banner */}
        <script data-goatcounter="https://manas049.goatcounter.com/count" async src="https://gc.zgo.at/count.js" />
        {/* the saved colour theme, before first paint */}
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
