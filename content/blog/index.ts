import { BlogPost, CategorySlug, PostSummary } from './types';
import { getReadingTime } from './utils';

import { post as howMuchRealtorsCharge } from './posts/how-much-realtors-charge-sell-house';
import { post as is15PercentWorthIt } from './posts/is-1-5-percent-listing-fee-worth-it';
import { post as howMuchSaveLowCommission } from './posts/how-much-save-low-commission-realtor';
import { post as traditionalVsLowCommission } from './posts/traditional-vs-low-commission-realtor';
import { post as whatDoesCommissionCover } from './posts/what-does-realtor-commission-cover';
import { post as hiddenCosts } from './posts/hidden-costs-selling-home-california';
import { post as canYouNegotiate } from './posts/can-you-negotiate-realtor-fees';
import { post as saveThousandsNoSacrifice } from './posts/how-sellers-save-thousands-without-sacrificing-service';
import { post as whyChargeLessDeliverMore } from './posts/why-realtors-charge-less-still-deliver-more';
import { post as howToSellWithoutOverpaying } from './posts/how-to-sell-home-without-overpaying-fees';

const ALL_POSTS: BlogPost[] = [
  howMuchRealtorsCharge,
  is15PercentWorthIt,
  howMuchSaveLowCommission,
  traditionalVsLowCommission,
  whatDoesCommissionCover,
  hiddenCosts,
  canYouNegotiate,
  saveThousandsNoSacrifice,
  whyChargeLessDeliverMore,
  howToSellWithoutOverpaying,
];

function toSummary(post: BlogPost): PostSummary {
  return {
    slug: post.slug,
    title: post.h1,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags,
    authorSlug: post.authorSlug,
    publishedAt: post.publishedAt,
    featuredImage: post.featuredImage,
    featured: !!post.featured,
    popular: !!post.popular,
    readingTime: getReadingTime(post),
  };
}

function byRecency(a: { publishedAt: string }, b: { publishedAt: string }): number {
  return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
}

export function getAllPosts(): BlogPost[] {
  return ALL_POSTS.filter((p) => p.status === 'published').sort(byRecency);
}

export function getPostSummaries(): PostSummary[] {
  return getAllPosts().map(toSummary);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return ALL_POSTS.find((p) => p.slug === slug && p.status === 'published');
}

export function getPostsByCategory(category: CategorySlug): PostSummary[] {
  return getPostSummaries().filter((p) => p.category === category || p.tags.includes(category));
}

export function getFeaturedPosts(limit = 3): PostSummary[] {
  return getPostSummaries().filter((p) => p.featured).slice(0, limit);
}

export function getPopularPosts(limit = 4): PostSummary[] {
  return getPostSummaries().filter((p) => p.popular).slice(0, limit);
}

export function getRecentPosts(limit = 6): PostSummary[] {
  return getPostSummaries().slice(0, limit);
}

/**
 * Ranks by shared category/tags, then recency. Backfills with featured/recent
 * posts when a post has fewer than `limit` real matches so no article ships
 * with a thin related-articles section.
 */
export function getRelatedPosts(post: BlogPost, limit = 3): PostSummary[] {
  const summaries = getPostSummaries().filter((p) => p.slug !== post.slug);

  const scored = summaries
    .map((p) => {
      let score = 0;
      if (p.category === post.category) score += 2;
      score += p.tags.filter((t) => post.tags.includes(t)).length;
      return { post: p, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || new Date(b.post.publishedAt).getTime() - new Date(a.post.publishedAt).getTime())
    .map((entry) => entry.post);

  if (scored.length >= limit) {
    return scored.slice(0, limit);
  }

  const fallback = summaries
    .filter((p) => !scored.some((s) => s.slug === p.slug))
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || byRecency(a, b));

  return [...scored, ...fallback].slice(0, limit);
}

export function searchPosts(query: string): PostSummary[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return getPostSummaries().filter(
    (p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q))
  );
}
