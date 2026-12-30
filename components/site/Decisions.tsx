import s from './Decisions.module.css';

export type Decision = {
  ask: string;
  /** What was built, tried or weighed, and not kept. */
  over: string[];
  chose: string;
  why: string;
  cost?: string;
};

export function Decisions({ list }: { list: Decision[] }) {
  return (
    <ol className={s.list}>
      {list.map((d) => (
        <li key={d.ask}>
          <h3>{d.ask}</h3>
          <dl>
            <div className={s.over}>
              <dt>I could have</dt>
              {d.over.map((o) => <dd key={o}>{o}</dd>)}
            </div>
            <div className={s.chose}>
              <dt>I chose</dt>
              <dd>{d.chose}</dd>
            </div>
          </dl>
          <p>{d.why}</p>
          {d.cost && <p className={s.cost}><span>The cost</span> {d.cost}</p>}
        </li>
      ))}
    </ol>
  );
}
