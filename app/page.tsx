import Image from 'next/image';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { CHAT_ENABLED } from '@/lib/site';
import { stories } from '@/lib/stories';
import { Frame, Selected, Leadership } from '@/components/Portfolio';
import { HomeAsk } from '@/components/home/HomeAsk';
import { getAllThreads } from '@/lib/content';

export default function Home() {
  const posts = getAllThreads().slice(0,2);
  return <Frame>
    <section className="intro bound">
      <div>
        <p className="cap">Joydeep Sarkar · Senior Director, M2P Fintech</p>
        <h1>I build products and lead the teams that <em>scale them.</em></h1>
        <p className="lead">I started in engineering and banking. Today I lead product for M2P’s Core Lending Suite, after building checkout credit at Finvolv and running lending systems at Paytm.</p>
        <div className="actions"><a className="pill" href="#work">Explore my work <ArrowRight size={19}/></a><a href="#contact">Get in touch <ArrowUpRight aria-hidden size={16} style={{display:"inline"}}/></a></div>
      </div>
      <figure><Image src="/images/joydeep-cutout.webp" width={720} height={780} priority alt="Joydeep Sarkar" sizes="(min-width: 800px) 32vw, 92px"/></figure>
    </section>
    <div className="bound figures" id="numbers">{stories.map(s=><a href={'/work/'+s.slug} key={s.slug}><b>{s.metric}</b><span>{s.label}<small>{s.company} <ArrowUpRight aria-hidden size={16} style={{display:"inline"}}/></small></span></a>)}</div>
    <Selected/><Leadership/>
    <div className="bound duo blockspace">
      <section id="builds"><p className="cap">03 / Independent builds</p><h2>What I build</h2>
        <a className="lineitem" href="/projects/voice-journal">Voice Journal <ArrowUpRight aria-hidden size={16} style={{display:"inline"}}/><small>Save a recording immediately. Run AI transcription and summaries in the background.</small></a>
        <a className="lineitem" href="/projects/milestone-perk-tracker">Milestone &amp; Perk Tracker <ArrowUpRight aria-hidden size={16} style={{display:"inline"}}/><small>Track card benefits and spending milestones on device.</small></a>
        <a className="morelink" href="/projects">All projects →</a>
      </section>
      <section id="writing"><p className="cap">04 / Writing</p><h2>Field notes</h2>
        {posts.map(t=><a className="lineitem" href={t.externalUrl || '/threads'} key={t.slug}>{t.title} <ArrowUpRight aria-hidden size={16} style={{display:"inline"}}/></a>)}
        <a className="lineitem" id="teardowns" href="/case-studies">Independent product teardowns →</a>
        <a className="morelink" href="/threads">All writing →</a>
      </section>
    </div>
    <section className="bound duo blockspace bio" id="about">
      <div><p className="cap">05 / About</p><h2>From branch banking to platforms</h2></div>
      <div><p className="lead">I began at Infosys in 2009. At State Bank of India, I saw how decisions made in software play out at a branch. After IIM Bangalore, I moved into early-stage products at AdiFi and Finvolv, then consumer lending at Paytm and enterprise platforms at M2P.</p>
      <a className="morelink" href="/work">Full career timeline →</a>
      {CHAT_ENABLED && <HomeAsk/>}</div>
    </section>
  </Frame>
}
