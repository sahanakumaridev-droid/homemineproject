import type { Metadata, Viewport } from 'next';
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
  title: 'HomeMine | Trusted Real Estate Partner – Sell & Buy Homes with Top Agents',
  description:
    'Find your perfect home or sell with confidence using HomeMine\'s free concierge matching service. Connect with top local agents, save on commission, and close faster. No upfront fees.',
  keywords: [
    'real estate',
    'property',
    'buy home',
    'sell home',
    'rent property',
    'investment',
    'homemine',
    'real estate agents',
    'home buying',
    'home selling',
    'concierge service',
  ],
  openGraph: {
    title: 'HomeMine | Trusted Real Estate Partner – Sell & Buy Homes with Top Agents',
    description: 'Find your perfect home or sell with confidence using HomeMine\'s free concierge matching service. Connect with top local agents, save on commission, and close faster.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content="_-nikc_YLUBwSbftJw1rj8gP7fnH4xkwRVZPT17vPEo" />
        
        {/* Favicon - SVG with PNG fallback */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicoon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicoon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicoon.png" />
        <link rel="shortcut icon" href="/favicon.svg" />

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
