import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/content/blog/types';
import { getCategory } from '@/content/blog/categories';
import { defaultAuthor } from '@/content/blog/authors';

const dateFmt = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

interface ArticleHeaderProps {
  post: BlogPost;
  readingTime: number;
}

export const ArticleHeader: React.FC<ArticleHeaderProps> = ({ post, readingTime }) => {
  const category = getCategory(post.category);

  return (
    <header className="bg-white">
      <div className="container-custom pt-8 pb-6">
        <nav aria-label="Breadcrumb" className="text-sm text-neutral-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/blog" className="hover:text-primary-700">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/blog/category/${category.slug}`} className="hover:text-primary-700">
                {category.label}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-neutral-700 font-medium truncate max-w-[240px] sm:max-w-none" aria-current="page">
              {post.h1}
            </li>
          </ol>
        </nav>

        <Link
          href={`/blog/category/${category.slug}`}
          className="inline-block mt-6 rounded-full bg-primary-50 px-4 py-1.5 text-sm font-bold text-primary-700"
        >
          {category.label}
        </Link>

        <h1 className="mt-4 font-display font-extrabold text-neutral-900 tracking-tight leading-[1.1] text-[clamp(28px,4.5vw,48px)] max-w-4xl">
          {post.h1}
        </h1>

        <div className="mt-6 flex items-center gap-3">
          <Image
            src={defaultAuthor.avatar}
            alt={defaultAuthor.name}
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <div className="text-sm">
            <p className="font-semibold text-neutral-800">{defaultAuthor.name}</p>
            <p className="text-neutral-500">
              {dateFmt(post.publishedAt)} · {readingTime} min read
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom pb-8 md:pb-12">
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_20px_50px_-20px_rgba(15,31,75,0.35)]">
          <Image src={post.featuredImage} alt={post.h1} fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>
    </header>
  );
};

export default ArticleHeader;
