'use client';

import React, { useEffect, useRef, useState } from 'react';

interface SavingsWidgetProps {
  homeValue?: number;
  savings?: number;
}

const fmtMoney = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export const SavingsWidget: React.FC<SavingsWidgetProps> = ({ homeValue = 1000000, savings = 15000 }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(savings);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1200;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(savings * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [savings]);

  return (
    <div
      ref={ref}
      className="rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-800 text-white px-8 py-10 text-center"
    >
      <p className="text-sm font-semibold text-white/60 uppercase tracking-wide">Illustrative savings</p>
      <p className="mt-3 text-lg text-white/80">
        On a <span className="font-bold text-white">{fmtMoney(homeValue)}</span> home you could save
      </p>
      <p className="mt-2 text-[clamp(40px,6vw,64px)] font-extrabold text-accent-400 tabular-nums leading-none">
        {fmtMoney(displayValue)}
      </p>
      <p className="mt-3 text-xs text-white/50">
        Assumes a typical 3% listing commission vs. a 1.5% low-commission model.
      </p>
    </div>
  );
};

export default SavingsWidget;
