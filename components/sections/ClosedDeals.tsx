'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

// ---------------------------------------------------------------------------
// Sample closed-deal data — replace with real transactions.
// Photos: drop in /public/images/deals/ and point `image` there.
// ---------------------------------------------------------------------------
type Deal = {
  image: string;
  price: number;
  saved: number;
  city: string;
  beds: number;
  baths: number;
  sqft: number;
  days: number;
};

const DEALS: Deal[] = [
  { image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=700&q=80', price: 612000, saved: 9180, city: 'Austin, TX', beds: 4, baths: 3, sqft: 2480, days: 11 },
  { image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=700&q=80', price: 489000, saved: 7335, city: 'Tampa, FL', beds: 3, baths: 2, sqft: 1860, days: 14 },
  { image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=700&q=80', price: 845000, saved: 12675, city: 'Denver, CO', beds: 5, baths: 4, sqft: 3120, days: 9 },
  { image: 'https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=700&q=80', price: 372000, saved: 5580, city: 'Columbus, OH', beds: 3, baths: 2, sqft: 1540, days: 18 },
  { image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=700&q=80', price: 1150000, saved: 17250, city: 'San Diego, CA', beds: 4, baths: 3, sqft: 2950, days: 7 },
  { image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=700&q=80', price: 528000, saved: 7920, city: 'Raleigh, NC', beds: 4, baths: 3, sqft: 2210, days: 16 },
];

const fmtMoney = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

const Spec: React.FC<{ value: string; label: string; children: React.ReactNode }> = ({ value, label, children }) => (
  <div className="flex items-center gap-1.5">
    <span className="text-gray-400 [&>svg]:w-[18px] [&>svg]:h-[18px]">{children}</span>
    <span className="text-sm font-semibold text-gray-800">{value}</span>
    <span className="text-xs text-gray-400">{label}</span>
  </div>
);

const DealCard: React.FC<{ d: Deal }> = ({ d }) => (
  <article className="group h-full bg-white rounded-[24px] shadow-[0_10px_30px_rgba(16,35,60,0.08)] overflow-hidden ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(16,35,60,0.14)]">
    <div className="relative h-[220px] bg-gray-100 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={d.image}
        alt={`Home sold in ${d.city}`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <span className="absolute top-3 left-3 bg-gray-900/85 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">
        Sold in {d.days} days
      </span>
      <span className="absolute top-3 right-3 bg-accent-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
        Saved {fmtMoney(d.saved)}
      </span>
    </div>
    <div className="p-5">
      <p className="text-2xl font-extrabold text-gray-900 tabular-nums">{fmtMoney(d.price)}</p>
      <p className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
        <svg className="w-4 h-4 text-accent-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
        </svg>
        {d.city}
      </p>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <Spec value={String(d.beds)} label="bd">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 14h18M6 10V8a2 2 0 012-2h3v4" />
          </svg>
        </Spec>
        <Spec value={String(d.baths)} label="ba">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 12V6a2 2 0 012-2 2 2 0 012 2M3 12h18v2a5 5 0 01-5 5H8a5 5 0 01-5-5v-2z" />
          </svg>
        </Spec>
        <Spec value={d.sqft.toLocaleString()} label="sqft">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v16H4zM4 9h5M15 20v-5M9 4v5" />
          </svg>
        </Spec>
      </div>
    </div>
  </article>
);

export const ClosedDeals: React.FC = () => {
  const autoplay = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })
  );
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', dragFree: false }, [
    autoplay.current,
  ]);

  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;
    setSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect).on('reInit', onSelect);
    onSelect();
  }, [emblaApi]);

  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section id="closed-deals" className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-sm font-semibold text-accent-600 bg-accent-50 rounded-full px-4 py-1.5 mb-4">
              Recently sold
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Recently Closed Deals</h2>
            <p className="mt-2 text-gray-500 text-lg max-w-2xl">
              Helping homeowners keep more equity with{' '}
              <span className="font-inter font-semibold">HomeMine</span>&apos;s 1.5% listing fee.
            </p>
          </div>

          {/* Arrows (desktop) */}
          <div className="hidden md:flex gap-2 flex-shrink-0">
            <button
              onClick={scrollPrev}
              aria-label="Previous"
              className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-white hover:border-gray-400 hover:shadow transition"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next"
              className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-white hover:border-gray-400 hover:shadow transition"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Embla viewport */}
        <div className="overflow-hidden -mx-3 px-3" ref={emblaRef}>
          <div className="flex">
            {DEALS.map((d, i) => (
              <div
                key={i}
                className="flex-[0_0_83%] sm:flex-[0_0_50%] lg:flex-[0_0_25%] min-w-0 px-3"
              >
                <DealCard d={d} />
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {snaps.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === selected ? 'w-6 bg-accent-500' : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/sell"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white font-bold rounded-xl shadow-lg hover:shadow-accent-400/40 transition"
          >
            List your home — keep more at closing
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ClosedDeals;
