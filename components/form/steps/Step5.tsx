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
    <form onSubmit={handleSubmit(onNext)} className="space-y-8 animation-fade-in">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
          Property Details
        </h2>
        <p className="text-lg text-neutral-600">
          Tell us about your ideal property specifications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-neutral-700 mb-3">
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V7H1v10h22V7h-2v4h-2z"/>
                <path d="M20 10V7h-2v3h-3v2h3v3h2v-3h3v-2z"/>
              </svg>
              <span>Bedrooms</span>
            </div>
          </label>
          <Input
            type="number"
            {...register('bedrooms', { valueAsNumber: true })}
            error={errors.bedrooms?.message}
            placeholder="3"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-neutral-700 mb-3">
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm0-3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm3-8c0-1.1.9-2 2-2h4V4h-4c-2.21 0-4 1.79-4 4v2h2V7z"/>
              </svg>
              <span>Bathrooms</span>
            </div>
          </label>
          <Input
            type="number"
            step="0.5"
            {...register('bathrooms', { valueAsNumber: true })}
            error={errors.bathrooms?.message}
            placeholder="2"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-neutral-700 mb-3">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 2h2v2h-2V5zm0 4h2v2h-2V9zm-4-4h2v2H8V5zm0 4h2v2H8V9zM6 5h2v2H6V5zm0 4h2v2H6V9zm0 4h2v2H6v-2zm0 4h2v2H6v-2zm2 2v-2h2v2H8zm4 0v-2h2v2h-2zm6 0h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2z"/>
            </svg>
            <span>Square Feet (Optional)</span>
          </div>
        </label>
        <Input
          type="number"
          {...register('squareFeet', { valueAsNumber: true })}
          error={errors.squareFeet?.message}
          placeholder="2000"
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
