import { notFound } from 'next/navigation';
import { Lab } from '@/components/Explorers';
import {
  Edition,
  Header,
  StoryArt,
  Reader,
  NextPage,
} from '@/components/site/Edition';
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
  const i = stories.indexOf(s);
  return (
    <Edition section="work">
      <Header
        section="work"
        detail
        title={s.title}
        kicker={s.company + ' · ' + s.period}
        lead={s.brief}
        art={<StoryArt i={i} />}
      >
        <p className="caseDecision"><strong>{i === 3 ? 'Four customers' : s.metric}</strong>{' '}
          {i === 3 ? 'using the shared release by October 2026' : s.label}
        </p>
        <div className="actions">
          <a className="pill" href="#example">
            {i === 3 ? 'Release timeline' : 'Try the example'} ↓
          </a>
          <a href="#results">Results ↓</a>
        </div>
      </Header>
      <Reader
        links={[
          ['role', 'My role'],
          ['problem', 'The problem'],
          ['choice', 'The decision'],
          ['example', i === 3 ? 'Release timeline' : 'Interactive example'],
          ['results', 'Results'],
          ['lesson', 'What I learned'],
        ]}
      >
        <section id="role" className="inset">
          <p className="cap">My role</p>
          <p>{s.role}</p>
        </section>
        <h2 id="problem">{s.question}</h2>
        <p>{s.context}</p>
        <h2 id="choice">The decision</h2>
        <p>{s.choice}</p>
        <ol className="process">
          {s.steps.map(([t, line], j) => (
            <li key={t}>
              <span>0{j + 1}</span>
              <div>
                <strong>{t}</strong>
                <p>{line}</p>
              </div>
            </li>
          ))}
        </ol>
        <div id="example">
          {i === 3 ? (
            <section className="inset">
              <p className="cap">June → October 2026</p>
              <p>
                The June release answered the engineering question. By October,
                four lenders were using it. The next question was which
                client-specific rules still needed validation before the next
                migration.
              </p>
            </section>
          ) : (
            <Lab slug={slug} />
          )}
        </div>
        {i === 2 && (
          <a href="/work/aramex-smart" className="morelink">
            See product screens and the Gulf rollout →
          </a>
        )}
        <section className="impact" id="results">
          <p className="cap">Results</p>
          <h2>
            {i === 3 ? (
              <>
                4 customers <em>on the shared release</em>
              </>
            ) : (
              <>
                {s.metric} <em>{s.label}</em>
              </>
            )}
          </h2>
          <p>{s.outcome}</p>
        </section>
        <details className="scope">
          <summary>Scope and measurement</summary>
          <p>{s.detail}</p>
        </details>
        <h2 id="lesson">What I learned</h2>
        <blockquote>{s.lesson}</blockquote>
      </Reader>
      <NextPage
        href={'/work/' + next.slug}
        title={next.title}
        label={'Next case · ' + next.company}
      />
    </Edition>
  );
}
