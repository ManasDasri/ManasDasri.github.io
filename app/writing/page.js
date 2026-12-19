import PageShell from '@/components/PageShell';
import { PostList } from '@/components/Writing';

export const metadata = {
  title: 'braincache · Manas Dasari',
  description: 'braincache, my blog: notes on developer tools, open source and machine learning.',
  alternates: { canonical: '/writing/' },
};

export default function WritingIndex() {
  return (
    <PageShell title="Writing" intro={<>Notes on developer tools, open source and machine learning, as I go. <span className="page-aka"><img src="/braincache.webp" alt="" width="48" height="48" className="braincache-logo" />this is braincache, my blog.</span></>} doodle="writing" flush>
      <PostList />
    </PageShell>
  );
}
