import s from './Directory.module.css';
import { builds } from '@/lib/editions';
import { Edition, Header, Tags, NextPage } from '@/components/site/Edition';
import { ArrowUpRight } from 'lucide-react';
export const metadata = {
  title: 'Independent builds',
  description:
    'Card Co-Pilot compares rewards, checks statements and plans trips with points. Explore how I built it and my other projects.',
  openGraph: {
    title: 'Independent builds',
    description:
      'Card Co-Pilot compares rewards, checks statements and plans trips with points. Explore how I built it and my other projects.',
    url: '/projects',
    images: ['/art/sections/projects.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Independent builds',
    description:
      'Card Co-Pilot compares rewards, checks statements and plans trips with points. Explore how I built it and my other projects.',
    images: ['/art/sections/projects.webp'],
  },
  alternates: { canonical: '/projects' },
};
export default function Builds() {
  const all = builds();
  return (
    <Edition section="projects">
      <Header
        section="projects"
        title={<>Card <em>Co-Pilot</em></>}
        kicker="Independent builds · In development"
        lead="Which card should I use, and did I get the points I expected? I built Card Co-Pilot to compare payment methods, check rewards against statements and work out how much of a trip my points can cover."
      >
        <div className="actions">
          <a href="/projects/card-co-pilot" className="pill">Card Co-Pilot <ArrowUpRight size={16} /></a>
          <a href="/projects/atlas">Explore Atlas →</a>
        </div>
      </Header>
      <section id="featured" className={`bound stack ${s.directory}`}>
        <a href="/projects/atlas" className="indexRow">
          <img src="/art/builds/atlas.webp" alt="" />
          <div>
            <span className="cap">Android · Private build</span>
            <h3>Atlas</h3>
            <p>I rebuilt my SMS inbox around the three things I use it for. Checking spending, finding a code and reviewing spam.</p>
          </div>
          <ArrowUpRight />
        </a>
        <a href="/projects/pulse" className="indexRow">
          <img src="/art/builds/pulse.webp" alt="" />
          <div>
            <span className="cap">Android · Private build</span>
            <h3>Pulse</h3>
            <p>My health app opens on today. Lab reports wait in their own tab, each result read against the range printed beside it.</p>
          </div>
          <ArrowUpRight />
        </a>
        <div className={s.jump}>
          <p className="cap">01 / Other builds</p>
          <a href="#more">Experiments ↓</a>
        </div>
        <h2>Podcast discovery for product people</h2>
        <div className="casegrid projects">
          {all.slice(0, 2).map((p) => (
            <a href={'/projects/' + p.slug} key={p.slug}>
              <div className="showcase">
                <img src={p.thumbnail} alt="" loading="lazy" decoding="async" width={1024} height={512} />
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
      <section id="more" className={`bound stack ${s.directory}`}>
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
