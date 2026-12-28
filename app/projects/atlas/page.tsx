import { Edition } from '@/components/site/Edition';
import s from '../card-co-pilot/Case.module.css';

export const metadata = {
  title: 'Atlas | Rethinking the SMS inbox',
  description: 'Why I built an Android SMS organiser around payments, verification codes and spam review.',
  alternates: {canonical:'/projects/atlas'},
  openGraph: {title:'Atlas | Rethinking the SMS inbox', url:'/projects/atlas', images:['/screens/Atlas-home.webp']},
};

export default function Atlas() {
  return <Edition section="projects">
    <article className={`bound ${s.story}`}>
      <header><a href="/projects">← All builds</a><a href="#codes">Codes and spam ↓</a></header>
      <div className={s.opening}>
        <div>
          <p className="cap">Atlas · Android · Private build</p>
          <h1>What did I open my <em>inbox</em> for?</h1>
          <p className="lead">I rarely text anyone. I open SMS to check a debit, find a login code or figure out why a bank message went missing. So I built Atlas around those three jobs.</p>
          <small>Captured on my phone. I’ve obscured amounts and message details.</small>
        </div>
        <img className={s.screen} src="/screens/Atlas-home.webp" width="720" height="1423" alt="Atlas home with Finance above OTP history, Spam and Folders" />
      </div>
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
      <a href="/projects/voice-journal">Next build · Voice Journal →</a>
    </article>
  </Edition>
}
