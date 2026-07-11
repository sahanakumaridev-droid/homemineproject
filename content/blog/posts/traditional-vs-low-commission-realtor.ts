import { BlogPost } from '../types';

export const post: BlogPost = {
  slug: 'traditional-vs-low-commission-realtor',
  metaTitle: 'Traditional Realtor vs Low Commission Realtor in California',
  metaDescription:
    'Compare traditional realtors vs low commission models in California and see how sellers keep more profit at closing.',
  h1: 'Traditional Realtor vs Low Commission Realtor',
  excerpt:
    'Traditional 5%–6% commission vs. a 1.5%–2% low commission model — a side-by-side look at what California sellers actually keep.',
  category: 'realtor-commissions',
  tags: ['realtor-commissions', 'selling-costs'],
  authorSlug: 'homemine-editorial',
  publishedAt: '2026-06-08',
  updatedAt: '2026-06-08',
  status: 'published',
  featuredImage: 'https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=1200&q=80',
  featured: false,
  popular: true,
  content: [
    {
      type: 'paragraph',
      text: "If you're selling a home in California cities like Los Angeles, San Diego, San Jose, or Irvine, you'll usually face two options: traditional commission or low commission listing models.",
    },
    { type: 'paragraph', text: 'The difference mostly comes down to how much you pay at closing.' },
    {
      type: 'comparisonTable',
      caption: 'Traditional vs. low commission model',
      columns: ['', 'Traditional', 'Low Commission'],
      rows: [
        ['Total commission', '5%–6%', '1.5%–2%'],
        ['Brokerage structure', 'Standard', 'Streamlined'],
        ['Service level', 'Full-service listing', 'Full agent support'],
        ['MLS exposure', 'Yes', 'Yes'],
        ['Seller cost', 'Higher', 'Lower'],
      ],
    },
    { type: 'paragraph', text: 'Many sellers start comparing these options before deciding how to list.' },
    { type: 'heading', level: 2, text: 'Cost Example' },
    {
      type: 'calloutBox',
      variant: 'stat',
      title: 'Home in Irvine at $900,000',
      stats: [
        { label: 'Traditional', value: '~$45,000' },
        { label: 'Low commission', value: '~$13,500–$18,000' },
      ],
      text: "That gap can easily change your entire financial outcome.",
    },
    { type: 'heading', level: 2, text: 'What Sellers Should Focus On' },
    { type: 'paragraph', text: "At the end of the day, it's not about the label of the agent. It's about:" },
    { type: 'quote', text: 'How much do I actually walk away with?' },
    {
      type: 'paragraph',
      text: 'Before listing, many homeowners check [Sell Your Home](/sell) to run real numbers.',
    },
    { type: 'heading', level: 2, text: "If You're Thinking of Selling" },
    {
      type: 'paragraph',
      text: "If you're planning to list, don't wait until you're already committed to an agent to compare costs.",
    },
    {
      type: 'ctaInline',
      heading: 'Compare your commission options',
      primaryLabel: 'Get Started',
      primaryHref: '/get-started',
    },
  ],
};
