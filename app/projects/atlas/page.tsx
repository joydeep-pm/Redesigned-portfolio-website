import { Edition } from '@/components/site/Edition';
import { Decisions } from '@/components/site/Decisions';
import s from '../card-co-pilot/Case.module.css';

export const metadata = {
  title: 'Atlas | Rethinking the SMS inbox',
  description: 'The product decisions behind Atlas, my Android SMS app. The inboxes I turned down, and what counts as spending.',
  alternates: {canonical:'/projects/atlas'},
  openGraph: {title:'Atlas | Rethinking the SMS inbox', url:'/projects/atlas', images:['/screens/Atlas-home.webp']},
};

const decisions = [
  {
    ask: 'What should an inbox open on?',
    over: ['People first, like most messaging apps. I built this one and took it out', 'One message at a time, swiped away', 'A morning brief of bills, parcels and flights'],
    chose: 'Money, codes and spam, each in its own place',
    why: 'An inbox sorted by time treats a login code and a sale offer as equals. I open mine for three jobs.',
    cost: 'A message from a friend doesn’t lead the home screen.',
  },
  {
    ask: 'Write my own reader, or borrow one?',
    over: ['Keep adding to my own rules', 'Replace them with somebody else’s'],
    chose: 'Run both on every message',
    why: 'Taar is an open-source SMS app that already reads many bank formats. Its engine now works beside my rules, and mine fill the gaps. I left its AI model out.',
    cost: 'Its licence asks me to share my source if I ever share the app.',
  },
  {
    ask: 'What counts as spending?',
    over: ['Every message that mentions money'],
    chose: 'Each spend, once',
    why: 'I buy lunch on a card. The bank texts me. The bill arrives, and I pay it. That’s one lunch.',
    cost: 'My transaction list got about a quarter shorter in one update. Every message stayed, so I can still check the app’s work.',
  },
  {
    ask: 'What happens when the app is wrong?',
    over: ['Delete spam and old codes for good'],
    chose: 'A bin that keeps them for 30 days',
    why: 'A filter that swallows one real bank alert does more harm than ten offers in the inbox.',
  },
];

export default function Atlas() {
  return <Edition section="projects">
    <article className={`bound ${s.story}`}>
      <header><a href="/projects">← All builds</a><a href="#decisions">Decisions ↓</a></header>
      <div className={s.opening}>
        <div>
          <p className="cap">Atlas · Android · Private build</p>
          <h1>What did I open my <em>inbox</em> for?</h1>
          <p className="lead">I rarely text anyone. I open SMS to check a debit, find a login code or figure out why a bank message went missing. So I built Atlas around those three jobs.</p>
          <small>Captured on my phone. I’ve obscured amounts and message details.</small>
        </div>
        <img className={s.screen} src="/screens/Atlas-home.webp" width="720" height="1423" alt="Atlas home with Finance above OTP history, Spam and Folders" />
      </div>
      <section id="decisions">
        <h2>The inboxes I didn’t keep</h2>
        <Decisions list={decisions} />
      </section>
      <section>
        <h2>Why money gets the most space</h2>
        <div><p>A bank alert tells me what just happened. The question I usually have is how much I’ve spent this month. Answering it in a regular inbox means piecing together messages from several senders.</p>
        <p>I gave the monthly total the widest space on the home screen. A tap takes me to daily spending and categories. I can hide the amount when I’m checking a code in public.</p></div>
      </section>
      <section id="codes">
        <div><h2>A code expires. A mistake needs an undo.</h2>
        <p>Old codes kept getting in the way of the one I needed. Atlas separates active codes from history, so it can tell me when there’s nothing to use.</p>
        <p>Spam needs a different treatment. If a filter catches a genuine alert, I need a way to find it and reverse the decision. Each flagged message gives me that choice.</p></div>
        <div><div className={s.pair}>
          <img className={s.screen} src="/screens/Atlas-codes.webp" loading="lazy" alt="Codes showing zero active codes above the history" />
          <img className={s.screen} src="/screens/Atlas-spam.webp" loading="lazy" alt="Spam review with Not spam and Keep in spam actions" />
        </div><small>Two decisions from the same inbox. Is this code still useful? Did the filter get this message right?</small></div>
      </section>
      <a href="/projects/pulse">Next build · Pulse →</a>
    </article>
  </Edition>
}
