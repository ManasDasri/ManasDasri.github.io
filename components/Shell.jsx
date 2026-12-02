import RisoScene from './RisoScene';
import Footer from './Footer';
import CommandPalette from './CommandPalette';
import { TopNav, IndexRail } from './HomeClient';

// the montage's channels, top to bottom, at the rows RisoScene draws them (base = .24 + .7/9 · (k+1))
const CHANNELS = ['Fp1', 'Fp2', 'F3', 'Fz', 'F4', 'C3', 'Cz', 'C4', 'Pz'];

// Every page: the nav bar riding over a riso-printed EEG strip, the column with hatched sides,
// the footer. `tall` is the home page's bigger print, with its channel labels and caption;
// `index` lists sections for the side rail.
export default function Shell({ tall = false, index, children }) {
  return (
    <>
      {index && <IndexRail items={index} />}
      <main id="main" className="max-w-2xl mx-auto border-x border-dashed border-line relative">
        <span id="top" />
        <TopNav />
        <RisoScene className={`-mt-[3.25rem] ${tall ? 'h-[230px] sm:h-[270px]' : 'h-[130px] sm:h-[150px]'}`}>
          {tall && (
            <>
              <ul aria-hidden="true" className="absolute inset-y-0 left-1.5 list-none m-0 p-0 font-mono text-[9px] text-text/60">
                {CHANNELS.map((c, k) => (
                  <li key={c} className="absolute bg-paper/80 px-0.5 leading-none" style={{ top: `calc(${(0.24 + (0.7 / 9) * (k + 1)) * 100}% - 9px)` }}>{c}</li>
                ))}
              </ul>
              <a href="/projects/med-eeg/" className="absolute right-2.5 bottom-2 font-mono text-[10px] text-text/80 bg-paper/90 px-1.5 py-0.5 rounded no-underline hover:text-text">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-pop mr-1.5 align-middle" aria-hidden="true" />
                a gamma burst, from Med-EEG ↗
              </a>
            </>
          )}
        </RisoScene>
        {children}
        <Footer />
        <CommandPalette />
      </main>
    </>
  );
}
