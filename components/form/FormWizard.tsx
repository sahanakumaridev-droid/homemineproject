'use client';

import React, { useState } from 'react';
import { useFormContext } from '@/context/FormContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Card } from '@/components/ui/Card';
import { Step0 } from './steps/Step0';
import { Step1 } from './steps/Step1';
import { Step2 } from './steps/Step2';
import { Step3 } from './steps/Step3';
import { Step4 } from './steps/Step4';
import { Step5 } from './steps/Step5';
import { Step6 } from './steps/Step6';
import { Step7 } from './steps/Step7';
import { Step8 } from './steps/Step8';
import { useRouter } from 'next/navigation';

const TOTAL_STEPS = 9;

const stepLabels = [
  'Location',
  'Info',
  'Property',
  'Timeline',
  'Budget',
  'Details',
  'Financing',
  'Features',
  'Contact',
];

export const FormWizard: React.FC = () => {
  const { formData, currentStep, updateFormData, setCurrentStep } = useFormContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleNext = (data: any) => {
    updateFormData(data);
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    updateFormData(data);

    // Prevent duplicate submissions
    if (isSubmitting) {
      console.log('Submission already in progress, ignoring duplicate');
      return;
    }

    try {
      const finalData = { ...formData, ...data, submittedAt: new Date() };
      
      // Use Next.js API for local testing, PHP for production (GoDaddy)
      const isLocalhost = typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
      const useApiRoutes = isLocalhost || process.env.NEXT_PUBLIC_USE_API_ROUTES === 'true';
      const endpoint = useApiRoutes ? '/api/submit-lead' : '/sendmail.php';
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(finalData),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      router.push('/thank-you');
    } catch (error) {
      console.error('Submission error:', error);
      alert('There was an error submitting your form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <Step0 data={formData} onNext={handleNext} />;
      case 1:
        return <Step1 data={formData} onNext={handleNext} onBack={handleBack} />;
      case 2:
        return <Step2 data={formData} onNext={handleNext} onBack={handleBack} />;
      case 3:
        return <Step3 data={formData} onNext={handleNext} onBack={handleBack} />;
      case 4:
        return <Step4 data={formData} onNext={handleNext} onBack={handleBack} />;
      case 5:
        return <Step5 data={formData} onNext={handleNext} onBack={handleBack} />;
      case 6:
        return <Step6 data={formData} onNext={handleNext} onBack={handleBack} />;
      case 7:
        return <Step7 data={formData} onNext={handleNext} onBack={handleBack} />;
      case 8:
        return (
          <Step8
            data={formData}
            onSubmit={handleSubmit}
            onBack={handleBack}
            isSubmitting={isSubmitting}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <ProgressBar
          currentStep={currentStep}
          totalSteps={TOTAL_STEPS}
          stepLabels={stepLabels}
        />
        
        <Card className="p-8 md:p-12 shadow-xl border-0 bg-white">
          {renderStep()}
        </Card>

        {/* Trust indicators */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-600">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium">Secure & Confidential</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
            </svg>
            <span className="font-medium">No Obligation</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-accent-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium">Takes 2 Minutes</span>
          </div>
        </div>
      </div>
    </div>
  );
};
