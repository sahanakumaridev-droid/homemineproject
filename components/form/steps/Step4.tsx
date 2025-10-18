'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step4Schema } from '@/lib/validations/formSchemas';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';
import { useFormContext } from '@/context/FormContext';

type Step4Data = z.infer<typeof step4Schema>;

interface Step4Props {
  data: Partial<Step4Data>;
  onNext: (data: Step4Data) => void;
  onBack: () => void;
}

export const Step4: React.FC<Step4Props> = ({ data, onNext, onBack }) => {
  const { formData } = useFormContext();
  const isSelling = formData.propertyType === 'sell';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step4Data>({
    resolver: zodResolver(step4Schema),
    defaultValues: data,
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-8 animation-fade-in">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
          {isSelling
            ? 'How much do you think your home will sell for?'
            : "What's your budget?"}
        </h2>
        <p className="text-lg text-neutral-600">
          {isSelling
            ? "Give us an estimate of your home's value."
            : 'Help us find properties in your price range.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label={isSelling ? 'Estimated Value ($)' : 'Minimum Budget ($)'}
          type="number"
          {...register('budgetMin', { valueAsNumber: true })}
          error={errors.budgetMin?.message}
          placeholder={isSelling ? '350000' : '100000'}
        />
        <Input
          label={isSelling ? 'Maximum Value ($)' : 'Maximum Budget ($)'}
          type="number"
          {...register('budgetMax', { valueAsNumber: true })}
          error={errors.budgetMax?.message}
          placeholder={isSelling ? '450000' : '500000'}
        />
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
