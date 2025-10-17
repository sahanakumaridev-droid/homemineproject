'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step8Schema } from '@/lib/validations/formSchemas';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';

type Step8Data = z.infer<typeof step8Schema>;

interface Step8Props {
  data: Partial<Step8Data>;
  onSubmit: (data: Step8Data) => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export const Step8: React.FC<Step8Props> = ({ data, onSubmit, onBack, isSubmitting }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step8Data>({
    resolver: zodResolver(step8Schema),
    defaultValues: data,
  });

  const contactMethods = [
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone Call' },
    { value: 'text', label: 'Text Message' },
  ];

  const contactTimes = [
    'Morning (8am - 12pm)',
    'Afternoon (12pm - 5pm)',
    'Evening (5pm - 8pm)',
    'Anytime',
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 animation-fade-in">
      <div>
        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-2">
          Contact Preferences
        </h2>
        <p className="text-neutral-600">
          How would you like us to reach you?
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-3">
          Preferred Contact Method
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {contactMethods.map((method) => (
            <label
              key={method.value}
              className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary-500 transition-colors"
            >
              <input
                type="radio"
                value={method.value}
                {...register('preferredContactMethod')}
                className="mr-3 text-primary-600 focus:ring-primary-500"
              />
              <span className="font-medium">{method.label}</span>
            </label>
          ))}
        </div>
        {errors.preferredContactMethod && (
          <p className="mt-1 text-sm text-error">{errors.preferredContactMethod.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-2">
          Preferred Contact Time
        </label>
        <select
          {...register('preferredContactTime')}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="">Select a time...</option>
          {contactTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {errors.preferredContactTime && (
          <p className="mt-1 text-sm text-error">{errors.preferredContactTime.message}</p>
        )}
      </div>

      <div className="flex items-start">
        <input
          type="checkbox"
          {...register('agreeToTerms')}
          className="mt-1 mr-3 text-primary-600 focus:ring-primary-500"
        />
        <label className="text-sm text-neutral-700">
          I agree to the{' '}
          <a href="/terms" className="text-primary-600 hover:underline">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="/privacy" className="text-primary-600 hover:underline">
            Privacy Policy
          </a>
        </label>
      </div>
      {errors.agreeToTerms && (
        <p className="text-sm text-error">{errors.agreeToTerms.message}</p>
      )}

      <div className="flex justify-between">
        <Button type="button" variant="outline" size="lg" onClick={onBack}>
          Back
        </Button>
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </Button>
      </div>
    </form>
  );
};
