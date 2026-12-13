'use client';

const prompts = [
  'How did M2P consolidate 50+ codebases?',
  'How did Paytm shorten the billing cycle?',
  'What did Joydeep launch in Saudi Arabia and the UAE?',
];

export function HomeAsk() {
  return (
    <div className="ask">
      <p>Ask my portfolio</p>
      <div>
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('portfolio-chat:ask', { detail: prompt }))}
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
