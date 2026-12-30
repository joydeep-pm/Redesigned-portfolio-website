import { getProjectBySlug } from '@/lib/content';
import { Edition, Body } from '@/components/site/Edition';
import { Decisions } from '@/components/site/Decisions';
import { Milestone } from './Milestone';
import s from './Case.module.css';

const title = 'Card Co-Pilot | From checkout to redemption';
const description = 'The product decisions behind Card Co-Pilot. What I built, what I turned down and what each choice cost.';
export const metadata = {
  title,
  description,
  openGraph: { title, description, type: 'article', url: '/projects/card-co-pilot', images: ['/screens/Card-online.webp'] },
  twitter: { title, description, card: 'summary' },
  alternates: { canonical: '/projects/card-co-pilot' },
};

const decisions = [
  {
    ask: 'Rank the cards, or plan the trip?',
    over: ['Build another app that ranks cards', 'Start on the trip planner straight away'],
    chose: 'Trips, once the basics held up',
    why: 'Points mean little until they buy something. But a trip planned on missing payments gives a false date. Reading payments, confirming cards and adding shops came first.',
    cost: 'The trip planner had to wait its turn.',
  },
  {
    ask: 'What if I can’t prove a reward rate?',
    over: ['Keep the 50 rates I had taken from screenshots'],
    chose: 'Remove them until a bank document backs them',
    why: 'Atlas was listed at 11.21% on offline spends. Axis’s own terms worked out to 2%.',
    cost: 'Five featured cards had nothing to recommend until I’d sourced their terms.',
  },
  {
    ask: 'The bank won’t say what a point is worth. Now what?',
    over: ['Leave the card out without a word', 'Show a number as if the bank had said it'],
    chose: 'Use what cardholders report, and say so',
    why: 'For some cards the best source was a long Reddit thread, not the bank’s portal. The app marks those values as reported by cardholders.',
    cost: 'A reported value can go stale. After 90 days the app asks me to check it again.',
  },
  {
    ask: 'Whose rate wins, the catalogue’s or mine?',
    over: ['Always trust the published rate'],
    chose: 'The rate the cardholder enters',
    why: 'The person holding the statement may know something my catalogue doesn’t.',
    cost: 'If I type it wrong, the app believes me. So every correction can be undone.',
  },
  {
    ask: 'Launch it, or live with it?',
    over: ['Open a public beta'],
    chose: 'A private app and a public comparison page',
    why: 'I want to test the reward rules against my own spending over time. A wrong rule costs somebody money.',
    cost: 'For now, I learn from one user. Me.',
  },
  {
    ask: 'Should a model read the messages?',
    over: ['Add a small language model that runs on the phone'],
    chose: 'Keep the rules, and measure first',
    why: 'On 111 test messages, the rules found all 37 card payments and invented none. The real gap was shop names buried in UPI IDs. Teaching the rules to read those took exact pricing from 15% to 25% of a year’s payments.',
    cost: 'Three in four payments still get an estimate, or nothing. The model stays on the list.',
  },
];

