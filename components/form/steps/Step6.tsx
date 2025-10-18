'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step6Schema } from '@/lib/validations/formSchemas';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';

type Step6Data = z.infer<typeof step6Schema>;

interface Step6Props {
  data: Partial<Step6Data>;
  onNext: (data: Step6Data) => void;
  onBack: () => void;
}

export const Step6: React.FC<Step6Props> = ({ data, onNext, onBack }) => {
  const [selectedOption, setSelectedOption] = React.useState(data.financingStatus || '');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step6Data>({
    resolver: zodResolver(step6Schema),
    defaultValues: data,
  });

  const financingOptions = [
    {
      value: 'pre-approved',
      label: 'Pre-Approved for Financing',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      ),
    },
    {
      value: 'need-financing',
      label: 'Need Financing Assistance',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
        </svg>
      ),
    },
    {
      value: 'cash',
      label: 'Cash Purchase',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
        </svg>
      ),
    },
    {
      value: 'not-sure',
      label: 'Not Sure Yet',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z" />
        </svg>
      ),
    },
  ];

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-8 animation-fade-in">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
          Financing Status
        </h2>
        <p className="text-lg text-neutral-600">
          Let us know about your financing situation.
        </p>
      </div>

      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {financingOptions.map((option) => (
            <label
              key={option.value}
              className={`group relative flex items-center gap-4 p-5 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                selectedOption === option.value
                  ? 'border-primary-600 bg-primary-50 shadow-md'
                  : 'border-neutral-200 bg-white hover:border-primary-300 hover:shadow-sm'
              }`}
            >
              <input
                type="radio"
                value={option.value}
                {...register('financingStatus')}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="sr-only"
              />
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                  selectedOption === option.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-primary-100 text-primary-600 group-hover:bg-primary-200'
                }`}
              >
                {option.icon}
              </div>
              <span
                className={`text-lg font-semibold transition-colors ${
                  selectedOption === option.value ? 'text-primary-900' : 'text-neutral-700'
                }`}
              >
                {option.label}
              </span>
              {selectedOption === option.value && (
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
        {errors.financingStatus && (
          <p className="mt-2 text-sm text-red-600">{errors.financingStatus.message}</p>
        )}
      </div>

      <div className="flex justify-between">
        <Button type="button" variant="outline" size="lg" onClick={onBack}>
          Back
        </Button>
        <Button type="submit" variant="primary" size="lg">
          Next
        </Button>
      </div>
    </form>
  );
};
