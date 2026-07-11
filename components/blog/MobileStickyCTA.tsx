import React from 'react';
import Link from 'next/link';

export const MobileStickyCTA: React.FC = () => {
  return (
    <div
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-t border-neutral-200 px-4 pt-3 shadow-[0_-8px_24px_rgba(16,35,60,0.1)]"
      style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
    >
      <Link
        href="/get-started"
        className="flex items-center justify-center w-full min-h-[52px] rounded-full bg-accent-500 hover:bg-accent-600 text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
      >
        Get Started
      </Link>
    </div>
  );
};

export default MobileStickyCTA;
