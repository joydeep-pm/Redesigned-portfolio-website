import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
export const alt = 'Joydeep Sarkar, Product & Platform Leader';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const portrait = await readFile(process.cwd() + '/public/art/profile.webp');
  const src =
    'data:image/png;base64,' +
    (await sharp(portrait).resize(540).png().toBuffer()).toString('base64');
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#faf7ee',
        display: 'flex',
        alignItems: 'center',
        padding: '42px 40px 42px 60px',
        color: '#152c2b',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: 560 }}>
        <div style={{ fontSize: 38, fontWeight: 700 }}>Joydeep Sarkar</div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: '-3px',
            lineHeight: 1.04,
            marginTop: 44,
          }}
        >
          Product &amp; Platform Leader.
        </div>
        <div style={{ fontSize: 28, color: '#095c54', marginTop: 55 }}>
          joydeepsarkar.me
        </div>
      </div>
      <img width={540} height={540} alt="" src={src} />
    </div>,
    size,
  );
}
