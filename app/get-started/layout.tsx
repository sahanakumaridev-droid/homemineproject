import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get Started | HomeMine – Connect with Top Realtors for Buy & Sell',
  description: 'Kick off your real estate journey with HomeMine\'s free agent matching. Tell us your goals and we\'ll connect you with vetted local professionals to buy or sell your home.',
  openGraph: {
    title: 'Get Started | HomeMine – Connect with Top Realtors for Buy & Sell',
    description: 'Kick off your real estate journey with HomeMine\'s free agent matching. Tell us your goals and we\'ll connect you with vetted local professionals to buy or sell your home.',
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
