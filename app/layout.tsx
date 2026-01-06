import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { ConditionalLayout } from '@/components/layout/ConditionalLayout';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'HomeMine - Your Trusted Real Estate Partner',
  description:
    'Find your perfect home with HomeMine. Expert guidance in buying, selling, renting, and investing in real estate across America.',
  keywords: [
    'real estate',
    'property',
    'buy home',
    'sell home',
    'rent property',
    'investment',
    'homemine',
  ],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  openGraph: {
    title: 'HomeMine Real Estate',
    description: 'Your trusted partner in real estate',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        {/* Favicon - PNG format */}
        <link rel="icon" type="image/png" href="/favicoon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicoon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicoon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicoon.png" />
        <link rel="shortcut icon" href="/favicoon.png" />

        {/* Google Maps - Load asynchronously to avoid blocking page render */}
        {process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY && 
         process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY !== 'your_google_maps_api_key_here' && (
          <script
            src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places&loading=async`}
            async
            defer
          />
        )}
      </head>
      <body className="font-sans">
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  );
}
