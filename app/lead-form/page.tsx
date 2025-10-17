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
              Let's Find Your Perfect Home
            </h1>
            <p className="text-lg text-neutral-600">
              Complete this quick 9-step form to help us match you with the perfect property and agent.
            </p>
          </div>
          <FormWizard />
        </div>
      </div>
    </FormProvider>
  );
}
