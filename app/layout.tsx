import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import Script from 'next/script';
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
        {/* Bing HTML Meta Tag */}
        <meta name="msvalidate.01" content="C9BA26B1237AF9A0FF553225E479B050" />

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
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TXT4CLNR"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        
        {/* Google Tag Manager */}
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TXT4CLNR');`,
          }}
        />

        {/* Google Analytics GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-VFBE6MSGMN"
          strategy="afterInteractive"
        />
        <Script
          id="ga4"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-VFBE6MSGMN');
            `,
          }}
        />

        {/* Google Ads Conversion Tracking - Enhanced for Campaign Optimization */}
        <Script
          id="google-ads-base"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              
              // Enhanced conversion tracking for Google Ads
              gtag('config', 'G-VFBE6MSGMN', {
                'enhanced_conversions': true,
                'allow_enhanced_conversions': true
              });
              
              // Track page views for Google Ads optimization
              gtag('event', 'page_view', {
                'send_to': 'G-VFBE6MSGMN'
              });
            `,
          }}
        />
        
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  );
}
