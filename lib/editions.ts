import { getAllProjects, getAllCaseStudies } from './content';

const projects: Record<string, [string, string, string]> = {
  'voice-journal': [
    'Voice Journal',
    'Mobile · AI',
    'I wanted to save a thought even when the network dropped. The recording stays on the phone while transcription and summaries wait their turn.',
  ],
  'milestone-perk-tracker': [
    'Milestone & Perk Tracker',
    'Consumer fintech',
    'Which card gets me closer to a reward? I built an Android app that tracks spending thresholds on the device and a site to explain how it works.',
  ],
  'pm-intelligence-engine': [
    'PM Intelligence Engine',
    'Discovery · AI',
    'A ten-question quiz connects a product manager’s working style to lessons from 295 podcast episodes.',
  ],
  'custom-mcp-lenny': [
    'A podcast search tool for PMs',
    'Developer tools',
    'I turned a library of podcast transcripts into a searchable source that product teams can query from an AI assistant.',
  ],
  'bookmarks-architect': [
    'X Bookmarks Architect',
    'Automation',
    'I had more than 2,000 saved posts and no practical way to find an old idea. This project brings those bookmarks into a searchable Notion workspace.',
  ],
  'nano-platformer': [
    'Nano Platformer',
    'Game design',
    'A 12-stage platform game let me experiment with movement, difficulty and what makes a player want to try again.',
  ],
};

const concepts: Record<string, [string, string, string]> = {
  'smallcase-conversion': [
    'What stops a first investment?',
    'A new investor has to choose a portfolio, complete verification and decide how much to commit. Where does confidence drop?',
    'Test a smaller set of choices before adding an incentive. Measure completed first investments and how many customers return.',
  ],
  'acme-neobank': [
    'Banking for a multichannel retailer',
    'An online brand can sell out of stock and still be short of cash. Marketplace payouts, vendor bills and inventory purchases run on different clocks.',
    'Start by matching orders to deposits. A founder needs to understand missing cash before deciding whether to borrow.',
  ],
  'cred-collections': [
    'One collections system for three products',
    'A missed card payment, a late instalment and a disputed pay-later purchase need different responses. What can the platform share?',
    'Keep account status and repayment history together. Let product-specific rules decide how to handle a dispute or offer a payment plan.',
  ],
  'juspay-bnpl': [
    'Where can pay later grow?',
    'The exercise sets a six-month target of lifting monthly transaction growth from 5% to 30%. Which changes could move that number without weakening credit quality?',
    'Track conversion alongside repayment outcomes for each new group of borrowers. Expanding limits can hide a weak activation experience.',
  ],
};
export function builds() {
  const order = Object.keys(projects);
  return getAllProjects()
    .map((p) => {
      const [title, category, summary] = projects[p.slug] ?? [
        p.title,
        'Build',
        p.description,
      ];
      return { ...p, title, category, summary };
    })
    .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
}
export function studies() {
  return getAllCaseStudies()
    .map((c) => {
      const [title, summary, idea] = concepts[c.slug] ?? [
        c.title,
        c.problem,
        '',
      ];
      return { ...c, title, summary, idea };
    })
    .sort(
      (a, b) =>
        Object.keys(concepts).indexOf(a.slug) -
        Object.keys(concepts).indexOf(b.slug),
    );
}
