import React from 'react';
import { PostSummary } from '@/content/blog/types';
import { BlogCard } from './BlogCard';

interface ArticleGridProps {
  heading?: string;
  subheading?: string;
  posts: PostSummary[];
  priorityFirst?: boolean;
  emptyMessage?: string;
}

export const ArticleGrid: React.FC<ArticleGridProps> = ({
  heading,
  subheading,
  posts,
  priorityFirst = false,
  emptyMessage = 'No articles found.',
}) => {
  return (
    <div>
      {heading && (
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-extrabold text-neutral-900 text-[clamp(24px,3vw,34px)] leading-tight">
              {heading}
            </h2>
            {subheading && <p className="mt-2 text-neutral-500">{subheading}</p>}
          </div>
        </div>
      )}

      {posts.length === 0 ? (
        <p className="text-neutral-500 py-12 text-center">{emptyMessage}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post, i) => (
            <BlogCard key={post.slug} post={post} priority={priorityFirst && i === 0} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ArticleGrid;
