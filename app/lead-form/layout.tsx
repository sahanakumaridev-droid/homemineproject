import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get Matched with Top Real Estate Agents | HomeMine Lead Form',
  description: 'Ready to buy or sell your home? Fill out the HomeMine lead form to get connected to trusted local agents, receive expert support, and start your real estate journey today.',
  openGraph: {
    title: 'Get Matched with Top Real Estate Agents | HomeMine Lead Form',
    description: 'Ready to buy or sell your home? Fill out the HomeMine lead form to get connected to trusted local agents, receive expert support, and start your real estate journey today.',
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
