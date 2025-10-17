'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step3Schema } from '@/lib/validations/formSchemas';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';

type Step3Data = z.infer<typeof step3Schema>;

interface Step3Props {
  data: Partial<Step3Data>;
  onNext: (data: Step3Data) => void;
  onBack: () => void;
}

export const Step3: React.FC<Step3Props> = ({ data, onNext, onBack }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: data,
  });

  const timelines = [
    { value: '0-3months', label: '0-3 Months' },
    { value: '3-6months', label: '3-6 Months' },
    { value: '6-12months', label: '6-12 Months' },
    { value: '12+months', label: '12+ Months' },
  ];

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6 animation-fade-in">
      <div>
        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-2">
          What's Your Timeline?
        </h2>
        <p className="text-neutral-600">
          When are you planning to make a move?
        </p>
      </div>

      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {timelines.map((timeline) => (
            <label
              key={timeline.value}
              className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary-500 transition-colors"
            >
              <input
                type="radio"
                value={timeline.value}
                {...register('timeline')}
                className="mr-3 text-primary-600 focus:ring-primary-500"
              />
              <span className="font-medium">{timeline.label}</span>
            </label>
          ))}
        </div>
        {errors.timeline && (
          <p className="mt-1 text-sm text-error">{errors.timeline.message}</p>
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
