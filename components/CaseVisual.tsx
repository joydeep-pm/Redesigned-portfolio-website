import styles from './CaseVisual.module.css';
import { Motif } from './Motif';

/* Figures match the interactive examples on each case page. */
function Split() {
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Example: a ₹15,000 principal payment splits into ₹12,000 for the bank and ₹3,000 for the lending partner">
      <text x="40" y="60">Borrower</text>
      <text x="520" y="60" className={styles.num} textAnchor="end">₹15,000</text>
      <rect x="40" y="76" width="480" height="48" fill="#152c2b" />
      <path d="M40 124H424V212H40Z" fill="#095c54" opacity=".2" />
      <path d="M424 124H520V212H424Z" fill="#eeb542" opacity=".32" />
      <rect x="40" y="212" width="382" height="48" fill="#095c54" />
      <rect x="426" y="212" width="94" height="48" fill="#eeb542" />
      <text x="40" y="292">Bank · 80%</text>
      <text x="40" y="322" className={styles.num}>₹12,000</text>
      <text x="520" y="292" textAnchor="end">Partner · 20%</text>
      <text x="520" y="322" className={styles.num} textAnchor="end">₹3,000</text>
    </svg>
  );
}

function Invoice() {
  /* 1,050 rupees drawn at 0.2px per rupee */
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Example: a ₹1,050 repayment becomes ₹900 principal, ₹130 lender revenue and ₹20 platform revenue">
      <path d="M144 70C260 70 260 40 370 40V220C260 220 260 250 144 250Z" fill="#095c54" opacity=".2" />
      <path d="M144 250C260 250 260 248 370 248V274C260 274 260 276 144 276Z" fill="#eeb542" opacity=".55" />
      <path d="M144 276C260 276 260 312 370 312V316C260 316 260 280 144 280Z" fill="#cb5827" opacity=".5" />
      <rect x="122" y="70" width="22" height="210" fill="#152c2b" />
      <rect x="370" y="40" width="22" height="180" fill="#095c54" />
      <rect x="370" y="248" width="22" height="26" fill="#eeb542" />
      <rect x="370" y="312" width="22" height="4" fill="#cb5827" />
      <text x="110" y="168" textAnchor="end">Receipt</text>
      <text x="110" y="197" className={styles.num} textAnchor="end">₹1,050</text>
      <text x="408" y="124">Principal</text>
      <text x="408" y="153" className={styles.num}>₹900</text>
      <text x="408" y="250">Lender</text>
      <text x="408" y="278" className={styles.num}>₹130</text>
      <text x="408" y="310">Platform</text>
      <text x="408" y="338" className={styles.num}>₹20</text>
    </svg>
  );
}

/* Spending against reward thresholds. No amounts: this shows the idea, not data. */
function Milestones() {
  const cards = [
    { y: 84, spent: 392, marks: [150, 290, 430] },
    { y: 180, spent: 214, marks: [200, 430] },
    { y: 276, spent: 96, marks: [130, 260, 345, 430] },
  ];
  return (
    <svg viewBox="0 0 560 360" aria-hidden="true">
      {cards.map(({ y, spent, marks }) => (
        <g key={y}>
          <rect x="65" y={y - 9} width="430" height="18" fill="#152c2b" opacity=".16" />
          <rect x="65" y={y - 9} width={spent} height="18" fill="#152c2b" />
          {marks.map((m) => (
            <circle
              key={m}
              cx={65 + m}
              cy={y}
              r="17"
              fill={m <= spent ? '#ffd36b' : '#e9a13b'}
              stroke="#152c2b"
              strokeWidth="4"
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function CaseVisual({ i }: { i: number }) {
  return (
    <div className={`${styles.field} ${styles['f' + i]}`}>
      {i === 0 ? (
        <Split />
      ) : i === 1 ? (
        <Invoice />
      ) : i === 3 ? (
        <Motif i={0} />
      ) : (
        <img
          src="/images/aramex/portal-due.webp"
          width={1600}
          height={988}
          loading="lazy"
          alt="The Aramex SMART customer portal, listing payments due for each delivered shipment"
        />
      )}
    </div>
  );
}

const screens = ['home-ios.png', 'insights-ios.webp'];
export function BuildVisual({ slug, fallback }: { slug: string; fallback?: string }) {
  if (slug === 'voice-journal')
    return (
      <div className={`${styles.field} ${styles.phones}`}>
        {screens.map((src) => (
          <img key={src} src={'/images/projects/voice-journal/' + src} alt="" loading="lazy" />
        ))}
      </div>
    );
  if (slug === 'milestone-perk-tracker')
    return (
      <div className={`${styles.field} ${styles.marks}`}>
        <Milestones />
      </div>
    );
  return fallback ? <img src={fallback} alt="" loading="lazy" /> : null;
}
