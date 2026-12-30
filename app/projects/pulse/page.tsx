import { Edition } from '@/components/site/Edition';
import { Decisions } from '@/components/site/Decisions';
import s from '../card-co-pilot/Case.module.css';

export const metadata = {
  title: 'Pulse | A health app that opens on today',
  description: 'Why I moved lab reports off the home screen of my Android health app, and how it decides what to say about a result.',
  alternates: {canonical:'/projects/pulse'},
  openGraph: {title:'Pulse | A health app that opens on today', url:'/projects/pulse', images:['/screens/Pulse-home.webp']},
};

const decisions = [
  {
    ask: 'How much belongs on the home screen?',
    over: ['A lab test', 'Every vital, in tiles of the same size'],
    chose: 'Today’s steps, then six vitals',
    why: 'When ten numbers get the same space, nothing stands out. The rest sit behind one button.',
  },
  {
    ask: 'Where does a warning go?',
    over: ['On its tile, in red', 'On the tile and in a card'],
    chose: 'One place, above everything else',
    why: 'The same reading twice on a screen makes me wonder if they’re different.',
    cost: 'That spot has to stay rare. Fill it too often and I’d stop looking.',
  },
];

export default function Pulse() {
  return <Edition section="projects">
    <article className={`bound ${s.story}`}>
      <header><a href="/projects">← All builds</a><a href="#ranges">Reading a result ↓</a></header>
      <div className={s.opening}>
        <div>
          <p className="cap">Pulse · Android · Private build</p>
          <h1>Who opens a lab report <em>every day?</em></h1>
          <p className="lead">I don’t. An early version of Pulse opened on a lab test anyway. Steps are what I might check on any day, so reports moved to their own tab and the day took the home screen.</p>
          <small>Every name and reading in these screens is made up.</small>
        </div>
        <img className={s.screen} src="/screens/Pulse-home.webp" width="720" height="1422" alt="Pulse home with today’s steps above sleep, heart rate, blood pressure and weight" />
      </div>
      <section>
        <h2>66 beats a minute. Compared with what?</h2>
        <div><p>A number on its own leaves me guessing. Pulse puts each reading next to that person’s earlier ones and says whether it’s usual for them. That’s a personal average, never a medical range. With too few readings, it says nothing.</p>
        <p>The app keeps records for a family, so the name sits at the top of every screen. Reading the wrong person’s report is the costliest mistake it could allow.</p></div>
      </section>
      <section id="ranges">
        <div><h2>The report sets the range</h2>
        <p>Pulse compares a lab result only with the range printed on its own report. If the lab printed no range, it doesn’t offer a verdict.</p>
        <p>One label needed a second look. “Improving” sounded like good news even when the result was still over the limit. Now it says both. Improving, still high.</p>
        <p>Records stay on the phone. Pulse doesn’t diagnose. It gets me to the doctor with better questions.</p></div>
        <div><div className={s.pair}>
          <img className={s.screen} src="/screens/Pulse-labs.webp" loading="lazy" alt="Lab results with the one outside its range listed first" />
          <img className={s.screen} src="/screens/Pulse-test.webp" loading="lazy" alt="LDL shown on a dial against the range printed on the report" />
        </div><small>The result outside its range comes first. A tap shows how far it is and which way it’s moving.</small></div>
      </section>
      <section id="decisions">
        <h2>Smaller calls, same habit</h2>
        <Decisions list={decisions} />
      </section>
      <a href="/projects/ridge-duel">Next build · Ridge Duel →</a>
    </article>
  </Edition>
}
