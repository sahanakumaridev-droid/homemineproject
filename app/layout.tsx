import type { Metadata, Viewport } from 'next';
import { Roboto, Poppins, Playfair_Display } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { ConditionalLayout } from '@/components/layout/ConditionalLayout';

const roboto = Roboto({
  weight: ['400', '500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-roboto',
});
const poppins = Poppins({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
});
const playfair = Playfair_Display({
  weight: ['700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'HomeMine | Sell Your Home with Top Agents – Save Thousands',
  description:
    'Sell your home with confidence using HomeMine\'s free concierge matching service. Connect with top local agents, save on commission, and sell faster. No upfront fees.',
  keywords: [
    'real estate',
    'property',
    'sell home',
    'homemine',
    'real estate agents',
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
    title: 'HomeMine | Sell Your Home with Top Agents – Save Thousands',
    description: 'Sell your home with confidence using HomeMine\'s free concierge matching service. Connect with top local agents, save on commission, and sell faster.',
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
    <html lang="en" className={`${roboto.variable} ${poppins.variable} ${playfair.variable}`}>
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
              description: 'Trusted Real Estate Partner – Connect with top local agents to sell your home',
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

        {/* Warm up the Google Maps hosts so the first static-map image and the
            Places JS API resolve without a cold DNS + TLS handshake. */}
        <link rel="preconnect" href="https://maps.googleapis.com" crossOrigin="" />
        <link rel="preconnect" href="https://maps.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://www.google.com" />
        <link rel="dns-prefetch" href="https://maps.googleapis.com" />

        {/* Google Analytics GA4 - Moved to HEAD as required by Google Ads */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-VFBE6MSGMN"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-VFBE6MSGMN', {
                'enhanced_conversions': true,
                'allow_enhanced_conversions': true
              });
              gtag('config', 'AW-17928617900');
            `,
          }}
        />
        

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
        
        {/* Google Ads Conversion Event - Thank You Page */}
        <Script
          id="google-ads-conversion"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if (window.location.pathname === '/thank-you' || window.location.pathname === '/thank-you/') {
                window.addEventListener('load', function() {
                  gtag('event', 'conversion', {'send_to': 'AW-17928617900/ohDICNP36fMbEKz_g-VC'});
                });
              }
            `,
          }}
        />
        
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  );
}
