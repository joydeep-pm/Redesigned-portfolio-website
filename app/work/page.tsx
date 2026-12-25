import { getAllWork } from '@/lib/content';
import { stories } from '@/lib/stories';
import { ArrowUpRight } from 'lucide-react';
import {
  Edition,
  Header,
  Body,
  StoryArt,
  NextPage,
} from '@/components/site/Edition';

export const metadata = {
  title: 'Work & career',
  description:
    'Product decisions and career history across banking, lending infrastructure and embedded credit.',
  openGraph: {
    title: 'Work & career',
    description:
      'Product decisions and career history across banking, lending infrastructure and embedded credit.',
    url: '/work',
    images: ['/art/sections/work.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Work & career',
    description:
      'Product decisions and career history across banking, lending infrastructure and embedded credit.',
    images: ['/art/sections/work.webp'],
  },
  alternates: { canonical: '/work' },
};
export default function Work() {
  const roles = getAllWork();
  return (
    <Edition section="work">
      <Header
        section="work"
        title={
          <>
            Decisions in <em>lending.</em>
          </>
        }
        kicker="Work & career"
        lead="I’ve managed a small-business loan book at SBI, led lending product teams at Paytm and worked on a shared lending platform at M2P. Here are four decisions and what changed for the teams using the products."
      >
        <div className="actions">
          <a className="pill" href="#decisions">
            Product decisions ↓
          </a>
          <a href="#timeline">Career timeline ↓</a>
        </div>
      </Header>
      <section className="bound stack" id="decisions">
        <p className="cap">01 / Selected work</p>
        <h2>Four product decisions</h2>
        <div className="casegrid">
          {stories.map((s, i) => (
            <a href={'/work/' + s.slug} key={s.slug}>
              <StoryArt i={i} />
              <span className="cap">
                {s.company} · {s.theme}
              </span>
              <h3>{s.title}</h3>
              <div>
                <strong>
                  {i === 3
                    ? '4 customers live by October 2026'
                    : s.metric + ' ' + s.label}
                </strong>
                <ArrowUpRight />
              </div>
            </a>
          ))}
        </div>
      </section>
      <section id="timeline" className="bound stack">
        <p className="cap">02 / Experience & education</p>
        <h2>Career timeline</h2>
        {roles.map((r, i) => (
          <details className="role" key={r.slug} open={i === 0}>
            <summary>
              <span className="when">{r.duration}</span>
              <img src={r.logo} alt="" width={48} height={48} />
              <span>
                <strong>{r.title}</strong>
                <small>{r.role}</small>
              </span>
              <span className="highlight">{r.metric}</span>
            </summary>
            <Body source={r.content} prefix={i ? r.slug : undefined} />
          </details>
        ))}
      </section>
      <NextPage
        href="/projects"
        title="Card Co-Pilot and other builds"
        label="Independent projects"
      />
    </Edition>
  );
}
