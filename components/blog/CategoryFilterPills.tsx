import React from 'react';
import Link from 'next/link';
import { categories } from '@/content/blog/categories';
import { CategorySlug } from '@/content/blog/types';

interface CategoryFilterPillsProps {
  active?: CategorySlug;
}

export const CategoryFilterPills: React.FC<CategoryFilterPillsProps> = ({ active }) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <Link
        href="/blog"
        className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
          !active ? 'bg-primary-600 text-white' : 'bg-white text-neutral-600 ring-1 ring-neutral-200 hover:bg-neutral-50'
        }`}
      >
        All Articles
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          href={`/blog/category/${cat.slug}`}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
            active === cat.slug
              ? 'bg-primary-600 text-white'
              : 'bg-white text-neutral-600 ring-1 ring-neutral-200 hover:bg-neutral-50'
          }`}
        >
          {cat.label}
        </Link>
      ))}
    </div>
  );
};

export default CategoryFilterPills;
