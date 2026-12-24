import { SiteNav } from './SiteNav';
import type { ReactNode } from 'react';
import { SAME_AS } from '@/lib/site';
import { stories } from '@/lib/stories';
import { ArrowUpRight, ArrowRight, Download } from 'lucide-react';
import { ClickTracker } from './ClickTracker';
import { CaseVisual } from './CaseVisual';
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

export function Selected() {
  return (
    <section id="work" className="bound blockspace">
      <h2>Decisions behind the products</h2>
      {stories.slice(0, 3).map((s, i) => (
        <a className="chapter" key={s.slug} href={'/work/' + s.slug}>
          <div>
            <p className="cap">
              {s.company} · {s.theme}
            </p>
            <h3>{s.title}</h3>
            <p>{s.brief}</p>
            <div className="result">
              <strong>{s.metric}</strong> {s.label}
            </div>
            <span className="morelink">
              Read the case <ArrowRight size={16} />
            </span>
          </div>
          <CaseVisual i={i} />
        </a>
      ))}
    </section>
  );
}
