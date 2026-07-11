import { BlogPost } from '../types';

export const post: BlogPost = {
  slug: 'is-1-5-percent-listing-fee-worth-it',
  metaTitle: 'Is a 1.5% Listing Fee Worth It in California?',
  metaDescription:
    'See how a 1.5% listing fee compares to traditional real estate commissions and how much California sellers can actually save.',
  h1: 'Is a 1.5% Listing Fee Worth It?',
  excerpt:
    'See exactly how a 1.5% listing fee stacks up against a traditional 3% commission in California — and what sellers still get for less.',
  category: 'selling-costs',
  tags: ['selling-costs', 'realtor-commissions', 'california-market'],
  authorSlug: 'homemine-editorial',
  publishedAt: '2026-05-25',
  updatedAt: '2026-05-25',
  status: 'published',
  featuredImage: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80',
  featured: false,
  popular: true,
  content: [
    {
      type: 'paragraph',
      text: 'Homeowners selling in California cities like Los Angeles, San Diego, San Jose, Irvine, and Oakland are starting to pay closer attention to listing fees.',
    },
    {
      type: 'paragraph',
      text: 'A 1.5% listing fee is getting a lot of attention because it changes the math in a big way.',
    },
    { type: 'heading', level: 2, text: 'What the Numbers Look Like' },
    { type: 'paragraph', text: 'On a $1,000,000 home:' },
    {
      type: 'calloutBox',
      variant: 'stat',
      title: 'On a $1,000,000 home',
      stats: [
        { label: 'Traditional listing fee (3%)', value: '$30,000' },
        { label: '1.5% listing fee', value: '$15,000' },
      ],
      text: "That's $15,000 staying in your pocket instead of going to commission.",
    },
    { type: 'paragraph', text: 'A lot of sellers check this breakdown first before deciding how to list.' },
    { type: 'heading', level: 2, text: 'What You Still Get' },
    { type: 'paragraph', text: 'Even at a lower fee, sellers still get full support:' },
    {
      type: 'list',
      style: 'bullet',
      items: [
        'MLS exposure across California',
        'Pricing guidance based on real comps',
        'Marketing and listing prep',
        'Offer negotiation',
        'Closing support',
      ],
    },
    { type: 'paragraph', text: 'So the service stays intact, but the cost drops.' },
    { type: 'heading', level: 2, text: 'Where It Matters Most' },
    { type: 'paragraph', text: 'This model hits hardest in high-value areas like:' },
    {
      type: 'list',
      style: 'bullet',
      items: ['Los Angeles', 'San Diego', 'San Jose', 'Irvine', 'San Francisco'],
    },
    { type: 'paragraph', text: 'In these markets, even a small percentage shift can mean tens of thousands.' },
    {
      type: 'paragraph',
      text: 'Before listing, sellers often compare scenarios through [Sell Your Home](/sell) to see real net proceeds.',
    },
    { type: 'heading', level: 2, text: "If You're Getting Ready to Sell" },
    {
      type: 'paragraph',
      text: "If your home is about to hit the market, don't wait until you've already signed with an agent to look at fees.",
    },
    {
      type: 'ctaInline',
      heading: 'Compare your listing fee options',
      primaryLabel: 'Get Started',
      primaryHref: '/get-started',
    },
  ],
};
