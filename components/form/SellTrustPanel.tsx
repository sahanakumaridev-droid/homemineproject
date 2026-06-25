import React from 'react';
import { GoogleG } from '@/components/ui/GoogleG';
import { BBBBadge } from '@/components/ui/BBBBadge';

const CHECKLIST = [
  'Just 1.5% Listing Fee — Not the Usual 3%',
  'Matched With a Top-Rated Local Agent',
  'Free, No-Obligation Home Value Estimate',
  'Sell Up to 2x Faster Than the Market Average',
  'Save an Average of $7,000+ at Closing',
  'No Pressure — Free to Start, Cancel Anytime',
];

const CheckIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export const SellTrustPanel: React.FC = () => (
  <div className="rounded-2xl border border-gray-100 bg-white shadow-sm p-6 sm:p-7">
    <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-snug">
      Your Trusted Partner for Home Sellers
    </h2>

    <ul className="mt-5 divide-y divide-gray-100">
      {CHECKLIST.map((item) => (
        <li key={item} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
          <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gray-900 text-white flex items-center justify-center">
            <CheckIcon />
          </span>
          <span className="text-sm font-medium text-gray-700">{item}</span>
        </li>
      ))}
    </ul>

    <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center gap-4">
      <span className="inline-flex items-center gap-2">
        <GoogleG className="w-7 h-7" />
        <span className="leading-tight">
          <span className="block text-yellow-400 text-sm tracking-tight">★★★★★</span>
          <span className="block text-xs text-gray-500">4.7 · 1,000+ reviews</span>
        </span>
      </span>
      <BBBBadge className="h-10" />
    </div>
  </div>
);

export default SellTrustPanel;
