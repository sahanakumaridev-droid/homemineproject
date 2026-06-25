'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

const STEPS = [
  {
    number: 1,
    title: 'Tell Us About Your Home',
    description: 'Enter your address and a few quick facts. It takes about a minute — no obligation.',
    cta: true,
  },
  {
    number: 2,
    title: 'Get Matched With Top Agents',
    description: 'We connect you with vetted local agents who list for just 1.5% — about half the usual fee.',
    cta: false,
  },
  {
    number: 3,
    title: 'Sell & Keep More at Closing',
    description: 'Your agent handles pricing, marketing, and negotiation — you save thousands in commission.',
    cta: false,
  },
];

export const HowItWorks: React.FC = () => {
  const router = useRouter();

  return (
    <section id="how-it-works" className="py-16 md:py-20 bg-white">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 text-center mb-12">
          Sell Your Home in 3 Easy Steps
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
          {STEPS.map((step) => (
            <div key={step.number} className={step.cta ? 'rounded-2xl bg-neutral-100 p-6 md:p-8' : 'p-6 md:p-8'}>
              <div className="w-12 h-12 rounded-full bg-primary-900 text-white flex items-center justify-center font-bold text-lg ring-4 ring-white mb-5">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">{step.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{step.description}</p>
              {step.cta && (
                <button
                  onClick={() => router.push('/sell')}
                  className="mt-6 inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-bold px-5 py-3 rounded-xl shadow-lg hover:shadow-accent-400/40 transition"
                >
                  Start Here
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
