'use client';
import { useState, useEffect } from 'react';
import { problems } from '@/lib/stories';

export function Lab({ slug }: { slug: string }) {
  const [split, setSplit] = useState(80),
    [part, setPart] = useState(false),
    [bill, setBill] = useState(0);
  const [delivered, setDelivered] = useState([true, false]);
  const amount = part ? 15000 : 5000;
  const parcels = [800, 200];
  const total = parcels.reduce((a, b, i) => a + (delivered[i] ? b : 0), 0);
  const money = (n: number) => n.toLocaleString('en-IN');
  const stages = [
    [
      'Payment received',
      'A customer pays ₹1,050. The loan ledger records ₹900 principal, ₹100 interest and a ₹50 service fee.',
    ],
    [
      'Agreement applied',
      'In this example the lender earns the interest plus 60% of the fee. The platform earns 40% of the fee.',
    ],
    [
      'Invoice breakdown',
      '₹900 principal returns to the lender. Revenue splits into ₹130 for the lender and ₹20 for the platform. All ₹1,050 is accounted for.',
    ],
  ];
  return (
    <section className="lab">
      <p className="cap">Worked example · Illustrative data</p>
      <noscript>
        {slug === 'lending-revenue' && stages.map(([label, description]) => (
          <p key={label}><strong>{label}</strong> {description}</p>
        ))}
      </noscript>
      {slug === 'co-lending' ? (
        <>
          <h3>Split a principal payment</h3>
          <noscript>A ₹5,000 payment split between the bank and its partner.</noscript>
          <label>
            Bank share · {split}%
            <input
              type="range"
              min="10"
              max="90"
              step="5"
              value={split}
              onChange={(e) => setSplit(+e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={part}
              onChange={(e) => setPart(e.target.checked)}
            />{' '}
            Add a ₹10,000 part-prepayment
          </label>
          <div className="splitbar">
            <i style={{ width: split + '%' }} />
          </div>
          <div className="values" aria-live="polite">
            <span>
              Borrower<b>₹{money(amount)}</b>
            </span>
            <span>
              Bank · {split}%<b>₹{money((amount * split) / 100)}</b>
            </span>
            <span>
              Partner · {100 - split}%
              <b>₹{money((amount * (100 - split)) / 100)}</b>
            </span>
          </div>
          <small>
            Principal only. Each lender separately calculates interest and fees
            using its contract.
          </small>
        </>
      ) : slug === 'lending-revenue' ? (
        <>
          <h3>Follow a ₹1,050 repayment</h3>
          <div className="filters">
            {['Receipt', 'Rules', 'Invoice'].map((x, i) => (
              <button
                key={x}
                aria-pressed={i === bill}
                onClick={() => setBill(i)}
              >
                {i + 1} · {x}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <strong>{stages[bill][0]}</strong>
            <p>{stages[bill][1]}</p>
          </div>
        </>
      ) : slug === 'checkout-credit' ? (
        <>
          <h3>Which parcels arrived?</h3>
          <noscript>The AED 800 parcel arrived. The customer refused the AED 200 parcel.</noscript>
          <p>Choose which parcels arrived. A refused shipment creates no debt.</p>
          <div className="filters">
            {parcels.map((p, i) => (
              <button
                key={p}
                aria-pressed={delivered[i]}
                onClick={() =>
                  setDelivered(delivered.map((v, j) => (j === i ? !v : v)))
                }
              >
                AED {p} · {delivered[i] ? 'Delivered' : 'Refused'}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <strong>Amount owed · AED {money(total)}</strong>
            <p>
              {delivered.filter(Boolean).length} of 2 deliveries confirmed.{' '}
              {total === 0
                ? 'No loan opens.'
                : total === 1000
                  ? 'Two deliveries create two separate loans.'
                  : 'The refused parcel creates no debt.'}
            </p>
          </div>
        </>
      ) : (
        <>
          <h3>One release, phased adoption</h3>
          <p>
            50+ client branches → one production release in June → four
            customers using it by October 2026.
          </p>
        </>
      )}
    </section>
  );
}

const markets: [string, number, number, string, string][] = [
  [
    'Saudi Arabia',
    43,
    24,
    'Aramex SMART · June 2020',
    'We launched 14-day Pay Later with two merchants. A courier’s delivery scan opened the loan.',
  ],
  [
    'UAE',
    54.5,
    24,
    'Aramex SMART · November 2020',
    'We added AED and USD support, integrated Telr and piloted a partial upfront payment.',
  ],
  [
    'Egypt',
    29,
    26,
    'M2P · Embedded credit',
    'The team delivered a second phase of a credit platform upgrade in June 2025.',
  ],
  [
    'Iraq',
    44,
    33,
    'M2P · Core lending',
    'The team launched core lending in March 2026, then added flat-rate products in August.',
  ],
  [
    'India',
    78,
    21,
    'M2P · Secured lending',
    'A credit line against mutual funds moved from a limited group of customers into production.',
  ],
  [
    'Sri Lanka',
    80.7,
    7,
    'M2P · Digital servicing',
    'The team moved electronic signatures into production in September 2026.',
  ],
  [
    'Mauritius',
    57.5,
    -20,
    'M2P · Embedded credit',
    'A mobile lending launch expanded into merchant onboarding and buy now, pay later.',
  ],
  [
    'Philippines',
    122,
    12,
    'M2P · Consumer lending',
    'The team launched point-of-sale finance onboarding and later added automatic repayments.',
  ],
];
markets.sort(([a], [b]) => a.localeCompare(b, 'en'));
export function Markets() {
  const [active, select] = useState(-1);
  const m = markets[active];
  return (
    <section className="bound blockspace" id="markets">
      <p className="cap">Markets</p>
      <h2>Eight markets, two product teams</h2>
      <div className="duo maprow">
        <div
          className="chart"
          role="img"
          aria-label={
            m
              ? 'Selected market: ' + m[0]
              : 'Eight markets across M2P and Aramex SMART'
          }
        >
          {markets.map(([country, x, y], i) => (
            <i
              key={country}
              className={i === active ? 'selected' : ''}
              style={{
                left: ((x - 16) / 116) * 100 + '%',
                top: ((45 - y) / 71) * 100 + '%',
              }}
            />
          ))}
        </div>
        <div>
          <p>
            At M2P, I share product leadership for a lending suite deployed in
            six countries. At Finvolv, I led Aramex SMART in Saudi Arabia and
            the UAE.
          </p>
          <noscript>
            {markets.map(([country, , , product, detail]) => (
              <p key={country}><strong>{country} · {product}</strong> {detail}</p>
            ))}
          </noscript>
          <div className="filters">
            {markets.map(([country], i) => (
              <button
                key={country}
                onClick={() => select(i)}
                aria-pressed={i === active}
              >
                {country}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {m ? (
              <>
                <strong>
                  {m[0]} · {m[3]}
                </strong>
                <p>{m[4]}</p>
              </>
            ) : (
              <p>Select a country to see what we shipped there.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Stable problem IDs, one per category, complement the selected cases above.
const highlights = [3, 5, 9, 11];
const libraryFilters = ['Highlights', 'Build', 'Platform', 'Scale', 'Lead', 'All'];

export function Library() {
  const [tag, set] = useState('All');
  useEffect(() => { if (!location.hash.startsWith('#problem-')) set('Highlights'); }, []);
  const [target, setTarget] = useState<number | null>(null);
  useEffect(() => {
    const show = () => {
      const match = location.hash.match(/^#problem-(\d+)$/);
      if (!match) return;
      const index = Number(match[1]);
      if (!problems[index]) return;
      set(problems[index][0]);
      setTarget(index);
    };
    show();
    window.addEventListener('hashchange', show);
    return () => window.removeEventListener('hashchange', show);
  }, []);
  useEffect(() => {
    if (target === null) return;
    const el = document.getElementById('problem-' + target);
    if (el instanceof HTMLDetailsElement) {
      const parent = el.parentElement?.closest('details');
      if (parent) parent.open = true;
      el.open = true;
      el.scrollIntoView({ block: 'center' });
    }
    setTarget(null);
  }, [target]);
  function matches(filter: string, kind: string, i: number) {
    return filter === 'Highlights' ? highlights.includes(i) : filter === 'All' || filter === kind;
  }
  return (
    <section className="bound blockspace bio" id="library">
      <p className="cap">Product library</p>
      <h2>Find a product decision</h2>
      <div className="filters">
        {libraryFilters.map((x) => (
          <button key={x} onClick={() => set(x)} aria-pressed={tag === x}>
            {x} · {problems.filter((p, i) => matches(x, p[0], i)).length}
          </button>
        ))}
      </div>
      {problems.map(([kind, org, q, a, outcome, url], i) =>
        (
          <details hidden={!matches(tag, kind, i)} name="product-library" key={q} id={'problem-' + i}>
            <summary>
              <span className="cap">
                {org} / {kind}
              </span>
              {q}
            </summary>
            <div className="answer">
              <p>{a}</p>
              <p>
                <strong>{outcome}</strong>{' '}
                {url && <a href={url}>Read more →</a>}
              </p>
            </div>
          </details>
        ),
      )}
    </section>
  );
}

const cycle = [
  ['Origination', 'What can a shopper borrow before the first purchase?', 7],
  ['Disbursal', 'Which lending partner funds this loan?', 10],
  ['Servicing', 'How is a credit line backed by changing collateral?', 8],
  ['Repayment', 'What does each lender receive?', 0],
  ['Collections', 'Which accounts can operations restrict in bulk?', 5],
  ['Closure', 'Where does an excess payment go?', 6],
] as const;
export function Lifecycle() {
  const [i, pick] = useState(2);
  return (
    <div className="cycle">
      <p className="cap">Follow the loan lifecycle</p>
      <noscript>{cycle.map(([name, question, id]) => (
        <a key={name} href={'#problem-' + id}>{name} · {question}</a>
      ))}</noscript>
      <div className="filters">
        {cycle.map(([name], j) => (
          <button key={name} aria-pressed={i === j} onClick={() => pick(j)}>
            {name}
          </button>
        ))}
      </div>
      <a aria-live="polite" href={'#problem-' + cycle[i][2]}>
        {cycle[i][1]} →
      </a>
    </div>
  );
}
