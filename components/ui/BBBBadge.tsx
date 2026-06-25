import React from 'react';

/**
 * Stylized BBB Accredited Business badge. This is a visual stand-in, not the
 * official BBB seal image — swap in the real seal/embed from your BBB
 * business profile when available.
 */
export const BBBBadge: React.FC<{ className?: string }> = ({ className = 'h-10' }) => (
  <div className={`inline-flex items-stretch rounded-md overflow-hidden ring-1 ring-black/10 ${className}`}>
    <div className="bg-white flex items-center justify-center px-2">
      <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#0a1f44]" fill="currentColor">
        <path d="M12 2c1.5 2 2.5 3.8 2.5 5.5A2.5 2.5 0 0112 10a2.5 2.5 0 01-2.5-2.5C9.5 5.8 10.5 4 12 2z" />
        <path d="M7 12h10v2a5 5 0 01-5 5 5 5 0 01-5-5v-2z" />
        <rect x="10" y="19" width="4" height="2" />
      </svg>
    </div>
    <div className="bg-[#0a1f44] text-white flex flex-col items-start justify-center px-2.5 leading-none">
      <span className="font-extrabold text-sm tracking-tight">BBB</span>
      <span className="text-[11px] font-semibold tracking-wide whitespace-nowrap">ACCREDITED BUSINESS</span>
    </div>
  </div>
);

export default BBBBadge;
