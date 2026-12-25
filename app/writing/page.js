import PageShell from '@/components/PageShell';
import Newsletter from '@/components/Newsletter';
import Posts from '@/components/Posts';
import { postCards } from '@/lib/posts';

export const metadata = {
  title: 'braincache · Manas Dasari',
  description: 'braincache, my blog: notes on developer tools, open source and machine learning.',
  alternates: { canonical: '/writing/' },
};

export default function WritingIndex() {
  return (
    <PageShell title="Writing" intro={<>This is <span className="braincache-logo is-small" aria-hidden="true" /> braincache, my blog: notes on developer tools, open source and machine learning, as I go. <a href="/feed.xml">Follow it by RSS</a>.</>} art={['ray']}>
      <section className="part"><Posts posts={postCards()} /><Newsletter /></section>
    </PageShell>
  );
}
