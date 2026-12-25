import Nav from './Nav';
import Footer from './Footer';
import Campfire from './Campfire';
import TabTitle from './TabTitle';
import CommandPalette from './CommandPalette';
import Art from './Art';
import Sounds from './Sounds';
import Tips from './Tips';
import Reveals from './Reveals';
import ViewCount from './ViewCount';
import talk from '@/lib/campTalk.json';

export default function Shell({ art = ['turtle'], pill, children }) {
  return (
    <>
      <Reveals />
      <span id="top" />
      <Nav />
      <main id="main" className="sheet">
        <Art show={art} />
        {children}
      </main>
      {pill}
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
      <Sounds />
      <Tips />
    </>
  );
}
