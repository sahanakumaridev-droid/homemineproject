'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';

const sellerStep3Schema = z.object({
  estimatedValue: z.number().min(1000, 'Please enter a valid home value'),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
});

type SellerStep3Data = z.infer<typeof sellerStep3Schema>;

interface SellerStep3Props {
  data: Partial<SellerStep3Data>;
  onSubmit: (data: SellerStep3Data) => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export const SellerStep3: React.FC<SellerStep3Props> = ({
  data,
  onSubmit,
  onBack,
  isSubmitting,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SellerStep3Data>({
    resolver: zodResolver(sellerStep3Schema),
    defaultValues: data,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animation-fade-in">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
          What do you estimate your home to be worth?
        </h2>
        <p className="text-lg text-neutral-600">
          Give us your best estimate. Our professionals will provide a professional valuation.
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-neutral-700 mb-2">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                clipRule="evenodd"
              />
            </svg>
            <span>Estimated Home Value</span>
          </div>
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-neutral-500 font-semibold">
            $
          </span>
          <input
            type="number"
            {...register('estimatedValue', { valueAsNumber: true })}
            className="w-full pl-12 pr-4 py-4 text-lg border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
            placeholder="350000"
          />
        </div>
        {errors.estimatedValue && (
          <p className="mt-2 text-sm text-red-600">{errors.estimatedValue.message}</p>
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
            . I consent to receive calls, texts, and emails from HomeMine Real Estate and partner professionals.
          </label>
        </div>
        {errors.agreeToTerms && (
          <p className="mt-2 text-sm text-red-600">{errors.agreeToTerms.message}</p>
        )}
      </div>

      <div className="flex justify-between gap-4">
        <Button type="button" variant="outline" size="lg" onClick={onBack}>
          Back
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="min-w-[200px]"
        >
          {isSubmitting ? 'Submitting...' : 'Get My Home Value'}
        </Button>
      </div>
    </form>
  );
};
