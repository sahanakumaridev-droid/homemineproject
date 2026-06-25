'use client';

import React from 'react';
import Link from 'next/link';

type Service = {
  title: string;
  description: string;
  icon: React.ReactNode;
  iconGradient: string; // icon tile background
  bar: string; // top accent + check color
  accentText: string; // footer label color
};

const services: Service[] = [
  {
    title: 'Pricing Strategy',
    description:
      'A free valuation backed by real market data. Your agent sets the right price to attract buyers fast while maximizing your return.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    iconGradient: 'from-blue-500 to-blue-600',
    bar: 'bg-blue-400',
    accentText: 'text-blue-300',
  },
  {
    title: 'Professional Marketing',
    description:
      'Professional photography, premium listing syndication, and multi-channel exposure that puts your home in front of the most qualified buyers.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
      </svg>
    ),
    iconGradient: 'from-orange-500 to-orange-600',
    bar: 'bg-orange-400',
    accentText: 'text-orange-300',
  },
  {
    title: 'Expert Negotiation',
    description:
      'Your agent negotiates every offer on your behalf — pushing for the highest price, the best terms, and the fewest contingencies.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    iconGradient: 'from-violet-500 to-violet-600',
    bar: 'bg-violet-400',
    accentText: 'text-violet-300',
  },
  {
    title: 'Closing Support',
    description:
      'From inspection to signing, your agent manages every detail so your sale closes on time — and without surprises.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    iconGradient: 'from-emerald-500 to-emerald-600',
    bar: 'bg-emerald-400',
    accentText: 'text-emerald-300',
  },
];

const Check = ({ className = '' }: { className?: string }) => (
  <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" strokeWidth={2.4} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export const Services: React.FC = () => {
  return (
    <section
      id="sell"
      className="relative overflow-hidden py-20 md:py-28 bg-[#0a1020]"
    >
      {/* Background: soft brand glows + faint grid */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[26rem] w-[26rem] rounded-full bg-orange-600/15 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
            backgroundSize: '54px 54px',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-sm font-semibold text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            Everything You Need to Sell
          </span>
          <h2 className="mt-5 font-display text-3xl md:text-4xl font-bold text-white leading-[1.1]">
            Full-Service Selling — <span className="text-orange-400">All Included</span>
          </h2>
          <p className="mt-4 text-lg text-neutral-300/90">
            From pricing your home to handing over the keys, your agent handles every step of the sale — all for a
            single <span className="font-semibold text-white">1.5% listing fee</span>.
          </p>
        </div>

        {/* Journey cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <Link key={service.title} href="/sell" className="group block">
              <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.07] hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]">
                {/* top accent bar */}
                <span className={`absolute inset-x-0 top-0 h-1 ${service.bar}`} />

                {/* step number watermark */}
                <span className="pointer-events-none absolute right-4 top-3 font-display text-6xl font-extrabold leading-none text-white/[0.06] select-none">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* icon */}
                <div
                  className={`relative inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${service.iconGradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
                >
                  {service.icon}
                </div>

                <h3 className="relative mt-5 text-xl font-bold text-white">{service.title}</h3>
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-neutral-300/90">
                  {service.description}
                </p>

                {/* persistent footer — fills the card, reinforces "all included" */}
                <div className={`relative mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-sm font-semibold ${service.accentText}`}>
                  <Check />
                  <span>Included — no extra fee</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-center gap-4">
          <Link
            href="/sell"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-9 py-4 text-lg font-bold text-white shadow-2xl shadow-orange-500/25 transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-orange-500/40"
          >
            Sell Your Home Today
            <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <p className="flex items-center gap-2 text-sm text-neutral-400">
            <Check className="text-emerald-400" />
            No obligation · No upfront cost · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};
