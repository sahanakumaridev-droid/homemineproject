import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PostSummary } from '@/content/blog/types';
import { getCategory } from '@/content/blog/categories';
import { defaultAuthor } from '@/content/blog/authors';

const dateFmt = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

interface BlogCardProps {
  post: PostSummary;
  priority?: boolean;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, priority = false }) => {
  const category = getCategory(post.category);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(16,35,60,0.08)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(16,35,60,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
    >
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-100">
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-primary-700 shadow-sm backdrop-blur-sm">
          {category.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold text-neutral-400">{post.readingTime} min read</p>
        <h3 className="mt-2 font-display font-bold text-lg leading-snug text-neutral-900 group-hover:text-primary-700 transition-colors">
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-neutral-500 leading-relaxed line-clamp-3">{post.excerpt}</p>

        <div className="mt-5 flex items-center justify-between pt-4 border-t border-neutral-100">
          <div className="flex items-center gap-2">
            <Image
              src={defaultAuthor.avatar}
              alt={defaultAuthor.name}
              width={24}
              height={24}
              className="rounded-full object-cover"
            />
            <div className="leading-tight">
              <p className="text-xs font-semibold text-neutral-700">{defaultAuthor.name}</p>
              <p className="text-[11px] text-neutral-400">{dateFmt(post.publishedAt)}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-bold text-accent-600 group-hover:gap-1.5 transition-all">
            Read
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
