export type CategorySlug =
  | 'selling-costs'
  | 'realtor-commissions'
  | 'home-selling-tips'
  | 'california-market'
  | 'net-proceeds';

export interface Category {
  slug: CategorySlug;
  label: string;
  description: string;
}

export interface Author {
  slug: string;
  name: string;
  bio: string;
  avatar: string;
}

export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'list'; style: 'bullet' | 'number'; items: string[] }
  | {
      type: 'calloutBox';
      variant: 'info' | 'stat' | 'highlight' | 'warning';
      title?: string;
      text?: string;
      stats?: { label: string; value: string }[];
    }
  | {
      type: 'comparisonTable';
      caption?: string;
      columns: string[];
      rows: string[][];
    }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'calculatorEmbed'; calculator: 'commission' | 'netProceeds'; heading?: string }
  | {
      type: 'ctaInline';
      heading: string;
      subtext?: string;
      primaryLabel: string;
      primaryHref: string;
      secondaryLabel?: string;
      secondaryHref?: string;
    }
  | { type: 'faq'; items: { question: string; answer: string }[] };

export interface HeadingBlockWithId {
  level: 2 | 3;
  text: string;
  id: string;
}

export interface BlogPost {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  excerpt: string;
  category: CategorySlug;
  tags: CategorySlug[];
  authorSlug: string;
  publishedAt: string; // ISO date
  updatedAt: string; // ISO date
  status: 'draft' | 'published';
  featuredImage: string;
  featured?: boolean;
  popular?: boolean;
  content: ContentBlock[];
}

export interface PostSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  tags: CategorySlug[];
  authorSlug: string;
  publishedAt: string;
  featuredImage: string;
  featured: boolean;
  popular: boolean;
  readingTime: number;
}
