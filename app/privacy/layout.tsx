import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HomeMine Privacy Policy | Your Data Protection & Rights',
  description: 'Checkout how HomeMine collects, uses, and safeguards your personal information. Read our full privacy policy for transparency on data handling and user rights.',
  openGraph: {
    title: 'HomeMine Privacy Policy | Your Data Protection & Rights',
    description: 'Checkout how HomeMine collects, uses, and safeguards your personal information. Read our full privacy policy for transparency on data handling and user rights.',
    type: 'website',
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}