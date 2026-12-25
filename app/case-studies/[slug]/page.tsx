import { notFound } from 'next/navigation';
import {
  Edition,
  Header,
  Body,
  Reader,
  Tags,
  headings,
  NextPage,
} from '@/components/site/Edition';
import { Picture } from '@/components/site/Reader';
import { studies as items } from '@/lib/editions';
const section = 'case-studies';
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return items().map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = items().find((p) => p.slug === slug);
  if (!item) notFound();
  const title = item.title + ' | ' + item.company;
  const url = '/' + section + '/' + slug;
  return {
    title,
    description: item.summary,
    alternates: { canonical: url },
    twitter: {
      card: 'summary_large_image',
      title,
      description: item.summary,
      images: item.thumbnail ? [item.thumbnail] : undefined,
    },
    openGraph: {
      title,
      description: item.summary,
      type: 'article',
      url,
      images: item.thumbnail ? [item.thumbnail] : undefined,
    },
  };
}
export default async function Entry({ params }: Props) {
  const { slug } = await params;
  const all = items(),
    i = all.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const p = all[i],
    next = all[(i + 1) % all.length];
  return (
    <Edition section={section}>
      <Header
        detail
        section={section}
        kicker={p.company + ' · Independent proposal'}
        title={p.title}
        lead={p.summary}
        art={
          <div className="productArt studyArt">
            <Picture src={p.thumbnail} alt={p.title + ' illustration'} />
          </div>
        }
      >
        <p className="caseDecision"><strong>Where I’d start</strong> {p.idea}</p>
        <a className="morelink" href="#analysis">Read the analysis ↓</a>
      </Header>
      <Reader links={headings(p.content)}>
        <div id="analysis" className="inset">
          <Tags list={p.tags} />
          <small>
            Independent exercise. Treat the data and projected results as
            assumptions for this proposal.
          </small>
        </div>
        <Body source={p.content} />
      </Reader>
      <NextPage
        href={'/' + section + '/' + next.slug}
        label="Next teardown"
        title={next.title}
      />
    </Edition>
  );
}
