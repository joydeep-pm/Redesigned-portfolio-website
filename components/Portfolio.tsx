import type { ReactNode } from 'react';
import { SAME_AS } from '@/lib/site';
import { stories, leadership } from '@/lib/stories';
import { ArrowUpRight, ArrowRight, Download } from 'lucide-react';
import { ClickTracker } from './ClickTracker';
import './portfolio.css';

export function Frame({children}: {children: ReactNode}) {
  return <div className="folio" id="top">
    <a className="skiplink" href="#main">Skip to content</a>
    <ClickTracker />
    <header className="rail bound">
      <a href="/" className="wordmark">joydeep<span>.</span></a>
      <nav aria-label="Portfolio"><a href="/#work">Work</a><a href="/#leadership">Leadership</a><a href="/#builds">Builds</a><a href="/#writing">Writing</a><a href="/#about">About</a></nav>
      <a className="file" href="/resume.pdf">Résumé <Download size={15}/></a>
    </header>
    <main id="main">{children}</main>
    <footer id="contact"><div className="bound">
      <p className="cap">Contact · Bengaluru, India</p>
      <h2>Let’s talk product.</h2>
      <div className="actions"><a className="pill" href="mailto:joytdh@gmail.com">Email Joydeep <ArrowUpRight/></a><a href={SAME_AS[0]}>LinkedIn <ArrowUpRight aria-hidden size={16} style={{display:"inline"}}/></a><a href={SAME_AS[1]}>GitHub <ArrowUpRight aria-hidden size={16} style={{display:"inline"}}/></a><a href="/resume.pdf">Résumé <Download aria-hidden size={16} style={{display:"inline"}}/></a></div>
    </div></footer>
  </div>
}

export function Selected() {
  return <section className="bound blockspace" id="work">
    <p className="cap">01 / Selected work</p><h2>Three product decisions</h2>
    <div className="trio">{stories.map((s,i)=>
      <a className="storytile" href={'/work/'+s.slug} key={s.slug}>
        <div className="kicker">{s.company}<ArrowUpRight aria-hidden/></div>
        <svg viewBox="0 0 300 112" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        {i===0 ? <>{Array.from({length:9},(_,j)=><path key={j} d={`M5 ${8+j*12} H60 C130 ${8+j*12} 110 56 175 56 H286`}/>)}<circle cx="176" cy="56" r="9" fill="#ffd467"/><circle cx="285" cy="56" r="6" fill="currentColor"/></> :
         i===1 ? Array.from({length:12},(_,j)=><rect key={j} x={6+24*j} y={9+j*3.4} width="16" height={94-j*6.8} rx="8" fill={j>7?'currentColor':'none'}/>) :
         Array.from({length:10},(_,j)=><ellipse key={j} cx={68+j*18} cy="56" rx={49-j*4} ry={49-j*4} fill={j===9?'currentColor':'none'}/>)}
        </svg>
        <p className="cap">{s.theme}</p><h3>{s.title}</h3><p>{s.brief}</p>
        <strong>Read the case <ArrowRight size={18}/></strong>
      </a>)}</div>
  </section>
}

export function Leadership(){
  return <section id="leadership" className="forest"><div className="bound duo blockspace">
    <div><p className="cap">02 / Leadership</p><h2>How I lead</h2><p className="lead">At M2P, my remit grew from co-lending to planning capacity and setting goals across the lending product team.</p></div>
    <div>{leadership.map(([q,a],i)=><details key={q} open={i===0}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </div></section>
}
