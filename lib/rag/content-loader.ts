import type { RagRawDocument, RagSourceType } from './types';

// Only reviewed public summaries belong in the chat index.
// Never import work records, full case text, or unlisted MDX here.
const directory: [RagSourceType, string, string, string][] = [
  [
    'profile',
    '/',
    'Joydeep Sarkar',
    'Joydeep Sarkar is a Senior Director leading product for M2P Fintech’s Core Lending Suite. His career spans engineering at Infosys, SME banking at SBI, IIM Bangalore, AdiFi, Finvolv, Paytm and M2P. Based in Bengaluru, he is interested in conversations about AI, financial infrastructure and building products at scale across India, Southeast Asia and MENA.',
  ],
  [
    'profile',
    '/#leadership',
    'Product leadership',
    'Joydeep became Senior Director in September 2026. He leads product managers who manage teams. Across Paytm and M2P he hired six people and three earned promotions on his teams. He reviews commercial terms, pricing inputs and implementation effort. He led work on the lending manual and introduced AI-assisted product workflows. At M2P his work includes the lending roadmap, team capacity, product goals and decisions on which client requirements to reuse across lenders.',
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
    'Engineering led consolidation of 50+ customer codebases. Product tracked adoption and lender readiness. Adoption was phased. The case distinguishes engineering consolidation from actual customer migrations.',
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
    'Joydeep was Senior Functional Consultant at Finvolv from November 2019 to November 2021 and Lead Product Manager from December 2021 to October 2022. As Senior Functional Consultant he led Aramex SMART in Saudi Arabia (KSA) and the United Arab Emirates (UAE). Eligibility was decided at checkout and proof of delivery created the loan. The case explains split shipments with an interactive example.',
  ],
  [
    'work',
    '/work/aramex-smart',
    'Finvolv Gulf launch',
    'Aramex SMART launched in Saudi Arabia in June 2020 and in the UAE in November 2020. The rollout page shows the original customer portal, Arabic and English experiences, and payment options.',
  ],
  [
    'project',
    '/projects/pulse',
    'Pulse',
    'Joydeep built Pulse, a private Android health app. It opens on the day, compares each reading with the person’s own usual, and compares each lab result only with the range printed on its own report. It keeps separate records for family members on the phone and does not diagnose.',
  ],
  [
    'project',
    '/projects/card-co-pilot',
    'Card Co-Pilot',
    'Card Co-Pilot is one personal fintech project. Its milestone and perk tracker records eligible spending on the card actually used. Joydeep used AI to develop and test the app. Explicit rules compare card rewards.',
  ],
  [
    'project',
    '/projects',
    'Independent builds',
    'Joydeep builds with an AI-driven development cycle (AI-DLC). AI agents explore, write, test and review, and he sets the problem and chooses between the options. He keeps traceable rules where a result involves money or health. Other projects include Atlas, an SMS app, an AI product management intelligence engine and a podcast MCP server.',
  ],
  [
    'project',
    '/projects/ridge-duel',
    'Ridge Duel',
    'Ridge Duel is a private turn-based tank game for Android and the browser, built with Claude in two days in December 2026. Joydeep set the brief and made the calls, and Claude wrote the code. One rule could not move: a shot lands where the game says it will. Simulated matches showed that adding five weapons made the game worse, which led to a draft of five weapons per match. The computer opponent uses rules and search, with no language model. No strangers have played it yet.',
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
