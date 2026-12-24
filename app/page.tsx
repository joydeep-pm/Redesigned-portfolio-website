import lens from '@/components/Lens.module.css';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Leadership } from '@/components/Leadership';
import { Frame, Selected, Motif } from '@/components/Portfolio';
import { Library, Markets, Lifecycle } from '@/components/Explorers';
import { HomeAsk } from '@/components/home/HomeAsk';
import { CHAT_ENABLED } from '@/lib/site';
import { getAllThreads } from '@/lib/content';

const roles = [
  ['Infosys', 'infosys.png', '2009', 'Systems engineering'],
  ['SBI', 'sbi.png', '2011', 'SME banking'],
  ['IIM Bangalore', 'iim-bangalore.svg', '2017', 'Management'],
  ['AdiFi', 'adifi.webp', '2018', 'Early-stage product'],
  ['Finvolv', 'finvolv.jpg', '2019', 'Embedded credit'],
  ['Paytm', 'paytm.png', '2022', 'Consumer lending'],
  ['M2P Fintech', 'm2p.png', '2024', 'Platform leadership'],
];
const builds = [
  [
    'voice-journal',
    'Voice Journal',
    'I wanted recording to feel instant, even when transcription was slow. The app saves a local copy and queues AI summaries in the background.',
  ],
  [
    'milestone-perk-tracker',
    'Milestone & Perk Tracker',
    'Which card gets me closer to a benefit? I built an on-device tracker for spending thresholds and reward milestones.',
  ],
];
const screens: Record<string, string[]> = {
  'voice-journal': [
    'voice-journal/home-ios.png',
    'voice-journal/entry-detail-ios.webp',
    'voice-journal/insights-ios.webp',
  ],
  'milestone-perk-tracker': ['card-optimizer/hero.webp'],
};
export default function Home() {
  return (
    <Frame>
      <section className="intro bound">
        <div>
          <p className="cap">Senior Director · M2P Fintech</p>
          <h1>
            Product &amp;
            <br />
            <em>Platform</em> Leader.
          </h1>
          <p className="lead">
            I lead product for M2P’s Core Lending Suite. At Paytm, I led the
            team behind <strong>10.1 million active loans</strong> at peak.
            Today I’m bringing AI into how we build and run lending platforms.
          </p>
          <div className="actions">
            <a className="pill" href="#work">
              Explore my work <ArrowRight size={18} />
            </a>
            <a href="/resume.pdf">Download résumé ↓</a>
          </div>
        </div>
        <figure>
          <Image
            src="/art/profile.webp"
            unoptimized
            alt="Joydeep Sarkar, illustrated with a bank, a mobile app and a delivery van"
            width={880}
            height={880}
            priority
          />
        </figure>
      </section>
      <a
        className="bound logorow"
        href="/work"
        aria-label="View full career timeline"
      >
        {roles.map(([name, file]) => (
          <span key={file} title={name}>
            <Image
              src={'/images/logos/' + file}
              unoptimized
              width={95}
              height={42}
              alt=""
            />
            {name}
          </span>
        ))}
      </a>
      <Selected />
      <section className="forest" id="scale">
        <div className="bound blockspace">
          <p className="cap">02 / Platform &amp; scale · M2P Fintech</p>
          <h2>What changes as a platform grows?</h2>
          <div className="duo">
            <div>
              <p className="lead">
                Every customer branch made the next upgrade harder. Engineering
                brought 50+ codebases into one release. Our product team tracked
                how many lenders could actually move to it.
              </p>
              <div className="converge">
                <Motif i={0} />
                <span>50+ branches</span>
                <span>One release</span>
              </div>
              <a className="morelink" href="/work/unified-release">
                Four customers live by October 2026 <ArrowRight size={16} />
              </a>
            </div>
            <div className="scaleRows">
              {[
                [
                  '150 → 15–20 min',
                  'Interest accrual run for one lender, restored with engineering',
                ],
                [
                  '160+ hours → 1 file',
                  'A 5,000-account freeze with separate submission and approval',
                ],
                [
                  '6× faster',
                  'Average scheduled job performance in Q2 FY27, with engineering',
                ],
                ['90%', 'BNPL test automation across 5,500+ test cases'],
                ['4.6%', 'Net infrastructure savings led by engineering in Q1 FY27'],
              ].map(([n, label]) => (
                <div key={n}>
                  <strong>{n}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div id="numbers">
            <strong>44 go-lives</strong> · 20 clients and partners · 6 countries
            · 7 product areas
            <small>
              Across the lending organisation under shared product leadership,
              November 2024 – December 2026.
            </small>
          </div>
          <Lifecycle />
        </div>
      </section>
      <Markets />
      <Library />
      <Leadership />
      <section id="builds" className="bound blockspace">
        <p className="cap">06 / The workshop</p>
        <h2>What I build outside work</h2>
        <div className="duo">
          {builds.map(([slug, title, copy]) => (
            <a key={slug} href={'/projects/' + slug}>
              <div className={'shot ' + slug}>
                {screens[slug].map((src) => (
                  <img key={src} src={'/images/projects/' + src} alt="" loading="lazy" />
                ))}
              </div>
              <h3>
                {title} <ArrowUpRight />
              </h3>
              <p>{copy}</p>
            </a>
          ))}
        </div>
        <a href="/projects" className="morelink">
          All projects →
        </a>
      </section>
      <section className="bound duo blockspace bio" id="writing">
        <div>
          <p className="cap">07 / Writing</p>
          <h2>Field notes</h2>
        </div>
        <div>
          {getAllThreads()
            .slice(0, 2)
            .map((t) => (
              <a
                className="lineitem noteThumb"
                href={t.externalUrl || '/threads'}
                key={t.slug}
              >
                <img
                  width={108}
                  height={72}
                  loading="lazy"
                  src={'/art/writing/' + t.slug + '.webp'}
                  alt=""
                />
                <span>
                  {t.title} <ArrowUpRight />
                </span>
              </a>
            ))}
          <a className="lineitem noteThumb" id="teardowns" href="/case-studies">
            <img
              width={108}
              height={57}
              loading="lazy"
              src="/art/sections/case-studies.webp"
              alt=""
            />
            <span>Independent product teardowns →</span>
          </a>
          <a href="/threads" className="morelink">
            All writing →
          </a>
        </div>
      </section>
      <section className="bound blockspace bio" id="about">
        <p className="cap">08 / About me</p>
        <h2>From branch banking to platforms</h2>
        <div className="track">
          {roles.map(([name, , year, role]) => (
            <div key={name}>
              <span className="cap">{year}</span>
              <strong>{name}</strong>
              <small>{role}</small>
            </div>
          ))}
        </div>
        <div className="duo">
          <div>
            <p>
              My first job was in engineering. At State Bank of India, I saw
              what happens at a branch when a borrower has a question the
              software can’t answer. I still start product reviews by asking who
              has to resolve the exception.
            </p>
            <a className="morelink" href="/work">
              Career timeline →
            </a>
          </div>
          <div>
            {CHAT_ENABLED ? <HomeAsk /> : <a href="#contact">Get in touch →</a>}
          </div>
        </div>
        <section className={lens.lens} aria-labelledby="behind-the-lens">
          <div>
            <h3 id="behind-the-lens">Behind the lens</h3>
            <p>
              I used to photograph birds with my DSLR. I also tried my hand
              at macro photography. That’s how the beetle got in here.
            </p>
            <a className="morelink" href="https://photos.app.goo.gl/8hTMEriu6So2Wqf79">
              View more photographs ↗
            </a>
          </div>
          <div className={lens.photos}>
            <Image src="/images/lens/hover.webp" width={1119} height={612}
              alt="A pied kingfisher hovering against a pale sky" unoptimized loading="lazy" />
            <Image src="/images/lens/bee-eater.webp" width={480} height={354}
              alt="A green bee-eater perched on a curved branch" unoptimized loading="lazy" />
            <Image src="/images/lens/catch.webp" width={480} height={278}
              alt="A kingfisher holding a fish in its beak" unoptimized loading="lazy" />
            <Image src="/images/lens/beetle.webp" width={480} height={327}
              alt="A metallic blue and gold beetle on a leaf" unoptimized loading="lazy" />
          </div>
        </section>
      </section>
    </Frame>
  );
}
