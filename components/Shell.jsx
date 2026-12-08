import RisoScene from './RisoScene';
import Campfire from './Campfire';
import TabTitle from './TabTitle';
import talk from '@/lib/campTalk.json'; // written before each build by scripts/camp-talk.mjs
import Footer from './Footer';
import CommandPalette from './CommandPalette';
import AiMode from './AiMode';
import Sticker from './Sticker';
import EdgeBlur from './EdgeBlur';
import Magnetic from './Magnetic';
import HeaderClock from './HeaderClock';
import ViewCount from './ViewCount';
import { TopNav, IndexRail, ContactPill } from './HomeClient';
import Popcon from './Popcon';
import { bookCall, socials } from '@/lib/data';
import { SOCIAL_ICONS } from '@/lib/socialIcons';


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
        <Campfire sessions={talk.sessions}>
          <p className="camp-pill">
            <span className="camp-pill-fire" aria-hidden="true" />
            thanks for dropping by
            <ViewCount />
          </p>
        </Campfire>
        <TabTitle />
        <CommandPalette />
        <AiMode />
        <EdgeBlur />
        <Magnetic />
      </main>
      <ContactPill>
        <a href="mailto:dasarimanas049@gmail.com" className="contact-item contact-big" style={{ '--i': 0 }}>
          <Popcon name="mail" size={16} className="text-[#EA4335]" />
          <span>Email <span className="contact-sub">dasarimanas049@gmail.com</span></span>
        </a>
        <a href={bookCall} target="_blank" rel="noopener noreferrer" className="contact-item contact-big" style={{ '--i': 1 }}>
          <Popcon name="calendar" size={16} className="text-pop" />
          <span>Book a call <span className="contact-sub">15 min, cal.com</span></span>
        </a>
        <span className="contact-rule" aria-hidden="true" />
        {socials.map((s, i) => {
          return (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="contact-item" style={{ '--i': i + 2 }}>
              <Popcon name={SOCIAL_ICONS[s.label]} size={16} />
              <span>{s.label}</span>
              <span className="contact-go" aria-hidden="true">↗</span>
            </a>
          );
        })}
      </ContactPill>
    </>
  );
}
