import Nav from './Nav';
import Footer from './Footer';
import Campfire from './Campfire';
import TabTitle from './TabTitle';
import CommandPalette from './CommandPalette';
import LitLines from './LitLines';
import Reveals from './Reveals';
import ViewCount from './ViewCount';
import { InkDefs } from './Ink';
import talk from '@/lib/campTalk.json';

export default function Shell({ wide = false, children }) {
  return (
    <>
      <InkDefs />
      <Reveals />
      <span id="top" />
      <Nav />
      <main id="main" className={wide ? 'sheet' : 'column'}>
        {children}
        {!wide && <LitLines />}
      </main>
      <Footer>
        <Campfire sessions={talk.sessions}>
          <p className="camp-pill">
            <span className="camp-pill-fire" aria-hidden="true" />
            thanks for dropping by
            <ViewCount />
          </p>
        </Campfire>
      </Footer>
      <TabTitle />
      <CommandPalette />
    </>
  );
}
