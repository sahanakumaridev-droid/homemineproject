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
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step6Data>({
    resolver: zodResolver(step6Schema),
    defaultValues: data,
  });

  const financingOptions = [
    { value: 'pre-approved', label: 'Pre-Approved for Financing' },
    { value: 'need-financing', label: 'Need Financing Assistance' },
    { value: 'cash', label: 'Cash Purchase' },
    { value: 'not-sure', label: 'Not Sure Yet' },
  ];

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6 animation-fade-in">
      <div>
        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-2">
          Financing Status
        </h2>
        <p className="text-neutral-600">
          Let us know about your financing situation.
        </p>
      </div>

      <div>
        <div className="grid grid-cols-1 gap-3">
          {financingOptions.map((option) => (
            <label
              key={option.value}
              className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary-500 transition-colors"
            >
              <input
                type="radio"
                value={option.value}
                {...register('financingStatus')}
                className="mr-3 text-primary-600 focus:ring-primary-500"
              />
              <span className="font-medium">{option.label}</span>
            </label>
          ))}
        </div>
        {errors.financingStatus && (
          <p className="mt-1 text-sm text-error">{errors.financingStatus.message}</p>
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
