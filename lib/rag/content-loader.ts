import type { RagRawDocument, RagSourceType } from './types';

// Only reviewed public summaries belong in the chat index.
// Never import work records, full case text, or unlisted MDX here.
const directory: [RagSourceType, string, string, string][] = [
  [
    'profile',
    '/',
    'Joydeep Sarkar',
    'Joydeep Sarkar is a Senior Director leading product for M2P Fintech’s Core Lending Suite. His career spans engineering at Infosys, SME banking at SBI, IIM Bangalore, AdiFi, Finvolv, Paytm and M2P. Based in Bengaluru, he is interested in product and platform leadership roles in MENA, especially Saudi Arabia and the UAE.',
  ],
  [
    'profile',
    '/#leadership',
    'Product leadership',
    'At Paytm Joydeep led three product managers. At M2P his work includes the lending roadmap, team capacity, product goals and decisions on which client requirements to reuse across lenders.',
  ],
  [
    'work',
    '/work/co-lending',
    'M2P co-lending',
    'Joydeep led design and rollout of M2P’s co-lending module. A blended borrower schedule and separate bank and non-bank lender schedules keep repayment and reconciliation aligned. The case contains an interactive principal split.',
  ],
  [
    'work',
    '/work/unified-release',
    'M2P unified release',
    'The lending organisation moved more than 50 customer codebases into a shared release with engineering. Adoption was phased. The case distinguishes engineering consolidation from actual customer migrations.',
  ],
  [
    'work',
    '/work/lending-revenue',
    'Paytm partner billing',
    'Joydeep led lending systems at Paytm. His revenue product replaced manual billing with configurable calculation rules and automated invoicing. The billing cycle was 65% shorter. The wider platform serviced 10.1 million active loans at peak.',
  ],
  [
    'work',
    '/work/checkout-credit',
    'Aramex SMART in Saudi Arabia and the UAE',
    'At Finvolv, Joydeep led Aramex SMART in Saudi Arabia (KSA) and the United Arab Emirates (UAE). Eligibility was decided at checkout and proof of delivery created the loan. The case explains split shipments with an interactive example.',
  ],
  [
    'work',
    '/work/aramex-smart',
    'Finvolv Gulf launch',
    'Aramex SMART launched in Saudi Arabia in June 2020 and in the UAE in November 2020. The rollout page shows the original customer portal, Arabic and English experiences, and payment options.',
  ],
  [
    'project',
    '/projects/voice-journal',
    'Voice Journal',
    'Joydeep built a voice journaling app that saves audio immediately and runs AI transcription, summaries and tags in the background.',
  ],
  [
    'project',
    '/projects/milestone-perk-tracker',
    'Milestone and Perk Tracker',
    'A personal fintech app tracks spending milestones and card benefits on device.',
  ],
  [
    'project',
    '/projects',
    'Independent builds',
    'Other projects include an AI product management intelligence engine and a podcast MCP server.',
  ],
  [
    'case-study',
    '/case-studies',
    'Independent product teardowns',
    'Independent analyses include smallcase conversion, business banking, BNPL growth and collections. These are proposals and do not represent employment or shipped results.',
  ],
  [
    'thread',
    '/threads',
    'Writing',
    'Joydeep has written about home loan ownership and implementing co-lending directions.',
  ],
];
export function loadRagDocuments(): RagRawDocument[] {
  return directory.map(([sourceType, href, title, text]) => {
    const slug = href.split('/').pop()?.replace('#', '') || 'joydeep-sarkar';
    return {
      id: sourceType + ':' + slug,
      sourceType,
      slug,
      title,
      href,
      text,
      tags: [title],
    };
  });
}
