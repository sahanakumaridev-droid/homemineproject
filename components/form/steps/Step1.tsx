'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step1Schema } from '@/lib/validations/formSchemas';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';

type Step1Data = z.infer<typeof step1Schema>;

interface Step1Props {
  data: Partial<Step1Data>;
  onNext: (data: Step1Data) => void;
  onBack: () => void;
}

export const Step1: React.FC<Step1Props> = ({ data, onNext, onBack }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: data,
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6 animation-fade-in">
      <div>
        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-2">
          Let's Get Started
        </h2>
        <p className="text-neutral-600">
          Tell us a bit about yourself so we can better assist you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="First Name"
          {...register('firstName')}
          error={errors.firstName?.message}
          placeholder="John"
        />
        <Input
          label="Last Name"
          {...register('lastName')}
          error={errors.lastName?.message}
          placeholder="Doe"
        />
      </div>

      <Input
        label="Email Address"
        type="email"
        {...register('email')}
        error={errors.email?.message}
        placeholder="john.doe@example.com"
      />

      <Input
        label="Phone Number"
        type="tel"
        {...register('phone')}
        error={errors.phone?.message}
        placeholder="5551234567"
      />

      <Input
        label="Address"
        {...register('address')}
        error={errors.address?.message}
        placeholder="123 Main St, City, State 12345"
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
