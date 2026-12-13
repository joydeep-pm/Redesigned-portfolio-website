import type { ReactNode } from 'react';
import { SAME_AS } from '@/lib/site';
import { stories, leadership } from '@/lib/stories';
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
      <header className="rail bound">
        <a href="/" className="wordmark">
          Joydeep Sarkar<span>.</span>
        </a>
        {section ? (
          <nav className="sectionLinks" aria-label="Portfolio">
            {Object.entries({
              '/': 'Home',
              '/work': 'Work',
              '/projects': 'Builds',
              '/case-studies': 'Teardowns',
              '/threads': 'Writing',
            }).map(([path, name]) => (
              <a
                key={path}
                href={path}
                aria-current={path === '/' + section ? 'page' : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
        ) : (
          <nav aria-label="Portfolio">
            <a href="/#work">Work</a>
            <a href="/#scale">Scale</a>
            <a href="/#markets">Markets</a>
            <a href="/#leadership">Leadership</a>
            <a href="/#builds">Builds</a>
            <a href="/#about">About</a>
          </nav>
        )}
        <a className="file" href="/resume.pdf">
          Résumé <Download size={15} />
        </a>
      </header>
      <main id="main">{children}</main>
      <footer id="contact">
        <div className="bound">
          <p className="cap">Contact · Bengaluru, India</p>
          <h2>Let’s talk product.</h2>
          <p className="lead">
            I’m open to product leadership roles in AI, financial infrastructure and banking platforms across India,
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
      <p className="cap">01 / Selected work</p>
      <h2>Decisions behind the products</h2>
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
            <p>{s.brief}</p>
            <div className="result">
              <strong>{s.metric}</strong> {s.label}
            </div>
            <span className="morelink">
              Read the case <ArrowRight size={16} />
            </span>
          </div>
          <Illustration i={i} />
        </a>
      ))}
    </section>
  );
}
const leadershipExamples = [
  [
    'What do we leave off the roadmap?',
    'When planning an auto lending launch, I brought engineering and pre-sales together to decide what the first borrower needed. We deferred other financing options so the sales team could explain exactly what the first release covered.',
  ],
  [
    'What does a second lender cost?',
    'A second lender may use the same checkout and still need different settlement rules. I review the statement of work with engineering and ask for a separate estimate of the integration and testing effort. That gives us a basis for discussing fees and dates.',
  ],
  [
    'How do I develop product leaders?',
    'Across M2P and Paytm, I hired six people and three earned promotions on my teams. I mentored an intern through the move to associate product manager. In workshops, I ask PMs to follow a fee waiver from the borrower’s balance to the lender’s invoice and the accounting entry.',
  ],
  [
    'What if only one person knows how a feature works?',
    'I took ownership of our lending manual and product notes. We brought scattered documentation together and agreed on a common format for requirements. I now use that work to help PMs give AI tools consistent instructions.',
  ],
  leadership[0],
  [
    'Can rounding change who gets paid?',
    'Imagine two lenders sharing a payment. Rounding the amount before splitting it can change what each lender receives. I favour keeping full precision until the split is complete. The open question is how to collect whole amounts and reconcile both balances.',
  ],
];

export function Leadership() {
  return (
    <section id="leadership" className="forest">
      <div className="bound duo blockspace">
        <div>
          <p className="cap">05 / Leadership</p>
          <h2>How I lead</h2>
          <p className="lead">
            At M2P, I lead product managers who run their own teams. I set
            priorities with engineering and sales, decide who owns each
            product and review what we can commit to a lender.
          </p>
          <div className="decision">
            <p className="cap">A roadmap decision · example</p>
            <b>Request</b> Block a vehicle clearance letter <br />
            <b>Shared rule</b> Check eligibility before issue
            <br />
            <b>Client setting</b> Reasons to withhold the letter
          </div>
        </div>
        <div>
          {leadershipExamples.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
