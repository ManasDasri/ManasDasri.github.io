import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const C = { text: '#0F2A44', soft: '#5B6B78' };
const font = (file) => readFileSync(join(process.cwd(), 'lib/og', file));
const SKY = `data:image/jpeg;base64,${font('sky.jpg').toString('base64')}`;
const FONTS = [
  { name: 'Mona', data: font('mona-sans-450.woff'), weight: 400 },
  { name: 'Mona', data: font('mona-sans-640.woff'), weight: 700 },
];

export function shareCard({ kicker, title, subtitle, meta, path, badge }) {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', padding: '64px 72px', color: C.text, fontFamily: 'Mona' }}>
        <img src={SKY} width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 26, color: C.soft, maxWidth: 560 }}>
          {kicker}
          {badge && <span style={{ fontSize: 20, color: C.text, border: `2px solid ${C.text}`, borderRadius: 8, padding: '2px 10px' }}>{badge}</span>}
        </div>
        <div style={{ marginTop: 'auto', fontWeight: 700, letterSpacing: '-0.03em', textWrap: 'balance', fontSize: title.length > 45 ? 60 : title.length > 28 ? 68 : title.length > 12 ? 84 : 112, lineHeight: 1.08, maxWidth: 760 }}>{title}</div>
        {subtitle && <div style={{ textWrap: 'balance', fontSize: 30, color: C.text, marginTop: 22, lineHeight: 1.4, maxWidth: 760 }}>{subtitle}</div>}
        <div style={{ marginTop: 36, fontSize: 26, color: C.soft, maxWidth: 860 }}>{meta}</div>
      </div>
    ),
    { ...size, fonts: FONTS }
  );
}
