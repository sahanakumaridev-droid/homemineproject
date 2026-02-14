'use client';

import { useEffect } from 'react';
import { useFormContext } from '@/context/FormContext';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Script from 'next/script';

export default function ThankYouPage() {
  useEffect(() => {
    // Fire conversion event when page loads
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        'send_to': 'AW-17928617900/ohDICNP36fMbEKz_g-VC'
      });
    }
  }, []);
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <div className="text-6xl mb-6">✓</div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
            Thank You!
          </h1>
          <p className="text-lg text-neutral-600 mb-6">
            We've received your information and one of our real estate experts will contact you shortly.
          </p>
          <p className="text-neutral-600 mb-8">
            In the meantime, feel free to explore our website or contact us through our contact form.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button variant="primary" size="lg">
                Back to Home
              </Button>
            </Link>
            <Link href="/#services">
              <Button variant="outline" size="lg">
                View Our Services
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
