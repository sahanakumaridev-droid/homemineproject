'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';

const sellerStep2Schema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^\d{10}$/, 'Please enter a valid 10-digit phone number'),
});

type SellerStep2Data = z.infer<typeof sellerStep2Schema>;

interface SellerStep2Props {
  data: Partial<SellerStep2Data>;
  onNext: (data: SellerStep2Data) => void;
  onBack: () => void;
}

export const SellerStep2: React.FC<SellerStep2Props> = ({ data, onNext, onBack }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SellerStep2Data>({
    resolver: zodResolver(sellerStep2Schema),
    defaultValues: data,
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-8 animation-fade-in">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
          Tell Us About Yourself
        </h2>
        <p className="text-lg text-neutral-600">
          We'll use this information to connect you with the best local agents.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

      <div className="flex justify-between gap-4">
        <Button type="button" variant="outline" size="lg" onClick={onBack}>
          Back
        </Button>
        <Button type="submit" variant="primary" size="lg" className="min-w-[200px]">
          Continue
        </Button>
      </div>
    </form>
  );
};
