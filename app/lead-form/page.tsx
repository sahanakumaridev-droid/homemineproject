'use client';

import { FormProvider } from '@/context/FormContext';
import { FormWizard } from '@/components/form/FormWizard';

export default function LeadFormPage() {
  return (
    <FormProvider>
      <div className="min-h-screen bg-neutral-50">
        <div className="container-custom py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-2">
              Let's Find Your Perfect Property
            </h1>
            <p className="text-lg text-neutral-600">
              Complete this quick form to help us understand your needs better.
            </p>
          </div>
          <FormWizard />
        </div>
      </div>
    </FormProvider>
  );
}
