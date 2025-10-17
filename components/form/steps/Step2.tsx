'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step2Schema } from '@/lib/validations/formSchemas';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';

type Step2Data = z.infer<typeof step2Schema>;

interface Step2Props {
  data: Partial<Step2Data>;
  onNext: (data: Step2Data) => void;
  onBack: () => void;
}

export const Step2: React.FC<Step2Props> = ({ data, onNext, onBack }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: data,
  });

  const propertyTypes = [
    { value: 'buy', label: 'Buy a Property' },
    { value: 'sell', label: 'Sell a Property' },
    { value: 'rent', label: 'Rent a Property' },
    { value: 'invest', label: 'Investment Property' },
  ];

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6 animation-fade-in">
      <div>
        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-2">
          What Are You Looking For?
        </h2>
        <p className="text-neutral-600">
          Help us understand your property needs.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-3">
          Property Type
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {propertyTypes.map((type) => (
            <label
              key={type.value}
              className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary-500 transition-colors"
            >
              <input
                type="radio"
                value={type.value}
                {...register('propertyType')}
                className="mr-3 text-primary-600 focus:ring-primary-500"
              />
              <span className="font-medium">{type.label}</span>
            </label>
          ))}
        </div>
        {errors.propertyType && (
          <p className="mt-1 text-sm text-error">{errors.propertyType.message}</p>
        )}
      </div>

      <Input
        label="Property Location"
        {...register('propertyLocation')}
        error={errors.propertyLocation?.message}
        placeholder="City, State or ZIP Code"
      />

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
