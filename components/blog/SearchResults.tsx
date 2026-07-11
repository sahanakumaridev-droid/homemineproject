'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { searchPosts, getRecentPosts } from '@/content/blog';
import { BlogSearchBar } from './BlogSearchBar';
import { ArticleGrid } from './ArticleGrid';

export const SearchResults: React.FC = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const results = query ? searchPosts(query) : [];

  return (
    <div className="container-custom py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="font-display font-extrabold text-neutral-900 text-[clamp(28px,4vw,42px)] leading-tight">
          Search Articles
        </h1>
        <p className="mt-3 text-neutral-500">Find guidance on commissions, selling costs, and net proceeds.</p>
        <div className="mt-8">
          <BlogSearchBar initialQuery={query} autoFocus />
        </div>
      </div>

      {query ? (
        <ArticleGrid
          heading={`Results for "${query}"`}
          posts={results}
          emptyMessage={`No articles matched "${query}". Try a different term.`}
        />
      ) : (
        <ArticleGrid heading="Recent Articles" posts={getRecentPosts(6)} />
      )}
    </div>
  );
};

export default SearchResults;
