'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const FAQS: { question: string; answer: string }[] = [
  {
    question: 'Is HomeMine really free?',
    answer:
      'Yes — matching is 100% free with no obligation. When you list, our partner agents charge a 1.5% listing fee (about half the usual 3%), and they\'re only paid after your home closes. There\'s zero upfront cost and zero risk to you.',
  },
  {
    question: 'How much will I save with a 1.5% listing fee?',
    answer:
      'Most sellers save an average of $7,000+ compared to a traditional 3% listing fee. On a $500,000 home that\'s about $7,500 back in your pocket at closing. Use our savings calculator to see your exact number.',
  },
  {
    question: 'Where will my home be seen?',
    answer:
      'Your listing is syndicated to 100+ leading real-estate sites — including Zillow, Realtor.com, Redfin, Trulia, Homes.com and Compass — putting your home in front of over 150 million monthly visitors.',
  },
  {
    question: 'How fast can I get matched with an agent?',
    answer:
      'In minutes. After you enter your address and a few quick details, our concierge team reaches out right away. We\'re available 7 days a week, and most sellers are speaking with their matched agent within 24 hours.',
  },
  {
    question: 'What if I\'m not happy with my matched agent?',
    answer:
      'No problem. If you\'re not completely comfortable, just tell us and we\'ll introduce you to someone new at no cost. There\'s no obligation to work with anyone, and you can switch anytime before signing a listing agreement.',
  },
  {
    question: 'Are there any hidden fees?',
    answer:
      'None. Our matching service is free, and the only cost to sell is the agent\'s 1.5% listing fee — paid from proceeds at closing. No sign-up fees, no monthly charges, and nothing due until your home actually sells.',
  },
  {
    question: 'How does it work and how soon am I listed?',
    answer:
      'Tell us about your home in about a minute, then get matched with a top local agent. Your agent handles pricing, professional photos, and your listing — most homes go live within a few days.',
  },
  {
    question: 'How do showings and offers work?',
    answer:
      'Your agent coordinates showings and brings you every offer through one simple dashboard. You stay in full control and decide which offer to accept — with expert guidance at every step.',
  },
  {
    question: 'Who can sell with HomeMine?',
    answer:
      'Any homeowner selling a residential property in the U.S. — single-family homes, condos, townhouses, multi-family, and land. If you\'re thinking about selling, we can match you with the right agent.',
  },
];

export const FAQ: React.FC = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-16 md:py-24 bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-sm font-semibold text-accent-600 bg-accent-50 rounded-full px-4 py-1.5 mb-4">
            FAQ
          </span>
          <h2 className="font-display font-extrabold text-gray-900 text-[clamp(28px,3.5vw,44px)] leading-[1.1]">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            Everything you need to know about selling with{' '}
            <span className="font-inter font-semibold">HomeMine</span>.
          </p>
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm ring-1 ring-black/5 divide-y divide-gray-100 overflow-hidden">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-gray-900 text-lg">{f.question}</span>
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen ? 'bg-accent-500 text-white rotate-45' : 'bg-accent-50 text-accent-600'
                    }`}
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-gray-500 leading-relaxed">{f.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <p className="text-gray-500 mb-4">Still have questions? We&apos;re here 7 days a week.</p>
          <Link
            href="/sell"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white font-bold rounded-full shadow-lg hover:shadow-accent-400/40 transition"
          >
            Get started free
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
