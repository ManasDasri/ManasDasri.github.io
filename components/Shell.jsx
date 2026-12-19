import RisoScene from './RisoScene';
import CoffeeShop from './CoffeeShop';
import TabTitle from './TabTitle';
import talk from '@/lib/cafeTalk.json';
import Footer from './Footer';
import CommandPalette from './CommandPalette';
import AiMode from './AiMode';
import Sticker from './Sticker';
import { InkDefs } from './Ink';
import EdgeBlur from './EdgeBlur';
import Magnetic from './Magnetic';
import LitLines from './LitLines';
import HeaderClock from './HeaderClock';
import ViewCount from './ViewCount';
import { TopNav, IndexRail, ContactPill } from './HomeClient';
import Popcon from './Popcon';
import { bookCall, socials } from '@/lib/data';
import { SOCIAL_ICONS } from '@/lib/socialIcons';


export default function Shell({ tall = false, index, children }) {
  return (
    <>
      {index && <IndexRail items={index} />}
      <InkDefs />
      <span id="top" />
      <main id="main" className="max-w-[47rem] mx-auto border-x border-dashed border-line relative">
        <TopNav />
        <RisoScene scene="clouds" className={`-mt-[4.15rem] sm:-mt-[3.25rem] ${tall ? 'h-[170px] sm:h-[190px]' : 'h-[130px] sm:h-[150px]'}`}>
          {tall && <HeaderClock />}
          <Sticker name="Rocket" size={tall ? 58 : 44} rotate={52} style={{ left: '7%', top: 63 }} />
          {tall && <Sticker name="Spark" size={34} rotate={-8} style={{ left: 'min(62%, calc(100% - 245px))', top: 78 }} />}
          {tall && <span className="max-sm:hidden"><Sticker name="Globe" size={58} rotate={0} style={{ left: '27%', bottom: '10%' }} /></span>}
        </RisoScene>
        {children}
        <Footer />
        <CoffeeShop sessions={talk.sessions}>
          <p className="cafe-pill">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 7h8.5v3.5a3 3 0 0 1-3 3H5.5a3 3 0 0 1-3-3zM11 8h1a1.7 1.7 0 0 1 0 3.4h-1" /><path className="cafe-pill-steam" d="M5.3 4.8c-.8-1 .8-1.5 0-2.6M8.3 4.8c-.8-1 .8-1.5 0-2.6" /></svg>
            thanks for dropping by
            <ViewCount />
          </p>
        </CoffeeShop>
        <TabTitle />
        <CommandPalette />
        <AiMode />
        <EdgeBlur />
        <Magnetic />
        <LitLines />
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
