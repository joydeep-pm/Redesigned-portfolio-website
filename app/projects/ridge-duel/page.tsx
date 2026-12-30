import { Edition } from '@/components/site/Edition';
import { Decisions } from '@/components/site/Decisions';
import s from '../card-co-pilot/Case.module.css';
import t from './Ridge.module.css';

export const metadata = {
  title: 'Ridge Duel | A shot should land where it said it would',
  description: 'A product case study of Ridge Duel, a tank game built with AI in two days. One rule that could not move, the decisions around it and what is still unproven.',
  alternates: {canonical:'/projects/ridge-duel'},
  openGraph: {title:'Ridge Duel | A shot should land where it said it would', url:'/projects/ridge-duel', images:['/screens/Ridge-aim.webp']},
};

const decisions = [
  {
    ask: 'How do I add choice without drowning the player?',
    over: ['Leave all ten weapons open in every match'],
    chose: 'Draft five from a shared pool',
    why: 'Choice before the match, scarcity during it.',
    cost: 'One more screen before play.',
  },
  {
    ask: 'Rewrite it for the phone?',
    over: ['Start again in a game engine'],
    chose: 'Keep the web code and wrap it in an Android app',
    why: 'One codebase runs on the phone and in a laptop browser.',
    cost: 'Less headroom on weaker phones.',
  },
  {
    ask: 'How far can a tank run?',
    over: ['Keep the tanks still'],
    chose: 'Three short moves per match',
    why: 'Enough to leave a crater, too few to keep running.',
    cost: 'Another control on a small screen.',
  },
  {
    ask: 'What does a new player see first?',
    over: ['The draft, like everybody else'],
    chose: 'No draft in the first match',
    why: 'Aiming is enough to learn at once.',
    cost: 'New players meet the draft later.',
  },
  {
    ask: 'How good should the computer be?',
    over: ['A perfect gunner, which was the easy version to build', 'A language model'],
    chose: 'Rules that plan, remember and miss like a person',
    why: 'The game’s physics are known, so the opponent can simulate a shot instead of guessing. It works offline. It keeps my last ten shots and angles its armour against my habit. It never sees my aim before I fire.',
  },
];

const runs = [
  ['Five weapons', '39%', '16', '9'],
  ['Ten weapons, all open', '12%', '9', '8'],
  ['Ten weapons, five drafted, plus movement', '46%', '18', '10'],
];

export default function RidgeDuel() {
  return <Edition section="projects">
    <article className={`bound ${s.story}`}>
      <header><a href="/projects">← All builds</a><a href="#decisions">Decisions ↓</a></header>
      <section className={s.stackWide}>
        <div>
          <p className="cap">Ridge Duel · Android and browser · Private build</p>
          <h1>A shot should land where it <em>said it would.</em></h1>
          <p className="lead">Ridge Duel is a tank game that runs offline on my phone. I set the brief and made the calls. Claude wrote the code. It took two days in December 2026.</p>
          <p>It works in testing. Whether strangers enjoy it, I don’t know. None have played it yet.</p>
        </div>
        <img className={s.wide} src="/screens/Ridge-aim.webp" width="1280" height="720" alt="View from the tank, with a dotted line showing where the shot will go over a wooded ridge" />
      </section>
      <section>
        <h2>One rule that could not move</h2>
        <div>
          <p>The player is always guessing. Angle, power, wind. A miss has to feel like their own mistake. If the game is slightly wrong, even once, they stop trusting it and stop learning.</p>
          <p>So the rule became a test. One fixed shot has to land on the same coordinates after every change. The graphics were rebuilt, weapons were added, the tanks learned to move. The shot still lands on the same spot.</p>
          <p>Lending software works the same way. A screen can be redesigned every quarter. The interest calculation cannot be nearly right.</p>
        </div>
      </section>
      <section className={s.stackWide}>
        <img className={s.wide} loading="lazy" src="/screens/Ridge-impact.webp" width="1280" height="720" alt="A shell exploding on the hillside past the enemy tank, with the message Long 18 m" />
        <small>A miss, long by 18 metres. The game says so, and the next guess gets better.</small>
      </section>
      <section>
        <h2>I asked for more weapons. The game got worse.</h2>
        <div>
          <p>We added five. Matches were over sooner, and the plain shell, the round the whole game is built on, almost disappeared.</p>
          <p>We found this by having the computer play whole matches against simulated players. The draft came out of those numbers.</p>
          <table className={t.runs}>
            <thead><tr><th>Version</th><th>Plain shell, share of shots</th><th>Rounds against a beginner</th><th>Rounds against a strong player</th></tr></thead>
            <tbody>{runs.map(([name, ...cells]) => <tr key={name}><th>{name}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
          </table>
          <small>Shots are the computer’s. 24 simulated matches each for the first two versions, 32 for the third. That shows direction, not precision. The third changed two things at once, so the draft can’t take all the credit.</small>
        </div>
      </section>
      <section id="decisions">
        <h2>The other calls, and what they cost</h2>
        <Decisions list={decisions} />
      </section>
      <section>
        <h2>Who did what</h2>
        <div>
          <p>The brief, the rule, the move to realism and the move to Android were mine. The code, models, sound and tests were Claude’s. The draft and the moving tanks were its suggestions, and I approved them.</p>
          <p>When I asked for more weapons, it told me to start with a few distinct ones and fix the weapon menu first. That was right.</p>
        </div>
      </section>
      <section>
        <h2>It passed every test and failed in my hand</h2>
        <div>
          <p>The graphics broke. Dragging sideways did nothing. The side view that shows distance was hidden on small screens by mistake.</p>
          <p>The tests had confirmed that every control did what the code intended. They could not say that the intention was wrong.</p>
        </div>
      </section>
      <section>
        <h2>Would anyone play a second match?</h2>
        <div>
          <p>The balance figures come from simulated players. I haven’t measured the frame rate on a real phone. The graphics fault is avoided, but its cause was never found.</p>
          <p>So I’d stop adding features. Put the phone in front of three people who have never seen it, and say nothing. Watch where they stop. Count who starts a second match without being asked.</p>
          <p>Building got cheap. That answer still takes a person, a phone and some silence.</p>
        </div>
      </section>
      <a href="/projects/pm-intelligence-engine">Next build · PM Intelligence Engine →</a>
    </article>
  </Edition>
}
