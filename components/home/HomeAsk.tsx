'use client';

const prompts = [
  'How did M2P consolidate 50+ codebases?',
  'How did Paytm shorten the billing cycle?',
  'Where is Joydeep open to product leadership roles?',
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
