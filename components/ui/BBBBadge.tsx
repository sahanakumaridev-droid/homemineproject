import React from 'react';

/**
 * Stylized BBB Accredited Business badge. This is a visual stand-in, not the
 * official BBB seal image — swap in the real seal/embed from your BBB
 * business profile when available.
 */
export const BBBBadge: React.FC<{ className?: string }> = ({ className = 'h-10' }) => (
  <div className={`inline-flex items-stretch rounded-md overflow-hidden ring-1 ring-black/10 ${className}`}>
    <div className="bg-[#0a558c] text-white flex flex-col items-start justify-center px-3.5 leading-none">
      <span className="font-extrabold text-sm tracking-tight">BBB</span>
      <span className="text-[11px] font-semibold tracking-wide whitespace-nowrap">ACCREDITED BUSINESS</span>
    </div>
  </div>
);

export default BBBBadge;
