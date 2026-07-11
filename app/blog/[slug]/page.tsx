import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/content/blog';
import { getReadingTime, getHeadingsWithIds } from '@/content/blog/utils';
import { ArticleHeader } from '@/components/blog/ArticleHeader';
import { TableOfContents } from '@/components/blog/TableOfContents';
import { ReadingProgressBar } from '@/components/blog/ReadingProgressBar';
import { ContentRenderer } from '@/components/blog/ContentRenderer';
import { RelatedArticles } from '@/components/blog/RelatedArticles';
import { BlogCTACard } from '@/components/blog/BlogCTACard';

const SITE_URL = 'https://www.homemine.com';

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: 'article',
      url,
      images: [{ url: post.featuredImage }],
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.featuredImage],
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const readingTime = getReadingTime(post);
  const headings = getHeadingsWithIds(post);
  const related = getRelatedPosts(post, 3);
  const faqBlock = post.content.find((b) => b.type === 'faq');
  const url = `${SITE_URL}/blog/${post.slug}`;

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.h1,
    description: post.metaDescription,
    image: post.featuredImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Organization', name: 'HomeMine Editorial Team' },
    publisher: {
      '@type': 'Organization',
      name: 'HomeMine',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/Homeminelogo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 2, name: post.h1, item: url },
    ],
  };

  const faqSchema =
    faqBlock && faqBlock.type === 'faq'
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqBlock.items.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }
      : null;

  return (
    <div className="bg-white">
      <ReadingProgressBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <ArticleHeader post={post} readingTime={readingTime} />

      <div className="container-custom pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-12">
          <ContentRenderer content={post.content} />
          <TableOfContents headings={headings} />
        </div>

        <div className="content-custom mt-12 space-y-16">
          <BlogCTACard />
          <RelatedArticles posts={related} />
        </div>
      </div>
    </div>
  );
}
