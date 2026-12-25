import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Frame, Illustration } from '@/components/Portfolio';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { Picture, Contents } from './Reader';
import './edition.css';

export const sections = {
  work: 'Work',
  projects: 'Builds',
  'case-studies': 'Teardowns',
  threads: 'Writing',
  about: 'About',
};
export type Section = keyof typeof sections;
export function Edition({
  section,
  children,
}: {
  section: Section;
  children: ReactNode;
}) {
  return (
    <Frame section={section}>
      <div className="ed">{children}</div>
    </Frame>
  );
}
export function Plate({ index }: { index: number }) {
  return <div className={'plate plate' + index} aria-hidden="true" />;
}
export function StoryArt({ i }: { i: number }) {
  return i < 3 ? (
    <Illustration i={i} />
  ) : (
    <img
      className="mergeArt"
      src="/art/work/unified-release.webp"
      alt="Separate codebases feeding into a shared mainframe"
      width={1024}
      height={538}
    />
  );
}
export function Header({
  section,
  title,
  lead,
  kicker,
  art,
  children,
  detail = false,
}: {
  section: Section;
  title: ReactNode;
  lead: string;
  kicker: string;
  art?: ReactNode;
  children?: ReactNode;
  detail?: boolean;
}) {
  return (
    <header className={'bound edHead' + (detail ? ' detail' : '')}>
      <div>
        {detail && (
          <a href={'/' + section} className="backlink">
            <ArrowLeft size={15} /> All {sections[section].toLowerCase()}
          </a>
        )}
        <p className="cap">{kicker}</p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      {art ?? <Plate index={Object.keys(sections).indexOf(section)} />}
    </header>
  );
}
export function NextPage({
  href,
  title,
  label = 'Read next',
}: {
  href: string;
  title: string;
  label?: string;
}) {
  return (
    <a className="bound nextpage" href={href}>
      <div>
        <span className="cap">{label}</span>
        <strong>{title}</strong>
      </div>
      <ArrowRight size={32} />
    </a>
  );
}
export function Reader({
  links,
  children,
}: {
  links: [string, string][];
  children: ReactNode;
}) {
  return (
    <div className="bound reader">
      <Contents links={links} />
      <article className="article">{children}</article>
    </div>
  );
}
export function Tags({ list }: { list: string[] }) {
  return (
    <div className="edTags">
      {list.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}
export function Outside({ url, label }: { url: string; label: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {label} <ArrowUpRight size={17} />
    </a>
  );
}
export function tidy(source: string) {
  return source
    .replace(/^(#{2,4})\s+[^a-zA-Z0-9*]+(?=[a-zA-Z0-9*])/gm, '$1 ')
    .replace(/^(## )The Problem$/gm, '$1The problem')
    .replace(/^(## )The Solution$/gm, '$1The solution');
}
export function headings(source: string): [string, string][] {
  return Array.from(tidy(source).matchAll(/^## (.+)$/gm), (m) => [
    anchor(m[1]),
    m[1].replace(/\*/g, ''),
  ]);
}
const anchor = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '');
export function Body({ source, prefix }: { source: string; prefix?: string }) {
  return (
    <div className="proseText">
      <MDXRemote
        source={tidy(source)}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
        components={{
          h2: ({ children }: { children?: ReactNode }) => (
            <h2 id={(prefix && anchor(String(children)) === 'key-achievements' ? prefix + '-' : '') + anchor(String(children))}>{children}</h2>
          ),
          img: Picture,
          table: ({ children }: { children?: ReactNode }) => (
            <div
              className="edTable"
              tabIndex={0}
              role="region"
              aria-label="Scrollable table"
            >
              <table>{children}</table>
            </div>
          ),
        }}
      />
    </div>
  );
}
