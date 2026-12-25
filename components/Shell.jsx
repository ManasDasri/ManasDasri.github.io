import Nav from './Nav';
import Footer from './Footer';
import TabTitle from './TabTitle';
import CommandPalette from './CommandPalette';
import Art from './Art';
import Sounds from './Sounds';
import Tips from './Tips';
import Reveals from './Reveals';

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
      <Footer />
      <TabTitle />
      <CommandPalette />
      <Sounds />
      <Tips />
    </>
  );
}
