import s from './Directory.module.css';
import { builds } from '@/lib/editions';
import { Edition, Header, Tags, NextPage } from '@/components/site/Edition';
import { ArrowUpRight } from 'lucide-react';
export const metadata = {
  title: 'Independent builds',
  description:
    'Card Co-Pilot, Atlas, Pulse and Ridge Duel. The product decisions behind each build, what I turned down and how I work with AI.',
  openGraph: {
    title: 'Independent builds',
    description:
      'Card Co-Pilot, Atlas, Pulse and Ridge Duel. The product decisions behind each build, what I turned down and how I work with AI.',
    url: '/projects',
    images: ['/art/sections/projects.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Independent builds',
    description:
      'Card Co-Pilot, Atlas, Pulse and Ridge Duel. The product decisions behind each build, what I turned down and how I work with AI.',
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
        title={<>Things I <em>build</em></>}
        kicker="Independent builds · In development"
        lead="A card app, an SMS inbox, a health app and a tank game. Each page shows what I chose, what I turned down and what it cost."
      >
        <div className="actions">
          <a href="#featured" className="pill">See the builds ↓</a>
          <a href="#approach">How I decide ↓</a>
        </div>
      </Header>
      <section id="approach" className="bound stack">
        <p className="cap">How I work</p>
        <h2>AI writes most of the code. The decisions are mine.</h2>
        <div className={s.approach}>
          <div>
            <p>I build with an AI-driven development cycle, or AI-DLC. AI agents explore the problem, write the code and test it. A separate one reviews the work with fresh eyes. I set the problem, choose between the options and live with the result on my own phone.</p>
            <p>AI-native doesn’t mean a model on every screen. When a reward is money or a lab result is health, I want rules I can trace.</p>
          </div>
          <ol>
            <li><h3>Start with my own irritation</h3><p>Points that never showed up. A login code buried under offers. A lab report on the home screen that nobody needs daily.</p></li>
            <li><h3>Build the option I might reject</h3><p>Atlas once had an inbox that put people first. It got built, then taken out.</p></li>
            <li><h3>Ask someone else to break it</h3><p>One review of the trip planner found seven problems. One was a wrong total. Then I use it on my phone, because Ridge Duel passed its tests and failed in my hand.</p></li>
            <li><h3>Measure before adding a model</h3><p>I wondered if a small model should read my bank messages. A test showed the rules already found every payment. The trouble was somewhere else.</p></li>
          </ol>
        </div>
      </section>
      <section id="featured" className={`bound stack ${s.directory}`}>
        <a href="/projects/card-co-pilot" className="indexRow">
          <img src="/art/builds/card-co-pilot.webp" alt="" />
          <div>
            <span className="cap">Android · Private build</span>
            <h3>Card Co-Pilot</h3>
            <p>Which card should I use, did I get the points I expected, and how much of a trip can they cover?</p>
          </div>
          <ArrowUpRight />
        </a>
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
        <a href="/projects/ridge-duel" className="indexRow">
          <img src="/art/builds/ridge-duel.webp" alt="" />
          <div>
            <span className="cap">Android and browser · Private build</span>
            <h3>Ridge Duel</h3>
            <p>A turn-based tank game with one promise. The shot lands where the preview says.</p>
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
