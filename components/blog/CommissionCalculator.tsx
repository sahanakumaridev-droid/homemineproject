'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const TRADITIONAL_RATE = 0.03;
const LOW_COMMISSION_RATE = 0.015;
const MIN_FEE = 3000;

const MIN = 100000;
const MAX = 2000000;
const STEP = 5000;

// Illustrative typical median home values by CA metro — used only to prefill
// the slider when a city is picked, not a precise market estimate.
const CITY_TYPICAL_VALUE: Record<string, number> = {
  'Los Angeles': 950000,
  'San Diego': 850000,
  'San Jose': 1450000,
  Irvine: 1150000,
  Sacramento: 550000,
  Oakland: 900000,
  'San Francisco': 1600000,
  Fresno: 425000,
};

const fmtMoney = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

interface CommissionCalculatorProps {
  compact?: boolean;
}

export const CommissionCalculator: React.FC<CommissionCalculatorProps> = ({ compact = false }) => {
  const [homeValue, setHomeValue] = useState(750000);
  const [city, setCity] = useState('');

  const traditional = homeValue * TRADITIONAL_RATE;
  const lowCommission = Math.max(homeValue * LOW_COMMISSION_RATE, MIN_FEE);
  const savings = Math.max(traditional - lowCommission, 0);
  const pct = ((homeValue - MIN) / (MAX - MIN)) * 100;

  const handleCityChange = (value: string) => {
    setCity(value);
    if (value && CITY_TYPICAL_VALUE[value]) {
      setHomeValue(CITY_TYPICAL_VALUE[value]);
    }
  };

  return (
    <div className={`bg-white rounded-2xl ring-1 ring-black/5 ${compact ? 'p-6' : 'p-8 md:p-10 shadow-[0_20px_50px_-20px_rgba(15,31,75,0.25)]'}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div>
          <label htmlFor="cc-city" className="block text-sm font-bold text-neutral-700 mb-2">
            City
          </label>
          <select
            id="cc-city"
            value={city}
            onChange={(e) => handleCityChange(e.target.value)}
            className="w-full rounded-lg border border-neutral-200 px-4 py-2.5 text-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            <option value="">Select a city (optional)</option>
            {Object.keys(CITY_TYPICAL_VALUE).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {city && (
            <p className="mt-1.5 text-xs text-neutral-400">
              Prefilled with a typical {city} home value — adjust the slider for your own.
            </p>
          )}

          <label htmlFor="cc-value" className="block text-sm font-bold text-neutral-700 mt-6 mb-2">
            Home Value: <span className="text-primary-600 tabular-nums">{fmtMoney(homeValue)}</span>
          </label>
          <input
            id="cc-value"
            type="range"
            min={MIN}
            max={MAX}
            step={STEP}
            value={homeValue}
            onChange={(e) => {
              setCity('');
              setHomeValue(Number(e.target.value));
            }}
            className="commission-range w-full cursor-pointer"
            style={{
              background: `linear-gradient(to right, #0080FF 0%, #0080FF ${pct}%, #d9d9d9 ${pct}%, #d9d9d9 100%)`,
            }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-3">
          <div className="rounded-xl bg-neutral-50 px-4 py-3">
            <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">Traditional Commission</p>
            <p className="text-xl font-extrabold text-neutral-800 tabular-nums">{fmtMoney(traditional)}</p>
          </div>
          <div className="rounded-xl bg-primary-50 px-4 py-3">
            <p className="text-xs font-semibold text-primary-600 uppercase tracking-wide">Low Commission</p>
            <p className="text-xl font-extrabold text-primary-700 tabular-nums">{fmtMoney(lowCommission)}</p>
          </div>
          <div className="rounded-xl bg-emerald-50 px-4 py-3">
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">Total Savings</p>
            <p className="text-xl font-extrabold text-emerald-700 tabular-nums">{fmtMoney(savings)}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <Link
          href="/sell"
          className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-bold text-white bg-accent-500 hover:bg-accent-600 shadow-lg shadow-accent-500/25 hover:-translate-y-0.5 transition-all"
        >
          Sell Your Home &amp; Save
        </Link>
      </div>

      <style jsx>{`
        .commission-range {
          -webkit-appearance: none;
          appearance: none;
          height: 8px;
          border-radius: 999px;
          outline: none;
        }
        .commission-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #0080ff;
          box-shadow: 0 2px 8px rgba(0, 128, 255, 0.45);
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .commission-range::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
        .commission-range::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border: none;
          border-radius: 50%;
          background: #0080ff;
          box-shadow: 0 2px 8px rgba(0, 128, 255, 0.45);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default CommissionCalculator;
