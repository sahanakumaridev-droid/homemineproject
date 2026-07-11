import { Category, CategorySlug } from './types';

export const categories: Category[] = [
  {
    slug: 'realtor-commissions',
    label: 'Realtor Commissions',
    description: 'What agents charge, how commission splits work, and where it’s negotiable.',
  },
  {
    slug: 'selling-costs',
    label: 'Selling Costs',
    description: 'Listing fees, hidden costs, and everything that comes out of your proceeds.',
  },
  {
    slug: 'home-selling-tips',
    label: 'Home Selling Tips',
    description: 'Strategy for pricing, prepping, and selling without leaving money on the table.',
  },
  {
    slug: 'california-market',
    label: 'California Market',
    description: 'Insights specific to Los Angeles, San Diego, San Jose, and other CA metros.',
  },
  {
    slug: 'net-proceeds',
    label: 'Net Proceeds',
    description: 'What you actually walk away with after commission, payoff, and closing costs.',
  },
];

export function getCategory(slug: CategorySlug): Category {
  const category = categories.find((c) => c.slug === slug);
  if (!category) {
    throw new Error(`Unknown blog category: ${slug}`);
  }
  return category;
}
