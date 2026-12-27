import { OPENING } from '@/lib/opening';

export default function Opening() {
  return (
    <>
      <div className="opening" aria-hidden="true"><i className="opening-paper" /><i className="opening-moon" /></div>
      <script dangerouslySetInnerHTML={{ __html: OPENING }} />
    </>
  );
}
