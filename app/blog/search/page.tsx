import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { SearchResults } from '@/components/blog/SearchResults';

export const metadata: Metadata = {
  title: 'Search Articles | HomeMine Blog',
  description: 'Search HomeMine’s California real estate blog for commission, selling cost, and net proceeds guidance.',
};

export default function BlogSearchPage() {
  return (
    <div className="bg-neutral-50 min-h-[60vh]">
      <Suspense fallback={<div className="container-custom py-24 text-center text-neutral-400">Loading…</div>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}
