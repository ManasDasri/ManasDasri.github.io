import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const C = { text: '#FFFFFF', soft: '#D5F1F7' };
const font = (file) => readFileSync(join(process.cwd(), 'lib/og', file));
const SKY = `data:image/jpeg;base64,${font('sky.jpg').toString('base64')}`;
const FONTS = [
  { name: 'Serif', data: font('space-grotesk-latin-600-normal.woff'), weight: 400 },
];

export function shareCard({ kicker, title, subtitle, meta, path, badge }) {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', padding: 72, color: C.text, fontFamily: 'Serif' }}>
        <img src={SKY} width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24, color: C.soft }}>
              {kicker}
              {badge && <span style={{ fontSize: 20, color: C.text, border: `2px solid ${C.text}`, borderRadius: 8, padding: '2px 10px' }}>{badge}</span>}
            </div>
            <div style={{ fontFamily: 'Serif', fontSize: title.length > 28 ? 76 : 112, lineHeight: 1, marginTop: 14 }}>{title}</div>
          </div>
        </div>
        {subtitle && <div style={{ fontSize: 34, color: C.text, marginTop: 36, lineHeight: 1.35, maxWidth: 1000 }}>{subtitle}</div>}
        <div style={{ display: 'flex', marginTop: 'auto', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 24, color: C.soft }}>
          <span>{meta}</span>
          <span style={{ color: C.soft, flexShrink: 0, whiteSpace: 'nowrap', marginLeft: 32 }}>nyxenn.xyz{path}</span>
        </div>
      </div>
    ),
    { ...size, fonts: FONTS }
  );
}
