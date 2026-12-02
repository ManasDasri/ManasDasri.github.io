import { Rocket, SparkleFour, Earth, Mushroom, SleepyFox, SpikyGrass } from 'trazo-stickers';
import RisoScene from './RisoScene';
import Footer from './Footer';
import CommandPalette from './CommandPalette';
import AiMode from './AiMode';
import ViewCount from './ViewCount';
import { TopNav, IndexRail, ContactPill } from './HomeClient';

// a Trazo sticker stuck onto a print (trazo-stickers, MIT)
function Stuck({ as: S, size, rotate, style, float }) {
  return (
    <span className={`sticker absolute ${float ? 'sticker-float' : ''}`} style={style} aria-hidden="true">
      <S size={size} rotate={rotate} />
    </span>
  );
}

// Every page: the nav bar riding over a drifting night-cloud sky, the column with hatched sides,
// the footer, and a print of hills at the bottom of the column. `tall` is the home page's
// bigger sky; `index` lists sections for the side rail.
export default function Shell({ tall = false, index, children }) {
  return (
    <>
      {index && <IndexRail items={index} />}
      <span id="top" />
      <main id="main" className="max-w-[45rem] mx-auto border-x border-dashed border-line relative">
        <TopNav />
        <RisoScene scene="clouds" className={`-mt-[3.25rem] ${tall ? 'h-[170px] sm:h-[190px]' : 'h-[130px] sm:h-[150px]'}`}>
          <Stuck as={Rocket} size={tall ? 58 : 40} rotate={32} float style={{ left: '7%', top: tall ? '34%' : '40%' }} />
          {tall && <Stuck as={SparkleFour} size={26} rotate={-10} float style={{ left: '62%', top: '30%', '--d': '-2s' }} />}
          {tall && <Stuck as={Earth} size={34} rotate={0} float style={{ left: '24%', bottom: '12%', '--d': '-4s' }} />}
        </RisoScene>
        {children}
        <Footer />
        <RisoScene scene="land" className="h-[210px] sm:h-[240px]">
          <Stuck as={SpikyGrass} size={40} rotate={0} style={{ left: '9%', bottom: '24%' }} />
          <Stuck as={Mushroom} size={44} rotate={-6} style={{ left: '22%', bottom: '22%' }} />
          <Stuck as={SleepyFox} size={62} rotate={0} style={{ right: '12%', bottom: '19%' }} />
          <p className="absolute inset-x-0 bottom-4 flex justify-center pointer-events-none">
            <span className="rounded-full border border-line bg-paper/90 backdrop-blur px-3 py-1 font-mono text-[11px] text-mute">
              thanks for dropping by <ViewCount />
            </span>
          </p>
        </RisoScene>
        <CommandPalette />
        <AiMode />
      </main>
      <ContactPill />
    </>
  );
}
