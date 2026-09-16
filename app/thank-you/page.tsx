'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CONTACT_MAIL_HREF, PUBLIC_CONTACT_LABEL } from '@/lib/contact';

const STEPS = [
  {
    title: 'We review your details',
    body: 'Our concierge team matches you with a top-rated local agent who knows your market.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
  {
    title: 'Your agent reaches out',
    body: 'Expect a call, text, or email shortly — usually within 24 hours, 7 days a week.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.3a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.5 1.2l-2.26 1.13a11 11 0 005.5 5.5l1.13-2.26a1 1 0 011.2-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.7 21 3 14.3 3 6V5z" />
    ),
  },
  {
    title: 'List & save thousands',
    body: 'Sell with a 1.5% listing fee and keep more of your equity at closing.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5 12 3l9 7.5M5 9.5V20h14V9.5" />
    ),
  },
];

export default function ThankYouPage() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        send_to: 'AW-17928617900/ohDICNP36fMbEKz_g-VC',
      });
    }
  }, []);

  return (
    <section className="-mt-[120px] min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-to-b from-sky-50 via-white to-[#fff7f3]">
      <div className="w-full max-w-2xl text-center">
        {/* Success badge */}
        <div className="relative mx-auto w-24 h-24 mb-8">
          <span className="absolute inset-0 rounded-full bg-green-100 animate-ping opacity-60" />
          <span className="relative w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg">
            <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </span>
        </div>

        <span className="inline-block text-sm font-semibold text-accent-600 bg-accent-50 rounded-full px-4 py-1.5 mb-4">
          Request received
        </span>
        <h1 className="font-display font-extrabold text-gray-900 text-[clamp(28px,3.5vw,44px)] leading-[1.05]">
          You&apos;re all set! 🎉
        </h1>
        <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
          Thanks for choosing <span className="font-inter font-semibold"><span className="text-primary-500">Home</span><span className="text-accent-500">Mine</span></span>.
          We&apos;ve received your details and a top local agent will be in touch soon.
        </p>

        {/* What happens next */}
        <div className="mt-10 bg-white rounded-3xl shadow-xl ring-1 ring-black/5 p-6 md:p-8 text-left">
          <h2 className="text-sm font-bold uppercase tracking-wide text-gray-400 mb-5 text-center">What happens next</h2>
          <ol className="space-y-5">
            {STEPS.map((s, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="flex-shrink-0 w-11 h-11 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center font-bold relative">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    {s.icon}
                  </svg>
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent-500 text-white text-[11px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </span>
                <div>
                  <p className="font-bold text-gray-900">{s.title}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Trust row */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
          {['Free home valuation', 'Only 1.5% listing fee', 'No obligation, ever'].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <svg className="w-4 h-4 text-accent-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1 14l-4-4 1.4-1.4L11 13.2l4.6-4.6L17 10l-6 6z" />
              </svg>
              {t}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-bold text-white bg-accent-500 hover:bg-accent-600 shadow-lg hover:shadow-accent-400/40 transition"
          >
            Back to home
          </Link>
          <Link
            href="/#value-calculator"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-bold text-gray-900 bg-white ring-1 ring-gray-300 hover:bg-gray-50 transition"
          >
            See how much you&apos;ll save
          </Link>
        </div>

        <p className="mt-6 text-sm text-gray-400">
          Questions? Email{' '}
          <a href={CONTACT_MAIL_HREF} target="_blank" rel="noopener noreferrer" className="text-accent-600 hover:underline">{PUBLIC_CONTACT_LABEL}</a>
        </p>
      </div>
    </section>
  );
}
