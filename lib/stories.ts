export const stories = [
  {
    slug: 'co-lending',
    company: 'M2P Fintech',
    period: '2024 – present',
    theme: 'Platform architecture',
    title: 'One loan. Two lenders. Three repayment schedules.',
    brief:
      'A borrower sees one monthly instalment. A bank and a lending partner each need their share calculated under different terms. What happens when the borrower pays early?',
    metric: '90%',
    label: 'less reconciliation effort',
    role: 'I led product design and rollout for the co-lending module in M2P’s Core Lending Suite. Five enterprise accounts used it to handle more than $50 million in co-lending volume.',
    question: 'Whose version of the loan is right?',
    context:
      'The bank and the non-bank lender can have different rates, funding shares and ways of counting interest days. The borrower still needs one amount due. Splitting the final instalment by a fixed percentage would lose the differences in the underlying contracts.',
    choice:
      'We kept one blended schedule for the borrower and two contractual schedules for the lenders. When money hits escrow, the system allocates principal, interest and charges to each ledger. For a part payment or early closure, it recalculates all three schedules together.',
    steps: [
      ['Borrower', 'One amount due at the blended rate.'],
      ['Bank', 'Interest follows the bank’s terms.'],
      ['Lending partner', 'Its share uses its own contract and accrual rules.'],
    ],
    outcome:
      'The team cut reconciliation effort by 90%. Payout generation went from three days to three hours. A rate change could now flow through to the borrower’s schedule without a manual rebuild.',
    detail:
      'Payout generation measures the time to prepare the payout. Settlement timing depends on the payment rails. The volume is across five enterprise accounts.',
    lesson:
      'I use early closure as a design test. If we cannot explain what each party is owed when a borrower closes a loan mid-cycle, the repayment model is incomplete.',
  },
  {
    slug: 'lending-revenue',
    company: 'Paytm',
    period: '2022 – 2024',
    theme: 'Revenue infrastructure',
    title: 'When spreadsheets meet 10 million loans.',
    brief:
      'Finance spent days rebuilding lender invoices every month. We moved the calculations into the loan system so every repayment could explain its own contribution to the bill.',
    metric: '65%',
    label: 'shorter billing cycle',
    role: 'I led the loan management product team at Paytm, with three PMs covering core servicing, subscriptions and operations. I designed the revenue product with finance and engineering.',
    question: 'Why was a correct repayment so hard to invoice?',
    context:
      'A payment might include principal, interest and a late fee. Who earned each part depended on the lender, the product and whether a fee had been waived. Finance reconstructed those decisions across spreadsheets every month, then had to trace disputed totals back to individual loans.',
    choice:
      'We separated the commercial agreement from the calculation. Product and lender settings defined accrual methods, fee schedules and waiver limits. Each repayment carried its lender and revenue category into the invoice. Missing events and mismatched amounts went to a review queue.',
    steps: [
      ['Configure', 'Set the rules once per lender and product.'],
      ['Attribute', 'Classify the amounts in each repayment.'],
      [
        'Reconcile',
        'Generate the invoice with loan-level detail and flag exceptions.',
      ],
    ],
    outcome:
      'Billing cycle time fell 65%. The team could review discrepancies directly against loan activity. At its peak, the wider platform serviced 10.1 million concurrent active loans.',
    detail:
      'The cycle measures partner billing time. The 10.1 million figure counts active loan contracts at peak, and a borrower could hold more than one contract.',
    lesson:
      'When a monthly report takes days to produce, I look for information we had at the time of the transaction and discarded along the way.',
  },
  {
    slug: 'checkout-credit',
    company: 'Finvolv × Aramex',
    period: '2019 – 2022',
    theme: 'Zero to one · UAE & Saudi Arabia',
    title: 'Why we created the loan at the doorstep.',
    brief:
      'An order worth AED 1,000 arrives in two parcels. One never reaches the customer. How much should they owe, and when?',
    metric: '6 months',
    label: 'from concept to launch',
    role: 'I was the sole product owner for Aramex SMART at Finvolv. We launched in Saudi Arabia in June 2020 and brought the product to the UAE in November.',
    question: 'What if the customer refuses the parcel?',
    context:
      'People who paid on delivery expected to decide at the door. Creating debt when an order was placed would force us to unwind a loan if delivery failed. A single order could also arrive in several shipments, days apart.',
    choice:
      'We checked eligibility at checkout using more than 20 signals from delivery history. We waited for the courier’s proof of delivery to create a loan for that shipment. The customer could choose credit early and owe money only for what arrived.',
    steps: [
      ['Checkout', 'Assess the customer and confirm a limit.'],
      ['Shipment', 'Keep each parcel separate while it travels.'],
      ['Delivery', 'Open a loan only for the delivered value.'],
    ],
    outcome:
      'We launched with two merchants during the pandemic and grew to more than 35. Aramex SMART reached 500,000+ users. The team reported a 45% lift in approvals.',
    detail:
      'The product supported Arabic and English. Saudi Arabia launched with 14-day Pay Later. The UAE added local payment integration and a Part Pay pilot. Approval lift is relative and does not measure credit loss.',
    lesson:
      'The event that matters to the customer may happen outside the app. For us, it was a courier scanning a parcel.',
  },
  {
    slug: 'unified-release',
    company: 'M2P Fintech',
    period: '2024 – present',
    theme: 'Platform strategy',
    title: 'One release for 50+ client codebases',
    brief:
      'How we brought separate lending products onto a shared release while moving customers in stages.',
    metric: '44',
    label: 'Team go-lives across six countries',
    scope: 'Nov 2024 – Dec 2026',
    role: 'I lead product for the Core Lending Suite. My work spans the roadmap, product team capacity and delivery commitments. Engineering led the code consolidation.',
    question: 'When is a shared platform actually live?',
    context:
      'Each customer branch gave a lender room to change its workflows. It also meant the next change could have a different starting point for every lender. A common release would simplify the product roadmap, but customers still needed to validate their own lending rules.',
    choice:
      'We separated two milestones. Engineering could put a unified release into production while product teams worked through customer readiness. Treating the two as a single launch would have hidden the work still needed for each migration.',
    steps: [
      ['50+ codebases', 'Separate client branches'],
      ['One release', 'First production release, 30 June 2026'],
      ['Four customers', 'Using the release by October 2026'],
    ],
    outcome:
      'Four customers were running the shared release by October. The wider lending organisation, under shared product leadership, recorded 44 go-lives for 20 clients and partners from 8 November 2024 to 12 December 2026. That count includes launches, upgrades and migrations across the suite.',
    lesson:
      'I would put adoption beside release status in every product review. The most useful question after shipping is which customers can actually take the next upgrade.',
    detail:
      'India, Mauritius, the Philippines, Egypt, Iraq and Sri Lanka. The shared release spans markets and is counted once.',
  },
];
export const leadership = [
  [
    'When does a client request belong on the platform?',
    'A lender might ask to block a vehicle clearance letter for a specific reason. My first question is which other lenders need to control when a letter is issued. The reusable part is the check. Each lender supplies its reasons. In Q2 FY27, our team turned 19 auto-finance requirements into product capabilities.',
  ],
  [
    'Who can commit the team to a delivery date?',
    'At M2P I mapped clients and products to named owners and set team responsibilities. I review proposed statements of work against the roadmap and available capacity. That makes the cost of a new commitment visible before we promise a date.',
  ],
  [
    'How do PMs grow beyond a feature?',
    'I drafted goals for associate, product and senior product managers and ran lending workshops. Take a fee waiver. A PM has to follow it through the borrower balance, lender invoice and accounting entry to know whether it actually worked.',
  ],
];
export const problems = [
  [
    'Platform',
    'M2P',
    'How do two lenders share a single repayment?',
    'Keep a blended borrower schedule and separate contractual schedules. Allocate each receipt to the lenders’ ledgers and reconcile all three.',
    'Payout preparation fell from 3 days to 3 hours.',
    '/work/co-lending',
  ],
  [
    'Scale',
    'Paytm',
    'Why did month-end billing take days?',
    'Tag each repayment with its lender and revenue category. Calculate fees from the agreement and send mismatches to finance.',
    '65% shorter billing cycle.',
    '/work/lending-revenue',
  ],
  [
    'Build',
    'Aramex',
    'When does an order become a loan?',
    'Separate the credit decision at checkout from the loan created on proof of delivery for each shipment.',
    'Live in Saudi Arabia in six months, followed by the UAE.',
    '/work/checkout-credit',
  ],
  [
    'Platform',
    'M2P',
    'How do you upgrade 50+ client codebases?',
    'Bring the code together in a single release and track migration for each customer separately. Engineering led consolidation while the product team coordinated readiness.',
    'Four customers on the common release by October 2026.',
    '/work/unified-release',
  ],
  [
    'Scale',
    'M2P',
    'What happens when interest accrual takes 150 minutes?',
    'A slow batch calculation delays downstream processing. Working with engineering, we restored one lender’s accrual run and tracked it separately from the portfolio average.',
    '15–20 minutes per run after recovery.',
  ],
  [
    'Scale',
    'M2P',
    'How do you freeze 5,000 accounts safely?',
    'Operations previously handled each account individually. We added bulk freeze and unfreeze with separate submission and approval, preserving an audit trail.',
    'One audited file replaced over 160 person-hours of work.',
  ],
  [
    'Scale',
    'Paytm',
    'What if a borrower pays too much?',
    'Detect the amount above the outstanding balance and reverse the excess automatically. Handle merchant refunds and failed transaction credits in their own flows.',
    '20,000+ reversals and 30,000+ refunds automated each month.',
  ],
  [
    'Build',
    'Aramex',
    'Can delivery history help assess credit?',
    'With limited traditional credit history, the risk team and I used more than 20 alternative signals, including past delivery behaviour, to assess eligibility at checkout.',
    '45% relative increase in approvals.',
    '/work/aramex-smart',
  ],
  [
    'Platform',
    'M2P',
    'What if collateral loses value overnight?',
    'For loans against securities, connect digital pledging to daily valuations, loan-to-value checks and a process for handling shortfalls.',
    'Supported a portfolio of more than $200M.',
  ],
  [
    'Build',
    'Paytm',
    'Can a customer pay for a subscription with credit?',
    'A recurring purchase needs a new loan event every cycle. We connected subscription billing, refunds and accounting across seven internal systems.',
    '₹15 crore in monthly subscription transactions.',
  ],
  [
    'Platform',
    'Paytm',
    'How do you add lending capacity without rebuilding checkout?',
    'Standardise lender integrations and reconcile settlement daily. The platform can route loans to different partners while keeping the consumer journey consistent.',
    'Five lending partners and ₹1,500 crore in monthly disbursal capacity.',
  ],
  [
    'Lead',
    'M2P',
    'Which client requirements should become shared features?',
    leadership[0][1],
    '19 auto-finance capabilities in Q2 FY27.',
  ],
  [
    'Lead',
    'Finvolv',
    'What happens when the launch plan depends on in-person events?',
    'When lockdowns disrupted the launch, I narrowed the initial scope to essential-goods retailers and moved onboarding online. We used the merchant portal for self-service setup.',
    'Launched on schedule in June 2020 with two merchants.',
    '/work/aramex-smart',
  ],
  [
    'Scale',
    'M2P',
    'How do you protect existing repayment flows during a release?',
    'The team automated regression tests across the buy now, pay later suite. This gave us a repeatable way to check changes across a growing set of products.',
    '90% test automation across 5,500+ cases.',
  ],
];
