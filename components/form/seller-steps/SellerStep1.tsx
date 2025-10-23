'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { AddressAutocomplete } from '@/components/ui/AddressAutocomplete';
import { z } from 'zod';

const sellerStep1Schema = z.object({
  propertyAddress: z.string().min(10, 'Please enter a complete address'),
});

type SellerStep1Data = z.infer<typeof sellerStep1Schema>;

interface SellerStep1Props {
  data: Partial<SellerStep1Data>;
  onNext: (data: SellerStep1Data) => void;
}

export const SellerStep1: React.FC<SellerStep1Props> = ({ data, onNext }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SellerStep1Data>({
    resolver: zodResolver(sellerStep1Schema),
    defaultValues: data,
  });

  const [addressDetails, setAddressDetails] = useState<any>(null);

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-8 animation-fade-in">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
          What's Your Property Address?
        </h2>
        <p className="text-lg text-neutral-600">
          Enter the address you're selling to get started with your free valuation.
        </p>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-sm font-semibold text-neutral-700">
            Enter the address you're selling
          </span>
        </div>

        <Controller
          name="propertyAddress"
          control={control}
          render={({ field }) => (
            <AddressAutocomplete
              value={field.value || ''}
              onChange={(value, details) => {
                field.onChange(value);
                if (details) {
                  setAddressDetails(details);
                }
              }}
              placeholder="Enter address or ZIP code (e.g., 999)"
              error={errors.propertyAddress?.message}
            />
          )}
        />

        {addressDetails && (
          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-800">
              ✓ Address found: {addressDetails.city}, {addressDetails.state} {addressDetails.zipCode}
            </p>
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="lg" className="min-w-[200px]">
          Continue
        </Button>
      </div>
    </form>
  );
};
