'use client';

import { useState, type KeyboardEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import styles from './Leadership.module.css';

const principles = [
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
    label: 'Ownership',
    title: 'Grow people through ownership.',
    belief: 'When a PM proposes a fee waiver, I ask them to follow it through the borrower’s balance, the lender’s invoice and the accounting entry. That’s how I teach ownership.',
    practice: 'Across M2P and Paytm, I hired six people and three earned promotions on my teams. I mentored an intern into an associate product manager role and set expectations for PMs at each career stage.',
    pushback: 'Judging a PM’s growth by the number of features shipped.',
    link: 'Follow a repayment through Paytm billing',
    href: '/work/lending-revenue',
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
  const [active, setActive] = useState(0);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = principles.length;
    let next: number;
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % count; break;
      case 'ArrowLeft': next = (index + count - 1) % count; break;
      case 'Home': next = 0; break;
      case 'End': next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    document.getElementById('principle-tab-' + next)?.focus();
  }

  return (
    <section id="leadership" className="forest" aria-labelledby="principles-title">
      <div className="bound blockspace">
        <p className="cap">05 / How I lead</p>
        <div className={styles.intro}>
          <h2 id="principles-title">Operating <em>principles.</em></h2>
          <p>Five principles I come back to when I review a design, commit to a roadmap, coach a PM or build something myself.</p>
        </div>
        <div className={styles.tabs} role="tablist" aria-labelledby="principles-title">
          {principles.map(({ label }, i) => (
            <button key={label} id={'principle-tab-' + i} type="button"
              role="tab" aria-selected={active === i} aria-controls={'principle-' + i}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)} onKeyDown={event => navigate(event, i)}>
              <span aria-hidden="true">0{i + 1}</span>{label}
            </button>
          ))}
        </div>
        {principles.map((p, i) => (
          <div className={styles.panel} key={p.label} id={'principle-' + i}
            role="tabpanel" aria-labelledby={'principle-tab-' + i} hidden={active !== i} tabIndex={0}>
            <p className="cap">Principle 0{i + 1} / 05</p>
            <h3>{p.title}</h3>
            <p className={styles.belief}>{p.belief}</p>
            <div className={styles.split}>
              <div>
                <h4 className="cap">How I put it into practice</h4>
                <p>{p.practice}</p>
              </div>
              <div>
                <h4 className="cap">What I push back on</h4>
                <p>{p.pushback}</p>
              </div>
            </div>
            <a href={p.href}>{p.link} <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        ))}
      </div>
    </section>
  );
}
