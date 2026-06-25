'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { LocationSearch } from '@/components/ui/LocationSearch';
import { usePropertyStore } from '@/lib/store/propertyStore';
import type { LocationResult } from '@/lib/places';

const STATS = [
  { value: '2,000+', label: 'Homeowners helped' },
  { value: '$12M+', label: 'Saved in commissions' },
  { value: '4.9★', label: 'Average seller rating' },
];

export const FreeHomeValue: React.FC = () => {
  const router = useRouter();
  const setLocation = usePropertyStore((s) => s.setLocation);

  const handleSelect = (result: LocationResult) => {
    setLocation(result);
    router.push('/get-started');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white pt-16 md:pt-24 pb-14 md:pb-20">
      {/* soft ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 left-[12%] w-[420px] h-72 bg-primary-200/40 rounded-full blur-[120px]" />
        <div className="absolute top-10 right-[10%] w-[420px] h-72 bg-accent-200/30 rounded-full blur-[120px]" />
      </div>

      <div className="container-custom relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* eyebrow */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm ring-1 ring-primary-100">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[11px] font-bold tracking-[0.16em] text-primary-600 uppercase">
              Free Instant Estimate
            </span>
          </span>

          {/* headline */}
          <h1 className="mt-5 font-display font-extrabold text-gray-900 leading-[1.07] tracking-tight text-[clamp(32px,5vw,58px)]">
            What&apos;s my home worth?
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-500">
            Enter your address to get a free home value estimate from{' '}
            <span className="font-bold">
              <span className="text-primary-500">Home</span>
              <span className="text-accent-500">Mine</span>
            </span>{' '}
            — instantly.
          </p>

          {/* address search */}
          <div className="mt-8 mx-auto max-w-2xl">
            <div className="flex flex-col sm:flex-row items-stretch gap-2 bg-white rounded-2xl sm:rounded-full shadow-[0_20px_50px_-20px_rgba(15,31,75,0.35)] ring-1 ring-black/5 p-2">
              <div className="flex-1 min-w-0">
                <LocationSearch
                  variant="hero"
                  placeholder="Enter your home address"
                  onSelect={handleSelect}
                  enableGeolocation
                />
              </div>
              <button
                onClick={() => router.push('/get-started')}
                className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-white bg-accent-500 hover:bg-accent-600 transition-colors"
              >
                Get my estimate
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
            <p className="mt-3 text-sm text-gray-400">100% free · No obligation · Takes about 60 seconds</p>
          </div>

          {/* trust stats */}
          <div className="mt-12 grid grid-cols-3 max-w-2xl mx-auto divide-x divide-gray-200">
            {STATS.map((s) => (
              <div key={s.label} className="px-3">
                <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 tabular-nums leading-none">
                  {s.value}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeHomeValue;
