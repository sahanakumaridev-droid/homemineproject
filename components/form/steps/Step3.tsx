'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step3Schema } from '@/lib/validations/formSchemas';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';
import { useFormContext } from '@/context/FormContext';

type Step3Data = z.infer<typeof step3Schema>;

interface Step3Props {
  data: Partial<Step3Data>;
  onNext: (data: Step3Data) => void;
  onBack: () => void;
}

export const Step3: React.FC<Step3Props> = ({ data, onNext, onBack }) => {
  const { formData } = useFormContext();
  const [selectedTimeline, setSelectedTimeline] = React.useState(data.timeline || '');
  const isSelling = formData.propertyType === 'sell';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: data,
  });

  const timelines = [
    {
      value: '0-3months',
      label: 'Right Away',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      value: '3-6months',
      label: '1-3 Months',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
        </svg>
      ),
    },
    {
      value: '6-12months',
      label: '4+ Months',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z" />
        </svg>
      ),
    },
    {
      value: '12+months',
      label: 'Already Listed',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
        </svg>
      ),
    },
  ];

  // Adjust labels for buying vs selling
  const getLabel = (timeline: typeof timelines[0]) => {
    if (!isSelling) return timeline.label;
    // Keep the same labels for selling
    return timeline.label;
  };

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-8 animation-fade-in">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
          How soon are you looking to {isSelling ? 'sell' : 'buy'}?
        </h2>
        <p className="text-lg text-neutral-600">
          {isSelling
            ? 'When would you like to list your property?'
            : 'When are you planning to make a move?'}
        </p>
      </div>

      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {timelines.map((timeline) => (
            <label
              key={timeline.value}
              className={`group relative flex items-center gap-4 p-5 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                selectedTimeline === timeline.value
                  ? 'border-primary-600 bg-primary-50 shadow-md'
                  : 'border-neutral-200 bg-white hover:border-primary-300 hover:shadow-sm'
              }`}
            >
              <input
                type="radio"
                value={timeline.value}
                {...register('timeline')}
                onChange={(e) => setSelectedTimeline(e.target.value)}
                className="sr-only"
              />
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                  selectedTimeline === timeline.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-primary-100 text-primary-600 group-hover:bg-primary-200'
                }`}
              >
                {timeline.icon}
              </div>
              <span
                className={`text-lg font-semibold transition-colors ${
                  selectedTimeline === timeline.value ? 'text-primary-900' : 'text-neutral-700'
                }`}
              >
                {getLabel(timeline)}
              </span>
              {selectedTimeline === timeline.value && (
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
        {errors.timeline && (
          <p className="mt-2 text-sm text-red-600">{errors.timeline.message}</p>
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
