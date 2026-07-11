import React from 'react';
import Link from 'next/link';
import { BlogSearchBar } from './BlogSearchBar';

export const BlogHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-800 via-primary-700 to-primary-600 py-16 md:py-24">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-6">
          <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
          <span className="text-sm font-semibold text-white">HomeMine Insights</span>
        </span>

        <h1 className="font-display font-extrabold text-white tracking-tight leading-[1.05] text-[clamp(34px,5.5vw,60px)]">
          California Real Estate Insights
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-primary-100 text-lg md:text-xl leading-relaxed">
          Learn how to sell your home smarter, reduce commission costs, and keep more of your equity.
        </p>

        <div className="mt-10">
          <BlogSearchBar />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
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

export default BlogHero;
