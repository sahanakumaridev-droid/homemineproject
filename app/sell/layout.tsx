import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sell Your Home with Confidence | HomeMine Trusted Real Estate Partner',
  description: 'Sell smarter with HomeMine. Get matched with expert local agents, save on commission, and reach qualified buyers fast. Free matching and no obligation until close.',
  openGraph: {
    title: 'Sell Your Home with Confidence | HomeMine Trusted Real Estate Partner',
    description: 'Sell smarter with HomeMine. Get matched with expert local agents, save on commission, and reach qualified buyers fast. Free matching and no obligation until close.',
    type: 'website',
  },
};

export default function SellLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
