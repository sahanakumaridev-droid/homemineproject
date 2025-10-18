import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ChatWidget } from '@/components/chatbot/ChatWidget';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ 
  weight: ['400', '600', '700'], 
  subsets: ['latin'],
  variable: '--font-poppins'
});

export const metadata: Metadata = {
  title: 'HomeMine - Your Trusted Real Estate Partner',
  description: 'Find your perfect home with HomeMine. Expert guidance in buying, selling, renting, and investing in real estate across America.',
  keywords: ['real estate', 'property', 'buy home', 'sell home', 'rent property', 'investment', 'homemine'],
  openGraph: {
    title: 'HomeMine Real Estate',
    description: 'Your trusted partner in real estate',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <script
          src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
          async
          defer
        />
      </head>
      <body className="font-sans">
        <Header />
        <main className="pt-[140px]">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
