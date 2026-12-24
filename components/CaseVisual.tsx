import styles from './CaseVisual.module.css';

/* Figures match the interactive examples on each case page. */
function Split() {
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Example: a ₹15,000 principal payment splits into ₹12,000 for the bank and ₹3,000 for the lending partner">
      <text x="40" y="58">Borrower</text>
      <text x="520" y="58" className={styles.num} textAnchor="end">₹15,000</text>
      <rect x="40" y="74" width="480" height="56" fill="#152c2b" />
      <path d="M40 130H424V226H40Z" fill="#095c54" opacity=".2" />
      <path d="M424 130H520V226H424Z" fill="#eeb542" opacity=".32" />
      <rect x="40" y="226" width="382" height="56" fill="#095c54" />
      <rect x="426" y="226" width="94" height="56" fill="#eeb542" />
      <text x="40" y="312">Bank · 80%</text>
      <text x="40" y="340" className={styles.num}>₹12,000</text>
      <text x="520" y="312" textAnchor="end">Partner · 20%</text>
      <text x="520" y="340" className={styles.num} textAnchor="end">₹3,000</text>
    </svg>
  );
}

function Invoice() {
  /* 1,050 rupees drawn at 0.24px per rupee */
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Example: a ₹1,050 repayment becomes ₹900 principal, ₹130 lender revenue and ₹20 platform revenue">
      <path d="M124 54C250 54 250 34 340 34V250C250 250 250 270 124 270Z" fill="#095c54" opacity=".2" />
      <path d="M124 270C250 270 250 274 340 274V305.200C250 305.200 250 301.200 124 301.200Z" fill="#eeb542" opacity=".55" />
      <path d="M124 301.200C250 301.200 250 329 340 329V333.800C250 333.800 250 306 124 306Z" fill="#cb5827" opacity=".5" />
      <rect x="100" y="54" width="24" height="252" fill="#152c2b" />
      <rect x="340" y="34" width="24" height="216" fill="#095c54" />
      <rect x="340" y="274" width="24" height="31.200" fill="#eeb542" />
      <rect x="340" y="329" width="24" height="4.800" fill="#cb5827" />
      <text x="88" y="172" textAnchor="end">Receipt</text>
      <text x="88" y="198" className={styles.num} textAnchor="end">₹1,050</text>
      <text x="380" y="134">Principal</text>
      <text x="380" y="160" className={styles.num}>₹900</text>
      <text x="380" y="283">Lender</text>
      <text x="380" y="307" className={styles.num}>₹130</text>
      <text x="452" y="337">Platform</text>
      <text x="380" y="338" className={styles.num}>₹20</text>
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
