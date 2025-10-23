'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step2Schema } from '@/lib/validations/formSchemas';
import { AddressAutocomplete } from '@/components/ui/AddressAutocomplete';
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
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: data,
  });

  const [selectedType, setSelectedType] = useState(data.propertyType || '');
  const [locationDetails, setLocationDetails] = useState<any>(null);

  const propertyTypes = [
    {
      value: 'buy',
      label: 'Buy a Property',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      ),
    },
    {
      value: 'sell',
      label: 'Sell a Property',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2zm0 2.84L18 10v10h-2v-6H8v6H6V10l6-5.16z" />
          <path d="M12 7l-4 4h8l-4-4z" />
        </svg>
      ),
    },
    {
      value: 'invest',
      label: 'Investment Property',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
        </svg>
      ),
    },
  ];

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-8 animation-fade-in">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
          What Are You Looking For?
        </h2>
        <p className="text-lg text-neutral-600">
          Help us understand your property needs.
        </p>
      </div>

      <div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {propertyTypes.map((type) => (
            <label
              key={type.value}
              className={`group relative flex items-center gap-4 p-5 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                selectedType === type.value
                  ? 'border-primary-600 bg-primary-50 shadow-md'
                  : 'border-neutral-200 bg-white hover:border-primary-300 hover:shadow-sm'
              }`}
            >
              <input
                type="radio"
                value={type.value}
                {...register('propertyType')}
                onChange={(e) => setSelectedType(e.target.value)}
                className="sr-only"
              />
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                  selectedType === type.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-primary-100 text-primary-600 group-hover:bg-primary-200'
                }`}
              >
                {type.icon}
              </div>
              <span
                className={`text-lg font-semibold transition-colors ${
                  selectedType === type.value ? 'text-primary-900' : 'text-neutral-700'
                }`}
              >
                {type.label}
              </span>
              {selectedType === type.value && (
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
        {errors.propertyType && (
          <p className="mt-2 text-sm text-red-600">{errors.propertyType.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-neutral-700 mb-2">
          Property Location
        </label>
        <Controller
          name="propertyLocation"
          control={control}
          render={({ field }) => (
            <AddressAutocomplete
              value={field.value || ''}
              onChange={(value, details) => {
                field.onChange(value);
                if (details) {
                  setLocationDetails(details);
                }
              }}
              placeholder="City, State or ZIP Code (e.g., 999)"
              error={errors.propertyLocation?.message}
            />
          )}
        />
        {locationDetails && (
          <p className="mt-2 text-sm text-green-600">
            ✓ Searching in {locationDetails.city}, {locationDetails.state}
          </p>
        )}
      </div>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="lg">
          Next
        </Button>
      </div>
    </form>
  );
};
