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
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', padding: 72, color: C.text, fontFamily: 'Mona' }}>
        <img src={SKY} width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24, color: C.soft, maxWidth: 560 }}>
              {kicker}
              {badge && <span style={{ fontSize: 20, color: C.text, border: `2px solid ${C.text}`, borderRadius: 8, padding: '2px 10px' }}>{badge}</span>}
            </div>
            <div style={{ fontWeight: 700, letterSpacing: '-0.03em', fontSize: title.length > 28 ? 60 : title.length > 14 ? 70 : 96, lineHeight: 1.08, marginTop: 14, maxWidth: 600 }}>{title}</div>
          </div>
        </div>
        {subtitle && <div style={{ fontSize: 28, color: C.text, marginTop: 28, lineHeight: 1.4, maxWidth: 640 }}>{subtitle}</div>}
        <div style={{ display: 'flex', marginTop: 'auto', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 24, color: C.soft }}>
          <span style={{ maxWidth: 760 }}>{meta}</span>
        </div>
      </div>
    ),
    { ...size, fonts: FONTS }
  );
}
