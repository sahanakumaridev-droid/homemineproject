'use client';

import React, { useState } from 'react';
import Link from 'next/link';

// HomeMine markets a 1.5% listing fee vs the ~3% typical listing-side commission.
const TRADITIONAL_RATE = 0.03;
const HOMEMINE_RATE = 0.015;
const MIN_FEE = 3000; // $3,000 minimum

const MIN = 100000;
const MAX = 2000000;
const STEP = 5000;

const fmtMoney = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export const SavingsCalculator: React.FC = () => {
  const [value, setValue] = useState(425000);

  const traditional = value * TRADITIONAL_RATE;
  const homemine = Math.max(value * HOMEMINE_RATE, MIN_FEE);
  const savings = Math.max(traditional - homemine, 0);
  const pct = ((value - MIN) / (MAX - MIN)) * 100;

  return (
    <section id="value-calculator" className="relative py-16 md:py-24 bg-[#ededed]">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display font-extrabold text-gray-900 tracking-tight leading-[1.05] text-[clamp(34px,5vw,60px)]">
            The biggest savings. <span className="whitespace-nowrap">Every sale.</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg md:text-xl">
            Keep an extra <span className="font-semibold text-gray-800">1.5%</span> of your sale price at closing.
            <sup className="text-gray-400">***</sup>
          </p>
        </div>

        {/* Calculator + bars */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-6 items-center max-w-5xl mx-auto">
          {/* LEFT — speech-bubble card */}
          <div className="relative">
            <div className="relative bg-white rounded-[28px] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)] p-8 md:p-10">
              <p className="text-lg font-bold text-gray-900">Your selling price:</p>
              <p className="mt-2 text-[clamp(40px,5vw,60px)] font-extrabold text-primary-500 leading-none tabular-nums">
                {fmtMoney(value)}
              </p>

              <input
                type="range"
                min={MIN}
                max={MAX}
                step={STEP}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className="savings-range mt-7 w-full cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #0080FF 0%, #0080FF ${pct}%, #d9d9d9 ${pct}%, #d9d9d9 100%)`,
                }}
              />

              <p className="mt-7 text-gray-600 text-base md:text-lg">Assuming a 3% listing agent commission.</p>
            </div>
            {/* speech-bubble tail */}
            <div className="hidden lg:block absolute -bottom-3 right-20 w-7 h-7 bg-white rotate-45 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)]" />
          </div>

          {/* RIGHT — bar comparison (both fees scale with the slider) */}
          <div className="pl-0 lg:pl-6">
            <div className="flex items-end justify-center gap-8 sm:gap-12">
              {/* HomeMine fee */}
              <div className="flex flex-col items-center">
                <p className="text-xl sm:text-2xl font-extrabold text-primary-600 leading-none tabular-nums">
                  {fmtMoney(homemine)}
                </p>
                <div
                  className="mt-3 w-24 sm:w-28 rounded-t-lg bg-primary-500 transition-[height] duration-200"
                  style={{ height: `${Math.round(200 * (homemine / traditional))}px` }}
                />
                <p className="mt-3 text-sm font-bold text-gray-700">
                  HomeMine
                  <br />
                  <span className="font-medium text-gray-400">1.5% fee</span>
                </p>
              </div>

              {/* Traditional fee */}
              <div className="flex flex-col items-center">
                <p className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-none tabular-nums">
                  {fmtMoney(traditional)}
                </p>
                <div className="mt-3 w-24 sm:w-28 rounded-t-lg bg-[#0a1f44]" style={{ height: '200px' }} />
                <p className="mt-3 text-sm font-bold text-gray-500">
                  Traditional
                  <br />
                  <span className="font-medium text-gray-400">3% fee</span>
                </p>
              </div>
            </div>

            {/* Savings callout */}
            <p className="mt-5 text-center text-sm font-semibold text-gray-600">
              You save{' '}
              <span className="text-lg font-extrabold text-emerald-600 tabular-nums">{fmtMoney(savings)}</span>
            </p>
          </div>
        </div>

        {/* Fine print */}
        <p className="mt-10 text-center text-xs sm:text-sm text-gray-500 max-w-4xl mx-auto leading-relaxed">
          <sup>***</sup> Savings are contingent upon the transaction amount and prevailing market conditions, and assume
          a typical 3% listing-side commission. Buyer-agent commission, if any, is negotiated separately.
        </p>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/sell"
            className="inline-flex items-center justify-center px-10 py-4 rounded-full text-lg font-bold text-white bg-accent-500 hover:bg-accent-600 shadow-lg shadow-accent-500/25 hover:-translate-y-0.5 transition-all"
          >
            Start Your Listing to Save
          </Link>
        </div>
      </div>

      <style jsx>{`
        .savings-range {
          -webkit-appearance: none;
          appearance: none;
          height: 8px;
          border-radius: 999px;
          outline: none;
        }
        .savings-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #0080ff;
          box-shadow: 0 2px 8px rgba(0, 128, 255, 0.45);
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .savings-range::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
        .savings-range::-moz-range-thumb {
          width: 26px;
          height: 26px;
          border: none;
          border-radius: 50%;
          background: #0080ff;
          box-shadow: 0 2px 8px rgba(0, 128, 255, 0.45);
          cursor: pointer;
        }
      `}</style>
    </section>
  );
};

export default SavingsCalculator;
