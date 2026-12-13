import { builds } from '@/lib/editions';
import { Edition, Header, Tags, NextPage } from '@/components/site/Edition';
import { ArrowUpRight } from 'lucide-react';
export const metadata = {
  title: 'Independent builds',
  description:
    'Personal projects in fintech, AI, automation and product discovery.',
  alternates: { canonical: '/projects' },
};
export default function Builds() {
  const all = builds();
  return (
    <Edition section="projects">
      <Header
        section="projects"
        title={
          <>
            Inside the <em>workshop.</em>
          </>
        }
        kicker="Independent builds"
        lead="I use personal projects to test product decisions in code. Here’s what I learned about offline apps, AI tools and even game design."
      >
        <div className="actions">
          <a href="#featured" className="pill">
            Selected builds ↓
          </a>
          <a href="#more">More experiments ↓</a>
        </div>
      </Header>
      <section id="featured" className="bound stack">
        <p className="cap">01 / Featured builds</p>
        <h2>Two everyday problems</h2>
        <div className="casegrid projects">
          {all.slice(0, 2).map((p, i) => (
            <a href={'/projects/' + p.slug} key={p.slug}>
              <div className={'showcase demo' + i}>
                {i === 0 ? (
                  <>
                    {[
                      'home-ios.png',
                      'entry-playback-ios.webp',
                      'insights-ios.webp',
                    ].map((file) => (
                      <img
                        key={file}
                        alt=""
                        src={'/images/projects/voice-journal/' + file}
                      />
                    ))}
                  </>
                ) : (
                  <img alt="" src="/images/projects/card-optimizer/hero.webp" />
                )}
              </div>
              <span className="cap">{p.category}</span>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <div>
                Explore the build <ArrowUpRight />
              </div>
            </a>
          ))}
        </div>
      </section>
      <section id="more" className="bound stack">
        <p className="cap">02 / More experiments</p>
        <h2>Tools and experiments</h2>
        {all.slice(2).map((p) => (
          <a key={p.slug} href={'/projects/' + p.slug} className="indexRow">
            <img src={p.thumbnail} alt="" loading="lazy" />
            <div>
              <span className="cap">{p.category}</span>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <Tags list={p.tech.slice(0, 3)} />
            </div>
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <NextPage
        href="/case-studies"
        label="Independent analysis"
        title="Product teardowns"
      />
    </Edition>
  );
}
