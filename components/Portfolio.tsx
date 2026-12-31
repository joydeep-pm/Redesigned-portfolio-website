import { SiteNav } from './SiteNav';
import type { ReactNode } from 'react';
import { SAME_AS } from '@/lib/site';
import { stories } from '@/lib/stories';
import { ArrowUpRight, ArrowRight, Download } from 'lucide-react';
import { ClickTracker } from './ClickTracker';
import './portfolio.css';

export function Frame({
  children,
  section,
}: {
  children: ReactNode;
  section?: string;
}) {
  return (
    <div className="folio" id="top">
      <a className="skiplink" href="#main">
        Skip to content
      </a>
      <ClickTracker />
      <SiteNav section={section} />
      <main id="main">{children}</main>
      <footer id="contact">
        <div className="bound">
          <p className="cap">Contact · Bengaluru, India</p>
          <h2>Let’s talk product.</h2>
          <p className="lead">
            I’m interested in conversations about AI, financial infrastructure and building products at scale across India,
            Southeast Asia and MENA.
          </p>
          <div className="actions">
            <a className="pill" href="mailto:joytdh@gmail.com">
              Email Joydeep <ArrowUpRight />
            </a>
            <a href={SAME_AS[0]}>
              LinkedIn{' '}
              <ArrowUpRight
                aria-hidden
                size={16}
                style={{ display: 'inline' }}
              />
            </a>
            <a href={SAME_AS[1]}>
              GitHub{' '}
              <ArrowUpRight
                aria-hidden
                size={16}
                style={{ display: 'inline' }}
              />
            </a>
            <a href="/resume.pdf">
              Résumé{' '}
              <Download aria-hidden size={16} style={{ display: 'inline' }} />
            </a>
          </div>
        </div>
        <nav className="bound footerLinks" aria-label="More from Joydeep">
          <a href="/work">Work</a>
          <a href="/projects">Builds</a>
          <a href="/threads">Writing</a>
          <a href="/case-studies">Teardowns</a>
        </nav>
      </footer>
    </div>
  );
}

export function Motif({ i }: { i: number }) {
  return (
    <svg
      viewBox="0 0 300 112"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      {i === 0 ? (
        <>
          {Array.from({ length: 9 }, (_, j) => (
            <path
              key={j}
              d={`M5 ${8 + j * 12} H60 C130 ${8 + j * 12} 110 56 175 56 H286`}
            />
          ))}
          <circle cx="176" cy="56" r="9" fill="#ffd467" />
          <circle cx="285" cy="56" r="6" fill="currentColor" />
        </>
      ) : i === 1 ? (
        Array.from({ length: 12 }, (_, j) => (
          <rect
            key={j}
            x={6 + 24 * j}
            y={9 + j * 3.4}
            width="16"
            height={94 - j * 6.8}
            rx="8"
            fill={j > 7 ? 'currentColor' : 'none'}
          />
        ))
      ) : (
        Array.from({ length: 10 }, (_, j) => (
          <ellipse
            key={j}
            cx={68 + j * 18}
            cy="56"
            rx={49 - j * 4}
            ry={49 - j * 4}
            fill={j === 9 ? 'currentColor' : 'none'}
          />
        ))
      )}
    </svg>
  );
}
export function Illustration({ i }: { i: number }) {
  return <div aria-hidden="true" className={'etch etch' + i} />;
}
export function Selected() {
  return (
    <section id="work" className="bound blockspace">
      <p className="cap">Selected work</p>
      <h2>Decisions behind the products</h2>
      <div className="selectedGrid">
      {stories.slice(0, 3).map((s, i) => (
        <a className="chapter" key={s.slug} href={'/work/' + s.slug}>
          <div>
            <div className="badge">
              <Motif i={i} />
              <span className="cap">
                {s.company} · {s.theme}
              </span>
            </div>
            <h3>{s.title}</h3>
            {i === 0 && <p>I led the co-lending module used by five enterprise accounts handling more than $50 million in volume.</p>}
            <div className="result">
              <strong>{s.metric}</strong> <span>{s.label}</span>
            </div>
            <span className="morelink">
              Read the case <ArrowRight size={16} />
            </span>
          </div>
          <Illustration i={i} />
        </a>
      ))}
      </div>
      <a className="morelink" href="/work">All work and career timeline</a>
    </section>
  );
}
