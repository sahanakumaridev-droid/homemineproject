'use client';

import React, { useEffect, useState } from 'react';

const FLOOR = 0;
const CEILING = 2_000_000;
const STEP = 10_000;
const MIN_GAP = 50_000;

/** Static decorative distribution — taller bars cluster toward the low end, like real home-price data. */
const HISTOGRAM = [
  92, 38, 30, 22, 34, 26, 20, 28, 18, 24, 16, 22, 14, 20, 12, 18, 10, 16, 9, 14,
  8, 12, 7, 10, 6, 9, 5, 8, 4, 7,
];

const formatNumber = (v: number) => Math.round(v).toLocaleString('en-US');

const parseDigits = (v: string) => Number(v.replace(/\D/g, '')) || 0;

interface PriceRangeModalProps {
  open: boolean;
  onClose: () => void;
  initialMin: number;
  initialMax: number;
  onApply: (min: number, max: number) => void;
}

export const PriceRangeModal: React.FC<PriceRangeModalProps> = ({
  open,
  onClose,
  initialMin,
  initialMax,
  onApply,
}) => {
  const [minVal, setMinVal] = useState(initialMin || 300_000);
  const [maxVal, setMaxVal] = useState(initialMax || 700_000);

  useEffect(() => {
    if (open) {
      setMinVal(initialMin || 300_000);
      setMaxVal(initialMax || 700_000);
    }
  }, [open, initialMin, initialMax]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const minPct = (minVal / CEILING) * 100;
  const maxPct = (maxVal / CEILING) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Price range">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-gray-100">
          <h3 className="text-lg font-bold text-gray-900">Price Range</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-gray-500 hover:text-gray-700 -mr-1 p-1"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6">
          <p className="text-sm text-gray-500 mb-6">A rough range is fine — you can change it anytime.</p>

          {/* Histogram */}
          <div className="flex items-end gap-[2px] h-14 mb-1">
            {HISTOGRAM.map((h, i) => {
              const barPct = (i / (HISTOGRAM.length - 1)) * 100;
              const inRange = barPct >= minPct && barPct <= maxPct;
              return (
                <div
                  key={i}
                  className={`flex-1 rounded-sm ${inRange ? 'bg-primary-600' : 'bg-gray-200'}`}
                  style={{ height: `${h}%` }}
                />
              );
            })}
          </div>

          {/* Dual-handle slider */}
          <div className="relative h-2 mb-2">
            <div className="absolute inset-0 rounded-full bg-gray-200" />
            <div
              className="absolute h-2 rounded-full bg-primary-600"
              style={{ left: `${minPct}%`, right: `${100 - maxPct}%` }}
            />
            <input
              type="range"
              min={FLOOR}
              max={CEILING}
              step={STEP}
              value={minVal}
              onChange={(e) => setMinVal(Math.min(Number(e.target.value), maxVal - MIN_GAP))}
              className="absolute inset-0 w-full appearance-none bg-transparent cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto"
              style={{ zIndex: minVal > CEILING - MIN_GAP * 2 ? 5 : 3 }}
              aria-label="Minimum price"
            />
            <input
              type="range"
              min={FLOOR}
              max={CEILING}
              step={STEP}
              value={maxVal}
              onChange={(e) => setMaxVal(Math.max(Number(e.target.value), minVal + MIN_GAP))}
              className="absolute inset-0 w-full appearance-none bg-transparent cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto"
              style={{ zIndex: 4 }}
              aria-label="Maximum price"
            />
          </div>

          <div className="flex justify-between text-sm text-gray-400 mb-6">
            <span>$0</span>
            <span>$2M+</span>
          </div>

          {/* Min / Max boxes */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">Min</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formatNumber(minVal)}
                  onChange={(e) => setMinVal(Math.min(parseDigits(e.target.value), maxVal - MIN_GAP))}
                  className="w-full h-12 pl-7 pr-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">Max</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={maxVal >= CEILING ? `${formatNumber(CEILING)}+` : formatNumber(maxVal)}
                  onChange={(e) => setMaxVal(Math.max(parseDigits(e.target.value), minVal + MIN_GAP))}
                  className="w-full h-12 pl-7 pr-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onApply(minVal, maxVal);
              onClose();
            }}
            className="w-full h-14 bg-primary-600 hover:bg-primary-700 text-white font-bold text-lg rounded-xl shadow-lg transition"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default PriceRangeModal;