export default function CardCase() {
  const project = getProjectBySlug('card-co-pilot');
  if (!project) throw new Error('Missing Card Co-Pilot build notes');
  return (
    <Edition section="projects">
      <article className={`bound ${s.story}`}>
        <header>
          <a href="/projects">← All builds</a>
          <a href="#decisions">Decisions ↓</a>
        </header>
        <div className={s.opening}>
          <div>
            <p className="cap">Card Co-Pilot · Private build</p>
            <h1>Does this purchase <em>count?</em></h1>
            <p className="lead">
              I built Card Co-Pilot to choose a card at checkout. Then I wanted to know whether the bank gave me the points I expected, and what those points could buy. The first puzzle was deciding when a ₹1,000 payment counts for ₹0.
            </p>
          </div>
          <Milestone />
        </div>
        <section className={s.stackWide}>
          <div>
            <h2>The question kept moving</h2>
            <p>Which card should I use? That was the start. Then I wanted to know if the bank gave me the points it owed me. Then what those points could buy.</p>
            <p>The latest question is the shortest one. When can I go?</p>
          </div>
          <a href="https://www.aashlabs.in"><img className={s.wide} src="/screens/Aash-home.webp" width="1280" height="800" alt="Aash Labs home page for Card Co-Pilot, with a plane window and the line Turn everyday spending into your next trip" /></a>
          <small>The app is private. Its public page, <a href="https://www.aashlabs.in">Aash Labs</a>, lets anyone compare their own cards in the browser. No account, no card numbers.</small>
        </section>
        <section id="decisions">
          <h2>Six decisions, and what they cost</h2>
          <Decisions list={decisions} />
        </section>
        <section className={s.stackWide}>
          <div>
            <h2>Same seat. Two answers.</h2>
            <p>From 1 January 2027, Axis asks for four times the Atlas miles for the same KrisFlyer seat. The fare hasn’t moved. Points win in December and may lose in January.</p>
            <p>So the app can’t store “points are worth it” as a fact. It has to work it out again, on the day I ask.</p>
          </div>
          <img className={s.wide} loading="lazy" src="/screens/Aash-seat.webp" width="1280" height="800" alt="One seat priced at 13,500 EDGE Miles or ₹42,000 in cash, with a switch between December 2026 and January 2027" />
          <small>From the Aash Labs page. The fare is made up. The change in miles is from Axis’s notice.</small>
        </section>
        <section>
          <h2>Same order. Different card.</h2>
          <div>
            <p>I searched for Swiggy and changed just one thing. Online, the app picked CASHBACK at 5%. With UPI selected, it picked Tata Neu Infinity at 0.5%.</p>
            <div className={s.pair}>
              <img className={s.screen} src="/screens/Card-online.webp" alt="Swiggy online payment showing CASHBACK at 5%" />
              <img className={s.screen} src="/screens/Card-upi.webp" alt="Swiggy UPI payment showing Tata Neu Infinity at 0.5%" />
            </div>
            <p>That’s why the payment method sits beside the result. I can change it at checkout without starting the search again.</p>
            <small>These are estimates from my private build. The issuer determines the actual rewards.</small>
          </div>
        </section>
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
        <section>
          <div><h2>What if I shop somewhere new?</h2>
            <p>I found a quiet error in the monthly total. A payment at an unfamiliar shop was being recorded as earning zero. That also made a trip look further away than it was.</p>
            <p>Now I show the card’s usual rate as an estimate when it’s reasonable. If the name suggests a possible exclusion, like rent or insurance, I leave the reward unknown and flag the payment for review.</p>
          </div>
          <img className={s.screen} loading="lazy" src="/screens/Card-pay.webp" alt="Merchant search with recent shops and spending categories" />
        </section>
        <section>
          <h2>What did the bank actually credit?</h2>
          <div>
            <p>My estimate is only half the story. For HSBC Premier, ICICI Emeralde Private Metal and Axis Atlas, I can enter the points from a recent statement. The app allows for rounding and highlights merchants that might explain a gap. I can correct a merchant’s rate, apply it to earlier payments and undo the change.</p>
            <div className={s.pair}>
              <img className={s.screen} loading="lazy" src="/screens/Card-milestones.webp" alt="Milestone tracker requesting a card date" />
              <img className={s.screen} loading="lazy" src="/screens/Card-statement.webp" alt="Statement check asking for the statement day and points received" />
            </div>
            <small>Milestone and statement setup on my phone. No statement data is shown.</small>
            <p>One mismatch came down to a name. An iShop purchase can appear as REWARD360. I added a rule to recognise it and account for the monthly bonus cap.</p>
            <p>For supported ICICI statements, the app opens the PDF on the phone. It checks dates, rates and whether the rows plus the bonus add up to the total. If a check fails, it asks me for the figures.</p>
          </div>
        </section>
        <section>
          <div><h2>How much of a trip can points cover?</h2>
            <p>A transfer to a hotel partner only helps if I’m staying there. For an Accor stay, the planner counts whole redemption blocks and limits the saving to the hotel bill. It can’t use the same points to make the flight look cheaper.</p>
            <p>I can also log how many points I used and what I saved in rupees. That gives me a record of what I actually got for them.</p>
          </div>
          <img className={s.screen} loading="lazy" src="/screens/Card-points.webp" alt="Your points screen with Plan a trip, a balance entry and Check a statement" />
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
        <details className={s.notes}>
          <summary>Earlier build notes and technical details</summary>
          <div id="build-notes" className="article">
            <Body source={project.content} />
          </div>
        </details>
        <a href="/projects/atlas">Next build · Atlas →</a>
      </article>
    </Edition>
  );
}
