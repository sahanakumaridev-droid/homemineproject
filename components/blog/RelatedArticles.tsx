import React from 'react';
import { PostSummary } from '@/content/blog/types';
import { BlogCard } from './BlogCard';

interface RelatedArticlesProps {
  posts: PostSummary[];
}

export const RelatedArticles: React.FC<RelatedArticlesProps> = ({ posts }) => {
  if (posts.length === 0) return null;

  return (
    <section className="border-t border-neutral-100 pt-10 mt-4">
      <h2 className="font-display font-extrabold text-neutral-900 text-2xl mb-6">Related Articles</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
};

export default RelatedArticles;
