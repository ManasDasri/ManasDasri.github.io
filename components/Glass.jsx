import { useId } from 'react';

const TONES = {
  blue: ['#b4f0ff', '#52b8f8', '#1f74d6', '#0d4399', '#06265e'],
  steel: ['#ffffff', '#c3d0dd', '#667b93', '#26374c', '#101b29'],
  gold: ['#fff3b0', '#ffce52', '#ec9a16', '#ab6107', '#5e3103'],
  sea: ['#c0fff2', '#55dcc6', '#189d8c', '#09675b', '#033d37'],
};

const CAT = 'M12 2.2C6.5 2.2 2 6.7 2 12.3c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.5 9.5 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.5 5 .4.3.7.9.7 1.8v2.9c0 .3.2.6.7.5a10 10 0 0 0 6.8-9.5C22 6.7 17.5 2.2 12 2.2z';

const ICONS = {
  github: ['steel', [CAT]],
  'x-logo': ['steel', ['M2.5 3h6l4.7 6.3L18.8 3h2.5l-7 7.9L22 21h-6l-5-6.7L5 21H2.5l7.4-8.3z']],
  linkedin: ['blue', ['M7 2.5h10A4.5 4.5 0 0 1 21.5 7v10a4.5 4.5 0 0 1-4.5 4.5H7A4.5 4.5 0 0 1 2.5 17V7A4.5 4.5 0 0 1 7 2.5z'], 'M8 11v5.5M8 7.7v.01M12 16.5V11M12 13.4c0-3 4.2-3.2 4.2 0v3.1'],
  leetcode: ['gold', ['M7 2.5h10A4.5 4.5 0 0 1 21.5 7v10a4.5 4.5 0 0 1-4.5 4.5H7A4.5 4.5 0 0 1 2.5 17V7A4.5 4.5 0 0 1 7 2.5z'], 'm12.5 5.5-5.3 5.6a2 2 0 0 0 0 2.8l2.7 2.8a2.3 2.3 0 0 0 3.3 0l1.5-1.5M10.5 12.5H17'],
  reddit: ['blue', ['M12.4 8.6 14 3.1l3.6.8-.3 1.3-2.4-.5-1.1 4z', 'M18.8 2.6a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8z', 'M3.9 9.4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z', 'M20.1 9.4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z', 'M12 7.8c5 0 9.2 3.1 9.2 7s-4.2 7-9.2 7-9.2-3.1-9.2-7 4.2-7 9.2-7z'], 'M8.5 13.6h.01M15.5 13.6h.01M8.8 17.4c1.9 1.4 4.5 1.4 6.4 0'],
  file: ['blue', ['M6.5 2h7.3L20 8.2v11.3a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'], 'M8 11.5h8M8 15h8M8 18.3h4.5'],
  calendar: ['sea', ['M7 4h10a4 4 0 0 1 4 4v9.5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z', 'M7.2 1.8h1.6v4.4H7.2z', 'M15.2 1.8h1.6v4.4h-1.6z'], 'M3.8 9h16.4M8 13.2h.01M12 13.2h.01M16 13.2h.01M8 17h.01M12 17h.01'],
  mail: ['blue', ['M6.5 4h11A4.5 4.5 0 0 1 22 8.5v7a4.5 4.5 0 0 1-4.5 4.5h-11A4.5 4.5 0 0 1 2 15.5v-7A4.5 4.5 0 0 1 6.5 4z'], 'm6 8.3 4.6 3.7a2.2 2.2 0 0 0 2.8 0L18 8.3'],
  bulb: ['gold', ['M9.3 17.4h5.4v2.3a2.4 2.4 0 0 1-2.4 2.4h-.6a2.4 2.4 0 0 1-2.4-2.4z', 'M12 1.8a7.2 7.2 0 0 1 4.3 13c-.9.7-1.3 1.4-1.3 2.2H9c0-.8-.4-1.5-1.3-2.2a7.2 7.2 0 0 1 4.3-13z'], 'm9.7 10.3 2.3 2 2.3-2M12 12.3v3', 1.2],
  moon: ['gold', ['M10.2 2.4c.9-.2 1.5.8 1 1.6a7.7 7.7 0 0 0 8.8 11.3c.9-.2 1.6.8 1 1.5A10 10 0 1 1 10.2 2.4z']],
  search: ['steel', ['M14.9 16.7l1.8-1.8 5 5c1.2 1.2-.6 3-1.8 1.8z', 'M10.2 2a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4z'], 'M6.2 10.4a4 4 0 0 1 4-4'],
  stack: ['sea', ['M12 9.2 21.6 14a1 1 0 0 1 0 1.8L12 20.9l-9.6-5.1a1 1 0 0 1 0-1.8z', 'M10.7 3a2.8 2.8 0 0 1 2.6 0l8.2 4.3c.9.5.9 1.8 0 2.3l-8.2 4.3a2.8 2.8 0 0 1-2.6 0L2.5 9.6c-.9-.5-.9-1.8 0-2.3z']],
  folder: ['blue', ['M5 3.5h4.2c.7 0 1.3.3 1.8.8L12.7 6H19a3 3 0 0 1 3 3v3H2V6.5a3 3 0 0 1 3-3z', 'M4 9.5h16a2 2 0 0 1 2 2.3l-1.1 6.7a2.5 2.5 0 0 1-2.5 2H5.6a2.5 2.5 0 0 1-2.5-2L2 11.8a2 2 0 0 1 2-2.3z']],
  merge: ['sea', ['M5.3 8h2.6v8.5H5.3z', 'M6 6.5c1.2 4.7 4.4 7 9.5 7v2.6C10 16.1 6.8 14 5.3 10z', 'M6.6 2a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 0 1 0-6.6z', 'M6.6 15.4a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 0 1 0-6.6z', 'M17.8 11.5a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 0 1 0-6.6z']],
  pen: ['gold', ['M15.7 2.9a3 3 0 0 1 4.2 0l1.2 1.2a3 3 0 0 1 0 4.2L9 20.4c-.4.4-.8.6-1.3.7l-4.4.9c-.8.2-1.4-.5-1.3-1.3l.9-4.4c.1-.5.3-.9.7-1.3z'], 'm14 5.7 4.3 4.3M4.4 16.4l3.2 3.2', 1.3],
  book: ['blue', ['M12 5C9.5 3.3 6 3 3 3.6c-.6.1-1 .6-1 1.2v12.7c0 .8.7 1.3 1.4 1.2 3-.5 6 .1 8.6 2.1z', 'M12 5c2.5-1.7 6-2 9-1.4.6.1 1 .6 1 1.2v12.7c0 .8-.7 1.3-1.4 1.2-3-.5-6 .1-8.6 2.1z']],
  bookmark: ['gold', ['M8 2h8a3 3 0 0 1 3 3v15.3c0 1.2-1.3 1.9-2.3 1.2L12 18.2l-4.7 3.3c-1 .7-2.3 0-2.3-1.2V5a3 3 0 0 1 3-3z']],
  briefcase: ['steel', ['M8 7V5.5A3.5 3.5 0 0 1 11.5 2h1A3.5 3.5 0 0 1 16 5.5V7h-2V5.5A1.5 1.5 0 0 0 12.5 4h-1A1.5 1.5 0 0 0 10 5.5V7z', 'M5.5 6.5h13A3.5 3.5 0 0 1 22 10v7.5a3.5 3.5 0 0 1-3.5 3.5h-13A3.5 3.5 0 0 1 2 17.5V10a3.5 3.5 0 0 1 3.5-3.5z'], 'M3 12.5c5.5 2.6 12.5 2.6 18 0'],
  receipt: ['sea', ['M7 2h10a2.5 2.5 0 0 1 2.5 2.5V22L17 20.3 14.5 22 12 20.3 9.5 22 7 20.3 4.5 22V4.5A2.5 2.5 0 0 1 7 2z'], 'M8.5 7.5h7M8.5 11.5h7M8.5 15.5h4'],
  toggle: ['blue', ['M8 5h8a7 7 0 0 1 0 14H8A7 7 0 0 1 8 5z'], 'M16 12h.01', 8],
  download: ['blue', ['M10.3 2.5h3.4v8h3.5c.9 0 1.3 1 .7 1.7l-5.2 5.3c-.4.4-1 .4-1.4 0l-5.2-5.3c-.6-.7-.2-1.7.7-1.7h3.5z', 'M4 18.5h16v1.2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z']],
  music: ['sea', ['M9 5.2c0-.7.5-1.3 1.2-1.5l9-2.1c.9-.2 1.8.5 1.8 1.5v3L9 9.2z', 'M9 6h2.6v12H9z', 'M18.4 4H21v11.5h-2.6z', 'M8 14.6a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2z', 'M17.4 12.1a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2z']],
  sound: ['blue', ['M11 3.3c1-.8 2.4-.1 2.4 1.2v15c0 1.3-1.4 2-2.4 1.2L6.3 17H4.5A2.5 2.5 0 0 1 2 14.5v-5A2.5 2.5 0 0 1 4.5 7h1.8z', 'M17 7.2c3 2.5 3 7.1 0 9.6-1 .8-2.3-.7-1.3-1.6 1.9-1.7 1.9-4.7 0-6.4-1-.9.3-2.4 1.3-1.6z']],
  crt: ['steel', ['M8.5 17h7l1.6 3.4c.4.8 0 1.6-.9 1.6H7.8c-.9 0-1.3-.8-.9-1.6z', 'M5.5 1.8h13A3.7 3.7 0 0 1 22.200 5.5v10a3.7 3.7 0 0 1-3.7 3.7h-13a3.7 3.7 0 0 1-3.7-3.7v-10a3.7 3.7 0 0 1 3.7-3.7z'], 'm8.2 8 2.4 2.4-2.4 2.4M13 13h3', 1.6, 'M7.3 4.900q4.700-.7 9.400 0 2 .3 2.300 2.300.5 3.300 0 6.500-.3 2-2.300 2.300-4.700.7-9.400 0-2-.3-2.300-2.300-.5-3.300 0-6.500.3-2 2.300-2.300z'],
  plane: ['blue', ['M21 2.3c.6-.2 1.2.4 1 1l-6 17.9c-.3.9-1.5 1-1.9.1l-3.5-7.9-7.9-3.5c-.9-.4-.8-1.6.1-1.9z'], 'm10.8 13.2 5-5'],
};

