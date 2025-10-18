'use client';

import { FormProvider } from '@/context/FormContext';
import { FormWizard } from '@/components/form/FormWizard';

export default function LeadFormPage() {
  return (
    <FormProvider>
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-primary-50/30 to-accent-50/30">
        <div className="container-custom py-12">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4">
              Get Matched with Top Agents
            </h1>
            <p className="text-xl text-neutral-600">
              Answer a few quick questions and we'll connect you with experienced local agents who can help you buy or sell your home.
            </p>
          </div>
          <FormWizard />
        </div>
      </div>
    </FormProvider>
  );
}
