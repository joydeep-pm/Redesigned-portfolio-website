import { studies } from '@/lib/editions';
import { Edition, Header, NextPage, Tags } from '@/components/site/Edition';
import { ArrowUpRight } from 'lucide-react';
export const metadata = {
  title: 'Product teardowns',
  description:
    'Independent product proposals for banking, payments, collections and investing.',
  openGraph: {
    title: 'Product teardowns',
    description:
      'Independent product proposals for banking, payments, collections and investing.',
    url: '/case-studies',
    images: ['/art/sections/case-studies.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Product teardowns',
    description:
      'Independent product proposals for banking, payments, collections and investing.',
    images: ['/art/sections/case-studies.webp'],
  },
  alternates: { canonical: '/case-studies' },
};
export default function Teardowns() {
  return (
    <Edition section="case-studies">
      <Header
        section="case-studies"
        title={
          <>
            Product <em>teardowns.</em>
          </>
        }
        kicker="Independent analysis"
        lead="Where does a first investment stall? When should a lender stop sending reminders? These are independent proposals. The figures are illustrative."
      >
        <div className="actions">
          <a className="pill" href="#library">
            Browse analyses ↓
          </a>
          <a href="/work">See shipped work →</a>
        </div>
      </Header>
      <section className="bound stack" id="library">
        <p className="cap">
          Independent proposals · All figures are illustrative
        </p>
        {studies().map((s, i) => (
          <a className="indexRow" key={s.slug} href={'/case-studies/' + s.slug}>
            <img
              src={s.thumbnail}
              alt=""
              width={768}
              height={512}
              loading="lazy"
            />
            <div>
              <span className="cap">
                0{i + 1} / {s.company}
              </span>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              <Tags list={s.tags} />
            </div>
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <NextPage
        href="/threads"
        label="Field notes"
        title="Writing on lending"
      />
    </Edition>
  );
}
