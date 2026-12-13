import { ImageResponse } from 'next/og';
import { stories } from '@/lib/stories';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

export const dynamic = 'force-static';
export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}
export async function GET(
  _req: Request,
  ctx: { params: Promise<{ slug: string }> },
) {
  const { slug } = await ctx.params;
  const i = stories.findIndex((x) => x.slug === slug);
  if (i < 0) return new Response(null, { status: 404 });
  const source = await readFile(
    process.cwd() +
      '/public/art/' +
      (i === 3 ? 'work/unified-release' : 'cases') +
      '.webp',
  );
  const img =
    'data:image/png;base64,' +
    (await sharp(source).png().toBuffer()).toString('base64');
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: 1200,
        height: 630,
        background: '#faf7ee',
        color: '#132e29',
        alignItems: 'center',
        padding: '50px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: 560 }}>
        <div style={{ fontSize: 26, color: '#216459' }}>
          {stories[i].company}
        </div>
        <div
          style={{
            fontSize: 62,
            lineHeight: 1.04,
            letterSpacing: '-2px',
            marginTop: 25,
            marginBottom: 45,
          }}
        >
          {stories[i].title}
        </div>
        <div style={{ fontSize: 25 }}>
          Joydeep Sarkar · Product &amp; Platform
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          width: 540,
          height: i === 3 ? 284 : 270,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <img
          alt=""
          src={img}
          width={540}
          height={i === 3 ? 284 : 810}
          style={{ position: 'absolute', top: i === 3 ? 0 : -270 * i }}
        />
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
