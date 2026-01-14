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
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicoon.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/favicoon.png',
    shortcut: '/favicon.svg',
  },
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

        {/* Structured Data for Logo in Google Search */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'HomeMine',
              url: 'https://www.homemine.com',
              logo: 'https://www.homemine.com/images/Homeminelogo.png',
              description: 'Trusted Real Estate Partner – Connect with top local agents to buy or sell homes',
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Customer Service',
                email: 'info@homemine.com',
              },
              sameAs: [
                'https://www.facebook.com/homemine',
                'https://twitter.com/homemine',
                'https://www.instagram.com/homemine',
              ],
            }),
          }}
        />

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
