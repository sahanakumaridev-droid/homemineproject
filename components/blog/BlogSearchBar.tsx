'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

interface BlogSearchBarProps {
  initialQuery?: string;
  autoFocus?: boolean;
}

export const BlogSearchBar: React.FC<BlogSearchBarProps> = ({ initialQuery = '', autoFocus = false }) => {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/blog/search?q=${encodeURIComponent(q)}` : '/blog/search');
  };

  return (
    <form onSubmit={handleSubmit} role="search" className="relative w-full max-w-xl mx-auto">
      <label htmlFor="blog-search" className="sr-only">
        Search articles
      </label>
      <svg
        className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5A6.5 6.5 0 114 10.5a6.5 6.5 0 0113 0z" />
      </svg>
      <input
        id="blog-search"
        type="search"
        value={query}
        autoFocus={autoFocus}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search commissions, selling costs, net proceeds…"
        className="w-full rounded-full bg-white pl-12 pr-28 py-4 text-base text-neutral-800 shadow-[0_10px_30px_rgba(16,35,60,0.08)] ring-1 ring-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 placeholder:text-neutral-400"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-accent-500 hover:bg-accent-600 text-white text-sm font-bold px-5 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
      >
        Search
      </button>
    </form>
  );
};

export default BlogSearchBar;
