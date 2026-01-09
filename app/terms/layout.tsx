import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HomeMine Terms of Service | Real Estate Platform Usage Terms',
  description: 'Review the terms and conditions for using HomeMine\'s real estate services. Understand your obligations, rights, and service guidelines before engaging with our platform.',
  openGraph: {
    title: 'HomeMine Terms of Service | Real Estate Platform Usage Terms',
    description: 'Review the terms and conditions for using HomeMine\'s real estate services. Understand your obligations, rights, and service guidelines before engaging with our platform.',
    type: 'website',
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}