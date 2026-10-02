'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { LocationSearch } from '@/components/ui/LocationSearch';
import { usePropertyStore } from '@/lib/store/propertyStore';
import type { LocationResult } from '@/lib/places';
import styles from './Hero.module.css';

// Cloud silhouette sourced from beycome's home-value hero (flat, scalloped vector)
const Cloud = () => (
  <svg viewBox="1880 326 312 70" fill="currentColor" aria-hidden="true">
    <path d="M2077.7,385.2c-1.1,0-1.8-1-1.6-2c0.1-0.6,0.2-1.2,0.2-1.8c0.5-8.4-8.9-15.8-20.9-16.4c-5.2-0.3-10,0.7-13.9,2.6c-0.9,0.5-2-0.1-2.3-1.1c-1.1-4.3-5.3-7.6-10.5-7.9c-2.1-0.1-4.1,0.3-5.8,1c-0.9,0.4-1.9-0.1-2.2-1c-4.2-11.6-15-20.1-28-20.9c-0.6,0-1.2,0-1.8,0c-0.6-0.1-1.2-0.1-1.9-0.2c-12.7-0.7-23.8,5.2-28.8,14.1c-0.2,0.4-0.6,0.7-1.1,0.8c-7.7,1.6-13.7,6.8-15.1,13.5c-0.1,0.5-0.4,0.9-0.8,1.1c-2.8,1.7-4.8,4.5-5,7.6c-0.6-0.2-1.3-0.3-2.1-0.4c-4-0.2-7.3,2.3-7.5,5.7c0,0.1,0,0.3,0,0.4c-1.1-0.8-2.5-1.3-4.1-1.4c-3.3-0.2-6.3,1.6-7.2,4.2c-0.1,0.3-0.3,0.5-0.5,0.7c-0.6,0.6-0.9,1.4-1,2.2c0,0.3,0,0.6,0,0.9c0.1,0.8,0.8,1.4,1.6,1.4h37.1h29.5h68.4h20.7H2174c0.9,0,1.7-0.7,1.7-1.7l0,0c0-0.9-0.7-1.7-1.7-1.7H2077.7z" />
  </svg>
);

const CheckCircle = () => (
  <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-emerald-500 flex-shrink-0">
    <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  </span>
);

const SearchIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
    <circle cx="11" cy="11" r="7" />
    <path strokeLinecap="round" d="M21 21l-4.3-4.3" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <circle cx="12" cy="12" r="9" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
  </svg>
);

const TagIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0l-7-7A2 2 0 013 12.2V5a2 2 0 012-2h7.2a2 2 0 011.4.6l7 7a2 2 0 010 2.8z" />
    <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const RibbonIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <circle cx="12" cy="9" r="6" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5" />
  </svg>
);

const BoltIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <path d="M13 2L4.5 13.2c-.4.5 0 1.3.7 1.3H11l-1 7.5 8.5-11.2c.4-.5 0-1.3-.7-1.3H12l1-7.5z" />
  </svg>
);

const ShieldIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
  </svg>
);

const STATS = [
  { number: '1.5%', label: 'Listing Fee', sub: 'Save thousands', icon: <TagIcon />, iconClass: styles.iconBlue, numClass: styles.numBlue },
  { number: 'Top 1%', label: 'Trusted Agents', sub: 'Pre-screened local pros', icon: <RibbonIcon />, iconClass: styles.iconGreen, numClass: styles.numGreen },
  { number: '24hrs', label: 'Fast Matching', sub: 'Get matched quickly', icon: <BoltIcon />, iconClass: styles.iconOrange, numClass: styles.numOrange },
  { number: '100% Free', label: 'No Obligation', sub: 'Start with confidence', icon: <ShieldIcon />, iconClass: styles.iconPurple, numClass: styles.numPurple },
];

const float = {
  animate: { y: [0, -5, 0] },
  transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' as const },
};

