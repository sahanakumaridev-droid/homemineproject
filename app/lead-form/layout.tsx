import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get Matched with Top Real Estate Agents | HomeMine',
  description: 'Sell your home through HomeMine\'s free agent matching. Get connected to trusted local agents, receive expert support, and start your selling journey today.',
  openGraph: {
    title: 'Get Matched with Top Real Estate Agents | HomeMine',
    description: 'Sell your home through HomeMine\'s free agent matching. Get connected to trusted local agents, receive expert support, and start your selling journey today.',
    type: 'website',
  },
};

export default function LeadFormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
