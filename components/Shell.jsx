import RisoScene from './RisoScene';
import Footer from './Footer';
import CommandPalette from './CommandPalette';
import AiMode from './AiMode';
import Sticker from './Sticker';
import EdgeBlur from './EdgeBlur';
import Magnetic from './Magnetic';
import HeaderClock from './HeaderClock';
import ViewCount from './ViewCount';
import { TopNav, IndexRail, ContactPill } from './HomeClient';


// Every page: the nav bar riding over a drifting night-cloud sky, the column with hatched sides,
// the footer, and a print of hills at the bottom of the column. `tall` is the home page's
// bigger sky; `index` lists sections for the side rail.
export default function Shell({ tall = false, index, children }) {
  return (
    <>
      {index && <IndexRail items={index} />}
      <span id="top" />
      <main id="main" className="max-w-[47rem] mx-auto border-x border-dashed border-line relative">
        <TopNav />
        <RisoScene scene="clouds" className={`-mt-[3.25rem] ${tall ? 'h-[170px] sm:h-[190px]' : 'h-[130px] sm:h-[150px]'}`}>
          {tall && <HeaderClock />}
          <Sticker name="Rocket" size={tall ? 58 : 40} rotate={32} float style={{ left: '7%', top: tall ? '34%' : '40%' }} />
          {tall && <Sticker name="SparkleFour" size={26} rotate={-10} float style={{ left: '62%', top: '30%', '--d': '-2s' }} />}
          {tall && <Sticker name="Earth" size={34} rotate={0} float style={{ left: '24%', bottom: '12%', '--d': '-4s' }} />}
        </RisoScene>
        {children}
        <Footer />
        <RisoScene scene="land" className="h-[210px] sm:h-[240px]">
          <Sticker name="SpikyGrass" size={40} rotate={0} style={{ left: '9%', bottom: '24%' }} />
          <Sticker name="Mushroom" size={44} rotate={-6} style={{ left: '22%', bottom: '22%' }} />
          <Sticker name="SleepyFox" size={62} rotate={0} style={{ right: '12%', bottom: '19%' }} />
          <p className="absolute inset-x-0 bottom-4 flex justify-center pointer-events-none">
            <span className="rounded-full border border-line bg-paper/90 backdrop-blur px-3 py-1 font-mono text-[11px] text-mute">
              thanks for dropping by <ViewCount />
            </span>
          </p>
        </RisoScene>
        <CommandPalette />
        <AiMode />
        <EdgeBlur />
        <Magnetic />
      </main>
      <ContactPill />
    </>
  );
}
