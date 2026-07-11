import type { Metadata } from 'next';
import { MobileStickyCTA } from '@/components/blog/MobileStickyCTA';

export const metadata: Metadata = {
  title: 'California Real Estate Blog | HomeMine',
  description:
    "Learn how to sell your home smarter, reduce commission costs, and keep more of your equity — insights for California home sellers.",
  alternates: { canonical: 'https://www.homemine.com/blog' },
  openGraph: {
    title: 'California Real Estate Blog | HomeMine',
    description: 'Learn how to sell your home smarter, reduce commission costs, and keep more of your equity.',
    type: 'website',
    url: 'https://www.homemine.com/blog',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'California Real Estate Blog | HomeMine',
    description: 'Learn how to sell your home smarter, reduce commission costs, and keep more of your equity.',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <MobileStickyCTA />
    </>
  );
}
