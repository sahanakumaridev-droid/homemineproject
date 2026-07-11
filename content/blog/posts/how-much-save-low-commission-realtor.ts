import { BlogPost } from '../types';

export const post: BlogPost = {
  slug: 'how-much-save-low-commission-realtor',
  metaTitle: 'How Much Can You Save With a Low Commission Realtor in California?',
  metaDescription:
    'Learn how much California homeowners can save using low commission realtors compared to traditional 5–6% commission structures.',
  h1: 'How Much Can You Save With a Low Commission Realtor?',
  excerpt:
    'On an $800,000 home, a low commission realtor can save California sellers up to $28,000 versus the traditional 5% structure.',
  category: 'realtor-commissions',
  tags: ['realtor-commissions', 'selling-costs', 'california-market'],
  authorSlug: 'homemine-editorial',
  publishedAt: '2026-06-01',
  updatedAt: '2026-06-01',
  status: 'published',
  featuredImage: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80',
  featured: false,
  popular: true,
  content: [
    {
      type: 'paragraph',
      text: "If you're selling a home in California cities like Los Angeles, San Diego, San Jose, Fresno, or Sacramento, commission is one of the biggest cuts from your profit.",
    },
    { type: 'paragraph', text: "Most people don't realize how fast it adds up." },
    { type: 'heading', level: 2, text: 'Real Savings Example' },
    {
      type: 'calloutBox',
      variant: 'stat',
      title: 'On an $800,000 home',
      stats: [
        { label: 'Home price', value: '$800,000' },
        { label: 'Traditional commission (5%)', value: '$40,000' },
        { label: 'Low commission option (1.5%–2%)', value: '$12,000–$16,000' },
      ],
      text: "That's up to $28,000 back in your pocket.",
    },
    {
      type: 'paragraph',
      text: 'Many sellers run these numbers early using [Sell Your Home](/sell) before they even talk to an agent.',
    },
    { type: 'calculatorEmbed', calculator: 'commission', heading: 'Run your own numbers' },
    { type: 'heading', level: 2, text: 'Why It Actually Matters' },
    { type: 'paragraph', text: "That savings isn't just a number on paper. It affects:" },
    {
      type: 'list',
      style: 'bullet',
      items: ['Your next down payment', 'Moving costs', 'Debt payoff', 'Cash reserves'],
    },
    { type: 'paragraph', text: 'In expensive areas like Los Angeles and San Jose, it gets even bigger.' },
    { type: 'heading', level: 2, text: "What Doesn't Change" },
    { type: 'paragraph', text: 'Even with lower commissions, sellers still get:' },
    {
      type: 'list',
      style: 'bullet',
      items: ['MLS listing exposure', 'Full agent support', 'Negotiation help', 'Transaction handling'],
    },
    { type: 'paragraph', text: "So you're not losing service, just cutting waste." },
    { type: 'heading', level: 2, text: "If You're Ready to Sell" },
    {
      type: 'paragraph',
      text: "If your home is going on the market soon, this is the moment to lock in your strategy.",
    },
    {
      type: 'ctaInline',
      heading: 'Lock in your selling strategy',
      primaryLabel: 'Get Started',
      primaryHref: '/get-started',
    },
  ],
};
