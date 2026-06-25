'use client';

import React, { useState } from 'react';

// Position a label on a ring: angle in degrees (0 = right, -90 = top), r = % radius.
const pos = (angleDeg: number, r: number) => {
  const a = (angleDeg * Math.PI) / 180;
  return {
    left: `${50 + r * Math.cos(a)}%`,
    top: `${50 + r * Math.sin(a)}%`,
    transform: 'translate(-50%, -50%)',
  } as React.CSSProperties;
};

// Inner ring — the biggest portals (shown on all screens).
const INNER = [
  { label: 'Zillow', a: -90 },
  { label: 'Realtor.com', a: -25 },
  { label: 'Trulia', a: 35 },
  { label: 'Redfin', a: 150 },
  { label: 'Homes.com', a: 210 },
];

// Outer ring — broader syndication network (hidden on small screens).
const OUTER = [
  { label: 'Compass', a: -90 },
  { label: 'Keller Williams', a: -45 },
  { label: 'Coldwell Banker', a: -10 },
  { label: 'Sotheby’s', a: 25 },
  { label: 'HotPads', a: 60 },
  { label: 'Century 21', a: 95 },
  { label: 'Movoto', a: 135 },
  { label: 'eXp Realty', a: 200 },
  { label: 'Apartments.com', a: 235 },
];

const FEATURES = [
  {
    title: '150M+ monthly impressions across top sites',
    body:
      'Your listing is syndicated to 100+ leading real-estate sites — Zillow, Realtor.com, Redfin, Trulia, Homes.com, Compass and more — putting your home in front of over 150 million monthly visitors.',
  },
  {
    title: 'No hidden fees — just 1.5%',
    body:
      'Sell with a top local agent for a 1.5% listing fee instead of the usual 3%. Transparent pricing, no surprises, and you keep more of your equity at closing.',
  },
  {
    title: 'Professional photos and video',
    body:
      'Every listing gets professional HDR photography and a video tour, so your home stands out and attracts serious buyers faster.',
  },
  {
    title: 'Unlimited changes and 24/7 support',
    body:
      'Update your price, photos, and details anytime. Our team is here around the clock to help you through every step of the sale.',
  },
];

const RingLabel: React.FC<{ label: string; style: React.CSSProperties; outer?: boolean }> = ({ label, style, outer }) => (
  <span
    style={style}
    className={`absolute whitespace-nowrap font-semibold text-gray-700 ${
      outer ? 'text-[clamp(10px,1vw,13px)]' : 'text-[clamp(12px,1.2vw,16px)]'
    }`}
  >
    {label}
  </span>
);

export const MaxExposure: React.FC = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <h2 className="font-display font-extrabold text-gray-900 leading-[1.05] text-[clamp(28px,3.5vw,44px)] mb-12">
          Your home, seen everywhere buyers look.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT — accordion */}
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {FEATURES.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={i}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-bold text-gray-900 text-lg">{f.title}</span>
                    <span className="flex-shrink-0 text-accent-500">
                      {isOpen ? (
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" d="M5 12h14" />
                        </svg>
                      ) : (
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                        </svg>
                      )}
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <p className="text-gray-500 leading-relaxed">{f.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT — syndication orbit */}
          <div className="relative mx-auto w-full max-w-[520px] aspect-square">
            {/* concentric rings */}
            <div className="absolute inset-0 rounded-full border border-accent-200/70" />
            <div className="absolute inset-[16%] rounded-full border border-accent-300/70" />
            <div className="absolute inset-[34%] rounded-full border border-accent-400/70" />

            {/* center — HomeMine logo */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white shadow-xl ring-1 ring-accent-100 rounded-2xl px-[clamp(12px,2vw,20px)] py-[clamp(10px,1.6vw,16px)] flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/Homeminelogo.png" alt="HomeMine" className="h-[clamp(22px,2.6vw,38px)] w-auto" />
            </div>

            {/* outer ring labels (desktop) */}
            <div className="hidden sm:block">
              {OUTER.map((n) => (
                <RingLabel key={n.label} label={n.label} style={pos(n.a, 47)} outer />
              ))}
            </div>
            {/* inner ring labels */}
            {INNER.map((n) => (
              <RingLabel key={n.label} label={n.label} style={pos(n.a, 28)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MaxExposure;
