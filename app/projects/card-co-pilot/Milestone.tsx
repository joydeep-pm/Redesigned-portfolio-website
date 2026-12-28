import s from './Milestone.module.css';

const cases = [
  {
    merchant: 'Swiggy',
    result: 'Eligible',
    progress: '+₹1,000',
    reason: 'The test treats this as a food order. The full purchase counts towards the milestone.',
  },
  {
    merchant: 'Indian Oil',
    result: 'Excluded',
    progress: '₹0',
    reason: 'The test treats this as fuel. It counts towards a personal spending goal, but the bank milestone excludes it.',
  },
  {
    merchant: 'Paytm',
    result: 'Unclear',
    progress: '₹0',
    reason: 'The name tells me how you paid, but it doesn’t tell me what you bought. I leave the milestone alone until you check the purchase.',
  },
];

export function Milestone() {
  return (
    <fieldset className={s.example}>
      <legend>Test case · Axis Atlas · ₹1,000</legend>
      <p>Change the merchant to see what counts.</p>
      <div className={s.selector}>
        {cases.map(({ merchant, result, progress, reason }, index) => (
          <div key={merchant} className={s.option}>
            <input
              type="radio"
              name="merchant"
              id={`merchant-${index}`}
              defaultChecked={index === 0}
            />
            <label htmlFor={`merchant-${index}`}>{merchant}</label>
            <output htmlFor={`merchant-${index}`}>
              <strong>{merchant} · {result}</strong>
              <span>{progress} towards the milestone</span>
              {reason}
            </output>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
