import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get Started | HomeMine – Connect with Top Agents to Sell Your Home',
  description: 'Kick off your home selling journey with HomeMine\'s free agent matching. Tell us about your property and we\'ll connect you with vetted local professionals to sell your home.',
  openGraph: {
    title: 'Get Started | HomeMine – Connect with Top Agents to Sell Your Home',
    description: 'Kick off your home selling journey with HomeMine\'s free agent matching. Tell us about your property and we\'ll connect you with vetted local professionals to sell your home.',
    type: 'website',
  },
};

export default function GetStartedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
