'use client';

import React from 'react';

const TESTIMONIALS = [
  {
    id: '1',
    name: 'Sarah Johnson',
    location: 'Sacramento, CA',
    result: 'Saved $9,200',
    quote: 'Three offers in the first week, closed $15K over asking. The 1.5% fee saved me over $9,000.',
    avatar: 'SJ',
    avatarColor: '#1563AF',
    platform: 'Google',
  },
  {
    id: '2',
    name: 'Marcus Rivera',
    location: 'Riverside, CA',
    result: 'Saved $7,500',
    quote: 'My agent guided me through every step. Got me $12K more than I expected. Will recommend to everyone.',
    avatar: 'MR',
    avatarColor: '#f97316',
    platform: 'Zillow',
  },
  {
    id: '3',
    name: 'Linda & Tom Parker',
    location: 'San Diego, CA',
    result: 'Saved $11,000',
    quote: 'A top producer relisted, reshot the photos, and sold our home in under a month. Commission savings were a bonus.',
    avatar: 'LP',
    avatarColor: '#10b981',
    platform: 'Google',
  },
  {
    id: '4',
    name: 'James & Kim Chen',
    location: 'Fresno, CA',
    result: 'Saved $8,400',
    quote: 'Skeptical a 1.5% agent could outperform the big names — proven completely wrong. Multiple offers, clean close.',
    avatar: 'JK',
    avatarColor: '#8b5cf6',
    platform: 'Trustpilot',
  },
  {
    id: '5',
    name: 'Patricia Nguyen',
    location: 'Los Angeles, CA',
    result: 'Saved $13,500',
    quote: 'Closed $20K over asking and saved $13,500 on commission. Smooth from start to finish. Highly recommend.',
    avatar: 'PN',
    avatarColor: '#ec4899',
    platform: 'Google',
  },
  {
    id: '6',
    name: 'Robert & Amy Wilson',
    location: 'Oakland, CA',
    result: 'Saved $10,200',
    quote: 'Buyers were lined up before we even listed. Full-price offer within two weeks. The 1.5% fee is a game-changer.',
    avatar: 'RW',
    avatarColor: '#0ea5e9',
    platform: 'Zillow',
  },
];

// ── Platform icons ──────────────────────────────────────────────
const GoogleIcon = () => (
  <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const ZillowIcon = () => (
  <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="#006AFF">
    <path d="M12 2L2 9.5V22h8v-6h4v6h8V9.5L12 2zm0 3.2L20 11v9h-4v-6H8v6H4V11L12 5.2z" />
  </svg>
);

const TrustpilotIcon = () => (
  <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="#00B67A">
    <path d="M12 2l2.9 8.9H23l-7.5 5.5 2.9 8.9L12 20l-6.4 5.3 2.9-8.9L1 11h8.1z" />
  </svg>
);

const platformMeta: Record<string, { Icon: React.FC }> = {
  Google: { Icon: GoogleIcon },
  Zillow: { Icon: ZillowIcon },
  Trustpilot: { Icon: TrustpilotIcon },
};

const StarRow = () => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} className="w-3.5 h-3.5 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
);

interface T {
  id: string; name: string; location: string; result: string;
  quote: string; avatar: string; avatarColor: string; platform: string;
}

const Card = ({ t }: { t: T }) => {
  const { Icon } = platformMeta[t.platform] ?? platformMeta.Google;
  return (
    <div className="w-[300px] flex-shrink-0 rounded-2xl bg-white ring-1 ring-black/[0.06] shadow-sm hover:shadow-lg transition-shadow duration-300 p-4">
      <div className="flex items-center justify-between mb-2.5">
        <StarRow />
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gray-400">
          <Icon /> Verified
        </span>
      </div>
      <p className="text-gray-700 text-[13px] leading-relaxed mb-3">{t.quote}</p>
      <div className="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-extrabold flex-shrink-0"
            style={{ backgroundColor: t.avatarColor }}
          >
            {t.avatar}
          </span>
          <div className="min-w-0">
            <p className="text-[12px] font-bold text-gray-900 leading-tight truncate">{t.name}</p>
            <p className="text-[10px] text-gray-400 truncate">{t.location}</p>
          </div>
        </div>
        <span className="text-[11px] font-bold text-emerald-600 whitespace-nowrap">{t.result}</span>
      </div>
    </div>
  );
};

// ── Main section ─────────────────────────────────────────────────
export const Testimonials: React.FC = () => (
  <section
    id="testimonials"
    className="relative py-12 md:py-14 overflow-hidden bg-gradient-to-b from-white via-primary-50/30 to-white"
  >
    {/* Ambient gradient glow */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-1/4 w-[520px] h-[280px] bg-primary-200/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[520px] h-[280px] bg-accent-200/30 rounded-full blur-[120px]" />
    </div>

    <div className="container-custom relative">
      {/* Compact header row */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-accent-50 text-accent-600">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </span>
            <span className="text-[11px] font-bold tracking-[0.15em] text-accent-600 uppercase">Reviews</span>
          </div>
          <h2 className="font-display font-extrabold text-gray-900 leading-[1.1] tracking-tight text-[clamp(24px,3vw,38px)]">
            Thousands of happy sellers.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-accent-600">
              Millions saved.
            </span>
          </h2>
        </div>

        {/* Compact rating cluster */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="text-center">
            <p className="text-[34px] font-extrabold text-gray-900 leading-none tabular-nums">4.7</p>
            <div className="flex justify-center mt-1"><StarRow /></div>
            <p className="text-[10px] text-gray-400 mt-1">1,000+ reviews</p>
          </div>
          <div className="h-12 w-px bg-gray-200" />
          <div className="flex flex-col gap-1.5">
            {(['Google', 'Zillow', 'Trustpilot'] as const).map((p) => {
              const { Icon } = platformMeta[p];
              return (
                <span key={p} className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-600">
                  <Icon /> {p}
                  <span className="text-amber-400 text-[10px]">★ 4.7</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>

    {/* Single-row infinite marquee */}
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
      <div className="flex w-max animate-marquee gap-4 px-4">
        {[0, 1].map((dupe) => (
          <div key={dupe} className="flex gap-4">
            {TESTIMONIALS.map((t) => <Card key={`${dupe}-${t.id}`} t={t} />)}
          </div>
        ))}
      </div>
    </div>

    {/* Slim inline stat strip */}
    <div className="container-custom relative mt-7">
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-center">
        {[
          { value: '$7,000+', label: 'avg. seller savings', color: 'text-accent-600' },
          { value: '98%', label: 'satisfaction rate', color: 'text-emerald-600' },
          { value: '21 days', label: 'avg. days to close', color: 'text-primary-600' },
        ].map((s, i) => (
          <React.Fragment key={s.label}>
            {i > 0 && <span className="hidden sm:block h-5 w-px bg-gray-200" />}
            <div className="inline-flex items-baseline gap-2">
              <span className={`text-2xl font-extrabold tabular-nums ${s.color}`}>{s.value}</span>
              <span className="text-sm text-gray-500">{s.label}</span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
