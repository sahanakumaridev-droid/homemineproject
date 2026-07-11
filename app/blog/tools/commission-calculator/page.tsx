import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CommissionCalculator } from '@/components/blog/CommissionCalculator';
import { BlogCTACard } from '@/components/blog/BlogCTACard';

export const metadata: Metadata = {
  title: 'Realtor Commission Calculator | HomeMine',
  description:
    'See how much a traditional 3% realtor commission costs vs. a 1.5% low commission model on your California home — and your total savings.',
  alternates: { canonical: 'https://www.homemine.com/blog/tools/commission-calculator' },
};

export default function CommissionCalculatorPage() {
  return (
    <div className="bg-neutral-50">
      <section className="bg-gradient-to-br from-primary-800 via-primary-700 to-primary-600 py-14 md:py-20 text-center">
        <div className="container-custom">
          <nav aria-label="Breadcrumb" className="text-sm text-primary-100 mb-4">
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>{' '}
            / <span className="text-white">Commission Calculator</span>
          </nav>
          <h1 className="font-display font-extrabold text-white tracking-tight leading-[1.1] text-[clamp(28px,4.5vw,48px)]">
            Realtor Commission Calculator
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-primary-100 text-lg">
            Compare a traditional 3% commission to a 1.5% low commission model and see exactly what you'd save.
          </p>
        </div>
      </section>

      <section className="container-custom py-14 max-w-3xl mx-auto">
        <CommissionCalculator />
      </section>

      <section className="container-custom pb-20 max-w-3xl mx-auto">
        <BlogCTACard />
      </section>
    </div>
  );
}
