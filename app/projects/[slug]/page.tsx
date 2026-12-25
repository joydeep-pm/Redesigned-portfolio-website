import { notFound } from 'next/navigation';
import {
  Edition,
  Header,
  Body,
  Reader,
  Tags,
  headings,
  NextPage,
  Outside,
} from '@/components/site/Edition';
import { Picture } from '@/components/site/Reader';
import { builds as items } from '@/lib/editions';
const section = 'projects';
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return items().map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = items().find((p) => p.slug === slug);
  if (!item) notFound();
  const title = item.title;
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
  const source = p.content.replace(
    /^!\[.*?\]\(\/images\/case-studies\/.*?\)$/gm,
    '',
  );
  return (
    <Edition section={section}>
      <Header
        detail
        section={section}
        kicker={p.category + ' · ' + p.status}
        title={p.title}
        lead={p.summary}
        art={
          <div className="productArt buildCover">
            <Picture src={p.thumbnail} alt={p.title + ' illustration'} />
          </div>
        }
      >
        <div className="actions">
            <a href="#build-notes" className="pill">How I built it ↓</a>
            {p.demoUrl && <Outside url={p.demoUrl} label="Live demo" />}
            {p.repoUrl && <Outside url={p.repoUrl} label="View code" />}
        </div>
      </Header>
      <Reader links={headings(source)}>
        <div id="build-notes">
        {p.learned && (
          <div className="inset">
            <span className="cap">What I learned</span>
            <p>{p.learned}</p>
          </div>
        )}
        <Tags list={p.tech} />
        </div>
        <Body source={source} />
      </Reader>
      <NextPage
        href={'/' + section + '/' + next.slug}
        label="Next build"
        title={next.title}
      />
    </Edition>
  );
}
