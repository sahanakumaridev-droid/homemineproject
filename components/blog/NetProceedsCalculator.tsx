'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const SALE_MIN = 100000;
const SALE_MAX = 3000000;
const SALE_STEP = 5000;

const CLOSING_COST_MIN = 1;
const CLOSING_COST_MAX = 4;

const fmtMoney = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

interface NetProceedsCalculatorProps {
  compact?: boolean;
}

export const NetProceedsCalculator: React.FC<NetProceedsCalculatorProps> = ({ compact = false }) => {
  const [salePrice, setSalePrice] = useState(800000);
  const [mortgageBalance, setMortgageBalance] = useState(350000);
  const [closingCostPct, setClosingCostPct] = useState(2);
  const [commissionRate, setCommissionRate] = useState<0.03 | 0.015>(0.03);

  const closingCosts = salePrice * (closingCostPct / 100);
  const commission = salePrice * commissionRate;
  const estimatedProfit = salePrice - mortgageBalance - closingCosts - commission;

  const salePct = ((salePrice - SALE_MIN) / (SALE_MAX - SALE_MIN)) * 100;
  const mortgagePct = (mortgageBalance / salePrice) * 100;

  return (
    <div className={`bg-white rounded-2xl ring-1 ring-black/5 ${compact ? 'p-6' : 'p-8 md:p-10 shadow-[0_20px_50px_-20px_rgba(15,31,75,0.25)]'}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label htmlFor="np-sale" className="block text-sm font-bold text-neutral-700 mb-2">
              Sale Price: <span className="text-primary-600 tabular-nums">{fmtMoney(salePrice)}</span>
            </label>
            <input
              id="np-sale"
              type="range"
              min={SALE_MIN}
              max={SALE_MAX}
              step={SALE_STEP}
              value={salePrice}
              onChange={(e) => setSalePrice(Number(e.target.value))}
              className="np-range w-full cursor-pointer"
              style={{ background: `linear-gradient(to right, #0080FF 0%, #0080FF ${salePct}%, #d9d9d9 ${salePct}%, #d9d9d9 100%)` }}
            />
          </div>

          <div>
            <label htmlFor="np-mortgage" className="block text-sm font-bold text-neutral-700 mb-2">
              Mortgage Balance: <span className="text-primary-600 tabular-nums">{fmtMoney(mortgageBalance)}</span>
            </label>
            <input
              id="np-mortgage"
              type="range"
              min={0}
              max={salePrice}
              step={5000}
              value={Math.min(mortgageBalance, salePrice)}
              onChange={(e) => setMortgageBalance(Number(e.target.value))}
              className="np-range w-full cursor-pointer"
              style={{ background: `linear-gradient(to right, #0080FF 0%, #0080FF ${mortgagePct}%, #d9d9d9 ${mortgagePct}%, #d9d9d9 100%)` }}
            />
          </div>

          <div>
            <label htmlFor="np-closing" className="block text-sm font-bold text-neutral-700 mb-2">
              Closing Costs: <span className="text-primary-600 tabular-nums">{closingCostPct}%</span> ({fmtMoney(closingCosts)})
            </label>
            <input
              id="np-closing"
              type="range"
              min={CLOSING_COST_MIN}
              max={CLOSING_COST_MAX}
              step={0.25}
              value={closingCostPct}
              onChange={(e) => setClosingCostPct(Number(e.target.value))}
              className="np-range w-full cursor-pointer"
              style={{
                background: `linear-gradient(to right, #0080FF 0%, #0080FF ${((closingCostPct - CLOSING_COST_MIN) / (CLOSING_COST_MAX - CLOSING_COST_MIN)) * 100}%, #d9d9d9 ${((closingCostPct - CLOSING_COST_MIN) / (CLOSING_COST_MAX - CLOSING_COST_MIN)) * 100}%, #d9d9d9 100%)`,
              }}
            />
          </div>

          <div>
            <p className="text-sm font-bold text-neutral-700 mb-2">Commission Rate</p>
            <div className="inline-flex rounded-full bg-neutral-100 p-1">
              <button
                type="button"
                onClick={() => setCommissionRate(0.03)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  commissionRate === 0.03 ? 'bg-white shadow text-neutral-800' : 'text-neutral-500'
                }`}
              >
                Traditional (3%)
              </button>
              <button
                type="button"
                onClick={() => setCommissionRate(0.015)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  commissionRate === 0.015 ? 'bg-white shadow text-primary-700' : 'text-neutral-500'
                }`}
              >
                Low Commission (1.5%)
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-neutral-900 text-white p-6 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between text-sm text-white/70">
              <span>Sale Price</span>
              <span className="tabular-nums">{fmtMoney(salePrice)}</span>
            </div>
            <div className="flex justify-between text-sm text-white/70">
              <span>Mortgage Payoff</span>
              <span className="tabular-nums">-{fmtMoney(mortgageBalance)}</span>
            </div>
            <div className="flex justify-between text-sm text-white/70">
              <span>Closing Costs</span>
              <span className="tabular-nums">-{fmtMoney(closingCosts)}</span>
            </div>
            <div className="flex justify-between text-sm text-white/70">
              <span>Commission ({(commissionRate * 100).toFixed(1)}%)</span>
              <span className="tabular-nums">-{fmtMoney(commission)}</span>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wide">Estimated Profit</p>
            <p className={`text-3xl font-extrabold tabular-nums ${estimatedProfit < 0 ? 'text-red-400' : 'text-accent-400'}`}>
              {fmtMoney(estimatedProfit)}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <Link
          href="/get-started"
          className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-bold text-white bg-accent-500 hover:bg-accent-600 shadow-lg shadow-accent-500/25 hover:-translate-y-0.5 transition-all"
        >
          Get Your Real Net Proceeds
        </Link>
      </div>

      <style jsx>{`
        .np-range {
          -webkit-appearance: none;
          appearance: none;
          height: 8px;
          border-radius: 999px;
          outline: none;
        }
        .np-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #0080ff;
          box-shadow: 0 2px 8px rgba(0, 128, 255, 0.45);
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .np-range::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
        .np-range::-moz-range-thumb {
          width: 22px;
          height: 22px;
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

export default NetProceedsCalculator;
