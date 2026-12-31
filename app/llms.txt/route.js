import { EMAIL, SITE, projects, socials, status, oss, certificates, repoOf, siteOf, studio } from '@/lib/data';
import { getPosts } from '@/lib/posts';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# Manas Dasari',
    '',
    '> Systems engineer and CS undergrad at Amrita School of Engineering (class of 2028) who builds developer tools in Rust, Go, Python and TypeScript and runs reproducible machine learning experiments. Based in India.',
    '',
    `Status: ${status}.`,
    `Contact: ${EMAIL} · Résumé and recruiter view: ${SITE}/recruiter/`,
    `Client work: Gradient Works, an applied AI studio I founded: ${studio}`,
    '',
    '## Projects',
    '',
    ...projects.map((p) => {
      const links = [p.slug && `[case study](${SITE}/projects/${p.slug}/)`, siteOf(p) && `[site](${p.link})`, repoOf(p) && `[code](${repoOf(p)})`].filter(Boolean).join(' · ');
      return `- **${p.name}** (${p.status}, started ${p.started}): ${p.tagline}${p.coCreator ? ` Co-created with ${p.coCreator.name}.` : ''}${p.proof ? ` Evidence: ${p.proof}.` : ''} ${links}`;
    }),
    '',
    '## Notable open source contributions',
    '',
    ...oss.map((o) => `- [${o.repo}](${o.href})${o.stars ? ` (${o.stars} stars)` : ''}: ${o.about}`),
    '',
    '## Certificates',
    '',
    ...certificates.map((c) => `- [${c.title}](${c.href}), ${c.issuer}, issued ${c.issued}${c.expires ? `, expires ${c.expires}` : ''}`),
    '',
    '## Writing',
    '',
    ...getPosts().map((w) => `- [${w.title}](${SITE}/writing/${w.slug}/) (${w.date}): ${w.summary}`),
    '',
    '## Elsewhere',
    '',
    ...socials.map((s) => `- ${s.label}: ${s.href}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
