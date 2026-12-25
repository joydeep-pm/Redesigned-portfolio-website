import { ArrowRight } from 'lucide-react';

const principles = [
  {
    label: 'Ownership',
    title: 'Grow people through ownership.',
    belief: 'Across M2P and Paytm, I hired six people and three earned promotions on my teams. I mentored an intern who went on to become an associate product manager.',
    practice: 'When a PM proposes a fee waiver, I ask them to follow it through the borrower’s balance, the lender’s invoice and the accounting entry. That’s how I teach ownership.',
    pushback: 'Judging a PM’s growth by the number of features shipped.',
    link: 'Follow a repayment through Paytm billing',
    href: '/work/lending-revenue',
  },
  {
    label: 'Exceptions',
    title: 'Start with what can go wrong.',
    belief: 'An order arrives in two parcels. The customer refuses one. If we opened the loan at checkout, how much do they owe now?',
    practice: 'At Aramex, we approved credit at checkout and created a loan only when the customer accepted a parcel. A refused shipment never became a debt.',
    pushback: 'Leaving operations to unwind a loan we could have avoided creating.',
    link: 'See the Aramex decision',
    href: '/work/checkout-credit',
  },
  {
    label: 'Trade-offs',
    title: 'A roadmap is a series of trade-offs.',
    belief: 'Every commitment takes time away from something else. Before we promise a delivery date, I want the team to name what will wait.',
    practice: 'For an auto lending launch, I brought engineering and pre-sales together to agree on what the first borrower needed. We deferred other financing options so sales could give the lender a clear scope.',
    pushback: 'Quoting a fee or a launch date before we understand the work and what it displaces.',
    link: 'See how we phased a platform rollout',
    href: '/work/unified-release',
  },
  {
    label: 'Platforms',
    title: 'Build the platform once. Let businesses differ.',
    belief: 'When a lender asks for a feature, I ask which part other lenders would need and which part depends on this lender’s policy.',
    practice: 'One lender wanted to block vehicle clearance letters in certain circumstances. We could build a shared eligibility check and let each lender decide which conditions should block a letter.',
    pushback: 'Creating a separate version of the product for every enterprise contract.',
    link: 'See how two lenders share a repayment',
    href: '/work/co-lending',
  },
  {
    label: 'Building',
    title: 'Keep building to sharpen judgment.',
    belief: 'When I build with AI, I try the slowest part of the experience first. What should still work if the model takes a minute to respond?',
    practice: 'When I built Voice Journal, I wanted recording to feel instant even if AI transcription took minutes. I saved the audio on the device and queued transcription in the background.',
    pushback: 'Making someone wait for an AI response before they can save their work.',
    link: 'Explore Voice Journal',
    href: '/projects/voice-journal',
  },
];

export function Leadership() {
  return (
    <section id="leadership" className="bound blockspace principles" aria-labelledby="principles-title">
      <p className="cap">02 / How I lead</p>
      <h2 id="principles-title">Ownership starts with people.</h2>
      <p className="lead">{principles[0].belief}</p>
      {principles.map((p, i) => (
        <details className="fold" key={p.label}>
          <summary id={'principle-tab-' + i}>{p.label}</summary>
          <div id={'principle-' + i}>
            <h3>{p.title}</h3>
            {i > 0 && <p>{p.belief}</p>}
            <p>{p.practice}</p>
            <p><strong>What I push back on</strong><br />{p.pushback}</p>
            <a href={p.href}>{p.link} <ArrowRight size={16} /></a>
          </div>
        </details>
      ))}
    </section>
  );
}
