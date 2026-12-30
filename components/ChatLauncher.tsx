import { MessageCircle } from 'lucide-react';

interface Props {
  onOpen: () => void;
  shouldPulse?: boolean;
}

export function ChatLauncher({ onOpen, shouldPulse = false }: Props) {
  return (
    <div className="relative">
      {shouldPulse && <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-accent-primary/30 motion-safe:animate-ping" />}
      <button
        type="button"
        onClick={onOpen}
        className="relative h-12 w-12 sm:h-16 sm:w-16 rounded-full bg-accent-primary text-white border-2 sm:border-4 border-white hover:bg-blue-600 transition-colors duration-200 motion-safe:hover:scale-105 flex items-center justify-center"
        aria-label="Open portfolio concierge chat"
      >
        <MessageCircle size={24} strokeWidth={2.5} />
      </button>
    </div>
  );
}
