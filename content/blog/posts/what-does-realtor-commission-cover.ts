import { BlogPost } from '../types';

export const post: BlogPost = {
  slug: 'what-does-realtor-commission-cover',
  metaTitle: 'What Does Realtor Commission Actually Cover in California?',
  metaDescription:
    'Understand what realtor commission pays for and what California home sellers are really getting for the fee.',
  h1: 'What Does Realtor Commission Actually Cover?',
  excerpt:
    "Realtor commission pays for more than a sign in the yard — here's exactly what's included, and why it can still feel too high.",
  category: 'realtor-commissions',
  tags: ['realtor-commissions', 'california-market'],
  authorSlug: 'homemine-editorial',
  publishedAt: '2026-06-12',
  updatedAt: '2026-06-12',
  status: 'published',
  featuredImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
  featured: false,
  popular: false,
  content: [
    {
      type: 'paragraph',
      text: 'When selling a home in California cities like Los Angeles, San Diego, San Francisco, Oakland, or Irvine, commission is one of the least understood costs in the deal.',
    },
    { type: 'paragraph', text: "Most sellers see a percentage but don't see what's behind it." },
    { type: 'heading', level: 2, text: 'What Commission Covers' },
    { type: 'paragraph', text: 'Typically, commission pays for:' },
    {
      type: 'list',
      style: 'bullet',
      items: [
        'Listing your home on the MLS',
        'Pricing strategy and market analysis',
        'Marketing and listing photos',
        'Buyer agent coordination',
        'Offer negotiation',
        'Contract management',
        'Closing support',
      ],
    },
    {
      type: 'paragraph',
      text: 'Many homeowners look into these services early to understand how they compare across different listing models.',
    },
    { type: 'heading', level: 2, text: 'Why It Feels Expensive' },
    { type: 'paragraph', text: 'A big reason commission feels high is because:' },
    {
      type: 'list',
      style: 'bullet',
      items: [
        'Buyers already find homes online',
        'MLS does most of the distribution work',
        'Marketing costs are more standardized now',
      ],
    },
    {
      type: 'paragraph',
      text: 'So sellers sometimes end up paying the same percentage regardless of effort level.',
    },
    {
      type: 'paragraph',
      text: 'Before listing, many homeowners review [Sell Your Home](/sell) to see how much they would actually net.',
    },
    { type: 'heading', level: 2, text: "If You're Getting Ready to Sell" },
    {
      type: 'paragraph',
      text: "If you're planning to put your home on the market, understanding commission is step one in protecting your equity.",
    },
    {
      type: 'ctaInline',
      heading: 'Protect your equity',
      primaryLabel: 'Get Started',
      primaryHref: '/get-started',
    },
  ],
};
