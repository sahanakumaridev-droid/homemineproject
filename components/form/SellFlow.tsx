'use client';

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { SellForm } from '@/components/form/SellForm';
import { Footer } from '@/components/layout/Footer';

/**
 * Single-page seller flow (beycome-style submit-property page): one
 * unified form card — location, property type, price, and contact — with
 * one sticky sidebar (map + trust panel). No step navigation, no internal
 * page breaks; it should read as one form, not stacked mini-forms.
 */
export const SellFlow: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-white to-gray-50 overflow-hidden">

      {/* Page content sits above the decorative side art */}
      <div className="relative z-10">
      {/* Top bar */}
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 grid grid-cols-[1fr_auto_1fr] items-center">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to home
          </Link>
          <Logo size="sm" />
          <span className="justify-self-end text-sm font-medium text-gray-400">List your home</span>
        </div>
      </header>

      <SellForm />
      </div>

      <Footer />
    </div>
  );
};

export default SellFlow;
