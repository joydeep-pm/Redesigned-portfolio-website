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
  const source = p.content.replace(
    /^!\[.*?\]\(\/images\/case-studies\/.*?\)$/gm,
    '',
  );
  return (
    <Edition section={section}>
      <Header
        detail
        section={section}
        kicker={p.company + ' · Independent proposal'}
        title={p.title}
        lead={p.summary}
        art={
          <div className="productArt">
            <Picture src={p.thumbnail} alt={p.title + ' overview'} />
          </div>
        }
      >
        <Tags list={p.tags} />
      </Header>
      <Reader links={headings(source)}>
        <div className="inset">
          <span className="cap">Where I’d start</span>
          <p>{p.idea}</p>
          <small>
            Independent exercise. Treat the data and projected results as
            assumptions for this proposal.
          </small>
        </div>
        <Body source={source} />
      </Reader>
      <NextPage
        href={'/' + section + '/' + next.slug}
        label="Next teardown"
        title={next.title}
      />
    </Edition>
  );
}
