import { getAllThreads } from '@/lib/content';
import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { Edition, Header, NextPage } from '@/components/site/Edition';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Writing on Indian lending, co-lending and fintech product.',
  openGraph: {
    title: 'Writing',
    description: 'Writing on Indian lending, co-lending and fintech product.',
    url: '/threads',
    images: ['/art/sections/threads.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Writing',
    description: 'Writing on Indian lending, co-lending and fintech product.',
    images: ['/art/sections/threads.webp'],
  },
  alternates: { canonical: '/threads' },
};

export default function ThreadsPage() {
  const threads = getAllThreads().sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: threads.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Article',
        headline: t.title,
        description: t.excerpt,
        datePublished: t.publishedAt,
        url: t.externalUrl,
        author: { '@type': 'Person', name: SITE_NAME, url: SITE_URL },
      },
    })),
  };

  return (
    <Edition section="threads">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Header
        section="threads"
        kicker="Writing"
        title={
          <>
            Writing on <em>lending.</em>
          </>
        }
        lead="Who owns your mortgage? How do two lenders split a single repayment? I write about the parts of lending that borrowers rarely see."
      >
        <div className="actions">
          <a className="pill" href="#articles">Browse articles ↓</a>
          <a href="/work/co-lending">See the co-lending case →</a>
        </div>
      </Header>
      <section className="bound stack" id="articles">
        <p className="cap">Published on LinkedIn</p>
        {threads.map((t, i) => (
          <article className="noteRow" key={t.slug}>
            <img
              src={'/art/writing/' + t.slug + '.webp'}
              width={768}
              height={512}
              alt=""
              loading="lazy"
            />
            <div>
              <div className="cap">
                {new Date(t.publishedAt).toLocaleDateString('en-US', {
                  month: 'long',
                  year: 'numeric',
                  timeZone: 'UTC',
                })}{' '}
                · {t.readingTime} min
              </div>
              <h2>
                <a
                  href={t.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.title} <ArrowUpRight />
                </a>
              </h2>
              <p>
                {i === 0
                  ? 'The bank that approves a mortgage, the company that collects the instalments and the institution that owns the loan can be three different entities. Who should a borrower call?'
                  : 'One borrower makes a payment. Two lenders need to agree on what happened. I explore how product teams can turn co-lending rules into working repayment and settlement flows.'}
              </p>
              <a
                className="morelink"
                href={t.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read on LinkedIn <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </section>
      <NextPage
        title="How we synchronised three repayment schedules"
        href="/work/co-lending"
        label="Related case study"
      />
    </Edition>
  );
}
