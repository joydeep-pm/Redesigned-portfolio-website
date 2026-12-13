import { notFound } from 'next/navigation';
import { Lab } from '@/components/Explorers';
import { Frame, Illustration } from '@/components/Portfolio';
import { stories } from '@/lib/stories';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = stories.find((item) => item.slug === slug);
  if (!s) notFound();
  const url = '/work/' + slug;
  const images = [url + '/cover'];
  return {
    twitter: {
      card: 'summary_large_image',
      title: s.title,
      description: s.brief,
      images,
    },
    title: s.title,
    description: s.brief,
    alternates: { canonical: url },
    openGraph: { images, title: s.title, description: s.brief, url },
  };
}
export default async function Case({ params }: Props) {
  const { slug } = await params;
  const s = stories.find((item) => item.slug === slug);
  if (!s) notFound();
  const next = stories[(stories.indexOf(s) + 1) % stories.length];
  return (
    <Frame>
      <article className="bound blockspace reading">
        <a href="/#work">← Selected work</a>
        <p className="cap">
          {s.company} · {s.period}
        </p>
        <h1>{s.title}</h1>
        <p className="lead">{s.role}</p>
        {stories.indexOf(s) < 3 && <Illustration i={stories.indexOf(s)} />}
        <h2>{s.question}</h2>
        <p>{s.context}</p>
        <h3>The decision</h3>
        <p>{s.choice}</p>
        <ol className="trio">
          {s.steps.map(([label, text], i) => (
            <li key={label}>
              <span className="cap">0{i + 1}</span>
              <strong>{label}</strong>
              {text}
            </li>
          ))}
        </ol>
        <Lab slug={slug} />
        {slug === 'checkout-credit' && (
          <a className="morelink" href="/work/aramex-smart">
            See the original product screens and Gulf rollout →
          </a>
        )}
        <h3>Results</h3>
        <p>{s.outcome}</p>
        <details>
          <summary>Scope and measurement</summary>
          <p>{s.detail}</p>
        </details>
        <h3>What I’d carry forward</h3>
        <p>{s.lesson}</p>
        <a className="morelink" href={'/work/' + next.slug}>
          Next · {next.title} →
        </a>
      </article>
    </Frame>
  );
}
