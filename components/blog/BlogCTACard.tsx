import React from 'react';
import Link from 'next/link';

export const BlogCTACard: React.FC = () => {
  return (
    <section className="rounded-3xl bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden px-8 py-12 md:py-16 text-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="font-display font-extrabold text-white text-[clamp(26px,3.5vw,40px)] leading-tight">
          Ready to Sell Your Home?
        </h2>
        <p className="mt-3 text-primary-100 text-lg">
          See what you'd actually keep — no obligation, no upfront cost.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/sell"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold text-white bg-accent-500 hover:bg-accent-600 shadow-lg shadow-accent-500/25 hover:-translate-y-0.5 transition-all"
          >
            Sell Your Home
          </Link>
          <Link
            href="/get-started"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 hover:border-white/50 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogCTACard;