export const names = Object.keys(ICONS);

const DEPTH = [6.2, 5.6, 5, 4.4, 3.8, 3.2, 2.6];

export default function Glass({ name, size = 22, tone: metal, className = '' }) {
  const id = 'g' + useId().replace(/\W/g, '');
  const [tone, shapes, glyph, width = 1.7, screen] = ICONS[name];
  const thin = name === 'x-logo' || name === 'merge' || name === 'github';
  const [glow, light, mid, deep, rim] = TONES[metal ?? tone];
  const ink = (key) => `url(#${id}${key})`;
  return (
    <svg className={`glass ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id + 'b'} cx=".56" cy="1.08" r="1.08">
          <stop stopColor={glow} /><stop offset=".2" stopColor={light} /><stop offset=".5" stopColor={mid} /><stop offset=".86" stopColor={deep} />
        </radialGradient>
        <linearGradient id={id + 's'} x1=".2" x2=".75" y2="1">
          <stop offset=".3" stopColor={rim} stopOpacity="0" /><stop offset="1" stopColor={rim} />
        </linearGradient>
        <radialGradient id={id + 'g'} cx=".3" cy="-.38" r=".95">
          <stop offset=".44" stopColor="#fff" stopOpacity=".98" /><stop offset=".74" stopColor={glow} stopOpacity=".66" /><stop offset=".975" stopColor={light} stopOpacity=".42" /><stop offset="1" stopColor={light} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + 'h'} x2=".6" y2="1">
          <stop stopColor="#fff" /><stop offset=".45" stopColor="#fff" stopOpacity=".1" /><stop offset=".8" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor={glow} stopOpacity=".8" />
        </linearGradient>
        <linearGradient id={id + 'r'} x1=".1" x2=".8" y2="1">
          <stop stopColor="#fff" /><stop offset=".22" stopColor={light} /><stop offset=".45" stopColor={deep} /><stop offset=".68" stopColor={rim} /><stop offset=".84" stopColor={light} /><stop offset=".92" stopColor="#fff" /><stop offset="1" stopColor={mid} />
        </linearGradient>
        <linearGradient id={id + 'w'} gradientUnits="userSpaceOnUse" x1="12" y1="5" x2="12" y2="20">
          <stop stopColor="#fff" /><stop offset="1" stopColor={glow} />
        </linearGradient>
        {shapes.map((d, i) => <clipPath key={d} id={id + i}><path d={d} /></clipPath>)}
      </defs>
      {shapes.map((d, i) => (
        <g key={d}>
          <path d={d} fill={ink('b')} stroke={rim} strokeWidth=".6" strokeLinejoin="round" />
          <g clipPath={ink(i)} fill="none">
            {!thin && DEPTH.map((w) => <path key={w} d={d} stroke={ink('s')} strokeWidth={w} strokeOpacity=".1" />)}
            <path d={d} fill={ink('g')} />
            {!thin && <path d={d} stroke={ink('h')} strokeWidth="2.3" />}
            <path d={d} stroke={ink('r')} strokeWidth={thin ? 0.8 : 1.4} />
          </g>
        </g>
      ))}
      {screen && <path d={screen} fill={TONES.sea[4]} stroke={TONES.sea[2]} strokeWidth=".7" />}
      {glyph && <><path d={glyph} transform="translate(.15 .7)" fill="none" stroke={rim} strokeOpacity=".5" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" /><path d={glyph} fill="none" stroke={ink('w')} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" /></>}
    </svg>
  );
}
