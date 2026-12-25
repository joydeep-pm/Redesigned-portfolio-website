import { getProjectBySlug } from '@/lib/content';
import { Edition, Body } from '@/components/site/Edition';
import { Milestone } from './Milestone';
import s from './Case.module.css';

const title = 'Card Co-Pilot | Which purchases count?';
const description = 'How I used AI to build and test a rules-based credit card comparison app.';
export const metadata = {
  title,
  description,
  openGraph: { title, description, type: 'article', url: '/projects/card-co-pilot' },
  twitter: { title, description, card: 'summary' },
  alternates: { canonical: '/projects/card-co-pilot' },
};

export default function CardCase() {
  const project = getProjectBySlug('card-co-pilot');
  if (!project) throw new Error('Missing Card Co-Pilot build notes');
  return (
    <Edition section="projects">
      <article className={`bound ${s.story}`}>
        <header>
          <a href="/projects">← All builds</a>
          <a href="#review">How I used AI ↓</a>
        </header>
        <div className={s.opening}>
          <div>
            <p className="cap">Card Co-Pilot · Private build</p>
            <h1>Does this purchase <em>count?</em></h1>
            <p className="lead">
              I built Card Co-Pilot to compare credit card rewards and track spending milestones. When should a ₹1,000 payment add ₹0 to your progress?
            </p>
          </div>
          <Milestone />
        </div>
        <section>
          <h2>Which card did you use?</h2>
          <div>
            <p>Suppose the app recommends Card A and you pay with Card B. If I assume you took the recommendation, I overstate progress on one card and understate it on the other.</p>
            <p>I added a confirmation when you log the purchase. In one test, Card A gets ₹0 and Card B gets ₹1,000. I keep both choices in the transaction history. If you use a card outside your wallet, none of the tracked cards gets credit.</p>
          </div>
        </section>
        <section>
          <h2>Two ways to get to zero</h2>
          <div>
            <p>In the example above, the figures track eligible spend. They don’t represent cashback or a bank’s final decision.</p>
            <p>Fuel is excluded in the Atlas test. For Paytm, the merchant name leaves the purchase type unclear. Both add ₹0, but only one needs you to check the transaction. That distinction changes what the app should ask you to do next.</p>
          </div>
        </section>
        <section id="review">
          <h2>What I asked AI to do</h2>
          <div>
            <p>I used AI to explore the design, write code and draft tests.
              I kept the reward calculation in rules so I could trace a result back to its source.</p>
            <p>The merchant ranking function passed all 15 of its tests. But the search screen ran a different copy of the code.
              That copy skipped a fallback for category searches. I connected the screen to the same function the tests exercised.</p>
          </div>
        </section>
        <section>
          <h2>Why it’s still private</h2>
          <div>
            <p>The catalogue contains 247 entries. I’ve connected four cards to issuer terms for ranking.
              I stopped using unsourced screenshot rates in the calculation. When the app infers a merchant’s category, it limits how confident the recommendation can appear.</p>
            <p>The Atlas calculation still uses the calendar year. It needs to follow each card’s anniversary year, so a card opened in June doesn’t lose progress in January.
              Before release, I also need to verify that balances survive an upgrade on a real device.</p>
          </div>
        </section>
        <details className={s.notes}>
          <summary>Build notes, screenshots and technical details</summary>
          <div id="build-notes" className="article">
            <Body source={project.content} />
          </div>
        </details>
        <a href="/projects/voice-journal">Next build · Voice Journal →</a>
      </article>
    </Edition>
  );
}
