'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ChatWidget } from '@/components/chatbot/ChatWidget';

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Hide header/footer on form pages
  const isFormPage = pathname === '/lead-form' || pathname === '/sell' || pathname === '/get-started';

  return (
    <>
      {!isFormPage && <Header />}
      <main className={isFormPage ? '' : 'pt-[172px]'}>{children}</main>
      {!isFormPage && <Footer />}
      {!isFormPage && <ChatWidget />}
    </>
  );
}
