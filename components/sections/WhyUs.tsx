import React from 'react';
import Link from 'next/link';

const REASONS = [
  {
    title: 'Keep Your Equity',
    body: (
      <>
        Save an average of <strong className="text-accent-600">$7,000+</strong> when selling your home. More money
        stays in your pocket.
      </>
    ),
    iconGradient: 'from-blue-500 to-blue-600',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a6 6 0 016-6h6a5 5 0 015 5 3 3 0 01-3 3v3h-3v-2H9v2H6v-3a3 3 0 01-3-3z" />
        <path d="M7 9h.01M14 6V4" />
      </svg>
    ),
  },
  {
    title: 'Lower Commission',
    body: (
      <>
        Pay just <strong className="text-accent-600">1.5%</strong> instead of the usual 3% listing fee — about half
        the typical rate.
      </>
    ),
    iconGradient: 'from-orange-500 to-orange-600',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M20 4L8.5 15.5M20 20L8.5 8.5" />
      </svg>
    ),
  },
  {
    title: 'Sell For More',
    body: (
      <>
        Expert pricing and pro marketing help you sell for{' '}
        <strong className="text-accent-600">top dollar</strong> in today&apos;s market.
      </>
    ),
    iconGradient: 'from-violet-500 to-violet-600',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 4h6l-1 3H10z" />
        <path d="M7 7h10c2 3 3 6 3 9a8 8 0 01-16 0c0-3 1-6 3-9z" />
        <path d="M12 12v5M10.5 13.5h3a1.2 1.2 0 010 2.4h-3" />
      </svg>
    ),
  },
  {
    title: 'Sell Faster',
    body: (
      <>
        HomeMine sellers typically close <strong className="text-accent-600">2x faster</strong> than the market
        average.
      </>
    ),
    iconGradient: 'from-emerald-500 to-emerald-600',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13" cy="14" r="8" />
        <path d="M13 14V9.5M13 6V3M11 3h4M18.5 8.5l1.5-1.5" />
      </svg>
    ),
  },
];

export const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <h2 className="text-center font-display font-extrabold text-gray-900 text-[clamp(28px,3.5vw,44px)] mb-14">
          Why Choose{' '}
          <span className="font-inter">
            <span className="text-primary-500">Home</span>
            <span className="text-accent-500">Mine</span>
          </span>
        </h2>

        <div className="relative">
          {/* Cards row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((r, i) => (
              <div
                key={r.title}
                className={`px-6 py-4 text-center ${i > 0 ? 'lg:border-l border-dashed border-gray-200' : ''}`}
              >
                <div
                  className={`mx-auto w-14 h-14 mb-5 p-3 rounded-2xl bg-gradient-to-br ${r.iconGradient} text-white shadow-lg [&>svg]:w-full [&>svg]:h-full`}
                >
                  {r.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{r.title}</h3>
                <p className="text-gray-500 leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>

          {/* Accent line */}
          <div className="mt-8 h-1 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />

          {/* CTA overlapping the line */}
          <div className="-mt-7 flex justify-center">
            <Link
              href="/sell"
              className="inline-flex items-center justify-center gap-2 px-9 py-4 bg-accent-500 hover:bg-accent-600 text-white font-bold rounded-full shadow-lg hover:shadow-accent-400/40 transition"
            >
              Get Started to Save
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
