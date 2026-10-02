'use client';

import React from 'react';
import Link from 'next/link';

const SPARKLINE = [38, 52, 46, 60, 55, 68, 64, 76, 72, 84, 80, 94];

const FEATURES = [
  {
    title: 'Real-Time Market Data',
    desc: 'Hundreds of live comps and data points, refreshed daily.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 7h7v7" />
      </svg>
    ),
  },
  {
    title: 'Backed by a Top Local Agent',
    desc: 'Expert guidance from your first estimate to closing day.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a5 5 0 100-10 5 5 0 000 10z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5" />
      </svg>
    ),
  },
  {
    title: 'Just 1.5% Listing Fee',
    desc: 'Save thousands versus the traditional 3% commission.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.59 13.41L11 3.83A2 2 0 009.59 3.24L4 3a1 1 0 00-1 1l.24 5.59a2 2 0 00.58 1.41l9.59 9.59a2 2 0 002.83 0l4.35-4.35a2 2 0 000-2.83z" />
        <circle cx="7.5" cy="7.5" r="1.25" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

// Live-estimate dashboard card — glass, ambient glow, sparkline, stat row.
const EstimateCard = () => (
  <div className="relative rounded-[28px] bg-gradient-to-br from-[#10233C] to-[#0b1c33] p-7 sm:p-8 shadow-2xl ring-1 ring-white/10 overflow-hidden">
    <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#1563AF] rounded-full blur-[80px] opacity-30 pointer-events-none" />
    <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-[#FEA621] rounded-full blur-[80px] opacity-20 pointer-events-none" />

    <div className="relative flex items-center justify-between">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-white/50 uppercase">
        <span className="relative flex w-2 h-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        Live Estimate
      </span>
      <span className="inline-flex items-center gap-1 text-[12px] font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full">
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l5-5 4 4 6-7" />
        </svg>
        +4.2% YoY
      </span>
    </div>

    <div className="relative mt-6">
      <p className="text-white/40 text-[13px] font-medium">Estimated market value</p>
      <p className="mt-1 text-[42px] sm:text-[50px] font-extrabold text-white tracking-tight leading-none">
        $520,000
      </p>
    </div>

    <div className="relative mt-7 flex items-end gap-[5px] h-16">
      {SPARKLINE.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-full bg-gradient-to-t from-[#1563AF]/30 to-[#3399ff]"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>

    <div className="relative mt-7 grid grid-cols-3 gap-3 pt-6 border-t border-white/10">
      {[
        { value: '312', label: 'Comps Analyzed' },
        { value: '1.2K+', label: 'Data Points' },
        { value: '98%', label: 'Accuracy' },
      ].map((s) => (
        <div key={s.label} className="text-center">
          <p className="text-white font-extrabold text-lg leading-tight">{s.value}</p>
          <p className="text-white/40 text-[11px] mt-1 leading-tight">{s.label}</p>
        </div>
      ))}
    </div>
  </div>
);

export const UnderstandValue: React.FC = () => {
  return (
    <section id="home-value" className="relative py-20 md:py-28 bg-white overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-[8%] w-72 h-72 bg-primary-100 rounded-full blur-[100px] opacity-60" />
        <div className="absolute bottom-0 right-[8%] w-72 h-72 bg-accent-100 rounded-full blur-[100px] opacity-50" />
      </div>

      <div className="container-custom relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT — live estimate dashboard card */}
          <div className="order-2 lg:order-1">
            <EstimateCard />
          </div>

          {/* RIGHT — copy + features + actions */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary-50 text-primary-600">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 11l9-7 9 7M5 9.5V20h14V9.5M9.5 20v-5h5v5" />
                </svg>
              </span>
              <span className="text-[12px] font-bold tracking-[0.15em] text-primary-600 uppercase">
                Home Valuation
              </span>
            </div>

            <h2 className="font-display font-extrabold text-gray-900 leading-[1.08] tracking-tight text-[clamp(28px,3.6vw,46px)]">
              Understand Your{' '}
              <span className="text-[#1563AF]">Home&apos;s Value</span>
            </h2>

            <p className="mt-5 text-xl md:text-2xl font-bold text-gray-900 leading-snug">
              Knowing what your home is really worth shouldn&apos;t be complicated.
            </p>
            <p className="mt-3 text-gray-500 text-lg leading-relaxed">
              We make it simple — a fair, data-driven estimate backed by real market activity, not
              guesswork.
            </p>

            <div className="mt-8 space-y-5">
              {FEATURES.map((f) => (
                <div key={f.title} className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5">
                    {f.icon}
                  </span>
                  <div>
                    <p className="font-bold text-gray-900 leading-tight">{f.title}</p>
                    <p className="text-gray-500 text-[14px] mt-0.5 leading-snug">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <Link
                href="/sell"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-white bg-gradient-to-r from-accent-500 to-accent-600 shadow-lg shadow-accent-500/25 hover:shadow-xl hover:shadow-accent-500/35 hover:-translate-y-0.5 transition-all"
              >
                Sell my home
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a
                href="#value-calculator"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-[#10233C] bg-white border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors"
              >
                Get my free estimate
              </a>
            </div>

            <p className="mt-5 text-xs text-gray-400">
              *Estimate only. Actual value depends on your final sale price, condition, and market conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnderstandValue;
