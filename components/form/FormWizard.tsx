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

    try {
      const finalData = { ...formData, ...data, submittedAt: new Date() };
      
      const response = await fetch('/api/submit-lead', {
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
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <ProgressBar
          currentStep={currentStep}
          totalSteps={TOTAL_STEPS}
          stepLabels={stepLabels}
        />
        
        <Card className="p-6 md:p-8">
          {renderStep()}
        </Card>
      </div>
    </div>
  );
};
