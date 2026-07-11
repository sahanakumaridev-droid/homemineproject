import { BlogPost } from '../types';

export const post: BlogPost = {
  slug: 'how-much-realtors-charge-sell-house',
  metaTitle: 'How Much Realtors Charge to Sell a House in 2026 (California Guide)',
  metaDescription:
    'Break down realtor commission costs in California in 2026 and what home sellers actually pay in cities like Los Angeles, San Diego, and San Jose.',
  h1: 'How Much Do Realtors Charge to Sell a House in 2026?',
  excerpt:
    'Realtor commission in California still runs 5%–6% in 2026 — see the typical split, what it costs on a $900K home, and how sellers are cutting fees.',
  category: 'realtor-commissions',
  tags: ['realtor-commissions', 'california-market'],
  authorSlug: 'homemine-editorial',
  publishedAt: '2026-05-18',
  updatedAt: '2026-05-18',
  status: 'published',
  featuredImage: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
  featured: true,
  popular: false,
  content: [
    {
      type: 'paragraph',
      text: 'Selling a home in California cities like Los Angeles, San Diego, San Jose, Sacramento, Oakland, and Irvine still comes with one of the biggest costs in the deal: realtor commission.',
    },
    {
      type: 'paragraph',
      text: "In 2026, the structure hasn't changed much, but sellers now have way more flexibility and more ways to cut fees without cutting service.",
    },
    { type: 'heading', level: 2, text: 'Typical Commission in California' },
    { type: 'paragraph', text: 'Most home sales still follow the standard split:' },
    {
      type: 'list',
      style: 'bullet',
      items: ['Listing agent: 2.5%–3%', 'Buyer agent: 2.5%–3%', 'Total: 5%–6%'],
    },
    {
      type: 'calloutBox',
      variant: 'stat',
      title: 'What that costs on a $900,000 home',
      text: "On a $900,000 home in places like Los Angeles or San Diego, that's $45,000–$54,000 gone right off the top.",
      stats: [{ label: 'Total commission (5%–6%)', value: '$45,000–$54,000' }],
    },
    {
      type: 'paragraph',
      text: "That's why a lot of homeowners now start checking options early before they list, especially platforms that show lower listing fee structures upfront.",
    },
    { type: 'calculatorEmbed', calculator: 'commission', heading: "See what you'd actually pay" },
    { type: 'heading', level: 2, text: 'Why This Hits Sellers Hard' },
    {
      type: 'paragraph',
      text: "In hot California markets, homes move fast, but commission doesn't scale down with effort. Whether your home sells in 5 days or 50, the percentage is usually the same.",
    },
    {
      type: 'paragraph',
      text: "That's pushing sellers in places like San Jose, Irvine, and San Francisco to rethink what they're actually paying for.",
    },
    {
      type: 'paragraph',
      text: "Before listing, many homeowners run the numbers through [Sell Your Home](/sell) to see what they'd actually walk away with.",
    },
    { type: 'heading', level: 2, text: "What's Changing in 2026" },
    { type: 'paragraph', text: 'More sellers are now going with:' },
    {
      type: 'list',
      style: 'bullet',
      items: ['Lower listing fees', 'Negotiated commissions', 'Full-service but reduced-cost broker models'],
    },
    {
      type: 'paragraph',
      text: 'This shift is showing up across Los Angeles, San Diego, and Oakland, where equity levels are high and every percentage point matters.',
    },
    { type: 'heading', level: 2, text: "If You're Thinking About Selling" },
    {
      type: 'paragraph',
      text: "If you're planning to list your home in California, commission is not something to leave for later in the process. It directly changes your final payout.",
    },
    {
      type: 'ctaInline',
      heading: 'Ready to see your numbers?',
      subtext: "Start here if you're ready to move forward.",
      primaryLabel: 'Get Started',
      primaryHref: '/get-started',
      secondaryLabel: 'Sell Your Home',
      secondaryHref: '/sell',
    },
  ],
};
