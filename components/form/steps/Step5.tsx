'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step5Schema } from '@/lib/validations/formSchemas';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';

type Step5Data = z.infer<typeof step5Schema>;

interface Step5Props {
  data: Partial<Step5Data>;
  onNext: (data: Step5Data) => void;
  onBack: () => void;
}

export const Step5: React.FC<Step5Props> = ({ data, onNext, onBack }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step5Data>({
    resolver: zodResolver(step5Schema),
    defaultValues: data,
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6 animation-fade-in">
      <div>
        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-2">
          Property Details
        </h2>
        <p className="text-neutral-600">
          Tell us about your ideal property specifications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Bedrooms"
          type="number"
          {...register('bedrooms', { valueAsNumber: true })}
          error={errors.bedrooms?.message}
          placeholder="3"
        />
        <Input
          label="Bathrooms"
          type="number"
          step="0.5"
          {...register('bathrooms', { valueAsNumber: true })}
          error={errors.bathrooms?.message}
          placeholder="2"
        />
      </div>

      <Input
        label="Square Feet (Optional)"
        type="number"
        {...register('squareFeet', { valueAsNumber: true })}
        error={errors.squareFeet?.message}
        placeholder="2000"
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
