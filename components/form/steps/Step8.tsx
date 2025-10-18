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

  const [selectedMethod, setSelectedMethod] = React.useState(data.preferredContactMethod || '');

  const contactMethods = [
    {
      value: 'email',
      label: 'Email',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      ),
    },
    {
      value: 'phone',
      label: 'Phone Call',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
        </svg>
      ),
    },
    {
      value: 'text',
      label: 'Text Message',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 11H7V9h2v2zm4 0h-2V9h2v2zm4 0h-2V9h2v2z" />
        </svg>
      ),
    },
  ];

  const contactTimes = [
    'Morning (8am - 12pm)',
    'Afternoon (12pm - 5pm)',
    'Evening (5pm - 8pm)',
    'Anytime',
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animation-fade-in">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
          Contact Preferences
        </h2>
        <p className="text-lg text-neutral-600">
          How would you like us to reach you?
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-neutral-700 mb-4">
          Preferred Contact Method
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {contactMethods.map((method) => (
            <label
              key={method.value}
              className={`group relative flex items-center gap-4 p-5 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                selectedMethod === method.value
                  ? 'border-primary-600 bg-primary-50 shadow-md'
                  : 'border-neutral-200 bg-white hover:border-primary-300 hover:shadow-sm'
              }`}
            >
              <input
                type="radio"
                value={method.value}
                {...register('preferredContactMethod')}
                onChange={(e) => setSelectedMethod(e.target.value)}
                className="sr-only"
              />
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                  selectedMethod === method.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-primary-100 text-primary-600 group-hover:bg-primary-200'
                }`}
              >
                {method.icon}
              </div>
              <span
                className={`text-lg font-semibold transition-colors ${
                  selectedMethod === method.value ? 'text-primary-900' : 'text-neutral-700'
                }`}
              >
                {method.label}
              </span>
              {selectedMethod === method.value && (
                <div className="absolute top-3 right-3">
                  <svg
                    className="w-6 h-6 text-primary-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </label>
          ))}
        </div>
        {errors.preferredContactMethod && (
          <p className="mt-2 text-sm text-red-600">{errors.preferredContactMethod.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-neutral-700 mb-2">
          Preferred Contact Time
        </label>
        <select
          {...register('preferredContactTime')}
          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all text-base"
        >
          <option value="">Select a time...</option>
          {contactTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {errors.preferredContactTime && (
          <p className="mt-2 text-sm text-red-600">{errors.preferredContactTime.message}</p>
        )}
      </div>

      <div className="bg-neutral-50 border-2 border-neutral-200 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            {...register('agreeToTerms')}
            className="mt-1 w-5 h-5 text-primary-600 focus:ring-primary-500 rounded"
          />
          <label className="text-sm text-neutral-700 leading-relaxed">
            I agree to the{' '}
            <a href="/terms" className="text-primary-600 hover:underline font-semibold">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="/privacy" className="text-primary-600 hover:underline font-semibold">
              Privacy Policy
            </a>
          </label>
        </div>
        {errors.agreeToTerms && (
          <p className="mt-2 text-sm text-red-600">{errors.agreeToTerms.message}</p>
        )}
      </div>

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
