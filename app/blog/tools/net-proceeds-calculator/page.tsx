import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { NetProceedsCalculator } from '@/components/blog/NetProceedsCalculator';
import { BlogCTACard } from '@/components/blog/BlogCTACard';

export const metadata: Metadata = {
  title: 'Net Proceeds Calculator | HomeMine',
  description:
    'Estimate what you’ll actually walk away with after mortgage payoff, closing costs, and commission on your California home sale.',
  alternates: { canonical: 'https://www.homemine.com/blog/tools/net-proceeds-calculator' },
};

export default function NetProceedsCalculatorPage() {
  return (
    <div className="bg-neutral-50">
      <section className="bg-gradient-to-br from-primary-800 via-primary-700 to-primary-600 py-14 md:py-20 text-center">
        <div className="container-custom">
          <nav aria-label="Breadcrumb" className="text-sm text-primary-100 mb-4">
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>{' '}
            / <span className="text-white">Net Proceeds Calculator</span>
          </nav>
          <h1 className="font-display font-extrabold text-white tracking-tight leading-[1.1] text-[clamp(28px,4.5vw,48px)]">
            Net Proceeds Calculator
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-primary-100 text-lg">
            Sale price isn't what you keep. See your estimated profit after payoff, closing costs, and commission.
          </p>
        </div>
      </section>

      <section className="container-custom py-14 max-w-4xl mx-auto">
        <NetProceedsCalculator />
      </section>

      <section className="container-custom pb-20 max-w-3xl mx-auto">
        <BlogCTACard />
      </section>
    </div>
  );
}
