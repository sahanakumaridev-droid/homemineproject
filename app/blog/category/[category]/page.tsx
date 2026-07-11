import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categories, getCategory } from '@/content/blog/categories';
import { getPostsByCategory } from '@/content/blog';
import { CategoryFilterPills } from '@/components/blog/CategoryFilterPills';
import { ArticleGrid } from '@/components/blog/ArticleGrid';
import { CategorySlug } from '@/content/blog/types';

const SITE_URL = 'https://www.homemine.com';

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const category = categories.find((c) => c.slug === params.category);
  if (!category) return {};

  const title = `${category.label} | HomeMine Blog`;
  const url = `${SITE_URL}/blog/category/${category.slug}`;

  return {
    title,
    description: category.description,
    alternates: { canonical: url },
    openGraph: { title, description: category.description, type: 'website', url },
  };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const isValid = categories.some((c) => c.slug === params.category);
  if (!isValid) notFound();

  const category = getCategory(params.category as CategorySlug);
  const posts = getPostsByCategory(category.slug);

  return (
    <div className="bg-neutral-50">
      <section className="bg-gradient-to-br from-primary-800 via-primary-700 to-primary-600 py-14 md:py-20 text-center">
        <div className="container-custom">
          <h1 className="font-display font-extrabold text-white tracking-tight leading-[1.1] text-[clamp(28px,4.5vw,48px)]">
            {category.label}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-primary-100 text-lg">{category.description}</p>
        </div>
      </section>

      <div className="container-custom py-10">
        <CategoryFilterPills active={category.slug} />
      </div>

      <section className="container-custom pb-20">
        <ArticleGrid
          posts={posts}
          emptyMessage={`No articles in ${category.label} yet — check back soon.`}
        />
      </section>
    </div>
  );
}
