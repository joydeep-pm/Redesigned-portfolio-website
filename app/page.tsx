import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Leadership } from '@/components/Leadership';
import { Frame, Selected, Motif } from '@/components/Portfolio';
import { Library, Markets, Lifecycle } from '@/components/Explorers';

const roles = [
  ['Infosys', 'infosys.png', '2009', 'Systems engineering'],
  ['SBI', 'sbi.png', '2011', 'SME banking'],
  ['IIM Bangalore', 'iim-bangalore.svg', '2017', 'Management'],
  ['AdiFi', 'adifi.webp', '2018', 'Early-stage product'],
  ['Finvolv', 'finvolv.jpg', '2019', 'Embedded credit'],
  ['Paytm', 'paytm.png', '2022', 'Consumer lending'],
  ['M2P Fintech', 'm2p.png', '2024', 'Platform leadership'],
];
export default function Home() {
  return (
    <Frame>
      <section className="intro bound">
        <div>
          <p className="cap">Senior Director at M2P Fintech, Bengaluru</p>
          <h1>
            Lending platforms.
            <br />
            <em>Built to scale.</em>
          </h1>
          <p className="lead">
            I lead product for M2P’s Core Lending Suite. At Paytm, I led the team
            behind <strong>10.1 million active loans</strong> at peak. Across both,
            I hired six people and three earned promotions on my teams. I also use
            AI to build and test software.
          </p>
          <div className="actions">
            <a className="pill" href="#work">
              Explore my work <ArrowRight size={18} />
            </a>
            <a href="/resume.pdf">Résumé (PDF) ↓</a>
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
        href="/work#timeline"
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
        <span className="sr-only">View full career timeline</span>
      </a>
      <Selected />
      <Leadership />
      <section className="forest" id="scale">
        <div className="bound blockspace">
          <p className="cap">Platform scale at M2P Fintech</p>
          <h2>What changes as a platform grows?</h2>
          <div className="duo rollout">
            <div>
              <p className="lead">Engineering brought 50+ client codebases into one release. Our product team tracked when each lender was ready to move.</p>
              <a className="morelink" href="/work/unified-release">Four customers live by October 2026</a>
            </div>
            <div className="converge">
              <Motif i={0} />
              <span>50+ branches</span><span>One release</span>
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
          <details className="fold">
            <summary>Performance and operating costs</summary>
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
          </details>
          <details className="fold">
            <summary>Explore the loan lifecycle</summary>
            <Lifecycle />
          </details>
          <details className="fold">
            <summary>Markets across M2P and Aramex</summary>
            <Markets />
          </details>
        </div>
      </section>
      <section className="bound blockspace compactBuilds" id="builds">
        <p className="cap">Independent builds</p>
        <h2>Apps I build for myself</h2>
        <div className="buildPair">
          <a href="/projects/card-co-pilot">
            <span className="cap">AI in development · Private build</span>
            <h3>Card Co-Pilot <ArrowUpRight /></h3>
            <p>I compare cards at checkout, check the points against my statement and see how much of a trip they can cover.</p>
          </a>
          <a href="/projects/pulse">
            <span className="cap">Android · Private build</span>
            <h3>Pulse <ArrowUpRight /></h3>
            <p>Steps every day, lab reports when I need them. My health app compares each result with the range printed on its own report.</p>
          </a>
        </div>
        <a className="morelink" href="/projects/atlas">Atlas · The SMS inboxes I didn’t keep</a><br />
        <a className="morelink" href="/projects#approach">How I make product decisions with AI</a><br />
        <a className="morelink" href="/projects">All builds</a>
      </section>
      <section className="bound archive">
        <details className="fold">
          <summary>Problems I’ve worked on</summary>
          <Library />
        </details>
        <div className="readingLinks">
          <a href="/threads" id="writing">Writing</a>
          <a href="/case-studies" id="teardowns">Product teardowns</a>
          <a href="/about" id="about">About me</a>
        </div>
        <a id="behind-the-lens" className="legacyPhoto" href="/about#behind-the-lens">View my photography</a>
      </section>
    </Frame>
  );
}
