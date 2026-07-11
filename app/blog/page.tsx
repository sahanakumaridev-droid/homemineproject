import React from 'react';
import { BlogHero } from '@/components/blog/BlogHero';
import { CategoryFilterPills } from '@/components/blog/CategoryFilterPills';
import { ArticleGrid } from '@/components/blog/ArticleGrid';
import { SavingsWidget } from '@/components/blog/SavingsWidget';
import { getFeaturedPosts, getPopularPosts, getRecentPosts } from '@/content/blog';

export default function BlogHomePage() {
  const featured = getFeaturedPosts();
  const popular = getPopularPosts();
  const recent = getRecentPosts(6);

  return (
    <div className="bg-neutral-50">
      <BlogHero />

      <div className="container-custom py-10">
        <CategoryFilterPills />
      </div>

      <section className="container-custom pb-16">
        <ArticleGrid heading="Featured Articles" posts={featured} priorityFirst />
      </section>

      <section className="container-custom pb-16">
        <div className="max-w-3xl mx-auto">
          <SavingsWidget />
        </div>
      </section>

      <section className="container-custom pb-16">
        <ArticleGrid heading="Most Popular" posts={popular} />
      </section>

      <section className="container-custom pb-20">
        <ArticleGrid heading="Recent Articles" posts={recent} />
      </section>
    </div>
  );
}
