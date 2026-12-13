export const stories = [
  {
    slug: 'unified-release', company: 'M2P Fintech', period: '2024 – present', theme: 'Platform strategy',
    title: 'One release for 50+ client codebases',
    brief: 'How we brought separate lending products onto a shared release while moving customers in stages.',
    metric: '44', label: 'Team go-lives across six countries', scope: 'Nov 2024 – Dec 2026',
    role: 'I lead product for the Core Lending Suite. My work spans the roadmap, product team capacity and delivery commitments. Engineering led the code consolidation.',
    question: 'When is a shared platform actually live?',
    context: 'Each customer branch gave a lender room to change its workflows. It also meant the next change could have a different starting point for every lender. A common release would simplify the product roadmap, but customers still needed to validate their own lending rules.',
    choice: 'We separated two milestones. Engineering could put a unified release into production while product teams worked through customer readiness. Treating the two as a single launch would have hidden the work still needed for each migration.',
    steps: [['50+ codebases', 'Separate client branches'], ['One release', 'First production release, 30 June 2026'], ['Four customers', 'Using the release by October 2026']],
    outcome: 'Four customers were running the shared release by October. The wider lending organisation, under shared product leadership, recorded 44 go-lives for 20 clients and partners from 8 November 2024 to 12 December 2026. That count includes launches, upgrades and migrations across the suite.',
    lesson: 'I would put adoption beside release status in every product review. The most useful question after shipping is which customers can actually take the next upgrade.',
    detail: 'India, Mauritius, the Philippines, Egypt, Iraq and Sri Lanka. The shared release spans markets and is counted once.'
  },
  {
    slug: 'lending-revenue', company: 'Paytm', period: '2022 – 2024', theme: 'Operations at scale',
    title: 'Cutting the billing cycle by 65%',
    brief: 'How a configurable revenue engine changed the way we calculated lending partner fees.',
    metric: '10.1M', label: 'Concurrent active loans at peak', scope: 'Paytm lending',
    role: 'I led the loan management product team, including three product managers. I owned the roadmap for servicing, partner integrations and revenue calculations.',
    question: 'What belongs in a billing rule?',
    context: 'As the lending business expanded, partner terms became an operational problem. A new fee or calculation could mean another manual step at billing time. A correct loan record alone could not tell finance how much each partner owed.',
    choice: 'We moved the calculation logic into a revenue product. The core decision was to separate what varied by agreement from the calculation process that ran every cycle. That let us configure terms and use the same process to turn loan activity into a bill.',
    steps: [['Partner terms', 'Configure the calculation rules'], ['Loan activity', 'Apply the rules to eligible events'], ['Billing', 'Reconcile calculated amounts']],
    outcome: 'Billing cycle time fell 65%. For scale, the broader lending platform handled 10.1 million concurrent active loans at peak and disbursals grew fourfold year over year. Those figures describe the business the team served.',
    lesson: 'When I review an automation proposal, I ask which inputs change most often and who should own them. That question helps separate product configuration from engineering work.',
    detail: 'Loan count measures active contracts. A borrower can have more than one loan. The billing result measures elapsed cycle time.'
  },
  {
    slug: 'checkout-credit', company: 'Finvolv × Aramex', period: '2019 – 2022', theme: 'Zero to one',
    title: 'Offering credit at checkout',
    brief: 'How we used alternative signals to make real-time credit decisions in cash-on-delivery markets.',
    metric: '500K+', label: 'Aramex SMART users', scope: 'Embedded credit',
    role: 'At Finvolv I led product work on the customer journey, underwriting and merchant integrations for Aramex SMART, a buy now, pay later product.',
    question: 'How do you assess credit before the shopper leaves?',
    context: 'Cash on delivery was familiar. Asking a shopper to leave checkout for a lengthy credit application risked losing the order. Traditional credit histories were also limited for some shoppers.',
    choice: 'We embedded the decision in the order journey. A real-time engine combined more than 20 alternative inputs. We could reuse the decision and origination flow while adapting customer screens and merchant integrations to each market.',
    steps: [['Checkout', 'Customer selects deferred payment'], ['Decision', 'Evaluate 20+ alternative inputs'], ['Origination', 'Create the loan for an approved order']],
    outcome: 'Aramex SMART reached more than 500,000 users and onboarded over 35 merchants. The team recorded a 45% lift in approval rates. The work spanned Saudi Arabia, the UAE and Nigeria.',
    lesson: 'Approval rate is only one side of the decision. I would review repayment performance for each group of newly approved customers before expanding eligibility.',
    detail: 'The approval figure is a relative lift. It does not establish how credit losses changed.'
  }
];

export const leadership = [
  ['Who owns the next decision?', 'I mapped each product and client to an owner and set team responsibilities. That gives a PM a clear starting point when a partner request competes with the roadmap.'],
  ['What can the team commit to?', 'I use annual planning and quarterly reviews to compare client commitments with product capacity. For a new contract, I look at the scope of work alongside the roadmap before committing delivery time.'],
  ['How do PMs grow?', 'I drafted different goals for associate, product and senior product managers. I use lending workshops to connect their feature decisions to the rest of the loan lifecycle.']
];
