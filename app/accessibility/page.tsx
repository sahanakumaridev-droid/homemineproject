import { CONTACT_MAIL_HREF, PUBLIC_CONTACT_LABEL } from '@/lib/contact';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accessibility | HomeMine',
  description: 'How HomeMine works to keep this website usable for everyone.',
};

export default function AccessibilityPage() {
  return (
    <div className="-mt-[120px] min-h-screen bg-neutral-50 py-12">
      <div className="container-custom max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-6">
            Accessibility
          </h1>
          <div className="prose prose-neutral max-w-none text-neutral-700">
            <p className="text-neutral-600 mb-6">
              Last updated: {new Date().toLocaleDateString()}
            </p>
            <p className="mb-4">
              HomeMine is committed to making homemine.com usable for as many people as possible, including people
              who use assistive technology.
            </p>
            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">Our approach</h2>
            <p className="mb-4">
              We aim to follow WCAG 2.1 Level AA guidance where practical: readable type, keyboard-accessible
              navigation, sufficient contrast, and labels on form fields and buttons.
            </p>
            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">Need help?</h2>
            <p className="mb-4">
              If you have trouble using any part of this site, email us at{' '}
              <a href={CONTACT_MAIL_HREF} target="_blank" rel="noopener noreferrer" className="text-primary-600 underline">
                {PUBLIC_CONTACT_LABEL}
              </a>{' '}
              and we will help you complete your request another way.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
