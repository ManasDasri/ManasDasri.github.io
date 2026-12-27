import Signature from './Signature';
import { OPENING } from '@/lib/opening';

export default function Opening() {
  return (
    <>
      <div className="opening" aria-hidden="true">
        <i className="opening-paper" />
        <Signature className="opening-sign" />
      </div>
      <script dangerouslySetInnerHTML={{ __html: OPENING }} />
    </>
  );
}
