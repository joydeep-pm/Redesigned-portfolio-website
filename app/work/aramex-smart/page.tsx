import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import {
  Edition,
  Header,
  Body,
  Reader,
  headings,
  NextPage,
} from '@/components/site/Edition';
const DESCRIPTION =
  'How we tied credit to proof of delivery and launched Aramex SMART in Saudi Arabia and the UAE.';

export const metadata: Metadata = {
  title: 'Aramex SMART',
  description: DESCRIPTION,
  alternates: { canonical: '/work/aramex-smart' },
  twitter: {
    card: 'summary_large_image',
    title: 'Aramex SMART',
    description: DESCRIPTION,
    images: ['/art/work/aramex-smart.webp'],
  },
  openGraph: {
    images: ['/art/work/aramex-smart.webp'],
    title: 'Aramex SMART | Joydeep Sarkar',
    description: DESCRIPTION,
    type: 'article',
    url: '/work/aramex-smart',
  },
};

const stats = [
  { n: '500K+', l: 'Aramex SMART users' },
  { n: 'SAR 5M', l: 'live portfolio' },
  { n: '35+', l: 'merchants onboarded' },
  { n: '+45%', l: 'approval rate lift' },
  { n: '6 months', l: 'inception to go-live' },
];

export default function AramexSmartPage() {
  const source = fs.readFileSync(
    path.join(process.cwd(), 'content', 'pages', 'aramex-smart.mdx'),
    'utf8',
  );

  return (
    <Edition section="work">
      <Header
        section="work"
        detail
        title={
          <>
            Aramex <em>SMART.</em>
          </>
        }
        kicker="Finvolv · Saudi Arabia & UAE"
        lead={DESCRIPTION}
        art={
          <img
            className="walkthroughArt"
            src="/art/work/aramex-smart.webp"
            width={768}
            height={512}
            alt="Delivery confirmation on a phone beside a parcel and a courier van"
          />
        }
      >
        <div className="actions">
          <a className="pill" href="#signed-off-screens">
            View screens ↓
          </a>
          <a href="/work/checkout-credit">Try the delivery example →</a>
        </div>
      </Header>
      <dl className="bound metrics">
        {stats.map((s) => (
          <div key={s.n}>
            <dt>{s.n}</dt>
            <dd>{s.l}</dd>
          </div>
        ))}
      </dl>
      <Reader links={headings(source)}>
        <Body source={source} />
      </Reader>
      <NextPage
        href="/work/co-lending"
        title="One loan. Two lenders. Three repayment schedules."
      />
    </Edition>
  );
}
