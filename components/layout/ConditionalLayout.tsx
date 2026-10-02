'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ChatWidget } from '@/components/chatbot/ChatWidget';

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Normalize pathname by removing trailing slash for comparison
  const normalizedPath = pathname.endsWith('/') && pathname !== '/' 
    ? pathname.slice(0, -1) 
    : pathname;

  // Hide header/footer on form pages
  const formPages = ['/lead-form', '/get-started'];
  const isFormPage = formPages.includes(normalizedPath);
  const hideChat = isFormPage || ['/terms', '/privacy', '/accessibility'].includes(normalizedPath);

  return (
    <>
      {!isFormPage && <Header />}
      <main className={isFormPage ? '' : 'pt-[88px]'}>{children}</main>
      {!isFormPage && <Footer />}
      {/* Voice + chat assistant (content pages only) */}
      {!hideChat && <ChatWidget />}
    </>
  );
}