export const Hero: React.FC = () => {
  const router = useRouter();
  const setLocation = usePropertyStore((s) => s.setLocation);
  const [showScrollCue, setShowScrollCue] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowScrollCue(window.scrollY < 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (result: LocationResult) => {
    setLocation(result);
    router.push('/sell');
  };

  const scrollToNext = () => {
    document.getElementById('home-value')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className={styles.hero}>
        {/* a single puffy cloud drifting across the sky */}
        <span className={`${styles.cloud} ${styles.cloud1}`}><Cloud /></span>

        {/* Full-bleed background illustrations, anchored to the corners */}
        <motion.div
          className={`${styles.gifFigure} ${styles.gifLeft}`}
          animate={float.animate}
          transition={float.transition}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/fsbo-right.gif" alt="Cozy home with a tree, dog, and city skyline in the background" />
        </motion.div>
        <motion.div
          className={`${styles.gifFigure} ${styles.gifRight}`}
          animate={float.animate}
          transition={{ ...float.transition, delay: 0.8 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/fsbo-left.gif" alt="Agent and homeowner shaking hands in front of a for-sale home" />
        </motion.div>

        {/* Centered content */}
        <div className={styles.content}>
          <h1 className={styles.title}>
            Get the Best Price for Your Home
            <br />
            with <span className={styles.titleGradient}>HomeMine</span>
          </h1>

          <p className={styles.subtitle}>
            Sell with a top local professional for just{' '}
            <span className={styles.subtitleAccent}>1.5%</span> listing fee.
          </p>

          <div className={styles.benefits}>
            {['No Obligation', 'No Pressure', '100% Free to Start'].map((t) => (
              <span key={t} className={styles.benefitItem}>
                <CheckCircle /> {t}
              </span>
            ))}
          </div>

          <div className={styles.searchBar}>
            <div className={styles.searchInputWrap}>
              <LocationSearch
                variant="hero"
                placeholder="Enter your property address"
                onSelect={handleSelect}
                enableGeolocation={false}
              />
            </div>
            <button onClick={() => router.push('/sell')} className={styles.ctaButton}>
              <SearchIcon /> Get Matched
            </button>
          </div>
          <p className={styles.helperText}>
            Get matched with top local agents in under 60 seconds.
            <ClockIcon /> It&apos;s fast, free &amp; easy!
          </p>

          <div className={styles.trustCard}>
            <div className="flex -space-x-2 flex-shrink-0">
              {['#0080FF', '#f97316', '#10b981'].map((c, i) => (
                <span
                  key={i}
                  className="w-8 h-8 rounded-full ring-2 ring-white flex items-center justify-center text-[11px] font-bold text-white"
                  style={{ backgroundColor: c }}
                >
                  {['SJ', 'MR', 'LP'][i]}
                </span>
              ))}
              <span className="w-8 h-8 rounded-full ring-2 ring-white bg-[#10233C] flex items-center justify-center text-[10px] font-bold text-white">
                +2K
              </span>
            </div>
            <div className="text-left">
              <p className="text-[13px] font-bold text-gray-900 leading-tight">Trusted by 2,000+ Homeowners</p>
              <span className="text-yellow-400 text-sm tracking-tight">★★★★★</span>
            </div>
          </div>
        </div>

        {/* Bottom stats bar */}
        <div className={styles.statsBar}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.statItem}>
              <span className={`${styles.statIcon} ${s.iconClass}`}>{s.icon}</span>
              <span className={styles.statText}>
                <span className={`${styles.statNumber} ${s.numClass}`}>{s.number}</span>
                <span className={styles.statLabel} style={{ display: 'block' }}>
                  {s.label}
                </span>
                <span className={styles.statSub}>{s.sub}</span>
              </span>
            </div>
          ))}
        </div>

        {showScrollCue && (
          <button
            type="button"
            className={styles.scrollCue}
            onClick={scrollToNext}
            aria-label="Scroll to next section"
          >
            <span className={styles.scrollOrb} aria-hidden="true">
              <svg className={styles.scrollChevron} viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 9l6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className={styles.scrollLabel}>Scroll</span>
          </button>
        )}
      </section>

      {/* Press logos — dark, glowing, infinite-scroll ticker */}
      <div id="press" className="relative w-full overflow-hidden bg-[#0b1c33]">
        {/* Ambient glow orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-16 left-1/4 w-72 h-72 bg-[#1563AF] rounded-full blur-[100px] opacity-20" />
          <div className="absolute -bottom-16 right-1/4 w-72 h-72 bg-[#FEA621] rounded-full blur-[100px] opacity-10" />
        </div>

        <div className="relative py-7">
          <div className="flex items-center justify-center gap-2.5 mb-5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-white/20" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-white/40 uppercase">
              Featured In
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-white/20" />
          </div>

          {/* Edge fades */}
          <div className="absolute top-9 bottom-0 left-0 w-24 bg-gradient-to-r from-[#0b1c33] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-9 bottom-0 right-0 w-24 bg-gradient-to-l from-[#0b1c33] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee">
            {[0, 1].map((dupe) => (
              <div key={dupe} className="flex items-center gap-16 px-8 text-slate-300">
                <div className="flex items-center gap-2 transition-colors hover:text-white">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-current text-[12px] font-extrabold leading-none flex-shrink-0">
                    !
                  </span>
                  <div className="flex flex-col items-start leading-none">
                    <span className="font-extrabold text-[20px]">YAHOO!</span>
                    <span className="text-[10px] font-semibold tracking-[0.18em] mt-0.5">FINANCE</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 transition-colors hover:text-white">
                  <span className="flex items-center justify-center w-5 h-5 rounded-[3px] border-2 border-current text-[11px] font-bold leading-none flex-shrink-0">
                    R
                  </span>
                  <span className="text-[13px] font-bold tracking-wide">
                    REALTOR<sup className="text-[8px]">®</sup>
                  </span>
                </div>

                <div className="flex items-center gap-1.5 transition-colors hover:text-white">
                  <span className="flex items-center justify-center w-5 h-5 rounded-[3px] border-2 border-current text-[11px] font-bold leading-none flex-shrink-0">
                    F
                  </span>
                  <span className="font-serif font-bold text-[24px]">Forbes</span>
                </div>

                <div className="flex items-center gap-1.5 transition-colors hover:text-white">
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="2.5" y="10" width="3" height="8" rx="1.5" transform="rotate(-25 4 14)" opacity="0.55" />
                    <rect x="8" y="6" width="3" height="12" rx="1.5" transform="rotate(-8 9.5 12)" opacity="0.75" />
                    <rect x="13" y="5" width="3" height="13" rx="1.5" opacity="0.9" />
                    <rect x="18" y="6" width="3" height="12" rx="1.5" transform="rotate(10 19.5 12)" />
                  </svg>
                  <span className="font-extrabold italic text-[24px] tracking-tight">NBC</span>
                </div>

                <div className="flex items-center gap-2 transition-colors hover:text-white">
                  <span className="w-3.5 h-3.5 rounded-full bg-current flex-shrink-0" />
                  <span className="font-extrabold text-[18px] tracking-tight">USA TODAY</span>
                </div>

                <div className="flex items-center gap-2 transition-colors hover:text-white">
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" d="M5 3v18" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h13l-3 4 3 4H5" />
                  </svg>
                  <span className="font-serif font-bold text-[18px] tracking-tight">NEW YORK POST</span>
                </div>

                <div className="flex items-center gap-2 transition-colors hover:text-white">
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 16l6-9 4 5 6-8-2 11-4-5-4 6.5z" />
                  </svg>
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold italic text-[20px]">FOX</span>
                    <span className="text-[11px] font-bold tracking-wide">BUSINESS</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
